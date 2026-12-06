import { prisma } from "@/lib/prisma";
import { ApiError } from "@/lib/api-response";

export interface WorkoutPlanInput {
  planName?: string;
  plan_name?: string;
  splitType?: string;
  split_type?: string;
  duration?: string;
  createdByAI?: boolean;
  created_by_AI?: boolean;
  days?: Array<{
    day: string;
    focus: string;
    exercises?: Array<{
      name: string;
      sets: string | number;
      reps: string | number;
      rest: string | number;
    }>;
  }>;
}

export const workoutService = {
  async createWorkoutPlan(userId: string, planData: WorkoutPlanInput) {
    const name =
      planData.planName || planData.plan_name || "Personalized Workout Plan";
    const split =
      planData.splitType || planData.split_type || "Custom Split";
    const isAi =
      planData.createdByAI !== undefined
        ? planData.createdByAI
        : planData.created_by_AI !== undefined
          ? planData.created_by_AI
          : true;

    return prisma.workout.create({
      data: {
        userId,
        planName: name,
        splitType: split,
        createdByAI: isAi,
        duration: planData.duration || "4 weeks",
        days: {
          create: (planData.days || []).map((dayObj) => ({
            day: dayObj.day,
            focus: dayObj.focus,
            exercises: {
              create: (dayObj.exercises || []).map((ex) => ({
                name: ex.name,
                sets: String(ex.sets),
                reps: String(ex.reps),
                rest: String(ex.rest),
              })),
            },
          })),
        },
      },
      include: {
        days: {
          include: {
            exercises: true,
          },
        },
      },
    });
  },

  async getUserWorkouts(userId: string) {
    return prisma.workout.findMany({
      where: { userId },
      include: {
        days: {
          include: {
            exercises: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });
  },

  async getWorkoutById(userId: string, planId: string) {
    const workout = await prisma.workout.findFirst({
      where: { id: planId, userId },
      include: {
        days: {
          include: {
            exercises: true,
          },
        },
      },
    });

    if (!workout) throw new ApiError(404, "Workout plan not found");
    return workout;
  },

  async deleteWorkoutPlan(userId: string, planId: string) {
    const workout = await prisma.workout.findFirst({
      where: { id: planId, userId },
    });
    if (!workout) throw new ApiError(404, "Workout plan not found");

    await prisma.workout.delete({ where: { id: planId } });
    return true;
  },
};
