"use client";

import React, { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export interface ActivityPoint {
  day: string;
  date: string;
  sessions: number;
  minutes: number;
  volume: number;
}

export function WeeklyActivityChart({
  weeklySeries,
  monthlySeries,
  targetDaysPerWeek,
}: {
  weeklySeries: ActivityPoint[];
  monthlySeries: ActivityPoint[];
  targetDaysPerWeek: number;
}) {
  const [range, setRange] = useState<"weekly" | "monthly">("weekly");
  const [metric, setMetric] = useState<"minutes" | "volume" | "sessions">(
    "minutes"
  );

  const series = range === "weekly" ? weeklySeries : monthlySeries;
  const hasAny = series.some((d) => d[metric] > 0);
  const maxVal = Math.max(...series.map((d) => d[metric]), 0);
  const totalSessions = series.reduce((acc, d) => acc + d.sessions, 0);
  const totalMinutes = series.reduce((acc, d) => acc + d.minutes, 0);
  const totalVolume = series.reduce((acc, d) => acc + d.volume, 0);

  return (
    <div className="rounded-2xl border border-[#E8E9E3] bg-white p-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777A73]">
            Training Analytics
          </p>
          <h2 className="mt-1 font-heading text-base font-semibold text-[#171916]">
            {range === "weekly" ? "Weekly" : "Monthly"} Activity &amp; Volume
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Metric Selector */}
          <div className="inline-flex rounded-lg border border-[#E8E9E3] bg-[#F7F7F3] p-0.5 text-[11px]">
            {(
              [
                { id: "minutes", label: "Duration" },
                { id: "volume", label: "Volume" },
                { id: "sessions", label: "Sessions" },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMetric(m.id)}
                className={`rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                  metric === m.id
                    ? "bg-white text-[#171916]"
                    : "text-[#777A73] hover:text-[#171916]"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* Weekly / Monthly Toggle */}
          <div className="inline-flex rounded-lg border border-[#E8E9E3] bg-[#F7F7F3] p-0.5 text-[11px]">
            <button
              type="button"
              onClick={() => setRange("weekly")}
              className={`rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                range === "weekly"
                  ? "bg-[#171916] text-white"
                  : "text-[#777A73] hover:text-[#171916]"
              }`}
            >
              Weekly
            </button>
            <button
              type="button"
              onClick={() => setRange("monthly")}
              className={`rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                range === "monthly"
                  ? "bg-[#171916] text-white"
                  : "text-[#777A73] hover:text-[#171916]"
              }`}
            >
              Monthly
            </button>
          </div>
        </div>
      </div>

      {/* Summary Bar */}
      <div className="mt-4 grid grid-cols-3 gap-3 border-y border-[#E8E9E3] py-3 text-xs">
        <div>
          <p className="text-[11px] text-[#777A73]">Sessions</p>
          <p className="mt-0.5 font-heading font-semibold tabular-nums text-[#171916]">
            {totalSessions}{" "}
            {range === "weekly" && (
              <span className="font-normal text-[#777A73]">
                / {targetDaysPerWeek} target
              </span>
            )}
          </p>
        </div>
        <div>
          <p className="text-[11px] text-[#777A73]">Duration</p>
          <p className="mt-0.5 font-heading font-semibold tabular-nums text-[#171916]">
            {totalMinutes} min
          </p>
        </div>
        <div>
          <p className="text-[11px] text-[#777A73]">Volume</p>
          <p className="mt-0.5 font-heading font-semibold tabular-nums text-[#171916]">
            {totalVolume.toLocaleString()} kg
          </p>
        </div>
      </div>

      <div className="mt-4 h-48 w-full">
        {!hasAny ? (
          <div className="flex h-full items-center justify-center rounded-xl border border-dashed border-[#E8E9E3] bg-[#F7F7F3]/50 text-xs text-[#777A73]">
            No {range} {metric} data logged yet. Complete a workout to populate
            this chart.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={series}
              margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
            >
              <CartesianGrid
                stroke="#E8E9E3"
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: "#777A73" }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: "#777A73" }}
              />
              <Tooltip
                cursor={{ fill: "#F7F7F3" }}
                contentStyle={{
                  backgroundColor: "#171916",
                  border: "none",
                  borderRadius: "8px",
                  color: "#FFFFFF",
                  fontSize: "12px",
                }}
                formatter={(value) => [
                  metric === "minutes"
                    ? `${value} min`
                    : metric === "volume"
                      ? `${value} kg`
                      : `${value} sessions`,
                  metric.charAt(0).toUpperCase() + metric.slice(1),
                ]}
              />
              <Bar dataKey={metric} radius={[6, 6, 0, 0]} maxBarSize={36}>
                {series.map((entry, idx) => (
                  <Cell
                    key={idx}
                    fill={
                      maxVal > 0 && entry[metric] === maxVal
                        ? "#C8EF55"
                        : "#171916"
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
