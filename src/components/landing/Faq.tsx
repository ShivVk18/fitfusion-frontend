"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { cn } from "@/lib/utils";

const QUESTIONS = [
  {
    q: "Is FitFusion really free?",
    a: "Yes. No paywall, no ads, no trial. The voice and other heavy work run on your phone, so it costs us very little.",
  },
  {
    q: "Does the voice timer work offline?",
    a: "Yes. The voice downloads once, the first time you use the timer. After that it stays on your phone and works without internet.",
  },
  {
    q: "I'm vegetarian or eggetarian. Will it work for me?",
    a: "Yes. Veg, eggetarian, non-veg, vegan and pescatarian are all supported. You only see food you eat.",
  },
  {
    q: "My mess menu changes every day. Then what?",
    a: "Type today's menu in a few seconds. The list already knows common mess dishes. Photo scan is coming soon.",
  },
  {
    q: "Will it work in a basic gym?",
    a: "Yes. Tell us what your gym has, and your split only uses that. No gym at all works too.",
  },
];

export function FaqList() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className="space-y-3">
      {QUESTIONS.map(({ q, a }, i) => {
        const isOpen = open === i;
        return (
          <li key={q} className="rounded-[26px] bg-card">
            <h3 className="text-lg tracking-normal">
              <button
                type="button"
                id={`faq-q-${i}`}
                aria-expanded={isOpen}
                aria-controls={`faq-a-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex min-h-[76px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium sm:px-7"
              >
                {q}
                <span
                  aria-hidden
                  className={cn(
                    "grid size-11 shrink-0 place-items-center rounded-full transition-colors duration-300",
                    isOpen ? "bg-lime text-night" : "border border-[var(--black-edge)] bg-night text-white"
                  )}
                >
                  {isOpen ? <Minus className="size-5" /> : <Plus className="size-5" />}
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <m.div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[60ch] px-5 pb-6 text-muted sm:px-7">{a}</p>
                </m.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
