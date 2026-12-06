import { NextRequest } from "next/server";
import { cookies } from "next/headers";
import { authService } from "@/services/auth.service";
import { getCookieOptions } from "@/lib/auth";
import { ok, fail } from "@/lib/api-response";

export async function POST(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    let body: { refreshToken?: string } = {};
    try {
      body = await req.json();
    } catch {
      // empty body is fine
    }

    const incoming =
      cookieStore.get("refreshToken")?.value || body.refreshToken;
    const { user, accessToken, refreshToken } =
      await authService.refreshAccessToken(incoming);

    const res = ok(
      { user, accessToken, refreshToken },
      "Access token refreshed successfully"
    );
    res.cookies.set("accessToken", accessToken, getCookieOptions(false));
    res.cookies.set("refreshToken", refreshToken, getCookieOptions(true));
    return res;
  } catch (err) {
    return fail(err);
  }
}
