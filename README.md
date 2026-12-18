# MUZAYA — site officiel

Site institutionnel et commercial de MUZAYA (Next.js 16, TypeScript, Tailwind CSS 4, Motion).
**Innover • Connecter • Développer**

## Démarrer

```bash
cp .env.example .env.local   # puis renseigner les valeurs
npm install
npm run dev                  # http://localhost:3000
```

Back-office : http://localhost:3000/admin
En développement, sans `ADMIN_EMAIL`, le premier compte est `admin@muzaya.com` / `muzaya-admin`.
Il est créé à la première connexion. En production, `SESSION_SECRET`, `ADMIN_EMAIL` et `ADMIN_PASSWORD` sont obligatoires.

## Pages publiques

| Route | Contenu |
|---|---|
| `/` | Hero, expertises, solutions, pourquoi MUZAYA, à propos, réalisations, actualités, partenariats, contact |
| `/services` | Les 7 domaines d'expertise |
| `/devops` | Pôle DevOps, Cloud & Infrastructure et ses 4 offres |
| `/solutions`, `/solutions/[slug]` | ZAYOMA MALL, PharmaConnect, AKI-MUZA, avec leur statut réel |
| `/realisations`, `/realisations/[slug]` | Portfolio filtrable par catégorie |
| `/catalogue-api`, `/catalogue-api/[slug]` | API commercialisées (vide tant qu'aucune n'existe) |
| `/a-propos` | Histoire, vision, mission, valeurs, équipe (profils validés uniquement) |
| `/actualites`, `/actualites/[slug]` | Articles : catégories, tags, SEO, partage, articles associés |
| `/demarrer-un-projet` | Formulaire de projet : référence MZ-AAAA-NNNN, e-mail au client et à l'équipe |
| `/contact` | Contact, demande commerciale ou partenariat, WhatsApp si configuré |
| `/mentions-legales`, `/confidentialite` | Pages légales (à compléter) |

SEO : `sitemap.xml`, `robots.txt`, métadonnées par page, Open Graph, JSON-LD (Organization, Article).

## Back-office (`/admin`)

- **Rôles** : administrateur, responsable commercial, responsable communication, éditeur de contenu.
- **Commercial** : demandes de projet (statut, affectation, notes internes, pièce jointe) et messages de contact.
- **Contenu** : actualités, textes des pages et images.
- **Produits** : solutions (statut, lien, captures), réalisations (publier ou dépublier) et catalogue API.
- **Administration** : utilisateurs, journal des événements et sauvegardes.

## Sécurité

- Champ piège, délai minimal et limitation de débit sur les formulaires.
- Validation Zod.
- Contrôle d'origine sur les envois.
- Session HMAC httpOnly.
- Mots de passe hachés avec scrypt.
- Blocage après 5 échecs de connexion.
- En-têtes de sécurité (HSTS, X-Frame-Options…).
- `/admin` marqué noindex.

## Données

`lib/db.ts` stocke tout dans `data/db.json`. Le fichier est créé automatiquement à partir de `lib/seed.ts`.
Les pièces jointes vont dans `data/uploads` et les images dans `data/media`.
Ce stockage convient au développement et à un VPS (`npm run build && npm start`, ou Docker).
**Sur Vercel, le disque est éphémère** : il faut remplacer `lib/db.ts` par MySQL ou par l'API Laravel (`mon-backend`).
Les fonctions exportées gardent les mêmes signatures.

E-mails : SMTP via les variables `SMTP_*`. Sans SMTP, ils sont écrits dans `data/outbox.log`.

## À compléter avant la mise en ligne

- `lib/site.ts` : téléphone, WhatsApp, adresse du siège, réseaux sociaux.
- Mentions légales : forme juridique, RCCM, NIU, directeur de la publication.
- Équipe dans `app/(site)/a-propos/page.tsx`, avec uniquement des profils validés.
- Captures d'écran des solutions, via Back-office › Images.
# muzaya-site
