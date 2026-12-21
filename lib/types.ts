export type SolutionStatus = "developpement" | "lancement" | "disponible";

export type Solution = {
  slug: string;
  name: string;
  tagline: string;
  status: SolutionStatus;
  summary: string;
  problem: string;
  features: string[];
  audience: string[];
  url: string; // vide tant que la plateforme n'est pas accessible
  screenshots: string[]; // chemins d'images dans /public
  published: boolean;
  order: number;
};

export type PortfolioCategory = "web" | "mobile" | "site" | "logiciel" | "api";

export type Realisation = {
  slug: string;
  name: string;
  summary: string;
  sector: string;
  category: PortfolioCategory;
  problem: string;
  solution: string;
  technologies: string[];
  screenshots: string[];
  results: string; // vide si aucun résultat mesurable n'est disponible
  status: "en-cours" | "livre";
  client: string; // "RoO!" pour un produit interne ; un client seulement avec son autorisation
  published: boolean;
};

export type ArticleCategory =
  | "actualites"
  | "innovation"
  | "lancements"
  | "transformation"
  | "conseils"
  | "evenements";

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  content: string; // paragraphes séparés par une ligne vide ; "## " pour un intertitre ; "- " pour une liste
  category: ArticleCategory;
  tags: string[];
  cover: string;
  seoTitle: string;
  seoDescription: string;
  author: string;
  published: boolean;
  publishedAt: string; // ISO
};

export type ApiProduct = {
  slug: string;
  name: string;
  description: string;
  features: string[];
  useCases: string[];
  access: string;
  docsUrl: string;
  pricing: string;
  published: boolean;
};

export type RequestStatus = "nouveau" | "en-etude" | "devis-envoye" | "accepte" | "refuse" | "clos";

export type Note = { at: string; author: string; text: string };

export type ProjectRequest = {
  id: string;
  reference: string;
  createdAt: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  type: string;
  description: string;
  budget: string;
  delay: string;
  attachment: { name: string; stored: string; size: number } | null;
  status: RequestStatus;
  assignee: string; // id utilisateur
  notes: Note[];
};

export type ContactKind = "contact" | "partenariat" | "commercial";

export type ContactMessage = {
  id: string;
  createdAt: string;
  kind: ContactKind;
  name: string;
  company: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: "nouveau" | "traite";
  notes: Note[];
};

export type Role = "admin" | "commercial" | "communication" | "editeur";

export type User = {
  id: string;
  email: string;
  name: string;
  role: Role;
  passwordHash: string;
  active: boolean;
  createdAt: string;
};

export type LogEntry = { at: string; actor: string; action: string; detail: string };

export type Texts = {
  heroTitle: string;
  /** Accroche affichée sous le titre principal. */
  heroTagline?: string;
  heroText: string;
  aboutShort: string;
  history: string;
  vision: string;
  mission: string;
  commitment: string;
  partnershipText: string;
};

export type Database = {
  texts: Texts;
  solutions: Solution[];
  realisations: Realisation[];
  articles: Article[];
  apis: ApiProduct[];
  requests: ProjectRequest[];
  messages: ContactMessage[];
  users: User[];
  logs: LogEntry[];
  counters: Record<string, number>;
};
