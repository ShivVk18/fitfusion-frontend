"use client";

import { BudgetPlanner } from "@/components/meals/BudgetPlanner";
import { MealBuilder } from "@/components/meals/MealBuilder";
import { PlanSection } from "@/components/meals/PlanSection";
import { useBudget } from "@/hooks/useBudget";
import { useMealLog } from "@/hooks/useMealLog";
import type { DietPlan, MealLog, MealSlot } from "@/lib/meals";

export function MealsScreen({
  mealLog,
  slot,
  target,
  addOnSpend,
  plan,
  initialQuery,
}: {
  initialQuery: string;
  mealLog: MealLog | null;
  slot: MealSlot;
  target: number | null;
  addOnSpend: number;
  plan: DietPlan | null;
}) {
  const budget = useBudget(addOnSpend);
  const plate = useMealLog(mealLog);
  return (
    <div className="space-y-16">
      <MealBuilder plate={plate} budget={budget} target={target} initialSlot={slot} initialQuery={initialQuery} />
      <BudgetPlanner budget={budget} />
      <PlanSection
        plan={plan}
        target={target}
        preference={budget.preference}
        monthlyLimit={budget.monthlyLimit}
      />
    </div>
  );
}
