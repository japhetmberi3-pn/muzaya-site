import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { getApis } from "@/lib/data";
import { Icon } from "@/components/site/icons";
import { ButtonLink, CheckList, Container, PageHero } from "@/components/site/ui";

export const metadata: Metadata = pageMeta({
  title: "Catalogue API — Intégrez nos services",
  description:
    "Les API publiques et commerciales de RoO! : fonctionnalités, documentation, conditions d'accès et tarifs, pour connecter vos applications.",
  path: "/catalogue-api",
});

export default async function ApiCatalogPage() {
  const apis = await getApis();
  return (
    <>
      <PageHero eyebrow="Développeurs & intégrateurs" title="Catalogue API RoO!" text="Connectez vos applications aux services de l'écosystème RoO!" />
      <Container className="py-16 sm:py-24">
        {apis.length === 0 ? (
          <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
            <div className="rounded-3xl bg-white p-8 shadow-soft sm:p-12">
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald/10 px-3 py-1 text-xs font-semibold text-emerald-700">
                <Icon name="clock" className="size-3.5" /> Catalogue en préparation
              </span>
              <h2 className="mt-5 text-2xl font-bold">Nos premières API publiques arrivent</h2>
              <p className="mt-4 leading-relaxed text-ink/80">
                Aucune API n&apos;est encore ouverte au public. Ce catalogue s&apos;enrichira au fil de nos lancements. Chaque API y sera présentée avec sa description, ses fonctionnalités, ses cas d&apos;utilisation, ses conditions d&apos;accès, sa documentation technique, ses tarifs et sa procédure de demande d&apos;accès.
              </p>
              <ButtonLink href="/contact?objet=commercial" className="mt-8">
                Être informé du lancement
              </ButtonLink>
            </div>
            <div className="rounded-3xl bg-night p-8 text-ivory sm:p-12">
              <h2 className="text-xl font-bold">Besoin d&apos;une API dès maintenant ?</h2>
              <p className="mt-3 text-ivory/70">RoO! conçoit et intègre des API sur mesure :</p>
              <div className="mt-6">
                <CheckList light items={["API REST et services backend", "Intégration de paiements", "Authentification", "Synchronisation de plateformes"]} />
              </div>
              <ButtonLink href="/demarrer-un-projet?type=API+et+int%C3%A9gration" className="mt-8">
                Démarrer un projet API
              </ButtonLink>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {apis.map((a) => (
              <Link key={a.slug} href={`/catalogue-api/${a.slug}`} className="group rounded-3xl bg-white p-7 shadow-soft transition hover:-translate-y-1 hover:shadow-lift">
                <Icon name="api" className="size-7 text-emerald" />
                <h2 className="mt-5 text-xl font-bold">{a.name}</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink/75">{a.description}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
                  Documentation et accès <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        )}
      </Container>
    </>
  );
}
