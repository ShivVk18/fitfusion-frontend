import { NextRequest } from "next/server";
import { z } from "zod";
import { getAuthUser } from "@/lib/auth";
import { recoveryService } from "@/services/recovery.service";
import { ok, created, fail, ApiError } from "@/lib/api-response";

const recoverySchema = z.object({
  sleepHours: z.union([z.string(), z.number()]),
  soreness: z.union([z.string(), z.number()]),
  fatigue: z.union([z.string(), z.number()]),
  stress: z.union([z.string(), z.number()]),
  hydration: z.union([z.string(), z.number()]),
  date: z.string().optional(),
});

export async function GET() {
  try {
    const authUser = await getAuthUser();
    if (!authUser) throw new ApiError(401, "Unauthorized");
    const history = await recoveryService.getRecoveryHistory(authUser.id);
    return ok(history, "Recovery history fetched successfully");
  } catch (err) {
    return fail(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const authUser = await getAuthUser();
    if (!authUser) throw new ApiError(401, "Unauthorized");
    const body = await req.json();
    const parsed = recoverySchema.parse(body);
    const entry = await recoveryService.logRecovery(authUser.id, parsed);
    return created(entry, "Recovery logged successfully");
  } catch (err) {
    return fail(err);
  }
}
