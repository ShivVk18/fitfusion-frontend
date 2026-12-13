"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { api, errorText } from "@/lib/api-client";
import { istDay } from "@/lib/dates";
import {
  MESS_LOG,
  addToMeals,
  plateTotals,
  removeFromMeals,
  type LoggedMeal,
  type MealLog,
  type MealSlot,
  type PlateItem,
} from "@/lib/meals";

/** Today's plate. Changes show at once, then get saved; a failed save is rolled back. */
export function useMealLog(initial: MealLog | null) {
  const router = useRouter();
  const [log, setLog] = useState(initial);
  const [seen, setSeen] = useState(initial);
  const [saving, setSaving] = useState(false);

  // The server sent newer data (after a refresh), so take it.
  if (initial !== seen) {
    setSeen(initial);
    setLog(initial);
  }

  const meals = log?.meals ?? [];

  async function save(next: LoggedMeal[]) {
    const previous = log;
    setLog({ id: log?.id ?? "", date: istDay(), meals: next });
    setSaving(true);
    try {
      const { protein, calories, carbs, fats } = plateTotals(next);
      const body = {
        meals: next,
        calories: `${calories}`,
        protein: `${protein}g`,
        carbs: `${carbs}g`,
        fats: `${fats}g`,
        dietType: MESS_LOG,
        goal: "Eaten",
        date: istDay(),
      };
      const saved = log?.id
        ? await api<{ id: string }>(`/diet/${log.id}`, { method: "PUT", body })
        : await api<{ id: string }>("/diet", { method: "POST", body });
      setLog({ id: saved.id, date: istDay(), meals: next });
      router.refresh();
    } catch (error) {
      setLog(previous);
      toast.error(errorText(error));
    } finally {
      setSaving(false);
    }
  }

  return {
    meals,
    totals: plateTotals(meals),
    saving,
    add: (slot: MealSlot, item: PlateItem) => save(addToMeals(meals, slot, item)),
    remove: (slot: MealSlot, index: number) => save(removeFromMeals(meals, slot, index)),
  };
}
