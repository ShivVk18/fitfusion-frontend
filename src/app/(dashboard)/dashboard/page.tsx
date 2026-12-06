import { getAuthUser } from "@/lib/auth";
import { dashboardService } from "@/services/dashboard.service";
import { workoutIntelligenceService } from "@/services/workout-intelligence.service";
import { FadeIn } from "@/components/ui/motion-primitives";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { TodayWorkout } from "@/components/dashboard/TodayWorkout";
import { TrainingStats } from "@/components/dashboard/TrainingStats";
import { NutritionOverview } from "@/components/dashboard/NutritionOverview";
import { RecoveryOverview } from "@/components/dashboard/RecoveryOverview";
import { WeeklyActivityChart } from "@/components/dashboard/WeeklyActivityChart";
import {
  IntelligencePanel,
  type IntelligenceInsight,
} from "@/components/dashboard/IntelligencePanel";
import { QuickActions } from "@/components/dashboard/QuickActions";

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

  // Build real, data-derived FitFusion Intelligence insights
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
      message: `Current nutrition target is ${data.calories} kcal with ${data.proteinIntake || "0g"} protein.`,
      actionLabel: "Log today's meals",
      href: "/nutrition",
    });
  }

  if (intelligence.exercises.length > 0) {
    const top = intelligence.exercises[0];
    insights.push({
      message: top.insight,
      actionLabel: "View progression",
      href: "/workouts",
    });
  } else {
    insights.push({
      message:
        "Log your working weights during sessions to unlock automatic personal records and overload cues.",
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
        <QuickActions />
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

      {/* Asymmetric Row: Nutrition + Recovery */}
      <FadeIn delay={0.12} className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <NutritionOverview
          calories={data.calories}
          protein={data.proteinIntake}
          carbs={data.carbsIntake}
          fats={data.fatsIntake}
          latestDate={data.latestDietDate}
        />
        <RecoveryOverview latestRecovery={data.latestRecovery} />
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
    </div>
  );
}
