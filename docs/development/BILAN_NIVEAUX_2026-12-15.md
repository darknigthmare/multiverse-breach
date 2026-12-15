# Multiverse Breach · Niveaux et règles de terrain

État du 15 décembre 2026, branche `gameplay-continuation`. Les pourcentages portent sur les fonctions et le catalogue indiqués. Les épreuves réussies par un joueur dépendent de sa sauvegarde.

## Contrôles de couverture

| Mesure | Réussite | Taux |
| --- | ---: | ---: |
| Variantes FPS offrant le choix entre deux terrains | 4/4 | 100 % |
| États des quatre nouvelles cartes avec portes | 16/16 | 100 % |
| Interrupteurs actionnés dans Chromium | 8/8 | 100 % |
| Victoires avec le pilote guidé, deux exécutions par nouvelle carte | 8/8 | 100 % |
| Circuits jouables en Rallye, direction assistée | 531/531 | 100 % |
| Branches franchies en simulation à 60 Hz | 2 124/2 124 | 100 % |
| Quartiers d’univers avec un tracé individuel des obstacles | 525/525 | 100 % |
| Quartiers avec traversée dans les deux sens, centres inclus | 529/529 | 100 % |
| Parcours de cinq anneaux avec série parfaite et rechargement en simulation | 1 058/1 058 | 100 % |
| Anciens trajets de chrono praticables avec le nouveau décor | 1 058/1 058 | 100 % |
| Panoramas accessibles avec le raccourci fermé | 1 587/1 587 | 100 % |
| Missions de campagne avec les nouvelles règles du terrain | 12/12 | 100 % |
| Départs reliés à leurs sites tactiques sur terrain libre | 159/159 | 100 % |
| Arènes de Mêlée avec descente volontaire | 20/20 | 100 % |
| Univers avec zones d’impulsion en Combat | 525/525 | 100 % |

## Extinction

Le choix de terrain fait passer le catalogue de **4 à 8 cartes**. Les quatre cartes classiques restent sélectionnées par défaut. Les nouvelles variantes ont chacune deux commandes. Une ouverture modifie les collisions, le trajet jusqu’à l’objectif, le plan et la circulation durant les vagues suivantes.

| Mode | Terrain | Décision |
| --- | --- | --- |
| Extraction | Écluses jumelles | Rejoindre les balises ou relier les deux rives. |
| Dernier signal | Relais en chicane | Dégager la coursive est ou contourner par le nord vers la traverse ouest. |
| Infestation | Roseraie des brumes | Ouvrir la serre ou couper autour du bassin est. |
| Chasse | Anneau du Champion | Libérer la vue au centre ou faire communiquer la couronne et la piste extérieure. |

Les tests distinguent quatre états par nouvelle carte et deux ordres d’ouverture, en plus des cartes classiques. Les contrôles comparent 36 570 couples départ et noyau pour la Chasse. La grille de retour à l’abri couvre 26 022 trajets, dont 11 114 en ligne droite dégagée. Une autre série vérifie 6 293 replis avec le moteur de déplacement. Les positions de départ en navigateur sont préparées pour éprouver les commandes.

Les essais de partie complète utilisent `scripts/browserExtinctionRosterDirectives.py --doors --replays 2` dans la scène de test. Le premier pilote allait droit vers le prochain objectif et a perdu les quatre parties face aux cloisons. Il consulte désormais les virages du calculateur d’itinéraire et se déplace avec les commandes du jeu. Les graines sont conservées. La scène prépare les personnages disponibles. Le pilote ne modifie ni les positions, ni les points de vie, ni les objectifs. Les deux exécutions par carte produisent des traces identiques. Les essais de victoire et les essais d’ouverture des deux portes sont distincts.

| Carte | Graine | Pas à la victoire |
| --- | ---: | ---: |
| Écluses jumelles | 3394499045 | 2 473 |
| Relais en chicane | 3989578005 | 2 929 |
| Roseraie des brumes | 1623969026 | 3 600 |
| Anneau du Champion | 2620627473 | 898 |

## Kart

Le **Rallye des failles** est une nouvelle épreuve solo sur les 531 circuits existants. On rencontre deux bifurcations par tour, une dans chaque moitié du circuit. La voie turquoise donne un saut avec turbo. La voie dorée conserve l’adhérence pendant 1,65 s. Rester sur le terre-plein rayé freine le kart. La glace et la boue influencent la réception. Les repères sont partagés entre la piste 2D, la route 3D et les commandes. Les sprites des pilotes et des karts restent séparés du tracé.

Franchir quatre voies différentes demande de changer de côté d’un tour à l’autre. La validation exige un passage vers l’avant sur le bon segment. Le bilan du Rallye reste séparé de la carrière et des records du contre-la-montre. La simulation complète utilise la trajectoire assistée avec des commandes gauche et droite. La conduite libre reste à vérifier circuit par circuit.

## Cité-Mosaïque

Les 525 quartiers d’univers utilisent **six familles de rues**. Les univers originaux reçoivent des thèmes adaptés. Le nom interne stabilise la disposition des îlots au chargement et au changement de langue. Les voies du haut se séparent autour de quatre îlots. Deux nouveaux bâtiments encadrent les quais du sud. Le contrôle compte 525 empreintes d’obstacles distinctes issues de ces familles. Le contrôle vérifie le dégagement des points de mission, du fret et des lanternes. Les identifiants de sauvegarde sont conservés.

Les quatre quartiers centraux ont chacun un itinéraire écrit à la main. L’Atrium accueille la Boucle des sources, les Archives le parcours Entre les rayons, la Forge la Ligne des presses et la Galerie l’Orbite basse. La **Traversée** est accessible depuis la boussole, le plan et le Journal. L’ordre inverse a son propre record. Le personnage rejoint le premier anneau, puis attend une commande. À chaque anneau, la marge pour atteindre le suivant dépend de la distance. Une arrivée à temps augmente la vitesse. Une arrivée tardive remet la série à zéro et relance l’élan.

Le plan suspend le temps. Les flèches, le toucher au sol et le choix du prochain anneau sur le plan permettent de progresser. Une interruption ne donne aucune validation. Le meilleur temps et la meilleure série sont conservés indépendamment, même s’ils proviennent de deux tentatives différentes. Dans **Journal → Cité**, une traversée terminée compte pour un sens. Quatre enchaînements consécutifs donnent une série parfaite. L’option **À terminer** privilégie l’autre sens d’une paire entamée et vérifie la disponibilité à l’arrivée.

## Douze missions originales

| Mission | Mode | Interaction |
| ---: | --- | --- |
| 8801 | RPG | Choisir une des trois balises à usage unique. L’Écho vivant copie les bonus. |
| 8802 | Tactique | Tenir trois preuves ensemble, avec des échos pour les équipes réduites. |
| 8803 | Mêlée | Rejoindre les deux cristaux pour protéger l’Ancre. |
| 8804 | RPG | Choisir trois preuves parmi quatre. Chaque extraction accélère le tour adverse. |
| 8805 | Tactique | Fermer les fausses portes en tenant compte du déplacement du soin. |
| 8806 | Mêlée | Attendre les vagues qui libèrent les deux souvenirs du Seuil. |
| 8807 | RPG | Rester sur une des quatre bornes pendant 90 pas de simulation après l’impact. |
| 8808 | Tactique | Escorter le convoi par deux relais offrant chacun deux voies. |
| 8809 | RPG | Choisir l’issue qui amortit 40, 60 ou 80 % du prochain impact selon le coût affiché. |
| 8810 | Mêlée | Prendre les deux lignes des balcons de Veyr pour renforcer le contrôle. |
| 8811 | Tactique | Activer quatre consoles qui ouvrent les passages ou changent un danger en soin. |
| 8812 | Mêlée | Atteindre six verrous pendant les transformations de la Brèche pour charger le spécial. |

En RPG, les choix apparaissent lors du ciblage d’une action simple ou secondaire. En Tactique, la prévision tient compte de la case d’arrivée. En Mêlée, les tremplins sont associés au sol et **Bas + Saut** permet de traverser une plateforme fine. Les contrôles de victoire tactique incluent une escouade adverse d’essai. L’équilibrage de chaque composition de campagne reste à éprouver en partie complète.

## Combat

Quatre tracés de sol répartissent 2 032 plaques dans les 525 univers. Les chevrons indiquent la direction à maintenir en sautant pour changer de côté. Les deux coins offrent une sortie. Maintenir **Bas** pendant la descente accélère la réception. Les essais couvrent les deux camps, les quatre tracés et les deux bords, avec 16 sorties de coin. Les essais d’interface utilisent un clavier, le tactile et une manette simulée dans le Nexus.

## Vérification

La suite `npm run test:level-design` couvre les sept modes et passe 112 tests sur 112. Les autres suites incluent `npm run test:kart`, `npm run test:audit-combat` et les contrôles des quartiers, des dossiers, de la topologie et des prévisions. Des tests se recoupent.

Les parcours Chromium sont dans les scripts `browserMosaicFlow.py`, `browserTraceCity.py`, `browserExtinctionPassages.py --doors`, `kart/browserKartRally.py`, `browserRpgNexusTerrain.py`, `browserTacticsCampaign.py`, `browserMeleeCampaignPlatforms.py` et `browserFighterArena.py`, sous `scripts/`. Certaines scènes utilisent des positions, sauvegardes ou équipes préparées. La vérification locale compile directement avec Vite et lit les médias dans `public/`. Les vérifications de production et l’empaquetage complet des médias restent distincts.
