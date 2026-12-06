import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Play } from "lucide-react";
import { getAuthUser } from "@/lib/auth";
import { workoutService } from "@/services/workout.service";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const dynamic = "force-dynamic";

export default async function WorkoutDetailPage({
  params,
}: {
  params: Promise<{ planId: string }>;
}) {
  const user = await getAuthUser();
  if (!user) return null;

  const { planId } = await params;
  let plan;
  try {
    plan = await workoutService.getWorkoutById(user.id, planId);
  } catch {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Link
            href="/workouts"
            className="inline-flex items-center gap-1.5 text-xs text-[#555555] hover:text-[#171717]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Workouts
          </Link>
          <div className="mt-2 flex items-center gap-2.5">
            <h1 className="font-heading text-2xl font-semibold tracking-tight text-[#171717]">
              {plan.planName}
            </h1>
            <Badge variant="secondary">{plan.splitType}</Badge>
          </div>
          <p className="mt-1 text-xs text-[#555555]">
            Duration: {plan.duration || "4 weeks"} · {plan.days.length} training days
          </p>
        </div>

        <Link href={`/workouts/active?planId=${plan.id}`}>
          <Button>
            <Play className="h-4 w-4 text-[#C9F45B]" />
            Start Active Workout
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {plan.days.map((day) => (
          <Card key={day.id}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">{day.day}</CardTitle>
                <Badge variant="outline">{day.focus}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {day.exercises.map((ex) => (
                <div
                  key={ex.id}
                  className="flex items-center justify-between rounded-lg border border-[#E8E8E5] px-3.5 py-2.5"
                >
                  <div>
                    <p className="text-sm font-medium text-[#171717]">{ex.name}</p>
                    <p className="text-xs text-[#555555]">
                      {ex.sets} sets × {ex.reps} reps
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs text-[#858585]">
                    <Clock className="h-3.5 w-3.5" />
                    {ex.rest}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
