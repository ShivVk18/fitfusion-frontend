import { getAuthUser } from "@/lib/auth";
import { analyticsService } from "@/services/analytics.service";
import { ok, fail, ApiError } from "@/lib/api-response";

export async function GET() {
  try {
    const authUser = await getAuthUser();
    if (!authUser) throw new ApiError(401, "Unauthorized");
    const data = await analyticsService.getRecoveryAnalytics(authUser.id);
    return ok(data, "Recovery analytics fetched");
  } catch (err) {
    return fail(err);
  }
}
