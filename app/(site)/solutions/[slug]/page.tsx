import type { Metadata } from "next";
import { breadcrumbLd, ldJson, pageMeta } from "@/lib/seo";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSolution, getSolutions } from "@/lib/data";
import { solutionStatusLabel } from "@/lib/content";
import { Icon } from "@/components/site/icons";
import { ButtonLink, CheckList, Container, Eyebrow, PageShell, ScreenshotPlaceholder, StatusBadge } from "@/components/site/ui";
import { Reveal } from "@/components/site/motion";

export async function generateStaticParams() {
  return (await getSolutions()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const s = await getSolution((await params).slug);
  if (!s) return {};
  return pageMeta({
    title: `${s.name} — ${s.tagline.replace(/[.!]+$/, "")}`,
    description: s.summary,
    path: `/solutions/${s.slug}`,
    ownImage: true,
  });
}

/** Le slug est une donnée d'URL : lu dans un enfant suspendu pour garder la navigation instantanée. */
export default function SolutionPage({ params }: PageProps<"/solutions/[slug]">) {
  return (
    <Suspense fallback={<PageShell />}>
      <SolutionPageContent params={params} />
    </Suspense>
  );
}

async function SolutionPageContent({ params }: { params: PageProps<"/solutions/[slug]">["params"] }) {
  const s = await getSolution((await params).slug);
  if (!s) notFound();
  const available = s.status === "disponible";

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(breadcrumbLd([
          { name: "Solutions", path: "/solutions" },
          { name: s.name, path: `/solutions/${s.slug}` },
        ]))} />
      <section className="relative overflow-hidden bg-night pb-20 pt-36 text-ivory sm:pt-40">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
        <Container className="relative">
          <Link href="/solutions" className="mb-8 inline-flex items-center gap-2 text-sm text-ivory/60 hover:text-ivory">
            <Icon name="arrow" className="size-4 rotate-180" /> Toutes les solutions
          </Link>
          <div className="flex flex-wrap items-center gap-4">
            <h1 className="text-4xl font-extrabold sm:text-6xl">{s.name}</h1>
            <StatusBadge status={s.status} dark />
          </div>
          <p className="mt-4 text-xl font-medium text-emerald-300">{s.tagline}</p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ivory/70">{s.summary}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            {s.url && available ? (
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700">
                Accéder à la plateforme <Icon name="external" className="size-4" />
              </a>
            ) : (
              <p className="inline-flex items-center gap-2 rounded-full bg-ivory/10 px-5 py-3 text-sm text-ivory/80">
                <Icon name="clock" className="size-4" /> {solutionStatusLabel[s.status]} — accès public à venir
              </p>
            )}
            <ButtonLink href={`/contact?objet=commercial&sujet=${encodeURIComponent(s.name)}`} variant="outline">
              Être informé / devenir partenaire
            </ButtonLink>
          </div>
        </Container>
      </section>

      <Container className="grid gap-6 py-20 sm:py-24 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <div className="h-full rounded-3xl bg-white p-8 shadow-soft sm:p-10">
            <Eyebrow>Problème résolu</Eyebrow>
            <p className="font-display text-xl font-semibold leading-relaxed sm:text-2xl">{s.problem}</p>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="h-full rounded-3xl bg-night p-8 text-ivory sm:p-10">
            <Eyebrow light>Public cible</Eyebrow>
            <CheckList items={s.audience} light />
          </div>
        </Reveal>
        <Reveal className="lg:col-span-3">
          <div className="rounded-3xl bg-white p-8 shadow-soft sm:p-10">
            <Eyebrow>Fonctionnalités</Eyebrow>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {s.features.map((f) => (
                <div key={f} className="flex items-center gap-3 rounded-2xl bg-ivory-50 p-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald/10 text-emerald">
                    <Icon name="check" className="size-4" />
                  </span>
                  <span className="text-sm font-medium">{f}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal className="lg:col-span-3">
          <Eyebrow>Captures d&apos;écran</Eyebrow>
          {s.screenshots.length ? (
            <div className="grid gap-4 md:grid-cols-2">
              {s.screenshots.map((src) => (
                <div key={src} className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-white shadow-soft">
                  <Image src={src} alt={`Capture d'écran de ${s.name}`} fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
                </div>
              ))}
            </div>
          ) : (
            <ScreenshotPlaceholder name={s.name} />
          )}
        </Reveal>
      </Container>
    </>
  );
}
