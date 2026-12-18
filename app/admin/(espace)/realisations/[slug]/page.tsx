import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { readDb } from "@/lib/db";
import { portfolioCategories } from "@/lib/content";
import { Card, F, Flash, PageTitle, Submit, inputCls } from "@/components/admin/ui";
import { deleteRealisation, saveRealisation } from "../../../actions";

export const metadata = { title: "Réalisation" };

export default async function RealisationEdit({ params, searchParams }: PageProps<"/admin/realisations/[slug]">) {
  await requireUser("realisations");
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  const isNew = slug === "nouveau";
  const r = isNew ? null : (await readDb()).realisations.find((x) => x.slug === slug);
  if (!isNew && !r) notFound();
  return (
    <>
      <Link href="/admin/realisations" className="text-sm text-night/50 hover:text-night">
        ← Réalisations
      </Link>
      <div className="mt-3">
        <Flash ok={sp.ok} err={sp.err} messages={{ nom: "Le nom est obligatoire.", slug: "Un projet porte déjà ce nom." }} />
      </div>
      <PageTitle title={r?.name ?? "Nouveau projet"} />
      <form action={saveRealisation} className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <input type="hidden" name="original" value={r?.slug ?? ""} />
        <Card className="space-y-5">
          <F label="Nom du projet">
            <input name="name" required defaultValue={r?.name} className={inputCls} />
          </F>
          <F label="Présentation">
            <textarea name="summary" rows={2} defaultValue={r?.summary} className={inputCls} />
          </F>
          <F label="Problématique">
            <textarea name="problem" rows={3} defaultValue={r?.problem} className={inputCls} />
          </F>
          <F label="Solution apportée">
            <textarea name="solution" rows={3} defaultValue={r?.solution} className={inputCls} />
          </F>
          <F label="Résultats mesurables" hint="Laisser vide si aucun résultat vérifié n'est disponible.">
            <textarea name="results" rows={2} defaultValue={r?.results} className={inputCls} />
          </F>
          <F label="Captures d'écran" hint="Un chemin /media/… par ligne.">
            <textarea name="screenshots" rows={3} defaultValue={r?.screenshots.join("\n")} className={inputCls} />
          </F>
        </Card>
        <div className="space-y-6">
          <Card className="space-y-4">
            <F label="Client" hint="« MUZAYA » pour un produit interne.">
              <input name="client" defaultValue={r?.client ?? "MUZAYA"} className={inputCls} />
            </F>
            <F label="Secteur d'activité">
              <input name="sector" defaultValue={r?.sector} className={inputCls} />
            </F>
            <F label="Catégorie">
              <select name="category" defaultValue={r?.category ?? "web"} className={inputCls}>
                {portfolioCategories.map((c) => (
                  <option key={c.key} value={c.key}>
                    {c.label}
                  </option>
                ))}
              </select>
            </F>
            <F label="Technologies" hint="Séparées par des virgules.">
              <input name="technologies" defaultValue={r?.technologies.join(", ")} className={inputCls} />
            </F>
            <F label="Statut">
              <select name="status" defaultValue={r?.status ?? "en-cours"} className={inputCls}>
                <option value="en-cours">En cours de développement</option>
                <option value="livre">Livré</option>
              </select>
            </F>
            <label className="flex items-center gap-3 text-sm font-medium">
              <input type="checkbox" name="published" defaultChecked={r?.published ?? false} className="size-4 accent-emerald" /> Publié sur le site
            </label>
          </Card>
          <Submit />
        </div>
      </form>
      {r && (
        <form action={deleteRealisation} className="mt-10">
          <input type="hidden" name="slug" value={r.slug} />
          <Submit danger>Supprimer le projet</Submit>
        </form>
      )}
    </>
  );
}
