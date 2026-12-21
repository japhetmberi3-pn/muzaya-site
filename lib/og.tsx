import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { MARK_DOT, MARK_PATH } from "./brand";

/** Format des images de partage (Facebook, LinkedIn, WhatsApp, X). */
export const ogSize = { width: 1200, height: 630 };

// Manrope, la police des titres du site (fichiers statiques : le rendu d'image ne gère pas les polices variables).
const fonts = Promise.all([
  readFile(join(process.cwd(), "assets/fonts/Manrope-800.ttf")),
  readFile(join(process.cwd(), "assets/fonts/Manrope-500.ttf")),
]);

/** Carte de partage aux couleurs Roo! : monogramme, nom, titre de la page. */
export async function ogCard({ title, kicker }: { title?: string; kicker?: string }) {
  const [extraBold, medium] = await fonts;
  const big = !title;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "radial-gradient(circle at 78% 30%, #43484D 0%, #33373B 35%, #232629 75%)",
          color: "#F5F3EE",
          fontFamily: "Manrope",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width={big ? 120 : 84} height={big ? 120 : 84} viewBox="0 0 32 32">
            <defs>
              <linearGradient id="b" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#43484D" />
                <stop offset="1" stopColor="#232629" />
              </linearGradient>
              <linearGradient id="s" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#8FD3C1" />
                <stop offset="1" stopColor="#278F76" />
              </linearGradient>
            </defs>
            <rect width="32" height="32" rx="9" fill="url(#b)" stroke="#6FBFAA" strokeOpacity="0.5" strokeWidth="0.5" />
            <path d={MARK_PATH} fill="none" stroke="url(#s)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx={MARK_DOT.cx} cy={MARK_DOT.cy} r={MARK_DOT.r} fill="#E3C27A" />
          </svg>
          <div style={{ display: "flex", alignItems: "baseline", fontSize: big ? 120 : 64, fontWeight: 800, letterSpacing: -2 }}>
            <span style={{ backgroundImage: "linear-gradient(90deg, #F5F3EE, #DDEEE8 45%, #8FD3C1)", backgroundClip: "text", color: "transparent" }}>Roo</span>
            <span style={{ color: "#E3C27A" }}>!</span>
          </div>
        </div>

        {title ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 1000 }}>
            {kicker && <div style={{ fontSize: 26, fontWeight: 500, letterSpacing: 6, textTransform: "uppercase", color: "#E3C27A" }}>{kicker}</div>}
            <div style={{ fontSize: title.length > 48 ? 58 : 70, fontWeight: 800, lineHeight: 1.08, letterSpacing: -1.5 }}>{title}</div>
          </div>
        ) : (
          <div style={{ display: "flex", fontSize: 54, fontWeight: 800, lineHeight: 1.15, maxWidth: 950 }}>
            Construire aujourd&apos;hui les solutions numériques de demain.
          </div>
        )}

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 26, fontWeight: 500, color: "rgba(245,243,238,0.7)" }}>
          <span style={{ letterSpacing: 6, textTransform: "uppercase", color: "#8FD3C1" }}>Innover · Connecter · Développer</span>
          <span>Brazzaville, Congo</span>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Manrope", data: extraBold, weight: 800, style: "normal" },
        { name: "Manrope", data: medium, weight: 500, style: "normal" },
      ],
    },
  );
}
