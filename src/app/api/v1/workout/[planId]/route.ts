import { NextRequest } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { workoutService } from "@/services/workout.service";
import { ok, fail, ApiError } from "@/lib/api-response";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ planId: string }> }
) {
  try {
    const authUser = await getAuthUser();
    if (!authUser) throw new ApiError(401, "Unauthorized");
    const { planId } = await context.params;
    const workout = await workoutService.getWorkoutById(authUser.id, planId);
    return ok(workout, "Workout plan fetched successfully");
  } catch (err) {
    return fail(err);
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ planId: string }> }
) {
  try {
    const authUser = await getAuthUser();
    if (!authUser) throw new ApiError(401, "Unauthorized");
    const { planId } = await context.params;
    await workoutService.deleteWorkoutPlan(authUser.id, planId);
    return ok({}, "Workout plan deleted successfully");
  } catch (err) {
    return fail(err);
  }
}
