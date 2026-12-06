import Link from "next/link";
import { Play, Sparkles } from "lucide-react";
import { FitMascot } from "./FitMascot";

interface DashboardHeroProps {
  name: string;
  dateLabel: string;
  statusMessage: string;
  weeklyWorkouts: number;
  targetDaysPerWeek: number;
  streak: number;
  totalSessions: number;
  trackedExercises: number;
}

export function DashboardHero({
  name,
  dateLabel,
  statusMessage,
  weeklyWorkouts,
  targetDaysPerWeek,
  streak,
  totalSessions,
  trackedExercises,
}: DashboardHeroProps) {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      {/* Left Dominant Hero Card with Mascot (Warm Cream #F1EBDD) */}
      <div className="flex flex-col justify-between rounded-2xl border border-[#E8E8E1] bg-[#F1EBDD] p-6 sm:flex-row sm:items-center lg:col-span-6">
        <div className="flex flex-col justify-between space-y-4 sm:pr-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#85877F]">
              {dateLabel}
            </p>
            <h1 className="mt-1.5 font-heading text-2xl font-semibold tracking-tight text-[#191A17] sm:text-3xl">
              {greeting}, {name}.
            </h1>
            <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#5e6058]">
              {statusMessage}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <Link
              href="/workouts/active"
              className="inline-flex items-center gap-2 rounded-xl bg-[#191A17] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#2a2c29]"
            >
              <Play className="h-3.5 w-3.5 text-[#D5F36A] fill-current" />
              Start Session
            </Link>
            <Link
              href="/ai-coach"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8E8E1] bg-white px-3.5 py-2.5 text-xs font-medium text-[#191A17] transition-colors hover:bg-[#F5F5F0]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              AI Coach
            </Link>
          </div>
        </div>

        <div className="mt-6 flex justify-center sm:mt-0 shrink-0">
          <FitMascot
            bubbleText={
              streak > 0 ? `${streak}-day streak!` : "Let's build momentum!"
            }
          />
        </div>
      </div>

      {/* Right Varied-Surface 4-Tile Bento Grid (Distinct Visual Personalities) */}
      <div className="grid grid-cols-2 gap-4 lg:col-span-6">
        {/* Tile 1: Dark Charcoal + Electric Lime */}
        <Link
          href="/workouts"
          className="flex flex-col justify-between rounded-2xl bg-[#191A17] p-5 text-white transition-transform hover:-translate-y-0.5"
        >
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#85877F]">
            Weekly Target
          </p>
          <div className="mt-3">
            <p className="font-heading text-3xl font-semibold tabular-nums text-[#D5F36A]">
              {weeklyWorkouts}/{targetDaysPerWeek}
            </p>
            <p className="mt-0.5 text-[11px] text-[#A7AAA2]">
              sessions this week
            </p>
          </div>
        </Link>

        {/* Tile 2: Soft Lavender Surface */}
        <Link
          href="/progress"
          className="flex flex-col justify-between rounded-2xl border border-[#E8E8E1] bg-[#B8AEF4]/25 p-5 transition-transform hover:-translate-y-0.5"
        >
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5b557e]">
            Current Streak
          </p>
          <div className="mt-3">
            <p className="font-heading text-3xl font-semibold tabular-nums text-[#191A17]">
              {streak}d
            </p>
            <p className="mt-0.5 text-[11px] text-[#5b557e]">
              consistent training
            </p>
          </div>
        </Link>

        {/* Tile 3: Crisp White Surface */}
        <Link
          href="/workouts"
          className="flex flex-col justify-between rounded-2xl border border-[#E8E8E1] bg-white p-5 transition-transform hover:-translate-y-0.5"
        >
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#85877F]">
            Total Workouts
          </p>
          <div className="mt-3">
            <p className="font-heading text-3xl font-semibold tabular-nums text-[#191A17]">
              {totalSessions}
            </p>
            <p className="mt-0.5 text-[11px] text-[#85877F]">
              completed all-time
            </p>
          </div>
        </Link>

        {/* Tile 4: Electric Lime Highlight Surface */}
        <Link
          href="/progress"
          className="flex flex-col justify-between rounded-2xl border border-[#D5F36A] bg-[#D5F36A]/45 p-5 transition-transform hover:-translate-y-0.5"
        >
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#46521d]">
            Tracked Lifts
          </p>
          <div className="mt-3">
            <p className="font-heading text-3xl font-semibold tabular-nums text-[#191A17]">
              {trackedExercises}
            </p>
            <p className="mt-0.5 text-[11px] text-[#46521d]">
              exercises with PRs
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
}
