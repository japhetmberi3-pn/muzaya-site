// Protection des formulaires publics : champ piège, délai minimal, limitation de débit.
const hits = new Map<string, number[]>();

export function clientIp(req: Request) {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "local";
}

/** Au plus `max` envois par fenêtre de `windowMs` et par adresse IP. */
export function rateLimited(key: string, max = 5, windowMs = 10 * 60_000) {
  const now = Date.now();
  const list = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(key, list);
  return list.length > max;
}

/** Renvoie un motif de rejet si l'envoi ressemble à un robot. */
export function botCheck(form: FormData): string | null {
  if (String(form.get("website") ?? "").trim() !== "") return "honeypot";
  const started = Number(form.get("startedAt") ?? 0);
  if (!started || Date.now() - started < 3000) return "trop rapide";
  return null;
}

/** Vérifie que la requête vient bien du site (protection CSRF de base). */
export function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === new URL(req.url).host || new URL(origin).host === req.headers.get("host");
  } catch {
    return false;
  }
}
