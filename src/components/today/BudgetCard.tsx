"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { CountUp } from "@/components/ui/motion-primitives";
import { buttonVariants } from "@/components/ui/button";
import { useBudget } from "@/hooks/useBudget";

const WIDTH = 240;
const waveY = (x: number) => 30 - 14 * Math.sin((x / WIDTH) * Math.PI * 2.4);
const WAVE = Array.from({ length: 49 }, (_, i) => {
  const x = (i / 48) * WIDTH;
  return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${waveY(x).toFixed(1)}`;
}).join("");

/** A soft wave with a dot that moves right as the month's money gets used. */
function SpendWave({ used }: { used: number }) {
  const x = 7 + Math.min(1, Math.max(0, used)) * (WIDTH - 14);
  return (
    <svg aria-hidden viewBox={`0 0 ${WIDTH} 60`} className="my-5 w-full overflow-visible" fill="none">
      <path d={WAVE} stroke="var(--line)" strokeWidth="3" strokeLinecap="round" />
      <path
        d={WAVE}
        stroke="var(--olive)"
        strokeWidth="3"
        strokeLinecap="round"
        style={{ clipPath: `inset(-10px ${WIDTH - x}px -10px -10px)` }}
      />
      <circle cx={x} cy={waveY(x)} r="7" fill="var(--olive)" stroke="var(--card)" strokeWidth="3" />
    </svg>
  );
}

const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export function BudgetCard({ addOnSpend, month }: { addOnSpend: number; month: string }) {
  const { monthlyLimit, spent } = useBudget(addOnSpend);

  return (
    <Card as="section" className="flex h-full flex-col">
      <h2 className="text-lg">Food budget</h2>
      {monthlyLimit === null ? (
        <>
          <p className="mt-4 mb-6 text-muted">
            Tell me what you can spend on extra food each month. I&apos;ll keep my
            suggestions under it.
          </p>
          <Link
            href="/nutrition#budget"
            className={buttonVariants({ variant: "outline", size: "sm", className: "mt-auto w-full" })}
          >
            Set a budget
          </Link>
        </>
      ) : (
        <>
          <p className="num mt-1 text-sm text-muted">
            {month} · {rupees(monthlyLimit)} limit
          </p>
          <SpendWave used={spent / monthlyLimit} />
          <p className="big mt-auto text-5xl">
            ₹<CountUp id="budget" value={spent} />
          </p>
          <p className="num mt-2 text-muted">
            {spent > monthlyLimit
              ? `${rupees(spent - monthlyLimit)} over. Stick to mess food.`
              : `${rupees(monthlyLimit - spent)} left`}
          </p>
        </>
      )}
    </Card>
  );
}
