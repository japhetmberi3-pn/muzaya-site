import { promises as fs } from "node:fs";
import path from "node:path";
import { can, getCurrentUser } from "@/lib/auth";
import { readDb, UPLOAD_DIR } from "@/lib/db";

// Téléchargement sécurisé de la pièce jointe d'une demande de projet.
export async function GET(_req: Request, ctx: RouteContext<"/admin/piece-jointe/[id]">) {
  const user = await getCurrentUser();
  if (!user || !can(user, "requests")) return new Response("Accès refusé", { status: 403 });
  const { id } = await ctx.params;
  const r = (await readDb()).requests.find((x) => x.id === id);
  if (!r?.attachment) return new Response("Introuvable", { status: 404 });
  const buf = await fs.readFile(path.join(UPLOAD_DIR, path.basename(r.attachment.stored)));
  return new Response(new Uint8Array(buf), {
    headers: {
      "Content-Type": "application/octet-stream",
      "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(r.attachment.name)}`,
      "Cache-Control": "no-store",
    },
  });
}
