# Gameplay et interfaces du 14 décembre 2026

## Ce que mesure chaque 100 %

Mesures sur le catalogue accessible, avec les extensions visibles. La colonne « Avant » concerne uniquement la fonction indiquée. Un tiret indique qu’aucune mesure comparable n’a été retenue.

| Fonction vérifiée | Avant | Après | Périmètre |
| --- | ---: | ---: | --- |
| Circuits de kart avec deux paires de voies | 530/531 · 99,81 % | **531/531 · 100 %** | Le Huit de Suture du Nexus a reçu sa seconde paire. |
| Enchaînements accessibles depuis la grille | — | **1 062/1 062 · 100 %** | Turbo et bouclier, en simulation avec conduite assistée. |
| Objectifs de course réussis avec le pilote de test | 4/6 · 66,67 % | **6/6 · 100 %** | Six épreuves de référence, dont le rituel des portails. |
| Centres de cases accessibles à 320 × 640 | 50/59 · 84,75 % | **59/59 · 100 %** | Passerelle du Nexus, panneau de prévision ouvert. |
| Orientations de garde préparables avant de se déplacer | 0/8 | **8/8 · 100 %** | Comparaison de la prévision avec les dégâts ensuite calculés. |
| Protecteurs sélectionnables lors d’une menace RPG | 1/2 · 50 % | **2/2 · 100 %** | Trio de test avec deux alliés admissibles. |
| Panoramas ciblables par l’Atlas depuis l’Atrium | 3/1 587 · 0,19 % | **1 587/1 587 · 100 %** | 529 quartiers, trois points de vue chacun, 15 types de terrain. |
| Guidage continu dans Extinction | — | **23/23 · 100 %** | 11 destinations fixes et 12 approches de tremplins dans quatre variantes. |
| Pistes de recrutement du Journal | — | **1 911/1 911 · 100 %** | 1 906 vers le Portail et cinq vers la campagne. |
| Offres avec jauge de collection individuelle | 0/530 | **530/530 · 100 %** | 524 thématiques, cinq permanentes originales et une mixte après six étapes. |
| Éléments de style essayables avant validation | 0/7 | **7/7 · 100 %** | HUD, bannière, titre, portail, entrée, K.O. et victoire. |
| Présentations équipées en campagne | — | **18/18 · 100 %** | Trois événements dans trois modes, avec et sans animations réduites. |

Une série complète d’illustrations, une chance de tirage et une collection individuelle obéissent à trois calculs différents. Les chiffres ci-dessus ne permettent pas d’estimer un pourcentage global de finition artistique ou de fidélité du jeu.

## En jeu

- **Journal et Portail.** Le filtre « Une recrue » porte sur les personnages indispensables à la collection choisie. Le dossier distingue la probabilité du premier tirage de personnage et celle des tirages libres. Le tri privilégie les plus proches de la fin selon la fraction exacte. Une carte déjà possédée compte une seule fois. Le reçu affiche la progression et le coût net après les échos. Consulter un dossier ne déclenche aucun achat.
- **Ancre.** Essayer un style, revenir au choix précédent ou appliquer les changements. Le soutien reste indépendant. Masquer un univers suspend les styles concernés. Avec les animations réduites, l’image reste fixe pendant la durée normale de présentation.
- **RPG.** Faire défiler les protecteurs disponibles. Le trait discontinu annonce la liaison. Confirmer pour dépenser 35 ATB avec le personnage sélectionné. Le trait devient continu. La protection du premier impact passe de 40 % à 65 % à partir de 80 ATB adverses, avec dix points supplémentaires pour un univers partagé.
- **Tactique.** Choisir la case d’arrivée, orienter la garde et examiner les trois cases de front avant de confirmer. Retour arrière retire la préparation lorsque le terrain a le focus. Une garde adverse peut interrompre le trajet.
- **Kart.** Suivre les repères lumineux des voies en vue 2D ou 3D. Prendre deux voies de même couleur dans l’ordre au cours d’un tour ajoute 0,6 seconde de turbo ou porte le bouclier et l’adhérence à quatre secondes. Le rituel enregistre le sceau dès l’entrée dans le portail. En contre-la-montre, un poteau de chronométrage qui masque le kart en caméra suiveuse s’efface temporairement. La ligne de passage reste visible au sol.
- **Cité.** Rechercher un panorama dans l’Atlas et suivre la boussole jusqu’aux portails indiqués. Reprendre la main interrompt la marche guidée. Il faut faire un pas à portée et en vue du panorama pour valider la découverte.
- **Extinction.** Les chevrons au sol, le radar et le plan suivent le même itinéraire. Le guidage tient compte des obstacles fixes. Le joueur garde la responsabilité des sauts, des interactions et de l’évitement des dangers mobiles.

## Vérification reproductible

Les essais de navigateur emploient des profils locaux temporaires. Les résultats d’ouverture varient selon le tirage. Le banc de campagne utilise les véritables moteurs et prépare le K.O. et le résultat de victoire pour observer le rendu. Le contrôle vérifie les pixels, le cadrage, les proportions et l’opacité des parents du sprite. Il ne valide pas trois campagnes jouées de bout en bout.

| Contrôle | Points d’entrée |
| --- | --- |
| Journal, apparence et boosters | `scripts/traceProgress.test.mjs`, `scripts/anchorWorkshop.test.mjs`, `npm run test:boosters`, `npm run test:custom`, `npm run test:cosmetics` |
| Moteurs et interfaces | `scripts/rpgAtbAssist.test.mjs`, `scripts/tacticsForecast.test.mjs`, `scripts/tacticsVerticalityUi.test.mjs`, `scripts/kart/kartRoute.test.mjs`, `scripts/kart/kartRenderer3D.test.mjs`, `scripts/mosaicCityAtlas.test.mjs`, `scripts/extinctionArenaRoutes.test.mjs`, `npm run test:ui-immersion` |
| Parcours depuis le titre | `scripts/browserTraceRecruitment.py`, `scripts/browserAnchorWorkshop.py`, `scripts/browserBoosterProgress.py` |
| Parcours et rendus ciblés | `scripts/browserAnchorCampaign.py`, `scripts/browserRpgCover.py`, `scripts/browserMosaicAtlas.py`, `scripts/browserExtinctionPassages.py`, `scripts/browserExtinctionTraversal.py` |

Lancer les tests Node ciblés avec `node --test --test-concurrency=1` suivi des chemins choisis. Pour les parcours Playwright, servir le jeu et ses médias, puis préciser l’adresse avec `--url`. Le rendu de campagne utilise l’entrée Vite `scripts/fixtures/anchor-campaign.html`. La compilation Vite directe de ce bilan réutilise les médias du dépôt et ne couvre pas le précontrôle complet de `npm run build`.
