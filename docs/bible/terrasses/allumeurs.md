# La ronde des allumeurs

[Partir à Thalassa](../vigies.html?lanterns=1&world=Thalassa%20Mn%C3%A9mique&sky=night) · [Télécharger la scène de nuit](allumeurs-thalassa.zip) · [Positions et commandes des quatre vues](feux.json) · [Autres vues de rue](README.md)

La navette du soir doit rentrer sous le portique. Les allumeurs partent avec une lanterne ambre. Dans chaque quartier, leur tournée descend de la vigie la plus haute à la plus basse. Chaque pupitre remis en état maintient ses passerelles ouvertes jusqu’au retour.

## Premier arrêt sur le quai

À Thalassa Mnémique, le sas des Archives de Sel demande le feu bleu. Depuis le portique, longe la promenade sur neuf cases vers l’est, puis monte de trois cases vers le nord. Tu arrives au levier A. La poignée commande la lentille, qui éclaire le cuivre et les joints de la pierre.

| Avant de tirer le levier | Après avoir appuyé sur E |
| --- | --- |
| ![Lentille ronde et reflet ambré sur le quai](feux-ambre.png) | ![Lentille en losange et lueur bleue sur les dalles](feux-bleu.png) |

Les croix prennent la couleur de la passerelle. Quand le feu correspond, tu peux passer. Une fois la vigie réparée, tu peux de nouveau franchir cette passerelle avec l’autre feu. Le portique reste debout.

| Au couchant avec la flamme ambre | Au même endroit avec la flamme bleue |
| --- | --- |
| ![Croix bleue au pied de la montée](feux-barre.png) | ![Accès libre au pied des marches derrière les piliers en diagonale](feux-passage.png) |

## Lire la carte

![Levier A et itinéraire vers le sas. La flèche orange situe le porteur](plan-feux.png)

- Les carrés A, B et C sont les leviers. Tu peux te servir de chacun plusieurs fois.
- Les numéros indiquent l’ordre des vigies. Les disques demandent l’ambre, les losanges le bleu. Une vigie verte est en service.
- Les petits rectangles désignent les passages libres. Les croix indiquent les passages fermés. Une rangée de quatre traits monte d’un palier.
- La ligne dorée s’arrête au prochain geste. Tu peux choisir un détour sur le plan, puis reprendre le guidage.

| À Thalassa | Feu | Travail |
| --- | --- | --- |
| 1 · Sas des Archives de Sel | Bleu | Équilibrer la vanne |
| 2 · Corail-mémoire | Ambre | Alimenter les racines |
| 3 · Moteur de marée | Ambre | Régler l’horloge |
| 4 · Registre de verre | Bleu | Refermer le registre |
| Portique de départ | Au choix | Sceller le carnet |

La tournée la plus courte de Thalassa compte **184 actions**, dont trois bascules. Tourner la caméra, consulter un indice et prendre une photo sont gratuits. Le bouton **Guider** s’arrête à chaque intervention. Lis les aiguilles et valide toi-même les réglages.

## Les fichiers du quai

Le [ZIP de Thalassa](allumeurs-thalassa.zip) reprend la partie après le premier changement de feu. La caméra est à la case 1 246, trois leviers sont accessibles et quatre des sept croisements sont fermés. Le modèle garde le bras bleu en place. Il s’ouvre en mètres, avec l’est en X, le haut en Y et le sud en Z.

| Fichier | Contenu |
| --- | --- |
| `quartier.glb` | Géométrie, instances, caméra, matériaux et lumières de cette vue |
| `quartier.json` | Cases, hauteurs, escaliers déductibles des voisins, stations et état des passages |
| `vue.png` | Image du moteur logiciel à 832 × 468 px |
| `plan.png` | Plan de jeu à 1 440 × 1 056 px |
| `vitrail.png` et `horizon.png` | Insigne et panorama séparés |
| `albedo.png`, `normal.png`, `orm.png` et `emission.png` | Couleur, normales, occlusion avec rugosité et métal, émission |
| `guide.txt` | Repères de dessin, positions des objets et pivots |

Les quatre vues ci-dessus proviennent du rendu logiciel JavaScript exécuté dans V8, avec un canevas de contrôle. Les deux photos de chaque paire partagent la même caméra. Les coordonnées et les pas légaux sont dans [feux.json](feux.json). Pour exporter le quartier à un autre moment, choisis **Affichage → Scène et calques** depuis le jeu autonome.

### Consigne pour un sprite indépendant

Garder le pied de la borne dans l’angle nord-est de la case. Le socle octogonal en pierre tient dans un rayon de 22,6 cm. Un fût sombre monte jusqu’au coffret de laiton. Les deux montants convergent vers le capuchon, à 1,56 m. Le bras s’incline à gauche sous une lentille ambre à dix facettes, à droite sous une lentille bleue à quatre pointes. Isoler la plaque au sol, le coffret, chaque bras, chaque verre, le halo et l’ombre de contact sur fond transparent. Pour les arches, conserver une passe indépendante par croix afin que leur disparition laisse les piliers et la chaussée intacts.
