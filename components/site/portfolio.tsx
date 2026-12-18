"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Realisation } from "@/lib/types";
import { portfolioCategories } from "@/lib/content";
import { Icon } from "./icons";

export function PortfolioGrid({ items }: { items: Realisation[] }) {
  const [filter, setFilter] = useState<string>("all");
  const shown = filter === "all" ? items : items.filter((i) => i.category === filter);
  const tabs = [{ key: "all", label: "Tous" }, ...portfolioCategories];
  return (
    <>
      <div role="tablist" aria-label="Filtrer par catégorie" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
        {tabs.map((t) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={filter === t.key}
            onClick={() => setFilter(t.key)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${filter === t.key ? "bg-night text-ivory" : "bg-white text-night/70 shadow-soft hover:text-night"}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((r) => (
            <motion.div key={r.slug} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.25 }}>
              <Link href={`/realisations/${r.slug}`} className="group flex h-full flex-col rounded-3xl bg-white p-7 shadow-soft transition hover:-translate-y-1 hover:shadow-lift">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-night/50">{r.sector}</span>
                  <span className={`rounded-full px-2.5 py-1 ${r.status === "livre" ? "bg-emerald text-white" : "bg-emerald/10 text-emerald-700"}`}>
                    {r.status === "livre" ? "Livré" : "En cours de développement"}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold">{r.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-night/65">{r.summary}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {r.technologies.map((t) => (
                    <span key={t} className="rounded-md bg-ivory px-2 py-1 text-xs text-night/70">
                      {t}
                    </span>
                  ))}
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
                  Étude de cas <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {shown.length === 0 && <p className="mt-10 rounded-3xl bg-white p-10 text-center text-night/60 shadow-soft">Aucune réalisation publiée dans cette catégorie pour le moment.</p>}
    </>
  );
}
