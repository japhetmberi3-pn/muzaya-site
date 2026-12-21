import type { Database } from "./types";

// Données initiales écrites dans data/db.json au premier démarrage.
// Tous les produits sont marqués « en développement » : modifiez leur statut
// depuis le back-office uniquement lorsqu'il correspond à la réalité.
export function seedDatabase(): Database {
  const now = new Date().toISOString();
  return {
    texts: {
      heroTitle: "Vos applications, sites et logiciels, construits à Brazzaville.",
      heroTagline: "Construire aujourd'hui les solutions numériques de demain.",
      heroText:
        "Roo! conçoit et développe des solutions technologiques innovantes pour accompagner les entreprises, les organisations et les entrepreneurs dans leur transformation numérique.",
      aboutShort:
        "Roo! est une entreprise technologique spécialisée dans la conception, le développement et le déploiement de solutions numériques. Nous accompagnons les entreprises, les entrepreneurs, les organisations et les institutions dans leur transformation numérique, du conseil jusqu'à l'exploitation en production.",
      history:
        "Roo! est née de la conviction que l'Afrique doit disposer de solutions numériques conçues pour ses propres réalités. Basée au Congo-Brazzaville, l'entreprise développe à la fois des produits numériques propres et des solutions sur mesure pour ses clients.",
      vision:
        "Devenir un acteur technologique reconnu en Afrique en proposant des solutions numériques accessibles, performantes, sécurisées et adaptées aux réalités du marché africain.",
      mission:
        "Transformer les idées et les besoins des organisations en solutions technologiques concrètes, fiables et évolutives.",
      commitment:
        "Nous croyons à un numérique africain construit localement : former des talents, créer des outils adaptés aux usages du continent et contribuer à l'émergence d'un écosystème technologique durable.",
      partnershipText:
        "Entreprises, institutions, startups, investisseurs : construisons ensemble les services numériques dont l'Afrique a besoin. Roo! est ouverte aux partenariats technologiques, commerciaux et institutionnels.",
    },
    solutions: [
      {
        slug: "zayoma-mall",
        name: "ZAYOMA MALL",
        tagline: "La marketplace qui rapproche vendeurs et clients.",
        status: "developpement",
        summary:
          "Marketplace numérique permettant aux vendeurs de commercialiser leurs produits et aux clients de découvrir et commander des articles.",
        problem:
          "Les commerçants locaux manquent d'une vitrine en ligne simple et fiable, et les clients d'un lieu unique pour comparer et commander en confiance.",
        features: [
          "Boutiques vendeurs et catalogue produits",
          "Recherche et catégories",
          "Panier et commande en ligne",
          "Paiement mobile et paiement à la livraison",
          "Suivi des commandes",
          "Espace d'administration",
        ],
        audience: ["Commerçants et vendeurs", "Clients particuliers", "PME souhaitant vendre en ligne"],
        url: "",
        screenshots: ["/solutions/zayoma-mall/accueil.webp", "/solutions/zayoma-mall/espace-vendeur.webp", "/solutions/zayoma-mall/catalogue.webp", "/solutions/zayoma-mall/accueil-mobile.webp"],
        published: true,
        order: 1,
      },
      {
        slug: "pharmaconnect",
        name: "PharmaConnect",
        tagline: "Connecter les pharmacies et leurs clients.",
        status: "developpement",
        summary:
          "Plateforme numérique destinée à connecter les pharmacies et leurs clients, avec des fonctionnalités de recherche, de disponibilité et de services associés.",
        problem:
          "Trouver un médicament disponible oblige souvent à faire le tour des pharmacies. Les officines, elles, manquent d'outils pour informer leurs clients.",
        features: [
          "Recherche de médicaments",
          "Disponibilité par pharmacie",
          "Réservation et retrait",
          "Espace pharmacie",
          "Gestion des ordonnances",
          "Notifications",
        ],
        audience: ["Pharmacies", "Patients et familles", "Professionnels de santé"],
        url: "",
        screenshots: ["/solutions/pharmaconnect/accueil-client.webp", "/solutions/pharmaconnect/espace-pharmacie.webp", "/solutions/pharmaconnect/back-office.webp", "/solutions/pharmaconnect/accueil-mobile.webp"],
        published: true,
        order: 2,
      },
      {
        slug: "aki-muza",
        name: "AKI-MUZA",
        tagline: "Du champ au marché, sans intermédiaire inutile.",
        status: "developpement",
        summary:
          "Solution numérique dédiée à la mise en relation des producteurs agricoles, des acheteurs et des transporteurs.",
        problem:
          "Les producteurs peinent à trouver des acheteurs et des transporteurs fiables ; les acheteurs à s'approvisionner directement et régulièrement.",
        features: [
          "Publication des productions disponibles",
          "Mise en relation producteurs et acheteurs",
          "Réservation de transport",
          "Suivi des échanges",
          "Profils vérifiés",
        ],
        audience: ["Producteurs agricoles", "Acheteurs et grossistes", "Transporteurs"],
        url: "",
        screenshots: [],
        published: true,
        order: 3,
      },
    ],
    realisations: [
      {
        slug: "zayoma-mall",
        name: "ZAYOMA MALL",
        summary: "Conception et développement d'une marketplace multi-vendeurs.",
        sector: "Commerce",
        category: "web",
        problem: "Offrir aux vendeurs locaux une vitrine en ligne et aux clients un parcours d'achat simple.",
        solution: "Plateforme web avec boutiques vendeurs, catalogue, commande, paiement et back-office d'administration.",
        technologies: ["Next.js", "TypeScript", "Laravel", "MySQL"],
        screenshots: ["/solutions/zayoma-mall/accueil.webp", "/solutions/zayoma-mall/espace-vendeur.webp", "/solutions/zayoma-mall/catalogue.webp", "/solutions/zayoma-mall/accueil-mobile.webp"],
        results: "",
        status: "en-cours",
        client: "Roo!",
        published: true,
      },
      {
        slug: "pharmaconnect",
        name: "PharmaConnect",
        summary: "Plateforme de mise en relation entre pharmacies et clients, avec back-office.",
        sector: "Santé",
        category: "web",
        problem: "Rendre visible la disponibilité des médicaments et simplifier la relation pharmacie–client.",
        solution: "Site client, espace pharmacie et back-office d'administration reliés à une API commune.",
        technologies: ["Next.js", "TypeScript", "Laravel", "MySQL"],
        screenshots: ["/solutions/pharmaconnect/accueil-client.webp", "/solutions/pharmaconnect/espace-pharmacie.webp", "/solutions/pharmaconnect/back-office.webp", "/solutions/pharmaconnect/accueil-mobile.webp"],
        results: "",
        status: "en-cours",
        client: "Roo!",
        published: true,
      },
      {
        slug: "aki-muza",
        name: "AKI-MUZA",
        summary: "Solution de mise en relation agricole entre producteurs, acheteurs et transporteurs.",
        sector: "Agriculture",
        category: "mobile",
        problem: "Fluidifier l'écoulement des productions agricoles et leur transport.",
        solution: "Application de mise en relation avec publication des offres et réservation de transport.",
        technologies: ["React Native", "Laravel", "MySQL"],
        screenshots: [],
        results: "",
        status: "en-cours",
        client: "Roo!",
        published: true,
      },
    ],
    articles: [
      {
        slug: "lancement-site-officiel-roo",
        title: "Roo! lance son site officiel",
        excerpt:
          "Découvrez nos expertises, nos solutions et la façon de nous confier vos projets numériques.",
        content: [
          "Roo! ouvre son site officiel. Il présente l'ensemble de nos domaines d'expertise, nos produits numériques et la manière de collaborer avec nous.",
          "## Ce que vous y trouverez",
          "- Nos expertises : applications web et mobiles, sites web, logiciels sur mesure, API, cloud et DevOps, conseil.\n- Nos solutions : ZAYOMA MALL, PharmaConnect et AKI-MUZA, avec leur statut réel.\n- Un formulaire pour démarrer un projet et recevoir une référence de suivi.",
          "## Et ensuite ?",
          "Nous publierons ici nos lancements de produits, nos conseils et nos actualités. Vous avez un projet ? Parlons-en.",
        ].join("\n\n"),
        category: "actualites",
        tags: ["Roo!", "Lancement"],
        cover: "",
        seoTitle: "",
        seoDescription: "",
        author: "Équipe Roo!",
        published: true,
        publishedAt: now,
      },
    ],
    apis: [],
    requests: [],
    messages: [],
    users: [],
    logs: [],
    counters: {},
  };
}
