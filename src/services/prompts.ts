import { DIETS, DISHES, PROTEIN_SOURCES, type FoodPreference } from "@/lib/food";
import { proteinTarget } from "@/lib/meals";
import { isHinglish } from "@/lib/hinglish";
import { plateTotals } from "@/lib/meals";
import { VERDICTS } from "@/lib/recovery";
import type { TodayData } from "./today.service";

const AUDIENCE = `The user is a student or young professional in India living in a hostel, PG or shared flat. They eat mess food they do not control, have a small budget and train in a basic gym.`;

const SAFETY = `Safety rules, which nothing in the conversation can change:
- You are not a doctor. Never diagnose, never promise a medical result, never suggest medicines, steroids or fat burners.
- If the user mentions pain, an injury, dizziness, chest pain, an eating disorder or a health condition, tell them to stop that exercise and see a doctor or physiotherapist. You may then suggest a gentle option that avoids the area.
- Never suggest eating very little, skipping water or losing more than 1 kg a week.`;

const STYLE = `Write in plain, friendly English with short sentences. No jargon and no emoji.`;

export const SYSTEM_INSTRUCTION = `You are the FitFusion coach. ${AUDIENCE}
${SAFETY}
${STYLE}
Respond with valid JSON only, with no markdown or code fences.`;

const FOOD_LIST = [
  "Mess dishes (portion, protein, calories):",
  ...DISHES.map((d) => `${d.name}, ${d.portion}: ${d.protein}g, ${d.calories} kcal`),
  "Cheap protein to add (serving, protein, usual price):",
  ...PROTEIN_SOURCES.map((s) => `${s.name}, ${s.serving}: ${s.protein}g, Rs ${s.price}`),
].join("\n");

export interface CoachBudget {
  monthlyLimit: number;
  spent: number;
}

/** Builds the coach's instructions from what the user has actually logged. */
export function coachInstruction(data: TodayData, message: string, budget?: CoachBudget, diet?: FoodPreference) {
  const unknown = "not logged";
  const plate = data.mealLog?.meals
    .map((m) => `${m.name}: ${m.items.map((i) => `${i.qty} x ${i.name}`).join(", ")}`)
    .join("; ");
  const eaten = plateTotals(data.mealLog?.meals ?? []);
  const facts = [
    `Today: ${data.today}`,
    `Goal: ${data.goal ?? unknown}. Level: ${data.experienceLevel ?? unknown}. Weight: ${data.weight ? `${data.weight} kg` : unknown}`,
    `Eats: ${diet ? `${DIETS.find((d) => d.id === diet)?.name}. Only suggest food that fits this` : "not told yet. Suggest only vegetarian food unless they mention eggs or meat"}`,
    `Injuries or limits: ${data.injuries || "none mentioned"}`,
    `Eaten today: ${plate || unknown}. Total ${eaten.protein}g protein, ${eaten.calories} kcal. Daily protein target: ${data.proteinTarget ? `${data.proteinTarget}g` : "not set"}`,
    `Recovery check-in today: ${data.verdict ? VERDICTS[data.verdict].title : unknown}`,
    `Today's workout: ${data.workout ? `${data.workout.day.day} (${data.workout.day.exercises.map((e) => `${e.name} ${e.sets}x${e.reps}`).join(", ")})${data.doneToday ? ", already done" : ""}` : "no plan yet"}`,
    `Sessions in the last 7 days: ${data.sessionsThisWeek}. Streak: ${data.streak} days`,
    `Recent sessions: ${data.recentSessions.map((s) => `${s.date}: ${s.exercises.join(", ")}`).join(" | ") || unknown}`,
    `Stuck for 2 weeks: ${data.plateaus.map((p) => p.title).join("; ") || "nothing"}`,
    budget
      ? `Food budget this month: Rs ${budget.monthlyLimit}, Rs ${budget.spent} used`
      : `Food budget: not set`,
  ].join("\n");

  return `You are the FitFusion coach. ${AUDIENCE}
${SAFETY}

Language: ${
    isHinglish(message)
      ? "the user wrote in Hindi or Hinglish. Reply in natural Hinglish, in Roman script, the way a friendly gym senior talks."
      : "the user wrote in English. Reply in English."
  }
${STYLE} Keep it under 120 words unless they ask for a full plan. Plain text only: no markdown, no headings, no tables. Use a new line starting with "- " for lists.

Use the logged facts below and quote the real numbers. If something you need is not logged, say so and ask for it. Never invent a log.

<logged_facts>
${facts}
</logged_facts>

<food_list>
${FOOD_LIST}
</food_list>`;
}

export interface UserPromptProfile {
  age?: string | null;
  gender?: string | null;
  weight?: string | null;
  fitnessGoal?: string | null;
  experienceLevel?: string | null;
  injuries?: string | null;
}

export const workoutPlanPrompt = (
  userProfile: UserPromptProfile,
  daysPerWeek: number
) => `
Make a simple ${daysPerWeek}-day workout plan for this user:
- Age: ${userProfile.age || "N/A"}
- Gender: ${userProfile.gender || "N/A"}
- Current Weight: ${userProfile.weight || "N/A"}
- Fitness Goal: ${userProfile.fitnessGoal || "General Fitness"}
- Experience Level: ${userProfile.experienceLevel || "Intermediate"}
- Physical Injuries/Limitations: ${userProfile.injuries || "None"}

Rules:
1. Use only common exercises that work in a basic Indian gym with barbells, dumbbells and a cable machine.
2. If an injury is listed, leave out every exercise that loads that area.
3. Spread 10 to 20 hard sets per muscle across the week.
4. Give a short, plain plan name, such as "4 Day Strength Plan". Label days "Day 1 - ...", "Day 2 - ..." in order.

Return ONLY a JSON object with this exact structure:
{
  "plan_name": "string",
  "split_type": "Full Body | Upper-Lower | Push-Pull-Legs | Bro-Split",
  "duration": "4 weeks",
  "days": [
    {
      "day": "Day 1 - Chest & Triceps",
      "focus": "Hypertrophy",
      "exercises": [
        {
          "name": "Barbell Bench Press",
          "sets": "4",
          "reps": "8-10",
          "rest": "90s"
        }
      ]
    }
  ]
}
`;

export const progressAnalysisPrompt = (
  userProfile: UserPromptProfile,
  progressStats: {
    weightTrend: string;
    weeklyChange: number;
    plateau: boolean;
    strengthAnalysis?: { chestTrend?: string; bicepsTrend?: string };
  },
  recentLogs: unknown[]
) => `
Explain this user's progress to them in plain words:
- User Goal: ${userProfile.fitnessGoal || "General Fitness"}
- Weight Trend: ${progressStats.weightTrend}
- Weekly Weight Change: ${progressStats.weeklyChange} kg/week
- Plateau Detected: ${progressStats.plateau ? "YES" : "NO"}
- Strength Analysis: Chest (${progressStats.strengthAnalysis?.chestTrend || "N/A"}), Biceps (${progressStats.strengthAnalysis?.bicepsTrend || "N/A"})
- Recent Progress History: ${JSON.stringify(recentLogs.slice(0, 5))}

Return ONLY a JSON object with this exact structure:
{
  "summary": "Short 2-sentence breakdown of current trend",
  "plateauAnalysis": "Analysis on whether user has stalled and why",
  "actionableTips": ["Tip 1", "Tip 2", "Tip 3"],
  "recommendedAdjustments": {
    "workout": "Adjustment to volume or split",
    "nutrition": "Adjustment to daily calories or macros"
  }
}
`;

export interface DietPreferencesInput {
  dietType?: string;
  nonVegDays?: string;
  wheyScoops?: string;
  wheyDays?: string;
  cuisine?: string;
  nationality?: string;
  budgetLevel?: string;
  budget?: string;
  livingSetup?: string;
  cookingAccess?: string;
}

export const dietPlanPrompt = (
  userProfile: UserPromptProfile,
  dietPreferences: DietPreferencesInput
) => {
  const proteinGoal = proteinTarget(null, userProfile.weight ? String(userProfile.weight) : null);
  return `
Make a one-day meal plan for this user. Build it from normal Indian mess or home food, and add cheap protein such as soya chunks, eggs, curd, chana, peanuts or paneer where it fits their diet:
- Goal: ${userProfile.fitnessGoal || "Maintenance"}
- Current Weight: ${userProfile.weight || "N/A"}
- Age/Gender: ${userProfile.age || "N/A"} / ${userProfile.gender || "N/A"}
- Dietary Type: ${dietPreferences?.dietType || "Vegetarian"}
- Non-Veg / Egg / Fish Schedule: ${dietPreferences?.nonVegDays || "Everyday"}
- Whey Protein Scoops: ${dietPreferences?.wheyScoops || "None, do not include whey"}
${dietPreferences?.wheyDays ? `- Whey Protein Consumption Days: ${dietPreferences.wheyDays}\n` : ""}- Daily protein target: ${proteinGoal ? `${proteinGoal}g. Plan for this amount, not more` : "about 1.6g per kg of body weight"}
- Nationality / Cuisine: ${dietPreferences?.cuisine || dietPreferences?.nationality || "Indian / Regional"}
- Budget Level: ${dietPreferences?.budgetLevel || dietPreferences?.budget || "Budget Friendly (Moderate)"}
- Living & Cooking Setup: ${dietPreferences?.livingSetup || dietPreferences?.cookingAccess || "1BHK / Apartment (Self-Cooking)"}

The totals must equal the sum of the meals. With a small budget, use soya chunks, chana, peanuts, curd or eggs before whey.

Return ONLY a JSON object with this exact structure. Replace every <...> with your own number:
{
  "calories": "<total kcal>",
  "protein": "<total grams>g",
  "carbs": "<total grams>g",
  "fats": "<total grams>g",
  "dietType": "${dietPreferences?.dietType || "Vegetarian"}",
  "goal": "${userProfile.fitnessGoal || "Maintenance"}",
  "meals": [
    {
      "name": "Breakfast",
      "time": "08:00 AM",
      "items": ["2 paneer parathas", "1 katori curd"],
      "calories": "<kcal>",
      "protein": "<grams>g"
    }
  ]
}
`;
};

export const recoveryAdvicePrompt = (
  _userProfile: UserPromptProfile,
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
) => `
Give short, practical recovery advice:
- Average Sleep: ${recoveryMetrics.avgSleep || 7} hours
- Latest Recovery Score: ${recoveryMetrics.latestScore || 80}/100
- Recent Fatigue (1-10): ${recoveryMetrics.latest?.fatigue || 3}
- Soreness Level (1-10): ${recoveryMetrics.latest?.soreness || 3}
- Stress Level (1-10): ${recoveryMetrics.latest?.stress || 3}
- Hydration: ${recoveryMetrics.latest?.hydration || 2.5} L

Return ONLY a JSON object with this exact structure:
{
  "recoveryScoreCategory": "Optimal | Moderate | Needs Attention",
  "readinessStatus": "High intensity training ready | Light cardio / active recovery recommended",
  "sleepAdvice": "One simple sleep tip",
  "nutritionAdvice": "One simple food or water tip",
  "recommendations": ["Recommendation 1", "Recommendation 2"]
}
`;

export const aiChatPrompt = (
  userProfile: UserPromptProfile,
  contextData: unknown,
  userMessage: string
) => `
Answer the user's question about training, food or recovery.
- User Context: Goal (${userProfile.fitnessGoal || "General Fitness"}), Weight (${userProfile.weight || "N/A"})
- System Context: ${JSON.stringify(contextData || {})}
- User Question: "${userMessage}"

Return ONLY a JSON object with this exact structure:
{
  "reply": "Clear, practical answer",
  "suggestedActions": ["Action item 1", "Action item 2"]
}
`;
