import { NextRequest } from "next/server";
import { z } from "zod";
import { ApiError, fail } from "@/lib/api-response";
import { getAuthUser } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import { aiService } from "@/services/ai.service";
import { todayService } from "@/services/today.service";

const schema = z.object({
  message: z.string().trim().min(1, "Type a question first").max(1000, "Keep it under 1000 letters"),
  /** The food budget is kept in the browser, so the app sends it along. */
  budget: z
    .object({ monthlyLimit: z.number().positive(), spent: z.number().min(0) })
    .optional(),
});

/** Same coach as /ai/chat, but the reply arrives as plain text while it is being written. */
export async function POST(req: NextRequest) {
  try {
    checkRateLimit(req, "ai:chat", 20, 60_000);
    const user = await getAuthUser();
    if (!user) throw new ApiError(401, "Unauthorized");
    const { message, budget } = schema.parse(await req.json());
    const data = await todayService.getToday(user.id);
    const stream = await aiService.streamChat(user.id, data, message, budget);
    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Accel-Buffering": "no",
      },
    });
  } catch (error) {
    return fail(error);
  }
}
