"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { api, errorText } from "@/lib/api-client";
import { istDay } from "@/lib/dates";
import {
  RECOVERY_TAPS,
  VERDICTS,
  recoveryVerdict,
  type RecoveryReading,
  type Verdict,
} from "@/lib/recovery";
import { cn } from "@/lib/utils";

export function RecoveryCheckIn({ todaysVerdict }: { todaysVerdict: Verdict | null }) {
  const router = useRouter();
  const [answers, setAnswers] = useState<Partial<RecoveryReading>>({});
  const [saving, setSaving] = useState(false);
  const [verdict, setVerdict] = useState(todaysVerdict);

  async function answer(key: keyof RecoveryReading, value: number) {
    const next = { ...answers, [key]: value };
    setAnswers(next);
    if (RECOVERY_TAPS.some((tap) => next[tap.key] === undefined)) return;

    // The fourth tap saves. No extra button needed.
    const reading = next as RecoveryReading;
    setSaving(true);
    try {
      // Hydration is required by the API but not asked, so it gets a neutral value.
      await api("/recovery", { method: "POST", body: { ...reading, hydration: 2.5, date: istDay() } });
      setVerdict(recoveryVerdict(reading));
      setAnswers({});
      router.refresh();
    } catch (error) {
      toast.error(errorText(error));
    } finally {
      setSaving(false);
    }
  }

  if (verdict) {
    const { title, advice } = VERDICTS[verdict];
    return (
      <Card as="section" tone="sky" className="sm:p-10">
        <p className="label">Today&apos;s answer</p>
        <p role="status" className="big mt-5 text-7xl sm:text-8xl">
          {title}
        </p>
        <p className="mt-5 max-w-[50ch] text-lg font-medium">{advice}</p>
        <Button variant="outline" className="mt-6" onClick={() => setVerdict(null)}>
          Check in again
        </Button>
      </Card>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2" aria-busy={saving}>
      {RECOVERY_TAPS.map((tap) => (
        <Card as="section" key={tap.key}>
          <h2 className="text-xl">{tap.question}</h2>
          <div role="group" aria-label={tap.question} className="mt-5 grid grid-cols-3 gap-2">
            {tap.options.map((option) => {
              const chosen = answers[tap.key] === option.value;
              return (
                <button
                  key={option.label}
                  type="button"
                  disabled={saving}
                  aria-pressed={chosen}
                  onClick={() => void answer(tap.key, option.value)}
                  className={cn(
                    "min-h-14 rounded-tile px-2 leading-tight",
                    chosen ? "bg-ink text-bg" : "bg-chip hover:bg-line"
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </Card>
      ))}
    </div>
  );
}
