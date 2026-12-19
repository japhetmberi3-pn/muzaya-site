import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { serviceHref, services } from "@/lib/content";
import { Icon } from "@/components/site/icons";
import { ButtonLink, CheckList, Container, PageHero } from "@/components/site/ui";
import { Reveal } from "@/components/site/motion";

export const metadata: Metadata = pageMeta({
  title: "Services numériques : web, mobile, logiciels, API",
  description:
    "Développement d'applications web et mobiles, création de sites, logiciels sur mesure, API, cloud et DevOps, conseil en transformation numérique : nos services au Congo.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Nos domaines d'expertise"
        title="Tout ce qu'il faut pour réussir votre projet numérique"
        text="Applications, sites, logiciels, API, infrastructure et conseil : une équipe, un interlocuteur, un écosystème complet."
      >
        <nav aria-label="Expertises" className="mt-10 flex flex-wrap gap-2">
          {services.map((s) => (
            <Link key={s.slug} href={serviceHref(s.slug)} className="rounded-full border border-ivory/15 px-4 py-2 text-sm text-ivory/80 hover:border-emerald-300 hover:text-ivory">
              {s.title}
            </Link>
          ))}
        </nav>
      </PageHero>

      <Container className="space-y-6 py-20 sm:py-28">
        {services.map((s, i) => (
          <Reveal key={s.slug}>
            <section id={s.slug} className="scroll-mt-28 grid gap-10 rounded-[2rem] bg-white p-8 shadow-soft sm:p-12 lg:grid-cols-[1fr_1.2fr]">
              <div>
                <span className="font-display text-sm font-bold text-emerald">{String(i + 1).padStart(2, "0")}</span>
                <span className="mt-4 flex size-14 items-center justify-center rounded-2xl bg-night text-emerald-300">
                  <Icon name={s.icon} className="size-7" />
                </span>
                <h2 className="mt-6 text-2xl font-bold sm:text-3xl">{s.title}</h2>
                <p className="mt-4 leading-relaxed text-ink/80">{s.intro}</p>
                {s.technologies && (
                  <div className="mt-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/60">Technologies</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {s.technologies.map((t) => (
                        <span key={t} className="rounded-lg bg-ivory px-3 py-1.5 text-sm font-medium">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href={serviceHref(s.slug)}>
                    Découvrir ce service <Icon name="arrow" className="size-4" />
                  </ButtonLink>
                  <ButtonLink href="/demarrer-un-projet" variant="ghost">
                    Démarrer un projet
                  </ButtonLink>
                  {s.slug === "cloud-devops" && (
                    <ButtonLink href="/devops" variant="ghost">
                      Pôle DevOps <Icon name="arrow" className="size-4" />
                    </ButtonLink>
                  )}
                  {s.slug === "api-integration" && (
                    <ButtonLink href="/catalogue-api" variant="ghost">
                      Catalogue API <Icon name="arrow" className="size-4" />
                    </ButtonLink>
                  )}
                </div>
              </div>
              <div className="grid content-start gap-8 rounded-3xl bg-ivory-50 p-7 sm:grid-cols-2">
                <div className={s.extra ? "" : "sm:col-span-2"}>
                  <p className="mb-4 text-sm font-semibold">{s.groupLabel}</p>
                  <div className={s.extra ? "" : "sm:columns-2 sm:gap-8"}>
                    <CheckList items={s.items} />
                  </div>
                </div>
                {s.extra && (
                  <div>
                    <p className="mb-4 text-sm font-semibold">{s.extra.label}</p>
                    <CheckList items={s.extra.items} />
                  </div>
                )}
              </div>
            </section>
          </Reveal>
        ))}
      </Container>
    </>
  );
}
