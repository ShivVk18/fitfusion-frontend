import { NextRequest } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { workoutLogService } from "@/services/workout-log.service";
import { ok, created, fail, ApiError } from "@/lib/api-response";

export async function GET() {
  try {
    const authUser = await getAuthUser();
    if (!authUser) throw new ApiError(401, "Unauthorized");
    const logs = await workoutLogService.getWorkoutLogs(authUser.id);
    return ok(logs, "Workout logs fetched successfully");
  } catch (err) {
    return fail(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const authUser = await getAuthUser();
    if (!authUser) throw new ApiError(401, "Unauthorized");
    const body = await req.json();
    const log = await workoutLogService.logWorkout(authUser.id, body);
    return created(log, "Workout logged successfully");
  } catch (err) {
    return fail(err);
  }
}
