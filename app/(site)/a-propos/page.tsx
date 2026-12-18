import type { Metadata } from "next";
import { getTexts } from "@/lib/data";
import { values } from "@/lib/content";
import { site } from "@/lib/site";
import { Icon } from "@/components/site/icons";
import { ButtonLink, Container, Eyebrow, PageHero, SectionHeading } from "@/components/site/ui";
import { Reveal } from "@/components/site/motion";

export const metadata: Metadata = {
  title: "À propos de MUZAYA",
  description: "Histoire, vision, mission et valeurs de MUZAYA, entreprise technologique engagée pour le développement numérique africain.",
  alternates: { canonical: "/a-propos" },
};

// Ne publier que des profils validés : ajoutez-les ici lorsqu'ils le sont.
const team: { name: string; role: string; group: "direction" | "technique" }[] = [];

export default async function AboutPage() {
  const t = await getTexts();
  const direction = team.filter((m) => m.group === "direction");
  const tech = team.filter((m) => m.group === "technique");
  return (
    <>
      <PageHero eyebrow="À propos" title="Une entreprise technologique au service de l'Afrique" text={t.aboutShort} />

      <Container className="grid gap-14 py-20 sm:py-28 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <SectionHeading eyebrow="Notre histoire" title="Pourquoi MUZAYA existe" />
        </Reveal>
        <Reveal delay={0.08}>
          <p className="text-lg leading-relaxed text-night/75">{t.history}</p>
        </Reveal>
      </Container>

      <section className="bg-night py-20 text-ivory sm:py-28">
        <Container className="grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl bg-night-700/60 p-10 ring-1 ring-ivory/10">
              <Eyebrow light>Vision</Eyebrow>
              <p className="font-display text-2xl font-semibold leading-snug">{t.vision}</p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="h-full rounded-3xl bg-emerald p-10">
              <Eyebrow light>Mission</Eyebrow>
              <p className="font-display text-2xl font-semibold leading-snug">{t.mission}</p>
            </div>
          </Reveal>
        </Container>
        <Container className="mt-16 text-center">
          <p className="font-display text-sm font-bold uppercase tracking-[0.3em] text-emerald-300">{site.signature}</p>
        </Container>
      </section>

      <Container className="py-20 sm:py-28">
        <SectionHeading eyebrow="Nos valeurs" title="Ce qui guide notre travail" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="rounded-3xl bg-white p-7 shadow-soft">
              <Icon name={v.icon} className="size-6 text-emerald" />
              <h3 className="mt-4 text-lg font-bold">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-night/65">{v.text}</p>
            </div>
          ))}
        </div>
      </Container>

      <section className="bg-ivory-200/60 py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Équipe" title="Les femmes et les hommes de MUZAYA" />
          {team.length === 0 ? (
            <p className="mt-8 max-w-2xl rounded-3xl bg-white p-8 text-night/65 shadow-soft">
              La présentation de l&apos;équipe dirigeante et de l&apos;équipe technique sera publiée prochainement, avec les profils validés par leurs titulaires.
            </p>
          ) : (
            <div className="mt-12 space-y-12">
              {[
                ["Équipe dirigeante", direction],
                ["Équipe technique", tech],
              ].map(([label, list]) =>
                (list as typeof team).length ? (
                  <div key={label as string}>
                    <h3 className="text-lg font-bold">{label as string}</h3>
                    <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                      {(list as typeof team).map((m) => (
                        <div key={m.name} className="rounded-3xl bg-white p-6 shadow-soft">
                          <div className="flex size-14 items-center justify-center rounded-full bg-night font-display font-bold text-ivory">{m.name.charAt(0)}</div>
                          <p className="mt-4 font-bold">{m.name}</p>
                          <p className="text-sm text-night/60">{m.role}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null,
              )}
            </div>
          )}
        </Container>
      </section>

      <Container className="grid gap-6 py-20 sm:py-28 lg:grid-cols-2">
        <div className="rounded-3xl bg-white p-10 shadow-soft">
          <Eyebrow>Engagement</Eyebrow>
          <h2 className="text-2xl font-bold">Pour le développement numérique africain</h2>
          <p className="mt-4 leading-relaxed text-night/70">{t.commitment}</p>
        </div>
        <div className="rounded-3xl bg-night p-10 text-ivory">
          <Eyebrow light>Collaborateurs et partenaires</Eyebrow>
          <h2 className="text-2xl font-bold">Construisons ensemble</h2>
          <p className="mt-4 leading-relaxed text-ivory/70">{t.partnershipText}</p>
          <ButtonLink href="/contact?objet=partenariat" className="mt-8">
            Devenir partenaire
          </ButtonLink>
        </div>
      </Container>
    </>
  );
}
