import { NextRequest } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { profileService } from "@/services/profile.service";
import { dashboardService } from "@/services/dashboard.service";
import { workoutIntelligenceService } from "@/services/workout-intelligence.service";
import { recoveryService } from "@/services/recovery.service";
import { aiService } from "@/services/ai.service";
import { ok, fail, ApiError } from "@/lib/api-response";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  try {
    checkRateLimit(req, "ai:chat", 20, 60_000);
    const authUser = await getAuthUser();
    if (!authUser) throw new ApiError(401, "Unauthorized");
    const body = await req.json();
    const message = (body.message || body.prompt || "").trim();
    if (!message) throw new ApiError(400, "Message is required");

    const [profile, dashData, intelligence, recoveryStats] = await Promise.all([
      profileService.getProfile(authUser.id),
      dashboardService.getDashboardData(authUser.id),
      workoutIntelligenceService.getIntelligence(authUser.id),
      recoveryService.getRecoveryStats(authUser.id),
    ]);

    const result = await aiService.chat(
      authUser.id,
      profile,
      {
        weeklyWorkouts: dashData.weeklyWorkouts,
        targetDaysPerWeek: dashData.targetDaysPerWeek,
        currentStreak: dashData.currentStreak,
        calories: dashData.calories,
        proteinIntake: dashData.proteinIntake,
        carbsIntake: dashData.carbsIntake,
        fatsIntake: dashData.fatsIntake,
        recoveryScore: dashData.recoveryScore,
        recoveryStatus: recoveryStats.status,
        recentExercises: intelligence.exercises.slice(0, 5).map((e) => ({
          name: e.name,
          bestWeight: e.bestWeight,
          latestWeight: e.latestWeight,
          sessions: e.sessions,
        })),
        activePlan: dashData.currentWorkoutPlan?.planName || null,
      },
      message
    );
    return ok(result, "AI chat response generated");
  } catch (err) {
    return fail(err);
  }
}
