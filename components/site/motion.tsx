"use client";

import {
  MotionConfig,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import { BRAND, MARK_DOT, MARK_PATH, WORD_GRADIENT } from "@/lib/brand";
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
  const hydrated = useHydrated();
  return hydrated ? !!pref : false;
}

/** `false` au rendu serveur et pendant l'hydratation de ce composant, `true` ensuite. */
function useHydrated() {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}

/**
 * Attributs du filet de sécurité réseau lent (voir .mz-failsafe dans globals.css) :
 * tant que ce bloc n'est pas hydraté, le CSS l'affiche au bout de 1,5 s.
 */
function useFailsafe() {
  const live = useHydrated();
  return { "data-mz-reveal": "", "data-mz-live": live ? "" : undefined };
}

declare global {
  interface Window {
    __mzIntro?: boolean;
  }
}

/** Décalage (s) à ajouter aux animations du hero pendant que l'écran d'intro se joue. */
export function introDelay() {
  if (typeof window === "undefined") return 0;
  return window.__mzIntro && performance.now() < 2600 ? 1.9 : 0;
}

/** Respecte la préférence système : animations de transformation coupées pour qui l'a demandé. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/* ------------------------------------------------------------------ */
/* Apparitions                                                         */
/* ------------------------------------------------------------------ */

/**
 * Zone d'observation étendue très loin vers le haut : un élément que l'on a déjà dépassé
 * (saut avec la touche Fin, lien d'ancre, défilement très rapide) compte comme « vu »
 * et s'affiche tout de suite au lieu d'attendre le filet de sécurité.
 */
const seen = (bottom: 60 | 80) => `100000px 0px -${bottom}px 0px` as `${number}px ${number}px ${number}px ${number}px`;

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
  const inView = useInView(ref, { once: true, margin: seen(60) });
  const [fallback, setFallback] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setFallback(true), 2500);
    return () => clearTimeout(t);
  }, []);
  const shown = inView || fallback;
  const fs = useFailsafe();
  return (
    <motion.div
      {...fs}
      key={reduce ? "still" : "live"}
      ref={ref}
      className={className}
      initial={reduce ? false : { opacity: 0, filter: "blur(6px)", ...offset(from) }}
      animate={reduce || shown ? { opacity: 1, x: 0, y: 0, filter: "blur(0px)" } : undefined}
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
  const inView = useInView(ref, { once: true, margin: seen(80) });
  const [fallback, setFallback] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setFallback(true), 2500);
    return () => clearTimeout(t);
  }, []);
  const shown = immediate || inView || fallback;
  const fs = useFailsafe();
  return (
    <Comp
      {...fs}
      key={reduce ? "still" : "live"}
      ref={ref as never}
      className={className}
      variants={staggerParent}
      custom={gap}
      initial={reduce ? false : "hidden"}
      animate={reduce || shown ? "show" : "hidden"}
    >
      {children}
    </Comp>
  );
}

export function StaggerItem({ children, className = "", as = "div" }: { children: ReactNode; className?: string; as?: "div" | "li" }) {
  const Comp = motion[as];
  const fs = useFailsafe();
  return (
    <Comp {...fs} className={className} variants={staggerChild}>
      {children}
    </Comp>
  );
}

/** Titre révélé mot à mot ; les mots de `highlight` reçoivent un dégradé brillant. */
export function WordReveal({
  text,
  className = "",
  delay = 0,
  afterIntro = false,
  highlight = [],
}: {
  text: string;
  className?: string;
  delay?: number;
  afterIntro?: boolean;
  highlight?: string[];
}) {
  const reduce = useSafeReducedMotion();
  const words = text.split(" ");
  const base = delay + (afterIntro ? introDelay() : 0);
  const hl = highlight.map((h) => h.toLowerCase().replace(/[.,!?]/g, ""));
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom" aria-hidden="true">
          <motion.span
            key={reduce ? "still" : "live"}
            className="inline-block"
            initial={reduce ? false : { y: "105%", rotate: 4 }}
            animate={{ y: "0%", rotate: 0 }}
            transition={{ duration: 0.85, delay: base + i * 0.06, ease }}
          >
            <span className={hl.includes(w.toLowerCase().replace(/[.,!?]/g, "")) ? "text-shine" : undefined}>{w}</span>
            {i < words.length - 1 ? "\u00a0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** Fondu simple au montage (pour les héros de page). */
export function FadeIn({
  children,
  delay = 0,
  className = "",
  afterIntro = false,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  afterIntro?: boolean;
}) {
  const reduce = useSafeReducedMotion();
  const d = delay + (afterIntro ? introDelay() : 0);
  const fs = useFailsafe();
  return (
    <motion.div
      {...fs}
      key={reduce ? "still" : "live"}
      className={className}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: d, ease }}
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
      viewport={{ once: true, margin: seen(80) }}
      transition={{ duration: 1.4, ease }}
    />
  );
}

/** Soulignement « fait main » qui se trace sous un mot. */
export function Scribble({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduce = useSafeReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  return (
    <span ref={ref} className={`relative inline-block whitespace-nowrap ${className}`}>
      {children}
      <svg viewBox="0 0 200 14" preserveAspectRatio="none" className="pointer-events-none absolute -bottom-1 left-0 h-[0.35em] w-full" aria-hidden="true">
        <motion.path
          key={reduce ? "static" : "anim"}
          d="M3 9c40-6 90-8 140-5 18 1 36 3 54 6"
          fill="none"
          stroke="#278F76"
          strokeWidth="4"
          strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0 }}
          animate={inView || reduce ? { pathLength: 1 } : undefined}
          transition={{ duration: 0.9, delay: 0.5, ease: "easeInOut" }}
        />
      </svg>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Logo                                                                */
/* ------------------------------------------------------------------ */


/**
 * Monogramme Roo! animé : le « R! » se trace au chargement, le point du « ! »
 * claque à la fin, puis le logo réagit au survol (léger rebond + halo).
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
      key={reduce ? "static" : "anim"}
      viewBox="0 0 32 32"
      className={className}
      aria-hidden="true"
      whileHover={reduce ? undefined : { rotate: -6, scale: 1.08 }}
      transition={{ type: "spring", stiffness: 300, damping: 14 }}
    >
      <defs>
        <linearGradient id={bg} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={light ? "#FBFAF7" : "#2C4A94"} />
          <stop offset="100%" stopColor={light ? "#ECE8DF" : "#16295A"} />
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
        d={MARK_PATH}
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
        cx={MARK_DOT.cx}
        cy={MARK_DOT.cy}
        r={MARK_DOT.r}
        fill="#8FD3C1"
        initial={animateDraw ? { scale: 0, y: -6 } : false}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 420, damping: 11, delay: delay + 1.1 }}
        style={{ transformOrigin: `${MARK_DOT.cx}px ${MARK_DOT.cy}px` }}
      />
    </motion.svg>
  );
}

/** Logo complet animé (monogramme + nom), pour l'en-tête. */
export function AnimatedLogo({ light = false }: { light?: boolean }) {
  const reduce = useSafeReducedMotion();
  const letters = BRAND.split("");
  return (
    <motion.span className="group inline-flex items-center gap-3" aria-label={BRAND} initial="rest" whileHover="hover" animate="rest">
      <span className="logo-gloss inline-flex rounded-[28%] shadow-[0_8px_24px_-6px_rgba(39,143,118,0.6)]">
        <LogoMark className="size-11" light={light} />
      </span>
      <span className="flex flex-col leading-none">
        <span className="flex items-baseline font-display text-[1.95rem] font-extrabold tracking-[-0.02em]">
          {letters.map((l, i) => {
            const bang = l === "!";
            const word = letters.length - 1; // lettres de « Roo » (sans le « ! »)
            const grad = bang
              ? undefined
              : {
                  backgroundImage: WORD_GRADIENT[light ? "dark" : "light"],
                  backgroundSize: `${word * 100}% 100%`,
                  backgroundPosition: `${word > 1 ? (i / (word - 1)) * 100 : 0}% 0`,
                };
            return (
              <motion.span
                key={`${reduce ? "s" : "l"}${i}`}
                style={grad}
                className={
                  bang
                    ? `inline-block ${light ? "text-emerald-300 drop-shadow-[0_0_10px_rgba(111,191,170,0.55)]" : "text-emerald"}`
                    : "inline-block bg-clip-text text-transparent"
                }
                initial={reduce ? false : bang ? { opacity: 0, y: -14, scale: 0.4 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={bang ? { type: "spring", stiffness: 500, damping: 12, delay: 0.55 } : { duration: 0.4, delay: 0.3 + i * 0.06, ease }}
                variants={
                  reduce
                    ? undefined
                    : bang
                      ? { hover: { y: [0, -7, 0], rotate: [0, 12, 0], transition: { duration: 0.45, delay: 0.12 } } }
                      : { hover: { y: [0, -3, 0], transition: { duration: 0.35, delay: i * 0.04 } } }
                }
              >
                {l}
              </motion.span>
            );
          })}
        </span>
      </span>
    </motion.span>
  );
}
