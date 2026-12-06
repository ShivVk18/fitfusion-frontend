"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Line, LineChart, ResponsiveContainer, Tooltip } from "recharts";

export function BodyMetricsCard({
  currentWeight,
  startWeight,
  trend,
  history,
}: {
  currentWeight: string | null;
  startWeight: string | null;
  trend: string;
  history: Array<{ date: string; weight: number }>;
}) {
  const curr = currentWeight ? parseFloat(currentWeight) : null;
  const start = startWeight ? parseFloat(startWeight) : null;
  const delta =
    curr !== null && start !== null ? Number((curr - start).toFixed(1)) : null;

  return (
    <Link
      href="/progress"
      className="flex flex-col justify-between rounded-2xl border border-[#E8E9E3] bg-white p-5 transition-colors hover:border-[#191A18]/25"
    >
      <div>
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777A73]">
            Body Metrics
          </span>
          <ArrowUpRight className="h-4 w-4 text-[#777A73]" />
        </div>

        <div className="mt-3 flex items-baseline justify-between">
          <p className="font-heading text-2xl font-semibold tabular-nums text-[#191A18]">
            {curr !== null ? `${curr} kg` : "—"}
          </p>
          {delta !== null && (
            <span className="text-xs font-medium tabular-nums text-[#777A73]">
              {delta > 0 ? `+${delta}` : delta} kg ({trend})
            </span>
          )}
        </div>
      </div>

      <div className="mt-4 h-16 w-full">
        {history.length >= 2 ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={history}>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#191A18",
                  border: "none",
                  borderRadius: "8px",
                  color: "#FFFFFF",
                  fontSize: "11px",
                }}
                formatter={(v) => [`${v} kg`, "Weight"]}
              />
              <Line
                type="monotone"
                dataKey="weight"
                stroke="#191A18"
                strokeWidth={2}
                dot={{ r: 2.5, fill: "#D5F36A", stroke: "#191A18", strokeWidth: 1 }}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-full items-center justify-center rounded-lg border border-dashed border-[#E8E9E3] text-[11px] text-[#777A73]">
            Log 2+ check-ins to view weight trend
          </div>
        )}
      </div>
    </Link>
  );
}
