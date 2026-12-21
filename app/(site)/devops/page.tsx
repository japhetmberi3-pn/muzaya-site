import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { devopsDomains, devopsOffers } from "@/lib/content";
import { Icon } from "@/components/site/icons";
import { ButtonLink, CheckList, Container, PageHero, SectionHeading } from "@/components/site/ui";
import { Reveal } from "@/components/site/motion";

export const metadata: Metadata = pageMeta({
  title: "DevOps, cloud et infrastructure au Congo",
  description:
    "Docker, Kubernetes, CI/CD, Terraform, supervision et maintenance : RoO! met en place et fait vivre l'infrastructure de vos applications, en toute sécurité.",
  path: "/devops",
});

export default function DevopsPage() {
  return (
    <>
      <PageHero
        eyebrow="Pôle DevOps, Cloud & Infrastructure"
        title="De l'idée à la production, de la production à l'évolution."
        text="Des infrastructures fiables, sécurisées, automatisées et évolutives, sur tout le cycle de vie de vos applications."
      >
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/demarrer-un-projet?type=Infrastructure+et+DevOps">Parler de votre infrastructure</ButtonLink>
          <ButtonLink href="#offres" variant="outline">
            Voir les offres
          </ButtonLink>
        </div>
      </PageHero>

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Services DevOps"
            title="Sept domaines maîtrisés"
            text="RoO! ne vend pas uniquement le développement d'une application : nous pouvons aussi prendre en charge son infrastructure, son automatisation, sa surveillance et sa maintenance."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {devopsDomains.map((d, i) => (
              <Reveal key={d.title} delay={(i % 3) * 0.06}>
                <article className="h-full rounded-3xl bg-white p-7 shadow-soft">
                  <div className="flex items-center gap-4">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-emerald/10 text-emerald">
                      <Icon name={d.icon} className="size-5" />
                    </span>
                    <h3 className="text-lg font-bold">{d.title}</h3>
                  </div>
                  <div className="mt-6">
                    <CheckList items={d.items} />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section id="offres" className="scroll-mt-24 bg-night py-20 text-ivory sm:py-28">
        <Container>
          <SectionHeading light eyebrow="Offres commerciales" title="Quatre offres, selon vos besoins" text="Les tarifs sont établis selon la complexité, les ressources et les engagements de service." />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {devopsOffers.map((o, i) => (
              <Reveal key={o.name} delay={i * 0.06}>
                <article className={`flex h-full flex-col rounded-3xl p-7 ${i === 1 ? "bg-emerald" : "bg-night-700/60 ring-1 ring-ivory/10"}`}>
                  <p className={`text-xs font-semibold uppercase tracking-[0.16em] ${i === 1 ? "text-white/70" : "text-emerald-300"}`}>Offre {i + 1}</p>
                  <h3 className="mt-2 text-xl font-bold">{o.name}</h3>
                  <div className="mt-6 flex-1">
                    <CheckList items={o.items} light />
                  </div>
                  <ButtonLink href={`/demarrer-un-projet?type=Infrastructure+et+DevOps`} variant={i === 1 ? "light" : "outline"} className="mt-8">
                    Demander un devis
                  </ButtonLink>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
