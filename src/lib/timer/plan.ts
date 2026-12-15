/**
 * The voice timer's brain. No browser APIs here: a config becomes a list of
 * segments, and any elapsed second maps to a position and (maybe) a spoken cue.
 */
export type TimerMode = "reps" | "rest" | "emom" | "interval";
export type CueFrequency = "every" | "key" | "few";

export interface TimerConfig {
  mode: TimerMode;
  exercise: string;
  /** Kilos. 0 means bodyweight. */
  weight: number;
  sets: number;
  reps: number;
  secondsPerRep: number;
  restSeconds: number;
  /** EMOM length in minutes. */
  minutes: number;
  rounds: number;
  workSeconds: number;
}

export const DEFAULT_TIMER: TimerConfig = {
  mode: "reps",
  exercise: "Push-ups",
  weight: 0,
  sets: 3,
  reps: 10,
  secondsPerRep: 3,
  restSeconds: 60,
  minutes: 10,
  rounds: 8,
  workSeconds: 30,
};

export interface Segment {
  kind: "ready" | "work" | "rest";
  seconds: number;
  label: string;
  /** Spoken as the segment starts. */
  opening?: string;
  /** Set on rep-counted work only. */
  reps?: number;
  secondsPerRep?: number;
  last?: boolean;
}

export const COMMON_CUES = {
  // Full stops give the voice a real beat between numbers; commas run them together.
  countIn: "Three. Two. One. Go!",
  rest: "Rest",
  tenLeft: "Ten seconds left",
  lastSet: "Last set",
  done: "Great work!",
} as const;

const NUMBER_WORDS = [
  "Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten",
  "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen", "Twenty",
];

/** Rep counts as words: the voice model says "Six." far more naturally than a bare "6". */
export const repWord = (n: number) => `${NUMBER_WORDS[n] ?? n}.`;

const READY_SECONDS = 8;
const COUNT_IN_AT = 4;

function intro({ exercise, weight, reps }: TimerConfig) {
  const load = weight > 0 ? `${weight} kilos. ` : "";
  return `${exercise}. ${load}${reps} reps.`;
}

export function buildPlan(config: TimerConfig): Segment[] {
  const { mode, sets, reps, secondsPerRep, restSeconds, minutes, rounds, workSeconds } = config;
  if (mode === "rest") {
    return [{ kind: "rest", seconds: restSeconds, label: "Rest", opening: COMMON_CUES.rest }];
  }

  if (mode === "emom") {
    return [
      { kind: "ready", seconds: READY_SECONDS, label: "Get ready", opening: intro(config) },
      ...Array.from({ length: minutes }, (_, i): Segment => ({
        kind: "work",
        seconds: 60,
        label: `Minute ${i + 1} of ${minutes}`,
        opening: `Minute ${i + 1}. ${reps} reps.`,
        last: i === minutes - 1,
      })),
    ];
  }

  const isReps = mode === "reps";
  const count = isReps ? sets : rounds;
  const word = isReps ? "Set" : "Round";
  const plan: Segment[] = [
    {
      kind: "ready",
      seconds: READY_SECONDS,
      label: "Get ready",
      opening: isReps ? intro(config) : `${count} rounds. ${workSeconds} seconds each.`,
    },
  ];
  for (let i = 1; i <= count; i++) {
    plan.push({
      kind: "work",
      seconds: isReps ? reps * secondsPerRep : workSeconds,
      label: `${word} ${i} of ${count}`,
      last: i === count,
      ...(isReps && { reps, secondsPerRep }),
    });
    if (i < count) {
      plan.push({ kind: "rest", seconds: restSeconds, label: "Rest", opening: COMMON_CUES.rest });
    }
  }
  return plan;
}

export interface Position {
  index: number;
  segment: Segment;
  /** Seconds left in this segment. */
  remaining: number;
  /** Reps finished in this segment, when it counts reps. */
  repsDone: number;
  done: boolean;
}

export function positionAt(plan: Segment[], elapsed: number): Position {
  let left = elapsed;
  for (let index = 0; index < plan.length; index++) {
    const segment = plan[index];
    if (left < segment.seconds) {
      return {
        index,
        segment,
        remaining: segment.seconds - left,
        repsDone: segment.secondsPerRep ? Math.floor(left / segment.secondsPerRep) : 0,
        done: false,
      };
    }
    left -= segment.seconds;
  }
  const index = plan.length - 1;
  return { index, segment: plan[index], remaining: 0, repsDone: plan[index].reps ?? 0, done: true };
}

/** What the coach says at this exact second, or null. */
export function cueAt(plan: Segment[], elapsed: number, frequency: CueFrequency): string | null {
  const pos = positionAt(plan, elapsed);
  const { segment, remaining, index } = pos;
  const into = segment.seconds - remaining;

  // The last rep finishes on the same second the next block starts, so it shares that line:
  // "Ten. Rest." Without this the count stopped at nine.
  const ended = pos.done ? plan[plan.length - 1] : into === 0 ? plan[index - 1] : undefined;
  const finalRep = frequency === "every" && ended?.reps ? `${repWord(ended.reps)} ` : "";
  if (pos.done) return finalRep + COMMON_CUES.done;

  const next = plan[index + 1];

  // A count-in leads into work; a standalone rest timer also ends on "go".
  const leadsToGo = next ? next.kind === "work" : plan.length === 1;
  if (leadsToGo && remaining === COUNT_IN_AT && segment.seconds > COUNT_IN_AT) {
    return COMMON_CUES.countIn;
  }
  if (into === 0 && segment.opening) {
    const isFew = frequency === "few" && segment.kind === "work";
    return isFew ? null : `${finalRep}${segment.opening}${finalRep && !/[.!?]$/.test(segment.opening) ? "." : ""}`;
  }
  if (segment.kind === "rest" && next?.last && next.reps && remaining === 7 && segment.seconds >= 15) {
    return COMMON_CUES.lastSet;
  }
  if (frequency === "few") return null;

  if (segment.reps && segment.secondsPerRep) {
    if (into === 0 || into % segment.secondsPerRep !== 0) return null;
    const left = segment.reps - pos.repsDone;
    if (left === 3 && segment.reps > 4) return "Three more reps, bhai!";
    return frequency === "every" ? repWord(pos.repsDone) : null;
  }
  if (remaining === 10 && segment.seconds >= 20) return COMMON_CUES.tenLeft;
  return null;
}

export const planSeconds = (plan: Segment[]) => plan.reduce((sum, s) => sum + s.seconds, 0);

/** Every line this plan will speak, in order and without repeats, so audio can be made early. */
export function planLines(plan: Segment[], frequency: CueFrequency): string[] {
  const lines = new Set<string>();
  for (let t = 0; t <= planSeconds(plan); t++) {
    const line = cueAt(plan, t, frequency);
    if (line) lines.add(line);
  }
  return [...lines];
}

export function formatClock(seconds: number) {
  const s = Math.max(0, Math.round(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
