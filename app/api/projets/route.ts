import { promises as fs } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { mutateDb, log, nextReference, UPLOAD_DIR } from "@/lib/db";
import { sendMail, salesEmail } from "@/lib/mail";
import { botCheck, clientIp, rateLimited, sameOrigin } from "@/lib/guard";
import { ALLOWED_UPLOADS, MAX_UPLOAD, fieldErrors, projectSchema } from "@/lib/validation";
import { site } from "@/lib/site";
import type { ProjectRequest } from "@/lib/types";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return Response.json({ error: "Origine refusée." }, { status: 403 });
  if (rateLimited(`projet:${clientIp(req)}`)) {
    return Response.json({ error: "Trop de demandes. Réessayez dans quelques minutes." }, { status: 429 });
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return Response.json({ error: "Requête invalide." }, { status: 400 });
  }
  const bot = botCheck(form);
  if (bot) return Response.json({ error: "Envoi refusé. Merci de réessayer." }, { status: 400 });

  const parsed = projectSchema.safeParse(Object.fromEntries([...form.entries()].filter(([, v]) => typeof v === "string")));
  if (!parsed.success) return Response.json({ errors: fieldErrors(parsed.error) }, { status: 422 });

  // Pièce jointe facultative
  let attachment: ProjectRequest["attachment"] = null;
  const file = form.get("attachment");
  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_UPLOAD) return Response.json({ errors: { attachment: "Fichier trop volumineux (5 Mo maximum)." } }, { status: 422 });
    if (!ALLOWED_UPLOADS.includes(file.type)) return Response.json({ errors: { attachment: "Format de fichier non accepté." } }, { status: 422 });
    const ext = path.extname(file.name).replace(/[^.a-zA-Z0-9]/g, "").slice(0, 8);
    const stored = `${randomUUID()}${ext}`;
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    await fs.writeFile(path.join(UPLOAD_DIR, stored), Buffer.from(await file.arrayBuffer()));
    attachment = { name: file.name.slice(0, 200), stored, size: file.size };
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { consent: _consent, ...data } = parsed.data;
  const request = await mutateDb((db) => {
    const r: ProjectRequest = {
      id: randomUUID(),
      reference: nextReference(db, "MZ"),
      createdAt: new Date().toISOString(),
      ...data,
      company: data.company ?? "",
      budget: data.budget ?? "Non défini",
      attachment,
      status: "nouveau",
      assignee: "",
      notes: [],
    };
    db.requests.unshift(r);
    log(db, "site public", "Nouvelle demande de projet", `${r.reference} — ${r.type}`);
    return r;
  });

  const mails = [
    sendMail({
      to: request.email,
      subject: `Votre demande ${request.reference} a bien été reçue — MUZAYA`,
      text: `Bonjour ${request.name},\n\nNous avons bien reçu votre demande de projet « ${request.type} ».\nVotre référence de suivi : ${request.reference}\n\nUn membre de notre équipe vous recontacte rapidement.\n\n${site.name} — ${site.signature}\n${site.url}`,
    }),
    sendMail({
      to: salesEmail(),
      replyTo: request.email,
      subject: `[Nouvelle demande] ${request.reference} — ${request.type}`,
      text: `Référence : ${request.reference}\nNom : ${request.name}\nEntreprise : ${request.company || "—"}\nE-mail : ${request.email}\nTéléphone : ${request.phone}\nType : ${request.type}\nBudget : ${request.budget}\nDélai : ${request.delay}\nPièce jointe : ${attachment ? attachment.name : "aucune"}\n\n${request.description}\n\nTraiter : ${site.url}/admin/demandes/${request.id}`,
    }),
  ];
  const results = await Promise.allSettled(mails);
  if (results.some((r) => r.status === "rejected")) {
    await mutateDb((db) => log(db, "système", "Échec d'envoi d'e-mail", request.reference));
  }

  return Response.json({ reference: request.reference }, { status: 201 });
}
