"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/label";
import { SegmentedBar } from "@/components/ui/motion-primitives";
import type { Budget } from "@/hooks/useBudget";
import { PROTEIN_SOURCES, rankSources } from "@/lib/food";

/** Saves when you leave the box or press Enter. An empty box clears the value. */
function RupeeInput({
  value,
  label,
  onSave,
}: {
  value: number | null;
  label: string;
  onSave: (value: number | null) => void;
}) {
  return (
    <Input
      key={value}
      type="number"
      inputMode="decimal"
      min={0}
      step="any"
      defaultValue={value ?? ""}
      aria-label={label}
      className="num"
      onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
      onBlur={(e) => {
        const typed = parseFloat(e.target.value);
        const next = typed > 0 ? typed : null;
        if (next !== value) onSave(next);
      }}
    />
  );
}

export function BudgetPlanner({ budget }: { budget: Budget }) {
  const [label, setLabel] = useState("");
  const [amount, setAmount] = useState("");
  const ranked = rankSources(budget.prices, budget.preference ?? "nonveg");

  return (
    <section id="budget" aria-labelledby="budget-title">
      <h2 id="budget-title" className="text-4xl sm:text-5xl">
        Protein on a budget
      </h2>
      <div className="mt-6 grid items-start gap-4 bento:grid-cols-[360px_1fr]">
        <Card className="hover:translate-none">
          <label className="block space-y-1.5">
            <span className="label-mono block text-muted">Extra food money per month (₹)</span>
            <RupeeInput
              label="Extra food money per month in rupees"
              value={budget.monthlyLimit}
              onSave={(monthlyLimit) => budget.update({ monthlyLimit })}
            />
          </label>
          {budget.monthlyLimit !== null && (
            <>
              <p className="num mt-5 text-2xl font-bold">
                ₹{budget.spent.toLocaleString("en-IN")}{" "}
                <span className="text-base text-muted">
                  / ₹{budget.monthlyLimit.toLocaleString("en-IN")}
                </span>
              </p>
              <SegmentedBar
                value={budget.spent}
                max={budget.monthlyLimit}
                segments={12}
                label="Food budget used this month, in rupees"
                className="mt-3"
              />
              <p className="mt-3 text-sm text-muted">
                {budget.left > 0
                  ? `About ₹${Math.floor(budget.perDay)} a day is left for this month.`
                  : "Nothing left this month. Stick to mess food."}
              </p>
            </>
          )}
          <div className="perforation -mx-5 my-5 sm:-mx-6" />
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              const rupees = parseFloat(amount);
              if (!(rupees > 0)) return;
              budget.addExpense(label.trim() || "Food", rupees);
              setLabel("");
              setAmount("");
            }}
          >
            <p className="text-sm text-muted">
              Add-ons on your plate are counted already. Log anything else here.
            </p>
            <div className="grid grid-cols-[1fr_96px] gap-3">
              <Field label="What">
                <Input value={label} maxLength={40} placeholder="Canteen" onChange={(e) => setLabel(e.target.value)} />
              </Field>
              <Field label="₹">
                <Input
                  type="number"
                  inputMode="decimal"
                  min={1}
                  step="any"
                  required
                  className="num"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </Field>
            </div>
            <Button type="submit" variant="outline" className="w-full">
              Add spend
            </Button>
          </form>
          {budget.expenses.length > 0 && (
            <ul className="mt-4">
              {budget.expenses.map((expense) => (
                <li key={expense.id} className="flex items-center justify-between gap-2">
                  <span className="min-w-0 truncate font-bold">{expense.label}</span>
                  <span className="num ml-auto">₹{expense.amount}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Remove ${expense.label}`}
                    onClick={() => budget.removeExpense(expense.id)}
                  >
                    <X aria-hidden />
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {ranked.map((source, i) => (
              <Card as="li" key={source.id} tone={i === 0 ? "volt" : "card"} className="flex flex-col">
                <div className="flex items-start justify-between gap-3">
                  <CardTitle>{source.name}</CardTitle>
                  <span className="num text-sm font-bold">#{i + 1}</span>
                </div>
                <p className="num mt-3 text-3xl font-bold">
                  ₹{source.costPerGram.toFixed(2)}
                  <span className="text-sm"> per gram</span>
                </p>
                <p className="mt-1 text-sm">
                  {source.serving} gives {source.protein}g
                </p>
                <p className="mt-2 mb-4 flex-1 text-sm text-muted">{source.note}</p>
                <label className="flex items-center gap-3">
                  <span className="label-mono flex-1">Price per serving, ₹</span>
                  <span className="w-24">
                    <RupeeInput
                      label={`Price of ${source.name} per serving in rupees`}
                      value={source.price}
                      onSave={(price) => {
                        const prices = { ...budget.prices };
                        const usual = PROTEIN_SOURCES.find((s) => s.id === source.id)?.price;
                        if (price === null || price === usual) delete prices[source.id];
                        else prices[source.id] = price;
                        budget.update({ prices });
                      }}
                    />
                  </span>
                </label>
              </Card>
            ))}
          </ol>
          <p className="mt-5 text-sm text-muted">
            Prices are rough guesses. Change them to match your shop and the
            ranking updates. Clear a box to get our guess back.
          </p>
        </div>
      </div>
    </section>
  );
}
