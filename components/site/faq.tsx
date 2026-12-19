"use client";

import { ldJson } from "@/lib/seo";
import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";

type Item = { q: string; a: string };

/** Questions fréquentes en accordéon, avec données structurées FAQPage pour le référencement. */
export function Faq({ items, light = false }: { items: Item[]; light?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({ "@type": "Question", name: it.q, acceptedAnswer: { "@type": "Answer", text: it.a } })),
  };

  return (
    <div className="space-y-3">
      {items.map((it, i) => {
        const isOpen = open === i;
        const btnId = `${base}-q${i}`;
        const panelId = `${base}-a${i}`;
        return (
          <div
            key={it.q}
            className={`overflow-hidden rounded-2xl transition-colors duration-300 ${
              light
                ? isOpen
                  ? "bg-night-700/70 ring-1 ring-emerald-300/30"
                  : "bg-night-700/40 ring-1 ring-ivory/10"
                : isOpen
                  ? "bg-white shadow-lift ring-1 ring-emerald/20"
                  : "bg-white/70 shadow-soft ring-1 ring-night/5"
            }`}
          >
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className={`flex w-full items-center justify-between gap-6 px-6 py-5 text-left font-display text-base font-bold sm:text-lg ${
                  light ? "text-ivory" : "text-night"
                }`}
              >
                {it.q}
                <motion.span
                  aria-hidden="true"
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={`flex size-8 shrink-0 items-center justify-center rounded-full text-xl leading-none ${
                    isOpen ? "bg-emerald text-white" : light ? "bg-ivory/10 text-ivory" : "bg-emerald/10 text-emerald"
                  }`}
                >
                  +
                </motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className={`px-6 pb-6 leading-relaxed ${light ? "text-ivory/75" : "text-ink/80"}`}>{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(jsonLd)} />
    </div>
  );
}
