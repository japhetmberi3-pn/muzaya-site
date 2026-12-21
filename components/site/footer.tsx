import Link from "next/link";
import { mainNav, site } from "@/lib/site";
import { serviceHref, services } from "@/lib/content";
import { Container, Logo } from "./ui";
import { Icon } from "./icons";
import { CurrentYear } from "./current-year";

export function Footer() {
  const { contact } = site;
  return (
    <footer className="relative overflow-hidden bg-night-900 text-ivory">
      <div aria-hidden="true" className="absolute -left-40 top-0 size-[420px] rounded-full bg-emerald/10 blur-3xl" />
      <Container className="relative grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo light size="lg" tagline />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/65">{site.slogan}</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/50">
            Une équipe basée à {site.contact.city}, à l&apos;écoute de vos projets. Écrivez-nous, on vous répond.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-ivory">Navigation</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-ivory/60">
            {mainNav.map((l) => (
              <li key={l.href}>
                <Link className="hover:text-ivory" href={l.href}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link className="hover:text-ivory" href="/catalogue-api">
                Catalogue API
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-ivory">Expertises</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-ivory/60">
            {services.map((s) => (
              <li key={s.slug}>
                <Link className="hover:text-ivory" href={serviceHref(s.slug)}>
                  {s.title.replace("Développement d'", "").replace(/^./, (c) => c.toUpperCase())}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-ivory">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm text-ivory/60">
            {contact.email ? (
              <li>
                <a className="inline-flex items-center gap-2 hover:text-ivory" href={`mailto:${contact.email}`}>
                  <Icon name="mail" className="size-4 text-emerald-300" />
                  {contact.email}
                </a>
              </li>
            ) : (
              <li>
                <Link className="inline-flex items-center gap-2 hover:text-ivory" href="/contact">
                  <Icon name="mail" className="size-4 text-emerald-300" />
                  Écrivez-nous
                </Link>
              </li>
            )}
            {contact.phone && (
              <li>
                <a className="inline-flex items-center gap-2 hover:text-ivory" href={`tel:${contact.phone.replace(/\s/g, "")}`}>
                  <Icon name="phone" className="size-4 text-emerald-300" />
                  {contact.phone}
                </a>
              </li>
            )}
            <li className="inline-flex items-start gap-2">
              <Icon name="pin" className="mt-0.5 size-4 shrink-0 text-emerald-300" />
              {contact.address || contact.city}
            </li>
          </ul>
          {site.social.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-3 text-sm">
              {site.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="rounded-full border border-ivory/15 px-3 py-1.5 text-ivory/70 hover:text-ivory">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Container>
      <div aria-hidden="true" className="pointer-events-none relative select-none overflow-hidden">
        <p className="-mb-[0.18em] bg-gradient-to-b from-emerald-300/50 via-emerald/20 to-transparent bg-clip-text text-center font-display text-[34vw] font-extrabold leading-none tracking-[-0.03em] text-transparent lg:text-[26rem]">
          RoO!
        </p>
      </div>
      <div className="relative border-t border-ivory/10 bg-night-900">
        <Container className="flex flex-col gap-3 py-6 text-xs text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> RoO! Tous droits réservés.
          </p>
          <ul className="flex flex-wrap gap-5">
            <li>
              <Link className="hover:text-ivory" href="/mentions-legales">
                Mentions légales
              </Link>
            </li>
            <li>
              <Link className="hover:text-ivory" href="/confidentialite">
                Politique de confidentialité
              </Link>
            </li>
            <li>
              <Link className="hover:text-ivory" href="/sitemap.xml">
                Plan du site
              </Link>
            </li>
          </ul>
        </Container>
      </div>
    </footer>
  );
}
