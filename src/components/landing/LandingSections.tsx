import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Dumbbell,
  Sparkles,
  Utensils,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    icon: Dumbbell,
    title: "Personalized Workouts",
    description:
      "Structured weekly splits tailored to your training experience, schedule, and any physical limitations.",
    href: "/register",
    span: "md:col-span-2",
  },
  {
    icon: Utensils,
    title: "Nutrition Tracking",
    description:
      "Log daily calories, protein, carbs, and fats alongside practical meal plans built around your kitchen setup.",
    href: "/register",
    span: "md:col-span-1",
  },
  {
    icon: BarChart3,
    title: "Progress Monitoring",
    description:
      "Track bodyweight trends, body measurements, workout volume, and recovery readiness over time.",
    href: "/register",
    span: "md:col-span-1",
  },
  {
    icon: Sparkles,
    title: "AI Fitness Assistance",
    description:
      "Ask contextual questions about training adjustments, plateaus, nutrition, and recovery without leaving your workspace.",
    href: "/register",
    span: "md:col-span-2",
  },
];

const programs = [
  {
    name: "Strength Training",
    difficulty: "Intermediate",
    duration: "4–8 Weeks",
    description:
      "Progressive compound barbell and dumbbell progressions focused on measurable force output.",
    image: "/images/workout.png",
  },
  {
    name: "Fat Loss",
    difficulty: "All Levels",
    duration: "6 Weeks",
    description:
      "High-efficiency metabolic resistance circuits paired with sustainable caloric targets.",
    image: "/images/body.png",
  },
  {
    name: "Muscle Building",
    difficulty: "Intermediate",
    duration: "8 Weeks",
    description:
      "Volume-calibrated hypertrophy splits targeting balanced upper and lower body development.",
    image: "/images/workout.png",
  },
  {
    name: "Endurance",
    difficulty: "Beginner–Int.",
    duration: "6 Weeks",
    description:
      "Structured aerobic capacity and work-rate conditioning for sustained energy.",
    image: "/images/recovery.png",
  },
  {
    name: "Mobility",
    difficulty: "All Levels",
    duration: "4 Weeks",
    description:
      "Joint-friendly range-of-motion sequences and active recovery protocols.",
    image: "/images/recovery.png",
  },
  {
    name: "Beginner Fitness",
    difficulty: "Beginner",
    duration: "4 Weeks",
    description:
      "Foundational movement patterns and habit-first scheduling to build lasting consistency.",
    image: "/images/diet.png",
  },
];

export function LandingSections() {
  return (
    <main className="flex-1">
      {/* Section 2 — Hero */}
      <section className="bg-white pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#858585]">
            YOUR PERSONAL FITNESS COMPANION
          </p>
          <h1 className="font-heading text-4xl font-semibold tracking-tight text-[#171717] sm:text-5xl md:text-[54px] md:leading-[1.1]">
            Build better habits. Become stronger.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#555555] sm:text-lg">
            One place to manage your workouts, nutrition and fitness journey.
            Make progress at your own pace.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/register">
              <Button size="lg">
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/#features">
              <Button variant="outline" size="lg">
                Explore Features
              </Button>
            </Link>
          </div>
        </div>

        {/* Restrained product visual below hero */}
        <div className="mx-auto mt-14 max-w-5xl px-4 sm:px-6">
          <div className="overflow-hidden rounded-2xl border border-[#E8E8E5] bg-[#F5F5F3] p-2 sm:p-3">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              <div className="relative h-56 overflow-hidden rounded-xl bg-white md:col-span-2 md:h-72">
                <Image
                  src="/images/workout.png"
                  alt="FitFusion structured strength training"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="flex flex-col justify-between rounded-xl border border-[#E8E8E5] bg-white p-5">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#858585]">
                      Today&apos;s Focus
                    </span>
                    <span className="inline-flex h-2 w-2 rounded-full bg-[#29C77A]" />
                  </div>
                  <p className="mt-3 font-heading text-lg font-semibold text-[#171717]">
                    Upper Body Hypertrophy
                  </p>
                  <p className="mt-1 text-xs text-[#555555]">
                    45 min · 5 exercises · Progressive overload
                  </p>
                </div>
                <div className="mt-6 space-y-2 border-t border-[#E8E8E5] pt-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#555555]">Weekly target</span>
                    <span className="font-medium tabular-nums text-[#171717]">
                      3 / 4 sessions
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F0F1EE]">
                    <div className="h-full w-3/4 rounded-full bg-[#C9F45B]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 — Introduction */}
      <section className="border-t border-[#E8E8E5] bg-[#F5F5F3] py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div className="max-w-lg space-y-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#858585]">
              Built for consistency
            </p>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#171717] sm:text-4xl">
              Fitness that fits your life.
            </h2>
            <p className="text-sm leading-relaxed text-[#555555] sm:text-base">
              Most fitness tools overwhelm you with noisy charts and rigid
              schedules. FitFusion brings your training plan, daily nutrition,
              body metrics, and recovery check-ins into one calm workspace—so
              you always know what matters today.
            </p>
            <div className="pt-2">
              <Link href="/programs">
                <Button variant="outline">
                  Explore Programs
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative h-72 overflow-hidden rounded-2xl border border-[#E8E8E5] bg-white sm:h-96">
            <Image
              src="/images/body.png"
              alt="Balanced fitness training"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Section 4 — What you can do with FitFusion */}
      <section id="features" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#858585]">
              Capabilities
            </p>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#171717]">
              What you can do with FitFusion
            </h2>
            <p className="text-sm leading-relaxed text-[#555555] sm:text-base">
              Everything required to plan, execute, and refine your training
              without clutter.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className={`flex flex-col justify-between rounded-xl border border-[#E8E8E5] bg-white p-6 transition-colors hover:border-[#171717]/30 ${feature.span}`}
                >
                  <div>
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8E8E5] bg-[#F5F5F3] text-[#171717]">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <h3 className="mt-5 font-heading text-lg font-semibold text-[#171717]">
                      {feature.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-[#555555]">
                      {feature.description}
                    </p>
                  </div>
                  <div className="mt-6">
                    <Link
                      href={feature.href}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#171717] hover:underline"
                    >
                      Get started
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 5 — Training Programs */}
      <section
        id="programs"
        className="border-t border-[#E8E8E5] bg-[#F5F5F3] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#858585]">
                Training Programs
              </p>
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#171717]">
                Structured plans for every goal
              </h2>
            </div>
            <Link href="/programs">
              <Button variant="outline" size="sm">
                View all programs
              </Button>
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {programs.map((program) => (
              <div
                key={program.name}
                className="flex flex-col overflow-hidden rounded-xl border border-[#E8E8E5] bg-white"
              >
                <div className="relative aspect-[16/10] w-full bg-[#F0F1EE]">
                  <Image
                    src={program.image}
                    alt={program.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="secondary">{program.difficulty}</Badge>
                      <span className="text-xs text-[#858585]">
                        {program.duration}
                      </span>
                    </div>
                    <h3 className="mt-3 font-heading text-base font-semibold text-[#171717]">
                      {program.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#555555]">
                      {program.description}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-[#E8E8E5] pt-4">
                    <Link
                      href="/register"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#171717] hover:underline"
                    >
                      View Program
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6 — Nutrition */}
      <section id="nutrition" className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div className="max-w-lg space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#858585]">
              Nutrition
            </p>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#171717]">
              Your nutrition, made easier.
            </h2>
            <p className="text-sm leading-relaxed text-[#555555] sm:text-base">
              Keep track of your daily nutrition, understand your macros and
              build better eating habits—without turning meals into a
              complicated spreadsheet.
            </p>
            <ul className="space-y-2.5 pt-2 text-sm text-[#555555]">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#29C77A]" />
                Daily calorie and macro targets
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#29C77A]" />
                AI-tailored meal plans for your dietary preferences
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#29C77A]" />
                Simple food history and daily logging
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E8E8E5] bg-[#F5F5F3] p-5">
            <div className="rounded-xl border border-[#E8E8E5] bg-white p-5">
              <div className="flex items-center justify-between border-b border-[#E8E8E5] pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#858585]">
                    Daily Target
                  </p>
                  <p className="mt-1 font-heading text-2xl font-bold tabular-nums text-[#171717]">
                    2,200 kcal
                  </p>
                </div>
                <Badge variant="accent">On Track</Badge>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3">
                <div className="rounded-lg bg-[#F5F5F3] p-3">
                  <p className="text-[11px] text-[#858585]">Protein</p>
                  <p className="mt-1 font-heading text-base font-semibold tabular-nums text-[#171717]">
                    150g
                  </p>
                </div>
                <div className="rounded-lg bg-[#F5F5F3] p-3">
                  <p className="text-[11px] text-[#858585]">Carbohydrates</p>
                  <p className="mt-1 font-heading text-base font-semibold tabular-nums text-[#171717]">
                    240g
                  </p>
                </div>
                <div className="rounded-lg bg-[#F5F5F3] p-3">
                  <p className="text-[11px] text-[#858585]">Fat</p>
                  <p className="mt-1 font-heading text-base font-semibold tabular-nums text-[#171717]">
                    68g
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7 — Progress Tracking */}
      <section
        id="progress"
        className="border-t border-[#E8E8E5] bg-[#F5F5F3] py-20 sm:py-28"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div className="order-2 rounded-2xl border border-[#E8E8E5] bg-white p-6 lg:order-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#858585]">
                  Progress Overview
                </p>
                <p className="mt-1 font-heading text-lg font-semibold text-[#171717]">
                  Weekly Consistency & Weight
                </p>
              </div>
              <Activity className="h-5 w-5 text-[#171717]" />
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: "Weight", value: "74.2 kg" },
                { label: "Workouts", value: "4 / wk" },
                { label: "Streak", value: "12 days" },
                { label: "Recovery", value: "86 / 100" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-[#E8E8E5] bg-[#F5F5F3]/60 p-3"
                >
                  <p className="text-[11px] text-[#858585]">{stat.label}</p>
                  <p className="mt-1 font-heading text-sm font-semibold tabular-nums text-[#171717]">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex h-24 items-end gap-2 border-t border-[#E8E8E5] pt-4">
              {[42, 65, 55, 80, 72, 90, 84].map((height, i) => (
                <div
                  key={i}
                  className="flex flex-1 flex-col items-center gap-1.5"
                >
                  <div
                    className={`w-full rounded-sm ${
                      i === 5 ? "bg-[#C9F45B]" : "bg-[#171717]"
                    }`}
                    style={{ height: `${height}%` }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 max-w-lg space-y-4 lg:order-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#858585]">
              Progress Tracking
            </p>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#171717]">
              See what is actually working.
            </h2>
            <p className="text-sm leading-relaxed text-[#555555] sm:text-base">
              Monitor weight history, body measurements, workout consistency,
              and recovery scores in one clear view so you can adjust before
              hitting a plateau.
            </p>
          </div>
        </div>
      </section>

      {/* Section 8 — AI Fitness Assistance */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div className="max-w-lg space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#858585]">
              AI Fitness Assistance
            </p>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#171717]">
              Smarter guidance for your fitness journey.
            </h2>
            <p className="text-sm leading-relaxed text-[#555555] sm:text-base">
              Powered by your real profile, workout logs, and recovery metrics,
              FitFusion AI gives practical answers when you need them.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-[#555555]">
              <div className="rounded-lg border border-[#E8E8E5] p-3">
                Workout recommendations
              </div>
              <div className="rounded-lg border border-[#E8E8E5] p-3">
                Nutrition questions
              </div>
              <div className="rounded-lg border border-[#E8E8E5] p-3">
                Fitness goal planning
              </div>
              <div className="rounded-lg border border-[#E8E8E5] p-3">
                Contextual guidance
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E8E8E5] bg-[#F5F5F3] p-5">
            <div className="space-y-3 rounded-xl border border-[#E8E8E5] bg-white p-5">
              <div className="flex justify-end">
                <div className="max-w-[80%] rounded-xl bg-[#171717] px-4 py-2.5 text-xs text-white">
                  My lower back feels tight after yesterday&apos;s session. How
                  should I adjust today?
                </div>
              </div>
              <div className="flex justify-start">
                <div className="max-w-[85%] rounded-xl border border-[#E8E8E5] bg-[#F5F5F3] px-4 py-3 text-xs leading-relaxed text-[#171717]">
                  Swap heavy barbell rows for chest-supported dumbbell rows
                  today and add 10 minutes of hip-flexor mobility before your
                  working sets.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 10 — Closing CTA */}
      <section className="border-t border-[#E8E8E5] bg-[#F5F5F3] py-20 sm:py-24">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#171717] sm:text-4xl">
            Your next step starts here.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#555555] sm:text-base">
            Build consistency, understand your progress and keep moving forward.
          </p>
          <div className="mt-7">
            <Link href="/register">
              <Button size="lg">
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
