import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { readDb } from "@/lib/db";
import { Card, Empty, Flash, LinkButton, PageTitle, Pill, fmt } from "@/components/admin/ui";
import { categoryLabel } from "@/components/site/cards";

export const metadata = { title: "Actualités" };

export default async function ArticlesAdmin({ searchParams }: PageProps<"/admin/actualites">) {
  await requireUser("articles");
  const sp = await searchParams;
  const { articles } = await readDb();
  return (
    <>
      <Flash ok={sp.ok} />
      <PageTitle title="Actualités" text="Articles, catégories, tags et SEO." action={<LinkButton href="/admin/actualites/nouveau">Nouvel article</LinkButton>} />
      {articles.length === 0 ? (
        <Empty>Aucun article.</Empty>
      ) : (
        <Card className="divide-y divide-night/10 p-0">
          {articles.map((a) => (
            <Link key={a.slug} href={`/admin/actualites/${a.slug}`} className="flex flex-wrap items-center gap-3 px-6 py-4 hover:bg-ivory-50">
              <span className="flex-1 font-medium">{a.title}</span>
              <span className="text-xs text-night/50">{categoryLabel(a.category)}</span>
              <Pill status={a.published ? "accepte" : "clos"} label={a.published ? "Publié" : "Brouillon"} />
              <span className="text-xs text-night/40">{fmt(a.publishedAt)}</span>
            </Link>
          ))}
        </Card>
      )}
    </>
  );
}
