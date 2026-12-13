import Link from "next/link";
import {
  Activity,
  Camera,
  Dumbbell,
  IndianRupee,
  MessageCircle,
  Mic,
  TrendingUp,
  Utensils,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Rise } from "@/components/ui/motion-primitives";
import { menuScanEnabled } from "@/lib/features";
import { DISHES, cheapestAddOn, rankSources } from "@/lib/food";
import { cn } from "@/lib/utils";

const LUNCH = ["dal-tadka", "roti", "jeera-aloo", "curd"].map(
  (id) => DISHES.find((d) => d.id === id)!
);
const ADD_ON = cheapestAddOn(25, { preference: "veg" })!;
const LUNCH_TOTAL = LUNCH.reduce((sum, d) => sum + d.protein, 0);
const CHEAPEST = rankSources().slice(0, 3);

const heading = "text-5xl sm:text-6xl lg:text-7xl";

export function Features() {
  const small = [
    {
      icon: MessageCircle,
      title: "AI coach",
      text: "Ask in English or Hinglish. It answers from your own workouts, meals and recovery.",
    },
    {
      icon: Dumbbell,
      title: "Smart splits",
      text: "Push Pull Legs, Upper Lower, Full Body or 5 x 5, built around what your gym has.",
    },
    {
      icon: Activity,
      title: "Recovery check-in",
      text: "Four quick taps tell you to go, take it easy or rest.",
    },
    {
      icon: TrendingUp,
      title: "Plateau alerts",
      text: "Stuck for two weeks? You get one clear thing to change.",
    },
  ];

  return (
    <section id="features" className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
      <h2 className={heading}>Made for mess food and basic gyms</h2>
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        <Rise className="md:col-span-2 md:row-span-2">
          <Card as="article" tone="volt" className="flex h-full flex-col sm:p-8">
            <div className="flex items-center gap-3">
              <Utensils className="size-7" aria-hidden />
              <h3 className="text-4xl sm:text-5xl">Mess meal builder</h3>
            </div>
            <p className="mt-4 max-w-[44ch] text-lg font-medium">
              Pick what the mess served. We add up the protein and find the
              cheapest thing that fills the gap.
            </p>
            <ul className="mt-auto grid grid-cols-2 gap-3 pt-8" aria-label="Sample plate">
              {LUNCH.map((dish) => (
                <li key={dish.id} className="tile p-3.5">
                  <p className="font-bold">{dish.name}</p>
                  <p className="num mt-1 text-sm">{dish.protein}g protein</p>
                </li>
              ))}
              <li className="col-span-2 flex items-center justify-between gap-3 rounded-tile bg-[#111] p-4 text-[#F1F1EA]">
                <span className="font-bold">
                  + {ADD_ON.source.name}, {ADD_ON.source.serving}
                </span>
                <span className="num font-bold whitespace-nowrap">
                  {LUNCH_TOTAL}g → {LUNCH_TOTAL + ADD_ON.protein}g for ₹{ADD_ON.cost}
                </span>
              </li>
            </ul>
          </Card>
        </Rise>

        <Rise index={1} className="md:col-span-2">
          <Card as="article" className="flex h-full flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <Mic className="size-7" aria-hidden />
              <h3 className="mt-4 text-3xl">Voice rep timer</h3>
              <p className="mt-3 max-w-[36ch] text-muted">
                A real voice counts your reps and rest, so your phone can stay on
                the floor. It runs on your phone and works offline after the
                first download.
              </p>
            </div>
            <p aria-hidden className="num text-6xl font-bold sm:text-7xl">
              0:45
            </p>
          </Card>
        </Rise>

        <Rise index={2}>
          <Card as="article" className="h-full">
            <IndianRupee className="size-7" aria-hidden />
            <h3 className="mt-4 text-3xl">Budget protein</h3>
            <p className="mt-3 text-muted">Cheapest protein first, at prices you set.</p>
            <ol className="mt-4 space-y-2">
              {CHEAPEST.map((source) => (
                <li key={source.id} className="flex justify-between gap-2 text-sm font-bold">
                  {source.name}
                  <span className="num">₹{source.costPerGram.toFixed(2)}/g</span>
                </li>
              ))}
            </ol>
          </Card>
        </Rise>

        {small.map(({ icon: Icon, title, text }, i) => (
          <Rise key={title} index={i % 4}>
            <Card as="article" className="h-full">
              <Icon className="size-7" aria-hidden />
              <h3 className="mt-4 text-3xl">{title}</h3>
              <p className="mt-3 text-muted">{text}</p>
            </Card>
          </Rise>
        ))}

        {!menuScanEnabled && (
          <Rise index={3}>
            <Card as="article" tone="dashed" className="h-full">
              <div className="flex items-start justify-between gap-2">
                <Camera className="size-7" aria-hidden />
                <Badge variant="volt">Coming soon</Badge>
              </div>
              <h3 className="mt-4 text-3xl">Menu photo scan</h3>
              <p className="mt-3 text-muted">
                Click a photo of the mess menu and skip the typing.
              </p>
            </Card>
          </Rise>
        )}
      </div>
    </section>
  );
}

const STEPS = [
  {
    title: "Tell us your setup",
    text: "Your goal, your gym's equipment, what you eat and how much you can spend.",
  },
  {
    title: "Get your plan",
    text: "A workout split that fits your gym and a protein plan that starts from the mess menu.",
  },
  {
    title: "Train with your coach",
    text: "Press start and listen. Log your sets, ask questions, see yourself improve.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
      <h2 className={heading}>How it works</h2>
      <ol className="mt-12 grid gap-5 md:grid-cols-3">
        {STEPS.map((step, i) => (
          <li key={step.title}>
            <Rise index={i} className="h-full">
              <Card tone={i === STEPS.length - 1 ? "volt" : "card"} className="h-full sm:p-8">
                <p aria-hidden className="text-stroke font-display text-8xl leading-none sm:text-9xl">
                  0{i + 1}
                </p>
                <h3 className="mt-8 text-3xl">{step.title}</h3>
                <p className={cn("mt-3", i < STEPS.length - 1 && "text-muted")}>{step.text}</p>
              </Card>
            </Rise>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function WhyFree() {
  return (
    <section id="free" className="band-black mt-12 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-[clamp(4rem,15vw,11rem)]">
          ₹0. <span className="text-volt">Forever.</span>
        </h2>
        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-[52ch] text-lg font-medium text-muted">
            The voice and other heavy work run on your phone, not on our servers.
            That keeps our costs tiny, so there is nothing to sell you. No plans,
            no ads, no card.
          </p>
          <Link href="/register" className={buttonVariants({ size: "lg", className: "shrink-0" })}>
            Start free →
          </Link>
        </div>
      </div>
    </section>
  );
}
