import { prisma } from "@/lib/prisma";

export function calculateRecoveryScore({
  sleepHours = 7,
  soreness = 3,
  fatigue = 3,
  stress = 3,
  hydration = 2.5,
}: {
  sleepHours?: number | string;
  soreness?: number | string;
  fatigue?: number | string;
  stress?: number | string;
  hydration?: number | string;
}) {
  const sleepVal = parseFloat(String(sleepHours)) || 7;
  const sorenessVal = parseInt(String(soreness), 10) || 3;
  const fatigueVal = parseInt(String(fatigue), 10) || 3;
  const stressVal = parseInt(String(stress), 10) || 3;
  const hydrationVal = parseFloat(String(hydration)) || 2.5;

  let score =
    100 -
    fatigueVal * 3.5 -
    sorenessVal * 3.5 -
    stressVal * 3.0 +
    sleepVal * 4.5 +
    hydrationVal * 3.0;

  score = Math.max(0, Math.min(100, Math.round(score)));
  return score;
}

export const recoveryService = {
  async logRecovery(
    userId: string,
    recoveryData: {
      sleepHours: number | string;
      soreness: number | string;
      fatigue: number | string;
      stress: number | string;
      hydration: number | string;
      date?: string;
    }
  ) {
    const entryDate =
      recoveryData.date || new Date().toISOString().split("T")[0];
    const score = calculateRecoveryScore(recoveryData);

    return prisma.recovery.create({
      data: {
        userId,
        sleepHours: parseFloat(String(recoveryData.sleepHours)),
        soreness: parseInt(String(recoveryData.soreness), 10),
        fatigue: parseInt(String(recoveryData.fatigue), 10),
        stress: parseInt(String(recoveryData.stress), 10),
        hydration: parseFloat(String(recoveryData.hydration)),
        recoveryScore: score,
        date: entryDate,
      },
    });
  },

  async getRecoveryHistory(userId: string) {
    return prisma.recovery.findMany({
      where: { userId },
      orderBy: { date: "desc" },
    });
  },

  async getRecoveryStats(userId: string) {
    const history = await prisma.recovery.findMany({
      where: { userId },
      orderBy: { date: "asc" },
    });

    if (history.length === 0) {
      return {
        latestScore: 85,
        avgSleep: 7.5,
        avgHydration: 2.5,
        avgFatigue: 3,
        avgSoreness: 3,
        status: "Optimal",
        recommendation:
          "Good default recovery baseline. Keep tracking daily metrics.",
      };
    }

    const latest = history[history.length - 1];
    const avgSleep =
      history.reduce((acc, curr) => acc + curr.sleepHours, 0) / history.length;
    const avgScore =
      history.reduce((acc, curr) => acc + curr.recoveryScore, 0) /
      history.length;

    let status = "Optimal";
    let recommendation =
      "Your recovery is on track. Great sleep and hydration balance.";

    if (latest.recoveryScore < 50) {
      status = "Poor";
      recommendation =
        "High fatigue & stress detected. Consider an active recovery day or extra sleep.";
    } else if (latest.recoveryScore < 75) {
      status = "Moderate";
      recommendation =
        "Recovery is moderate. Focus on proper post-workout nutrition and hydration.";
    }

    return {
      latestScore: latest.recoveryScore,
      avgSleep: Number(avgSleep.toFixed(1)),
      avgScore: Number(avgScore.toFixed(1)),
      latest,
      status,
      recommendation,
      totalEntries: history.length,
    };
  },
};
