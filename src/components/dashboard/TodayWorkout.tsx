import Image from "next/image";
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
    <section className="overflow-hidden rounded-2xl border border-[#E8E9E3] bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Editorial Workout Info */}
        <div className="flex flex-col justify-between p-6 sm:p-7 lg:col-span-7">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777A73]">
                Today&apos;s Training
              </span>
              {focus && (
                <span className="rounded-md bg-[#F0F1EC] px-2.5 py-0.5 text-[11px] font-medium text-[#171916]">
                  {focus}
                </span>
              )}
            </div>

            <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight text-[#171916]">
              {dayName || "No active workout scheduled"}
            </h2>
            {planName && (
              <p className="mt-1 text-xs text-[#777A73]">Plan: {planName}</p>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-5 text-xs text-[#171916]">
              <span className="inline-flex items-center gap-1.5">
                <Dumbbell className="h-3.5 w-3.5 text-[#777A73]" />
                <span className="font-medium tabular-nums">
                  {exerciseCount} exercises
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#777A73]" />
                <span className="font-medium tabular-nums">
                  ~{estimatedMinutes} min
                </span>
              </span>
            </div>

            {lastSessionSummary && (
              <p className="mt-4 rounded-lg border border-[#E8E9E3] bg-[#F7F7F3] px-3.5 py-2.5 text-xs text-[#777A73]">
                Previous session:{" "}
                <span className="font-medium text-[#171916]">
                  {lastSessionSummary}
                </span>
              </p>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
            <Link
              href={
                planId ? `/workouts/active?planId=${planId}` : "/workouts/active"
              }
            >
              <Button size="sm" className="rounded-lg">
                <Play className="h-3.5 w-3.5 text-[#C8EF55] fill-current" />
                Start Workout
              </Button>
            </Link>
            <Link
              href={planId ? `/workouts/${planId}` : "/programs"}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#777A73] hover:text-[#171916]"
            >
              {planId ? "View exercises" : "Browse programs"}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Right: Restrained Visual + Exercise Preview */}
        <div className="flex flex-col justify-between border-t border-[#E8E9E3] bg-[#F7F7F3] p-5 lg:col-span-5 lg:border-l lg:border-t-0">
          <div className="relative h-36 overflow-hidden rounded-xl border border-[#E8E9E3] bg-white">
            <Image
              src="/images/workout.png"
              alt="Training session"
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="mt-4 space-y-2">
            {exercises.length > 0 ? (
              exercises.slice(0, 3).map((ex) => (
                <div
                  key={ex.id}
                  className="flex items-center justify-between rounded-lg border border-[#E8E9E3] bg-white px-3 py-2 text-xs"
                >
                  <span className="truncate font-medium text-[#171916]">
                    {ex.name}
                  </span>
                  <span className="shrink-0 pl-2 tabular-nums text-[#777A73]">
                    {ex.sets} × {ex.reps}
                  </span>
                </div>
              ))
            ) : (
              <p className="py-3 text-center text-xs text-[#777A73]">
                Adopt a program or generate an AI split to populate today&apos;s
                exercises.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
