import Link from "next/link";
import { can, requireUser, roleLabels, type Permission } from "@/lib/auth";
import { readDb } from "@/lib/db";
import { Logo } from "@/components/site/ui";
import { logout } from "../actions";

const items: { href: string; label: string; perm?: Permission; group: string }[] = [
  { href: "/admin", label: "Tableau de bord", group: "Général" },
  { href: "/admin/demandes", label: "Demandes de projet", perm: "requests", group: "Commercial" },
  { href: "/admin/messages", label: "Contacts & partenariats", perm: "messages", group: "Commercial" },
  { href: "/admin/actualites", label: "Actualités", perm: "articles", group: "Contenu" },
  { href: "/admin/textes", label: "Textes des pages", perm: "texts", group: "Contenu" },
  { href: "/admin/medias", label: "Images", group: "Contenu" },
  { href: "/admin/solutions", label: "Solutions", perm: "solutions", group: "Produits" },
  { href: "/admin/realisations", label: "Réalisations", perm: "realisations", group: "Produits" },
  { href: "/admin/api", label: "Catalogue API", perm: "apis", group: "Produits" },
  { href: "/admin/utilisateurs", label: "Utilisateurs", perm: "users", group: "Administration" },
  { href: "/admin/emails", label: "E-mails", perm: "logs", group: "Administration" },
  { href: "/admin/journal", label: "Journal & sauvegardes", perm: "logs", group: "Administration" },
];

export async function Sidebar() {
  const user = await requireUser();
  const db = await readDb();
  const badges: Record<string, number> = {
    "/admin/demandes": db.requests.filter((r) => r.status === "nouveau").length,
    "/admin/messages": db.messages.filter((m) => m.status === "nouveau").length,
  };
  const visible = items.filter((i) => !i.perm || can(user, i.perm));
  const groups = [...new Set(visible.map((i) => i.group))];

  return (
    <aside className="bg-night text-ivory lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-64 lg:shrink-0 lg:flex-col">
      <div className="flex items-center justify-between p-5">
        <Link href="/admin">
          <Logo light />
        </Link>
        <Link href="/" target="_blank" className="text-xs text-ivory/50 hover:text-ivory">
          Voir le site ↗
        </Link>
      </div>
      <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:block lg:flex-1 lg:space-y-5 lg:overflow-y-auto lg:pb-0">
        {groups.map((g) => (
          <div key={g} className="contents lg:block">
            <p className="hidden px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory/35 lg:block">{g}</p>
            {visible
              .filter((i) => i.group === g)
              .map((i) => (
                <Link key={i.href} href={i.href} className="flex shrink-0 items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm text-ivory/75 hover:bg-ivory/5 hover:text-ivory">
                  {i.label}
                  {badges[i.href] ? <span className="rounded-full bg-emerald px-2 py-0.5 text-[11px] font-bold">{badges[i.href]}</span> : null}
                </Link>
              ))}
          </div>
        ))}
      </nav>
      <div className="hidden border-t border-ivory/10 p-5 lg:block">
        <p className="text-sm font-semibold">{user.name}</p>
        <p className="text-xs text-ivory/50">{roleLabels[user.role]}</p>
        <form action={logout} className="mt-3">
          <button className="text-xs text-emerald-300 hover:underline">Se déconnecter</button>
        </form>
      </div>
    </aside>
  );
}
