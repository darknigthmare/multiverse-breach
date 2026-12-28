# Les neuf balcons

[Ouvrir la tournée hors ligne](../tournee.html?world=Thalassa%20Mn%C3%A9mique&driver=neris_vale&suit=cross&sky=dusk&camera=2d) · [Choisir la carrosserie](../carrosseries.html?world=Thalassa%20Mn%C3%A9mique&driver=neris_vale&suit=cross&sky=dusk)

Pars du **Terminal de la Cité → Quartier → Les neuf balcons** ou du **Kart → grille de départ → Brevet de précision**, avec un pilote disponible et le circuit d'un quartier sélectionné. Dans la Cité, une tenue originale choisie dans La relève accompagne le départ. Mirelle assure le service quand aucune de ces tenues n'est équipée. Dans le garage, tu gardes ton pilote et sa livrée.

Les neuf étapes suivent les neuf façades de la Grande Traverse. La rangée de sceaux donne l'ordre complet avant le départ. En course, lis le prochain symbole, la distance et la consigne suivante. Chaque repère s'éteint au franchissement, même si tu l'as manqué. Après le neuvième, passe encore la ligne d'arrivée. Tu as 45 secondes.

| Sur la route | Au volant |
| --- | --- |
| Deux chevrons ambre | Tiens gauche, touche ←, Q ou A |
| Losange menthe | Relâche la direction |
| Deux chevrons bleus | Tiens droite, touche → ou D |
| Croisière automatique | Z, W ou ↑ pour accélérer, S ou ↓ pour freiner |
| Turbo | À pleine vitesse, tiens Espace pendant un virage puis relâche |
| Vue | C alterne poursuite, vue aérienne et route 2D |
| Pause | P suspend ou reprend. F photographie le décor en PNG. R recommence. B revient au menu |
| À l'arrêt | G montre le parcours au ralenti, V rejoue ton record |

Sur écran tactile, garde un doigt sur la direction et un autre sur la pédale. La manette standard utilise le stick ou la croix, RT, LT et RB. Start met en pause et X change la vue. Après déconnexion, relâche le stick et les gâchettes avant de reprendre.

Le record départage les tours par nombre de passages réussis, puis par précision sur 900 points, puis par temps. Le jeu rejoue les commandes enregistrées sur l'appareil pour vérifier les neuf temps intermédiaires. La démonstration et la relecture laissent ton record intact. La tournée garde sa propre feuille de route, séparée des trophées, des deux votes et des améliorations du garage.

## Quatre instants sur la piste

| Au centre du quai haut | À gauche du phare |
| --- | --- |
| ![Losange de Thalassa en journée](balcon-menthe.png) | ![Flèches ambre au crépuscule](balcon-ambre.png) |
| **Sous le tablier de Neon Requiem** | **Au départ du Nexus** |
| ![Chevrons azur sous la pluie](balcon-azur.png) | ![Mirelle en tenue de quartier](balcon-depart.png) |

Ces vues de 960 × 540 proviennent du rendu logiciel 2D du jeu dans un banc d'essai JavaScript. Le banc rasterise les formes, sans texte ni interface. Les [paramètres](balcons.json) indiquent le pilote, le ciel et l'instant de chaque vue. Elles servent à contrôler la position du portique et la lisibilité des voies. La comparaison visuelle aux sources de chaque univers reste à valider.

## Contrôles de conduite

- 525 tracés, 4 725 portiques, trois sur chaque voie par tour.
- Avec les changements de voie de la démonstration, les 21 délais de réaction de zéro à vingt pas à 60 Hz aboutissent à 11 025 tours complets. La vérification emploie les parcours du guide de pilotage et la simulation du jeu à l'allure de croisière.
- Direction au neutre pendant tout le tour, chacun des 525 parcours donne exactement trois passages, ceux du centre.
- Les essais de commandes en français et anglais utilisent un DOM simulé, à 15, 24, 30, 60 ou 144 Hz. Les tests de contexte graphique utilisent un double WebGL. Ces mesures renseignent sur la simulation et les ressources allouées. Elles ne mesurent pas la fréquence d'images d'un GPU.
- Pour rejouer les contrôles du dépôt, lance `node --test scripts/kart/balcony*.test.mjs scripts/kart/kartRenderer3D.test.mjs`.

## Les trois timbres du courrier

![Au crépuscule, le courrier vire vers le centre après le phare de Thalassa. Le joueur passe sous le portique de gauche.](balcon-fantome.png)

Le courrier suit un tour propre à chaque circuit. À l'arrêt, **Y** le fait venir ou le congédie. Appuie sur **V** pour observer sa trajectoire ou sur **Entrée** pour le défier. **T** affiche ou masque le fantôme, même après le départ. Il s'efface quand les deux karts se superposent et ne peut pas te pousser.

| Timbre | Condition |
| --- | --- |
| Tournée | Franchir les neuf balcons dans le même tour et passer la ligne. |
| Précision | Obtenir au moins 765 points sur 900 sur un tour à neuf passages. |
| Vitesse | Sur un tour à neuf passages, devancer le courrier d'au moins un pas de simulation. Une égalité ne suffit pas. |

Tu peux obtenir ces timbres en plusieurs tours. Ton meilleur score et ton meilleur temps à neuf passages sont conservés séparément. Les deux restent disponibles après fermeture si le navigateur autorise le stockage local. Les anciens records à un seul tour restent lisibles.

### Partager un tour

**Exporter le record** conserve dans un fichier JSON ton meilleur tour au classement par précision. Pour faire la course contre un autre tour, choisis le circuit correspondant puis **Ouvrir un défi**. Une relecture recalcule les positions et les temps à 60 Hz. Seul un tour que tu pilotes compte pour tes records et tes timbres. Les commandes et l'identifiant du circuit tiennent dans un fichier de moins de 8 Kio, sans nom de joueur, sauvegarde ni costume.

[Télécharger 1 050 tours et leur index](timbres.zip). Décompresse le dossier et cherche ton quartier dans `index.csv`. Le fichier `courrier` de chaque circuit donne le tour de référence. Le fichier `timbres` montre une trajectoire qui remplit les trois conditions à la fois. Les 525 trajectoires de démonstration obtiennent au moins 765 points et devancent leur courrier d'au moins 51 pas, soit 0,85 seconde.

Pour recréer les fichiers avec le moteur du dépôt, lance `node scripts/bibleCite/balconyMail.mjs timbres.zip`. Le ZIP distribué emploie la compression Deflate. L'outil local garde les mêmes contenus sans compression.
