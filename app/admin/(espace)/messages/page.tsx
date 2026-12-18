import { requireUser } from "@/lib/auth";
import { readDb } from "@/lib/db";
import { Card, Empty, Flash, PageTitle, Pill, Submit, fmt, inputCls } from "@/components/admin/ui";
import { updateMessage } from "../../actions";

export const metadata = { title: "Contacts & partenariats" };
const kinds = { contact: "Contact", commercial: "Commercial", partenariat: "Partenariat" };

export default async function MessagesPage({ searchParams }: PageProps<"/admin/messages">) {
  await requireUser("messages");
  const sp = await searchParams;
  const filtre = typeof sp.type === "string" ? sp.type : "";
  const db = await readDb();
  const list = db.messages.filter((m) => !filtre || m.kind === filtre);
  return (
    <>
      <Flash ok={sp.ok} />
      <PageTitle title="Contacts & partenariats" text="Messages reçus via le formulaire de contact." />
      <div className="mb-6 flex flex-wrap gap-2 text-sm">
        {[["", "Tous"], ...Object.entries(kinds)].map(([k, v]) => (
          <a key={k} href={k ? `?type=${k}` : "?"} className={`rounded-full px-4 py-2 ${filtre === k ? "bg-night text-ivory" : "bg-white shadow-soft"}`}>
            {v}
          </a>
        ))}
      </div>
      {list.length === 0 ? (
        <Empty>Aucun message.</Empty>
      ) : (
        <div className="space-y-4">
          {list.map((m) => (
            <Card key={m.id}>
              <div id={m.id} className="scroll-mt-10 flex flex-wrap items-center gap-3">
                <Pill status={m.status} label={m.status === "nouveau" ? "Nouveau" : "Traité"} />
                <span className="rounded-full bg-ivory px-2.5 py-1 text-xs font-medium">{kinds[m.kind]}</span>
                <h2 className="flex-1 font-bold">{m.subject}</h2>
                <span className="text-xs text-night/50">{fmt(m.createdAt)}</span>
              </div>
              <p className="mt-2 text-sm text-night/60">
                {m.name}
                {m.company && ` · ${m.company}`} ·{" "}
                <a href={`mailto:${m.email}`} className="text-emerald hover:underline">
                  {m.email}
                </a>
                {m.phone && ` · ${m.phone}`}
              </p>
              <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed">{m.message}</p>
              {m.notes.map((n, i) => (
                <p key={i} className="mt-3 rounded-lg bg-ivory-50 p-3 text-xs">
                  <b>{n.author}</b> · {fmt(n.at)} — {n.text}
                </p>
              ))}
              <form action={updateMessage} className="mt-5 flex flex-col gap-3 border-t border-night/10 pt-5 sm:flex-row sm:items-center">
                <input type="hidden" name="id" value={m.id} />
                <input name="note" placeholder="Note interne (facultatif)" className={inputCls} />
                <select name="status" defaultValue={m.status} className={`${inputCls} sm:w-40`}>
                  <option value="nouveau">Nouveau</option>
                  <option value="traite">Traité</option>
                </select>
                <Submit>Mettre à jour</Submit>
              </form>
            </Card>
          ))}
        </div>
      )}
    </>
  );
}
