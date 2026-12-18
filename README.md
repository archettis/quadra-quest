# Quadra Quest

Application web pour apprendre les équations du second degré de façon ludique (théorie et pratique), pensée pour un élève de 4e secondaire, option sciences (Wallonie), et utilisée surtout sur smartphone. Principe façon Duolingo, thème gamer, avec un capybara qui évolue.

**En ligne** : https://archettis.github.io/quadra-quest/ (GitHub Pages, page non indexée)

## Contenu

- 8 mondes (du Camp de base au Labo infecté) : théorie interactive, leçons, boss à 3 vies, entraînement, révision, mode chrono.
- Notation Δ (discriminant) ou ρ (réalisant), au choix dans l'application.
- Correction avec « erreur probable » (signes, solution manquante, Δ négatif).
- Points, niveaux, séries avec boucliers, objectif quotidien, succès.
- Capybara unique qui évolue (4 stades liés aux boss), garde-robe achetée avec des diamants, Capydex d'anecdotes vérifiées.
- Direction visuelle « Onsen » (bains chauds japonais).
- Aucun compte, aucun serveur : la progression reste dans le navigateur (clé `quadraquest.v2`), avec un code de sauvegarde à copier pour la transférer.
- Installable comme une application (manifeste, service worker, icônes) ; fonctionne hors ligne après la première visite.

## Organisation du dépôt

| Chemin | Rôle |
|---|---|
| `src/` | Sources : `head.html` (HTML, CSS), `pure.js` (mathématiques : générateurs d'exercices, mondes, vérification des réponses), `theory.js` (pages de théorie), `capy.js` (capybara en SVG, accessoires, Capydex), `ui.js` (écrans, progression, récompenses, démarrage) |
| `tools/build.js` | Assemble les morceaux de `src/` en `index.html` |
| `index.html` | **Fichier généré**, servi par GitHub Pages. Ne pas le modifier à la main |
| `manifest.webmanifest`, `sw.js`, `icon-*.png`, `robots.txt` | Installation comme application, hors ligne, icônes |
| `tests/math.test.js` | 3000 tirages par type d'exercice : réponses cohérentes, aucune valeur invalide |
| `tests/flow.py` | Parcours rapide dans Chrome headless, échoue sur toute erreur JavaScript |
| `design/storyboard/` | Générateur du storyboard des 12 écrans (validé avant le développement) |

## Travailler sur le projet

```
node tools/build.js        # regénère index.html
node tests/math.test.js    # exercices
python3 tests/flow.py      # parcours (playwright + Chrome)
```

Après `build.js`, ajouter et pousser `index.html` avec les sources : GitHub Pages republie tout seul en une à deux minutes. Pour forcer les téléphones à recharger, changer le nom du cache dans `sw.js` (`quadraquest-v1`).

## Choix à garder en tête

- **Un seul fichier HTML, sans framework** : simple à héberger et à relire. Les mathématiques sont isolées entre `// PURE-START` et `// PURE-END` pour être testables sous Node.
- **Pas de vrais personnages de jeux vidéo** (droits d'auteur) : le compagnon est un capybara original.
- **Hébergement** : GitHub Pages plutôt que l'artéfact Claude, dont la page affiche un bandeau de connexion qui coupe le bas de l'écran sur téléphone.
- **Polices** : Google Fonts (Dela Gothic One, Atkinson Hyperlegible, STIX Two Text), avec polices de secours.
- **Progression locale** : liée à l'adresse et au navigateur ; changer d'adresse ou de téléphone la remet à zéro, sauf avec le code de sauvegarde.

## Fonctions de jeu

- Boss = prédateurs réels du capybara (un par bassin) avec coffre surprise ; événement du jour (XP ×2) ; réactions aux séries.
- Jeux : Défi chrono, Survie, Chasse à l'erreur (`hunt`).
- Capybara : accessoires, trophées de boss, bains décoratifs.
- Profil : statistiques de la semaine, point faible, rappel quotidien (fichier agenda .ics) ; récap hebdomadaire.

## À faire

- Cours de référence : notation et présentation intégrées (voir `docs/methode-cours.md`). Les 12 mondes couvrent maintenant tout le plan du cours (compléter le carré, somme et produit, factorisation, fractions, bicarrées).
- Pages 6 et 12 du cours éventuellement manquantes : à vérifier.
- Vérifier le rendu réel sur le téléphone (polices, plein écran, installation).
