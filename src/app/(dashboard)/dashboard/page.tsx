import { getAuthUser } from "@/lib/auth";
import { dashboardService } from "@/services/dashboard.service";
import { workoutIntelligenceService } from "@/services/workout-intelligence.service";
import { FadeIn } from "@/components/ui/motion-primitives";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { DailyFocus } from "@/components/dashboard/DailyFocus";
import { TodayWorkout } from "@/components/dashboard/TodayWorkout";
import { TrainingStats } from "@/components/dashboard/TrainingStats";
import { NutritionOverview } from "@/components/dashboard/NutritionOverview";
import { RecoveryOverview } from "@/components/dashboard/RecoveryOverview";
import { BodyMetricsCard } from "@/components/dashboard/BodyMetricsCard";
import { WeeklyActivityChart } from "@/components/dashboard/WeeklyActivityChart";
import {
  IntelligencePanel,
  type IntelligenceInsight,
} from "@/components/dashboard/IntelligencePanel";
import { RecentActivity } from "@/components/dashboard/RecentActivity";

export default async function DashboardPage() {
  const user = await getAuthUser();
  if (!user) return null;

  const [data, intelligence] = await Promise.all([
    dashboardService.getDashboardData(user.id),
    workoutIntelligenceService.getIntelligence(user.id),
  ]);

  const displayName = user.firstName || user.username;
  const dateLabel = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  const lastLog = data.recentLogs[0];
  const lastSessionSummary = lastLog
    ? `${lastLog.date} · ${lastLog.duration || "45 mins"} (${lastLog.exercises.length} exercises)`
    : null;

  // "One thing to focus on today" derived strictly from user's real data
  let dailyFocus = {
    title: data.todaysWorkout
      ? `Complete ${data.todaysWorkout.day}`
      : "Start your first structured workout",
    reason: data.todaysWorkout
      ? `${data.todaysWorkout.exercises.length} exercises planned to keep your ${data.weeklyWorkouts}/${data.targetDaysPerWeek} weekly target on track.`
      : "Pick a program or generate an AI split to establish your weekly rhythm.",
    actionLabel: data.todaysWorkout ? "Start Workout" : "Browse Programs",
    href: data.todaysWorkout ? "/workouts/active" : "/programs",
  };

  if (data.recoveryScore !== null && data.recoveryScore < 55) {
    dailyFocus = {
      title: "Prioritize recovery and sleep consistency",
      reason: `Your latest check-in shows a ${data.recoveryScore}/100 readiness score. Favor mobility and hydration today.`,
      actionLabel: "Open Recovery",
      href: "/recovery",
    };
  } else if (!data.calories) {
    dailyFocus = {
      title: "Set your daily calorie and protein target",
      reason:
        "You have no active nutrition target logged. Configure your macros to track daily intake.",
      actionLabel: "Set Macros",
      href: "/nutrition",
    };
  }

  // Real data-derived FitFusion Intelligence insights
  const insights: IntelligenceInsight[] = [];

  if (data.weeklyWorkouts < data.targetDaysPerWeek) {
    const remaining = data.targetDaysPerWeek - data.weeklyWorkouts;
    insights.push({
      message: `You have completed ${data.weeklyWorkouts} of ${data.targetDaysPerWeek} planned sessions this week (${remaining} remaining).`,
      actionLabel: "Start a session",
      href: "/workouts/active",
    });
  } else {
    insights.push({
      message: `Weekly training target met (${data.weeklyWorkouts}/${data.targetDaysPerWeek} sessions completed).`,
      actionLabel: "Review volume",
      href: "/progress",
    });
  }

  if (!data.calories) {
    insights.push({
      message: "You have not set a daily calorie or protein target yet.",
      actionLabel: "Set nutrition target",
      href: "/nutrition",
    });
  } else {
    insights.push({
      message: `Active nutrition target: ${data.calories} kcal with ${data.proteinIntake || "0g"} protein.`,
      actionLabel: "Manage meals",
      href: "/nutrition",
    });
  }

  if (intelligence.exercises.length > 0) {
    insights.push({
      message: intelligence.exercises[0].insight,
      actionLabel: "View progression",
      href: "/workouts",
    });
  } else {
    insights.push({
      message:
        "Log working weights during sessions to unlock automatic personal records and overload cues.",
      actionLabel: "Open Live Workout",
      href: "/workouts/active",
    });
  }

  return (
    <div className="space-y-6">
      <FadeIn>
        <DashboardHeader name={displayName} dateLabel={dateLabel} />
      </FadeIn>

      <FadeIn delay={0.03}>
        <DailyFocus {...dailyFocus} />
      </FadeIn>

      {/* Main Feature: Today's Training Editorial Split */}
      <FadeIn delay={0.06}>
        <TodayWorkout
          planId={data.currentWorkoutPlan?.id || null}
          planName={data.currentWorkoutPlan?.planName || null}
          dayName={data.todaysWorkout?.day || null}
          focus={data.todaysWorkout?.focus || null}
          exerciseCount={data.todaysWorkout?.exercises.length || 0}
          estimatedMinutes={
            (data.todaysWorkout?.exercises.length || 4) * 10
          }
          exercises={data.todaysWorkout?.exercises || []}
          lastSessionSummary={lastSessionSummary}
        />
      </FadeIn>

      <FadeIn delay={0.09}>
        <TrainingStats
          weeklyWorkouts={data.weeklyWorkouts}
          targetDaysPerWeek={data.targetDaysPerWeek}
          streak={data.currentStreak}
          totalSessions={intelligence.totalSessions}
          trackedExercises={intelligence.trackedExercises}
        />
      </FadeIn>

      {/* Asymmetric Row: Nutrition Radial + Recovery + Body Metrics */}
      <FadeIn delay={0.12} className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <NutritionOverview
          calories={data.calories}
          protein={data.proteinIntake}
          carbs={data.carbsIntake}
          fats={data.fatsIntake}
          latestDate={data.latestDietDate}
        />
        <RecoveryOverview latestRecovery={data.latestRecovery} />
        <BodyMetricsCard
          currentWeight={data.weightProgress.current}
          startWeight={data.weightProgress.start}
          trend={data.weightProgress.trend}
          history={data.weightProgress.history}
        />
      </FadeIn>

      {/* Weekly / Monthly Training Analytics */}
      <FadeIn delay={0.15}>
        <WeeklyActivityChart
          weeklySeries={data.weeklySeries}
          monthlySeries={data.monthlySeries}
          targetDaysPerWeek={data.targetDaysPerWeek}
        />
      </FadeIn>

      {/* FitFusion Intelligence */}
      <FadeIn delay={0.18}>
        <IntelligencePanel insights={insights} />
      </FadeIn>

      {/* Recent Activity Timeline */}
      <FadeIn delay={0.21}>
        <RecentActivity logs={data.recentLogs} />
      </FadeIn>
    </div>
  );
}
