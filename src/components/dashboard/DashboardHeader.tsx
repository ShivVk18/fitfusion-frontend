import React from "react";

export function DashboardHeader({
  name,
  dateLabel,
}: {
  name: string;
  dateLabel: string;
}) {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777A73]">
          {dateLabel}
        </p>
        <h1 className="mt-1 font-heading text-2xl font-semibold tracking-tight text-[#171916] sm:text-3xl">
          {greeting}, {name}.
        </h1>
        <p className="mt-1 text-sm text-[#777A73]">
          Here&apos;s your fitness snapshot for today.
        </p>
      </div>
    </div>
  );
}
