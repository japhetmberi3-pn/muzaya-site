"use server";

import { promises as fs } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { backupDb, DATA_DIR, log, mutateDb, readDb } from "@/lib/db";
import { CONTENT_TAG } from "@/lib/data";
import { explainMailError, sendMail, verifySmtp } from "@/lib/mail";
import { site } from "@/lib/site";
import {
  clearSession,
  ensureBootstrapAdmin,
  hashPassword,
  requireUser,
  setSession,
  verifyPassword,
} from "@/lib/auth";
import { slugify } from "@/lib/validation";
import type {
  ApiProduct,
  Article,
  ArticleCategory,
  PortfolioCategory,
  Realisation,
  RequestStatus,
  Role,
  Solution,
  SolutionStatus,
  Texts,
} from "@/lib/types";

const str = (f: FormData, k: string, max = 10000) => String(f.get(k) ?? "").trim().slice(0, max);
const lines = (f: FormData, k: string) =>
  str(f, k)
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
const bool = (f: FormData, k: string) => f.get(k) === "on";

// ---- Connexion ---------------------------------------------------------------

const loginAttempts = new Map<string, { n: number; until: number }>();

export async function login(_prev: string | null, form: FormData): Promise<string | null> {
  await ensureBootstrapAdmin();
  const email = str(form, "email", 200).toLowerCase();
  const password = String(form.get("password") ?? "");
  const att = loginAttempts.get(email);
  if (att && att.until > Date.now()) return "Trop de tentatives. Réessayez dans 15 minutes.";

  const db = await readDb();
  const user = db.users.find((u) => u.email === email && u.active);
  if (!user || !verifyPassword(password, user.passwordHash)) {
    const n = (att?.n ?? 0) + 1;
    loginAttempts.set(email, { n, until: n >= 5 ? Date.now() + 15 * 60_000 : 0 });
    await mutateDb((d) => log(d, email || "inconnu", "Échec de connexion"));
    return "Identifiants incorrects.";
  }
  loginAttempts.delete(email);
  await setSession(user.id);
  await mutateDb((d) => log(d, user.email, "Connexion au back-office"));
  redirect("/admin");
}

export async function logout() {
  await clearSession();
  redirect("/admin/login");
}

// ---- Demandes de projet -----------------------------------------------------

export async function updateRequest(form: FormData) {
  const user = await requireUser("requests");
  const id = str(form, "id");
  await mutateDb((db) => {
    const r = db.requests.find((x) => x.id === id);
    if (!r) return;
    const status = str(form, "status") as RequestStatus;
    const assignee = str(form, "assignee");
    const note = str(form, "note", 4000);
    if (status && status !== r.status) {
      log(db, user.email, "Statut de demande modifié", `${r.reference} : ${r.status} → ${status}`);
      r.status = status;
    }
    if (assignee !== r.assignee) {
      r.assignee = assignee;
      const who = db.users.find((u) => u.id === assignee)?.name ?? "personne";
      log(db, user.email, "Demande affectée", `${r.reference} → ${who}`);
    }
    if (note) r.notes.push({ at: new Date().toISOString(), author: user.name, text: note });
  });
  redirect(`/admin/demandes/${id}?ok=1`);
}

// ---- Messages de contact ----------------------------------------------------

export async function updateMessage(form: FormData) {
  const user = await requireUser("messages");
  const id = str(form, "id");
  await mutateDb((db) => {
    const m = db.messages.find((x) => x.id === id);
    if (!m) return;
    m.status = form.get("status") === "traite" ? "traite" : "nouveau";
    const note = str(form, "note", 4000);
    if (note) m.notes.push({ at: new Date().toISOString(), author: user.name, text: note });
    log(db, user.email, "Message mis à jour", m.subject);
  });
  redirect(`/admin/messages?ok=1#${id}`);
}

// ---- Actualités -------------------------------------------------------------

export async function saveArticle(form: FormData) {
  const user = await requireUser("articles");
  const original = str(form, "original");
  const title = str(form, "title", 200);
  if (!title) redirect(`/admin/actualites/${original || "nouveau"}?err=titre`);
  const slug = slugify(str(form, "slug", 100) || title);
  const publishedAtInput = str(form, "publishedAt");

  const res = await mutateDb((db) => {
    if (db.articles.some((a) => a.slug === slug && a.slug !== original)) return "doublon";
    const existing = db.articles.find((a) => a.slug === original);
    const data: Article = {
      slug,
      title,
      excerpt: str(form, "excerpt", 400),
      content: str(form, "content", 100000),
      category: (str(form, "category") || "actualites") as ArticleCategory,
      tags: str(form, "tags")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      cover: str(form, "cover", 300),
      seoTitle: str(form, "seoTitle", 120),
      seoDescription: str(form, "seoDescription", 300),
      author: str(form, "author", 120) || user.name,
      published: bool(form, "published"),
      publishedAt: publishedAtInput ? new Date(publishedAtInput).toISOString() : (existing?.publishedAt ?? new Date().toISOString()),
    };
    if (existing) Object.assign(existing, data);
    else db.articles.unshift(data);
    log(db, user.email, existing ? "Article modifié" : "Article créé", title);
    return "ok";
  });
  if (res === "doublon") redirect(`/admin/actualites/${original || "nouveau"}?err=slug`);
  updateTag(CONTENT_TAG);
  redirect(`/admin/actualites/${slug}?ok=1`);
}

export async function deleteArticle(form: FormData) {
  const user = await requireUser("articles");
  const slug = str(form, "slug");
  await mutateDb((db) => {
    db.articles = db.articles.filter((a) => a.slug !== slug);
    log(db, user.email, "Article supprimé", slug);
  });
  updateTag(CONTENT_TAG);
  redirect("/admin/actualites?ok=1");
}

// ---- Textes du site ---------------------------------------------------------

export async function saveTexts(form: FormData) {
  const user = await requireUser("texts");
  await mutateDb((db) => {
    for (const key of Object.keys(db.texts) as (keyof Texts)[]) {
      const v = str(form, key, 3000);
      if (v) db.texts[key] = v;
    }
    log(db, user.email, "Textes du site modifiés");
  });
  updateTag(CONTENT_TAG);
  redirect("/admin/textes?ok=1");
}

// ---- Solutions --------------------------------------------------------------

export async function saveSolution(form: FormData) {
  const user = await requireUser("solutions");
  const original = str(form, "original");
  const name = str(form, "name", 120);
  if (!name) redirect(`/admin/solutions/${original || "nouveau"}?err=nom`);
  const slug = original || slugify(name);
  const res = await mutateDb((db) => {
    const existing = db.solutions.find((s) => s.slug === original);
    if (!existing && db.solutions.some((s) => s.slug === slug)) return "doublon";
    const data: Solution = {
      slug,
      name,
      tagline: str(form, "tagline", 200),
      status: (str(form, "status") || "developpement") as SolutionStatus,
      summary: str(form, "summary", 1000),
      problem: str(form, "problem", 2000),
      features: lines(form, "features"),
      audience: lines(form, "audience"),
      url: str(form, "url", 300),
      screenshots: lines(form, "screenshots"),
      published: bool(form, "published"),
      order: Number(str(form, "order")) || (existing?.order ?? db.solutions.length + 1),
    };
    if (existing) Object.assign(existing, data);
    else db.solutions.push(data);
    log(db, user.email, existing ? "Solution modifiée" : "Solution ajoutée", `${name} (${data.status})`);
    return "ok";
  });
  if (res === "doublon") redirect(`/admin/solutions/nouveau?err=slug`);
  updateTag(CONTENT_TAG);
  redirect(`/admin/solutions/${slug}?ok=1`);
}

// ---- Réalisations -----------------------------------------------------------

export async function saveRealisation(form: FormData) {
  const user = await requireUser("realisations");
  const original = str(form, "original");
  const name = str(form, "name", 120);
  if (!name) redirect(`/admin/realisations/${original || "nouveau"}?err=nom`);
  const slug = original || slugify(name);
  const res = await mutateDb((db) => {
    const existing = db.realisations.find((r) => r.slug === original);
    if (!existing && db.realisations.some((r) => r.slug === slug)) return "doublon";
    const data: Realisation = {
      slug,
      name,
      summary: str(form, "summary", 600),
      sector: str(form, "sector", 80),
      category: (str(form, "category") || "web") as PortfolioCategory,
      problem: str(form, "problem", 2000),
      solution: str(form, "solution", 2000),
      technologies: str(form, "technologies")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      screenshots: lines(form, "screenshots"),
      results: str(form, "results", 2000),
      status: form.get("status") === "livre" ? "livre" : "en-cours",
      client: str(form, "client", 120) || "Roo!",
      published: bool(form, "published"),
    };
    if (existing) Object.assign(existing, data);
    else db.realisations.push(data);
    log(db, user.email, existing ? "Réalisation modifiée" : "Réalisation ajoutée", name);
    return "ok";
  });
  if (res === "doublon") redirect(`/admin/realisations/nouveau?err=slug`);
  updateTag(CONTENT_TAG);
  redirect(`/admin/realisations/${slug}?ok=1`);
}

export async function deleteRealisation(form: FormData) {
  const user = await requireUser("realisations");
  const slug = str(form, "slug");
  await mutateDb((db) => {
    db.realisations = db.realisations.filter((r) => r.slug !== slug);
    log(db, user.email, "Réalisation supprimée", slug);
  });
  updateTag(CONTENT_TAG);
  redirect("/admin/realisations?ok=1");
}

// ---- Catalogue API ----------------------------------------------------------

export async function saveApi(form: FormData) {
  const user = await requireUser("apis");
  const original = str(form, "original");
  const name = str(form, "name", 120);
  if (!name) redirect(`/admin/api/${original || "nouveau"}?err=nom`);
  const slug = original || slugify(name);
  await mutateDb((db) => {
    const existing = db.apis.find((a) => a.slug === original);
    const data: ApiProduct = {
      slug,
      name,
      description: str(form, "description", 1000),
      features: lines(form, "features"),
      useCases: lines(form, "useCases"),
      access: str(form, "access", 2000),
      docsUrl: str(form, "docsUrl", 300),
      pricing: str(form, "pricing", 2000),
      published: bool(form, "published"),
    };
    if (existing) Object.assign(existing, data);
    else db.apis.push(data);
    log(db, user.email, existing ? "API modifiée" : "API ajoutée", name);
  });
  updateTag(CONTENT_TAG);
  redirect(`/admin/api/${slug}?ok=1`);
}

export async function deleteApi(form: FormData) {
  const user = await requireUser("apis");
  const slug = str(form, "slug");
  await mutateDb((db) => {
    db.apis = db.apis.filter((a) => a.slug !== slug);
    log(db, user.email, "API supprimée", slug);
  });
  updateTag(CONTENT_TAG);
  redirect("/admin/api?ok=1");
}

// ---- Médias -----------------------------------------------------------------

const IMAGE_TYPES: Record<string, string> = { "image/png": ".png", "image/jpeg": ".jpg", "image/webp": ".webp" };

export async function uploadMedia(form: FormData) {
  const user = await requireUser();
  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0) redirect("/admin/medias?err=vide");
  const ext = IMAGE_TYPES[file.type];
  if (!ext) redirect("/admin/medias?err=format");
  if (file.size > 4 * 1024 * 1024) redirect("/admin/medias?err=taille");
  const base = slugify(path.parse(file.name).name) || "image";
  const name = `${base}-${randomUUID().slice(0, 8)}${ext}`;
  const dir = path.join(DATA_DIR, "media");
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
  await mutateDb((db) => log(db, user.email, "Image téléversée", name));
  redirect(`/admin/medias?ok=${encodeURIComponent(`/media/${name}`)}`);
}

export async function deleteMedia(form: FormData) {
  const user = await requireUser();
  const name = path.basename(str(form, "name"));
  await fs.rm(path.join(DATA_DIR, "media", name), { force: true });
  await mutateDb((db) => log(db, user.email, "Image supprimée", name));
  redirect("/admin/medias");
}

// ---- Utilisateurs -----------------------------------------------------------

export async function saveUser(form: FormData) {
  const me = await requireUser("users");
  const id = str(form, "id");
  const email = str(form, "email", 200).toLowerCase();
  const name = str(form, "name", 120);
  const role = str(form, "role") as Role;
  const password = String(form.get("password") ?? "");
  const active = id === me.id ? true : bool(form, "active");
  // Son propre rôle n'est pas modifiable (champ désactivé, donc absent du formulaire).
  if (id !== me.id && !["admin", "commercial", "communication", "editeur"].includes(role)) redirect("/admin/utilisateurs?err=role");

  const res = await mutateDb((db) => {
    if (db.users.some((u) => u.email === email && u.id !== id)) return "doublon";
    const existing = db.users.find((u) => u.id === id);
    if (existing) {
      existing.name = name || existing.name;
      existing.email = email || existing.email;
      existing.role = id === me.id ? existing.role : role;
      existing.active = active;
      if (password) existing.passwordHash = hashPassword(password);
      log(db, me.email, "Utilisateur modifié", existing.email);
    } else {
      if (!email || password.length < 10) return "invalide";
      db.users.push({ id: randomUUID(), email, name: name || email, role, active: true, passwordHash: hashPassword(password), createdAt: new Date().toISOString() });
      log(db, me.email, "Utilisateur créé", `${email} (${role})`);
    }
    return "ok";
  });
  if (res !== "ok") redirect(`/admin/utilisateurs?err=${res}`);
  redirect("/admin/utilisateurs?ok=1");
}

// ---- Sauvegardes ------------------------------------------------------------

export async function runBackup() {
  const user = await requireUser("backups");
  const name = await backupDb();
  await mutateDb((db) => log(db, user.email, "Sauvegarde créée", name));
  redirect("/admin/journal?ok=1");
}

// ---- E-mails ----------------------------------------------------------------

export async function sendTestMail(form: FormData) {
  const user = await requireUser("logs");
  const to = String(form.get("to") ?? "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) redirect("/admin/emails?err=adresse");
  let target = "/admin/emails?ok=outbox";
  try {
    await verifySmtp();
    const r = await sendMail({
      to,
      subject: "Test d'envoi — Roo!",
      text: `Bonjour,\n\nCet e-mail de test confirme que le site ${site.url} peut envoyer des e-mails.\n\nSi vous le lisez dans votre boîte de réception (et pas dans les spams), tout est en ordre.\n\nEnvoyé par ${user.email} depuis l'espace admin.`,
    });
    if (r.via === "smtp") target = `/admin/emails?ok=smtp&to=${encodeURIComponent(to)}`;
    await mutateDb((db) => log(db, user.email, "E-mail de test", `${to} (${r.via})`));
  } catch (e) {
    target = `/admin/emails?err=smtp&detail=${encodeURIComponent(explainMailError(e))}`;
  }
  redirect(target);
}
