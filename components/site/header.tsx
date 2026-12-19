"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { mainNav } from "@/lib/site";
import { AnimatedLogo, Magnetic, ScrollProgress } from "./motion";
import { Icon } from "./icons";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  // En-tête « intelligent » : il s'efface quand on descend pour laisser toute la place
  // au contenu, et revient dès qu'on remonte un peu (ou près du haut de la page).
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y < 140) setHidden(false);
      else if (y - last > 8) setHidden(true);
      else if (last - y > 8) setHidden(false);
      if (Math.abs(y - last) > 8 || y < 140) last = y;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const glass = scrolled && !open;
  const hide = hidden && !open;
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <ScrollProgress />
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: hide ? "-120%" : 0, opacity: 1 }}
        transition={{ duration: hide ? 0.35 : 0.5, ease: [0.22, 1, 0.36, 1] }}
        onFocusCapture={() => setHidden(false)}
        className={`fixed inset-x-0 top-0 z-50 transition-[padding] duration-500 ${glass ? "px-3 pt-2 lg:px-6 lg:pt-3" : ""}`}
      >
        <div
          className={`mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 py-4 transition-all duration-500 sm:px-8 ${
            open
              ? "bg-ivory shadow-lift"
              : glass
                ? "rounded-full bg-night-900/90 shadow-[0_18px_50px_-20px_rgba(10,20,50,0.8)] ring-1 ring-ivory/10 backdrop-blur-xl backdrop-saturate-150"
                : "bg-transparent"
          }`}
        >
          <Link href="/" onClick={() => setOpen(false)} aria-label="Roo! — accueil">
            <AnimatedLogo light={!open} />
          </Link>

          <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive(item.href) ? "text-ivory" : "text-ivory/70 hover:bg-ivory/5 hover:text-ivory"
                }`}
              >
                {item.label}
                {isActive(item.href) && (
                  <motion.span
                    layoutId="nav-dot"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-emerald-300"
                  />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex">
              <Magnetic>
                <Link
                  href="/demarrer-un-projet"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(39,143,118,0.8)] transition-colors hover:bg-emerald-700"
                >
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-white/70" />
                    <span className="relative inline-flex size-2 rounded-full bg-white" />
                  </span>
                  Démarrer un projet
                </Link>
              </Magnetic>
            </span>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              className={`inline-flex size-11 items-center justify-center rounded-full lg:hidden ${
                open ? "text-night hover:bg-night/5" : "text-ivory hover:bg-ivory/10"
              }`}
            >
              <Icon name={open ? "close" : "menu"} className="size-6" />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-nav"
              aria-label="Navigation mobile"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "100dvh" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden bg-ivory lg:hidden"
            >
              <ul className="flex flex-col gap-1 px-5 pb-8 pt-2">
                {mainNav.map((item, i) => (
                  <motion.li key={item.href} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between rounded-2xl px-4 py-4 font-display text-xl font-bold ${
                        isActive(item.href) ? "bg-night text-ivory" : "text-night hover:bg-night/5"
                      }`}
                    >
                      {item.label}
                      <Icon name="arrow" className="size-5 opacity-50" />
                    </Link>
                  </motion.li>
                ))}
                <li className="mt-4">
                  <Link
                    href="/demarrer-un-projet"
                    onClick={() => setOpen(false)}
                    className="flex w-full items-center justify-center rounded-full bg-emerald px-5 py-4 font-semibold text-white"
                  >
                    Démarrer un projet
                  </Link>
                </li>
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
