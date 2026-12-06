import { getAuthUser } from "@/lib/auth";
import { profileService } from "@/services/profile.service";
import { recoveryService } from "@/services/recovery.service";
import { aiService } from "@/services/ai.service";
import { ok, fail, ApiError } from "@/lib/api-response";

export async function POST() {
  try {
    const authUser = await getAuthUser();
    if (!authUser) throw new ApiError(401, "Unauthorized");
    const [profile, metrics] = await Promise.all([
      profileService.getProfile(authUser.id),
      recoveryService.getRecoveryStats(authUser.id),
    ]);
    const result = await aiService.generateRecoveryAdvice(
      authUser.id,
      profile,
      metrics
    );
    return ok(result, "AI recovery advice generated");
  } catch (err) {
    return fail(err);
  }
}
