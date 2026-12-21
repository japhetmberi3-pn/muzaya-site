"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";

/** Bouton d'envoi des formulaires admin : se désactive et tourne pendant l'enregistrement. */
export function Submit({ children = "Enregistrer", danger = false }: { children?: ReactNode; danger?: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      aria-busy={pending}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition disabled:cursor-wait disabled:opacity-80 ${
        danger ? "bg-red-50 text-red-700 hover:bg-red-100" : "bg-emerald text-white hover:bg-emerald-700"
      }`}
    >
      {pending && <span className="size-3.5 animate-spin rounded-full border-2 border-current/30 border-t-current" aria-hidden="true" />}
      {children}
    </button>
  );
}
