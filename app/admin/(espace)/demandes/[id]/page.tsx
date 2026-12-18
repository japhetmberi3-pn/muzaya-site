import Link from "next/link";
import { notFound } from "next/navigation";
import { can, requireUser } from "@/lib/auth";
import { readDb } from "@/lib/db";
import { Card, F, Flash, PageTitle, Pill, Submit, fmt, inputCls, requestStatusLabel } from "@/components/admin/ui";
import { updateRequest } from "../../../actions";

export const metadata = { title: "Demande de projet" };

export default async function RequestPage({ params, searchParams }: PageProps<"/admin/demandes/[id]">) {
  await requireUser("requests");
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const db = await readDb();
  const r = db.requests.find((x) => x.id === id);
  if (!r) notFound();
  const team = db.users.filter((u) => u.active && can(u, "requests"));
  const rows: [string, React.ReactNode][] = [
    ["Nom", r.name],
    ["Organisation", r.company || "—"],
    ["E-mail", <a key="e" href={`mailto:${r.email}?subject=${encodeURIComponent(`Votre demande ${r.reference}`)}`} className="text-emerald hover:underline">{r.email}</a>],
    ["Téléphone", <a key="t" href={`tel:${r.phone.replace(/\s/g, "")}`} className="text-emerald hover:underline">{r.phone}</a>],
    ["Type de projet", r.type],
    ["Budget estimatif", r.budget],
    ["Délai souhaité", r.delay],
    ["Reçue le", fmt(r.createdAt)],
  ];

  return (
    <>
      <Link href="/admin/demandes" className="text-sm text-night/50 hover:text-night">
        ← Demandes
      </Link>
      <div className="mt-3">
        <Flash ok={sp.ok} />
      </div>
      <PageTitle title={r.reference} text={`${r.type} — ${r.name}`} action={<Pill status={r.status} />} />
      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          <Card>
            <dl className="grid gap-4 sm:grid-cols-2">
              {rows.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs uppercase tracking-wider text-night/50">{k}</dt>
                  <dd className="mt-0.5 font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </Card>
          <Card>
            <h2 className="mb-3 font-bold">Description du besoin</h2>
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-night/80">{r.description}</p>
            {r.attachment && (
              <a href={`/admin/piece-jointe/${r.id}`} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-ivory px-4 py-2.5 text-sm font-medium hover:bg-ivory-200">
                📎 {r.attachment.name} <span className="text-night/50">({Math.round(r.attachment.size / 1024)} Ko)</span>
              </a>
            )}
          </Card>
          <Card>
            <h2 className="mb-4 font-bold">Notes internes</h2>
            {r.notes.length === 0 ? (
              <p className="text-sm text-night/50">Aucune note.</p>
            ) : (
              <ul className="space-y-4">
                {r.notes.map((n, i) => (
                  <li key={i} className="rounded-xl bg-ivory-50 p-4">
                    <p className="text-xs text-night/50">
                      {n.author} · {fmt(n.at)}
                    </p>
                    <p className="mt-1 whitespace-pre-wrap text-sm">{n.text}</p>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
        <Card className="h-fit xl:sticky xl:top-10">
          <h2 className="mb-5 font-bold">Traitement</h2>
          <form action={updateRequest} className="space-y-4">
            <input type="hidden" name="id" value={r.id} />
            <F label="Statut">
              <select name="status" defaultValue={r.status} className={inputCls}>
                {Object.entries(requestStatusLabel).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </F>
            <F label="Affecter à">
              <select name="assignee" defaultValue={r.assignee} className={inputCls}>
                <option value="">Personne</option>
                {team.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                  </option>
                ))}
              </select>
            </F>
            <F label="Ajouter une note interne">
              <textarea name="note" rows={4} className={inputCls} placeholder="Appel effectué, devis envoyé…" />
            </F>
            <Submit />
          </form>
        </Card>
      </div>
    </>
  );
}
