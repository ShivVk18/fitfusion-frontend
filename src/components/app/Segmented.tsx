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
      className={cn("flex flex-wrap rounded-[14px] border-2 border-edge bg-card p-1", className)}
    >
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={option.id === value}
          onClick={() => onChange(option.id)}
          className={cn(
            "min-h-11 flex-1 rounded-[10px] px-4 font-bold whitespace-nowrap",
            option.id === value ? "bg-ink text-bg" : "hover:bg-soft"
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
