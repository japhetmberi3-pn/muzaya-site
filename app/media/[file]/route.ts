import { promises as fs } from "node:fs";
import path from "node:path";
import { DATA_DIR } from "@/lib/db";

const types: Record<string, string> = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp" };

// Images téléversées depuis le back-office (data/media).
export async function GET(_req: Request, ctx: RouteContext<"/media/[file]">) {
  const name = path.basename((await ctx.params).file);
  const type = types[path.extname(name).toLowerCase()];
  if (!type) return new Response("Introuvable", { status: 404 });
  try {
    const buf = await fs.readFile(path.join(DATA_DIR, "media", name));
    return new Response(new Uint8Array(buf), {
      headers: { "Content-Type": type, "Cache-Control": "public, max-age=31536000, immutable", "X-Content-Type-Options": "nosniff" },
    });
  } catch {
    return new Response("Introuvable", { status: 404 });
  }
}
