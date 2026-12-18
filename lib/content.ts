// Contenus éditoriaux fixes : domaines d'expertise, pôle DevOps, valeurs.
import type { IconName } from "@/components/site/icons";

export type Service = {
  slug: string;
  icon: IconName;
  title: string;
  short: string;
  intro: string;
  groupLabel: string;
  items: string[];
  extra?: { label: string; items: string[] };
  technologies?: string[];
};

export const services: Service[] = [
  {
    slug: "applications-web",
    icon: "web",
    title: "Développement d'applications web",
    short: "Applications de gestion, plateformes, marketplaces et SaaS sur mesure.",
    intro: "MUZAYA développe des applications web modernes, rapides et sécurisées, adaptées aux besoins et aux processus des entreprises.",
    groupLabel: "Exemples",
    items: [
      "Applications de gestion",
      "Plateformes commerciales",
      "Marketplaces",
      "Plateformes de réservation",
      "Applications SaaS",
      "Portails professionnels",
      "Applications métier",
      "Systèmes de gestion administrative",
    ],
    technologies: ["React", "Next.js", "Laravel", "PHP", "TypeScript", "MySQL"],
  },
  {
    slug: "applications-mobiles",
    icon: "mobile",
    title: "Développement d'applications mobiles",
    short: "Applications Android et iOS pensées pour les usages réels.",
    intro: "Conception et développement d'applications mobiles Android et iOS, performantes même sur des réseaux et des appareils variés.",
    groupLabel: "Prestations",
    items: [
      "Applications commerciales",
      "Applications de gestion",
      "Applications de livraison",
      "Applications de services",
      "Applications communautaires",
      "Applications métiers",
    ],
    technologies: ["React Native", "TypeScript", "Expo", "API REST"],
  },
  {
    slug: "sites-web",
    icon: "site",
    title: "Création de sites web",
    short: "Sites vitrines, institutionnels et e-commerce, optimisés et référencés.",
    intro: "Des sites web professionnels qui renforcent votre crédibilité, avec référencement SEO, optimisation des performances, sécurité et adaptation mobile inclus.",
    groupLabel: "Catégories",
    items: [
      "Sites vitrines professionnels",
      "Sites institutionnels",
      "Sites d'entreprises",
      "Sites e-commerce",
      "Sites éditoriaux",
      "Sites événementiels",
      "Portails web",
    ],
    extra: { label: "Inclus", items: ["Référencement SEO", "Optimisation des performances", "Sécurité", "Adaptation mobile"] },
  },
  {
    slug: "logiciels-sur-mesure",
    icon: "software",
    title: "Logiciels sur mesure",
    short: "ERP, CRM, facturation, stocks : vos processus, numérisés.",
    intro: "MUZAYA conçoit des logiciels adaptés aux processus internes des organisations, pour gagner en efficacité et en visibilité.",
    groupLabel: "Exemples",
    items: [
      "ERP",
      "CRM",
      "Logiciels de facturation",
      "Gestion des stocks",
      "Gestion des ressources humaines",
      "Gestion commerciale",
      "Gestion administrative",
      "Tableaux de bord décisionnels",
    ],
  },
  {
    slug: "api-integration",
    icon: "api",
    title: "API et intégration de systèmes",
    short: "API REST, paiements, authentification et synchronisation de plateformes.",
    intro: "Nous connectons vos applications entre elles et avec les services dont elles ont besoin : paiement, authentification, échange de données.",
    groupLabel: "MUZAYA propose",
    items: [
      "Développement d'API REST",
      "Conception de services backend",
      "Intégration d'API tierces",
      "Connexion entre applications",
      "Intégration de solutions de paiement",
      "Automatisation des échanges de données",
      "Systèmes d'authentification",
      "Synchronisation de plateformes",
      "Services numériques interconnectés",
    ],
  },
  {
    slug: "cloud-devops",
    icon: "cloud",
    title: "Infrastructure, Cloud et DevOps",
    short: "Déploiement, conteneurs, CI/CD, supervision et sauvegardes.",
    intro: "De l'idée à la production, de la production à l'évolution : nous prenons en charge l'infrastructure de vos applications.",
    groupLabel: "Prestations",
    items: [
      "Déploiement d'applications",
      "Configuration de serveurs Linux",
      "Conteneurisation Docker",
      "Orchestration Kubernetes selon les besoins",
      "Automatisation CI/CD",
      "Gestion des environnements",
      "Supervision",
      "Sauvegardes",
      "Optimisation des infrastructures",
      "Maintenance et disponibilité des services",
    ],
  },
  {
    slug: "conseil",
    icon: "consulting",
    title: "Conseil et transformation numérique",
    short: "Analyse des besoins, choix technologiques et digitalisation.",
    intro: "MUZAYA accompagne les organisations à chaque étape de leur transformation numérique, de l'analyse au déploiement.",
    groupLabel: "Accompagnement",
    items: [
      "Analyse des besoins",
      "Conception de projets numériques",
      "Choix des technologies",
      "Digitalisation des processus",
      "Amélioration des systèmes existants",
      "Intégration de nouvelles solutions",
    ],
  },
];

export const devopsDomains: { icon: IconName; title: string; items: string[] }[] = [
  {
    icon: "container",
    title: "Conteneurisation et orchestration",
    items: ["Docker", "Docker Compose", "Kubernetes", "Gestion des conteneurs", "Orchestration des services", "Environnements de développement et de production"],
  },
  {
    icon: "pipeline",
    title: "Intégration et déploiement continus",
    items: ["GitHub Actions", "GitLab CI/CD", "Automatisation des tests", "Automatisation des builds", "Déploiement automatisé", "Gestion des versions", "Stratégies de rollback"],
  },
  {
    icon: "cloud",
    title: "Infrastructure Cloud",
    items: ["VPS et serveurs Linux", "Backends d'applications web et mobiles", "Bases de données", "Environnements Cloud", "Noms de domaine et DNS", "Reverse proxy Nginx", "Équilibrage de charge", "Certificats SSL/TLS"],
  },
  {
    icon: "code",
    title: "Infrastructure as Code",
    items: ["Terraform", "Ansible", "Configuration automatisée des serveurs", "Provisionnement reproductible", "Gestion des configurations"],
  },
  {
    icon: "chart",
    title: "Supervision et observabilité",
    items: ["Prometheus", "Grafana", "Loki", "Centralisation des journaux", "Surveillance des ressources", "Alertes en cas d'incident", "Suivi de disponibilité", "Analyse des performances"],
  },
  {
    icon: "shield",
    title: "Sécurité et DevSecOps",
    items: ["Gestion sécurisée des secrets", "Contrôle des accès", "Sécurisation des conteneurs", "Analyse des dépendances", "Scans de vulnérabilités", "Durcissement des serveurs", "Sauvegardes et restauration", "Audit de configuration"],
  },
  {
    icon: "wrench",
    title: "Maintenance et fiabilité",
    items: ["Maintenance des infrastructures", "Gestion des incidents", "Optimisation des ressources", "Plan de reprise après incident", "Tests de restauration", "Amélioration de la disponibilité", "Accompagnement technique"],
  },
];

export const devopsOffers = [
  {
    name: "Déploiement",
    items: ["Configuration du serveur", "Installation des dépendances", "Déploiement de l'application", "Configuration du domaine", "Activation HTTPS"],
  },
  {
    name: "DevOps & Automatisation",
    items: ["Conteneurisation Docker", "Pipeline CI/CD", "Automatisation des déploiements", "Tests automatisés", "Gestion des environnements"],
  },
  {
    name: "Cloud & Infrastructure",
    items: ["Architecture serveur", "Gestion des services", "Supervision", "Sauvegardes", "Optimisation des performances"],
  },
  {
    name: "Maintenance & Sécurité",
    items: ["Surveillance", "Mises à jour", "Vérification des vulnérabilités", "Gestion des incidents", "Maintenance préventive"],
  },
];

export const values: { icon: IconName; title: string; text: string }[] = [
  { icon: "spark", title: "Innovation utile", text: "Des technologies choisies pour résoudre des problèmes réels, pas pour suivre une mode." },
  { icon: "globe", title: "Pensé pour l'Afrique", text: "Des solutions adaptées aux réalités du marché : connectivité, paiements mobiles, usages locaux." },
  { icon: "shield", title: "Fiabilité et sécurité", text: "Bonnes pratiques de sécurité, sauvegardes et supervision intégrées dès la conception." },
  { icon: "layers", title: "Solutions évolutives", text: "Des architectures propres qui grandissent avec votre activité, sans tout reconstruire." },
  { icon: "handshake", title: "Accompagnement de proximité", text: "Un interlocuteur qui comprend votre métier, du cadrage à la maintenance." },
  { icon: "check", title: "Transparence", text: "Un suivi clair, des engagements tenus et des statuts de projet toujours honnêtes." },
];

export const process = [
  { step: "01", title: "Écoute et cadrage", text: "Analyse de vos besoins, de vos contraintes et de vos objectifs." },
  { step: "02", title: "Conception", text: "Architecture, maquettes et choix technologiques validés avec vous." },
  { step: "03", title: "Développement", text: "Livraisons régulières, tests et points d'avancement." },
  { step: "04", title: "Mise en production", text: "Déploiement sécurisé, HTTPS, supervision et formation." },
  { step: "05", title: "Évolution", text: "Maintenance, optimisation et nouvelles fonctionnalités." },
];

export const portfolioCategories = [
  { key: "web", label: "Applications web" },
  { key: "mobile", label: "Applications mobiles" },
  { key: "site", label: "Sites web" },
  { key: "logiciel", label: "Logiciels" },
  { key: "api", label: "API et intégrations" },
] as const;

export const articleCategories = [
  { key: "actualites", label: "Actualités MUZAYA" },
  { key: "innovation", label: "Innovation technologique" },
  { key: "lancements", label: "Lancement de produits" },
  { key: "transformation", label: "Transformation numérique" },
  { key: "conseils", label: "Conseils informatiques" },
  { key: "evenements", label: "Événements et partenariats" },
] as const;

export const solutionStatusLabel = {
  developpement: "En développement",
  lancement: "En lancement",
  disponible: "Disponible",
} as const;
