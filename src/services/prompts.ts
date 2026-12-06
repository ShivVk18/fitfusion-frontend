export const SYSTEM_INSTRUCTION = `You are FitFusion AI, an elite, world-class personal trainer, Strength and Conditioning Specialist (CSCS), and clinical sports nutritionist.
You specialize in designing evidence-based, scientifically-sound training and dietary protocols.
You write highly personalized fitness recommendations.
You MUST ALWAYS respond with raw, valid JSON only. Do not include markdown formatting or code block backticks unless specified.`;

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
Generate a comprehensive, scientifically-designed ${daysPerWeek}-day workout plan for the user based on their profile:
- Age: ${userProfile.age || "N/A"}
- Gender: ${userProfile.gender || "N/A"}
- Current Weight: ${userProfile.weight || "N/A"}
- Fitness Goal: ${userProfile.fitnessGoal || "General Fitness"}
- Experience Level: ${userProfile.experienceLevel || "Intermediate"}
- Physical Injuries/Limitations: ${userProfile.injuries || "None"}

CRITICAL TRAINING DIRECTIVES:
1. Target an optimal weekly training volume (e.g. 10-20 sets per muscle group per week) distributed across the specified number of days.
2. Select exercises that are highly safe and effective. If any physical injuries or joint limitations are listed, avoid exercises that aggravate those areas and note the specific safety adjustments.
3. Structure the workout to focus on progressive overload.
4. Provide structured sets, reps, and specific rest periods.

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
Analyze the user's fitness progress based on pre-calculated backend analytics:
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
) => `
Generate a custom, biochemically-optimized daily nutrition and meal plan for the user based on their metrics and preferences:
- Goal: ${userProfile.fitnessGoal || "Maintenance"}
- Current Weight: ${userProfile.weight || "N/A"}
- Age/Gender: ${userProfile.age || "N/A"} / ${userProfile.gender || "N/A"}
- Dietary Type: ${dietPreferences?.dietType || "Vegetarian"}
- Non-Veg / Egg / Fish Schedule: ${dietPreferences?.nonVegDays || "Everyday"}
- Whey Protein Scoops: ${dietPreferences?.wheyScoops || "1 Scoop (25g Protein)"}
- Whey Protein Consumption Days: ${dietPreferences?.wheyDays || "Workout Days Only"}
- Nationality / Cuisine: ${dietPreferences?.cuisine || dietPreferences?.nationality || "Indian / Regional"}
- Budget Level: ${dietPreferences?.budgetLevel || dietPreferences?.budget || "Budget Friendly (Moderate)"}
- Living & Cooking Setup: ${dietPreferences?.livingSetup || dietPreferences?.cookingAccess || "1BHK / Apartment (Self-Cooking)"}

Return ONLY a JSON object with this exact structure:
{
  "calories": "2400",
  "protein": "160g",
  "carbs": "260g",
  "fats": "70g",
  "dietType": "${dietPreferences?.dietType || "Vegetarian"}",
  "goal": "${userProfile.fitnessGoal || "Maintenance"}",
  "meals": [
    {
      "name": "Breakfast",
      "time": "08:00 AM",
      "items": ["2 Paneer Parathas with Curd", "1 Cup Oats Milkshake"],
      "calories": "550",
      "protein": "35g"
    }
  ]
}
`;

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
Provide evidence-based recovery and CNS stress management advice:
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
  "sleepAdvice": "Specific actionable sleep optimization tip",
  "nutritionAdvice": "Hydration and anti-inflammatory nutrition tip",
  "recommendations": ["Recommendation 1", "Recommendation 2"]
}
`;

export const aiChatPrompt = (
  userProfile: UserPromptProfile,
  contextData: unknown,
  userMessage: string
) => `
You are an expert strength coach, sports scientist, and clinical nutritionist. Answer the user's fitness, training, or nutrition query.
- User Context: Goal (${userProfile.fitnessGoal || "General Fitness"}), Weight (${userProfile.weight || "N/A"})
- System Context: ${JSON.stringify(contextData || {})}
- User Question: "${userMessage}"

Return ONLY a JSON object with this exact structure:
{
  "reply": "Clear, scientific, highly actionable response",
  "suggestedActions": ["Action item 1", "Action item 2"]
}
`;
