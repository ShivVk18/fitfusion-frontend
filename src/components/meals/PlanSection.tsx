"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { api, errorText } from "@/lib/api-client";
import type { FoodPreference } from "@/lib/food";
import type { DietPlan } from "@/lib/meals";

const DIET_TYPE: Record<FoodPreference, string> = {
  veg: "Vegetarian",
  egg: "Eggetarian",
  nonveg: "Non-Vegetarian",
};

/** Daily target and the AI meal plan. Both are saved as the latest diet record. */
export function PlanSection({
  plan,
  target,
  preference,
  monthlyLimit,
}: {
  plan: DietPlan | null;
  target: number | null;
  preference: FoodPreference | null;
  monthlyLimit: number | null;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState<"target" | "plan" | "delete" | null>(null);
  const [setup, setSetup] = useState("Hostel mess, no kitchen");
  const [protein, setProtein] = useState("");

  async function run(kind: NonNullable<typeof busy>, work: () => Promise<unknown>, done: string) {
    setBusy(kind);
    try {
      await work();
      toast.success(done);
      router.refresh();
    } catch (error) {
      toast.error(errorText(error));
    } finally {
      setBusy(null);
    }
  }

  return (
    <section aria-labelledby="plan-title">
      <h2 id="plan-title" className="text-4xl sm:text-5xl">
        Your daily plan
      </h2>
      <div className="mt-6 grid items-start gap-4 bento:grid-cols-2">
        <Card className="hover:translate-none">
          <CardTitle>Protein target</CardTitle>
          <p className="mt-3 text-muted">
            {target === null
              ? "A good start is 1.6g for every kilo you weigh."
              : `Right now it is ${target}g a day.`}
          </p>
          <form
            className="mt-5 flex items-end gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              void run(
                "target",
                async () => {
                  await api("/diet", {
                    method: "POST",
                    body: {
                      calories: plan?.calories ?? "0",
                      protein: `${Number(protein)}g`,
                      dietType: "My target",
                      meals: plan?.meals ?? [],
                    },
                  });
                  setProtein("");
                },
                "Target saved"
              );
            }}
          >
            <Field label="Grams a day" className="flex-1">
              <Input
                type="number"
                inputMode="numeric"
                required
                min={30}
                max={300}
                className="num"
                value={protein}
                onChange={(e) => setProtein(e.target.value)}
              />
            </Field>
            <Button type="submit" variant="outline" disabled={busy !== null}>
              Save
            </Button>
          </form>
        </Card>

        <Card className="hover:translate-none">
          <CardTitle>Ask AI for a meal plan</CardTitle>
          <p className="mt-3 text-muted">
            It uses your goal, what you eat and your budget. It also sets your protein target.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end">
            <Field label="Where you eat" className="flex-1">
              <Select value={setup} onChange={(e) => setSetup(e.target.value)}>
                <option>Hostel mess, no kitchen</option>
                <option>PG food, kettle only</option>
                <option>Shared flat with a stove</option>
              </Select>
            </Field>
            <Button
              disabled={busy !== null}
              onClick={() =>
                void run(
                  "plan",
                  async () => {
                    const result = await api("/ai/diet-plan", {
                      method: "POST",
                      body: {
                        dietType: DIET_TYPE[preference ?? "veg"],
                        livingSetup: setup,
                        wheyScoops: "Only if it fits the budget",
                        budgetLevel: monthlyLimit
                          ? `Rs ${monthlyLimit} a month for extra food`
                          : "Very tight student budget",
                      },
                    });
                    await api("/diet", { method: "POST", body: result });
                  },
                  "Meal plan ready"
                )
              }
            >
              {busy === "plan" ? "Cooking..." : "Make my plan"}
            </Button>
          </div>
        </Card>
      </div>

      {plan && plan.meals.length > 0 && (
        <Card className="mt-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <CardTitle>Today could look like this</CardTitle>
              <p className="num mt-2 text-sm">
                {plan.protein} protein, {plan.calories} kcal
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Delete this meal plan"
              disabled={busy !== null}
              onClick={() =>
                void run("delete", () => api(`/diet/${plan.id}`, { method: "DELETE" }), "Plan deleted")
              }
            >
              <Trash2 aria-hidden />
            </Button>
          </div>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 bento:grid-cols-4">
            {plan.meals.map((meal, i) => (
              <li key={`${meal.name}-${i}`} className="tile p-4">
                <p className="flex justify-between gap-2 font-extrabold">
                  {meal.name} <span className="num">{meal.protein}</span>
                </p>
                <ul className="mt-2 space-y-1 text-sm">
                  {meal.items.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </section>
  );
}
