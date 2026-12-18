// Lecture des contenus publics, mis en cache et invalidés par le back-office (tag "content").
import { cacheLife, cacheTag } from "next/cache";
import { readDb } from "./db";

export const CONTENT_TAG = "content";

export async function getTexts() {
  "use cache";
  cacheLife("days");
  cacheTag(CONTENT_TAG);
  return (await readDb()).texts;
}

export async function getSolutions() {
  "use cache";
  cacheLife("days");
  cacheTag(CONTENT_TAG);
  const db = await readDb();
  return db.solutions.filter((s) => s.published).sort((a, b) => a.order - b.order);
}

export async function getSolution(slug: string) {
  "use cache";
  cacheLife("days");
  cacheTag(CONTENT_TAG);
  const db = await readDb();
  return db.solutions.find((s) => s.slug === slug && s.published) ?? null;
}

export async function getRealisations() {
  "use cache";
  cacheLife("days");
  cacheTag(CONTENT_TAG);
  return (await readDb()).realisations.filter((r) => r.published);
}

export async function getRealisation(slug: string) {
  "use cache";
  cacheLife("days");
  cacheTag(CONTENT_TAG);
  const db = await readDb();
  return db.realisations.find((r) => r.slug === slug && r.published) ?? null;
}

export async function getArticles() {
  "use cache";
  cacheLife("hours");
  cacheTag(CONTENT_TAG);
  const db = await readDb();
  return db.articles
    .filter((a) => a.published)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function getArticle(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag(CONTENT_TAG);
  const db = await readDb();
  return db.articles.find((a) => a.slug === slug && a.published) ?? null;
}

export async function getApis() {
  "use cache";
  cacheLife("days");
  cacheTag(CONTENT_TAG);
  return (await readDb()).apis.filter((a) => a.published);
}

export async function getApi(slug: string) {
  "use cache";
  cacheLife("days");
  cacheTag(CONTENT_TAG);
  const db = await readDb();
  return db.apis.find((a) => a.slug === slug && a.published) ?? null;
}
