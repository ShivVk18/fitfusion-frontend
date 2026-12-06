import { getAuthUser } from "@/lib/auth";
import { analyticsService } from "@/services/analytics.service";
import { ok, fail, ApiError } from "@/lib/api-response";

export async function GET() {
  try {
    const authUser = await getAuthUser();
    if (!authUser) throw new ApiError(401, "Unauthorized");
    const data = await analyticsService.getWorkoutsAnalytics(authUser.id);
    return ok(data, "Workouts analytics fetched");
  } catch (err) {
    return fail(err);
  }
}
