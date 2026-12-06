"use client";

import React, { useState } from "react";
import {
  Bar,
  BarChart,
  Cell,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";

export interface SkillMetric {
  subject: string;
  value: number;
}

export function FitnessSkillsRadar({ data }: { data: SkillMetric[] }) {
  return (
    <div className="h-52 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="52%" outerRadius="70%" data={data}>
          <PolarGrid stroke="rgba(255,255,255,0.12)" />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fill: "#A7AAA2", fontSize: 10 }}
          />
          <Radar
            name="Fitness"
            dataKey="value"
            stroke="#10D16B"
            strokeWidth={2}
            fill="#10D16B"
            fillOpacity={0.22}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

interface WeeklyDatum {
  day: string;
  date: string;
  sessions: number;
  minutes: number;
}

export function WeeklyProgressCardChart({ data }: { data: WeeklyDatum[] }) {
  const [mode, setMode] = useState<"minutes" | "sessions">("minutes");

  const maxVal = Math.max(...data.map((d) => d[mode]), 0);
  const bestDay = data.find((d) => d[mode] === maxVal && maxVal > 0);
  const avg =
    data.length > 0
      ? Math.round(
          data.reduce((acc, d) => acc + d[mode], 0) / data.length
        )
      : 0;

  return (
    <div className="space-y-4">
      <div className="inline-flex rounded-full bg-[#F0F1EC] p-1 text-[11px] font-medium">
        <button
          type="button"
          onClick={() => setMode("minutes")}
          className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
            mode === "minutes"
              ? "bg-white text-[#171917] shadow-2xs"
              : "text-[#777A73]"
          }`}
        >
          Duration
        </button>
        <button
          type="button"
          onClick={() => setMode("sessions")}
          className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
            mode === "sessions"
              ? "bg-white text-[#171917] shadow-2xs"
              : "text-[#777A73]"
          }`}
        >
          Sessions
        </button>
      </div>

      <div className="h-36 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 4, left: 4, bottom: 0 }}>
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "#777A73" }}
            />
            <Tooltip
              cursor={{ fill: "transparent" }}
              contentStyle={{
                backgroundColor: "#171917",
                border: "none",
                borderRadius: "9999px",
                padding: "4px 10px",
                color: "#FFFFFF",
                fontSize: "11px",
              }}
              formatter={(value) => [
                mode === "minutes" ? `${value} min` : `${value} sessions`,
                "",
              ]}
            />
            <Bar dataKey={mode} radius={[999, 999, 999, 999]} barSize={16}>
              {data.map((entry, idx) => {
                const isBest = maxVal > 0 && entry[mode] === maxVal;
                return (
                  <Cell
                    key={idx}
                    fill={
                      isBest
                        ? "#10D16B"
                        : entry[mode] > 0
                          ? "#D9DDD4"
                          : "#F0F1EC"
                    }
                  />
                );
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center justify-between border-t border-[#E8E9E3] pt-3 text-xs">
        <div>
          <p className="text-[11px] text-[#777A73]">Average per day</p>
          <p className="font-heading font-semibold tabular-nums text-[#171917]">
            {avg} {mode === "minutes" ? "min" : "sessions"}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[11px] text-[#777A73]">Best day</p>
          <p className="font-heading font-semibold tabular-nums text-[#171917]">
            {bestDay
              ? `${bestDay.day} (${bestDay[mode]}${
                  mode === "minutes" ? "m" : ""
                })`
              : "No logs yet"}
          </p>
        </div>
      </div>
    </div>
  );
}
