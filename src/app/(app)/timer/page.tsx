import type { Metadata } from "next";
import { PageHeader } from "@/components/app/PageHeader";
import { VoiceTimer } from "@/components/timer/VoiceTimer";

export const metadata: Metadata = { title: "Voice timer" };

export default function TimerPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title="Voice timer" />
      <VoiceTimer full />
    </div>
  );
}
