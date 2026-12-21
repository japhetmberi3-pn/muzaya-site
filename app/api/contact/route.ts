import { randomUUID } from "node:crypto";
import { mutateDb, log } from "@/lib/db";
import { sendMail, salesEmail } from "@/lib/mail";
import { site } from "@/lib/site";
import { botCheck, clientIp, rateLimited, sameOrigin } from "@/lib/guard";
import { contactSchema, fieldErrors } from "@/lib/validation";
import type { ContactMessage } from "@/lib/types";

const kindLabel = { contact: "Contact", partenariat: "Partenariat", commercial: "Demande commerciale" };

export async function POST(req: Request) {
  if (!sameOrigin(req)) return Response.json({ error: "Origine refusée." }, { status: 403 });
  if (rateLimited(`contact:${clientIp(req)}`)) {
    return Response.json({ error: "Trop de messages. Réessayez dans quelques minutes." }, { status: 429 });
  }
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return Response.json({ error: "Requête invalide." }, { status: 400 });
  }
  if (botCheck(form)) return Response.json({ error: "Envoi refusé. Merci de réessayer." }, { status: 400 });

  const parsed = contactSchema.safeParse(Object.fromEntries(form.entries()));
  if (!parsed.success) return Response.json({ errors: fieldErrors(parsed.error) }, { status: 422 });
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { consent: _consent, ...data } = parsed.data;

  const msg = await mutateDb((db) => {
    const m: ContactMessage = {
      id: randomUUID(),
      createdAt: new Date().toISOString(),
      ...data,
      company: data.company ?? "",
      phone: data.phone ?? "",
      status: "nouveau",
      notes: [],
    };
    db.messages.unshift(m);
    log(db, "site public", `Nouveau message (${kindLabel[m.kind]})`, m.subject);
    return m;
  });

  // Notification à l'équipe + accusé de réception au visiteur. Un échec d'envoi ne bloque pas la demande
  // (elle est déjà enregistrée et visible dans l'espace admin).
  const results = await Promise.allSettled([
    sendMail({
      to: salesEmail(),
      replyTo: msg.email,
      subject: `[${kindLabel[msg.kind]}] ${msg.subject}`,
      text: `Nouveau message reçu sur le site.\n\nDe : ${msg.name} (${msg.company || "—"})\nE-mail : ${msg.email}\nTéléphone : ${msg.phone || "—"}\nObjet : ${msg.subject}\n\n${msg.message}\n\nRépondre directement à cet e-mail écrit à ${msg.name}.\nVoir dans l'espace admin : ${site.url}/admin/messages`,
    }),
    sendMail({
      to: msg.email,
      subject: `Nous avons bien reçu votre message — ${site.name}`,
      text: `Bonjour ${msg.name},\n\nMerci pour votre message « ${msg.subject} ». Il est bien arrivé et une personne de notre équipe vous répond rapidement.\n\nPour rappel, votre message :\n${msg.message}\n\n${site.name} — ${site.signature}\n${site.url}`,
    }),
  ]);
  if (results.some((r) => r.status === "rejected")) {
    for (const r of results) if (r.status === "rejected") console.error("[mail] contact :", r.reason);
    await mutateDb((db) => log(db, "système", "Échec d'envoi d'e-mail", msg.subject));
  }

  return Response.json({ ok: true }, { status: 201 });
}
