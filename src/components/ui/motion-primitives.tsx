"use client";

import * as m from "motion/react-m";
import { cn } from "@/lib/utils";

const EASE = [0.2, 0.7, 0.2, 1] as const;

/** Fades a block up once, when it scrolls into view. `index` staggers siblings. */
export function Rise({
  children,
  index = 0,
  quick = false,
  className,
}: {
  children: React.ReactNode;
  index?: number;
  /** For screens people open many times a day, where a slow fade feels like loading. */
  quick?: boolean;
  className?: string;
}) {
  return (
    <m.div
      initial={{ opacity: 0, y: quick ? 8 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: quick ? 0.2 : 0.85, delay: index * (quick ? 0.02 : 0.065), ease: EASE }}
      className={className}
    >
      {children}
    </m.div>
  );
}

/** Scoreboard progress: filled blocks instead of a thin bar. */
export function SegmentedBar({
  value,
  max,
  segments = 12,
  label,
  still = false,
  className,
}: {
  value: number;
  max: number;
  segments?: number;
  label: string;
  /** Shows the filled blocks straight away, without the fill animation. */
  still?: boolean;
  className?: string;
}) {
  const ratio = max > 0 ? Math.min(1, Math.max(0, value / max)) : 0;
  // Any progress at all should light at least one block.
  const filled = ratio > 0 ? Math.max(1, Math.round(ratio * segments)) : 0;
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={Math.round(max)}
      aria-valuenow={Math.round(Math.min(value, max))}
      className={cn("flex h-5 gap-1", className)}
    >
      {Array.from({ length: segments }, (_, i) => (
        <span
          key={i}
          className="relative flex-1 overflow-hidden rounded-[4px] border-2 border-edge bg-soft"
        >
          {i < filled && still && <span className="absolute inset-0 bg-volt" />}
          {i < filled && !still && (
            <m.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.12, delay: i * 0.04 }}
              className="absolute inset-0 bg-volt"
            />
          )}
        </span>
      ))}
    </div>
  );
}

/** Seven (or any number of) volt columns that grow from the floor on first view. */
export function GrowBars({
  bars,
  unit,
  className,
}: {
  bars: Array<{ label: string; value: number }>;
  unit: string;
  className?: string;
}) {
  const max = Math.max(1, ...bars.map((b) => b.value));
  return (
    <ul className={cn("flex h-40 items-stretch gap-2", className)}>
      {bars.map((bar, i) => (
        <li
          key={`${bar.label}-${i}`}
          className="flex min-w-0 flex-1 flex-col justify-end gap-1.5 text-center"
        >
          <span className="sr-only">
            {bar.label}: {bar.value.toLocaleString("en-IN")} {unit}
          </span>
          <div aria-hidden className="flex min-h-0 flex-1 items-end">
            {bar.value > 0 ? (
              <m.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: i * 0.05, ease: EASE }}
                style={{ height: `${Math.max(8, (bar.value / max) * 100)}%` }}
                className="w-full origin-bottom rounded-t-lg border-2 border-[#111] bg-volt"
              />
            ) : (
              <div className="h-1.5 w-full rounded-full bg-soft" />
            )}
          </div>
          <span aria-hidden className="label-mono text-muted">
            {bar.label}
          </span>
        </li>
      ))}
    </ul>
  );
}
