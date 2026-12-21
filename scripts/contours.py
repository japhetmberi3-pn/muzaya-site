"""Génère les lignes « carte en relief » de Roo! (courbes de niveau stylisées).

Sorties :
  - public/contours.svg       : les lignes grises (une image partagée, mise en cache)
  - lib/contours-data.ts      : les deux lignes signature (émeraude et or), animées dans la page

Relancer :  python3 scripts/contours.py
"""
import math
from pathlib import Path

W, H = 1600, 1000
ROOT = Path(__file__).resolve().parent.parent


def ring(cx, cy, r, k, seed, n=56, sx=1.35):
    pts = []
    for j in range(n):
        t = j / n * 2 * math.pi
        rr = r * (1 + 0.20 * math.sin(3 * t + seed + k * 0.05) + 0.08 * math.sin(5 * t + seed * 1.7 + k * 0.11) + 0.04 * math.sin(9 * t + seed * 0.6 + k * 0.17))
        pts.append((cx + rr * math.cos(t) * sx, cy + rr * math.sin(t)))
    # courbe lissée (Catmull-Rom → Bézier)
    d = f"M{pts[0][0]:.0f} {pts[0][1]:.0f}"
    for i in range(n):
        p0, p1, p2, p3 = pts[i - 1], pts[i], pts[(i + 1) % n], pts[(i + 2) % n]
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d += f"C{c1[0]:.0f} {c1[1]:.0f} {c2[0]:.0f} {c2[1]:.0f} {p2[0]:.0f} {p2[1]:.0f}"
    return d + "Z"


A = dict(cx=1230, cy=330, seed=0.7)
B = dict(cx=120, cy=900, seed=2.3)

lines = []
for k, r in enumerate(range(26, 760, 21)):
    lines.append((ring(A["cx"], A["cy"], r, k, A["seed"]), k))
for k, r in enumerate(range(26, 470, 21)):
    lines.append((ring(B["cx"], B["cy"], r, k, B["seed"]), k + 100))

paths = []
for d, k in lines:
    # quelques lignes plus marquées, comme les courbes maîtresses d'une carte
    major = k % 5 == 0
    paths.append(f'<path d="{d}" stroke-opacity="{0.16 if major else 0.075}" stroke-width="{1.1 if major else 0.8}"/>')
# deux « rivières » sombres et épaisses qui donnent de la profondeur
river = [ring(A["cx"], A["cy"], 300, 13, A["seed"]), ring(B["cx"], B["cy"], 260, 112, B["seed"])]
rivers = "".join(f'<path d="{d}" stroke="#000" stroke-opacity="0.22" stroke-width="7"/>' for d in river)

svg = (
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice">'
    f'<g fill="none" stroke-linecap="round">{rivers}<g stroke="#fff">{"".join(paths)}</g></g></svg>'
)
(ROOT / "public/contours.svg").write_text(svg, encoding="utf-8")

sig_emerald = ring(A["cx"], A["cy"], 236, 10, A["seed"])
sig_gold = ring(A["cx"], A["cy"], 383, 17, A["seed"])
(ROOT / "lib/contours-data.ts").write_text(
    "// Généré par scripts/contours.py — ne pas modifier à la main.\n"
    f"export const CONTOUR_VIEWBOX = \"0 0 {W} {H}\";\n"
    f"export const SIGNATURE_EMERALD = \"{sig_emerald}\";\n"
    f"export const SIGNATURE_GOLD = \"{sig_gold}\";\n",
    encoding="utf-8",
)
print("contours.svg :", round(len(svg) / 1024), "Ko,", len(paths), "lignes")
