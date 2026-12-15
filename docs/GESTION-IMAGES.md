# Gestion des images — CEEV Paris

## Principe

Les images du site sont stockées localement dans `public/images/`. On évite les URL directes de Facebook : elles peuvent expirer, changer ou ne plus être accessibles.

Les pages utilisent le composant `ChurchImage` pour afficher les photographies avec un texte alternatif, un chargement différé et un visuel de remplacement si le fichier manque.

## Arborescence

```text
public/
└── images/
    ├── identity/
    │   └── logo-ceev.svg
    ├── hero/
    │   └── ceev-community.webp
    ├── vie-eglise/
    │   ├── culte-dominical.webp
    │   ├── rencontre-communautaire.webp
    │   ├── jeunesse.webp
    │   └── seminaire.webp
    ├── leadership/
    │   └── (portraits validés individuellement)
    └── enseignements/
        └── (miniatures des messages)
```

## Formats et dimensions recommandés

| Usage | Format | Dimensions conseillées |
|---|---|---:|
| Photo de couverture | WebP | 1600 × 1200 px |
| Galerie / événement | WebP | 1200 × 900 px |
| Portrait | WebP | 900 × 1200 px |
| Logo | SVG | Vectoriel |
| Icône / illustration simple | SVG | Vectoriel |

- Viser environ 150 à 300 Ko par photo après optimisation.
- Garder les originaux dans une archive séparée avant compression.
- Ne pas agrandir artificiellement une petite photo.
- Utiliser des noms minuscules, sans accents ni espaces, avec des tirets.
- Prévoir une version mobile si une composition recadrée est nécessaire.

## Règles éditoriales et droits

- Utiliser des photos fournies ou validées par CEEV Paris.
- Obtenir l'accord des personnes photographiées, particulièrement pour les portraits et les mineurs.
- Ne pas fabriquer de portraits de responsables réels avec l'IA.
- Ne pas attribuer une fonction à une personne sans confirmation de l'église.
- Ne pas publier de photo issue d'une URL Facebook temporaire comme source permanente.

## Ajouter une image

1. Déposer le fichier dans le dossier correspondant sous `public/images/`.
2. Référencer le chemin depuis la racine du site, par exemple `/images/vie-eglise/culte-dominical.webp`.
3. Utiliser le composant :

```vue
<ChurchImage
  src="/images/vie-eglise/culte-dominical.webp"
  alt="La communauté réunie pendant un culte à CEEV Paris"
  ratio="4/3"
/>
```

4. Vérifier le rendu sur mobile et ordinateur, puis lancer `npm run generate` avant le déploiement SSG.

## Contrôle avant publication

- [ ] Fichier présent dans `public/images/`
- [ ] Texte alternatif descriptif
- [ ] Accord de publication obtenu
- [ ] Poids optimisé
- [ ] Recadrage vérifié sur mobile
- [ ] Aucun visage ou événement mal identifié
