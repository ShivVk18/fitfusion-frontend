import { prisma } from "@/lib/prisma";
import { istDay } from "@/lib/dates";
import { ApiError } from "@/lib/api-response";

export interface LogWorkoutInput {
  workoutId?: string | null;
  date?: string;
  duration?: string;
  notes?: string;
  exercises?: Array<{
    name: string;
    sets: string | number;
    reps: string | number;
    weight?: string | number;
    Weight?: string | number;
  }>;
  exercise?: Array<{
    name: string;
    sets: string | number;
    reps: string | number;
    weight?: string | number;
    Weight?: string | number;
  }>;
}

export const workoutLogService = {
  async logWorkout(userId: string, logData: LogWorkoutInput) {
    const logDate = logData.date || istDay();
    const rawExercises = logData.exercises || logData.exercise || [];

    const existingLog = await prisma.workoutLog.findFirst({
      where: { userId, date: logDate },
    });

    if (existingLog) {
      throw new ApiError(400, "Workout log for this date already exists");
    }

    return prisma.workoutLog.create({
      data: {
        userId,
        workoutId: logData.workoutId || null,
        date: logDate,
        duration: logData.duration || "45 mins",
        notes: logData.notes || "",
        exercises: {
          create: rawExercises.map((ex) => ({
            name: ex.name,
            sets: String(ex.sets),
            reps: String(ex.reps),
            weight: String(ex.weight ?? ex.Weight ?? "0"),
          })),
        },
      },
      include: {
        exercises: true,
      },
    });
  },

  async getWorkoutLogs(userId: string) {
    return prisma.workoutLog.findMany({
      where: { userId },
      include: { exercises: true, workout: true },
      orderBy: { date: "desc" },
    });
  },

  async getWorkoutLogById(userId: string, logId: string) {
    const log = await prisma.workoutLog.findFirst({
      where: { id: logId, userId },
      include: { exercises: true, workout: true },
    });
    if (!log) throw new ApiError(404, "Workout log not found");
    return log;
  },

  async deleteWorkoutLog(userId: string, logId: string) {
    const log = await prisma.workoutLog.findFirst({
      where: { id: logId, userId },
    });
    if (!log) throw new ApiError(404, "Workout log not found");

    await prisma.workoutLog.delete({ where: { id: logId } });
    return true;
  },
};
