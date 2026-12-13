import Link from "next/link";
import { Camera, Mic, Utensils, Wallet } from "lucide-react";
import { FaqList } from "@/components/landing/Faq";
import { VoiceToggle } from "@/components/landing/VoiceToggle";
import { Badge } from "@/components/ui/badge";
import { ArrowDot, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CountUp, Rise } from "@/components/ui/motion-primitives";
import { menuScanEnabled } from "@/lib/features";
import { DIETS, DISHES, rankSources } from "@/lib/food";
import { SPLITS } from "@/lib/splits";
import { cn } from "@/lib/utils";

const wrap = "mx-auto w-full max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24";
const heading = "text-[34px] sm:text-[46px]";

export function Why() {
  return (
    <section className={cn(wrap, "grid gap-6 bento:grid-cols-[1fr_2.4fr]")}>
      <p>
        <Badge className="bg-card">Why FitFusion</Badge>
      </p>
      <Rise>
        <h2 className="text-[26px] leading-[1.25] sm:text-[32px]">
          Most fitness apps assume you cook your own food.{" "}
          <span className="text-muted">
            We built FitFusion for people who train hard but don&apos;t control
            the kitchen: mess food, tight budgets and basic gyms.
          </span>
        </h2>
      </Rise>
    </section>
  );
}

const MENU = ["Dal tadka", "Roti", "Jeera aloo", "Curd"].map((name) => DISHES.find((d) => d.name === name)!);
const PRICED = rankSources().filter((s) => ["soya", "eggs", "paneer"].includes(s.id));
const PRICIEST = Math.max(...PRICED.map((s) => s.costPerGram));

export function Features() {
  return (
    <section id="features" aria-label="Features" className="mx-auto grid w-full max-w-[1240px] gap-5 px-5 sm:grid-cols-2 sm:px-8 wide:grid-cols-3">
      <Rise>
        <Card as="article" tone="night" className="flex h-full min-h-[420px] flex-col">
          <Mic className="size-7" aria-hidden />
          <h3 className="mt-6 text-[28px]">Voice rep timer</h3>
          <p className="mt-3 text-muted">
            A real voice counts your reps and your rest, so the phone can stay on
            the floor.
          </p>
          <VoiceToggle />
        </Card>
      </Rise>
      <Rise index={1}>
        <Card as="article" tone="sky" className="flex h-full min-h-[420px] flex-col">
          <Utensils className="size-7" aria-hidden />
          <h3 className="mt-6 text-[28px]">Mess meal builder: Type today&apos;s menu. Get your plate.</h3>
          <ul aria-label="Sample plate" className="mt-auto flex flex-wrap gap-2 pt-10">
            {MENU.map((dish) => (
              <li key={dish.id} className="pill pill-glass">
                {dish.name} · {dish.protein} g
              </li>
            ))}
            <li className="pill pill-lime">+ 2 boiled eggs · 12 g</li>
          </ul>
        </Card>
      </Rise>
      <Rise index={2}>
        <Card as="article" className="flex h-full min-h-[420px] flex-col">
          <Wallet className="size-7" aria-hidden />
          <p className="big mt-6 text-7xl">₹0</p>
          <h3 className="mt-4 text-[28px]">Budget protein planner</h3>
          <p className="mt-2 text-muted">Cheapest protein first, at prices you can change.</p>
          <ul className="mt-auto space-y-4 pt-8">
            {PRICED.map((source) => (
              <li key={source.id}>
                <p className="num flex justify-between gap-3">
                  {source.name} <span className="text-muted">₹{source.costPerGram.toFixed(1)}/g</span>
                </p>
                <div aria-hidden className="mt-2 h-2.5 rounded-full bg-line">
                  <div
                    className="h-full rounded-full bg-olive"
                    style={{ width: `${(source.costPerGram / PRICIEST) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </Rise>
    </section>
  );
}

const PLAN_ROWS = [
  ["Split", "Push · Pull · Legs"],
  ["Protein", "120 g / day"],
  ["Add-on budget", "₹45 / day"],
];

export function HowItWorks() {
  const number = "big text-6xl";
  const title = "mt-5 text-2xl";
  return (
    <section id="how" className={wrap}>
      <p>
        <Badge className="bg-card">How it works</Badge>
      </p>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-5">
        <h2 className={cn(heading, "max-w-[15ch]")}>From mess menu to plan in three steps.</h2>
        <p className="max-w-[34ch] text-muted">It takes a few minutes once. After that, just show up and train.</p>
      </div>
      <ol className="mt-10 grid gap-5 sm:grid-cols-2 wide:grid-cols-3">
        <li className="min-w-0">
          <Rise className="h-full">
            <Card className="flex h-full flex-col">
              <p aria-hidden className={number}>01</p>
              <h3 className={title}>Tell us your setup</h3>
              <p className="mt-2 text-muted">Where you live, what you eat, what your gym has and what you can spend.</p>
              <ul aria-label="Example answers" className="mt-auto flex flex-wrap gap-2 pt-8">
                {["Hostel", "PG", "Home", "Eggetarian", "Basic gym", "₹3,000 / month"].map((answer) => (
                  <li key={answer} className="pill">{answer}</li>
                ))}
              </ul>
            </Card>
          </Rise>
        </li>
        <li className="min-w-0">
          <Rise index={1} className="h-full">
            <Card tone="sky" className="flex h-full flex-col">
              <p aria-hidden className={number}>02</p>
              <h3 className={title}>Get your plan</h3>
              <p className="mt-2 text-muted">A split your gym can handle and a protein target that starts from the mess.</p>
              <dl aria-label="Example plan" className="mt-auto space-y-2 pt-8">
                {PLAN_ROWS.map(([label, value]) => (
                  <div key={label} className="tile flex flex-wrap justify-between gap-x-3 px-4 py-3">
                    <dt className="text-muted">{label}</dt>
                    <dd className="num">{value}</dd>
                  </div>
                ))}
              </dl>
            </Card>
          </Rise>
        </li>
        <li className="min-w-0">
          <Rise index={2} className="h-full">
            <Card className="flex h-full flex-col">
              <p aria-hidden className={number}>03</p>
              <h3 className={title}>Train with your coach</h3>
              <p className="mt-2 text-muted">Press start and listen. It counts, you lift, and every set is saved.</p>
              <div className="mt-auto pt-8">
                <div className="tile flex items-center justify-between gap-3 p-5">
                  <p className="big text-5xl">0:45</p>
                  <Badge variant="lime">Voice on</Badge>
                </div>
              </div>
            </Card>
          </Rise>
        </li>
      </ol>
    </section>
  );
}

export function FreeStats() {
  const stats = [
    { value: 0, prefix: "₹", label: "per month" },
    { value: DIETS.length, label: "diet types" },
    { value: SPLITS.length, label: "split styles" },
    { value: 2, label: "languages, English and Hinglish" },
  ];
  return (
    <section className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
      <h2 className={heading}>What you get, for free</h2>
      <dl className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 bento:grid-cols-2 wide:grid-cols-4">
        {stats.map(({ value, prefix, label }) => (
          <div key={label} className="flex flex-col-reverse justify-end border-t border-line pt-6">
            <dt className="mt-3 text-muted">{label}</dt>
            <dd className="big text-7xl sm:text-[88px]">
              {prefix}
              <CountUp value={value} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

const CHECK_IN = [
  { letter: "G", label: "Go", on: true },
  { letter: "E", label: "Easy", on: false },
  { letter: "R", label: "Rest", on: false },
];

export function CoachPreview() {
  return (
    <section id="coach" className={cn(wrap, "grid items-center gap-10 bento:grid-cols-2")}>
      <div>
        <Badge className="bg-card">AI coach</Badge>
        <h2 className={cn(heading, "mt-6 max-w-[14ch]")}>A coach that reads your logs and speaks your language.</h2>
        <p className="mt-5 max-w-[44ch] text-muted">
          Ask in English or Hinglish. It answers from your own workouts, meals and
          recovery. For pain or an injury it sends you to a doctor.
        </p>
        <Link href="/ai-coach" className={buttonVariants({ className: "mt-8 pr-2" })}>
          Try the coach <ArrowDot up />
        </Link>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Rise className="sm:col-span-2">
          <Card as="article" aria-label="Example chat" className="space-y-3">
            <p className="ml-auto w-fit max-w-[85%] rounded-[22px] rounded-br-md bg-ink px-4.5 py-3 text-bg">
              Aaj mess mein sirf dal chawal hai, protein kaise pura karun?
            </p>
            <p className="w-fit max-w-[85%] rounded-[22px] rounded-bl-md bg-chip px-4.5 py-3">
              Dal ki do katori lo, aur 50 g soya chunks garam paani mein bhigo do.
              Bas ₹10 mein 26 g protein aur.
            </p>
          </Card>
        </Rise>
        <Rise index={1}>
          <Card as="article" className="h-full">
            <h3 className="text-xl">Recovery check-in</h3>
            <p className="mt-2 text-muted">Four taps, one clear answer.</p>
            <ul className="mt-6 flex gap-4">
              {CHECK_IN.map(({ letter, label, on }) => (
                <li key={letter} className="text-center text-sm text-muted">
                  <span
                    aria-hidden
                    className={cn(
                      "mb-2 grid size-13 place-items-center rounded-full text-lg",
                      on ? "bg-lime text-night" : "bg-chip text-ink"
                    )}
                  >
                    {letter}
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </Card>
        </Rise>
        {!menuScanEnabled && (
          <Rise index={2}>
            <Card as="article" tone="dashed" className="flex h-full flex-col items-start">
              <Camera className="size-7" aria-hidden />
              <h3 className="mt-5 text-xl">Menu photo scan</h3>
              <p className="mt-2 mb-5 text-muted">Click the mess menu, skip the typing.</p>
              <Badge variant="lime" className="mt-auto">Coming soon</Badge>
            </Card>
          </Rise>
        )}
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="mx-auto grid w-full max-w-[1240px] gap-10 px-5 sm:px-8 bento:grid-cols-[1fr_1.5fr]">
      <div>
        <h2 className={heading}>Questions, answered.</h2>
        <Link href="/register" className={buttonVariants({ className: "mt-7" })}>
          Start free
        </Link>
      </div>
      <FaqList />
    </section>
  );
}

export function FreeBand() {
  return (
    <section id="free" className="px-3 py-16 sm:px-5 sm:py-24">
      <div className="surface-sky mx-auto max-w-[1240px] rounded-[32px] px-6 py-16 text-center sm:rounded-[40px] sm:py-24">
        <h2 className="text-[40px] sm:text-[60px]">Free for everyone. Really.</h2>
        <p className="mx-auto mt-5 max-w-[52ch] text-lg text-muted">
          The voice and other heavy work run on your phone, not on our servers.
          That keeps it cheap for us and free for you.
        </p>
        <Link href="/register" className={buttonVariants({ className: "mt-8 pr-2" })}>
          Start free <ArrowDot />
        </Link>
      </div>
    </section>
  );
}
