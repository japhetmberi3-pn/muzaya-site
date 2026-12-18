import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { readDb } from "@/lib/db";
import { solutionStatusLabel } from "@/lib/content";
import { Card, F, Flash, PageTitle, Submit, inputCls } from "@/components/admin/ui";
import { saveSolution } from "../../../actions";

export const metadata = { title: "Solution" };

export default async function SolutionEdit({ params, searchParams }: PageProps<"/admin/solutions/[slug]">) {
  await requireUser("solutions");
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  const isNew = slug === "nouveau";
  const s = isNew ? null : (await readDb()).solutions.find((x) => x.slug === slug);
  if (!isNew && !s) notFound();
  return (
    <>
      <Link href="/admin/solutions" className="text-sm text-night/50 hover:text-night">
        ← Solutions
      </Link>
      <div className="mt-3">
        <Flash ok={sp.ok} err={sp.err} messages={{ nom: "Le nom est obligatoire.", slug: "Une solution porte déjà ce nom." }} />
      </div>
      <PageTitle title={s?.name ?? "Nouvelle solution"} />
      <form action={saveSolution} className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <input type="hidden" name="original" value={s?.slug ?? ""} />
        <Card className="space-y-5">
          <F label="Nom">
            <input name="name" required defaultValue={s?.name} className={inputCls} />
          </F>
          <F label="Accroche">
            <input name="tagline" defaultValue={s?.tagline} className={inputCls} />
          </F>
          <F label="Présentation">
            <textarea name="summary" rows={3} defaultValue={s?.summary} className={inputCls} />
          </F>
          <F label="Problème résolu">
            <textarea name="problem" rows={3} defaultValue={s?.problem} className={inputCls} />
          </F>
          <F label="Fonctionnalités" hint="Une par ligne.">
            <textarea name="features" rows={6} defaultValue={s?.features.join("\n")} className={inputCls} />
          </F>
          <F label="Public cible" hint="Un par ligne.">
            <textarea name="audience" rows={3} defaultValue={s?.audience.join("\n")} className={inputCls} />
          </F>
          <F label="Captures d'écran" hint="Un chemin /media/… par ligne (rubrique Images).">
            <textarea name="screenshots" rows={3} defaultValue={s?.screenshots.join("\n")} className={inputCls} />
          </F>
        </Card>
        <div className="space-y-6">
          <Card className="space-y-4">
            <F label="Statut du produit">
              <select name="status" defaultValue={s?.status ?? "developpement"} className={inputCls}>
                {Object.entries(solutionStatusLabel).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </F>
            <F label="Lien vers la plateforme" hint="Affiché uniquement si le statut est « Disponible ».">
              <input name="url" type="url" defaultValue={s?.url} placeholder="https://" className={inputCls} />
            </F>
            <F label="Ordre d'affichage">
              <input name="order" type="number" defaultValue={s?.order} className={inputCls} />
            </F>
            <label className="flex items-center gap-3 text-sm font-medium">
              <input type="checkbox" name="published" defaultChecked={s?.published ?? false} className="size-4 accent-emerald" /> Publiée sur le site
            </label>
          </Card>
          <Submit />
        </div>
      </form>
    </>
  );
}
