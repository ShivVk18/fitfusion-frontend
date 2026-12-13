import Link from "next/link";
import { ArrowDot, buttonVariants } from "@/components/ui/button";
import { CountUp, SegmentedBar } from "@/components/ui/motion-primitives";
import { DISHES } from "@/lib/food";
import { cn } from "@/lib/utils";

const PLATE = ["rajma", "rice", "curd"].map((id) => DISHES.find((d) => d.id === id)!);

/** Cards sit side by side over the waves on wide screens, and stack below 900px. */
function HeroCard({
  className,
  delay,
  children,
}: {
  className: string;
  /** Seconds into the drift, so the cards move out of step. */
  delay: number;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn("w-full max-w-sm bento:absolute bento:max-w-none bento:animate-drift", className)}
      style={{ animationDelay: `${-delay}s` }}
    >
      <div className="card bg-[var(--solid)] p-5 text-left shadow-[0_30px_60px_-35px_rgba(15,23,32,0.45)] sm:p-6">{children}</div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="px-3 pt-4 sm:px-5">
      <div className="surface-sky relative mx-auto max-w-[1240px] overflow-hidden rounded-[32px] px-5 pt-14 pb-10 text-center sm:rounded-[40px] bento:min-h-[860px] bento:pt-20">
        <svg
          aria-hidden
          viewBox="0 0 1240 320"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 hidden h-80 w-full text-white opacity-60 dark:opacity-20 bento:block"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M0 190C150 90 270 90 420 180S700 290 860 190 1110 70 1240 150" />
          <path d="M0 250C170 170 300 160 450 230S740 330 900 240 1130 140 1240 210" />
        </svg>

        <div className="relative">
          <p className="pill pill-glass">Free AI fitness coach · no paywall</p>
          <h1 className="mt-7 text-[clamp(2.4rem,11.6vw,2.875rem)] leading-[1.04] sm:text-[46px] bento:text-[72px]">
            Train smarter on mess food.
            <br />
            Pay nothing. Ever.
          </h1>
          <p className="mx-auto mt-6 max-w-[56ch] text-lg text-muted">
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
          className="mt-12 flex flex-col items-center gap-4 bento:mt-0 bento:block"
        >
          <HeroCard delay={0} className="bento:bottom-24 bento:left-[4%] bento:w-[29%]">
            <p className="text-muted">Protein today</p>
            <p className="big mt-3 text-5xl">
              <CountUp value={96} />
              <span className="text-2xl text-muted"> / 120 g</span>
            </p>
            <SegmentedBar value={96} max={120} label="Sample protein" className="mt-5" />
          </HeroCard>

          <HeroCard delay={2.7} className="bento:bottom-12 bento:left-[36%] bento:w-[28%]">
            <p className="text-muted">Rest timer</p>
            <p className="big mt-3 text-7xl">0:45</p>
            <p className="pill pill-lime mt-5">3 more reps, bhai</p>
          </HeroCard>

          <HeroCard delay={5.3} className="bento:right-[4%] bento:bottom-28 bento:w-[29%]">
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
