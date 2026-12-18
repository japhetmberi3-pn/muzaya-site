import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { readDb } from "@/lib/db";
import { Card, Empty, Flash, LinkButton, PageTitle, Pill } from "@/components/admin/ui";

export const metadata = { title: "Catalogue API" };

export default async function ApisAdmin({ searchParams }: PageProps<"/admin/api">) {
  await requireUser("apis");
  const sp = await searchParams;
  const { apis } = await readDb();
  return (
    <>
      <Flash ok={sp.ok} />
      <PageTitle title="Catalogue API" text="N'ajoutez que des API réellement disponibles ou commercialisées." action={<LinkButton href="/admin/api/nouveau">Ajouter une API</LinkButton>} />
      {apis.length === 0 ? (
        <Empty>Aucune API au catalogue. Le site affiche « Catalogue en préparation ».</Empty>
      ) : (
        <Card className="divide-y divide-night/10 p-0">
          {apis.map((a) => (
            <Link key={a.slug} href={`/admin/api/${a.slug}`} className="flex items-center gap-3 px-6 py-4 hover:bg-ivory-50">
              <span className="flex-1 font-semibold">{a.name}</span>
              <Pill status={a.published ? "accepte" : "clos"} label={a.published ? "Publiée" : "Masquée"} />
            </Link>
          ))}
        </Card>
      )}
    </>
  );
}
