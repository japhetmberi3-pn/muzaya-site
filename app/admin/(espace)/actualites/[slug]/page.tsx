import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { readDb } from "@/lib/db";
import { articleCategories } from "@/lib/content";
import { Card, F, Flash, PageTitle, Submit, inputCls } from "@/components/admin/ui";
import { deleteArticle, saveArticle } from "../../../actions";

export const metadata = { title: "Article" };

export default async function ArticleEdit({ params, searchParams }: PageProps<"/admin/actualites/[slug]">) {
  await requireUser("articles");
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  const isNew = slug === "nouveau";
  const a = isNew ? null : (await readDb()).articles.find((x) => x.slug === slug);
  if (!isNew && !a) notFound();

  return (
    <>
      <Link href="/admin/actualites" className="text-sm text-night/50 hover:text-night">
        ← Actualités
      </Link>
      <div className="mt-3">
        <Flash ok={sp.ok} err={sp.err} messages={{ titre: "Le titre est obligatoire.", slug: "Cette adresse (slug) est déjà utilisée." }} />
      </div>
      <PageTitle title={isNew ? "Nouvel article" : a!.title} action={a?.published ? <Link href={`/actualites/${a.slug}`} target="_blank" className="text-sm text-emerald hover:underline">Voir en ligne ↗</Link> : undefined} />
      <form action={saveArticle} className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <input type="hidden" name="original" value={a?.slug ?? ""} />
        <Card className="space-y-5">
          <F label="Titre">
            <input name="title" required defaultValue={a?.title} className={inputCls} />
          </F>
          <F label="Chapô">
            <textarea name="excerpt" rows={2} defaultValue={a?.excerpt} className={inputCls} />
          </F>
          <F label="Contenu" hint="Paragraphes séparés par une ligne vide. « ## » pour un intertitre, « - » pour une liste.">
            <textarea name="content" rows={18} defaultValue={a?.content} className={`${inputCls} font-mono text-[13px]`} />
          </F>
        </Card>
        <div className="space-y-6">
          <Card className="space-y-4">
            <label className="flex items-center gap-3 text-sm font-medium">
              <input type="checkbox" name="published" defaultChecked={a?.published ?? false} className="size-4 accent-emerald" /> Publié
            </label>
            <F label="Date de publication">
              <input type="datetime-local" name="publishedAt" defaultValue={a?.publishedAt.slice(0, 16)} className={inputCls} />
            </F>
            <F label="Catégorie">
              <select name="category" defaultValue={a?.category ?? "actualites"} className={inputCls}>
                {articleCategories.map((c) => (
                  <option key={c.key} value={c.key}>
                    {c.label}
                  </option>
                ))}
              </select>
            </F>
            <F label="Tags" hint="Séparés par des virgules.">
              <input name="tags" defaultValue={a?.tags.join(", ")} className={inputCls} />
            </F>
            <F label="Image de couverture" hint="Chemin d'une image de la rubrique Images, ex. /media/photo.jpg">
              <input name="cover" defaultValue={a?.cover} className={inputCls} />
            </F>
            <F label="Auteur">
              <input name="author" defaultValue={a?.author} className={inputCls} />
            </F>
          </Card>
          <Card className="space-y-4">
            <h2 className="font-bold">SEO</h2>
            <F label="Adresse (slug)">
              <input name="slug" defaultValue={a?.slug} placeholder="généré depuis le titre" className={inputCls} />
            </F>
            <F label="Titre SEO">
              <input name="seoTitle" defaultValue={a?.seoTitle} maxLength={120} className={inputCls} />
            </F>
            <F label="Description SEO">
              <textarea name="seoDescription" rows={3} maxLength={300} defaultValue={a?.seoDescription} className={inputCls} />
            </F>
          </Card>
          <Submit />
        </div>
      </form>
      {a && (
        <form action={deleteArticle} className="mt-10">
          <input type="hidden" name="slug" value={a.slug} />
          <Submit danger>Supprimer l&apos;article</Submit>
        </form>
      )}
    </>
  );
}
