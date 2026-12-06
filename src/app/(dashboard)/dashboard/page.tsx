import { getAuthUser } from "@/lib/auth";
import { dashboardService } from "@/services/dashboard.service";
import { workoutIntelligenceService } from "@/services/workout-intelligence.service";
import { FadeIn } from "@/components/ui/motion-primitives";
import { DashboardHero } from "@/components/dashboard/DashboardHero";
import { TodayWorkout } from "@/components/dashboard/TodayWorkout";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { NutritionOverview } from "@/components/dashboard/NutritionOverview";
import { RecoveryOverview } from "@/components/dashboard/RecoveryOverview";
import { BodyMetricsCard } from "@/components/dashboard/BodyMetricsCard";
import { WeeklyActivityChart } from "@/components/dashboard/WeeklyActivityChart";
import {
  IntelligencePanel,
  type IntelligenceInsight,
} from "@/components/dashboard/IntelligencePanel";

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

  const statusMessage =
    data.weeklyWorkouts >= data.targetDaysPerWeek
      ? "You hit your weekly workout target. Focus on recovery and progression."
      : data.weeklyWorkouts > 0
        ? `You've completed ${data.weeklyWorkouts} of ${data.targetDaysPerWeek} sessions this week. Keep the momentum going.`
        : "Your training week is open. Pick a session and build momentum today.";

  const insights: IntelligenceInsight[] = [];

  if (data.weeklyWorkouts < data.targetDaysPerWeek) {
    const remaining = data.targetDaysPerWeek - data.weeklyWorkouts;
    insights.push({
      message: `You have ${remaining} session${remaining > 1 ? "s" : ""} left to hit your ${data.targetDaysPerWeek}-day weekly target.`,
      actionLabel: "Start a session",
      href: "/workouts/active",
    });
  } else {
    insights.push({
      message: `Weekly target achieved (${data.weeklyWorkouts}/${data.targetDaysPerWeek} sessions).`,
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
    <div className="space-y-5">
      {/* Row 1: Mascot Hero + 4 Varied-Surface KPI Tiles */}
      <FadeIn>
        <DashboardHero
          name={displayName}
          dateLabel={dateLabel}
          statusMessage={statusMessage}
          weeklyWorkouts={data.weeklyWorkouts}
          targetDaysPerWeek={data.targetDaysPerWeek}
          streak={data.currentStreak}
          totalSessions={intelligence.totalSessions}
          trackedExercises={intelligence.trackedExercises}
        />
      </FadeIn>

      {/* Row 2: Asymmetric Split — Today's Training Workflow (7) + Recent Activity (5) */}
      <FadeIn delay={0.05} className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7">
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
        </div>
        <div className="lg:col-span-5">
          <RecentActivity logs={data.recentLogs} />
        </div>
      </FadeIn>

      {/* Row 3: Nutrition Radial + Recovery + Body Metrics */}
      <FadeIn delay={0.1} className="grid grid-cols-1 gap-5 lg:grid-cols-3">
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

      {/* Row 4: Smooth Spline AreaChart */}
      <FadeIn delay={0.14}>
        <WeeklyActivityChart
          weeklySeries={data.weeklySeries}
          monthlySeries={data.monthlySeries}
          targetDaysPerWeek={data.targetDaysPerWeek}
        />
      </FadeIn>

      {/* Row 5: FitFusion Intelligence */}
      <FadeIn delay={0.18}>
        <IntelligencePanel insights={insights} />
      </FadeIn>
    </div>
  );
}
