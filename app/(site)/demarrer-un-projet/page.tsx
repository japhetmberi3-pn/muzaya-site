import Link from "next/link";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Suspense } from "react";
import { site } from "@/lib/site";
import { Icon } from "@/components/site/icons";
import { Container, PageHero } from "@/components/site/ui";
import { ProjectFormEntry } from "@/components/site/form-entry";
import { ProjectForm } from "@/components/site/forms";
import { budgets, delays, projectTypes } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Démarrer un projet — Demande de devis",
  description:
    "Confiez votre projet d'application, de site web, de logiciel, d'API ou d'infrastructure à RoO! : une vraie personne vous recontacte, avec une référence de suivi.",
  path: "/demarrer-un-projet",
});

const steps = [
  ["Votre demande est enregistrée", "Vous recevez immédiatement une référence de suivi."],
  ["Confirmation par e-mail", "Un récapitulatif vous est envoyé."],
  ["Étude par notre équipe", "Un responsable analyse votre besoin et vous recontacte."],
  ["Proposition", "Devis et planning adaptés à votre projet."],
];

export default function StartProjectPage() {
  return (
    <>
      <PageHero eyebrow="Démarrer un projet" title="Parlez-nous de votre projet" text="Quelques informations suffisent pour commencer. Les champs marqués * sont obligatoires." />
      <Container className="grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.6fr_1fr]">
        <Suspense fallback={<ProjectForm types={projectTypes} budgets={budgets} delays={delays} />}>
          <ProjectFormEntry />
        </Suspense>
        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-3xl bg-night p-8 text-ivory">
            <h2 className="text-lg font-bold">Après l&apos;envoi</h2>
            <ol className="mt-6 space-y-5">
              {steps.map(([t, d], i) => (
                <li key={t} className="flex gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-emerald font-display text-sm font-bold">{i + 1}</span>
                  <div>
                    <p className="font-semibold">{t}</p>
                    <p className="text-sm text-ivory/60">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-3xl bg-white p-8 shadow-soft">
            <h2 className="font-bold">Une question avant ?</h2>
            {site.contact.email ? (
              <a href={`mailto:${site.contact.email}`} className="mt-4 flex items-center gap-3 text-sm text-ink/85 hover:text-emerald">
                <Icon name="mail" className="size-5 text-emerald" /> {site.contact.email}
              </a>
            ) : (
              <Link href="/contact" className="mt-4 flex items-center gap-3 text-sm text-ink/85 hover:text-emerald">
                <Icon name="mail" className="size-5 text-emerald" /> Écrivez-nous via le formulaire de contact
              </Link>
            )}
            {site.contact.phone && (
              <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="mt-3 flex items-center gap-3 text-sm text-ink/85 hover:text-emerald">
                <Icon name="phone" className="size-5 text-emerald" /> {site.contact.phone}
              </a>
            )}
          </div>
        </aside>
      </Container>
    </>
  );
}
