# Charte graphique — CEEV Paris

**Version :** 1.0 — base de travail  
**Projet :** site institutionnel CEEV Paris  
**Référence :** prototype HTML validé pour la phase de conception  
**Statut :** palette issue du prototype ; validation finale du logo et des couleurs à effectuer avec l'église.

---

## 1. Identité et positionnement

CEEV Paris doit être présentée comme une communauté chrétienne accueillante, vivante et structurée. L'identité numérique associe une présence institutionnelle rassurante à une atmosphère humaine et spirituelle.

### Valeurs visuelles
- **Foi :** sobriété, clarté et profondeur.
- **Communion :** chaleur, proximité et photographie humaine.
- **Transmission :** hiérarchie éditoriale claire et contenus faciles à lire.
- **Accueil :** navigation simple, appels à l'action explicites et informations pratiques visibles.

### Ton de communication
Chaleureux, respectueux, positif, accessible et jamais agressivement commercial. Employer un français clair. Ne publier que des informations institutionnelles validées.

## 2. Palette chromatique

Les valeurs ci-dessous reprennent la palette déjà employée dans le prototype. Elles constituent la base de travail du projet et ne doivent pas être présentées comme une extraction colorimétrique certifiée du fichier logo.

| Rôle | Nom | HEX | Utilisation |
|---|---|---:|---|
| Primaire | Bleu institutionnel | `#142D4E` | identité, navigation, titres, boutons |
| Secondaire | Bleu moyen | `#234D78` | liens, états interactifs, éléments secondaires |
| Accent | Or | `#D8A84E` | détails, repères, accents et éléments décoratifs |
| Accent clair | Or clair | `#F1C978` | accent sur fond sombre, sur-titres |
| Profond | Bleu nuit | `#0C2038` | footer et grandes surfaces sombres |
| Texte | Encre | `#182536` | texte principal sur fond clair |
| Texte secondaire | Gris bleuté | `#657487` | descriptions et métadonnées |
| Fond | Blanc cassé | `#F7F8FA` | fond général |
| Surface | Blanc | `#FFFFFF` | cartes et surfaces |
| Bordure | Gris clair | `#E7EBF0` | séparateurs et contours |

### Proportions recommandées
- 60 à 70 % : surfaces blanches ou blanc cassé.
- 20 à 30 % : bleu institutionnel et bleu nuit.
- 5 à 10 % : or et or clair.

L'or est une couleur d'accent : éviter les grands aplats dorés et les longs paragraphes dans cette couleur.

### Contraste
- Sur bleu foncé : texte blanc ou blanc cassé.
- Sur blanc : texte encre ou bleu institutionnel.
- Ne jamais utiliser l'or clair pour un long texte sur blanc.
- Les liens doivent être identifiables autrement que par la couleur seule.
- Vérifier les contrastes WCAG AA (4,5:1 pour le texte courant, 3:1 pour le grand texte et les composants).

## 3. Typographie

**Famille principale : Inter**, avec fallback sans-serif.

| Élément | Graisse | Taille indicative desktop |
|---|---|---:|
| H1 | 700–800 | 48–64 px |
| H2 | 700 | 36–44 px |
| H3 | 600–700 | 22–28 px |
| Intro / chapô | 400–500 | 18–20 px |
| Texte courant | 400 | 16–18 px |
| Navigation | 600 | 14–16 px |
| Légende | 400–500 | 12–14 px |

Sur mobile, réduire progressivement les titres avec `clamp()`. Favoriser des lignes de texte de 60 à 75 caractères pour le confort de lecture.

## 4. Logo et signature

- Utiliser le fichier officiel fourni par CEEV Paris dès qu'il est disponible dans `public/images/`.
- Respecter les proportions, les couleurs et la zone de protection du logo.
- Ne pas étirer, incliner, recolorer ou recréer le logo.
- Prévoir une version claire et une version sombre uniquement si elles sont fournies ou validées.
- Ne pas substituer durablement le logo par du texte stylisé.
- Le favicon doit provenir d'un élément officiel du logo, avec validation.

**À fournir/valider :** logo vectoriel SVG ou PDF, PNG transparent haute définition, éventuelle variante monochrome.

## 5. Photographie et iconographie

### Photographies
Privilégier des photos authentiques de la communauté : célébrations, louange, enseignements, rencontres et moments de fraternité. Favoriser une lumière naturelle, des expressions spontanées et une diversité de cadrages.

- Ne pas utiliser de photos de personnes présentées comme responsables sans autorisation.
- Ne pas attribuer de noms ou de fonctions à des personnes non confirmées.
- Éviter les banques d'images qui donnent une représentation trompeuse de la communauté.
- Prévoir des textes alternatifs descriptifs et utiles.

### Icônes
Utiliser Lucide de manière cohérente : traits simples, épaisseur régulière, tailles homogènes. Les icônes accompagnent les libellés et ne remplacent pas les textes essentiels.

## 6. Formes, grilles et composants

### Mise en page
- Conteneur principal : largeur maximale indicative de 1 200 à 1 280 px.
- Grille responsive de 12 colonnes sur grand écran.
- Espacement vertical généreux entre les sections.
- Alternance maîtrisée entre surfaces claires et sections bleu profond.
- Rayons de cartes : 16 à 22 px.
- Boutons : arrondis, hauteur confortable, libellé explicite.
- Ombres légères ; éviter les effets excessifs et le glassmorphism décoratif.

### Boutons
- **Primaire :** fond bleu institutionnel, texte blanc.
- **Secondaire :** fond blanc, texte bleu, bordure légère.
- **Accent :** or réservé à des actions secondaires ou à un accent ponctuel ; vérifier le contraste du texte.
- États obligatoires : hover, focus visible, active, disabled.

### Cartes
Fond blanc, bordure discrète, rayon cohérent, titre clairement hiérarchisé et description concise. Les cartes ne doivent pas toutes être présentées comme des boutons si elles ne sont pas interactives.

## 7. Architecture éditoriale du site

Pages et sections de référence :
1. **Accueil** — proposition d'accueil, présentation et accès rapides.
2. **Notre église** — identité, histoire, vision et mission, uniquement sur la base d'informations confirmées.
3. **Leadership** — responsables et portraits après validation officielle.
4. **Enseignements** — contenus, prédications et ressources disponibles.
5. **Vie de l'église** — événements, activités et moments communautaires.
6. **Nous visiter / Contact** — adresse, horaires, accès et moyens de contact validés.

Le site complète les réseaux sociaux : il centralise les informations durables, présente l'église et facilite la prise de contact. Les publications et actualités peuvent renvoyer vers les canaux sociaux officiels.

## 8. Responsive et accessibilité

- Approche mobile-first.
- Navigation utilisable au clavier et sur écran tactile.
- Cibles tactiles d'environ 44 × 44 px minimum.
- Focus clavier toujours visible.
- Structure sémantique : un H1 principal, titres ordonnés, landmarks et boutons/liens explicites.
- Respect de `prefers-reduced-motion`.
- Images optimisées, dimensions explicites et chargement différé hors premier écran.
- Ne pas transmettre une information uniquement par une couleur ou une icône.

## 9. Réseaux sociaux et supports imprimés

Conserver la palette, la typographie et les règles du logo. Les visuels sociaux doivent rester lisibles sur mobile : titre court, contraste fort, logo dégagé et hiérarchie simple. Pour les affiches, prévoir une version haute définition et vérifier les marges de sécurité avant impression.

Les formats et gabarits définitifs seront définis après réception des besoins de communication de l'église.

## 10. Tokens CSS de référence

```css
:root {
  --ceev-primary: #142D4E;
  --ceev-secondary: #234D78;
  --ceev-accent: #D8A84E;
  --ceev-accent-light: #F1C978;
  --ceev-navy: #0C2038;

  --ceev-text: #182536;
  --ceev-muted: #657487;
  --ceev-background: #F7F8FA;
  --ceev-surface: #FFFFFF;
  --ceev-border: #E7EBF0;

  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;

  --radius-card: 1.25rem;
  --radius-control: 999px;
  --shadow-card: 0 18px 50px rgb(20 45 78 / 10%);

  --container-width: 80rem;
}
```

## 11. Éléments à valider avant publication

- [ ] Correspondance exacte des couleurs avec le logo officiel.
- [ ] Logo haute définition et variantes autorisées.
- [ ] Dénomination complète et présentation institutionnelle.
- [ ] Histoire, vision, mission et éventuelle appartenance au réseau CEEV.
- [ ] Noms, fonctions et portraits des responsables locaux.
- [ ] Adresse, horaires de culte et modalités d'accueil.
- [ ] Coordonnées publiques et liens sociaux officiels.
- [ ] Autorisations d'utilisation des photographies et témoignages.

---

**Principe directeur :** toute décision graphique doit renforcer la lisibilité, l'accueil et la cohérence de CEEV Paris. En cas de doute, privilégier la simplicité, le contraste et l'authenticité.
