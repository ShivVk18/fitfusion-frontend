import { NextRequest } from "next/server";
import { z } from "zod";
import { authService } from "@/services/auth.service";
import { created, fail } from "@/lib/api-response";
import { checkRateLimit } from "@/lib/rate-limit";

const signUpSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  secondName: z.string().optional(),
  username: z.string().min(3, "Username must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export async function POST(req: NextRequest) {
  try {
    checkRateLimit(req, "auth:signup", 10, 60_000);
    const body = await req.json();
    const parsed = signUpSchema.parse(body);
    const user = await authService.signUp(parsed);
    return created(user, "User registered successfully");
  } catch (err) {
    return fail(err);
  }
}
