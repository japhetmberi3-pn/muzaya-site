import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { readDb } from "@/lib/db";
import { solutionStatusLabel } from "@/lib/content";
import { Card, Flash, LinkButton, PageTitle, Pill } from "@/components/admin/ui";

export const metadata = { title: "Solutions" };

export default async function SolutionsAdmin({ searchParams }: PageProps<"/admin/solutions">) {
  await requireUser("solutions");
  const sp = await searchParams;
  const { solutions } = await readDb();
  return (
    <>
      <Flash ok={sp.ok} />
      <PageTitle title="Solutions" text="Produits de l'écosystème MUZAYA. N'indiquez « Disponible » que pour un produit réellement commercialisé." action={<LinkButton href="/admin/solutions/nouveau">Ajouter une solution</LinkButton>} />
      <Card className="divide-y divide-night/10 p-0">
        {[...solutions].sort((a, b) => a.order - b.order).map((s) => (
          <Link key={s.slug} href={`/admin/solutions/${s.slug}`} className="flex flex-wrap items-center gap-3 px-6 py-4 hover:bg-ivory-50">
            <span className="flex-1 font-semibold">{s.name}</span>
            <Pill status={s.status === "disponible" ? "accepte" : s.status === "lancement" ? "devis-envoye" : "en-etude"} label={solutionStatusLabel[s.status]} />
            <Pill status={s.published ? "accepte" : "clos"} label={s.published ? "Publiée" : "Masquée"} />
          </Link>
        ))}
      </Card>
    </>
  );
}
