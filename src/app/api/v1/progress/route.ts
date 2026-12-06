import { NextRequest } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { progressService } from "@/services/progress.service";
import { ok, created, fail, ApiError } from "@/lib/api-response";

export async function GET() {
  try {
    const authUser = await getAuthUser();
    if (!authUser) throw new ApiError(401, "Unauthorized");
    const records = await progressService.getProgress(authUser.id);
    return ok(records, "Progress records fetched successfully");
  } catch (err) {
    return fail(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const authUser = await getAuthUser();
    if (!authUser) throw new ApiError(401, "Unauthorized");
    const body = await req.json();
    if (!body.weight) throw new ApiError(400, "Weight is required");
    const record = await progressService.addProgress(authUser.id, body);
    return created(record, "Progress entry recorded");
  } catch (err) {
    return fail(err);
  }
}
