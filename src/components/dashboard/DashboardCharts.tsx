"use client";

import React from "react";
import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";

interface WeeklyDatum {
  day: string;
  date: string;
  sessions: number;
  minutes: number;
}

export function DarkActivityBarChart({ data }: { data: WeeklyDatum[] }) {
  const maxMins = Math.max(...data.map((d) => d.minutes), 0);

  return (
    <div className="h-40 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 4, left: 4, bottom: 0 }}>
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: "#9B9D96" }}
          />
          <Tooltip
            cursor={{ fill: "rgba(255,255,255,0.04)" }}
            contentStyle={{
              backgroundColor: "#FFFFFF",
              border: "none",
              borderRadius: "9999px",
              padding: "4px 10px",
              color: "#181A18",
              fontSize: "11px",
            }}
            formatter={(value) => [`${value} min`, "Duration"]}
          />
          <Bar dataKey="minutes" radius={[999, 999, 999, 999]} barSize={20}>
            {data.map((entry, idx) => {
              const isPeak = maxMins > 0 && entry.minutes === maxMins;
              const isSecond =
                !isPeak && entry.minutes > 0 && entry.minutes >= maxMins * 0.6;
              return (
                <Cell
                  key={idx}
                  fill={
                    isPeak
                      ? "#D5F16A"
                      : isSecond
                        ? "#BDB7F7"
                        : entry.minutes > 0
                          ? "#383B37"
                          : "#262825"
                  }
                />
              );
            })}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function WellnessDotMatrix({ score }: { score: number }) {
  // 8 columns x 6 rows dot matrix representing readiness intensity
  const cols = 8;
  const rows = 6;
  const filledRowsPerCol = [3, 4, 2, 5, 4, 6, 3, 5];
  const threshold = Math.round((score / 100) * rows);

  return (
    <div className="grid grid-cols-8 gap-1.5 pt-2" aria-label="Readiness matrix">
      {Array.from({ length: cols }).map((_, colIdx) => (
        <div key={colIdx} className="flex flex-col-reverse gap-1.5">
          {Array.from({ length: rows }).map((_, rowIdx) => {
            const active =
              rowIdx < Math.min(filledRowsPerCol[colIdx], Math.max(1, threshold));
            return (
              <span
                key={rowIdx}
                className={`h-2.5 w-2.5 rounded-full transition-colors ${
                  active
                    ? colIdx % 3 === 0
                      ? "bg-[#BDB7F7]"
                      : "bg-[#D5F16A]"
                    : "bg-[#F0F1EC]"
                }`}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
