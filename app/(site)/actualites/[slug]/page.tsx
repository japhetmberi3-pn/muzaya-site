import type { Metadata } from "next";
import { breadcrumbLd, ldJson, pageMeta } from "@/lib/seo";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticle, getArticles } from "@/lib/data";
import { site } from "@/lib/site";
import { Icon } from "@/components/site/icons";
import { Container, PageShell } from "@/components/site/ui";
import { ArticleBody } from "@/components/site/article-body";
import { ArticleCard, categoryLabel, formatDate } from "@/components/site/cards";
import { ShareLinks } from "@/components/site/share";

export async function generateStaticParams() {
  return (await getArticles()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/actualites/[slug]">): Promise<Metadata> {
  const a = await getArticle((await params).slug);
  if (!a) return {};
  const title = a.seoTitle || a.title;
  const description = a.seoDescription || a.excerpt;
  return pageMeta({
    title,
    description,
    path: `/actualites/${a.slug}`,
    type: "article",
    publishedTime: a.publishedAt,
    tags: a.tags,
    image: a.cover || undefined,
  });
}

/** Le slug est une donnée d'URL : lu dans un enfant suspendu pour garder la navigation instantanée. */
export default function ArticlePage({ params }: PageProps<"/actualites/[slug]">) {
  return (
    <Suspense fallback={<PageShell />}>
      <ArticlePageContent params={params} />
    </Suspense>
  );
}

async function ArticlePageContent({ params }: { params: PageProps<"/actualites/[slug]">["params"] }) {
  const { slug } = await params;
  const [a, all] = await Promise.all([getArticle(slug), getArticles()]);
  if (!a) notFound();
  const related = all.filter((x) => x.slug !== a.slug && (x.category === a.category || x.tags.some((t) => a.tags.includes(t)))).slice(0, 3);
  const url = `${site.url}/actualites/${a.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.excerpt,
    datePublished: a.publishedAt,
    author: { "@type": "Organization", name: a.author || "RoO!" },
    publisher: { "@id": `${site.url}/#organisation` },
    inLanguage: "fr",
    mainEntityOfPage: url,
    ...(a.cover ? { image: `${site.url}${a.cover}` } : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(breadcrumbLd([
          { name: "Actualités", path: "/actualites" },
          { name: a.title, path: `/actualites/${a.slug}` },
        ]))} />
      <section className="bg-night pb-16 pt-36 text-ivory sm:pt-40">
        <Container className="max-w-4xl">
          <Link href="/actualites" className="mb-8 inline-flex items-center gap-2 text-sm text-ivory/60 hover:text-ivory">
            <Icon name="arrow" className="size-4 rotate-180" /> Toutes les actualités
          </Link>
          <p className="text-sm font-medium text-emerald-300">
            {categoryLabel(a.category)} · {formatDate(a.publishedAt)}
          </p>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-5xl">{a.title}</h1>
          <p className="mt-5 text-lg text-ivory/70">{a.excerpt}</p>
        </Container>
      </section>
      <Container className="max-w-4xl py-14 sm:py-20">
        {a.cover && (
          <div className="relative mb-12 aspect-[16/9] overflow-hidden rounded-3xl">
            <Image src={a.cover} alt="" fill priority className="object-cover" sizes="(min-width: 896px) 896px, 100vw" />
          </div>
        )}
        <ArticleBody content={a.content} />
        <div className="mt-12 flex flex-col gap-6 border-t border-night/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {a.tags.map((t) => (
              <span key={t} className="rounded-full bg-white px-3 py-1 text-xs font-medium text-ink/80 shadow-soft">
                #{t}
              </span>
            ))}
          </div>
          <ShareLinks url={url} title={a.title} />
        </div>
      </Container>
      {related.length > 0 && (
        <section className="bg-ivory-200/60 py-16">
          <Container>
            <h2 className="text-2xl font-bold">Articles associés</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((r) => (
                <ArticleCard key={r.slug} a={r} />
              ))}
            </div>
          </Container>
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(jsonLd)} />
    </>
  );
}
