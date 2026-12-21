import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { getRealisations } from "@/lib/data";
import { Container, PageHero, SectionHeading } from "@/components/site/ui";
import { ExperienceSection } from "@/components/site/experience";
import { PortfolioGrid } from "@/components/site/portfolio";

export const metadata: Metadata = pageMeta({
  title: "Réalisations, expérience et portfolio",
  description:
    "Plateformes d'emploi, marketplaces, santé, assurance, éducation, applications mobiles : l'expérience de RoO! par domaine et ses projets en cours.",
  path: "/realisations",
});

export default async function RealisationsPage() {
  const items = await getRealisations();
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Nos réalisations"
        text="Des plateformes complètes déjà construites dans plusieurs domaines, et nos propres produits en cours. Chaque fiche indique le statut réel du projet."
      />
      <Container className="py-16 sm:py-24">
        <ExperienceSection heading={false} />
      </Container>
      <Container className="pb-16 sm:pb-24">
        <SectionHeading eyebrow="Nos produits" title="Les projets RoO! en détail" />
        <div className="mt-10">
          <PortfolioGrid items={items} />
        </div>
      </Container>
    </>
  );
}
