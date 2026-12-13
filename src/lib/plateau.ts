export interface Plateau {
  kind: "weight" | "lift";
  title: string;
  detail: string;
  fix: string;
}

interface WeightPoint {
  date: string;
  weight: number;
}

interface LiftSession {
  date: string;
  exercises: Array<{ name: string; reps: string; weight: string }>;
}

const DAY_MS = 24 * 60 * 60 * 1000;
const WINDOW_DAYS = 14;
/** Readings must cover most of the window before "no change" means anything. */
const MIN_SPAN_DAYS = 9;

const span = (points: Array<{ date: string }>) =>
  (Date.parse(points[points.length - 1].date) - Date.parse(points[0].date)) / DAY_MS;

/** Looks at the last 14 days only. Returns the stalls worth telling the user about. */
export function findPlateaus({
  weights,
  sessions,
  goal,
  today,
}: {
  weights: WeightPoint[];
  sessions: LiftSession[];
  goal?: string | null;
  today: string;
}): Plateau[] {
  const since = Date.parse(today) - WINDOW_DAYS * DAY_MS;
  const inWindow = <T extends { date: string }>(items: T[]) =>
    items
      .filter((i) => Date.parse(i.date) >= since && i.date <= today)
      .sort((a, b) => a.date.localeCompare(b.date));

  const found: Plateau[] = [];

  // Staying the same weight is only a problem if the goal is to change it.
  const wantsLoss = goal === "Fat Loss";
  const wantsGain = goal === "Muscle Growth";
  const recent = inWindow(weights).filter((w) => w.weight > 0);
  if ((wantsLoss || wantsGain) && recent.length >= 3 && span(recent) >= MIN_SPAN_DAYS) {
    const values = recent.map((w) => w.weight);
    if (Math.max(...values) - Math.min(...values) < 0.5) {
      found.push({
        kind: "weight",
        title: "Your weight has not moved in 2 weeks",
        detail: `You have stayed around ${values[values.length - 1]} kg.`,
        fix: wantsLoss
          ? "Cut one roti or half a katori of rice from dinner for the next 2 weeks."
          : "Add one glass of milk and a banana every day for the next 2 weeks.",
      });
    }
  }

  const lifts = new Map<string, Array<{ date: string; weight: number; reps: number }>>();
  for (const session of inWindow(sessions)) {
    for (const ex of session.exercises) {
      const weight = parseFloat(ex.weight) || 0;
      if (weight <= 0) continue;
      const name = ex.name.trim();
      const entry = { date: session.date, weight, reps: parseInt(ex.reps, 10) || 0 };
      lifts.set(name, [...(lifts.get(name) ?? []), entry]);
    }
  }
  for (const [name, entries] of lifts) {
    if (entries.length < 3 || span(entries) < MIN_SPAN_DAYS) continue;
    const [first, ...rest] = entries;
    const improved = rest.some(
      (e) => e.weight > first.weight || (e.weight === first.weight && e.reps > first.reps)
    );
    if (improved) continue;
    const lighter = Math.max(2.5, Math.round((first.weight * 0.9) / 2.5) * 2.5);
    found.push({
      kind: "lift",
      title: `${name} is stuck`,
      detail: `Best is still ${first.weight} kg for ${first.reps} after ${entries.length} sessions.`,
      fix: `Next session, drop to ${lighter} kg and do 2 more reps per set. Then build back up.`,
    });
  }

  return found;
}
