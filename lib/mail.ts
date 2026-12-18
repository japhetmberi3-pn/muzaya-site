import { promises as fs } from "node:fs";
import path from "node:path";
import nodemailer from "nodemailer";
import { DATA_DIR } from "./db";

type Mail = { to: string; subject: string; text: string; replyTo?: string };

/** Envoie un e-mail via SMTP, ou l'écrit dans data/outbox.log si SMTP n'est pas configuré. */
export async function sendMail(mail: Mail) {
  const from = process.env.MAIL_FROM ?? "MUZAYA <contact@muzaya.com>";
  if (!process.env.SMTP_HOST) {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const entry = `--- ${new Date().toISOString()}\nDe: ${from}\nÀ: ${mail.to}\nObjet: ${mail.subject}\n\n${mail.text}\n\n`;
    await fs.appendFile(path.join(DATA_DIR, "outbox.log"), entry, "utf8");
    return;
  }
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  });
  await transport.sendMail({ from, ...mail });
}

export function salesEmail() {
  return process.env.SALES_EMAIL ?? "commercial@muzaya.com";
}
