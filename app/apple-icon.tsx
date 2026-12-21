import { ImageResponse } from "next/og";
import { MARK_DOT, MARK_PATH } from "@/lib/brand";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Icône d'écran d'accueil (iPhone, iPad) et logo PNG pour les moteurs de recherche. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "linear-gradient(135deg, #43484D, #232629)" }}>
        <svg width="180" height="180" viewBox="0 0 32 32">
          <defs>
            <linearGradient id="s" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#8FD3C1" />
              <stop offset="1" stopColor="#278F76" />
            </linearGradient>
          </defs>
          <path d={MARK_PATH} fill="none" stroke="url(#s)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={MARK_DOT.cx} cy={MARK_DOT.cy} r={MARK_DOT.r} fill="#E3C27A" />
        </svg>
      </div>
    ),
    size,
  );
}
