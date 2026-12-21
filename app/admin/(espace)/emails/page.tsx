import { requireUser } from "@/lib/auth";
import { mailStatus, readOutbox } from "@/lib/mail";
import { Card, F, PageTitle, Submit, inputCls } from "@/components/admin/ui";
import { sendTestMail } from "../../actions";

export const metadata = { title: "E-mails" };

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function EmailsPage({ searchParams }: PageProps<"/admin/emails">) {
  await requireUser("logs");
  const sp = await searchParams;
  const st = mailStatus();
  const outbox = st.configured ? [] : await readOutbox(5);
  const ok = one(sp.ok);
  const err = one(sp.err);

  const rows: [string, string, string][] = [
    ["SMTP_HOST", "Serveur d'envoi", st.host || "—"],
    ["SMTP_PORT", "Port", st.configured ? `${st.port}${st.secure ? " (SSL)" : " (STARTTLS)"}` : "—"],
    ["SMTP_USER", "Identifiant", st.user || "—"],
    ["MAIL_FROM", "Expéditeur", st.from],
    ["SALES_EMAIL", "Reçoit les nouvelles demandes", st.sales],
  ];

  return (
    <>
      <PageTitle title="E-mails" text="Notifications des formulaires du site et accusés de réception envoyés aux visiteurs." />

      {ok === "smtp" && (
        <p className="mb-6 rounded-xl bg-emerald/10 px-4 py-3 text-sm text-emerald-700">
          E-mail de test envoyé à {one(sp.to)}. Vérifiez la boîte de réception, et le dossier spam la première fois.
        </p>
      )}
      {ok === "outbox" && (
        <p className="mb-6 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
          SMTP n&apos;est pas configuré : l&apos;e-mail de test a été écrit dans data/outbox.log, il n&apos;est pas parti.
        </p>
      )}
      {err === "adresse" && <p className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">Adresse e-mail invalide.</p>}
      {err === "smtp" && <p className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{one(sp.detail) ?? "Échec de l'envoi."}</p>}

      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <Card>
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-bold">Configuration</h2>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                st.configured ? "bg-emerald/10 text-emerald-700" : "bg-amber-100 text-amber-800"
              }`}
            >
              {st.configured ? "Envoi actif" : "Envoi désactivé"}
            </span>
          </div>
          <table className="mt-5 w-full text-left text-sm">
            <tbody className="divide-y divide-night/5">
              {rows.map(([key, label, value]) => (
                <tr key={key}>
                  <td className="py-2.5 pr-4 text-night/60">
                    {label}
                    <span className="block font-mono text-[11px] text-night/40">{key}</span>
                  </td>
                  <td className="py-2.5 font-medium break-all">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {st.missing.length > 0 && (
            <p className="mt-5 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
              À renseigner dans le fichier .env du serveur : <span className="font-mono">{st.missing.join(", ")}</span>. Redémarrez le site
              après modification.
            </p>
          )}
          <p className="mt-5 text-xs leading-relaxed text-night/50">
            Le mot de passe (SMTP_PASS) n&apos;est jamais affiché. Les demandes restent enregistrées dans l&apos;espace admin même si un
            envoi échoue.
          </p>
        </Card>

        <div className="space-y-6">
          <Card>
            <h2 className="font-bold">Envoyer un e-mail de test</h2>
            <p className="mt-1 text-sm text-night/60">Vérifie la connexion au serveur d&apos;envoi puis envoie un court message.</p>
            <form action={sendTestMail} className="mt-4 space-y-4">
              <F label="Destinataire">
                <input name="to" type="email" required defaultValue={st.sales.endsWith("@localhost") ? "" : st.sales} className={inputCls} />
              </F>
              <Submit>Envoyer le test</Submit>
            </form>
          </Card>

          {!st.configured && (
            <Card>
              <h2 className="font-bold">E-mails non envoyés</h2>
              <p className="mt-1 text-sm text-night/60">Les 5 derniers, écrits dans data/outbox.log.</p>
              <ul className="mt-4 space-y-3 text-sm">
                {outbox.map((m, i) => (
                  <li key={i} className="rounded-lg bg-ivory-50 px-3 py-2">
                    <span className="block font-medium">{m.subject}</span>
                    <span className="text-xs text-night/50">
                      à {m.to} · {m.at.slice(0, 16).replace("T", " ")}
                    </span>
                  </li>
                ))}
                {outbox.length === 0 && <li className="text-night/50">Aucun.</li>}
              </ul>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}
