# À hauteur de rue

[Les quatre approches à pied](approches.md) · [Derrière les remparts · les arènes et leurs 14 adresses](arenes.md) · [Comparer 40 images](arene/index.html) · [Viser au pouce en FPS](visee.md) · [Les quatre artisans · seize meubles](artisans.md) · [À l’intérieur des vigies · dix machines](ateliers.md) · [Feux et passages · quatre vues de Thalassa](allumeurs.md) · [Depuis le siège du kart · douze vues](kart.md)

## Du quai au clocher

Les nouveaux toits suivent les neuf étapes de chaque Traverse. Les balcons ambrés marquent les courriers de l’aller et les balcons bleus ceux du retour. Voici six nouvelles vues en jeu sans interface, à 832 × 468 px. [Retrouver les caméras et les conditions](visite.json).

| Au Nexus avant les travaux | Après les travaux, à la même heure et au même endroit |
| --- | --- |
| ![Portique sur les anciennes tours](aux-portes.png) | ![Rouages et verrières derrière le portique](retour-nexus.png) |

| Iron Tempest à la tombée du jour | Neon Requiem sous la pluie |
| --- | --- |
| ![Coudes des conduites en cuivre](valves.png) | ![Enseignes à trois signes](signes.png) |
| Viridienne Ultime à midi | Thalassa Mnémique au couchant |
| ![Pins au-dessus des gradins](canopee.png) | ![Le moulin de la cour et les quais](quais-vue.png) |

![Caustiques sous la passerelle du bassin à Thalassa Mnémique](miroir.png)

### Le phare à galerie de Thalassa

[Modèle, textures et calques séparés dans un ZIP](phare.zip) · [Planche transparente en PNG](phare.png) · [Atelier des toits](../vigies.html?world=Thalassa%20Mn%C3%A9mique&roof=2&lamp=day&angle=1)

![Le phare à galerie sous huit angles](phare.png)

Pour essayer le phare dans un moteur 3D, décompresse le ZIP et importe le fichier GLB. Les quatre textures sont intégrées. Les copies PNG servent à les modifier. Pour le jeu en sprites, découpe la planche en cases de 384 × 384 pixels. Place le pied à (192, 305) et lis chaque ligne de gauche à droite. Les planches des pièces séparées conservent leurs faces cachées.

En local, ouvre [vigies.html](../vigies.html), sélectionne **Thalassa Mnémique**, puis **Toits** et le secteur 2 pour retrouver le phare. Les contrôles et les autres formats sont décrits dans [la Bible](../CITE.md#atelier-des-toits).

## Vues des premiers essais

Six vues depuis des cases praticables de la [Ronde des vigies](../vigies.html). Le moteur logiciel dessine la géométrie, les textures, le ciel et les particules. Ces vues de référence sont calculées sans interface avec la caméra du joueur à 832 × 468 pixels. Elles correspondent à la version [26cdb168](https://github.com/darknigthmare/multiverse-breach/commit/26cdb16878adf3955d5fdf3068f4e1b0cd716209), avant la reprise des toits de la périphérie.

## Thalassa Mnémique

![Le pont entre les deux bannières](thalassa.png)

Le [départ à midi](../vigies.html?world=Thalassa%20Mn%C3%A9mique&sky=day&engine=cpu) se lit entre les deux bannières. Sur la première ligne droite, tourne à gauche vers le corail. Le plan d’eau reflète la passerelle. Le soir, la lumière rase découpe les marches du palier central.

| Case 877, bassin de midi | Case 742, palier du couchant |
| --- | --- |
| ![Reflet du pont et des coraux](bassin.png) | ![Passerelle et moulin à marée au couchant](coraux.png) |

## Nexus de Convergence

![Le portique du retour et ses lampes](aux-portes.png)

Sur le chemin du retour, le disque bleu signale la dernière case à valider. La [vue à l’aube](../vigies.html?world=Nexus%20de%20Convergence&sky=dawn&engine=cpu) montre le repère du centre derrière le passage.

![Le repère au-dessus des terrasses](verriere.png)

## Neon Requiem

![Arrivée dans la rue sous la pluie](neon.png)

Au [départ de nuit](../vigies.html?world=Neon%20Requiem&sky=night&engine=cpu), les deux feux roses encadrent la première montée. Dans **Affichage**, active la météo, la brume et les particules. Désactive les mouvements réduits si tu souhaites voir la pluie.

## Reprendre les cadrages

Les [positions enregistrées](vues.json) donnent la case, l’œil en mètres, le cap en radians depuis le nord, l’inclinaison et l’heure. Les deux angles sont ceux de la caméra dans le moteur. Un cap positif tourne vers l’est. L’inclinaison positive lève le regard. Le temps de départ des particules vaut zéro. Les options de la page ouvrent le quartier sélectionné et conservent ta progression personnelle.
