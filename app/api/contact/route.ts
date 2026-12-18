import { randomUUID } from "node:crypto";
import { mutateDb, log } from "@/lib/db";
import { sendMail, salesEmail } from "@/lib/mail";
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

  await sendMail({
    to: salesEmail(),
    replyTo: msg.email,
    subject: `[${kindLabel[msg.kind]}] ${msg.subject}`,
    text: `${msg.name} (${msg.company || "—"})\n${msg.email} ${msg.phone}\n\n${msg.message}`,
  }).catch(() => undefined);

  return Response.json({ ok: true }, { status: 201 });
}
