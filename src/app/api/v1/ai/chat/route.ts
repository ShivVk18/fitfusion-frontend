import { NextRequest } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { profileService } from "@/services/profile.service";
import { dashboardService } from "@/services/dashboard.service";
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

    const [profile, dashData] = await Promise.all([
      profileService.getProfile(authUser.id),
      dashboardService.getDashboardData(authUser.id),
    ]);

    const result = await aiService.chat(
      authUser.id,
      profile,
      {
        weeklyWorkouts: dashData.weeklyWorkouts,
        currentStreak: dashData.currentStreak,
        calories: dashData.calories,
        proteinIntake: dashData.proteinIntake,
        recoveryScore: dashData.recoveryScore,
      },
      message
    );
    return ok(result, "AI chat response generated");
  } catch (err) {
    return fail(err);
  }
}
