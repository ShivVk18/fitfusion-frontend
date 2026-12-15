import Link from "next/link";
import { ArrowDot, buttonVariants } from "@/components/ui/button";
import { CountUp, SegmentedBar } from "@/components/ui/motion-primitives";
import { DISHES } from "@/lib/food";
import { Drift, HeroLines, RepCall, RestTimer, WordRise } from "@/components/landing/motion";
import { cn } from "@/lib/utils";

const PLATE = ["rajma", "rice", "curd"].map((id) => DISHES.find((d) => d.id === id)!);

/** Cards sit side by side in a row on wide screens, and stack below 900px. */
function HeroCard({ className, children, index }: { className?: string; children: React.ReactNode; index: number }) {
  return (
    <Drift index={index} phase={index * 1.6} className={cn("w-full max-w-sm bento:max-w-none", className)}>
      <div className="card h-full bg-[var(--solid)] p-5 text-left sm:p-6">{children}</div>
    </Drift>
  );
}

export function Hero() {
  return (
    <section className="px-3 pt-4 sm:px-5">
      <div className="surface-sky relative mx-auto max-w-[1240px] overflow-hidden rounded-[32px] px-5 pt-14 pb-10 text-center sm:rounded-[40px] bento:pt-16 bento:pb-14">
        <HeroLines className="absolute inset-x-0 bottom-0 hidden h-80 w-full text-white opacity-60 dark:opacity-20 bento:block" />

        <div className="relative">
          <p className="pill pill-glass">Free AI fitness coach · no paywall</p>
          <WordRise
            lines={["Train smarter on mess food.", "Pay nothing. Ever."]}
            className="mt-6 text-[clamp(2rem,9vw,2.375rem)] leading-[1.08] sm:text-[40px] bento:text-[54px]"
          />
          <p className="mx-auto mt-5 max-w-[56ch] text-base text-muted">
            A coach for hostel, PG and shared-flat life. It plans your workouts,
            turns the mess menu into protein, and counts your reps out loud.
          </p>
          <Link href="/register" className={buttonVariants({ className: "mt-8 pr-2" })}>
            Build my free plan <ArrowDot />
          </Link>
        </div>

        <div
          role="img"
          aria-label="Sample screens: 96 of 120 grams of protein eaten, a rest timer at 45 seconds, and a lunch plate with two boiled eggs suggested."
          className="relative mx-auto mt-12 flex max-w-[1040px] flex-col items-center gap-4 bento:mt-16 bento:grid bento:grid-cols-3 bento:items-stretch"
        >
          <HeroCard index={0}>
            <p className="text-muted">Protein today</p>
            <p className="big mt-3 text-4xl">
              <CountUp value={96} />
              <span className="text-xl text-muted"> / 120 g</span>
            </p>
            <SegmentedBar value={96} max={120} label="Sample protein" className="mt-5" />
          </HeroCard>

          <HeroCard index={1}>
            <p className="text-muted">Rest timer</p>
            <RestTimer />
            <RepCall className="mt-5" />
          </HeroCard>

          <HeroCard index={2}>
            <p className="text-muted">Lunch mess plate</p>
            <ul className="mt-3 space-y-2">
              {PLATE.map((dish) => (
                <li key={dish.id} className="num flex justify-between gap-3">
                  {dish.name} <span className="text-muted">{dish.protein} g</span>
                </li>
              ))}
            </ul>
            <p className="pill pill-lime mt-4">+ 2 boiled eggs</p>
          </HeroCard>
        </div>
      </div>
    </section>
  );
}
