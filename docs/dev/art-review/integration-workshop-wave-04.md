# Assemblage et essais jouables — vague 4

Cette livraison poursuit les quatre chantiers proposés après la troisième
vague. Elle assemble Final Fantasy VII original de 1997, Crash Bandicoot 4,
Spyro Reignited et Portal 2 dans un laboratoire autonome en Canvas 2D.
Les nouveaux parcours sont conçus pour les essais. Ils ne constituent pas
des relevés des cartes canoniques ni de nouveaux niveaux intégrés au jeu.

| Chantier du lot | Livré | État |
| --- | --- | --- |
| Plans de parallaxe distincts | 12 / 12 | 100 % produits et contrôlés |
| Chaussures individuelles | 4 / 4 | 100 % produites et contrôlées |
| Supports de palettes sélectives | 5 / 5 | 100 % des supports du lot contrôlés |
| Parcours de laboratoire | 4 / 4 | 100 % parcourus dans les quatre formats testés |
| Cycle de marche Chell validé | 0 / 1 | Études conservées, correction refusée |

Les dix-sept images principales existent. Seize passent leurs contrôles
techniques et leur revue pour l’atelier. L’étude d’animation reste exclue de
la lecture en jeu de laboratoire. Ces nombres ne mesurent pas la complétion
graphique des 525 quartiers ou de la campagne.

## Plans et appuis

Chaque univers possède un fond lointain opaque, un plan intermédiaire détouré
et une bande de sol détourée. Les plans sont chargés séparément et leur
décalage reste borné. Aucun raccord de tuiles n’est supposé validé.

Le haut du sol est mesuré dans le PNG avec un seuil d’alpha de 230 et une
couverture horizontale de 95 %. Les repères natifs sont 735 pixels pour
Final Fantasy VII, 797 pour Crash, 728 pour Spyro et 773 pour Portal, sur
1024 pixels de haut. Le renderer aligne ces lignes sur le sol physique du
laboratoire. Les contours de collision proviennent des parcours, pas d’une
interprétation automatique des couleurs de l’image.

Les anciens atlas sont lus sans modification de leurs fichiers. Les appuis
verticaux sont mesurés par cellule et le centre horizontal est stabilisé pour
limiter les sauts dus aux poses. Les états de l’ancien atlas Spyro ne forment
pas une marche homogène. Sa pose fixe reste utilisée pour ces parcours.

## Équipements et palettes

Chaque basket Crash et chaque Long Fall Boot possède son propre PNG. Les
paires antérieures sont conservées. Les vues restent des études d’équipement,
sans adaptation automatique aux pieds des personnages.

L’éditeur propose des teintes sélectives pour les quatre pièces et pour les
vêtements orange de Chell. Les masques sont calculés en mémoire. Les aperçus
original, personnalisé et masque, les fonds blanc/sombre/damier, le choix par
pièce et la réinitialisation permettent de vérifier les sélections. Les lacets,
semelles, brides, ressorts et zones de peau sont protégés par les profils
contrôlés, aux points et échelles examinés. Les limites de sélection sont
documentées dans les rapports.

Aucun PNG source n’est recoloré sur disque. Ces palettes sont des essais
locaux, sans écriture dans une sauvegarde de joueur ni attribution de récompense.

## Études de marche et blocage

Deux bandes de quatre poses Chell ont été produites. Le premier essai reste
conservé sous `animation/chell-walk-attempt-01.png`. Le second garde la même
jambe dominante dans deux contacts et certains pieds débordent les cellules.
Il ne constitue pas un atlas de marche utilisable.

Une pose de contact opposée indépendante a été demandée pour corriger
l’appui, puis refusée par le service d’images. Aucun fichier n’a été produit
pour cette correction. Le [journal](execution-workshop-wave-04.json)
conserve les dix-neuf événements, leurs consignes exactes, leurs références
et leurs empreintes. Cette correction n’est pas relancée par une autre méthode.

Le manifeste maintient `technicalReady: false` et
`runtimePreviewAllowed: false` pour la bande finale. Le laboratoire conserve
la pose fixe de Chell, y compris après un choix de palette et en déplacement.

## Périmètre technique

Le laboratoire possède ses déplacements, ses sauts, ses sols, ses obstacles,
ses points de contrôle, sa réapparition et ses sorties. Il réutilise les
contrats de pas fixe et de commandes du jeu, copiés sans modification avec
leurs empreintes et leur révision dans
[engine-provenance.json](runtime/engine-provenance.json). La simulation s’arrête
à la pause et à la perte de focus, puis exige un nouvel appui.

Le clavier, les boutons tactiles et le plein écran sont propres au laboratoire.
La préférence de mouvement réduit est respectée. Les parcours restent séparés
des sauvegardes, récompenses et menus de production. Aucun audio n’est chargé.

La fidélité absolue 1:1, la géométrie des lieux canoniques, les animations
complètes, les cartes de matériaux et l’intégration aux modes du jeu restent
à valider. Aucune compilation complète du jeu n’est effectuée pour ce lot.

## Vérifications reproductibles

Les [23 tests unitaires](verification/workshop-wave-04/unit-tests.txt) passent.
Ils couvrent les parcours, les collisions, les points de contrôle, le saut,
la caméra, les sources de commandes et les transformations de couleur.

Les rapports de palettes distinguent les instantanés effectivement testés.
Les contrôles des [équipements réels](verification/workshop-wave-04/palette-gear.json),
des [pixels et masques](verification/workshop-wave-04/palette-pixels.json),
de la [page intégrée](verification/workshop-wave-04/palette-integrated.json)
et du [garde final des sources](verification/workshop-wave-04/palette-guard.json)
conservent leurs empreintes respectives. Le dernier durcissement d’entrée
n’a pas modifié le traitement des couleurs. Les aperçus
[ordinateur](verification/workshop-wave-04/palettes-desktop.png) et
[mobile](verification/workshop-wave-04/palettes-mobile.png) ont été relus.

La revue conserve les empreintes des 173 images, des 13 rapports et des
43 candidats antérieurs. Le manifeste ne certifie pas les animations par
simple différence de pixels. L’audit du laboratoire vérifie les dix-neuf
événements de génération, les images de référence, les sorties conservées,
le refus sans fichier et les deux copies exactes des contrats du moteur.

La [suite navigateur finale](verification/workshop-wave-04/browser.json)
réussit seize traversées au clavier réel, quatre scènes dans quatre formats
1280 × 920, 390 × 844, 320 × 568 et 568 × 320. Chaque traversée atteint les
trois points et la sortie sans réapparition. Les alias de touches, deux
contacts tactiles natifs, la pause/reprise, la perte de focus, la navigation
depuis la galerie, le plein écran et la palette sur Chell passent également.
Aucune erreur JavaScript ou HTTP ni requête externe n’est observée.

Le plein écran paysage compact rend 259 pixels sur 320 de hauteur au Canvas.
Le pilote de test tient compte de la largeur des pieds et de la tolérance de
bord existante. Les assertions de sortie, de points et de réapparition restent
inchangées. Les sources de rendu demeurent identiques pendant la suite.
L’[instantané testé](verification/workshop-wave-04/tested-workshop-assets.json)
permet de retrouver les mesures exactes utilisées.

Les captures [ordinateur](verification/workshop-wave-04/scene-desktop.png),
[mobile](verification/workshop-wave-04/scene-mobile.png) et
[plein écran paysage](verification/workshop-wave-04/scene-fullscreen-landscape.png)
montrent l’état livré. Les [contrôles des sources](verification/workshop-wave-04/source-audit.json)
passent avec dix-sept fichiers principaux, seize utilisables au laboratoire et
une correction refusée. La marche de Chell et celle de l’ancien atlas Spyro
restent désactivées, sans les confondre avec une marche validée.
