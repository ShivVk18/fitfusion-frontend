export interface ProgramTemplate {
  slug: string;
  name: string;
  category: string;
  difficulty: string;
  duration: string;
  splitType: string;
  description: string;
  image: string;
  days: Array<{
    day: string;
    focus: string;
    exercises: Array<{
      name: string;
      sets: string;
      reps: string;
      rest: string;
    }>;
  }>;
}

export const PROGRAMS_CATALOG: ProgramTemplate[] = [
  {
    slug: "strength-training",
    name: "Strength Training",
    category: "Strength",
    difficulty: "Intermediate",
    duration: "6 weeks",
    splitType: "Upper-Lower",
    description:
      "Compound barbell and dumbbell progressions calibrated around measurable load increases.",
    image: "/images/workout.png",
    days: [
      {
        day: "Day 1 - Upper Strength",
        focus: "Primary Press & Row",
        exercises: [
          { name: "Barbell Bench Press", sets: "4", reps: "5-6", rest: "120s" },
          { name: "Bent-Over Barbell Row", sets: "4", reps: "6-8", rest: "90s" },
          { name: "Overhead Dumbbell Press", sets: "3", reps: "8", rest: "90s" },
        ],
      },
      {
        day: "Day 2 - Lower Strength",
        focus: "Squat & Hinge",
        exercises: [
          { name: "Barbell Back Squat", sets: "4", reps: "5", rest: "120s" },
          { name: "Romanian Deadlift", sets: "3", reps: "6-8", rest: "90s" },
          { name: "Walking Lunges", sets: "3", reps: "10", rest: "60s" },
        ],
      },
    ],
  },
  {
    slug: "muscle-building",
    name: "Muscle Building",
    category: "Hypertrophy",
    difficulty: "Intermediate",
    duration: "8 weeks",
    splitType: "Push-Pull-Legs",
    description:
      "Balanced weekly training volume targeting upper and lower body hypertrophy.",
    image: "/images/body.png",
    days: [
      {
        day: "Day 1 - Push",
        focus: "Chest, Shoulders & Triceps",
        exercises: [
          { name: "Incline Dumbbell Press", sets: "4", reps: "8-12", rest: "90s" },
          { name: "Lateral Raises", sets: "4", reps: "12-15", rest: "60s" },
          { name: "Triceps Rope Pushdown", sets: "3", reps: "12", rest: "60s" },
        ],
      },
      {
        day: "Day 2 - Pull",
        focus: "Back & Biceps",
        exercises: [
          { name: "Lat Pulldown", sets: "4", reps: "8-12", rest: "90s" },
          { name: "Chest-Supported Row", sets: "3", reps: "10-12", rest: "60s" },
          { name: "Dumbbell Bicep Curls", sets: "3", reps: "10-12", rest: "60s" },
        ],
      },
    ],
  },
  {
    slug: "fat-loss",
    name: "Fat Loss",
    category: "Metabolic",
    difficulty: "All Levels",
    duration: "6 weeks",
    splitType: "Full Body",
    description:
      "High-efficiency resistance circuits paired with sustainable caloric targets.",
    image: "/images/diet.png",
    days: [
      {
        day: "Day 1 - Full Body Metabolic",
        focus: "Compound Circuit",
        exercises: [
          { name: "Bodyweight Squats", sets: "4", reps: "15", rest: "45s" },
          { name: "Push-ups", sets: "4", reps: "12-15", rest: "45s" },
          { name: "Dumbbell Goblet Squat", sets: "3", reps: "12", rest: "60s" },
        ],
      },
    ],
  },
  {
    slug: "beginner-fitness",
    name: "Beginner Fitness",
    category: "Foundation",
    difficulty: "Beginner",
    duration: "4 weeks",
    splitType: "Full Body",
    description:
      "Foundational movement patterns and habit-first scheduling for lasting consistency.",
    image: "/images/workout.png",
    days: [
      {
        day: "Day 1 - Full Body Foundation",
        focus: "Movement Quality",
        exercises: [
          { name: "Bodyweight Squats", sets: "3", reps: "12", rest: "60s" },
          { name: "Dumbbell Bicep Curls", sets: "3", reps: "10", rest: "60s" },
          { name: "Plank Hold", sets: "3", reps: "30s", rest: "45s" },
        ],
      },
    ],
  },
  {
    slug: "mobility-conditioning",
    name: "Mobility & Conditioning",
    category: "Mobility",
    difficulty: "All Levels",
    duration: "4 weeks",
    splitType: "Active Flow",
    description:
      "Joint-friendly range-of-motion sequences and aerobic conditioning for resilience.",
    image: "/images/recovery.png",
    days: [
      {
        day: "Day 1 - Mobility & Core",
        focus: "Hips, Thoracic & Aerobic",
        exercises: [
          { name: "Bodyweight Squats", sets: "3", reps: "15", rest: "45s" },
          { name: "World's Greatest Stretch", sets: "3", reps: "8/side", rest: "30s" },
          { name: "Dead Bug", sets: "3", reps: "12", rest: "45s" },
        ],
      },
    ],
  },
];
