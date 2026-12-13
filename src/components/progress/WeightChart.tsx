"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatDay } from "@/lib/dates";

const tick = { fontSize: 12, fill: "var(--muted)" };
const shortDay = (date: string) => formatDay(date, { day: "numeric", month: "short" });

export function WeightChart({ points }: { points: Array<{ date: string; weight: number }> }) {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={points} margin={{ top: 10, right: 28, left: -12, bottom: 0 }}>
          <CartesianGrid stroke="var(--line)" vertical={false} />
          <XAxis dataKey="date" tickFormatter={shortDay} tick={tick} axisLine={false} tickLine={false} minTickGap={24} />
          <YAxis domain={["dataMin - 1", "dataMax + 1"]} tickFormatter={(v: number) => v.toFixed(0)} tick={tick} axisLine={false} tickLine={false} width={52} />
          <Tooltip
            formatter={(value) => [`${value} kg`, "Weight"]}
            labelFormatter={(label) => shortDay(String(label))}
            contentStyle={{
              background: "var(--card)",
              color: "var(--ink)",
              border: "1px solid var(--line)",
              borderRadius: 18,
            }}
            itemStyle={{ color: "var(--ink)" }}
          />
          <Line
            type="monotone"
            dataKey="weight"
            stroke="var(--olive)"
            strokeWidth={3}
            dot={{ r: 4, fill: "var(--card)", stroke: "var(--olive)", strokeWidth: 2 }}
            activeDot={{ r: 6, fill: "var(--olive)", stroke: "var(--card)", strokeWidth: 2 }}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
