# Derrière les remparts

[Travailler les quatre approches](approches.md) · [Comparer les 40 images](arene/index.html) · [Ouvrir Thalassa dans la Bible](../extinction.html?world=Thalassa%20Mn%C3%A9mique&lot=1&sky=dusk) · [Télécharger le kit de Thalassa](arene/thalassa.zip) · [Positions et mesures](arene/rapport.json)

Dans le Nexus, la grande pierre suspendue au-dessus du perron reste dans l’axe du départ. Le soir, le feu des deux balcons se reflète dans la piste. À Thalassa, tourne vers les Archives de Sel pour voir les fanaux et les coraux entre les câbles.

| Pylônes · aube | Quartier · aube |
|---|---|
| ![Le départ du Nexus entouré de pylônes](arene/nexus-dawn-gl-old.png) | ![Le Cœur du Nexus, ses passerelles et ses balcons](arene/nexus-dawn-gl.png) |

## En jeu

Dans **Système → Affichage et interface → Qualité graphique**, active **Quartiers autour des arènes FPS**. Le jeu prend en priorité la destination de la mission locale. Si l’arène est commune, il cherche le quartier d’origine du personnage.

La rue se trouve au-delà des murs. Les quatorze adresses n’ajoutent aucun obstacle au milieu du combat. Les neuf façades suivent les secteurs de la Grande Traverse. Trois ou quatre monuments rappellent les haltes des vigies. Un ou deux jardins complètent le tour. Les numéros suivent le sens horaire à partir du nord.

| Relevé | Résultat |
|---|---:|
| Terrains avec les quatre variantes vérifiées | 525/525 · 100 % |
| Configurations de mission | 2 100/2 100 · 100 % |
| Adresses réparties autour des arènes | 7 350/7 350 · 100 % |
| Façades de rue | 4 725 |
| Monuments | 1 588 |
| Jardins | 1 037 |
| Cadrages de maquette vérifiés sur les sommets | 7 350/7 350 · 100 % |
| Quartiers avec une implantation FPS choisie individuellement | 525/525 · 100 % |
| Kits originaux téléchargés puis relus | 24/24 · 100 % |

Les [24 implantations d’origine](../../../src/game/extinctionWard/plan.js) et les [501 autres](../../../src/game/extinctionWard/streets.js) fixent individuellement le monument dans l’axe, le côté de chaque repère, l’emplacement des jardins, le premier secteur, le sens de la rue, les lampes et le recul des toits. Les quatorze parcelles, les douze modèles de lampes et les familles de façades servent à plusieurs quartiers. Ce taux mesure le travail d’implantation. La correspondance avec les références visuelles de chaque lieu reste à examiner.

## Emporter la rue

1. Dans la [Zone d’Extinction](../extinction.html), choisis une résonance locale. Coche **Quartiers**.
2. Ouvre **Les quatorze adresses · plan et modèles 3D**. La partie se met en pause. Choisis un numéro sur le plan, dans la légende ou avec les deux flèches. Sur petit écran, **Carte** et **Légende** occupent chacune toute la largeur.
3. **Maquette PNG** donne l’adresse seule en 1 280 × 720, avec son socle et ses marches sur fond transparent. **Plan SVG** montre les volumes vus de dessus, les deux cercles, les obstacles et la direction du regard.
4. **Arène GLB** conserve la rue, le terrain, les volets dans leur position actuelle, les textures et seize caméras. Dans Blender, sélectionne la caméra **Tour des quatorze adresses** et lance l’animation de 28 secondes. La caméra FPS correspond à la position du joueur. Les caméras R01 à R14 visent chacune une adresse.
5. **Kit complet ZIP** ajoute les quatorze PNG, le plan, une vue du jeu, le relevé JSON, les cartes de matières séparées et le guide. Appuie sur **P** pour reprendre la partie.

Dans le modèle, un mètre correspond à une unité. X va vers l’est, Y vers le haut et Z vers le sud. Les canaux rouge, vert et bleu des cartes ORM donnent respectivement l’occlusion, la rugosité et le métal. Le ciel, les acteurs, les caustiques, les reflets mobiles et les effets de combat sont calculés dans le jeu. La capture conserve leur aspect à l’instant du relevé.

## Vérifier les différences

Le [comparateur](arene/index.html?vue=tide-night&mode=both) superpose deux captures du moteur à 840 × 430 px. Un doigt ou la souris déplace le trait. Sur téléphone, utilise **Agrandir** pour dégager la vue. Les flèches permettent de passer à l’image suivante sans quitter ce mode. Au clavier, le curseur accepte les flèches, Début et Fin. Les liens **Voir les 14 adresses** et **Visiter le quartier à pied** conservent le monde et la lumière. Ils ouvrent les scènes jouables à leur point d’entrée habituel.

| Raccourci | Point de vue |
|---|---|
| [Nexus de Convergence](arene/index.html?vue=nexus-dawn&mode=gl) | Le perron dans l’axe, au lever du jour |
| [Thalassa Mnémique](arene/index.html?vue=tide-day&mode=gl) | La ligne des coupoles en plein jour |
| [Thalassa Mnémique](arene/index.html?vue=tide-night&mode=both) | Les fanaux depuis un saut, de nuit |
| [Méridien Creux](arene/index.html?vue=bank-dusk&mode=cpu) | Le départ au crépuscule |
| [Viridienne Ultime](arene/index.html?vue=seeds-day&mode=gl) | Les plantations au bord de la seconde ligne |
| [The Crownless Sea](arene/index.html?vue=fleet-dusk&mode=gl) | La mâture en regardant vers le sud |
| [Aegea](arene/index.html?vue=loom-night&mode=both) | La rive sud-ouest à la nuit tombée |
| [Yomi no Kage](arene/index.html?vue=parade-day&mode=gl) | La haie de lanternes au nord-est |
| [Meridian Clockwork](arene/index.html?vue=twin-night&mode=cpu) | L’horlogerie éclairée de côté |
| [Kemet](arene/index.html?vue=barque-dawn&mode=gl) | Le côté ouest dans la lumière de l’aube |

Les fichiers suffixés `-old` montrent le même exécutable avec l’option Quartiers coupée. Les dix angles proviennent de neuf univers, au même instant de la mission Extraction, sans ennemis ni interface. Les essais WebGL ont tourné dans Chromium avec SwiftShader. Ils ne mesurent pas la vitesse d’une carte graphique physique.

Le relevé nocturne en rendu classique compare aussi les 525 univers à 448 × 266 px. L’activation de la rue change au minimum 31 561 pixels. Aucun pixel entièrement transparent ne subsiste. Il s’agit d’une vérification automatique. Le détail des contrôles par monde figure dans [le relevé](arene/rapport.json).

### Reproduire les contrôles

Depuis la racine du dépôt, après installation des dépendances du jeu, de Python avec Playwright et Pillow, et de Chromium sur le chemin d’exécution, lance les commandes suivantes.

```sh
node --test scripts/extinctionWard*.test.mjs
node scripts/bibleCite/extinction.mjs --check
python3 scripts/browserExtinctionWards.py --out /tmp/prises-fps --all
python3 scripts/bibleCite/checkArenaGallery.py --out /tmp/comparaisons-fps
python3 scripts/bibleCite/arenaCrates.py --output /tmp/arenes.zip --work /tmp/arenes
```

Le contrôle sur les 525 modèles teste la géométrie et les objectifs de caméra sans charger les bitmaps des 525 kits. Le contrôle dans Chromium télécharge les 24 kits originaux complets, compare les images embarquées aux cartes séparées et mesure les marges des 336 calques. Les 24 GLB ont aussi été ouverts dans Blender 4.3.2, avec les 24 animations. Les modèles contiennent 280 199 triangles avant répétition des objets, pour 524 776 triangles une fois les instances placées. Le validateur glTF a relevé 243 indications de dimensions de texture hors puissance de deux, zéro erreur et zéro avertissement. Ces dimensions conservent les proportions des surfaces du jeu.

[Retour au guide des terrains](../TERRAINS.md) · [Viser au pouce](visee.md) · [Les ateliers de la Cité](ateliers.md)
