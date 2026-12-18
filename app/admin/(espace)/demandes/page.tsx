import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { readDb } from "@/lib/db";
import { Card, Empty, PageTitle, Pill, fmt, inputCls, requestStatusLabel } from "@/components/admin/ui";

export const metadata = { title: "Demandes de projet" };

export default async function RequestsPage({ searchParams }: PageProps<"/admin/demandes">) {
  await requireUser("requests");
  const sp = await searchParams;
  const statut = typeof sp.statut === "string" ? sp.statut : "";
  const q = typeof sp.q === "string" ? sp.q.toLowerCase() : "";
  const db = await readDb();
  const list = db.requests.filter(
    (r) => (!statut || r.status === statut) && (!q || [r.reference, r.name, r.company, r.email, r.type].join(" ").toLowerCase().includes(q)),
  );
  const userName = (id: string) => db.users.find((u) => u.id === id)?.name ?? "—";

  return (
    <>
      <PageTitle title="Demandes de projet" text={`${db.requests.length} demande(s) au total`} />
      <form className="mb-6 flex flex-col gap-3 sm:flex-row">
        <input name="q" defaultValue={q} placeholder="Rechercher (référence, nom, e-mail…)" className={inputCls} />
        <select name="statut" defaultValue={statut} className={`${inputCls} sm:w-52`}>
          <option value="">Tous les statuts</option>
          {Object.entries(requestStatusLabel).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
        <button className="rounded-full bg-night px-5 py-2.5 text-sm font-semibold text-ivory">Filtrer</button>
      </form>
      {list.length === 0 ? (
        <Empty>Aucune demande ne correspond.</Empty>
      ) : (
        <Card className="overflow-x-auto p-0">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-night/10 text-xs uppercase tracking-wider text-night/50">
              <tr>
                {["Référence", "Client", "Type", "Budget", "Affecté à", "Statut", "Reçue le"].map((h) => (
                  <th key={h} className="px-5 py-3 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-night/5">
              {list.map((r) => (
                <tr key={r.id} className="hover:bg-ivory-50">
                  <td className="px-5 py-3">
                    <Link href={`/admin/demandes/${r.id}`} className="font-mono text-xs font-semibold text-emerald hover:underline">
                      {r.reference}
                    </Link>
                  </td>
                  <td className="px-5 py-3">
                    <p className="font-medium">{r.name}</p>
                    <p className="text-xs text-night/50">{r.company || r.email}</p>
                  </td>
                  <td className="px-5 py-3">{r.type}</td>
                  <td className="px-5 py-3 text-night/60">{r.budget}</td>
                  <td className="px-5 py-3 text-night/60">{r.assignee ? userName(r.assignee) : "—"}</td>
                  <td className="px-5 py-3">
                    <Pill status={r.status} />
                  </td>
                  <td className="px-5 py-3 text-xs text-night/50">{fmt(r.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </>
  );
}
