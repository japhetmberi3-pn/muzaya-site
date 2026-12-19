// Informations institutionnelles. Les champs vides ne sont pas affichés :
// renseignez-les uniquement lorsqu'ils sont officiellement validés.
/**
 * Adresse publique du site : canoniques, sitemap, robots, Open Graph et données structurées
 * en dépendent. En production elle DOIT être définie (NEXT_PUBLIC_SITE_URL), sinon Google
 * recevrait des liens vers « localhost ».
 */
function siteUrl() {
  const url = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");
  if (!url && process.env.NODE_ENV === "production") {
    console.warn("[SEO] NEXT_PUBLIC_SITE_URL n'est pas défini : les liens canoniques et le sitemap pointent vers localhost.");
  }
  return url || "http://localhost:3000";
}

export const site = {
  name: "Roo!",
  signature: "Innover • Connecter • Développer",
  slogan: "Construire aujourd'hui les solutions numériques de demain.",
  description:
    "Roo! conçoit et développe des solutions technologiques innovantes pour accompagner les entreprises, les organisations et les entrepreneurs dans leur transformation numérique.",
  url: siteUrl(),
  locale: "fr_FR",
  country: "Congo-Brazzaville",
  contact: {
    // Adresse de contact affichée : NEXT_PUBLIC_CONTACT_EMAIL (ex. contact@votre-domaine).
    // Vide → non affichée ; les visiteurs passent par le formulaire et WhatsApp.
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
    phone: "", // ex. "+242 06 000 00 00"
    whatsapp: "", // numéro international sans "+", ex. "242060000000"
    address: "", // adresse du siège, lorsqu'elle sera officielle
    city: "Brazzaville, Congo",
  },
  social: [
    // { label: "LinkedIn", href: "https://www.linkedin.com/company/votre-page" },
  ] as { label: string; href: string }[],
};

export const mainNav = [
  { label: "Accueil", href: "/" },
  { label: "Solutions", href: "/solutions" },
  { label: "Services", href: "/services" },
  { label: "À propos", href: "/a-propos" },
  { label: "Réalisations", href: "/realisations" },
  { label: "Actualités", href: "/actualites" },
  { label: "Contact", href: "/contact" },
];

export const projectTypes = [
  "Application web",
  "Application mobile",
  "Site vitrine",
  "Site e-commerce",
  "Logiciel sur mesure",
  "API et intégration",
  "Infrastructure et DevOps",
  "Conseil informatique",
  "Autre demande",
] as const;

export const budgets = [
  "Non défini",
  "Moins de 1 000 000 FCFA",
  "1 000 000 – 5 000 000 FCFA",
  "5 000 000 – 15 000 000 FCFA",
  "Plus de 15 000 000 FCFA",
] as const;

export const delays = [
  "Dès que possible",
  "Moins de 1 mois",
  "1 à 3 mois",
  "3 à 6 mois",
  "Plus de 6 mois",
  "Flexible",
] as const;
