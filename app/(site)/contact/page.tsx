import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Suspense } from "react";
import { site } from "@/lib/site";
import { Icon } from "@/components/site/icons";
import { ButtonLink, Container, PageHero } from "@/components/site/ui";
import { ContactFormEntry } from "@/components/site/form-entry";
import { ContactForm } from "@/components/site/forms";

export const metadata: Metadata = pageMeta({
  title: "Contact et partenariats",
  description:
    "Contactez RoO! à Brazzaville pour un projet, une demande commerciale, un partenariat ou une simple question. Une vraie personne de l'équipe vous répond.",
  path: "/contact",
});

export default function ContactPage() {
  const c = site.contact;
  const channels = [
    { icon: "mail" as const, label: "E-mail", value: c.email, href: `mailto:${c.email}` },
    c.phone && { icon: "phone" as const, label: "Téléphone", value: c.phone, href: `tel:${c.phone.replace(/\s/g, "")}` },
    c.whatsapp && { icon: "chat" as const, label: "WhatsApp professionnel", value: "Écrire sur WhatsApp", href: `https://wa.me/${c.whatsapp}` },
    { icon: "pin" as const, label: "Siège", value: c.address || `${c.city} — adresse communiquée prochainement`, href: "" },
  ].filter(Boolean) as { icon: "mail" | "phone" | "chat" | "pin"; label: string; value: string; href: string }[];

  return (
    <>
      <PageHero eyebrow="Contact" title="Échangeons sur vos besoins" text="Demande commerciale, partenariat ou simple question : notre équipe vous répond." />
      <Container className="grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_1.6fr]">
        <aside className="space-y-4">
          {channels.map((ch) => {
            const inner = (
              <>
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-emerald/10 text-emerald">
                  <Icon name={ch.icon} className="size-5" />
                </span>
                <span>
                  <span className="block text-xs font-medium uppercase tracking-[0.14em] text-ink/60">{ch.label}</span>
                  <span className="mt-0.5 block font-semibold">{ch.value}</span>
                </span>
              </>
            );
            return ch.href ? (
              <a key={ch.label} href={ch.href} target={ch.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-soft transition hover:shadow-lift">
                {inner}
              </a>
            ) : (
              <div key={ch.label} className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-soft">
                {inner}
              </div>
            );
          })}
          {site.social.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {site.social.map((s) => (
                <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="rounded-full bg-white px-4 py-2 text-sm shadow-soft">
                  {s.label}
                </a>
              ))}
            </div>
          )}
          <div className="rounded-3xl bg-night p-7 text-ivory">
            <p className="font-bold">Un projet précis ?</p>
            <p className="mt-2 text-sm text-ivory/65">Utilisez le formulaire dédié pour obtenir une référence de suivi.</p>
            <ButtonLink href="/demarrer-un-projet" className="mt-5">
              Démarrer un projet
            </ButtonLink>
          </div>
        </aside>
        <Suspense fallback={<ContactForm />}>
          <ContactFormEntry />
        </Suspense>
      </Container>
    </>
  );
}
