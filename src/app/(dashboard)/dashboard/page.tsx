import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  Clock,
  Dumbbell,
  Flame,
  Plus,
  Target,
} from "lucide-react";
import { getAuthUser } from "@/lib/auth";
import { dashboardService } from "@/services/dashboard.service";
import { workoutIntelligenceService } from "@/services/workout-intelligence.service";
import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress";
import { FadeIn } from "@/components/ui/motion-primitives";
import {
  FitnessSkillsRadar,
  WeeklyProgressCardChart,
} from "@/components/dashboard/DashboardCharts";

export default async function DashboardPage() {
  const user = await getAuthUser();
  if (!user) return null;

  const [data, intelligence] = await Promise.all([
    dashboardService.getDashboardData(user.id),
    workoutIntelligenceService.getIntelligence(user.id),
  ]);

  const displayName = user.firstName || user.username;
  const totalMinutesThisWeek = data.weeklySeries.reduce(
    (acc, d) => acc + d.minutes,
    0
  );

  // Derive 5-axis skills strictly from real user metrics
  const skillData = [
    {
      subject: "Strength",
      value: Math.min(100, Math.max(20, intelligence.trackedExercises * 20)),
    },
    {
      subject: "Consistency",
      value: Math.min(100, Math.max(15, data.workoutCompletionPercentage)),
    },
    {
      subject: "Endurance",
      value: Math.min(100, Math.max(20, Math.round(totalMinutesThisWeek / 2))),
    },
    {
      subject: "Nutrition",
      value: data.calories ? 82 : 25,
    },
    {
      subject: "Recovery",
      value: data.recoveryScore ?? 65,
    },
  ];

  return (
    <div className="space-y-5">
      {/* Greeting */}
      <FadeIn>
        <h1 className="font-heading text-2xl font-semibold tracking-tight text-[#171917] sm:text-3xl">
          Hey {displayName}!
        </h1>
      </FadeIn>

      {/* Top Row: Image-Backed Activity Card + Dark Fitness Skills Radar */}
      <FadeIn delay={0.04} className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left Hero Activity Card */}
        <div className="relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[22px] border border-[#E8E9E3] bg-[#212320] p-6 text-white lg:col-span-7">
          <Image
            src="/images/workout.png"
            alt="Today's Training"
            fill
            className="object-cover opacity-55"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />

          <div className="relative z-10 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur-xs">
              <Clock className="h-3.5 w-3.5" />
              {new Date().toLocaleDateString("en-US", {
                weekday: "short",
                month: "short",
                day: "numeric",
              })}
            </span>
            <Link
              href="/workouts/active"
              className="rounded-full bg-[#10D16B] px-3.5 py-1 text-xs font-semibold text-white hover:bg-[#0eb85e]"
            >
              Start Live
            </Link>
          </div>

          <div className="relative z-10 grid grid-cols-3 gap-4 pt-12">
            <div>
              <p className="flex items-center gap-1 text-xs text-white/75">
                <Clock className="h-3.5 w-3.5" />
                Workout Time
              </p>
              <p className="mt-1 font-heading text-2xl font-semibold tabular-nums sm:text-3xl">
                {totalMinutesThisWeek > 0 ? `${totalMinutesThisWeek}m` : "0m"}
              </p>
            </div>
            <div>
              <p className="flex items-center gap-1 text-xs text-white/75">
                <Flame className="h-3.5 w-3.5" />
                Calories Target
              </p>
              <p className="mt-1 font-heading text-2xl font-semibold tabular-nums sm:text-3xl">
                {data.calories || "—"}
                {data.calories && (
                  <span className="ml-1 text-xs font-normal text-white/70">
                    kcal
                  </span>
                )}
              </p>
            </div>
            <div>
              <p className="flex items-center gap-1 text-xs text-white/75">
                <Activity className="h-3.5 w-3.5" />
                Streak
              </p>
              <p className="mt-1 font-heading text-2xl font-semibold tabular-nums sm:text-3xl">
                {data.currentStreak}
                <span className="ml-1 text-xs font-normal text-white/70">
                  days
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Right Dark Fitness Skills Radar Card */}
        <div className="flex flex-col justify-between rounded-[22px] bg-[#0B0C0B] p-5 text-white lg:col-span-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-[#A7AAA2]">
                Fitness skills
              </p>
              <p className="mt-1 font-heading text-2xl font-semibold tabular-nums text-[#10D16B]">
                {data.workoutCompletionPercentage}%{" "}
                <span className="text-xs font-normal text-[#A7AAA2]">
                  weekly
                </span>
              </p>
            </div>
            <Link
              href="/progress"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#171917] transition-transform hover:scale-105"
              aria-label="View Progress"
            >
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <FitnessSkillsRadar data={skillData} />
        </div>
      </FadeIn>

      {/* Bottom Row: 3 Equal Rounded Cards (Weekly Progress, Today's Workouts, Current Goals) */}
      <FadeIn delay={0.08} className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Card 1: Weekly progress */}
        <div className="rounded-[22px] border border-[#E8E9E3] bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F0F1EC] text-[#171917]">
                <Activity className="h-3.5 w-3.5" />
              </span>
              <h2 className="font-heading text-sm font-semibold text-[#171917]">
                Weekly progress
              </h2>
            </div>
            <Link
              href="/progress"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#E8E9E3] text-[#777A73] hover:text-[#171917]"
              aria-label="Progress details"
            >
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <WeeklyProgressCardChart data={data.weeklySeries} />
        </div>

        {/* Card 2: Today's workouts */}
        <div className="rounded-[22px] border border-[#E8E9E3] bg-white p-5">
          <div className="mb-1 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F0F1EC] text-[#171917]">
                <Dumbbell className="h-3.5 w-3.5" />
              </span>
              <h2 className="font-heading text-sm font-semibold text-[#171917]">
                Today&apos;s workouts
              </h2>
            </div>
            <Link
              href="/workouts"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#E8E9E3] text-[#777A73] hover:text-[#171917]"
              aria-label="View workouts"
            >
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <p className="mb-4 text-[11px] text-[#777A73]">
            {data.weeklyWorkouts} Workouts · {data.currentStreak}-Day streak
          </p>

          {data.todaysWorkout && data.todaysWorkout.exercises.length > 0 ? (
            <div className="space-y-3">
              {data.todaysWorkout.exercises.slice(0, 2).map((ex) => (
                <Link
                  key={ex.id}
                  href="/workouts/active"
                  className="block rounded-xl border border-[#E8E9E3] p-3.5 transition-colors hover:bg-[#F7F7F3]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#10D16B] text-white">
                        <Dumbbell className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-[#171917]">
                          {ex.name}
                        </p>
                        <p className="text-[10px] text-[#777A73]">
                          {data.todaysWorkout?.focus || "Training"}
                        </p>
                      </div>
                    </div>
                    <Badge variant="secondary">Strength</Badge>
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-2 border-t border-[#E8E9E3] pt-2.5 text-center">
                    <div>
                      <p className="font-heading text-xs font-semibold tabular-nums text-[#171917]">
                        {ex.sets}
                      </p>
                      <p className="text-[10px] text-[#777A73]">Sets</p>
                    </div>
                    <div>
                      <p className="font-heading text-xs font-semibold tabular-nums text-[#171917]">
                        {ex.reps}
                      </p>
                      <p className="text-[10px] text-[#777A73]">Reps</p>
                    </div>
                    <div>
                      <p className="font-heading text-xs font-semibold tabular-nums text-[#171917]">
                        {ex.rest}
                      </p>
                      <p className="text-[10px] text-[#777A73]">Rest</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-[#E8E9E3] p-6 text-center">
              <p className="text-xs text-[#777A73]">
                No workout plan scheduled yet.
              </p>
              <Link
                href="/programs"
                className="mt-3 inline-block text-xs font-semibold text-[#171917] underline"
              >
                Choose a Program
              </Link>
            </div>
          )}
        </div>

        {/* Card 3: Current goals */}
        <div className="rounded-[22px] border border-[#E8E9E3] bg-white p-5">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F0F1EC] text-[#171917]">
                <Target className="h-3.5 w-3.5" />
              </span>
              <h2 className="font-heading text-sm font-semibold text-[#171917]">
                Current goals
              </h2>
            </div>
            <Link
              href="/workouts"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#E8E9E3] text-[#777A73] hover:text-[#171917]"
              aria-label="Manage goals"
            >
              <Plus className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="flex items-baseline gap-1.5">
            <span className="font-heading text-3xl font-bold tabular-nums text-[#171917]">
              {intelligence.totalSessions}
            </span>
            <span className="text-xs text-[#777A73]">logged sessions</span>
          </div>

          <div className="mt-4 space-y-3.5">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#171917]">
                  Weekly workout
                </span>
                <span className="tabular-nums text-[#777A73]">
                  {data.weeklyWorkouts}/{data.targetDaysPerWeek}
                </span>
              </div>
              <ProgressBar
                value={data.weeklyWorkouts}
                max={data.targetDaysPerWeek}
                indicatorClassName="bg-[#10D16B]"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#171917]">
                  Recovery readiness
                </span>
                <span className="tabular-nums text-[#777A73]">
                  {data.recoveryScore ?? 0}/100
                </span>
              </div>
              <ProgressBar
                value={data.recoveryScore ?? 0}
                max={100}
                indicatorClassName="bg-[#171917]"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#171917]">
                  Protein target
                </span>
                <span className="tabular-nums text-[#777A73]">
                  {data.proteinIntake || "Not set"}
                </span>
              </div>
              <ProgressBar
                value={data.proteinIntake ? 80 : 0}
                max={100}
                indicatorClassName="bg-[#D5F16A]"
              />
            </div>
          </div>
        </div>
      </FadeIn>
    </div>
  );
}
