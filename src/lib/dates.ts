/**
 * Every date in the app is a calendar day in India, whatever timezone the
 * server runs in. Without this, a 1 am workout would be saved to yesterday.
 */
const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

/** Today, or `daysAgo` days before it, as YYYY-MM-DD. */
export function istDay(daysAgo = 0, now = Date.now()) {
  return new Date(now + IST_OFFSET_MS - daysAgo * DAY_MS).toISOString().slice(0, 10);
}

/** The hour in India right now, 0 to 23. */
export function istHour(now = Date.now()) {
  return new Date(now + IST_OFFSET_MS).getUTCHours();
}

/** Whole days from `a` to `b`, both YYYY-MM-DD. */
export function daysBetween(a: string, b: string) {
  return Math.round((Date.parse(b) - Date.parse(a)) / DAY_MS);
}

export function formatDay(iso: string, options: Intl.DateTimeFormatOptions) {
  return new Date(`${iso.slice(0, 10)}T00:00:00Z`).toLocaleDateString("en-IN", {
    ...options,
    timeZone: "UTC",
  });
}

/** Days trained in a row, ending today or yesterday. */
export function trainingStreak(dates: string[], today = istDay()) {
  const days = [...new Set(dates)].filter((d) => d <= today).sort().reverse();
  let streak = 0;
  let previous = today;
  for (const day of days) {
    if (daysBetween(day, previous) > 1) break;
    streak += 1;
    previous = day;
  }
  return streak;
}
