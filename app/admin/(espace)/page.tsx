import Link from "next/link";
import { can, requireUser, roleLabels } from "@/lib/auth";
import { readDb } from "@/lib/db";
import { Card, Flash, PageTitle, Pill, fmt } from "@/components/admin/ui";
import { logout } from "../actions";

export const metadata = { title: "Tableau de bord" };

export default async function Dashboard({ searchParams }: PageProps<"/admin">) {
  const user = await requireUser();
  const sp = await searchParams;
  const db = await readDb();
  const stats = [
    can(user, "requests") && { label: "Nouvelles demandes", value: db.requests.filter((r) => r.status === "nouveau").length, href: "/admin/demandes?statut=nouveau" },
    can(user, "requests") && { label: "Demandes en cours", value: db.requests.filter((r) => ["en-etude", "devis-envoye"].includes(r.status)).length, href: "/admin/demandes" },
    can(user, "messages") && { label: "Messages à traiter", value: db.messages.filter((m) => m.status === "nouveau").length, href: "/admin/messages" },
    can(user, "articles") && { label: "Articles publiés", value: db.articles.filter((a) => a.published).length, href: "/admin/actualites" },
    can(user, "solutions") && { label: "Solutions publiées", value: db.solutions.filter((s) => s.published).length, href: "/admin/solutions" },
  ].filter(Boolean) as { label: string; value: number; href: string }[];

  return (
    <>
      {sp.refus && <p className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">Votre rôle ne donne pas accès à cette rubrique.</p>}
      <Flash />
      <PageTitle
        title={`Bonjour ${user.name}`}
        text={roleLabels[user.role]}
        action={
          <form action={logout} className="lg:hidden">
            <button className="text-sm text-emerald hover:underline">Se déconnecter</button>
          </form>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {stats.map((s) => (
          <Link key={s.label} href={s.href}>
            <Card className="transition hover:shadow-lift">
              <p className="text-sm text-night/60">{s.label}</p>
              <p className="mt-2 font-display text-3xl font-extrabold">{s.value}</p>
            </Card>
          </Link>
        ))}
      </div>
      {can(user, "requests") && (
        <Card className="mt-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-bold">Dernières demandes de projet</h2>
            <Link href="/admin/demandes" className="text-sm text-emerald hover:underline">
              Tout voir
            </Link>
          </div>
          {db.requests.length === 0 ? (
            <p className="text-sm text-night/50">Aucune demande pour le moment.</p>
          ) : (
            <ul className="divide-y divide-night/10">
              {db.requests.slice(0, 6).map((r) => (
                <li key={r.id}>
                  <Link href={`/admin/demandes/${r.id}`} className="flex flex-wrap items-center gap-3 py-3 text-sm hover:text-emerald">
                    <span className="font-mono text-xs">{r.reference}</span>
                    <span className="flex-1 font-medium">
                      {r.name} {r.company && <span className="text-night/50">· {r.company}</span>}
                    </span>
                    <span className="text-night/50">{r.type}</span>
                    <Pill status={r.status} />
                    <span className="text-xs text-night/40">{fmt(r.createdAt)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>
      )}
    </>
  );
}
