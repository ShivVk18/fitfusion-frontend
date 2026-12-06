import { getAuthUser } from "@/lib/auth";
import { profileService } from "@/services/profile.service";
import { progressService } from "@/services/progress.service";
import { aiService } from "@/services/ai.service";
import { ok, fail, ApiError } from "@/lib/api-response";

export async function POST() {
  try {
    const authUser = await getAuthUser();
    if (!authUser) throw new ApiError(401, "Unauthorized");
    const [profile, stats, logs] = await Promise.all([
      profileService.getProfile(authUser.id),
      progressService.getProgressStats(authUser.id),
      progressService.getProgress(authUser.id),
    ]);
    const result = await aiService.analyzeProgress(
      authUser.id,
      profile,
      stats,
      logs
    );
    return ok(result, "AI progress analysis completed");
  } catch (err) {
    return fail(err);
  }
}
