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
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const solid = scrolled || open;
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-[padding] duration-500 ${scrolled && !open ? "lg:px-6 lg:pt-3" : ""}`}
    >
      <ScrollProgress />
      <div
        className={`mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 py-4 transition-all duration-500 sm:px-8 ${
          solid ? "bg-ivory/85 shadow-lift backdrop-blur-xl" : "bg-transparent"
        } ${scrolled && !open ? "lg:rounded-full lg:ring-1 lg:ring-night/5" : ""}`}
      >
        <Link href="/" onClick={() => setOpen(false)} aria-label="MUZAYA — accueil">
          <AnimatedLogo light={!solid} />
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                solid ? "text-night/75 hover:text-night" : "text-ivory/75 hover:text-ivory"
              } ${isActive(item.href) ? (solid ? "!text-night" : "!text-ivory") : ""}`}
            >
              {item.label}
              {isActive(item.href) && (
                <motion.span
                  layoutId="nav-dot"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-emerald"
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
              solid ? "text-night hover:bg-night/5" : "text-ivory hover:bg-ivory/10"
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
  );
}
