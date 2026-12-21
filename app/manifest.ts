import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — Solutions numériques au Congo`,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    lang: "fr",
    background_color: "#232629",
    theme_color: "#33373B",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
