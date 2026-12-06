import { getAuthUser } from "@/lib/auth";
import { aiService } from "@/services/ai.service";
import { ok, fail, ApiError } from "@/lib/api-response";

export async function GET() {
  try {
    const authUser = await getAuthUser();
    if (!authUser) throw new ApiError(401, "Unauthorized");
    const history = await aiService.getAiHistory(authUser.id);
    return ok(history, "AI history fetched successfully");
  } catch (err) {
    return fail(err);
  }
}
