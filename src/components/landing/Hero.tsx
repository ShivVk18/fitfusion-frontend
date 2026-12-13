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
        <p className="label-mono text-muted">AI coach · Hostel · PG · Flat</p>
        <h1 className="mt-5 text-[clamp(3.6rem,16.5vw,7.5rem)] lg:text-[clamp(5.5rem,9.2vw,7.75rem)]">
          <span className="block">Eat mess.</span>
          <span className="mt-2 block">Lift heavy.</span>
          <span className="surface-volt mt-4 inline-block border-[3px] border-[#111] px-4 pt-3 pb-3 [rotate:-2deg]">
            Pay ₹0.
          </span>
        </h1>
        <p className="mt-8 max-w-[46ch] text-lg font-medium text-muted">
          A free AI coach that turns your mess menu into a protein plan, counts
          your reps out loud and knows your budget.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/register" className={buttonVariants({ size: "lg" })}>
            Start free →
          </Link>
          <Link href="#how" className={buttonVariants({ size: "lg", variant: "outline" })}>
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
          <div className="card-hard p-5">
            <div className="flex items-baseline justify-between">
              <p className="label-mono">Mess ticket</p>
              <p className="label-mono text-muted">Dinner</p>
            </div>
            <div className="perforation my-4 -mx-5" />
            <ul className="space-y-2.5">
              {PLATE.map((dish) => (
                <li key={dish.id} className="flex justify-between gap-3 font-bold">
                  {dish.name}
                  <span className="num">{dish.protein}g</span>
                </li>
              ))}
            </ul>
            <div className="perforation my-4 -mx-5" />
            <p className="flex items-end justify-between">
              <span className="label-mono pb-1">Protein</span>
              <span className="font-display text-5xl leading-none">{PLATE_TOTAL}g</span>
            </p>
          </div>
        </div>

        <div className="absolute top-[300px] right-0 z-10 w-[64%] [rotate:2deg]">
          <div className="card-hard surface-volt p-5">
            <p className="label-mono flex items-center gap-2">
              <Volume2 className="size-4" aria-hidden /> Set 2 of 3
            </p>
            <p className="num mt-2 text-6xl leading-none font-bold">0:45</p>
            <p className="mt-4 rounded-tile bg-[#111] px-4 py-3 font-bold text-[#F1F1EA]">
              3 more reps, bhai.
            </p>
          </div>
        </div>

        <div className="absolute bottom-0 left-[3%] w-[62%] [rotate:-2deg]">
          <div className="card-hard p-5">
            <p className="label-mono text-muted">Food budget</p>
            <p className="num mt-2 mb-3 text-xl font-bold">₹640 / ₹1,500</p>
            <SegmentedBar value={640} max={1500} segments={10} still label="Sample budget" />
          </div>
        </div>
      </div>
    </section>
  );
}
