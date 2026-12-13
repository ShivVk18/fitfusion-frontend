"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { api, errorText } from "@/lib/api-client";
import { useLocalStore } from "@/lib/local-store";
import { EQUIPMENT, buildSplits, type BuiltSplit, type EquipmentId } from "@/lib/splits";
import { cn } from "@/lib/utils";

const NONE: EquipmentId[] = [];

export function SplitPicker() {
  const router = useRouter();
  const [gear, setGear] = useLocalStore<EquipmentId[]>("equipment", NONE);
  const [saving, setSaving] = useState<string | null>(null);
  const splits = useMemo(
    () => buildSplits(gear).sort((a, b) => a.missing.length - b.missing.length),
    [gear]
  );

  async function choose(split: BuiltSplit) {
    setSaving(split.id);
    try {
      await api("/workout", {
        method: "POST",
        body: {
          planName: split.name,
          splitType: split.name,
          duration: "8 weeks",
          createdByAI: false,
          days: split.days,
        },
      });
      toast.success(`${split.name} is your plan now`);
      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      toast.error(errorText(error));
      setSaving(null);
    }
  }

  return (
    <>
      <section aria-labelledby="gear-title">
        <h2 id="gear-title" className="text-3xl">
          What does your gym have?
        </h2>
        <div className="mt-5 flex flex-wrap gap-3">
          {EQUIPMENT.map((item) => {
            const on = gear.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={on}
                onClick={() =>
                  setGear(on ? gear.filter((id) => id !== item.id) : [...gear, item.id])
                }
                className={cn(
                  "inline-flex min-h-12 items-center gap-2 rounded-tile border-2 px-4 font-bold",
                  on ? "border-[#111] bg-volt text-[#111]" : "border-edge bg-card hover:bg-soft"
                )}
              >
                {on && <Check className="size-4" aria-hidden />}
                {item.label}
              </button>
            );
          })}
        </div>
        <p className="mt-4 text-muted">
          {gear.length === 0
            ? "Nothing picked, so these splits use only your body weight."
            : "The exercises below change to match."}
        </p>
      </section>

      <div className="mt-10 grid gap-5 bento:grid-cols-2">
        {splits.map((split) => {
          const ready = split.missing.length === 0;
          return (
            <Card as="article" key={split.id} tone={ready ? "card" : "dashed"} className="flex flex-col">
              <p className="label-mono text-muted">
                {split.daysPerWeek} · {split.level}
              </p>
              <CardTitle className="mt-3 text-4xl">{split.name}</CardTitle>
              <p className="mt-3 text-muted">{split.tagline}</p>
              {ready ? (
                <>
                  <div className="mt-5 mb-6 flex-1 border-t-2 border-dashed border-edge">
                    {split.days.map((day) => (
                      <details key={day.day} className="group border-b-2 border-dashed border-edge">
                        <summary className="flex min-h-12 list-none items-center justify-between gap-3 py-2 font-bold [&::-webkit-details-marker]:hidden">
                          {day.day}
                          <span aria-hidden className="num group-open:rotate-45">
                            +
                          </span>
                        </summary>
                        <ul className="space-y-1.5 pb-4">
                          {day.exercises.map((ex) => (
                            <li key={ex.name} className="flex justify-between gap-3">
                              {ex.name}
                              <span className="num shrink-0 text-sm">
                                {ex.sets} × {ex.reps}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </details>
                    ))}
                  </div>
                  <Button disabled={saving !== null} onClick={() => void choose(split)}>
                    {saving === split.id ? "Saving..." : "Use this split"}
                  </Button>
                </>
              ) : (
                <p className="mt-5 font-bold">Needs: {split.missing.join(", ").toLowerCase()}.</p>
              )}
            </Card>
          );
        })}
      </div>
    </>
  );
}
