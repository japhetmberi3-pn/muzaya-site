import { requireUser, roleLabels } from "@/lib/auth";
import { readDb } from "@/lib/db";
import { Card, F, Flash, PageTitle, Submit, fmt, inputCls } from "@/components/admin/ui";
import { saveUser } from "../../actions";

export const metadata = { title: "Utilisateurs" };

const perms: Record<string, string> = {
  admin: "Accès complet",
  commercial: "Demandes de projet, contacts",
  communication: "Actualités, textes, solutions, réalisations, API, contacts",
  editeur: "Actualités",
};

function RoleSelect({ value, disabled }: { value?: string; disabled?: boolean }) {
  return (
    <select name="role" defaultValue={value ?? "editeur"} disabled={disabled} className={inputCls}>
      {Object.entries(roleLabels).map(([k, v]) => (
        <option key={k} value={k}>
          {v}
        </option>
      ))}
    </select>
  );
}

export default async function UsersPage({ searchParams }: PageProps<"/admin/utilisateurs">) {
  const me = await requireUser("users");
  const sp = await searchParams;
  const { users } = await readDb();
  return (
    <>
      <Flash ok={sp.ok} err={sp.err} messages={{ doublon: "Cet e-mail est déjà utilisé.", invalide: "E-mail et mot de passe (10 caractères minimum) obligatoires.", role: "Rôle invalide." }} />
      <PageTitle title="Utilisateurs" text="Comptes de l'équipe et permissions par rôle." />
      <div className="mb-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {Object.entries(roleLabels).map(([k, v]) => (
          <Card key={k} className="p-4">
            <p className="text-sm font-bold">{v}</p>
            <p className="mt-1 text-xs text-night/60">{perms[k]}</p>
          </Card>
        ))}
      </div>
      <div className="space-y-4">
        {users.map((u) => (
          <Card key={u.id}>
            <form action={saveUser} className="grid items-end gap-4 md:grid-cols-2 xl:grid-cols-[1fr_1.2fr_1fr_1fr_auto_auto]">
              <input type="hidden" name="id" value={u.id} />
              <F label="Nom">
                <input name="name" defaultValue={u.name} className={inputCls} />
              </F>
              <F label="E-mail">
                <input name="email" type="email" defaultValue={u.email} className={inputCls} />
              </F>
              <F label="Rôle">
                <RoleSelect value={u.role} disabled={u.id === me.id} />
              </F>
              <F label="Nouveau mot de passe">
                <input name="password" type="password" minLength={10} autoComplete="new-password" placeholder="inchangé" className={inputCls} />
              </F>
              <label className="flex items-center gap-2 pb-2.5 text-sm">
                <input type="checkbox" name="active" defaultChecked={u.active} disabled={u.id === me.id} className="size-4 accent-emerald" /> Actif
              </label>
              <Submit>Enregistrer</Submit>
            </form>
            <p className="mt-3 text-xs text-night/40">Créé le {fmt(u.createdAt)}{u.id === me.id && " · vous"}</p>
          </Card>
        ))}
        <Card className="border-2 border-dashed border-emerald/30">
          <h2 className="mb-4 font-bold">Nouvel utilisateur</h2>
          <form action={saveUser} className="grid items-end gap-4 md:grid-cols-2 xl:grid-cols-[1fr_1.2fr_1fr_1fr_auto]">
            <F label="Nom">
              <input name="name" required className={inputCls} />
            </F>
            <F label="E-mail">
              <input name="email" type="email" required className={inputCls} />
            </F>
            <F label="Rôle">
              <RoleSelect />
            </F>
            <F label="Mot de passe">
              <input name="password" type="password" required minLength={10} autoComplete="new-password" className={inputCls} />
            </F>
            <Submit>Créer</Submit>
          </form>
        </Card>
      </div>
    </>
  );
}
