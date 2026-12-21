import Link from "next/link";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { Container, PageHero } from "@/components/site/ui";

export const metadata: Metadata = pageMeta({
  title: "Mentions légales",
  description:
    "Mentions légales du site RoO! : éditeur, hébergement, propriété intellectuelle et responsabilité.",
  path: "/mentions-legales",
});

export default function LegalPage() {
  return (
    <>
      <PageHero eyebrow="Informations légales" title="Mentions légales" />
      <Container className="max-w-3xl py-16">
        <div className="prose-roo rounded-3xl bg-white p-8 shadow-soft sm:p-12">
          <h2>Éditeur du site</h2>
          <p>
            RoO! — {site.contact.address || site.contact.city}
            <br />
            Forme juridique, capital, numéro RCCM et NIU : <em>à compléter lors de la validation officielle.</em>
            <br />
            Contact :{" "}
            {site.contact.email ? <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a> : <Link href="/contact">formulaire de contact</Link>}
          </p>
          <h2>Directeur de la publication</h2>
          <p>
            <em>À compléter.</em>
          </p>
          <h2>Hébergement</h2>
          <p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis — vercel.com.</p>
          <h2>Propriété intellectuelle</h2>
          <p>
            L&apos;ensemble des contenus de ce site (textes, logos, visuels, marques ZAYOMA MALL, PharmaConnect et AKI-MUZA) est la propriété de RoO! Toute reproduction sans autorisation écrite est interdite.
          </p>
          <h2>Responsabilité</h2>
          <p>RoO! s&apos;efforce d&apos;assurer l&apos;exactitude des informations publiées, sans pouvoir garantir l&apos;absence d&apos;erreur. Les liens vers des sites tiers n&apos;engagent pas RoO!</p>
        </div>
      </Container>
    </>
  );
}
