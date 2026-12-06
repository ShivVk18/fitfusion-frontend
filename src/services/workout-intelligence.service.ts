import { prisma } from "@/lib/prisma";

export interface ExerciseProgressSummary {
  name: string;
  sessions: number;
  firstWeight: number;
  latestWeight: number;
  bestWeight: number;
  totalVolume: number;
  improvementKg: number;
  insight: string;
  overloadSuggestion: string;
}

export const workoutIntelligenceService = {
  async getIntelligence(userId: string) {
    const logs = await prisma.workoutLog.findMany({
      where: { userId },
      include: { exercises: true },
      orderBy: { date: "asc" },
    });

    const byExercise = new Map<
      string,
      Array<{ date: string; weight: number; sets: number; reps: number }>
    >();

    for (const log of logs) {
      for (const ex of log.exercises) {
        const key = ex.name.trim();
        const weight = parseFloat(ex.weight) || 0;
        const sets = parseInt(ex.sets, 10) || 1;
        const reps = parseInt(ex.reps, 10) || 8;
        const list = byExercise.get(key) || [];
        list.push({ date: log.date, weight, sets, reps });
        byExercise.set(key, list);
      }
    }

    const exercises: ExerciseProgressSummary[] = [];

    for (const [name, entries] of byExercise.entries()) {
      const sessions = entries.length;
      const firstWeight = entries[0].weight;
      const latestWeight = entries[entries.length - 1].weight;
      const bestWeight = Math.max(...entries.map((e) => e.weight));
      const totalVolume = entries.reduce(
        (acc, e) => acc + e.weight * e.sets * e.reps,
        0
      );
      const improvementKg = Number((latestWeight - firstWeight).toFixed(1));

      let insight = `Logged ${sessions} session${sessions > 1 ? "s" : ""} at ${latestWeight} kg.`;
      if (sessions >= 2 && improvementKg > 0) {
        insight = `Your ${name} improved from ${firstWeight} kg to ${latestWeight} kg (+${improvementKg} kg).`;
      } else if (sessions >= 2 && improvementKg === 0) {
        insight = `${name} held steady at ${latestWeight} kg across ${sessions} sessions.`;
      }

      let overloadSuggestion =
        "Log at least 2 sessions with weight data before increasing load.";
      if (sessions >= 2 && latestWeight > 0) {
        const last = entries[entries.length - 1];
        if (last.reps >= 8) {
          overloadSuggestion = `Consistent reps achieved. Consider +2.5 kg (${(
            latestWeight + 2.5
          ).toFixed(1)} kg) next session if form stays clean.`;
        } else {
          overloadSuggestion = `Build up to 8+ clean reps at ${latestWeight} kg before adding weight.`;
        }
      }

      exercises.push({
        name,
        sessions,
        firstWeight,
        latestWeight,
        bestWeight,
        totalVolume: Math.round(totalVolume),
        improvementKg,
        insight,
        overloadSuggestion,
      });
    }

    exercises.sort((a, b) => b.sessions - a.sessions);

    return {
      totalSessions: logs.length,
      trackedExercises: exercises.length,
      exercises,
    };
  },
};
