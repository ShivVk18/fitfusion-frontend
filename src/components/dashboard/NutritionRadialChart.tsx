"use client";

import React from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

export function NutritionRadialChart({
  proteinGrams,
  carbsGrams,
  fatsGrams,
  calories,
}: {
  proteinGrams: number;
  carbsGrams: number;
  fatsGrams: number;
  calories: number;
}) {
  const data = [
    { name: "Protein", value: Math.max(1, proteinGrams * 4), color: "#191A18" },
    { name: "Carbs", value: Math.max(1, carbsGrams * 4), color: "#D5F36A" },
    { name: "Fats", value: Math.max(1, fatsGrams * 9), color: "#A3A79E" },
  ];

  return (
    <div className="relative h-32 w-32 shrink-0">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            innerRadius={38}
            outerRadius={54}
            paddingAngle={3}
            strokeWidth={0}
          >
            {data.map((entry, idx) => (
              <Cell key={idx} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "#191A18",
              border: "none",
              borderRadius: "8px",
              color: "#FFFFFF",
              fontSize: "11px",
            }}
            formatter={(val) => [`${val} kcal`, ""]}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-heading text-sm font-semibold tabular-nums text-[#191A18]">
          {calories.toLocaleString()}
        </span>
        <span className="text-[9px] uppercase tracking-wider text-[#777A73]">
          kcal
        </span>
      </div>
    </div>
  );
}
