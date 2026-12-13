"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { Segmented } from "@/components/app/Segmented";
import { DishSearch } from "@/components/meals/DishSearch";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SegmentedBar } from "@/components/ui/motion-primitives";
import type { Budget } from "@/hooks/useBudget";
import type { useMealLog } from "@/hooks/useMealLog";
import { DIETS, type FoodPreference } from "@/lib/food";
import { MEAL_SLOTS, toPlateItem, type MealSlot } from "@/lib/meals";

export function MealBuilder({
  plate,
  budget,
  target,
  initialSlot,
  initialQuery,
}: {
  initialQuery: string;
  plate: ReturnType<typeof useMealLog>;
  budget: Budget;
  target: number | null;
  initialSlot: MealSlot;
}) {
  const [slot, setSlot] = useState<MealSlot>(initialSlot);
  const { meals, totals, saving, add, remove } = plate;
  const items = meals.find((m) => m.name === slot)?.items ?? [];
  const gap = target === null ? 0 : target - totals.protein;
  const addOn = gap > 0 && totals.protein > 0 ? budget.suggest(gap, meals) : null;

  return (
    <div className="grid items-start gap-4 bento:grid-cols-[1fr_360px]">
      <Card as="section" aria-label="Mess meal builder" className="hover:translate-none">
        <div className="flex flex-col gap-4">
          <Segmented<FoodPreference>
            label="What you eat"
            options={DIETS}
            value={budget.preference}
            onChange={(preference) => budget.update({ preference })}
            className="bg-chip sm:self-start"
          />
          {budget.preference === "vegan" && (
            <p className="text-sm text-muted">
              Some messes cook dal and roti with ghee or butter. Ask once to be sure.
            </p>
          )}
          <Segmented
            label="Meal"
            options={MEAL_SLOTS.map((s) => ({ id: s, label: s }))}
            value={slot}
            onChange={setSlot}
            className="bg-chip"
          />
          <DishSearch
            preference={budget.preference ?? "nonveg"}
            initialQuery={initialQuery}
            onPick={(dish) => void add(slot, toPlateItem(dish, dish.portion))}
          />
        </div>
        <div className="my-6 border-t border-line" />
        {items.length === 0 ? (
          <p className="py-6 text-muted">
            Nothing here yet. Search for what the mess served at {slot.toLowerCase()}.
          </p>
        ) : (
          <ul className="divide-y divide-line">
            {items.map((item, i) => (
              <li key={`${item.id}-${item.portion}`} className="flex items-center gap-3 py-2">
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">
                    {item.name}
                    {item.qty > 1 && <span className="num"> x{item.qty}</span>}
                  </p>
                  <p className="text-sm text-muted">
                    {item.portion}
                    {item.cost > 0 && `, ₹${item.cost}`}
                  </p>
                </div>
                <span className="num font-semibold">{item.protein}g</span>
                <Button
                  variant="ghost"
                  size="icon"
                  disabled={saving}
                  aria-label={`Add one more ${item.name}`}
                  onClick={() => {
                    const one = (n: number) => n / item.qty;
                    void add(
                      slot,
                      toPlateItem(
                        {
                          ...item,
                          protein: one(item.protein),
                          calories: one(item.calories),
                          carbs: one(item.carbs),
                          fats: one(item.fats),
                        },
                        item.portion,
                        1,
                        one(item.cost)
                      )
                    );
                  }}
                >
                  <Plus aria-hidden />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  disabled={saving}
                  aria-label={`Remove ${item.name}`}
                  onClick={() => void remove(slot, i)}
                >
                  <X aria-hidden />
                </Button>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <div className="space-y-4">
        <Card as="section" aria-label="Today's total">
          <h2 className="text-lg">Today so far</h2>
          <p className="big mt-4 text-6xl">
            {totals.protein}
            <span className="text-3xl text-muted">
              {target !== null && ` / ${target}`} g
            </span>
          </p>
          {target !== null && (
            <SegmentedBar
              value={totals.protein}
              max={target}
              label="Protein eaten today, in grams"
              className="mt-4"
            />
          )}
          <p className="num mt-4 text-sm">
            {totals.calories.toLocaleString("en-IN")} kcal, {totals.carbs}g carbs, {totals.fats}g fat
          </p>
          {target === null && (
            <p className="mt-3 text-sm text-muted">
              Set a target below, or add your weight in Settings.
            </p>
          )}
        </Card>

        {addOn && (
          <Card as="section" tone="sky">
            <h2 className="text-2xl">
              {addOn.coversGap ? "Cheapest way to finish" : "Gets you closest"}
            </h2>
            <p className="mt-3 text-lg font-semibold">
              {addOn.servings > 1 && `${addOn.servings} x `}
              {addOn.source.name}, {addOn.source.serving}
            </p>
            <p className="big mt-3 text-4xl">
              {Math.round(addOn.protein)}g for ₹{addOn.cost}
            </p>
            <p className="mt-2 text-sm">{addOn.source.note}</p>
            <Button
              
              className="mt-4 w-full"
              disabled={saving}
              onClick={() =>
                void add(
                  slot,
                  toPlateItem(addOn.source, addOn.source.serving, addOn.servings, addOn.source.price)
                )
              }
            >
              <Plus aria-hidden /> Add to {slot.toLowerCase()}
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}
