import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Camera,
  CheckCircle2,
  Mic,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PROGRAMS_CATALOG } from "@/lib/programs-catalog";

export function LandingSections() {
  return (
    <main className="flex-1 bg-[#F7F7F3] text-[#171917]">
      {/* Hero — Split Editorial Composition */}
      <section className="bg-white border-b border-[#E8E9E3] pt-14 pb-20 sm:pt-20 sm:pb-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777A73]">
              Personal Fitness Operating System
            </p>
            <h1 className="font-heading text-4xl font-semibold tracking-tight text-[#171917] sm:text-5xl lg:text-[52px] lg:leading-[1.08]">
              Make every workout count.
            </h1>
            <p className="max-w-lg text-base leading-relaxed text-[#777A73] sm:text-lg">
              Train with purpose, understand your progress and build habits that
              actually last.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link href="/register">
                <Button size="lg">
                  Start your journey
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/#features">
                <Button variant="outline" size="lg">
                  Explore features
                </Button>
              </Link>
            </div>
          </div>

          {/* Authentic FitFusion Product Showcase */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#E8E9E3] bg-[#F7F7F3] p-3 sm:p-4">
              <div className="space-y-3 rounded-xl border border-[#E8E9E3] bg-white p-5">
                <div className="flex items-center justify-between border-b border-[#E8E9E3] pb-3.5">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#777A73]">
                      Workout of the Day
                    </p>
                    <p className="mt-0.5 font-heading text-base font-semibold text-[#171917]">
                      Upper Strength · 45 min
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF6D0] px-2.5 py-1 text-[11px] font-medium text-[#171917]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#29C77A]" />
                    Ready
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  <div className="rounded-lg bg-[#F7F7F3] p-3">
                    <p className="text-[10px] uppercase tracking-wider text-[#777A73]">
                      Calories
                    </p>
                    <p className="mt-1 font-heading text-sm font-semibold tabular-nums text-[#171917]">
                      2,200 kcal
                    </p>
                  </div>
                  <div className="rounded-lg bg-[#F7F7F3] p-3">
                    <p className="text-[10px] uppercase tracking-wider text-[#777A73]">
                      Protein
                    </p>
                    <p className="mt-1 font-heading text-sm font-semibold tabular-nums text-[#171917]">
                      150g / 160g
                    </p>
                  </div>
                  <div className="rounded-lg bg-[#F7F7F3] p-3">
                    <p className="text-[10px] uppercase tracking-wider text-[#777A73]">
                      Recovery
                    </p>
                    <p className="mt-1 font-heading text-sm font-semibold tabular-nums text-[#171917]">
                      86 / 100
                    </p>
                  </div>
                </div>

                <div className="rounded-lg border border-[#E8E9E3] p-3.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#171917]">
                      Weekly consistency
                    </span>
                    <span className="tabular-nums text-[#777A73]">
                      3 / 4 sessions
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-end gap-1.5 h-10">
                    {[60, 85, 0, 90, 75, 0, 40].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-sm bg-[#F0F1EC] h-full flex items-end"
                      >
                        {h > 0 && (
                          <div
                            className={`w-full rounded-sm ${
                              i === 3 ? "bg-[#D5F16A]" : "bg-[#171917]"
                            }`}
                            style={{ height: `${h}%` }}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature 1: Intelligent Workout Tracking (Asymmetric 2-col) */}
      <section id="features" className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777A73]">
              01 · Intelligent Workout Tracking
            </p>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#171917]">
              Know when to add weight, and when to hold.
            </h2>
            <p className="text-sm leading-relaxed text-[#777A73] sm:text-base">
              FitFusion analyzes your logged sets, repetitions, and load history
              to surface personal records and data-backed progressive overload
              recommendations.
            </p>
          </div>
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#E8E9E3] bg-white p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-[#E8E9E3] pb-3">
                <span className="text-xs font-medium text-[#171917]">
                  Exercise Progression Insight
                </span>
                <Badge variant="accent">+2.5 kg ready</Badge>
              </div>
              <p className="text-sm text-[#171917]">
                &ldquo;Your dumbbell shoulder press improved from{" "}
                <span className="font-semibold tabular-nums">10 kg</span> to{" "}
                <span className="font-semibold tabular-nums">12.5 kg</span>{" "}
                across your last 3 sessions.&rdquo;
              </p>
              <div className="grid grid-cols-3 gap-3 pt-2 text-xs">
                <div className="rounded-lg bg-[#F7F7F3] p-3">
                  <p className="text-[#777A73]">Best Set</p>
                  <p className="mt-1 font-heading font-semibold tabular-nums">
                    12.5 kg × 10
                  </p>
                </div>
                <div className="rounded-lg bg-[#F7F7F3] p-3">
                  <p className="text-[#777A73]">Total Volume</p>
                  <p className="mt-1 font-heading font-semibold tabular-nums">
                    1,480 kg
                  </p>
                </div>
                <div className="rounded-lg bg-[#F7F7F3] p-3">
                  <p className="text-[#777A73]">Weekly Freq</p>
                  <p className="mt-1 font-heading font-semibold tabular-nums">
                    2× / week
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature 2: Signature Interactive Live Workout Experience (Dark Editorial Strip) */}
      <section className="bg-[#171917] py-20 text-white sm:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D5F16A]">
              02 · Live Workout Assistant
            </p>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-white">
              Hands-free coaching during your set.
            </h2>
            <p className="text-sm leading-relaxed text-[#A7AAA2] sm:text-base">
              Enter a distraction-free workout mode with optional spoken rep
              counting, automatic rest countdowns, and on-device camera pose
              tracking for supported movements like bicep curls and bodyweight
              squats.
            </p>
            <div className="flex flex-wrap gap-3 pt-2 text-xs text-[#D4D6D0]">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-white/15 px-3 py-1.5">
                <Mic className="h-3.5 w-3.5 text-[#D5F16A]" />
                Browser speech synthesis
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-white/15 px-3 py-1.5">
                <Camera className="h-3.5 w-3.5 text-[#D5F16A]" />
                On-device MediaPipe pose tracking
              </span>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/10 bg-[#212320] p-6 space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#A7AAA2]">
                  Set 2 of 4 · Dumbbell Bicep Curls
                </span>
                <span className="rounded-full bg-[#D5F16A] px-2.5 py-0.5 text-[11px] font-semibold text-[#171917]">
                  Pose Active · 94%
                </span>
              </div>
              <div className="flex items-baseline justify-between border-y border-white/10 py-6">
                <div>
                  <p className="text-xs text-[#A7AAA2]">Completed Reps</p>
                  <p className="font-heading text-5xl font-semibold tabular-nums text-white">
                    08 <span className="text-lg text-[#777A73]">/ 10</span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-[#A7AAA2]">Rest Timer</p>
                  <p className="font-heading text-2xl font-semibold tabular-nums text-[#D5F16A]">
                    00:60
                  </p>
                </div>
              </div>
              <p className="text-xs text-[#A7AAA2]">
                Voice cue: &ldquo;Great! Set completed. Rest for 60 seconds.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature 3 & 4: Personalized Nutrition & Training Progression */}
      <section className="border-b border-[#E8E9E3] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl space-y-20 px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div className="space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777A73]">
                03 · Personalized Nutrition
              </p>
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#171917]">
                Macros and meals tailored to how you actually eat.
              </h2>
              <p className="text-sm leading-relaxed text-[#777A73] sm:text-base">
                Track remaining daily calories, protein, carbs, and fats with
                support for Indian vegetarian meals, regional cuisines, and
                practical kitchen setups.
              </p>
              <ul className="space-y-2 pt-1 text-sm text-[#171917]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#29C77A]" />
                  Remaining macro calculations at a glance
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#29C77A]" />
                  One-tap reusable meal logging
                </li>
              </ul>
            </div>
            <div className="rounded-xl border border-[#E8E9E3] bg-[#F7F7F3] p-5">
              <div className="rounded-lg border border-[#E8E9E3] bg-white p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#171917]">
                    Remaining Today
                  </span>
                  <span className="text-xs tabular-nums text-[#777A73]">
                    650 kcal left
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2.5 text-xs">
                  <div className="rounded-md bg-[#F7F7F3] p-2.5">
                    <p className="text-[#777A73]">Protein</p>
                    <p className="mt-0.5 font-semibold tabular-nums">42g left</p>
                  </div>
                  <div className="rounded-md bg-[#F7F7F3] p-2.5">
                    <p className="text-[#777A73]">Carbs</p>
                    <p className="mt-0.5 font-semibold tabular-nums">75g left</p>
                  </div>
                  <div className="rounded-md bg-[#F7F7F3] p-2.5">
                    <p className="text-[#777A73]">Fats</p>
                    <p className="mt-0.5 font-semibold tabular-nums">18g left</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Feature 4 & 5: Training Progression + Recovery Insights */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-[#E8E9E3] bg-[#F7F7F3] p-6 space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777A73]">
                  04 · Training Progression
                </p>
                <TrendingUp className="h-4 w-4 text-[#171917]" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-[#171917]">
                Weight, measurements, and personal records.
              </h3>
              <p className="text-sm text-[#777A73]">
                View clean historical trends across selectable date ranges with
                automatic plateau detection.
              </p>
            </div>

            <div className="rounded-xl border border-[#E8E9E3] bg-[#F7F7F3] p-6 space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777A73]">
                  05 · Recovery Insights
                </p>
                <Activity className="h-4 w-4 text-[#171917]" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-[#171917]">
                Sleep, energy, and soreness check-ins.
              </h3>
              <p className="text-sm text-[#777A73]">
                Log subjective recovery alongside training load to get clear
                guidance on intensity vs. active rest.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature 6: Context-aware AI Coaching */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777A73]">
              06 · Context-Aware AI Companion
            </p>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#171917]">
              Guidance grounded in your actual logs.
            </h2>
            <p className="text-sm leading-relaxed text-[#777A73] sm:text-base">
              Before answering, FitFusion retrieves your training history,
              exercise performance, nutrition logs, and recovery check-ins.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
            {[
              "I only have 30 minutes today.",
              "Why is my bench press progression stuck?",
              "How much protein do I still need today?",
              "Suggest a workout based on my previous session.",
            ].map((prompt) => (
              <div
                key={prompt}
                className="flex items-center justify-between rounded-xl border border-[#E8E9E3] bg-white p-4 text-xs font-medium text-[#171917]"
              >
                <span>&ldquo;{prompt}&rdquo;</span>
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#777A73]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Library */}
      <section
        id="programs"
        className="border-t border-[#E8E9E3] bg-white py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777A73]">
                Program Library
              </p>
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#171917]">
                Structured training for every phase.
              </h2>
            </div>
            <Link href="/register">
              <Button variant="outline" size="sm">
                Start a program
              </Button>
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PROGRAMS_CATALOG.map((program) => (
              <div
                key={program.slug}
                className="flex flex-col overflow-hidden rounded-xl border border-[#E8E9E3] bg-[#F7F7F3]/50"
              >
                <div className="relative aspect-[16/10] w-full bg-[#F0F1EC]">
                  <Image
                    src={program.image}
                    alt={program.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <Badge variant="secondary">{program.difficulty}</Badge>
                      <span className="text-[#777A73]">{program.duration}</span>
                    </div>
                    <h3 className="mt-3 font-heading text-base font-semibold text-[#171917]">
                      {program.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#777A73]">
                      {program.description}
                    </p>
                  </div>
                  <div className="mt-4 border-t border-[#E8E9E3] pt-3">
                    <Link
                      href="/register"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#171917] hover:underline"
                    >
                      Use Program
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-[#E8E9E3] bg-[#F7F7F3] py-20 sm:py-24">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#171917] sm:text-4xl">
            Build habits that actually last.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#777A73] sm:text-base">
            Start with one structured workout, one daily nutrition target, and
            clear feedback.
          </p>
          <div className="mt-7">
            <Link href="/register">
              <Button size="lg">
                Start your journey
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
