import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./icons";
import { FadeIn, WordReveal } from "./motion";
import { Aurora, Spotlight } from "./fx";
import { Contours } from "./contours";
import { solutionStatusLabel } from "@/lib/content";
import { BRAND, MARK_DOT, MARK_PATH, WORD_GRADIENT } from "@/lib/brand";
import type { SolutionStatus } from "@/lib/types";

export function Logo({ light = false, size = "md", tagline = false }: { light?: boolean; size?: "md" | "lg"; tagline?: boolean }) {
  const big = size === "lg";
  return (
    <span className={`inline-flex items-center ${big ? "gap-4" : "gap-3"}`} aria-label={BRAND}>
      <svg viewBox="0 0 32 32" className={`${big ? "size-14" : "size-10"} drop-shadow-[0_6px_18px_rgba(39,143,118,0.35)]`} aria-hidden="true">
        <defs>
          <linearGradient id={light ? "mz-logo-bg-l" : "mz-logo-bg-d"} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={light ? "#FBFAF7" : "#43484D"} />
            <stop offset="100%" stopColor={light ? "#ECE8DF" : "#232629"} />
          </linearGradient>
          <linearGradient id="mz-logo-st" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6FBFAA" />
            <stop offset="100%" stopColor="#278F76" />
          </linearGradient>
        </defs>
        <rect width="32" height="32" rx="9" fill={`url(#${light ? "mz-logo-bg-l" : "mz-logo-bg-d"})`} />
        <path d={MARK_PATH} fill="none" stroke="url(#mz-logo-st)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={MARK_DOT.cx} cy={MARK_DOT.cy} r={MARK_DOT.r} fill="#E3C27A" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`font-display font-extrabold tracking-[-0.02em] ${big ? "text-[2.6rem]" : "text-[1.7rem]"}`}>
          <span className="bg-clip-text pr-[0.02em] text-transparent" style={{ backgroundImage: WORD_GRADIENT[light ? "dark" : "light"] }}>
            RoO
          </span>
          <span className={light ? "text-gold-300 drop-shadow-[0_0_12px_rgba(227,194,122,0.5)]" : "text-gold"}>!</span>
        </span>
        {tagline && (
          <span className={`mt-1.5 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.28em] ${light ? "text-emerald-300" : "text-emerald"}`}>
            Innover · Connecter · Développer
          </span>
        )}
      </span>
    </span>
  );
}

type BtnProps = { href: string; children: ReactNode; variant?: "primary" | "ghost" | "light" | "outline"; className?: string };

export function ButtonLink({ href, children, variant = "primary", className = "" }: BtnProps) {
  const styles = {
    primary: "bg-emerald text-white hover:bg-emerald-700 shadow-[0_10px_30px_-10px_rgba(39,143,118,0.7)]",
    ghost: "text-night hover:bg-night/5",
    light: "bg-ivory text-night hover:bg-white",
    outline: "border border-ivory/30 text-ivory hover:bg-ivory/10",
  }[variant];
  return (
    <Link
      href={href}
      className={`btn-shine group/btn inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 [&_svg]:transition-transform hover:[&_svg]:translate-x-1 ${styles} ${className}`}
    >
      {children}
    </Link>
  );
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] ${light ? "text-emerald-300" : "text-emerald"}`}>
      <span className={`h-px w-6 ${light ? "bg-gold-300" : "bg-gold"}`} />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  light = false,
  center = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2 className={`text-3xl font-bold sm:text-4xl ${light ? "text-ivory" : "text-night"}`}>{title}</h2>
      {text && <p className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? "text-ivory/70" : "text-ink/80"}`}>{text}</p>}
    </div>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function StatusBadge({ status, dark = false }: { status: SolutionStatus; dark?: boolean }) {
  const style = {
    developpement: dark ? "bg-ivory/10 text-ivory ring-ivory/20" : "bg-night/5 text-night ring-night/15",
    lancement: dark ? "bg-emerald/20 text-emerald-300 ring-emerald/40" : "bg-emerald/10 text-emerald-700 ring-emerald/25",
    disponible: "bg-emerald text-white ring-emerald",
  }[status];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ${style}`}>
      <span className={`size-1.5 rounded-full ${status === "disponible" ? "bg-white" : "bg-emerald"}`} />
      {solutionStatusLabel[status]}
    </span>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
  children,
  breadcrumb,
}: {
  eyebrow: string;
  title: ReactNode;
  text?: ReactNode;
  children?: ReactNode;
  breadcrumb?: ReactNode;
}) {
  return (
    <section className="bg-graphite relative overflow-hidden pb-24 pt-36 text-ivory sm:pt-44">
      <Contours />
      <Aurora className="opacity-40" />
      <Spotlight />
      <svg viewBox="0 0 32 32" className="pointer-events-none absolute -bottom-20 -right-16 size-[22rem] sm:size-[30rem]" aria-hidden="true">
        <defs>
          <linearGradient id="ph-st" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6FBFAA" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#278F76" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <path d={MARK_PATH} fill="none" stroke="url(#ph-st)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={MARK_DOT.cx} cy={MARK_DOT.cy} r={MARK_DOT.r} fill="#6FBFAA" fillOpacity="0.25" />
      </svg>
      <Container className="relative">
        {breadcrumb && <FadeIn className="mb-8">{breadcrumb}</FadeIn>}
        <FadeIn>
          <Eyebrow light>{eyebrow}</Eyebrow>
        </FadeIn>
        <h1 className="font-condensed max-w-4xl text-5xl font-semibold uppercase leading-[1] sm:text-6xl lg:text-[84px]">
          {typeof title === "string" ? <WordReveal text={title} delay={0.1} /> : <FadeIn delay={0.1}>{title}</FadeIn>}
        </h1>
        {text && (
          <FadeIn delay={0.35}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ivory/70">{text}</p>
          </FadeIn>
        )}
        {children && <FadeIn delay={0.5}>{children}</FadeIn>}
      </Container>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-emerald/60 to-transparent" />
    </section>
  );
}

export function CheckList({ items, light = false }: { items: string[]; light?: boolean }) {
  return (
    <ul className="space-y-2.5">
      {items.map((it) => (
        <li key={it} className={`flex gap-3 text-sm leading-relaxed ${light ? "text-ivory/80" : "text-ink/85"}`}>
          <Icon name="check" className="mt-0.5 size-4 shrink-0 text-emerald" />
          {it}
        </li>
      ))}
    </ul>
  );
}

export function ScreenshotPlaceholder({ name }: { name: string }) {
  return (
    <div className="bg-graphite relative flex aspect-[16/10] flex-col items-center justify-center overflow-hidden rounded-[2rem] px-6 text-center text-ivory sm:aspect-[21/9]">
      <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-emerald/20 blur-3xl" aria-hidden="true" />
      <div className="relative grid w-full max-w-md grid-cols-3 gap-3 opacity-60" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-20 rounded-xl border border-dashed border-ivory/25 bg-ivory/[0.03] sm:h-28">
            <div className="mx-3 mt-3 h-2 w-1/2 rounded-full bg-ivory/15" />
            <div className="mx-3 mt-2 h-2 w-3/4 rounded-full bg-ivory/10" />
          </div>
        ))}
      </div>
      <p className="relative mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">En cours de conception</p>
      <p className="relative mt-3 max-w-md text-sm leading-relaxed text-ivory/75">
        Les premiers écrans de {name} seront publiés ici dès la première version testable.
      </p>
      <Link
        href="/contact"
        className="relative mt-5 text-sm font-semibold text-emerald-300 underline-offset-4 hover:underline"
      >
        Être tenu informé
      </Link>
    </div>
  );
}

/** Squelette affiché pendant qu'une page dépendant de l'URL se charge (navigation instantanée). */
export function PageShell() {
  return (
    <section className="relative min-h-[70svh] overflow-hidden bg-graphite pb-24 pt-36 sm:pt-44" aria-busy="true">
      <Container>
        <span className="sr-only">Chargement de la page…</span>
        <div className="h-4 w-40 animate-pulse rounded-full bg-ivory/10" />
        <div className="mt-8 h-14 max-w-xl animate-pulse rounded-2xl bg-ivory/10" />
        <div className="mt-6 h-5 max-w-2xl animate-pulse rounded-full bg-ivory/10" />
      </Container>
    </section>
  );
}
