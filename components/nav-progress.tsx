"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * Barre de progression globale : elle part dès le clic sur un lien interne
 * (avant même que la page suivante ne réponde) et se termine quand l'adresse change.
 * Résultat : chaque clic donne un retour visuel immédiat, même si la page met du temps.
 */
export function NavProgress() {
  const pathname = usePathname();
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const [progress, setProgress] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const safety = useRef<ReturnType<typeof setTimeout> | null>(null);
  const last = useRef(pathname);

  const stopTimers = () => {
    if (timer.current) clearInterval(timer.current);
    if (safety.current) clearTimeout(safety.current);
    timer.current = safety.current = null;
  };

  const finish = () => {
    stopTimers();
    setProgress(1);
    setState("done");
    safety.current = setTimeout(() => {
      setState("idle");
      setProgress(0);
    }, 450);
  };

  // Départ : clic sur un lien interne vers une autre page.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || !a.href || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname) return; // ancre ou même page : rien à charger
      stopTimers();
      setState("loading");
      setProgress(0.18);
      // Avance vite au début puis ralentit, sans jamais atteindre la fin seule.
      timer.current = setInterval(() => setProgress((p) => p + (0.96 - p) * 0.035), 120);
      // Filet de sécurité : si la navigation est annulée, la barre disparaît quand même.
      safety.current = setTimeout(finish, 12000);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Arrivée : l'adresse a changé.
  useEffect(() => {
    if (last.current === pathname) return;
    last.current = pathname;
    finish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => stopTimers, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[200] h-[3px]"
      style={{ opacity: state === "idle" ? 0 : state === "done" ? 0 : 1, transition: state === "done" ? "opacity 350ms 150ms" : "opacity 150ms" }}
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-emerald via-emerald-300 to-gold-300 shadow-[0_0_12px_rgba(227,194,122,0.7)]"
        style={{ transform: `scaleX(${progress})`, transition: "transform 200ms ease-out" }}
      />
    </div>
  );
}
