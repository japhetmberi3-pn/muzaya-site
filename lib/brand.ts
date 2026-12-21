/**
 * Identité RoO! — une seule source pour le nom et le monogramme.
 * Monogramme « R! » dans une grille 32 × 32 : un R tracé d'un seul trait,
 * puis le point d'exclamation (barre + point émeraude) qui « claque ».
 */
export const BRAND = "RoO!";

/** Le R (fût, panse, jambe) puis la barre du « ! ». Un seul chemin : se trace d'un geste. */
export const MARK_PATH = "M7 23V9h6.5a4.5 4.5 0 0 1 0 9H7M13.5 18l5.5 5M24.5 9v8.5";

/** Le point du « ! ». */
export const MARK_DOT = { cx: 24.5, cy: 23, r: 1.9 } as const;

/** L'or de RoO! : le point du « ! », les filets et les reflets. */
export const GOLD = { light: "#E3C27A", deep: "#B8913A" } as const;

/** Dégradé du nom « RoO » : ivoire → menthe → émeraude sur fond sombre ; anthracite → émeraude sur fond clair. */
export const WORD_GRADIENT = {
  dark: "linear-gradient(90deg, #F5F3EE 0%, #DDEEE8 45%, #8FD3C1 100%)",
  light: "linear-gradient(90deg, #33373B 0%, #43484D 45%, #278F76 100%)",
} as const;
