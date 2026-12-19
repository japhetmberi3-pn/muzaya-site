import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { getApis, getArticles, getRealisations, getSolutions } from "@/lib/data";
import { services } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [solutions, realisations, articles, apis] = await Promise.all([getSolutions(), getRealisations(), getArticles(), getApis()]);
  const u = (p: string) => `${site.url}${p}`;
  const fixed = ["", "/solutions", "/services", "/devops", "/catalogue-api", "/a-propos", "/realisations", "/actualites", "/contact", "/demarrer-un-projet", "/mentions-legales", "/confidentialite"];
  return [
    ...fixed.map((p) => ({ url: u(p || "/"), changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 })),
    ...services.filter((s) => s.slug !== "cloud-devops").map((s) => ({ url: u(`/services/${s.slug}`), priority: 0.8 })),
    ...solutions.map((s) => ({ url: u(`/solutions/${s.slug}`), priority: 0.8 })),
    ...realisations.map((r) => ({ url: u(`/realisations/${r.slug}`), priority: 0.6 })),
    ...apis.map((a) => ({ url: u(`/catalogue-api/${a.slug}`), priority: 0.6 })),
    ...articles.map((a) => ({ url: u(`/actualites/${a.slug}`), lastModified: a.publishedAt, priority: 0.5 })),
  ];
}
