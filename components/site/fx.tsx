"use client";

import { animate, motion, useInView, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { BRAND, MARK_DOT, MARK_PATH } from "@/lib/brand";
import { introDelay, LogoMark, useSafeReducedMotion } from "./motion";

const ease = [0.22, 1, 0.36, 1] as const;


/* ------------------------------------------------------------------ */
/* Écran d'introduction : le logo se dessine, puis le rideau se lève.  */
/* Joué une seule fois par session. CSS pur, donc visible dès le       */
/* premier affichage, avant même que React ne soit chargé.             */
/* ------------------------------------------------------------------ */

export function IntroSplash() {
  return (
    <>
      <div className="intro" aria-hidden="true">
        <svg viewBox="0 0 32 32" className="intro-mark">
          <defs>
            <linearGradient id="intro-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2C4A94" />
              <stop offset="100%" stopColor="#16295A" />
            </linearGradient>
            <linearGradient id="intro-st" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6FBFAA" />
              <stop offset="100%" stopColor="#278F76" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" rx="9" fill="url(#intro-bg)" stroke="#278F76" strokeOpacity="0.5" strokeWidth="0.4" />
          <path d={MARK_PATH} pathLength={1} fill="none" stroke="url(#intro-st)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle className="intro-dot" cx={MARK_DOT.cx} cy={MARK_DOT.cy} r={MARK_DOT.r} fill="#8FD3C1" />
        </svg>
        <p className="intro-word" aria-label={BRAND}>
          <span className="intro-roo">Roo</span>
          <span className="intro-bang">!</span>
        </p>
        <p className="intro-tag">Innover · Connecter · Développer</p>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Fonds                                                               */
/* ------------------------------------------------------------------ */

export function Aurora({ className = "" }: { className?: string }) {
  return (
    <div className={`aurora ${className}`} aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  );
}

/** Pose --mx / --my sur l'élément pour les effets qui suivent la souris (sans re-rendu React). */
function useMouseVars<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, []);
  return ref;
}

/** Calque de lumière qui suit la souris dans une section. */
export function Spotlight({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;
    const onMove = (e: PointerEvent) => {
      const r = parent.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    parent.addEventListener("pointermove", onMove);
    return () => parent.removeEventListener("pointermove", onMove);
  }, []);
  return <div ref={ref} aria-hidden="true" className={`spotlight pointer-events-none absolute inset-0 ${className}`} />;
}

/** Carte avec halo lumineux qui suit la souris. */
export function SpotCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useMouseVars<HTMLDivElement>();
  return (
    <div ref={ref} className={`spot-card ${className}`}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Compteur                                                            */
/* ------------------------------------------------------------------ */

export function CountUp({ to, className = "" }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useSafeReducedMotion();
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.round(v).toString());
  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      mv.set(to);
      return;
    }
    const c = animate(mv, to, { duration: 1.6, delay: introDelay() + 0.6, ease });
    return () => c.stop();
  }, [inView, reduce, to, mv]);
  return (
    <motion.span ref={ref} className={className}>
      {rounded}
    </motion.span>
  );
}

/* ------------------------------------------------------------------ */
/* Visuel du hero : le monogramme, grand, en verre, en 3D              */
/* ------------------------------------------------------------------ */

const orbitNodes = [
  { label: "Web", angle: -90 },
  { label: "Mobile", angle: -30 },
  { label: "API", angle: 30 },
  { label: "Cloud", angle: 90 },
  { label: "Data", angle: 150 },
  { label: "ERP", angle: 210 },
];

// Positions fixes (pas de Math.random : le rendu serveur et client doit être identique)
const sparks = [
  { x: 12, y: 30, s: 3, d: 0 },
  { x: 85, y: 18, s: 2, d: 1.2 },
  { x: 78, y: 82, s: 3, d: 2.1 },
  { x: 20, y: 75, s: 2, d: 0.6 },
  { x: 50, y: 6, s: 2, d: 1.7 },
  { x: 95, y: 52, s: 2, d: 2.6 },
  { x: 4, y: 55, s: 3, d: 3.1 },
  { x: 60, y: 94, s: 2, d: 0.9 },
];

export function HeroLogo() {
  const reduce = useSafeReducedMotion();
  const [paused, setPaused] = useState(false);
  const still = reduce || paused;
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 70, damping: 16 });
  const sy = useSpring(my, { stiffness: 70, damping: 16 });
  const rotY = useTransform(sx, (v) => v * 22);
  const rotX = useTransform(sy, (v) => v * -22);
  const shiftX = useTransform(sx, (v) => v * -14);
  const shiftY = useTransform(sy, (v) => v * -14);
  const d = introDelay();
  const R = 43;

  return (
    <div
      ref={ref}
      key={still ? "still" : "live"}
      className="relative mx-auto aspect-square w-full max-w-[360px] [perspective:1000px] sm:max-w-[540px]"
      onPointerMove={(e) => {
        if (still || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      {/* Halo principal : bleu royal + émeraude */}
      <div aria-hidden="true" className="absolute inset-[8%] translate-x-[8%] -translate-y-[6%] rounded-full bg-royal/25 blur-[80px]" />
      <motion.div
        aria-hidden="true"
        className="absolute inset-[18%] rounded-full bg-emerald/40 blur-[70px]"
        animate={still ? undefined : { scale: [1, 1.15, 1], opacity: [0.75, 1, 0.75] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Anneaux */}
      <motion.div aria-hidden="true" className="absolute inset-0" style={{ x: shiftX, y: shiftY }}>
        <motion.div
          className="absolute inset-[6%] rounded-full border border-dashed border-ivory/15"
          animate={still ? undefined : { rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-[20%] rounded-full border border-emerald/25"
          animate={still ? undefined : { rotate: -360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          <span className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-emerald-300 shadow-[0_0_20px_4px_#6FBFAA]" />
        </motion.div>
        <motion.div
          className="absolute inset-[32%] rounded-full border border-ivory/10"
          animate={still ? undefined : { rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
          <span className="absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-ivory shadow-[0_0_14px_3px_#F5F3EE]" />
        </motion.div>
        {sparks.map((p, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-emerald-300"
            style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.s, height: p.s, boxShadow: "0 0 10px 2px rgba(111,191,170,.8)" }}
            animate={still ? undefined : { opacity: [0, 1, 0], scale: [0.5, 1.4, 0.5] }}
            transition={{ duration: 3, delay: p.d, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </motion.div>

      {/* Liaisons */}
      <svg key={still ? "static" : "anim"} viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="hero-link" x1="0" x2="1">
            <stop offset="0%" stopColor="#6FBFAA" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#278F76" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        {orbitNodes.map((n, i) => {
          const a = (n.angle * Math.PI) / 180;
          const x2 = 50 + Math.cos(a) * R;
          const y2 = 50 + Math.sin(a) * R;
          return (
            <g key={n.label}>
              <motion.line
                x1="50"
                y1="50"
                x2={x2}
                y2={y2}
                stroke="url(#hero-link)"
                strokeWidth="0.3"
                initial={still ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.1, delay: d + 1 + i * 0.1, ease: "easeOut" }}
              />
              {!still && (
                <motion.circle
                  r="0.8"
                  fill="#F5F3EE"
                  initial={{ cx: 50, cy: 50, opacity: 0 }}
                  animate={{ cx: [50, x2], cy: [50, y2], opacity: [0, 1, 0] }}
                  transition={{ duration: 2.2, delay: d + 2.2 + i * 0.5, repeat: Infinity, repeatDelay: 2.4, ease: "easeInOut" }}
                />
              )}
            </g>
          );
        })}
      </svg>

      {/* Modules en orbite */}
      {orbitNodes.map((n, i) => {
        const a = (n.angle * Math.PI) / 180;
        return (
          <motion.div
            key={n.label}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${50 + Math.cos(a) * R}%`, top: `${50 + Math.sin(a) * R}%` }}
            initial={still ? false : { opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 220, damping: 15, delay: d + 1.3 + i * 0.1 }}
          >
            <motion.div
              className="flex items-center gap-2 rounded-full bg-night-700/80 px-3.5 py-2 text-xs font-semibold text-ivory shadow-lift ring-1 ring-ivory/15 backdrop-blur-md"
              animate={still ? undefined : { y: [0, i % 2 ? 6 : -6, 0] }}
              transition={{ duration: 4 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ scale: 1.12 }}
            >
              <span className="size-2 rounded-full bg-emerald-300 shadow-[0_0_10px_#6FBFAA]" />
              {n.label}
            </motion.div>
          </motion.div>
        );
      })}

      {/* Le logo */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
          initial={still ? false : { scale: 0.4, opacity: 0, rotate: -20 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 110, damping: 13, delay: d + 0.15 }}
        >
          <motion.div
            className="relative"
            animate={still ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            {!still &&
              [0, 1].map((k) => (
                <motion.span
                  key={k}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-[28%] ring-2 ring-emerald-300/50"
                  animate={{ scale: [1, 1.6], opacity: [0.7, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeOut", delay: d + 1.8 + k * 1.5 }}
                />
              ))}
            {/* Ombre portée « au sol » */}
            <span aria-hidden="true" className="absolute -bottom-10 left-1/2 h-6 w-3/4 -translate-x-1/2 rounded-full bg-black/50 blur-xl" />
            <div className="logo-gloss relative rounded-[28%] shadow-[0_40px_90px_-20px_rgba(39,143,118,0.85),inset_0_1px_0_rgba(255,255,255,0.2)] ring-1 ring-emerald-300/40">
              <LogoMark className="block size-40 sm:size-52" delay={d + 0.4} />
            </div>
          </motion.div>
        </motion.div>
      </div>
      {!reduce && (
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          aria-pressed={paused}
          aria-label={paused ? "Relancer l'animation" : "Mettre l'animation en pause"}
          title={paused ? "Relancer l'animation" : "Mettre l'animation en pause"}
          className="absolute bottom-2 right-2 z-10 flex size-9 items-center justify-center rounded-full bg-night-700/70 text-ivory/70 ring-1 ring-ivory/15 backdrop-blur transition hover:text-ivory hover:ring-emerald-300/50"
        >
          {paused ? (
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
              <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
            </svg>
          )}
        </button>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section de marque pilotée par le défilement                         */
/* ------------------------------------------------------------------ */

const pillars = [
  { word: "Innover", text: "Imaginer des solutions utiles, pensées pour vos réalités et celles de vos clients." },
  { word: "Connecter", text: "Relier les personnes, les entreprises et les services, partout où ils se trouvent." },
  { word: "Développer", text: "Construire, déployer et faire grandir vos outils, avec vous, dans la durée." },
];

function Pillar({ p, i, progress }: { p: (typeof pillars)[number]; i: number; progress: MotionValue<number> }) {
  const start = 0.12 + i * 0.27;
  const end = start + 0.27;
  const opacity = useTransform(progress, [start - 0.12, start, end - 0.04, end + 0.08], [0.25, 1, 1, i === 2 ? 1 : 0.25]);
  const x = useTransform(progress, [start - 0.12, start], [30, 0]);
  const bar = useTransform(progress, [start, end], [0, 1]);
  return (
    <motion.div style={{ opacity, x }} className="relative pl-8">
      <span className="absolute left-0 top-2 h-[calc(100%-0.5rem)] w-px bg-ivory/10">
        <motion.span className="absolute inset-x-0 top-0 h-full origin-top bg-emerald-300" style={{ scaleY: bar }} />
      </span>
      <p className="font-display text-xs font-bold tracking-[0.3em] text-emerald-300">0{i + 1}</p>
      <h3 className="mt-1 font-display text-3xl font-extrabold text-ivory sm:text-6xl">{p.word}</h3>
      <p className="mt-3 max-w-md text-base leading-relaxed text-ivory/65 sm:text-lg">{p.text}</p>
    </motion.div>
  );
}

export function BrandScroll() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });
  const draw = useTransform(p, [0.02, 0.35], [0, 1]);
  const dot = useTransform(p, [0.38, 0.45], [0, 1]);
  const rotate = useTransform(p, [0, 1], [-14, 10]);
  const scale = useTransform(p, [0, 0.35, 1], [0.85, 1, 1.08]);
  const glow = useTransform(p, [0, 0.5, 1], [0.3, 0.9, 0.6]);
  const links = useTransform(p, [0.4, 0.65], [0, 1]);
  const satellites = useTransform(p, [0.4, 0.6], [0, 1]);

  const sats = [
    { x: -16, y: -12 },
    { x: 50, y: -16 },
    { x: 52, y: 46 },
    { x: -18, y: 44 },
  ];

  return (
    <section ref={ref} className="relative h-[260vh] bg-night-900 lg:h-[300vh]" aria-label="Notre signature : Innover, Connecter, Développer">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden pt-16 lg:pt-0">
        <Aurora className="opacity-60" />
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
          {/* Logo qui se construit au défilement */}
          <div className="relative mx-auto flex aspect-square w-[min(62vw,40vh)] items-center justify-center lg:w-[min(42vw,72vh)]">
            <div aria-hidden="true" className="absolute inset-[5%] -translate-x-[10%] rounded-full bg-royal/30 blur-[100px]" />
            <motion.div aria-hidden="true" className="absolute inset-[18%] rounded-full bg-emerald blur-[90px]" style={{ opacity: glow }} />
            <motion.svg viewBox="-26 -26 84 84" className="relative h-full w-full overflow-visible" style={{ rotate, scale }} aria-hidden="true">
              <defs>
                <linearGradient id="bs-bg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#2C4A94" />
                  <stop offset="100%" stopColor="#16295A" />
                </linearGradient>
                <linearGradient id="bs-st" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#B8E3D7" />
                  <stop offset="50%" stopColor="#6FBFAA" />
                  <stop offset="100%" stopColor="#278F76" />
                </linearGradient>
              </defs>
              {/* Connecter : satellites reliés au monogramme */}
              {sats.map((s, i) => (
                <g key={i}>
                  <motion.line x1="16" y1="16" x2={s.x} y2={s.y} stroke="#6FBFAA" strokeOpacity="0.5" strokeWidth="0.3" style={{ pathLength: links }} />
                  <motion.circle cx={s.x} cy={s.y} r="2" fill="#6FBFAA" style={{ scale: satellites, opacity: satellites }} />
                </g>
              ))}
              <rect width="32" height="32" rx="9" fill="url(#bs-bg)" stroke="#278F76" strokeOpacity="0.6" strokeWidth="0.3" />
              <path d={MARK_PATH} fill="none" stroke="#F5F3EE" strokeOpacity="0.08" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
              <motion.path
                d={MARK_PATH}
                fill="none"
                stroke="url(#bs-st)"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ pathLength: draw }}
              />
              <motion.circle cx={MARK_DOT.cx} cy={MARK_DOT.cy} r={MARK_DOT.r} fill="#B8E3D7" style={{ scale: dot, opacity: dot, transformOrigin: `${MARK_DOT.cx}px ${MARK_DOT.cy}px` }} />
            </motion.svg>
          </div>

          {/* Les trois piliers */}
          <div className="flex flex-col gap-5 sm:gap-10">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ivory/50">Notre signature</p>
            {pillars.map((pl, i) => (
              <Pillar key={pl.word} p={pl} i={i} progress={p} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
