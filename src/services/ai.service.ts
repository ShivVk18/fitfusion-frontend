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
  coachInstruction,
  type CoachBudget,
  type UserPromptProfile,
  type DietPreferencesInput,
} from "./prompts";
import { ApiError } from "@/lib/api-response";
import type { FoodPreference } from "@/lib/food";
import type { TodayData } from "./today.service";

const MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

function geminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("GEMINI_API_KEY is not configured");
  return new GoogleGenAI({ apiKey });
}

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
  const response = await geminiClient().models.generateContent({
    model: MODEL,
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
    } catch (error) {
      console.error("[AI] Using the standard answer instead:", error);
      result = {
        plan_name: `${daysPerWeek} Day Starter Plan`,
        split_type: daysPerWeek > 3 ? "Upper-Lower" : "Full Body",
        duration: "4 weeks",
        days: Array.from({ length: daysPerWeek }).map((_, i) => ({
          day: `Day ${i + 1} - ${i % 2 === 0 ? "Upper Body" : "Lower Body"}`,
          focus: i % 2 === 0 ? "Chest, back, shoulders" : "Legs",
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
    } catch (error) {
      console.error("[AI] Using the standard answer instead:", error);
      result = {
        summary: `Current weight trend is ${progressStats?.weightTrend || "stable"}. Keep logging once a week.`,
        plateauAnalysis: progressStats?.plateau
          ? "Your weight has barely moved. Change one thing this week."
          : "You are not stuck.",
        actionableTips: [
          "Hit your protein target every day.",
          "Add a little weight or one more rep each week.",
        ],
        recommendedAdjustments: {
          workout: "Add one set to your main lifts",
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
    } catch (error) {
      console.error("[AI] Using the standard answer instead:", error);
      result = {
        calories: "2200",
        protein: "100g",
        carbs: "290g",
        fats: "65g",
        dietType: dietPreferences?.dietType || "Vegetarian",
        goal: userProfile?.fitnessGoal || "General Fitness",
        // Vegan, so it is safe to show whatever the user eats.
        meals: [
          {
            name: "Breakfast",
            time: "08:30 AM",
            items: ["1 plate poha with peanuts", "1 katori moong sprouts", "1 banana"],
            calories: "540",
            protein: "20g",
          },
          {
            name: "Lunch",
            time: "01:00 PM",
            items: ["3 rotis", "1 katori rajma", "1 katori rice", "Salad"],
            calories: "690",
            protein: "23g",
          },
          {
            name: "Snacks",
            time: "05:00 PM",
            items: ["50g roasted chana", "1 fistful peanuts"],
            calories: "355",
            protein: "17g",
          },
          {
            name: "Dinner",
            time: "08:30 PM",
            items: ["3 rotis", "1 katori dal", "50g soya chunks, soaked"],
            calories: "630",
            protein: "42g",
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
    } catch (error) {
      console.error("[AI] Using the standard answer instead:", error);
      result = {
        recoveryScoreCategory:
          (recoveryMetrics?.latestScore ?? 80) >= 75
            ? "Optimal"
            : "Needs Attention",
        readinessStatus:
          (recoveryMetrics?.latestScore ?? 80) >= 70
            ? "Ready to train"
            : "Keep it light today",
        sleepAdvice:
          "Aim for 7 to 8 hours. Keep the phone away from the bed.",
        nutritionAdvice:
          "Keep a water bottle with you and finish it 3 times a day.",
        recommendations: [
          "Stretch for 10 minutes before bed.",
          "Take a short walk after dinner.",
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
    } catch (error) {
      console.error("[AI] Using the standard answer instead:", error);
      result = {
        reply: "I can't reach the AI right now, so I can't answer that properly. Please try again in a minute.",
        suggestedActions: [],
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

  /**
   * Streams a reply built on the user's own logs. Throws before the first word
   * if Gemini is unreachable, so the caller can send a proper error.
   */
  async streamChat(
    userId: string,
    data: TodayData,
    message: string,
    budget?: CoachBudget,
    diet?: FoodPreference
  ): Promise<ReadableStream<Uint8Array>> {
    const earlier = await prisma.aIHistory.findMany({
      where: { userId, requestType: "CHAT" },
      orderBy: { createdAt: "desc" },
      take: 4,
    });
    const contents = earlier.reverse().flatMap((turn) => {
      const asked = (turn.requestData as { userMessage?: string } | null)?.userMessage;
      const reply = (turn.responseData as { reply?: string } | null)?.reply;
      return asked && reply
        ? [
            { role: "user", parts: [{ text: asked }] },
            { role: "model", parts: [{ text: reply }] },
          ]
        : [];
    });

    let chunks: AsyncIterator<{ text?: string }>;
    let first: IteratorResult<{ text?: string }>;
    try {
      const stream = await geminiClient().models.generateContentStream({
        model: MODEL,
        contents: [...contents, { role: "user", parts: [{ text: message }] }],
        config: {
          systemInstruction: coachInstruction(data, message, budget, diet),
          temperature: 0.6,
          maxOutputTokens: 1500,
        },
      });
      chunks = stream[Symbol.asyncIterator]();
      first = await chunks.next();
    } catch (error) {
      console.error("[AI] Chat failed:", error);
      throw new ApiError(503, "The coach is busy right now. Please try again in a minute.");
    }

    const encoder = new TextEncoder();
    return new ReadableStream({
      async start(controller) {
        let reply = "";
        try {
          for (let part = first; !part.done; part = await chunks.next()) {
            const text = part.value.text ?? "";
            reply += text;
            controller.enqueue(encoder.encode(text));
          }
          // Saved before closing, so a reload right after the reply still shows it.
          if (reply) await saveAiHistory(userId, "CHAT", message, { userMessage: message }, { reply });
          controller.close();
        } catch (error) {
          console.error("[AI] Chat stopped midway:", error);
          controller.error(error);
        }
      },
    });
  },

  async getAiHistory(userId: string) {
    return prisma.aIHistory.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 20,
    });
  },
};
