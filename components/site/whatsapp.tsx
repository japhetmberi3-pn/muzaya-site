import { site } from "@/lib/site";
import { Icon } from "./icons";

/** Bouton WhatsApp flottant, affiché seulement si un numéro est configuré dans lib/site.ts. */
export function WhatsAppButton() {
  if (!site.contact.whatsapp) return null;
  return (
    <a
      href={`https://wa.me/${site.contact.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Écrire à MUZAYA sur WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex size-14 items-center justify-center rounded-full bg-emerald text-white shadow-lift transition-transform hover:scale-105"
    >
      <Icon name="chat" className="size-6" />
    </a>
  );
}
