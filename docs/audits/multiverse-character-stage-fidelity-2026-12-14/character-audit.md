# Audit de continuation — personnages et dépendances des scènes

Date : **14 décembre 2026**. Base figée : `36aa8b2788352c7b122b358b49437f43b24cf1ac`.

**Le catalogue contient 1 912 héros et 3 024 ennemis/boss. Sur cette base, 1 476 acteurs ennemis résolvent chacun un PNG absent de l’inventaire Git complet. Trois héros Star Wars restent volontairement en quarantaine.** Les listes détaillées et les preuves sont dans [character-backlog.json](character-backlog.json).

Ce rapport décrit exclusivement la base `36aa8b2`. Les nouvelles images Naru/Sarii, les nouveaux décors et toute autre modification postérieure ou non commitée sont exclus. **Il ne constitue pas le bilan final du lot livré après cette base.** Aucun fichier runtime, aucune identité sauvegardée et aucune règle de combat n’ont été changés par cet audit.

## Périmètre et méthode

L’évaluation a chargé les modules JS/MJS/JSON directement depuis les blobs Git de la base, à l’aide de hooks de modules Node. Elle a donc utilisé les définitions et résolveurs de la base même si le worktree évoluait en parallèle. Les 1 652 modules chargés incluent les agrégateurs runtime, leurs DLC et les résolveurs de sprites.

L’inventaire provient de `git ls-tree -r -z --full-tree 36aa8b2788352c7b122b358b49437f43b24cf1ac` : **34 059 blobs**, sans troncature et sans demander la taille des médias. Le checkout sparse n’est jamais utilisé pour déclarer une absence. `scripts/exportAssetTree.mjs::projectExportAssetTree` projette les sources physiques `DLC/<propriétaire>/assets/**` et `public/**` vers leurs URL publiques ; `inspectActorRaster` teste ensuite ces URL. Le JSON conserve le commit, l’arbre Git et le SHA-256 de cet inventaire.

Les héros sont `createPlayerHero()` plus `HEROES_DB`. Pour chacun, tous les chemins retournés par `getHeroSpriteSheetSources` ont été contrôlés à l’état `idle` dans neuf contextes : auto, RPG, tactique, mêlée, Nexus, collection, HUD, FPS et kart. Cela vérifie la résolution de fichiers ; cela ne vérifie pas l’art adapté à chaque mode.

Les ennemis sont les entrées finales de `ENEMIES_DB` après les remplacements du catalogue : `monsters[]`, `bosses[]` et `worldBoss` lorsqu’il existe. Chaque ligne conserve l’univers réel de l’acteur, son nom, son éventuel ID, son emplacement dans le catalogue et le PNG attendu. `auditRecordKey` est une clé de localisation de l’audit ; **elle n’est pas un nouvel ID de jeu**. Un ID absent de la source reste `null`.

## Résultats reproductibles

| Mesure | Résultat sur la base |
|---|---:|
| Héros du catalogue | 1 911 |
| Ancre du joueur ajoutée au périmètre | 1 |
| Total héros / IDs uniques | 1 912 / 1 912 |
| Univers des héros | 525 |
| Ennemis, boss et worldBoss | 3 024 |
| Univers des acteurs ennemis | 431 |
| Acteurs ennemis au PNG absent | 1 476 |
| PNG ennemis attendus distincts absents | 1 476 |
| Absences dans monsters / bosses / worldBoss | 785 / 491 / 200 |
| Chemins retournés des héros absents dans les contextes testés | 0 |
| Héros avec source volontairement bloquée | 3 |
| Héros avec variantes officielles documentées | 51 |
| Liaisons de costumes officiels documentées | 345 |
| Nouvelles validations graphiques 1:1 produites par cet audit | 0 |

Le zéro sur les chemins des héros **n’est pas un taux de complétude graphique**. Les trois quarantaines retournent une liste vide, et les images présentes n’ont pas toutes été comparées à des références. Les animations, directions, transitions, costumes, mains FPS et positions de conducteur ne sont pas intégralement contrôlés ici. Les 345 liaisons de costumes documentent des associations ; elles ne sont pas comptées comme 345 tenues graphiques terminées.

Le JSON contient **les 1 476 lignes d’absence**, avec `actorId`, `actorName`, `universe`, `sourceRecord`, identifiants historiques éventuels, `expectedPublicPath`, source explicite éventuelle et grille attendue par le moteur. Ces absences de fichier ne prouvent pas une absence de gameplay : un rendu de secours peut exister.

### Univers concentrant le plus d’absences

| Univers | Acteurs au PNG absent |
|---|---:|
| Dino Crisis | 18 |
| Mass Effect | 17 |
| Harry Potter | 16 |
| Dead Space | 15 |
| Star Wars | 15 |
| Kaamelott | 14 |
| Portal | 14 |
| Metal Gear | 13 |
| Doom | 12 |
| BlazBlue | 11 |
| Discworld | 11 |
| Dungeon Meshi | 11 |
| Fallout | 11 |
| Guilty Gear | 11 |
| Payday | 11 |

La répartition complète par univers figure dans `missingEnemyActorsByUniverse`. Aucun personnage extérieur au catalogue n’a été inventé pour compléter ce décompte.

## Trois quarantaines à conserver

Source : `src/game/canonicalSpriteQuarantine.js`, avec la revue historique `docs/excel/star-wars-edition-sprite-review-2026-11-01.csv`. Les trois PNG archivés existent dans l’arbre. Leur rejet est une décision de référence visuelle ; ce ne sont pas des absences de fichier.

| ID exact | Incarnation | Motif enregistré |
|---|---|---|
| `ahsoka_padawan` | The Clone Wars - early Padawan, age fourteen | `WRONG_FANTASY_MAGE_STAFF_NO_GREEN_SABER` |
| `ahsoka` | The Clone Wars - Season 7, Siege of Mandalore | `WRONG_FANTASY_ROBES_NO_TWIN_BLUE_SABERS` |
| `darth_revan` | Star Wars: Knights of the Old Republic I - masked Darth Revan (Legends Sith) | `KOTOR_I_WRONG_RED_PURPLE_PAIR` |

La vérification de la base confirme que les neuf contextes testés renvoient une liste de sources vide pour chacune de ces incarnations. Les SHA-256 enregistrés par la quarantaine sont reproduits comme **empreintes historiques déclarées**, sans être présentés comme une nouvelle inspection des fichiers par cet audit. Aucun changement de gate n’a été effectué. Une nouvelle planche doit être comparée et documentée avant toute activation ciblée.

## Sulaco 50101 : la Reine reste un manque réel

La scène `sulaco_cargo_airlock_1986` appartient à `Aliens` et sélectionne l’`Alien Queen` finale de `ENEMIES_DB.Aliens.worldBoss`. L’identité existante est `legacyWorldBossId: aliens-alien-queen` et `continuity.id: aliens-1986-lv-426-queen`. Le résolveur demande explicitement :

`/sprites/generated/bosses/aliens/alien-queen.png`

Ce chemin est absent de la base Git projetée. En revanche, `DLC/Alien/assets/sprites/generated/bosses/alien/alien-queen.png` existe et publie une autre URL : `/sprites/generated/bosses/alien/alien-queen.png`. Il s’agit d’un PNG 1 024 × 1 024 RGBA ; son SHA-256 vérifié est `011b2afafab98e8b82f1cba477a0cece4f224aba9bbb647cceb13680e61afa64`.

**Réutilisation rejetée après inspection.** L’ancien atlas présente un crâne étroit et effilé avec plusieurs pointes. La grande couronne haute, en bouclier, visible sur la Reine du plan officiel du Sulaco n’y est pas correctement restituée. La paire de petits bras thoraciques ne se lit pas distinctement : c’est un constat de lisibilité, sans prétendre déduire chaque détail anatomique de chaque pixel.

La comparaison a utilisé le [plan officiel du Sulaco](https://lumiere-a.akamaihd.net/v1/images/image_5829ee56.jpeg), provenant de la [page officielle de *Aliens*](https://www.20thcenturystudios.com/movies/aliens). Le fichier inspecté `sulaco-official-finale.jpeg` a pour SHA-256 `266a137c004133111e0748366c0df1b89aa63ab20419bb30ec6d727e1bc7b8ca`. Le nom identique de l’ancien PNG ne justifie pas un raccordement entre univers. Le fallback actuel est conservé ; aucune substitution graphique n’a été appliquée.

La suite consiste à produire puis contrôler la Reine de 1986 : couronne, proportions, bras principaux, petits bras thoraciques, queue et lecture à l’échelle réelle. La nouvelle source devra être liée à l’identité exacte.

## Prey 50106 : deux Naru distinctes

La scène `prey_1719_naru_feral_bog` sélectionne exclusivement `naru_prey` / `Prey`. Le contrat de scène nomme la hache reliée par une corde et le pistolet de Raphaël. Les deux acteurs suivants existent indépendamment dans la base :

| ID | Univers | PNG résolu | Constat d’inspection |
|---|---|---|---|
| `naru_prey` | Prey | `/sprites/generated/heroes/prey/naru-prey.png` | Combattante à mains nues ; aucune hache à corde ni pistolet visible dans les 16 cases. |
| `naru` | Predator | `/sprites/generated/heroes/predator/naru.png` | Hache visible ; des arcs d’énergie verte apparaissent dans les attaques. Ce n’est pas le protagoniste sélectionné pour 50106. |

Les deux fichiers sont présents, 1 024 × 1 024 RGBA, avec une grille runtime 4 × 4 et aucun pack complet dédié. Leurs empreintes et observations figurent dans le JSON. Aucun rapprochement par nom n’est autorisé par cette inspection. Les IDs et anciennes planches restent séparés.

La définition `naru_prey` dans `DLC/Prey/data/expandedUniverses.js` ne fournit pas encore d’`incarnation`, d’`equipment` ou de `referenceUrl` propre au héros. Le contexte précis de la finale doit être documenté avant d’accepter une nouvelle image. Cette conclusion compare l’équipement visible au contrat du stage ; elle ne prétend pas constituer une comparaison exhaustive de chaque détail du costume avec le film. Les images du lot courant doivent être évaluées dans un bilan distinct de cette base figée.

## Sarii : compagnon narratif sans PNG dédié dans la base

Sarii est le prop `sarii`, de type `companion`, initialement en case (1, 4) de la scène 50106. Il n’est ni héros jouable ni ennemi. `drawSourceSceneBoard` dessine un marqueur de chien procédural ; aucun PNG dédié n’y est lié. L’inventaire Git complet de la base ne contient aucun chemin portant le nom Sarii.

Après `sarii_hatchet`, `getSourceSceneCompanionCell` choisit une case adjacente à Naru, dans le terrain et hors des cases bloquées. Le remplacement visuel doit conserver ce suivi, l’aide narrative et l’absence d’unité de combat. Une seule pose PNG constitue un sprite statique : elle ne doit pas être comptée comme animation. Un fallback pendant le chargement ou en cas d’erreur reste nécessaire.

## Ordre de continuation

1. **Conserver les trois quarantaines** jusqu’à livraison et revue documentée des bonnes incarnations.
2. **Produire la Reine 1986 manquante pour Sulaco** ; ne pas raccorder l’ancienne homonyme.
3. **Corriger `naru_prey` et fournir Sarii** dans leur rôle exact, puis examiner séparément les résultats du lot courant.
4. **Traiter les 1 476 lignes ennemies** en confirmant identité, incarnation et contrat avant production ou raccordement.
5. **Poursuivre la revue des images présentes et des costumes** : animation, équipement, proportions, directions et lecture dans les modes concernés.

## Reproduction et contrôle du rapport

Les fonctions de référence sont `scripts/exportAssetTree.mjs::projectExportAssetTree`, `src/game/actorFidelityBacklog.js::inspectActorRaster`, les résolveurs de `src/game/spriteAssets.js` et les agrégateurs runtime cités plus haut. `scripts/exportActorFidelityBacklog.mjs` fournit également un export général fondé sur un arbre Git complet ; son périmètre de contextes n’est pas identique aux neuf sondes idle de ce rapport. Pour reproduire les chiffres ici, utiliser les modules de la base exacte et le périmètre décrit, sans importer des fichiers source modifiés du worktree.

Les assertions de création ont confirmé : 1 912 héros, 3 024 acteurs ennemis, 1 476 lignes absentes avec 1 476 chemins distincts et clés d’audit distinctes, zéro chemin de héros retourné absent, trois gates actifs, absence du PNG `aliens/alien-queen.png`, présence de l’archive `alien/alien-queen.png` et aucun chemin Sarii dans la base. Les totaux ne reposent pas sur l’état de matérialisation locale des médias.
