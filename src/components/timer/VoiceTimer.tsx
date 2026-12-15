"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Settings2, Volume2, X } from "lucide-react";
import { useVoiceTimer } from "@/hooks/useVoiceTimer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { VoiceNotice, VoicePicker, VolumeControl } from "@/components/timer/VoiceSettings";
import { formatClock, type CueFrequency, type TimerConfig, type TimerMode } from "@/lib/timer/plan";
import { cn } from "@/lib/utils";
import { VOICES } from "@/lib/voice/engine";

const MODES: Array<{ id: TimerMode; label: string }> = [
  { id: "reps", label: "Reps" },
  { id: "rest", label: "Rest" },
  { id: "emom", label: "EMOM" },
  { id: "interval", label: "Interval" },
];

type NumberKey = {
  [K in keyof TimerConfig]: TimerConfig[K] extends number ? K : never;
}[keyof TimerConfig];

const FIELDS: Record<
  TimerMode,
  Array<{ key: NumberKey; label: string; min: number; max: number; step?: number }>
> = {
  reps: [
    { key: "sets", label: "Sets", min: 1, max: 12 },
    { key: "reps", label: "Reps", min: 1, max: 50 },
    { key: "weight", label: "Weight (kg)", min: 0, max: 400, step: 0.5 },
    { key: "secondsPerRep", label: "Seconds per rep", min: 2, max: 8 },
    { key: "restSeconds", label: "Rest (seconds)", min: 10, max: 600 },
  ],
  rest: [{ key: "restSeconds", label: "Rest (seconds)", min: 10, max: 600 }],
  emom: [
    { key: "minutes", label: "Minutes", min: 1, max: 40 },
    { key: "reps", label: "Reps each minute", min: 1, max: 50 },
    { key: "weight", label: "Weight (kg)", min: 0, max: 400, step: 0.5 },
  ],
  interval: [
    { key: "rounds", label: "Rounds", min: 1, max: 30 },
    { key: "workSeconds", label: "Work (seconds)", min: 10, max: 600 },
    { key: "restSeconds", label: "Rest (seconds)", min: 10, max: 600 },
  ],
};

const HINTS: Record<TimerMode, string> = {
  reps: "Counts every rep, then your rest.",
  rest: "Just the rest between sets.",
  emom: "Every minute on the minute: do your reps, rest till the next minute.",
  interval: "Work, rest, repeat.",
};

/** A number box that lets you clear it while typing, and only saves sensible values. */
function NumberField({
  label,
  value,
  min,
  max,
  step = 1,
  onCommit,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onCommit: (value: number) => void;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  return (
    <Field label={label}>
      <Input
        type="number"
        inputMode="decimal"
        min={min}
        max={max}
        step={step}
        className="num"
        value={draft ?? value}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={() => {
          const typed = Number(draft);
          if (draft?.trim() && Number.isFinite(typed)) {
            const whole = step < 1 ? typed : Math.round(typed);
            const next = Math.min(max, Math.max(min, whole));
            if (next !== value) onCommit(next);
          }
          setDraft(null);
        }}
      />
    </Field>
  );
}

export function VoiceTimer({
  preset,
  full = false,
  className,
}: {
  /** Today's exercise, shown until the user changes the timer. */
  preset?: Partial<TimerConfig>;
  /** Shows every setting, for the timer's own page. */
  full?: boolean;
  className?: string;
}) {
  const timer = useVoiceTimer(preset);
  const { config, position, running, started, voice } = timer;
  const { segment, remaining, repsDone, done } = position;
  const [settingsOpen, setSettingsOpen] = useState(full);


  const usesExercise = config.mode === "reps" || config.mode === "emom";
  const heading = usesExercise ? config.exercise : config.mode === "rest" ? "Rest timer" : "Interval";
  const status = !started
    ? HINTS[config.mode]
    : done
      ? "Finished"
      : segment.reps
        ? `${segment.label} · Rep ${Math.min(repsDone + 1, segment.reps)} of ${segment.reps}`
        : segment.label;
  const filled = done ? 1 : 1 - remaining / segment.seconds;
  // Before starting, show the first real block rather than the get-ready seconds.
  const clock = started ? remaining : config.mode === "rest"
    ? config.restSeconds
    : config.mode === "emom"
      ? 60
      : config.mode === "interval"
        ? config.workSeconds
        : config.reps * config.secondsPerRep;

  const modes = (
    <div role="group" aria-label="Timer mode" className="flex flex-wrap gap-2">
      {MODES.map((mode) => (
        <button
          key={mode.id}
          type="button"
          aria-pressed={config.mode === mode.id}
          onClick={() => config.mode !== mode.id && timer.setConfig({ mode: mode.id })}
          className={cn(
            "min-h-11 rounded-full px-4.5 text-[15px]",
            config.mode === mode.id ? "bg-ink text-bg" : "bg-chip hover:bg-line"
          )}
        >
          {mode.label}
        </button>
      ))}
    </div>
  );
  const voiceName = voice.state.status === "fallback"
    ? "Device voice"
    : VOICES.find((v) => v.id === voice.settings.voice)?.label.split(",")[0];

  return (
    <Card
      as="section"
      aria-label="Voice timer"
      className={cn("flex flex-col gap-5", full && "hover:translate-none", className)}
    >
      {full && modes}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-lg">{heading}</h2>
          <p className="num mt-1 text-muted">{status}</p>
        </div>
        <p className="pill shrink-0">
          <Volume2 className="size-4" aria-hidden />
          <span className="sr-only">Voice: </span>
          {voice.settings.muted ? "Muted" : voiceName}
        </p>
      </div>

      <div className="flex flex-1 flex-col justify-center">
        <p
          role="timer"
          aria-label={`${formatClock(clock)} left`}
          className="big text-[92px] sm:text-[132px]"
        >
          {formatClock(clock)}
        </p>
        <div aria-hidden className="mt-5 h-1 overflow-hidden rounded-full bg-line">
          <div
            className={cn("h-full rounded-full bg-ink", running && "transition-[width] duration-1000 ease-linear")}
            style={{ width: `${started ? filled * 100 : 0}%` }}
          />
        </div>
        {/* The coach's words are heard, not shown: screen readers still get them. */}
        <p aria-live="polite" className="sr-only">
          {timer.line}
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button variant="lime" className="min-w-32 flex-1" onClick={running ? timer.pause : timer.start}>
          {running ? <Pause aria-hidden /> : <Play aria-hidden />}
          {running ? "Pause" : done ? "Go again" : started ? "Resume" : "Start"}
        </Button>
        <Button variant="outline" onClick={timer.reset} disabled={!started} className="border-transparent bg-chip max-sm:px-4.5">
          <RotateCcw aria-hidden /> <span className="max-sm:sr-only">Reset</span>
        </Button>
        {!full && (
          <Button
            variant="outline"
            size="icon"
            className="size-[52px] border-transparent bg-chip"
            aria-label="Timer settings"
            aria-expanded={settingsOpen}
            onClick={() => setSettingsOpen(true)}
          >
            <Settings2 aria-hidden />
          </Button>
        )}
      </div>

      <VoiceNotice voice={voice} />
      {full ? (
        <div className="space-y-4 border-t border-line pt-5">
          <>
          <div className="grid grid-cols-2 items-end gap-3 sm:grid-cols-3">
            {usesExercise && (
              <Field label="Exercise" className="col-span-2 sm:col-span-3">
                <Input
                  key={config.exercise}
                  defaultValue={config.exercise}
                  maxLength={60}
                  onBlur={(e) => {
                    const exercise = e.target.value.trim();
                    if (exercise && exercise !== config.exercise) timer.setConfig({ exercise });
                  }}
                />
              </Field>
            )}
            {FIELDS[config.mode].map((field) => (
              <NumberField
                key={field.key}
                label={field.label}
                min={field.min}
                max={field.max}
                step={field.step}
                value={config[field.key]}
                onCommit={(value) => timer.setConfig({ [field.key]: value })}
              />
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <VoicePicker voice={voice} />
            <Field label="How much I talk">
              <Select
                value={timer.frequency}
                onChange={(e) => timer.setFrequency(e.target.value as CueFrequency)}
              >
                <option value="every">Count every rep</option>
                <option value="key">Important moments</option>
                <option value="few">Only start and rest</option>
              </Select>
            </Field>
            <VolumeControl voice={voice} />
          </div>
          </>
        </div>
      ) : (
        <SettingsSheet open={settingsOpen} onClose={() => setSettingsOpen(false)}>
          {modes}
          <div className="grid grid-cols-2 items-end gap-3 sm:grid-cols-3">
            {usesExercise && (
              <Field label="Exercise" className="col-span-2 sm:col-span-3">
                <Input
                  key={config.exercise}
                  defaultValue={config.exercise}
                  maxLength={60}
                  onBlur={(e) => {
                    const exercise = e.target.value.trim();
                    if (exercise && exercise !== config.exercise) timer.setConfig({ exercise });
                  }}
                />
              </Field>
            )}
            {FIELDS[config.mode].map((field) => (
              <NumberField
                key={field.key}
                label={field.label}
                min={field.min}
                max={field.max}
                step={field.step}
                value={config[field.key]}
                onCommit={(value) => timer.setConfig({ [field.key]: value })}
              />
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <VoicePicker voice={voice} />
            <Field label="How much I talk">
              <Select
                value={timer.frequency}
                onChange={(e) => timer.setFrequency(e.target.value as CueFrequency)}
              >
                <option value="every">Count every rep</option>
                <option value="key">Important moments</option>
                <option value="few">Only start and rest</option>
              </Select>
            </Field>
            <VolumeControl voice={voice} />
          </div>
        </SettingsSheet>
      )}
    </Card>
  );
}

/**
 * Timer settings in a panel that slides in from the right, so opening them never changes the
 * size of the timer card or moves the cards around it.
 */
function SettingsSheet({ open, onClose, children }: { open: boolean; onClose: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="timer-settings-title"
      onClose={onClose}
      // A click on the dimmed backdrop lands on the dialog itself.
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="sheet"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-3 px-6 pt-6 sm:px-8 sm:pt-8">
          <h2 id="timer-settings-title" className="text-2xl">Timer settings</h2>
          <Button variant="ghost" size="icon" aria-label="Close settings" onClick={onClose} className="bg-chip">
            <X aria-hidden />
          </Button>
        </div>
        <div className="no-scrollbar flex-1 space-y-5 overflow-y-auto px-6 py-6 sm:px-8">{children}</div>
        <div className="border-t border-line px-6 py-5 sm:px-8">
          <Button className="w-full" onClick={onClose}>
            Done
          </Button>
        </div>
      </div>
    </dialog>
  );
}
