import { createHmac, randomBytes, randomUUID, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { io } from "next/cache";
import { redirect } from "next/navigation";
import { mutateDb, readDb, log } from "./db";
import type { Role, User } from "./types";

export const SESSION_COOKIE = "mz_session";
const SESSION_HOURS = 12;

export const DEV_ADMIN = { email: "admin@muzaya.com", password: "muzaya-admin" };

function secret() {
  const s = process.env.SESSION_SECRET;
  if (s && s.length >= 16) return s;
  if (process.env.NODE_ENV === "production") {
    throw new Error("SESSION_SECRET (16+ caractères) est obligatoire en production.");
  }
  return "dev-only-secret-muzaya-change-me";
}

export function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string) {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const candidate = scryptSync(password, salt, 64);
  const expected = Buffer.from(hash, "hex");
  return candidate.length === expected.length && timingSafeEqual(candidate, expected);
}

function sign(value: string) {
  return createHmac("sha256", secret()).update(value).digest("base64url");
}

export function createSessionToken(userId: string) {
  const payload = Buffer.from(
    JSON.stringify({ uid: userId, exp: Date.now() + SESSION_HOURS * 3600_000 }),
  ).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

function readSessionToken(token: string | undefined): string | null {
  if (!token) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const expected = sign(payload);
  if (expected.length !== sig.length || !timingSafeEqual(Buffer.from(expected), Buffer.from(sig))) return null;
  try {
    const { uid, exp } = JSON.parse(Buffer.from(payload, "base64url").toString());
    return typeof uid === "string" && exp > Date.now() ? uid : null;
  } catch {
    return null;
  }
}

export async function setSession(userId: string) {
  (await cookies()).set(SESSION_COOKIE, createSessionToken(userId), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_HOURS * 3600,
  });
}

export async function clearSession() {
  (await cookies()).delete(SESSION_COOKIE);
}

export async function getCurrentUser(): Promise<User | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  await io(); // la vérification d'expiration lit l'horloge : rendu à la requête uniquement
  const uid = readSessionToken(token);
  if (!uid) return null;
  const db = await readDb();
  return db.users.find((u) => u.id === uid && u.active) ?? null;
}

// ---- Rôles et permissions ----------------------------------------------------

export type Permission =
  | "requests"
  | "messages"
  | "articles"
  | "texts"
  | "solutions"
  | "realisations"
  | "apis"
  | "users"
  | "logs"
  | "backups";

export const roleLabels: Record<Role, string> = {
  admin: "Administrateur",
  commercial: "Responsable commercial",
  communication: "Responsable communication",
  editeur: "Éditeur de contenu",
};

const permissions: Record<Role, Permission[]> = {
  admin: ["requests", "messages", "articles", "texts", "solutions", "realisations", "apis", "users", "logs", "backups"],
  commercial: ["requests", "messages"],
  communication: ["articles", "texts", "solutions", "realisations", "apis", "messages"],
  editeur: ["articles"],
};

export function can(user: Pick<User, "role">, perm: Permission) {
  return permissions[user.role].includes(perm);
}

/** À appeler en tête de chaque page ou action du back-office. */
export async function requireUser(perm?: Permission): Promise<User> {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/login");
  if (perm && !can(user, perm)) redirect("/admin?refus=1");
  return user;
}

/** Crée le premier administrateur si la base ne contient aucun utilisateur. */
export async function ensureBootstrapAdmin() {
  const db = await readDb();
  if (db.users.length > 0) return;
  const email = process.env.ADMIN_EMAIL ?? (process.env.NODE_ENV !== "production" ? DEV_ADMIN.email : undefined);
  const password =
    process.env.ADMIN_PASSWORD ?? (process.env.NODE_ENV !== "production" ? DEV_ADMIN.password : undefined);
  if (!email || !password) return;
  await mutateDb((d) => {
    if (d.users.length > 0) return;
    d.users.push({
      id: randomUUID(),
      email: email.toLowerCase(),
      name: "Administrateur",
      role: "admin",
      passwordHash: hashPassword(password),
      active: true,
      createdAt: new Date().toISOString(),
    });
    log(d, "système", "Création du compte administrateur initial", email);
  });
}
