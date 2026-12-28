# Les quatre approches

[Essayer le passage A de Thalassa](../extinction.html?world=Thalassa%20Mn%C3%A9mique&mission=extraction&walk=3&sky=dusk) · [Étudier le passage B](../progression.html?world=Thalassa%20Mn%C3%A9mique&map=arena&mission=hunt&lot=7&goal=4&at=50) · [Emporter les 2 100 plans](plans-arenes.zip) · [Retrouver les bâtiments en 3D](arenes.md)

À Thalassa, dans la Cour des relais, le grand pilier bleu attire le regard. Pour le passage A, garde-le en face de toi et fais un pas de côté vers la droite. Longe le bord des chevrons. Le cercle du passage affleure le bord de la piste. Dès que tu y poses le pied, le chronomètre s’arrête.

![La Cour des relais à Thalassa, la destination A à droite et les reflets du soir](approches/reflets.png)

## Entraînement en jeu

Depuis le choix de mission d’**Extinction**, ouvre **Les quatre approches**. Le quartier de ton personnage est présélectionné quand il dispose d’une résonance locale. Dans la Bible, le simulateur se met en pause à l’ouverture. Après ta séance, reprends la simulation quand tu veux.

1. Choisis l’un des 525 quartiers et l’un des quatre terrains. **1** et **2** mènent aux deux cercles d’effet du quartier. **A** et **B** mènent aux passages. Les flèches indiquent la prochaine bifurcation.
2. **Démo** suit la ligne jusqu’au centre de la cible. Reprends la main quand tu veux pour travailler un virage difficile. La séance reste alors un essai accompagné.
3. **Démarrer** donne 45 secondes pour rejoindre la zone à pied. Évite les plaques de saut bleues. Une étoile récompense l’arrivée, une le temps et une la distance. Tu peux couper un virage. En entrant dans le rayon d’arrivée, tu peux terminer avant le centre du cercle.
4. **Revoir** rejoue ta meilleure tentative à partir des commandes enregistrées. Les étoiles priment, puis le temps, puis la distance. Chaque couple terrain et destination garde son record dans le quartier. Les démos, leurs reprises et les relectures ne modifient aucun record. Le carnet de la Bible reste séparé du jeu. Si le navigateur refuse l’enregistrement, un nouveau record est signalé comme temporaire.

| Départ dans la Bible | Arrivée dans le jeu |
| --- | --- |
| ![Le départ en 320 × 568](approches/depart.png) | ![Le record à trois étoiles dans la Cour des relais](approches/arrivee.png) |

| Action | Clavier et souris | Manette |
| --- | --- | --- |
| Choisir une cible | 1 à 4 avant le départ | Croix gauche et droite ou gâchettes hautes |
| Démarrer ou reprendre | Entrée sur le bouton | A |
| Se déplacer | ZQSD ou WASD | Stick gauche |
| Tourner | ← et → ou glisser sur le décor | Stick droit |
| Voir la démo ou son record | Boutons Démo ou Revoir | X ou Y |
| Afficher le plan | M | Sélection |
| Afficher les flèches | G | Bouton à l’écran |
| Mettre en pause | P ou Échap | Start |
| Recommencer | R | Bouton à l’écran |
| Quitter | B ou la croix | B au départ ou après l’arrivée |

Sur écran tactile, garde la main gauche sur les flèches de déplacement. Tourne en glissant la main droite sur le décor ou en maintenant l’une des deux touches courbes. Relâcher une touche après l’arrivée garde la fiche du résultat ouverte.

![Le plan laisse la place aux deux commandes de rotation en 568 × 320](approches/virage.png)

## Lire le plan

Dans l’onglet **FPS** du [registre](../progression.html?map=arena), la vue de gauche donne les quatorze adresses du quartier. Chaque numéro correspond à une caméra R01 à R14 du modèle 3D. Le plan de droite agrandit la zone de combat. Choisis le terrain puis la destination et avance le curseur. L’adresse de la page conserve ta sélection. L’exercice repart toujours du point de départ.

![La septième adresse de Thalassa et le passage B, à 99 % du trajet](approches/double-plan.png)

<img src="approches/carte-mobile.png" alt="Carte du terrain seul, passage B à Thalassa" width="270" align="right">

Les obstacles suivent les coordonnées de collision du jeu. Le nord est en haut. Les cercles verts indiquent les effets, les pastilles mauves les passages et les chevrons les tremplins. Le volet rose signale le raccourci des 504 quartiers qui en disposent. Les 21 autres conservent leur circulation d’origine. Les 1 050 cercles ont un nom local et un effet en français et en anglais.

Pour comparer les virages, télécharge le SVG à la position désirée. L’archive réunit les 2 100 SVG de départ, 2 100 fichiers JSON, une notice et un index CSV. Les quatre polylignes de chaque JSON partent du point (0, 0). Elles contournent les plaques de saut et laissent de la place au déplacement du joueur le long des parois.

<br clear="all">

## Contrôles effectués

| Vérification | Résultat |
| --- | --- |
| Implantations de mission distinctes | 2 100/2 100 · 100 % |
| Approches à pied sans contact avec les plaques de saut | 8 400/8 400 · 100 % |
| Étoiles des essais simulés au clavier | 25 200/25 200 · 100 % |
| Records relus en simulant les commandes | 8 400/8 400 · 100 % |
| Dispositions du menu et du viseur, 36 formats × 2 langues × 5 états | 360/360 · 100 % |

Le moteur de jeu a parcouru 820 211 pas de contrôle sur les segments de référence. Un deuxième essai utilise le déplacement et la rotation au clavier à 60 pas par seconde. Le guide de démo atteint le centre, alors que le joueur termine à l’entrée de la zone. La distance de référence varie de 5,81 m à 20,58 m. Les essais mesurent l’accessibilité des chemins et la fidélité des plans aux données du jeu. L’appréciation visuelle de chaque quartier demande une revue séparée.

Pour reproduire les contrôles, exécute les commandes depuis la racine du dépôt.

```sh
node --test scripts/extinctionApproach.test.mjs scripts/mosaicArcadesRegister.test.mjs
node scripts/bibleCite/extinction.mjs --check
node scripts/bibleCite/register.mjs --check
node scripts/bibleCite/registerSheets.mjs arena plans-arenes.zip
python3 scripts/bibleCite/checkRegister.py
python3 scripts/bibleCite/checkApproachHud.py
python3 scripts/bibleCite/checkApproaches.py
```

Le dernier script accepte aussi `--url` suivi de l’adresse du serveur des scènes de test du jeu. Le contrôle de manette utilise une entrée simulée. Chromium utilise SwiftShader pour les vues WebGL sans carte graphique dédiée.
