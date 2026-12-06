import { NextRequest } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { profileService } from "@/services/profile.service";
import { aiService } from "@/services/ai.service";
import { ok, fail, ApiError } from "@/lib/api-response";

export async function POST(req: NextRequest) {
  try {
    const authUser = await getAuthUser();
    if (!authUser) throw new ApiError(401, "Unauthorized");
    let body: { daysPerWeek?: number; DaysPerWeek?: number } = {};
    try {
      body = await req.json();
    } catch {
      // default
    }
    const profile = await profileService.getProfile(authUser.id);
    const result = await aiService.generateWorkoutPlan(
      authUser.id,
      profile,
      body.daysPerWeek || body.DaysPerWeek || 4
    );
    return ok(result, "AI workout plan generated");
  } catch (err) {
    return fail(err);
  }
}
