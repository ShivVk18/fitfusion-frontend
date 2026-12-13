"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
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
      initial={{ opacity: 0, y: quick ? 10 : 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: quick ? 0.35 : 0.95, delay: index * (quick ? 0.03 : 0.07), ease: EASE }}
      className={cn("min-w-0", className)}
    >
      {children}
    </m.div>
  );
}

/** Numbers that already counted up since the app was opened, so going back to a tab shows them at once. */
const counted = new Set<string>();

/** Counts up from 0 the first time it is seen, then moves from the old value to the new one. */
export function CountUp({
  value,
  decimals = 0,
  id,
}: {
  value: number;
  decimals?: number;
  /** Set it on numbers that should count up once per visit, not on every page change. */
  id?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const still = useReducedMotion();
  const [shown, setShown] = useState(() => (id && counted.has(id) ? value : 0));
  const current = useRef(shown);

  useEffect(() => {
    if (!seen) return;
    if (id) counted.add(id);
    const from = current.current;
    if (from === value) return;
    const length = still ? 0 : 1000;
    let start = 0;
    let frame = requestAnimationFrame(function step(now) {
      start ||= now;
      const t = length === 0 ? 1 : Math.min(1, (now - start) / length);
      current.current = from + (value - from) * (1 - (1 - t) ** 3);
      setShown(current.current);
      if (t < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [id, seen, still, value]);

  const format = (n: number) =>
    n.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return (
    <span ref={ref}>
      <span aria-hidden>{format(shown)}</span>
      <span className="sr-only">{format(value)}</span>
    </span>
  );
}

/** Progress as filled blocks, lit one at a time. */
export function SegmentedBar({
  value,
  max,
  segments = 12,
  label,
  className,
}: {
  value: number;
  max: number;
  segments?: number;
  label: string;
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
      className={cn("flex h-7 gap-1", className)}
    >
      {Array.from({ length: segments }, (_, i) => (
        <span key={i} className="relative min-w-0 flex-1 overflow-hidden rounded-full bg-line">
          {i < filled && (
            <m.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.15, delay: i * 0.03 }}
              className="absolute inset-0 bg-olive"
            />
          )}
        </span>
      ))}
    </div>
  );
}

/** Seven (or any number of) olive columns that grow from the floor on first view. */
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
    <ul className={cn("flex h-36 items-stretch gap-2", className)}>
      {bars.map((bar, i) => (
        <li
          key={`${bar.label}-${i}`}
          className="flex min-w-0 flex-1 flex-col justify-end gap-2 text-center"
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
                className="w-full origin-bottom rounded-[10px] bg-olive"
              />
            ) : (
              <div className="h-1.5 w-full rounded-full bg-line" />
            )}
          </div>
          <span aria-hidden className="text-xs text-muted">
            {bar.label}
          </span>
        </li>
      ))}
    </ul>
  );
}
