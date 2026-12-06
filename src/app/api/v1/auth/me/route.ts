import { getAuthUser } from "@/lib/auth";
import { authService } from "@/services/auth.service";
import { ok, fail, ApiError } from "@/lib/api-response";

export async function GET() {
  try {
    const authUser = await getAuthUser();
    if (!authUser) {
      throw new ApiError(401, "Unauthorized request");
    }
    const user = await authService.getCurrentUser(authUser.id);
    return ok(user, "Current user profile fetched successfully");
  } catch (err) {
    return fail(err);
  }
}
