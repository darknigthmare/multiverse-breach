# Livraison de l’atelier visuel

Cette livraison porte sur quatre univers choisis dans les exemples du projet.
Naruto suit la première partie, Halo la période Infinite GEN3 et Leon la version
originale de Resident Evil 2 de 1998. L’Ancre suit la référence révisée du Nexus,
avec son gantelet cyan gauche.

| Famille du lot | Images générées | Avancement de génération |
| --- | --- | --- |
| Illustrations | 4 / 4 | 100 % |
| Sprites en pose unique | 3 / 4 | 75 % |
| Modules de décor indépendants | 4 / 4 | 100 % |
| Objets indépendants | 4 / 4 | 100 % |
| Ensemble du lot | 15 / 16 | 93,75 % |

Ces pourcentages décrivent la génération de ce lot. Les quinze nouveaux fichiers
passent les contrôles techniques du catalogue. Onze ont une transparence réelle.
La revue des contours utilise un fond blanc, un fond sombre et un damier, ainsi
que de petites échelles d’affichage. Les trois personnages sont des poses fixes.
Les anciens atlas animés restent conservés.

La génération de Master Chief a été refusée deux fois par le service d’images.
La fiche garde le statut de refus et ses références. Aucune nouvelle image n’est
annoncée pour ce sprite.

## Fidélité et comparaison

La fidélité absolue 1:1 reste à valider. La revue décrit précisément les limites
des façades reconstruites, de la puce Halo et des nouvelles perspectives.
Les images de cette livraison restent dans la documentation de développement.
Leur intégration aux registres graphiques du jeu n’est pas effectuée.

Les anciennes images, références et historiques sont conservés sans changement
d’octets, avec leurs empreintes. La comparaison d’un sprite peut afficher une
cellule de son ancien atlas ou la planche entière. Le curseur de superposition
sert à examiner les images et ne produit aucun score automatique de fidélité.

Le registre couvre les quatre familles de chacun des 525 quartiers. L’inventaire
recense 13 615 fichiers uniques déclarés dans 507 manifestes. Leurs 526 libellés
d’univers incluent les 525 quartiers et le pack Cloud Meadow distinct. Une case
non auditée n’est pas déclarée manquante.

## Séparation des outils internes

Le laboratoire des boosters, les métadonnées de génération des CG, les aperçus
de sprites IA ou OLD et les diagnostics de régulation sont réservés au serveur
de développement avec le paramètre explicite `?devTools=1`. Ce paramètre ne les
active pas dans une compilation de production. Les crédits, les références web
publiques, les préférences graphiques et la gestion des univers restent des
fonctions normales du jeu.

Le code de personnalisation est présenté comme un code de montage. Les messages
de collection expliquent les récompenses concernées avec des termes destinés au
joueur. Les sauvegardes, récompenses et règles de combat restent inchangées.

La galerie se trouve sous `docs/dev/art-review/`, avec ses images et catalogues.
Elle possède son propre accès HTTP et n’est ni importée dans l’application ni
ajoutée au menu du jeu.

## Résultats consultables

- [Revue visuelle détaillée](visual-review.md)
- [Mesures et empreintes de la revue](visual-review.json)
- [Essais du navigateur sur quatre formats](verification/browser.json)
- [Comparaison d’un sprite dans la galerie](verification/comparaison-sprite.png)
- [Aperçus à petite échelle](review-captures/scales.png)

Les captures de revue sont des compositions de contrôle et des vues de la
galerie. Elles ne représentent pas une partie jouable. La compilation complète
de production et une nouvelle revue artistique en jeu restent des vérifications
distinctes de cette livraison.
