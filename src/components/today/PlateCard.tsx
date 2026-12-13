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
    <Card as="section" tone="sky" className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-3">
        <CardTitle>{slot === "Dinner" ? "Tonight's mess plate" : `Mess plate: ${slot}`}</CardTitle>
        <Link
          href="/nutrition"
          className="-my-2.5 inline-flex min-h-11 items-center font-semibold underline decoration-line underline-offset-4 hover:decoration-current"
        >
          {items.length > 0 ? "Edit" : "All meals"}
        </Link>
      </div>
      {items.length === 0 ? (
        <div className="mt-4 flex flex-1 flex-col items-start justify-between gap-6">
          <p className="text-muted">
            What is the mess serving? Add it and I&apos;ll count the protein and
            find the cheapest way to fill the gap.
          </p>
          <Link href="/nutrition" className={buttonVariants()}>
            <Plus aria-hidden /> Add {slot.toLowerCase()}
          </Link>
        </div>
      ) : (
        <ul className="mt-6 grid gap-3 sm:grid-cols-3">
          {items.map((item, i) => (
            <li key={`${item.id}-${i}`} className="tile flex items-baseline justify-between gap-3 p-4 sm:block">
              <p className="leading-tight">
                {item.name}
                {item.qty > 1 && ` x${item.qty}`}
              </p>
              <p className="num text-muted sm:mt-2">{item.protein} g</p>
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
                className="min-h-11 rounded-tile bg-lime p-4 text-left text-night disabled:opacity-60"
              >
                <span className="block leading-tight font-semibold">
                  + {addOn.source.name}
                  {addOn.servings > 1 && ` x${addOn.servings}`}
                </span>
                <span className="num mt-1 block text-sm font-semibold">
                  {addOn.protein} g for ₹{addOn.cost}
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
