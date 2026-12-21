"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { experiences, type Experience } from "@/lib/content";
import { Browser, Phone } from "./frames";
import { Icon } from "./icons";
import { useSafeReducedMotion } from "./motion";

type WithShots = Experience & { shots: NonNullable<Experience["shots"]> };
const items = experiences.filter((e): e is WithShots => !!e.shots);

/** Vitrine des captures réelles, domaine par domaine (noms et logos des projets masqués). */
export function ExperienceShowcase() {
  const [active, setActive] = useState(0);
  const reduce = useSafeReducedMotion();
  const e = items[active];
  if (!e) return null;

  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-graphite p-5 text-ivory ring-1 ring-white/5 sm:p-8 lg:p-10">
      <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-emerald/25 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-32 left-1/4 size-80 rounded-full bg-gold-300/10 blur-3xl" aria-hidden="true" />

      <div className="relative flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">En images</p>
        <div role="tablist" aria-label="Domaines" className="grid w-full grid-cols-2 gap-1.5 rounded-2xl bg-black/20 p-1.5 ring-1 ring-white/10 sm:flex sm:w-auto sm:rounded-full">
          {items.map((it, i) => (
            <button
              key={it.domain}
              role="tab"
              type="button"
              aria-selected={i === active}
              aria-controls="showcase-panel"
              onClick={() => setActive(i)}
              className={`relative flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                i === active ? "text-night-900" : "text-ivory/75 hover:text-ivory"
              }`}
            >
              {i === active && (
                <motion.span layoutId="showcase-pill" className="absolute inset-0 rounded-full bg-ivory" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
              )}
              <Icon name={it.icon} className="relative size-4" />
              <span className="relative">{it.shots.label}</span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={e.domain}
          id="showcase-panel"
          role="tabpanel"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-8 grid items-center gap-10 lg:mt-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)]"
        >
          <div>
            <h3 className="font-condensed text-3xl font-semibold uppercase leading-none sm:text-4xl">{e.domain}</h3>
            <p className="mt-4 leading-relaxed text-ivory/75">{e.pitch}</p>
            <ul className="mt-6 space-y-2.5">
              {e.features.slice(0, 4).map((f) => (
                <li key={f} className="flex gap-2.5 text-sm leading-snug text-ivory/85">
                  <Icon name="check" className="mt-0.5 size-4 shrink-0 text-emerald-300" />
                  {f}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-xs text-ivory/50">Captures réelles de nos plateformes. Noms, logos et coordonnées masqués.</p>
          </div>

          {e.shots.kind === "web" ? (
            <div className="relative order-first pb-4 sm:pb-16 lg:order-none">
              <Browser shot={e.shots.main} priority={active === 0} />
              <Browser shot={e.shots.second} className="absolute -bottom-2 -left-3 hidden w-[46%] sm:block lg:-left-10" />
            </div>
          ) : (
            <div className="order-first flex items-end justify-center gap-4 pt-8 sm:gap-8 lg:order-none lg:pt-0">
              <Phone shot={e.shots.main} className="w-[46%] max-w-[260px]" />
              <Phone shot={e.shots.second} className="w-[42%] max-w-[240px] -translate-y-8" />
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
