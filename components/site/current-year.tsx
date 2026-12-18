import { cacheLife } from "next/cache";

// Année mise en cache (les composants statiques ne peuvent pas lire l'horloge directement).
export async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
