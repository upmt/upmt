# Playbook de tests E2E de non-régression (µPMT)

Ce document complète les 3 approches automatisées (`node tests/run-all.mjs`) avec un protocole E2E navigateur couvrant **`example`** (léger) et **`STH-2S`** (lourd : 9 interviews, 737 catégories).

**Critère de validation global** : **0 erreur dans la console JavaScript** sur l'ensemble du parcours.

---

## 1. Navigation globale & Non-régression cœur (`example`)
- [ ] Ouvrir le menu hamburger : vérifier l'ordre exact :
  1. `Home`
  2. `Project editor` (`/interviews/:projectId`)
  3. `Sequence alignment`, `Transition graph`, `Diachronic × Synchronic matrix`, `Synchronic organizer`, `Synchronic graph`, `Synchronic Models`, `Specific Synchronic Categories`, `Descriptems`
  4. `Global diachronic`, `Episode analysis`
  5. `Project editor (legacy)` (`/project/:projectId`) en toute fin.
- [ ] Vérifier l'absence de `Synchronic SVG (Beta)` et `Interviews (V1)`.
- [ ] Ouvrir `Project editor (legacy)` (`#/project/example`) : confirmer l'affichage et le fonctionnement identiques à `dev` (0 erreur console).

## 2. Project editor — Interviews & Barre latérale (`example` + `STH-2S`)
- [ ] Cliquer sur `Project editor` : redirection directe vers la 1re interview.
- [ ] **Réordonnancement Drag & Drop** : glisser `Interview 2` au-dessus d'`Interview 1` → **Undo** → **Redo** → **Undo**.
- [ ] **Menu `⋮` d'interview** :
  - *Edit interview metadata* : vérifier qu'il n'y a que `Interview name`, `Participant`, `Date` (ni couleur ni *Active in generic model*), modifier + **Undo**.
  - *Add / Edit note...* : ajouter une note sur `Interview 2` → apparition de la bulle `mdi-chat` à côté du nom → clic direct sur la bulle sans changer d'interview active → **Undo**.
  - *Delete interview* : confirmer la suppression d'`Interview 1` → redirection vers `Interview 2`, diminution propre des compteurs génériques (0 orphelin) → **Undo** en 1 clic restaurant tout.
- [ ] **Bouton `+ Add interview`** : ouvrir *New interview*, vérifier la mise en évidence du bouton `Open text file`, charger un fichier `.txt` ou coller du texte, créer `Interview 3`, vérifier l'ouverture automatique + **Undo**.
- [ ] **Barre d'outils de l'interview** :
  - Vérifier l'absence d'`Expand all` et `Collapse all`.
  - Vérifier la présence du sélecteur `UML / Historic` dans la barre d'interview (et son absence dans la barre de l'éditeur synchronique en bas) ; basculer `UML ↔ Historic` avec et sans éditeur synchronique ouvert.
  - Vérifier l'absence des 2 boutons haut-gauche dans la barre de transcription.

## 3. Modèle diachronique générique (Sidebar `example` + `STH-2S`)
- [ ] Vérifier l'absence de pinceau sur `Model`, et la présence du pinceau `SynchronicColorPicker` en fin de ligne au survol des catégories.
- [ ] Changer une couleur + **Undo**.
- [ ] Cliquer sur la 1re pastille (*Moments in current interview*) → surbrillance du moment.
- [ ] Cliquer sur la 2e pastille (*Occurrences by interview*) → clic sur `Interview 2` → ouverture effective d'`Interview 2`.

## 4. Hiérarchie synchronique générique (`example` + `STH-2S`)
- [ ] Pinceau `SynchronicColorPicker` au survol → changement de couleur synchronisé dans la sidebar et les mini-graphes SVG + **Undo**.
- [ ] 1re pastille : **un seul lien** par occurrence → centre sur le moment (sans allumer toute la boîte du moment), surligne uniquement la catégorie spécifique dans le mini-graphe SVG, et ouvre + focalise le graphe complet en bas.
- [ ] Vérifier que la racine du graphe synchronique complet est neutre (blanche/grise, **jamais bleue**).
- [ ] Menu `⋮` : vérifier `Rename...` (+ **Undo**), `Delete...` récursif (fenêtre d'avertissement affichant catégories génériques, instances spécifiques, descriptèmes et moments, puis suppression de toute la descendance + **Undo** en 1 clic), et la liste compacte `DESCRIPTEMS (N)` **sans infobulle redondante**.

## 5. Nouvelles vues d'analyse (`example` + `STH-2S`)
- [ ] **Sequence alignment** : pivot + règle `Δt`, interviews avec pivot triées en tête, mini-graphes SVG sans barre, pastille unique surlignant les moments, fermeture des mini-arbres uniforme.
- [ ] **Transition graph** : enchaînements, compteurs, filtrage, inspection.
- [ ] **Diachronic × Synchronic matrix** : zoom/dézoom fluide, repli hiérarchique avec résumé des sous-éléments masqués.
- [ ] **Synchronic organizer** : audit d'incohérences, bascule UML/Historic, réorganisation + **Undo / Redo**.
