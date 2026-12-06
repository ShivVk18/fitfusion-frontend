import { prisma } from "@/lib/prisma";
import { ApiError } from "@/lib/api-response";
import type { Prisma } from "../../prisma/generated/client";

export interface DietInput {
  calories: string | number;
  protein?: string | number;
  protien?: string | number;
  carbs?: string | number;
  fats?: string | number;
  dietType?: string;
  diet_type?: string;
  goal?: string;
  meals?: Prisma.InputJsonValue;
  mealTimings?: Prisma.InputJsonValue;
  date?: string;
}

export const dietService = {
  async createDiet(userId: string, dietData: DietInput) {
    const entryDate = dietData.date || new Date().toISOString().split("T")[0];

    return prisma.diet.create({
      data: {
        userId,
        calories: String(dietData.calories),
        protein: String(dietData.protein ?? dietData.protien ?? "0"),
        carbs: String(dietData.carbs ?? "0"),
        fats: String(dietData.fats ?? "0"),
        dietType: dietData.dietType || dietData.diet_type || "Balanced",
        goal: dietData.goal || "Maintenance",
        meals: dietData.meals ?? [],
        mealTimings: dietData.mealTimings ?? [],
        date: entryDate,
      },
    });
  },

  async getDiets(userId: string) {
    return prisma.diet.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });
  },

  async getTodayDiet(userId: string) {
    const today = new Date().toISOString().split("T")[0];
    const diet = await prisma.diet.findFirst({
      where: { userId, date: today },
    });
    if (!diet) {
      return prisma.diet.findFirst({
        where: { userId },
        orderBy: { createdAt: "desc" },
      });
    }
    return diet;
  },

  async updateDiet(
    userId: string,
    dietId: string,
    updateData: Partial<DietInput>
  ) {
    const diet = await prisma.diet.findFirst({
      where: { id: dietId, userId },
    });
    if (!diet) throw new ApiError(404, "Diet entry not found");

    return prisma.diet.update({
      where: { id: dietId },
      data: {
        calories:
          updateData.calories !== undefined
            ? String(updateData.calories)
            : diet.calories,
        protein:
          updateData.protein !== undefined
            ? String(updateData.protein)
            : updateData.protien !== undefined
              ? String(updateData.protien)
              : diet.protein,
        carbs:
          updateData.carbs !== undefined ? String(updateData.carbs) : diet.carbs,
        fats:
          updateData.fats !== undefined ? String(updateData.fats) : diet.fats,
        dietType: updateData.dietType || updateData.diet_type || diet.dietType,
        goal: updateData.goal || diet.goal,
        meals:
          updateData.meals !== undefined
            ? updateData.meals
            : (diet.meals as Prisma.InputJsonValue) ?? [],
        mealTimings:
          updateData.mealTimings !== undefined
            ? updateData.mealTimings
            : (diet.mealTimings as Prisma.InputJsonValue) ?? [],
      },
    });
  },

  async deleteDiet(userId: string, dietId: string) {
    const diet = await prisma.diet.findFirst({
      where: { id: dietId, userId },
    });
    if (!diet) throw new ApiError(404, "Diet entry not found");

    await prisma.diet.delete({ where: { id: dietId } });
    return true;
  },
};
