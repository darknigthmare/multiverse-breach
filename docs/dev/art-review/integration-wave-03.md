# Troisième vague de l’atelier visuel

Cette vague couvre Final Fantasy VII original de 1997, Crash Bandicoot 4 de
2020, Spyro Reignited de 2018 et Portal 2 de 2011. Les costumes, les références
et les limites de chaque continuité sont documentés dans la
[bible de production](bible-wave-03.md). Les quatre univers appartiennent déjà
au registre des 525 quartiers du projet.

| Famille du lot | Images principales produites | Génération |
| --- | --- | --- |
| Illustrations de lieux | 4 / 4 | 100 % |
| Sprites en pose unique | 1 / 4 | 25 % |
| Modules de décor indépendants | 4 / 4 | 100 % |
| Objets indépendants | 4 / 4 | 100 % |
| Ensemble de cette vague | 13 / 16 | 81,25 % |

Les trois vagues réunissent 43 propositions principales pour 48 entrées et
douze univers. Le total inclut 31 images à transparence réelle et cinq entrées
bloquées. Ces nombres mesurent la production de l’atelier. Ils ne mesurent pas
la complétion graphique de tous les quartiers ou de tout le jeu.

## Images et correction

Les quatre paysages montrent un sol et une circulation visuellement lisibles.
Le réacteur Mako possède une passerelle, des marches et une porte industrielle.
La zone volcanique Crash conserve un chemin sec, avec la lave en contrebas.
Les îles de Spyro possèdent un pont et des terrasses. La salle Aperture possède
un grand sol dégagé, des marches et un couloir latéral. Ces compositions ne
fournissent pas les mesures exactes des niveaux canoniques ni leurs collisions.

Les modules isolés sont une passerelle métallique, un pont de basalte, un pont
orné de joyaux et un cadre de porte circulaire. Ce dernier remplace un premier
essai rectangulaire après comparaison avec la porte Portal 2. Le rectangle et
son prompt restent conservés dans le journal. Le cadre final fournit un passage
ouvert, les volets de fermeture et leur mouvement restant à produire.

Les objets sont une Restore Materia verte, les baskets de Crash 4, une gemme
verte Spyro et les Long Fall Boots. Les deux paires de chaussures sont chacune
contenues dans un PNG. Leur séparation gauche/droite et leurs raccords aux
personnages restent à effectuer avant équipement en jeu.

Chell possède une nouvelle pose fixe complète. Le marquage de son débardeur,
le visage et les petits détails restent à vérifier. Les demandes de sprites
Cloud, Crash et Spyro ont été refusées par le service, une tentative chacune.
Aucun PNG n’a été produit pour ces trois entrées. Leurs anciens atlas restent
conservés. Le [journal](attempts-wave-03.json) documente ces refus et les deux
étapes du cadre Portal.

## Références et galerie

Les anciennes images, les références locales et leurs empreintes sont
préservées. Les captures officielles Steam du Final Fantasy VII original sont
conservées intactes et présentées dans un bloc distinct des images générées du
projet. Leur portée et leurs limites accompagnent chaque source. Le modèle de
combat sous éclairage vert ne constitue pas un turnaround détaillé, et le
fragment industriel ne permet pas de déduire toute la géométrie de Midgar.

Les captures de référence se chargent localement dans la galerie. Les pages et
fichiers distants s’ouvrent uniquement par leurs liens. L’audit contrôle les
empreintes des prompts exécutés et celles des images fournies à la génération.
L’export vérifie aussi les anciennes versions, les historiques et les références
canoniques déclarées avant de constituer l’archive autonome.

## Vérification et limites

La [revue visuelle](reviews/wave-03.md) et ses
[mesures](reviews/wave-03.json) couvrent les treize candidats. Les neuf images
isolées ont une marge utile minimale de 32 pixels. Les ouvertures centrales des
quatre modules ont été vérifiées à alpha nul, avec des seuils ou tabliers pleins.
Les 116 images antérieures, les trente candidats antérieurs et les dix fichiers
de rapports antérieurs restent identiques aux empreintes relevées avant le lot.

La [suite navigateur](verification/browser-wave-03.json) passe sur les quatre
formats 1280 × 920, 390 × 844, 320 × 568 et 568 × 320 pixels. Elle décode
142 entrées d’image par format, vérifie sept comparaisons de sprites, sept
liens de fichiers d’essais et les rapports archivés, sans erreur JavaScript,
erreur HTTP ni requête distante. Les reprises après image ou catalogue
indisponible passent également.

Un [contrôle ciblé des références](verification/references-wave-03.json)
complète la suite sur le même catalogue final. Le script attend maintenant le
décodage et deux peintures avant de capturer les sources, avec un décalage
adapté à l’en-tête fixe. Cette correction concerne les captures de vérification.
Le bloc de références de la galerie reste inchangé après les essais complets.
Les captures [ordinateur](verification/galerie-wave-03.png),
[mobile](verification/galerie-wave-03-mobile.png) et
[références sur mobile](verification/references-wave-03-mobile.png) ont été lues.

La reproductibilité du catalogue, les empreintes des fichiers et des entrées
de génération, les syntaxes JavaScript/Python et le contrôle des espaces Git
passent. La suite navigateur utilise ici Chromium système avec
`--chromium /usr/bin/chromium`.

La fidélité absolue 1:1 reste non validée. Les nouveaux fichiers demeurent dans
la documentation de développement. Ils ne sont pas encore intégrés dans les
registres du jeu. Les animations, les pivots, les collisions, les cartes de
matériaux et l’intégration jouable restent des tâches distinctes. Les ombres,
les reflets et les lumières visibles sont déjà dessinés dans les PNG.

Aucune modification du runtime, des sauvegardes, des récompenses ou du
gameplay n’est incluse. Aucune compilation complète du jeu n’est effectuée
pour cette vague de l’atelier.
