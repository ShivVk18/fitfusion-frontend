"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useCoachVoice } from "@/hooks/useCoachVoice";
import { useWakeLock } from "@/hooks/useWakeLock";
import { useLocalStore } from "@/lib/local-store";
import {
  DEFAULT_TIMER,
  buildPlan,
  cueAt,
  planLines,
  positionAt,
  type CueFrequency,
  type TimerConfig,
} from "@/lib/timer/plan";

const vibrate = (pattern: number | number[]) => navigator.vibrate?.(pattern);

export function useVoiceTimer(preset?: Partial<TimerConfig>) {
  const voice = useCoachVoice();
  const { engine } = voice;
  const [saved, setSaved] = useLocalStore<TimerConfig>("timer", DEFAULT_TIMER);
  const [frequency, setFrequency] = useLocalStore<CueFrequency>("cue-frequency", "every");
  const [touched, setTouched] = useState(false);

  // Today's workout fills the timer until the user changes something.
  const config = useMemo(
    () => (preset && !touched ? { ...saved, ...preset } : saved),
    [preset, saved, touched]
  );
  const plan = useMemo(() => buildPlan(config), [config]);

  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [line, setLine] = useState<string | null>(null);
  const position = positionAt(plan, elapsed);

  /** Clock time at which `elapsed` was zero. Counting from this survives slow or sleeping tabs. */
  const zero = useRef(0);
  const last = useRef(-1);

  useWakeLock(running);

  const speak = useCallback(
    (second: number) => {
      const cue = cueAt(plan, second, frequency);
      if (!cue) return;
      setLine(cue);
      void engine.say(cue);
    },
    [engine, frequency, plan]
  );

  useEffect(() => {
    if (!running) return;
    const tick = () => {
      const second = Math.floor((Date.now() - zero.current) / 1000);
      if (second === last.current) return;
      const jumped = second - last.current > 2;
      const before = positionAt(plan, Math.max(0, last.current));
      const now = positionAt(plan, second);
      // After a long sleep, catch up silently instead of reading old cues.
      if (!jumped) for (let s = last.current + 1; s <= second; s++) speak(s);
      last.current = second;
      setElapsed(second);

      if (now.done) {
        if (jumped) speak(second);
        vibrate([200, 100, 200, 100, 400]);
        setRunning(false);
      } else if (now.index !== before.index) {
        vibrate(200);
      }
    };
    tick();
    const id = window.setInterval(tick, 200);
    return () => window.clearInterval(id);
  }, [plan, running, speak]);

  // Leaving the page should not leave the coach talking.
  useEffect(() => () => engine.stop(), [engine]);

  function start() {
    engine.unlock();
    void engine.load();
    engine.prepare(planLines(plan, frequency));
    const from = position.done ? 0 : elapsed;
    zero.current = Date.now() - from * 1000;
    last.current = from === 0 ? -1 : from;
    setElapsed(from);
    setRunning(true);
  }

  function pause() {
    setRunning(false);
    engine.stop();
  }

  function reset() {
    pause();
    setElapsed(0);
    setLine(null);
  }

  function setConfig(next: Partial<TimerConfig>) {
    reset();
    setTouched(true);
    setSaved({ ...config, ...next });
  }

  return {
    config,
    setConfig,
    frequency,
    setFrequency,
    position,
    running,
    started: elapsed > 0 || running,
    line,
    start,
    pause,
    reset,
    voice,
  };
}
