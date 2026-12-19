/**
 * Transition douce à chaque changement de page du site public.
 * Animation CSS (pas de JavaScript) : le contenu ne peut jamais rester caché
 * si l'hydratation tarde, et elle est coupée pour qui a demandé moins d'animations.
 */
export default function SiteTemplate({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
