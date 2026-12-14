# Suite : Narcissus, Blast Pit, Freeman Mark IV et Sarii animé

Ce second lot du 14 décembre 2026 prolonge le commit `7523227cbf485eb07e1a45e3c4c1e1e5671c02fa` de la PR #36. Il ajoute **cinq PNG** : deux décors, l'image de référence et l'atlas de Freeman en HEV Mark IV, et l'atlas de Sarii. Les images sont raccordées au moteur et aux manifestes de leurs DLC.

## Livraisons

| Élément | Image livrée | Fonctionnement |
| --- | --- | --- |
| Narcissus, scène 50102 | Décor 1881 × 836 | Architecture et consoles inspirées du décor d'Alien (1979), avec une grande zone de sol adaptée à la grille. Les commandes SUIT, CONTROLS, HATCH et JONES restent dessinées par le moteur. |
| Blast Pit, scène 50103 | Décor 1881 × 836 | Silo inspiré de Half-Life (1998) : structure rivetée, encadrements, bandes de danger et tuyère haute. Les contrôles O2, FUEL, POWER, TEST FIRE et la menace restent indépendants de l'image. |
| Freeman, HEV Mark IV | Référence RGBA 1024 × 1536 et atlas RGBA 1024 × 1024 | Seize poses : quatre d'attente, quatre de marche, quatre gestes d'interaction et quatre d'accroupissement/reprise. Le corps et le portrait de la scène 50103 sélectionnent cette tenue. |
| Sarii | Atlas RGBA 1024 × 1024 | Seize poses produites, dont quatre d'attente et huit de marche utilisées. Quatre poses de récupération restent en réserve. Déplacement continu auprès de Naru ; aucune entrée de héros ou capacité d'attaque ajoutée. |

L'atlas Freeman utilise les lignes du moteur existant `idle/run/attack/hit`. Les gestes de la troisième ligne représentent ici des interactions ; ce lot ne fournit pas un nouveau moveset armé. Son identité globale Half-Life 2 et son équipement sont conservés. Une scène personnalisée, un acteur copié ou une rencontre devenue invalide ne sélectionnent pas la variante Mark IV.

Sarii suit des arêtes orthogonales, termine l'arête en cours avant de changer de destination et contourne les cases bloquées ainsi que le marécage. Son état visuel est propre à chaque rencontre. La pause arrête la position et l'animation sans rattrapage à la reprise. La pose statique reste un repli si l'atlas est indisponible.

Les coûts AP des rencontres sources sont déplacés en haut à droite des cases pour dégager les labels des objets et de Sarii. Les chargements d'images tardifs du corps et du portrait de Freeman sont abandonnés lorsque leur rencontre n'est plus courante.

## Références et fidélité

Les [preuves de référence](continuation-reference-evidence.json) enregistrent les URLs, empreintes et limites des sources. Le Narcissus s'appuie sur une photographie du décor et les plans de production de sa paroi/console et de son plafond publiés par Propstore. Blast Pit s'appuie sur des captures du jeu original hébergées par Combine OverWiki, explicitement distinguées du remake. Le costume Mark IV s'appuie sur l'illustration de Gordon publiée sur le site officiel du 25e anniversaire de Half-Life et sur une capture officielle Steam montrant les combinaisons HEV.

Les deux fonds ont été recadrés après revue pour laisser le plateau sur le sol. Leur largeur, leur perspective et la condensation des chemins sont des adaptations tactiques. Les images ne constituent pas un relevé exact des niveaux ou des décors de tournage.

La marche de Sarii et les poses de Freeman sont des animations adaptées au jeu. Les parties du chien invisibles sur les photographies sont reconstruites. **La revue à l'échelle du moteur ne vaut pas certification de fidélité absolue 1:1.** Les métadonnées conservent `canonicalFidelityApproved: false`.

## Vérification

- **243 tests de régression réussis**, couvrant scènes sources, sélection du costume, chargements périmés, suivi de Sarii, sprites Prey, fonds, topologies et événements de stages. Ce nombre inclut les tests de `test:stages`, sans les additionner une seconde fois.
- Deux audits PNG : seize cellules non vides par atlas, garde visible minimale de 15 px et pieds alignés à y=240 dans chaque cellule de 256 px. La même échelle est appliquée à toutes les poses d'un atlas.
- [Revue Canvas2D native](../source-scene-continuation-2026-12-14/README.md) : dix captures du vrai moteur à 1040 × 460, dix-huit commandes natives et 446 échantillons de déplacement de Sarii. Le corps et le portrait de Freeman utilisent le même atlas Mark IV. Les deux captures avant/pendant la pause de Sarii sont identiques par empreinte.
- Manifestes DLC et registre vérifiés. Compilation Vite directe et présence des cinq nouveaux PNG vérifiées séparément du prébuild complet. Les commandes et empreintes des journaux sont enregistrées dans [continuation-delivery.json](continuation-delivery.json).

La vérification graphique utilise `@napi-rs/canvas`, **sans navigateur** : elle ne couvre pas les événements DOM, le CSS, le son ou les performances. Le checkout local des médias reste partiel ; le build complet doit être confirmé dans GitHub Actions sur le nouveau commit.

## Correctif du contrôle de production CG

Le build complet du commit précédent avait échoué parce que le plan CG dérivé conservait l'ancienne identité de Naru. Huit champs dérivés de sa ligne et de son entrée CG sont synchronisés avec les métadonnées actuelles. Les autres personnages, les comptes de livraisons et les états de galerie restent inchangés ; aucune nouvelle CG n'est déclarée produite. La [preuve du changement ciblé](continuation-cg-plan-sync.json) conserve les valeurs avant/après et les empreintes du plan.

Quatre contrôles ciblés du plan CG passent après matérialisation de leurs références existantes depuis Git. Deux avaient initialement échoué dans le checkout partiel, faute de reçus d'identité et du brief de fonds. Les 22 fichiers nécessaires ont été vérifiés identiques à HEAD ; ils ne sont pas modifiés dans ce lot. Ces quatre contrôles ne remplacent pas la reproduction complète du plan dans GitHub Actions.

## Manques toujours ouverts

À la clôture de ce second lot, la combinaison de pression de Ripley manquait encore. Le [troisième lot](ripley-pressure-suit.md) ajoute cette tenue et sa sélection après la commande SUIT ; les captures de ce second lot restent une preuve historique. Les trois tentacules de Blast Pit restent des formes procédurales. La Reine du Sulaco et les incarnations sans masque des chasseurs conservent leurs repères provisoires ; le texte du Feral sans masque est encore dense à proximité du masque de visée. Les variantes d'équipement de Naru selon les phases du duel restent à compléter.

Les quarantaines Ahsoka Padawan, Ahsoka saison 7 et Revan du premier lot restent en place. Ce second lot ne réessaie pas ces générations et ne change pas leurs statuts. Il n'épuise pas l'inventaire général des stages et personnages manquants.
