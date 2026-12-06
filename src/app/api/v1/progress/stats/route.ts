import { getAuthUser } from "@/lib/auth";
import { progressService } from "@/services/progress.service";
import { ok, fail, ApiError } from "@/lib/api-response";

export async function GET() {
  try {
    const authUser = await getAuthUser();
    if (!authUser) throw new ApiError(401, "Unauthorized");
    const stats = await progressService.getProgressStats(authUser.id);
    return ok(stats, "Progress stats fetched successfully");
  } catch (err) {
    return fail(err);
  }
}
