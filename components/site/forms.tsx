"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Icon } from "./icons";

type Errors = Record<string, string>;

const inputCls =
  "w-full rounded-xl border border-night/15 bg-white px-4 py-3 text-[15px] text-night placeholder:text-night/35 transition focus:border-emerald focus:outline-none focus:ring-4 focus:ring-emerald/15 aria-[invalid=true]:border-red-500";

function Field({ label, name, error, required, children, hint }: { label: string; name: string; error?: string; required?: boolean; children: ReactNode; hint?: string }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-night">
        {label} {required ? <span className="text-emerald">*</span> : <span className="text-night/40">(facultatif)</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-ink/60">{hint}</p>}
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

/** Champs anti-robots : piège invisible + horodatage d'ouverture. */
function BotFields() {
  return (
    <>
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label>
          Site web
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
    </>
  );
}

function useSubmit(endpoint: string) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<Record<string, string>>({});
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function submit(form: HTMLFormElement) {
    setStatus("sending");
    setErrors({});
    setMessage("");
    try {
      const body = new FormData(form);
      body.set("startedAt", String(startedAt.current));
      const res = await fetch(endpoint, { method: "POST", body });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setResult(data);
        setStatus("done");
        form.reset();
        return;
      }
      if (data.errors) setErrors(data.errors);
      setMessage(data.error ?? "Certains champs sont à corriger.");
      setStatus("error");
    } catch {
      setMessage("Connexion impossible. Vérifiez votre réseau et réessayez.");
      setStatus("error");
    }
  }
  const reset = () => {
    setStatus("idle");
    startedAt.current = Date.now();
  };
  return { errors, status, message, result, submit, reset };
}

function Consent({ error }: { error?: string }) {
  return (
    <div>
      <label className="flex items-start gap-3 text-sm text-ink/80">
        <input type="checkbox" name="consent" className="mt-1 size-4 accent-emerald" aria-invalid={!!error} />
        <span>
          J&apos;accepte que Roo! utilise ces informations pour traiter ma demande, conformément à la{" "}
          <Link href="/confidentialite" className="text-emerald underline">
            politique de confidentialité
          </Link>
          .
        </span>
      </label>
      {error && <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>}
    </div>
  );
}

function SubmitButton({ sending, children }: { sending: boolean; children: ReactNode }) {
  return (
    <button
      type="submit"
      disabled={sending}
      aria-busy={sending}
      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald px-6 py-4 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-emerald-700 disabled:cursor-wait disabled:opacity-80 sm:w-auto"
    >
      {sending && <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />}
      {sending ? "Envoi en cours…" : children}
      {!sending && <Icon name="arrow" className="size-4" />}
    </button>
  );
}

function Success({ title, children, onReset }: { title: string; children: ReactNode; onReset: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl bg-white p-8 text-center shadow-soft sm:p-12" role="status">
      <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-emerald/10 text-emerald">
        <Icon name="check" className="size-7" />
      </div>
      <h2 className="mt-5 text-2xl font-bold">{title}</h2>
      <div className="mt-3 text-ink/80">{children}</div>
      <button type="button" onClick={onReset} className="mt-8 text-sm font-semibold text-emerald hover:underline">
        Envoyer une autre demande
      </button>
    </motion.div>
  );
}

export function ProjectForm({ types, budgets, delays, defaultType }: { types: readonly string[]; budgets: readonly string[]; delays: readonly string[]; defaultType?: string }) {
  const { errors, status, message, result, submit, reset } = useSubmit("/api/projets");
  const [fileName, setFileName] = useState("");

  if (status === "done") {
    return (
      <Success title="Demande enregistrée" onReset={reset}>
        <p>Merci ! Votre référence de suivi :</p>
        <p className="mt-3 inline-block rounded-xl bg-night px-5 py-2.5 font-display text-xl font-bold tracking-wider text-ivory">{result.reference}</p>
        <p className="mt-4 text-sm">Un e-mail de confirmation vous a été envoyé. Notre équipe revient vers vous rapidement.</p>
      </Success>
    );
  }

  const err = (k: string) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-error` : undefined });

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        submit(e.currentTarget);
      }}
      className="relative space-y-6 rounded-3xl bg-white p-6 shadow-soft sm:p-10"
    >
      <BotFields />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nom et prénom" name="name" required error={errors.name}>
          <input id="name" name="name" autoComplete="name" className={inputCls} {...err("name")} />
        </Field>
        <Field label="Entreprise ou organisation" name="company" error={errors.company}>
          <input id="company" name="company" autoComplete="organization" className={inputCls} />
        </Field>
        <Field label="Adresse e-mail" name="email" required error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" inputMode="email" className={inputCls} {...err("email")} />
        </Field>
        <Field label="Téléphone" name="phone" required error={errors.phone}>
          <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+242 …" className={inputCls} {...err("phone")} />
        </Field>
      </div>

      <fieldset>
        <legend className="mb-3 text-sm font-medium text-night">
          Type de projet <span className="text-emerald">*</span>
        </legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {types.map((t) => (
            <label key={t} className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-night/12 px-3.5 py-3 text-sm transition has-[:checked]:border-emerald has-[:checked]:bg-emerald/5 has-[:checked]:font-semibold">
              <input type="radio" name="type" value={t} defaultChecked={t === defaultType} className="accent-emerald" />
              {t}
            </label>
          ))}
        </div>
        {errors.type && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.type}</p>}
      </fieldset>

      <Field label="Description du besoin" name="description" required error={errors.description} hint="Objectifs, utilisateurs, fonctionnalités clés, contraintes…">
        <textarea id="description" name="description" rows={6} className={inputCls} {...err("description")} />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Budget estimatif" name="budget" error={errors.budget}>
          <select id="budget" name="budget" className={inputCls} defaultValue="Non défini">
            {budgets.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </Field>
        <Field label="Délai souhaité" name="delay" required error={errors.delay}>
          <select id="delay" name="delay" className={inputCls} defaultValue="" {...err("delay")}>
            <option value="" disabled>
              Choisir…
            </option>
            {delays.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Pièce jointe" name="attachment" error={errors.attachment} hint="PDF, Word, Excel, PowerPoint, image ou ZIP — 5 Mo maximum.">
        <label htmlFor="attachment" className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-night/20 bg-ivory-50 px-4 py-4 text-sm text-ink/70 hover:border-emerald">
          <Icon name="upload" className="size-5 text-emerald" />
          {fileName || "Ajouter un cahier des charges, une maquette…"}
        </label>
        <input
          id="attachment"
          name="attachment"
          type="file"
          className="sr-only"
          accept=".pdf,.doc,.docx,.xls,.xlsx,.pptx,.png,.jpg,.jpeg,.zip,.txt"
          onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
        />
      </Field>

      <Consent error={errors.consent} />

      <AnimatePresence>
        {status === "error" && message && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
            {message}
          </motion.p>
        )}
      </AnimatePresence>

      <SubmitButton sending={status === "sending"}>Envoyer ma demande</SubmitButton>
    </form>
  );
}

export function ContactForm({ defaultKind = "contact" }: { defaultKind?: "contact" | "partenariat" | "commercial" }) {
  const { errors, status, message, submit, reset } = useSubmit("/api/contact");

  if (status === "done") {
    return (
      <Success title="Message envoyé" onReset={reset}>
        <p>Merci pour votre message. Nous vous répondons dans les meilleurs délais.</p>
      </Success>
    );
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        submit(e.currentTarget);
      }}
      className="relative space-y-5 rounded-3xl bg-white p-6 shadow-soft sm:p-10"
    >
      <BotFields />
      <fieldset>
        <legend className="mb-3 text-sm font-medium text-night">Objet de votre démarche</legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {[
            ["contact", "Question générale"],
            ["commercial", "Demande commerciale"],
            ["partenariat", "Partenariat"],
          ].map(([v, l]) => (
            <label key={v} className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-night/12 px-3.5 py-3 text-sm has-[:checked]:border-emerald has-[:checked]:bg-emerald/5 has-[:checked]:font-semibold">
              <input type="radio" name="kind" value={v} defaultChecked={v === defaultKind} className="accent-emerald" />
              {l}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nom" name="c-name" required error={errors.name}>
          <input id="c-name" name="name" autoComplete="name" className={inputCls} aria-invalid={!!errors.name} />
        </Field>
        <Field label="Organisation" name="c-company">
          <input id="c-company" name="company" autoComplete="organization" className={inputCls} />
        </Field>
        <Field label="E-mail" name="c-email" required error={errors.email}>
          <input id="c-email" name="email" type="email" autoComplete="email" className={inputCls} aria-invalid={!!errors.email} />
        </Field>
        <Field label="Téléphone" name="c-phone">
          <input id="c-phone" name="phone" type="tel" autoComplete="tel" className={inputCls} />
        </Field>
      </div>
      <Field label="Objet" name="c-subject" required error={errors.subject}>
        <input id="c-subject" name="subject" className={inputCls} aria-invalid={!!errors.subject} />
      </Field>
      <Field label="Message" name="c-message" required error={errors.message}>
        <textarea id="c-message" name="message" rows={5} className={inputCls} aria-invalid={!!errors.message} />
      </Field>
      <Consent error={errors.consent} />
      {status === "error" && message && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {message}
        </p>
      )}
      <SubmitButton sending={status === "sending"}>Envoyer le message</SubmitButton>
    </form>
  );
}
