# Les six modes d’un quartier

[Ouvrir l’atlas interactif](terrains.html) · [Trajets à pied dans les arènes](terrasses/approches.md) · [Quartiers et modèles FPS](terrasses/arenes.md) · [Déplacements en FPS](terrasses/visee.md) · [Jouer aux Veilleurs](veilleurs.html) · [Ouvrir le garage](garage.html) · [Jouer dans le souterrain du Nexus](interieurs.html?world=Nexus%20de%20Convergence&depths=1) · [Guide de la Cité](CITE.md) · [Retour à la bible](index.html)

Tape le nom d’un univers, d’une borne ou d’un terrain. Les flèches parcourent les résultats. Compare le départ du kart, les accès sous la passerelle, les obstacles du FPS et les enchaînements du RPG. Les liens en bas de page ouvrent directement le quartier, son annexe ou son comptoir. Conserve les fichiers HTML ensemble après décompression.

Les six vues de l’atlas sont extraites du moteur. En Combat, repère les sauts courts et longs depuis chaque plaque. En Mêlée, examine les bornes sur leurs plateformes. La vue tactique trie les surfaces par hauteur et permet d’isoler chaque calque. Le plan du FPS se lit de gauche à droite. Les deux bornes du RPG peuvent être essayées ici sans dépenser de tour en jeu. Les plans sont des schémas de jeu. Le tracé par segments, les symboles et les couleurs de lecture simplifient le rendu.

| Couverture du catalogue complet | Précédemment | Maintenant | Gain |
|---|---:|---:|---:|
| Circuits d’univers dédiés | 100 · 19,05 % | 525/525 · 100 % | 425 |
| Résonance en FPS | 107 · 20,38 % | 525/525 · 100 % | 418 |
| Plateaux tactiques dédiés | 41 · 7,81 % | 525/525 · 100 % | 484 |
| Expéditions avec bornes dans le simulateur RPG | Sélecteur absent | 525/525 · 100 % | 525 |
| Univers avec bornes RPG dans les deux registres initiaux | 239 · 45,52 % | 525/525 · 100 % | 286 |
| Univers avec mission RPG à bornes, Les Veilleurs inclus | 239 · 45,52 % | 525/525 · 100 % | 286 |
| Univers avec plaques en Combat | 21 · 4 % | 525/525 · 100 % | 504 |
| Univers avec règle locale en Mêlée libre | 21 · 4 % | 525/525 · 100 % | 504 |
| Pilotes avec modèle personnel | 448 · 23,43 % | 1 912/1 912 · 100 % | 1 464 |
| Annexes avec descente, gardien et tenue locale | 0 | 525/525 · 100 % | 525 |

Le jeu utilise les mondes installés et visibles du profil. Les chiffres indiquent la présence et le fonctionnement d’une mécanique. Les déclinaisons de la Cité utilisent ses relevés, les noms de ses deux relais, son climat et son itinéraire. Ce travail laisse ouverte la revue artistique de chaque adaptation et la difficulté de chaque rencontre.

## RPG

Ouvre **Combat personnalisé → RPG → CPU → Arène**. Dans **Expédition RPG · quartier**, cherche un lieu, puis choisis son univers parmi ceux des personnages disponibles. La première option conserve le stage de départ. Le menu annonce les trois effets, la pression adverse éventuelle et le bonus de liaison. Le mode à deux joueurs garde ses règles.

Lorsque tu prépares une attaque simple ou secondaire, choisis une borne avant de valider la cible. Une commande annulée laisse la borne intacte. Chaque borne peut servir une fois. La deuxième borne met fin au circuit et débloque la liaison si tu as suivi la flèche. Retarder les adversaires agit sur les jauges des ennemis sans action engagée. Un bouclier réduit le prochain impact et bloque le choix d’une autre borne jusqu’à cet impact.

**Exemple jouable** · Dans [Liaison des hangars](terrains.html?world=Halo), la Rampe d’extraction apporte 21 points de spécial à l’équipe et avance la jauge adverse de 15. Le Pont de relève donne 20 ATB et, joué juste après la rampe, réduit le prochain impact de 63 %. Le Parvis du hangar Pélican permet de récupérer 14 % des PV. En pratique, choisis en fonction des jauges et du nombre de blessures.

Le simulateur teste six couples ordonnés par univers, dont trois avec bonus. Les positions et l’ordre des bornes viennent des deux relais et de la deuxième promenade. Les cinq balises de traversée déterminent l’orientation et les valeurs des effets. Neuf familles d’épreuves répartissent vitesse, soin, recharge, pression et bouclier.

**Campagne** · Le relevé de `OC_CAMPAIGN_MISSIONS` et de `getExpandedStages()` donne 669 missions à bornes réparties dans 525 univers en incluant les 286 Sutures facultatives. Les quatre rencontres scénarisées du Nexus et les 23 plans originaux gardent leurs propres règles. Les tutoriels, scènes protégées et épreuves pacifiques restent à part. La campagne parallèle des Veilleurs reste indépendante de ce relevé. Le simulateur n’ajoute aucune récompense de campagne.

## Cité · Une seconde entrée par univers

Ouvre **Annexe et souterrain** sur la carte locale ou utilise **Souterrains à terminer** dans la boussole. Suis le repère jusqu’à la deuxième promenade, puis interagis devant l’entrée. La visite est indépendante du parcours de rue, de la première salle et des achats au comptoir.

| Étape | Action | Décision |
|---|---|---|
| Annexe | Flèches, ZQSD, WASD ou toucher une case voisine | Active l’une des trois bornes avec E, puis ouvre l’escalier vert avec E. |
| Souterrain | T pour attendre, E pour agir | Les hachures rouges coûtent 2 PV à l’entrée. Les points dorés indiquent le prochain tir. La borne dorée ajoute un bonus. L’autre borne libre offre un détour. |
| Caveau | E pour frapper, G pour parer, F pour percer | La parade absorbe 6 dégâts et renvoie 2 sur un choc de 5 ou plus. La percée coûte 3 points d’énergie et interrompt le coup annoncé. |
| Victoire | Valider et équiper | Le meilleur nombre de tours reste enregistré. Reviens dans cette annexe pour remettre ou retirer la tenue. |

Une frappe et une parade rendent chacune un point d’énergie, jusqu’à cinq. Sous la moitié des PV, le gardien renforce une attaque sur deux. Les 525 rencontres combinent neuf séquences de coups, une phase de départ, 17 à 22 PV, le décor et les couleurs du lieu. Onze coupes d’équipement reçoivent chacune les matériaux de leur quartier. Ces tenues habillent l’éclaireur dans les salles, les comptoirs et les descentes. Ses accessoires restent équipables séparément. Le compteur des costumes fixes des héros reste inchangé.

**Contrôles** · P met en pause, Retour arrière annule un tour et R recommence. La perte de focus met la partie en pause. Le jeu vérifie la position du joueur et rejoue la série de coups avant d’enregistrer le score et la tenue. L’[entraînement de la bible](interieurs.html?world=Neon%20Requiem&depths=1) utilise les mêmes règles et conserve ses résultats uniquement pendant la session de la page.

**Vérifications** · Les 1 050 grilles diffèrent. Les 525 entrées restent accessibles à pied avec et sans raccourcis dans les essais sans passants. Les six choix de bornes de chaque monde ont conduit à 3 150 victoires du solveur. Un parcours par quartier a également été joué dans la bible sous Chromium. Les essais dans la Cité ont couvert Halo, Neon Requiem, Mythos Primordia et Final Fantasy VIII, au clavier ou au toucher.

## Kart

### Les neuf balcons

[Prendre le départ](tournee.html) · [Guide des commandes et des timbres](terrasses/balcons.md) · [Index et tours de référence](terrasses/timbres.zip)

Dans le jeu, entre par **Cité → Terminal → Quartier** ou par le **Brevet de précision** de la grille du kart. Dans la Bible, choisis un quartier dans **Escale** puis suis **Les neuf balcons**. Tu peux aussi passer par **Carrosseries → Prendre le départ**. Les trois couleurs, le casque, le paquetage et l’outil voyagent avec le pilote. L’outil reste au râtelier pendant la course. Le bouton **Stand** met la conduite sur pause. **Retour** annule les changements. **Appliquer sur la grille** lance une nouvelle préparation.

Le même circuit sert aux trois vues. Les bâtiments sont optionnels, les neuf portes restent en place. Chaque tour de 45 secondes au maximum comporte trois passages à gauche, trois au centre et trois à droite. Les 525 temps du courrier ont été rejoués dans la version autonome avec un DOM simulé, soit 552 911 pas à 60 Hz. Les 1 575 timbres sont atteignables avec les commandes ordinaires. Le ZIP contient 525 démonstrations supplémentaires qui le vérifient. Une relecture seule ne donne pas de timbre.

Le fichier `tournee.html` contient le code, les plans et les modèles nécessaires au pilotage. Conserve les autres pages à côté pour accéder aux ateliers. La Bible garde ses propres temps sur cet appareil dans la limite des autorisations de stockage du navigateur. Pour échanger un tour entre le jeu et la Bible, utilise **Exporter le record** puis **Ouvrir un défi** sur le même circuit.

Pour régénérer la page, lance `node scripts/bibleCite/balconyBook.mjs`. L’option `--check` vérifie la copie du dépôt. Le scénario Chromium se lance séparément avec `python3 scripts/bibleCite/checkBalcony.py --out captures`. Il vérifie le passage au stand, les commandes tactiles, le chargement d’un défi et le maintien du record dans quatre formats d’écran.

### Atelier des carrosseries

[Choisir un véhicule](carrosseries.html) · [81 modèles 3D réunis en ZIP](terrasses/flotte.zip) · [Exemple complet pour Néris](terrasses/neris.zip)

![Le bathyscaphe de Néris en tenue de traversée, feux de freinage allumés sous huit angles](terrasses/neris.png)

Dans [Carrosseries](carrosseries.html?driver=neris_vale&suit=cross&sky=dusk&pose=6), glisse sur le véhicule ou utilise les flèches pour examiner 48 orientations. Les miniatures montrent les huit directions de la planche. Choisis l’une des deux tenues et l’une des neuf manœuvres, puis règle la peinture de la coque, des filets et des détails. Le lien du patron envoie le pilote et sa manœuvre vers l’atelier des retouches. Un code de retouche valide peut aussi être donné dans le lien, par exemple [la tenue 12-04-3](carrosseries.html?driver=neris_vale&suit=cross&sky=night&pose=5&angle=6&rig=12-04-3).

* **Vue choisie** donne un PNG transparent à 512 px. **8 angles** fournit le calque affiché en cases de 256 ou 384 px.
* **Calques et 3D** livre 20 fichiers. Pour chaque manœuvre, superpose les cinq lignes indiquées par `index.json` dans la même colonne. La coque et les feux se répartissent devant et derrière les mains. Une couche de lumière invisible depuis la caméra peut rester transparente. Les cartes de matière sont des projections de la coque. La normale est exprimée dans le repère de la caméra et la profondeur est codée de −3 à +3 m. Les canaux rouge, vert et bleu de la carte ORM donnent l’occlusion, la rugosité et le métal.
* **Modèle 3D** donne le châssis avec sa peinture et l’état des feux choisi. **81 GLB d’origine** exporte tous les modèles avec leurs peintures d’origine. La flotte contient 797 groupes de géométrie, 172 288 triangles et 320 roues ou galets. Chaque modèle roulant a une animation de roulement à 1 m/s. Le disque en suspension en est dépourvu.
* Dans l’éditeur 3D, un mètre correspond à douze unités de course. L’axe Y monte, l’avant pointe vers −Z. Attache le pilote 2D à `pilotSeat`. Les pivots de direction tournent autour de Y. Chaque roue tourne autour de son axe X local. Les trois variantes de feux sont accessibles via `KHR_materials_variants`. Un lecteur sans cette extension affiche l’état de départ du GLB.

La page se reconstruit séparément avec `node scripts/bibleCite/coachBook.mjs`. Ajoute `--check` pour comparer la version produite et la page du dépôt. Pour reproduire la vérification des téléchargements en navigateur avec Chromium et Playwright, utilise `python3 scripts/bibleCite/checkCoach.py`.

### Carrosseries et feux

Dans **Système → Affichage et interface → Qualité graphique**, active **Carrosseries et feux des 81 pilotes originaux** avant le départ. Ce choix se mémorise sur l’appareil. Il est indépendant des quartiers. Ce réglage conserve le châssis sélectionné, la tenue, la livrée et les performances de la voiture. Les six tracés historiques peuvent recevoir ces pilotes. Les exercices courts de l’école gardent leur rendu de référence.

* Sur les 30 familles, le siège suit la hauteur du cockpit. Le disque de Mirelle conserve sa garde au sol. Les sabres de Rei passent sous les feux. La cloche et le bathyscaphe gardent l’hélice au centre.
* Les deux feux passent du rouge de position à l’orange vif au freinage et au bleu pendant le turbo. Le frein l’emporte si les deux se chevauchent.
* En vue rétro, une petite correction de cap oriente le châssis de 9°. La glisse ouvre progressivement l’angle jusqu’à 36°. Un tête-à-queue garde les huit vues entières.
* Active **Éclairage avancé** avec la météo, la brume et les reflets pour observer l’envers du véhicule sur chaussée mouillée. Le mouvement réduit fige les jets et coupe la pluie et les particules. Les reflets de route disparaissent avec les précipitations.

[Quatre avant/après et quatre autres vues en action](terrasses/kart.md)

| Contrôle sur les créations originales | Résultat |
| --- | ---: |
| Insignes de carrosserie distincts | 81/81 · 100 % |
| Châssis avec dégagement vérifié autour des roues | 81/81 · 100 % |
| Orientations des planches, pilote et tôles séparés | 648/648 · 100 % |
| Inclinaisons intermédiaires de la caméra de course | 648/648 · 100 % |

Pour les 1 296 vues de contrôle à 192 px, chaque silhouette conserve au moins neuf pixels de marge, le centre de la visière reste dégagé et chaque feu de position vu de dos couvre au moins 38 pixels. Ces mesures portent sur le cadrage et la visibilité. Elles ne constituent pas une validation artistique de chaque combinaison.

### Les neuf façades de la Traverse

Dans **Système → Affichage et interface → Qualité graphique**, coche **Quartiers en bord de piste** avant de lancer une course. Ce réglage est actif par défaut et fonctionne en vue rétro et en 3D. Les six pistes historiques et les leçons courtes de l’école conservent leurs décors d’origine. La géométrie des 525 circuits d’univers reste la même pour les roues, les collisions et les chronomètres.

Pars de la grille de Thalassa Mnémique. À gauche, la voile du premier secteur précède le phare à galerie. Les prismes et la passerelle aux fanaux permettent de reconnaître les changements de direction. De retour en ville, parcours les neuf adresses dans [la Traverse](promenades.html?world=Thalassa%20Mn%C3%A9mique&traverse=1). Les balcons ambrés sont ceux du trajet aller. Les balcons bleus indiquent les trois autres arrêts du retour.

| Ce qu’on peut vérifier | Couverture |
| --- | --- |
| Les neuf façades dans leur ordre de livraison | 525 circuits sur 525 |
| Bâtiments dessinés à l’échelle du châssis, 12 unités par mètre | 4 725 sur 4 725 |
| Points d’observation en vue rétro | 120 par tour, 63 000 au total |
| Familles de toiture et de silhouette | 26, réutilisées selon les quartiers |
| Circuits maritimes avec pilotis | 36 sur 36 |

Les positions sont calculées sur le bord extérieur en tenant compte des lots orientés et des accès aux ouvrages. La marge de 32 unités commence à la limite du ruban de course. Les adresses successives sont espacées d’au moins 110 unités sur l’axe, y compris de part et d’autre de la grille. En 3D, les fondations suivent la surface triangulée et les baies utilisent les cartes de matière du quartier. Les ombres et le reflet sur l’eau dépendent des options d’éclairage.

En vue rétro, les planches perdent progressivement leur lumière de jour au crépuscule. **Brume et rayons** commande le ciel et **Reflets et eau** les images inversées des maisons et de la végétation côtière. La chaussée masque l’eau jusque sous les ponts. Les dalles, les rives et les plantations avancent avec la route. Le réglage de mouvement réduit fige les rides de l’eau.

Pour reprendre les formes séparément, ouvre [l’atelier des toits](vigies.html?world=Thalassa%20Mn%C3%A9mique&roof=2) ou télécharge [le phare de Thalassa](terrasses/phare.zip). Les relevés du premier atelier donnent les positions dans les rues de la Cité. Les positions en course proviennent de `circuitBlocks` dans `src/game/kart/kartQuarterPlan.js`.

### Circuits et garage

Le garage propose 525 circuits d’univers aux trajectoires distinctes, plus les 6 pistes historiques du Nexus. Les 525 identifiants d’univers, les objectifs déjà acquis, les 39 parcours pacifiques et les restrictions de distribution sont conservés. Le compteur « Circuits de la Cité » rassemble les 425 anciennes pistes d’essai, projetées depuis les véritables quartiers de la Cité. Parmi les 100 circuits déjà dédiés, 14 partageaient un autre tracé. Ces 14 ont reçu de nouveaux points de passage dessinés individuellement. Les 86 autres circuits sont inchangés.

**Pour jouer** — ouvrir Kart, choisir le pilote, choisir « Circuits de la Cité » dans la section « 3. CIRCUIT » et chercher un monde, un quartier ou un relais en français ou en anglais, avec ou sans accents. Chaque carte indique la ligne de départ par une flèche et les deux fourches quand le profil de rallye est renseigné. La sélection reprend les noms des deux relais dans l’ordre du trajet et trois repères du quartier. Choisir la course à quatre pour valider un podium, le contre-la-montre pour le fantôme, ou le rallye pour les quatre voies. En rallye, maintenir une direction jusqu’à la ligne blanche puis alterner gauche et droite entre les tours.

**Exemples** — « Extrémité du pont » mène à « Dernier bus pour la Tamise » sur les quais de Westminster, avec huile puis pluie. « Mât du col » mène à « La fréquence muette de la base 31 », avec brume puis glace. La règle Écho récompense deux manœuvres identiques, la règle Relais l’alternance saut et appui.

**Méthode et limites** — 425 tracés dérivés de 2 125 coordonnées de traversée et de 850 relais nommés, avec 12 types de virage latéral et des exceptions locales. Les rues, les accès aux quais, les sorties des places et les profils climatiques guident la géométrie et les règles. Les 425 circuits réunissent 24 biomes, 27 profils climatiques, 65 couples ordonnés de surfaces et 1 275 repères principaux, dont 425 assemblages de volumes distincts. Les 525 géométries restent distinctes après arrondi des points sur une grille de 20 unités. Les circuits sont des adaptations stylisées conçues pour le kart. Ils ne reproduisent pas les rues à l’échelle. Les modèles exploitent les formes du moteur. Aucune certification de fidélité visuelle, aucune prétention de 425 créations dessinées à la main. Les 439 géométries modifiées utilisent un nouvel emplacement de fantôme IndexedDB (/road-2) sans effacer l’ancien. Les meilleurs temps de carrière restent associés aux identifiants existants.

**Vérifications** — contrôle de synchronisation des 425 plans avec `node scripts/kart/buildKartCityPlans.mjs --check`. Tests Node en deux lots avec les fichiers de `test:kart`, 174 tests de jeu et 27 tests de véhicules, soit 201 réussites. 531 courses testées avec la simulation, 2 124 départs individuels, 5 018 virages balisés, 1 593 tours chronométrés et 2 136 secteurs validés. Ligne de reconnaissance avec IA et podium sur l’ensemble du catalogue. Turbo et bouclier accessibles pour les deux choix de chaque piste. Rallyes guidés sur les 531 pistes et validation des quatre combinaisons initiales sur les 501 profils explicites. Compilation Vite limitée à la fixture race-lifecycle sans copie de publicDir. Chromium sur la fixture React du mode réel, clavier et tactile simulé, WebGL SwiftShader et 2D. Six rallyes terminés à 4/4 sans modifier la carrière, dont les parcours de Westminster en 390×844 et de la base 31 en 1120×760. Revue visuelle ciblée sur ces deux parcours. Oxlint ciblé et contrôle des espaces Git réussis.

**API de vérification** — importer `getKartUniverseTracks`, `getKartTrackCoverage` et `getKartUniverseTrackId` depuis `src/game/kart/kartTracks.js`. Résoudre `const t = getKartUniverseTracks()[getKartUniverseTrackId(universe)]`. Les compteurs incluent `authored`, `cityCircuits`, `distinctRoutes`, `prototypes`, `peaceful`, `fidelityVerified`. Chaque piste concernée expose `t.cityCircuit` avec `biome`, `climate`, `district`, `relayA`, `relayB`, `firstRelay`. Les trois noms sont des objets fr/en. Pour la carte, relier et fermer sans lissage les `t.waypoints` en x,y dans 960×540. Les repères principaux utilisent `t.environment.landmarks.filter(p => !p.decorative)` en x,z. Les éventuelles fourches de `t.rallyProfile` sont aux milieux des segments désignés par `segment`, la position de saut `jumpSide` vaut −1 pour la gauche et 1 pour la droite.

**Persistance en navigateur** — les 15 contrôles de browserKartTrialStorage.py ont réussi après correction du sélecteur du rival dans le test. Sous Chromium, un marqueur fictif représentant l’ancien emplacement survit à la création d’un nouveau fantôme sur Westminster, au rechargement et à son effacement. Contrôles supplémentaires sur les pistes du Nexus pour le fantôme rejoué en WebGL, le stockage refusé, le quota, les commandes en portrait et l’écart au rival. Seconde passe complète des six rallyes également verte. Les tests de navigateur accélèrent la simulation à 60 Hz dans la fixture. Ils ne mesurent pas les performances.

## Tactique

Dans **Combat personnalisé → Tactique → Arène**, filtre les terrains par univers ou lieu puis sélectionne le plateau. L’option **Automatique selon le stage** reprend l’univers de l’archive choisie. Les missions de campagne gardent leurs propres objectifs. Le plan du salon indique les départs possibles, les obstacles et les objectifs A/B. En combat, ouvre **Détail** pour voir les relais, leurs altitudes et les coupes du terrain. Les deux escaliers donnent accès à la passerelle. Les rampes mènent à la terrasse ou au gué du sud.

Les 41 univers déjà couverts gardent leurs identifiants. Les 484 nouveaux plateaux déclinent les rues, les cinq balises du parcours, la porte et les deux relais de chaque quartier de la Cité, dans 24 milieux. Les reliefs, abris, obstacles, lignes de vue et objectifs sont jouables sur les surfaces du moteur. Ce sont des adaptations calculées pour le jeu. Les silhouettes de quartier, les couleurs du ciel et les matériaux ne constituent pas une certification historique des lieux.

| Objectif | Nouveaux plateaux | Total des choix automatiques |
|---|---:|---:|
| Extraction | 68 | 73 |
| Fermeture des failles | 121 | 121 |
| Collecte | 67 | 78 |
| Sabotage | 149 | 156 |
| Contrôle | 79 | 92 |
| Escorte | 0 | 3 |
| Protection | 0 | 2 |
| Total | 484 | 525 |

- `node --test scripts/tacticsCityBattlefields.test.mjs` valide les choix automatiques et explicites, la géométrie distincte hors teintes et identifiants, le HUD et un premier déplacement dans EngineTactics sur les 525 plateaux. Pour les 484 nouveaux, il vérifie les déplacements depuis trois départs, les six adversaires dont trois gabarits de 2 × 2, les cinq emplacements d’objets et la victoire par les effets du moteur. Le test place les unités près des objectifs pour cette dernière vérification.
- `npm run test:audit-tactics` a passé 116 tests. Les contrôles Node ont utilisé Node 24.19.0.
- Dans Chromium sans fenêtre, une compilation locale de la fixture du salon avec le catalogue déverrouillé et les vrais composants de jeu a servi à la recherche, à la sélection, au lancement et à la lecture des détails. Méridien Creux en 1 440 × 1 000, Thalassa Mnémique en 420 × 900 et Westminster en 1 350 × 850. Aucun parcours intégral des 525 parties, aucune validation artistique exhaustive des décors.
- API pour le recueil. `src/game/tacticsBattlefields.js` expose `getUniverseTacticsBattlefield({universe,mode:'Tactics'},{allowDefault:true})`. La grille utilise `.surfaces[{id,x,y,z,layerId,shape,cornerZ,type}]`, `.heroSpawns/.monsterSpawns/.bossSpawns/.pickupSpawns`, `.worldBossSpawn`, `.obstacles`. Sur les 484 nouveaux, `.citySector.goals` et `.citySector.relays` désignent A puis B. `.scenario.fr` donne le conseil du salon et `.objectiveText[.objective].fr` indique les deux coordonnées.
- Une sonde Node complémentaire a joué chacun des 484 nouveaux plateaux depuis le déploiement jusqu’à la victoire. Elle a effectué 9 992 déplacements animés et le moteur a compté 19 479 tours. Un seul agent de test disposait de statistiques élevées, face à un adversaire local passif. Les verrous sont attaqués par le calcul d’attaque du moteur depuis une case voisine. Cet essai vérifie les trajets et la résolution de mission sans téléportation. Il ne mesure pas l’équilibrage.

## Extinction — 525 univers en Résonance

[Les quatre approches](terrasses/approches.md) relient la préparation au jeu. Le [registre des terrains](progression.html?map=arena) dessine les deux cercles, les passages, les trois tremplins et les obstacles pour chaque mission. Change le terrain avant de tracer ta route. Les couverts peuvent changer de place.

**Accès.** Depuis le Hub, ouvre Zone d’Extinction. Choisis Solo Extraction, Dernier Signal, Infestation ou Chasse au Champion, puis Résonance. Par défaut le terrain suit ta signature. Si tu as débloqué des résidents de plusieurs mondes, « Univers de la simulation » te permet de partir ailleurs. Il faut une signature débloquée du monde visité et un combattant autorisé. Les 22 mondes peuplés uniquement de personnages pacifiques accueillent ainsi un visiteur, par exemple l’Ancre. Les 101 personnages non combattants restent hors du sélecteur de combattant. L’accès suit les univers installés et visibles du profil.

**418 nouveaux quartiers.** Les 21 terrains de base et 86 Résonances déjà disponibles sont conservés. Les 418 autres reprennent les deux relais du plan local, le récit du premier panorama et la salle de la Cité. Les cinq îlots du quartier déterminent la forme des abris, les sorties de la place raccourcissent les murs et les accès au quai décalent la cloison. L’ordre est celui des deux relais locaux, y compris si le premier se trouve à l’est. La cloison centrale porte un plan lumineux du rez-de-chaussée. Il s’agit d’adaptations par règles des données de quartier, sur les quatre terrains du mode, avec des couvertures différentes et les objectifs d’origine.

**Jouer le raccourci.** Le tracé part vers le cercle 1. Dans « Directive · Commandes », épingle le 2 pour voir l’autre trajet, ou choisis « Objectif » pour reprendre la mission. Le premier cercle touché au sol fixe le bonus. Le briefing explique la condition et les deux bonus. Le HUD suit la progression, la vitesse, le délai ou le cap à tenir. La réussite enlève la cloison pour la partie, attribue le bonus une fois et rend le guidage à la mission si l’on suivait le raccourci. Les cercles conservent leurs effets de sol. Le raccourci reste facultatif et n’ajoute aucune monnaie.

| Épreuve | Mondes | Règle |
|---|---:|---|
| Écho retour | 59 | Revenir au premier cercle après avoir touché le second. |
| Dernier rempart | 28 | Tenir le second une seconde sans sortir. |
| Cargaison fragile | 46 | Faire le trajet à pied sans sauter ni emprunter A/B. |
| Courant de secours | 57 | Arriver avant la panne. La durée dépend des sorties de la place. |
| Veille silencieuse | 49 | S’immobiliser une demi-seconde sans tirer à l’arrivée. |
| Fenêtre de marée | 30 | Être dans le second cercle à marée basse. |
| Face-à-face | 61 | Regarder vers le cercle de départ depuis celui d’arrivée. |
| Plein élan | 37 | Atteindre 8 m/s au sol sur le deuxième cercle. |
| Prise de hauteur | 51 | Sauter après avoir touché le premier cercle et rejoindre le second au sol. |

**Mesures.** 525/525 mondes (107 auparavant), 2 100 combinaisons monde/variante couvertes. Dans chacune des quatre variantes, les 418 nouvelles géométries sont distinctes. Les tests Node vérifient les trajets depuis le départ aux objectifs fixes, aux deux passages et aux deux cercles, les sauts du circuit, les collisions et la visibilité de la cloison avant et après ouverture. Les 3 344 parcours (418 × 4 × 2) utilisent les points du guidage, les déplacements du moteur avec vitesse prescrite, les déclencheurs et les bonus réels. Ni combats complets ni certificat d’équilibrage. Tests supplémentaires sur les échecs, les reprises et la pause. La première vérification Chromium a relié les deux cercles dans les deux sens à Hill Valley avec l’Ancre en Extraction, avec pause pendant la défense et retour à l’objectif, via clavier et choix tactile.

**Pour l’atlas.** `createExtinctionResonance(getExtinctionArena(mode), universe)` dans `src/game/extinctionResonance.js` et `src/game/extinctionArena.js`. Modes `extraction`, `last_signal`, `infestation`, `hunt`. Objets `name`, `accent`, `obstacles` (x, y, w, h à partir du coin inférieur, hauteur réelle height, shutter si cloison), `gates` (wx, wy), `boostPads` (x, y, w, h), `circles` (wx, wy, radius, label, call, glyph, number), `link` facultatif (wall, benefit, reverseBenefit), `district` pour les 418 (mode, title, rule, room, story, blocks, exits, quays, plan). Textes localisés fr/en. Axes du terrain de −7,5 à 7,5 et −1,4 à 28, départ 0,0 vers les y croissants. Inverser y pour une carte nord en haut.

**Commandes rejouées** — 288 tests Node réussis sur le périmètre ci-dessous (inclut les tests de commandes et d’épreuves pacifiques). Chromium sur le banc `scripts/fixtures/city-extinction.html` de la version compilée après correction, avec lectures du briefing en 390 × 844 et 1 280 × 900 et parcours au clavier en 1 280 × 900. Le personnage, les entrées, la simulation et les contrôles de pause sont réels. Le banc prépare les possessions et ne sauvegarde rien.

```sh
node --test --test-concurrency=1 scripts/extinctionArenaRoutes.test.mjs scripts/extinctionFighterProfiles.test.mjs scripts/extinctionTiming.test.mjs scripts/extinctionPauseTiming.test.mjs scripts/extinctionContent.test.mjs scripts/extinctionFieldDirectives.test.mjs scripts/extinctionRelayOperation.test.mjs scripts/extinctionDistricts.test.mjs scripts/extinctionSignatures.test.mjs scripts/extinctionFieldEquipment.test.mjs scripts/extinctionSchematicView.test.mjs scripts/reauditExtinctionPerspective.test.mjs scripts/sceneKeyboardInput.test.mjs scripts/nonCombatTrial.test.mjs
python3 scripts/browserExtinctionDistricts.py --url http://127.0.0.1:4823 --executable /usr/bin/chromium
```

**Poursuites** — Une vérification supplémentaire s’ajoute à ces 288 tests. Les huit positions de la première vague sur les 2 100 terrains ont toutes permis à un poursuivant de rejoindre le départ à une unité près. Sur 16 800 approches, 3 338 ont commencé sans ligne de vue. Le contrôle utilise `advanceExtinctionPursuit` à vitesse constante contre une cible fixe, sans orbite ni tir. Les 2 100 listes de rectangles (position, taille et hauteur) sont distinctes, de même que les 418 motifs de salles inscrits sur les nouvelles cloisons.

```sh
node --test --test-name-pattern='all eight opening positions' scripts/extinctionDistricts.test.mjs
```

## Les Veilleurs et les ateliers du Nexus

### RPG · Deux sorties par quartier

Depuis **Missions → Campagne RPG · Les Veilleurs**, choisis un quartier disponible. La carte et les étapes viennent de sa promenade. Les neuf types d’incident de la Cité déterminent le rythme des vagues. Les lieux, le récit d’arrivée et l’archive changent avec le quartier. Cette campagne de secours suit l’éclaireur. Elle ne modifie ni les scènes des arcs d’origine ni les objectifs pacifiques.

- **Guider le convoi** donne une case de plus si tu pares au moment où la vague arrive.
- **Sauver les archives** demande une copie à chaque étape. Suis la liaison dorée ou répare pour récupérer une copie manquée.
- Les deux chemins ont chacun deux étapes de huit tours au maximum. Sur les deux premiers tours de chaque étape, choisis deux bornes différentes avec **1**, **2** ou **3**. La seconde borne dorée active la liaison du quartier. Le risque indiqué et les PV prévus pour chaque ordre incluent la borne sélectionnée.
- L’éclaireur part avec 28 PV et 20 points de spécial. La faille frappe à 100 points d’initiative. La fin de la première étape rend 6 PV et réinitialise la faille. **P** suspend le jeu. **Retour arrière** annule un tour. Les commandes sont également tactiles.

| Ordre | Déplacement | Effet de départ |
|---|---:|---|
| A · Avancer | 4 | +25 spécial |
| Z · Parer | 2 | Absorbe 9 dégâts et rend 20 spécial |
| E · Réparer | 0 | Rend 10 PV et 15 spécial. Deux tours de recharge |
| R · Percer | 8 | Protège de la vague pour 60 spécial |

**Sceller la route** fait rejouer les ordres par le moteur avant d’enregistrer le score. La première victoire sur chaque route rapporte un crédit valable dans ce quartier. Une nouvelle victoire peut améliorer le record. Le filtre **Crédit en boutique** retrouve les crédits disponibles. Chaque atelier propose deux modules de familles différentes, parmi Cœur, Bobine, Égide, Baume, Prisme et Ancre. Un seul module peut être porté à la fois dans toute cette campagne. Son effet reste réservé aux Veilleurs. Retouche la pièce pour la retirer.

L’[entraînement de la Bible](veilleurs.html?world=Neon%20Requiem) propose les deux routes dans chaque univers. Les résultats restent dans ce navigateur si le stockage local est autorisé. Ils sont indépendants du profil de jeu. Ajoute `&lang=en` au lien pour le texte anglais.

**Contrôles.** Le test de simulation termine 6 300 parcours sans équipement en variant l’ordre des bornes, la liaison et la branche. Il vérifie aussi 18 900 prévisions, les achats de 1 050 modules et les six effets. Chromium a terminé les 1 050 routes de l’entraînement. Les tests de reprise, déséquipement, achat et recharge concernent quatre formats, de 320 à 1 280 px de large. Dans le jeu, les essais depuis Missions couvrent Halo et Neon Requiem avec retour à la boutique après fermeture du panneau.

### Garage hors ligne

Dans le [garage de la Bible](garage.html), filtre par univers et saisis le nom d’un pilote, d’un kart ou d’une pièce. Choisis deux modèles et fais tourner les deux vues ensemble. Clique sur une miniature pour comparer les silhouettes au même angle. **Planche PNG** exporte une bande transparente de 1 024 × 128 px, sans le pilote. Les huit cases commencent à l’arrière puis passent par le côté droit. Le lien du circuit ouvre l’atlas sur le monde du pilote. Les fichiers de la Bible doivent rester dans le même dossier pour la navigation entre les pages.

### Combat — plaques de quartier et relais

**525 arènes sur 525 disposent de plaques actives (100 %, contre 21 sur 525, soit 4 %).** Les 21 arènes Nexus conservent leurs tracés et leurs bonus. Les 504 autres tirent leur configuration de la rue et de la salle du quartier. Cette mesure couvre les règles de sol jouables. Le dessin des décors et la fidélité visuelle demandent une évaluation distincte.

Dans le combat personnalisé, choisir **Combat → Arène**, puis un quartier parmi les univers des combattants disponibles. Les deux camps partagent les mêmes plaques. Le terrain reprend les cinq points de la rue dans sa frise, les murs centraux de la salle dans son emblème et la palette du lieu dans les lignes du sol. La longueur du trajet détermine l'écartement des plaques. Les dénivelés et la première section du chemin règlent l'impulsion, la vitesse et la tolérance de réception. Les deux côtés du terrain restent symétriques.

1. Partir du centre d'une plaque à lettre et sauter dans le sens des chevrons. Les plaques dorées des bords servent à sortir du coin. Un saut ordinaire reste possible entre les plaques.
2. Viser le repère avec l'anneau de réception. Maintenir bas avant le sommet pour freiner, ou laisser filer le saut. Une réception précise peut restaurer la garde ou remplir la jauge. La pause, onglet **Arène**, donne les deux montants et le schéma des départs.
3. Sur les 504 terrains de quartier, un premier gain ouvre un relais. Le numéro de l'équipe balise ses prochains départs possibles. Le HUD précise la consigne et le temps disponible. Après 5 ou 6 secondes de recharge, il reste 7 secondes pour **atterrir** selon la règle locale. Le relais ajoute 5 à 7 points de jauge dans la limite du maximum.
4. Une réception manquée laisse le décompte courir. Un autre bonus valide hors consigne ouvre une nouvelle paire. Un changement de combattant conserve le relais de l'équipe. La pause et le gel d'impact suspendent les délais. Une nouvelle manche remet les compteurs à zéro.

| Relais | Quartiers | Deuxième saut |
| --- | ---: | --- |
| Écho | 67 | Repartir de la même plaque |
| Couverture | 34 | Freiner avant le sommet |
| Délestage | 73 | Aller au bout du saut long |
| Transbordement | 55 | Partir d'une autre plaque |
| Pas feutrés | 62 | Repartir de la même plaque et freiner |
| Revers | 45 | Inverser le sens du saut |
| Sillage | 35 | Garder le sens du premier saut |
| Réplique | 70 | Répéter la longueur du premier saut |
| Contretemps | 63 | Alterner saut court et saut long |

L'adversaire automatique peut choisir le second saut et évite les réceptions couvertes par son rival. Les relais restent dans le duel et n'ajoutent aucun combat aux parcours pacifiques de la Cité.

**Vérifications.** Les 21 tests de `scripts/fighterArena.test.mjs` passent. Ils couvrent 2 437 plaques dont 1 050 sorties de coin, 1 728 directions de départ sur les plaques intérieures, 204 réceptions dans les 21 arènes initiales et 6 656 sur les 504 nouvelles. Les deux équipes ont également réalisé 1 008 relais complets en se déplaçant à pied entre les sauts face à un adversaire immobile. Le test Chromium `scripts/browserFighterDistricts.py` valide la sélection, la pause, la reprise et le gain réel de jauge sur Halo au clavier (français, 1 280 × 800) et Resident Evil en tactile simulé (anglais, 390 × 844). Ces deux essais utilisent le salon de test instrumenté, un rival immobile et des positions de départ imposées.

Pour reproduire les essais navigateur depuis la racine du dépôt, exécuter `node scripts/fixtures/buildDistrictLobby.mjs`, puis `python3 -m http.server 4826 --bind 127.0.0.1 --directory CHEMIN` en remplaçant `CHEMIN` par le répertoire temporaire affiché. Dans un second terminal avec Chromium et Playwright Python, lancer `python3 scripts/browserFighterDistricts.py`. Le même serveur permet d'exécuter `python3 scripts/browserSmashDistricts.py`. La compilation de test déverrouille le catalogue et expose les moteurs uniquement dans ce salon de vérification.

### Mêlée • Les deux bornes du quartier

Dans le combat personnalisé, choisis Mêlée, un quartier et la topologie automatique. Laisse les événements actifs. Sous les pieds des combattants, un trait plein signale une borne ouverte, des tirets une borne en attente. Le bandeau du bas affiche le lieu, la manœuvre demandée, la progression de chaque joueur local, le temps restant et le bonus. L'objectif de victoire reste affiché en haut.

| Couverture | Avant | Maintenant |
| --- | ---: | ---: |
| Univers avec règle locale en Mêlée libre | 21/525 · 4,00 % | 525/525 · 100 % |
| Quartiers additionnels avec deux bornes jouables | 0/504 | 504/504 · 100 % |

Les 21 royaumes d'origine gardent leurs propres cycles. Les 504 quartiers supplémentaires partagent neuf manœuvres, choisies selon le défi de leur intérieur dans la Cité. Leurs deux lieux, leur couleur et leur trajet proviennent du relevé du quartier. Les virages d'approche déplacent et resserrent les bornes. La longueur du trajet module le temps du cycle. À 1 040 × 460, les 504 couples de positions et largeurs sont distincts. Ces chiffres mesurent les règles de jeu. Le sol, les plateformes et les illustrations peuvent rester communs à plusieurs univers.

| Manœuvre | Quartiers | Action | Gain à intensité pleine |
| --- | ---: | --- | --- |
| Signal de fin | 73 | Occuper la borne dans les 1,5 dernières secondes | +16 spécial et recharge |
| Relais | 67 | Toucher A, B, A ou B, A, B | +24 spécial et vitesse |
| Défense | 34 | Garder sur la borne pendant 0,5 s | +12 spécial et garde |
| Duel | 70 | Tenir la borne sans adversaire pendant 0,8 s | +16 spécial et vitesse |
| Réception | 45 | Atterrir sur la borne après un saut | +14 spécial et garde |
| Ascension | 63 | Sauter depuis la borne | +12 spécial et vitesse |
| Livraison | 55 | Prendre le colis en garde et rejoindre l'autre borne | +20 spécial et garde |
| Course | 35 | Passer sur les deux bornes en courant | +18 spécial et vitesse |
| Infiltration | 62 | Rester accroupi sur la borne pendant 0,6 s | +14 spécial et recharge |

Chaque combattant peut gagner une fois par cycle. Les bonus ajoutent 28 points de garde, accélèrent le déplacement de 15 % pendant 2,5 s ou réduisent le délai de recharge de 90 trames. L'intensité légère divise par deux les points gagnés et les durées. Une pause fige le cycle. À la rotation, les défis à une borne changent de côté. En cas de transformation du terrain, les deux bornes suivent les nouveaux appuis.

Le même système accompagne 541 missions compatibles, dont 364 arcs personnels. Les 536 épreuves pacifiques conservent leurs propres conditions. La variante compétitive, la désactivation des événements et le choix manuel d'une topologie écartent les défis de quartier. L'[atlas des plateformes](plateformes.html) indique les bornes, le délai et la récompense pour chaque configuration concernée.

**Vérifications.** Un pilote de test a réussi les 504 défis depuis les points de départ, avec les commandes du moteur, en alternant J1 et J2 selon le quartier. Cette traversée a révélé un départ sous le sol dans une topologie de Caméra Café, désormais corrigé. Les tests vérifient également le gain de chaque camp, la limite par cycle, les changements de terrain et les positions de l'atlas. Dans Chromium, deux parties contrôlées ont validé le déclenchement du bonus et la pause sur Halo en français à 1 280 px et Alien: Covenant en anglais à 390 px. L'équilibrage en duel et la lisibilité des 525 arènes sur appareil réel restent à évaluer.

### Atelier Nexus — un kart par pilote

Les **1 912 pilotes sur 1 912** du catalogue ont désormais une carrosserie distincte, soit **100 %** contre 448 fiches personnelles auparavant (23,43 %). Cette mesure concerne le parc jouable en 2D et 3D, extensions comprises. Les conditions d’accès des extensions restent les mêmes.

Dans le garage avant la course, chercher un pilote, un univers ou un modèle, puis sélectionner sa fiche. Les chevrons font tourner le modèle par pas de 45°. Au clavier, une fois le focus sur les commandes de l’aperçu, utiliser les flèches gauche et droite. Le bouton + agrandit la vue. Si une livrée est équipée, on peut comparer avec la peinture d’origine sans modifier son équipement.

- **1 464 créations modulaires Nexus.** Les plans individuels associent huit familles de carrosseries, dix nez, dix paires de flancs, dix ensembles arrière et neuf configurations de roues. La géographie et le type de véhicule du quartier guident le châssis. Les équipements du pilote orientent le choix du nez, avec par exemple une optique de visée pour les instruments de précision. La route locale, le rôle et les attributs du pilote interviennent dans les autres choix. Les assemblages sont enregistrés par identifiant dans `kartWorkshopPlans.json` afin que l’arrivée d’un pilote ne change pas les précédents.
- **448 modèles historiques conservés.** 25 reçoivent un équipement arrière distinctif pour séparer des variantes auparavant identiques en géométrie ou en silhouette. Les 423 autres gardent leur forme.
- Le maillage 3D fournit les vues 2D à la demande. Les nouvelles vues sont mises en cache pendant la course. Le pilote reste un sprite indépendant. La livrée ne modifie ni la géométrie ni les règles de conduite.

**Contrôle.** Les corps sans roues et les maillages complets présentent chacun 1 912 géométries distinctes. Les 15 296 projections à 128 × 128 donnent 1 912 séries distinctes de huit silhouettes opaques, sans tenir compte de la couleur, des ombres ni des inscriptions. Vus sous un seul angle, certains profils restent proches ou identiques, avec 1 851 silhouettes différentes de dos et 1 895 de face. Ce taux de couverture ne mesure ni une validation artistique manuelle de chaque vue ni la livraison de 1 912 fichiers redessinés individuellement.

**Vérification en jeu.** Regina en français à 390 × 844 avec commandes tactiles et course 2D, puis Marcus en anglais à 1 300 × 900 au clavier et à la souris avec course WebGL. Les deux contrôles couvrent la recherche, les huit angles, le zoom et le départ. Les tests de données sont dans `scripts/kart/kartWorkshop.test.mjs`, le parcours navigateur dans `scripts/kart/browserKartWorkshop.py`. Les anciens fichiers PNG et GLB préexportés ne sont pas régénérés dans cette livraison. Le jeu utilise directement les nouvelles géométries. L’exporteur et le garage partagent la même projection, vérifiée sur trois modèles.

### Sutures · Missions d’univers

Dans **Missions → Missions d’univers · Sutures RPG**, cherche une destination. Le filtre **À terminer** masque les secteurs déjà stabilisés. La fiche du cœur indique la première borne en alerte, la période des ondes et la réaction de la faille. **Déployer l’équipe** utilise les conditions d’accès habituelles. Le secteur doit être installé, visible et autorisé. Chaque mission est facultative et possède un identifiant numérique permanent. Les Sutures ne relèvent pas les seuils de rang du Nexus.

**Première vague.** Trois éclats du Sans-Auteur menacent une archive locale. Sélectionne une attaque simple ou secondaire, la borne en alerte puis la cible. La commande confirmée allume la borne. Si elle est active à l’impact, l’équipe gagne 12 points de spécial. Les coups des éclats restent indépendants des ondes. L’intention affichée au-dessus du terrain annonce leur prochaine attaque. La pause, les invocations et le choix de cible en attente suspendent le compte à rebours.

**Deuxième vague.** Une liaison dorée en première vague retire au cœur le quart de ses PV maximaux, arrondi à l’entier inférieur. Si tu as raté la liaison, le cœur arrive intact. Les trois bornes se libèrent et tu peux en choisir deux nouvelles. Les deux ondes de cette vague commencent à la borne suivante. En mode automatique, l’équipe tente de lier les bornes. La victoire vient de la fermeture du cœur. Le récit de fin rappelle l’archive sauvée.

| Si une onde passe | Effet |
|---|---|
| Angle mort | Les alliés disponibles perdent 16 ATB |
| La digue de verre | Les failles réduisent les dégâts de 35 % pendant trois secondes |
| Extinction des feux | Les recharges en cours durent une seconde de plus |
| Charge perdue | Chaque allié perd 12 points de spécial |
| Crue noire | Les failles récupèrent 6 % de leurs PV |
| Balise fantôme | Les failles disponibles gagnent 24 ATB |
| La faille jumelle | La plus rapide des failles disponibles remplit son ATB |
| Le dernier palier | Les failles gagnent 35 points de spécial |
| Voie de dérive | L’allié disponible le plus avancé perd 32 ATB |

**Contrôles.** Le test du moteur déploie trois unités de référence dans chacune des 286 missions, confirme deux ordres, passe en mode automatique et attend le résultat. Les 286 ont donné une seule victoire par mission. Les tests séparés vérifient les neuf ondes, la pause et la seconde vague sans liaison. Sous Chromium, le menu Missions a lancé la bonne référence pour Halo en français à 1 280 × 860 et Resident Evil en anglais à 390 × 844. Un second banc ouvre cette référence dans GameCanvas avec l’équipe du Nexus. Les deux essais ont confirmé la liaison au toucher et remporté la bataille en automatique. Les ouvertures d’extension, les compositions d’équipe et les niveaux de difficulté ne sont pas tous couverts.

### Calques de décor et de créatures

Dans l’[atlas des terrains](terrains.html?world=Halo), la vue RPG donne accès au panorama et aux planches de chaque quartier. Les formes sont originales, calculées à partir des palettes, du paysage et du métier du quartier. Les cadrages utilisent les mêmes fonctions de dessin que le jeu.

| Fichier | Format | Placement |
|---|---|---|
| sky.png | 432 × 144, opaque | Aligner le bas du panorama sur l’horizon, derrière le sol et les acteurs. Recadrer sur les côtés en portrait. |
| hunt.png | 480 × 160, transparent | Trois métamorphoses de 160 × 160. Pivot à 80, 140 dans chaque case. |
| warden.png | 480 × 40, transparent | Trois phases de 160 × 40. Placer l’œil à 80, 20 dans chaque case. |
| shards.png | 512 × 128, transparent | Trois éclats puis le cœur, cases de 128 × 128. Appui à 64, 115. Uniquement dans les 286 Sutures. |

Les 525 panoramas ont des pixels distincts. Les 525 sentinelles partagent neuf familles de silhouettes. Les essais de l’atlas couvrent les deux langues, le changement de quartier et trois largeurs. Les contrôles de planche vérifient le contenu de chaque case et l’absence de pixels opaques sur le pourtour. Les motifs et les couleurs n’attestent pas une correspondance visuelle exacte à chaque univers.

Pour régénérer les 1 861 PNG avec leur index par univers, lancer les commandes suivantes depuis le dépôt. Le dernier parcours utilise les pages de test du serveur Vite local.

```sh
npm run bible:cite
npm run test:expeditions
python3 scripts/bibleCite/layers.py calques.zip
python3 scripts/bibleCite/terrains.py
python3 scripts/browserSutureMissions.py --url http://127.0.0.1:5173
```

### Sanctuaires des quartiers

[Affronter la sentinelle de Neon Requiem](interieurs.html?world=Neon%20Requiem&sanctum=1) · [Entrer par l’annexe de Halo](interieurs.html?world=Halo&depths=1)

Chaque caveau de la Cité ouvre désormais un sanctuaire. **525 sur 525, soit 100 %**, contre zéro avant cette édition. Rejoins la deuxième promenade, entre dans l’annexe, libère le caveau et valide la tenue. Sélectionne **Sanctuaire** à la victoire ou à ta prochaine visite de l’annexe. Ton ancien record ouvre directement ce choix. Le sanctuaire reste facultatif.

Dans **Atlas de la Cité → Parcourir les quartiers**, choisis **Sanctuaires ouverts à terminer** pour voir les caveaux libérés dont la sentinelle tient encore. Les combats interrompus apparaissent en tête. **Sanctuaires à reprendre** indique le tour mémorisé, y compris pendant une revanche. **Diadèmes gagnés** garde le meilleur score du quartier. Tu peux chercher le nom de la sentinelle. Le pourcentage couvre tous les intérieurs accessibles avec les extensions installées. Sur place, **Annexe et souterrain** mène à la porte.

Dans la Bible, **Sanctuaire · Essai libre** ouvre cette rencontre immédiatement. Les résultats d’entraînement disparaissent quand tu recharges la page. Cet accès libre est propre à l’entraînement. Les visites du jeu exigent un caveau libéré et la présence de l’éclaireur près de la porte du bon quartier.

1. **Bouclier.** Utilise les flèches, ZQSD, WASD ou touche une case voisine. Active deux des trois sceaux avec **E** sur leur case. Chaque sceau rend jusqu’à 3 PV. Après le premier, le sceau doré donne deux points d’énergie supplémentaires. Le sceau laissé libre détermine la première colonne de tir.
2. **Tir.** Rejoins une case de la colonne dorée et appuie sur **E** pour infliger 5 dégâts. Chaque impact déplace la cible suivant l’ordre des bornes du quartier. **F** dépense 2 points d’énergie, frappe pour 7 depuis n’importe quelle case et annule la riposte du tour.
3. **Dernière phase.** À 8 PV ou moins, la sentinelle vise aussi ta position à chaque attaque. Les cases hachurées et les flèches indiquent où le prochain coup infligera des dégâts. **G** bloque le coup et rend un point d’énergie si tu es visé. Tous les quatre tours, une accalmie laisse passer une action sans riposte.

L’éclaireur a 12 PV et 120 tours. **Retour arrière** annule un tour. **R** recommence. **P → Mémoriser et sortir** enregistre un point de reprise dans ce quartier. Les commandes sont rejouées au chargement pour reconstruire les positions, les PV et les tours annulables. Une victoire validée libère un diadème et garde le meilleur score. Il se porte avec les tenues et accessoires déjà gagnés. Rouvre le sanctuaire pour le retirer.

**Mesures.** Les 525 plans ont des obstacles distincts. Les neuf types de sentinelles partagent un œil central et portent chacun une paire d’outils dessinés pour le métier local. Les sceaux reprennent les lieux de la promenade. Les couleurs et les matériaux viennent de la salle et de sa guilde. Le diadème varie par forme et teinte. Ces chiffres comptent les quartiers jouables et leurs récompenses, sans compter ces diadèmes parmi les costumes fixes des héros.

Le test de simulation a terminé 6 300 rencontres sans subir de dégâts, avec les six ordres de sceaux, en autorisant puis en excluant la percée. Les 278 971 commandes ont donné des parcours de 13 à 100 tours. Le test vérifie les trois phases, 17 556 prévisions de déplacement, les 525 points de reprise et les 525 récompenses. Ces contrôles ne mesurent pas la difficulté pour un joueur humain.

```sh
node --test scripts/mosaicDescent.test.mjs scripts/mosaicSanctum.test.mjs
python3 scripts/bibleCite/sanctum.py --all
python3 scripts/browserMosaicWorlds.py --url http://127.0.0.1:5173/scripts/fixtures/city-extinction.html --world Halo --depths-only --profile both --output /tmp/sanctuaires
```

**Essais dans la Bible sous Chromium.** Les 525 sanctuaires ont été terminés en douze séries, avec validation de la récompense pour chacun. Les essais depuis la libération du caveau couvrent Neon Requiem au clavier en français à 1 280 × 800 et trois formats tactiles simulés, Halo en français à 390 × 844, Aliens en anglais à 320 × 620, Mythos Primordia en anglais à 844 × 390. Ils comprennent la pause, l’annulation du tour, la sortie au septième tour, la reprise et le rééquipement. Le test du jeu depuis les rues de Halo couvre le trajet jusqu’à la porte, le caveau, la restauration de la tenue, la reprise du sanctuaire au sixième tour et le port du diadème. Il utilise un profil de test local sur ordinateur en français et au format mobile en anglais.

### Les Veilleurs · Épreuves de guilde et évolution des modules

Dans **Missions → Les Veilleurs**, termine les deux routes d’un même quartier et achète au moins un module. Ouvre **Maîtrise** ou choisis **Épreuves disponibles** dans le filtre. L’atelier te prête le module de base pour son épreuve. Tu gardes ton équipement habituel pour la prochaine mission. Les crédits et les records des routes restent inchangés.

**Deux étapes de sept tours.** Chaque étape exige deux bornes, un contrat et une sortie. Le premier contrat suit l’incident du quartier. Le second dépend du tracé local et varie entre les deux modules. Le premier module traverse le plan dans le sens du convoi, le second dans celui des archives. La consigne de guilde remplace celle de la route. Si tu atteins la sortie avant d’avoir rempli le contrat, tu peux encore agir sur place dans le temps restant.

| Contrat | Objectif |
|---|---|
| Digue | Parer deux ondes au moment de l’impact |
| Appel | Percer pendant une onde |
| Feux éteints | Réparer au tour suivant une onde |
| Courant inverse | Avancer deux fois par temps calme |
| Voie haute | Percer pour franchir la sortie |
| Onde bleue | Parer une onde puis percer au tour suivant |
| Signaux croisés | Utiliser les quatre ordres |
| Silence | Bloquer entièrement deux ondes |
| Convoi arrêté | Enchaîner Réparer, Avancer et Avancer |

Le compteur doré suit le contrat. Les boutons prévoient le mouvement, les PV et les changements du compteur. Après la deuxième borne, les cases T indiquent jusqu’à trois tours à venir. Les dégâts annoncés sont ceux de la vague avant parade, soin et bouclier. **P** suspend l’épreuve et **Retour arrière** annule un tour. En cas d’échec, on peut encore revenir sur sa dernière décision.

**Débloquer les techniques** valide l’épreuve en rejouant ses ordres. Le quartier conserve le meilleur parcours et la technique choisie. Dans **Maîtrise**, sélectionne la technique de guilde ou celle du module, puis équipe le module. La coche indique le choix actif. Tu peux changer gratuitement de technique entre les missions. Le filtre **Modules améliorés** retrouve ces ateliers. La recherche accepte aussi un nom de pièce ou de technique.

En mission, **D** ou le bouton de la technique remplace un ordre ordinaire une fois par étape. Par exemple, Bouclier mobile avance de quatre cases, rend 10 points de spécial et absorbe 16 dégâts. Bastion avance de deux cases, rend 5 points de spécial, soigne 5 PV et absorbe 16 dégâts. Les techniques payantes vérifient le spécial après l’activation de la borne. La spécialisation fonctionne aussi dans les autres quartiers tant que le module reste équipé et son monde accessible.

**Couverture vérifiée.** Les 525 ateliers proposent 1 050 épreuves de module et 2 100 combinaisons de spécialisation. Ces combinaisons partagent neuf techniques de guilde et six de module. Le moteur a validé 3 150 victoires en faisant varier la première borne des deux étapes, 22 082 prévisions de vague, 1 050 améliorations et 8 400 utilisations de technique sur 4 200 trajets. Les anciens enregistrements fonctionnent sans spécialisation. Les 1 050 routes de base ont été terminées dans Chromium. Les deux épreuves de Halo, le délai dépassé, la pause, l’annulation, le choix de technique, le rechargement et la commande D ont été testés sur les formats 390 × 844 et 1 280 × 790 en français, 320 × 620 et 844 × 390 en anglais. Les tests de la Bible utilisent son stockage local, séparé du profil du jeu. Dans le menu du jeu, le test de Halo et de Neon Requiem valide les deux routes, l’achat du premier module, l’épreuve, la sélection de la deuxième technique, la réouverture, l’utilisation de la technique et son annulation.

```sh
node --test scripts/watchCampaign.test.mjs
python3 scripts/bibleCite/watch.py
python3 scripts/bibleCite/watchGuild.py
python3 scripts/browserWatchCampaign.py --url http://127.0.0.1:5173
```

### Traques de quartier

Les règles qui suivent décrivent le mode Normal. Consulte aussi [les deux difficultés avancées](#traques--vétéran-et-cauchemar) et [les récompenses des Vitraux](#vitraux-de-la-cité).

Dans **Modes → RPG → Toutes les opérations → Traques**, choisis un quartier disponible. Consulte le lieu et la fiche des trois métamorphoses avant de lancer ton équipe. Les 525 contrats ont des identifiants permanents et un palmarès séparé. Le jeu filtre les univers selon les accès du profil. Le compagnon, les records et le rang récompensent cette activité facultative. Les Traques laissent intacts l’or et la progression des missions numérotées.

**Parer.** Attends le signal, lis le nom de la cible et touche les bornes numérotées dans l’ordre indiqué. Au clavier, utilise les touches **1**, **2** et **3**. La première forme exige une borne, la suivante deux et la dernière trois. La séquence dépend du terrain et de la réponse précédente. Le délai se raccourcit au fil des transformations. La pause et le ciblage suspendent le signal.

**Riposter.** Une séquence correcte retire 18 % des PV maximaux de la forme actuelle, remet son ATB à zéro, brise sa garde, réactive les bornes et donne 10 points de spécial aux alliés debout. Une touche incorrecte ou une réponse tardive déclenche l’attaque sur la cible annoncée. La cible reste celle du début du signal, même si elle tombe avant l’impact.

| Famille | Conséquence supplémentaire de l’impact |
|---|---|
| Noctule de suie | La cible disponible perd 45 ATB. |
| Scarabée des remparts | La carapace résiste pendant trois secondes. |
| Crabe des treuils | La cible perd 25 points de spécial. |
| Raie des courants | Les membres disponibles de l’équipe perdent 18 ATB. |
| Méduse des crues | La méduse récupère 8 % de ses PV maximaux. |
| Cigale de verre | Le spécial de la cigale est prêt. |
| Grand-duc des cimes | Le rapace gagne 65 ATB si aucune action n’est en attente. |
| Mante du miroir | La mante frappe aussi un second allié. |
| Lanterne des puits | Les recharges en cours s’allongent de deux secondes. |

**Préparer la sortie.** Le diadème du sanctuaire local protège d’une première erreur par combat. Une maîtrise des Veilleurs dans le même univers accorde une seconde de plus à chaque signal. Ces deux avantages restent acquis. Les maîtrises des nouvelles ailes de la Cité donnent des broches, indépendamment des Veilleurs.

**Obtenir S.** Réussis au moins une parade dans chacune des trois phases, sans faute ni parade automatique. Une erreur absorbée par le diadème compte pour le rang. Les meilleurs résultats persistent après une nouvelle tentative. Utilise **Victoires à améliorer** pour retrouver les contrats terminés sous le rang S et **Rang S** pour revoir tes meilleurs parcours. La première victoire du quartier libère une balise. Dans Traques, équipe ou retire ce compagnon. Dans la Cité, il indique la direction du panorama non visité le plus proche quand aucun trajet prioritaire ne prend la main. Il faut toujours atteindre le panorama à pied.

[Voir les trois formes dans l’atlas](terrains.html?world=Nexus%20de%20Convergence) · [Essayer un atelier](interieurs.html?world=Halo&wing=2)

**Vérifications.** Le moteur a achevé les 525 contrats avec une équipe de test. Deux passages ont pris respectivement 636 833 et 643 688 pas de simulation. Le test envoie la première séquence de chaque phase et laisse le combat automatique poursuivre. Les neuf effets d’erreur sont testés séparément. Deux parcours Chromium vont du titre au déploiement, à la victoire, au rechargement et à la Cité avec un profil de test. Ils utilisent le français au clavier (1 280 × 860) et l’anglais au tactile (390 × 844). Le parcours au clavier a obtenu S avec 18 parades sans assistance, celui au tactile a obtenu A avec assistance. Les deux parcours ont vérifié le filtre de rang et l’équipement du compagnon après rechargement. Ces mesures couvrent les mécanismes. L’équilibrage avec des équipes de niveaux différents reste à évaluer.

```sh
npm run test:hunts
python3 scripts/browserDistrictHunts.py --url http://127.0.0.1:5173/index.html
```

### Cité-Mosaïque · Les ateliers de quartier

Dans le plan du quartier, choisis l’enseigne turquoise **1** ou l’enseigne ambrée **2**. Le personnage marche jusqu’à la porte. Appuie sur **E** ou **Interagir** pour passer le seuil. Il faut terminer ou quitter la sortie en cours pour choisir un autre atelier. Les portes restent accessibles quand le raccourci est fermé, dès la première visite.

| Périmètre vérifié | Résultat |
| --- | ---: |
| Quartiers avec deux ailes visitables | 525/525 · 100 % |
| Portes au pied des façades | 1 050/1 050 · 100 % |
| Trajets depuis le point d’arrivée, raccourci fermé puis ouvert | 2 100/2 100 · 100 % |
| Plateaux résolus en Service puis en Maîtrise dans la Bible hors ligne | 2 100/2 100 · 100 % |
| Ateliers avec les deux étoiles et la broche testés dans la Bible | 1 050/1 050 · 100 % |

Les ailes utilisent le volume des bâtiments existants. Dans 524 quartiers, les entrées occupent la tour et la halle du circuit extérieur. Dans le dernier, elles desservent une salle d’exercices et une cuisine. Le motif architectural détermine le métier. Le tracé de la route locale et le lieu influencent la grille. Les vues reprennent les matériaux, le panorama et les couleurs de la guilde. La fiche de fin révèle un détail du quartier. Les quatre familles partagent leurs règles et le système de dessin. Les 2 100 configurations initiales distinctes tiennent compte de la disposition, des commandes numérotées et du câblage.

| Activité | Portes | Objectif | Solution minimale en Service puis en Maîtrise, selon le lieu |
| --- | ---: | --- | --- |
| Chambre des prismes | 262 | Tourner quatre puis six miroirs vers le losange doré | 2 à 4 puis 4 à 6 coups |
| Tableau de distribution | 263 | Chaque lampe inverse ses voisines câblées. Garder une puis deux lampes éteintes | 3 à 4 puis 5 à 9 coups |
| Réserve de livraison | 282 | Pousser une puis deux caisses jusqu’aux quais sans pouvoir les tirer | 2 à 18 puis 5 à 33 coups |
| Galerie de convoyage | 243 | Glisser de mur en mur et s’arrêter dans l’ordre sur trois puis quatre quais | 6 à 23 puis 16 à 34 coups |

Touche le plateau ou les boutons. Au clavier, utilise les chiffres, les flèches ou ZQSD/WASD selon le métier. **Retour arrière** annule un coup, **R** relance le plateau, **P** suspend la partie et **Échap** revient en arrière. Valide la victoire avec **E** ou le bouton de confirmation. Le Service ouvre la Maîtrise, qui permet de porter une broche aux couleurs de la guilde sur l’éclaireur des intérieurs. Le jeu conserve les meilleurs parcours validés des deux rangs. Quitter une tentative abandonne les coups en cours. Les victoires sont rejouées avant validation et vérifiées à la lecture de la sauvegarde. Ces activités laissent les quêtes de la rue et les tenues déjà gagnées intactes.

Dans la [Bible des intérieurs](interieurs.html?world=Halo&wing=2), les essais utilisent les mêmes commandes avec une progression temporaire séparée. Le paramètre `wing` vaut `1` ou `2`. Chromium a rejoué tous les plateaux de cette version hors ligne. Les essais du jeu complet depuis le plan ont porté sur deux quartiers, en français au clavier (1 280 × 800) et en anglais au tactile (390 × 844). Les quatre familles ont aussi été testées en entraînement, jusqu’au portrait 320 × 620 et au paysage 844 × 390.

Contrôles reproductibles depuis la racine du dépôt

```sh
node --test scripts/mosaicWorksites.test.mjs
node scripts/bibleCite/interiors.mjs
python3 scripts/bibleCite/worksites.py --all
```

L’option `--url` accepte l’adresse de la scène de test `scripts/fixtures/city-extinction.html` servie localement pour ajouter les deux parcours du jeu.

### Traques · Vétéran et Cauchemar

Dans **Modes → RPG → Toutes les opérations → Traques**, choisis une difficulté et un quartier. Tu peux examiner chaque forme et t’exercer avant même d’avoir accès au combat. Le filtre **Ouvertes à terminer** affiche les défis disponibles sans victoire à cette difficulté. Gagner en Normal déverrouille le Vétéran du même quartier. Sa victoire donne ensuite accès au Cauchemar. Le dossier garde les meilleurs rangs et nombres de parades séparément, ainsi que le meilleur temps de combat des deux difficultés supérieures.

| Difficulté | Bornes par signal, phases 1 à 3 | Sceaux à chaque transformation | Victoires en simulation |
|---|---|---|---|
| Normal | 1, 2, 3 | Aucun | 525/525 · 100 % |
| Vétéran | 2, 3, 4 | 1 | 525/525 · 100 % |
| Cauchemar | 3, 4, 5 | 2 | 525/525 · 100 % |

Chaque losange sur le boss protège un quart de ses PV maximaux. En phase 2, le sens de liaison des bornes s’inverse et le boss utilise le tir propre à sa famille. La dernière métamorphose commence avec le spécial chargé et lit son motif depuis l’autre extrémité. La prévision d’attaque du boss reste indépendante de la cible du signal. Une ouverture de ciblage suspend le signal.

**Riposter.** Reproduis les chiffres puis choisis ton action. Même touches **1**, **2**, **3** au clavier et mêmes trois commandes au toucher. À chaque réussite les alliés debout gagnent dix points de spécial. Les trois choix interrompent la charge ATB du boss.

| Choix | Effet |
|---|---|
| 1 · Frappe | Brise un sceau et retire jusqu’à 18 % des PV maximaux de la forme. |
| 2 · Secours | Brise un sceau, rend jusqu’à 12 % des PV des alliés debout et déclenche l’avantage de la famille. |
| 3 · Risque | Termine un écho de deux ou trois chiffres pour briser jusqu’à deux sceaux et retirer jusqu’à 36 % des PV maximaux. En cas d’échec, la puissance de l’impact augmente de 50 % avant défense. |

L’écho remonte les deux dernières bornes en Vétéran et les trois dernières en Cauchemar. Pour chacune, active la borne suivante indiquée par son lien. L’ordre exact est affiché. **Essayer Risque sans chrono** permet de répéter ce geste et de corriger les touches dans le dossier, sans modifier la sauvegarde. En combat, l’assistance choisit Frappe et plafonne le résultat à A si elle intervient. Le meilleur temps compte les pas de simulation actifs à 60 par seconde.

| Créature | Tir dès la phase 2 | Cible du signal | Avantage supplémentaire de Secours |
|---|---|---|---|
| Noctule | Vol nocturne | ATB disponible le plus rempli | +50 ATB pour cette cible si disponible |
| Scarabée | Heurt de cuirasse | Attaque la plus forte | Le prochain coup reçu est réduit de 45 % |
| Crabe | Pinces jumelles | Spécial le plus rempli | +25 de spécial pour le groupe |
| Raie | Sillage | Vitesse la plus élevée | +25 ATB pour chaque allié disponible |
| Méduse | Montée des eaux | Meilleure santé relative | Jusqu’à 20 % de PV supplémentaires pour le plus blessé |
| Cigale | Onde de verre | Allié en action ou spécial chargé | Vide le spécial adverse |
| Grand-duc | Piqué | Plus faible santé relative | Au moins deux secondes avant le prochain tour adverse |
| Mante | Ciseaux | Deux défenses les plus faibles | Garde des deux cibles pendant trois secondes |
| Lanterne | Fanal brisé | Recharge la plus longue | Rétablit les compétences de l’équipe |

**Sauvegarde.** Les anciennes victoires normales restent valables. Les deux modes avancés conservent leurs propres records. La progression du scénario, les devises et le choix d’un compagnon restent indépendants. Les trois difficultés partagent chaque fois le quartier, le diadème et la maîtrise des Veilleurs.

**Contrôles.** Le test du moteur a couvert 1 050 victoires avancées et 3 150 phases en envoyant les réponses Risque avec une équipe dont les attaques ordinaires sont automatiques. Les neuf effets de Secours, les coups directs, les échecs et le rechargement sont testés séparément. La difficulté pour tous les niveaux de joueurs reste à évaluer.

```sh
node --test scripts/districtHunts.test.mjs
python3 scripts/browserDistrictHunts.py --advanced --url http://127.0.0.1:5173/index.html
```

Deux profils de test Chromium ont démarré avec les victoires préalables de leur quartier. Sur mobile en anglais (390 × 844), le Vétéran a été battu au rang A avec Secours au toucher puis assistance. Sur ordinateur en français (1 280 × 860), le Cauchemar a été vaincu au rang S avec neuf échos au clavier, six sceaux brisés et aucune erreur. Les deux parcours ont corrigé un faux pas à l’entraînement, vérifié le filtre du rang, le rechargement et le compagnon. Le parcours Cauchemar a aussi activé la finition dorée dans Vitraux après rechargement.

### Vitraux de la Cité

[Ouvrir les vitraux dans la Bible](terrains.html?world=Nexus%20de%20Convergence) · [Le port des capitaines](terrains.html?world=The%20Crownless%20Sea) · [Les tours de Neon Requiem](terrains.html?world=Neon%20Requiem)

Une victoire en Traque ouvre le vitrail du quartier. Les vitraux apparaissent dans **Modes → RPG → Toutes les opérations → Vitraux**, sous les Traques. Le jeu retrouve aussi les Traques normales gagnées avant cette mise à jour. Pour restaurer un volet, termine son épreuve dans le même univers **après** la Traque. Les trois épreuves peuvent se jouer dans n’importe quel ordre. Le gris du dessin laisse place à la couleur à chaque réussite.

| Volet | Comment le restaurer | Soutien dans le mode suivant | Après la Traque Vétéran locale |
|---|---|---|---|
| Kart | Choisis Course et le circuit de l’univers. Termine parmi les trois premiers avec au moins un fragment de piste. | FPS · 15 points d’armure au premier cercle | 25 points |
| FPS | Choisis Extinction puis Résonance. Passe au sol dans les deux cercles distincts, dans n’importe quel ordre, et gagne la partie. Les quatre variantes sont admises. | Tactique · 12 points de bouclier par allié au début du combat | 20 points |
| Tactique | Choisis Libre puis Tactique contre l’IA. Sélectionne explicitement un terrain de l’univers dans Arène. Gagne en gardant toute l’équipe debout et valide le rapport. | Kart · 4 secondes de bouclier au départ | 7 secondes |

**Activer les soutiens.** Coche l’option dans Vitraux. Elle s’applique aux trois modes solo et reste enregistrée après rechargement. Les effets ne se cumulent pas avec les relectures du même résultat. Les circuits de contre-la-montre et de rallye, les arènes classiques du FPS, la sélection automatique du terrain et les parties à deux joueurs restent hors de ce système. Retirer les soutiens laisse les vitraux et les victoires intacts.

**Récupérer le dessin.** Les trois volets réunis permettent de télécharger un PNG de 1 440 × 864 px. La victoire en Cauchemar débloque la finition dorée. La Bible permet d’examiner les deux finitions et d’exporter chaque volet séparément sur fond transparent, aux coordonnées exactes du cadre complet. Les volets se superposent sur une toile de même taille. Le cadre commun et les deux rosaces extérieures appartiennent à la composition complète.

**Direction artistique.** Les trois fenêtres reprennent les volumes choisis pour la tour et la halle du quartier, la palette de la rue et la dernière forme de sa créature. À gauche, une route converge vers la façade. Au centre, les trois bornes soutiennent la créature. À droite, les losanges du plateau tactique se prolongent jusqu’au bâtiment. Le dessin vectoriel de `src/game/glassArt.js` réutilise la créature originale de `huntArt.js` et les profils de `mosaicOuterArchitecture.js`. Les 525 compositions partagent des motifs. Leurs deux finitions sont des récompenses de jeu distinctes du plan des illustrations CG.

**Vérifications.** Les tests de données exercent les trois conditions de victoire avec des rapports simulés et les deux cercles des quatre variantes pour chacun des 525 univers. Le moteur de Kart vérifie le déclenchement au départ. Le moteur tactique vérifie l’absorption des dégâts et l’exclusion du JcJ. Les profils de test du navigateur contiennent des victoires préalables. Ils contrôlent le téléchargement, les filtres, les réglages et la transmission des soutiens aux trois menus sur 390 × 844 et 1 280 × 860. L’équilibrage et l’examen visuel exhaustif restent ouverts.

```sh
npm run test:glass
python3 scripts/browserGlass.py --url http://127.0.0.1:5173/index.html
python3 scripts/bibleCite/glass.py Vitraux.zip
```

### Vitraux · Aube et Crépuscule

[Essayer les quatre finitions du Nexus](terrains.html?world=Nexus%20de%20Convergence) · [Comparer les tours de Neon Requiem](terrains.html?world=Neon%20Requiem)

Après avoir restauré les trois volets d’un quartier, ouvre **Modes → RPG → Toutes les opérations → Vitraux → Défis de vitrail**. Choisis Aube ou Crépuscule. La sélection est conservée au rechargement et s’applique aux seuls vitraux terminés. Le filtre **À terminer** de ce parcours recense les quartiers encore privés de cette finition. Les soutiens de base restent facultatifs. Les défis sont désactivés à la première visite.

| Épreuve | Aube | Crépuscule | Condition pour garder le sceau |
|---|---|---|---|
| Kart · Course | Deux bornes de gauche dans le même tour, turbo puis bouclier | Deux bornes de droite dans le même tour, bouclier puis turbo | Podium avec au moins un fragment de piste |
| FPS · Résonance | Cercle 1, puis 2, puis retour au 1 | Cercle 2, puis 1, puis retour au 2 | Gagner la partie dans l’une des quatre variantes |
| Libre · Tactique | Un déplacement court puis un long, si disponibles | Un déplacement long puis un court, si disponibles | Choisir le terrain explicitement, vaincre l’IA sans perdre d’allié et valider le rapport |

**Kart.** Le losange souligne la voie demandée sur le panneau d’approche. La première et la seconde paire sont traversées dans cet ordre. Il faut passer vers l’avant et au sol. En cas d’erreur, une nouvelle tentative est possible au tour suivant. Les deux passages d’un même tour restent acquis pour le reste de la course.

**FPS.** La flèche indique la direction du cercle par rapport à ton regard. Reste au sol dans le cercle pendant 0,6 seconde de simulation, soit 36 pas consécutifs. Sortir ou sauter remet à zéro la charge en cours. Les étapes déjà validées restent acquises pour cette partie. Le trajet du sceau ne remplace ni la mission ni la livraison.

**Tactique.** À chaque tour manuel, le jeu choisit un losange parmi les destinations accessibles à l’unité active. Utilise **Examiner** pour sélectionner la bonne surface, y compris sous une passerelle, puis confirme le déplacement. Le sceau avance à l’arrivée sur la case, au maximum une fois par tour. Il faut deux arrivées. L’inspection, un déplacement interrompu et les tours automatiques ne comptent pas.

**Collection.** Termine les trois épreuves d’un même parcours et d’un même quartier dans l’ordre de ton choix. Aube révèle une couronne de rayons et des émaux ambrés. Crépuscule révèle trois croissants et des constellations. Chaque finition se sélectionne sous le vitrail et s’exporte en PNG de 1 440 × 864 px. Un second appui sur la même finition rétablit le cuivre. Le changement de parcours conserve les sceaux. Les récompenses sont cosmétiques et ne modifient ni les statistiques ni les monnaies ni la campagne.

| Contrôles sur 525 quartiers | Résultat |
|---|---:|
| Épreuves avec les deux parcours et les trois modes | 3 150/3 150 · 100 % |
| Passages de borne simulés avec les collisions du Kart | 2 100/2 100 · 100 % |
| Boucles ordonnées des quatre variantes FPS avec maintien et saut | 4 200/4 200 · 100 % |
| Arrivées manuelles sur les terrains tactiques à étages | 2 100/2 100 · 100 % |

Les tests pilotent les mécanismes de chaque moteur, puis soumettent des rapports de fin simulés. Le décompte ne mesure ni les chances de victoire ni l’équilibrage. Les 1 050 finitions à gagner déclinent les 525 compositions. Elles restent distinctes du programme des illustrations CG.

```sh
npm run test:glass
python3 scripts/browserGlass.py --url http://127.0.0.1:5173/index.html
python3 scripts/bibleCite/glass.py --check-only
python3 scripts/bibleCite/glass.py --paths Vitraux-Aube-Crepuscule.zip
```

Dans Chromium, deux sauvegardes locales de test avaient déjà restauré le vitrail du Nexus et terminé un des deux parcours. Les essais ont activé l’autre parcours, téléchargé l’illustration déjà gagnée et vérifié la sélection après rechargement. Les trois modes ont été lancés en français au toucher (390 × 844) et en anglais à la souris (1 280 × 860). Les deux essais tactiques ont sélectionné puis rejoint le premier losange avec passage effectif du compteur de zéro à un. Les rapports de victoire ont été testés séparément par simulation.

Le contrôle hors ligne compare les quatre finitions des 525 compositions. Il a distingué 2 100 dessins et vérifié séparément les trois volets de chacun, soit 6 300 contrôles d’isolation. Sur les exemples de Neon Requiem et du Nexus, la Bible a également livré les 16 PNG demandés à 1 440 × 864 px, cadres et volets compris.

## Traques, Kart et Extraction en binôme

### Traques RPG · Escorte des archives

Une fois le boss d’un quartier vaincu en Normal, ouvrir sa fiche en Vétéran et cocher **Escorte des archives**. La victoire Vétéran ouvre aussi l’option en Cauchemar. Les filtres des Traques permettent de retrouver les escortes accessibles et les réussites. La fiche désigne l’archive locale et conserve le motif de parade de la créature.

| Phase | Ordre | Action attendue après la parade |
| --- | --- | --- |
| 1 | Soigner la garde | **2 · Secours** rétablit le groupe et déclenche le soutien propre à la famille du boss. |
| 2 | Briser les chaînes | **1 · Frappe** libère le passage. |
| 3 | Refermer la faille | **3 · Risque** exige aussi de réussir l’écho sur les bornes du quartier. |

Une autre riposte peut sauver le groupe ou briser un sceau. Tant que l’ordre reste actif, la créature conserve au moins 1 PV. Chaque sceau restant protège toujours 25 % des PV. En Cauchemar il faut donc parfois plusieurs parades avant de franchir une phase. Les prévisions de dégâts tiennent compte de ces protections. Le bilan distingue les ordres accomplis des sceaux brisés.

Le dossier conserve la meilleure mention d’escorte pour chaque difficulté. Une victoire assistée ne remplace jamais une réussite manuelle. L’automatisme reste plafonné au rang A. Les anciens records et le compagnon équipé sont conservés. Une escorte ne verse aucune monnaie supplémentaire.

### Kart · Trois manières de prendre un virage

Bastion privilégie la marge de sécurité et freine le premier. Loom recalcule sa ligne plus souvent. Sable freine plus tard et accepte des passages plus serrés. Les trois évaluent le déplacement latéral des dangers à l’instant où ils devraient les rejoindre et cherchent une ouverture face à un kart plus lent. La distance est mesurée sur la route connectée, y compris au croisement d’un huit.

Les rivaux réservent leur turbo aux portions dégagées, déclenchent leur protection devant une menace, visent dans l’axe et posent un piège devant un poursuivant. Les décisions passent par la direction, le freinage et les objets ordinaires. Les règles des pistes pacifiques et les épreuves sans adversaires restent en vigueur.

### Zone d’Extinction · Binôme A.R.C.A.

Dans **Extraction**, cocher **Binôme A.R.C.A.** pour partager le même écran, au clavier ou au tactile. J1 se déplace, vise et combat. À chaque balise, J1 utilise **E** ou **Loot** et reste à portée. J2 reproduit un signal de deux, trois puis quatre touches sur **U**, **I**, **O** ou les boutons de la console. L’ordre varie selon le terrain. Une erreur impose une reprise après 0,75 s. Un départ avant la fin de la séquence interrompt l’appel. J1 confirme la liaison avec **E** ou **Loot**.

Entre les appels, J2 choisit un soutien toutes les dix secondes. **U** répare 12 points d’armure jusqu’à 60. **I** ralentit les ennemis pendant quatre secondes. **O** active une tourelle pendant trois secondes. La recharge des soutiens ne retarde jamais la saisie des signaux. La carte et la pause suspendent les délais.

Après trois balises, les deux joueurs doivent encore vaincre le Champion de Trame. Les options de défense des relais et de retour au sas ajoutent leurs conditions habituelles. Le bilan compte les signaux, les soutiens et les erreurs. Une seule récompense d’Extraction est versée. Le choix reste facultatif, local et sans réseau. Il n’y a qu’une caméra et J2 joue l’opérateur.

### Périmètre des vérifications

| Contrôle | Couverture mesurée |
| --- | --- |
| Logique des ordres et enregistrement des victoires manuelles et assistées | 1 050 / 1 050 combinaisons de quartier et de difficulté avancée · 100 % |
| Arrivées des trois rivaux avec le joueur freiné sur la grille | 1 575 / 1 575 sur 525 circuits · 100 % dans cette simulation |
| Appels du binôme sur les terrains Résonance avec balises de test | 525 / 525 terrains · 100 % des séquences simulées |

La commande `KART_RIVALS_ALL=1 node scripts/modeObjectives.test.mjs` active la vérification des 525 circuits. Ces taux décrivent les scénarios mesurés. Les tests de logique utilisent des combattants et des positions de balises contrôlés. Ils ne mesurent ni la fidélité visuelle, ni la difficulté avec des joueurs humains.

Dans Chromium, une partie Vétéran du Nexus a abouti au rang S en manuel sur ordinateur et au rang A en assistance sur écran mobile émulé. Une Extraction jouée au clavier et à la souris a réuni les trois signaux malgré une erreur volontaire avant la victoire contre le Champion. Le tactile émulé a servi à valider le premier appel. Ces contrôles utilisent une compilation Vite directe et des sauvegardes locales de test. Ils n’établissent pas une victoire en conditions réelles dans chaque quartier.

## Éclairage Cinéma du Kart 3D

Dans **Kart → Vue de course → Éclairage**, choisis **Cinéma**. Le garage permet de revenir à **Standard** sans recommencer la course. Le navigateur mémorise ce réglage localement si le stockage est autorisé. Le jeu démarre en Standard sur un nouveau profil de navigateur. Les deux modes gardent les mêmes trajectoires, chronos, objets, sprites de pilote et commandes.

Pour comparer, lance **Atrium — Tour des Ancres** au Nexus de Convergence. Au départ, observe au sol la traverse du portique et les ombres des karts. Dans un virage, tiens le dérapage et surveille l’arrière des roues. Freine, saute ou passe en vue aérienne pour vérifier que les projections cessent. Le réglage système de réduction des animations les désactive également.

| Technique | Mise en œuvre et limites |
| --- | --- |
| Albédo | Teinte de base des sommets et grain répétable du terrain et de la chaussée. Le mode Cinéma convertit cet albédo en lumière linéaire avant éclairage. Les reflets restent séparés. |
| Instanciation GPU | Une géométrie de particule, un tampon de positions, tailles et couleurs et un appel via ANGLE_instanced_arrays en WebGL 1. Sans cette extension, chaque particule utilise un appel individuel. |
| Cartographie des ombres | Une caméra solaire orthographique suit les coureurs sur une grille stable. La carte 1 024 × 1 024 reçoit route, décors et châssis. Quatre comparaisons filtrent les ombres. Les ombres de contact restent disponibles. |
| Diffusion atmosphérique | Approximation de diffusion simple de Rayleigh et de Mie pour le ciel et la brume à distance. Le soleil est commun au ciel, à la piste et aux ombres. |
| Diffusion sous la surface | Approximation de transmission colorée pour les éclats d’ambre. Les pointes laissent passer davantage de lumière que le cœur. Aucune modification des visages ou des portraits. |
| Projections de particules | Jusqu’à 24 particules pour les deux roues arrière quand le pilote roule assez vite sur la glace, en terrain meuble ou en dérapage. L’arc dépend du temps de course et du relief. |
| Rayons de lumière | Six lectures de visibilité dans la carte d’ombres le long du rayon de vue. Les obstacles interrompent localement la lumière dans la brume. |
| Courbe filmique | Approximation ACES de Krzysztof Narkowicz, suivie de la correction gamma pour la scène et le ciel. Les repères de navigation non éclairés, le pilote 2D et le HUD gardent leurs couleurs. |

La diffusion et les rayons sont des approximations temps réel. Ce rendu vise le moteur WebGL du Kart. Le Kart 2D, la Cité et le FPS conservent leurs moteurs existants. Un échec de précision ou de cible de rendu rétablit l’éclairage Standard. Un appareil sans WebGL peut utiliser la vue 2D.

### Mesure reproductible

Dans Chromium avec SwiftShader, scène de 960 × 540 px au Nexus, quatre châssis, sprites désactivés et 80 particules de course. Les nombres portent sur une image de test. Pour mesurer une cadence, il faudrait des relevés sur les appareils visés.

| Scène | Appels de dessin | Particules en un appel | Passes d’ombres |
| --- | ---: | ---: | ---: |
| Standard sans extension | 154 | 0 | 0 |
| Standard avec extension | 75 | 80 | 0 |
| Cinéma en dérapage | 81 | 104 | 1, avec six appels |

Les deux premières scènes rendent 25 844 triangles. La baisse de 51,30 % des appels à géométrie égale vient du regroupement des 80 particules. La dernière scène inclut le coût des ombres et du sillage de dérapage. Le contrôle séparé dans le garage utilise les pilotes chargés.

Lancer `npm run test:kart-lighting` avec Chromium et Playwright pour vérifier les profondeurs, les compteurs, le changement de qualité, la perte et la restauration du contexte puis le repli sans extension et sans cible d’ombres. Pour examiner les images, utiliser `npm run test:kart-lighting -- --output /tmp/kart-lighting`. Les calculs de trajectoire et de projection sont couverts par `npm run test:kart`.

### Zone d’Extinction — terrain 3D

Dans la préparation, ouvrir **Rendu du terrain** et sélectionner **3D · WebGL et lumières dynamiques**. En partie, **Directive · commandes** suspend l’action et donne accès au même réglage. La préférence reste sur cet appareil lorsque le navigateur autorise le stockage local. Le premier lancement utilise le rendu classique.

Dans la Cour des relais, les poutres lumineuses encadrent les allées latérales. Les chevrons des tremplins et les marques de guidage suivent le sol. La lueur de la balise active et celle de la menace la plus proche se reflètent sur le métal. Le tir réchauffe brièvement le sol, le scan le teinte de cyan. L’option système de réduction des animations neutralise les pulsations et l’éclair de tir du terrain. Les cercles de mission, la Marge Blanche et les failles conservent leurs effets de jeu.

Le sol, les murets, les pylônes et les portes reprennent les dimensions des collisions. Les deux galeries suspendues restent hors de portée. Les motifs de surface servent d’albédo. Une carte d’ombres directionnelle de 1 024 × 1 024 est recalculée lors d’un changement de géométrie, notamment à l’ouverture d’une porte. Quatre sources locales au maximum éclairent le terrain. Le brouillard dépend de la distance et la conversion filmique limite les hautes lumières. Le panorama, les six silhouettes ennemies, les objets, les mains ou leur schéma, le viseur et le HUD gardent leurs calques séparés. Les silhouettes disparaissent derrière les obstacles à la hauteur du couvert.

La perte de WebGL rend la main au rendu classique sans changer de partie. La scène 3D est reconstruite si le navigateur rétablit le contexte. Un échec de démarrage laisse le rendu classique actif, avec un message dans le menu. Le test Chromium utilise SwiftShader. Il ne certifie ni le débit sur GPU physique ni la compatibilité avec tous les mobiles.

| Périmètre vérifié | Résultat |
| --- | ---: |
| Arènes de base et états des portes, quatre variantes et quatre positions des deux portes par variante | 20/20 · **100 %** |
| Maillages de Résonance avec sol, couverts et projection des ombres, 525 univers × 4 variantes | 2 100/2 100 · **100 %** |
| Configurations rendues en WebGL sous Chromium, les 20 précédentes et les quatre Résonances du Nexus | 24/24 · **100 %** |
| Pannes simulées avec retour visuel au rendu classique, WebGL bloqué, cible d’ombre indisponible et perte de contexte | 3/3 · **100 %** |

Ces décomptes mesurent la couverture géométrique et les scénarios testés. Les 2 100 maillages ne représentent pas 2 100 illustrations originales ni 2 100 parcours joués jusqu’au bout. Les sources locales éclairent les surfaces. Seule la lumière directionnelle projette une carte d’ombres. Pour reproduire le contrôle, lancer `node --test scripts/extinctionWebGL.test.mjs`, puis `python3 scripts/browserExtinctionWebGL.py` avec Chromium et Playwright.

[Explorer l’arène hors ligne](extinction.html) · Déplace-toi avec les flèches ou les touches tactiles. Actionne un interrupteur, saute un muret et compare l’éclairage au même emplacement. Les cibles sont des leurres fixes et le tir sert à examiner la lumière. Pour jouer les vagues et les objectifs, lance Zone d’Extinction dans le jeu.

### Zone d’Extinction — ripostes et Chasse au Champion

La préparation propose **Patrouille**, **Assaut** et **Vétéran**. Patrouille conserve la pression au contact, les failles et les renforts du Champion. Assaut, sélectionné par défaut, ajoute les ripostes et la mobilité aérienne. En Vétéran, les ennemis préparent leur attaque en environ 79 % du délai normal et infligent 50 % de dégâts de riposte supplémentaires.

La flèche autour du viseur indique l’attaquant. Son annonce donne le temps restant, la zone au sol montre la trajectoire verrouillée. Une attaque déjà annoncée garde sa visée. Éliminer sa source l’interrompt. Un pylône peut aussi couper la ligne de tir. On retrouve les esquives, interruptions et frappes au sol dans **Directive · commandes**.

| Menace | Réponse |
| --- | --- |
| Charge du Traqueur et tir précis du Tireur | Sortir du couloir par le côté |
| Séisme du Briseur | Sauter à la fin du décompte ou quitter le rayon |
| Essaim et surcharge des drones | Quitter le point marqué |
| Champion I, lance et cisaille | Esquiver latéralement la lance, puis en diagonale la croix |
| Champion II, bouclier | Détruire les trois drones. Le seuil de mi-vie résiste à une salve qui tuerait le Champion d’un coup |
| Champion III, rupture | Sauter par-dessus l’onde, puis surveiller les cisailles et les lances rapprochées |

**J** déclenche le saut, une deuxième pression en vol donne de l’altitude et une troisième engage la frappe au sol. Elle inflige 26 points aux cibles visibles dans un rayon de trois mètres. Au-dessus d’un mètre, le contact ne blesse plus. L’impulsion se recharge en 100 pas de simulation, soit environ 1,67 s.

Le kit personnel reste disponible avec **V**. Le fusil à pompe, le fusil plasma et le lance-roquettes utilisent les mêmes munitions, délais et trajectoires au départ et sur le terrain. **B** reprend l’arme rangée, **R** recharge. Les deux stocks et leurs recharges restent séparés.

La [démo autonome](extinction.html) propose la visite, un exercice à quatre adversaires et un duel contre le Champion sur huit terrains. Elle réutilise le moteur de tir, les collisions, les ripostes et la transformation du boss. **F** tire, **P** suspend et **0** relance. La simulation d’exercice utilise un profil neutre, sans les récompenses ni la sauvegarde de la campagne.

| Périmètre contrôlé | Résultat |
| --- | ---: |
| Attaques annoncées couvertes par les tests du moteur | 8/8 · **100 %** |
| Phases successives constatées en partie réelle | 3/3 · **100 %** |
| Configurations de base et états de portes contrôlés pour la position des drones | 20/20 · **100 %** |
| Armes de terrain testées avec tir et consommation de munitions | 3/3 · **100 %** |
| Chemins de rendu parcourus dans la même Chasse au Champion | 2/2 · **100 %** |
| Variantes du FPS rejouées jusqu’à la victoire pendant cette passe | 1/4 · **25 %** |

Dans le jeu compilé, Chromium a terminé une Chasse au Champion en Assaut, avec 22 éliminations, trois interruptions et une frappe au sol. Les commandes ont traversé une pause et les bascules entre kit personnel et plasma puis entre les deux rendus. Le scénario mobile a également vérifié le Vétéran en anglais. Le test utilise une horloge contrôlée et le rendu logiciel SwiftShader. Il ne mesure pas le débit sur GPU physique. Les huit attaques ont été testées dans le moteur, le joueur ayant abattu le Champion avant le premier impact de son onde dans la partie victorieuse.

## Zone d’Extinction · les quatre formes du Champion de Trame

En Assaut ou en Vétéran, regarde le signal au sol et le décompte au-dessus du viseur. La zone d’impact reste fixe dès l’annonce. Le Champion change de forme selon la mission. À mi-vie, trois drones entretiennent son bouclier. Détruis-les pour provoquer la rupture et surveille le prochain signal.

| Mission | Forme et déplacement | Comment esquiver | Objectif |
| --- | --- | --- | --- |
| Extraction | Le Cartographe décrit des arcs devant les relais. | Quitte la Couronne ou avance dans son centre creux. | Stabiliser les trois balises puis éliminer le Champion. |
| Dernier Signal | Le Diapason garde ses distances. | Un pas de côté te place entre deux des trois rayons parallèles de l’Accord. | Franchir quatre vagues puis éliminer le Champion. |
| Chasse | Le Limier accélère au contact. | Recule avant que les deux branches de la Pince se croisent sur ton ancienne position. | Affronter le Champion dès la troisième vague. |
| Infestation | La Matriarche émerge à 36 s, même au milieu d’une vague. | Avance ou recule pour quitter la ligne des trois foyers de Spores. | Survivre 60 s. La Matriarche peut rester en vie. |

Les Traqueurs débordent par les côtés puis accélèrent. Le Sniper cherche une ligne de tir dégagée. Les Essaims alternent leur approche et les drones se décalent au contact. En Patrouille, le déplacement classique reste actif et la Matriarche ne surgit pas.

### S’appuyer sur les cercles de Résonance

La préparation et le menu **Directive · Commandes** indiquent les effets des deux cercles du lieu choisi. Ces effets s’ajoutent aux règles du terrain en Assaut et Vétéran.

| Effet supplémentaire | Quand en profiter | Cercles dans les quatre variantes |
| --- | --- | --- |
| Recharge de l’impulsion en 1 s | Décolle du cercle puis déclenche le deuxième saut. | 860 |
| Avertissement prolongé de 0,5 s | Reste au sol dans le cercle au début de la riposte. | 1 156 |
| Dégâts de riposte réduits de moitié | Pose les pieds dans le cercle avant l’impact. | 1 204 |
| Interruption de la riposte | Entre dans le cercle après l’annonce. Recharge en 5 s. | 980 |

Le simulateur hors ligne de la Bible permet de choisir l’un des **525 univers**, de lire les effets sur le plan et de lancer le duel depuis la fiche d’un Champion. Les huit terrains avec ou sans portes mobiles restent accessibles. Les Résonances reprennent les obstacles, les cercles et les raccourcis des terrains du jeu. Le simulateur permet de comparer Classique et WebGL pendant une même manche. Il ne distribue aucune récompense.

### Vérifications sur la compilation

| Contrôle | Couverture observée |
| --- | --- |
| Victoires sur ordinateur en rendu Classique | **4/4 · 100 %**, reproduites sur une seconde série |
| Phases observées dans les quatre combats | **12/12 · 100 %** |
| Balises activées en Extraction | **3/3 · 100 %** |
| Victoires supplémentaires sur écran mobile émulé en WebGL | **4/4 · 100 %** en Résonance du Nexus, avec **12/12** phases observées |
| Combinaisons de terrain du simulateur comparées aux données du jeu | **2 100/2 100 · 100 %** pour 525 univers et 4 missions |
| Cercles avec consignes françaises et anglaises dans le jeu | **4 200/4 200 · 100 %** |
| Tests automatisés de logique FPS exécutés | **289/289 · 100 %**, dont 14 pour les Champions et les cercles |

Sur ordinateur, le parcours Chromium a enregistré 34 K.O. en Extraction, 48 dans Dernier Signal, 22 en Chasse et 33 en Infestation. Après deux défaites en Infestation, une stratégie d’esquive perpendiculaire au tir avec récupération des soins a tenu les 3 600 pas de simulation. Le scénario lit l’état de la partie pour viser et envoie les commandes de jeu avec une horloge accélérée. Le contrôle mobile en 390 × 844 associe touches, pointeur et boutons tactiles avec WebGL logiciel. Les parties mobiles du Nexus se sont achevées en 1 000 pas pour Extraction, 1 330 pour Dernier Signal, 680 pour Chasse et 3 600 pour Infestation. En Infestation sur mobile, la partie a atteint la quatrième vague avec 45 K.O., 9 ripostes et 4 failles évitées. Les mesures portent sur les parcours indiqués. La fluidité sur téléphone physique reste à vérifier. Les victoires mobiles couvrent les 4 variantes du Nexus parmi les 2 100 combinaisons de Résonance.

## Zone d’Extinction · les ancres de Résonance

En Assaut ou en Vétéran, choisis une Résonance. **Les losanges orange désignent deux couverts destructibles.** Regarde le terrain avant de tirer. Un pylône arrête les tirs et masque les déplacements. Un muret laisse voir le Champion et peut être franchi d’un saut. Détruire l’un ou l’autre libère le passage pour les deux camps. Le raccourci du quartier conserve sa propre règle.

### Couper une attaque locale

1. **Vise une ancre.** Ses 56 points de structure sont visibles au-dessus du losange. Le plasma, le fusil à pompe et le lance-roquettes utilisent leurs vraies trajectoires. Au corps à corps, la troisième pression de saut déclenche une frappe au sol. À moins de trois mètres et sans mur intermédiaire, la frappe brise l’ancre.
2. **Passe sur le cœur exposé.** Briser l’ancre qui alimente une riposte interrompt cette attaque. Récupérer le premier cœur à pied coupe la riposte du quartier pour le reste de la manche. Le Champion garde ses attaques propres et ses drones.
3. **Choisis ta suite.** Après la première récupération, tu disposes de 15 secondes pour obtenir 20 points d’armure en plus en passant sur le second cœur. Une fois le délai dépassé, le deuxième cœur conserve son effet individuel. Cette diversion reste facultative.

Chaque cœur reprend le pouvoir du cercle situé de son côté. Le courant donne cinq secondes de sprint, le refuge ajoute quinze points d’armure, le chœur donne trente points de charge ultime et le passage prolonge le scan de trois secondes. Le compteur, l’état des couverts et les bonus restent propres à la manche.

### Lire les neuf ripostes

Le plan intérieur du quartier choisit l’attaque locale et influence la vitesse d’approche du Champion. L’ancre qui l’alimente change selon le tour et les couverts encore debout. La riposte alterne avec les techniques de la forme propre à la mission. Les zones au sol restent fixes pendant le décompte.

| Règle locale | Univers | Attaque | Réponse |
| --- | ---: | --- | --- |
| Signal | 72 | Écho | Décale-toi entre les deux rayons. |
| Défense | 35 | Bastion | Éloigne-toi de la zone visée. Évite la couronne autour du cercle actif. |
| Fret | 59 | Convoi | Traverse le couloir nord-sud avant l’impact. |
| Panne | 74 | Arc | Sors de la croix en diagonale. |
| Infiltration | 69 | Angle mort | Avance pour quitter les deux foyers, dont un dans ton dos. |
| Marée | 38 | Ressac | Saute au passage des deux vagues latérales. |
| Duel | 70 | Estoc | Écarte-toi de la ligne qui te relie à l’ancre active. |
| Ascension | 63 | Faille | Saute à la fin de la charge ou quitte le disque. |
| Vol plané | 45 | Sillage | Recule pour éviter les trois foyers alignés. |

Dans le simulateur autonome de la Bible, **Deux cœurs** permet de pratiquer sans adversaires, avec passage de WebGL à Classique en cours de manche. Les neuf boutons de riposte lancent chacun un duel dans un lieu représentatif. Le nombre sur le bouton indique combien d’univers suivent la règle.

### Contrôles effectués

| Vérification | Résultat |
| --- | --- |
| Plans intérieurs reliés à une riposte locale | **525/525 · 100 %** |
| Combinaisons de mission et de Résonance contrôlées | **2 100/2 100 · 100 %** |
| Couverts vérifiés avant et après rupture | **4 200/4 200 · 100 %**, dont 3 680 pylônes et 520 murets |
| Couples forme de Champion et riposte locale avec interruption et reprise | **36/36 · 100 %** |
| Armes de terrain testées contre les ancres | **3/3 · 100 %** |
| Rendus avec destruction, double récupération et victoire en Extraction sur le parvis du Nexus | **2/2 · 100 %** |
| Tests Node de la zone, des équipements et des catalogues exécutés | **394/394 · 100 %**, dont 17 consacrés aux ancres et aux ripostes |

Les parties compilées sur le parvis ont atteint les trois balises, récupéré les deux cœurs dans le délai et obtenu 34 K.O. en Classique sur ordinateur et WebGL sur écran mobile émulé. Une victoire en Chasse avec le Limier a aussi montré Écho en WebGL. Le guide hors ligne a validé les neuf duels à l’ouverture, le passage de WebGL à Classique après rupture et la victoire de l’exercice avec 35 points d’armure. Les tests Chromium utilisent les commandes du jeu avec lecture de l’état pour viser et une horloge accélérée. Le rendu mobile en 390 × 844 associe WebGL logiciel, touches, pointeur et boutons tactiles. Les vérifications sur les autres cartes portent sur les données et les collisions. La fluidité sur téléphone physique reste à mesurer.

La commande `npm run test:extinction` réunit les 390 tests de la zone et les quatre contrôles de perspective.

### Zone d’Extinction · Titans et terrain évolutif

En Assaut ou en Vétéran, ouvre le sélecteur d’adversaire et choisis **Titan**. Le Champion habituel reste disponible. Le duel de la Bible permet de tester immédiatement les huit adversaires et de passer de Classique à WebGL en conservant la position.

| Mission | Titan original et provenance | Deux attaques et leur parade |
| --- | --- | --- |
| Extraction | La Raie de verre · Thalassa Mnémique | Saute au passage des deux lignes du Reflux. Avance entre les cinq Éclats. |
| Dernier Signal | Le Carillonneur · Meridian Clockwork | Recule devant les trois axes du Balancier. Entre au centre creux du Bourdon. |
| Chasse au Champion | Le Cerf de braise · Iron Tempest | Décale-toi entre les Ramures. Saute au passage de la Ruade. |
| Infestation | L’Orchidée de suie · Viridienne Ultime | Dès la 36e seconde, évite le Pollen en diagonale puis recule devant les Épines. Survis jusqu’à 60 s. |

Les deux batteries centrales marquées d’un triangle cyan réduisent les dégâts reçus par le Titan de 15 % chacune. À son arrivée, les batteries encore intactes se dressent si le passage est libre. Les drones du bouclier apparaissent à mi-vie. Les deux pylônes latéraux s’abaissent alors à 45 cm et deviennent franchissables en sautant. La destruction du dernier drone fait éclater les batteries restantes.

Tirer sur un prisme ou le briser avec une frappe au sol ouvre un passage et rapporte 5 points d’armure au centre ou 8 sur un flanc. Une rupture automatique ne donne rien. Chaque décharge dure cinq secondes et inflige dix impulsions de 12 dégâts aux ennemis exposés dans son rayon. Esquiver une attaque propre au Titan donne deux secondes à ×1,5, jusqu’au prochain changement de phase. En Résonance, les ripostes locales alternent avec ces attaques tant que les ancres alimentent le quartier.

| Contrôles de cette passe | Résultat |
| --- | --- |
| Silhouettes originales articulées et comportements de Titan par mission | 4/4 · 100 % |
| Attaques propres avec impact et esquive vérifiés | 8/8 · 100 % |
| Arènes de Résonance vérifiées par simulation, quatre emplacements de prismes par arène | 2 100/2 100 · 100 % des combinaisons de 525 quartiers et 4 missions |
| Deux ordres d’ouverture des portes dans les quatre missions | 8/8 · 100 % |
| Victoires sur le jeu compilé en Classique à 1 140 × 790 | 4/4 · 100 %, 12/12 phases vues |
| Victoires en WebGL mobile émulé à 390 × 844 | 4/4 · 100 % des missions, dont Extraction en Résonance |
| Duels de Titan lancés hors ligne dans la Bible | 4/4 · 100 % |

Les 8 400 emplacements contrôlés réemploient les quatre dispositifs de mission. Chromium a joué les huit parties avec un profil de départ préparé, une horloge accélérée et les commandes du jeu. L’observateur lit la scène pour diriger les entrées. Le mobile combine les interactions tactiles, le clavier et le pointeur avec SwiftShader. Les quatre parties Classique et les deux premiers essais mobiles précèdent le dernier ajustement de l’impulsion initiale entre deux pas de simulation, couvert par un test dédié. Dernier Signal et Infestation ont été gagnées après cet ajustement. Les appareils physiques et l’équilibrage en Vétéran restent à tester.

Les 408 tests de la zone et de sa perspective passent avec `npm run test:extinction`. Le [comparateur](index.html#eclairage) détaille les options WebGL et les effets sur les sprites.

## La lumière dans les rues

Dans la Cité, active le rendu avancé et prends le temps de faire le tour d’un même bâtiment. Le soleil se lève à l’est. L’ombre se raccourcit, passe sous le bâtiment à 12 h 30 et s’étire vers la droite en fin de journée. La nuit, il reste une ombre de contact au sol. Le verre bleu et les liserés dorés éclairent alors les abords. La pluie mouille la chaussée et le brouillard adoucit l’ombre. La transition météo dure douze minutes de l’horloge du jeu.

[Observe Thalassa vers 18 h 30](cite.html?hour=18:30#universe-thalassa-mn-mique) ou choisis **Heure et lumière** depuis une escale. Le curseur parcourt la journée minute par minute. Les quatre boutons règlent directement l’aube, le midi solaire, le soir ou la nuit. Referme le volet pour retrouver le plan de circulation. Cet essai reste indépendant du temps des quêtes, des sauvegardes et des réglages du jeu.

| Fichier PNG de 2 880 × 1 800 px | Contenu |
| --- | --- |
| Épreuve | Sol et décors à l’heure choisie, selon les effets actifs, sans épingles ni trajet |
| Ombres | Silhouettes projetées et contacts des décors debout |
| Reflets | Dessin inversé des façades là où le matériau ou la météo le permet |
| Caustiques | Deux couches de lumière réfractée dans les 35 quartiers maritimes, à poser en mode Écran |
| Façades | Décor en profondeur et fenêtres éclairées si le réglage est actif |

Les quatre calques transparents sont alignés sur le **Sol** de la carte. Pour les assembler, superpose au sol les caustiques, les ombres, les reflets puis les façades. Les effets atmosphériques et les halos de l’épreuve restent indépendants. Les ombres, reflets et caustiques s’exportent isolément, y compris si leur effet est masqué dans la comparaison.

Les ombres utilisent le dessin des décors en deux dimensions. Dans les 525 quartiers, les grilles mobiles, les grands murs de fond et les détails trop petits sont exclus du calcul. Le relevé des plans fermés compte 18 792 éléments dont 590 exclusions géométriques et 330 empreintes qui ne dessinent rien au-dessus du sol. Les 17 872 autres silhouettes tiennent entièrement dans leur cadre d’échantillonnage. À 18 h 30 le premier jour, 254 quartiers présentent un reflet avec la météo active. Les reliefs du sol et le ciel restent derrière les personnages et les indications de jeu. Le profil Performances utilise une seule couche de caustiques et cinq bandes de reflet. La réduction des animations fige l’ondulation.

Pour rejouer les contrôles, exécute `node --test scripts/mosaicCityStreetLight.test.mjs`, puis `python3 scripts/bibleCite/checkStreetLight.py --all` après la construction du guide.

## Les deux rives sur la piste

Dans **Kart**, choisis une épreuve d’univers et son pilote. La fiche de précision donne accès à l’[école de pilotage](pilotage.html?world=Thalassa%20Mn%C3%A9mique&view=2d&driver=neris_vale). Choisis un départ sur la grille ou une leçon juste avant le pont ou le tunnel de cette piste. Les deux vues 3D et la vue rétro utilisent les mêmes positions de véhicule. La leçon peut continuer en 2D si le navigateur ne dispose pas de WebGL.

* **Grille.** Lance le décompte et attends les trois feux verts pour accélérer avec ↑, Z, la gâchette ou le bouton à l’écran. Maintiens l’accélérateur jusqu’au départ. Si les feux deviennent orange, relâche et attends le vert. Le frein annule le turbo. L’école évalue l’instant de l’appui. Vise 0,45 seconde avant le départ pour atteindre 100. En course, tout appui valide entre 0,72 et 0,18 seconde avant le départ donne la même impulsion pendant 0,95 seconde.
* **Premier passage.** Sélectionne le pont, laisse la direction assistée et lance le départ. L’accélération est automatique. Maintiens la flèche indiquée jusqu’à la première marque jaune. Relâche la direction pour te présenter dans l’axe de la seconde.
* **Deuxième passage.** Choisis le tunnel, puis essaie la direction libre. La flèche du bas freine. **Maj** engage le dérapage. À la manette ou au toucher, utilise les commandes de course correspondantes.
* **Étude du geste.** **P** suspend la simulation, **V** lance ou suspend le ralenti après l’arrivée, **R** replace au départ. En fin d’essai, reprends la séquence avec la barre de lecture. Tu peux examiner la position des mains, la trajectoire et l’écart à la marque dans une autre vue.

En course ordinaire, vise le centre des deux passages dans le même tour. La précision atteint 100 au centre. Un passage manqué se retente au tour suivant. Un demi-tour ne donne pas une seconde tentative. La carrière conserve le meilleur résultat à l’arrivée sur chaque circuit. Le temps, l’expérience et les gains du classement restent les mêmes. Les essais, le repérage, le contre-la-montre et les épreuves spéciales ont leur propre règle.

### Trouver le même repère à pied

Dans les 501 quartiers invités, la signalisation du pont désigne le repère nommé le plus proche. Le tunnel prend le repère le plus proche parmi ceux qui restent. Leurs deux noms existent en français et en anglais. Le carnet des hauts chemins et l’atelier d’architecture emploient les mêmes noms. Les 24 escales du Nexus gardent les noms de leurs ouvrages. Les 1 588 repères sont consultables dans les deux langues.

### Conserver les volumes à leur taille prévue

Les 1 588 repères nommés des 525 circuits conservent leurs trois dimensions. Le placement antérieur réduisait la largeur et la profondeur de 245 d’entre eux en gardant la hauteur. Pour la lisière du village, la largeur passait de 45 à 10. Les repères se déplacent désormais ensemble autour des virages serrés. Une marge de 20 unités les sépare de la chaussée. Les modèles du Nexus et du parvis désertique laissent plus de quatre unités d’écart entre les surfaces visibles là où les cadres de placement se chevauchent.

Dans les quartiers invités, les [ateliers](captures/reperes-ateliers.png), les [reliefs](captures/reperes-reliefs.png) et les [scènes](captures/reperes-scene.png) combinent plusieurs volumes en fonction du lieu. Pour la galerie du fleuve, laisse trois passages ouverts, relève l’attique de huit carreaux et pose une frise au-dessus des arches. Pour le puits, distingue la margelle, le treuil et le seau. Les 25 grands modèles d’aires d’embarquement et les 76 ouvrages des univers originaux ont leurs propres formes. Ces illustrations du Nexus se lisent à l’échelle de la course et des sentiers. Les dimensions viennent du tracé jouable.

Les 501 autres circuits comptent 1 487 compositions et 25 ouvrages de quai. L’atelier emploie 210 éléments pour les compositions. La [planche du village](captures/reperes-fanfare.png) donne les couleurs à garder sous la lumière du quartier. Conserve les rayons en acier de la bicyclette et le rouge du cadre. Sur le lac, l’arc de la canne ramène le regard vers le flotteur. Sur la [planche du salon](captures/reperes-salon.png), lis le carnet dans le sens du pli. Pour la [place du marché](captures/reperes-exposition.png), le bras gauche dépose la caisse tandis que la pince de droite se referme sur le tuyau. Le [bord de mer](captures/reperes-quais.png) montre les accessoires à conserver sur le profil du phare, du moulin et de la charrette.

Les placements se trouvent dans `src/game/kart/studies/districts01.js` à `districts10.js`. Chaque objet est indexé par univers et par nom français dans la fiche du tracé. Pour l’assembler, positionne chaque pièce dans un cube de 100 unités. L’ordre est le nom de la pièce, son abscisse, sa base, sa profondeur, ses trois dimensions puis sa rotation facultative en degrés. Le moteur adapte ensuite le tout aux trois dimensions du lieu, pieds au sol. Le mode classique et les hauts chemins prennent leurs vues sur ce même volume.

### Récupérer le volume pour la mise en scène

Ouvre l’[atelier d’architecture](pilotage.html?world=Meridian%20Clockwork#architecture), choisis la Grande Horloge et clique sur **Objet 3D · GLB**. Le modèle garde le pied sur le plan Y = 0. Le plus grand côté de son emplacement mesure deux mètres à l’import. Le fichier contient les couleurs de sommets en espace linéaire et, pour les façades, les quatre PNG de 1 024 × 512 px. Le matériau des façades a un éclairage émissif fixe. Le vent, les reflets des canaux et le passage du jour à la nuit sont calculés dans le jeu.

Pour replacer le modèle, lis les données du nœud dans `extras`. Divise ses coordonnées par `metresPerUnit`, applique `rotation` en radians autour de Y puis décale le centre de `x` et `z`. Pose l’objet sur le relief. Le nom local et sa traduction figurent dans `label` et `labelEn`. Dans Blender, l’importeur effectue la conversion vers Z vertical.

- `python3 scripts/kart/checkArchitecture.py --sprites reperes.zip` vérifie les huit angles et conserve les planches compactes de 1 588 repères en WebP. Chaque case mesure 192 × 192 px, pied au point (96, 190,5).
- `python3 scripts/kart/courseModels.py --archive originaux.zip` télécharge les 76 GLB des 24 univers originaux depuis la Bible et compare chaque image embarquée au PNG de la page. Ajoute `--all` pour contrôler aussi les autres exports.
- Les cartes et les volumes s’exportent sans connexion. Les panneaux indicateurs et les enseignes du site font partie des peintures de la Cité.

### Décors en pièces détachées

La [grille du Port Sans Pavillon](captures/grille-sondes.png) montre les pilotes et les châssis indépendants. Pour préparer une vue, conserve la direction du départ comme origine du panorama en boucle de 2 048 × 256 px. La caméra 3D peut doubler ou quadrupler cette résolution selon la taille de l’écran et les capacités de la carte graphique. Raccorde le bord gauche au droit, y compris les silhouettes lointaines. Garde le repère du quartier sur son propre plan. Détache les pièces qui doivent se déplacer avec le vent. Le pont, les garde-corps et les piles se posent dans la scène 3D. Le plan d’eau doit rester visible sous le tablier. La végétation doit se trouver au-delà de l’accotement. Réserve les chevrons et les marques jaunes à la lecture de la trajectoire.

Dans l’[atelier d’architecture](pilotage.html?world=Thalassa%20Mn%C3%A9mique#architecture), sélectionne un repère de la course et tourne-le par pas de 45°. Pour le Moteur de marée, conserve les trois pendules et leurs anneaux concentriques. Garde le repère vertical pendant la rotation. Les huit vues ont un appui commun en (192, 381) dans chaque case de 384 × 384 px. La planche fait quatre colonnes sur deux rangées.

* **Façades** — conserve les coordonnées des huit panneaux de 256 × 256 px sur les quatre cartes. Le panneau de couleur sert de référence pour placer la gravure. Réserve le canal d’émission aux fenêtres et enseignes qui restent lisibles de nuit.
* **Abords** — les six silhouettes occupent trois colonnes sur deux rangées de 256 × 256 px. Aligne les racines en (128, 244). En 3D, seules les extrémités souples prennent le vent. Au bord de l’eau, leur mouvement doit rester synchrone avec le reflet et l’ombre.
* **Portique** — conserve le centre de la ligne en (480, 543) dans une image de 960 × 576 px. Les trois feux s’alignent à 50 unités du sol. Une unité représente 4,85 px. Les fanions pendent à l’extérieur des deux montants. La piste reste dégagée. Les sondes de Thalassa, le métier des Moires et les aiguilles d’Aevum se lisent de loin, au-dessus du damier. Chaque quartier composé à partir de ses boutiques porte le vitrail de sa cour entre deux silhouettes de toit.

Le [guide du volant](pilotage.html?world=Thalassa%20Mn%C3%A9mique&driver=neris_vale#combinaison) permet de détacher le casque, le buste et les mains. Conserve l’ancrage du siège lors des changements de pose et de vue. Les lignes montrent successivement la ligne droite, les deux virages, les deux dérapages, le turbo, le freinage, le saut et le choc. Le pilote reste aligné sur le véhicule lorsque l’animation est réduite.

## Extinction en première personne

### Pas de côté

Avant de lancer une mission, ouvre **Pas de côté · Esquive et riposte**. Le [bestiaire](bestiaire.html?world=Meridian%20Clockwork&enemy=hunt) donne aussi accès aux entraînements. Commence en **Guidé** à 72 % du temps de jeu. Quand tu reconnais les signes de l’attaque, passe en **Vétéran** à vitesse réelle.

1. Lis les parties mobiles et la marque de danger. L’attaque va se fixer sur le couloir annoncé.
2. Sors de l’emprise avec ZQSD ou les flèches. Pour une onde au sol, utilise **Espace** au bon moment.
3. Reprends l’axe du viseur et presse **F** pendant l’ouverture. Ta position décide si le tir atteint la cible. **P** suspend l’exercice. **R** le reprend du début.

Les neuf adversaires de l’exercice utilisent les déplacements, les impacts et la visée d’Extinction. Le bestiaire montre en plus la forme de base du Champion de Trame et permet d’inspecter cinq formes protégées. Les résultats d’entraînement restent sur l’appareil.

### Équipement, adversaires et abris

Si le porteur est compatible, choisis une tenue des Passeurs dans son vestiaire. Le [gantelet](passeurs.html?fps#neris_vale) réagit au type d’action disponible et à sa réserve. La manche reste coupée en bas du cadre pour pouvoir être raccordée à la vue. L’outil, son témoin et son effet doivent suivre les cinq moments du geste. Ne dessine pas de réticule sur l’arme. Pour les [automates](bestiaire.html#atelier), place le noyau sur la visée, garde les appuis sur le sol et prolonge chaque partie mobile dans son propre calque. Préserve la lecture des préparatifs en lumière faible.

#### Gantelets en volume

[Examiner le gantelet de Neris](gantelets.html?driver=neris_vale&mode=fps&phase=reload&frame=3&suit=cross&sky=dusk&rig=12-04-3&aa=0) · [Exporter les 40 poses par calque](terrasses/gantelets.md#atelier-hors-ligne) · [Récupérer les modèles des 81 Passeurs](terrasses/gantelets.md#modèles-en-volume)

Pour les **81 Passeurs originaux**, ouvre **Système → Affichage et interface → Qualité graphique → Gantelets en volume**. Équipe la tenue Nexus ou Crossover dans le vestiaire, puis lance Extinction. Les voyants arrière se rallument pendant la récupération. Ils virent au rouge à vide. Le poignet gauche revient poser une cellule pendant la recharge. Les cinq segments du cadran au bas de la vue indiquent la disponibilité de l’action. Lis le nombre de munitions dans le HUD.

Chaque garde suit une découpe personnelle, du pavillon de sonar de Neris aux nœuds de Sumaq. Le médaillon reprend le sceau de l’atelier qui signe la tenue. Les trois réglages de la tenue commandent les inserts sur le médaillon, les attaches de manche et le sélecteur au dos de l’outil. Le style d’action reste lié à la spécialité du porteur ou à l’arme temporaire en main.

Le vingt-deuxième pivot porte un insigne sur le bord du brassard. Il indique le monde du porteur dans ses deux tenues. Neris garde ainsi le nautile de Thalassa même lorsqu’elle porte les couleurs d’un autre atelier. Le chronomètre de Meridian Clockwork possède dix dents et le sablier du Méridien Creux laisse tomber trois grains. Garde le vide entre la garde et l’insigne pour les distinguer à la taille du HUD.

Les 22 pièces s’articulent dans un repère en centimètres. La projection utilise la profondeur des triangles. Avec l’éclairage avancé, **Relief et ombres douces** ajoute la matière, les ombres et l’occlusion, **Reflets et eau** règle les reflets rasants et **Halos lumineux** diffuse les inserts lumineux. L’heure de la partie règle la transition entre les quatre éclairages. Le profil de performance omet le suréchantillonnage.

La vue dessinée reste disponible pendant la préparation de la série, quand le navigateur ne peut pas activer les calculs en arrière-plan et quand l’option est désactivée. Le mode mouvements réduits garde une vue fixe avec l’alerte de réserve vide. Aucune tenue ni arme supplémentaire n’est débloquée par ces réglages.

Pour une plaque de refuge, ouvre [les émaux](extinction.html?maps&world=Mythos%20Primordia&sky=night). Dessine le motif sur une plaque de 96 × 192 px. Sépare les sept cartes aux mêmes dimensions. Garde la couleur de base sans éclairage dans l’albédo. Creuse les joints dans la hauteur et l’occlusion. Les normales donnent l’orientation du détail. Utilise la rugosité pour distinguer l’émail des bandes de métal. Réserve l’émission aux inserts lumineux. Une plaque ne doit pas recouvrir de volet mobile.

## Choisir le rendu

Ouvre **Système → Affichage et interface → Qualité graphique**. La météo peut se masquer séparément. Activer **Éclairage avancé** donne accès aux quatre groupes d’effets, à l’heure du ciel, au profil de rendu et à l’anticrénelage 3D. La Cité garde son horloge pour les rendez-vous, les commerces et les tournées d’observation. Les choix graphiques ne changent pas ces horaires.

| Réglage | Où regarder |
| --- | --- |
| Relief et ombres douces | Les gravures sur les abris et les arêtes proches du pont. |
| Reflets et eau | Les silhouettes renversées sur les surfaces d’eau. Le reflet du circuit contient le décor fixe, sans interface ni véhicules. |
| Brume et rayons | La profondeur du relief et les ouvertures du tunnel. |
| Halos lumineux | Les fenêtres et les inserts des plaques à la tombée du jour. |
| Anticrénelage 3D | Les diagonales sur le décor de jeu. L’interface vient se dessiner ensuite. |
| Heure du ciel | Le cycle de 144 secondes en 3D ou un moment fixe pour comparer deux éclairages. Le mouvement réduit fige le cycle et coupe les particules animées. |

Le [comparateur](index.html#eclairage) superpose deux captures de même taille. Pour juger la fluidité sur ton appareil, essaie aussi les profils manuels ou laisse le profil automatique ajuster le rendu en observant les durées des images.

| Profil 3D | Échelle de la scène | Largeur du reflet | Carte d’ombres du kart |
| --- | ---: | ---: | ---: |
| Qualité | 100 % | 1/2 | 1 024 px |
| Équilibré | 81 % | 1/3 | 768 px |
| Performance | 61 % | 1/4 | 512 px |

Ces proportions décrivent les cibles de rendu. Le navigateur peut plafonner la définition effective selon le type de vue, la densité de pixels et les capacités du matériel. La simulation, les collisions et les coordonnées de visée demeurent communes aux trois profils.
