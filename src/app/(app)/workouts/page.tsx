import type { Metadata } from "next";
import Link from "next/link";
import { Timer } from "lucide-react";
import { PageHeader } from "@/components/app/PageHeader";
import { WorkoutsScreen } from "@/components/workouts/WorkoutsScreen";
import { buttonVariants } from "@/components/ui/button";
import { getAuthUser } from "@/lib/auth";
import { workoutLogService } from "@/services/workout-log.service";
import { workoutService } from "@/services/workout.service";

export const metadata: Metadata = { title: "Workouts" };

export default async function WorkoutsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const user = await getAuthUser();
  if (!user) return null;
  const [{ q }, plans, logs] = await Promise.all([
    searchParams,
    workoutService.getUserWorkouts(user.id),
    workoutLogService.getWorkoutLogs(user.id),
  ]);

  return (
    <>
      <PageHeader title="Workouts">
        <Link href="/timer" className={buttonVariants({ variant: "outline" })}>
          <Timer aria-hidden /> Voice timer
        </Link>
      </PageHeader>
      <WorkoutsScreen
        initialQuery={q ?? ""}
        plans={plans.map((p) => ({
          id: p.id,
          name: p.planName,
          days: p.days.length,
          byAI: p.createdByAI,
        }))}
        sessions={logs.map((l) => ({
          id: l.id,
          date: l.date,
          duration: l.duration,
          exercises: l.exercises.map((e) => e.name),
        }))}
      />
    </>
  );
}
