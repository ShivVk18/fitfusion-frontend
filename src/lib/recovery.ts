export type Verdict = "go" | "easy" | "rest";

export const VERDICTS: Record<Verdict, { status: string; title: string; advice: string }> = {
  go: {
    status: "train normally",
    title: "Go",
    advice: "You look fresh. Do your full workout and try to beat last time.",
  },
  easy: {
    status: "take it easy",
    title: "Take it easy",
    advice: "Train, but do one set less per exercise and keep the weight light.",
  },
  rest: {
    status: "rest today",
    title: "Rest day",
    advice: "Skip the gym today. Walk a little, eat well and sleep early.",
  },
};

export interface RecoveryReading {
  sleepHours: number;
  soreness: number;
  stress: number;
  /** 1 is full of energy, 10 is drained. */
  fatigue: number;
}

/** 0 is fine, 1 is so-so, 2 is bad. */
function strain({ sleepHours, soreness, stress, fatigue }: RecoveryReading) {
  const level = (v: number) => (v >= 7 ? 2 : v >= 4 ? 1 : 0);
  const sleep = sleepHours < 6 ? 2 : sleepHours < 7 ? 1 : 0;
  return [sleep, level(soreness), level(stress), level(fatigue)];
}

export function recoveryVerdict(reading: RecoveryReading): Verdict {
  const marks = strain(reading);
  const total = marks.reduce((a, b) => a + b, 0);
  if (total >= 5) return "rest";
  if (total >= 3 || marks.includes(2)) return "easy";
  return "go";
}

/** The four taps. Values are what the existing recovery API already stores. */
export const RECOVERY_TAPS = [
  {
    key: "sleepHours",
    question: "How long did you sleep?",
    options: [
      { label: "Under 6 h", value: 5 },
      { label: "6 to 7 h", value: 6.5 },
      { label: "7 h or more", value: 8 },
    ],
  },
  {
    key: "soreness",
    question: "How sore are you?",
    options: [
      { label: "Very", value: 8 },
      { label: "A bit", value: 5 },
      { label: "Not at all", value: 2 },
    ],
  },
  {
    key: "stress",
    question: "How stressed are you?",
    options: [
      { label: "Very", value: 8 },
      { label: "A bit", value: 5 },
      { label: "Relaxed", value: 2 },
    ],
  },
  {
    key: "fatigue",
    question: "How is your energy?",
    options: [
      { label: "Drained", value: 8 },
      { label: "Okay", value: 5 },
      { label: "Full", value: 2 },
    ],
  },
] as const satisfies ReadonlyArray<{
  key: keyof RecoveryReading;
  question: string;
  options: ReadonlyArray<{ label: string; value: number }>;
}>;
