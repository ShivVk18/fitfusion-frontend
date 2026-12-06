import { NextRequest } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { dietService } from "@/services/diet.service";
import { ok, fail, ApiError } from "@/lib/api-response";

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const authUser = await getAuthUser();
    if (!authUser) throw new ApiError(401, "Unauthorized");
    const { id } = await context.params;
    const body = await req.json();
    const updated = await dietService.updateDiet(authUser.id, id, body);
    return ok(updated, "Diet record updated successfully");
  } catch (err) {
    return fail(err);
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const authUser = await getAuthUser();
    if (!authUser) throw new ApiError(401, "Unauthorized");
    const { id } = await context.params;
    await dietService.deleteDiet(authUser.id, id);
    return ok({}, "Diet record deleted successfully");
  } catch (err) {
    return fail(err);
  }
}
