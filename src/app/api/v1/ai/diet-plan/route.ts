import { NextRequest } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { profileService } from "@/services/profile.service";
import { aiService } from "@/services/ai.service";
import { ok, fail, ApiError } from "@/lib/api-response";

export async function POST(req: NextRequest) {
  try {
    const authUser = await getAuthUser();
    if (!authUser) throw new ApiError(401, "Unauthorized");
    let body = {};
    try {
      body = await req.json();
    } catch {
      // default
    }
    const profile = await profileService.getProfile(authUser.id);
    const result = await aiService.generateDietPlan(authUser.id, profile, body);
    return ok(result, "AI diet plan generated");
  } catch (err) {
    return fail(err);
  }
}
