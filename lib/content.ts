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
  /** Situations concrètes dans lesquelles ce service aide (« Pour qui ? »). */
  forWho?: string[];
  faq?: { q: string; a: string }[];
};

/** Lien vers la page d'un service (le cloud a sa page dédiée /devops). */
export const serviceHref = (slug: string) => (slug === "cloud-devops" ? "/devops" : `/services/${slug}`);

export const services: Service[] = [
  {
    slug: "applications-web",
    icon: "web",
    title: "Développement d'applications web",
    short: "Applications de gestion, plateformes, marketplaces et SaaS sur mesure.",
    intro: "Roo! développe des applications web modernes, rapides et sécurisées, adaptées aux besoins et aux processus des entreprises.",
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
    forWho: [
      "Vous gérez encore votre activité avec des tableurs et des messages éparpillés",
      "Vous voulez lancer une plateforme ou un service en ligne",
      "Votre application actuelle est lente, fragile ou difficile à faire évoluer",
      "Vos équipes, vos clients et vos partenaires ont besoin d'un même outil",
    ],
    faq: [
      {
        q: "Combien de temps faut-il pour développer une application web ?",
        a: "Cela dépend du périmètre. Après le cadrage, nous vous remettons un planning par étapes, avec des livraisons régulières que vous pouvez tester.",
      },
      {
        q: "L'application fonctionnera-t-elle sur téléphone ?",
        a: "Oui. Nos interfaces s'adaptent à toutes les tailles d'écran et peuvent s'installer comme une application lorsque c'est utile.",
      },
      {
        q: "Pouvez-vous reprendre une application existante ?",
        a: "Oui. Nous commençons par examiner le code et l'hébergement, puis nous vous proposons de la corriger, de la moderniser ou de la reconstruire progressivement.",
      },
    ],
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
    forWho: [
      "Vos clients utilisent surtout leur téléphone",
      "Vous voulez une application Android et iOS sans doubler le budget",
      "Vos utilisateurs ont parfois une connexion limitée",
      "Vous avez déjà un site et voulez le prolonger sur mobile",
    ],
    faq: [
      {
        q: "Faut-il développer deux applications, une pour Android et une pour iOS ?",
        a: "Non. Avec React Native, une seule base de code sert les deux plateformes, ce qui réduit les coûts et les délais.",
      },
      {
        q: "L'application peut-elle fonctionner avec une connexion faible ?",
        a: "C'est une contrainte que nous prenons en compte dès la conception : mise en cache, chargement à la demande et économie de données.",
      },
      {
        q: "Vous occupez-vous de la publication sur les stores ?",
        a: "Nous vous accompagnons dans la préparation et la publication sur Google Play et l'App Store.",
      },
    ],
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
    forWho: [
      "Vous n'avez pas encore de site, ou il ne vous ressemble plus",
      "Vos clients ne vous trouvent pas sur Google",
      "Votre site est lent ou mal affiché sur téléphone",
      "Vous voulez vendre vos produits en ligne",
    ],
    faq: [
      {
        q: "Pourrai-je modifier moi-même les textes et les images ?",
        a: "Oui. Nous pouvons prévoir un espace d'administration simple pour mettre à jour votre contenu sans compétence technique.",
      },
      {
        q: "Le référencement sur Google est-il pris en compte ?",
        a: "Les bases du référencement naturel sont intégrées dès la conception : structure des pages, performances, balises et adaptation mobile.",
      },
      {
        q: "Qui s'occupe du nom de domaine et de l'hébergement ?",
        a: "Nous pouvons nous en charger ou travailler avec votre hébergeur actuel, et nous activons le HTTPS.",
      },
    ],
  },
  {
    slug: "logiciels-sur-mesure",
    icon: "software",
    title: "Logiciels sur mesure",
    short: "ERP, CRM, facturation, stocks : vos processus, numérisés.",
    intro: "Roo! conçoit des logiciels adaptés aux processus internes des organisations, pour gagner en efficacité et en visibilité.",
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
    forWho: [
      "Vos processus reposent sur des fichiers Excel difficiles à suivre",
      "Les logiciels du marché ne correspondent pas à votre façon de travailler",
      "Vous voulez des tableaux de bord fiables pour décider",
      "Plusieurs services doivent partager les mêmes données",
    ],
    faq: [
      {
        q: "Pourquoi un logiciel sur mesure plutôt qu'un logiciel du marché ?",
        a: "Quand vos processus sont spécifiques, un outil sur mesure s'adapte à vous au lieu de vous obliger à changer votre façon de travailler. Si une solution existante suffit, nous vous le disons.",
      },
      {
        q: "Peut-on reprendre nos données existantes ?",
        a: "Oui. Nous prévoyons l'import de vos fichiers et de vos anciens outils lors de la mise en place.",
      },
      {
        q: "Comment les accès sont-ils gérés ?",
        a: "Chaque utilisateur a un rôle et des permissions précises, et les actions importantes sont tracées dans un journal.",
      },
    ],
  },
  {
    slug: "api-integration",
    icon: "api",
    title: "API et intégration de systèmes",
    short: "API REST, paiements, authentification et synchronisation de plateformes.",
    intro: "Nous connectons vos applications entre elles et avec les services dont elles ont besoin : paiement, authentification, échange de données.",
    groupLabel: "Roo! propose",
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
    forWho: [
      "Vos outils ne communiquent pas entre eux",
      "Vous recevez des demandes depuis plusieurs sites ou canaux",
      "Vous voulez connecter WhatsApp, un paiement ou un service externe",
      "Vous voulez ouvrir vos données à des partenaires",
    ],
    faq: [
      {
        q: "Qu'est-ce qu'une API, concrètement ?",
        a: "C'est une porte d'entrée sécurisée qui permet à deux logiciels d'échanger des informations automatiquement, sans ressaisie.",
      },
      {
        q: "Les échanges sont-ils sécurisés ?",
        a: "Oui : authentification par jetons, limitation du nombre de requêtes et validation de toutes les données reçues.",
      },
      {
        q: "Pouvez-vous connecter nos outils actuels ?",
        a: "Dans la plupart des cas, oui. Nous étudions d'abord la documentation de vos outils pour vous dire ce qui est possible.",
      },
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
    intro: "Roo! accompagne les organisations à chaque étape de leur transformation numérique, de l'analyse au déploiement.",
    groupLabel: "Accompagnement",
    items: [
      "Analyse des besoins",
      "Conception de projets numériques",
      "Choix des technologies",
      "Digitalisation des processus",
      "Amélioration des systèmes existants",
      "Intégration de nouvelles solutions",
    ],
    forWho: [
      "Vous avez une idée mais ne savez pas par où commencer",
      "Vous hésitez entre plusieurs solutions techniques",
      "Vous voulez un regard extérieur sur un projet en cours",
      "Vous voulez numériser des processus encore faits à la main",
    ],
    faq: [
      {
        q: "Par quoi commence un accompagnement ?",
        a: "Par un échange pour comprendre votre activité et vos objectifs. Nous vous proposons ensuite une démarche et un premier plan d'action.",
      },
      {
        q: "Pouvez-vous nous aider à rédiger le cahier des charges ?",
        a: "Oui, nous vous aidons à formaliser vos besoins dans un document clair, qui sert de base à tout le projet.",
      },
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
  { key: "actualites", label: "Actualités Roo!" },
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

/**
 * Expérience terrain, par domaine. Tiré des projets réellement développés par l'équipe ;
 * les noms des projets ne sont volontairement pas cités.
 */
export type Shot = { src: string; alt: string };

export type Experience = {
  icon: IconName;
  domain: string;
  pitch: string;
  features: string[];
  stack: string[];
  /** Captures réelles (noms et logos des projets masqués). */
  shots?: { kind: "web" | "mobile"; label: string; main: Shot; second: Shot };
};

export const experiences: Experience[] = [
  {
    icon: "briefcase",
    domain: "Emploi et recrutement",
    pitch: "Une plateforme complète qui relie candidats et recruteurs, du dépôt d'offre jusqu'à l'entretien.",
    features: [
      "Recherche d'offres par ville, secteur et type de contrat",
      "Profils candidats, CV et suivi des candidatures",
      "Espace recruteur : offres, tri des candidatures, entretiens",
      "Abonnements recruteurs avec quotas et factures PDF",
      "Modération des offres, des entreprises et des signalements",
      "Référencement avancé : une page par ville et par secteur",
    ],
    stack: ["Laravel", "Next.js", "TypeScript", "MySQL"],
    shots: {
      kind: "web",
      label: "Emploi",
      main: { src: "/experience/emploi-tableau-de-bord.webp", alt: "Tableau de bord recruteur : offres publiées, en modération et candidatures" },
      second: { src: "/experience/emploi-accueil.webp", alt: "Page d'accueil d'une plateforme d'emploi avec recherche par métier et par ville" },
    },
  },
  {
    icon: "cart",
    domain: "Commerce en ligne et marketplaces",
    pitch: "Des places de marché multi-vendeurs, et des boutiques en ligne connectées aux outils de gestion de l'entreprise.",
    features: [
      "Boutiques vendeurs, catalogue et recherche",
      "Panier, commandes, paiements et codes promo",
      "Avis clients, favoris et messagerie acheteurs-vendeurs",
      "Espace vendeur et administration de la plateforme",
      "Boutiques PrestaShop reliées à un PIM, un ERP et un outil d'emailing",
      "Modules PrestaShop développés sur mesure",
    ],
    stack: ["Next.js", "Laravel", "PrestaShop", "MySQL"],
    shots: {
      kind: "web",
      label: "Commerce",
      main: { src: "/experience/commerce-espace-vendeur.webp", alt: "Espace vendeur d'une marketplace : produits, commandes, chiffre d'affaires et graphiques" },
      second: { src: "/experience/commerce-accueil.webp", alt: "Accueil d'une marketplace multi-vendeurs avec produits mis en avant" },
    },
  },
  {
    icon: "health",
    domain: "Santé et pharmacie",
    pitch: "Une plateforme qui relie patients, pharmacies et livreurs, avec les outils de gestion de l'officine.",
    features: [
      "Recherche de médicaments et pharmacies de garde",
      "Commande en ligne avec envoi d'ordonnance",
      "Application livreur avec notifications",
      "Gestion de l'officine : caisse, stock par lots, fournisseurs",
      "Back-office avec rôles, permissions et journal d'activité",
      "Application web installable, utilisable hors connexion",
    ],
    stack: ["Next.js", "Laravel", "TanStack Query", "MySQL"],
    shots: {
      kind: "web",
      label: "Santé",
      main: { src: "/experience/sante-espace-pharmacie.webp", alt: "Espace pharmacie : caisse, demandes, ordonnances, stocks et chiffre d'affaires" },
      second: { src: "/experience/sante-back-office.webp", alt: "Back-office d'une plateforme de pharmacies : indicateurs et graphiques mensuels" },
    },
  },
  {
    icon: "umbrella",
    domain: "Assurance et gestion commerciale",
    pitch: "L'outil métier d'un courtier en assurance, utilisé chaque jour en production : du premier contact au contrat signé.",
    features: [
      "Suivi complet d'un dossier, du lead au contrat",
      "Réception des leads de plusieurs sites web par API",
      "Téléphonie et WhatsApp Business intégrés",
      "Facturation, quittances et suivi des paiements",
      "Pilotage de l'activité des équipes commerciales",
      "Modernisation progressive d'une application déjà en production",
    ],
    stack: ["Laravel", "MySQL", "Redis", "Docker"],
  },
  {
    icon: "mobile",
    domain: "Réseaux sociaux et applications mobiles",
    pitch: "Une application mobile communautaire pensée pour les réalités du Congo, y compris une connexion limitée.",
    features: [
      "Fil d'actualité personnalisé et vidéos verticales",
      "Publications : photos, vidéos, articles, réalisations",
      "Messagerie et notifications",
      "Inscription sécurisée par code de vérification",
      "Signalement et modération des contenus",
      "Mode économie de données activé par défaut",
    ],
    stack: ["React Native", "Expo", "Laravel", "TypeScript"],
    shots: {
      kind: "mobile",
      label: "Mobile",
      main: { src: "/experience/mobile-fil.webp", alt: "Application mobile : fil vidéo vertical avec réactions et contact" },
      second: { src: "/experience/mobile-messages.webp", alt: "Application mobile : messagerie avec conversations et collaborations" },
    },
  },
  {
    icon: "school",
    domain: "Éducation et gestion scolaire",
    pitch: "Une plateforme de gestion scolaire adaptée et déployée pour être utilisée par plusieurs établissements.",
    features: [
      "Dossiers élèves et import en masse",
      "Notes, bulletins et suivi des présences",
      "Emplois du temps et inscriptions aux cours",
      "Facturation scolaire et comptabilité",
      "Cartes d'élève et messagerie interne",
      "Modules développés sur mesure",
    ],
    stack: ["PHP", "PostgreSQL", "Docker", "Traefik"],
  },
];

/** Savoir-faire communs à tous ces projets. */
export const knowhow: { icon: IconName; label: string }[] = [
  { icon: "api", label: "API REST sécurisées par jetons" },
  { icon: "layers", label: "Un même serveur pour plusieurs applications" },
  { icon: "chat", label: "Messagerie et notifications en temps réel" },
  { icon: "link", label: "Intégrations : WhatsApp, téléphonie, Google, emailing" },
  { icon: "shield", label: "Connexion avec Google, rôles et permissions" },
  { icon: "globe", label: "Référencement naturel (SEO) technique" },
  { icon: "container", label: "Déploiement Docker multi-instances en HTTPS" },
  { icon: "wrench", label: "Modernisation d'applications existantes" },
  { icon: "mobile", label: "Applications web installables, même hors connexion" },
];

/** Questions fréquentes de la page d'accueil. */
export const homeFaq: { q: string; a: string }[] = [
  {
    q: "Où êtes-vous basés ?",
    a: "À Brazzaville, au Congo. Nous pouvons aussi travailler à distance : visioconférence, messagerie et suivi en ligne.",
  },
  {
    q: "Combien coûte un projet ?",
    a: "Cela dépend de ce que vous voulez construire. Décrivez votre besoin dans le formulaire de projet, en indiquant votre budget : nous revenons vers vous avec une proposition adaptée.",
  },
  {
    q: "Quels types de projets réalisez-vous ?",
    a: "Applications web et mobiles, sites, logiciels sur mesure, API et intégrations, infrastructure cloud et DevOps, et conseil pour cadrer votre projet.",
  },
  {
    q: "Comment suivre l'avancement de mon projet ?",
    a: "Vous recevez une référence de suivi dès votre demande. Ensuite, nous livrons par étapes, avec des points d'avancement réguliers.",
  },
  {
    q: "Que se passe-t-il après la mise en ligne ?",
    a: "Nous restons à vos côtés : maintenance, supervision, sauvegardes et nouvelles fonctionnalités, selon vos besoins.",
  },
];

/**
 * Plateformes réellement développées par l'équipe (comptées une fois chacune, apps liées comprises) :
 * recrutement, marketplace multi-vendeurs, pharmacies (site, espace officine, back-office, livreur),
 * réseau social mobile, CRM d'assurance, API de centralisation de leads, gestion scolaire, boutique PrestaShop.
 * Mettre à jour ce nombre quand un nouveau projet est livré.
 */
export const PLATFORMS_BUILT = 8;
