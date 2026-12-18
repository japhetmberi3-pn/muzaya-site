import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { readDb } from "@/lib/db";
import { Card, Flash, LinkButton, PageTitle, Pill } from "@/components/admin/ui";

export const metadata = { title: "Réalisations" };

export default async function RealisationsAdmin({ searchParams }: PageProps<"/admin/realisations">) {
  await requireUser("realisations");
  const sp = await searchParams;
  const { realisations } = await readDb();
  return (
    <>
      <Flash ok={sp.ok} />
      <PageTitle title="Réalisations" text="Portfolio. Ne publiez un projet client qu'avec son autorisation." action={<LinkButton href="/admin/realisations/nouveau">Ajouter un projet</LinkButton>} />
      <Card className="divide-y divide-night/10 p-0">
        {realisations.map((r) => (
          <Link key={r.slug} href={`/admin/realisations/${r.slug}`} className="flex flex-wrap items-center gap-3 px-6 py-4 hover:bg-ivory-50">
            <span className="flex-1 font-semibold">{r.name}</span>
            <span className="text-xs text-night/50">{r.client}</span>
            <Pill status={r.status === "livre" ? "accepte" : "en-etude"} label={r.status === "livre" ? "Livré" : "En cours"} />
            <Pill status={r.published ? "accepte" : "clos"} label={r.published ? "Publié" : "Dépublié"} />
          </Link>
        ))}
      </Card>
    </>
  );
}
