"use client";

import { Download, Volume2, VolumeX } from "lucide-react";
import type { useCoachVoice } from "@/hooks/useCoachVoice";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { VOICES, type VoiceId } from "@/lib/voice/engine";

type Voice = ReturnType<typeof useCoachVoice>;

export function VoicePicker({ voice }: { voice: Voice }) {
  const { settings, setSettings, state } = voice;
  return (
    <Field label="Voice" className="min-w-40 flex-1">
      <Select
        value={settings.voice}
        disabled={state.status === "fallback"}
        onChange={(e) => setSettings({ ...settings, voice: e.target.value as VoiceId })}
      >
        {VOICES.map((v) => (
          <option key={v.id} value={v.id}>
            {v.label}
          </option>
        ))}
      </Select>
    </Field>
  );
}

export function VolumeControl({ voice }: { voice: Voice }) {
  const { settings, setSettings } = voice;
  return (
    <div className="flex items-end gap-3">
      <Button
        variant="outline"
        size="icon"
        aria-label={settings.muted ? "Turn voice on" : "Mute voice"}
        aria-pressed={settings.muted}
        onClick={() => setSettings({ ...settings, muted: !settings.muted })}
      >
        {settings.muted ? <VolumeX aria-hidden /> : <Volume2 aria-hidden />}
      </Button>
      <Field label="Volume" className="min-w-32 flex-1">
        <input
          type="range"
          min={0}
          max={1}
          step={0.1}
          value={settings.volume}
          onChange={(e) => setSettings({ ...settings, volume: Number(e.target.value) })}
          className="h-12 w-full cursor-pointer accent-[#111] dark:accent-volt"
        />
      </Field>
    </div>
  );
}

/** One line about the voice download. Silent when everything is fine. */
export function VoiceNotice({ voice }: { voice: Voice }) {
  const { state, engine } = voice;
  if (state.status === "idle" || state.status === "ready") return null;
  if (state.status === "ask") {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <p className="flex-1 text-sm font-medium">
          The coach voice is a one-time download of about 92 MB. Until then you
          hear your phone&apos;s own voice.
        </p>
        <Button variant="outline" size="sm" onClick={() => void engine.load(true)}>
          <Download aria-hidden /> Download
        </Button>
      </div>
    );
  }
  return (
    <p role="status" className="text-sm font-medium">
      {state.status === "loading"
        ? `Downloading the coach voice, ${state.percent}%. This happens once.`
        : "This device can't run the coach voice, so you hear its built-in voice."}
    </p>
  );
}
