import Link from "next/link";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { Container, PageHero } from "@/components/site/ui";

export const metadata: Metadata = pageMeta({
  title: "Politique de confidentialité",
  description:
    "Quelles données RoO! collecte via ses formulaires, pourquoi, combien de temps elles sont conservées et comment exercer vos droits d'accès et de suppression.",
  path: "/confidentialite",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Données personnelles" title="Politique de confidentialité" />
      <Container className="max-w-3xl py-16">
        <div className="prose-roo rounded-3xl bg-white p-8 shadow-soft sm:p-12">
          <h2>Données collectées</h2>
          <p>Via les formulaires « Démarrer un projet » et « Contact », RoO! collecte : nom, organisation, e-mail, téléphone, description du besoin, budget et délai indicatifs, et la pièce jointe éventuelle.</p>
          <h2>Finalités</h2>
          <ul>
            <li>Traiter votre demande et vous recontacter ;</li>
            <li>Établir une proposition commerciale ;</li>
            <li>Assurer le suivi de la relation client.</li>
          </ul>
          <p>Vos données ne sont ni vendues ni cédées à des tiers.</p>
          <h2>Durée de conservation</h2>
          <p>Les demandes sans suite sont conservées au maximum 3 ans après le dernier contact.</p>
          <h2>Cookies</h2>
          <p>Le site public n&apos;utilise aucun cookie publicitaire ni de mesure d&apos;audience à ce jour. Seul un cookie technique de session est déposé dans l&apos;espace d&apos;administration réservé à l&apos;équipe. Si un outil de mesure d&apos;audience est ajouté, un bandeau de consentement sera mis en place.</p>
          <h2>Sécurité</h2>
          <p>Les échanges sont chiffrés (HTTPS). L&apos;accès aux demandes est réservé aux membres habilités de l&apos;équipe RoO!</p>
          <h2>Vos droits</h2>
          <p>
            Vous pouvez demander l&apos;accès, la rectification ou la suppression de vos données en écrivant à{" "}
            {site.contact.email ? <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a> : <>l&apos;équipe via le <Link href="/contact">formulaire de contact</Link></>}.
          </p>
        </div>
      </Container>
    </>
  );
}
