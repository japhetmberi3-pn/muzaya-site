"use client";

import { useState } from "react";
import type { Article } from "@/lib/types";
import { ArticleCard } from "@/components/site/cards";

export function ArticleFilter({ articles, categories }: { articles: Article[]; categories: { key: string; label: string }[] }) {
  const [cat, setCat] = useState("all");
  const used = categories.filter((c) => articles.some((a) => a.category === c.key));
  const shown = cat === "all" ? articles : articles.filter((a) => a.category === cat);
  return (
    <>
      {used.length > 1 && (
        <div className="-mx-5 mb-10 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
          {[{ key: "all", label: "Toutes" }, ...used].map((c) => (
            <button key={c.key} onClick={() => setCat(c.key)} aria-pressed={cat === c.key} className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium ${cat === c.key ? "bg-night text-ivory" : "bg-white text-night/70 shadow-soft"}`}>
              {c.label}
            </button>
          ))}
        </div>
      )}
      {shown.length ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((a) => (
            <ArticleCard key={a.slug} a={a} />
          ))}
        </div>
      ) : (
        <p className="rounded-3xl bg-white p-10 text-center text-night/60 shadow-soft">Aucun article publié pour le moment.</p>
      )}
    </>
  );
}
