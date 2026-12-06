import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { PROGRAMS_CATALOG } from "@/lib/programs-catalog";

const heroGallery = [
  { src: "/images/workout.png", alt: "Strength training", tilt: "-rotate-3 translate-y-2" },
  { src: "/images/body.png", alt: "Conditioning", tilt: "rotate-2 -translate-y-1" },
  { src: "/images/diet.png", alt: "Nutrition prep", tilt: "-rotate-2 translate-y-1" },
  { src: "/images/recovery.png", alt: "Active recovery", tilt: "rotate-3 -translate-y-1" },
  { src: "/images/workout.png", alt: "Progressive overload", tilt: "-rotate-1 translate-y-2" },
];

const whyItems = [
  {
    num: "1.",
    title: "Structured Training",
    desc: "Weekly splits calibrated to your experience level, schedule, and recovery capacity.",
  },
  {
    num: "2.",
    title: "Live Voice & Pose Coach",
    desc: "Hands-free spoken rep cues, rest timers, and optional local camera rep counting.",
  },
  {
    num: "4.",
    title: "Measurable Progression",
    desc: "Automatic personal record tracking and data-backed progressive overload insights.",
  },
  {
    num: "3.",
    title: "Personalized Nutrition",
    desc: "Daily macro targets and practical meal plans tailored to your dietary preferences.",
  },
];

export function LandingSections() {
  return (
    <main className="flex-1 bg-white text-[#171917]">
      {/* Section 1 — Centered Editorial Hero + Angled Photo Strip */}
      <section className="overflow-hidden bg-white pt-16 pb-16 sm:pt-24 sm:pb-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h1 className="font-heading text-4xl font-semibold tracking-tight text-[#171917] sm:text-5xl md:text-[54px] md:leading-[1.1]">
            Make Every Workout Count.
            <br />
            Build Lasting Strength.
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#777A73] sm:text-base">
            Train with purpose, understand your progress and build habits that
            actually last.
          </p>

          {/* Pill CTAs matching reference */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/register"
              className="inline-flex h-11 items-center gap-3 rounded-full bg-[#171917] pl-5 pr-1.5 text-xs font-medium text-white transition-colors hover:bg-[#2b2d2b]"
            >
              <span>Start Your Journey</span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#171917]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
            <Link
              href="/#features"
              className="inline-flex h-11 items-center rounded-full border border-[#E8E9E3] bg-white px-6 text-xs font-medium text-[#171917] transition-colors hover:bg-[#F7F7F3]"
            >
              Explore Features
            </Link>
          </div>
        </div>

        {/* Angled 5-Card Photo Strip */}
        <div className="mx-auto mt-14 max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {heroGallery.map((item, idx) => (
              <div
                key={idx}
                className={`relative aspect-[4/4.4] overflow-hidden rounded-2xl border border-[#E8E9E3] bg-[#F7F7F3] shadow-sm transition-transform duration-300 hover:rotate-0 ${item.tilt} ${
                  idx === 4 ? "hidden lg:block" : idx >= 2 ? "hidden sm:block" : ""
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover"
                  priority={idx < 3}
                />
              </div>
            ))}
          </div>
          <p className="mt-10 text-center text-xs italic text-[#777A73]">
            One calm operating system for workouts, nutrition, recovery, and AI guidance.
          </p>
        </div>
      </section>

      {/* Section 2 — Why FitFusion (2-Column with 2x2 Numbered Grid) */}
      <section className="border-t border-[#E8E9E3] bg-white py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-heading text-2xl font-semibold tracking-tight text-[#171917] sm:text-3xl">
              Why Athletes
              <br />
              Choose FitFusion
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {whyItems.map((item) => (
              <div key={item.title} className="space-y-1.5">
                <h3 className="font-heading text-sm font-semibold text-[#171917]">
                  {item.num} {item.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#777A73]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 — Built for Better Performance (Light Grey Showcase) */}
      <section id="features" className="bg-[#F5F5F3] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl space-y-16 px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#777A73]">
                Built for Better Performance
              </p>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#777A73]">
                Intelligent workout tracking, live voice coaching, and on-device
                pose rep counting—designed to stay out of your way.
              </p>
            </div>
            <div className="md:text-right">
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#171917]">
                Training Tools
                <br />
                That Work Hard.
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="relative overflow-hidden rounded-2xl border border-[#E8E9E3] bg-white p-3 lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#F0F1EC]">
                <Image
                  src="/images/workout.png"
                  alt="Live workout tracking"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-2 pb-1">
                <div>
                  <p className="text-xs font-semibold text-[#171917]">
                    Live Workout Assistant
                  </p>
                  <p className="text-[11px] text-[#777A73]">
                    Voice cues + local MediaPipe rep counter
                  </p>
                </div>
                <span className="rounded-full bg-[#EEF6D0] px-2.5 py-0.5 text-[11px] font-medium text-[#171917]">
                  Active
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-7">
              <div className="space-y-2.5">
                <h3 className="font-heading text-xl font-semibold text-[#171917]">
                  Build Strength
                </h3>
                <p className="text-xs leading-relaxed text-[#777A73]">
                  Track sets, reps, and load progression across every session.
                  FitFusion surfaces personal records and progressive overload
                  cues only when your logged history supports them.
                </p>
                <Link
                  href="/register"
                  className="inline-flex items-center gap-1 pt-1 text-xs font-medium text-[#171917] hover:underline"
                >
                  Read More <ArrowRight className="h-3 w-3" />
                </Link>
              </div>

              <div className="space-y-2.5">
                <h3 className="font-heading text-xl font-semibold text-[#171917]">
                  Boost Consistency
                </h3>
                <p className="text-xs leading-relaxed text-[#777A73]">
                  Pair daily macro targets with sleep and soreness check-ins so
                  you know when to push intensity and when to prioritize
                  recovery.
                </p>
                <Link
                  href="/register"
                  className="inline-flex items-center gap-1 pt-1 text-xs font-medium text-[#171917] hover:underline"
                >
                  Read More <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4 — Clean Tracking. Proven Purpose. (Callout Diagram Layout) */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#777A73]">
              What Goes Inside Matters
            </p>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#171917]">
              Clean Data.
              <br />
              Proven Purpose.
            </h2>
            <p className="max-w-sm text-xs leading-relaxed text-[#777A73] sm:text-sm">
              Every metric on your dashboard—calories, protein, recovery score,
              and strength progression—comes directly from your logged training.
            </p>
            <div className="pt-2">
              <Link
                href="/register"
                className="inline-flex h-10 items-center gap-3 rounded-full bg-[#171917] pl-5 pr-1.5 text-xs font-medium text-white transition-colors hover:bg-[#2b2d2b]"
              >
                <span>Explore Dashboard</span>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#171917]">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>
          </div>

          {/* Center Product Visual with 4 Floating Callout Pills */}
          <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-3 lg:col-span-7">
            <div className="space-y-4">
              <div className="rounded-xl border border-[#E8E9E3] bg-white p-3.5 shadow-xs">
                <p className="text-xs font-semibold text-[#171917]">
                  Remaining Macros
                </p>
                <p className="mt-0.5 text-[11px] text-[#777A73]">
                  Live daily protein & calorie balance
                </p>
              </div>
              <div className="rounded-xl border border-[#E8E9E3] bg-white p-3.5 shadow-xs">
                <p className="text-xs font-semibold text-[#171917]">
                  No Fake Scores
                </p>
                <p className="mt-0.5 text-[11px] text-[#777A73]">
                  100% real user & workout history
                </p>
              </div>
            </div>

            <div className="relative mx-auto aspect-square w-44 overflow-hidden rounded-2xl border border-[#E8E9E3] bg-[#F5F5F3] sm:w-full">
              <Image
                src="/images/diet.png"
                alt="FitFusion Nutrition & Tracking"
                fill
                className="object-cover"
              />
            </div>

            <div className="space-y-4">
              <div className="rounded-xl border border-[#E8E9E3] bg-white p-3.5 shadow-xs">
                <p className="text-xs font-semibold text-[#171917]">
                  Local Pose AI
                </p>
                <p className="mt-0.5 text-[11px] text-[#777A73]">
                  On-device MediaPipe rep detection
                </p>
              </div>
              <div className="rounded-xl border border-[#E8E9E3] bg-white p-3.5 shadow-xs">
                <p className="text-xs font-semibold text-[#171917]">
                  Context AI Coach
                </p>
                <p className="mt-0.5 text-[11px] text-[#777A73]">
                  Reads your logs before advising
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5 — Program Library (Minimal Carousel-style Grid) */}
      <section id="programs" className="border-t border-[#E8E9E3] bg-[#F5F5F3] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#777A73]">
                Real Results. Real Routines.
              </p>
              <p className="mt-1.5 text-xs text-[#777A73]">
                Choose a structured program and start tracking in one click.
              </p>
            </div>
            <h2 className="font-heading text-2xl font-semibold tracking-tight text-[#171917] sm:text-3xl sm:text-right">
              Programs Built for
              <br />
              People Who Train.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROGRAMS_CATALOG.slice(0, 3).map((program) => (
              <div
                key={program.slug}
                className="flex flex-col justify-between rounded-xl border border-[#E8E9E3] bg-white p-5"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] text-[#777A73]">
                    <span className="font-semibold uppercase tracking-wider">
                      {program.category}
                    </span>
                    <span>{program.duration}</span>
                  </div>
                  <h3 className="mt-3 font-heading text-base font-semibold text-[#171917]">
                    {program.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#777A73]">
                    {program.description}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[#E8E9E3] pt-3.5 text-xs">
                  <span className="inline-flex items-center gap-1 text-[#777A73]">
                    <Check className="h-3.5 w-3.5 text-[#29C77A]" />
                    {program.difficulty}
                  </span>
                  <Link
                    href="/register"
                    className="font-medium text-[#171917] hover:underline"
                  >
                    Start →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-center gap-3">
            <Link
              href="/programs"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E8E9E3] bg-white text-[#171917] hover:bg-[#F0F1EC]"
              aria-label="Previous programs"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <Link
              href="/programs"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#171917] text-white hover:bg-[#2b2d2b]"
              aria-label="View all programs"
            >
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
