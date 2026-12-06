import { NextRequest } from "next/server";
import { ApiError } from "./api-response";

interface Bucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, Bucket>();

export function checkRateLimit(
  req: NextRequest,
  keyPrefix: string,
  limit = 20,
  windowMs = 60_000
) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "local";
  const key = `${keyPrefix}:${ip}`;
  const now = Date.now();
  const existing = buckets.get(key);

  if (!existing || existing.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return;
  }

  if (existing.count >= limit) {
    throw new ApiError(
      429,
      "Too many requests. Please wait a moment and try again."
    );
  }

  existing.count += 1;
}
