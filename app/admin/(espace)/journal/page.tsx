import { requireUser } from "@/lib/auth";
import { listBackups, readDb } from "@/lib/db";
import { Card, Flash, PageTitle, Submit, fmt } from "@/components/admin/ui";
import { runBackup } from "../../actions";

export const metadata = { title: "Journal & sauvegardes" };

export default async function LogPage({ searchParams }: PageProps<"/admin/journal">) {
  await requireUser("logs");
  const sp = await searchParams;
  const [{ logs }, backups] = await Promise.all([readDb(), listBackups()]);
  return (
    <>
      <Flash ok={sp.ok} />
      <PageTitle title="Journal & sauvegardes" text="Événements importants (connexions, demandes, modifications de contenu)." />
      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <Card className="overflow-x-auto p-0">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-night/10 text-xs uppercase tracking-wider text-night/50">
              <tr>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Auteur</th>
                <th className="px-5 py-3">Action</th>
                <th className="px-5 py-3">Détail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-night/5">
              {logs.slice(0, 300).map((l, i) => (
                <tr key={i}>
                  <td className="whitespace-nowrap px-5 py-2.5 text-xs text-night/50">{fmt(l.at)}</td>
                  <td className="px-5 py-2.5">{l.actor}</td>
                  <td className="px-5 py-2.5 font-medium">{l.action}</td>
                  <td className="px-5 py-2.5 text-night/60">{l.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
        <Card className="h-fit">
          <h2 className="font-bold">Sauvegardes</h2>
          <p className="mt-1 text-sm text-night/60">Copie horodatée de la base dans data/backups/. Planifiez aussi une sauvegarde serveur (cron) en production.</p>
          <form action={runBackup} className="mt-4">
            <Submit>Créer une sauvegarde</Submit>
          </form>
          <ul className="mt-5 space-y-1 font-mono text-xs text-night/60">
            {backups.slice(0, 15).map((b) => (
              <li key={b}>{b}</li>
            ))}
            {backups.length === 0 && <li>Aucune sauvegarde.</li>}
          </ul>
        </Card>
      </div>
    </>
  );
}
