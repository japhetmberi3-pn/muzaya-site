import Link from "next/link";
import Image from "next/image";
import type { Article, Solution } from "@/lib/types";
import { articleCategories } from "@/lib/content";
import { Icon } from "./icons";
import { StatusBadge } from "./ui";

export function SolutionCard({ s, dark = false }: { s: Solution; dark?: boolean }) {
  return (
    <Link
      href={`/solutions/${s.slug}`}
      className={`group flex h-full flex-col rounded-3xl p-7 transition-all hover:-translate-y-1 ${
        dark ? "bg-night-700/60 ring-1 ring-ivory/10 hover:ring-emerald/50" : "bg-white shadow-soft hover:shadow-lift"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className={`flex size-12 items-center justify-center rounded-2xl font-display text-lg font-extrabold ${dark ? "bg-emerald text-white" : "bg-night text-ivory"}`}>
          {s.name.charAt(0)}
        </div>
        <StatusBadge status={s.status} dark={dark} />
      </div>
      <h3 className={`mt-6 text-xl font-bold ${dark ? "text-ivory" : "text-night"}`}>{s.name}</h3>
      <p className={`mt-1 text-sm font-medium ${dark ? "text-emerald-300" : "text-emerald"}`}>{s.tagline}</p>
      <p className={`mt-4 flex-1 text-sm leading-relaxed ${dark ? "text-ivory/65" : "text-night/65"}`}>{s.summary}</p>
      <span className={`mt-6 inline-flex items-center gap-2 text-sm font-semibold ${dark ? "text-ivory" : "text-night"}`}>
        Voir la fiche
        <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

export const categoryLabel = (key: string) => articleCategories.find((c) => c.key === key)?.label ?? key;

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

export function ArticleCard({ a }: { a: Article }) {
  return (
    <Link href={`/actualites/${a.slug}`} className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[16/9] overflow-hidden bg-night">
        {a.cover ? (
          <Image src={a.cover} alt="" fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(min-width: 1024px) 33vw, 100vw" />
        ) : (
          <div className="bg-grid absolute inset-0 flex items-end bg-gradient-to-br from-night to-night-700 p-6">
            <span className="font-display text-sm font-bold uppercase tracking-[0.2em] text-emerald-300">{categoryLabel(a.category)}</span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-medium text-night/50">
          {categoryLabel(a.category)} · {formatDate(a.publishedAt)}
        </p>
        <h3 className="mt-2 text-lg font-bold leading-snug group-hover:text-emerald">{a.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-night/65">{a.excerpt}</p>
      </div>
    </Link>
  );
}
