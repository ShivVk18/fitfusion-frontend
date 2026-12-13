import type { Metadata } from "next";
import { VoiceTimer } from "@/components/timer/VoiceTimer";

export const metadata: Metadata = { title: "Voice timer" };

export default function TimerPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h1 className="text-5xl sm:text-6xl">Voice timer</h1>
      <VoiceTimer full />
    </div>
  );
}
