# Multiverse Breach · Audit des 525 Trames

**15 décembre 2026 · Branche `gameplay-continuation` · Jeu audité au [commit bc4a63a76](https://github.com/darknigthmare/multiverse-breach/tree/bc4a63a76c8b4f69d8b728208f763767282f69d7)**

[Atlas interactif hors ligne](index.html) · [Tableau des 525 univers](univers.csv) · [Bible du jeu](../../BIBLE_JEU.md) · [Reproduire les mesures](#reproduire-les-mesures)

**Le premier chantier est de rendre les promesses du jeu vérifiables en partie.** La collection propose déjà un équipement pour chaque Trame. Un joueur qui équipe un soin peut pourtant déclencher des dégâts. S’il obtient une apparence, ses couleurs peuvent rester identiques. Et dès la première visite, le Nexus l’invite à ouvrir une rubrique vide. Ces écarts touchent directement le choix de l’équipe, la valeur d’un booster et la confiance dans A.R.C.A.

Je commencerais par l’accès au jeu sur mobile, les effets des objets et la transparence des récompenses. Ensuite, je prendrais **Ilyr** comme première Trame à terminer de bout en bout. Ses illustrations sont complètes, deux missions de Cité existent et les cinq signatures du Concordat fournissent une règle locale précise à faire jouer. Le plan de recette est en fin de rapport.

## Ce que couvrent les chiffres

L’édition complète inclut 505 packs, dont 504 univers optionnels utilisables en jeu. Cloud Meadow reste hors du catalogue jouable. Au départ, le Nexus et les 20 mondes originaux de la campagne sont hors du masque des DLC. Les 71 fiches de ce périmètre ne sont pas toutes acquises. L’Ancre du joueur s’ajoute aux 1 911 personnages du catalogue pour les illustrations, les apparences et les arcs personnels.

Chaque pourcentage porte sur la question de sa ligne. Les colonnes utilisent le même indicateur. Une fiche dédiée ne garantit ni le bon comportement en partie ni une fidélité visuelle approuvée. Additionner ces pourcentages donnerait une mesure trompeuse de la finition.

| Couverture | Nexus et 20 mondes | 504 univers optionnels | Ensemble |
|---|---:|---:|---:|
| Entrée dans un catalogue de missions locales | 21/21 · 100 % | 504/504 · 100 % | 525/525 · 100 % |
| Introductions personnelles hors formule commune | 1/72 · 1,39 % | 37/1 840 · 2,01 % | 38/1 912 · 1,99 % |
| Objet événementiel avec au moins une voie dédiée | 1/21 · 4,76 % | 31/504 · 6,15 % | 32/525 · 6,10 % |
| Univers avec au moins une mission personnelle en Cité | 3/21 · 14,29 % | 2/504 · 0,40 % | 5/525 · 0,95 % |
| Fiche de circuit dédiée | 1/21 · 4,76 % | 29/504 · 5,75 % | 30/525 · 5,71 % |
| Kits FPS sans alerte d’action générique | 71/71 · 100 % | 163/1 739 · 9,37 % | 234/1 810 · 12,93 % |
| Carte de palette en booster qui modifie une couleur | 60/126 · 47,62 % | 36/1 840 · 1,96 % | 96/1 966 · 4,88 % |
| Sujet avec une tenue à sprite fixe équipable | 3/72 · 4,17 % | 3/1 840 · 0,16 % | 6/1 912 · 0,31 % |
| Illustrations CG prévues et livrées | 1 077/1 077 · 100 % | 875/27 595 · 3,17 % | 1 952/28 672 · 6,81 % |
| Profil musical explicite, après normalisation | 1/21 · 4,76 % | 75/504 · 14,88 % | 76/525 · 14,48 % |

L’atlas permet de chercher un personnage, un univers, un lieu, un objet ou un numéro de mission. Il indique les noms concernés par les alertes FPS, les sprites de secours et les restrictions de porteur. **41 fiches comportent une recommandation éditoriale spécifique**, dont les 21 du jeu de base. Les 484 autres proposent un contrôle construit à partir des données de la Trame. Aucune de ces propositions ne devient canon par cet audit. Les textes affichés dans les extraits du jeu gardent leur orthographe d’origine.

## Priorités pour le joueur

| Ordre | Constat et impact | Critère de sortie proposé |
|---|---|---|
| P0 si le stockage échoue | Le bandeau de sauvegarde intercepte la création du profil ou sa poursuite. | Conserver l’alerte, l’export et le blocage des achats. Pouvoir atteindre chaque commande sans masquer l’état de la sauvegarde. |
| P1 · première mission | 6 cartes sur 10 affichent zéro sur une Trace neuve. La première ouvre 0/0. | La première action utile rejoint la Cellule Zéro. Chaque rubrique vide explique le prérequis et propose l’action correspondante. |
| P1 · combat | 493 objets sur 525 suivent la même branche de dégâts. Certains promettent des soins. | Pour chaque effet, vérifier porteur, cible, coût, résultat puis reçu en RPG, Mêlée et Tactique. Signaler les cas volontairement communs. |
| P1 · collection | 1 870 palettes de booster ne changent aucune des quatre couleurs du personnage. | L’aperçu et la fiche de récompense distinguent variante visible, effet, illustration et droit futur. La sélection persiste après rechargement. |
| P1 · incarnation | Des règles de nom confondent des mondes. 101 fiches non combattantes portent la consigne « Vaincre ». | Priorité à l’identifiant exact. Vérifier pour chaque cas qui agit, qui est protégé et quelle action valide l’objectif. |
| P1 · lisibilité | L’option de texte à 150 % laisse inchangées les dix cartes de missions. | Titres, descriptions, cibles tactiles et défilement restent utilisables à 320 px et en paysage, au clavier et au toucher. |
| P2 · variété et retour | Les sept modes sont présents. Une part importante des parcours, des renforts et des récits utilise un modèle commun. | Une loi locale modifie un choix de jeu, sa présentation et la conséquence retrouvée au Nexus. La reprise garde ce choix. |

P0 désigne ici un obstacle au parcours dans les conditions reproduites. P1 couvre un choix erroné ou une fonction inaccessible. P2 regroupe l’approfondissement et les contrôles qui restent à mener. L’ordre tient compte de la gravité et du nombre de joueurs susceptibles de rencontrer le problème.

### Accueil, menus, HUD et accessibilité

- **Trace neuve.** Dans Chromium, terminer le prologue et ouvrir Opérations sans filtre. Les quatre cartes non vides proposent 2 missions de campagne, 9 missions annexes, 60 missions des mondes OC et 16 arcs de faction. « Missions des univers » reste à 0/0 après « Afficher toutes les missions ». Montrer la prochaine directive à la place d’un faux problème de recherche. Distinguer « Trame en réserve », « allié requis » et « aucun résultat ». Garder l’activation des DLC volontaire. [Écran des cartes](1280-nexus-fr.png) · [Résultat après réinitialisation](1280-reinitialise-fr.png).
- **Stockage saturé simulé.** Avant chargement, faire lever une `DOMException` de type `QuotaExceededError` par `Storage.prototype.setItem` dans un contexte de test isolé. À 320 × 640, le clic sur « Nouvelle Trace » atteint l’export. À 844 × 390, le bandeau recouvre « Continuer en local » au profil. Réserver la place du bandeau, permettre son repli et expliquer le risque d’une session volatile. [Portrait](320-quota.png) · [Paysage](844-quota-profile.png).
- **Lecture.** À 320 × 640, la racine passe de 16 à 24 px. Les 10 titres restent à 11 px et les 10 descriptions à 10 px. Passer ces textes à une taille relative et tester les traductions longues. Le passage du prologue à la carte mentionne tour à tour Cité-Mosaïque et Nexus. Nommer la destination réelle de la commande.
- **Manette simulée.** Environ 22 lectures de `getGamepads` en 380 ms au titre et dans Options, aucune au profil, au prologue, au Nexus et dans son lanceur. Les lecteurs en Combat, Course et Mêlée et l’invocation RPG existent. Vérifier le parcours complet depuis le titre avec retour du focus, changement de mode, pause et déconnexion physique.
- **Tutoriel.** La directive d’Atrium et le guide local de la Cité existent. La séquence complète de la Bible reste à démontrer avec balise, équipement, composition, simulation, archive puis départ. Ajouter une reprise à l’étape utile depuis le Journal.

Sources dans `src/App.jsx` lignes 300, 1811–1821 et 2668–2677, `src/components/HubScreen.jsx` 9398–9402 et 10902–10945, `MissionDirectory.jsx` 80–82, `IntroSequence.jsx` 616 et 689–693, `GameDisplaySettings.jsx` 72–74 et `NexusGamepad.jsx` 93.

### Objets, équipement, boosters et personnalisation

Le Journal indique une voie de recrutement pour **1 911/1 911** fiches dans une simulation après six étapes, tous les univers visibles. Le Portail référence **1 906/1 906** recrues hors cinq exclusivités de campagne et **1 587/1 587** équipements. Les 529 offres locales relevées hors offre multi ne sont pas toutes simultanément disponibles. La rotation, la propriété, le prix et la composition active restent déterminants.

**Essai des objets.** Le sélecteur trouve 26 effets directs seuls, 4 signatures seules, 2 combinaisons et 493 effets génériques. Pour ces derniers, les trois moteurs ont reçu chacun une scène minimale avec deux adversaires vivants et un KO. Les **1 479 appels** demandent tous 120 de base par cible vivante et laissent les PV du héros inchangés. Les défenses finales et l’accès en mission ne sont pas simulés. Un effet générique convient parfois au texte. Les exemples suivants justifient une vérification avant toute extension.

| Objet ou Trame | Décalage observé | Test à écrire |
|---|---|---|
| Festin de monstre · Dungeon Meshi | La description annonce un soin et un bonus au groupe. | Comparer PV et bonus de chaque allié avant et après le repas. |
| MedPod urgence · Prometheus | La description annonce un soin et une purge. | Partir d’un allié blessé avec un état négatif et contrôler les deux résultats. |
| BlazBlue | La version française annonce 50 PV volés, l’anglaise 50 %. | Fixer l’unité puis vérifier les limites de soin et la traduction. |
| Cube · Portal | Chell, Atlas et P-Body disposent de la signature. Les sept autres porteurs testés passent par le comportement générique. | Prévisualiser l’effet selon le porteur sélectionné. |
| Les 20 Trames originales | Leurs 20 objets passent tous par les dégâts communs. | Partir du texte d’effet et des règles de chaque monde, puis documenter les écarts de la Compression de Résonance. |

**Valeur des récompenses.** Les cinq cartes, la protection après six échos et les remboursements restent un circuit distinct du bonus de garde-robe. Les prix sont de 80 ou 100 fragments et la conversion des doublons plafonne à 70 %. Mesurer le temps pour obtenir un premier objet désiré et une première variante perceptible sur trois profils, avec le jeu de base, une Trame optionnelle, puis le catalogue complet. La répartition des cartes ne permet pas de déduire cette durée.

- 98/1 973 apparences de palette modifient au moins une couleur, soit **4,97 %**. Cela touche 97/1 912 sujets. En booster, 96/1 966 modifient une couleur. Le contrôle compare `primaryColor`, `secondaryColor`, `weaponColor` et `color`, sans présumer du rendu à l’écran.
- Le groupe multi complet contient **20 157 droits** de tenue, dont 12 104 destinés aux adversaires. Les 8 053 droits de héros testés donnent **0 tenue directement équipable** par cette voie. Le vestiaire indique déjà l’attente. Montrer cet état avant ouverture et au reçu.
- Par une autre voie, **48 tenues à sprite fixe** sont reconnues pour six personnages dans trois univers. Les trois éditions Nexus de Mirelle, Seraphine et Bastion associent scène et sprite. Vérifier au retour de mission le portrait, la silhouette, la direction, la conservation du titre, de la bannière et du HUD, et le rétablissement après une scène à apparence imposée.

Sources dans `src/components/GameCanvas.jsx` 2077–2088, `src/game/signatureCatalog.js` 17–51, `engineRpg.js` 2102–2110, `engineSmash.js` 1462–1470, `engineTactics.js` 3953–3961, `narrativeSystems.js` 579–597, `wardrobe.js` 118–137, `wardrobeBoosterRewards.js` 26–58, `portalBoosterEconomy.js` 1–12 et `src/components/PortalScreen.jsx` 1166 et 1524–1546.

## Récit, continuité et identité des mondes

La [Bible](../../BIBLE_JEU.md#3-lois-du-monde-et-canon-original) donne une règle utile à toute l’équipe. A.R.C.A. conserve les traces. La Compression de Résonance ajuste l’échelle de puissance en conservant rôle, capacité signature et faiblesse. Le Sans-Auteur vient de la pression causale de la Route X sacrifiée, dont l’Archive a effacé les noms. Veyr lui a donné passage. Une simulation du Nexus peut donc rapprocher deux univers tout en laissant visible la frontière entre leur histoire d’origine et l’adaptation.

| Domaine | Relevé | Ce qui reste à faire |
|---|---|---|
| Campagne | Six actes narratifs, prologue compris. Douze missions principales, quatre dénouements de trois scènes chacun. | Suivre un nom de la Route X depuis le prologue jusqu’au témoignage final et à son inscription dans la Chronique. |
| Conséquences | La fin ajoute historique et titre et rééquipe une même tenue. Aucun usage direct de `endingId` trouvé dans la simulation de la Cité. | Donner à chaque fin un écho consultable. Si la Cité est dissoute après « Rompre », expliquer la revisite comme mémoire archivée. Rejouer une fin sans écraser silencieusement la tenue choisie. |
| Personnages | 1 912 arcs pour 1 912 sujets. 1 874 introductions, soit 98,01 %, réemploient la même formule. Les 71 héros de base la partagent. | Écrire pour chaque arc prioritaire un conflit propre, un acte jouable et une trace durable. La formule repérée ne mesure ni les autres dialogues ni les variantes de terrain. |
| Non-combattants | Les 101 fiches marquées `nonCombat` dans 46 univers ont une mission personnelle qui exige ce héros et contient « Vaincre ». | Relire les rôles, par exemple Brigid Tenenbaum dans BioShock et Kouta dans Elfen Lied. Tester soutien, enquête, médiation ou escorte selon le dossier. Il s’agit d’un écart de consigne, sans preuve de blocage systématique. |
| Liens | 41 arcs d’univers concernent 48/525 mondes distincts, soit 9,14 %. Il existe aussi 16 arcs de faction, 16 missions de fusion et 4 arcs de trio. | Réserver les croisements à des règles ou dilemmes compatibles. Protéger la progression d’un monde quand un autre est désactivé. |
| Codex | 102/525 descriptions françaises, soit 19,43 %, contiennent la clause « sa continuité verrouillée ». | Remplacer cette clause par la version, le lieu, le conflit et la règle locale. Pour Torbahead, le message quotidien et les remixes donnent déjà des indices. |
| Localisation | 224/224 chaînes bilingues de missions et 48/48 de fins ont un champ anglais rempli dans la structure parcourue. Les 20 mondes originaux ont chacun un résumé et un descriptif d’objet identiques en FR et EN. | Traduire en priorité ces 40 paires. Relire accents, apostrophes et noms propres dans les textes de campagne. Tester les valeurs d’effet et les unités dans les deux langues. |

Les 50 règles de finale `nonCombatFinal` et les 5 `stageSetpiece` indiquent des intentions distinctes. Les 39 courses panoramiques répondent encore à un autre filtre. Garder ces périmètres séparés. Pour une Persona de Résonance, privilégier une épreuve de rythme, de présence ou de synchronisation quand le dossier l’appelle. L’arc de Saturnin est un exemple utile de personnage protégé distinct de l’équipe déployée.

Sources dans `src/game/ocCampaign.js` 301–922, `src/App.jsx` 1119–1159 et 2171–2197, `src/game/narrativeSystems.js` 368–575, `characterArcStage.js` 9–41, `missions/missionAccessRules.js` 176–182, `lore.js`, `expandedUniverses.js` et `src/components/HubScreen.jsx` 6414–6601.

## Les sept modes

Le [bilan des niveaux](../../development/BILAN_NIVEAUX_2026-12-15.md) documente déjà les portes mobiles en FPS, les deux voies du rallye, les traversées dans les deux sens et les nouvelles règles de campagne. Ses huit victoires guidées en FPS, ses 531 circuits et ses 1 058 traversées simulées sont des résultats antérieurs. Les 525 courses ci-dessous excluent les six circuits historiques.

### RPG, Tactique, Combat et Mêlée

**1 810/1 810 combattants ont leurs quatre commandes.** Pour 59 des 492 univers ayant plusieurs combattants, soit 11,99 %, tous les personnages partagent le même profil simplifié des quatre actions. Le contrôle compare l’effet, la forme et le mode de livraison. Vérifier ensuite coût, portée, puissance et effets conditionnels avant de conclure à un doublon. Commencer par Extreme Ghostbusters et Godzilla.

Le test de terrain libre utilise le sélecteur automatique, sans nom de mission ni adversaire imposé. Les campagnes scénarisées peuvent choisir un tout autre terrain.

| Mode | Constat | Travail utile et critère de recette |
|---|---|---|
| RPG | 434/1 810 partenaires explicites, 1 317 renforts choisis automatiquement dans le groupe local, soit 72,76 %, et 59 autres manifestations. Zéro partenaire hors univers. Les 18 soutiens non combattants restent non offensifs. | Fixer le lien d’incarnation lorsque le renfort est narrativement déterminant. Mélanger l’ordre du catalogue et vérifier partenaire, cible et effet. |
| RPG · sites | Les 34 profils récents réutilisent des positions. Les choix de terrain du Nexus ciblent 8801, 8804, 8807 et 8809. | Donner au moins deux usages à un repère local, avec coût prévisualisé, effet vérifiable et retour visuel. Tester le changement de cible et l’annulation. |
| Tactique | 137/525 sélections sur la grille d’entraînement, soit 26,10 %. 28/525 terrains ont une source exactement égale à l’univers, soit 5,33 %. | Dans Ghost in the Shell, « hell » dans « Shell » déclenche le terrain d’horreur avant la règle cybernétique. Privilégier l’identifiant exact. Rejouer déplacement, orientation, vision, décision et objectif. |
| Combat A.R.C.A. | 342/525 choix sur Ponts croisés, soit 65,14 %. Les variantes de sol restent actives. | Déduire les sorties de coin et le rythme vertical de l’architecture locale. Tester les deux côtés, deux tailles de personnages, la garde et le changement de combattant. |
| Mêlée | 109/525 arènes plates d’entraînement, soit 20,76 %. 522/525 profils d’événement utilisent `arca-field`. L’événement peut être inactif ou modulé. | Vérifier la règle `/ring/` qui sélectionne `split_pit` pour Bring Me the Horizon et The Lord of the Rings. Réserver les événements narratifs à la variante appropriée et préserver les règles compétitives. |

28 mondes avec combattants cumulent les trois terrains communs, notamment le Nexus, BioShock et Deus Ex. Dans le catalogue de combat personnalisé, 94 mondes n’ont pas d’entrée de bestiaire, dont 73 avec combattants. Vérifier la disponibilité réelle d’une opposition ou d’un objectif adapté avant de demander de nouveaux adversaires.

Sources dans `src/game/combatIdentity.js` 112–151 et 293–375, `engineRpg.js` 876–899, `recentUniverseLevels.js` 131–154, `rpgNexusTerrain.js` 4–58, `customBattle.js` 109–132, `tacticsBattlefields.js` 346 et 466–493, `fighterArena.js` 8–37, `smashArenas.js` 803–856 et `melee/stageTopologyCatalog.js` 146–176.

### Extinction · FPS

- **Actions.** 1 810/1 810 profils admissibles ont quatre actions. 11 profils sont écrits pour le mode, 223 sont adaptés sans alerte et **1 576/1 810, soit 87,07 %**, ont au moins une action marquée pour relecture. Les trois combinaisons de types d’action les plus fréquentes couvrent 1 431 profils sur 1 810. Les coûts et les paramètres peuvent différer. Les 101 personnages exclus ne constituent pas un retard de production.
- **Niveaux.** Quatre variantes avec terrain classique ou à écluses. Le choix des fonds varie selon l’univers. La géométrie est sélectionnée par variante et règle de terrain. Créer des décisions de circulation propres au lieu. À Thalassa, relier une écluse au registre des marées. À Méridien Creux, donner au raccourci une fenêtre annoncée par le Grand Cadran.
- **Caméra et HUD.** Trois sources partielles de mains, soit **0,17 %** des profils admissibles. Une apparence active peut conduire au schéma de secours. Contrôler séparément mains, costume, sol sous le joueur, murs, horizon, indication de capacité et lisibilité de l’objectif. Rejouer les deux ordres d’ouverture et l’extraction sur écran étroit.

Sources dans `src/game/extinctionArena.js` 31–123, `extinctionFighterProfiles.js` 237–282, `extinctionSignatures.js`, `extinctionContent.js` 35–55 et `src/components/HubScreen.jsx` 3810 et 4020–4021.

### Kart

Les 525 circuits d’univers ont un objectif classique de podium. Le contre-la-montre et le rallye existent séparément. Quinze modèles de tracé alimentent l’ensemble. Les 30 fiches dédiées suivent 14 suites de points centrales distinctes. **0/525** validée par le champ de revue de fidélité. Une piste peut varier en largeur, repères et texture tout en partageant son axe.

1. Les 525 rallyes combinent ralentissement et glace, même en Infernum. Y transformer la zone de glace en clause de péage annoncée par le décor. Mesurer les temps des deux voies et la possibilité de revenir sur le circuit après une erreur.
2. **429/1 911 véhicules** ont une identité individuelle, soit 22,45 %. Les 1 911 pilotes utilisent encore la pose d’attente du personnage. Garder indépendants le pilote assis, le châssis, les roues, les ombres de contact, la route, l’accotement, les accessoires et le fond. Contrôler l’assise et le changement de direction en virage.
3. Vérifier le sol depuis la grille, au sommet d’une rampe, à la réception et après redimensionnement. Examiner continuité des textures, profondeur, occlusion, bord de piste et hauteur de caméra. La simulation d’une trajectoire ne prouve pas que le sol est visible sous tous les angles.

Sources dans `src/game/kart/kartTracks.js` 36–53 et 195–280, `kartTrackDesigns.js` 67–100, `kartRoster.js` 54–82, `kartRally.js` 6–43 et `src/game/engineRace.js` 608–617 et 689–695.

### Cité-Mosaïque

Les 525 quartiers disposent d’un tracé d’obstacles. Le système de lieux attribue 12 fiches dédiées, 6 descriptions de famille et **507 libellés génériques**. Les trois points de vue reposent sur deux agencements de coordonnées. Ces mesures décrivent des couches différentes de la ville.

Les 44 missions personnelles accessibles dans la sonde avec tous les habitants débloqués se répartissent entre **36 au Nexus**, 2 à Ilyr, 2 à Valedor, 2 dans Halo et 2 dans Alien. Les 1 587 vitrines exposent des archives. Le dialogue d’archive spécifique du Nexus concerne dix résidents. Distinguer une visite, une vitrine, une traversée chronométrée et une histoire personnelle dans les compteurs.

- **En premier**, personnaliser les 18 mondes originaux de campagne sans mission d’habitant. Partir d’un habitant, d’un lieu traversable et d’un objet déjà répertorié. Retrouver un changement après transmission et rechargement.
- **Dans les familles**, vérifier l’ambiance et le type de lieu hérités de Final Fantasy VII pour VIII, XIII et XV. Les circuits distinguent déjà Balamb Garden, Hanging Edge et Insomnia. Comparer les silhouettes et les itinéraires avant de choisir les repères urbains.
- **Au retour**, vérifier l’accès par proximité réelle, les deux sens de circulation, la sortie d’un dialogue et la persistance de la conclusion quand le DLC est mis en réserve puis réactivé.

Sources dans `src/game/mosaicUniversePlaces.js` 16–29 et 48–58, `mosaicCityLayout.js` 93–125, `mosaicCityAtlas.js` 71–91, `mosaicCityJourneys.js` 8–21, `mosaicCharacterMissions.js` 236–264 et `mosaicResidentDialogue.js` 4–13.

## Illustrations, sprites, effets et son

La Bible artistique classe 84 sujets de 25 univers comme originaux du projet. Ce périmètre comprend quatre univers optionnels en plus du jeu de base. La catégorie d’un sujet dans le plan de production ne qualifie pas la propriété de l’univers entier. Les 72 sujets de base comptent 1 077 CG et les 12 autres sujets classés originaux en comptent 180.

| Élément contrôlé | Couverture | Limite ou manque |
|---|---:|---|
| CG des sujets originaux | 1 257/1 257 · 100 % | La pose, la lisibilité et l’adaptation en jeu demandent une revue distincte. |
| CG des autres sujets | 695/27 415 · 2,54 % | 402 univers sur 525 n’ont aucune CG du plan. |
| Sujets avec série complète | 111/1 912 · 5,81 % | 1 525 sujets vierges et 276 commencés. |
| CG13, variante de genre ou tenue | 110/1 911 · 5,76 % | Un cas hors périmètre. Une CG13 ne fournit pas automatiquement une tenue jouable. |
| Éditions Nexus équipables parmi les originaux | 3/84 · 3,57 % | Passer par une silhouette, une fiche de tenue et un aperçu avant de produire les poses. |
| Planche de base lisible | 1 893/1 912 · 99,01 % | 19 sujets dans 9 univers sans source active. Le rendu de secours peut être un buste ou une silhouette. |
| Lignes dédiées sur la première planche | Attaque 606/1 912 · 31,69 %, défense 7/1 912 · 0,37 %, soutien 3/1 912 · 0,16 % | Des animations supplémentaires peuvent être fournies par le mode. |
| Atlas de présentation résolus | 666/1 912 · 34,83 % | 635/1 810 chez les combattants. Le rendu peut écarter une incarnation ou une planche en quarantaine. |
| Mêlée native, 45 lignes distinctes | 18/1 912 · 0,94 % | 19 manifestes lisibles, dont celui de l’Ancre qui réutilise des lignes. |
| Sorties attendues du manifeste de sprites | Ennemis 736/1 518 · 48,48 %, boss 816/1 506 · 54,18 % | Les chemins alternatifs restent à contrôler en jeu. Le boss historique de clé « Matrix » est hors agrégat. |

**File de production.** Sur 26 720 CG restantes, 26 427 attendent une référence, 193 un descriptif de personnage, 19 portent un refus et 81 sont prêtes au regard du plan. Les 81 se répartissent entre Teen Titans (18), Half-Life (14), Stargate (11), Star Wars (10), Lilo & Stitch (10), Metal Gear Rising (9) et The Dark Knight (9). Vérifier incarnation, provenance, autorisations et besoins en jeu avant d’engager ces lots.

**Priorité au rendu jouable.** Pour les 19 personnages sans source, conserver les quarantaines jusqu’à validation des remplacements. Examiner d’abord les neuf univers du filtre « Planche de base en attente ». Pour chaque remplacement, vérifier transparence, points d’appui au sol, échelle, continuité des poses, orientation, ombre et costume. Comparer capture de référence, vue normale et vue réduite. Dans le kart et le FPS, tester les couches séparées et la profondeur en mouvement.

**Audio.** 525/525 profils musicaux se résolvent. Parmi les 449 procéduraux, 329 utilisent la famille `nexusArchive` avec des variations. Une famille partagée ne signifie pas que deux morceaux sont identiques. En revanche, Doom Sweeper — Safe Apocalypse et Doom obtiennent exactement `mus-doom`. Séparer l’identité de Paper Dog par une clé explicite. Vérifier une transition par quartier et par niveau de tension en Extinction, la reprise après perte de focus, la hiérarchie des sons de confirmation et les indications visuelles équivalentes.

Sources dans le [bilan artistique](../../cg/BILAN_APOGEE_2026-12-14.md), `scripts/auditCgBibleProgress.mjs` 112–188, `src/game/nexusEditions.js`, `spriteAssets.js` 1082–1125 et 1197–1233, `runtimeSpriteQuarantine.js` 19–31, `combat/characterAnimationCatalog.js` 90–107, `renderer.js` 743–786, `stageMusicProfiles.js` 747–852 et `src/App.jsx` 1740–1749.

## Sauvegarde, performance et diffusion

| Domaine | Vérifié | À vérifier avant diffusion |
|---|---|---|
| Reprise | Profil, langue et prologue à la scène 02 retrouvés après rechargement sur 3/3 formats Chromium. Tests de garde locale, migration et réconciliation inclus. | Fin et dépense concurrentes dans deux fenêtres, avec et sans Web Locks. Restaurer un export et reconnecter le cloud après une divergence réelle. Le risque sans verrou reste théorique. |
| Chargement | Au titre après 2 s sans interaction sur un profil neuf à 390 × 844, 27 scripts demandés, 41 873 128 octets bruts, 7 724 028 estimés en gzip niveau 6. Le rendu et les sprites représentent 82,6 % du brut. | Charger les données des modes à la demande puis mesurer sur téléphone réel le délai jusqu’à la première action, la mémoire, les saccades en partie et les retours répétés au Nexus. Ces tailles locales ne mesurent ni le débit CDN ni les images par seconde. |
| Portabilité | 15 workflows installent Chromium. Aucune mention de Firefox ou WebKit dans les workflows examinés. | Rejouer profil, première mission, pause, reprise audio, plein écran, toucher simultané et changement de périphérique sur Firefox, WebKit, téléphone et tablette. |
| DLC | 505/505 packs inclus dans la distribution complète. Le registre distingue déjà les états dans son aide. | Afficher ensemble installé, activé et acquis. Tester une installation réduite, le retrait d’un pack équipé et la restauration des équipements et de la progression. |
| Fichiers | 21 151/21 151 sources locales régulières contrôlées, sans pointeur LFS ni collision d’URL. Contrôle des en-têtes uniquement. | Valider la compilation de production, les URL publiées, la stratégie de cache et un chargement à froid. Un push sur cette seule branche ne lance pas le workflow de production réservé aux PR et à master. |
| Provenance | Des statuts de création et une [attestation spécifique](../../licensing/SURVIVAURE_AUTHORIZATION.md) existent. Les 505 manifestes ne relient pas chaque pack à une décision de diffusion. | Relier version, source, statut et périmètre de diffusion. Une pièce absente du manifeste ne prouve pas qu’aucune autorisation n’existe. Prévoir aussi la [relecture culturelle de Kemet et Tawantinsuyu](../../original-universes/CULTURAL_REVIEW_KEMET_TAWANTINSUYU.md). |

Sources dans `src/game/localSaveGuard.js`, `src/App.jsx` 1566 et 1620–1622, `src/components/AppBootstrap.jsx`, `vite.config.js` 23–31, `src/game/dlcConfig.js`, `DLC/distribution.json`, `src/components/DlcInstallationPanel.jsx` 57–94, `scripts/auditLocalPublicAssets.mjs` 66–128 et `.github/workflows/production-build.yml`.

### Travaux sur une autre branche

Au relevé, `master` pointe sur `36aa8b278`. La [PR 36](https://github.com/darknigthmare/multiverse-breach/pull/36) ouverte à [c805d59d0](https://github.com/darknigthmare/multiverse-breach/commit/c805d59d0024c134620d1193f6b946717e02897b) suit une branche divergente. Elle annonce des décors pour Sulaco, Narcissus, Blast Pit et Prey, les apparences contextuelles de Ripley, Freeman et Naru, l’animation de Sarii et une correction du découpage du Feral. Les chiffres de cet audit excluent ces changements non intégrés. Éviter de refaire ces livraisons. Après intégration, reprendre 50101, 50102, 50103 et 50106 et vérifier tenue locale, compagnon, collisions et retour à l’apparence du joueur. La comparaison des branches ne valide pas la PR en partie.

## Ordre de réalisation proposé

1. **Rétablir le parcours.** Réserver la place de l’alerte, orienter la première action vers la campagne, appliquer le réglage de texte et annoncer les prérequis. Rejouer le prologue avec les DLC en réserve et un stockage saturé.
2. **Vérifier ce que promet une carte.** Couvrir les cinq exemples d’objets, puis les 20 mondes originaux. Afficher l’effet réel selon le porteur et séparer les droits futurs des apparences prêtes. Comparer inventaire, aperçu, simulation et reçu après reprise.
3. **Terminer Ilyr en premier.** Les missions 60160 à 60162 relient l’Assemblée orbitale, Nym et le Treillis. Avec Seyra Tal, proposer un choix de gravité qui modifie le passage et protège une délégation. Faire correspondre le Concordat Incompressible au renvoi de l’onde annoncé par la fiche. Conserver le noyau local sans humains. Retrouver le choix auprès d’un habitant puis dans la Chronique. Si le kart ou Extinction reprend le lieu, présenter la variante comme simulation A.R.C.A. Vérifier succès, échec, abandon, rechargement et absence de double récompense.
4. **Éprouver trois autres logiques.** À Meridian Clockwork, lire les contrepoids de la Grande Horloge. À Thalassa, restaurer un nom qui modifie la marée. Pour Saturnin, réussir par l’escorte. Ces cas permettent de tester un rythme, une conséquence environnementale et une identité protégée avant de généraliser.
5. **Décliner par incarnation.** Pour chaque fiche, relever version, interdit narratif, acte distinctif, lieu et conséquence. Faire relire les cas sensibles et conserver un statut séparé pour le texte, les fichiers, le comportement joué et la validation visuelle.

## Reproduire les mesures

Depuis la racine, utiliser les dépendances du dépôt, Node 22, l’édition complète et les fichiers publics. Les commandes écrivent dans un dossier de comparaison. Le CSV utilise UTF-8 et le point-virgule comme séparateur. Le HTML contient les données, les styles et la recherche. Sur GitHub, télécharger le fichier HTML pour l’utiliser hors ligne.

```sh
node --experimental-loader ./scripts/sourceSceneTestLoader.mjs scripts/auditTrames/index.mjs /tmp/audit-trames
node --test --test-concurrency=1 $(cat docs/audits/trames-2026-12-15/tests.txt)
node_modules/.bin/oxlint --max-warnings 0 scripts/auditTrames/*.mjs
```

- **Sondes.** Le [générateur](../../../scripts/auditTrames/index.mjs) croise cinq relevés par nom exact et vérifie les ensembles de clés. Les missions sources recensent campagne, catalogues historique et prioritaire, scènes sources et niveaux étendus avant filtrage du Hub. Les mesures de combat libre, de Portail et de Cité fixent un contexte commun aux mondes. La détection des effets dédiés lit les branches explicites des trois méthodes puis appelle le moteur pour le groupe générique. Ses assertions documentent le comportement de cette révision et devront évoluer si le mécanisme change.
- **Fichiers.** Les CG sont vérifiées par l’audit de production et ses empreintes. Les autres planches sont contrôlées par résolution de chemin et lecture des dimensions. Les statuts de décor `stageArt` décrivent les fiches du registre, sans analyse de l’image affichée.
- **Vérification de ce relevé.** 1 206 tests réussis sur 1 206, [39 fichiers uniques](tests.txt), sans échec ni saut. Analyse statique des scripts réussie. L’atlas a été chargé dans Chromium à 1 365 × 865, 390 × 844 et 320 × 640. Les 525 fiches à chaque largeur ont été contrôlées pour les débordements horizontaux, les valeurs invalides et les erreurs de script. Recherche sans accents, filtres, navigation et résultat vide ont été testés.
- **Parcours du jeu.** Compilation Vite locale identifiée par `build-info.json`, Chromium à 320 × 640, 844 × 390 et 1 280 × 800. Manette et défaut de stockage simulés. Les constats navigateur, les comparaisons GitHub et les recommandations éditoriales sont des relevés distincts des sondes de catalogue.
- **Limites.** Aucune partie complète dans chacun des 525 mondes, aucune certification externe de fidélité 1:1, aucune validation exhaustive des illustrations, du son ou de l’équilibrage. Pas de compilation intégrale de production, de déploiement, de test du cloud réel ou de mesure sur matériel mobile pendant cet audit.
