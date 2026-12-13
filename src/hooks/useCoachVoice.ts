"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useLocalStore } from "@/lib/local-store";
import { DEFAULT_VOICE, voiceEngine, type VoiceState } from "@/lib/voice/engine";

const IDLE: VoiceState = { status: "idle", percent: 0 };

/** The coach's voice plus the user's saved voice settings. */
export function useCoachVoice() {
  const [settings, setSettings] = useLocalStore("voice", DEFAULT_VOICE);
  const state = useSyncExternalStore(voiceEngine.subscribe, voiceEngine.getState, () => IDLE);

  useEffect(() => voiceEngine.configure(settings), [settings]);

  return { settings, setSettings, state, engine: voiceEngine };
}
