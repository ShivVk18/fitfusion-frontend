import { authService } from "@/services/auth.service";
import { getAuthUser, getCookieOptions } from "@/lib/auth";
import { ok, fail } from "@/lib/api-response";

export async function POST() {
  try {
    const user = await getAuthUser();
    if (user) {
      await authService.signOut(user.id);
    }

    const res = ok({}, "User signed out successfully");
    res.cookies.set("accessToken", "", { ...getCookieOptions(false), maxAge: 0 });
    res.cookies.set("refreshToken", "", { ...getCookieOptions(true), maxAge: 0 });
    return res;
  } catch (err) {
    return fail(err);
  }
}
