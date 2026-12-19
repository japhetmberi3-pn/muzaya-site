import { ogCard, ogSize } from "@/lib/og";
import { getSolution, getSolutions } from "@/lib/data";

export const alt = "Solution Roo!";
export const size = ogSize;
export const contentType = "image/png";

export async function generateStaticParams() {
  return (await getSolutions()).map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const s = await getSolution((await params).slug);
  return ogCard({ kicker: s ? "Une solution Roo!" : "Nos solutions", title: s ? `${s.name} — ${s.tagline.replace(/[.!]+$/, "")}` : "Nos solutions" });
}
