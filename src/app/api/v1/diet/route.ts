import { NextRequest } from "next/server";
import { z } from "zod";
import { getAuthUser } from "@/lib/auth";
import { dietService } from "@/services/diet.service";
import { ok, created, fail, ApiError } from "@/lib/api-response";

const dietSchema = z.object({
  calories: z.union([z.string(), z.number()]),
  protein: z.union([z.string(), z.number()]).optional(),
  protien: z.union([z.string(), z.number()]).optional(),
  carbs: z.union([z.string(), z.number()]).optional(),
  fats: z.union([z.string(), z.number()]).optional(),
  dietType: z.string().optional(),
  diet_type: z.string().optional(),
  goal: z.string().optional(),
  meals: z.array(z.any()).optional(),
  mealTimings: z.array(z.any()).optional(),
  date: z.string().optional(),
});

export async function GET() {
  try {
    const authUser = await getAuthUser();
    if (!authUser) throw new ApiError(401, "Unauthorized");
    const diets = await dietService.getDiets(authUser.id);
    return ok(diets, "Diet records fetched successfully");
  } catch (err) {
    return fail(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const authUser = await getAuthUser();
    if (!authUser) throw new ApiError(401, "Unauthorized");
    const body = await req.json();
    const parsed = dietSchema.parse(body);
    const diet = await dietService.createDiet(authUser.id, parsed);
    return created(diet, "Diet record created successfully");
  } catch (err) {
    return fail(err);
  }
}
