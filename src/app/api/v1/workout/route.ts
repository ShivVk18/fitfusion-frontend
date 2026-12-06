import { NextRequest } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { workoutService } from "@/services/workout.service";
import { ok, created, fail, ApiError } from "@/lib/api-response";

export async function GET() {
  try {
    const authUser = await getAuthUser();
    if (!authUser) throw new ApiError(401, "Unauthorized");
    const workouts = await workoutService.getUserWorkouts(authUser.id);
    return ok(workouts, "Workout plans fetched successfully");
  } catch (err) {
    return fail(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const authUser = await getAuthUser();
    if (!authUser) throw new ApiError(401, "Unauthorized");
    const body = await req.json();
    const workout = await workoutService.createWorkoutPlan(authUser.id, body);
    return created(workout, "Workout plan created successfully");
  } catch (err) {
    return fail(err);
  }
}
