"use client";

import { useState } from "react";
import { VoiceWave } from "@/components/landing/motion";
import { cn } from "@/lib/utils";

const LINE = "3 more reps, bhai.";

/** A taste of the voice timer. Uses the browser's own voice, so nothing is downloaded here. */
export function VoiceToggle() {
  const [on, setOn] = useState(true);

  function toggle() {
    setOn(!on);
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    if (!on) speechSynthesis.speak(new SpeechSynthesisUtterance(LINE));
  }

  return (
    <div className="mt-auto pt-10">
      <VoiceWave on={on} />
      <p className="tile mt-4 px-4 py-3">{on ? `“${LINE}”` : "Silent. Only the numbers move."}</p>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        onClick={toggle}
        className="mt-4 flex min-h-11 w-full items-center justify-between gap-3"
      >
        Voice coach
        <span aria-hidden className={cn("h-8 w-14 rounded-full p-1 transition-colors", on ? "bg-lime" : "bg-line")}>
          <span
            className={cn(
              "block size-6 rounded-full transition-transform",
              on ? "translate-x-6 bg-night" : "bg-muted"
            )}
          />
        </span>
      </button>
    </div>
  );
}
