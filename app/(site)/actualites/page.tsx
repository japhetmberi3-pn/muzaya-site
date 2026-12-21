import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { getArticles } from "@/lib/data";
import { articleCategories } from "@/lib/content";
import { Container, PageHero } from "@/components/site/ui";
import { ArticleFilter } from "./filter";

export const metadata: Metadata = pageMeta({
  title: "Actualités et publications",
  description:
    "Actualités de RoO! : innovation technologique, lancements de produits, transformation numérique et conseils pour vos projets informatiques.",
  path: "/actualites",
});

export default async function NewsPage() {
  const articles = await getArticles();
  return (
    <>
      <PageHero eyebrow="Actualités" title="Actualités et publications" text="Lancements, innovation, transformation numérique et conseils de l'équipe RoO!" />
      <Container className="py-16 sm:py-24">
        <ArticleFilter articles={articles} categories={articleCategories.map((c) => ({ ...c }))} />
      </Container>
    </>
  );
}
