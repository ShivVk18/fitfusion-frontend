import { NextRequest } from "next/server";
import { z } from "zod";
import { getAuthUser } from "@/lib/auth";
import { profileService } from "@/services/profile.service";
import { aiService } from "@/services/ai.service";
import { workoutService, type WorkoutPlanInput } from "@/services/workout.service";
import { created, fail, ApiError } from "@/lib/api-response";

const generateSchema = z.object({
  daysPerWeek: z.number().min(1).max(7).optional(),
  DaysPerWeek: z.number().min(1).max(7).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const authUser = await getAuthUser();
    if (!authUser) throw new ApiError(401, "Unauthorized");

    let body = {};
    try {
      body = await req.json();
    } catch {
      // default 4 days
    }
    const parsed = generateSchema.parse(body);
    const days = parsed.daysPerWeek || parsed.DaysPerWeek || 4;

    const userProfile = await profileService.getProfile(authUser.id);
    const aiPlan = (await aiService.generateWorkoutPlan(
      authUser.id,
      userProfile,
      days
    )) as WorkoutPlanInput;

    const saved = await workoutService.createWorkoutPlan(authUser.id, {
      ...aiPlan,
      createdByAI: true,
    });

    return created(saved, "Workout plan generated and saved");
  } catch (err) {
    return fail(err);
  }
}
