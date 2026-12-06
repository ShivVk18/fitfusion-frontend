"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Camera,
  Check,
  ChevronDown,
  ChevronRight,
  Dumbbell,
  Mic,
  Sparkles,
  Timer,
  Utensils,
} from "lucide-react";
import { PROGRAMS_CATALOG } from "@/lib/programs-catalog";

const HERO_TABS = [
  {
    id: "plan",
    label: "Plan",
    icon: Dumbbell,
    cardTitle: "Build Your Training Split",
    progress: 35,
    statusText: "Calibrating weekly volume...",
    steps: [
      { label: "Select Training Goal", done: true },
      { label: "Configure 4-Day Upper/Lower", done: false, active: true },
      { label: "Set Progressive Overload Targets", done: false },
      { label: "Start First Session", done: false },
    ],
  },
  {
    id: "train",
    label: "Train",
    icon: Mic,
    cardTitle: "Live Workout Assistant",
    progress: 75,
    statusText: "Counting reps & rest timer...",
    steps: [
      { label: "Dumbbell Bicep Curls · Set 3/3", done: true },
      { label: "Voice Coach: 10 reps completed", done: true },
      { label: "Rest Timer: 60s active", done: false, active: true },
      { label: "Next: Bodyweight Squats", done: false },
    ],
  },
  {
    id: "track",
    label: "Track",
    icon: BarChart3,
    cardTitle: "Strength & Nutrition Logs",
    progress: 60,
    statusText: "Updating personal records...",
    steps: [
      { label: "Daily Calories: 2,200 kcal", done: true },
      { label: "Protein Target: 150g logged", done: true },
      { label: "Bench Press PR: +2.5 kg", done: false, active: true },
      { label: "Weekly Consistency: 4/4", done: false },
    ],
  },
  {
    id: "recover",
    label: "Recover",
    icon: Activity,
    cardTitle: "Readiness & AI Guidance",
    progress: 90,
    statusText: "Analyzing sleep & soreness...",
    steps: [
      { label: "Sleep Duration: 7.5 hrs", done: true },
      { label: "Hydration: 2.8 L", done: true },
      { label: "Readiness Score: 86 / 100", done: true },
      { label: "Ready for High Intensity", done: false, active: true },
    ],
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Set your baseline",
    desc: "Add your training goal, experience level, injuries, and dietary preferences once.",
  },
  {
    step: "02",
    title: "Train hands-free",
    desc: "Use Live Workout mode for spoken rep cues, rest countdowns, and optional local pose tracking.",
  },
  {
    step: "03",
    title: "Progress with clarity",
    desc: "Review personal records, macro balance, and recovery readiness in one calm workspace.",
  },
];

const FAQS = [
  {
    q: "Does camera repetition tracking upload my video?",
    a: "No. MediaPipe Pose Landmarker runs 100% locally in your browser. Camera permission is only requested when you explicitly click Enable Camera Tracking.",
  },
  {
    q: "Which exercises support automatic pose rep counting?",
    a: "Currently Bicep Curls and Bodyweight Squats are supported for automatic pose-based counting. Every exercise also supports manual rep controls and voice cues.",
  },
  {
    q: "How does FitFusion suggest progressive overload?",
    a: "FitFusion only recommends weight increases when your logged exercise history shows at least two sessions at consistent target reps.",
  },
  {
    q: "Can I track Indian vegetarian and custom meal plans?",
    a: "Yes. The nutrition generator and logger support vegetarian, eggetarian, vegan, and non-vegetarian preferences, regional cuisines, and different cooking setups.",
  },
];

export function LandingSections() {
  const [activeTab, setActiveTab] = useState("plan");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const currentTab =
    HERO_TABS.find((t) => t.id === activeTab) || HERO_TABS[0];

  return (
    <main className="flex-1 bg-white text-[#171917]">
      {/* Section 1 — Clean Hero without top badge */}
      <section className="px-4 pt-14 pb-20 sm:px-6 sm:pt-20 sm:pb-24">
        <div className="mx-auto max-w-3xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="font-heading text-4xl font-semibold tracking-tight text-[#171917] sm:text-5xl md:text-[56px] md:leading-[1.08]"
          >
            Train Smarter. Stress Less.
            <br />
            Let FitFusion{" "}
            <span className="text-[#8E9189]">Handle It.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.06 }}
            className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-[#777A73] sm:text-base"
          >
            One workspace for structured workouts, live voice &amp; pose rep
            coaching, daily macros, and contextual AI guidance.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.12 }}
            className="mt-7 flex justify-center"
          >
            <Link
              href="/register"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#171917] px-6 text-xs font-medium text-white transition-colors hover:bg-[#2b2d2b]"
            >
              Start Your Journey
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </motion.div>

          {/* Interactive 4-Tab Pill Bar with Motion layoutId */}
          <div className="mt-10 flex justify-center">
            <div className="inline-flex flex-wrap items-center justify-center gap-1 rounded-xl border border-[#E8E9E3] bg-[#F7F7F3] p-1">
              {HERO_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      isActive ? "text-[#171917]" : "text-[#777A73] hover:text-[#171917]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="hero-tab-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-lg border border-[#E8E9E3] bg-white shadow-xs"
                      />
                    )}
                    <Icon className="relative z-10 h-3.5 w-3.5" />
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Framed Interactive Card Showcase */}
        <div className="mx-auto mt-6 max-w-4xl">
          <div className="relative overflow-hidden rounded-3xl border border-[#E8E9E3] bg-gradient-to-br from-[#F7F7F3] via-[#EEF6D0]/60 to-[#E8E6FA]/60 p-6 sm:p-12">
            <div
              className="pointer-events-none absolute inset-0 opacity-35"
              style={{
                backgroundImage:
                  "radial-gradient(#171917 0.75px, transparent 0.75px)",
                backgroundSize: "18px 18px",
              }}
            />

            <div className="relative mx-auto max-w-md">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTab.id}
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.98 }}
                  transition={{ duration: 0.24 }}
                  className="rounded-2xl border border-[#E8E9E3] bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-heading text-sm font-semibold text-[#171917]">
                      {currentTab.cardTitle}
                    </p>
                    <span className="text-[11px] font-medium tabular-nums text-[#777A73]">
                      {currentTab.progress}%
                    </span>
                  </div>

                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#F0F1EC]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${currentTab.progress}%` }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-[#BDB7F7] via-[#D5F16A] to-[#10D16B]"
                    />
                  </div>

                  <div className="mt-4 space-y-2.5">
                    {currentTab.steps.map((step, i) => (
                      <div
                        key={i}
                        className={`flex items-center justify-between rounded-lg px-2.5 py-2 text-xs ${
                          step.active
                            ? "bg-[#F7F7F3] font-medium text-[#171917]"
                            : step.done
                              ? "text-[#171917]"
                              : "text-[#8E9189]"
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] ${
                              step.done
                                ? "bg-[#171917] text-white"
                                : step.active
                                  ? "border border-[#171917] text-[#171917]"
                                  : "border border-[#E8E9E3] text-[#8E9189]"
                            }`}
                          >
                            {step.done ? <Check className="h-2.5 w-2.5" /> : i + 1}
                          </span>
                          <span>{step.label}</span>
                        </div>
                        <ChevronRight className="h-3.5 w-3.5 text-[#8E9189]" />
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <motion.div
                key={`pill-${currentTab.id}`}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25, delay: 0.08 }}
                className="mt-3 inline-flex items-center gap-2 rounded-xl border border-[#E8E9E3] bg-white px-3.5 py-2 text-xs font-medium text-[#171917] shadow-xs"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#EEF6D0]">
                  <Sparkles className="h-3 w-3 text-[#171917]" />
                </span>
                <span>{currentTab.statusText}</span>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 — How FitFusion Works (3-Step Horizontal Flow) */}
      <section className="border-t border-[#E8E9E3] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {WORKFLOW_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.3, delay: idx * 0.08 }}
                className="space-y-2 border-l border-[#E8E9E3] pl-5"
              >
                <span className="font-heading text-xs font-semibold text-[#8E9189]">
                  {item.step}
                </span>
                <h2 className="font-heading text-base font-semibold text-[#171917]">
                  {item.title}
                </h2>
                <p className="text-xs leading-relaxed text-[#777A73]">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 — Bento Capabilities Grid */}
      <section
        id="features"
        className="border-t border-[#E8E9E3] bg-[#F7F7F3] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-xl space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777A73]">
              Capabilities
            </p>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#171917]">
              Designed for real training sessions.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-6">
            <motion.div
              whileHover={{ y: -2 }}
              className="flex flex-col justify-between rounded-2xl border border-[#E8E9E3] bg-white p-6 md:col-span-3"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#777A73]">
                  Live Mode
                </p>
                <h3 className="mt-2 font-heading text-lg font-semibold text-[#171917]">
                  Live Workout Assistant
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#777A73]">
                  Distraction-free session mode with browser speech synthesis
                  cues, animated rest timer, and local MediaPipe pose rep
                  counting for Bicep Curls and Bodyweight Squats.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-xs font-medium text-[#171917]">
                <span className="h-2 w-2 rounded-full bg-[#10D16B]" />
                Runs 100% locally in your browser
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -2 }}
              className="flex flex-col justify-between rounded-2xl border border-[#E8E9E3] bg-[#181A18] p-6 text-white md:col-span-3"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D5F16A]">
                  Workout Intelligence
                </p>
                <h3 className="mt-2 font-heading text-lg font-semibold">
                  Progressive Overload Insights
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A7AAA2]">
                  Automatic personal record detection and load progression cues
                  based strictly on your logged sets, reps, and weights.
                </p>
              </div>
              <div className="mt-6 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs text-[#D5F16A]">
                &ldquo;Barbell Bench Press improved from 55 kg to 62.5 kg.&rdquo;
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -2 }}
              className="rounded-2xl border border-[#E8E9E3] bg-white p-6 md:col-span-2"
            >
              <Utensils className="h-5 w-5 text-[#171917]" />
              <h3 className="mt-4 font-heading text-base font-semibold text-[#171917]">
                Personalized Nutrition
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#777A73]">
                Track calories, protein, carbs, fats, and AI meal plans
                including Indian vegetarian options.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -2 }}
              className="rounded-2xl border border-[#E8E9E3] bg-white p-6 md:col-span-2"
            >
              <Activity className="h-5 w-5 text-[#171917]" />
              <h3 className="mt-4 font-heading text-base font-semibold text-[#171917]">
                Recovery Readiness
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#777A73]">
                Log sleep, soreness, stress, and hydration to calibrate training
                intensity without guesswork.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -2 }}
              className="rounded-2xl border border-[#E8E9E3] bg-white p-6 md:col-span-2"
            >
              <Sparkles className="h-5 w-5 text-[#171917]" />
              <h3 className="mt-4 font-heading text-base font-semibold text-[#171917]">
                Context AI Coach
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#777A73]">
                Reads your real training history, macros, and recovery score
                before recommending next steps.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 4 — Live Workout Assistant Split Showcase */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777A73]">
              Live Workout Mode
            </p>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#171917]">
              Focus on the lift. Let FitFusion count.
            </h2>
            <p className="text-sm leading-relaxed text-[#777A73]">
              No cluttered tables mid-set. Enter a high-contrast workout screen
              with spoken repetition cues, an automated rest timer, and optional
              on-device MediaPipe pose tracking.
            </p>
            <div className="flex flex-wrap gap-3 pt-2 text-xs text-[#171917]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E9E3] bg-[#F7F7F3] px-3 py-1.5">
                <Mic className="h-3.5 w-3.5" /> Speech Synthesis
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E9E3] bg-[#F7F7F3] px-3 py-1.5">
                <Camera className="h-3.5 w-3.5" /> Local Pose AI
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E9E3] bg-[#F7F7F3] px-3 py-1.5">
                <Timer className="h-3.5 w-3.5" /> Auto Rest Timer
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[#181A18] p-6 text-white sm:p-8">
              <div className="flex items-center justify-between text-xs text-[#9B9D96]">
                <span>Set 2 of 3 · Dumbbell Bicep Curls</span>
                <span className="rounded-full bg-[#D5F16A] px-2.5 py-0.5 font-semibold text-[#181A18]">
                  Pose Confidence 94%
                </span>
              </div>
              <div className="my-6 flex items-baseline justify-between border-y border-white/10 py-6">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#9B9D96]">
                    Repetitions
                  </p>
                  <p className="mt-1 font-heading text-5xl font-semibold tabular-nums">
                    08 <span className="text-lg text-[#777A73]">/ 10</span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[11px] uppercase tracking-wider text-[#9B9D96]">
                    Rest Timer
                  </p>
                  <p className="mt-1 font-heading text-3xl font-semibold tabular-nums text-[#D5F16A]">
                    00:60
                  </p>
                </div>
              </div>
              <p className="text-xs text-[#9B9D96]">
                Audio cue: &ldquo;Eight. Nine. Ten. Great! Set completed. Rest
                for 60 seconds.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5 — Nutrition & Macro Balance Showcase */}
      <section className="border-t border-[#E8E9E3] bg-[#F7F7F3] py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="order-2 rounded-3xl border border-[#E8E9E3] bg-white p-6 lg:order-1 lg:col-span-6">
            <div className="flex items-center justify-between border-b border-[#E8E9E3] pb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#777A73]">
                  Daily Target
                </p>
                <p className="mt-0.5 font-heading text-2xl font-semibold tabular-nums text-[#171917]">
                  2,200 kcal
                </p>
              </div>
              <span className="rounded-full bg-[#D5F16A] px-2.5 py-0.5 text-[11px] font-semibold text-[#181A18]">
                Balanced
              </span>
            </div>

            <div className="relative my-6 flex h-40 items-center justify-center">
              <div className="flex h-28 w-28 -translate-x-7 -translate-y-2 flex-col items-center justify-center rounded-full bg-[#BDB7F7] text-[#181A18]">
                <span className="font-heading text-base font-bold tabular-nums">
                  150g
                </span>
                <span className="text-[10px] font-medium">Protein</span>
              </div>
              <div className="flex h-24 w-24 translate-x-6 -translate-y-1 flex-col items-center justify-center rounded-full bg-[#181A18] text-white">
                <span className="font-heading text-sm font-bold tabular-nums">
                  240g
                </span>
                <span className="text-[10px] text-[#9B9D96]">Carbs</span>
              </div>
              <div className="absolute bottom-1 flex h-16 w-16 flex-col items-center justify-center rounded-full bg-[#D5F16A] text-[#181A18]">
                <span className="font-heading text-xs font-bold tabular-nums">
                  70g
                </span>
                <span className="text-[9px] font-medium">Fats</span>
              </div>
            </div>
          </div>

          <div className="order-1 space-y-4 lg:order-2 lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777A73]">
              Nutrition Made Practical
            </p>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#171917]">
              Macros built around your kitchen and cuisine.
            </h2>
            <p className="text-sm leading-relaxed text-[#777A73]">
              Whether you cook at home, live in a hostel, or follow an Indian
              vegetarian diet, FitFusion calculates your daily calorie and
              macronutrient targets and generates realistic meals you will
              actually eat.
            </p>
          </div>
        </div>
      </section>

      {/* Section 6 — Program Library */}
      <section id="programs" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777A73]">
                Program Library
              </p>
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#171917]">
                Structured routines ready to start.
              </h2>
            </div>
            <Link
              href="/programs"
              className="text-xs font-medium text-[#171917] hover:underline"
            >
              Explore all programs →
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROGRAMS_CATALOG.slice(0, 3).map((program) => (
              <div
                key={program.slug}
                className="flex flex-col justify-between rounded-2xl border border-[#E8E9E3] bg-[#F7F7F3]/50 p-5 transition-colors hover:bg-[#F7F7F3]"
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
                  <span className="text-[#777A73]">{program.difficulty}</span>
                  <Link
                    href="/register"
                    className="font-medium text-[#171917] hover:underline"
                  >
                    Use Program →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7 — Interactive FAQ Accordion */}
      <section className="border-t border-[#E8E9E3] bg-[#F7F7F3] py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777A73]">
              Questions
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-[#171917]">
              How FitFusion works under the hood
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-[#E8E9E3] bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between p-5 text-left text-sm font-medium text-[#171917] cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#777A73] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-[#E8E9E3] px-5 py-4 text-xs leading-relaxed text-[#777A73]">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 8 — Final CTA */}
      <section className="border-t border-[#E8E9E3] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#171917] sm:text-4xl">
            Ready to train with clarity?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#777A73] sm:text-base">
            Create your account in seconds and start your first structured
            session today.
          </p>
          <div className="mt-7">
            <Link
              href="/register"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#171917] px-6 text-xs font-medium text-white transition-colors hover:bg-[#2b2d2b]"
            >
              Start Your Journey
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
