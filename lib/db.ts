// Stockage JSON local (data/db.json). Adapté au développement et à un VPS.
// Pour Vercel (système de fichiers éphémère), remplacer ce module par une base
// MySQL ou par l'API Laravel : les signatures des fonctions restent identiques.
import { promises as fs } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { seedDatabase } from "./seed";
import type { Database, LogEntry } from "./types";

export const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "db.json");
export const UPLOAD_DIR = path.join(DATA_DIR, "uploads");
const BACKUP_DIR = path.join(DATA_DIR, "backups");

let queue: Promise<unknown> = Promise.resolve();

async function load(): Promise<Database> {
  try {
    const raw = await fs.readFile(DB_FILE, "utf8");
    return { ...seedDatabase(), ...JSON.parse(raw) } as Database;
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code !== "ENOENT") throw err;
    const db = seedDatabase();
    await persist(db);
    return db;
  }
}

async function persist(db: Database) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${DB_FILE}.${randomUUID()}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(db, null, 2), "utf8");
  await fs.rename(tmp, DB_FILE);
}

export async function readDb(): Promise<Database> {
  await queue;
  return load();
}

/** Modifie la base de façon sérialisée (une écriture à la fois). */
export function mutateDb<T>(fn: (db: Database) => T | Promise<T>): Promise<T> {
  const run = queue.then(async () => {
    const db = await load();
    const result = await fn(db);
    await persist(db);
    return result;
  });
  queue = run.catch(() => undefined);
  return run;
}

export function log(db: Database, actor: string, action: string, detail = "") {
  const entry: LogEntry = { at: new Date().toISOString(), actor, action, detail };
  db.logs.unshift(entry);
  db.logs = db.logs.slice(0, 2000);
}

/** Génère une référence de suivi du type MZ-2026-0007. */
export function nextReference(db: Database, prefix = "MZ") {
  const year = new Date().getFullYear();
  const key = `${prefix}-${year}`;
  db.counters[key] = (db.counters[key] ?? 0) + 1;
  return `${prefix}-${year}-${String(db.counters[key]).padStart(4, "0")}`;
}

/** Copie horodatée de la base (sauvegarde manuelle depuis le back-office). */
export async function backupDb() {
  await queue;
  await fs.mkdir(BACKUP_DIR, { recursive: true });
  const name = `db-${new Date().toISOString().replace(/[:.]/g, "-")}.json`;
  await fs.copyFile(DB_FILE, path.join(BACKUP_DIR, name));
  return name;
}

export async function listBackups() {
  try {
    const files = await fs.readdir(BACKUP_DIR);
    return files.filter((f) => f.endsWith(".json")).sort().reverse();
  } catch {
    return [];
  }
}
