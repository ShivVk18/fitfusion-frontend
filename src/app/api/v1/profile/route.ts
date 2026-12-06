import { NextRequest } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { profileService } from "@/services/profile.service";
import { ok, fail, ApiError } from "@/lib/api-response";

export async function GET() {
  try {
    const authUser = await getAuthUser();
    if (!authUser) throw new ApiError(401, "Unauthorized");
    const profile = await profileService.getProfile(authUser.id);
    return ok(profile, "Profile fetched successfully");
  } catch (err) {
    return fail(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const authUser = await getAuthUser();
    if (!authUser) throw new ApiError(401, "Unauthorized");
    const body = await req.json();
    const profile = await profileService.updateProfile(authUser.id, body);
    return ok(profile, "Profile updated successfully");
  } catch (err) {
    return fail(err);
  }
}

export async function PUT(req: NextRequest) {
  return POST(req);
}
