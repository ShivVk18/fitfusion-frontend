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

const tick = { fontSize: 12, fill: "var(--muted)", fontFamily: "var(--font-mono)" };
const shortDay = (date: string) => formatDay(date, { day: "numeric", month: "short" });

export function WeightChart({ points }: { points: Array<{ date: string; weight: number }> }) {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={points} margin={{ top: 10, right: 28, left: -12, bottom: 0 }}>
          <CartesianGrid stroke="var(--soft)" strokeWidth={2} vertical={false} />
          <XAxis dataKey="date" tickFormatter={shortDay} tick={tick} axisLine={false} tickLine={false} minTickGap={24} />
          <YAxis domain={["dataMin - 1", "dataMax + 1"]} tickFormatter={(v: number) => v.toFixed(0)} tick={tick} axisLine={false} tickLine={false} width={52} />
          <Tooltip
            formatter={(value) => [`${value} kg`, "Weight"]}
            labelFormatter={(label) => shortDay(String(label))}
            contentStyle={{
              background: "var(--card)",
              color: "var(--ink)",
              border: "2px solid var(--edge)",
              borderRadius: 12,
              fontWeight: 700,
            }}
            itemStyle={{ color: "var(--ink)" }}
          />
          <Line
            type="linear"
            dataKey="weight"
            stroke="var(--ink)"
            strokeWidth={3}
            dot={{ r: 5, fill: "#C6F432", stroke: "#111", strokeWidth: 2 }}
            activeDot={{ r: 7, fill: "#C6F432", stroke: "#111", strokeWidth: 2 }}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
