import type { Metadata } from "next";
import { breadcrumbLd, ldJson, pageMeta } from "@/lib/seo";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRealisation, getRealisations } from "@/lib/data";
import { portfolioCategories } from "@/lib/content";
import { Icon } from "@/components/site/icons";
import { ButtonLink, Container, Eyebrow, PageShell, ScreenshotPlaceholder } from "@/components/site/ui";

export async function generateStaticParams() {
  return (await getRealisations()).map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps<"/realisations/[slug]">): Promise<Metadata> {
  const r = await getRealisation((await params).slug);
  if (!r) return {};
  return pageMeta({ title: `${r.name} — Réalisation`, description: r.summary, path: `/realisations/${r.slug}` });
}

/** Le slug est une donnée d'URL : lu dans un enfant suspendu pour garder la navigation instantanée. */
export default function RealisationPage({ params }: PageProps<"/realisations/[slug]">) {
  return (
    <Suspense fallback={<PageShell />}>
      <RealisationPageContent params={params} />
    </Suspense>
  );
}

async function RealisationPageContent({ params }: { params: PageProps<"/realisations/[slug]">["params"] }) {
  const r = await getRealisation((await params).slug);
  if (!r) notFound();
  const facts = [
    ["Client", r.client],
    ["Secteur", r.sector],
    ["Catégorie", portfolioCategories.find((c) => c.key === r.category)?.label ?? r.category],
    ["Statut", r.status === "livre" ? "Livré" : "En cours de développement"],
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(breadcrumbLd([
          { name: "Réalisations", path: "/realisations" },
          { name: r.name, path: `/realisations/${r.slug}` },
        ]))} />
      <section className="bg-night pb-16 pt-36 text-ivory sm:pt-40">
        <Container>
          <Link href="/realisations" className="mb-8 inline-flex items-center gap-2 text-sm text-ivory/60 hover:text-ivory">
            <Icon name="arrow" className="size-4 rotate-180" /> Toutes les réalisations
          </Link>
          <h1 className="text-4xl font-extrabold sm:text-6xl">{r.name}</h1>
          <p className="mt-5 max-w-2xl text-lg text-ivory/70">{r.summary}</p>
          <dl className="mt-10 grid gap-4 sm:grid-cols-4">
            {facts.map(([k, v]) => (
              <div key={k} className="rounded-2xl bg-night-700/60 p-4 ring-1 ring-ivory/10">
                <dt className="text-xs uppercase tracking-[0.14em] text-ivory/50">{k}</dt>
                <dd className="mt-1 font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>
      <Container className="grid gap-6 py-16 sm:py-24 lg:grid-cols-2">
        <div className="rounded-3xl bg-white p-8 shadow-soft">
          <Eyebrow>Problématique</Eyebrow>
          <p className="leading-relaxed text-ink/85">{r.problem}</p>
        </div>
        <div className="rounded-3xl bg-white p-8 shadow-soft">
          <Eyebrow>Solution apportée</Eyebrow>
          <p className="leading-relaxed text-ink/85">{r.solution}</p>
        </div>
        <div className="rounded-3xl bg-white p-8 shadow-soft">
          <Eyebrow>Technologies</Eyebrow>
          <div className="flex flex-wrap gap-2">
            {r.technologies.map((t) => (
              <span key={t} className="rounded-lg bg-ivory px-3 py-1.5 text-sm font-medium">
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-3xl bg-white p-8 shadow-soft">
          <Eyebrow>Résultats</Eyebrow>
          <p className="leading-relaxed text-ink/85">{r.results || "Les résultats mesurables seront publiés lorsqu'ils seront disponibles."}</p>
        </div>
        <div className="lg:col-span-2">
          <Eyebrow>Captures d&apos;écran</Eyebrow>
          {r.screenshots.length ? (
            <div className="grid gap-4 md:grid-cols-2">
              {r.screenshots.map((src) => (
                <div key={src} className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-white shadow-soft">
                  <Image src={src} alt={`Capture d'écran de ${r.name}`} fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
                </div>
              ))}
            </div>
          ) : (
            <ScreenshotPlaceholder name={r.name} />
          )}
        </div>
        <div className="lg:col-span-2">
          <ButtonLink href="/demarrer-un-projet">Un projet similaire ? Parlons-en</ButtonLink>
        </div>
      </Container>
    </>
  );
}
