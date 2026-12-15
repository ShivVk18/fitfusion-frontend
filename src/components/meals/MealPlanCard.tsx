"use client";

import { Cookie, Download, Dumbbell, Moon, Sun, Sunrise, Trash2, Utensils, type LucideIcon } from "lucide-react";
import * as m from "motion/react-m";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Rise } from "@/components/ui/motion-primitives";
import type { DietPlan } from "@/lib/meals";

const EASE = [0.2, 0.7, 0.2, 1] as const;

/** Five olive-to-lime shades, so each meal has its own colour in the protein bar. */
const SHADES = ["#5F7419", "#8FA82C", "#AFC64A", "#C8DD5E", "#D9F36B", "#7A8F22"];

function mealIcon(name: string): LucideIcon {
  const n = name.toLowerCase();
  if (/breakfast|morning/.test(n)) return Sunrise;
  if (/lunch/.test(n)) return Sun;
  if (/workout|gym|shake/.test(n)) return Dumbbell;
  if (/dinner|night/.test(n)) return Moon;
  if (/snack|evening/.test(n)) return Cookie;
  return Utensils;
}

/** "50g" or "50 g protein" becomes 50; anything else 0. */
const grams = (text?: string) => Number.parseFloat(text ?? "") || 0;

export function MealPlanCard({
  plan,
  busy,
  downloading,
  onDownload,
  onDelete,
}: {
  plan: DietPlan;
  busy: boolean;
  downloading: boolean;
  onDownload: () => void;
  onDelete: () => void;
}) {
  const perMeal = plan.meals.map((meal) => grams(meal.protein));
  const total = perMeal.reduce((a, b) => a + b, 0) || 1;

  return (
    <Card className="mt-4 overflow-hidden p-0 hover:translate-none sm:p-0">
      <div className="surface-sky p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-muted">Today could look like this</p>
            <div className="mt-3 flex flex-wrap items-baseline gap-x-8 gap-y-2">
              <p className="big text-6xl sm:text-7xl">
                {grams(plan.protein) || plan.protein}
                <span className="text-xl text-muted"> g protein</span>
              </p>
              <p className="big text-4xl sm:text-5xl">
                {plan.calories}
                <span className="text-xl text-muted"> kcal</span>
              </p>
              <p className="big text-4xl sm:text-5xl">
                {plan.meals.length}
                <span className="text-xl text-muted"> meals</span>
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Button size="sm" disabled={busy} onClick={onDownload} className="pr-5">
              <Download aria-hidden className="text-lime" />
              <span className="max-sm:sr-only">{downloading ? "Making chart..." : "Download chart"}</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Delete this meal plan"
              disabled={busy}
              onClick={onDelete}
              className="bg-[var(--glass)] hover:bg-[var(--glass)]"
            >
              <Trash2 aria-hidden />
            </Button>
          </div>
        </div>

        {/* Where the day's protein comes from, one segment per meal. */}
        <div className="mt-7">
          <div
            role="img"
            aria-label={`Protein by meal: ${plan.meals.map((meal, i) => `${meal.name} ${perMeal[i]} g`).join(", ")}`}
            className="flex h-3 gap-1 overflow-hidden rounded-full"
          >
            {plan.meals.map((meal, i) =>
              perMeal[i] > 0 ? (
                <m.span
                  key={`${meal.name}-${i}`}
                  className="h-full origin-left rounded-full"
                  style={{ flexGrow: perMeal[i], flexBasis: 0, background: SHADES[i % SHADES.length] }}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.15 + i * 0.12, ease: EASE }}
                />
              ) : null
            )}
          </div>
          <ul aria-hidden className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
            {plan.meals.map((meal, i) => (
              <li key={`${meal.name}-${i}`} className="flex items-center gap-2">
                <span className="size-2.5 rounded-full" style={{ background: SHADES[i % SHADES.length] }} />
                {meal.name} · {Math.round((perMeal[i] / total) * 100)}%
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ol className="grid gap-3 p-4 sm:p-6 sm:[grid-template-columns:repeat(auto-fit,minmax(220px,1fr))]">
        {plan.meals.map((meal, i) => {
          const Icon = mealIcon(meal.name);
          return (
            <li key={`${meal.name}-${i}`} className="min-w-0">
              <Rise index={i} className="h-full">
                <article className="group flex h-full flex-col rounded-[24px] bg-chip p-5 transition-[translate,box-shadow] duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:-translate-y-1 hover:shadow-[var(--hover-shadow)]">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      aria-hidden
                      className="grid size-11 place-items-center rounded-full bg-card transition-colors duration-300 group-hover:bg-lime group-hover:text-night"
                    >
                      <Icon className="size-5" strokeWidth={1.7} />
                    </span>
                    {meal.protein && <span className="pill pill-lime num text-sm">{meal.protein}</span>}
                  </div>
                  <h3 className="mt-4 text-xl">{meal.name}</h3>
                  {meal.time && <p className="num text-sm text-muted">{meal.time}</p>}
                  <ul className="mt-4 space-y-2.5 text-[15px] leading-snug">
                    {meal.items.map((item, j) => (
                      <li key={j} className="flex gap-2.5">
                        <span aria-hidden className="mt-[7px] size-1.5 shrink-0 rounded-full bg-olive" />
                        <span className="min-w-0">{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Rise>
            </li>
          );
        })}
      </ol>
    </Card>
  );
}
