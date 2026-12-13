import type { Metadata } from "next";
import Link from "next/link";
import { Camera, Check, Play } from "lucide-react";
import { VoiceTimer } from "@/components/timer/VoiceTimer";
import { BudgetCard } from "@/components/today/BudgetCard";
import { CoachCard } from "@/components/today/CoachCard";
import { PlateCard } from "@/components/today/PlateCard";
import { StreakGrid } from "@/components/today/StreakGrid";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { GrowBars, Rise, SegmentedBar } from "@/components/ui/motion-primitives";
import { getAuthUser } from "@/lib/auth";
import { formatDay, istHour } from "@/lib/dates";
import { menuScanEnabled } from "@/lib/features";
import { slotForHour } from "@/lib/meals";
import { VERDICTS } from "@/lib/recovery";
import type { TimerConfig } from "@/lib/timer/plan";
import { todayService, type TodayData } from "@/services/today.service";

export const metadata: Metadata = { title: "Today" };

/** Sets the voice timer up with the first rep-counted exercise of the day. */
function timerPreset(workout: TodayData["workout"]): Partial<TimerConfig> | undefined {
  const exercise = workout?.day.exercises.find((e) => /^\d+(-\d+)?$/.test(e.reps));
  if (!exercise || workout?.doneToday) return undefined;
  return {
    mode: "reps",
    exercise: exercise.name,
    sets: parseInt(exercise.sets, 10) || 3,
    reps: parseInt(exercise.reps, 10),
    restSeconds: parseInt(exercise.rest, 10) || 60,
  };
}

function WorkoutCard({ workout, doneToday }: Pick<TodayData, "workout" | "doneToday">) {
  if (!workout) {
    return (
      <Card as="section" className="flex h-full flex-col">
        <CardTitle>Today&apos;s workout</CardTitle>
        <p className="mt-4 flex-1 text-muted">
          {doneToday
            ? "You trained today. Pick a split so tomorrow is planned too."
            : "No plan yet. Tell us what your gym has and pick a split. It takes a minute."}
        </p>
        <Link href="/programs" className={buttonVariants({ className: "mt-6" })}>
          Pick a split
        </Link>
      </Card>
    );
  }
  const { day, planId, planName } = workout;
  return (
    <Card as="section" className="flex h-full flex-col">
      <p className="label-mono text-muted">{planName}</p>
      <CardTitle className="mt-2">{doneToday ? "Done for today" : day.day.replace(/^Day \d+\s*-\s*/, "")}</CardTitle>
      <ul className="mt-5 flex-1 divide-y-2 divide-dashed divide-soft">
        {day.exercises.map((exercise) => (
          <li key={exercise.id} className="flex items-baseline justify-between gap-3 py-3 first:pt-0">
            <span className="leading-tight font-bold">{exercise.name}</span>
            <span className="num shrink-0 text-sm">
              {exercise.sets} × {exercise.reps}
            </span>
          </li>
        ))}
      </ul>
      {doneToday ? (
        <p className="tile mt-5 flex items-center gap-2 p-3 font-bold">
          <Check className="size-5 shrink-0" aria-hidden /> Saved. Now eat and sleep.
        </p>
      ) : (
        <Link
          href={`/workouts/active?planId=${planId}&dayId=${day.id}`}
          className={buttonVariants({ className: "mt-5" })}
        >
          <Play aria-hidden /> Start workout
        </Link>
      )}
    </Card>
  );
}

function ProteinCard({ eaten, target }: { eaten: number; target: number | null }) {
  return (
    <Card as="section" className="flex h-full flex-col">
      <h2 className="label-mono font-mono">Protein</h2>
      {target === null ? (
        <>
          <p className="mt-3 font-display text-5xl leading-none">{eaten}G</p>
          <p className="mt-3 text-muted">Add your weight and I&apos;ll work out your daily target.</p>
          <Link
            href="/settings"
            className={buttonVariants({ variant: "outline", size: "sm", className: "mt-4 w-full" })}
          >
            Add weight
          </Link>
        </>
      ) : (
        <>
          <p className="mt-3 font-display text-5xl leading-none">
            {eaten}/{target}G
          </p>
          <SegmentedBar value={eaten} max={target} label="Protein eaten today, in grams" className="mt-4" />
          <p className="mt-4 text-sm text-muted">
            {eaten >= target ? "Target hit. Well done." : `${target - eaten}g to go today.`}
          </p>
        </>
      )}
    </Card>
  );
}

export default async function TodayPage() {
  const user = await getAuthUser();
  if (!user) return null;
  const data = await todayService.getToday(user.id);

  const weekKilos = data.weeklyVolume.reduce((sum, d) => sum + d.kilos, 0);

  return (
    <>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="label-mono text-muted">
            {formatDay(data.today, { weekday: "long", day: "numeric", month: "long" })}
          </p>
          <h1 className="mt-3 text-5xl [overflow-wrap:anywhere] sm:text-7xl">Let&apos;s go, {data.name}</h1>
        </div>
        <Link
          href="/recovery"
          className="chip chip-volt min-h-12 px-5 text-sm underline-offset-4 hover:underline"
        >
          {data.verdict ? VERDICTS[data.verdict].chip : "How do you feel? Check in"}
        </Link>
      </div>

      {data.plateaus.length > 0 && (
        <section aria-label="Plateau alerts" className="mb-5 space-y-3">
          {data.plateaus.slice(0, 2).map((plateau) => (
            <div key={plateau.title} className="tile p-4">
              <p className="font-extrabold">{plateau.title}</p>
              <p className="mt-1">{plateau.fix}</p>
            </div>
          ))}
        </section>
      )}

      <div className="grid gap-4 bento:grid-cols-4">
        <Rise quick index={0} className="bento:row-span-2">
          <WorkoutCard workout={data.workout} doneToday={data.doneToday} />
        </Rise>
        <Rise quick index={1} className="min-w-0 bento:col-span-2 bento:row-span-2">
          <VoiceTimer preset={timerPreset(data.workout)} className="h-full" />
        </Rise>
        <Rise quick index={2}>
          <ProteinCard eaten={data.eaten.protein} target={data.proteinTarget} />
        </Rise>
        <Rise quick index={3}>
          <BudgetCard addOnSpend={data.addOnSpend} />
        </Rise>
        <Rise quick index={0} className="min-w-0 bento:col-span-2">
          <PlateCard
            mealLog={data.mealLog}
            slot={slotForHour(istHour())}
            target={data.proteinTarget}
            addOnSpend={data.addOnSpend}
          />
        </Rise>
        <Rise quick index={1} className="min-w-0 bento:col-span-2">
          <Card as="section" className="flex h-full flex-col">
            <div className="flex items-baseline justify-between gap-3">
              <CardTitle>Weekly volume</CardTitle>
              <p className="num font-bold">{weekKilos.toLocaleString("en-IN")} kg</p>
            </div>
            {weekKilos === 0 ? (
              <p className="mt-4 text-muted">
                This adds up every kilo you lift. Log a workout with weights and
                the first bar shows up.
              </p>
            ) : (
              <GrowBars
                unit="kilos lifted"
                className="mt-6 h-auto min-h-40 flex-1"
                bars={data.weeklyVolume.map((d) => ({
                  label: formatDay(d.date, { weekday: "short" }),
                  value: d.kilos,
                }))}
              />
            )}
          </Card>
        </Rise>
        <Rise quick index={0} className="min-w-0 bento:col-span-2">
          <CoachCard lastChat={data.lastChat} addOnSpend={data.addOnSpend} />
        </Rise>
        <Rise quick index={1}>
          <Card as="section" className="h-full">
            <h2 className="label-mono font-mono">Streak</h2>
            <p className="my-3 font-display text-5xl leading-none">
              {data.streak} {data.streak === 1 ? "DAY" : "DAYS"}
            </p>
            <StreakGrid days={data.trainedDays} />
          </Card>
        </Rise>
        {!menuScanEnabled && (
          <Rise quick index={2}>
            <Card as="section" tone="dashed" className="flex h-full flex-col items-start">
              <Camera className="size-7" aria-hidden />
              <CardTitle className="mt-4">Menu scan</CardTitle>
              <p className="mt-3 mb-5 flex-1 text-muted">
                Click the mess menu, get your protein. No typing.
              </p>
              <Badge variant="volt">Coming soon</Badge>
            </Card>
          </Rise>
        )}
      </div>
    </>
  );
}
