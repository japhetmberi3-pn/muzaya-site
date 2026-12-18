import { promises as fs } from "node:fs";
import path from "node:path";
import { requireUser } from "@/lib/auth";
import { DATA_DIR } from "@/lib/db";
import { Card, Empty, PageTitle, Submit, inputCls } from "@/components/admin/ui";
import { deleteMedia, uploadMedia } from "../../actions";

export const metadata = { title: "Images" };

const errors: Record<string, string> = { vide: "Choisissez un fichier.", format: "Formats acceptés : PNG, JPEG, WebP.", taille: "4 Mo maximum." };

export default async function MediaPage({ searchParams }: PageProps<"/admin/medias">) {
  await requireUser();
  const sp = await searchParams;
  const files = await fs.readdir(path.join(DATA_DIR, "media")).catch(() => [] as string[]);
  return (
    <>
      <PageTitle title="Images" text="Couvertures d'articles et captures d'écran. Copiez le chemin /media/… dans les fiches." />
      {typeof sp.ok === "string" && (
        <p className="mb-6 rounded-xl bg-emerald/10 px-4 py-3 text-sm text-emerald-700">
          Image ajoutée : <code className="font-mono font-semibold">{sp.ok}</code>
        </p>
      )}
      {typeof sp.err === "string" && <p className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{errors[sp.err] ?? "Erreur."}</p>}
      <Card className="mb-8">
        <form action={uploadMedia} className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input type="file" name="file" accept="image/png,image/jpeg,image/webp" className={inputCls} />
          <Submit>Téléverser</Submit>
        </form>
      </Card>
      {files.length === 0 ? (
        <Empty>Aucune image.</Empty>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {files.sort().reverse().map((f) => (
            <Card key={f} className="p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/media/${f}`} alt="" className="aspect-video w-full rounded-lg bg-ivory object-cover" />
              <code className="mt-3 block break-all text-xs">/media/{f}</code>
              <form action={deleteMedia} className="mt-2">
                <input type="hidden" name="name" value={f} />
                <button className="text-xs text-red-600 hover:underline">Supprimer</button>
              </form>
            </Card>
          ))}
        </div>
      )}
    </>
  );
}
