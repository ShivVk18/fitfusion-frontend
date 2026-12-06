export interface LibraryExercise {
  id: string;
  name: string;
  muscleGroup: "Chest" | "Back" | "Legs" | "Shoulders" | "Arms" | "Core";
  equipment: "Barbell" | "Dumbbell" | "Bodyweight" | "Cable" | "Machine";
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  defaultSets: string;
  defaultReps: string;
  defaultRest: string;
  instructions: string;
}

export const EXERCISES_LIBRARY: LibraryExercise[] = [
  {
    id: "bench-press",
    name: "Barbell Bench Press",
    muscleGroup: "Chest",
    equipment: "Barbell",
    difficulty: "Intermediate",
    defaultSets: "4",
    defaultReps: "6-8",
    defaultRest: "120s",
    instructions:
      "Retract shoulder blades, lower the bar with control to mid-chest, and press upward while keeping feet planted.",
  },
  {
    id: "incline-db-press",
    name: "Incline Dumbbell Press",
    muscleGroup: "Chest",
    equipment: "Dumbbell",
    difficulty: "Beginner",
    defaultSets: "3",
    defaultReps: "8-12",
    defaultRest: "90s",
    instructions:
      "Set bench to 30 degrees, lower dumbbells slowly until elbows are slightly below shoulders, and press without locking out hard.",
  },
  {
    id: "barbell-row",
    name: "Bent-Over Barbell Row",
    muscleGroup: "Back",
    equipment: "Barbell",
    difficulty: "Intermediate",
    defaultSets: "4",
    defaultReps: "8-10",
    defaultRest: "90s",
    instructions:
      "Hinge at the hips with a neutral spine, pull the bar toward your lower ribs, and pause briefly at peak contraction.",
  },
  {
    id: "lat-pulldown",
    name: "Lat Pulldown",
    muscleGroup: "Back",
    equipment: "Cable",
    difficulty: "Beginner",
    defaultSets: "3",
    defaultReps: "10-12",
    defaultRest: "60s",
    instructions:
      "Grip slightly wider than shoulders, drive elbows down toward your sides, and control the return to full overhead stretch.",
  },
  {
    id: "back-squat",
    name: "Barbell Back Squat",
    muscleGroup: "Legs",
    equipment: "Barbell",
    difficulty: "Intermediate",
    defaultSets: "4",
    defaultReps: "5-8",
    defaultRest: "120s",
    instructions:
      "Brace core, sit hips back and down until thighs are at least parallel, and drive through mid-foot to stand.",
  },
  {
    id: "bodyweight-squat",
    name: "Bodyweight Squats",
    muscleGroup: "Legs",
    equipment: "Bodyweight",
    difficulty: "Beginner",
    defaultSets: "3",
    defaultReps: "15",
    defaultRest: "60s",
    instructions:
      "Keep chest tall, track knees over toes, descend smoothly, and stand tall with controlled tempo.",
  },
  {
    id: "romanian-deadlift",
    name: "Romanian Deadlift",
    muscleGroup: "Legs",
    equipment: "Barbell",
    difficulty: "Intermediate",
    defaultSets: "3",
    defaultReps: "8-10",
    defaultRest: "90s",
    instructions:
      "Soften knees, push hips straight back keeping bar close to legs until hamstring stretch, then drive hips forward.",
  },
  {
    id: "db-shoulder-press",
    name: "Dumbbell Shoulder Press",
    muscleGroup: "Shoulders",
    equipment: "Dumbbell",
    difficulty: "Beginner",
    defaultSets: "3",
    defaultReps: "8-12",
    defaultRest: "90s",
    instructions:
      "Brace your ribs down, press dumbbells overhead in a slight arc, and lower slowly to ear level.",
  },
  {
    id: "lateral-raise",
    name: "Dumbbell Lateral Raises",
    muscleGroup: "Shoulders",
    equipment: "Dumbbell",
    difficulty: "Beginner",
    defaultSets: "3",
    defaultReps: "12-15",
    defaultRest: "60s",
    instructions:
      "Lead with elbows out to shoulder height with minimal momentum and lower under a 2-second count.",
  },
  {
    id: "db-bicep-curl",
    name: "Dumbbell Bicep Curls",
    muscleGroup: "Arms",
    equipment: "Dumbbell",
    difficulty: "Beginner",
    defaultSets: "3",
    defaultReps: "10-12",
    defaultRest: "60s",
    instructions:
      "Keep upper arms pinned at your sides, curl smoothly without swinging your torso, and lower fully.",
  },
  {
    id: "triceps-pushdown",
    name: "Triceps Rope Pushdown",
    muscleGroup: "Arms",
    equipment: "Cable",
    difficulty: "Beginner",
    defaultSets: "3",
    defaultReps: "12",
    defaultRest: "60s",
    instructions:
      "Keep elbows tucked by your ribs, extend forearms downward, and spread the rope at the bottom.",
  },
  {
    id: "plank-hold",
    name: "Plank Hold",
    muscleGroup: "Core",
    equipment: "Bodyweight",
    difficulty: "Beginner",
    defaultSets: "3",
    defaultReps: "45s",
    defaultRest: "45s",
    instructions:
      "Align shoulders over elbows, squeeze glutes and brace abs so hips stay level throughout the hold.",
  },
];
