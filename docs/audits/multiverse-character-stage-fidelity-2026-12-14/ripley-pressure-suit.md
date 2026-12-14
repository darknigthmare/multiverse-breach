# Ripley : combinaison de pression dans Narcissus

Ce troisième lot du 14 décembre 2026 poursuit le commit local `7c5c51e` de la PR #36. Il termine le changement d'apparence laissé ouvert dans la scène **50102 — Narcissus, dernière fuite**. Deux PNG sont ajoutés : une référence générée en pied et un atlas de seize poses. L'ancienne tenue et les sauvegardes de Ripley restent disponibles.

## Résultat pour le joueur

Avant la commande **Enfiler la combinaison**, Ripley utilise son atlas habituel. Quand cette commande réussit au casier, son corps et son portrait de chronologie sélectionnent ensemble la nouvelle combinaison. Les commandes refusées ne changent pas sa tenue. La combinaison reste portée pendant la pause, après un K.O. et jusqu'à la victoire de cette rencontre.

La sélection vérifie la scène native, son instance de rencontre, son acteur exact et la commande achevée. Elle ne s'applique pas aux autres modes, aux combats personnalisés, à une copie de Ripley ou à une ancienne rencontre. Les retours tardifs de chargement et d'erreur d'image ne peuvent plus redessiner la tenue d'avant la commande, même lorsqu'une nouvelle rencontre réutilise le même acteur. L'identité globale, les données de sauvegarde et le résumé de combat ne reçoivent aucun costume temporaire.

## Images et intégration

| Livraison | Format | Usage |
| --- | --- | --- |
| `ripley-narcissus-pressure-suit-reference-seed-2026-12-14.png` | RGBA 1024 × 1536 | Référence générée en pied conservée dans le DLC Alien. |
| `ripley-narcissus-pressure-suit-source-scene-2026-12-14.png` | RGBA 1024 × 1024, grille 4 × 4 | Quatre poses d'attente, quatre de marche, quatre d'interaction et quatre de réaction. Corps et portrait partagent cette source. |

Les quatre lignes utilisent les états existants `idle/run/attack/hit`. La troisième ligne représente des gestes de commande, pas un moveset armé. Les seize cellules sont non vides, leur garde visible minimale est de **15 px** et leurs pieds se trouvent tous à **y=240** dans une cellule de 256 px. Le rangement applique une échelle commune et ne synthétise aucune pose supplémentaire. L'[audit PNG](../ripley-narcissus-pressure-suit-reference-sprite-2026-12-14.json) enregistre les dimensions, empreintes et mesures.

Les sources appartiennent physiquement à `DLC/Alien/assets/`. Le manifeste Alien, le récapitulatif partagé et les règles de publication ont été régénérés depuis l'index Git. L'audit de la nouvelle planche est raccordé à la commande existante `sprites:characters:audit`.

## Références inspectées

Le [gros plan officiel d'Alien](https://www.20thcenturystudios.com/movies/alien) fournit le visage et le casque. Les [photographies du fabricant NECA](https://store.necaonline.com/blogs/behind-the-scenes/closer-look-alien-series-4-action-figures) fournissent les vues du costume complet : plaques du torse, épaules superposées, laçages croisés, protections de jambes et commandes des avant-bras. Il s'agit d'une figurine sous licence, pas d'un relevé complet du costume de tournage.

Une combinaison de secours suspendue, photographiée par Propstore, a été écartée : ses tubes cousus, son boîtier frontal rectangulaire et ses gants bruns correspondent à une autre construction visible. Elle n'a pas été mélangée au costume sélectionné. Les références, leur rôle, les exclusions et leurs empreintes sont conservés dans [ripley-reference-evidence.json](ripley-reference-evidence.json). Les photographies tierces ne sont pas redistribuées.

## Validation réalisée

- **256 tests ciblés réussis**, sans échec, couvrant scènes sources, fabriques DLC, costumes de scène, chargements périmés, suivi de Sarii, sprites Prey, décors, topologies et événements.
- **23 tests de costumes de scène** sont inclus dans ce total ; neuf régressions ont été ajoutées pour Ripley. Une revue indépendante a également exécuté cette suite sans échec.
- Audits PNG de Ripley, Freeman, Naru et Sarii réussis. Registre de **505 DLC / 506 points d'entrée**, inventaires et identités de contenu vérifiés.
- [Parcours Canvas2D natif de Narcissus](../source-scene-ripley-suit-2026-12-14/README.md) : cinq captures à 1040 × 460, une planche de contrôle, huit commandes natives exécutées et victoire unique en neuf tours. Corps et portrait utilisent la combinaison dès la commande `suit` ; aucun atlas de base n'est dessiné ensuite.
- Lint des fichiers modifiés et `git diff --check` réussis. Compilation Vite directe réussie ; empreintes des nouveaux assets contrôlées dans la sortie compilée.

Les commandes et empreintes de livraison sont enregistrées dans [ripley-delivery.json](ripley-delivery.json).

## Limites et suite

Cette validation graphique exécute le vrai moteur sur Canvas2D natif ; elle ne constitue pas un test navigateur, DOM, son ou performance. Le checkout local des médias reste partiel. Le prébuild complet doit être confirmé dans GitHub Actions et Vercel sur le commit publié. La synchronisation du plan CG de Naru, déjà présente dans le second lot, est incluse pour traiter l'échec distant observé.

La construction fine de la combinaison et les mouvements sont des interprétations de sprites sur références. **Aucune fidélité absolue 1:1 n'est certifiée** ; `canonicalFidelityApproved` reste faux. L'atlas ne dessine pas de lance-grappin tenu, de pose assise dans le harnais ou d'animation dédiée d'enfilage. La tenue d'avant la commande reste l'atlas global existant. Les textes de case peuvent être masqués par le personnage lorsqu'il occupe la case, comme avant ce lot.

Les autres manques connus restent les tentacules illustrés de Blast Pit, la Reine du Sulaco, le Feral sans masque et les variantes d'équipement de Naru. Les quarantaines Ahsoka Padawan, Ahsoka saison 7 et Revan sont conservées. Ce lot termine la combinaison de Ripley sans déclarer ces autres éléments achevés.
