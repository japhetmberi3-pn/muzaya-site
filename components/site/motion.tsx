"use client";

import {
  MotionConfig,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

const noopSubscribe = () => () => {};

/**
 * Préférence « réduire les animations », mais seulement après l'hydratation :
 * pendant le rendu serveur et la première passe client, on renvoie toujours `false`
 * pour que le HTML soit identique des deux côtés (sinon erreur d'hydratation).
 */
export function useSafeReducedMotion() {
  const pref = useReducedMotion();
  const hydrated = useSyncExternalStore(noopSubscribe, () => true, () => false);
  return hydrated ? !!pref : false;
}

/** Respecte la préférence système : animations de transformation coupées pour qui l'a demandé. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/* ------------------------------------------------------------------ */
/* Apparitions                                                         */
/* ------------------------------------------------------------------ */

type Dir = "up" | "down" | "left" | "right" | "none";
const offset = (d: Dir, n = 28) =>
  ({ up: { y: n }, down: { y: -n }, left: { x: n }, right: { x: -n }, none: {} })[d];

/** Apparition au défilement (filet de sécurité : visible après 2,5 s quoi qu'il arrive). */
export function Reveal({
  children,
  delay = 0,
  className = "",
  from = "up",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  from?: Dir;
}) {
  const reduce = useSafeReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  const [fallback, setFallback] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setFallback(true), 2500);
    return () => clearTimeout(t);
  }, []);
  const shown = inView || fallback;
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduce ? false : { opacity: 0, filter: "blur(6px)", ...offset(from) }}
      animate={shown ? { opacity: 1, x: 0, y: 0, filter: "blur(0px)" } : undefined}
      transition={{ duration: 0.75, delay: inView ? delay : 0, ease }}
    >
      {children}
    </motion.div>
  );
}

const staggerParent: Variants = {
  hidden: {},
  show: (gap: number = 0.08) => ({ transition: { staggerChildren: gap, delayChildren: 0.05 } }),
};
const staggerChild: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease } },
};

/** Conteneur qui fait apparaître ses enfants <StaggerItem> l'un après l'autre. */
export function Stagger({
  children,
  className = "",
  gap = 0.08,
  as = "div",
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  gap?: number;
  as?: "div" | "ol" | "ul";
  immediate?: boolean;
}) {
  const reduce = useSafeReducedMotion();
  const Comp = motion[as];
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });
  const [fallback, setFallback] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setFallback(true), 2500);
    return () => clearTimeout(t);
  }, []);
  const shown = immediate || inView || fallback;
  return (
    <Comp
      ref={ref as never}
      className={className}
      variants={staggerParent}
      custom={gap}
      initial={reduce ? false : "hidden"}
      animate={shown ? "show" : "hidden"}
    >
      {children}
    </Comp>
  );
}

export function StaggerItem({ children, className = "", as = "div" }: { children: ReactNode; className?: string; as?: "div" | "li" }) {
  const Comp = motion[as];
  return (
    <Comp className={className} variants={staggerChild}>
      {children}
    </Comp>
  );
}

/** Titre révélé mot à mot. */
export function WordReveal({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  const reduce = useSafeReducedMotion();
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom" aria-hidden="true">
          <motion.span
            className="inline-block"
            initial={reduce ? false : { y: "105%", rotate: 4 }}
            animate={{ y: "0%", rotate: 0 }}
            transition={{ duration: 0.8, delay: delay + i * 0.06, ease }}
          >
            {w}
            {i < words.length - 1 ? "\u00a0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** Fondu simple au montage (pour les héros de page). */
export function FadeIn({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useSafeReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Interactions                                                        */
/* ------------------------------------------------------------------ */

/** Attire légèrement l'élément vers le curseur. */
export function Magnetic({ children, strength = 0.25, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
  const reduce = useSafeReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 220, damping: 16 });
  const y = useSpring(0, { stiffness: 220, damping: 16 });
  return (
    <motion.div
      ref={ref}
      className={`inline-flex [&>*]:flex-1 ${className}`}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      whileTap={{ scale: 0.96 }}
    >
      {children}
    </motion.div>
  );
}

/** Carte qui s'incline doucement en suivant la souris. */
export function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduce = useSafeReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(0, { stiffness: 180, damping: 18 });
  const ry = useSpring(0, { stiffness: 180, damping: 18 });
  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 8);
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 8);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/** Barre de progression de lecture en haut de page. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  return <motion.div aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-emerald via-emerald-300 to-emerald" style={{ scaleX }} />;
}

/** Bande défilante continue. */
export function Marquee({ items, className = "" }: { items: string[]; className?: string }) {
  const reduce = useSafeReducedMotion();
  const row = [...items, ...items];
  return (
    <div className={`relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] ${className}`}>
      <motion.ul
        className="flex shrink-0 items-center gap-10 pr-10"
        animate={reduce ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
      >
        {row.map((it, i) => (
          <li key={i} className="flex shrink-0 items-center gap-10 whitespace-nowrap font-display text-lg font-bold text-night/70 sm:text-xl" aria-hidden={i >= items.length}>
            {it}
            <LogoMarkStatic className="size-5 opacity-60" />
          </li>
        ))}
      </motion.ul>
    </div>
  );
}

/** Élément décoratif qui se déplace légèrement au défilement. */
export function Parallax({ children, className = "", amount = 60 }: { children?: ReactNode; className?: string; amount?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useSafeReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [amount, -amount]);
  return (
    <motion.div ref={ref} className={className} style={{ y }}>
      {children}
    </motion.div>
  );
}

/** Ligne qui se dessine de gauche à droite à l'entrée dans l'écran. */
export function DrawLine({ className = "" }: { className?: string }) {
  const reduce = useSafeReducedMotion();
  return (
    <motion.span
      aria-hidden="true"
      className={`block origin-left ${className}`}
      initial={reduce ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 1.4, ease }}
    />
  );
}

/** Soulignement « fait main » qui se trace sous un mot. */
export function Scribble({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduce = useSafeReducedMotion();
  return (
    <span className={`relative inline-block whitespace-nowrap ${className}`}>
      {children}
      <svg viewBox="0 0 200 14" preserveAspectRatio="none" className="pointer-events-none absolute -bottom-1 left-0 h-[0.35em] w-full" aria-hidden="true">
        <motion.path
          d="M3 9c40-6 90-8 140-5 18 1 36 3 54 6"
          fill="none"
          stroke="#278F76"
          strokeWidth="4"
          strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.6, ease: "easeInOut" }}
        />
      </svg>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Logo                                                                */
/* ------------------------------------------------------------------ */

const M_PATH = "M8 22V10l8 7 8-7v12";

function LogoMarkStatic({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path d={M_PATH} fill="none" stroke="#278F76" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Monogramme MUZAYA animé : le « M » se trace au chargement,
 * puis réagit au survol (léger rebond + halo).
 */
export function LogoMark({
  className = "size-9",
  light = false,
  draw = true,
  delay = 0,
}: {
  className?: string;
  light?: boolean;
  draw?: boolean;
  delay?: number;
}) {
  const reduce = useSafeReducedMotion();
  const animateDraw = draw && !reduce;
  const uid = useId().replace(/:/g, "");
  const bg = `mz-bg-${uid}`;
  const st = `mz-st-${uid}`;
  return (
    <motion.svg
      viewBox="0 0 32 32"
      className={className}
      aria-hidden="true"
      whileHover={reduce ? undefined : { rotate: -6, scale: 1.08 }}
      transition={{ type: "spring", stiffness: 300, damping: 14 }}
    >
      <defs>
        <linearGradient id={bg} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={light ? "#FBFAF7" : "#1F3150"} />
          <stop offset="100%" stopColor={light ? "#ECE8DF" : "#0D1727"} />
        </linearGradient>
        <linearGradient id={st} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6FBFAA" />
          <stop offset="100%" stopColor="#278F76" />
        </linearGradient>
      </defs>
      <motion.rect
        width="32"
        height="32"
        rx="9"
        fill={`url(#${bg})`}
        initial={animateDraw ? { scale: 0.6, opacity: 0 } : false}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay, ease }}
        style={{ transformOrigin: "16px 16px" }}
      />
      <motion.path
        d={M_PATH}
        fill="none"
        stroke={`url(#${st})`}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={animateDraw ? { pathLength: 0 } : false}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, delay: delay + 0.25, ease: "easeInOut" }}
      />
      <motion.circle
        cx="16"
        cy="17"
        r="1.6"
        fill="#6FBFAA"
        initial={animateDraw ? { scale: 0 } : false}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 12, delay: delay + 1.1 }}
        style={{ transformOrigin: "16px 17px" }}
      />
    </motion.svg>
  );
}

/** Logo complet animé (monogramme + nom), pour l'en-tête. */
export function AnimatedLogo({ light = false }: { light?: boolean }) {
  const reduce = useSafeReducedMotion();
  const letters = "MUZAYA".split("");
  return (
    <motion.span className="group inline-flex items-center gap-3" aria-label="MUZAYA" initial="rest" whileHover="hover" animate="rest">
      <LogoMark className="size-10 drop-shadow-[0_6px_18px_rgba(39,143,118,0.35)]" light={light} />
      <span className="flex flex-col leading-none">
        <span className={`flex font-display text-xl font-extrabold tracking-[0.16em] transition-colors duration-300 ${light ? "text-ivory" : "text-night"}`}>
          {letters.map((l, i) => (
            <motion.span
              key={i}
              className="inline-block"
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.05, ease }}
              variants={reduce ? undefined : { hover: { y: [0, -3, 0], transition: { duration: 0.35, delay: i * 0.04 } } }}
            >
              {l}
            </motion.span>
          ))}
        </span>
        <span className={`mt-1 hidden text-[9px] font-semibold uppercase tracking-[0.28em] sm:block ${light ? "text-emerald-300" : "text-emerald"}`}>
          Innover · Connecter · Développer
        </span>
      </span>
    </motion.span>
  );
}

/* ------------------------------------------------------------------ */
/* Visuel du hero : le logo au centre d'un écosystème                  */
/* ------------------------------------------------------------------ */

export function HeroVisual() {
  const reduce = useSafeReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const logoX = useTransform(sx, (v) => v * 18);
  const logoY = useTransform(sy, (v) => v * 18);
  const ringX = useTransform(sx, (v) => v * -10);
  const ringY = useTransform(sy, (v) => v * -10);

  const nodes = [
    { label: "Web", angle: -90 },
    { label: "Mobile", angle: -30 },
    { label: "API", angle: 30 },
    { label: "Cloud", angle: 90 },
    { label: "Data", angle: 150 },
    { label: "ERP", angle: 210 },
  ];
  const R = 42; // rayon en % du conteneur

  return (
    <div
      ref={ref}
      className="relative mx-auto aspect-square w-full max-w-[340px] sm:max-w-[500px]"
      onPointerMove={(e) => {
        if (reduce || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      {/* Halo */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-[12%] rounded-full bg-emerald/30 blur-3xl"
        animate={reduce ? undefined : { scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Anneaux en rotation */}
      <motion.div aria-hidden="true" className="absolute inset-0" style={{ x: ringX, y: ringY }}>
        <motion.div
          className="absolute inset-[8%] rounded-full border border-dashed border-ivory/15"
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-[24%] rounded-full border border-ivory/10"
          animate={reduce ? undefined : { rotate: -360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        >
          <span className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-emerald-300 shadow-[0_0_12px_#6FBFAA]" />
        </motion.div>
      </motion.div>

      {/* Liaisons */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="hero-line" x1="0" x2="1">
            <stop offset="0%" stopColor="#278F76" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#6FBFAA" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        {nodes.map((n, i) => {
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
                stroke="url(#hero-line)"
                strokeWidth="0.35"
                initial={reduce ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.1, delay: 0.9 + i * 0.1, ease: "easeOut" }}
              />
              {!reduce && (
                <motion.circle
                  r="0.9"
                  fill="#6FBFAA"
                  initial={{ cx: 50, cy: 50, opacity: 0 }}
                  animate={{ cx: [50, x2], cy: [50, y2], opacity: [0, 1, 0] }}
                  transition={{ duration: 2.4, delay: 2 + i * 0.55, repeat: Infinity, repeatDelay: 2.6, ease: "easeInOut" }}
                />
              )}
            </g>
          );
        })}
      </svg>

      {/* Modules */}
      {nodes.map((n, i) => {
        const a = (n.angle * Math.PI) / 180;
        return (
          <motion.div
            key={n.label}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${50 + Math.cos(a) * R}%`, top: `${50 + Math.sin(a) * R}%` }}
            initial={reduce ? false : { opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 220, damping: 16, delay: 1.2 + i * 0.1 }}
          >
            <motion.div
              className="flex items-center gap-2 rounded-xl bg-night-700/90 px-3 py-2 text-xs font-medium text-ivory shadow-lift ring-1 ring-ivory/15 backdrop-blur"
              animate={reduce ? undefined : { y: [0, i % 2 ? 5 : -5, 0] }}
              transition={{ duration: 4 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ scale: 1.1 }}
            >
              <span className="size-2 rounded-full bg-emerald shadow-[0_0_8px_#278F76]" />
              {n.label}
            </motion.div>
          </motion.div>
        );
      })}

      {/* Logo au centre */}
      <motion.div className="absolute inset-0 flex items-center justify-center" style={{ x: logoX, y: logoY }}>
        <motion.div
          className="relative"
          initial={reduce ? false : { scale: 0.5, opacity: 0, rotate: -12 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.2 }}
        >
          <motion.div
            className="relative"
            animate={reduce ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            {!reduce && (
              <motion.span
                aria-hidden="true"
                className="absolute inset-0 rounded-[28%] ring-2 ring-emerald/60"
                animate={{ scale: [1, 1.45], opacity: [0.6, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut", delay: 1.8 }}
              />
            )}
            <LogoMark className="relative size-28 drop-shadow-[0_30px_50px_rgba(39,143,118,0.55)] sm:size-36" delay={0.4} />
          </motion.div>
          <motion.p
            className="mt-4 text-center font-display text-sm font-extrabold tracking-[0.35em] text-ivory"
            initial={reduce ? false : { opacity: 0, letterSpacing: "0.1em" }}
            animate={{ opacity: 1, letterSpacing: "0.35em" }}
            transition={{ duration: 1, delay: 1.3, ease }}
          >
            MUZAYA
          </motion.p>
        </motion.div>
      </motion.div>
    </div>
  );
}

/** Grand logo de marque (section signature). */
export function BrandShowcase({ words }: { words: string[] }) {
  const reduce = useSafeReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -120px 0px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-10, 10]);

  return (
    <div ref={ref} className="flex flex-col items-center text-center">
      <motion.div style={{ rotate }} className="relative">
        <motion.div
          aria-hidden="true"
          className="absolute -inset-10 rounded-full bg-emerald/25 blur-3xl"
          animate={reduce ? undefined : { scale: [0.9, 1.1, 0.9] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        {inView && <LogoMark className="relative size-32 drop-shadow-2xl sm:size-44" />}
        {!inView && <div className="size-32 sm:size-44" />}
      </motion.div>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-display text-2xl font-extrabold sm:text-4xl">
        {words.map((w, i) => (
          <motion.span
            key={w}
            className="inline-flex items-center gap-5"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, delay: 0.8 + i * 0.25, ease }}
          >
            <span className={i === 1 ? "text-emerald-300" : "text-ivory"}>{w}</span>
            {i < words.length - 1 && <span className="size-2 rounded-full bg-emerald" />}
          </motion.span>
        ))}
      </div>
    </div>
  );
}
