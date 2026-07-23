import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router';
import { Badge } from '../../ui/Badge';
import { Button } from '../../ui/button';
import {
  Brain, Sparkles, Dumbbell, Utensils, TrendingUp,
  ShieldCheck, MessageSquare, Zap, BarChart3, ArrowRight,
  Moon, Flame
} from 'lucide-react';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] },
});

/* ── shared card shell ── */
const BentoCard = ({ children, className = '', delay = 0 }) => (
  <motion.div
    {...fadeUp(delay)}
    className={`relative overflow-hidden rounded-3xl border border-[#E8E6E2] dark:border-[#1F1F1F] bg-white dark:bg-[#111111] ${className}`}
  >
    {children}
  </motion.div>
);

export const AiBentoSection = () => {
  return (
    <section id="ai-bento" className="py-24 bg-[#F7F6F3] dark:bg-[#0D0D0D] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-6 space-y-12">

        {/* ── Section header ── */}
        <motion.div {...fadeUp(0)} className="text-center max-w-2xl mx-auto space-y-3">
          <Badge variant="accent">
            <Sparkles size={11} className="mr-1.5 inline-block" />
            Next-Gen AI Coach
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-[#171717] dark:text-white tracking-tight font-heading">
            This hits different. Every feature is powered by AI.
          </h2>
          <p className="text-sm text-[#6B6B6B] dark:text-[#A3A3A3] font-body leading-relaxed">
            Not just another basic chatbot wrapper. FitFusion parses your daily stats, locks in your biometrics, and feeds clean data to our custom AI model for recommendations that hit different.
          </p>
        </motion.div>

        {/* ── Bento Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 auto-rows-auto">

          {/* ───── CELL 1: Hero card — AI Coach (Light/Dark Dynamic) ───── */}
          <BentoCard
            delay={0.05}
            className="md:col-span-7 bg-white dark:bg-[#080808] border-[#E8E6E2] dark:border-[#1A1A1A] min-h-[380px] flex flex-col"
          >
            {/* bg glow */}
            <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-[#7B6A58]/10 dark:bg-[#7B6A58]/15 blur-3xl pointer-events-none" />
            <div className="absolute -top-12 -left-12 w-48 h-48 rounded-full bg-[#8C6A66]/5 dark:bg-[#8C6A66]/8 blur-3xl pointer-events-none" />

            <div className="relative z-10 p-8 flex flex-col h-full gap-6">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 rounded-2xl bg-[#7B6A58]/10 dark:bg-[#7B6A58]/20 flex items-center justify-center">
                    <MessageSquare size={22} className="text-[#7B6A58] dark:text-[#C5B39E]" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#7B6A58] font-body">AI Fitness Coach</p>
                    <h3 className="text-xl font-bold text-[#171717] dark:text-white font-heading leading-tight">Chat with an AI that knows your body</h3>
                  </div>
                </div>
                <p className="text-sm text-[#6B6B6B] dark:text-[#A3A3A3] font-body leading-relaxed">
                  Ask about deload weeks, plateau fixes, macro splits or recovery strategies — grounded in your actual logged data, not generic advice.
                </p>
              </div>

              {/* Mock conversation (Flex column layout to allow right/left bubbles) */}
              <div className="flex flex-col space-y-3 mt-auto">
                <div className="px-4 py-3 bg-[#F7F6F3] dark:bg-[#1A1A1A] border border-[#E8E6E2] dark:border-[#2A2A2A] rounded-2xl rounded-br-sm text-xs text-[#171717] dark:text-[#D4D4D4] font-body self-end">
                  "Should I deload this week? Strength went up but I slept only 5.5hrs."
                </div>
                <div className="px-4 py-3 bg-[#7B6A58]/10 dark:bg-[#7B6A58]/15 border border-[#7B6A58]/20 dark:border-[#7B6A58]/25 rounded-2xl rounded-bl-sm text-xs font-body self-start">
                  <span className="font-bold text-[#7B6A58] dark:text-[#C5B39E]">FitFusion AI: </span>
                  <span className="text-[#171717] dark:text-[#D4D4D4]">Recovery readiness is 61%. Keep load identical, drop 1 set per movement. No PR attempts today.</span>
                </div>
                <div className="px-4 py-3 bg-[#F7F6F3] dark:bg-[#1A1A1A] border border-[#E8E6E2] dark:border-[#2A2A2A] rounded-2xl rounded-br-sm text-xs text-[#171717] dark:text-[#D4D4D4] font-body self-end">
                  "What should my calories be this week for recomp?"
                </div>
                <div className="px-4 py-3 bg-[#7B6A58]/10 dark:bg-[#7B6A58]/15 border border-[#7B6A58]/20 dark:border-[#7B6A58]/25 rounded-2xl rounded-bl-sm text-xs font-body self-start">
                  <span className="font-bold text-[#7B6A58] dark:text-[#C5B39E]">FitFusion AI: </span>
                  <span className="text-[#171717] dark:text-[#D4D4D4]">At 77.4 kg and –0.35 kg/week velocity, target 2,240 kcal with 185g protein for clean recomposition.</span>
                </div>
              </div>
            </div>
          </BentoCard>

          {/* ───── CELL 2: Workout Generator ───── */}
          <BentoCard delay={0.1} className="md:col-span-5 min-h-[180px] p-7 flex flex-col gap-4">
            <div className="flex items-start justify-between">
              <div className="w-10 h-10 rounded-2xl bg-[#F7F6F3] dark:bg-[#1A1A1A] flex items-center justify-center">
                <Dumbbell size={20} className="text-[#7B6A58]" />
              </div>
              <Badge variant="accent" className="text-[9px]">Intelligent</Badge>
            </div>
            <div>
              <h3 className="text-base font-bold text-[#171717] dark:text-white font-heading">AI Workout Generator</h3>
              <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3] mt-1.5 font-body leading-relaxed">
                Generates PPL, Upper/Lower, PHUL, and 5×5 programs calibrated to your injuries, experience, and available days.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-auto">
              {['PPL Split', 'PHUL', 'Upper/Lower', '5×5', 'Full Body'].map((t) => (
                <span key={t} className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#F7F6F3] dark:bg-[#1A1A1A] text-[#7B6A58] border border-[#E8E6E2] dark:border-[#2A2A2A] font-body">
                  {t}
                </span>
              ))}
            </div>
          </BentoCard>

          {/* ───── CELL 3: Recovery Score ───── */}
          <BentoCard delay={0.12} className="md:col-span-5 p-7 flex flex-col gap-5">
            <div className="flex items-start justify-between">
              <div className="w-10 h-10 rounded-2xl bg-[#F7F6F3] dark:bg-[#1A1A1A] flex items-center justify-center">
                <ShieldCheck size={20} className="text-[#6E7F64]" />
              </div>
              <Badge variant="success" className="text-[9px]">Live Score</Badge>
            </div>
            <div>
              <h3 className="text-base font-bold text-[#171717] dark:text-white font-heading">CNS Recovery Index</h3>
              <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3] mt-1.5 font-body leading-relaxed">
                Computed from sleep, soreness, fatigue, hydration and mental stress. Updated every log entry.
              </p>
            </div>
            {/* Readiness visual */}
            <div className="mt-auto space-y-2">
              <div className="flex justify-between text-xs font-body">
                <span className="text-[#6B6B6B] dark:text-[#A3A3A3]">Today's Readiness</span>
                <span className="font-bold text-[#6E7F64]">87 / 100 — Optimal</span>
              </div>
              <div className="h-2.5 bg-[#E8E6E2] dark:bg-[#1F1F1F] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '87%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                  className="h-full bg-[#6E7F64] rounded-full"
                />
              </div>
              <div className="grid grid-cols-4 gap-1.5 mt-2">
                {[
                  { label: 'Sleep', val: '7.5h' },
                  { label: 'Soreness', val: '2/5' },
                  { label: 'Hydration', val: '✓' },
                  { label: 'Stress', val: 'Low' },
                ].map((s) => (
                  <div key={s.label} className="rounded-xl bg-[#F7F6F3] dark:bg-[#1A1A1A] p-2 text-center">
                    <p className="text-[11px] font-bold text-[#171717] dark:text-white font-heading">{s.val}</p>
                    <p className="text-[9px] text-[#6B6B6B] dark:text-[#A3A3A3] font-body">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </BentoCard>

          {/* ───── CELL 4: Plateau Detection ───── */}
          <BentoCard delay={0.14} className="md:col-span-4 p-7 flex flex-col gap-4">
            <div className="flex items-start justify-between">
              <div className="w-10 h-10 rounded-2xl bg-[#F7F6F3] dark:bg-[#1A1A1A] flex items-center justify-center">
                <TrendingUp size={20} className="text-[#8C6A66]" />
              </div>
              <Badge variant="error" className="text-[9px]">Predictive</Badge>
            </div>
            <div>
              <h3 className="text-base font-bold text-[#171717] dark:text-white font-heading">Plateau Detection</h3>
              <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3] mt-1.5 font-body leading-relaxed">
                Tracks weight velocity over 14 days. AI flags a plateau before it stalls your momentum.
              </p>
            </div>
            <div className="mt-auto space-y-2">
              {[
                { week: 'Week 1', delta: '–0.45 kg', ok: true },
                { week: 'Week 2', delta: '–0.12 kg', ok: false },
              ].map((row) => (
                <div key={row.week} className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#F7F6F3] dark:bg-[#1A1A1A] border border-[#E8E6E2] dark:border-[#2A2A2A] text-xs font-body">
                  <span className="text-[#6B6B6B] dark:text-[#A3A3A3]">{row.week}</span>
                  <span className={`font-bold ${row.ok ? 'text-[#6E7F64]' : 'text-[#8C6A66]'}`}>
                    {row.delta} {!row.ok && '⚠'}
                  </span>
                </div>
              ))}
            </div>
          </BentoCard>

          {/* ───── CELL 5: Diet Synthesizer ───── */}
          <BentoCard delay={0.16} className="md:col-span-4 p-7 flex flex-col gap-4">
            <div className="flex items-start justify-between">
              <div className="w-10 h-10 rounded-2xl bg-[#F7F6F3] dark:bg-[#1A1A1A] flex items-center justify-center">
                <Utensils size={20} className="text-[#7B6A58]" />
              </div>
              <Badge variant="accent" className="text-[9px]">Nutrition</Badge>
            </div>
            <div>
              <h3 className="text-base font-bold text-[#171717] dark:text-white font-heading">AI Diet Synthesizer</h3>
              <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3] mt-1.5 font-body leading-relaxed">
                Tuned for your diet type, living setup (PG/Hostel/Home), whey schedule, cuisine, and budget.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-auto">
              {['Vegetarian', 'Non-Veg', 'Vegan', 'Eggetarian', 'Pescatarian'].map((t) => (
                <span key={t} className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#F7F6F3] dark:bg-[#1A1A1A] text-[#7B6A58] border border-[#E8E6E2] dark:border-[#2A2A2A] font-body">
                  {t}
                </span>
              ))}
            </div>
          </BentoCard>

          {/* ───── CELL 6: Progress Analysis ───── */}
          <BentoCard delay={0.18} className="md:col-span-4 p-7 flex flex-col gap-4">
            <div className="flex items-start justify-between">
              <div className="w-10 h-10 rounded-2xl bg-[#F7F6F3] dark:bg-[#1A1A1A] flex items-center justify-center">
                <BarChart3 size={20} className="text-[#7B6A58]" />
              </div>
              <Badge variant="accent" className="text-[9px]">Analytics</Badge>
            </div>
            <div>
              <h3 className="text-base font-bold text-[#171717] dark:text-white font-heading">Progress Analysis</h3>
              <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3] mt-1.5 font-body leading-relaxed">
                AI summarises body comp trends, strength gains, and macro adherence from your complete history.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-auto">
              {[
                { label: 'Total Workouts', val: '48' },
                { label: 'Volume ↑', val: '+12%' },
                { label: 'Body Fat ↓', val: '–2.1%' },
                { label: 'Streak', val: '14 d' },
              ].map((s) => (
                <div key={s.label} className="p-2.5 rounded-xl bg-[#F7F6F3] dark:bg-[#1A1A1A] text-center border border-[#E8E6E2] dark:border-[#2A2A2A]">
                  <p className="text-sm font-bold text-[#171717] dark:text-white font-heading">{s.val}</p>
                  <p className="text-[9px] text-[#6B6B6B] dark:text-[#A3A3A3] font-body mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </BentoCard>

          {/* ───── CELL 7: Full-width CTA strip (Light/Dark Dynamic) ───── */}
          <BentoCard
            delay={0.22}
            className="md:col-span-12 bg-white dark:bg-[#0A0A0A] border-[#E8E6E2] dark:border-[#1A1A1A]"
          >
            <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-[#7B6A58]/10 blur-3xl pointer-events-none" />
            <div className="relative z-10 p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-[#7B6A58]/10 dark:bg-[#7B6A58]/20 flex items-center justify-center shrink-0">
                  <Zap size={26} className="text-[#7B6A58] dark:text-[#C5B39E]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#171717] dark:text-white font-heading">Ready to train smarter?</h3>
                  <p className="text-sm text-[#6B6B6B] dark:text-[#A3A3A3] font-body mt-0.5">
                    Start your free protocol — AI builds your entire fitness architecture in seconds.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <Link to="/signup">
                  <Button variant="accent" size="lg" className="font-heading whitespace-nowrap">
                    Start Free Protocol <ArrowRight size={17} />
                  </Button>
                </Link>
                <Link to="/login">
                  <Button variant="outline" size="lg" className="font-heading whitespace-nowrap">
                    Sign In
                  </Button>
                </Link>
              </div>
            </div>
          </BentoCard>

        </div>
      </div>
    </section>
  );
};

export default AiBentoSection;
