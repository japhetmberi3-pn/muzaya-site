import { promises as fs } from "node:fs";
import path from "node:path";
import nodemailer, { type Transporter } from "nodemailer";
import { DATA_DIR } from "./db";
import { site } from "./site";

type Mail = { to: string; subject: string; text: string; replyTo?: string };

/** Résultat d'un envoi : « smtp » = parti réellement, « outbox » = écrit dans data/outbox.log (SMTP non configuré). */
export type MailResult = { via: "smtp" | "outbox" };

const OUTBOX = path.join(DATA_DIR, "outbox.log");

export function salesEmail() {
  return process.env.SALES_EMAIL || "commercial@localhost";
}

function fromAddress() {
  return process.env.MAIL_FROM || "RoO! <no-reply@localhost>";
}

/** État de la configuration, sans jamais exposer le mot de passe. */
export function mailStatus() {
  const host = process.env.SMTP_HOST || "";
  const user = process.env.SMTP_USER || "";
  const port = Number(process.env.SMTP_PORT || 587);
  const missing: string[] = [];
  if (!host) missing.push("SMTP_HOST");
  if (host && !user) missing.push("SMTP_USER");
  if (host && user && !process.env.SMTP_PASS) missing.push("SMTP_PASS");
  if (!process.env.MAIL_FROM) missing.push("MAIL_FROM");
  if (!process.env.SALES_EMAIL) missing.push("SALES_EMAIL");
  return {
    configured: !!host,
    host,
    port,
    secure: port === 465,
    user: user ? user.replace(/^(.{2}).*(@.*)?$/, (_m, a: string, d?: string) => `${a}•••${d ?? ""}`) : "",
    from: fromAddress(),
    sales: salesEmail(),
    missing,
  };
}

let transport: Transporter | null = null;
function getTransport() {
  if (!transport) {
    const port = Number(process.env.SMTP_PORT || 587);
    transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    });
  }
  return transport;
}

let warned = false;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Version HTML aux couleurs de RoO! (le texte brut reste envoyé pour les messageries simples). */
function toHtml(subject: string, text: string) {
  const body = text
    .split(/\n{2,}/)
    .map((p) => {
      const html = esc(p)
        .replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" style="color:#278f76">$1</a>')
        .replace(/\n/g, "<br>");
      return `<p style="margin:0 0 16px;line-height:1.6">${html}</p>`;
    })
    .join("");
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>${esc(subject)}</title></head>
<body style="margin:0;background:#f3f2ee;font-family:Arial,Helvetica,sans-serif;color:#2a2d30">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f2ee;padding:32px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:16px;overflow:hidden">
<tr><td style="background:#33373b;padding:22px 28px;font-size:22px;font-weight:800;color:#f8f7f3">RoO<span style="color:#e3c27a">!</span></td></tr>
<tr><td style="height:3px;background:linear-gradient(90deg,#278f76,#e3c27a)"></td></tr>
<tr><td style="padding:28px;font-size:15px">${body}</td></tr>
<tr><td style="padding:18px 28px;background:#f8f7f3;font-size:12px;color:#868c92">${esc(site.name)} · <a href="${esc(site.url)}" style="color:#868c92">${esc(site.url.replace(/^https?:\/\//, ""))}</a></td></tr>
</table></td></tr></table></body></html>`;
}

/**
 * Envoie un e-mail via SMTP. Sans SMTP_HOST, l'e-mail est écrit dans data/outbox.log
 * (pratique en local ; en production, un avertissement est affiché dans les journaux du serveur).
 * Lève une erreur si le serveur SMTP refuse l'envoi.
 */
export async function sendMail(mail: Mail): Promise<MailResult> {
  const from = fromAddress();
  if (!process.env.SMTP_HOST) {
    if (process.env.NODE_ENV === "production" && !warned) {
      warned = true;
      console.warn("[mail] SMTP_HOST n'est pas défini : les e-mails sont écrits dans data/outbox.log au lieu d'être envoyés.");
    }
    await fs.mkdir(DATA_DIR, { recursive: true });
    const entry = `--- ${new Date().toISOString()}\nDe: ${from}\nÀ: ${mail.to}\nObjet: ${mail.subject}\n\n${mail.text}\n\n`;
    await fs.appendFile(OUTBOX, entry, "utf8");
    return { via: "outbox" };
  }
  await getTransport().sendMail({ from, ...mail, html: toHtml(mail.subject, mail.text) });
  return { via: "smtp" };
}

/** Vérifie la connexion et l'identification auprès du serveur SMTP (sans envoyer d'e-mail). */
export async function verifySmtp() {
  if (!process.env.SMTP_HOST) return;
  await getTransport().verify();
}

/** Derniers e-mails écrits dans data/outbox.log (quand SMTP n'est pas configuré). */
export async function readOutbox(limit = 5) {
  try {
    const raw = await fs.readFile(OUTBOX, "utf8");
    return raw
      .split(/^--- /m)
      .filter(Boolean)
      .slice(-limit)
      .reverse()
      .map((e) => {
        const [head] = e.split("\n\n");
        const at = head.split("\n")[0];
        const to = /^À: (.*)$/m.exec(head)?.[1] ?? "";
        const subject = /^Objet: (.*)$/m.exec(head)?.[1] ?? "";
        return { at, to, subject };
      });
  } catch {
    return [];
  }
}

/** Traduit une erreur SMTP en message compréhensible. */
export function explainMailError(e: unknown) {
  const err = e as { code?: string; responseCode?: number; message?: string };
  if (err.code === "EAUTH" || err.responseCode === 535)
    return "Identifiant ou mot de passe SMTP refusé. Pour Gmail, utilisez un « mot de passe d'application », pas votre mot de passe habituel.";
  if (err.code === "ESOCKET" || err.code === "ECONNECTION" || err.code === "ETIMEDOUT" || err.code === "ECONNREFUSED")
    return "Impossible de joindre le serveur SMTP. Vérifiez SMTP_HOST et SMTP_PORT (587 ou 465).";
  if (err.code === "EENVELOPE") return "Adresse d'expéditeur ou de destinataire refusée par le serveur.";
  return `Envoi refusé par le serveur : ${err.message?.slice(0, 160) ?? "erreur inconnue"}`;
}
