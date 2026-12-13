export const EQUIPMENT = [
  { id: "barbell", label: "Barbell and plates" },
  { id: "rack", label: "Squat rack" },
  { id: "bench", label: "Bench" },
  { id: "dumbbells", label: "Dumbbells" },
  { id: "cable", label: "Cable machine" },
  { id: "legpress", label: "Leg press" },
  { id: "pullup", label: "Pull-up bar" },
] as const;

export type EquipmentId = (typeof EQUIPMENT)[number]["id"];

interface Option {
  name: string;
  needs: EquipmentId[];
}

/** Best choice first. The last option always works with no equipment at all. */
const MOVES = {
  squat: [
    { name: "Barbell Back Squat", needs: ["barbell", "rack"] },
    { name: "Dumbbell Goblet Squat", needs: ["dumbbells"] },
    { name: "Bodyweight Squats", needs: [] },
  ],
  hinge: [
    { name: "Romanian Deadlift", needs: ["barbell"] },
    { name: "Dumbbell Romanian Deadlift", needs: ["dumbbells"] },
    { name: "Glute Bridge", needs: [] },
  ],
  deadlift: [
    { name: "Barbell Deadlift", needs: ["barbell"] },
    { name: "Dumbbell Romanian Deadlift", needs: ["dumbbells"] },
    { name: "Single-Leg Glute Bridge", needs: [] },
  ],
  legs: [
    { name: "Leg Press", needs: ["legpress"] },
    { name: "Dumbbell Walking Lunges", needs: ["dumbbells"] },
    { name: "Walking Lunges", needs: [] },
  ],
  press: [
    { name: "Barbell Bench Press", needs: ["barbell", "bench"] },
    { name: "Dumbbell Bench Press", needs: ["dumbbells", "bench"] },
    { name: "Dumbbell Floor Press", needs: ["dumbbells"] },
    { name: "Push-ups", needs: [] },
  ],
  incline: [
    { name: "Incline Dumbbell Press", needs: ["dumbbells", "bench"] },
    { name: "Feet-Up Push-ups", needs: [] },
  ],
  overhead: [
    { name: "Barbell Overhead Press", needs: ["barbell"] },
    { name: "Dumbbell Shoulder Press", needs: ["dumbbells"] },
    { name: "Pike Push-ups", needs: [] },
  ],
  row: [
    { name: "Bent-Over Barbell Row", needs: ["barbell"] },
    { name: "One-Arm Dumbbell Row", needs: ["dumbbells"] },
    { name: "Seated Cable Row", needs: ["cable"] },
    { name: "Backpack Row", needs: [] },
  ],
  pull: [
    { name: "Lat Pulldown", needs: ["cable"] },
    { name: "Pull-ups", needs: ["pullup"] },
    { name: "One-Arm Dumbbell Row", needs: ["dumbbells"] },
    { name: "Towel Door Row", needs: [] },
  ],
  raise: [
    { name: "Dumbbell Lateral Raises", needs: ["dumbbells"] },
    { name: "Cable Lateral Raises", needs: ["cable"] },
    { name: "Water Bottle Lateral Raises", needs: [] },
  ],
  curl: [
    { name: "Dumbbell Bicep Curls", needs: ["dumbbells"] },
    { name: "Barbell Curls", needs: ["barbell"] },
    { name: "Backpack Curls", needs: [] },
  ],
  triceps: [
    { name: "Triceps Rope Pushdown", needs: ["cable"] },
    { name: "Overhead Dumbbell Triceps Press", needs: ["dumbbells"] },
    { name: "Chair Dips", needs: [] },
  ],
  calves: [{ name: "Standing Calf Raises", needs: [] }],
  core: [{ name: "Plank Hold", needs: [] }],
} satisfies Record<string, Option[]>;

type Move = keyof typeof MOVES;
type Slot = [move: Move, sets: number, reps: string, rest: string];

interface SplitTemplate {
  id: "ppl" | "upper-lower" | "full-body" | "5x5";
  name: string;
  tagline: string;
  daysPerWeek: string;
  level: string;
  /** Without these, the split loses its point. */
  requires: EquipmentId[];
  days: Array<{ day: string; focus: string; slots: Slot[] }>;
}

export const SPLITS: SplitTemplate[] = [
  {
    id: "full-body",
    name: "Full Body",
    tagline: "Best if you are new or your timetable is a mess. Miss a day, lose nothing.",
    daysPerWeek: "3 days a week",
    level: "Beginner",
    requires: [],
    days: [
      { day: "Day 1 - Full Body A", focus: "Whole body", slots: [["squat", 3, "8-10", "90s"], ["press", 3, "8-10", "90s"], ["row", 3, "8-10", "90s"], ["core", 3, "30s", "45s"]] },
      { day: "Day 2 - Full Body B", focus: "Whole body", slots: [["hinge", 3, "8-10", "90s"], ["overhead", 3, "8-10", "90s"], ["pull", 3, "8-10", "90s"], ["calves", 3, "15", "45s"]] },
      { day: "Day 3 - Full Body C", focus: "Whole body", slots: [["legs", 3, "10-12", "90s"], ["incline", 3, "8-12", "90s"], ["row", 3, "10-12", "60s"], ["curl", 2, "12", "60s"]] },
    ],
  },
  {
    id: "upper-lower",
    name: "Upper / Lower",
    tagline: "Four days. Each muscle gets trained twice, with weekends off.",
    daysPerWeek: "4 days a week",
    level: "Some experience",
    requires: [],
    days: [
      { day: "Day 1 - Upper A", focus: "Chest and back", slots: [["press", 4, "6-8", "120s"], ["row", 4, "6-8", "90s"], ["overhead", 3, "8-10", "90s"], ["curl", 3, "10-12", "60s"]] },
      { day: "Day 2 - Lower A", focus: "Legs", slots: [["squat", 4, "6-8", "120s"], ["hinge", 3, "8-10", "90s"], ["calves", 4, "12-15", "45s"], ["core", 3, "45s", "45s"]] },
      { day: "Day 3 - Upper B", focus: "Shoulders and back", slots: [["incline", 3, "8-12", "90s"], ["pull", 4, "8-12", "90s"], ["raise", 3, "12-15", "60s"], ["triceps", 3, "10-12", "60s"]] },
      { day: "Day 4 - Lower B", focus: "Legs", slots: [["deadlift", 3, "5-6", "120s"], ["legs", 3, "10-12", "90s"], ["calves", 4, "12-15", "45s"], ["core", 3, "45s", "45s"]] },
    ],
  },
  {
    id: "ppl",
    name: "Push Pull Legs",
    tagline: "Run it once for 3 days a week, or twice for 6. The classic for building size.",
    daysPerWeek: "3 or 6 days a week",
    level: "Some experience",
    requires: [],
    days: [
      { day: "Day 1 - Push", focus: "Chest, shoulders, triceps", slots: [["press", 4, "6-8", "120s"], ["incline", 3, "8-12", "90s"], ["raise", 3, "12-15", "60s"], ["triceps", 3, "10-12", "60s"]] },
      { day: "Day 2 - Pull", focus: "Back and biceps", slots: [["pull", 4, "8-10", "90s"], ["row", 3, "8-10", "90s"], ["curl", 3, "10-12", "60s"], ["core", 3, "45s", "45s"]] },
      { day: "Day 3 - Legs", focus: "Legs", slots: [["squat", 4, "6-8", "120s"], ["hinge", 3, "8-10", "90s"], ["legs", 3, "10-12", "90s"], ["calves", 4, "12-15", "45s"]] },
    ],
  },
  {
    id: "5x5",
    name: "5 x 5",
    tagline: "Two short workouts, taken in turns. Add 2.5 kg whenever you finish all 25 reps.",
    daysPerWeek: "3 days a week",
    level: "Beginner to strong",
    requires: ["barbell", "rack", "bench"],
    days: [
      { day: "Day 1 - Workout A", focus: "Squat, bench, row", slots: [["squat", 5, "5", "150s"], ["press", 5, "5", "150s"], ["row", 5, "5", "120s"]] },
      { day: "Day 2 - Workout B", focus: "Squat, press, deadlift", slots: [["squat", 5, "5", "150s"], ["overhead", 5, "5", "150s"], ["deadlift", 1, "5", "150s"]] },
    ],
  },
];

export interface BuiltSplit {
  id: SplitTemplate["id"];
  name: string;
  tagline: string;
  daysPerWeek: string;
  level: string;
  /** Labels of equipment this split cannot do without. Empty means it is ready to use. */
  missing: string[];
  days: Array<{
    day: string;
    focus: string;
    exercises: Array<{ name: string; sets: string; reps: string; rest: string }>;
  }>;
}

/** Fills each split with exercises the user's gym can actually support. */
export function buildSplits(available: EquipmentId[]): BuiltSplit[] {
  const has = new Set<EquipmentId>(available);
  return SPLITS.map(({ requires, days, ...split }) => ({
    ...split,
    missing: EQUIPMENT.filter((e) => requires.includes(e.id) && !has.has(e.id)).map((e) => e.label),
    days: days.map(({ day, focus, slots }) => {
      const used = new Set<string>();
      return {
        day,
        focus,
        exercises: slots.map(([move, sets, reps, rest]) => {
          const doable = (MOVES[move] as Option[]).filter((o) => o.needs.every((n) => has.has(n)));
          // Two slots can fall back to the same exercise; prefer one not used that day.
          const pick = doable.find((o) => !used.has(o.name)) ?? doable[0];
          used.add(pick.name);
          return { name: pick.name, sets: String(sets), reps, rest };
        }),
      };
    }),
  }));
}

/** "Day 1 - Push" reads as "Push day", "Day 2 - Full Body A" as "Full Body A". */
export function dayTitle(day: string) {
  const name = day.replace(/^day \d+\s*[-:]\s*/i, "").trim();
  return /^(push|pull|legs?|upper|lower)( [a-z])?$/i.test(name) ? `${name.replace(/^legs$/i, "Leg")} day` : name;
}

/** Rough length: about 4 seconds a rep, plus rest, plus a minute to set up each exercise. */
export function sessionMinutes(exercises: Array<{ sets: string; reps: string; rest: string }>) {
  const seconds = exercises.reduce((sum, { sets, reps, rest }) => {
    const top = Math.max(...(reps.match(/\d+/g) ?? ["10"]).map(Number));
    const work = /\d\s*s/i.test(reps) ? top : top * 4;
    return sum + 60 + (parseInt(sets, 10) || 3) * (work + (parseInt(rest, 10) || 60));
  }, 0);
  return Math.max(5, Math.round(seconds / 300) * 5);
}
