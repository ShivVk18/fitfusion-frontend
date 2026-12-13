import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Play } from "lucide-react";
import { PageHeader } from "@/components/app/PageHeader";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { getAuthUser } from "@/lib/auth";
import { workoutService } from "@/services/workout.service";

export const metadata: Metadata = { title: "Workout plan" };

export default async function PlanPage({ params }: { params: Promise<{ planId: string }> }) {
  const user = await getAuthUser();
  if (!user) return null;
  const { planId } = await params;
  const plan = await workoutService.getWorkoutById(user.id, planId).catch(() => notFound());
  const days = [...plan.days].sort((a, b) => a.day.localeCompare(b.day, "en", { numeric: true }));

  return (
    <>
      <PageHeader title={plan.planName} text={`${days.length} workouts, taken in turns.`}>
        <Link href="/workouts" className={buttonVariants({ variant: "outline" })}>
          All workouts
        </Link>
      </PageHeader>
      <div className="grid gap-5 sm:grid-cols-2 bento:grid-cols-3">
        {days.map((day) => (
          <Card as="section" key={day.id} className="flex flex-col">
            <p className="label-mono text-muted">{day.focus}</p>
            <CardTitle className="mt-2">{day.day}</CardTitle>
            <ul className="mt-5 flex-1 divide-y-2 divide-dashed divide-soft">
              {day.exercises.map((ex) => (
                <li key={ex.id} className="flex justify-between gap-3 py-3">
                  <span className="font-bold">{ex.name}</span>
                  <span className="num shrink-0 text-right text-sm">
                    {ex.sets} × {ex.reps}
                    <span className="block text-muted">rest {ex.rest}</span>
                  </span>
                </li>
              ))}
            </ul>
            {day.exercises.length > 0 && (
              <Link
                href={`/workouts/active?planId=${plan.id}&dayId=${day.id}`}
                className={buttonVariants({ variant: "outline", className: "mt-5" })}
              >
                <Play aria-hidden /> Start
              </Link>
            )}
          </Card>
        ))}
      </div>
    </>
  );
}
