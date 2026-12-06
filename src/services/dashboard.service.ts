import { prisma } from "@/lib/prisma";
import { progressService } from "./progress.service";

export const dashboardService = {
  async getDashboardData(userId: string) {
    const todayDayName = new Date().toLocaleDateString("en-US", {
      weekday: "long",
    });

    const [
      user,
      activePlan,
      userWorkoutLogs,
      progressHistory,
      recoveryHistory,
      latestDiet,
      latestAIHistory,
    ] = await Promise.all([
      prisma.user.findUnique({
        where: { id: userId },
        select: {
          weight: true,
          firstName: true,
          fitnessGoal: true,
          experienceLevel: true,
        },
      }),
      prisma.workout.findFirst({
        where: { userId },
        orderBy: { createdAt: "desc" },
        include: { days: { include: { exercises: true } } },
      }),
      prisma.workoutLog.findMany({
        where: { userId },
        orderBy: { date: "desc" },
        include: { exercises: true },
      }),
      prisma.progress.findMany({
        where: { userId },
        orderBy: { date: "asc" },
      }),
      prisma.recovery.findMany({
        where: { userId },
        orderBy: { date: "desc" },
        take: 1,
      }),
      prisma.diet.findFirst({
        where: { userId },
        orderBy: { createdAt: "desc" },
      }),
      prisma.aIHistory.findFirst({
        where: { userId },
        orderBy: { createdAt: "desc" },
      }),
    ]);

    let todaysWorkout = null;
    if (activePlan && activePlan.days.length > 0) {
      todaysWorkout =
        activePlan.days.find(
          (d) => d.day.toLowerCase() === todayDayName.toLowerCase()
        ) || activePlan.days[0];
    }

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const weeklyWorkouts = userWorkoutLogs.filter(
      (log) => new Date(log.date) >= sevenDaysAgo
    ).length;

    const targetDaysPerWeek = activePlan?.days?.length || 4;
    const workoutCompletionPercentage = Math.min(
      100,
      Math.round((weeklyWorkouts / Math.max(1, targetDaysPerWeek)) * 100)
    );

    let streak = 0;
    const sortedLogDates = Array.from(
      new Set(userWorkoutLogs.map((l) => l.date))
    ).sort((a, b) => new Date(b).getTime() - new Date(a).getTime());

    if (sortedLogDates.length > 0) {
      let currentCheck = new Date();
      for (const dateStr of sortedLogDates) {
        const logDate = new Date(dateStr);
        const diffDays = Math.floor(
          (currentCheck.getTime() - logDate.getTime()) / (1000 * 60 * 60 * 24)
        );
        if (diffDays <= 1) {
          streak++;
          currentCheck = logDate;
        } else {
          break;
        }
      }
    }

    const startingWeight =
      user?.weight ||
      (progressHistory.length > 0 ? progressHistory[0].weight : null);
    const latestWeight =
      progressHistory.length > 0
        ? progressHistory[progressHistory.length - 1].weight
        : startingWeight;
    const weightTrend = progressService.weightTrend(progressHistory);

    const strengthProgress =
      progressHistory.length >= 2
        ? {
            chest: progressHistory[progressHistory.length - 1].chest || "0",
            biceps: progressHistory[progressHistory.length - 1].biceps || "0",
            change: "Positive",
          }
        : { chest: "0", biceps: "0", change: "Baseline" };

    const recoveryScore =
      recoveryHistory.length > 0 ? recoveryHistory[0].recoveryScore : null;
    const latestRecovery = recoveryHistory.length > 0 ? recoveryHistory[0] : null;

    let aiRecommendation =
      "Consistency is key. Keep tracking workouts and maintain proper post-exercise hydration.";
    const respData = latestAIHistory?.responseData as
      | { recommendations?: string | string[] }
      | null
      | undefined;
    if (respData?.recommendations) {
      const recs = respData.recommendations;
      aiRecommendation = Array.isArray(recs) ? recs[0] : recs;
    } else if (progressHistory.length > 0) {
      const recs = progressService.generateBasicRecommendations(progressHistory);
      if (recs.length > 0) aiRecommendation = recs[0];
    }

    // Build weekly activity series from actual workout logs for the last 7 days
    const weeklySeries = Array.from({ length: 7 }).map((_, idx) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - idx));
      const iso = d.toISOString().split("T")[0];
      const dayLabel = d.toLocaleDateString("en-US", { weekday: "short" });
      const dayLogs = userWorkoutLogs.filter((l) => l.date === iso);
      const mins = dayLogs.reduce(
        (acc, l) => acc + (parseInt(l.duration || "0", 10) || 45),
        0
      );
      const volume = dayLogs.reduce(
        (acc, l) =>
          acc +
          l.exercises.reduce(
            (eAcc, ex) =>
              eAcc +
              (parseInt(ex.sets, 10) || 1) *
                (parseInt(ex.reps, 10) || 10) *
                (parseFloat(ex.weight) || 0),
            0
          ),
        0
      );
      return {
        day: dayLabel,
        date: iso,
        sessions: dayLogs.length,
        minutes: mins,
        volume: Math.round(volume),
      };
    });

    // Build 4-week monthly series from actual workout logs
    const monthlySeries = Array.from({ length: 4 }).map((_, weekIdx) => {
      const end = new Date();
      end.setDate(end.getDate() - (3 - weekIdx) * 7);
      const start = new Date(end);
      start.setDate(start.getDate() - 6);
      const startIso = start.toISOString().split("T")[0];
      const endIso = end.toISOString().split("T")[0];

      const weekLogs = userWorkoutLogs.filter(
        (l) => l.date >= startIso && l.date <= endIso
      );
      const mins = weekLogs.reduce(
        (acc, l) => acc + (parseInt(l.duration || "0", 10) || 45),
        0
      );
      const volume = weekLogs.reduce(
        (acc, l) =>
          acc +
          l.exercises.reduce(
            (eAcc, ex) =>
              eAcc +
              (parseInt(ex.sets, 10) || 1) *
                (parseInt(ex.reps, 10) || 10) *
                (parseFloat(ex.weight) || 0),
            0
          ),
        0
      );
      return {
        day: `Wk ${weekIdx + 1}`,
        date: `${startIso}..${endIso}`,
        sessions: weekLogs.length,
        minutes: mins,
        volume: Math.round(volume),
      };
    });

    return {
      currentWorkoutPlan: activePlan,
      todaysWorkout,
      workoutCompletionPercentage,
      weeklyWorkouts,
      targetDaysPerWeek,
      currentStreak: streak,
      weightProgress: {
        current: latestWeight,
        start: startingWeight,
        trend: weightTrend,
        history: progressHistory.map((p) => ({
          date: p.date,
          weight: parseFloat(p.weight) || 0,
        })),
      },
      strengthProgress,
      recoveryScore,
      latestRecovery,
      aiRecommendations: [aiRecommendation],
      calories: latestDiet?.calories || null,
      proteinIntake: latestDiet?.protein || null,
      carbsIntake: latestDiet?.carbs || null,
      fatsIntake: latestDiet?.fats || null,
      latestDietDate: latestDiet?.date || null,
      weeklySeries,
      monthlySeries,
      recentLogs: userWorkoutLogs.slice(0, 5),
    };
  },
};
