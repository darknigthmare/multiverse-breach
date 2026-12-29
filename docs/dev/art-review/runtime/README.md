# Moteur du laboratoire d’assemblage

Ce dossier fournit le moteur Canvas du laboratoire autonome `workshop.html`.
Il n’est pas importé par l’application React et ne remplace aucun mode de jeu.
Il permet de parcourir quatre cartes d’essai, de comparer les plans et de
contrôler visuellement les silhouettes contre leur géométrie de support.

`fixedStepClock.js` et `sceneInputs.js` sont des copies byte-identiques des
contrats du moteur de jeu aux chemins indiqués dans
`engine-provenance.json`. La révision et les empreintes sont conservées. Le test
`workshopRuntime.test.mjs` compare ces copies aux sources réelles du dépôt.

`sceneRuntime.js` contient quatre géométries d’essai distinctes, une simulation
en pas fixes de 1/60 s, les collisions rectangulaires avec les sols, les murs et
les plafonds, le saut avec tolérance de bord et tampon d’appui, les points de mesure,
la sortie et le retour au dernier point après une chute. Ces cartes sont des
compositions de laboratoire. Leurs coordonnées ne mesurent pas les niveaux
canoniques des univers concernés.

| Parcours | Largeur logique | Sol | Géométrie principale |
| --- | --- | --- | --- |
| Infrastructure Mako | 2 560 unités | 389 / 540 | Deux brèches, un palier supérieur, un obstacle industriel. |
| Sentier volcanique | 2 680 unités | 389 / 540 | Trois brèches, deux paliers de basalte. |
| Terrasses suspendues | 2 780 unités | 389 / 540 | Quatre îles de sol, un balcon et des arches. |
| Salle Aperture | 2 420 unités | 389 / 540 | Deux fosses, deux paliers et une porte circulaire ouverte. |

`sceneRenderer.js` conserve une hauteur logique commune. La largeur visible
s’adapte au rapport d’écran. Les plans sont décalés dans une marge bornée,
sans répétition de volcans, de bâtiments ou d’ascenseurs uniques. Le sol est
placé depuis son `surfaceAnchorY` mesuré. Les intervalles de sol sont découpés
au rendu pour rendre les véritables brèches visibles. Les sources PNG restent
inchangées. L’option de collisions montre les rectangles de simulation et le
point d’appui du personnage.

Les anciens atlas Cloud, Crash et Spyro sont affichés comme sources historiques.
Cloud et Crash utilisent leurs quatre cellules de marche historiques. Spyro
conserve sa pose fixe, les cellules suivantes représentant une glissade, un vol,
un saut et une charge plutôt qu’un cycle de marche.
Ils ne sont pas déclarés nouvellement animés ou validés. Leurs cellules de
repos et de marche utilisent les appuis mesurés dans le manifeste, avec une
hauteur utile commune de 72 pixels. Chell utilise sa pose
fixe tant qu’un atlas de quatre poses n’a pas reçu l’autorisation technique
`runtimePreviewAllowed` dans le manifeste. Cet état autorise uniquement une
prévisualisation dans le laboratoire. Il ne valide pas le canon ou la production.
L’atlas utilise une échelle commune aux quatre cellules et des appuis locaux,
sans rééchantillonnage des fichiers sources.

Dans cette livraison, les études de marche de Chell ne forment pas un cycle
validé. La tentative de pose de contact opposée a été refusée et n’a produit
aucun fichier. Chell reste en pose fixe pendant le déplacement, avec sa palette
préservée. Aucun cycle d’animation n’est inventé en réordonnant ces études.

Les commandes clavier et tactiles possèdent des propriétaires séparés. Une
pause, une perte de focus, un changement de scène ou une entrée dans l’éditeur
vide les commandes et réinitialise l’horloge. Les répétitions d’une touche
restée maintenue ne relancent pas le mouvement. Une reprise demande un nouvel
appui. Les deux doigts tactiles et l’activation clavier des boutons sont
contrôlés dans Chromium.

Le panneau de palettes utilise `workshopPalette.js`. Les rendus teintés restent
en mémoire. Une source d’animation exige un profil de sélection lié à son
empreinte avant recoloration. En l’absence d’un cycle validé de Chell, sa pose
fixe colorée reste affichée pendant le déplacement. Aucun fichier source, aucune sauvegarde, aucune
récompense et aucun registre de production ne sont écrits par cette page.

Les tests navigateur utilisent des entrées clavier et tactiles réelles. Leur
API de diagnostic `window.artWorkshop.getState()` est en lecture seule. La
validation du parcours atteint réellement les trois points et la sortie sans
téléportation ou modification de l’état depuis le test.

```bash
node --test scripts/artReview/workshopRuntime.test.mjs
python3 scripts/artReview/browserWorkshop.py --chromium /usr/bin/chromium --output /tmp/art-workshop-check
```

`--smoke` limite le contrôle de développement à une résolution et au parcours
Portal. Il ne remplace pas la suite finale sur quatre formats.
