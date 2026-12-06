import { ok } from "@/lib/api-response";

export async function GET() {
  return ok({ status: "healthy" }, "FitFusion Next.js API is running.");
}
