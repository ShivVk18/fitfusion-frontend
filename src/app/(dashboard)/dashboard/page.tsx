import Link from "next/link";
import {
  Activity,
  Dumbbell,
  Flame,
  Heart,
  Moon,
  MoreVertical,
  Percent,
} from "lucide-react";
import { getAuthUser } from "@/lib/auth";
import { dashboardService } from "@/services/dashboard.service";
import { recoveryService } from "@/services/recovery.service";
import { FadeIn } from "@/components/ui/motion-primitives";
import { ProgressBar } from "@/components/ui/progress";
import {
  DarkActivityBarChart,
  WellnessDotMatrix,
} from "@/components/dashboard/DashboardCharts";

export default async function DashboardPage() {
  const user = await getAuthUser();
  if (!user) return null;

  const [data, recoveryStats] = await Promise.all([
    dashboardService.getDashboardData(user.id),
    recoveryService.getRecoveryStats(user.id),
  ]);

  const totalMinutesThisWeek = data.weeklySeries.reduce(
    (acc, d) => acc + d.minutes,
    0
  );
  const readiness = data.recoveryScore ?? recoveryStats.latestScore ?? 85;
  const caloriesNum = parseInt(data.calories || "2200", 10) || 2200;

  return (
    <div className="space-y-5">
      {/* Header Row */}
      <FadeIn className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight text-[#181A18] sm:text-3xl">
            Fitness Overview
          </h1>
          <p className="mt-0.5 text-xs text-[#777A73]">
            Take control of your training and recovery today.
          </p>
        </div>

        <div className="flex items-center gap-2.5 text-xs">
          <span className="text-[#777A73]">
            {new Date().toLocaleDateString("en-US", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
          <Link
            href="/workouts/active"
            className="rounded-full border border-[#E8E9E3] bg-white px-3.5 py-1.5 font-medium text-[#181A18] hover:bg-[#F7F7F3]"
          >
            Today
          </Link>
        </div>
      </FadeIn>

      {/* Flux-Inspired Asymmetrical Bento Grid */}
      <FadeIn delay={0.05} className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left Tall White Card: Nutrition & Energy */}
        <div className="flex flex-col justify-between rounded-3xl bg-white p-5 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-medium text-[#181A18]">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F0F1EC]">
                  <Flame className="h-3.5 w-3.5" />
                </span>
                <span>Nutrition Target</span>
              </div>
              <Link href="/nutrition" aria-label="Nutrition details">
                <MoreVertical className="h-4 w-4 text-[#777A73]" />
              </Link>
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="font-heading text-3xl font-semibold tabular-nums text-[#181A18]">
                {caloriesNum.toLocaleString()}
              </span>
              <span className="rounded-full bg-[#D5F16A] px-2 py-0.5 text-[10px] font-semibold text-[#181A18]">
                Daily
              </span>
              <span className="text-xs text-[#777A73]">kcal target</span>
            </div>

            {/* 3 Overlapping Macro Bubbles (Lavender, Charcoal, Lime) */}
            <div className="relative my-6 flex h-44 items-center justify-center">
              <div className="flex h-32 w-32 -translate-x-8 -translate-y-2 flex-col items-center justify-center rounded-full bg-[#BDB7F7] text-[#181A18]">
                <span className="font-heading text-lg font-bold tabular-nums">
                  {data.proteinIntake || "150g"}
                </span>
                <span className="text-[10px] font-medium">Protein</span>
              </div>
              <div className="flex h-28 w-28 translate-x-7 -translate-y-1 flex-col items-center justify-center rounded-full bg-[#181A18] text-white">
                <span className="font-heading text-base font-bold tabular-nums">
                  {data.carbsIntake || "240g"}
                </span>
                <span className="text-[10px] text-[#9B9D96]">Carbs</span>
              </div>
              <div className="absolute bottom-1 flex h-20 w-20 flex-col items-center justify-center rounded-full bg-[#D5F16A] text-[#181A18] shadow-xs">
                <span className="font-heading text-sm font-bold tabular-nums">
                  {data.fatsIntake || "70g"}
                </span>
                <span className="text-[10px] font-medium">Fats</span>
              </div>
            </div>
          </div>

          {/* 3 Clean Progress Bars */}
          <div className="space-y-3 border-t border-[#E8E9E3] pt-4">
            <div className="flex items-center gap-3">
              <span className="w-10 font-heading text-sm font-semibold tabular-nums text-[#181A18]">
                {data.workoutCompletionPercentage}%
              </span>
              <div className="flex-1">
                <ProgressBar
                  value={data.workoutCompletionPercentage}
                  max={100}
                  indicatorClassName="bg-[#BDB7F7]"
                />
              </div>
              <span className="w-20 text-right text-[11px] text-[#777A73]">
                Workouts
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="w-10 font-heading text-sm font-semibold tabular-nums text-[#181A18]">
                {readiness}%
              </span>
              <div className="flex-1">
                <ProgressBar
                  value={readiness}
                  max={100}
                  indicatorClassName="bg-[#181A18]"
                />
              </div>
              <span className="w-20 text-right text-[11px] text-[#777A73]">
                Readiness
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="w-10 font-heading text-sm font-semibold tabular-nums text-[#181A18]">
                {data.currentStreak}d
              </span>
              <div className="flex-1">
                <ProgressBar
                  value={Math.min(100, data.currentStreak * 15)}
                  max={100}
                  indicatorClassName="bg-[#D5F16A]"
                />
              </div>
              <span className="w-20 text-right text-[11px] text-[#777A73]">
                Streak
              </span>
            </div>
          </div>
        </div>

        {/* Right 7-Column Area */}
        <div className="flex flex-col gap-4 lg:col-span-7">
          {/* Top Sub-Row: 2 Compact Stacked Cards + Wellness Dot Matrix */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-4">
              <Link
                href="/workouts"
                className="flex flex-col justify-between rounded-3xl bg-white p-5 transition-colors hover:bg-white/90"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#181A18]">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F0F1EC]">
                      <Heart className="h-3.5 w-3.5" />
                    </span>
                    <span>Weekly Sessions</span>
                  </div>
                  <MoreVertical className="h-4 w-4 text-[#777A73]" />
                </div>
                <div className="mt-4 flex items-baseline justify-between">
                  <span className="font-heading text-2xl font-semibold tabular-nums text-[#181A18]">
                    {data.weeklyWorkouts}{" "}
                    <span className="text-xs font-normal text-[#777A73]">
                      / {data.targetDaysPerWeek} goal
                    </span>
                  </span>
                  <span className="text-[11px] text-[#777A73]">
                    {data.todaysWorkout ? data.todaysWorkout.focus : "Ready"}
                  </span>
                </div>
              </Link>

              <Link
                href="/workouts/active"
                className="flex flex-col justify-between rounded-3xl bg-white p-5 transition-colors hover:bg-white/90"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#181A18]">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F0F1EC]">
                      <Dumbbell className="h-3.5 w-3.5" />
                    </span>
                    <span>Active Training</span>
                  </div>
                  <MoreVertical className="h-4 w-4 text-[#777A73]" />
                </div>
                <div className="mt-4 flex items-baseline justify-between">
                  <span className="font-heading text-2xl font-semibold tabular-nums text-[#181A18]">
                    {totalMinutesThisWeek}{" "}
                    <span className="text-xs font-normal text-[#777A73]">
                      min
                    </span>
                  </span>
                  <span className="text-[11px] text-[#777A73]">
                    {data.weightProgress.current
                      ? `${data.weightProgress.current} kg`
                      : "Start Live →"}
                  </span>
                </div>
              </Link>
            </div>

            {/* Dot-Matrix Readiness Index Card */}
            <Link
              href="/recovery"
              className="flex flex-col justify-between rounded-3xl bg-white p-5 transition-colors hover:bg-white/90"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#181A18]">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F0F1EC]">
                      <Percent className="h-3.5 w-3.5" />
                    </span>
                    <span>Readiness Index</span>
                  </div>
                  <MoreVertical className="h-4 w-4 text-[#777A73]" />
                </div>

                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-heading text-3xl font-semibold tabular-nums text-[#181A18]">
                    {readiness}
                    <span className="text-sm font-normal text-[#777A73]">%</span>
                  </span>
                  <span className="rounded-full bg-[#D5F16A] px-2 py-0.5 text-[10px] font-semibold text-[#181A18]">
                    {recoveryStats.status}
                  </span>
                </div>
              </div>

              <WellnessDotMatrix score={readiness} />
            </Link>
          </div>

          {/* Bottom Wide Dark Card: Training & Sleep Analysis */}
          <div className="flex flex-col justify-between rounded-3xl bg-[#181A18] p-5 text-white">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-medium">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/10">
                  <Moon className="h-3.5 w-3.5 text-[#D5F16A]" />
                </span>
                <span>Training &amp; Recovery Analysis</span>
              </div>
              <Link
                href="/progress"
                className="rounded-full border border-white/15 px-3 py-1 text-[11px] text-[#9B9D96] hover:text-white"
              >
                Weekly
              </Link>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-8">
              <div className="flex items-center gap-2.5">
                <span className="h-6 w-1.5 rounded-full bg-[#D5F16A]" />
                <div>
                  <p className="font-heading text-xl font-semibold tabular-nums">
                    {readiness}%
                  </p>
                  <p className="text-[11px] text-[#9B9D96]">Recovery Score</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="h-6 w-1.5 rounded-full bg-[#BDB7F7]" />
                <div>
                  <p className="font-heading text-xl font-semibold tabular-nums">
                    {recoveryStats.avgSleep}h
                  </p>
                  <p className="text-[11px] text-[#9B9D96]">Avg Sleep</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Activity className="h-4 w-4 text-[#9B9D96]" />
                <div>
                  <p className="font-heading text-xl font-semibold tabular-nums">
                    {data.weeklyWorkouts}
                  </p>
                  <p className="text-[11px] text-[#9B9D96]">Sessions (7d)</p>
                </div>
              </div>
            </div>

            <div className="mt-2">
              <DarkActivityBarChart data={data.weeklySeries} />
            </div>
          </div>
        </div>
      </FadeIn>
    </div>
  );
}
