import { prisma } from "@/lib/prisma";
import { istDay, trainingStreak } from "@/lib/dates";
import { MESS_LOG, parseMeals, plateTotals, proteinTarget, type MealLog } from "@/lib/meals";
import { findPlateaus } from "@/lib/plateau";
import { recoveryVerdict } from "@/lib/recovery";

const byDayNumber = (a: { day: string }, b: { day: string }) =>
  a.day.localeCompare(b.day, "en", { numeric: true });

/** Diet records that are targets or plans, not a log of what was eaten. */
export const notMessLog = { OR: [{ dietType: null }, { dietType: { not: MESS_LOG } }] };

const mealRecordsThisMonth = (userId: string) => {
  const today = istDay();
  return prisma.diet.findMany({
    where: { userId, dietType: MESS_LOG, date: { gte: `${today.slice(0, 7)}-01`, lte: today } },
    orderBy: { createdAt: "asc" },
  });
};

const addOnTotal = (records: Array<{ meals: unknown }>) =>
  records.reduce((sum, r) => sum + plateTotals(parseMeals(r.meals)).cost, 0);

function todaysMealLog(records: Array<{ id: string; date: string | null; meals: unknown }>): MealLog | null {
  const date = istDay();
  const record = records.find((r) => r.date === date);
  return record ? { id: record.id, date, meals: parseMeals(record.meals) } : null;
}

function volume(exercises: Array<{ sets: string; reps: string; weight: string }>) {
  return exercises.reduce(
    (sum, ex) =>
      sum +
      (parseInt(ex.sets, 10) || 0) * (parseInt(ex.reps, 10) || 0) * (parseFloat(ex.weight) || 0),
    0
  );
}

/** Everything the Today screen and the coach need to know, from the user's own records. */
export const todayService = {
  /** Only what the coach page needs. */
  async getAddOnSpend(userId: string) {
    return addOnTotal(await mealRecordsThisMonth(userId));
  },

  /** Only what the Meals page needs. */
  async getMeals(userId: string) {
    const [user, lastWeighIn, plan, mealRecords] = await Promise.all([
      prisma.user.findUnique({ where: { id: userId }, select: { weight: true } }),
      prisma.progress.findFirst({ where: { userId }, orderBy: { date: "desc" }, select: { weight: true } }),
      prisma.diet.findFirst({ where: { userId, ...notMessLog }, orderBy: { createdAt: "desc" } }),
      mealRecordsThisMonth(userId),
    ]);
    return {
      mealLog: todaysMealLog(mealRecords),
      addOnSpend: addOnTotal(mealRecords),
      proteinTarget: proteinTarget(plan?.protein, lastWeighIn?.weight ?? user?.weight),
      plan,
    };
  },

  async getToday(userId: string) {
    const today = istDay();

    const [user, plan, logs, weights, checkIn, target, mealRecords, lastChat] = await Promise.all([
      prisma.user.findUnique({
        where: { id: userId },
        select: {
          firstName: true,
          username: true,
          weight: true,
          fitnessGoal: true,
          experienceLevel: true,
          injuries: true,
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
        take: 120,
      }),
      prisma.progress.findMany({ where: { userId }, orderBy: { date: "asc" } }),
      prisma.recovery.findFirst({
        where: { userId, date: today },
        orderBy: { createdAt: "desc" },
      }),
      prisma.diet.findFirst({
        where: { userId, ...notMessLog },
        orderBy: { createdAt: "desc" },
      }),
      mealRecordsThisMonth(userId),
      prisma.aIHistory.findFirst({
        where: { userId, requestType: "CHAT" },
        orderBy: { createdAt: "desc" },
      }),
    ]);

    const mealLog = todaysMealLog(mealRecords);

    // Plans say "Day 1", not "Monday", so move one day along per finished session.
    const days = [...(plan?.days ?? [])].sort(byDayNumber);
    const doneToday = logs.some((l) => l.date === today);
    const finished = logs.filter((l) => l.workoutId === plan?.id && l.date < today).length;
    const day = days.length > 0 ? days[finished % days.length] : null;

    const latestWeight = weights.at(-1)?.weight ?? user?.weight ?? null;
    const lastReply = (lastChat?.responseData as { reply?: unknown } | null)?.reply;
    const lastQuestion = (lastChat?.requestData as { userMessage?: unknown } | null)?.userMessage;

    return {
      today,
      name: user?.firstName || user?.username || "Champ",
      goal: user?.fitnessGoal ?? null,
      experienceLevel: user?.experienceLevel ?? null,
      injuries: user?.injuries ?? null,
      weight: latestWeight,
      workout: plan && day ? { planId: plan.id, planName: plan.planName, day, doneToday } : null,
      doneToday,
      streak: trainingStreak(logs.map((l) => l.date), today),
      /** Oldest first, four weeks. */
      trainedDays: Array.from({ length: 28 }, (_, i) => {
        const date = istDay(27 - i);
        return { date, trained: logs.some((l) => l.date === date) };
      }),
      weeklyVolume: Array.from({ length: 7 }, (_, i) => {
        const date = istDay(6 - i);
        return {
          date,
          kilos: Math.round(
            logs.filter((l) => l.date === date).reduce((sum, l) => sum + volume(l.exercises), 0)
          ),
        };
      }),
      /** Kilos in the 7 days before `weeklyVolume`. */
      lastWeekKilos: Math.round(
        logs
          .filter((l) => l.date >= istDay(13) && l.date < istDay(6))
          .reduce((sum, l) => sum + volume(l.exercises), 0)
      ),
      lastWeighIn: weights.at(-1)?.date ?? null,
      sessionsThisWeek: logs.filter((l) => l.date >= istDay(6)).length,
      verdict: checkIn ? recoveryVerdict(checkIn) : null,
      proteinTarget: proteinTarget(target?.protein, latestWeight),
      mealLog,
      eaten: plateTotals(mealLog?.meals ?? []),
      addOnSpend: addOnTotal(mealRecords),
      plateaus: findPlateaus({
        weights: weights.map((w) => ({ date: w.date, weight: parseFloat(w.weight) || 0 })),
        sessions: logs,
        goal: user?.fitnessGoal,
        today,
      }),
      recentSessions: logs.slice(0, 4).map((l) => ({
        date: l.date,
        exercises: l.exercises.map((e) => `${e.name} ${e.sets}x${e.reps} @ ${e.weight}kg`),
      })),
      lastChat:
        typeof lastReply === "string" && typeof lastQuestion === "string"
          ? { question: lastQuestion, reply: lastReply }
          : null,
    };
  },
};

export type TodayData = Awaited<ReturnType<typeof todayService.getToday>>;
