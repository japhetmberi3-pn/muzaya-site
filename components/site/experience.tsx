import { experiences, knowhow } from "@/lib/content";
import { Icon } from "./icons";
import { SectionHeading } from "./ui";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { SpotCard } from "./fx";
import { ExperienceShowcase } from "./showcase";

/** Expérience terrain par domaine (sans citer les noms des projets). */
export function ExperienceSection({ heading = true }: { heading?: boolean }) {
  return (
    <div>
      {heading && (
        <Reveal>
          <SectionHeading
            eyebrow="Notre expérience"
            title="Six domaines où nous avons déjà construit de vraies plateformes"
            text="Emploi, commerce, santé, assurance, réseaux sociaux, éducation : notre équipe a conçu, développé, déployé et fait évoluer des applications complètes, du serveur à l'écran. Autant d'expérience que nous mettons au service de votre projet."
          />
        </Reveal>
      )}

      <Reveal className={heading ? "mt-14" : ""}>
        <ExperienceShowcase />
      </Reveal>

      <Stagger className="mt-10 grid gap-6 lg:grid-cols-2" gap={0.1}>
        {experiences.map((e, i) => {
          const dark = i === 0 || i === 3 || i === 4; // alternance en zigzag sur la grille 2 colonnes
          return (
            <StaggerItem key={e.domain}>
              <SpotCard className="h-full rounded-[2rem]">
                <article
                  className={`flex h-full flex-col rounded-[2rem] p-8 transition-shadow duration-300 sm:p-10 ${
                    dark ? "bg-night text-ivory" : "bg-white shadow-soft ring-1 ring-night/5 hover:shadow-lift"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`flex size-14 shrink-0 items-center justify-center rounded-2xl ${
                        dark ? "bg-emerald text-white" : "bg-emerald/10 text-emerald"
                      }`}
                    >
                      <Icon name={e.icon} className="size-7" />
                    </span>
                    <h3 className="text-2xl font-bold leading-tight">{e.domain}</h3>
                  </div>
                  <p className={`mt-5 leading-relaxed ${dark ? "text-ivory/75" : "text-ink/80"}`}>{e.pitch}</p>
                  <ul className="mt-6 grid flex-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                    {e.features.map((f) => (
                      <li key={f} className={`flex gap-2.5 text-sm leading-snug ${dark ? "text-ivory/85" : "text-ink/85"}`}>
                        <Icon name="check" className={`mt-0.5 size-4 shrink-0 ${dark ? "text-emerald-300" : "text-emerald"}`} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-8 flex flex-wrap gap-2" aria-label="Technologies utilisées">
                    {e.stack.map((t) => (
                      <li
                        key={t}
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          dark ? "bg-ivory/10 text-ivory/80 ring-1 ring-ivory/15" : "bg-night/5 text-ink/80 ring-1 ring-night/10"
                        }`}
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </article>
              </SpotCard>
            </StaggerItem>
          );
        })}
      </Stagger>

      <Reveal className="mt-10">
        <div className="rounded-[2rem] bg-emerald/[0.07] p-8 ring-1 ring-emerald/15 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald">Ce que l&apos;on maîtrise sur chaque projet</p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {knowhow.map((k) => (
              <li key={k.label} className="flex items-center gap-3 text-sm font-medium text-ink/85">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white text-emerald shadow-soft">
                  <Icon name={k.icon} className="size-4" />
                </span>
                {k.label}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </div>
  );
}
