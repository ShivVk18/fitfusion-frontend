import { NextRequest } from "next/server";
import { z } from "zod";
import { authService } from "@/services/auth.service";
import { getCookieOptions } from "@/lib/auth";
import { ok, fail, ApiError } from "@/lib/api-response";
import { checkRateLimit } from "@/lib/rate-limit";

const signInSchema = z.object({
  signInType: z.number().optional(),
  email: z.string().email("Invalid email address").optional(),
  username: z.string().optional(),
  password: z.string().min(1, "Password is required"),
});

export async function POST(req: NextRequest) {
  try {
    checkRateLimit(req, "auth:login", 15, 60_000);
    const body = await req.json();
    const parsed = signInSchema.parse(body);

    if (!parsed.email && !parsed.username) {
      throw new ApiError(400, "Email or username is required");
    }

    const { user, accessToken, refreshToken } = await authService.signIn(parsed);
    const res = ok(
      { user, accessToken, refreshToken },
      "User signed in successfully"
    );

    res.cookies.set("accessToken", accessToken, getCookieOptions(false));
    res.cookies.set("refreshToken", refreshToken, getCookieOptions(true));
    return res;
  } catch (err) {
    return fail(err);
  }
}
