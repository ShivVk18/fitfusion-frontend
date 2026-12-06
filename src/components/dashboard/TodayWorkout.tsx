import Link from "next/link";
import { ArrowRight, Clock, Dumbbell, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TodayWorkoutProps {
  planId?: string | null;
  planName?: string | null;
  dayName?: string | null;
  focus?: string | null;
  exerciseCount: number;
  estimatedMinutes: number;
  exercises: Array<{ id: string; name: string; sets: string; reps: string }>;
  lastSessionSummary?: string | null;
}

export function TodayWorkout({
  planId,
  planName,
  dayName,
  focus,
  exerciseCount,
  estimatedMinutes,
  exercises,
  lastSessionSummary,
}: TodayWorkoutProps) {
  return (
    <section className="flex flex-col justify-between rounded-2xl border border-[#E8E8E1] bg-white p-6">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#85877F]">
            Today&apos;s Training
          </span>
          {focus && (
            <span className="rounded-full bg-[#F1EBDD] px-2.5 py-0.5 text-[11px] font-medium text-[#191A17]">
              {focus}
            </span>
          )}
        </div>

        {exercises.length > 0 ? (
          <>
            <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-heading text-xl font-semibold tracking-tight text-[#191A17]">
                {dayName || "Scheduled Session"}
              </h2>
              <div className="flex items-center gap-4 text-xs text-[#85877F]">
                <span className="inline-flex items-center gap-1">
                  <Dumbbell className="h-3.5 w-3.5" />
                  {exerciseCount} exercises
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />~{estimatedMinutes}m
                </span>
              </div>
            </div>

            {planName && (
              <p className="mt-0.5 text-xs text-[#85877F]">
                Program: {planName}
              </p>
            )}

            {/* ToolTub-inspired Interactive Exercise Flow Chain */}
            <div className="mt-5 rounded-xl border border-[#E8E8E1] bg-[#F5F5F0]/70 p-4">
              <div className="flex flex-wrap items-center gap-2">
                {exercises.map((ex, idx) => (
                  <div key={ex.id} className="flex items-center gap-2">
                    <div className="rounded-lg border border-[#E8E8E1] bg-white px-3 py-1.5 text-xs">
                      <span className="font-medium text-[#191A17]">
                        {ex.name}
                      </span>
                      <span className="ml-1.5 tabular-nums text-[#85877F]">
                        {ex.sets}×{ex.reps}
                      </span>
                    </div>
                    {idx < exercises.length - 1 && (
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#85877F]" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {lastSessionSummary && (
              <p className="mt-3 text-xs text-[#85877F]">
                Last logged:{" "}
                <span className="font-medium text-[#191A17]">
                  {lastSessionSummary}
                </span>
              </p>
            )}
          </>
        ) : (
          <div className="mt-4 flex flex-col items-start justify-between gap-4 rounded-xl border border-dashed border-[#E8E8E1] bg-[#F5F5F0]/60 p-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-heading text-base font-semibold text-[#191A17]">
                No workout scheduled for today
              </p>
              <p className="mt-1 text-xs text-[#85877F]">
                Generate an AI split tailored to your goals or pick a structured
                program.
              </p>
            </div>
            <div className="flex shrink-0 gap-2">
              <Link href="/programs">
                <Button size="sm" variant="outline">
                  Browse Programs
                </Button>
              </Link>
              <Link href="/workouts">
                <Button size="sm">Create Workout</Button>
              </Link>
            </div>
          </div>
        )}
      </div>

      {exercises.length > 0 && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E8E8E1] pt-4">
          <Link
            href={planId ? `/workouts/${planId}` : "/workouts"}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#85877F] hover:text-[#191A17]"
          >
            See full split
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href={
              planId ? `/workouts/active?planId=${planId}` : "/workouts/active"
            }
          >
            <Button size="sm" className="rounded-xl">
              <Play className="h-3.5 w-3.5 text-[#D5F36A] fill-current" />
              Run Workout
            </Button>
          </Link>
        </div>
      )}
    </section>
  );
}
