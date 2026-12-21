import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { MARK_DOT, MARK_PATH } from "@/lib/brand";
import { getArticles, getRealisations, getSolutions, getTexts } from "@/lib/data";
import { homeFaq, process, serviceHref, services, values } from "@/lib/content";
import { Icon } from "@/components/site/icons";
import { ButtonLink, Container, Eyebrow, SectionHeading } from "@/components/site/ui";
import {
  DrawLine,
  FadeIn,
  Magnetic,
  Parallax,
  Reveal,
  Scribble,
  Stagger,
  StaggerItem,
  Tilt,
  WordReveal,
} from "@/components/site/motion";
import { ArticleCard, SolutionCard } from "@/components/site/cards";
import { ExperienceSection } from "@/components/site/experience";
import { Faq } from "@/components/site/faq";
import { Contours } from "@/components/site/contours";
import { Aurora, BrandScroll, CountUp, HeroLogo, IntroSplash, SpotCard, Spotlight } from "@/components/site/fx";

const promises = [
  {
    icon: "chat" as const,
    title: "On commence par vous écouter",
    text: "Avant la moindre ligne de code, on prend le temps de comprendre votre métier, vos clients et vos contraintes.",
  },
  {
    icon: "handshake" as const,
    title: "Un interlocuteur, pas un ticket",
    text: "Vous savez toujours à qui parler. On vous explique nos choix simplement, sans jargon inutile.",
  },
  {
    icon: "wrench" as const,
    title: "On reste après la livraison",
    text: "Maintenance, évolutions, conseils : votre solution continue de grandir avec votre activité.",
  },
];

export const metadata: Metadata = pageMeta({
  title: "Roo! — Applications, sites et logiciels au Congo",
  absoluteTitle: true,
  description:
    "Roo!, entreprise technologique à Brazzaville : applications web et mobiles, sites, logiciels sur mesure, API, cloud et DevOps. Parlons de votre projet.",
  path: "/",
});

export default async function HomePage() {
  const [texts, solutions, realisations, articles] = await Promise.all([getTexts(), getSolutions(), getRealisations(), getArticles()]);

  return (
    <>
      <IntroSplash />

      {/* Hero */}
      <section className="bg-graphite relative flex min-h-[100svh] items-center overflow-hidden text-ivory">
        <Contours />
        <Aurora className="opacity-40" />
        <Spotlight />
        <Container className="relative grid items-center gap-10 pb-24 pt-32 sm:pt-40 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:pb-28">
          <div>
            <FadeIn afterIntro>
              <p className="mb-7 inline-flex items-center gap-2.5 rounded-full bg-ivory/5 py-1.5 pl-1.5 pr-4 text-xs font-medium text-ivory/85 ring-1 ring-ivory/15 backdrop-blur">
                <span className="rounded-full bg-emerald px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">Congo</span>
                Basés à Brazzaville · au service de l&apos;Afrique
              </p>
            </FadeIn>
            <h1 className="font-condensed text-[3.1rem] font-semibold uppercase leading-[0.98] tracking-[-0.005em] sm:text-7xl lg:text-[80px]">
              <WordReveal text={texts.heroTitle} delay={0.1} afterIntro highlight={["numériques", "demain"]} />
            </h1>
            <FadeIn delay={0.55} afterIntro>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-ivory/70">{texts.heroText}</p>
            </FadeIn>
            <FadeIn delay={0.75} afterIntro className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Magnetic>
                <ButtonLink href="/demarrer-un-projet" className="px-7 py-4 text-base">
                  Parlons de votre projet <Icon name="arrow" className="size-4" />
                </ButtonLink>
              </Magnetic>
              <Magnetic>
                <ButtonLink href="/solutions" variant="outline" className="px-7 py-4 text-base backdrop-blur">
                  Découvrir nos solutions
                </ButtonLink>
              </Magnetic>
            </FadeIn>
            <FadeIn delay={0.95} afterIntro>
              <dl className="mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-ivory/10 pt-8">
                {[
                  { n: services.length, l: "expertises" },
                  { n: solutions.length, l: "produits maison" },
                  { n: process.length, l: "étapes claires" },
                ].map((s) => (
                  <div key={s.l}>
                    <dt className="sr-only">{s.l}</dt>
                    <dd className="text-gradient font-display text-4xl font-extrabold">
                      <CountUp to={s.n} />
                    </dd>
                    <dd className="mt-1 text-xs text-ivory/55">{s.l}</dd>
                  </div>
                ))}
              </dl>
            </FadeIn>
          </div>
          <HeroLogo />
        </Container>
        {/* Indicateur de défilement */}
        <a
          href="#equipe"
          aria-label="Défiler vers la suite"
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-ivory/40 transition hover:text-ivory/80 sm:flex"
        >
          Découvrir
          <span className="flex h-9 w-5 justify-center rounded-full border border-ivory/25 pt-1.5">
            <span className="h-2 w-0.5 animate-bounce rounded-full bg-emerald-300" />
          </span>
        </a>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-emerald/60 to-transparent" />
      </section>

      {/* Une équipe humaine */}
      <section id="equipe" className="relative scroll-mt-20 py-24 sm:py-32">
        <Container className="grid items-center gap-16 lg:grid-cols-[1fr_1.1fr]">
          <Reveal from="right">
            <Eyebrow>Avant tout, des personnes</Eyebrow>
            <h2 className="text-3xl font-bold leading-tight sm:text-5xl">
              Derrière chaque écran, une équipe qui <Scribble>vous ressemble</Scribble>.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/80">
              Nous sommes une équipe d&apos;ingénieurs, de designers et de passionnés du numérique, installée à Brazzaville. Nous connaissons
              les réalités du terrain : connexion parfois capricieuse, paiement mobile, clients pressés. Alors nous construisons des outils
              simples, robustes, et qui servent vraiment.
            </p>
            <ButtonLink href="/a-propos" variant="ghost" className="-ml-6 mt-6">
              Faire connaissance <Icon name="arrow" className="size-4" />
            </ButtonLink>
          </Reveal>
          <Stagger className="grid gap-4" gap={0.12}>
            {promises.map((p, i) => (
              <StaggerItem key={p.title}>
                <Tilt>
                  <div
                    className={`flex gap-5 rounded-3xl p-6 transition-shadow hover:shadow-lift sm:p-7 ${
                      i === 1 ? "bg-night text-ivory sm:ml-10" : "bg-white shadow-soft"
                    } ${i === 2 ? "sm:ml-20" : ""}`}
                  >
                    <span
                      className={`flex size-12 shrink-0 items-center justify-center rounded-2xl ${
                        i === 1 ? "bg-emerald text-white" : "bg-emerald/10 text-emerald"
                      }`}
                    >
                      <Icon name={p.icon} className="size-6" />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold">{p.title}</h3>
                      <p className={`mt-1.5 text-sm leading-relaxed ${i === 1 ? "text-ivory/70" : "text-ink/75"}`}>{p.text}</p>
                    </div>
                  </div>
                </Tilt>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* Expertises */}
      <section className="bg-ivory-200/50 py-24 sm:py-32">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal>
              <SectionHeading
                eyebrow="Ce que nous faisons"
                title="Tout ce qu'il faut pour donner vie à votre idée"
                text="Du premier échange jusqu'à la mise en ligne, et bien après : on vous accompagne à chaque étape."
              />
            </Reveal>
            <ButtonLink href="/services" variant="ghost" className="self-start md:self-auto">
              Tous nos services <Icon name="arrow" className="size-4" />
            </ButtonLink>
          </div>
          <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" gap={0.07}>
            {services.map((s, i) => (
              <StaggerItem key={s.slug} className={i === 0 ? "lg:col-span-2" : ""}>
                <SpotCard className={`h-full rounded-3xl ${i === 0 ? "glow-border" : ""}`}>
                <Link
                  href={serviceHref(s.slug)}
                  className={`group relative flex h-full flex-col overflow-hidden rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1.5 ${
                    i === 0 ? "bg-night text-ivory" : "bg-white/80 shadow-soft ring-1 ring-night/5 hover:shadow-lift"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute -right-10 -top-10 size-32 rounded-full bg-emerald/0 blur-2xl transition-colors duration-500 group-hover:bg-emerald/25"
                  />
                  <span
                    className={`relative flex size-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 ${
                      i === 0 ? "bg-emerald text-white" : "bg-emerald/10 text-emerald"
                    }`}
                  >
                    <Icon name={s.icon} className="size-6" />
                  </span>
                  <h3 className="relative mt-6 text-lg font-bold">{s.title}</h3>
                  <p className={`relative mt-2 flex-1 text-sm leading-relaxed ${i === 0 ? "text-ivory/65" : "text-ink/75"}`}>{s.short}</p>
                  <Icon
                    name="arrow"
                    className={`relative mt-6 size-5 transition-transform group-hover:translate-x-1.5 ${i === 0 ? "text-emerald-300" : "text-emerald"}`}
                  />
                </Link>
                </SpotCard>
              </StaggerItem>
            ))}
            <StaggerItem className="sm:col-span-2 lg:col-span-3">
              <Link
                href="/catalogue-api"
                className="group flex h-full flex-col justify-between rounded-3xl border border-dashed border-emerald/40 p-7 transition hover:bg-emerald/5"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald">Développeurs</p>
                  <h3 className="mt-3 text-lg font-bold">Catalogue API Roo!</h3>
                  <p className="mt-2 text-sm text-ink/75">Intégrez nos services à vos applications.</p>
                </div>
                <Icon name="arrow" className="mt-6 size-5 text-emerald transition-transform group-hover:translate-x-1.5" />
              </Link>
            </StaggerItem>
          </Stagger>
        </Container>
      </section>

      {/* Signature de marque, racontée au défilement */}
      <BrandScroll />

      {/* Solutions */}
      <section className="relative overflow-hidden bg-night py-24 text-ivory sm:py-32">
        <Aurora className="opacity-40" />
        <div className="bg-grid absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <Spotlight />
        <Container className="relative">
          <Reveal>
            <SectionHeading
              light
              eyebrow="Nos solutions"
              title={
                <>
                  Des produits pensés ici, <span className="text-shine">pour les gens d&apos;ici</span>
                </>
              }
              text="Commerce, santé, agriculture : nous construisons nos propres plateformes. Chaque produit affiche son statut réel, sans promesse en l'air."
            />
          </Reveal>
          <Stagger className="mt-14 grid gap-6 md:grid-cols-3" gap={0.1}>
            {solutions.map((s) => (
              <StaggerItem key={s.slug}>
                <Tilt className="h-full">
                  <SpotCard className="h-full rounded-3xl">
                    <SolutionCard s={s} dark />
                  </SpotCard>
                </Tilt>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mt-12 text-center">
            <ButtonLink href="/solutions" variant="outline">
              Explorer toutes nos solutions <Icon name="arrow" className="size-4" />
            </ButtonLink>
          </Reveal>
        </Container>
      </section>

      {/* Pourquoi Roo! + méthode */}
      <section className="py-24 sm:py-32">
        <Container>
          <Reveal>
            <SectionHeading
              center
              eyebrow="Pourquoi Roo! ?"
              title="Un partenaire technique, pas seulement une agence"
              text="Nous concevons, développons, déployons et faisons évoluer vos solutions, avec des engagements clairs et tenus."
            />
          </Reveal>
          <Stagger className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3" gap={0.08}>
            {values.map((v) => (
              <StaggerItem key={v.title}>
                <div className="group flex gap-5">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-night text-emerald-300 transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-6">
                    <Icon name={v.icon} className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold">{v.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/75">{v.text}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mt-24">
            <div className="relative overflow-hidden rounded-[2rem] bg-white p-8 shadow-soft sm:p-12">
              <h3 className="text-center text-2xl font-bold">Comment on avance ensemble</h3>
              <p className="mx-auto mt-2 max-w-lg text-center text-sm text-ink/70">Cinq étapes simples, et vous êtes associé à chacune d&apos;elles.</p>
              <div className="relative mt-12">
                <DrawLine className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-emerald/0 via-emerald/50 to-emerald/0 md:block" />
                <Stagger as="ol" className="relative grid gap-8 md:grid-cols-5" gap={0.15}>
                  {process.map((p) => (
                    <StaggerItem as="li" key={p.step} className="relative">
                      <span className="relative z-10 flex size-12 items-center justify-center rounded-full bg-night font-display text-sm font-extrabold text-emerald-300 ring-8 ring-white">
                        {p.step}
                      </span>
                      <h4 className="mt-5 font-bold">{p.title}</h4>
                      <p className="mt-1.5 text-sm text-ink/70">{p.text}</p>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* À propos */}
      <section className="bg-ivory-200/60 py-24 sm:py-32">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal from="right">
            <SectionHeading eyebrow="Qui sommes-nous" title="Transformer vos idées en solutions concrètes" />
            <p className="mt-6 text-lg leading-relaxed text-ink/80">{texts.aboutShort}</p>
            <ButtonLink href="/a-propos" className="mt-8">
              Découvrir Roo! <Icon name="arrow" className="size-4" />
            </ButtonLink>
          </Reveal>
          <Stagger className="grid gap-4 sm:grid-cols-2" gap={0.12}>
            <StaggerItem className="sm:row-span-2">
              <div className="relative h-full overflow-hidden rounded-3xl bg-night p-8 text-ivory">
                <svg viewBox="0 0 32 32" className="absolute -bottom-8 -right-8 size-40 opacity-10" aria-hidden="true">
                  <path d={MARK_PATH} fill="none" stroke="#6FBFAA" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx={MARK_DOT.cx} cy={MARK_DOT.cy} r={MARK_DOT.r} fill="#6FBFAA" />
                </svg>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">Vision</p>
                <p className="relative mt-4 font-display text-xl font-semibold leading-snug">{texts.vision}</p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="h-full rounded-3xl bg-white p-8 shadow-soft">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald">Mission</p>
                <p className="mt-4 leading-relaxed text-ink/85">{texts.mission}</p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="h-full rounded-3xl bg-emerald p-8 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">Notre promesse</p>
                <p className="mt-4 font-display text-lg font-semibold">De l&apos;idée à la production, de la production à l&apos;évolution.</p>
              </div>
            </StaggerItem>
          </Stagger>
        </Container>
      </section>

      {/* Expérience terrain par domaine */}
      <section className="py-24 sm:py-32">
        <Container>
          <ExperienceSection />
        </Container>
      </section>

      {/* Réalisations */}
      <section className="pb-24 sm:pb-32">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal>
              <SectionHeading eyebrow="Nos produits" title="Ce que nous construisons en ce moment" text="Nos propres produits, en cours de développement. Le statut affiché est toujours le statut réel." />
            </Reveal>
            <ButtonLink href="/realisations" variant="ghost" className="self-start md:self-auto">
              Voir le portfolio <Icon name="arrow" className="size-4" />
            </ButtonLink>
          </div>
          <Stagger className="mt-12 divide-y divide-night/10 overflow-hidden rounded-3xl bg-white shadow-soft" gap={0.08}>
            {realisations.slice(0, 4).map((r) => (
              <StaggerItem key={r.slug}>
                <Link
                  href={`/realisations/${r.slug}`}
                  className="group relative flex flex-col gap-3 p-6 transition-colors hover:bg-ivory-50 sm:flex-row sm:items-center sm:gap-8 sm:p-8"
                >
                  <span className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-emerald transition-transform duration-300 group-hover:scale-y-100" />
                  <span className="w-32 shrink-0 text-sm text-ink/60">{r.sector}</span>
                  <span className="flex-1">
                    <span className="block text-lg font-bold transition-colors group-hover:text-emerald">{r.name}</span>
                    <span className="mt-1 block text-sm text-ink/70">{r.summary}</span>
                  </span>
                  <span
                    className={`self-start rounded-full px-3 py-1 text-xs font-semibold sm:self-auto ${
                      r.status === "livre" ? "bg-emerald text-white" : "bg-emerald/10 text-emerald-700"
                    }`}
                  >
                    {r.status === "livre" ? "Livré" : "En cours"}
                  </span>
                  <Icon name="arrow" className="hidden size-5 text-night/30 transition group-hover:translate-x-1 group-hover:text-emerald sm:block" />
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* Actualités */}
      {articles.length > 0 && (
        <section className="pb-24 sm:pb-32">
          <Container>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <Reveal>
                <SectionHeading eyebrow="Actualités" title="Les dernières nouvelles de Roo!" />
              </Reveal>
              <ButtonLink href="/actualites" variant="ghost" className="self-start md:self-auto">
                Toutes les actualités <Icon name="arrow" className="size-4" />
              </ButtonLink>
            </div>
            <Stagger className="mt-12 grid gap-6 md:grid-cols-3" gap={0.1}>
              {articles.slice(0, 3).map((a) => (
                <StaggerItem key={a.slug}>
                  <ArticleCard a={a} />
                </StaggerItem>
              ))}
            </Stagger>
          </Container>
        </section>
      )}

      {/* Questions fréquentes */}
      <section className="bg-ivory-200/60 py-24 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              eyebrow="Questions fréquentes"
              title="Avant de vous lancer"
              text="Les réponses aux questions que l'on nous pose le plus souvent. Une autre question ? Écrivez-nous, on vous répond."
            />
            <ButtonLink href="/contact" variant="ghost" className="-ml-6 mt-6">
              Poser une question <Icon name="arrow" className="size-4" />
            </ButtonLink>
          </Reveal>
          <Reveal delay={0.1}>
            <Faq items={homeFaq} />
          </Reveal>
        </Container>
      </section>

      {/* Partenariats */}
      <section className="py-24 sm:py-32">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-700 to-emerald p-10 text-white sm:p-16">
              <div className="bg-grid absolute inset-0 opacity-50" />
              <Parallax className="absolute -right-10 -top-10" amount={30}>
                <svg viewBox="0 0 32 32" className="size-72 opacity-15" aria-hidden="true">
                  <path d={MARK_PATH} fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx={MARK_DOT.cx} cy={MARK_DOT.cy} r={MARK_DOT.r} fill="#FFFFFF" />
                </svg>
              </Parallax>
              <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
                <div>
                  <Eyebrow light>Partenariats</Eyebrow>
                  <h2 className="text-3xl font-bold sm:text-4xl">Construisons ensemble le numérique africain</h2>
                  <p className="mt-4 max-w-xl text-white/80">{texts.partnershipText}</p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                  <Magnetic>
                    <ButtonLink href="/contact?objet=partenariat" variant="light">
                      Proposer un partenariat <Icon name="arrow" className="size-4" />
                    </ButtonLink>
                  </Magnetic>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Contact */}
      <section className="relative overflow-hidden bg-night-900 py-28 text-ivory sm:py-40">
        <Aurora />
        <Spotlight />
        <Container className="relative text-center">
          <Reveal>
            <span className="logo-gloss mx-auto mb-8 inline-flex rounded-[28%] shadow-[0_30px_70px_-15px_rgba(39,143,118,0.8)] ring-1 ring-emerald-300/40">
              <svg viewBox="0 0 32 32" className="size-20 sm:size-24" aria-hidden="true">
                <rect width="32" height="32" rx="9" fill="#33373B" />
                <path d={MARK_PATH} fill="none" stroke="#6FBFAA" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx={MARK_DOT.cx} cy={MARK_DOT.cy} r={MARK_DOT.r} fill="#E3C27A" />
              </svg>
            </span>
            <p className="text-sm font-medium text-emerald-300">Un message, un appel, un café ?</p>
            <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">
              Vous avez un projet ? <span className="text-shine">Parlons-en.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-ivory/65">
              Racontez-nous votre idée avec vos mots. Vous recevez une référence de suivi et une vraie personne de l&apos;équipe vous recontacte
              rapidement.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Magnetic>
                <ButtonLink href="/demarrer-un-projet">
                  Démarrer un projet <Icon name="arrow" className="size-4" />
                </ButtonLink>
              </Magnetic>
              <Magnetic>
                <ButtonLink href="/contact" variant="outline">
                  Nous écrire
                </ButtonLink>
              </Magnetic>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
