import { getAuthUser } from "@/lib/auth";
import { recoveryService } from "@/services/recovery.service";
import { ok, fail, ApiError } from "@/lib/api-response";

export async function GET() {
  try {
    const authUser = await getAuthUser();
    if (!authUser) throw new ApiError(401, "Unauthorized");
    const stats = await recoveryService.getRecoveryStats(authUser.id);
    return ok(stats, "Recovery stats fetched successfully");
  } catch (err) {
    return fail(err);
  }
}
