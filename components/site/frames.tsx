import Image from "next/image";
import type { Shot } from "@/lib/content";

/** Cadres « navigateur » et « téléphone » pour présenter des captures d'écran. */
export function Browser({ shot, className = "", priority = false }: { shot: Shot; className?: string; priority?: boolean }) {
  return (
    <figure className={`overflow-hidden rounded-xl bg-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.55)] ring-1 ring-black/10 ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-night/10 bg-ivory-200 px-3 py-2" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-[#ED6A5E]" />
        <span className="size-2.5 rounded-full bg-[#F4BF4F]" />
        <span className="size-2.5 rounded-full bg-[#61C554]" />
        <span className="ml-3 h-4 flex-1 rounded-full bg-night/[0.06]" />
      </div>
      <Image src={shot.src} alt={shot.alt} width={1440} height={900} priority={priority} sizes="(min-width: 1024px) 720px, 92vw" className="block h-auto w-full" />
    </figure>
  );
}

export function Phone({ shot, className = "" }: { shot: Shot; className?: string }) {
  return (
    <figure className={`overflow-hidden rounded-[2.2rem] bg-night-900 p-2 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/10 ${className}`}>
      <div className="relative overflow-hidden rounded-[1.7rem]">
        <span className="absolute left-1/2 top-1.5 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-black" aria-hidden="true" />
        <Image src={shot.src} alt={shot.alt} width={780} height={1688} sizes="(min-width: 1024px) 260px, 45vw" className="block h-auto w-full" />
      </div>
    </figure>
  );
}

const label = (src: string) =>
  (src.split("/").pop() ?? "").replace(/\.[a-z]+$/, "").replace(/-/g, " ");

/** Galerie des captures d'une solution ou d'une réalisation (les fichiers « …-mobile » vont dans un téléphone). */
export function ScreenGallery({ name, screenshots }: { name: string; screenshots: string[] }) {
  const toShot = (src: string): Shot => ({ src, alt: `Capture d'écran de ${name} : ${label(src)}` });
  const web = screenshots.filter((s) => !s.includes("-mobile")).map(toShot);
  const mobile = screenshots.filter((s) => s.includes("-mobile")).map(toShot);
  const [first, ...rest] = web;

  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-graphite p-5 sm:p-8 lg:p-10">
      <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-emerald/25 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-32 left-1/4 size-80 rounded-full bg-gold-300/10 blur-3xl" aria-hidden="true" />
      <div className={`relative grid items-start gap-6 lg:gap-8 ${mobile.length ? "lg:grid-cols-[minmax(0,1fr)_240px]" : ""}`}>
        <div className="grid gap-6">
          {first && <Browser shot={first} priority />}
          {rest.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2">
              {rest.map((s) => (
                <Browser key={s.src} shot={s} />
              ))}
            </div>
          )}
        </div>
        {mobile.length > 0 && (
          <div className="flex justify-center gap-4 lg:flex-col lg:items-center">
            {mobile.map((s) => (
              <Phone key={s.src} shot={s} className="w-[60%] max-w-[240px] lg:w-full" />
            ))}
          </div>
        )}
      </div>
      <p className="relative mt-6 text-xs text-ivory/55">Captures réelles de l&apos;application, données de démonstration.</p>
    </div>
  );
}
