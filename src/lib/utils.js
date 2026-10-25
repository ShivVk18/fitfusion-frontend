import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function getFriendlyErrorMessage(err, fallback = "Something went wrong. Please try again.") {
  const rawMsg = err?.response?.data?.message || err?.message || '';
  if (!rawMsg || typeof rawMsg !== 'string') return fallback;
  const technicalRegex = /gemini|google|llm|token|endpoint|backend|json|api|500|404|400|status code|internal server|stack trace|syntaxerror|typeerror|prisma|database/i;
  if (technicalRegex.test(rawMsg)) {
    return fallback;
  }
  return rawMsg;
}
