import Link from "next/link";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock,
  Dumbbell,
  Flame,
  Sparkles,
  Target,
} from "lucide-react";
import { getAuthUser } from "@/lib/auth";
import { dashboardService } from "@/services/dashboard.service";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/ui/progress";
import { WeeklyChart } from "@/components/dashboard/WeeklyChart";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await getAuthUser();
  if (!user) return null;

  const data = await dashboardService.getDashboardData(user.id);
  const displayName = user.firstName || user.username;
  const remainingSessions = Math.max(
    0,
    data.targetDaysPerWeek - data.weeklyWorkouts
  );

  return (
    <div className="space-y-6">
      {/* Greeting */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight text-[#171717] sm:text-3xl">
            Hey, {displayName}!
          </h1>
          <p className="mt-1 text-sm text-[#555555]">
            Here&apos;s your fitness overview for today.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/workouts">
            <Button variant="outline" size="sm">
              View Plan
            </Button>
          </Link>
          <Link href="/ai-coach">
            <Button size="sm">
              <Sparkles className="h-3.5 w-3.5 text-[#C9F45B]" />
              Ask AI Coach
            </Button>
          </Link>
        </div>
      </div>

      {/* Top Row: Activity Card + Dark Fitness Performance Card */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#858585]">
                Today&apos;s Activity
              </p>
              <CardTitle className="mt-1 text-lg">
                {data.todaysWorkout
                  ? data.todaysWorkout.day
                  : "No active workout scheduled"}
              </CardTitle>
            </div>
            <Badge variant={data.currentStreak > 0 ? "accent" : "secondary"}>
              {data.currentStreak} day streak
            </Badge>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-lg bg-[#F5F5F3] p-3.5">
                <div className="flex items-center gap-1.5 text-xs text-[#858585]">
                  <Dumbbell className="h-3.5 w-3.5" />
                  <span>Weekly</span>
                </div>
                <p className="mt-1.5 font-heading text-xl font-semibold tabular-nums text-[#171717]">
                  {data.weeklyWorkouts}/{data.targetDaysPerWeek}
                </p>
              </div>
              <div className="rounded-lg bg-[#F5F5F3] p-3.5">
                <div className="flex items-center gap-1.5 text-xs text-[#858585]">
                  <Flame className="h-3.5 w-3.5" />
                  <span>Calorie Target</span>
                </div>
                <p className="mt-1.5 font-heading text-xl font-semibold tabular-nums text-[#171717]">
                  {data.calories ? `${data.calories}` : "—"}
                </p>
              </div>
              <div className="rounded-lg bg-[#F5F5F3] p-3.5">
                <div className="flex items-center gap-1.5 text-xs text-[#858585]">
                  <Target className="h-3.5 w-3.5" />
                  <span>Protein</span>
                </div>
                <p className="mt-1.5 font-heading text-xl font-semibold tabular-nums text-[#171717]">
                  {data.proteinIntake || "—"}
                </p>
              </div>
              <div className="rounded-lg bg-[#F5F5F3] p-3.5">
                <div className="flex items-center gap-1.5 text-xs text-[#858585]">
                  <Activity className="h-3.5 w-3.5" />
                  <span>Weight</span>
                </div>
                <p className="mt-1.5 font-heading text-xl font-semibold tabular-nums text-[#171717]">
                  {data.weightProgress.current
                    ? `${data.weightProgress.current} kg`
                    : "—"}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E8E8E5] pt-4">
              <p className="text-xs text-[#555555]">
                {data.aiRecommendations[0]}
              </p>
              <Link
                href="/workouts/active"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#171717] hover:underline"
              >
                Start session
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Dark Analytics Panel */}
        <div className="flex flex-col justify-between rounded-xl bg-[#171717] p-5 text-white">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A3A3A3]">
                Fitness Indicators
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#C9F45B]">
                <span className="h-2 w-2 rounded-full bg-[#29C77A]" />
                Live Data
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-[#A3A3A3]">Weekly Completion</p>
                <p className="mt-1 font-heading text-2xl font-semibold tabular-nums">
                  {data.workoutCompletionPercentage}%
                </p>
              </div>
              <div>
                <p className="text-xs text-[#A3A3A3]">Recovery Score</p>
                <p className="mt-1 font-heading text-2xl font-semibold tabular-nums">
                  {data.recoveryScore !== null
                    ? `${data.recoveryScore}/100`
                    : "No log"}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-2.5 border-t border-white/10 pt-4 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[#A3A3A3]">Weight trend</span>
              <span className="font-medium text-white">
                {data.weightProgress.trend}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#A3A3A3]">Active plan</span>
              <span className="truncate pl-4 font-medium text-white">
                {data.currentWorkoutPlan?.planName || "None yet"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Row: Weekly Progress Chart + Today's Workouts Timeline */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#858585]">
              Weekly Progress
            </p>
            <CardTitle>Activity Duration (Last 7 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <WeeklyChart data={data.weeklySeries} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#858585]">
                Today&apos;s Workouts
              </p>
              <CardTitle>Scheduled Exercises</CardTitle>
            </div>
            <Link
              href="/workouts"
              className="text-xs font-medium text-[#555555] hover:text-[#171717]"
            >
              All
            </Link>
          </CardHeader>
          <CardContent>
            {data.todaysWorkout && data.todaysWorkout.exercises.length > 0 ? (
              <div className="space-y-3">
                {data.todaysWorkout.exercises.slice(0, 4).map((ex) => (
                  <div
                    key={ex.id}
                    className="flex items-start justify-between gap-3 rounded-lg border border-[#E8E8E5] p-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-[#171717]">
                        {ex.name}
                      </p>
                      <p className="mt-0.5 flex items-center gap-2 text-[11px] text-[#858585]">
                        <span>
                          {ex.sets} sets × {ex.reps}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {ex.rest}
                        </span>
                      </p>
                    </div>
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E8E8E5]" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-lg border border-dashed border-[#E8E8E5] p-5 text-center">
                <p className="text-xs text-[#555555]">
                  No workout plan active yet.
                </p>
                <Link href="/workouts" className="mt-3 inline-block">
                  <Button size="sm" variant="outline">
                    Generate Plan
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row: Current Goals */}
      <Card>
        <CardHeader className="pb-3">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#858585]">
            Current Goals
          </p>
          <CardTitle>Weekly Targets & Milestones</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-2 rounded-lg border border-[#E8E8E5] p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#171717]">
                  Weekly Training Consistency
                </span>
                <span className="tabular-nums text-[#555555]">
                  {data.weeklyWorkouts} / {data.targetDaysPerWeek} sessions
                </span>
              </div>
              <ProgressBar
                value={data.weeklyWorkouts}
                max={data.targetDaysPerWeek}
                indicatorClassName="bg-[#C9F45B]"
              />
              <p className="text-[11px] text-[#858585]">
                {remainingSessions === 0
                  ? "Weekly target completed."
                  : `${remainingSessions} session${
                      remainingSessions > 1 ? "s" : ""
                    } remaining this week.`}
              </p>
            </div>

            <div className="space-y-2 rounded-lg border border-[#E8E8E5] p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#171717]">
                  Primary Focus: {user.fitnessGoal || "General Fitness"}
                </span>
                <span className="tabular-nums text-[#555555]">
                  {user.experienceLevel || "Intermediate"}
                </span>
              </div>
              <ProgressBar
                value={data.recoveryScore ?? 75}
                max={100}
                indicatorClassName="bg-[#29C77A]"
              />
              <p className="text-[11px] text-[#858585]">
                {data.recoveryScore !== null
                  ? `Latest recovery readiness: ${data.recoveryScore}/100.`
                  : "Log recovery metrics in Recovery to track readiness."}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
