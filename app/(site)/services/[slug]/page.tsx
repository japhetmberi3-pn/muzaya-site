import type { Metadata } from "next";
import { breadcrumbLd, ldJson, pageMeta } from "@/lib/seo";
import { Suspense } from "react";
import { site } from "@/lib/site";
import Link from "next/link";
import { notFound } from "next/navigation";
import { process, serviceHref, services } from "@/lib/content";
import { Icon } from "@/components/site/icons";
import { ButtonLink, CheckList, Container, Eyebrow, PageHero, PageShell, SectionHeading } from "@/components/site/ui";
import { DrawLine, Magnetic, Reveal, Stagger, StaggerItem } from "@/components/site/motion";
import { Aurora, SpotCard, Spotlight } from "@/components/site/fx";
import { Faq } from "@/components/site/faq";

// Le cloud a sa propre page (/devops).
const detailServices = services.filter((s) => s.slug !== "cloud-devops");

export function generateStaticParams() {
  return detailServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = detailServices.find((x) => x.slug === slug);
  if (!s) return {};
  return pageMeta({
    title: `${s.title} au Congo`,
    description: `${s.intro} ${s.short}`,
    path: `/services/${s.slug}`,
    ownImage: true,
  });
}

/**
 * Le slug est une donnée d'URL : on le lit dans un enfant suspendu pour que la coquille
 * de la page (partagée entre tous les liens de service) reste instantanée.
 */
export default function ServicePage({ params }: PageProps<"/services/[slug]">) {
  return (
    <Suspense fallback={<PageShell />}>
      <ServiceContent params={params} />
    </Suspense>
  );
}

async function ServiceContent({ params }: { params: PageProps<"/services/[slug]">["params"] }) {
  const { slug } = await params;
  const s = detailServices.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== s.slug);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson([
          breadcrumbLd([
            { name: "Services", path: "/services" },
            { name: s.title, path: `/services/${s.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: s.title,
            serviceType: s.title,
            description: `${s.intro} ${s.short}`,
            url: `${site.url}/services/${s.slug}`,
            provider: { "@id": `${site.url}/#organisation` },
            areaServed: { "@type": "Country", name: "République du Congo" },
          },
        ])} />
      <PageHero
        eyebrow="Nos services"
        title={s.title}
        text={s.intro}
        breadcrumb={
          <nav aria-label="Fil d'Ariane" className="text-sm text-ivory/55">
            <Link href="/" className="hover:text-ivory">
              Accueil
            </Link>{" "}
            /{" "}
            <Link href="/services" className="hover:text-ivory">
              Services
            </Link>{" "}
            / <span className="text-ivory/85">{s.title}</span>
          </nav>
        }
      >
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Magnetic>
            <ButtonLink href="/demarrer-un-projet">
              Parlons de votre projet <Icon name="arrow" className="size-4" />
            </ButtonLink>
          </Magnetic>
          <Magnetic>
            <ButtonLink href="/realisations" variant="outline">
              Voir nos réalisations
            </ButtonLink>
          </Magnetic>
        </div>
      </PageHero>

      {/* Pour qui ? */}
      {s.forWho && (
        <section className="py-24 sm:py-28">
          <Container className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr]">
            <Reveal className="lg:sticky lg:top-32">
              <SectionHeading
                eyebrow="Pour qui ?"
                title="Ce service est fait pour vous si…"
                text="Vous vous reconnaissez dans l'une de ces situations ? C'est exactement ce que nous savons résoudre."
              />
            </Reveal>
            <Stagger className="grid gap-4" gap={0.1}>
              {s.forWho.map((w, i) => (
                <StaggerItem key={w}>
                  <SpotCard className="rounded-2xl">
                    <div className="flex items-start gap-5 rounded-2xl bg-white p-6 shadow-soft ring-1 ring-night/5 transition-shadow hover:shadow-lift">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-night font-display text-sm font-extrabold text-emerald-300">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="pt-1.5 font-medium leading-relaxed text-ink/85">{w}</p>
                    </div>
                  </SpotCard>
                </StaggerItem>
              ))}
            </Stagger>
          </Container>
        </section>
      )}

      {/* Ce que nous faisons */}
      <section className="relative overflow-hidden bg-night-900 py-24 text-ivory sm:py-28">
        <Aurora className="opacity-40" />
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        <Spotlight />
        <Container className="relative grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <Eyebrow light>Ce que nous faisons</Eyebrow>
            <h2 className="text-3xl font-bold sm:text-4xl">{s.short}</h2>
            {s.technologies && (
              <div className="mt-10">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ivory/50">Technologies</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.technologies.map((t) => (
                    <li key={t} className="rounded-full bg-ivory/10 px-4 py-1.5 text-sm font-medium text-ivory/85 ring-1 ring-ivory/15">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid gap-8 rounded-[2rem] bg-night-700/50 p-8 ring-1 ring-ivory/10 backdrop-blur sm:grid-cols-2 sm:p-10">
              <div className={s.extra ? "" : "sm:col-span-2"}>
                <p className="mb-5 text-sm font-semibold text-emerald-300">{s.groupLabel}</p>
                <div className={s.extra ? "" : "sm:columns-2 sm:gap-8"}>
                  <CheckList items={s.items} light />
                </div>
              </div>
              {s.extra && (
                <div>
                  <p className="mb-5 text-sm font-semibold text-emerald-300">{s.extra.label}</p>
                  <CheckList items={s.extra.items} light />
                </div>
              )}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Méthode */}
      <section className="py-24 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading center eyebrow="Notre méthode" title="Comment on avance ensemble" text="Cinq étapes simples, et vous êtes associé à chacune d'elles." />
          </Reveal>
          <div className="relative mt-14">
            <DrawLine className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-emerald/0 via-emerald/50 to-emerald/0 md:block" />
            <Stagger as="ol" className="relative grid gap-8 md:grid-cols-5" gap={0.15}>
              {process.map((p) => (
                <StaggerItem as="li" key={p.step}>
                  <span className="relative z-10 flex size-12 items-center justify-center rounded-full bg-night font-display text-sm font-extrabold text-emerald-300 ring-8 ring-ivory">
                    {p.step}
                  </span>
                  <h3 className="mt-5 font-bold">{p.title}</h3>
                  <p className="mt-1.5 text-sm text-ink/75">{p.text}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      {s.faq && (
        <section className="bg-ivory-200/60 py-24 sm:py-28">
          <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <Reveal>
              <SectionHeading eyebrow="Questions fréquentes" title="Vous vous posez sûrement ces questions" />
              <p className="mt-6 text-ink/75">
                Une autre question ?{" "}
                <Link href="/contact" className="font-semibold text-emerald underline-offset-4 hover:underline">
                  Écrivez-nous
                </Link>
                .
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <Faq items={s.faq} />
            </Reveal>
          </Container>
        </section>
      )}

      {/* Appel à l'action */}
      <section className="relative overflow-hidden bg-night-900 py-24 text-ivory sm:py-28">
        <Aurora />
        <Spotlight />
        <Container className="relative text-center">
          <Reveal>
            <h2 className="mx-auto max-w-3xl text-3xl font-bold sm:text-5xl">
              Un projet en tête ? <span className="text-shine">Parlons-en.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-ivory/70">
              Décrivez votre besoin avec vos mots : vous recevez une référence de suivi et une personne de l&apos;équipe vous recontacte.
            </p>
            <div className="mt-10 flex justify-center">
              <Magnetic>
                <ButtonLink href="/demarrer-un-projet" className="px-7 py-4 text-base">
                  Démarrer un projet <Icon name="arrow" className="size-4" />
                </ButtonLink>
              </Magnetic>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Autres services */}
      <section className="py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Nos autres services" title="Tout un écosystème pour votre projet" />
          </Reveal>
          <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" gap={0.06}>
            {others.map((o) => (
              <StaggerItem key={o.slug}>
                <Link
                  href={serviceHref(o.slug)}
                  className="group flex h-full items-center gap-4 rounded-2xl bg-white p-5 shadow-soft ring-1 ring-night/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-emerald/10 text-emerald transition-transform group-hover:-rotate-6">
                    <Icon name={o.icon} className="size-5" />
                  </span>
                  <span className="flex-1 font-semibold leading-snug">{o.title}</span>
                  <Icon name="arrow" className="size-4 text-emerald transition-transform group-hover:translate-x-1" />
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>
    </>
  );
}
