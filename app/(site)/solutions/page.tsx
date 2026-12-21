import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { getSolutions } from "@/lib/data";
import { Container, PageHero, ButtonLink } from "@/components/site/ui";
import { SolutionCard } from "@/components/site/cards";
import { Reveal } from "@/components/site/motion";

export const metadata: Metadata = pageMeta({
  title: "Nos solutions — ZAYOMA MALL, PharmaConnect, AKI-MUZA",
  description:
    "Les produits numériques conçus par RoO! pour le commerce, la santé et l'agriculture en Afrique, avec leur statut réel.",
  path: "/solutions",
});

export default async function SolutionsPage() {
  const solutions = await getSolutions();
  return (
    <>
      <PageHero
        eyebrow="Écosystème RoO!"
        title="Nos solutions numériques"
        text="Des produits conçus et développés par RoO! Ils se distinguent des prestations que nous réalisons pour nos clients, présentées dans nos réalisations."
      />
      <Container className="py-20 sm:py-28">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.06}>
              <SolutionCard s={s} />
            </Reveal>
          ))}
        </div>
        <div className="mt-16 rounded-3xl bg-white p-8 text-center shadow-soft sm:p-12">
          <h2 className="text-2xl font-bold">Une solution sur mesure pour votre organisation ?</h2>
          <p className="mx-auto mt-3 max-w-xl text-ink/75">Nous concevons aussi des plateformes et logiciels dédiés à vos processus.</p>
          <ButtonLink href="/demarrer-un-projet" className="mt-6">
            Démarrer un projet
          </ButtonLink>
        </div>
      </Container>
    </>
  );
}
