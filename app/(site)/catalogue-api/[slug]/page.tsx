import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getApi, getApis } from "@/lib/data";
import { Icon } from "@/components/site/icons";
import { ButtonLink, CheckList, Container, Eyebrow, PageHero, PageShell } from "@/components/site/ui";

export async function generateStaticParams() {
  const apis = await getApis();
  // Cache Components exige au moins un paramètre : "_" renvoie une 404.
  return apis.length ? apis.map((a) => ({ slug: a.slug })) : [{ slug: "_" }];
}

export async function generateMetadata({ params }: PageProps<"/catalogue-api/[slug]">): Promise<Metadata> {
  const a = await getApi((await params).slug);
  return a ? pageMeta({ title: `${a.name} — API`, description: a.description, path: `/catalogue-api/${a.slug}` }) : {};
}

/** Le slug est une donnée d'URL : lu dans un enfant suspendu pour garder la navigation instantanée. */
export default function ApiPage({ params }: PageProps<"/catalogue-api/[slug]">) {
  return (
    <Suspense fallback={<PageShell />}>
      <ApiPageContent params={params} />
    </Suspense>
  );
}

async function ApiPageContent({ params }: { params: PageProps<"/catalogue-api/[slug]">["params"] }) {
  const a = await getApi((await params).slug);
  if (!a) notFound();
  return (
    <>
      <PageHero eyebrow="Catalogue API" title={a.name} text={a.description} />
      <Container className="grid gap-6 py-16 sm:py-24 lg:grid-cols-2">
        <div className="rounded-3xl bg-white p-8 shadow-soft">
          <Eyebrow>Fonctionnalités</Eyebrow>
          <CheckList items={a.features} />
        </div>
        <div className="rounded-3xl bg-white p-8 shadow-soft">
          <Eyebrow>Cas d&apos;utilisation</Eyebrow>
          <CheckList items={a.useCases} />
        </div>
        <div className="rounded-3xl bg-white p-8 shadow-soft">
          <Eyebrow>Conditions d&apos;accès</Eyebrow>
          <p className="leading-relaxed text-ink/85">{a.access}</p>
        </div>
        <div className="rounded-3xl bg-white p-8 shadow-soft">
          <Eyebrow>Tarifs</Eyebrow>
          <p className="leading-relaxed text-ink/85">{a.pricing}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-2">
          {a.docsUrl && (
            <a href={a.docsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-night px-5 py-3 text-sm font-semibold text-ivory">
              Documentation technique <Icon name="external" className="size-4" />
            </a>
          )}
          <ButtonLink href={`/contact?objet=commercial`}>Demander un accès</ButtonLink>
        </div>
      </Container>
    </>
  );
}
