import Link from "next/link";
import { Volume2 } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { SegmentedBar } from "@/components/ui/motion-primitives";
import { DISHES } from "@/lib/food";

const PLATE = ["rajma", "rice", "curd", "egg-boiled"].map(
  (id) => DISHES.find((d) => d.id === id)!
);
const PLATE_TOTAL = PLATE.reduce((sum, d) => sum + d.protein, 0);

/** Rise and bob run on separate elements, so the two animations never fight. */
function Floating({
  delay,
  className,
  children,
}: {
  /** Seconds. Also shifts the bob so the cards drift out of step. */
  delay: number;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`animate-rise ${className}`} style={{ animationDelay: `${delay}s` }}>
      <div className="animate-bob" style={{ animationDelay: `${delay * -12}s` }}>
        {children}
      </div>
    </div>
  );
}

function FreeSticker() {
  return (
    <div className="relative size-28 sm:size-32">
      <svg viewBox="0 0 120 120" className="size-full animate-sticker" aria-hidden>
        <circle cx="60" cy="60" r="58" fill="#111" stroke="#F1F1EA" strokeWidth="2" />
        <path id="sticker-ring" d="M60 60 m-43 0 a43 43 0 1 1 86 0 a43 43 0 1 1 -86 0" fill="none" />
        <text fill="#F1F1EA" className="font-mono" fontSize="12.5" fontWeight="700">
          <textPath href="#sticker-ring" textLength="262">
            FREE FOR LIFE / FREE FOR LIFE /
          </textPath>
        </text>
      </svg>
      <span className="absolute inset-0 grid place-items-center font-display text-3xl text-[#F1F1EA]">
        ₹0
      </span>
    </div>
  );
}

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
        <Floating delay={0.1} className="absolute top-0 left-0 w-[74%] [rotate:-3deg]">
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
        </Floating>

        <Floating delay={0.25} className="absolute top-[300px] right-0 z-10 w-[64%] [rotate:2deg]">
          <div className="card-hard surface-volt p-5">
            <p className="label-mono flex items-center gap-2">
              <Volume2 className="size-4" aria-hidden /> Set 2 of 3
            </p>
            <p className="num mt-2 text-6xl leading-none font-bold">0:45</p>
            <p className="mt-4 rounded-tile bg-[#111] px-4 py-3 font-bold text-[#F1F1EA]">
              3 more reps, bhai.
            </p>
          </div>
        </Floating>

        <Floating delay={0.4} className="absolute bottom-0 left-[3%] w-[62%] [rotate:-2deg]">
          <div className="card-hard p-5">
            <p className="label-mono text-muted">Food budget</p>
            <p className="num mt-2 mb-3 text-xl font-bold">₹640 / ₹1,500</p>
            <SegmentedBar value={640} max={1500} segments={10} label="Sample budget" />
          </div>
        </Floating>

        <div className="absolute -top-5 right-0 z-20 sm:right-2">
          <FreeSticker />
        </div>
      </div>
    </section>
  );
}
