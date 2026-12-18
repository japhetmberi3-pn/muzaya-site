import type { Metadata } from "next";
import { getRealisations } from "@/lib/data";
import { Container, PageHero } from "@/components/site/ui";
import { PortfolioGrid } from "@/components/site/portfolio";

export const metadata: Metadata = {
  title: "Réalisations et portfolio",
  description: "Applications web et mobiles, sites, logiciels et intégrations API réalisés ou en cours de développement par MUZAYA.",
  alternates: { canonical: "/realisations" },
};

export default async function RealisationsPage() {
  const items = await getRealisations();
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Nos réalisations"
        text="Produits MUZAYA et projets clients (publiés avec leur autorisation). Chaque fiche indique le statut réel du projet."
      />
      <Container className="py-16 sm:py-24">
        <PortfolioGrid items={items} />
      </Container>
    </>
  );
}
