# Multiverse Breach · Terminer une série et se repérer sur le terrain

État du 15 décembre 2026 sur la branche `gameplay-continuation`. Les taux mesurent la couverture des fonctions indiquées sur le catalogue de test. Une sauvegarde peut présenter moins de quartiers, de dossiers ou d’offres selon les contenus activés et les personnages débloqués.

## Ce qui atteint 100 %

| Fonction contrôlée | Avant | Vérification actuelle |
| --- | ---: | ---: |
| Familles d’objectifs de la Cité dans « À terminer » | 2/6 · 33,33 % | 6/6 · 100 % |
| Ensemble des familles d’objectifs du Journal | 8/12 · 66,67 % | 12/12 · 100 % |
| Donneurs avec au moins deux dossiers | 14/16 · 87,50 % | 16/16 · 100 % |
| Donneurs originaux avec une suite liée au premier dossier | 12/14 · 85,71 % | 14/14 · 100 % |
| Habitants du Nexus avec trois dossiers chacun | 8/12 · 66,67 % | 12/12 · 100 % |
| Trajets de chrono praticables sans traverser un obstacle fixe | 0/1 058 en ligne droite | 1 058/1 058 · 100 % |
| Missions tactiques de la campagne originale avec « Avancer et viser » | 0/4 | 4/4 · 100 % |
| Variantes d’Extinction avec guidage de la directive | 3/4 · 75 % | 4/4 · 100 % |
| Retours à l’abri sur la grille d’essai du FPS | 2 634/5 258 en ligne droite · 50,10 % | 5 258/5 258 · 100 % |
| Circuits avec repère de course lié à l’objectif | — | 531/531 · 100 % |
| Circuits avec relance par aspiration réussie en simulation | — | 531/531 · 100 % |
| Boosters avec estimation de la dernière carte hors personnage | — | 530/530 · 100 % |
| Boosters avec vérification du dernier personnage garanti sous Compas | — | 530/530 · 100 % |
| Panneaux du Nexus parcourus à la manette simulée | — | 6/6 · 100 % |

Le tiret indique une mesure sans valeur initiale comparable. Les deux mesures en ligne droite servent de référence géométrique. Un trajet qui rencontre un obstacle peut déjà être parcouru à la main. Ces taux ne mesurent ni la difficulté ni les chances de gagner.

## Journal et Cité-Mosaïque

Dans **Journal de la Trace → Cité** ou **Modes → À terminer**, choisir la piste à suivre. Le Journal trie les fractions avant arrondi et départage les égalités par le nombre de validations restantes. Pour les dossiers et les lanternes, il compare la progression de la série à celle de la tâche individuelle. L’intitulé précise quelle mesure est affichée.

- Aux panoramas et relais s’ajoutent le chrono, le dossier d’habitant, la lettre de Mirelle et la lanterne. Le déplacement passe par les portails. À l’arrivée, la disponibilité est vérifiée à nouveau. Une piste suspendue demande une reprise explicite.
- Le chrono se lance au relais. À pied, suivre les marques dorées jusqu’à la porte puis les marques vert menthe jusqu’à l’autre borne. Les virages sont partagés par la boussole, la carte et le sol. Le calcul contourne le décor fixe, sans prédire les mouvements des habitants.
- Six dossiers bilingues rejoignent le catalogue pour Ixo-9, Brokk, Loom, Marrow, Elyra et Oryn. Chacun propose deux issues. Le catalogue passe de 38 à 44 dossiers, dont 18 premiers dossiers et 26 suites. Les dossiers avec marche passent de 6 à 12, ceux avec livraison de 8 à 12. Ces catégories peuvent se recouper.
- Le moteur vérifie 140 parcours avec décisions et rechargement, contre 116 précédemment. Les tests ciblent aussi les 44 dossiers suspendus, les 529 possibilités de dernier chrono et les 1 911 identités placées tour à tour en dernière position dans un index de lanternes. Ces essais de sélection ne jouent pas chaque aventure.
- Dans Chromium, les huit anciennes destinations et cinq scénarios de Cité passent. Les sauvegardes d’essai passent de 3/4 à 4/4 pour la transmission de l’Ancre et la lettre de Mirelle, et de 4/5 à 5/5 pour les chronos. Une lanterne en cours et une autre suspendue couvrent le choix de l’atelier. Pour les nouvelles histoires, douze contrôles portent sur l’offre et le prérequis en français et en anglais. Trois vérifient aussi la reprise, la décision et le début du trajet.

## Terrain et commandes

**Tactique.** Dans les missions 8802, 8805, 8808 et 8811, planifier l’arrivée sur une case pour voir les points d’action et les effets attendus. « Avancer et viser » déplace le personnage et prépare la cible. Confirmer ensuite l’action offensive. Sur la Passerelle du Nexus, les 175 prévisions directes sur 63 destinations correspondent au moteur. Les trois actions directes sont vérifiées dans les deux camps. Les actions scriptées et la visée indirecte sur case vide restent hors de cette mesure.

**Extinction.** En Chasse, suivre les virages vers le noyau, se tourner vers lui à 12 m ou moins et utiliser **T** ou **Marquer**. Le marquage dure 240 pas de simulation. Les tests couvrent 7 314 couples départ et noyau, dont 2 176 chemins en plusieurs segments. Pour la zone qui se referme, la grille de contrôle a un pas de 0,5 m. Un échantillon distinct vérifie 1 269 déplacements avec la physique du jeu. Deux parties automatisées de Chasse aboutissent à la victoire en 714 pas chacune.

**Kart.** Les repères indiquent le concurrent à battre, l’écart à la cadence ou le prochain objet sur la route. Le catalogue comprend 526 podiums, un duel, deux limites de temps, une collecte de fragments et une fermeture de portails. Dans le sillage d’un adversaire, dépasser 120 en vitesse pendant 0,4 s, puis relâcher et réappuyer sur **ACC** dans les 1,25 s. La relance apporte jusqu’à 42 unités de vitesse et au moins 0,9 s de turbo. Freinage, tête-à-queue, pause et remise en piste annulent la préparation. L’essai des 531 courses vérifie le déclenchement de la relance. Les six contrôles dans Chromium couvrent les rendus 2D et 3D.

**Nexus.** Utiliser la croix ou le stick gauche, **A** pour choisir, **B** pour revenir et **X** pour le Journal. **LB/RB** changent d’illustration ou d’onglet, le stick droit fait défiler. Les quatre essais Chromium couvrent les six panneaux, les quatre onglets, les huit modes, les trois illustrations du titre et les trois réglages d’affichage. Le retour au neutre limite les doubles entrées. La réduction des animations est prise en compte. La validation sur manette physique reste à faire.

## Portail et personnalisation

Le dossier estime la probabilité de recevoir au moins une fois la carte suivie dans les cinq cartes de l’offre. Les garanties, les poids, le Compas et les cartes éligibles sont pris en compte. La sélection temporaire accompagne la comparaison puis le résultat du tirage. Les probabilités de tirage du jeu restent identiques.

L’audit parcourt 25 773 entrées, chevauchements entre boosters inclus. Huit cas de petite taille comparent le calcul à toutes les séquences possibles. Dans Chromium, une sauvegarde d’essai des Gardiens du Nom passe de 18/19 cartes (94,74 %) à 19/19 (100 %) et de 7/8 droits de tenue (87,50 %) à 8/8 (100 %). Le solde baisse d’un crédit et d’aucun fragment. Ce résultat dépend de la sauvegarde préparée et ne garantit aucune carte ordinaire sur un tirage futur. Les droits de tenue restent distincts des sprites disponibles.

## Reproduire les contrôles

Les suites se recoupent. Leurs nombres ne s’additionnent pas.

| Suite ou périmètre | Réussite |
| --- | ---: |
| `npm run test:ui-immersion` | 725/725 |
| `npm run test:kart` | 179/179 |
| `npm run test:polish` | 94/94 |
| `npm run test:boosters` | 53/53 |
| `npm run test:custom` | 49/49 |
| Histoires et parcours des habitants | 224/224 |
| Atlas, déplacements, lanternes et Journal | 70/70 |
| Tactique et prévisions | 44/44 |
| Extinction, puis contrôles du HUD | 140/140 et 21/21 |

Les parcours Chromium utilisent les scripts `browserTraceCity.py`, `browserTraceObjectives.py`, `browserMosaicCharacterMissions.py`, `browserTacticsArrival.py`, `browserExtinctionHunt.py`, `kart/browserKartObjectives.py`, `browserBoosterCardOdds.py` et `browserNexusGamepad.py` sous `scripts/`. Ils couvrent des profils de 320 à 1 440 px avec des sauvegardes ou scènes préparées. Le contrôle local utilise Vite avec `copyPublicDir: false` et sert les médias depuis `public/` pour éviter de dupliquer le catalogue. L’empaquetage intégral des médias reste à vérifier.
