import React from "react";

interface TrainingStatsProps {
  weeklyWorkouts: number;
  targetDaysPerWeek: number;
  streak: number;
  totalSessions: number;
  trackedExercises: number;
}

export function TrainingStats({
  weeklyWorkouts,
  targetDaysPerWeek,
  streak,
  totalSessions,
  trackedExercises,
}: TrainingStatsProps) {
  const items = [
    {
      label: "Weekly Target",
      value: `${weeklyWorkouts} / ${targetDaysPerWeek}`,
      sub: "sessions",
    },
    {
      label: "Current Streak",
      value: `${streak}`,
      sub: streak === 1 ? "day" : "days",
    },
    {
      label: "Total Logged",
      value: `${totalSessions}`,
      sub: "workouts",
    },
    {
      label: "Tracked Lifts",
      value: `${trackedExercises}`,
      sub: "exercises",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-xl border border-[#E8E9E3] bg-white p-4"
        >
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#777A73]">
            {item.label}
          </p>
          <p className="mt-1.5 font-heading text-2xl font-semibold tabular-nums text-[#171916]">
            {item.value}{" "}
            <span className="text-xs font-normal text-[#777A73]">
              {item.sub}
            </span>
          </p>
        </div>
      ))}
    </div>
  );
}
