# Les quatre terrains d’un quartier

[Ouvrir l’atlas interactif](terrains.html) · [Jouer dans le souterrain du Nexus](interieurs.html?world=Nexus%20de%20Convergence&depths=1) · [Guide de la Cité](CITE.md) · [Retour à la bible](index.html)

Tape le nom d’un univers, d’une borne ou d’un terrain. Les flèches parcourent les résultats. Compare le départ du kart, les accès sous la passerelle, les obstacles du FPS et les enchaînements du RPG. Les liens en bas de page ouvrent directement le quartier, son annexe ou son comptoir. Conserve les fichiers HTML ensemble après décompression.

Les quatre vues de l’atlas sont extraites du moteur. La vue tactique trie les surfaces par hauteur et permet d’isoler chaque calque. Le plan du FPS se lit de gauche à droite. Les deux bornes du RPG peuvent être essayées ici sans dépenser de tour en jeu. Les plans sont des schémas de jeu. Le tracé par segments, les symboles et les couleurs de lecture simplifient le rendu.

| Couverture du catalogue complet | Précédemment | Maintenant | Gain |
|---|---:|---:|---:|
| Circuits d’univers dédiés | 100 · 19,05 % | 525/525 · 100 % | 425 |
| Résonance en FPS | 107 · 20,38 % | 525/525 · 100 % | 418 |
| Plateaux tactiques dédiés | 41 · 7,81 % | 525/525 · 100 % | 484 |
| Expéditions avec bornes dans le simulateur RPG | Sélecteur absent | 525/525 · 100 % | 525 |
| Univers avec mission de campagne RPG à bornes | 24 · 4,57 % | 239/525 · 45,52 % | 215 |
| Annexes avec descente, gardien et tenue locale | 0 | 525/525 · 100 % | 525 |

Le jeu utilise les mondes installés et visibles du profil. Les chiffres indiquent la présence et le fonctionnement d’une mécanique. Les déclinaisons de la Cité utilisent ses relevés, les noms de ses deux relais, son climat et son itinéraire. Ce travail laisse ouverte la revue artistique de chaque adaptation et la difficulté de chaque rencontre.

## RPG

Ouvre **Combat personnalisé → RPG → CPU → Arène**. Dans **Expédition RPG · quartier**, cherche un lieu, puis choisis son univers parmi ceux des personnages disponibles. La première option conserve le stage de départ. Le menu annonce les trois effets, la pression adverse éventuelle et le bonus de liaison. Le mode à deux joueurs garde ses règles.

Lorsque tu prépares une attaque simple ou secondaire, choisis une borne avant de valider la cible. Une commande annulée laisse la borne intacte. Chaque borne peut servir une fois. La deuxième borne met fin au circuit et débloque la liaison si tu as suivi la flèche. Retarder les adversaires agit sur les jauges des ennemis sans action engagée. Un bouclier réduit le prochain impact et bloque le choix d’une autre borne jusqu’à cet impact.

**Exemple jouable** · Dans [Liaison des hangars](terrains.html?world=Halo), la Rampe d’extraction apporte 21 points de spécial à l’équipe et avance la jauge adverse de 15. Le Pont de relève donne 20 ATB et, joué juste après la rampe, réduit le prochain impact de 63 %. Le Parvis du hangar Pélican permet de récupérer 14 % des PV. En pratique, choisis en fonction des jauges et du nombre de blessures.

Le simulateur teste six couples ordonnés par univers, dont trois avec bonus. Les positions et l’ordre des bornes viennent des deux relais et de la deuxième promenade. Les cinq balises de traversée déterminent l’orientation et les valeurs des effets. Neuf familles d’épreuves répartissent vitesse, soin, recharge, pression et bouclier.

**Campagne** · Le relevé de `OC_CAMPAIGN_MISSIONS` et de `getExpandedStages()` donne 383 missions à bornes réparties dans 239 univers. Les quatre rencontres scénarisées du Nexus et les 23 plans originaux gardent leurs propres règles. Les tutoriels, scènes protégées et épreuves pacifiques restent à part. Il reste 286 univers sans cette mécanique en campagne. Le simulateur n’ajoute aucune récompense de campagne.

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
