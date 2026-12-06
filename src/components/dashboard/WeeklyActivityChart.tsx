"use client";

import React, { useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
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
  const totalSessions = series.reduce((acc, d) => acc + d.sessions, 0);
  const totalMinutes = series.reduce((acc, d) => acc + d.minutes, 0);
  const totalVolume = series.reduce((acc, d) => acc + d.volume, 0);

  return (
    <div className="rounded-2xl border border-[#E8E8E1] bg-white p-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#85877F]">
            Fitness Activity
          </p>
          <h2 className="mt-1 font-heading text-base font-semibold text-[#191A17]">
            {range === "weekly" ? "Weekly" : "Monthly"} Training Curve
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-[#E8E8E1] bg-[#F5F5F0] p-0.5 text-[11px]">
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
                    ? "bg-white text-[#191A17]"
                    : "text-[#85877F] hover:text-[#191A17]"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="inline-flex rounded-lg border border-[#E8E8E1] bg-[#F5F5F0] p-0.5 text-[11px]">
            <button
              type="button"
              onClick={() => setRange("weekly")}
              className={`rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                range === "weekly"
                  ? "bg-[#191A17] text-white"
                  : "text-[#85877F] hover:text-[#191A17]"
              }`}
            >
              Weekly
            </button>
            <button
              type="button"
              onClick={() => setRange("monthly")}
              className={`rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                range === "monthly"
                  ? "bg-[#191A17] text-white"
                  : "text-[#85877F] hover:text-[#191A17]"
              }`}
            >
              Monthly
            </button>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3 border-y border-[#E8E8E1] py-3 text-xs">
        <div>
          <p className="text-[11px] text-[#85877F]">Sessions</p>
          <p className="mt-0.5 font-heading font-semibold tabular-nums text-[#191A17]">
            {totalSessions}{" "}
            {range === "weekly" && (
              <span className="font-normal text-[#85877F]">
                / {targetDaysPerWeek}
              </span>
            )}
          </p>
        </div>
        <div>
          <p className="text-[11px] text-[#85877F]">Duration</p>
          <p className="mt-0.5 font-heading font-semibold tabular-nums text-[#191A17]">
            {totalMinutes} min
          </p>
        </div>
        <div>
          <p className="text-[11px] text-[#85877F]">Volume</p>
          <p className="mt-0.5 font-heading font-semibold tabular-nums text-[#191A17]">
            {totalVolume.toLocaleString()} kg
          </p>
        </div>
      </div>

      <div className="mt-4 h-48 w-full">
        {!hasAny ? (
          <div className="flex h-full items-center justify-center rounded-xl border border-dashed border-[#E8E8E1] bg-[#F5F5F0]/50 text-xs text-[#85877F]">
            No {range} {metric} data logged yet. Complete a workout to plot your
            curve.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={series}
              margin={{ top: 10, right: 8, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="fitAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#191A17" stopOpacity={0.18} />
                  <stop offset="95%" stopColor="#191A17" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                stroke="#E8E8E1"
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: "#85877F" }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: "#85877F" }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#191A17",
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
              <Area
                type="monotone"
                dataKey={metric}
                stroke="#191A17"
                strokeWidth={2.2}
                fill="url(#fitAreaGrad)"
                activeDot={{ r: 5, fill: "#D5F36A", stroke: "#191A17", strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
