# Brèche multiverselle · Les chemins du Nexus

## Première partie

L’accueil propose **Nouvelle Trace** pour créer l’Ancre. On peut déjà feuilleter la Galerie et découvrir les huit modes. Une fois le prologue terminé ou passé, **Continuer** reprend la partie et **Modes de jeu** donne accès aux préparatifs. La même commande se trouve dans le hub. La progression de campagne, les prérequis et la composition d’équipe restent gérés par les écrans de chaque mode.

RPG, Tactique et Mêlée filtrent les missions par mode. Le raccourci de combat libre reprend le mode choisi. La huitième carte, **Libre**, ouvre directement la création d’un affrontement.

## Sept façons de jouer

| Mode | À essayer |
| --- | --- |
| RPG | Sélectionner une attaque simple ou secondaire éligible sur une seule cible dont la jauge atteint 40. Comparer son prochain tour avec la disponibilité des alliés. Le partenaire dépense 40 ATB à la confirmation, même en cas d’échec. Si le coup inflige des dégâts à temps, l’ennemi perd jusqu’à 50 ATB, 60 avec une catégorie commune ou 70 avec un univers commun. |
| Combat | Sur un personnage doté d’une garde compatible, appuyer sur **E** en J1 ou **U** en J2 juste avant l’impact. La fenêtre est de 7 images à 60 Hz en Assaut ou Rempart et de 9 en Distance. Après une parade, riposter en attaque légère ou lourde dans les 0,6 seconde. |
| Tactique | Examiner dégâts, soins, relief et menaces avant validation. Pour une garde personnelle compatible, choisir l’orientation sur une case voisine ou conserver son axe sur place. La garde tient jusqu’au prochain tour du défenseur. Une attaque dans le dos la contourne. Les menaces indiquent la portée des actions simples. |
| Mêlée | S’accrocher à une plateforme mobile, puis lâcher le bord et sauter. Les deux joueurs suivent les déplacements du support. Quand il disparaît, l’accrochage ou la remontée prend fin. |
| Extinction | Repérer les deux extrémités du passage sur le plan de la variante, vérifier le risque à la sortie et presser **E** ou **Passage**. La collecte à proximité est prioritaire. Il faut quatre secondes avant de retraverser. |
| Kart | Lancer le contre-la-montre, valider un tour, puis suivre le fantôme du meilleur tour du circuit. Les bornes bleues donnent les écarts. Comparer les secteurs et leur somme idéale à l’arrivée. Les records restent sur cet appareil via IndexedDB. Si le navigateur refuse l’écriture, ils restent en mémoire pour la session. Ce mode solo est sans objets, améliorations ni gains de carrière. |
| Cité-Mosaïque | Ouvrir **Les lanternes du passage**, puis rencontrer un habitant recruté chez lui. Choisir la rosace des Archives ou le phare de l’Atelier. Suivre l’étoile pour les trois éclats et tourner les pièces jusqu’à relier les deux extrémités. Installer la lanterne. Le parcours et les rotations sont sauvegardés. |

## Illustrations et apparences

Les flèches de la Galerie parcourent les trois illustrations. Le choix de l’accueil est local au navigateur. Pour porter une tenue, utiliser **Ouvrir le vestiaire** avec le héros recruté après le prologue, ou passer par l’Arsenal et ses apparences. Le choix du costume est conservé dans la sauvegarde et ne modifie aucune statistique.

| Héros original | Tenue | Dossier de référence sous `public/cg/` |
| --- | --- | --- |
| Mirelle Suture | Nocturne des Archives | `nexus-de-convergence/arca-mirelle/character-solo-complete-2026-10-18` |
| Seraphine Meridius | L’Heure franche | `meridian-clockwork/seraphine-meridius/character-solo-wave5-2026-10-22` |
| Bastion Korr | Vigile de l’Atrium | `nexus-de-convergence/arca-bastion/character-solo-wave2-2026-10-18` |

Les créations originales ont été générées avec OpenAI ImageGen à partir des références du projet. Chaque décor illustré et chaque silhouette détourée sont deux WebP distincts dans `public/visuals/nexus/`. Les silhouettes de 480 × 720 sont statiques, avec une ligne de pieds mesurée par personnage dans `src/game/nexusEditions.js`. Les modes utilisant des sprites spécialisés, dont Kart, gardent leurs propres visuels. Les huit vignettes des modes sont issues des images de la campagne originale. Les polices locales Cinzel et Barlow Condensed sont accompagnées de leurs licences dans `src/assets/arca/`.

## Vérification

Depuis la racine, avec les dépendances installées, Node 22 et les médias du jeu disponibles, exécuter les contrôles suivants.

```sh
npm run test:ui-immersion
node --test --test-concurrency=1 scripts/nexusEditions.test.mjs scripts/wardrobe.test.mjs scripts/titleNavigation.test.mjs scripts/titlePresentation.test.mjs scripts/generatedSpriteBounds.test.mjs scripts/shellImmersionPresentation.test.mjs scripts/immersiveHubState.test.mjs scripts/hubMediaFilterRegression.test.mjs scripts/meleeLedgeStateTiming.test.mjs scripts/extinctionArenaRoutes.test.mjs scripts/rpgAtbAssist.test.mjs scripts/reauditFighterRhythm.test.mjs scripts/tacticsForecast.test.mjs scripts/kart/kartTimeTrial.test.mjs scripts/mosaicLanterns.test.mjs
```

Avec le jeu servi en local, Playwright pour Python et Chromium, adapter le port et le chemin si nécessaire.

```sh
python3 scripts/browserNexusTitle.py --url http://127.0.0.1:4173/ --chromium /usr/bin/chromium
```

Le parcours utilise des profils Chromium isolés, crée une partie locale, vérifie l’équipement de Mirelle et ouvre les huit destinations. Il contrôle aussi les commandes de reprise en français et en anglais et les dimensions de la Cité après rotation.
