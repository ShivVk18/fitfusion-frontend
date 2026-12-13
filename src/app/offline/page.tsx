import type { Metadata } from "next";
import { VoiceTimer } from "@/components/timer/VoiceTimer";
import { Logo } from "@/components/ui/logo";

export const metadata: Metadata = { title: "Offline", robots: { index: false } };

/** Shown by the service worker when there is no network. The timer needs none. */
export default function OfflinePage() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:px-6">
      <Logo />
      <h1 className="mt-8 text-4xl sm:text-5xl">No internet</h1>
      <p className="mt-4 mb-8 text-lg text-muted">
        Your plan and meals will be back when you are online. The timer works
        without it, so keep training.
      </p>
      <VoiceTimer full />
    </main>
  );
}
