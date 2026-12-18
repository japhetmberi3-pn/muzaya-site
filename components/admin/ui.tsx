import Link from "next/link";
import type { ReactNode } from "react";

export const inputCls =
  "w-full rounded-lg border border-night/15 bg-white px-3 py-2.5 text-sm text-night placeholder:text-night/35 focus:border-emerald focus:outline-none focus:ring-4 focus:ring-emerald/15";

export function PageTitle({ title, text, action }: { title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>
        {text && <p className="mt-1 text-sm text-night/60">{text}</p>}
      </div>
      {action}
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl bg-white p-6 shadow-soft ${className}`}>{children}</div>;
}

export function F({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-night/50">{hint}</span>}
    </label>
  );
}

export function Submit({ children = "Enregistrer", danger = false }: { children?: ReactNode; danger?: boolean }) {
  return (
    <button
      type="submit"
      className={`inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition ${
        danger ? "bg-red-50 text-red-700 hover:bg-red-100" : "bg-emerald text-white hover:bg-emerald-700"
      }`}
    >
      {children}
    </button>
  );
}

export function LinkButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center justify-center rounded-full bg-night px-5 py-2.5 text-sm font-semibold text-ivory hover:bg-night-700">
      {children}
    </Link>
  );
}

export function Flash({ ok, err, messages = {} }: { ok?: string | string[]; err?: string | string[]; messages?: Record<string, string> }) {
  if (err) {
    const k = String(err);
    return <p className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{messages[k] ?? "Une erreur est survenue."}</p>;
  }
  if (ok) return <p className="mb-6 rounded-xl bg-emerald/10 px-4 py-3 text-sm text-emerald-700">Modifications enregistrées.</p>;
  return null;
}

const pill: Record<string, string> = {
  nouveau: "bg-emerald text-white",
  "en-etude": "bg-night/10 text-night",
  "devis-envoye": "bg-emerald/15 text-emerald-700",
  accepte: "bg-emerald-700 text-white",
  refuse: "bg-red-50 text-red-700",
  clos: "bg-night/5 text-night/50",
  traite: "bg-night/5 text-night/60",
};

export const requestStatusLabel: Record<string, string> = {
  nouveau: "Nouveau",
  "en-etude": "En étude",
  "devis-envoye": "Devis envoyé",
  accepte: "Accepté",
  refuse: "Refusé",
  clos: "Clos",
};

export function Pill({ status, label }: { status: string; label?: string }) {
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${pill[status] ?? "bg-night/5 text-night/60"}`}>{label ?? requestStatusLabel[status] ?? status}</span>;
}

export function fmt(iso: string) {
  return new Date(iso).toLocaleString("fr-FR", { dateStyle: "medium", timeStyle: "short" });
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="rounded-2xl border border-dashed border-night/20 p-10 text-center text-sm text-night/50">{children}</p>;
}
