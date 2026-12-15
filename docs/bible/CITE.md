# La Cité-Mosaïque · Guide de visite

[Explorer l’atlas hors ligne](cite.html) · [Avant-poste UNSC](cite.html#universe-halo) · [Raccoon City](cite.html#universe-resident-evil) · [Retour à la bible](index.html)

## Entrer dans un univers

Depuis l’Atrium des Ancres, prends le portail à l’est vers la **Galerie des Trames**. Le recrutement d’un habitant rend son univers accessible si son extension est installée. Cherche le nom de l’univers dans la Galerie. Pour rejoindre Raccoon City, choisis **Resident Evil**.

Les habitants du lieu circulent près de leurs points de rendez-vous. Le répertoire du terminal permet de faire venir un autre compagnon recruté. Les vitrines exposent les reliques locales et le lutrin du Codex reprend la couverture des archives de l’univers.

1. Appuie sur **M** ou touche le plan. Choisis une destination dans **Itinéraire à pied**. La ligne tient compte de ta position, des bâtiments et de l’état du passage.
2. Choisis **Rejoindre** pour marcher jusqu’à la destination. Active les relais A et B pour ouvrir le raccourci. Le plan montre alors un accès supplémentaire.
3. Dans **Traversée**, choisis **Aller** ou **Retour**. Rallie les cinq anneaux dans l’ordre. Le premier mouvement après le départ lance le chronomètre. Une liaison manquée interrompt la série, tu peux terminer la traversée.
4. Cherche les trois panoramas avec la boussole. Le portail violet au sud du point d’arrivée ramène à la Galerie.

## Deux itinéraires à essayer

### Halo · Liaison des hangars

![Le pont d’envol encadré par les pylônes et les failles](captures/cite-halo.jpg)

La bande centrale sépare deux pylônes. En montant, tu débouches sur la coursive en lacets au-dessus des cascades. À l’ouest, le coude contourne une faille avant de descendre à la rampe d’extraction. À l’est, le pont de relève et le passage des hangars forment une boucle qui raccourcit le trajet quand les deux relais sont actifs. Les balises restent visibles lorsque les animations sont réduites.

### Resident Evil · Détour par la pharmacie

![Le parvis du commissariat de Raccoon City sous la pluie](captures/cite-raccoon.jpg)

Face au commissariat, le passage piéton de gauche mène à la pharmacie et à la ruelle arrière. À droite, l’escalier de service rejoint la même ruelle, plus près du garage. Les véhicules immobilisés découpent les places de stationnement. En bas du boulevard, le quai des ambulances marque le second relais. Le détour reste praticable dans les deux sens avant l’ouverture de la barrière.

## Du territoire au tracé

Les 523 autres quartiers disposent chacun de cinq choix de passage consécutifs, d’un ensemble de sorties sur la place et d’accès aux quais. Ces choix déterminent les rues, les îlots bâtis et les portes. Les variations de dimensions restent stables entre deux visites et entre les langues. Les sols, les constructions et les effets atmosphériques sont partagés selon 24 milieux.

| Quartier | Traversée | Ce qui change sur le terrain |
|---|---|---|
| [Neon Requiem](cite.html#universe-neon-requiem) | Le jour à crédit de Nadir-9 | Passage entre les immeubles au départ, bifurcation au quatrième îlot, percée sur le quai ouest. |
| [Viridienne Ultime](cite.html#universe-viridienne-ultime) | Les éclipses des jeunes pousses | Fourche sous la canopée au deuxième îlot, puis détour au sud et accès au quai est. |
| [The Aether Crown](cite.html#universe-the-aether-crown) | La montée des vapeurs de cuivre | Fourche centrale, deux descentes voisines vers le marché et passage sur le quai est. |
| [The Crownless Sea](cite.html#universe-the-crownless-sea) | Le vote des capitaines | Deux chemins aux extrémités, cinq descentes vers la place et un accès sur chaque quai. |

![Les 24 bâtiments repères des mondes originaux](captures/cite-reperes.png)

Les horloges de Meridian Clockwork, le phare du Drowned Testament et la verrière de Viridienne reprennent des motifs de leurs panoramas. Le bâtiment visible et l’endroit d’où l’on observe le paysage ont des positions distinctes.

## Couverture du catalogue complet

| Critère | Mesure | Couverture |
|---|---:|---:|
| Quartiers avec nom, repère, ambiance et traversée en français et anglais | 525 / 525 | 100 % |
| Quartiers avec plan, tracé et collisions distincts | 525 / 525 | 100 % |
| Mondes originaux avec bâtiment repère spécifique | 24 / 24 | 100 % |
| Trajets depuis l’arrivée vers 17 destinations fixes, porte fermée | 8 925 / 8 925 | 100 % |
| Panoramas accessibles dans les quartiers | 1 575 / 1 575 | 100 % |
| Traversées aller et retour validées puis relues en sauvegarde | 1 050 / 1 050 | 100 % |
| Quartiers avec un dessin intégral propre au lieu | 2 / 525 | 0,38 % |
| Univers avec missions de personnages, 100 missions au total | 61 / 525 | 11,62 % |

Les quatre secteurs centraux s’ajoutent aux quartiers d’univers. Ils portent le total à 1 587 panoramas et 1 058 traversées. Les 464 univers sans mission de personnage spécifique conservent leurs activités d’exploration. Chaque carte représente une reconstruction originale dans la Cité. Les mesures portent sur les éléments indiqués et ne certifient pas une reproduction à l’identique des univers de référence.

## Vérification et mise à jour

L’[atlas](cite.html) fonctionne hors connexion. Cherche un lieu, sélectionne **Traversée 1–5** ou clique sur un point du sol. Le bouton du raccourci simule la porte sans toucher à la sauvegarde. Les cartes utilisent les tracés, décors et collisions fixes du jeu. Les résidents en mouvement et les objets de mission dépendent de la partie et sont absents de l’atlas.

- `npm run test:cite` contrôle les trajets, les interactions, le placement des habitants et les missions.
- `npm run bible:cite` actualise le fichier de visite. `npm run test:bible` contrôle sa fraîcheur et les fiches de Mêlée et de costumes.
- `python3 scripts/bibleCite/browser.py` vérifie les 525 rendus hors ligne avec Chromium et Playwright.
- Les essais de jeu utilisent le composant de la Cité et le profil de test « QA ». Les scripts `scripts/browserMosaicWorlds.py` et `scripts/browserMosaicAtlas.py` exercent le clavier, le tactile simulé et le portail de retour dans une version locale de `scripts/fixtures/city-extinction.html`.
