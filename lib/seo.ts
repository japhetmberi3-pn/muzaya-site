import type { Metadata } from "next";
import { site } from "./site";

/** Coupe une description à ~158 caractères sur un mot entier (Google tronque au-delà). */
export function clampDescription(text: string, max = 158) {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:—-]+$/, "")}…`;
}

const DEFAULT_OG = { url: "/opengraph-image", width: 1200, height: 630, alt: "RoO! — Construire aujourd'hui les solutions numériques de demain" };

type PageMetaInput = {
  /** Titre de la page (le gabarit ajoute « | RoO! »). */
  title: string;
  description: string;
  /** Chemin de la page, ex. "/services" : sert à la canonique et à og:url. */
  path: string;
  /** Titre pour les réseaux sociaux si différent. */
  socialTitle?: string;
  type?: "website" | "article";
  publishedTime?: string;
  tags?: string[];
  /** Image de partage spécifique (sinon l'image générée de la page ou du site). */
  image?: string;
  /** Titre complet sans le gabarit « | RoO! » (page d'accueil). */
  absoluteTitle?: boolean;
  /** La page a son propre fichier opengraph-image : ne pas imposer l'image du site. */
  ownImage?: boolean;
};

/**
 * Métadonnées complètes et cohérentes pour une page publique. Le bloc openGraph
 * d'une page remplace entièrement celui du layout : on le reconstruit donc ici en
 * entier (nom du site, langue, type, URL) pour qu'aucune page ne perde ces champs.
 */
export function pageMeta({
  title,
  description,
  path,
  socialTitle,
  type = "website",
  publishedTime,
  tags,
  image,
  absoluteTitle,
  ownImage,
}: PageMetaInput): Metadata {
  const desc = clampDescription(description);
  // Le nom figure déjà dans le titre (« RoO! lance… ») : pas de « | RoO! » en double.
  const absolute = absoluteTitle || title.includes(site.name);
  const social = socialTitle ?? (absolute ? title : `${title} | ${site.name}`);
  // Image de la page si fournie, sinon la carte du site (app/opengraph-image.tsx) ;
  // rien d'imposé si la page a son propre fichier opengraph-image (services, solutions).
  const images = ownImage ? {} : { images: [image ?? DEFAULT_OG] };
  return {
    title: absolute ? { absolute: title } : title,
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: site.locale,
      siteName: site.name,
      url: path,
      title: social,
      description: desc,
      ...(type === "article" ? { publishedTime, tags } : {}),
      ...images,
    },
    twitter: { card: "summary_large_image", title: social, description: desc, ...images },
    ...(tags?.length ? { keywords: tags } : {}),
  };
}

/** Fil d'Ariane (schema.org) pour les pages intérieures. */
export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Accueil", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path === "/" ? "" : it.path}`,
    })),
  };
}

/** Sérialise des données structurées sans risque d'injection (« < » échappé). */
export function ldJson(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
