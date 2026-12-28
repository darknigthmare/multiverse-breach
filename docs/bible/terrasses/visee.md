# Déplacements et visée en FPS

Le choix **Déplacements en FPS** se trouve sur le plan de l’arène avant de partir, dans **Directive · Commandes** pendant la partie et dans **Système → Affichage et interface**. Le plan suspend la simulation. Tu peux reprendre au même endroit avec une autre disposition. Le navigateur conserve ce choix si le stockage local est disponible.

| Disposition | Marcher et viser |
| --- | --- |
| Boutons | Maintiens une direction ou une rotation. Sur les petits écrans, les flèches droites servent à marcher et les flèches courbes à tourner. |
| Joystick | Pose le pouce gauche sur le disque et glisse dans l’une des huit directions. Oriente le regard avec le pouce droit en glissant sur le décor. Touche brièvement la vue pour tirer. |
| Clavier | Marche avec **ZQSD** ou **WASD**. Tourne avec les flèches gauche et droite ou glisse sur la vue. La barre d’actions reste accessible. |

**Boutons** reste la disposition initiale. En mode joystick, tu peux aussi donner le focus au disque et maintenir une ou deux flèches. Le retour au centre, une annulation tactile, la perte de la fenêtre, la pause et la rotation de l’écran libèrent le pouce. Si tu maintiens aussi la touche **W**, elle garde la marche avant après le retrait du doigt.

## Thalassa sur téléphone

Néris porte sa tenue de traversée. En 390 × 844, passer des boutons au joystick libère environ 108 px sous le viseur. La hauteur du bloc inférieur comprend les jauges, les actions et leur écart. Le jeu reste en pleine page dans les deux cas.

| Boutons · 285 px | Joystick · 177 px |
| --- | --- |
| ![Thalassa avec les commandes de déplacement](visee-boutons.png) | ![Thalassa avec la commande au pouce](visee-pouce.png) |

Les captures viennent de la même mission jouée à deux instants différents. En format court, les trois symboles près des touches **F**, **C** et **X** désignent la technique secondaire, la défense et l’ultime. Le plan affiche les commandes détaillées.

![Disposition avec les six touches conservées en 568 × 320](visee-paysage.png)

## Sur grand écran

Le gantelet prend appui au bas de l’écran si les deux côtés laissent assez de place. Sinon, il repose contre le tableau de commandes. La barre de charge garde la marge choisie. Le viseur, la trajectoire, les collisions et les temps de récupération restent communs aux trois dispositions.

![Vue de Néris à Thalassa en 1 280 × 920](visee-cadre.png)

[Voir les gantelets des 81 Passeurs](gantelets.md) · [Ouvrir l’atelier de Néris](../gantelets.html?driver=neris_vale&mode=fps&phase=reload&frame=3&suit=cross&sky=dusk) · [Revenir aux terrains](../TERRAINS.md)

## Contrôles de disposition

Dans Chromium, les essais couvrent les trois modes de déplacement, deux langues, deux configurations d’affichage et huit formats de 320 × 568 à 1 280 × 920. Ils utilisent deux personnages, Néris et Eira. Les 96 relevés laissent le centre du viseur libre. Les 992 zones tactiles de commande mesurées font au moins 44 × 44 pixels CSS. Les essais vérifient aussi la coexistence de deux contacts et d’une touche, la pause, la reprise et la persistance du choix. Les relevés sur navigateur ne mesurent ni la latence ni le confort sur un téléphone physique.

La seconde série utilise un HUD à 140 %, le texte à 150 %, une marge de 32 px et le contraste renforcé. Les petits écrans limitent la taille de certains libellés de combat pour garder la visée libre. Les noms complets restent accessibles dans le plan.

Depuis la racine du dépôt, sur un serveur local qui expose le jeu et ses pages de test, lance les deux commandes suivantes avec Chromium, Python et Playwright.

```sh
python3 scripts/browserExtinctionStick.py --url http://127.0.0.1:4173 --out visee
python3 scripts/browserExtinctionStick.py --url http://127.0.0.1:4173 --large --out visee-large
```

À partir de ces mesures, `node --test scripts/extinctionCueLayout.test.mjs` contrôle 768 dispositions de combat. Elles couvrent toutes les combinaisons d’une attaque annoncée, d’un danger au sol et de la jauge de vie du champion. Le calcul vérifie les écarts avec le radar, les commandes, la directive et le centre du viseur.

[Relevés de cette série](visee.json)
