# Stages et personnages — lot référencé du 14 décembre 2026

**Suite du même jour :** [Narcissus, Blast Pit, Freeman Mark IV et Sarii animé](continuation.md). Ce second lot apporte cinq PNG supplémentaires et remplace le suivi statique de Sarii par une marche continue. Le présent document et `delivery.json` conservent les résultats du premier lot ; les nouvelles preuves sont séparées dans `continuation-delivery.json`.

**Troisième lot :** [Combinaison de Ripley dans Narcissus](ripley-pressure-suit.md). Deux PNG supplémentaires et le changement de tenue après la commande native `suit`, avec le même atlas pour le corps et le portrait. Les preuves de ce nouveau lot sont conservées séparément.

Ce lot ajoute **deux décors dédiés**, une **nouvelle planche de seize poses pour Naru**, son image de référence et **un sprite statique de Sarii**. Il corrige également le découpage du Feral Predator dans la scène de *Prey*. Les raccordements utilisent les identités actuelles du jeu, à partir de la base `36aa8b2788352c7b122b358b49437f43b24cf1ac`.

La revue distingue la ressemblance aux références, la présence du fichier et le fonctionnement du rendu. **Aucune certification de fidélité absolue 1:1 n'est attribuée.** Les mouvements de Naru et la géométrie des plateaux sont des adaptations de gameplay.

## Livraisons raccordées

| Élément | Livraison | Comportement dans le jeu |
| --- | --- | --- |
| Sulaco, scène 50101 | Décor panoramique 1881 × 836 | Chargé uniquement pour `sulaco_cargo_airlock_1986`, sous la grille, les dangers, les personnages et les interactions. |
| Marécage de Prey, scène 50106 | Décor panoramique 1881 × 836 | Chargé uniquement pour `prey_1719_naru_feral_bog`. Les objets de mission et le marécage interactif restent indépendants. |
| Naru, `naru_prey` / Prey | Atlas RGBA 1024 × 1024, seize cellules | Quatre poses d'attente, de course, d'attaque à la hache et de réaction. Nouvelle variante courante, ancienne planche conservée. |
| Sarii | PNG RGBA 1254 × 1254, une pose | Compagnon narratif de la scène 50106 ; suivi de Naru, restitution de la hache et étiquette conservés, sans ajout au combat. |
| Feral Predator existant | Métadonnées de grille corrigées | Le moteur affiche une cellule de 256 × 256 au lieu de toute la planche 4 × 4. Le placeholder après retrait du masque est conservé. |

Les descripteurs des décors et de Sarii sont strictement limités aux scènes sources natives. Un combat personnalisé, une identité divergente ou un DLC désactivé ne charge pas ces images. Le dessin procédural reste utilisable pendant le chargement ou après une erreur d'image.

Naru conserve son ID, ses sauvegardes et ses récompenses. L'autre personnage `naru` de l'univers `Predator` reste distinct. La nouvelle planche montre la hache avec sa corde ; **elle ne fournit pas de dessin du pistolet de Raphaël**, qui reste un objet de scène.

## Références et limites artistiques

Les photographies de [Prey chez 20th Century Studios](https://www.20thcenturystudios.com/movies/prey) et les [notes de production officielles](https://lumiere-a.akamaihd.net/v1/documents/prey_final_production_notes_bios_59_82be4e25.pdf) étayent la tenue en peau, les longues franges, les cheveux, la peinture autour des yeux et les couleurs de Naru. La fixation de la corde à la hache repose sur une photographie du film réhébergée, explicitement classée comme support secondaire. Le visage, les franges et les mouvements restent des interprétations de sprite.

Sarii reprend le pelage court fauve, les oreilles dressées, le museau sombre et la zone claire du poitrail de la photo officielle. La partie basse des jambes et une partie du dos sont complétées par génération. La queue reste cachée ; ces parties ne sont pas déclarées attestées par la photographie.

Le Sulaco utilise les images officielles d'[Aliens](https://www.20thcenturystudios.com/movies/aliens) pour l'ambiance et une photographie large du hangar réhébergée comme support architectural. Le cadrage a été repris pour le plateau réel 1040 × 460. La géométrie n'est pas un relevé exact du décor de tournage.

Les URLs, empreintes et observations des sources sont conservées dans [reference-evidence.json](reference-evidence.json). Aucune photographie source tierce n'est redistribuée dans ce lot. Les PNG livrés et leurs empreintes sont dans [delivery.json](delivery.json). La normalisation de Naru est décrite dans [l'audit de son atlas](../naru-prey-reference-sprite-fidelity-2026-12-14.json).

## Vérification du rendu

Les [captures natives et leur script de reproduction](../source-scene-visuals-2026-12-14/README.md) exécutent le vrai moteur tactique et les commandes natives au format **1040 × 460**. Elles montrent Naru v2, Sarii, le Feral découpé correctement et les deux nouveaux décors sous le plateau.

La silhouette de Naru mesure environ **58,59 px** dans la vue initiale. Sarii a été ramené à **32 px**, soit un rapport de **0,546**, après inspection à l'échelle réelle. L'ancrage des pattes et les proportions de l'image sont conservés.

La planche Naru contient seize cellules non vides, une garde visible minimale de quatorze pixels et une ligne de pieds commune à `y=240` dans chaque cellule de 256 pixels. Les poses de course sont distinctes. La normalisation est un découpage et un rangement avec une échelle commune, sans synthèse de nouvelles poses.

**Cette passe visuelle utilise Canvas2D natif, pas un navigateur.** Chromium est absent et le téléchargement a reçu HTTP 403. Elle ne valide pas les événements DOM, le CSS adaptatif ou une partie jouée au clavier et à la souris. La compilation Vite directe est également plus étroite que le `npm run build` et son prébuild complet : le checkout local contient seulement une partie des médias du dépôt.

Les résultats exacts des contrôles finaux sont enregistrés dans [delivery.json](delivery.json). Les nouveaux tests sont raccordés à `test:stages`, et l'audit de Naru à `sprites:characters:audit`.

## Générations restées bloquées

Le service d'images a refusé en sortie les corrections d'**Ahsoka Padawan**, d'**Ahsoka saison 7**, de **Darth Revan** et la nouvelle pose de la **Reine Alien de 1986**. Aucun PNG correspondant n'a été livré ni activé. Les trois quarantaines Star Wars restent en place. Les refus et la préparation des références sont consignés dans `delivery.json` et `reference-evidence.json`.

Pour la Reine, les [photographies de fabrication de Stan Winston](https://www.stanwinstonschool.com/blog/aliens-alien-queen-full-size-puppet) documentent la couronne, la tête, les membres et les quatre bras. Une photo du fabricant NECA complète la silhouette, avec une qualification explicite de figurine. L'ancien fichier homonyme sous `bosses/alien/` a été écarté après revue : sa tête étroite n'est pas une correction acceptable de la grande couronne de la Reine. Le Sulaco conserve donc son repère provisoire.

## Inventaire pour continuer

Les audits sont figés sur la base de départ et ne mélangent pas les nouvelles livraisons avec l'état antérieur :

- [Personnages](character-audit.md) : 1 912 héros, trois quarantaines et **1 476 chemins de PNG ennemis/boss absents**, détaillés dans [character-backlog.json](character-backlog.json). La présence des autres fichiers ne vaut pas validation visuelle.
- [Stages](stage-audit.md) : **532 ressources enregistrées présentes** ; **888 sorties principales absentes du plan historique**, détaillées dans [stage-backlog.json](stage-backlog.json). Ces 888 sorties ne représentent pas 888 stages jouables manquants.

À la fin de ce premier lot, les corrections ouvertes étaient la Reine du Sulaco, le Feral sans masque, les animations propres à Sarii et les variantes d'équipement de Naru selon les phases du duel. Le [lot suivant](continuation.md) ajoute la marche de Sarii et documente les autres manques conservés. Les références et les exclusions sont conservées pour éviter de remplacer un manque par un visuel d'une mauvaise incarnation.
