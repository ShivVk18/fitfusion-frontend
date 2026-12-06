import { getAuthUser } from "@/lib/auth";
import { dashboardService } from "@/services/dashboard.service";
import { ok, fail, ApiError } from "@/lib/api-response";

export async function GET() {
  try {
    const authUser = await getAuthUser();
    if (!authUser) throw new ApiError(401, "Unauthorized");
    const data = await dashboardService.getDashboardData(authUser.id);
    return ok(data, "Dashboard data fetched successfully");
  } catch (err) {
    return fail(err);
  }
}
