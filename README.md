# CEEV Paris

Site web institutionnel de l'Église CEEV Paris.

## Stack

- Nuxt 4
- Vue 3
- TypeScript
- Nuxt UI
- Lucide icons

## Pages

| Route | Contenu |
| --- | --- |
| `/` | Accueil et vue d'ensemble des rubriques |
| `/eglise` | Identité, message et repères de la communauté |
| `/leadership` | Intervenants cités publiquement et équipe à confirmer |
| `/enseignements` | Prédications et ressources partagées |
| `/vie-eglise` | Cultes, rencontres, séminaires et actualités |
| `/contact` | Adresse, accès, horaires communiqués et contact |

## Démarrage

```bash
npm install
npm run dev
```

## Documentation

- [Charte graphique](docs/CHARTE-GRAPHIQUE.md)

## Sources éditoriales et validation

Les premières informations publiques ont été reprises de la page Facebook officielle de [CEEV Paris](https://www.facebook.com/p/Eglise-CEEV-Paris-100091583380390/). Les horaires, les fonctions des intervenants, les responsables de l'église, les portraits et les photographies doivent être confirmés/validés par CEEV Paris avant mise en production.

Les images de la communauté doivent être fournies ou validées par l'église et intégrées dans `public/images/`. Les liens CDN Facebook ne sont pas utilisés comme ressources permanentes du site.

## État du projet

Architecture multipage créée. Les pages utilisent une navigation et un pied de page partagés. Le build et la génération statique restent à exécuter dans l'environnement local avant déploiement.
