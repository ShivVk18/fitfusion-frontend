import React from "react";

export function MacroProgress({
  label,
  valueLabel,
  percentage,
  barColor = "bg-[#171916]",
}: {
  label: string;
  valueLabel: string;
  percentage: number;
  barColor?: string;
}) {
  const clamped = Math.min(100, Math.max(0, percentage));

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-[#171916]">{label}</span>
        <span className="tabular-nums text-[#777A73]">{valueLabel}</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F0F1EC]">
        <div
          className={`h-full rounded-full transition-all duration-300 ${barColor}`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
