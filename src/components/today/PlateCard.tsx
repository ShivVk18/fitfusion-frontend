"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { Card, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { useBudget } from "@/hooks/useBudget";
import { useMealLog } from "@/hooks/useMealLog";
import { toPlateItem, type MealLog, type MealSlot } from "@/lib/meals";

export function PlateCard({
  mealLog,
  slot,
  target,
  addOnSpend,
}: {
  mealLog: MealLog | null;
  /** The meal it is time for right now. */
  slot: MealSlot;
  target: number | null;
  addOnSpend: number;
}) {
  const budget = useBudget(addOnSpend);
  const { meals, totals, saving, add } = useMealLog(mealLog);
  const items = meals.find((m) => m.name === slot)?.items ?? [];
  const gap = target === null ? 0 : target - totals.protein;
  const addOn = items.length > 0 && gap > 0 ? budget.suggest(gap, meals) : null;

  return (
    <Card as="section" className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-3">
        <CardTitle>{slot === "Dinner" ? "Tonight's mess plate" : `Mess plate: ${slot}`}</CardTitle>
        <Link
          href="/nutrition"
          className="-my-2.5 inline-flex min-h-11 items-center font-semibold underline decoration-line underline-offset-4 hover:decoration-current"
        >
          {items.length > 0 ? "Edit" : "All meals"}
        </Link>
      </div>
      <div className="my-4 border-t border-line" />
      {items.length === 0 ? (
        <div className="flex flex-1 flex-col items-start justify-between gap-4">
          <p className="text-muted">
            What is the mess serving? Add it and I&apos;ll count the protein and
            find the cheapest way to fill the gap.
          </p>
          <Link href="/nutrition" className={buttonVariants({ variant: "outline" })}>
            <Plus aria-hidden /> Add {slot.toLowerCase()}
          </Link>
        </div>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {items.map((item, i) => (
            <li key={`${item.id}-${i}`} className="tile p-3">
              <p className="leading-tight font-semibold">
                {item.name}
                {item.qty > 1 && ` x${item.qty}`}
              </p>
              <p className="num mt-1 text-sm">{item.protein}g</p>
            </li>
          ))}
          {addOn && (
            <li className="contents">
              <button
                type="button"
                disabled={saving}
                onClick={() =>
                  add(
                    slot,
                    toPlateItem(addOn.source, addOn.source.serving, addOn.servings, addOn.source.price)
                  )
                }
                className="rounded-tile border bg-lime p-3 text-left text-night disabled:opacity-60"
              >
                <span className="block leading-tight font-semibold">
                  + {addOn.source.name}
                  {addOn.servings > 1 && ` x${addOn.servings}`}
                </span>
                <span className="num mt-1 block text-sm font-semibold">
                  {addOn.protein}g for ₹{addOn.cost}
                </span>
              </button>
            </li>
          )}
        </ul>
      )}
      {items.length > 0 && gap > 0 && !addOn && (
        <p className="mt-4 text-sm text-muted">
          Nothing fits today&apos;s food budget. Ask the mess for extra dal or curd.
        </p>
      )}
      {items.length > 0 && target !== null && gap <= 0 && (
        <p className="mt-4 font-semibold">Protein done for today. Nice.</p>
      )}
    </Card>
  );
}
