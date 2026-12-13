"use client";

import { cn } from "@/lib/utils";

/** A row of buttons where exactly one is on. */
export function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
  className,
}: {
  label: string;
  options: ReadonlyArray<{ id: T; label: string }>;
  value: T | null;
  onChange: (id: T) => void;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("flex flex-wrap rounded-[26px] bg-card p-1", className)}
    >
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={option.id === value}
          onClick={() => onChange(option.id)}
          className={cn(
            "min-h-11 flex-1 rounded-full px-4 text-[15px] whitespace-nowrap",
            option.id === value ? "bg-ink text-bg" : "hover:bg-chip"
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
