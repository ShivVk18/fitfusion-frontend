"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { SegmentedBar } from "@/components/ui/motion-primitives";
import { buttonVariants } from "@/components/ui/button";
import { useBudget } from "@/hooks/useBudget";
import { rankSources } from "@/lib/food";

export function BudgetCard({ addOnSpend }: { addOnSpend: number }) {
  const budget = useBudget(addOnSpend);
  const cheapest = rankSources(budget.prices, budget.preference ?? "veg")[0];
  const over = budget.monthlyLimit !== null && budget.spent > budget.monthlyLimit;

  return (
    <Card as="section" className="flex h-full flex-col">
      <h2 className="label-mono font-mono">Food budget</h2>
      {budget.monthlyLimit === null ? (
        <>
          <p className="mt-3 flex-1 text-muted">
            Tell me what you can spend on extra food each month. I&apos;ll keep
            my suggestions under it.
          </p>
          <Link
            href="/nutrition#budget"
            className={buttonVariants({ variant: "outline", size: "sm", className: "mt-4 w-full" })}
          >
            Set a budget
          </Link>
        </>
      ) : (
        <>
          <p className="num mt-3 text-2xl font-bold">
            ₹{budget.spent.toLocaleString("en-IN")}{" "}
            <span className="text-base text-muted">
              / ₹{budget.monthlyLimit.toLocaleString("en-IN")}
            </span>
          </p>
          <SegmentedBar
            value={budget.spent}
            max={budget.monthlyLimit}
            segments={10}
            label="Food budget used this month, in rupees"
            className="mt-3"
          />
          <p className="mt-4 text-sm text-muted">
            {over
              ? "You are over this month. Stick to mess food and free water."
              : `Cheapest protein: ${cheapest.name}, ₹${cheapest.costPerGram.toFixed(2)} a gram.`}
          </p>
        </>
      )}
    </Card>
  );
}
