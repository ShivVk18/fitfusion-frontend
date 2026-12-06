import { getAuthUser } from "@/lib/auth";
import { workoutIntelligenceService } from "@/services/workout-intelligence.service";
import { ok, fail, ApiError } from "@/lib/api-response";

export async function GET() {
  try {
    const authUser = await getAuthUser();
    if (!authUser) throw new ApiError(401, "Unauthorized");
    const data = await workoutIntelligenceService.getIntelligence(authUser.id);
    return ok(data, "Workout intelligence fetched");
  } catch (err) {
    return fail(err);
  }
}
