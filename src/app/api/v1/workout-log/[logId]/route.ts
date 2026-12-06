import { NextRequest } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { workoutLogService } from "@/services/workout-log.service";
import { ok, fail, ApiError } from "@/lib/api-response";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ logId: string }> }
) {
  try {
    const authUser = await getAuthUser();
    if (!authUser) throw new ApiError(401, "Unauthorized");
    const { logId } = await context.params;
    const log = await workoutLogService.getWorkoutLogById(authUser.id, logId);
    return ok(log, "Workout log fetched successfully");
  } catch (err) {
    return fail(err);
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ logId: string }> }
) {
  try {
    const authUser = await getAuthUser();
    if (!authUser) throw new ApiError(401, "Unauthorized");
    const { logId } = await context.params;
    await workoutLogService.deleteWorkoutLog(authUser.id, logId);
    return ok({}, "Workout log deleted successfully");
  } catch (err) {
    return fail(err);
  }
}
