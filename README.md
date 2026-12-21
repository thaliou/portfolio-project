# Portfolio — Aliou Thiam

[![CI](https://github.com/thaliou/portfolio-project/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/thaliou/portfolio-project/actions/workflows/ci.yml)

Mon portfolio personnel, en ligne sur **https://aliou-thiam.info**.

Le site est une page unique générée en **HTML statique au moment du build** :
tout le contenu est lisible sans JavaScript (moteurs de recherche, aperçus de
liens), et seul le menu mobile ajoute un peu d'interactivité.

## Stack

| Outil | Rôle |
| --- | --- |
| [Next.js 16](https://nextjs.org) (App Router, `output: "export"`) | Génère le site statique dans `out/` |
| React 19 + TypeScript | Composants typés |
| Tailwind CSS 3 + daisyUI 4 (thème `dracula`) | Styles |
| [lucide-react](https://lucide.dev) | Icônes |
| sharp | Optimisation des images au build (AVIF + WebP, plusieurs tailles) |
| GitHub Actions + Lighthouse CI | Vérifications automatiques |
| Vercel | Hébergement, aperçus de PR et mise en production |

## Mettre le site à jour

**Tout le contenu est dans [`src/data.ts`](src/data.ts)** : profil, liens,
« À propos », compétences, expériences, formation, projets, distinctions,
titres des sections et du menu. Les composants n'ont pas besoin d'être modifiés.

- **Texte** : modifie la valeur voulue dans `data.ts`.
- **Ajouter un projet, une expérience…** : copie une entrée existante du
  tableau concerné et adapte-la. Les champs facultatifs (`demo`, `code`,
  `description`…) peuvent être omis.
- **Formation / distinctions** : ces sections sont masquées tant que leur
  tableau est vide ; elles apparaissent (avec leur lien dans le menu) dès la
  première entrée. Un exemple est en commentaire dans `data.ts`.
- **Image** : dépose le fichier (PNG, JPEG ou WebP) dans `src/assets/`
  (`projects/` pour un projet, `techno/` pour une compétence), puis indique son
  chemin dans `data.ts`, par ex. `image: "projects/mon-projet.png"`. Elle est
  optimisée automatiquement ; TypeScript signale un chemin mal écrit.
- **Icône** : choisis un nom parmi `IconName` (en haut de `data.ts`). Pour une
  nouvelle icône Lucide, ajoute-la dans `src/components/Icon.tsx`.

TypeScript vérifie la forme des données : un champ oublié ou mal nommé est
signalé dans l'éditeur et par la CI.

## Lancer en local

Prérequis : **Node.js 22**.

```bash
npm ci                    # installe les dépendances
npm run dev               # serveur de développement sur http://localhost:3000
```

Autres commandes :

```bash
npm run build             # site statique dans out/
npm run preview           # sert out/ localement pour le vérifier
npm run lint              # ESLint
npm run typecheck         # vérification des types
npm run test:lisibilite   # vérifie que out/index.html contient bien le contenu
```

## Structure

```
app/                  layout (balises <head>, thème), page d'accueil, page 404
src/data.ts           tout le contenu du site
src/components/       sections de la page (Navbar, Home, About, …)
src/assets/           images sources (optimisées au build dans public/img/)
scripts/              optimisation des images, test de lisibilité
.github/workflows/    CI
```

## Du code à la production (CI/CD)

1. **Branche + pull request** vers `main`.
2. Deux vérifications tournent en parallèle sur la PR :
   - **GitHub Actions** ([`ci.yml`](.github/workflows/ci.yml)) : lint, types,
     build, test de lisibilité, puis audit **Lighthouse** (performance,
     accessibilité et SEO doivent atteindre 0,9 ; rapport téléchargeable dans
     les artefacts de l'exécution) ;
   - **Vercel** construit un **aperçu** du site et poste son lien dans la PR.
3. **Merge** sur `main` (possible seulement si la CI est verte).
4. **Vercel met en production** automatiquement le nouveau `main`.

La CI vérifie, Vercel déploie : GitHub Actions ne déploie rien lui-même.
[Dependabot](.github/dependabot.yml) propose chaque semaine les mises à jour
des dépendances npm et des actions GitHub, via des PR qui passent par la même CI.
