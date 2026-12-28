# Les neuf balcons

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
