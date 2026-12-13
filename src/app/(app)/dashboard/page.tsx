import type { Metadata } from "next";
import Link from "next/link";
import { Camera, Plus } from "lucide-react";
import { QuickSearch } from "@/components/app/QuickSearch";
import { VoiceTimer } from "@/components/timer/VoiceTimer";
import { BudgetCard } from "@/components/today/BudgetCard";
import { CoachCard } from "@/components/today/CoachCard";
import { PlateCard } from "@/components/today/PlateCard";
import { Badge } from "@/components/ui/badge";
import { ArrowDot, buttonVariants } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { CountUp, GrowBars, Rise, SegmentedBar } from "@/components/ui/motion-primitives";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { getAuthUser } from "@/lib/auth";
import { formatDay, istHour } from "@/lib/dates";
import { menuScanEnabled } from "@/lib/features";
import { slotForHour } from "@/lib/meals";
import { VERDICTS } from "@/lib/recovery";
import { dayTitle, sessionMinutes } from "@/lib/splits";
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

function Header({ data }: { data: TodayData }) {
  const { workout, doneToday, verdict, streak } = data;
  const plan = doneToday ? "Workout done" : workout ? `${dayTitle(workout.day.day)} today` : "No plan yet";
  return (
    <header className="mb-7 flex flex-wrap items-center justify-between gap-x-6 gap-y-5">
      <div className="min-w-0">
        <h1 className="text-[32px] [overflow-wrap:anywhere] sm:text-[40px]">Hi, {data.name}!</h1>
        <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-muted">
          {plan}
          <span aria-hidden>·</span>
          <Link href="/recovery" className="inline-flex min-h-11 items-center underline decoration-line underline-offset-4 hover:decoration-current">
            {verdict ? `recovery says ${VERDICTS[verdict].status}` : "how do you feel? Check in"}
          </Link>
          {streak > 0 && <Badge variant="lime">{streak}-day streak</Badge>}
        </p>
      </div>
      <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto">
        <QuickSearch className="w-full sm:w-64" />
        <ThemeToggle className="size-[52px]" />
        <Link href="/workouts/active" className={buttonVariants({ className: "flex-1 sm:flex-none" })}>
          <Plus className="text-lime" aria-hidden /> Log workout
        </Link>
      </div>
    </header>
  );
}

function SessionCard({ workout, doneToday }: Pick<TodayData, "workout" | "doneToday">) {
  if (!workout) {
    return (
      <Card as="section" tone="sky" className="flex h-full flex-col items-start">
        <p className="text-muted">Today&apos;s session</p>
        <h2 className="mt-3 text-3xl">{doneToday ? "Trained. Now plan tomorrow." : "No plan yet."}</h2>
        <p className="mt-3 mb-8 max-w-[44ch] text-muted">
          Tell us what your gym has and pick a split. It takes a minute, and then
          every day is ready for you.
        </p>
        <Link href="/programs" className={buttonVariants({ className: "mt-auto pr-2" })}>
          Pick a split <ArrowDot />
        </Link>
      </Card>
    );
  }
  const { day, planId } = workout;
  return (
    <Card as="section" tone="sky" className="flex h-full flex-col items-start">
      <p className="text-muted">{doneToday ? "Done for today" : "Today's session"}</p>
      <h2 className="mt-3 text-3xl">{dayTitle(day.day)}, built for your gym.</h2>
      <p className="big mt-7 text-6xl">
        {sessionMinutes(day.exercises)}
        <span className="text-2xl text-muted"> min</span>
      </p>
      <ul aria-label="Exercises" className="mt-7 mb-8 flex flex-wrap gap-2">
        {day.exercises.map((exercise) => (
          <li key={exercise.id} className="pill pill-glass num">
            {exercise.name} · {exercise.sets} × {exercise.reps}
          </li>
        ))}
      </ul>
      {doneToday ? (
        <p className="pill pill-lime mt-auto">Saved. Now eat and sleep.</p>
      ) : (
        <Link
          href={`/workouts/active?planId=${planId}&dayId=${day.id}`}
          className={buttonVariants({ className: "mt-auto pr-2" })}
        >
          Start workout <ArrowDot />
        </Link>
      )}
    </Card>
  );
}

function ProteinCard({ eaten, target }: { eaten: TodayData["eaten"]; target: number | null }) {
  const macros = [
    ["Carbs", eaten.carbs],
    ["Protein", eaten.protein],
    ["Fats", eaten.fats],
  ] as const;
  return (
    <Card as="section" className="flex h-full flex-col">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-lg">Protein</h2>
        {target !== null && (
          <p className="num text-muted">
            {eaten.protein >= target ? "Target hit" : `${target - eaten.protein} g to go`}
          </p>
        )}
      </div>
      <p className="big mt-5 text-6xl">
        <CountUp id="protein" value={eaten.protein} />
        <span className="text-2xl text-muted"> g today{target !== null && ` / ${target} g`}</span>
      </p>
      {target === null ? (
        <p className="mt-6 text-muted">
          <Link href="/settings" className="text-ink underline underline-offset-4">
            Add your weight
          </Link>{" "}
          and I&apos;ll work out your daily target.
        </p>
      ) : (
        <SegmentedBar
          value={eaten.protein}
          max={target}
          segments={30}
          label="Protein eaten today, in grams"
          className="mt-7 h-9 gap-[3px]"
        />
      )}
      <dl className="mt-auto grid grid-cols-3 gap-3 pt-7">
        {macros.map(([label, grams]) => (
          <div key={label} className="border-t border-line pt-3">
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="num mt-1 text-xl">
              <CountUp id={label} value={grams} /> g
            </dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}

function VolumeCard({ days, lastWeek }: { days: TodayData["weeklyVolume"]; lastWeek: number }) {
  const kilos = days.reduce((sum, d) => sum + d.kilos, 0);
  const change = lastWeek > 0 ? Math.round(((kilos - lastWeek) / lastWeek) * 100) : null;
  return (
    <Card as="section" className="flex h-full flex-col">
      <h2 className="text-lg">Weekly volume</h2>
      {kilos === 0 ? (
        <p className="mt-4 text-muted">
          This adds up every kilo you lift. Log a workout with weights and the
          first bar shows up.
        </p>
      ) : (
        <>
          <p className="big mt-5 text-4xl">
            <CountUp id="volume" value={kilos} />
            <span className="text-xl text-muted"> kg</span>
          </p>
          {change !== null && (
            <p className="num mt-2 text-sm text-muted">
              {change > 0 && "+"}
              {change}% vs last week
            </p>
          )}
          <GrowBars
            unit="kilos lifted"
            className="mt-auto h-32 pt-5"
            bars={days.map((d) => ({ label: formatDay(d.date, { weekday: "narrow" }), value: d.kilos }))}
          />
        </>
      )}
    </Card>
  );
}

export default async function TodayPage() {
  const user = await getAuthUser();
  if (!user) return null;
  const data = await todayService.getToday(user.id);
  const wide = "sm:col-span-2";

  return (
    <>
      <Header data={data} />

      {data.plateaus.length > 0 && (
        <ul aria-label="Plateau alerts" className="mb-5 grid gap-3 sm:grid-cols-2">
          {data.plateaus.slice(0, 2).map((plateau) => (
            <li key={plateau.title} className="rounded-[26px] bg-card px-6 py-5">
              <p className="font-semibold">{plateau.title}</p>
              <p className="mt-1 text-muted">{plateau.fix}</p>
            </li>
          ))}
        </ul>
      )}

      <div className="grid gap-5 sm:grid-cols-2 wide:grid-cols-4">
        <Rise quick className={wide}>
          <SessionCard workout={data.workout} doneToday={data.doneToday} />
        </Rise>
        <Rise quick index={1} className={wide}>
          <VoiceTimer preset={timerPreset(data.workout)} className="h-full" />
        </Rise>
        <Rise quick index={2} className={wide}>
          <ProteinCard eaten={data.eaten} target={data.proteinTarget} />
        </Rise>
        <Rise quick index={3}>
          <BudgetCard addOnSpend={data.addOnSpend} month={formatDay(data.today, { month: "long" })} />
        </Rise>
        <Rise quick index={4}>
          <VolumeCard days={data.weeklyVolume} lastWeek={data.lastWeekKilos} />
        </Rise>
        <Rise quick index={5} className={wide}>
          <PlateCard
            mealLog={data.mealLog}
            slot={slotForHour(istHour())}
            target={data.proteinTarget}
            addOnSpend={data.addOnSpend}
          />
        </Rise>
        <Rise quick index={6} className={wide}>
          <CoachCard lastChat={data.lastChat} addOnSpend={data.addOnSpend} />
        </Rise>
        {!menuScanEnabled && (
          <Rise quick className="sm:col-span-2 wide:col-span-4">
            <Card as="section" tone="dashed" className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <Camera className="size-7" aria-hidden />
              <div className="min-w-52 flex-1">
                <CardTitle className="text-xl">Scan the mess menu</CardTitle>
                <p className="mt-1 text-muted">Click a photo, get your protein. No typing.</p>
              </div>
              <Badge variant="lime">Coming soon</Badge>
            </Card>
          </Rise>
        )}
      </div>
    </>
  );
}
