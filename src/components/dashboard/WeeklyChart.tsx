"use client";

import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface WeeklyDatum {
  day: string;
  date: string;
  sessions: number;
  minutes: number;
}

export function WeeklyChart({ data }: { data: WeeklyDatum[] }) {
  const hasAny = data.some((d) => d.minutes > 0 || d.sessions > 0);

  if (!hasAny) {
    return (
      <div className="flex h-44 items-center justify-center rounded-lg border border-dashed border-[#E8E8E5] bg-[#F5F5F3]/50 text-xs text-[#858585]">
        Log your first workout this week to see your daily activity chart.
      </div>
    );
  }

  return (
    <div className="h-44 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: "#858585" }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: "#858585" }}
          />
          <Tooltip
            cursor={{ fill: "#F5F5F3" }}
            contentStyle={{
              backgroundColor: "#171717",
              border: "none",
              borderRadius: "8px",
              color: "#FFFFFF",
              fontSize: "12px",
            }}
            formatter={(value) => [`${value} min`, "Duration"]}
          />
          <Bar dataKey="minutes" fill="#171717" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
