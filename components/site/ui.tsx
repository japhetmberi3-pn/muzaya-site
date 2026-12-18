import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./icons";
import { FadeIn, WordReveal } from "./motion";
import { solutionStatusLabel } from "@/lib/content";
import type { SolutionStatus } from "@/lib/types";

export function Logo({ light = false, size = "md", tagline = false }: { light?: boolean; size?: "md" | "lg"; tagline?: boolean }) {
  const big = size === "lg";
  return (
    <span className={`inline-flex items-center ${big ? "gap-4" : "gap-3"}`} aria-label="MUZAYA">
      <svg viewBox="0 0 32 32" className={`${big ? "size-14" : "size-10"} drop-shadow-[0_6px_18px_rgba(39,143,118,0.35)]`} aria-hidden="true">
        <defs>
          <linearGradient id={light ? "mz-logo-bg-l" : "mz-logo-bg-d"} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={light ? "#FBFAF7" : "#1F3150"} />
            <stop offset="100%" stopColor={light ? "#ECE8DF" : "#0D1727"} />
          </linearGradient>
          <linearGradient id="mz-logo-st" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6FBFAA" />
            <stop offset="100%" stopColor="#278F76" />
          </linearGradient>
        </defs>
        <rect width="32" height="32" rx="9" fill={`url(#${light ? "mz-logo-bg-l" : "mz-logo-bg-d"})`} />
        <path d="M8 22V10l8 7 8-7v12" fill="none" stroke="url(#mz-logo-st)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="16" cy="17" r="1.6" fill="#6FBFAA" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`font-display font-extrabold tracking-[0.16em] ${big ? "text-3xl" : "text-xl"} ${light ? "text-ivory" : "text-night"}`}>MUZAYA</span>
        {tagline && (
          <span className={`mt-1.5 text-[10px] font-semibold uppercase tracking-[0.28em] ${light ? "text-emerald-300" : "text-emerald"}`}>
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
      className={`group/btn inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 [&_svg]:transition-transform hover:[&_svg]:translate-x-1 ${styles} ${className}`}
    >
      {children}
    </Link>
  );
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] ${light ? "text-emerald-300" : "text-emerald"}`}>
      <span className="h-px w-6 bg-current" />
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
      {text && <p className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? "text-ivory/70" : "text-night/70"}`}>{text}</p>}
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

export function PageHero({ eyebrow, title, text, children }: { eyebrow: string; title: ReactNode; text?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-night pb-20 pt-36 text-ivory sm:pt-40">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
      <div className="absolute -right-40 -top-40 size-[520px] rounded-full bg-emerald/20 blur-3xl" />
      <svg viewBox="0 0 32 32" className="pointer-events-none absolute -bottom-24 right-[-4rem] size-[26rem] opacity-[0.06]" aria-hidden="true">
        <path d="M8 22V10l8 7 8-7v12" fill="none" stroke="#F5F3EE" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <Container className="relative">
        <FadeIn>
          <Eyebrow light>{eyebrow}</Eyebrow>
        </FadeIn>
        <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-6xl">
          {typeof title === "string" ? <WordReveal text={title} delay={0.1} /> : <FadeIn delay={0.1}>{title}</FadeIn>}
        </h1>
        {text && (
          <FadeIn delay={0.35}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ivory/70">{text}</p>
          </FadeIn>
        )}
        {children && <FadeIn delay={0.5}>{children}</FadeIn>}
      </Container>
    </section>
  );
}

export function CheckList({ items, light = false }: { items: string[]; light?: boolean }) {
  return (
    <ul className="space-y-2.5">
      {items.map((it) => (
        <li key={it} className={`flex gap-3 text-sm leading-relaxed ${light ? "text-ivory/80" : "text-night/80"}`}>
          <Icon name="check" className="mt-0.5 size-4 shrink-0 text-emerald" />
          {it}
        </li>
      ))}
    </ul>
  );
}

export function ScreenshotPlaceholder({ name }: { name: string }) {
  return (
    <div className="bg-grid-dark flex aspect-[16/10] items-center justify-center rounded-2xl border border-dashed border-night/20 bg-ivory-50">
      <p className="px-6 text-center text-sm text-night/50">Captures d&apos;écran de {name} publiées prochainement.</p>
    </div>
  );
}
