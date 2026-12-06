import { GoogleGenAI } from "@google/genai";
import { prisma } from "@/lib/prisma";
import type { Prisma } from "../../prisma/generated/client";
import {
  SYSTEM_INSTRUCTION,
  workoutPlanPrompt,
  progressAnalysisPrompt,
  dietPlanPrompt,
  recoveryAdvicePrompt,
  aiChatPrompt,
  type UserPromptProfile,
  type DietPreferencesInput,
} from "./prompts";

function extractJson<T = Record<string, unknown>>(text: string): T {
  const cleaned = text.replace(/```json/gi, "").replace(/```/g, "").trim();
  try {
    return JSON.parse(cleaned) as T;
  } catch (err) {
    const startObj = cleaned.indexOf("{");
    const endObj = cleaned.lastIndexOf("}");
    if (startObj !== -1 && endObj !== -1 && endObj > startObj) {
      return JSON.parse(cleaned.substring(startObj, endObj + 1)) as T;
    }
    throw err;
  }
}

async function callGeminiJson<T = Record<string, unknown>>(
  promptText: string
): Promise<T> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured");
  }
  const ai = new GoogleGenAI({ apiKey });

  const response = await ai.models.generateContent({
    model: "gemini-2.0-flash",
    contents: promptText,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      temperature: 0.7,
    },
  });

  const rawText = response.text || "";
  return extractJson<T>(rawText);
}

async function saveAiHistory(
  userId: string,
  requestType: string,
  prompt: string,
  requestData: Prisma.InputJsonValue,
  responseData: Prisma.InputJsonValue
) {
  try {
    await prisma.aIHistory.create({
      data: {
        userId,
        requestType,
        prompt: prompt.slice(0, 1000),
        requestData,
        responseData,
      },
    });
  } catch (err) {
    console.error("Failed to record AIHistory log:", err);
  }
}

export const aiService = {
  async generateWorkoutPlan(
    userId: string,
    userProfile: UserPromptProfile,
    daysPerWeek = 4
  ) {
    const prompt = workoutPlanPrompt(userProfile, daysPerWeek);
    let result: Record<string, unknown>;
    try {
      result = await callGeminiJson(prompt);
    } catch {
      result = {
        plan_name: `${userProfile.fitnessGoal || "Strength"} Core Protocol`,
        split_type: daysPerWeek > 3 ? "Upper-Lower" : "Full Body",
        duration: "4 weeks",
        days: Array.from({ length: daysPerWeek }).map((_, i) => ({
          day: `Day ${i + 1} - ${i % 2 === 0 ? "Upper Body Focus" : "Lower Body & Core"}`,
          focus: i % 2 === 0 ? "Hypertrophy" : "Strength",
          exercises: [
            {
              name: i % 2 === 0 ? "Barbell Bench Press" : "Barbell Back Squat",
              sets: "4",
              reps: "8-10",
              rest: "90s",
            },
            {
              name: i % 2 === 0 ? "Bent-Over Dumbbell Row" : "Romanian Deadlift",
              sets: "3",
              reps: "10-12",
              rest: "60s",
            },
            {
              name: i % 2 === 0 ? "Overhead Shoulder Press" : "Walking Lunges",
              sets: "3",
              reps: "12",
              rest: "60s",
            },
          ],
        })),
      };
    }

    await saveAiHistory(
      userId,
      "WORKOUT_PLAN",
      prompt,
      { daysPerWeek },
      result as Prisma.InputJsonValue
    );
    return result;
  },

  async analyzeProgress(
    userId: string,
    userProfile: UserPromptProfile,
    progressStats: {
      weightTrend: string;
      weeklyChange: number;
      plateau: boolean;
      strengthAnalysis?: { chestTrend?: string; bicepsTrend?: string };
    },
    recentLogs: unknown[]
  ) {
    const prompt = progressAnalysisPrompt(
      userProfile,
      progressStats,
      recentLogs
    );
    let result: Record<string, unknown>;
    try {
      result = await callGeminiJson(prompt);
    } catch {
      result = {
        summary: `Current weight trend is ${progressStats?.weightTrend || "stable"}. Progress is tracking regularly.`,
        plateauAnalysis: progressStats?.plateau
          ? "Weight metrics show minimal fluctuation. Recommend adjusting volume."
          : "No plateau detected.",
        actionableTips: [
          "Maintain daily protein target relative to body mass.",
          "Focus on progressive overload by increasing weight or reps weekly.",
        ],
        recommendedAdjustments: {
          workout: "Add 1 additional set to compound lifts",
          nutrition: "Increase daily protein intake by 10g",
        },
      };
    }

    await saveAiHistory(
      userId,
      "PROGRESS_ANALYSIS",
      prompt,
      { progressStats } as Prisma.InputJsonValue,
      result as Prisma.InputJsonValue
    );
    return result;
  },

  async generateDietPlan(
    userId: string,
    userProfile: UserPromptProfile,
    dietPreferences: DietPreferencesInput
  ) {
    const prompt = dietPlanPrompt(userProfile, dietPreferences);
    let result: Record<string, unknown>;
    try {
      result = await callGeminiJson(prompt);
    } catch {
      result = {
        calories: "2400",
        protein: "165g",
        carbs: "250g",
        fats: "70g",
        dietType: dietPreferences?.dietType || "Balanced High Protein",
        goal: userProfile?.fitnessGoal || "Muscle Growth",
        meals: [
          {
            name: "Breakfast",
            time: "08:00 AM",
            items: ["4 Egg Whites + 2 Whole Eggs", "1 Cup Oatmeal", "1 Banana"],
            calories: "550",
            protein: "38g",
          },
          {
            name: "Lunch",
            time: "01:00 PM",
            items: [
              "200g Grilled Chicken Breast",
              "1.5 Cups Rice",
              "Steamed Broccoli",
            ],
            calories: "650",
            protein: "52g",
          },
          {
            name: "Pre-Workout Snack",
            time: "04:30 PM",
            items: ["1 Scoop Whey Protein", "1 Apple", "15g Almonds"],
            calories: "300",
            protein: "28g",
          },
          {
            name: "Dinner",
            time: "08:00 PM",
            items: ["200g Lean Protein", "Sweet Potato", "Mixed Salad"],
            calories: "650",
            protein: "45g",
          },
        ],
      };
    }

    await saveAiHistory(
      userId,
      "DIET_PLAN",
      prompt,
      { dietPreferences } as unknown as Prisma.InputJsonValue,
      result as Prisma.InputJsonValue
    );
    return result;
  },

  async generateRecoveryAdvice(
    userId: string,
    userProfile: UserPromptProfile,
    recoveryMetrics: {
      avgSleep?: number;
      latestScore?: number;
      latest?: {
        fatigue?: number;
        soreness?: number;
        stress?: number;
        hydration?: number;
      };
    }
  ) {
    const prompt = recoveryAdvicePrompt(userProfile, recoveryMetrics);
    let result: Record<string, unknown>;
    try {
      result = await callGeminiJson(prompt);
    } catch {
      result = {
        recoveryScoreCategory:
          (recoveryMetrics?.latestScore ?? 80) >= 75
            ? "Optimal"
            : "Needs Attention",
        readinessStatus:
          (recoveryMetrics?.latestScore ?? 80) >= 70
            ? "High intensity training ready"
            : "Active recovery & light session recommended",
        sleepAdvice:
          "Aim for 7.5 - 8.5 hours of uninterrupted sleep in a dark, cool room.",
        nutritionAdvice:
          "Drink at least 3 liters of water daily and replenish electrolytes post-workout.",
        recommendations: [
          "Perform 10-15 minutes of light mobility work before bedtime.",
          "Keep hydration consistent throughout the day.",
        ],
      };
    }

    await saveAiHistory(
      userId,
      "RECOVERY_ADVICE",
      prompt,
      { recoveryMetrics } as Prisma.InputJsonValue,
      result as Prisma.InputJsonValue
    );
    return result;
  },

  async chat(
    userId: string,
    userProfile: UserPromptProfile,
    contextData: unknown,
    userMessage: string
  ) {
    const prompt = aiChatPrompt(userProfile, contextData, userMessage);
    let result: Record<string, unknown>;
    try {
      result = await callGeminiJson(prompt);
    } catch {
      result = {
        reply: `I reviewed your question about "${userMessage}". For optimal results, align your training volume with your recovery and protein intake, and prioritize 7-8 hours of sleep.`,
        suggestedActions: [
          "Track today's workout log",
          "Log daily hydration level",
        ],
      };
    }

    await saveAiHistory(
      userId,
      "CHAT",
      prompt,
      { userMessage, contextData } as Prisma.InputJsonValue,
      result as Prisma.InputJsonValue
    );
    return result;
  },

  async getAiHistory(userId: string) {
    return prisma.aIHistory.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 20,
    });
  },
};
