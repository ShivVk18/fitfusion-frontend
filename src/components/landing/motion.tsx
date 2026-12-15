"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, useInView, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { cn } from "@/lib/utils";

const EASE = [0.2, 0.7, 0.2, 1] as const;

/** True from the `sm` breakpoint up. Drift and other ambient loops stay off on phones. */
function useWideEnough() {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const query = matchMedia("(width >= 641px)");
    const update = () => setWide(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return wide;
}

/** Headline that rises in one word at a time. The full text is always in the DOM for SEO and screen readers. */
export function WordRise({ lines, className }: { lines: string[]; className?: string }) {
  let n = 0;
  return (
    <h1 className={className}>
      {lines.map((line, li) => (
        <span key={li} className="block">
          {line.split(" ").map((word, wi) => (
            <span key={wi} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
              <m.span
                className="inline-block"
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.1 + n++ * 0.06, ease: EASE }}
              >
                {word}
              </m.span>
              {" "}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}

/** Floats a hero card up and down on a slow loop. Each card gets its own phase. Off on phones. */
export function Drift({ phase = 0, index = 0, children, className }: { phase?: number; index?: number; children: React.ReactNode; className?: string }) {
  const wide = useWideEnough();
  return (
    <m.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.5 + index * 0.08, ease: EASE }}
      className={className}
    >
      <m.div
        className="h-full"
        animate={wide ? { y: [0, -12, 0] } : { y: 0 }}
        transition={wide ? { duration: 8, repeat: Infinity, ease: "easeInOut", delay: phase } : { duration: 0.3 }}
      >
        {children}
      </m.div>
    </m.div>
  );
}

/** The two hero curves draw themselves in, then a lime "pace" dot rides the top one. */
export function HeroLines({ className }: { className?: string }) {
  const still = useReducedMotion();
  const top = "M0 190C150 90 270 90 420 180S700 290 860 190 1110 70 1240 150";
  const low = "M0 250C170 170 300 160 450 230S740 330 900 240 1130 140 1240 210";
  return (
    <svg aria-hidden viewBox="0 0 1240 320" preserveAspectRatio="none" className={className} fill="none" strokeWidth="1.5">
      {[top, low].map((d, i) => (
        <m.path
          key={i}
          d={d}
          stroke="currentColor"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, delay: 0.3 + i * 0.25, ease: EASE }}
        />
      ))}
      {!still && (
        <circle r="5" className="fill-lime" style={{ offsetPath: `path("${top}")`, animation: "ff-pace 14s linear 2.4s infinite both" }} />
      )}
    </svg>
  );
}

/** A real 45-second rest countdown with a bar that drains linearly. Pauses when off screen. */
export function RestTimer({ from = 45 }: { from?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  const still = useReducedMotion();
  const [left, setLeft] = useState(from);

  useEffect(() => {
    if (!visible || still) return;
    const id = setInterval(() => setLeft((s) => (s <= 1 ? from : s - 1)), 1000);
    return () => clearInterval(id);
  }, [visible, still, from]);

  return (
    <div ref={ref}>
      <p className="big num mt-3 text-5xl">
        0:{String(left).padStart(2, "0")}
      </p>
      <div aria-hidden className="mt-4 h-1.5 overflow-hidden rounded-full bg-line">
        <div
          className="h-full rounded-full bg-olive"
          style={{ width: `${(left / from) * 100}%`, transition: left === from ? "none" : "width 1s linear" }}
        />
      </div>
    </div>
  );
}

const REP_LINES = ["3 more reps, bhai", "2 more, keep going", "Last one!", "Rest. Breathe."];

/** The voice coach's line, swapping every few seconds like it does mid-set. */
export function RepCall({ className }: { className?: string }) {
  const still = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (still) return;
    const id = setInterval(() => setI((n) => (n + 1) % REP_LINES.length), 2600);
    return () => clearInterval(id);
  }, [still]);
  return (
    <p className={cn("pill pill-lime relative overflow-hidden", className)}>
      <AnimatePresence mode="popLayout" initial={false}>
        <m.span
          key={i}
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -16, opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="inline-block"
        >
          {REP_LINES[i]}
        </m.span>
      </AnimatePresence>
    </p>
  );
}

/** Soft olive voice bars that breathe while the voice coach is on. */
export function VoiceWave({ on }: { on: boolean }) {
  const heights = [0.45, 0.8, 0.6, 1, 0.7, 0.9, 0.5, 0.75, 0.4];
  return (
    <div aria-hidden className="flex h-10 items-center gap-1.5">
      {heights.map((h, i) => (
        <m.span
          key={i}
          className={cn("block w-1.5 origin-center rounded-full", on ? "bg-lime" : "bg-muted/40")}
          style={{ height: "100%" }}
          initial={{ scaleY: 0.15 }}
          animate={on ? { scaleY: [0.2, h, 0.3, h * 0.8, 0.2] } : { scaleY: 0.15 }}
          transition={on ? { duration: 1.6, repeat: Infinity, ease: "easeInOut", delay: i * 0.09 } : { duration: 0.4 }}
        />
      ))}
    </div>
  );
}

/** Mess menu chips land one by one, then the coach adds its suggestion last, the way the builder works. */
export function MealChips({ items, suggestion, className }: { items: string[]; suggestion: string; className?: string }) {
  return (
    <m.ul
      aria-label="Sample plate"
      className={className}
      initial="hide"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
      variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } } }}
    >
      {items.map((item) => (
        <m.li
          key={item}
          className="pill pill-glass"
          variants={{ hide: { opacity: 0, y: 14, scale: 0.92 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: EASE } } }}
        >
          {item}
        </m.li>
      ))}
      <m.li
        className="pill pill-lime"
        variants={{
          hide: { opacity: 0, scale: 0.6 },
          show: { opacity: 1, scale: 1, transition: { delay: 0.5, type: "spring", stiffness: 260, damping: 16 } },
        }}
      >
        {suggestion}
      </m.li>
    </m.ul>
  );
}

/** A horizontal bar that grows from the left on first view. */
export function GrowBar({ ratio, index = 0 }: { ratio: number; index?: number }) {
  return (
    <div aria-hidden className="mt-2 h-2.5 rounded-full bg-line">
      <m.div
        className="h-full origin-left rounded-full bg-olive"
        style={{ width: `${ratio * 100}%` }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.2 + index * 0.12, ease: EASE }}
      />
    </div>
  );
}

/** A thin line across the three steps that fills as you scroll through them. Wide screens only. */
export function StepsProgress({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 60%"] });
  const fill = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), { stiffness: 120, damping: 30 });
  return (
    <div ref={ref} className="relative mt-10">
      <div aria-hidden className="mb-6 hidden h-1 overflow-hidden rounded-full bg-line wide:block">
        <m.div className="h-full origin-left rounded-full bg-olive" style={{ scaleX: fill }} />
      </div>
      {children}
    </div>
  );
}

/** The question rises, the coach "types", then the answer lands. Plays once. */
export function ChatPlay({ question, answer }: { question: string; answer: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const still = useReducedMotion();
  const [played, setStage] = useState(0);
  const stage = still ? 2 : played;

  useEffect(() => {
    if (!seen || still) return;
    const a = setTimeout(() => setStage(1), 700);
    const b = setTimeout(() => setStage(2), 2100);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [seen, still]);

  const bubble = { initial: { opacity: 0, y: 12, scale: 0.97 }, animate: { opacity: 1, y: 0, scale: 1 }, transition: { duration: 0.5, ease: EASE } };
  return (
    <div ref={ref} className="min-h-[190px] space-y-3">
      {seen || still ? (
        <m.p {...bubble} className="ml-auto w-fit max-w-[85%] origin-bottom-right rounded-[22px] rounded-br-md bg-ink px-4.5 py-3 text-bg">
          {question}
        </m.p>
      ) : (
        <p className="invisible ml-auto w-fit max-w-[85%] px-4.5 py-3">{question}</p>
      )}
      <AnimatePresence mode="wait">
        {stage === 1 && (
          <m.p
            key="typing"
            aria-label="Coach is typing"
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            {...bubble}
            className="flex w-fit gap-1.5 rounded-[22px] rounded-bl-md bg-chip px-5 py-4"
          >
            {[0, 1, 2].map((d) => (
              <m.span
                key={d}
                className="block size-2 rounded-full bg-muted"
                animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }}
              />
            ))}
          </m.p>
        )}
        {stage === 2 && (
          <m.p key="answer" {...bubble} className="w-fit max-w-[85%] origin-bottom-left rounded-[22px] rounded-bl-md bg-chip px-4.5 py-3">
            {answer}
          </m.p>
        )}
      </AnimatePresence>
      {/* Screen readers always get the whole exchange. */}
      {stage !== 2 && <p className="sr-only">{answer}</p>}
    </div>
  );
}

/** Recovery check-in: the answers light up as if tapped, landing on the one picked. */
export function CheckInDots({ items }: { items: Array<{ letter: string; label: string; on: boolean }> }) {
  const ref = useRef<HTMLUListElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.8 });
  const still = useReducedMotion();
  const picked = seen || still;
  return (
    <ul ref={ref} className="mt-6 flex gap-4">
      {items.map(({ letter, label, on }, i) => (
        <li key={letter} className="text-center text-sm text-muted">
          <m.span
            aria-hidden
            className={cn(
              "mb-2 grid size-13 place-items-center rounded-full text-lg transition-colors duration-500",
              on && picked ? "bg-lime text-night delay-700" : "bg-chip text-ink"
            )}
            animate={seen ? { scale: on ? [1, 1.15, 1] : [1, 1.08, 1] } : { scale: 1 }}
            transition={{ duration: on ? 0.5 : 0.35, delay: on ? 0.7 : 0.15 + i * 0.2 }}
          >
            {letter}
          </m.span>
          {label}
          {on && <span className="sr-only"> (picked)</span>}
        </li>
      ))}
    </ul>
  );
}
