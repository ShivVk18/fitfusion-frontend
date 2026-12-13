"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Minus, Plus, SkipForward } from "lucide-react";
import { toast } from "sonner";
import { VoiceNotice, VoicePicker, VolumeControl } from "@/components/timer/VoiceSettings";
import { PoseRepTracker, type PoseExercise } from "@/components/workouts/PoseRepTracker";
import { VoiceCommands, type VoiceCommand } from "@/components/workouts/VoiceCommands";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/label";
import { SegmentedBar } from "@/components/ui/motion-primitives";
import { useCoachVoice } from "@/hooks/useCoachVoice";
import { useWakeLock } from "@/hooks/useWakeLock";
import { api, errorText } from "@/lib/api-client";
import { istDay } from "@/lib/dates";
import { COMMON_CUES, formatClock } from "@/lib/timer/plan";

export interface LiveExercise {
  name: string;
  sets: string;
  reps: string;
  rest: string;
}

interface DoneSet {
  reps: number;
  weight: number;
}

const CAMERA_EXERCISES: Array<[RegExp, PoseExercise]> = [
  [/squat/i, "squat"],
  [/curl/i, "bicep_curl"],
];

const intOr = (text: string, fallback: number) => parseInt(text, 10) || fallback;

export function LiveWorkout({
  planId,
  title,
  exercises,
  alreadyLogged,
}: {
  planId: string | null;
  title: string;
  exercises: LiveExercise[];
  alreadyLogged: boolean;
}) {
  const router = useRouter();
  const voice = useCoachVoice();
  const { engine } = voice;

  const [index, setIndex] = useState(0);
  const [done, setDone] = useState<DoneSet[][]>(() => exercises.map(() => []));
  const [weights, setWeights] = useState<string[]>(() => exercises.map(() => ""));
  const [reps, setReps] = useState(0);
  const [restEndsAt, setRestEndsAt] = useState<number | null>(null);
  const [restLeft, setRestLeft] = useState(0);
  const [saving, setSaving] = useState(false);
  const [summary, setSummary] = useState<{
    minutes: number;
    sets: number;
    kilos: number;
    /** Fixed at the finish: `alreadyLogged` turns true right after we save. */
    saved: boolean;
  } | null>(null);
  const [startedAt] = useState(() => Date.now());

  const exercise = exercises[index];
  const totalSets = intOr(exercise.sets, 3);
  const isTimed = /^\d+\s*s/i.test(exercise.reps);
  const targetReps = intOr(exercise.reps, 10);
  const setsDone = done[index].length;
  const isLastExercise = index === exercises.length - 1;
  const camera = CAMERA_EXERCISES.find(([pattern]) => pattern.test(exercise.name))?.[1];

  useWakeLock(summary === null);
  useEffect(() => () => engine.stop(), [engine]);

  const nextIsLastSet = setsDone === totalSets - 1 && totalSets > 1;
  const lastSecond = useRef(0);
  useEffect(() => {
    if (restEndsAt === null) return;
    const id = window.setInterval(() => {
      const left = Math.max(0, Math.ceil((restEndsAt - Date.now()) / 1000));
      if (left === lastSecond.current) return;
      lastSecond.current = left;
      setRestLeft(left);
      if (left === 10) void engine.say(COMMON_CUES.tenLeft);
      if (left === 7 && nextIsLastSet) void engine.say(COMMON_CUES.lastSet);
      if (left === 4) void engine.say(COMMON_CUES.countIn);
      if (left === 0) {
        navigator.vibrate?.(300);
        setRestEndsAt(null);
      }
    }, 200);
    return () => window.clearInterval(id);
  }, [engine, nextIsLastSet, restEndsAt]);

  /** Audio needs a tap first, so every button that talks goes through here. */
  function say(text: string) {
    engine.unlock();
    void engine.load();
    void engine.say(text);
  }

  function startRest() {
    const seconds = intOr(exercise.rest, 60);
    lastSecond.current = seconds;
    setRestLeft(seconds);
    setRestEndsAt(Date.now() + seconds * 1000);
    say(COMMON_CUES.rest);
  }

  function countRep() {
    const next = reps + 1;
    setReps(next);
    say(targetReps - next === 3 ? "3 more reps, bhai" : String(next));
  }

  function goTo(next: number) {
    setIndex(next);
    setReps(0);
    setRestEndsAt(null);
    say(exercises[next].name);
  }

  function finishSet() {
    // Not counting reps on screen means the set went as planned.
    const set = { reps: reps || targetReps, weight: parseFloat(weights[index]) || 0 };
    const next = done.map((sets, i) => (i === index ? [...sets, set] : sets));
    setDone(next);
    setReps(0);
    if (setsDone + 1 < totalSets) startRest();
    else if (!isLastExercise) goTo(index + 1);
    else void finish(next);
  }

  async function finish(sets = done) {
    const logged = exercises
      .map((ex, i) => ({ name: ex.name, sets: sets[i] }))
      .filter((ex) => ex.sets.length > 0);
    if (logged.length === 0) {
      toast("Finish at least one set first, so there is something to save.");
      return;
    }
    const minutes = Math.max(1, Math.round((Date.now() - startedAt) / 60_000));
    setSaving(true);
    setRestEndsAt(null);
    try {
      if (!alreadyLogged) {
        await api("/workout-log", {
          method: "POST",
          body: {
            workoutId: planId,
            date: istDay(),
            duration: `${minutes} mins`,
            notes: title,
            exercises: logged.map((ex) => ({
              name: ex.name,
              sets: ex.sets.length,
              reps: Math.round(ex.sets.reduce((sum, s) => sum + s.reps, 0) / ex.sets.length),
              weight: Math.max(...ex.sets.map((s) => s.weight)),
            })),
          },
        });
      }
      const all = logged.flatMap((ex) => ex.sets);
      setSummary({
        saved: !alreadyLogged,
        minutes,
        sets: all.length,
        kilos: Math.round(all.reduce((sum, s) => sum + s.reps * s.weight, 0)),
      });
      say(COMMON_CUES.done);
      router.refresh();
    } catch (error) {
      toast.error(errorText(error));
    } finally {
      setSaving(false);
    }
  }

  function onCommand(command: VoiceCommand) {
    if (command === "rep") countRep();
    else if (command === "rest") startRest();
    else if (command === "done") finishSet();
    else if (command === "skip" && !isLastExercise) goTo(index + 1);
    else if (command === "finish") void finish();
  }

  if (summary) {
    return (
      <Card tone="volt" className="mx-auto max-w-2xl sm:p-10">
        <h1 className="text-6xl sm:text-8xl">Great work</h1>
        <p className="mt-4 text-lg font-medium">
          {summary.saved
            ? "Saved. Now go eat your protein."
            : "You had already saved a workout today, so this one was not added."}
        </p>
        <dl className="mt-8 grid grid-cols-3 gap-3">
          {[
            ["Minutes", summary.minutes],
            ["Sets", summary.sets],
            ["Kilos", summary.kilos.toLocaleString("en-IN")],
          ].map(([label, value]) => (
            <div key={label} className="tile p-4">
              <dt className="label-mono">{label}</dt>
              <dd className="num mt-1 text-2xl font-bold sm:text-3xl">{value}</dd>
            </div>
          ))}
        </dl>
        <Link href="/dashboard" className={buttonVariants({ variant: "ink", className: "mt-8" })}>
          Back to today
        </Link>
      </Card>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex items-center justify-between gap-3">
        <Link
          href="/workouts"
          className="inline-flex min-h-11 items-center gap-2 font-bold underline-offset-4 hover:underline"
        >
          <ArrowLeft className="size-5" aria-hidden /> Leave
        </Link>
        <Button variant="outline" size="sm" disabled={saving} onClick={() => void finish()}>
          Save and end
        </Button>
      </div>
      {alreadyLogged && (
        <p className="tile p-4 font-medium">
          You already saved a workout today. You can train again, but only one
          workout is kept per day.
        </p>
      )}

      <Card as="section" aria-label="Current exercise" className="space-y-6 hover:translate-none">
        <div>
          <p className="label-mono text-muted">
            Exercise {index + 1} of {exercises.length} · Set {Math.min(setsDone + 1, totalSets)} of{" "}
            {totalSets}
          </p>
          <h1 className="mt-3 text-4xl sm:text-5xl">{exercise.name}</h1>
          <SegmentedBar
            key={index}
            value={setsDone}
            max={totalSets}
            segments={totalSets}
            label="Sets finished"
            className="mt-5"
          />
        </div>

        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="label-mono text-muted">{isTimed ? "Hold for" : "Reps"}</p>
            <p className="num mt-1 text-7xl leading-none font-bold sm:text-8xl">
              {isTimed ? exercise.reps : reps}
              {!isTimed && <span className="text-3xl text-muted">/{exercise.reps}</span>}
            </p>
          </div>
          <Field label="Weight (kg)" className="w-36">
            <Input
              type="number"
              inputMode="decimal"
              min={0}
              step="0.5"
              placeholder="0"
              className="num"
              value={weights[index]}
              onChange={(e) =>
                setWeights(weights.map((w, i) => (i === index ? e.target.value : w)))
              }
            />
          </Field>
        </div>

        {!isTimed && (
          <div className="flex gap-3">
            <Button
              variant="outline"
              size="icon"
              aria-label="One rep less"
              disabled={reps === 0}
              onClick={() => setReps(Math.max(0, reps - 1))}
            >
              <Minus aria-hidden />
            </Button>
            <Button variant="outline" className="flex-1" onClick={countRep}>
              <Plus aria-hidden /> Count a rep
            </Button>
          </div>
        )}

        <div className="flex flex-wrap gap-3">
          <Button size="lg" className="flex-1" disabled={saving} onClick={finishSet}>
            {saving ? "Saving..." : setsDone + 1 >= totalSets && isLastExercise ? "Finish workout" : "Set done"}
          </Button>
          {!isLastExercise && (
            <Button variant="outline" size="lg" disabled={saving} onClick={() => goTo(index + 1)}>
              <SkipForward aria-hidden /> Skip
            </Button>
          )}
        </div>
        {!isLastExercise && (
          <p className="text-muted">
            Next: <span className="font-bold text-ink">{exercises[index + 1].name}</span>
          </p>
        )}
      </Card>

      {restEndsAt !== null && (
        <Card as="section" tone="volt" aria-label="Rest timer" className="flex items-center justify-between gap-4">
          <div>
            <p className="label-mono">Rest</p>
            <p role="timer" className="num text-6xl leading-none font-bold">
              {formatClock(restLeft)}
            </p>
          </div>
          <Button variant="ink" onClick={() => setRestEndsAt(null)}>
            Skip rest
          </Button>
        </Card>
      )}

      <Card as="section" className="space-y-4 hover:translate-none">
        <h2 className="text-2xl">Coach voice</h2>
        <div className="grid items-end gap-4 sm:grid-cols-2">
          <VoicePicker voice={voice} />
          <VolumeControl voice={voice} />
        </div>
        <VoiceNotice voice={voice} />
        <VoiceCommands onCommand={onCommand} />
        {camera && <PoseRepTracker key={camera} exercise={camera} onRep={countRep} />}
      </Card>
    </div>
  );
}
