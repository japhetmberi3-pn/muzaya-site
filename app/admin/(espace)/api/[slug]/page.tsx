import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { readDb } from "@/lib/db";
import { Card, F, Flash, PageTitle, Submit, inputCls } from "@/components/admin/ui";
import { deleteApi, saveApi } from "../../../actions";

export const metadata = { title: "API" };

export default async function ApiEdit({ params, searchParams }: PageProps<"/admin/api/[slug]">) {
  await requireUser("apis");
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  const isNew = slug === "nouveau";
  const a = isNew ? null : (await readDb()).apis.find((x) => x.slug === slug);
  if (!isNew && !a) notFound();
  return (
    <>
      <Link href="/admin/api" className="text-sm text-night/50 hover:text-night">
        ← Catalogue API
      </Link>
      <div className="mt-3">
        <Flash ok={sp.ok} err={sp.err} messages={{ nom: "Le nom est obligatoire." }} />
      </div>
      <PageTitle title={a?.name ?? "Nouvelle API"} />
      <form action={saveApi}>
        <input type="hidden" name="original" value={a?.slug ?? ""} />
        <Card className="grid gap-5 lg:grid-cols-2">
          <F label="Nom">
            <input name="name" required defaultValue={a?.name} className={inputCls} />
          </F>
          <F label="Lien vers la documentation technique">
            <input name="docsUrl" type="url" defaultValue={a?.docsUrl} className={inputCls} />
          </F>
          <div className="lg:col-span-2">
            <F label="Description">
              <textarea name="description" rows={3} defaultValue={a?.description} className={inputCls} />
            </F>
          </div>
          <F label="Fonctionnalités" hint="Une par ligne.">
            <textarea name="features" rows={5} defaultValue={a?.features.join("\n")} className={inputCls} />
          </F>
          <F label="Cas d'utilisation" hint="Un par ligne.">
            <textarea name="useCases" rows={5} defaultValue={a?.useCases.join("\n")} className={inputCls} />
          </F>
          <F label="Conditions d'accès et procédure de demande">
            <textarea name="access" rows={4} defaultValue={a?.access} className={inputCls} />
          </F>
          <F label="Modalités tarifaires">
            <textarea name="pricing" rows={4} defaultValue={a?.pricing} className={inputCls} />
          </F>
          <label className="flex items-center gap-3 text-sm font-medium">
            <input type="checkbox" name="published" defaultChecked={a?.published ?? false} className="size-4 accent-emerald" /> Publiée sur le site
          </label>
          <div>
            <Submit />
          </div>
        </Card>
      </form>
      {a && (
        <form action={deleteApi} className="mt-10">
          <input type="hidden" name="slug" value={a.slug} />
          <Submit danger>Supprimer l&apos;API</Submit>
        </form>
      )}
    </>
  );
}
