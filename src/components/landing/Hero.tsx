import Link from "next/link";
import { Volume2 } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { SegmentedBar } from "@/components/ui/motion-primitives";
import { DISHES } from "@/lib/food";

const PLATE = ["rajma", "rice", "curd", "egg-boiled"].map(
  (id) => DISHES.find((d) => d.id === id)!
);
const PLATE_TOTAL = PLATE.reduce((sum, d) => sum + d.protein, 0);

export function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-14 px-4 pt-8 pb-20 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pt-12 lg:pb-28">
      <div>
        <p className="label text-muted">AI coach · Hostel · PG · Flat</p>
        <h1 className="mt-5 text-[clamp(3.6rem,16.5vw,7.5rem)] lg:text-[clamp(5.5rem,9.2vw,7.75rem)]">
          <span className="block">Eat mess.</span>
          <span className="mt-2 block">Lift heavy.</span>
          <span className="surface-sky mt-4 inline-block border-[3px] px-4 pt-3 pb-3 [rotate:-2deg]">
            Pay ₹0.
          </span>
        </h1>
        <p className="mt-8 max-w-[46ch] text-lg font-medium text-muted">
          A free AI coach that turns your mess menu into a protein plan, counts
          your reps out loud and knows your budget.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/register" className={buttonVariants()}>
            Start free →
          </Link>
          <Link href="#how" className={buttonVariants({ variant: "outline" })}>
            See how it works
          </Link>
        </div>
      </div>

      <div
        role="img"
        aria-label={`Sample screens: a mess plate adding up to ${PLATE_TOTAL} grams of protein, a voice timer at 45 seconds and a monthly food budget.`}
        className="relative mx-auto h-[620px] w-full max-w-[500px]"
      >
        <div className="absolute top-0 left-0 w-[74%] [rotate:-3deg]">
          <div className="card p-5">
            <div className="flex items-baseline justify-between">
              <p className="label">Mess ticket</p>
              <p className="label text-muted">Dinner</p>
            </div>
            <div className="my-4 border-t border-line" />
            <ul className="space-y-2.5">
              {PLATE.map((dish) => (
                <li key={dish.id} className="flex justify-between gap-3 font-semibold">
                  {dish.name}
                  <span className="num">{dish.protein}g</span>
                </li>
              ))}
            </ul>
            <div className="my-4 border-t border-line" />
            <p className="flex items-end justify-between">
              <span className="label pb-1">Protein</span>
              <span className=" text-5xl leading-none">{PLATE_TOTAL}g</span>
            </p>
          </div>
        </div>

        <div className="absolute top-[300px] right-0 z-10 w-[64%] [rotate:2deg]">
          <div className="card surface-sky p-5">
            <p className="label flex items-center gap-2">
              <Volume2 className="size-4" aria-hidden /> Set 2 of 3
            </p>
            <p className="num mt-2 text-6xl leading-none font-semibold">0:45</p>
            <p className="mt-4 rounded-tile bg-night px-4 py-3 font-semibold text-white">
              3 more reps, bhai.
            </p>
          </div>
        </div>

        <div className="absolute bottom-0 left-[3%] w-[62%] [rotate:-2deg]">
          <div className="card p-5">
            <p className="label text-muted">Food budget</p>
            <p className="num mt-2 mb-3 text-xl font-semibold">₹640 / ₹1,500</p>
            <SegmentedBar value={640} max={1500} segments={10} label="Sample budget" />
          </div>
        </div>
      </div>
    </section>
  );
}
