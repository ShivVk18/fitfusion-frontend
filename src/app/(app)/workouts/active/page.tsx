import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LiveWorkout, type LiveExercise } from "@/components/workouts/LiveWorkout";
import { getAuthUser } from "@/lib/auth";
import { buildSplits } from "@/lib/splits";
import { todayService } from "@/services/today.service";
import { workoutService } from "@/services/workout.service";

export const metadata: Metadata = { title: "Workout" };

export default async function ActiveWorkoutPage({
  searchParams,
}: {
  searchParams: Promise<{ planId?: string; dayId?: string }>;
}) {
  const user = await getAuthUser();
  if (!user) return null;
  const { planId, dayId } = await searchParams;
  const today = await todayService.getToday(user.id);

  let title = "Quick full body";
  let exercises: LiveExercise[] = buildSplits([])[0].days[0].exercises;
  let activePlanId: string | null = null;

  if (planId) {
    const plan = await workoutService.getWorkoutById(user.id, planId).catch(() => notFound());
    const day =
      plan.days.find((d) => d.id === dayId) ??
      (today.workout?.planId === planId ? today.workout.day : plan.days[0]);
    if (!day || day.exercises.length === 0) notFound();
    activePlanId = plan.id;
    title = `${plan.planName}, ${day.day}`;
    exercises = day.exercises;
  } else if (today.workout && today.workout.day.exercises.length > 0) {
    activePlanId = today.workout.planId;
    title = `${today.workout.planName}, ${today.workout.day.day}`;
    exercises = today.workout.day.exercises;
  }

  return (
    <LiveWorkout
      planId={activePlanId}
      title={title}
      alreadyLogged={today.doneToday}
      exercises={exercises.map(({ name, sets, reps, rest }) => ({ name, sets, reps, rest }))}
    />
  );
}
