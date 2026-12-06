import { prisma } from "@/lib/prisma";

export interface ProgressEntry {
  id: string;
  userId: string;
  weight: string;
  bodyFat: string | null;
  chest: string | null;
  waist: string | null;
  biceps: string | null;
  date: string;
}

export const weightTrend = (progress: ProgressEntry[]) => {
  if (!progress || progress.length < 2) return "No trend";
  const sorted = [...progress].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );
  const firstWeight = parseFloat(sorted[0].weight);
  const lastWeight = parseFloat(sorted[sorted.length - 1].weight);

  if (Number.isNaN(firstWeight) || Number.isNaN(lastWeight)) return "No trend";
  if (lastWeight < firstWeight) return "Decreasing";
  if (lastWeight > firstWeight) return "Increasing";
  return "Stable";
};

export const calculateWeeklyChange = (progress: ProgressEntry[]) => {
  if (!progress || progress.length < 2) return 0;
  const sorted = [...progress].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );
  const first = sorted[0];
  const last = sorted[sorted.length - 1];

  const firstWeight = parseFloat(first.weight);
  const lastWeight = parseFloat(last.weight);
  if (Number.isNaN(firstWeight) || Number.isNaN(lastWeight)) return 0;

  const weeks =
    (new Date(last.date).getTime() - new Date(first.date).getTime()) /
    (1000 * 60 * 60 * 24 * 7);
  if (weeks <= 0) return 0;

  return Number(((lastWeight - firstWeight) / weeks).toFixed(2));
};

export const detectPlateau = (progress: ProgressEntry[]) => {
  if (!progress || progress.length < 3) return false;
  const sorted = [...progress].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );
  const recent = sorted
    .slice(-4)
    .map((p) => parseFloat(p.weight))
    .filter((w) => !Number.isNaN(w));

  if (recent.length < 3) return false;
  return Math.max(...recent) - Math.min(...recent) < 0.5;
};

export const analyzeStrength = (progress: ProgressEntry[]) => {
  if (!progress || progress.length < 2) {
    return { chestTrend: "No data", bicepsTrend: "No data" };
  }
  const sorted = [...progress].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );
  const first = sorted[0];
  const last = sorted[sorted.length - 1];

  const firstChest = parseFloat(first.chest || "0") || 0;
  const lastChest = parseFloat(last.chest || "0") || 0;
  const firstBiceps = parseFloat(first.biceps || "0") || 0;
  const lastBiceps = parseFloat(last.biceps || "0") || 0;

  const chestTrend =
    lastChest > firstChest
      ? "Increasing"
      : lastChest < firstChest
        ? "Decreasing"
        : "Stable";
  const bicepsTrend =
    lastBiceps > firstBiceps
      ? "Increasing"
      : lastBiceps < firstBiceps
        ? "Decreasing"
        : "Stable";

  return { chestTrend, bicepsTrend };
};

export const generateBasicRecommendations = (progress: ProgressEntry[]) => {
  const trend = weightTrend(progress);
  const weeklyChange = calculateWeeklyChange(progress);
  const plateau = detectPlateau(progress);
  const strength = analyzeStrength(progress);

  const recs: string[] = [];
  if (trend === "Increasing") {
    recs.push(
      "Weight is trending upwards. Adjust caloric balance based on your bulking or cutting goal."
    );
  } else if (trend === "Decreasing") {
    recs.push(
      "Steady fat loss rate detected. Keep up your current daily activity and deficit."
    );
  } else {
    recs.push(
      "Weight is maintaining stable. Ideal phase for progressive overload strength gains."
    );
  }

  if (weeklyChange > 0.75) {
    recs.push(
      "Weekly weight change > 0.75kg/week. Slow down slightly for lean muscle preservation."
    );
  } else if (weeklyChange < -0.75) {
    recs.push(
      "Weight drop rate is aggressive. Ensure protein intake remains high to protect muscle mass."
    );
  }

  if (plateau) {
    recs.push(
      "Weight plateau detected over recent logs. Consider a minor refeed day or deload week."
    );
  }

  if (strength.chestTrend === "Increasing") {
    recs.push("Chest measurements are advancing upward continuously.");
  }
  if (strength.bicepsTrend === "Increasing") {
    recs.push("Arm circumference shows steady hypertrophic growth.");
  }

  return recs;
};

export const progressService = {
  weightTrend,
  calculateWeeklyChange,
  detectPlateau,
  analyzeStrength,
  generateBasicRecommendations,

  async addProgress(
    userId: string,
    data: {
      weight: string | number;
      bodyFat?: string | number;
      chest?: string | number;
      waist?: string | number;
      biceps?: string | number;
      date?: string;
    }
  ) {
    const entryDate = data.date || new Date().toISOString().split("T")[0];
    return prisma.progress.create({
      data: {
        userId,
        weight: String(data.weight),
        bodyFat: data.bodyFat !== undefined ? String(data.bodyFat) : null,
        chest: data.chest !== undefined ? String(data.chest) : null,
        waist: data.waist !== undefined ? String(data.waist) : null,
        biceps: data.biceps !== undefined ? String(data.biceps) : null,
        date: entryDate,
      },
    });
  },

  async getProgress(userId: string) {
    return prisma.progress.findMany({
      where: { userId },
      orderBy: { date: "asc" },
    });
  },

  async getProgressStats(userId: string) {
    const progress = await prisma.progress.findMany({
      where: { userId },
      orderBy: { date: "asc" },
    });

    return {
      totalEntries: progress.length,
      weightTrend: weightTrend(progress),
      weeklyChange: calculateWeeklyChange(progress),
      plateau: detectPlateau(progress),
      strengthAnalysis: analyzeStrength(progress),
      recommendations: generateBasicRecommendations(progress),
      latest: progress.length > 0 ? progress[progress.length - 1] : null,
    };
  },
};
