import { z } from "zod";
import { projectTypes, budgets, delays } from "./site";

const text = (max: number, required = "Ce champ est obligatoire.") => z.string({ error: required }).trim().max(max);

export const projectSchema = z.object({
  name: text(120, "Indiquez votre nom et prénom.").min(2, "Indiquez votre nom et prénom."),
  company: text(160).optional().default(""),
  email: z.string({ error: "Indiquez votre adresse e-mail." }).trim().toLowerCase().email("Adresse e-mail invalide.").max(160),
  phone: text(40, "Indiquez votre téléphone.").regex(/^[+0-9 ().-]{6,}$/, "Numéro de téléphone invalide."),
  type: z.enum(projectTypes, { message: "Choisissez un type de projet." }),
  description: text(5000, "Décrivez votre besoin.").min(20, "Décrivez votre besoin (20 caractères minimum)."),
  budget: z.enum(budgets).optional().default("Non défini"),
  delay: z.enum(delays, { message: "Choisissez un délai." }),
  consent: z.literal("on", { message: "Votre accord est nécessaire pour traiter la demande." }),
});

export const contactSchema = z.object({
  kind: z.enum(["contact", "partenariat", "commercial"]).default("contact"),
  name: text(120, "Indiquez votre nom.").min(2, "Indiquez votre nom."),
  company: text(160).optional().default(""),
  email: z.string({ error: "Indiquez votre adresse e-mail." }).trim().toLowerCase().email("Adresse e-mail invalide.").max(160),
  phone: text(40).optional().default(""),
  subject: text(200, "Indiquez un objet.").min(2, "Indiquez un objet."),
  message: text(5000, "Écrivez votre message.").min(10, "Votre message est trop court."),
  consent: z.literal("on", { message: "Votre accord est nécessaire pour traiter le message." }),
});

export const ALLOWED_UPLOADS = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "image/png",
  "image/jpeg",
  "application/zip",
  "text/plain",
];
export const MAX_UPLOAD = 5 * 1024 * 1024;

export function fieldErrors(err: z.ZodError) {
  const out: Record<string, string> = {};
  for (const issue of err.issues) {
    const key = String(issue.path[0] ?? "form");
    out[key] ??= issue.message;
  }
  return out;
}

export function slugify(s: string) {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
