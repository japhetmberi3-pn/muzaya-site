import { ogCard, ogSize } from "@/lib/og";
import { services } from "@/lib/content";

export const alt = "Service Roo!";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return services.filter((s) => s.slug !== "cloud-devops").map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return ogCard({ kicker: "Nos services", title: s ? `${s.title} au Congo` : "Nos services" });
}
