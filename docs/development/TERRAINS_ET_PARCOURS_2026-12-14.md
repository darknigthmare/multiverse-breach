# Terrains et parcours du 14 décembre 2026

Cette suite du [travail sur les campagnes](CONTINUATION_GAMEPLAY_2026-12-13.md) part de la branche locale `gameplay-continuation` au commit `36168ba01`.

## Retrouver les changements en jeu

### Combat RPG

Dans les vingt mondes originaux, le sol porte les ombres, le cercle du combattant actif et les repères des trois finales. À la Grande Horloge, l’aiguille indique les secondes et les ancrages validés s’éteignent. À Yomi, les trois sceaux suivent la procession. Dans le Moteur de l’histoire unique, quatre points représentent les destins. Ouvrir le panneau de mission pour agir sur ces objectifs.

Le sol partage sa ligne de fuite avec le placement des pieds. Les six familles de décor utilisent vingt palettes. Le moteur conserve une surface de terrain par canevas, la remplace au redimensionnement et dessine séparément les personnages, les ombres et les objectifs. La barre de commandes laisse libre la dernière ligne de combat. La découpe de Bastion suit désormais les huit bandes de sa planche d’origine.

### Kart

Dans le garage, choisir le rendu 3D par défaut ou les sprites 2D. La caméra de poursuite se règle aussi en vue aérienne. La trajectoire assistée est activée au départ et peut se désactiver. Maintenir une direction pour viser une borne. À chaque tour, une seule borne par paire donne son effet.

- Les chevrons cyan donnent 1,05 seconde de turbo.
- Le bouclier ambre absorbe un choc et renforce l’adhérence pendant 2,5 secondes.
- Au-dessus de 80, tourner en maintenant **Espace**, puis relâcher à l’un des trois paliers. Freiner annule la charge.
- Sur manette standard, utiliser le stick gauche, **RT / A** pour accélérer, **LT / B** pour freiner, **RB** pour déraper, **X** pour l’objet et **Y** pour se réancrer.

Les deux rendus utilisent les mêmes points de passage et la même simulation. Le relief, le ruban de piste, les textures, les objets, les bâtiments, le ciel, les pilotes et les véhicules sont dessinés séparément. Mirelle dispose d’une vue arrière dans sa planche. Les autres pilotes utilisent leur sprite disponible. Les vues assises directionnelles de tout le catalogue restent à produire.

### Extinction

Utiliser **J** ou le bouton **Saut** pour franchir les petits obstacles et esquiver une faille au bon moment. Pour le circuit facultatif, courir vers l’avant sur les dalles cyan à droite, à gauche et sur le pont. Le franchissement de chaque barrière valide une dalle. Les trois réussites donnent 25 points d’armure dans la limite de la jauge.

Le rendu en perspective utilise Canvas 2D et un tampon de profondeur. La simulation et l’affichage lisent les mêmes dimensions de barrières et de piliers. Le panorama, les matériaux, les sprites, les mains et les commandes ont des rendus distincts. Les quatre variantes de partie partagent cette arène.

### Cité-Mosaïque

Ouvrir le plan avec **M** ou toucher la mini-carte. Choisir une destination pour lancer la marche. Une direction manuelle reprend la main. Activer avec **E** ou **Interagir** les relais A et B pour ouvrir le raccourci du quartier. Les portails et les services restent accessibles avant l’ouverture.

Interagir une nouvelle fois avec un relais, franchir la porte à pied puis activer l’autre relais pour enregistrer un temps. Les deux sens sont possibles. La sauvegarde conserve les relais et le meilleur temps. Quitter le quartier interrompt le défi. L’Atrium, les Archives, la Forge et la Galerie ont chacun un tracé. Les salles d’univers utilisent deux variantes.

## Vérifications reproductibles

Depuis la racine du dépôt avec les médias préparés et Node 22, lancer les contrôles suivants.

```sh
npm run test:kart
npm run test:ui-immersion
node --test scripts/generatedSpriteBounds.test.mjs
node --test --test-concurrency=1 scripts/auditRpgLifecycle.test.mjs scripts/rpgTargeting.test.mjs scripts/rpgTargetingPresentation.test.mjs scripts/fixedStepClock.test.mjs
node --loader ./scripts/sourceSceneTestLoader.mjs --test --test-concurrency=1 scripts/originalCampaignBossSecondaries.test.mjs scripts/stageAnimationCatalog.test.mjs scripts/reauditExtinctionPerspective.test.mjs scripts/extinctionTiming.test.mjs
```

En local avec Vite sur le port 5188, Playwright Python et Chromium, les scénarios suivants utilisent les composants du jeu. Les finales démarrent avec la vague et l’ATB préparées. Le circuit Extinction utilise le clavier et le tactile, avec une pause et deux rotations de l’écran.

```sh
python3 scripts/browserRpgFinales.py --base-url http://127.0.0.1:5188
python3 scripts/browserRpgLifecycle.py --base-url http://127.0.0.1:5188
python3 scripts/browserExtinctionTraversal.py --url http://127.0.0.1:5188 --require-art
```

La suite élargie des catalogues garde quatre écarts reproduits sur le commit de départ. Les contrôles de `extinctionCityCatalog.test.mjs` attendent 1 518 entrées et 4 494 rattachements, contre 1 519 et 4 423 calculés. Ceux de `extinctionCityMissionPlanning.test.mjs` attendent une autre catégorie et une balise de recherche sur Baird. Les valeurs de référence ont été conservées.
