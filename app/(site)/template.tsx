"use client";

import { motion } from "motion/react";
import { useSafeReducedMotion } from "@/components/site/motion";

/** Transition douce à chaque changement de page du site public. */
export default function SiteTemplate({ children }: { children: React.ReactNode }) {
  const reduce = useSafeReducedMotion();
  return (
    <motion.div initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}
