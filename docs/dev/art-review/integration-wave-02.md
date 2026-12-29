# Deuxième vague de l’atelier visuel

Cette vague ajoute Star Wars, Sonic, Dragon Ball Z et Doom à la collection.
Les références retiennent Bespin dans L’Empire contre-attaque, Sonic moderne,
Goku adulte en forme de base et l’armure de DOOM Eternal. Le bonus violet de
Doom est identifié comme une variante déjà présente dans le projet.

| Famille du lot | Images produites | Génération |
| --- | --- | --- |
| Illustrations de lieux | 4 / 4 | 100 % |
| Sprites en pose unique | 3 / 4 | 75 % |
| Modules de décor indépendants | 4 / 4 | 100 % |
| Objets indépendants | 4 / 4 | 100 % |
| Ensemble de cette vague | 15 / 16 | 93,75 % |

Les deux vagues réunissent 30 propositions principales pour 32 entrées et huit
univers. Ces pourcentages mesurent la génération de cette collection. Ils ne
mesurent pas la complétion graphique de l’ensemble du jeu.

## Images et corrections

Les lieux possèdent un sol visible et des approches lisibles. Les décors isolés
comprennent une passerelle de Bespin, une boucle Green Hill, la plateforme des
Cell Games et une arche Sentinel. Les ouvertures des modules restent transparentes.

Les trois nouveaux sprites représentent Sonic moderne, Goku adulte et le Doom
Slayer. La correction de ce dernier ajoute les accessoires de son épaule et de
son avant-bras gauches. Sa première version reste disponible dans l’historique.
Les nouveaux personnages sont des poses fixes. Les anciens atlas animés restent
conservés.

La poignée MPP désactivée constitue une pièce indépendante. Les deux essais de
sabre allumé sont conservés comme études non validées, avec leurs réserves de
proportion. Une lame et ses effets pourront être assemblés séparément dans le
moteur. Les autres objets sont les chaussures de Sonic, le Dragon Radar et le
bonus violet issu de l’inventaire Doom du projet.

Le service d’images a refusé deux tentatives de sprite Vader. L’entrée reste
signalée comme bloquée et ne présente aucune nouvelle image produite. Le projet
initial de Super Shotgun a également été refusé. Il a été remplacé par le bonus
violet, avec une référence et une description propres à cet objet.

## Page de développement

La galerie permet de sélectionner une vague et de distinguer ses compteurs de
ceux de la collection complète. L’adresse conserve la pose de l’ancien atlas,
le fond, le mode de comparaison, la taille native et la position du curseur.
Les anciennes adresses restent utilisables. Les essais conservés sont accessibles
dans les détails des fiches, avec leurs empreintes et leurs motifs de reprise.

Les fichiers et rapports de la première vague restent inchangés. Le registre
continue de couvrir les quatre familles des 525 quartiers. L’inventaire des
manifestes reste celui des 13 615 fichiers déclarés à sa révision documentée.

## Portée de la vérification

La [revue visuelle de cette vague](reviews/wave-02.md) et ses
[mesures](reviews/wave-02.json) décrivent les contours, les petites échelles,
les références et les limites individuelles des candidats. La fidélité absolue
1:1 reste à valider. Les modules reconstruits ne certifient pas les mesures
exactes des lieux canoniques.

Les nouveaux assets restent dans la documentation de développement. Ils ne
remplacent pas les images utilisées par les modes de jeu. Aucun changement de
sauvegarde, de récompenses ou de gameplay n’est effectué dans cette vague.

Les contrôles concernent les fichiers, la galerie et ses interactions. Une
compilation complète du jeu et une nouvelle revue artistique dans une partie
jouable constituent des vérifications distinctes.

La [suite navigateur](verification/browser-wave-02.json) réussit sur quatre
formats, de 320 × 568 à 1280 × 920 pixels. Elle décode 94 images par format,
contrôle six comparaisons de sprites et cinq liens de fichiers d’essais, sans
erreur JavaScript, erreur HTTP ni requête distante. Les comportements de reprise
après une image ou un catalogue indisponible passent également.

La suite porte sur l’instantané du catalogue indiqué dans son rapport. Après
l’injection finale des notes de revue, un
[contrôle supplémentaire](verification/browser-wave-02-final.json) vérifie les
compteurs et l’affichage du catalogue final dans les quatre formats. Aucun PNG
ni JavaScript n’a changé entre ces deux contrôles. Les captures
[ordinateur](verification/galerie-wave-02.png) et
[mobile](verification/galerie-wave-02-mobile.png) montrent cet état final.

Le contrôle de reproductibilité du catalogue, l’audit des empreintes et de la
transparence, la syntaxe JavaScript et le contrôle des espaces Git réussissent.
Les 49 fichiers d’images de la première vague restent identiques. Les quinze
notes individuelles de la nouvelle revue correspondent aux empreintes finales
des candidats. Aucune de ces vérifications n’approuve automatiquement leur
fidélité artistique.
