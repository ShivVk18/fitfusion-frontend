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
  TrendingUp,
} from "lucide-react";
import { getAuthUser } from "@/lib/auth";
import { dashboardService } from "@/services/dashboard.service";
import { workoutIntelligenceService } from "@/services/workout-intelligence.service";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/ui/progress";
import { WeeklyChart } from "@/components/dashboard/WeeklyChart";
import { FadeIn } from "@/components/ui/motion-primitives";

export default async function DashboardPage() {
  const user = await getAuthUser();
  if (!user) return null;

  const [data, intelligence] = await Promise.all([
    dashboardService.getDashboardData(user.id),
    workoutIntelligenceService.getIntelligence(user.id),
  ]);

  const displayName = user.firstName || user.username;
  const remainingSessions = Math.max(
    0,
    data.targetDaysPerWeek - data.weeklyWorkouts
  );

  // Contextual Next Action derived strictly from user's actual data
  let nextAction = {
    title: "Start today's training session",
    description: data.todaysWorkout
      ? `${data.todaysWorkout.day} (${data.todaysWorkout.exercises.length} exercises) is ready in Live Workout mode.`
      : "Adopt a program or generate a personalized split to begin.",
    href: data.todaysWorkout ? "/workouts/active" : "/programs",
    cta: data.todaysWorkout ? "Launch Live Workout" : "Browse Programs",
  };

  if (data.recoveryScore !== null && data.recoveryScore < 50) {
    nextAction = {
      title: "Prioritize active recovery today",
      description: `Your latest recovery score is ${data.recoveryScore}/100. Focus on hydration, mobility, and sleep before heavy loading.`,
      href: "/recovery",
      cta: "Review Recovery",
    };
  } else if (!data.calories) {
    nextAction = {
      title: "Set your daily nutrition targets",
      description:
        "You haven't logged a nutrition target yet. Set calories and macros to track remaining daily intake.",
      href: "/nutrition",
      cta: "Configure Nutrition",
    };
  }

  return (
    <div className="space-y-6">
      {/* Greeting & Date */}
      <FadeIn className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777A73]">
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          </p>
          <h1 className="mt-1 font-heading text-2xl font-semibold tracking-tight text-[#171917] sm:text-3xl">
            Hey, {displayName}!
          </h1>
          <p className="mt-1 text-sm text-[#777A73]">
            Here&apos;s your fitness overview for today.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/workouts/active">
            <Button size="sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D5F16A]" />
              Live Workout
            </Button>
          </Link>
          <Link href="/ai-coach">
            <Button variant="outline" size="sm">
              <Sparkles className="h-3.5 w-3.5" />
              AI Coach
            </Button>
          </Link>
        </div>
      </FadeIn>

      {/* Prominent Contextual Next Action */}
      <FadeIn delay={0.04}>
        <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#E8E9E3] bg-[#F7F7F3] p-5 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge variant="accent">Next Action</Badge>
              <span className="text-xs text-[#777A73]">
                Based on your live logs
              </span>
            </div>
            <p className="font-heading text-base font-semibold text-[#171917]">
              {nextAction.title}
            </p>
            <p className="text-xs text-[#777A73]">{nextAction.description}</p>
          </div>
          <Link href={nextAction.href} className="shrink-0">
            <Button size="sm">
              {nextAction.cta}
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </FadeIn>

      {/* Top Row: Daily Overview + Dark Fitness Indicators */}
      <FadeIn delay={0.08} className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#777A73]">
                Daily Overview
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
              <div className="rounded-lg bg-[#F7F7F3] p-3.5">
                <div className="flex items-center gap-1.5 text-xs text-[#777A73]">
                  <Dumbbell className="h-3.5 w-3.5" />
                  <span>Weekly</span>
                </div>
                <p className="mt-1.5 font-heading text-xl font-semibold tabular-nums text-[#171917]">
                  {data.weeklyWorkouts}/{data.targetDaysPerWeek}
                </p>
              </div>
              <div className="rounded-lg bg-[#F7F7F3] p-3.5">
                <div className="flex items-center gap-1.5 text-xs text-[#777A73]">
                  <Flame className="h-3.5 w-3.5" />
                  <span>Calories</span>
                </div>
                <p className="mt-1.5 font-heading text-xl font-semibold tabular-nums text-[#171917]">
                  {data.calories ? `${data.calories}` : "—"}
                </p>
              </div>
              <div className="rounded-lg bg-[#F7F7F3] p-3.5">
                <div className="flex items-center gap-1.5 text-xs text-[#777A73]">
                  <Target className="h-3.5 w-3.5" />
                  <span>Protein</span>
                </div>
                <p className="mt-1.5 font-heading text-xl font-semibold tabular-nums text-[#171917]">
                  {data.proteinIntake || "—"}
                </p>
              </div>
              <div className="rounded-lg bg-[#F7F7F3] p-3.5">
                <div className="flex items-center gap-1.5 text-xs text-[#777A73]">
                  <Activity className="h-3.5 w-3.5" />
                  <span>Weight</span>
                </div>
                <p className="mt-1.5 font-heading text-xl font-semibold tabular-nums text-[#171917]">
                  {data.weightProgress.current
                    ? `${data.weightProgress.current} kg`
                    : "—"}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E8E9E3] pt-4">
              <p className="text-xs text-[#777A73]">
                {data.aiRecommendations[0]}
              </p>
              <Link
                href="/workouts/active"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#171917] hover:underline"
              >
                Start session
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Dark Fitness Indicators Panel */}
        <div className="flex flex-col justify-between rounded-xl bg-[#171917] p-5 text-white">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A7AAA2]">
                Fitness Indicators
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#D5F16A]">
                <span className="h-2 w-2 rounded-full bg-[#29C77A]" />
                Live Data
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-[#A7AAA2]">Weekly Completion</p>
                <p className="mt-1 font-heading text-2xl font-semibold tabular-nums">
                  {data.workoutCompletionPercentage}%
                </p>
              </div>
              <div>
                <p className="text-xs text-[#A7AAA2]">Recovery Score</p>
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
              <span className="text-[#A7AAA2]">Weight trend</span>
              <span className="font-medium text-white">
                {data.weightProgress.trend}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#A7AAA2]">Tracked exercises</span>
              <span className="font-medium tabular-nums text-white">
                {intelligence.trackedExercises}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#A7AAA2]">Active plan</span>
              <span className="truncate pl-4 font-medium text-white">
                {data.currentWorkoutPlan?.planName || "None yet"}
              </span>
            </div>
          </div>
        </div>
      </FadeIn>

      {/* Weekly Chart + Today's Exercises */}
      <FadeIn delay={0.12} className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#777A73]">
              Weekly Consistency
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
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#777A73]">
                Today&apos;s Workouts
              </p>
              <CardTitle>Scheduled Exercises</CardTitle>
            </div>
            <Link
              href="/workouts"
              className="text-xs font-medium text-[#777A73] hover:text-[#171917]"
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
                    className="flex items-start justify-between gap-3 rounded-lg border border-[#E8E9E3] p-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-[#171917]">
                        {ex.name}
                      </p>
                      <p className="mt-0.5 flex items-center gap-2 text-[11px] text-[#777A73]">
                        <span>
                          {ex.sets} sets × {ex.reps}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {ex.rest}
                        </span>
                      </p>
                    </div>
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E8E9E3]" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-lg border border-dashed border-[#E8E9E3] p-5 text-center">
                <p className="text-xs text-[#777A73]">
                  No workout plan active yet.
                </p>
                <Link href="/programs" className="mt-3 inline-block">
                  <Button size="sm" variant="outline">
                    Browse Programs
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </FadeIn>

      {/* Workout Intelligence & Recent Activity Timeline */}
      <FadeIn delay={0.16} className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#777A73]">
                Workout Intelligence
              </p>
              <CardTitle>Strength Progression</CardTitle>
            </div>
            <TrendingUp className="h-4 w-4 text-[#777A73]" />
          </CardHeader>
          <CardContent>
            {intelligence.exercises.length === 0 ? (
              <p className="py-6 text-center text-xs text-[#777A73]">
                Log workouts with weights to unlock progression insights and
                personal records.
              </p>
            ) : (
              <div className="space-y-3">
                {intelligence.exercises.slice(0, 3).map((ex) => (
                  <div
                    key={ex.name}
                    className="rounded-lg border border-[#E8E9E3] p-3.5 space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-semibold text-[#171917]">
                        {ex.name}
                      </p>
                      <Badge variant="secondary">PR {ex.bestWeight} kg</Badge>
                    </div>
                    <p className="text-xs text-[#777A73]">{ex.insight}</p>
                    <p className="text-[11px] text-[#171917]">
                      {ex.overloadSuggestion}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#777A73]">
              Goals & Activity
            </p>
            <CardTitle>Weekly Targets & Recent Logs</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2 rounded-lg border border-[#E8E9E3] p-3.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#171917]">
                  Weekly Training Consistency
                </span>
                <span className="tabular-nums text-[#777A73]">
                  {data.weeklyWorkouts} / {data.targetDaysPerWeek} sessions
                </span>
              </div>
              <ProgressBar
                value={data.weeklyWorkouts}
                max={data.targetDaysPerWeek}
                indicatorClassName="bg-[#D5F16A]"
              />
              <p className="text-[11px] text-[#777A73]">
                {remainingSessions === 0
                  ? "Weekly target completed."
                  : `${remainingSessions} session${
                      remainingSessions > 1 ? "s" : ""
                    } remaining this week.`}
              </p>
            </div>

            {data.recentLogs.length > 0 && (
              <div className="space-y-2">
                {data.recentLogs.slice(0, 3).map((log) => (
                  <div
                    key={log.id}
                    className="flex items-center justify-between border-b border-[#E8E9E3] pb-2 text-xs last:border-0 last:pb-0"
                  >
                    <span className="font-medium text-[#171917]">
                      Workout · {log.date}
                    </span>
                    <span className="text-[#777A73]">
                      {log.duration || "45 mins"} · {log.exercises.length} exercises
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </FadeIn>
    </div>
  );
}
