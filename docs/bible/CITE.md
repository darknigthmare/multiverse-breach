# La Cité-Mosaïque · Guide de visite

[Explorer l’atlas hors ligne](cite.html) · [Konoha](cite.html#universe-naruto) · [Avant-poste UNSC](cite.html#universe-halo) · [Raccoon City](cite.html#universe-resident-evil) · [Essayer les intérieurs](interieurs.html) · [Retour à la bible](index.html)

## Les ateliers des vigies

[Essayer la vanne](vigies.html?world=Thalassa%20Mn%C3%A9mique&atelier=2&sky=dusk) · [Voir la maquette](vigies.html?world=Thalassa%20Mn%C3%A9mique&atelier=2&vitrine=1) · [Dix machines en images](terrasses/ateliers.md) · [Sas et pièces en 3D](terrasses/atelier-thalassa.zip)

Ouvre **Cité → Terminal (M) → Quartier**. Pars dans une ronde, avance jusqu’au premier signal avec **G** et entre avec **E**. Les trois cadrans se commandent par pression sur le verre ou avec les touches **1**, **2** et **3**. Une même rotation peut entraîner plusieurs aiguilles. Maintiens **Maj** pour tourner dans l’autre sens. Quand les trois pointes blanches coïncident avec les triangles d’or, **E** remet la machine en service.

Avant de valider, choisis **Visiter l’atelier**. Inspecte la maquette, le vitrail et la transmission dans l’ordre que tu veux, puis signe le carnet sur le losange bleu. Chaque salle conserve sa visite en cours et son meilleur résultat dans ce navigateur. Les deux rondes partagent cette visite et gardent leurs propres scores. Le temps passé à regarder les pièces et les pas dans la salle ne coûtent rien dans la rue.

| Commande | Dans l’atelier |
| --- | --- |
| V | Passer du pupitre à la visite ou revenir aux cadrans. |
| M | Lire le plan et choisir une case ou une vitrine à rejoindre. |
| G | Marcher vers la prochaine action du meilleur parcours encore possible. |
| E | Examiner une pièce depuis une case voisine, la reposer ou signer au retour. |
| Glisser ou utiliser les flèches | Faire tourner la pièce. Les flèches haut et bas règlent le zoom. |
| X ou R | Annuler le dernier geste ou recommencer la visite. |

Le [registre de l’atelier](progression.html?world=Thalassa%20Mn%C3%A9mique&map=rooms&atelier=2&step=6&cran=1) comporte deux curseurs indépendants. Choisis la position du visiteur et le cran de la machine, puis ouvre cet instant dans la vue 3D. Le numéro correspond à l’ordre des repères du quartier, même si la ronde les dessert dans un autre ordre. Les 1 588 plans distincts comptent 124 786 cases accessibles. Le parcours de référence de chaque salle prend de 24 à 48 gestes. Le total de 54 886 comprend les 4 764 examens et les 1 588 signatures.

Pour essayer un autre atelier directement dans la Bible, ouvre **Affichage → Essayer un atelier**. Les essais gardent leurs progrès en mémoire. Le bouton **Essai** te ramène à ta véritable ronde. Depuis **Affichage**, le bouton **Atelier 3D · GLB** enregistre la salle avec ses mécanismes et caméras. En examinant une pièce, le bouton devient **Vitrine 3D · GLB**. Choisis le ZIP pour obtenir aussi le plan, les textures disponibles, l’image et les consignes.

Les 1 588 ateliers partagent dix plans de métiers. Les emplacements des trois vitrines, le meuble principal, la baie et le récit de maquette ont été choisis pour chaque lieu. Les 16 familles de meubles et les 16 ouvertures se croisent dans les 256 associations possibles.

### Les quatre artisans

[Choisir un établi](vigies.html?world=Thalassa%20Mn%C3%A9mique&atelier=2&artisan=plan) · [Regarder la lunette](vigies.html?world=Thalassa%20Mn%C3%A9mique&atelier=2&artisan=1) · [Commencer au pupitre](vigies.html?world=Thalassa%20Mn%C3%A9mique&atelier=2&artisan=libre) · [Les seize études de mobilier](terrasses/artisans.md) · [Lunette en 3D et en sprites](terrasses/etabli-thalassa.zip)

1. Au pupitre, choisis **Artisans** avec **T** ou un appui sur le stick droit. Sur le plan **M**, touche un meuble pour rejoindre la case face à son mécanisme. **G** s’arrête au prochain établi du plus court trajet.
2. Appuie sur **E**. La grille dorée donne le modèle. La grille turquoise reprend la face du socle que tu regardes. La dernière grille montre le vitrail du quartier et les fragments déjà posés.
3. Tourne le socle avec les flèches gauche et droite. **G** entoure les écarts. Appuie sur **E** pour poser le fragment. En cas d’erreur, le premier carreau différent s’allume en rouge. Les colonnes vont de A à I et les lignes de 1 à 9, en partant du coin supérieur gauche.
4. Retrouve les quatre fragments puis signe avec **E** sur le losange bleu. Les déplacements, les essais de pose et la signature comptent. Tu peux examiner les quatre faces, comparer et zoomer librement. **X** annule un geste. **V** reprend le pupitre.

Chaque salle possède un carnet local commun aux deux rondes. Le jeu et la Bible gardent des carnets séparés. Le mode **Essai** garde les manipulations en mémoire jusqu’au retour à la ronde. Les 1 588 trajets les plus courts prennent 29 à 73 gestes, soit 68 032 au total. Les quatre fragments restituent exactement la grille de 9 × 9 du quartier. Les 55 354 carreaux lumineux comptent une fois par atelier.

Pendant un examen, ouvre **Affichage** et enregistre le ZIP. `etabli.glb` conserve le socle de présentation, ses quatre faces et la caméra. `objet.glb` place le meuble à sa taille réelle au sol, avec quatre pièces distinctes. Choisis l’animation **Geste** pour le mouvement du mécanisme ou **Plateau** pour examiner le meuble sous tous les angles.

Le même ZIP donne les sprites sur fond transparent. Superpose `socle`, `corps`, `garniture` et `mobile` pour retrouver `lit.png`. Les fichiers préfixés par `libre-` conservent les parties cachées. Le pied reste à (192, 305) dans chaque case de 384 × 384. La première vue regarde le meuble de face, puis la caméra tourne vers la droite par pas de 45°. La feuille `geste.png` contient seize poses sur quatre secondes.

La carte `orm` regroupe l’occlusion ambiante, la rugosité et le métal. Les cartes `normal`, `albedo`, `emission`, `shadow` et `depth` suivent exactement les mêmes silhouettes. Le fichier `etabli.json` donne les huit caméras, le pivot de l’objet et la phase. Les variantes d’éclairage du jeu se voient sur `vue.png`. Les planches emploient un éclairage de studio dérivé de la même lumière.

Pour exporter un exemplaire de chaque type depuis le dépôt, utilise `python3 scripts/bibleCite/craftCrates.py --out artisans.zip`. Le script utilise Node, Chromium, Playwright, NumPy et Pillow. L’option `--item lens` sélectionne la lunette. Les options `--world 'Thalassa Mnémique' --lot 2 --bench 1` choisissent un exemplaire précis.

## La ronde des allumeurs

[Jouer à Thalassa](vigies.html?world=Thalassa%20Mn%C3%A9mique&lanterns=1&sky=night) · [Quatre vues et le plan](terrasses/allumeurs.md) · [Modèle, matériaux et scène du quai](terrasses/allumeurs-thalassa.zip)

Dans le jeu, entre au **Terminal** de la Cité avec **M**, ouvre **Quartier** et choisis **Prendre la lanterne**. Dans la Bible, utilise le bouton **Allumeurs** de la [vue de rue](vigies.html). Il permet de passer librement d’un carnet à l’autre. Le jeu et la Bible gardent des sauvegardes séparées.

La ronde part au portique, descend les vigies de la plus haute à la plus basse et revient au portique. Le premier feu est ambre. Appuie sur **E** sur un levier A, B ou C pour l’inverser. Le rond indique l’ambre, le losange le bleu. Une croix lumineuse barre les passages incompatibles. Le réglage du pupitre garde les passages de sa vigie ouverts jusqu’au retour.

| Commande | Sur les terrasses |
| --- | --- |
| M | Lire le plan. Choisir une dalle, un levier ou une vigie pour y marcher. |
| G | Suivre le trajet minimal jusqu’à la prochaine action. Devant les molettes, demander un indice. |
| E | Actionner le levier, ouvrir le pupitre, valider le réglage ou sceller le carnet. |
| 1, 2, 3 et Maj | Tourner une molette. Maintenir Maj pour inverser le sens. |
| X | Annuler le dernier pas, la bascule ou le réglage. |
| P, F et B | Mettre en pause, prendre une photo sans interface ou sauvegarder et sortir. |

La première ronde des vigies conserve ses accès et ses 60 908 commandes de référence. Sur les 525 plans des allumeurs, les 24 quartiers fondateurs réutilisent leurs repères et les 501 autres reçoivent des emplacements choisis un à un. Le relief et le métier de chaque vigie restent ceux du quartier. Les emplacements des trois leviers se calculent sur les rues praticables, selon la distance d’alimentation de l’appareil.

Les 525 trajets optimaux des allumeurs demandent de 96 à 204 actions. Les commandes de référence en comptent 67 349, dont 945 bascules et 4 943 tours de molette. Les 289 643 cases praticables rejoignent 1 588 pupitres et 1 575 leviers. Les 101 481 montées comptent quatre marches chacune. Les 3 111 passerelles peuvent toutes fermer en même temps sans isoler un accès obligatoire.

Sur les 6 096 portiques des deux rondes, les 3 802 situés dans les coudes ou aux intersections ont des piliers en diagonale. Le contrôle des deux axes laisse au moins 69 cm de chaque côté de la ligne de marche sous le linteau.

L’export de la seconde ronde contient dans `quartier.json` les trois leviers, la flamme au moment de la photo, les croisements et la couleur requise à chaque poste. Les barrières fermées et la poignée active sont présentes dans le GLB. Les essais de série vérifient les structures des 1 050 modèles avec des images de test. L’exemple du quai a été contrôlé avec les quatre PNG de façade complets. Ces mesures concernent les parcours et les fichiers. Elles ne donnent pas une note de ressemblance visuelle.

## Le registre des quartiers

[Suivre la navette de Thalassa](progression.html?world=Thalassa%20Mn%C3%A9mique&map=lane) · [Monter à l’étage du Nexus](progression.html?world=Nexus%20de%20Convergence&map=floor) · [Repérer les portes de Neon Requiem](progression.html?world=Neon%20Requiem&map=kart)

Le [registre](progression.html) relie les plans jouables d’un quartier. Chaque bouton de la liste éclaire un point de la carte. Appuie de nouveau pour le désélectionner. Le bouton principal envoie vers l’activité correspondante. Le nom du vitrail et les noms locaux restent consultables pendant la recherche en français et en anglais.

| Plan | Lecture |
| --- | --- |
| Atrium | Fais glisser le curseur du tour 0 au tour 5. Chaque case mobile est ouverte trois tours sur six. Les signes A, B et C désignent les socles, X le vitrail. |
| Étage | Les lettres indiquent la dalle où se placer pour parler au commerçant. H descend à l’atrium. |
| Navette | Le tracé part de D et y revient. Il montre un service optimal sur la grille des venelles après les deux votes. La ligne à l’échelle de la ville reste consultable par le lien voisin. |
| Hauteurs | Les numéros suivent l’ordre des vigies. Le disque est sur le monument et le point blanc sur la dalle d’intervention. Les couleurs indiquent les feux des hauts chemins. |
| Allumeurs | A, B et C sont les leviers. Les numéros suivent la descente. Les pointillés montrent les pas déjà effectués, le trait plein mène au prochain geste. D marque le portail. |
| Ateliers | Les trois vitrines entourent le pupitre. Avance les pas et les rotations séparément pour reprendre le geste de ton choix. |
| Artisans | Touche l’un des quatre meubles pour atteindre son repère au sol. Tourne le socle jusqu’à faire coïncider le motif bleu avec le modèle doré. |
| [FPS](terrasses/approches.md) | Les quatorze adresses entourent le terrain. Le curseur suit la marche vers un cercle ou un passage. Clique sur l’exercice pour essayer le chemin. |
| Circuit | D repère la ligne. Les ronds montrent les neuf portes de la tournée et leurs voies. Le pont est jaune, le tunnel mauve. La largeur de la route suit le champ du circuit. |

Les coordonnées de salle partent de zéro au coin nord-ouest. L’est est à droite, le sud en bas. Les emplacements viennent des données de collision et des passages. Les traits et les symboles sont agrandis pour la lecture. Chaque fiche livre aussi la grille JSON et les liens de conception disponibles. L’évaluation visuelle de chaque lieu par rapport aux références reste distincte de ces mesures.

### Revoir les allumeurs

[Thalassa avant le premier levier](progression.html?map=lanterns&world=Thalassa%20Mn%C3%A9mique&step=12) · [Sas ouvert sur la première molette](progression.html?map=lanterns&world=Thalassa%20Mn%C3%A9mique&step=48)

Utilise **−** ou **+** pour changer d’une action. Les deux boutons **Arrêt** passent d’une intervention à l’autre. Le nombre indique les actions déjà réalisées. Sur un pupitre, le registre donne le prochain geste et compare les trois aiguilles à leur cible. Le curseur et l’adresse conservent le même numéro. Le bouton **Plan · SVG** exporte l’état choisi. Tu peux reprendre le jeu avec **Prendre la lanterne**. Le jeu charge ta propre partie.

Les 67 349 actions enregistrées sont comparées aux pas, aux changements de couleur et aux réglages du moteur, y compris les 6 531 lectures des cadrans. Le registre conserve les 3 058 arrêts manuels avant validation du carnet, portiques compris.

### Lire le plan d’une restauration

[La deuxième face de la lunette](progression.html?map=artisans&world=Thalassa%20Mn%C3%A9mique&atelier=2&artisan=1&face=2) · [Gros plan du vitrail](progression.html?map=artisans&world=Thalassa%20Mn%C3%A9mique&atelier=2&artisan=1&face=2&side=glass)

Dans le Sas des Archives de Sel, regarde la case blanche à l’ouest de la lunette. Au geste 19, le visiteur y arrive après avoir posé le fragment de la pompe. Le motif de la deuxième face coïncide avec la grille dorée. Avance d’un geste pour voir le vitrail recevoir ces carreaux. La signature au retour compte comme le 57ᵉ geste.

Le curseur **Restauration** suit le chemin le plus court. **Face du socle** permet d’essayer les quatre faces indépendamment de ce trajet. **Voir la face en 3D** ouvre le meuble dans la même orientation. **Restaurer à partir d’ici** reprend les gestes déjà effectués dans un essai indépendant. Le bouton **Plan · SVG** enregistre toute la feuille, même quand tu as agrandi la salle ou le vitrail.

### Planches à télécharger

- [2 625 plans en SVG](terrasses/plans.zip), cinq par quartier. Chaque plan de 960 × 640 unités comporte des groupes nommés. Le plan de l’atrium est au tour 0. Le registre permet d’enregistrer chacun des six états.
- [1 050 cartes et 525 journaux des allumeurs](terrasses/plans-allumeurs.zip). Les deux cartes montrent le départ et le retour. Le journal JSON détaille les cases, les altitudes, les positions des leviers, les passages, les commandes et les orientations des trois aiguilles.
- [1 588 plans et 1 588 carnets d’atelier](terrasses/plans-ateliers.zip). Chaque SVG est accompagné de ses commandes de visite et de réglage dans un fichier JSON.
- [1 588 plans de restauration](terrasses/plans-artisans.zip), avec les 6 352 cases d’approche, les 25 408 faces, les liens d’inspection et les consignes de dessin des seize meubles.
- [2 100 plans d’arènes FPS](terrasses/plans-arenes.zip), avec leurs quatre voies d’approche et les coordonnées des quatorze adresses de chaque rue.
- [2 100 SVG de vitraux](terrasses/vitraux.zip), un assemblage et trois calques par quartier. Superpose **plomb**, **verre**, **éclats** dans cet ordre sur le même carré transparent de 450 unités. Le point central est (225, 225). Ces facettes reprennent les neuf rangées du dessin de jeu. Le petit vitrail de l’atrium conserve son format initial de 45 × 45.
- Les six archives contiennent un index CSV et une notice bilingue. Le préfixe de fichier permet de retrouver le même quartier.

Sur les 137 550 paires possibles de grilles, aucune n’est identique. Les 477 dessins de la seconde série diffèrent tous des autres d’au moins trois carreaux. Les 525 dessins totalisent 18 324 carreaux éclairés. Les 1 050 grilles d’intérieur ont aussi été comparées en distinguant les cases permanentes libres des autres.

Pour reconstruire ce relevé, lance `node scripts/bibleCite/register.mjs`. L’option `--check` vérifie le HTML. Les commandes `node scripts/bibleCite/registerSheets.mjs maps plans.zip`, `node scripts/bibleCite/registerSheets.mjs lanterns plans-allumeurs.zip`, `node scripts/bibleCite/registerSheets.mjs rooms plans-ateliers.zip`, `node scripts/bibleCite/registerSheets.mjs artisans plans-artisans.zip`, `node scripts/bibleCite/registerSheets.mjs arena plans-arenes.zip` et `node scripts/bibleCite/registerSheets.mjs glass vitraux.zip` reproduisent les documents en ZIP sans compression. Pour vérifier le curseur, les changements de langue et le téléchargement sur quatre formats, lance `python3 scripts/bibleCite/checkRegister.py` avec Chromium et Playwright.

## Ronde des vigies

[Thalassa au couchant](vigies.html?world=Thalassa%20Mn%C3%A9mique&sky=dusk) · [Nexus à l’aube](vigies.html?world=Nexus%20de%20Convergence&sky=dawn) · [Néon de nuit](vigies.html?world=Neon%20Requiem&sky=night)

Dans **Cité → Terminal → Quartier → Explorer en 3D**, prends la ronde avant ou après les travaux de la venelle. Termine d’abord un relais ou une épreuve déjà lancée. Les agents d’entretien disposent d’un laissez-passer pour les ponts. Les hauts chemins en vue isométrique conservent leurs propres lanternes et leur record.

**Du sommet au portique.** Suis le tracé doré vers chaque vigie. Au pied du bâtiment, ouvre le pupitre. Les trois aiguilles turquoise doivent pointer sur les triangles dorés. Une molette peut entraîner les autres. Le texte précise les liaisons et les quatre directions. Quand les trois coches apparaissent, valide puis descends d’un palier à l’autre. Retourne au losange sous le portique et scelle le carnet. Le passage par la carte, le temps de lecture et les rotations de caméra sont gratuits. Les pas, les réglages et les interactions comptent.

| Geste | Commande |
| --- | --- |
| Avancer, reculer et se décaler | ZQSD ou WASD, boutons de marche, stick gauche |
| Tourner ou regarder en hauteur | Flèches gauche et droite, glissement sur la vue, stick droit |
| Viser le prochain pas | V ou Orienter |
| Plan du quartier | M ou touche de carte. Choisis une rue ou un bâtiment pour y marcher. |
| Guidage | G ou Y. S’arrête au pied de la vigie. Tout déplacement manuel reprend la main. |
| Ouvrir, valider ou enregistrer le retour | E, Entrée ou A |
| Régler une molette | 1 à 3. Maj inverse le sens. Les flèches latérales choisissent une molette et haut ou bas la font tourner. |
| Montrer le prochain geste sans le faire | G dans le pupitre |
| Annuler la dernière action | X |
| Revenir d’un écran ou fermer un pupitre | Échap ou B sur la manette |
| Pause et aide, nouvelle tentative, photo du paysage | P, R, F |
| Sauver et quitter la ronde | B au clavier ou le bouton de la pause |

**Dix mécanismes.** Antenne, treuil, vanne, foyer, presse, horloge, carillon, miroir, frondaison et registre ont chacun leur silhouette et leur transmission. Pour une tournée parfaite, il faut entre 104 et 161 actions selon le quartier. Le journal conserve la tentative et le meilleur parcours valide. Une nouvelle tentative garde le record. La version hors ligne de la Bible a ses propres emplacements locaux.

[Douze vues à hauteur de rue](terrasses/README.md) · [Le bassin à midi](terrasses/bassin.png) · [Le retour au Nexus](terrasses/retour-nexus.png)

### Les maisons de la Traverse

Les neuf secteurs du parcours latéral rejoignent la ronde en 3D. Sur la périphérie, les constructions suivent leur ordre dans le sens horaire. Le secteur de la traverse détermine le profil de la toiture, le niveau de la corniche et le matériau du soubassement. Un balcon doré correspond à une adresse de l’aller, un balcon bleu à celle du retour. Les lettres restent à ramasser dans [la Grande Traverse](promenades.html?traverse=1).

Le GLB réunit les copies de chaque maison dans un groupe, de `house-0` à `house-8`. Son numéro de secteur va de 1 à 9 dans le relevé JSON. Chaque groupe conserve son titre dans les deux langues, sa hauteur de corniche, le code de sa façade et les deux indications de collecte. Les 4 725 fiches de secteur s’appuient sur 26 silhouettes et sept types de base. Les 38 115 placements réutilisent ces neuf modèles locaux.

### Atelier des toits

[Phare de Thalassa](vigies.html?world=Thalassa%20Mn%C3%A9mique&roof=2&angle=1&lamp=day) · [Dôme du Nexus](vigies.html?world=Nexus%20de%20Convergence&roof=5&angle=7&lamp=dawn) · [Enseignes de Néon](vigies.html?world=Neon%20Requiem&roof=1&angle=1&lamp=night)

[Exemple complet du phare en ZIP](terrasses/phare.zip) · [Huit vues sur fond transparent](terrasses/phare.png) · [Avant et après les travaux](terrasses/README.md#du-quai-au-clocher)

Dans **Toits**, sélectionne un des neuf secteurs. Les boutons de rotation donnent les vues de face, de trois quarts, de profil et de dos. Les flèches gauche et droite fonctionnent aussi lorsque le curseur sort d’une liste. L’éclairage de l’atelier est indépendant de l’heure de la ronde. Fermer l’atelier rend la main au jeu.

| Fichier | Contenu |
| --- | --- |
| Vue PNG | Un angle du calque affiché. La croix et le fond de contrôle sont exclus. |
| 8 vues PNG | Planche transparente de 1 536 × 768 px. Quatre colonnes et deux rangées. Le pied reste à (192, 305) dans chaque case de 384 × 384 px. |
| Bâtiment GLB | Un bâtiment à son échelle de construction. La structure, le toit, les baies et les éventuels balcons sont des maillages indépendants. La caméra correspond à l’angle choisi. |
| Calques ZIP | Modèle, planches complètes et par pièce, quatre cartes de matière, indications de dessin et positions dans la rue. |
| Neuf secteurs ZIP | Les neuf modèles du quartier, 42 planches, neuf relevés, neuf notices et quatre cartes de matière communes. Ferme l’atelier pour interrompre l’export. |

Les planches des pièces isolées contiennent leurs faces cachées. Pour le jeu, la planche `all` donne les recouvrements corrects de chaque angle. Le relevé précise la position de chaque copie dans la ville, sa rotation en radians et son échelle. Les modèles se partagent les mêmes cartes de façade locales.

### Garder une rue en 3D

Dans la Bible hors ligne, arrête-toi à l’angle souhaité et ouvre **Affichage**. Choisis l’heure, puis télécharge le quartier. Cette opération laisse ta ronde et ton record intacts.

- **Quartier 3D · GLB** conserve la caméra, le soleil et les lampes de la rue. Les quatre textures de façade sont intégrées. Dans Blender, sélectionne un objet, puis rends son maillage indépendant si tu veux modifier une seule copie. Les modèles se mesurent en mètres, avec une travée de 4 m et une montée de 88 cm.
- **Scène et calques · ZIP** ajoute la vue sans interface, le plan, le vitrail et l’horizon, quatre PNG de matière (albédo, normales, occlusion/rugosité/métal et émission), les consignes de dessin et un relevé JSON. Chaque case ouverte donne ses quatre voisins. Les noms des repères et des postes renvoient directement aux groupes du GLB.
- Les reflets de l’eau, la météo, le mouvement et les interactions sont calculés dans la page jouable. L’exposition et la puissance des lampes peuvent varier selon le logiciel de lecture.

**Construction.** Les 525 tournées reprennent les 283 548 cases praticables des hauts chemins. Chaque changement de hauteur comporte quatre marches. Les 1 588 repères viennent des maquettes du kart. Les quais, 38 115 maisons de fond, 30 448 plantations et 15 079 lampadaires sont assemblés pour cette vue. Les maisons de fond partagent des familles de formes. Ce décompte mesure la géométrie et les parcours. La comparaison visuelle avec chaque univers reste à mener.

**Affichage.** Dans le jeu, utilise les réglages système. Dans la Bible, ouvre le bouton à curseurs. Les reflets plans concernent les 41 bassins d’eau. Le mode logiciel utilise les mêmes maquettes. Les reflets des quais apparaissent à l’arrêt et dans les photos. Pendant la marche, le ciel prend le relais. Les trois profils adaptent la taille du reflet et le nombre de particules. La météo se règle avec la brume et son propre interrupteur. L’anticrénelage lisse les bords obliques du décor avant le dessin de l’interface. Le mouvement réduit fige le vent, les particules et le cycle solaire. Une perte de contexte graphique conserve le journal et la position.

## La relève

[Habiller le marcheur](promenades.html?world=Thalassa%20Mn%C3%A9mique&driver=neris_vale&suit=cross) · [Rejoindre la rue](interieurs.html?world=Thalassa%20Mn%C3%A9mique&arcades=1&venelles=1&driver=neris_vale&suit=cross) · [Étudier les deux tenues](passeurs.html?walk#neris_vale)

Dans la Cité, ouvre **Terminal → Carnet → La relève → Tenue**. Le même bouton figure dans les Arcades. Recherche un nom ou un univers. **Atelier du quartier** choisit un modèle local lorsqu’il y en a un. Essaie les flèches pour tourner, choisis un geste, puis appuie sur **Porter la tenue**. La marche suit la distance parcourue. Contre un mur, les pieds se posent. Le réglage de mouvement réduit garde la direction et suspend la foulée.

La combinaison habille la silhouette en ville, dans les intérieurs, les venelles et les hauts chemins. Les insignes de guilde restent en place. **Éclaireur de guilde** restitue la silhouette précédente et son habit. Les droits de couleur, les recrutements et l’équipement de combat restent inchangés.

Le jeu garde ce choix sur l’appareil. Les ateliers d’origine installés prêtent leurs modèles et les recrues disponibles ouvrent les autres. La Bible donne accès au catalogue complet de 1 912 modèles. Son lien conserve le modèle et la version essayée, indépendamment de la partie. Les 81 porteurs originaux ont des ajustements propres. Les autres portent des assemblages des mêmes pièces modulaires.

### Dessiner la marche

| Planche | Repère |
| --- | --- |
| 1 408 × 2 304 px | 8 colonnes de 176 px, du nord au nord-ouest dans le sens horaire |
| 12 lignes de 192 px | Repos, huit temps de marche, lanterne, poussée et salut |
| Point d’appui | (88, 160) dans la cellule, commun aux trois calques |
| Montage du fond vers l’avant | Corps et appuis, casque, bras au premier plan |

Le bouton **PNG** exporte une planche complète ou le calque affiché. L’archive légère des 162 combinaisons originales divise les dimensions par deux. Son point d’appui est donc (44, 80). Le jeu et la Bible conservent la pleine définition.

## Portes et broches

[Traverser les Arcades](interieurs.html?world=Neon%20Requiem&arcades=1) · [Guide de livraison et fanions](#les-arcades) · [Récompenses entre modes](TERRAINS.md#vitraux-de-la-cité)

Depuis le plan d’un quartier, choisis l’une des deux enseignes numérotées. À la porte, interagis pour jouer le Service, puis la Maîtrise. Dans l’index de l’atlas, les filtres **Services à rendre**, **Maîtrises ouvertes** et **Broches gagnées** comptent les ateliers des mondes accessibles. Chaque quartier apparaît une fois et indique les portes correspondantes. La recherche reconnaît aussi le métier et le nom du lieu.

[Essayer la seconde porte](interieurs.html?world=Neon%20Requiem&wing=2) · [Commandes et quatre métiers](TERRAINS.md#cité-mosaïque--les-ateliers-de-quartier) · [Gagner un compagnon en Traque](TERRAINS.md#traques-de-quartier)

## Après le caveau

Une fois le caveau libéré, choisis **Sanctuaire** à la porte de l’annexe pour obtenir un diadème. Dans la Bible, utilise [l’essai libre](interieurs.html?world=Neon%20Requiem&sanctum=1). Le [guide des terrains](TERRAINS.md) détaille les phases du combat et la reprise de partie. Les nouvelles [épreuves des Veilleurs](veilleurs.html) permettent aussi de spécialiser les deux modules du quartier.

## Annexes, souterrains et tenues

[Explorer le caveau du Nexus](interieurs.html?world=Nexus%20de%20Convergence&depths=1) · [Comparer les six modes](terrains.html) · [Les Veilleurs](veilleurs.html) · [Garage](garage.html) · [Commandes et règles du caveau](TERRAINS.md)

Le deuxième point de promenade ouvre une annexe indépendante dans chacun des 525 quartiers. Depuis la carte, choisis **Annexe et souterrain**, rejoins le repère et appuie sur **E**. Une borne par étage suffit pour descendre. Les points dorés précèdent un danger. Patiente avec **T** pour traverser au bon tour. Au deuxième étage, le repère doré offre un bonus de liaison.

Devant le gardien, alterne **E** pour frapper, **G** pour parer et **F** pour interrompre une attaque contre trois points d’énergie. À la victoire, valide ta tenue. L’éclaireur peut combiner une des onze coupes aux couleurs du quartier avec les accessoires déjà acquis. Sa tenue reste visible dans les autres salles. Rouvre la même annexe pour la retirer. **Souterrains à terminer** filtre les visites encore à faire parmi les mondes accessibles. Les essais dans la bible ont leur propre progression temporaire.

## Entrer dans un univers

Depuis l’Atrium des Ancres, prends le portail à l’est vers la **Galerie des Trames**. Le recrutement d’un habitant rend son univers accessible si son extension est installée. Cherche le nom de l’univers dans la Galerie. Pour rejoindre Raccoon City, choisis **Resident Evil**.

Les habitants du lieu circulent près de leurs points de rendez-vous. Le répertoire du terminal permet de faire venir un autre compagnon recruté. Les vitrines exposent les reliques locales et le lutrin du Codex reprend la couverture des archives de l’univers.

1. Appuie sur **M** ou touche le plan. **Vue illustrée** affiche le relief et les bâtiments sous tes repères. **Agrandir** centre la vue sur ta destination ou sur ta position. Choisis une destination dans **Itinéraire à pied**. La ligne tient compte de ta position, des bâtiments et de l’état du passage.
2. Choisis **Rejoindre** pour marcher jusqu’à la destination. Active les relais A et B pour ouvrir le raccourci. Le plan montre alors un accès supplémentaire.
3. Dans **Traversée**, choisis **Aller** ou **Retour**. Rallie les cinq anneaux dans l’ordre. Le premier mouvement après le départ lance le chronomètre. Une liaison manquée interrompt la série, tu peux terminer la traversée.
4. Cherche les trois panoramas avec la boussole. Le portail violet au sud du point d’arrivée ramène à la Galerie.
5. Dans **Promenade**, choisis une étape P1, P2 ou P3, puis **Rejoindre**. L’arrivée à pied valide le passage. Tu peux commencer par l’étape de ton choix. Les trois marques se conservent dans la sauvegarde, séparément des panoramas.

## Épreuves et parcours locaux

Ouvre le plan avec **M** ou touche la mini-carte. Sous le plan, déplie **Étapes du parcours** pour lire la liste des balises et les arrêts imposés. Choisis **Commencer**. La boussole et les balises au sol indiquent l’étape active. Utilise les touches de déplacement, touche un point du sol ou choisis **Rejoindre** pour marcher jusqu’à la prochaine balise. Dans la boussole, les filtres **Épreuves locales** et **Épreuves à terminer** affichent les lieux débloqués et la progression. La recherche accepte aussi le nom d’une épreuve. Le menu fige l’action. Tu peux arrêter l’épreuve depuis cette même section. Les traversées à cinq anneaux et le chrono des relais sont des activités séparées.

| Lieu | Objectif | Résultat |
|---|---|---|
| [Complexe de GTFO](cite.html#universe-gtfo) | Calibre le scanner au centre de l’octogone. Passe par la pression à l’ouest, le filtrage à l’est, puis le verrou du sas. Immobilise-toi respectivement 1,1 s, 1,4 s, 1,6 s et 1,9 s. Le mouvement interrompt la charge en cours. | Les cercles validés restent acquis après changement de quartier et rechargement. |
| [Sept Portails de Cronos](cite.html#universe-hexen) | Suis les numéros et les couleurs des vitraux. Devant chaque arche, utilise **E** ou **Interagir** dans l’ordre Soleil, Lune, Étoile, Orage, Rivière, Braise et Épine. | Une fois les sept pierres accordées, rouvre le plan au pied d’une arche pour passer à l’une des six autres. Le réseau est indisponible pendant les chronos et les épreuves. Si la sortie est occupée, choisis une autre arche ou attends que le passage se libère. |
| [Circuit de Motorball](cite.html#universe-gunnm) | Rejoins la grille, puis bouge pour lancer le chrono. Suis les 16 passages de la boucle, du virage relevé à la ligne des stands. La vitesse augmente à proximité du tracé. À la douzième balise, immobilise-toi une seconde avant de repartir. | Le plan conserve le meilleur tour avec ses trois secteurs. Un tour abandonné ou inachevé ne remplace aucun temps. La pause arrête le chrono. |

### Parcours de proximité

Chaque quartier propose une épreuve et une salle. La Cité compte **516 parcours avec une salle à la deuxième étape**, six ateliers et trois épreuves spéciales. Ces neuf dernières épreuves ouvrent une salle bonus après leur réussite. Les 522 parcours et ateliers à trois étapes totalisent 1 566 points d’intervention. Avec les 27 objectifs des trois épreuves spéciales, la Cité compte **1 593 étapes**. Les 24 mondes originaux proposent chacun un intérieur et au moins un contrat.

### Événements de rue

Sur le plan du quartier, déplie **Événements de rue**. Choisis une tournée. Pour rejoindre la balise suivante à pied, ouvre le plan puis sélectionne **Rejoindre**. La boussole indique le repère actif. Le plan, la pause et la suspension de l’onglet figent la simulation.

| Tournée | Geste à effectuer à chacun des trois repères |
|---|---|
| Éclat | Attends le signal vert et la lettre E au centre de l’anneau, puis appuie sur **E** ou touche **Interagir**. Si tu rates une fenêtre, attends la suivante. |
| Ancrage | Reste immobile pendant 1,2 s, puis 1,6 s et enfin 2 s. Bouger réinitialise la charge du repère en cours. |
| Éclipse | Capte deux signaux verts consécutifs sur place. Si tu sors du cercle, la première impulsion est perdue. |

L’option **Maintenir le signal vert jusqu’à mon action** laisse la fenêtre de capture ouverte. Le sceau obtenu est le même avec ou sans cette aide. Une tournée réussie allume un losange sur le plan. La boussole, dans **Sceaux de rue à obtenir**, suit les trois sceaux de chaque quartier accessible. Il existe 1 575 sceaux dans la Cité complète. Chaque tournée doit se terminer en une sortie. Les sceaux acquis, le record d’intérieur et les étapes de l’épreuve principale se conservent séparément.

### Horaires, météo et tournées d’observation

L’heure de la Cité accompagne le voyageur d’un portail à l’autre dans les **525 quartiers**. Elle s’affiche au-dessus du mini-plan quand la place le permet et que le chronomètre du relais est libre. Ouvre le plan avec **M**, puis **Prévisions et horaires** pour connaître les conditions locales, la prochaine prévision et les déplacements des habitants.

Une session commence à **07 h 15**. Six minutes en ville correspondent à une journée entière. Les pauses, les menus, les salles et les onglets masqués suspendent l’horloge. Hors parcours, **Attendre** permet de rejoindre la prochaine phase. Le saut modifie l’heure locale sans avancer un chrono ni déplacer instantanément les habitants. Une nouvelle session repart à 07 h 15.

| Phase | Plage horaire | Vie du quartier |
|---|---|---|
| Aube | 05 h à 08 h | Départ vers les places des relais |
| Jour | 08 h à 17 h | Déplacement vers une promenade locale |
| Crépuscule | 17 h à 20 h | Relève vers une autre halte |
| Nuit | 20 h à 05 h | Retour au point de départ de chacun |

Les départs sont décalés de zéro à soixante minutes selon l’habitant. Le tableau donne sa destination prévue et la suivante. **Rejoindre** demande à l’habitant de patienter et lance la marche. Les voisins respectent les murs, les grilles, le joueur et les autres passants.

Les **24 biomes** et les particularités des lieux déterminent **27 cycles locaux** et **26 conditions**. Les prévisions évoluent toutes les deux heures de la Cité. Le village de Pingu peut passer de la neige à une aurore polaire, l’avant-poste UNSC traverse une ombre planétaire et les courants de Rapture transportent du plancton lumineux. La réduction des mouvements conserve les teintes et limite les effets animés.

#### Partir en tournée

Dans **Prévisions et horaires**, choisis la tournée du moment. Ses trois étapes sont fixées au départ. Tu peux finir si la météo ou la phase change.

- **Mesure** — reste immobile dans l’anneau jusqu’à la fin du relevé. Sortir ou bouger annule la charge en cours.
- **Signal** — attends le vert, puis utilise **E** ou **Interagir**. Le vert t’attend. De nuit, deux impulsions successives sont nécessaires.

Les trois étapes donnent le sceau de rue affiché avant le départ. La nuit attribue **Éclipse**. En journée, les averses, la poudrerie, les interférences, les cendres, la brume, l’ombre planétaire et le vent de sable attribuent **Ancrage**. Les autres conditions donnent **Éclat**. Ces sceaux sont partagés avec les tournées de rue et restent acquis après la sortie. Un parcours interrompu doit être repris au départ.

### Franchir une porte

Dans la boussole, choisis **Parcourir les quartiers**, puis **Intérieurs jouables** ou **Salles à terminer**. Tape le nom d’une salle, d’un univers ou d’une mécanique. Les filtres respectent les quartiers débloqués sur ta partie. Sur place, ouvre le plan avec **M**, choisis **Commencer** et rejoins le premier repère. Utilise **E** ou **Interagir** pour valider cette première étape.

Le deuxième repère porte un double chevron. Utilise **E** ou **Interagir** pour passer à la salle. Tu diriges un éclaireur de la Cité, reconnaissable à son foulard orange. Chaque déplacement ou attente coûte un tour. Heurter un mur ne fait pas avancer le temps. Tu peux examiner la carte sans déclencher le prochain événement.

| Action | Clavier | Écran tactile |
|---|---|---|
| Avancer d’une case | Flèches, ZQSD ou WASD | Touche une case voisine ou une flèche |
| Laisser passer un tour sans cible au contact | E | Attendre |
| Attaquer la sentinelle encadrée | E | Frapper |
| Revenir d’un tour, y compris après un échec | Retour arrière | Annuler |
| Reprendre la salle depuis l’entrée | R | Recommencer |
| Suspendre et reprendre | P | Pause puis Reprendre |
| Quitter la tentative en cours | Échap | Quitter |
| Enregistrer une sortie réussie | E à la porte après les objectifs | Valider et sortir |

Une fois l’objectif atteint, retourne au double chevron de départ et valide la sortie. La Cité enregistre ton plus petit nombre de tours et te propose la dernière étape dans la rue. Une sortie avant validation abandonne la tentative en cours. Les étapes déjà acquises restent enregistrées. Le retour après une perte de focus exige une reprise volontaire.

Après le parcours, sélectionne **Retourner à la salle** sur le plan. Ton personnage rejoint directement le deuxième repère à pied. Cette option fonctionne aussi pour les 169 anciens parcours guidés terminés avant la création des salles. Ces parcours restent terminés et le premier record exige une sortie réussie dans l’intérieur.

### Les neuf salles bonus

Termine le parcours spécial de **GTFO**, **Gunnm** ou **Hexen**, ou les trois postes de **BIT.TRIP**, **The Ball**, **Chappie**, **R.E.P.O.**, **The Da Vinci Code** ou **Sanctum**. Sur le plan, choisis ensuite **Salle bonus**. L’éclaireur rejoint la deuxième balise. Entre sur place et confirme la sortie. Le meilleur score en tours se conserve avec les temps du Motorball, les arches ouvertes ou les postes réglés.

### Les neuf mécaniques

| Mécanique | Salles | Règle et exemple de visite |
|---|---:|---|
| Duel de sentinelles | 70 | Aux [barricades du poste Delta](interieurs.html?world=Aliens), regarde la zone hachurée avant chaque pas. Ta frappe part avant les tirs. Le poste à deux voyants rouges exige deux coups. |
| Double étage | 63 | À la [rotonde des transits](interieurs.html?world=Mass%20Effect), monte par A. Emprunte B pour fouiller l’aile isolée. Cherche les quatre clés puis regagne le sas du bas. |
| Glissade | 45 | Au [cellier de la banquise](interieurs.html?world=Pingu), récupère les trois cristaux en glissant dessus. Une plaque striée, un mur ou la porte arrête la glissade. |
| Infiltration | 69 | À [Konoha](cite.html#universe-naruto), les scanners pivotent entre les rayonnages du bureau. Les hachures rouges annoncent le prochain balayage. Récupère les rouleaux en utilisant les écrans de bois comme abris. |
| Défense | 35 | Dans la batterie du [quai ouest](cite.html#universe-halo), chaque bouclier indique le nombre de tours restant avant l’impact. Active le plus urgent en premier. Tu peux l’atteindre au dernier tour indiqué. |
| Panne de courant | 74 | Dans les scellés du [commissariat](cite.html#universe-resident-evil), cherche trois fusibles. Chacun étend la lumière. Une silhouette avance tous les trois tours et peut te suivre jusqu’à la sortie. |
| Manutention | 59 | Au [treuil du géant](cite.html#universe-buckethead), pousse la caisse sur la cible dorée. Garde un accès derrière elle pour les changements de direction. |
| Montée des eaux | 38 | Dans la [réserve de la pharmacie](cite.html#universe-bioshock), coupe les trois vannes entre deux vagues. Les bandes bleues désignent les cases qui seront submergées au prochain tour. |
| Séquence | 72 | Au [répartiteur de la ligne fantôme](cite.html#universe-the-matrix), active les dalles numérotées en ordre croissant. Les deux premières ouvrent les grilles correspondantes. |

[Ouvrir les 525 salles d’entraînement](interieurs.html) pour essayer les commandes hors ligne. Sur chaque fiche de l’atlas, **Jouer dans la salle** ouvre aussi directement le bon intérieur. Cette page utilise les mêmes plans, contrôles et règles que la Cité. Les records d’entraînement disparaissent quand tu recharges la page. Ils ne modifient pas la sauvegarde du jeu.

### Comptoirs, duels et équipements

Termine le parcours du quartier et sa salle, puis ouvre **M → Comptoir et boutique**. L’éclaireur rejoint la deuxième balise. Entre avec **E** ou **Interagir**. Pour un parcours ancien déjà terminé, **Retourner à la salle** permet d’obtenir le premier record manquant. Les neuf salles bonus ont les mêmes conditions d’accès. La boussole distingue les **Comptoirs ouverts** et les **Gardiens à terminer**. Sa recherche accepte le nom du gardien.

Les 525 comptoirs déclinent 11 profils de responsables et 37 guildes. Le motif du mur sud revient sur les deux bannières de l’arène. La guilde donne son nom au gardien et détermine la matière des articles. Les couleurs, le souvenir raconté et la salle dépendent du quartier. [Essaie le Nœud du fil de cuivre](interieurs.html?world=Nexus%20de%20Convergence&counter=1) pour découvrir le comptoir sans modifier ta partie.

1. **Raconte-moi ce lieu** donne le contexte du quartier et conserve la protection de départ, soit 4 PV au lieu de 3. **Comment le vaincre ?** remplace cette protection par une frappe déjà chargée, qui inflige un dégât de plus. Tu peux modifier ton choix avant chaque duel.
2. Chaque déplacement valide ou action **E** prend un tour. Suis la flèche turquoise du bouclier. Un losange indique une position de tir à 1 dégât. Les doubles losanges au contact en valent 2. Presse **E** ou touche ton éclaireur pour frapper. Chaque impact fait pivoter le bouclier.
3. Les hachures rouges annoncent les cases qui seront frappées à la fin de ton action. Éloigne-toi ou, sur une case sans losange, presse **E** pour parer. Une parade qui intercepte un tir charge la prochaine frappe. Tu peux rester en garde pour laisser passer une vague.
4. Le gardien a 6 PV en duel et 9 en expert. À mi-vie, surveille les tirs supplémentaires alignés sur ta position de départ du tour. En expert, la rotation s’inverse, les tirs alignés commencent dès la première phase et la couronne intérieure devient également dangereuse à mi-vie.
5. Les flèches, ZQSD et WASD déplacent l’éclaireur. Au toucher, vise une case voisine ou utilise les flèches sous le plateau. Retour arrière annule le dernier tour, R relance le combat et P le suspend. Après le combat, **Valider la victoire** enregistre ton meilleur résultat et ouvre la boutique. Quitter avant de valider abandonne la tentative.

| Gain local | Pièces | Achat pour l’éclaireur | Prix |
|---|---:|---|---:|
| Première sortie de la salle | 1 | Foulard | 1 |
| Trois sceaux de rue, un par sceau | 3 | Veste | 3 |
| Première victoire en duel | 3 | Ornement orbital | 6 |
| Première victoire en expert | 3 | | |
| Total par quartier | 10 | Collection complète | 10 |

Les sceaux gagnés avant l’ouverture comptent. Les nouvelles victoires améliorent le record. La monnaie reste locale et chaque gain est unique. Touche le nom d’un article pour l’essayer, puis son prix pour l’acheter et le porter. Les trois emplacements se combinent entre quartiers. Les couleurs suivent l’éclaireur dans toutes les salles et arènes. Les tenues des héros sont gérées séparément dans le vestiaire.

Dans la [version hors ligne](interieurs.html), les trois sceaux et la salle sont prêtés. Les achats et les étoiles disparaissent au rechargement. En jeu, la sauvegarde conserve les victoires, les achats et les trois articles équipés.

### Direction artistique des intérieurs

Chaque étage occupe une grille de 13 × 9 cases de 64 pixels. Conserve une projection orthogonale et un cadre de 832 × 576 pixels. Dessine le sol et les obstacles en pixels de 2 × 2, puis le bandeau du mur nord, les parois latérales et le cartouche du mur sud. Utilise le centre de chaque case libre pour ancrer les objets. Sépare les acteurs, les cibles, les fermetures, les ombres et la prévision du prochain danger du fond statique.

Les plans combinent des salles écrites à la main et des variations de tracé préparées à partir de règles d’architecture. Ils restent fixes entre les visites. Onze familles partagent leurs matériaux et 37 pictogrammes identifient les fonctions des pièces. Les 525 plans au sol sont distincts. Les 63 étages supplémentaires portent le total à 588 grilles. Ces salles d’épreuve se visitent depuis un repère de rue. Les autres bâtiments ne disposent pas tous d’un intérieur.

- **Cellier de la banquise.** Dessine un panorama de nuit polaire avec aurore au nord. Taille les obstacles en blocs bleus aux arêtes de neige claires. Sépare les éclats de surface, les plaques de freinage et les cristaux à collecter. Réserve le vert vif aux trois points d’arrêt.
- **Rotonde des transits.** Cadre une voie de transport derrière les hautes verrières du mur nord. Fais varier le niveau apparent des cascades selon le palier. Le rez-de-chaussée se divise en deux ailes. Aligne exactement les paires A et B entre les deux grilles.
- **Poste Delta.** Sur le bandeau du fond, alterne les radars, les écrans de télémétrie et les voyants d’alimentation. Réserve les hachures rouges aux lignes de tir. Détache chaque sentinelle du carrelage en métal par une base sombre. Dessine les points de vie dans un calque séparé.
- **Archives de Konoha.** Parquet chaud en lames horizontales, treillis ajourés, tuiles vertes, casiers à rouleaux et deux écrans de bois décalés. Garde une ouverture au milieu des deux rangées nord et sud. Réserve les hachures corail au balayage.
- **Batterie orbitale.** Plaques d’acier, sas de fret, passages latéraux à grille et hublot panoramique sur la courbe bleue d’une planète. Trois écus ambrés affichent les échéances. Le milieu de la salle donne sur les deux ailes.
- **Scellés du commissariat.** Horloge centrale, vitraux bleu froid, dallage à cabochons, boiseries et meubles à dossiers. Accents de secours rouges sur les côtés. Préserve les contours de la pièce et le trajet de retour quand les lumières s’éteignent.

Le bandeau nord des trois salles précédentes donne respectivement sur les toits en terrasses, les crêtes sous la voie orbitale et les fenêtres du commissariat sous la pluie. Trois mondes originaux ont aussi leur propre vue à cet emplacement. Dessine ces arrière-plans en 832 × 64 px sur une grille de travail de 416 × 32. Sépare les plans lointains des montants de fenêtre. Garde le sol et les cases de jeu sur leurs calques actuels.

- [Atelier des oiseaux pliés](interieurs.html?world=Neon%20Requiem). Suspends neuf oiseaux en papier à deux hauteurs devant les immeubles indigo. Alterne plis cyan et magenta, ombres violettes et becs clairs.
- [Nœud du fil de cuivre](interieurs.html?world=Nexus%20de%20Convergence). Fais entrer cinq fils de chaque côté sur des plaques sombres. Rassemble-les sous une bobine centrale turquoise et quatre anneaux de dérivation.
- [Greffe des équipages](interieurs.html?world=The%20Crownless%20Sea). Place cinq voiliers à contre-jour sur une eau émeraude. Détache les cordages des deux bittes d’amarrage au premier plan sur le reflet du couchant.

### Six ateliers à manipuler

À chaque poste, rejoins le cercle puis ouvre la commande avec **E** ou **Interagir**. Termine le réglage puis choisis **Valider**. La Cité s’immobilise le temps de la manipulation. **P** suspend ou reprend le réglage, **R** le réinitialise. **Échap** ou **Retour** abandonne le réglage en cours. Les postes déjà validés restent actifs, même après un rechargement. Rejouer conserve le résultat obtenu. Les réglages modifient l’aspect des machines en jeu sans changer les collisions. Dans la boussole, choisis **Parcourir les quartiers**, puis **Ateliers interactifs**. Tu peux chercher une mécanique, un titre ou l’action suivante. Le compteur regroupe les postes des quartiers accessibles, jusqu’à 18 postes. Une fois sur place, lance l’épreuve depuis le plan.

| Quartier | Commandes | Effet dans la Cité |
|---|---|---|
| [BIT.TRIP](cite.html#universe-bit-trip) | Frappe avec **E** sur le quatrième ou le cinquième temps de chaque cycle. Trois frappes, puis quatre et cinq sont nécessaires. En mode **Pas à pas**, avance avec **→** ou **Avancer**. La réduction des animations active ce mode au départ. | La pulsation passe au vert, les deux ondes se superposent et l’égaliseur dessine un motif symétrique. |
| [The Ball](cite.html#universe-the-ball) | Incline la piste avec **←** ou **→**. La sphère accélère et rebondit aux deux extrémités. Freine avec **E** entre les repères. Attends 0,4 s après l’arrêt complet. Vise le centre de la cuvette la plus étroite au troisième poste. | La gemme s’allume, la roue porte une marque d’inclinaison et une boule de jade se loge dans la cuvette. |
| [Chappie](cite.html#universe-chappie) | Règle la pince d’un cran avec **←** ou **→** pour rejoindre le cercle vert. À la dernière étape, **Q** change de bras. **E** verrouille le montage aligné. Les mêmes commandes sont disponibles sur les boutons tactiles. | Les bras pivotent, les châssis suspendus s’alignent et les feux du portique passent au vert. |
| [R.E.P.O.](cite.html#universe-r-e-p-o) | **→** pousse le chariot, **←** passe en roue libre et **E** limite la vitesse jusqu’au sommet. Freine avant le losange pour éviter la casse. Relance le chariot après la bosse. En cas de casse, **R** remet le verre en place. | Le vase porte un témoin, la balance retrouve le zéro et les sangles retiennent la charge. |
| [The Da Vinci Code](cite.html#universe-the-da-vinci-code) | **←** et **→** sélectionnent un miroir. **E** le fait pivoter. Tu peux aussi toucher le miroir. Fais passer le rayon par chacun des deux, quatre puis six miroirs avant de viser l’étoile. | Les étoiles du panneau et des cadres s’éclairent. Le registre du Louvre porte deux marques dorées. |
| [Sanctum](cite.html#universe-sanctum) | Change de relais avec **←** et **→**, puis commute-le avec **E** ou touche-le directement. Chaque rond sur sa colonne ajoute une unité à la ligne correspondante. Atteins les valeurs demandées sur toutes les lignes. Le point d’exclamation indique une surcharge. | La réserve indique sa pression, deux orbites entourent le noyau et la barrière se charge. |

### Contrats de personnages

Les 24 contrats de la série précédente comportent deux itinéraires chacun, soit 48 trajets avec trois repères et un retour. Les objectifs comprennent 15 récupérations avec livraison, 3 réparations, 3 analyses, 2 poses de balise et 1 sécurisation. Dans les quartiers concernés, l’accès dépend du résident recruté et de la disponibilité de son extension. Les contrats et les épreuves locales ont des sauvegardes distinctes au sein de la progression de la Cité.

Ouvre **Terminal · Journal**, puis **Carnet** pour retrouver la demande. Après la décision, suis les trois repères dans l’ordre. Le message de trajet s’actualise à chaque passage. À ton retour, le carnet te demande de reconnaître un repère de la branche choisie. Une erreur permet de réessayer.

#### Un premier contrat de personnage dans chaque quartier

Les **525 quartiers sur 525** ont désormais au moins une mission de personnage, soit **100 %** de couverture dans le catalogue complet. Les 275 nouvelles enquêtes portent le total à **564 missions**. Dans une partie, chaque enquête nécessite le monde installé, le personnage débloqué et sa vitrine disponible dans le quartier.

| Intervention | Nouvelles enquêtes | Exemple |
|---|---:|---|
| Récupération avec livraison | 122 | Au [stade de Konoha](cite.html#universe-boruto-naruto-next-generations), apporte la bande du match pour revoir le ralenti ou rejouer sans outil. |
| Analyse | 42 | À [Hillys](cite.html#universe-beyond-good-evil), Jade retrouve la trace du convoi aux casiers ou dans les registres. |
| Réparation | 40 | Dans le [rêve d’Elm Street](cite.html#universe-a-nightmare-on-elm-street), règle la minuterie de la chaudière pour réveiller le dortoir. |
| Balisage | 36 | À [Konoha](cite.html#universe-boruto-two-blue-vortex), stabilise la voie du refuge ou prends la tour pour repère. |
| Sécurisation | 35 | Dans [From](cite.html#universe-from), sécurise le verrou avant de guider le fourgon ou de calfeutrer la maison. |

92 enquêtes commencent par la vitrine, 92 par une intervention dans le quartier. Les 91 autres te permettent de choisir ta piste dès le premier indice en vitrine. Chaque enquête propose deux chemins distincts de trois repères, soit **550 nouvelles traversées et 1 650 points de passage**. Chaque marqueur de ces enquêtes se trouve à moins de 250 unités du décor correspondant. La progression mémorise les repères déjà franchis, le chemin choisi et l’objet éventuellement transporté. Après la traversée, identifie le repère demandé, écoute la réponse du personnage et consigne le rapport à l’ancre.

Ces histoires sont des créations pour la Cité. Les choix modifient le parcours et la réponse du témoin. Les événements racontés dans le dénouement restent narratifs.

| Quartier | Personnage | Contrat | Intervention | Choix |
|---|---|---|---|---|
| [A Nightmare on Elm Street](cite.html#universe-a-nightmare-on-elm-street) | Nancy Thompson | Sommeil réglé | Réparation · Minuterie | Réduire la pression ou secouer les lits |
| [Absolver: Downfall](cite.html#universe-absolver-downfall) | Windfall Prospect | Masque de cendre | Balisage · Signe du gué | Saluer le feu ou imiter la garde |
| [Ado](cite.html#universe-ado) | Ado Avatar | Rose anonyme | Livraison · Filtre bleu | Restaurer le calque ou projeter une ombre |
| [Adoprixtoxis](cite.html#universe-adoprixtoxis) | Capitaine Jean-Claude Gloomy | Équipage en trop | Analyse · Écho radar | Pointer les arrivées ou nettoyer la rampe |
| [Agony](cite.html#universe-agony) | Nimrod’s Soul | Le fruit vide | Livraison · Flamme creuse | Suivre les racines ou éclairer le vide |
| [American Dad](cite.html#universe-american-dad) | Stan Smith | Dossier doré | Sécurisation · Bande classée | Visionner la bande ou sceller le coffre |
| [Angels Fall First](cite.html#universe-angels-fall-first) | ULA Rifleman | Poussée latérale | Livraison · Rotor bâbord | Lester la rampe ou régler l’arrimage |
| [ASMRZ](cite.html#universe-asmrz) | TANAKA | Service suspendu | Réparation · Balancier | Freiner la chaise ou accorder le piano |
| [Atarashii Gakko](cite.html#universe-atarashii-gakko) | Atarashii Unit | Récré debout | Balisage · Marque de danse | Ouvrir le gymnase ou cercler le panier |
| [Atomic Heart](cite.html#universe-atomic-heart) | Major Sergey “P-3” Nechaev | Robot modèle | Livraison · Puce de parade | Reprendre la démo ou changer d’orbite |
| [Aural Vampire](cite.html#universe-aural-vampire) | EXO-CHIKA | Minuit électrique | Analyse · Morsure lumineuse | Tourner les disques ou tester les enceintes |
| [Baby Cart](cite.html#universe-baby-cart) | Ogami Itto | Roue du gué | Livraison · Essieu de bois | Tailler un rayon ou porter daigoro |
| [Babymetal](cite.html#universe-babymetal) | Babymetal Unit | Renard solaire | Livraison · Braise astrale | Illuminer la porte ou battre le rappel |
| [Back to the Future](cite.html#universe-back-to-the-future) | Marty McFly | Retour avant hier | Réparation · Horloge de rue | Synchroniser la berline ou régler la ville |
| [Band-Maid](cite.html#universe-band-maid) | Maid Rocker | Thé amplifié | Sécurisation · Plateau vibrant | Isoler la théière ou amplifier les tasses |
| [Beat Banger — Safe Rhythm Studio](cite.html#universe-beat-banger-safe-rhythm-studio) | Cathy | Contretemps | Réparation · Métronome | Recaler la batterie ou décaler le disque |
| [Bella Poarch](cite.html#universe-bella-poarch) | Bella Avatar | Poupée libre | Livraison · Bobine rose | Inverser le point ou couper le patron |
| [Bendy and the Ink Machine](cite.html#universe-bendy-and-the-ink-machine) | Henry Stein | Encre fugitive | Sécurisation · Plaque tachée | Fermer l’arrivée ou réimprimer le cadre |
| [Beyond Good & Evil](cite.html#universe-beyond-good-evil) | Jade | Cliché sous écluse | Analyse · Plaque immergée | Fouiller les casiers ou comparer les registres |
| [Bible Black](cite.html#universe-bible-black) | Taki Minase | Sceau en négatif | Livraison · Miroir noir | Recopier les entrées ou imprimer le reflet |
| [Big Mouth](cite.html#universe-big-mouth) | Maury the Hormone Monster | Réveil collectif | Balisage · Fanion de sieste | Organiser la sieste ou sonner la récré |
| [Bigflo & Oli](cite.html#universe-bigflo-oli) | Bigflo & Oli | Voix violettes | Livraison · Capsule vocale | Lire les affiches ou suivre le parfum |
| [Billie Eilish](cite.html#universe-billie-eilish) | Billie Avatar | Ombre jaune | Livraison · Gélatine froide | Passer au corail ou filmer en vert |
| [BIT.TRIP](cite.html#universe-bit-trip) | CommanderVideo | Rebond fantôme | Réparation · Curseur mobile | Reboucler la piste ou doubler le saut |
| [Black Eyed Peas](cite.html#universe-black-eyed-peas) | Black Eyed Peas Unit | Cube de retour | Livraison · Axe du panneau | Replier le reflet ou éclairer de face |
| [Blackpink](cite.html#universe-blackpink) | Blackpink Unit | Marteau de lune | Livraison · Luciole rose | Éclairer la lune ou réunir le cercle |
| [BlazBlue](cite.html#universe-blazblue) | Ragna the Bloodedge | Lune de rechange | Analyse · Reflet bleu | Compter les lunes ou fermer la chapelle |
| [Borderlands 2](cite.html#universe-borderlands-2) | Maya | Glace en solde | Sécurisation · Foret gelé | Dégeler le coffre ou charger les batteries |
| [Boruto: Naruto Next Generations](cite.html#universe-boruto-naruto-next-generations) | Boruto Uzumaki | Victoire contestée | Livraison · Bande de match | Revoir le ralenti ou rejouer sans outil |
| [Boruto: Two Blue Vortex](cite.html#universe-boruto-two-blue-vortex) | Boruto Uzumaki Two Blue Vortex | Rotation perdue | Balisage · Balise tournante | Stabiliser le refuge ou viser la tour |
| [Bring Me the Horizon](cite.html#universe-bring-me-the-horizon) | Post-Human Vocalist | Poumon de métal | Réparation · Ventilateur clinique | Caler le moniteur ou délester la bobine |
| [BRINK](cite.html#universe-brink) | Resistance Medic | Médecine à flot | Livraison · Anneau de levage | Haler la caisse ou relier les logements |
| [Brütal Legend](cite.html#universe-br-tal-legend) | Eddie Riggs | Forge à volume | Livraison · Molette crantée | Couler une cloche ou monter le mur |
| [Buckshot Roulette](cite.html#universe-buckshot-roulette) | Challenger | Mise silencieuse | Analyse · Aiguille du club | Ouvrir la mallette ou surveiller le tapis |
| [Cells at Work!](cite.html#universe-cells-at-work) | Red Blood Cell AE3803 | Globule égaré | Sécurisation · Sangle rouge | Corriger la carte ou reprendre une charge |
| [Chainsaw Man](cite.html#universe-chainsaw-man) | Denji | Étage huit et demi | Livraison · Voyant d’étage | Compter les marches ou commander une boisson |
| [Choo-Choo Charles](cite.html#universe-choo-choo-charles) | Archivist | Rail à huit pattes | Réparation · Sifflet fêlé | Changer de voie ou faire diversion |
| [Chucky](cite.html#universe-chucky) | Andy Barclay | Garantie à vie | Analyse · Étiquette cousue | Contrôler le retour ou compter les boîtes |
| [Cool Spot](cite.html#universe-cool-spot) | Cool Spot | Bulle à la mer | Balisage · Bouée pétillante | Lancer la barque ou tendre la toile |
| [Counter-Strike](cite.html#universe-counter-strike) | SAS Operator | Souk fermé | Sécurisation · Barrière mobile | Ouvrir le marché ou gagner la terrasse |
| [Croc: Legend of the Gobbos](cite.html#universe-croc-legend-of-the-gobbos) | Croc | Gobbo perché | Livraison · Marche de bois | Escalader le cèdre ou tresser un filet |
| [Crypt of the NecroDancer](cite.html#universe-crypt-of-the-necrodancer) | Cadence | Crypte en sourdine | Livraison · Lame dorée | Réveiller le coffre ou doubler l’orgue |
| [Crysis](cite.html#universe-crysis) | Nomad | Lagon invisible | Livraison · Sonde camouflée | Réactiver le relais ou interroger le poste |
| [Cuphead](cite.html#universe-cuphead) | Cuphead | Dé pipé | Livraison · Axe de carton | Rembourser les mises ou relancer les dés |
| [Cyberpunk: Edgerunners](cite.html#universe-cyberpunk-edgerunners) | David Martinez | Seconde volée | Analyse · Trame manquante | Baliser la sortie ou rattraper la rame |
| [Daft Punk](cite.html#universe-daft-punk) | Thomas Bangalter | Or déphasé | Livraison · Prisme doré | Redresser la phase ou inverser les diodes |
| [Daikatana](cite.html#universe-daikatana) | Hiro Miyamoto | Gel temporel | Sécurisation · Joint cryogénique | Isoler le témoin ou dater la glace |
| [Dante's Inferno](cite.html#universe-dante-s-inferno) | Dante | Passage dû | Livraison · Flamme votive | Éclairer la barque ou raviver le brasier |
| [Dark Souls](cite.html#universe-dark-souls) | Chosen Undead | Cendre tiède | Balisage · Braise d’Estus | Réchauffer l’hospice ou rallumer le four |
| [Day of the Dead](cite.html#universe-day-of-the-dead) | Sarah Bowman | Mémoire de Bub | Réparation · Prise audio | Passer une berceuse ou rendre les affaires |
| [Dead by Daylight](cite.html#universe-dead-by-daylight) | Dwight Fairfield | Dernière palette | Livraison · Cale de voie | Bloquer la palette ou lever la grue |
| [Dead Rising](cite.html#universe-dead-rising) | Frank West | Cliché urgent | Analyse · Reflet mobile | Afficher la sortie ou fouiller les tables |
| [Dead Space](cite.html#universe-dead-space) | Isaac Clarke | Vide partiel | Réparation · Anneau du sas | Bloquer le battant ou couper le cycle |
| [Deadmau5](cite.html#universe-deadmau5) | Mau5head Avatar | Cube muet | Livraison · Pivot moteur | Relancer la rotation ou réfracter le signal |
| [Demon Slayer](cite.html#universe-demon-slayer) | Tanjiro Kamado | Marche inversée | Balisage · Ruban parfumé | Suivre la fumée ou descendre à rebours |
| [Despicer](cite.html#universe-despicer) | Gordon Hauge | Monnaie ardente | Livraison · Éclat vivant | Payer en cristal ou refrapper la pièce |
| [Deus Ex](cite.html#universe-deus-ex) | Adam Jensen | Double augmenté | Analyse · Iris projeté | Vérifier la greffe ou orienter la caméra |
| [Devil May Cry](cite.html#universe-devil-may-cry) | Dante | Rose du ressac | Livraison · Cierge marin | Purifier la fontaine ou éclairer la relique |
| [Devilman](cite.html#universe-devilman) | Akira Fudo Devilman | Basse inhumaine | Sécurisation · Caisson fendu | Vider l’entrée ou couper le retour |
| [Die Antwoord](cite.html#universe-die-antwoord) | Ninja | Masque aérosol | Livraison · Pochoir argent | Tourner le motif ou projeter les basses |
| [Digital Circus](cite.html#universe-digital-circus) | Pomni | Sortie gagnante | Réparation · Compteur de tours | Rendre le ticket ou réclamer un lot |
| [Discipline: The Record of a Crusade](cite.html#universe-discipline-the-record-of-a-crusade) | Takurou Hayami | Cachet absent | Analyse · Encre sèche | Inspecter les tiroirs ou lire les avis |
| [Disenchantment](cite.html#universe-disenchantment) | Bean | Banquet roulant | Livraison · Frein royal | Livrer la taverne ou sonner le repas |
| [Duke Nukem](cite.html#universe-duke-nukem) | Duke Nukem | Séance expirée | Sécurisation · Ticket froissé | Contester au cinéma ou louer la cassette |
| [E.Y.E: Divine Cybermancy](cite.html#universe-e-y-e-divine-cybermancy) | Culter Dei Operative | Dogme fracturé | Balisage · Sceau neuronal | Sceller le pont ou réunir le conseil |
| [Earthworm Jim](cite.html#universe-earthworm-jim) | Earthworm Jim | Ferraille vivante | Livraison · Galet sauteur | Empiler les pneus ou remonter l’épave |
| [Eminem](cite.html#universe-eminem) | Slim Shady Avatar | Duel en cave | Réparation · Micro coupé | Passer aux rimes ou brancher l’ampli |
| [Evil Dead (2013)](cite.html#universe-evil-dead-2013) | Mia Allen | Pluie rouge | Livraison · Lampe étanche | Sonder le puits ou fermer le cabanon |
| [Evolve](cite.html#universe-evolve) | Markov | Prédateur furtif | Livraison · Sonde thermique | Observer la plante ou suivre la chaleur |
| [Extreme Ghostbusters](cite.html#universe-extreme-ghostbusters) | Kylie Griffin | Retour spectral | Sécurisation · Piège vibrant | Tester les sondes ou fouiller le fourgon |
| [F.E.A.R.](cite.html#universe-f-e-a-r) | Point Man | Feuilles brûlées | Analyse · Fragment rouge | Assembler les indices ou vérifier les entrées |
| [Family Guy](cite.html#universe-family-guy) | Peter Griffin | Grillade clandestine | Livraison · Pied de gril | Rentrer le gril ou improviser un pique-nique |
| [Finding Frankie](cite.html#universe-finding-frankie) | Lucky Contestant | Double détente | Balisage · Cible mousse | Rehausser le tremplin ou viser plus bas |
| [Friday the 13th](cite.html#universe-friday-the-13th) | Alice Hardy | Veille au lac | Livraison · Flotteur lumineux | Prévenir le camp ou inspecter les canoës |
| [From](cite.html#universe-from) | Boyd Stevens | Avant la nuit | Sécurisation · Verrou gravé | Guider le fourgon ou calfeutrer la maison |
| [Gears of War](cite.html#universe-gears-of-war) | Marcus Fenix | Dernier rempart | Livraison · Renfort CGU | Protéger les gravures ou épauler la garde |
| [Gex](cite.html#universe-gex) | Gex | Zapping sauvage | Réparation · Sélecteur rouge | Bloquer le canal ou mixer les chaînes |
| [Ghost](cite.html#universe-ghost) | Papa Emeritus | Mitre obscure | Livraison · Vitrail mobile | Éclairer les tuyaux ou lire les ombres |
| [Godzilla](cite.html#universe-godzilla) | Original Godzilla 1954 | Évacuation côtière | Balisage · Borne d’alerte | Évacuer la rame ou appeler les secours |
| [Goemon's Great Adventure](cite.html#universe-goemon-s-great-adventure) | Goemon | Glace en fête | Livraison · Roue du marchand | Lever les cerfs-volants ou servir la foule |
| [Gorillaz](cite.html#universe-gorillaz) | 2-D | Vinyle flottant | Analyse · Disque salé | Relire le disque ou nettoyer la bande |
| [GTFO](cite.html#universe-gtfo) | Woods | Étage dormant | Livraison · Capteur passif | Attendre au sas ou descendre en silence |
| [Guilty Gear](cite.html#universe-guilty-gear) | Sol Badguy | Rose mécanique | Sécurisation · Engrenage chaud | Ouvrir la grille ou ventiler la serre |
| [Guitar Hero](cite.html#universe-guitar-hero) | Guitar Hero | Vibrato tardif | Réparation · Retour de scène | Aligner les retours ou suivre la batterie |
| [Guns N Roses](cite.html#universe-guns-n-roses) | Rose Stage Avatar | Illusion haute | Livraison · Spot mobile | Éclairer les gradins ou changer de cadre |
| [Gushing over Magical Girls — Safe Adult Reinterpretation](cite.html#universe-gushing-over-magical-girls-safe-adult-reinterpretation) | Magia Magenta | Étoile gymnique | Livraison · Éclat prismatique | Tracer une boucle ou croiser les spots |
| [Halloween](cite.html#universe-halloween) | Laurie Strode | Courrier nocturne | Balisage · Citrouille lumineuse | Vérifier la boîte ou surveiller le porche |
| [Happy Wheels](cite.html#universe-happy-wheels) | Wheelchair Guy | Temps suspendu | Livraison · Ressort de rampe | Réduire le rebond ou compter le vol |
| [HAWKEN](cite.html#universe-hawken) | CR-T Recruit | Blindage poreux | Livraison · Charge magnétique | Moudre les dépôts ou éprouver le sol |
| [Haydee — Safe Adaptation](cite.html#universe-haydee-safe-adaptation) | Haydee | Accès vert | Réparation · Bouton d’étage | Sortir par le toit ou relire le badge |
| [Heart of Darkness](cite.html#universe-heart-of-darkness) | Andy | Éclipse canine | Livraison · Veilleuse ailée | Éclairer l’éclipse ou réveiller le veilleur |
| [Hellblade: Senua’s Sacrifice](cite.html#universe-hellblade-senua-s-sacrifice) | Senua | Rune de marée | Analyse · Entaille oblique | Aligner les roches ou dominer la grève |
| [Hello Neighbor](cite.html#universe-hello-neighbor) | Nicky Roth | Garage bavard | Sécurisation · Charnière rouillée | Glisser un mot ou couvrir le bruit |
| [Hellraiser](cite.html#universe-hellraiser) | Kirsty Cotton | Chaîne sans fin | Livraison · Cliquet de retenue | Retenir les chaînes ou retourner le miroir |
| [Helluva Boss](cite.html#universe-helluva-boss) | Blitzo | Contrat télécopié | Réparation · Rouleau thermique | Annuler le double ou rappeler le client |
| [Hexen](cite.html#universe-hexen) | Baratus | Portail trouble | Livraison · Lentille sacrée | Capter la lune ou viser les étoiles |
| [HITMAN — World of Assassination](cite.html#universe-hitman-world-of-assassination) | Agent 47 | Défilé privé | Analyse · Badge de loge | Lire le placement ou vérifier la scène |
| [Horizon Zero Dawn](cite.html#universe-horizon-zero-dawn) | Aloy | Lentille solaire | Livraison · Capteur ancien | Mesurer l’ombre ou verrouiller la fréquence |
| [Hoshi](cite.html#universe-hoshi) | Hoshi Avatar | Averse en cœur | Balisage · Ruban imperméable | Abriter la place ou capter la pluie |
| [Hotline Miami](cite.html#universe-hotline-miami) | Jacket | Appel tropical | Réparation · Combiné rose | Servir au bar ou attendre au hall |
| [House of the Dead](cite.html#universe-house-of-the-dead) | Thomas Rogan | Tombe ouverte | Livraison · Lampe AMS | Bénir le seuil ou allumer les phares |
| [House of the Dead 2](cite.html#universe-house-of-the-dead-2) | James Taylor | Eaux mortes | Sécurisation · Anneau du quai | Sauver la gondole ou sonner l’alarme |
| [House of the Dead 3](cite.html#universe-house-of-the-dead-3) | Lisa Rogan | Héritage EFI | Analyse · Dossier effacé | Relire les séquences ou consulter les archives |
| [Indila](cite.html#universe-indila) | Indila Avatar | Ville blanche | Livraison · Verre dépoli | Sécher les journaux ou descendre au métro |
| [Insidious](cite.html#universe-insidious) | Josh Lambert | Fauteuil vide | Livraison · Flamme bleue | Veiller au chevet ou éclairer le retour |
| [Interstellar Marines](cite.html#universe-interstellar-marines) | Marine Rifleman | Exercice blanc | Balisage · Borne ITO | Rejouer le couloir ou corriger le score |
| [Italian Brainrot](cite.html#universe-italian-brainrot) | Tralalero Tralala | Course montée | Livraison · Bobine bleue | Projeter plus vite ou remonter la course |
| [Jersey Devil](cite.html#universe-jersey-devil) | Jersey Devil | Musée instable | Sécurisation · Caisse fragile | Calmer le fossile ou corriger le catalogue |
| [JoJo's Bizarre Adventure](cite.html#universe-jojo-s-bizarre-adventure) | Jotaro Kujo | Sable immobile | Analyse · Grain suspendu | Chronométrer la tour ou observer le jet |
| [Karune Cal](cite.html#universe-karune-cal) | Calne Ca | Carapace radio | Livraison · Sonde articulée | Observer les pulsations ou orienter la réception |
| [Killer Instinct](cite.html#universe-killer-instinct) | Jago | Tigre muet | Réparation · Maillet du gong | Saluer le sanctuaire ou frapper au seuil |
| [Killing Floor 2](cite.html#universe-killing-floor-2) | Mr Foster | Soldes de survie | Balisage · Signal marchand | Ouvrir la galerie ou marquer le bus |
| [Korn](cite.html#universe-korn) | Korn Avatar | Cour silencieuse | Livraison · Attache de chaîne | Bloquer les roues ou amortir la chute |
| [Kyary Pamyu Pamyu](cite.html#universe-kyary-pamyu-pamyu) | Kyary Avatar | Clin d’œil pastel | Livraison · Paupière à paillettes | Tourner les sucettes ou habiller le reflet |
| [La Petite Histoire de France](cite.html#universe-la-petite-histoire-de-france) | Francois d Arc | Ardoise royale | Analyse · Dette effacée | Interroger les voyageurs ou compter les tonneaux |
| [Lady Gaga](cite.html#universe-lady-gaga) | Gaga Avatar | Pluie disco | Livraison · Goutte rose | Colorer l’anneau ou éclairer les gouttières |
| [Ladybaby](cite.html#universe-ladybaby) | Ladybaby Unit | Riz amplifié | Livraison · Pilon tournant | Battre la pâte ou distribuer les douceurs |
| [Land of the Dead](cite.html#universe-land-of-the-dead) | Riley Denbo | Convoi du quai | Sécurisation · Blindage arrière | Lever la clôture ou embarquer les familles |
| [Le Cinquième Element](cite.html#universe-le-cinqui-me-element) | Korben Dallas | Verre élémentaire | Livraison · Prisme de feu | Tester le piano ou pincer la harpe |
| [Le Donjon de Naheulbeuk](cite.html#universe-le-donjon-de-naheulbeuk) | Le Ranger | Désordre salé | Analyse · Recette maudite | Compter les pincées ou servir zangdar |
| [Left 4 Dead](cite.html#universe-left-4-dead) | Zoey | Dernière civière | Balisage · Fusée de secours | Appeler au pylône ou guider le pilote |
| [Les Aventures de Saturnin](cite.html#universe-les-aventures-de-saturnin) | Saturnin the Duck | Canard au sec | Réparation · Roue du moulin | Relancer les jets ou libérer le pont |
| [Les Inconnus](cite.html#universe-les-inconnus) | Pascal Legitimus | Mire surprise | Livraison · Bobine comique | Revoir les rushes ou remplacer la mire |
| [Les Kassos](cite.html#universe-les-kassos) | L’Assistante sociale | Encore vous ? | Réparation · Rouleau numéroté | Relancer les numéros ou appeler les noms |
| [Les Zinzins de l’espace](cite.html#universe-les-zinzins-de-l-espace) | Etno Polino | Lessive orbitale | Livraison · Tambour spatial | Programmer le retour ou ouvrir la lucarne |
| [Like a Dragon](cite.html#universe-like-a-dragon) | Kazuma Kiryu | Ascenseur privé | Analyse · Reçu mouillé | Consulter le salon ou suivre les gouttes |
| [Lil Nas X](cite.html#universe-lil-nas-x) | Montero Avatar | Cowboy céleste | Livraison · Éperon brillant | Éclairer les enfers ou traverser le soleil |
| [Linkin Park](cite.html#universe-linkin-park) | Chester Echo | Nom de pierre | Balisage · Drapeau hybride | Graver le monument ou appeler sous l’arche |
| [Little Big](cite.html#universe-little-big) | Ilya Ilich Prusikin | Moustache gagnante | Sécurisation · Roue truquée | Recompter les points ou chronométrer les poils |
| [Lost Planet 2](cite.html#universe-lost-planet-2) | Snow Pirate Gunner | Chaleur en transit | Livraison · Crochet thermique | Charger les gousses ou haler la queue |
| [Mad Max](cite.html#universe-mad-max) | Mad Max | Kilomètre sec | Réparation · Pompe de secours | Changer le filtre ou dériver la réserve |
| [MagiC JacK](cite.html#universe-magic-jack) | MagiC JacK | Verdict mobile | Analyse · Jugement plié | Réentendre le témoin ou ouvrir les registres |
| [Malcolm in the Middle](cite.html#universe-malcolm-in-the-middle) | Malcolm | Physique familiale | Sécurisation · Planche fendue | Freiner le vélo ou tendre le linge |
| [Man with a Mission](cite.html#universe-man-with-a-mission) | Wolfhead Vocalist | Appel de meute | Livraison · Capteur de crête | Répondre au micro ou isoler le canal |
| [Marathon](cite.html#universe-marathon) | UESC Marathon Security Officer | Transit UESC | Réparation · Anneau de phase | Consulter le terminal ou rejoindre la navette |
| [Marble Hornets](cite.html#universe-marble-hornets) | Jay Merrick | Coupe à Rosswood | Analyse · Image déchirée | Comparer les bandes ou cadrer l’arbre |
| [Marilyn Manson](cite.html#universe-marilyn-manson) | Shock Rock Avatar | Bras cathodique | Livraison · Iris mécanique | Élargir le champ ou réduire le contraste |
| [Mars Attacks](cite.html#universe-mars-attacks) | Byron Williams | Diplomatie verte | Livraison · Traducteur optique | Prévenir le Sénat ou afficher le message |
| [Marvel Zombies — MCU Animation](cite.html#universe-marvel-zombies-mcu-animation) | Ms. Marvel | Carrefour quantique | Balisage · Feu violet | Éclairer le pont ou signaler le car |
| [Mashle](cite.html#universe-mashle) | Mash Burnedead | Muscles pâtissiers | Livraison · Étagère sucrée | Lester le comptoir ou refermer les grimoires |
| [Max Payne 2](cite.html#universe-max-payne-2) | Max Payne | Cœur ralenti | Analyse · Tracé cardiaque | Lire le dossier ou vérifier le lit |
| [MDK](cite.html#universe-mdk) | Kurt Hectic | Combinaison en vrille | Réparation · Gyroscope dorsal | Déployer les ailettes ou recaler le cap |
| [MediEvil](cite.html#universe-medievil) | Sir Daniel Fortesque | Réveil osseux | Livraison · Cierge vert | Éclairer la crypte ou interroger les oubliés |
| [Meet the Feebles](cite.html#universe-meet-the-feebles) | Heidi | Malle de scène | Sécurisation · Fermoir tendu | Libérer les costumes ou rendre le micro |
| [Metal Slug](cite.html#universe-metal-slug) | Marco Rossi | Ravitaillement lourd | Balisage · Fanion radio | Signaler le hangar ou baliser le dépôt |
| [Metal: Hellsinger](cite.html#universe-metal-hellsinger) | The Unknown | Discorde infernale | Livraison · Diapason brûlant | Frapper le gong ou défier le juge |
| [Michael Jackson](cite.html#universe-michael-jackson) | King of Pop Avatar | Pas de minuit | Livraison · Ampoule argent | Allumer le Palace ou souligner la grille |
| [Mirror's Edge](cite.html#universe-mirror-s-edge) | Faith Connors | Ligne rouge | Balisage · Marque de course | Longer la grue ou traverser le hangar |
| [Moonwalker](cite.html#universe-moonwalker) | Moonwalker | Jazz à reculons | Livraison · Pédale chromée | Glisser sur scène ou relancer les cuivres |
| [Natural Selection 2](cite.html#universe-natural-selection-2) | Frontiersman Marine | Tram infesté | Sécurisation · Grille envahie | Sauver l’air ou fermer la rame |
| [Necronomicon](cite.html#universe-necronomicon) | Occult Reader | Atlas interdit | Analyse · Marge mouvante | Comparer les côtes ou ranger le feuillet |
| [Negima](cite.html#universe-negima) | Negi Springfield | Pacte solaire | Livraison · Cristal de pacte | Avancer l’horloge ou suivre le soleil |
| [Nemesis — Awaken Realms](cite.html#universe-nemesis-awaken-realms) | Soldier | Bruit de coque | Balisage · Jeton sonore | Localiser le bruit ou condamner le sas |
| [Neon Genesis Evangelion](cite.html#universe-neon-genesis-evangelion) | Shinji Ikari and EVA-01 | Ville en retrait | Réparation · Treuil urbain | Descendre l’ouest ou déployer l’est |
| [NieR](cite.html#universe-nier) | YoRHa No. 2 Type B | Souvenir machine | Livraison · Mémoire usée | Transmettre le message ou chercher les témoins |
| [Night of the Living Dead](cite.html#universe-night-of-the-living-dead) | Ben | Voix du sous-sol | Sécurisation · Soupirail ouvert | Barricader la ferme ou appeler la grange |
| [Nightwish](cite.html#universe-nightwish) | Imaginaerum Bard | Neige de foire | Livraison · Barillet musical | Relancer le manège ou réveiller l’orgue |
| [No Man's Sky](cite.html#universe-no-man-s-sky) | The Traveller | Flore céleste | Analyse · Spore flottante | Identifier l’arbre ou comparer les baies |
| [Oggy et les Cafards](cite.html#universe-oggy-et-les-cafards) | Oggy | Gâteau assiégé | Livraison · Pilier biscuit | Réfrigérer la tour ou détourner les gourmands |
| [Oliver Tree](cite.html#universe-oliver-tree) | Oliver Tree | Turbo rebond | Réparation · Amortisseur bleu | Régler la rampe ou tester le prototype |
| [One Punch Man](cite.html#universe-one-punch-man) | Saitama | Danger en retard | Balisage · Balise jaune | Fermer le chantier ou guider les secours |
| [Overgrowth](cite.html#universe-overgrowth) | Turner | Bond de paix | Livraison · Mât blanc | Restituer le drapeau ou orienter le moulin |
| [Overlord Anime](cite.html#universe-overlord-anime) | Ainz Ooal Gown | Audience violette | Livraison · Éclat royal | Illuminer le trône ou couronner l’offrande |
| [Parasyte](cite.html#universe-parasyte) | Shinichi Izumi and Migi | Conseiller double | Analyse · Reflet humain | Observer le conseil ou inspecter le buisson |
| [Payday](cite.html#universe-payday) | Dallas | Dépôt erroné | Sécurisation · Sac blindé | Vérifier la réception ou comparer les reflets |
| [Peepoodo — Safe Educational Adaptation](cite.html#universe-peepoodo-safe-educational-adaptation) | Peepoodo | Couleur du jour | Balisage · Fanion joyeux | Peindre la joie ou battre doucement |
| [Phantasmagoria](cite.html#universe-phantasmagoria) | Adrienne Delaney | Portrait voilé | Livraison · Mèche votive | Comparer le plan ou bénir le miroir |
| [Planete Hurlante](cite.html#universe-planete-hurlante) | Commander Joseph A. “Joe” Hendricksson | Cri sous neige | Livraison · Détecteur enfoui | Écouter l’ouest ou pointer vers l’est |
| [Plants vs. Zombies](cite.html#universe-plants-vs-zombies) | Peashooter | Dernière rangée | Réparation · Tondeuse verte | Protéger le potager ou longer les tournesols |
| [Poppy Playtime](cite.html#universe-poppy-playtime) | The Player | Jouet refusé | Livraison · Roue dentée | Relancer la chaîne ou classer le jouet |
| [Postal](cite.html#universe-postal) | Postal Dude | Courses ordinaires | Sécurisation · Chariot cabossé | Rendre le chariot ou trier les déchets |
| [Predator: Badlands](cite.html#universe-predator-badlands) | Dek | Orchidée de chasse | Balisage · Marque de piste | Consulter le terminal ou observer la crête |
| [Predator: Killer of Killers](cite.html#universe-predator-killer-of-killers) | Viking Shieldmaiden | Mémoire du bouclier | Analyse · Entaille rituelle | Lire les origines ou défier la tribune |
| [Predators](cite.html#universe-predators) | Royce | Œil perché | Livraison · Verre de drone | Révéler les trophées ou percer le feuillage |
| [Prey (2006)](cite.html#universe-prey-2006) | Domasi “Tommy” Tawodi | Ciel inversé | Réparation · Ancre murale | Réunir les ancres ou fixer l’œil |
| [Prometheus](cite.html#universe-prometheus) | Elizabeth Shaw | Carte du dôme | Livraison · Sonde rouge | Contourner le monolithe ou compter les urnes |
| [PSY](cite.html#universe-psy) | PSY Avatar | Virage bleu | Livraison · Disque miroir | Colorer le béton ou illuminer la berline |
| [PUBG](cite.html#universe-pubg) | Assault Survivor | Dernier colis | Balisage · Fumée de repère | Replier à la ferme ou charger le véhicule |
| [Puppet Master](cite.html#universe-puppet-master) | Blade | Fil sans main | Livraison · Épingle animée | Ramener à l’atelier ou peindre les yeux |
| [Putt-Putt](cite.html#universe-putt-putt) | Putt-Putt | Zoo perdu | Réparation · Flèche violette | Suivre les animaux ou indiquer le bassin |
| [Quake](cite.html#universe-quake) | Ranger | Flamme enchaînée | Livraison · Braise runique | Raviver la corniche ou lire les stèles |
| [Queen Bee](cite.html#universe-queen-bee) | Queen Bee Avatar | Ruche de scène | Analyse · Alvéole dorée | Vérifier le bouquet ou tester le piano |
| [R.E.P.O.](cite.html#universe-r-e-p-o) | Orange Semibot | Fragile bénéfice | Livraison · Cale rembourrée | Emballer le lot ou vérifier le poids |
| [Rambo](cite.html#universe-rambo) | John Rambo | Piste de Hope | Sécurisation · Grume instable | Traverser la cascade ou atteindre l’abri |
| [Rammstein](cite.html#universe-rammstein) | Till Lindemann | Tours jumelles | Réparation · Console thermique | Synchroniser l’ouest ou refroidir l’est |
| [Red Faction](cite.html#universe-red-faction) | Parker | Minerai libre | Livraison · Pignon minier | Remonter les mineurs ou décharger la benne |
| [Redneck Rampage](cite.html#universe-redneck-rampage) | Leonard | Foin volant | Livraison · Pale de ferme | Lester le tracteur ou fermer la grange |
| [Reflets d’Acide](cite.html#universe-reflets-d-acide) | Wrandrall | Écho acide | Analyse · Margelle gravée | Provoquer la bouche ou doubler l’écho |
| [Remember Me](cite.html#universe-remember-me) | Nilin | Souvenir à vendre | Livraison · Écran mémoriel | Questionner le café ou retirer l’annonce |
| [Rick & Morty](cite.html#universe-rick-morty) | Rick Sanchez | Garage bis | Sécurisation · Faille verte | Fermer le réservoir ou comparer les relevés |
| [Rick Astley](cite.html#universe-rick-astley) | Rick Astley | Bal rétro | Réparation · Pied chromé | Rejoindre le piano ou relancer les percussions |
| [Ristar](cite.html#universe-ristar) | Ristar | Prise étoilée | Balisage · Étoile guide | Attraper la rosée ou relever le treillis |
| [Rival Schools](cite.html#universe-rival-schools) | Batsu Ichimonji | Derby contesté | Analyse · Score effacé | Écouter les supporters ou compter les tours |
| [Rob Zombie](cite.html#universe-rob-zombie) | Rob Zombie | Chrome hanté | Livraison · Volant brûlant | Freiner le bolide ou lancer le manège |
| [Rock of Ages](cite.html#universe-rock-of-ages) | Sisyphus | Marbre roulant | Sécurisation · Bloc instable | Renforcer le fort ou recoller le marbre |
| [Rosario + Vampire](cite.html#universe-rosario-vampire) | Moka Akashiya | Cartable lunaire | Livraison · Breloque rouge | Suivre le reflet ou éclairer les roses |
| [RRRrrrr!!!](cite.html#universe-rrrrrrr) | Pierre | Pierre mousse | Réparation · Robinet de pierre | Sécher les cheveux ou fermer la hutte |
| [Rugrats](cite.html#universe-rugrats) | Tommy Pickles | Fort Reptar | Livraison · Tour de sable | Évacuer en glissant ou creuser un fossé |
| [Rurouni Kenshin](cite.html#universe-rurouni-kenshin) | Kenshin Himura | Lettre retournée | Analyse · Papier huilé | Suivre les ombrelles ou rendre la lettre |
| [Sanctum](cite.html#universe-sanctum) | Skye Autumn | Noyau en veille | Sécurisation · Alliage fissuré | Dévier le faisceau ou rétablir la réserve |
| [Sartorius Stedim Biotech](cite.html#universe-sartorius-stedim-biotech) | Aseptic Production Operator | Relève avancée | Balisage · Panneau horaire | Prévenir l’arrêt ou retenir le car |
| [Sausage Party](cite.html#universe-sausage-party) | Frank | Pyramide en solde | Livraison · Cale de conserve | Rallier la caisse ou détourner la file |
| [Saw](cite.html#universe-saw) | Adam Stanheight | Dernière seconde | Livraison · Voyant rouge | Éclairer la trappe ou suivre le filet |
| [Scary Movie](cite.html#universe-scary-movie) | Cindy Campbell | Appel masqué | Réparation · Cadran cassé | Intercepter le courrier ou interroger les citrouilles |
| [Serious Sam](cite.html#universe-serious-sam) | Sam Stone | Soleil partagé | Livraison · Disque solaire | Éblouir l’ouest ou illuminer l’est |
| [Shadow Man](cite.html#universe-shadow-man) | Michael LeRoi / Shadow Man | Cloche des morts | Livraison · Braise bleue | Réveiller le bourdon ou consulter l’autel |
| [Shaka Ponk](cite.html#universe-shaka-ponk) | Shaka Ponk Unit | Singe numérique | Livraison · Molette folle | Rappeler au plateau ou capter la fuite |
| [Shakira](cite.html#universe-shakira) | Shakira Avatar | Danse en cage | Balisage · Ruban du toit | Ouvrir la cage ou suivre la brise |
| [Skibidi](cite.html#universe-skibidi) | Cameraman | Objectif perdu | Analyse · Verre fêlé | Recentrer la parabole ou comparer les écrans |
| [Skrillex](cite.html#universe-skrillex) | Skrillex Avatar | Casse orbitale | Réparation · Aimant du show | Monter la scène ou relancer le moteur |
| [Skullgirls](cite.html#universe-skullgirls) | Parasoul | Jazz sous pluie | Analyse · Ticket noir | Consulter le club ou questionner le taxi |
| [Slender Man](cite.html#universe-slender-man) | Slender Survivor | Page blanche | Livraison · Lampe tremblante | Balayer les pins ou éclairer les bains |
| [Solar Opposites](cite.html#universe-solar-opposites) | Korvo | Miniature évadée | Sécurisation · Cloison transparente | Recompter les modules ou diffuser une annonce |
| [Soldier of Fortune](cite.html#universe-soldier-of-fortune) | John Mullins | Quai obscur | Livraison · Sonde nocturne | Écouter le tunnel ou repérer la rame |
| [Solo Leveling](cite.html#universe-solo-leveling) | Sung Jinwoo | Niveau d’ombre | Livraison · Cristal nocturne | Offrir le cristal ou ouvrir le seuil |
| [Spermageddon](cite.html#universe-spermageddon) | Simen | Écho minuscule | Livraison · Globe vibrant | Amplifier la conque ou suivre l’anneau |
| [Splatterhouse](cite.html#universe-splatterhouse) | Rick Taylor | Maison bicolore | Livraison · Bougie noire | Traverser le rouge ou choisir le froid |
| [Splice](cite.html#universe-splice) | Elsa Kast | Journal d’observation | Analyse · Photo oubliée | Retrouver l’album ou interroger l’accueil |
| [Spoof Movie](cite.html#universe-spoof-movie) | Cendar (Ashtray) | Cortège sur pause | Réparation · Bouton bloqué | Relancer les danseurs ou suivre la voiture |
| [Spy Fox](cite.html#universe-spy-fox) | Spy Fox | Poids du lait | Analyse · Bordereau secret | Peser le camion ou contacter le bureau |
| [Squirrel with a Gun](cite.html#universe-squirrel-with-a-gun) | Squirrel | Gland rival | Sécurisation · Cache ouverte | Secouer le chêne ou cacher le magot |
| [Stan Helsing](cite.html#universe-stan-helsing) | Stan Helsing | Minuit sucré | Livraison · Citrouille sonore | Animer l’arche ou réclamer des bonbons |
| [Stellar Dream — Safe Colony Mission](cite.html#universe-stellar-dream-safe-colony-mission) | Colony Captain | Planète jumelle | Livraison · Sonde orbitale | Ajuster la lunette ou comparer les horizons |
| [Stranger Things](cite.html#universe-stranger-things) | Eleven | Hawkins inversée | Balisage · Signal clignotant | Coder en lumière ou prévenir les cyclistes |
| [Sub Urban](cite.html#universe-sub-urban) | Sub Urban Avatar | Berceuse géante | Livraison · Ressort de boîte | Réduire la miniature ou régler la pendule |
| [Subverse — Safe Galactic Rebellion](cite.html#universe-subverse-safe-galactic-rebellion) | The Captain | Manœuvre rebelle | Réparation · Stabilisateur | Corriger bâbord ou compenser tribord |
| [Super Meat Boy](cite.html#universe-super-meat-boy) | Meat Boy | Pansement express | Livraison · Planche souple | Amortir les marches ou renforcer le balcon |
| [SUPERHOT](cite.html#universe-superhot) | Hotswitch Build | Pas de verre | Analyse · Éclat rouge | Tourner le prisme ou marquer une pause |
| [Sword Art Online](cite.html#universe-sword-art-online) | Kirito | Groupe perdu | Balisage · Marque de guilde | Attendre à l’auberge ou sonner le rassemblement |
| [System of a Down](cite.html#universe-system-of-a-down) | Serj Tankian | Banquet décalé | Réparation · Pupitre bancal | Recadrer le retour ou reprendre la marche |
| [Teen Titans](cite.html#universe-teen-titans) | Robin | Kayak en fuite | Sécurisation · Sangle nautique | Rentrer au garage ou signaler la tour |
| [Tenacious D](cite.html#universe-tenacious-d) | JB | Duel de pierre | Livraison · Éclat sacré | Défier le micro ou brancher le rappel |
| [The Amazing Patate Show](cite.html#universe-the-amazing-patate-show) | La Petite Patate | Patate cadrée | Analyse · Image blanche | Ajouter le chapeau ou zoomer sur scène |
| [The Backrooms — Kane Pixels](cite.html#universe-the-backrooms-kane-pixels) | A-Sync Researcher | Retour jaune | Balisage · Ruban A-Sync | Longer la lumière ou chercher les archives |
| [The Ball](cite.html#universe-the-ball) | Unnamed Archaeologist | Roulement antique | Livraison · Pivot antique | Redresser la pente ou lever la porte |
| [The Batman Who Laughs](cite.html#universe-the-batman-who-laughs) | Batman Who Laughs | Rire fêlé | Livraison · Lueur écarlate | Inspecter la cloche ou éclairer les flèches |
| [The Big Bang Theory](cite.html#universe-the-big-bang-theory) | Sheldon Cooper | Place constante | Analyse · Formule effacée | Recentrer la place ou observer les étoiles |
| [The Binding of Isaac: Rebirth](cite.html#universe-the-binding-of-isaac-rebirth) | Isaac | Sixième larme | Livraison · Dé humide | Chercher la clé ou compter les bougies |
| [The Brave Little Toaster](cite.html#universe-the-brave-little-toaster) | Toaster | Aimant contrarié | Livraison · Attache isolante | Relier les roues ou ouvrir la benne |
| [The Darkness](cite.html#universe-the-darkness) | Jackie Estacado | Quai sans ombre | Sécurisation · Éclairage défaillant | Monter à bord ou passer au rouge |
| [The Forest](cite.html#universe-the-forest) | Eric LeBlanc | Valise orange | Balisage · Fanion de survie | Baliser le refuge ou grimper au guet |
| [The Grudge](cite.html#universe-the-grudge) | Karen Davis | Portrait en moins | Livraison · Miroir fêlé | Regarder le bassin ou viser les combles |
| [The Horribly Slow Murderer](cite.html#universe-the-horribly-slow-murderer) | Jack Cucchiaio | Encore une cuillère | Sécurisation · Tiroir vibrant | Noyer le bruit ou fermer la marmite |
| [The Predator](cite.html#universe-the-predator) | Quinn McKenna | Charge inconnue | Livraison · Sangle blindée | Actionner le treuil ou arrimer la capsule |
| [The Smurfs](cite.html#universe-the-smurfs) | Papa Smurf | Festin bleu | Balisage · Fleur guide | Guider les cuisiniers ou appeler les cueilleurs |
| [The Surge](cite.html#universe-the-surge) | Warren | Bras rebelle | Réparation · Coupleur Lynx | Changer le module ou réviser le harnais |
| [The Texas Chain Saw Massacre](cite.html#universe-the-texas-chain-saw-massacre) | Sally Hardesty | Flash rural | Livraison · Ampoule du flash | Éclairer les cuves ou signaler la station |
| [The Truman Show](cite.html#universe-the-truman-show) | Truman Burbank | Étoile tombée | Analyse · Projecteur céleste | Vérifier la façade ou viser le large |
| [The Walking Dead — Telltale](cite.html#universe-the-walking-dead-telltale) | Lee Everett | Casquette bleue | Balisage · Ruban d’appel | Rejoindre la navette ou sonner le clocher |
| [The Weeknd](cite.html#universe-the-weeknd) | After Hours Avatar | Reflet écarlate | Livraison · Lettre néon | Dévier la roulette ou rallumer l’hôtel |
| [The Wild Thornberrys](cite.html#universe-the-wild-thornberrys) | Eliza Thornberry | Voix sauvages | Livraison · Capsule sonore | Observer en silence ou reporter les traces |
| [Them!](cite.html#universe-them) | Ben Peterson | Sol géant | Analyse · Aiguille sismique | Comparer le vert ou vérifier le cyan |
| [Tokyo Ghoul](cite.html#universe-tokyo-ghoul) | Ken Kaneki | Lecture nocturne | Sécurisation · Livre scellé | Retourner au café ou classer le volume |
| [Tom Clancy’s Splinter Cell](cite.html#universe-tom-clancy-s-splinter-cell) | Sam Fisher | Troisième rotor | Livraison · Rotor silencieux | Tester la liaison ou survoler la verrière |
| [Tommy Heavenly6](cite.html#universe-tommy-heavenly6) | Tommy Heavenly6 | Chapelle violette | Livraison · Bougie mauve | Illuminer l’oratoire ou colorer les rubans |
| [Torbahead](cite.html#universe-torbahead) | Torbahead Reel Persona | Bonjour tardif | Réparation · Aiguille du matin | Rejouer le matin ou recaler la reprise |
| [Toy Soldiers](cite.html#universe-toy-soldiers) | Tin Commander | Bataille de table | Livraison · Trappe miniature | Remonter le blindé ou dégager le dépôt |
| [Trololo](cite.html#universe-trololo) | Eduard Khil | Sourire en direct | Analyse · Bobine muette | Prévenir la régie ou saluer le public |
| [Turok](cite.html#universe-turok) | Tal’Set | Croc perdu | Balisage · Empreinte fossile | Guetter le rocher ou marquer le refuge |
| [Twisted Metal](cite.html#universe-twisted-metal) | Sweet Tooth | Tour de folie | Sécurisation · Borne renversée | Compter le saut ou revoir la tour |
| [Ultra Vomit](cite.html#universe-ultra-vomit) | Ultra Vomit Avatar | Métal forestier | Livraison · Prise sauvage | Tester la batterie ou interroger les spores |
| [Unreal](cite.html#universe-unreal) | Gina | Boucle de bouclier | Réparation · Vanne de retour | Dévier le flux ou purger le circuit |
| [Unreal Tournament](cite.html#universe-unreal-tournament) | Malcom | Égalité impossible | Analyse · Cadran bicolore | Relire le rouge ou vérifier le bleu |
| [Unreal Tournament 2004](cite.html#universe-unreal-tournament-2004) | Gorge | Sirène d’atelier | Livraison · Turbine murale | Arrêter le pont ou relancer le signal |
| [VelociPastor](cite.html#universe-velocipastor) | Doug Jones Pastor | Griffe sacrée | Livraison · Lanterne lacérée | Rendre la lanterne ou veiller aux bougies |
| [Vocaloid](cite.html#universe-vocaloid) | Hatsune Miku | Rubans virtuels | Livraison · Lentille turquoise | Projeter sur écran ou éclairer le clavier |
| [Wakfu](cite.html#universe-wakfu) | Yugo | Courge voyageuse | Balisage · Jalon de portail | Viser l’auberge ou rejoindre le verger |
| [Wallace & Gromit](cite.html#universe-wallace-gromit) | Wallace | Tartine automatique | Réparation · Levier à pain | Livrer Gromit ou reprendre les courses |
| [Warhammer 40,000: Space Marine](cite.html#universe-warhammer-40-000-space-marine) | Captain Demetrian Titus | Encens de forge | Sécurisation · Encensoir fendu | Bénir l’autel ou relancer les fours |
| [Within Temptation](cite.html#universe-within-temptation) | Symphonic Guardian | Hydre végétale | Livraison · Racine vibrante | Réveiller les ruines ou rejoindre le sous-bois |
| [Wolfenstein](cite.html#universe-wolfenstein) | B.J. Blazkowicz | Château noir | Réparation · Relais grillé | Rallumer la tour ou guider la charrette |
| [Woodruff](cite.html#universe-woodruff) | Woodruff | Tuyaux bavards | Livraison · Volant bavard | Actionner la pompe ou régler la transmission |
| [Worms](cite.html#universe-worms) | Boggy B | Vent de secours | Balisage · Fanion gonflable | Guider la caisse ou gonfler le canot |
| [Yu-Gi-Oh](cite.html#universe-yu-gi-oh) | Yugi Muto | Carte retournée | Analyse · Sceau du duel | Contrôler le podium ou relever le plateau |
| [Zak et Crysta](cite.html#universe-zak-et-crysta) | Crysta | Lueur de sève | Livraison · Goutte lumineuse | Nourrir la repousse ou éclairer le cœur |

#### Série précédente de quatre-vingt-neuf quartiers

Cette série avait porté la couverture à 250 quartiers et 289 missions. Elle comprend 34 récupérations avec livraison, 15 réparations, 15 analyses, 13 poses de balise et 12 sécurisations.

Dans 30 de ces enquêtes, commence par la vitrine avant d’intervenir sur place. Dans 30 autres, rends-toi d’abord sur le terrain. Les 29 dernières te permettent de choisir ta piste dès la lecture de l’indice exposé. Chaque choix t’engage sur un itinéraire de trois repères, soit 178 nouveaux parcours et 534 points de passage. La question de mémoire et le dénouement dépendent de la route empruntée.

À la fonderie de Fiorina, arrête l’air froid ou préchauffe les moules pour que le plomb reste liquide. Au studio de Téléchat, retrouve le temps d’antenne détourné par un générique diffusé deux fois. Dans les ruelles d’Ebisugaoka, choisis si tu veux entendre la voix de la personne qui t’écrit ou retrouver son adresse sur l’enveloppe.

| Quartier | Habitant | Enquête | Intervention | Choix de parcours |
|---|---|---|---|---|
| [28 Days Later](cite.html#universe-28-days-later) | Jim | Le veilleur du pont | Livraison · Lanterne de secours | Éclairer le cadran ou inspecter le bus |
| [Alien 3](cite.html#universe-alien-3) | Ellen Ripley A3 | Le plomb froid | Réparation · Axe de bascule | Fermer le tirage ou préchauffer les moules |
| [Alien Resurrection](cite.html#universe-alien-resurrection) | Ripley 8 | La neuvième cuve | Analyse · Lame de contrôle | Isoler le sas ou comparer les tissus |
| [Alien vs Predator](cite.html#universe-alien-vs-predator) | Alexa Woods | À chaque dégel | Livraison · Miroir de visée | Caler la porte ou déchiffrer le sceau |
| [Alien: Covenant](cite.html#universe-alien-covenant) | Daniels | Contre le vent | Balisage · Girouette de quarantaine | Contourner le bosquet ou passer sous la voûte |
| [Alien: Romulus](cite.html#universe-alien-romulus) | Rain Carradine | Une seconde de pesanteur | Sécurisation · Câble flottant | Rembobiner le câble ou bloquer la palette |
| [Altered Beast](cite.html#universe-altered-beast) | Beast Centurion | Deux voix dans l’urne | Livraison · Éclat d’ambre | Répartir les cendres ou réciter les noms |
| [Ash vs Evil Dead](cite.html#universe-ash-vs-evil-dead) | Ash Williams | Le plein de trop | Réparation · Compteur d’essence | Contester la note ou rendre les consignes |
| [Assassin's Creed](cite.html#universe-assassin-s-creed) | Ezio Auditore | Un fil sur les toits | Analyse · Ourlet de velours | Guetter le balcon ou suivre les pétales |
| [Asterix & Obelix](cite.html#universe-asterix-obelix) | Asterix | Le sanglier volant | Livraison · Support de broche | Forger un arceau ou servir à la découpe |
| [Attack on Titan](cite.html#universe-attack-on-titan) | Eren Yeager | La dernière nacelle | Sécurisation · Maillon ouvert | Tendre une toile ou déployer une ligne |
| [Avatar (Na'vi)](cite.html#universe-avatar-na-vi) | Jake Sully | Le nid sans chant | Balisage · Graine lumineuse | Ramener la couvée ou chercher un abri |
| [Banlieue 13](cite.html#universe-banlieue-13) | Leito | Le saut de trop | Réparation · Treuil bloqué | Ancrer le câble ou dévier le parcours |
| [Battle Royale](cite.html#universe-battle-royale) | Shuya Nanahara | Hors grille | Balisage · Repère de craie | Laisser un mot ou rassembler la classe |
| [Ben 10](cite.html#universe-ben-10) | Ben Tennyson | Onze empreintes | Livraison · Sonde verte | Inspecter les roues ou superposer les pistes |
| [Blade Runner](cite.html#universe-blade-runner) | Rick Deckard | Pluie artificielle | Analyse · Négatif mouillé | Interroger le pilote ou chercher la cabine |
| [Borderlands](cite.html#universe-borderlands) | Lilith | Butin éolien | Livraison · Rotor cabossé | Inverser le flux ou vider le puits |
| [Breaking Bad](cite.html#universe-breaking-bad) | Walter White | Blanc douteux | Sécurisation · Sac déchiré | Trier les uniformes ou pointer les retours |
| [Buffy the Vampire Slayer](cite.html#universe-buffy-the-vampire-slayer) | Buffy Summers | Prêt de minuit | Livraison · Bougie noire | Lire la légende ou vérifier les prêts |
| [Camera Cafe](cite.html#universe-camera-cafe) | Jean-Claude Convenant | Pause décomptée | Réparation · Monnayeur | Remonter la pendule ou réclamer les heures |
| [Charmed](cite.html#universe-charmed) | Prue Halliwell | Troisième reflet | Livraison · Prisme d’argent | Inverser le vers ou recueillir la larme |
| [Chicken Run](cite.html#universe-chicken-run) | Ginger | Vol de farine | Livraison · Traverse creuse | Charger les sacs ou étayer le tunnel |
| [Cloverfield](cite.html#universe-cloverfield) | Rob Hawkins | Image par image | Balisage · Flash de détresse | Guider en hauteur ou allumer les phares |
| [Croc](cite.html#universe-croc) | Croc | Pommes à flot | Réparation · Roue à aubes | Secouer les branches ou presser le reste |
| [Cthulhu](cite.html#universe-cthulhu) | Mythos Investigator | Le quatrième angle | Analyse · Équerre marine | Marcher au plafond ou relever la côte |
| [Cyberpunk](cite.html#universe-cyberpunk) | V | Service après-vente | Livraison · Puce de garantie | Exiger un échange ou consulter la clinique |
| [Dandadan](cite.html#universe-dandadan) | Momo Ayase | Cent à l’heure | Balisage · Ruban votif | Attendre au tunnel ou battre le rappel |
| [Evil Dead](cite.html#universe-evil-dead) | Ash Williams | Face B | Sécurisation · Verrou de cave | Lever le bras ou éjecter la bande |
| [Famille Pirate](cite.html#universe-famille-pirate) | Victor Mac Bernik | Prise du jour | Livraison · Crochet de coffre | Remonter les filets ou guetter les reflets |
| [Godzilla The Animated Series](cite.html#universe-godzilla-the-animated-series) | Nick Tatopoulos | Écho de baie | Réparation · Récepteur côtier | Trianguler le cri ou filtrer le retour |
| [Gremlins](cite.html#universe-gremlins) | Gizmo | Après la séance | Livraison · Veilleuse couverte | Fermer le cinéma ou soulever les branches |
| [Home Alone](cite.html#universe-home-alone) | Kevin McCallister | Personne à la maison ? | Livraison · Moteur miniature | Alléger les danseurs ou surveiller le fourgon |
| [Ice Age](cite.html#universe-ice-age) | Manny | Un gland de travers | Balisage · Fanion de migration | Longer la crête ou rejoindre les pins |
| [Inside Out](cite.html#universe-inside-out) | Joy | Le rire bleu | Analyse · Bille bicolore | Accepter le bleu ou rejouer la fête |
| [Jet Set Radio](cite.html#universe-jet-set-radio) | Beat - casque vert | Roulette muette | Réparation · Roulement peint | Prendre de l’élan ou sampler le rail |
| [John Wick](cite.html#universe-john-wick) | John Wick | Vestiaire treize | Sécurisation · Vestiaire ouvert | Observer les miroirs ou fouiller la banquette |
| [Joker New 52](cite.html#universe-joker-new-52) | Joker New 52 | Sourire de parade | Livraison · Masque chromé | Dévoiler la doublure ou éclairer les coulisses |
| [Kill Bill](cite.html#universe-kill-bill) | Beatrix Kiddo | Le coup manquant | Analyse · Canne fendue | Suivre la coupe ou lire les rides |
| [Killzone](cite.html#universe-killzone) | Sev | Dans la cendre | Balisage · Feu de repli | Baliser la rampe ou signaler la brèche |
| [La Casa de Papel](cite.html#universe-la-casa-de-papel) | The Professor | Faux raccord | Réparation · Guide papier | Régler la cadence ou retendre le rouleau |
| [La Cite de la Peur](cite.html#universe-la-cite-de-la-peur) | Odile Deray | Projection privée | Livraison · Bobine promotionnelle | Remonter la copie ou suivre la vedette |
| [Legacy of Kain](cite.html#universe-legacy-of-kain) | Kain | La mémoire du fer | Analyse · Faille temporelle | Rétablir la mesure ou sonder la pensée |
| [Les Visiteurs](cite.html#universe-les-visiteurs) | Godefroy de Montmirail | Hier à vêpres | Livraison · Torche du puits | Convoquer la cour ou rappeler l’intrus |
| [Lilo & Stitch](cite.html#universe-lilo-stitch) | Stitch | Photo de famille | Sécurisation · Planche fendue | Explorer le récif ou refaire le portrait |
| [LittleBigPlanet](cite.html#universe-littlebigplanet) | Sackboy | Du fil à retordre | Livraison · Bobine à ressort | Tisser au vent ou rapiécer le ballon |
| [M3GAN](cite.html#universe-m3gan) | Gemma | Câlin sous garantie | Analyse · Capteur tactile | Enregistrer un refus ou revoir les consignes |
| [Mad Max: Fury Road](cite.html#universe-mad-max-fury-road) | Max Rockatansky | Soif de poussière | Livraison · Étrier de citerne | Dégager le virage ou transvaser en route |
| [Men in Black](cite.html#universe-men-in-black) | Agent J | Correspondance orbitale | Balisage · Balise douanière | Réserver une capsule ou renvoyer à l’accueil |
| [Metal Gear Rising](cite.html#universe-metal-gear-rising) | Raiden | Fréquence porteuse | Réparation · Ventilateur blindé | Détourner le souffle ou couper le relais |
| [Mr. Bean](cite.html#universe-mr-bean) | Mr. Bean | La bonne copie | Livraison · Enveloppe verte | Retourner le sujet ou colorier la copie |
| [Oddworld](cite.html#universe-oddworld) | Abe - possession | Relève sans retour | Sécurisation · Courroie usée | Imiter la sirène ou siffler le départ |
| [Parasite Eve](cite.html#universe-parasite-eve) | Aya Brea | Fièvre de scène | Analyse · Touche brûlante | Fermer le rideau ou accorder les cordes |
| [Pirates of the Caribbean](cite.html#universe-pirates-of-the-caribbean) | Jack Sparrow | Au gré du désir | Livraison · Roue de cabestan | Lever l’ancre ou consulter le registre |
| [Predator 2](cite.html#universe-predator-2) | Mike Harrigan | Chaleur résiduelle | Balisage · Borne thermique | Éteindre le froid ou éclairer le quai |
| [Prey](cite.html#universe-prey) | Naru | À rebours des traces | Livraison · Pointe de silex | Lever les yeux ou avertir le camp |
| [Psycho-Pass](cite.html#universe-psycho-pass) | Akane Tsunemori | Teinte témoin | Analyse · Relevé de stress | Comparer les drones ou afficher la silhouette |
| [REC](cite.html#universe-rec) | Angela Vidal | Dernière prise | Livraison · Torche vidéo | Éclairer les secours ou frapper au seuil |
| [RoboCop](cite.html#universe-robocop) | Alex Murphy / RoboCop | Arrêt d’urgence | Réparation · Frein magnétique | Lester le chariot ou consigner le four |
| [Roger Rabbit](cite.html#universe-roger-rabbit) | Roger Rabbit | Lapin transparent | Livraison · Verre déformant | Redessiner la porte ou repeindre les pointes |
| [SCP Foundation](cite.html#universe-scp-foundation) | MTF Epsilon-11 Operative | Douze bis | Sécurisation · Joint de cellule | Fermer le bloc ou compter les accès |
| [Secret of Monkey Island](cite.html#universe-secret-of-monkey-island) | Guybrush Threepwood | Tarif volaille | Livraison · Anneau de cordage | Louer le canot ou attendre la marée |
| [Shaun of the Dead](cite.html#universe-shaun-of-the-dead) | Shaun | Un dernier détour | Balisage · Pancarte de rendez-vous | Rejoindre le comptoir ou acheter des glaces |
| [Silent Hill f](cite.html#universe-silent-hill-f) | Hinako Shimizu | Encre de lys | Analyse · Lettre fleurie | Faire tinter la cloche ou retourner le courrier |
| [Small Soldiers](cite.html#universe-small-soldiers) | Archer | Évasion en vitrine | Livraison · Hélice miniature | Embarquer en train ou couvrir les pas |
| [Soul Calibur](cite.html#universe-soul-calibur) | Nightmare | La faim du trône | Sécurisation · Fragment affamé | Fondre les chaînes ou sceller le siège |
| [Squid Game](cite.html#universe-squid-game) | Seong Gi-hun | Une respiration | Balisage · Trait de craie | Compter les départs ou viser la façade |
| [Starship Troopers](cite.html#universe-starship-troopers) | Johnny Rico | Extraction à pied | Livraison · Feu de détresse | Rappeler la navette ou gagner le plateau |
| [Steins;Gate](cite.html#universe-steins-gate) | Rintaro Okabe | Banane témoin | Réparation · Minuteur décalé | Comparer les fruits ou mesurer les ondes |
| [Streets of Rage](cite.html#universe-streets-of-rage) | Axel Stone | Poing de marée | Sécurisation · Chaîne du ponton | Questionner le patron ou suivre le fil |
| [Team Fortress 2](cite.html#universe-team-fortress-2) | Scout | Vent contraire | Livraison · Rotor peint | Rabattre vers RED ou glisser un faux |
| [Tekken](cite.html#universe-tekken) | Yoshimitsu | L’empreinte vide | Analyse · Dalle brisée | Rejouer la parade ou tester la feinte |
| [Téléchat](cite.html#universe-t-l-chat) | Groucha | La minute disparue | Réparation · Prise du générique | Avancer la météo ou couper la reprise |
| [Terminator](cite.html#universe-terminator) | Sarah Connor | Sans chaleur | Balisage · Balise froide | Descendre au refuge ou longer la carcasse |
| [The Conjuring](cite.html#universe-the-conjuring) | Lorraine Warren | Trois coups sourds | Livraison · Lampe témoin | Écouter les parasites ou guetter les branches |
| [The Dark Knight](cite.html#universe-the-dark-knight) | Batman | Sous la corniche | Livraison · Ancrage mobile | Hisser la nacelle ou tendre une ligne |
| [The Last of Us](cite.html#universe-the-last-of-us) | Ellie | Dessin de craie | Sécurisation · Brèche du grillage | Inspecter les sièges ou lire le tableau |
| [The Mummy](cite.html#universe-the-mummy) | Rick O Connell | Midi sous terre | Livraison · Disque solaire | Comparer les relevés ou suivre l’ombre |
| [The Ring](cite.html#universe-the-ring) | Rachel Keller | Sept anneaux | Analyse · Écorce gravée | Comparer la charpente ou retrouver la caméra |
| [The Thing](cite.html#universe-the-thing) | R.J. MacReady | Froid témoin | Sécurisation · Glacière ouverte | Compter les hommes ou sceller les vivres |
| [Tintin](cite.html#universe-tintin) | Tintin | Le filigrane | Livraison · Feuillet translucide | Lire au soleil ou comparer les portraits |
| [Titanfall 2](cite.html#universe-titanfall-2) | Jack Cooper | Maison mobile | Réparation · Vérin de presse | Bloquer la façade ou réorienter le quai |
| [Tremors](cite.html#universe-tremors) | Valentine McKee | Silence en ville | Balisage · Leurre vibrant | Grimper à la tour ou longer les toits |
| [Uzumaki](cite.html#universe-uzumaki) | Kirie Goshima | Le tour de trop | Analyse · Reflet tordu | Compter les remous ou suivre le faisceau |
| [Voyage de Chihiro](cite.html#universe-voyage-de-chihiro) | Chihiro | Un bain de boue | Livraison · Roue des bains | Chauffer la cuve ou rincer à grande eau |
| [War of the Worlds](cite.html#universe-war-of-the-worlds) | Ray Ferrier | Dernier bac | Réparation · Feu de quai | Guider le pilote ou rassembler les familles |
| [Yakuza](cite.html#universe-yakuza) | Kazuma Kiryu | Séance de quartier | Livraison · Billet froissé | Interroger le karaoké ou réserver un siège |
| [Zero Escape: The Nonary Games](cite.html#universe-zero-escape-the-nonary-games) | Junpei Tenmyouji | Neuf à bord | Analyse · Cadran à neuf dents | Relire le registre ou compter les gilets |
| [Zombies Ate My Neighbors](cite.html#universe-zombies-ate-my-neighbors) | Zeke | Voisinage humide | Réparation · Tuyau percé | Pomper la piscine ou flotter au secours |
| [Buckethead](cite.html#universe-buckethead) | Buckethead Persona | Manège nocturne | Livraison · Ampoule masquée | Braquer les spots ou faire tourner la roue |

#### Trente-six demandes de terrain

Ces contrats ajoutent 72 trajets à trois repères, soit 216 points de passage. Les habitants proposent 13 récupérations avec livraison, 7 réparations, 6 poses de balise, 5 analyses et 5 sécurisations. Les points de mission sont placés sur les voies praticables du quartier, à proximité des décors indiqués. Approche-toi de la balise pour intervenir.

Selon la demande, commence par examiner la vitrine ou par rejoindre le premier objet sur le terrain. Dans douze dossiers, l’indice exposé te permet de choisir ton itinéraire avant même ta première intervention. Les deux itinéraires d’une enquête empruntent six repères distincts. La question de mémoire et la réponse du témoin dépendent du chemin parcouru.

À Falwell, récupère la bobine et décide où projeter la fin retrouvée. Au Bar des Oiseaux, stabilise le guéridon avant de chercher les deux places demandées. Sur le pont du Volkov, choisis si le feu de secours servira au canot ou à la passerelle. Les réponses décrivent les conséquences de tes choix. Les contrats conservent leurs objets de mission et leur progression, sans remplacer les bâtiments du quartier.

| Quartier | Habitant | Enquête | Intervention | Choix de parcours |
|---|---|---|---|---|
| [Elvira](cite.html#universe-elvira) | Elvira | La seconde fin | Livraison · Bobine sans étiquette | Projeter sur le grand écran ou projeter vers le miroir |
| [Evolution](cite.html#universe-evolution) | Ira Kane | La seconde ombre | Balisage · Témoin de profondeur | Suivre la faille du météore ou chercher le reflet dans la géode |
| [Evolution: The Animated Series](cite.html#universe-evolution-the-animated-series) | Ira Kane Animated | Le quart fantôme | Réparation · Antenne du guet | Vérifier le registre ou comparer les reflets de la cuve |
| [House of 1000 Corpses](cite.html#universe-house-of-1000-corpses) | Baby Firefly | Un tour de trop | Sécurisation · Automate en roue libre | Remonter au manège ou revoir la bande du stand |
| [How to Make a Monster](cite.html#universe-how-to-make-a-monster) | Sol | Une image en avance | Analyse · Clap de référence | Recaler la capture de face ou comparer les retours du moniteur |
| [Kazaam](cite.html#universe-kazaam) | Kazaam | Le vœu en suspens | Livraison · Voyant du troisième vœu | Éclairer la balustrade ou rendre le voyant à l’ampli |
| [Killer Tomatoes from Outer Space](cite.html#universe-killer-tomatoes-from-outer-space) | Wilbur Finletter | Le vent tourne | Réparation · Extracteur bloqué | Suivre le papier vers la serre ou vérifier les cagettes |
| [Kung Pow](cite.html#universe-kung-pow) | The Chosen One | Le troisième écho | Livraison · Peau du tambour | Étendre la peau près du gong ou accorder le tambour au dojo |
| [Les Chevaliers du Fiel](cite.html#universe-les-chevaliers-du-fiel) | Agent Municipal | Le sens des travaux | Balisage · Panneau de déviation | Guider le fourgon au barrage ou faire valider le détour au bureau |
| [Minions](cite.html#universe-minions) | Kevin | Givre au plafond | Livraison · Collier de dégivrage | Protéger la bouche du lanceur ou isoler le coude des conduites |
| [Nicolas et Pimprenelle](cite.html#universe-nicolas-et-pimprenelle) | Nicolas | Les minutes dorées | Réparation · Cloche du soir | Guetter le croissant au balcon ou suivre la poussière d’or |
| [Noelle Perna](cite.html#universe-noelle-perna) | Mado la Nicoise | Deux cafés à l’ombre | Sécurisation · Guéridon sous les volets | Ouvrir la terrasse du bar ou placer deux sièges près de l’estrade |
| [Nyan Cat](cite.html#universe-nyan-cat) | Nyan Cat | Entre bleu et violet | Livraison · Prisme indigo | Refermer la traîne colorée ou éclairer les marches de la comète |
| [Onechanbara](cite.html#universe-onechanbara) | Aya | Trois marches de nuit | Balisage · Flèche de sortie | Ouvrir la sortie de rue ou baliser les marches du quai |
| [Pee-wee](cite.html#universe-pee-wee) | Pee-wee Herman | Une sonnette pour deux | Livraison · Sonnette à ressort | Remonter la sonnette sur le vélo ou essayer les roues de rechange |
| [Re-Animator](cite.html#universe-re-animator) | Herbert West | Le patient de minuit | Analyse · Horloge de garde | Comparer l’heure au moniteur ou vérifier le bureau de nuit |
| [Repo! The Genetic Opera](cite.html#universe-repo-the-genetic-opera) | Shilo Wallace | La loge interdite | Livraison · Invitation sans nom | Remettre le billet aux loges ou laisser le billet au grand orgue |
| [Rocky Horror Picture Show](cite.html#universe-rocky-horror-picture-show) | Frank-N-Furter | La minute à rebours | Réparation · Pendule de palier | Écouter le gramophone ou synchroniser le moniteur |
| [Samantha Oups!](cite.html#universe-samantha-oups) | Samantha | Thé ou télé | Analyse · Carnet des rendez-vous | Mettre les tasses sur la table ou lire la page dans la glace |
| [Seaman](cite.html#universe-seaman) | Seaman | Les mots dans les bulles | Réparation · Grille du filtre | Écouter contre la vitre ou éteindre le retour de la radio |
| [Sinister](cite.html#universe-sinister) | Ellison Oswalt | Le grenier en plein jour | Sécurisation · Boîtier de pellicule | Contrôler le projecteur ou inspecter la malle |
| [Siren Head](cite.html#universe-siren-head) | Siren Head | La voix du nord | Analyse · Pavillon du sentier | Comparer l’écho depuis la vigie ou écouter la cabane radio |
| [Spawn](cite.html#universe-spawn) | Spawn | Un toit avant l’aube | Livraison · Veilleuse rouge | Éclairer le seuil de l’église ou guider le groupe au sous-sol |
| [Superhero Movie](cite.html#universe-superhero-movie) | Rick Riker / Dragonfly | Vol stationnaire | Réparation · Capteur de vent | Comparer les relevés de la presse ou vérifier le courant au château d’eau |
| [Tanya the Evil](cite.html#universe-tanya-the-evil) | Tanya Degurechaff | Le plafond du Rhin | Balisage · Jalon de brume | Indiquer la route au dirigeable ou faire corriger le bulletin météo |
| [Terrifier](cite.html#universe-terrifier) | Sienna Shaw | Fausses sorties | Livraison · Éclat de miroir | Comparer les glaces du palais ou restaurer le panneau des fanions |
| [The Collector](cite.html#universe-the-collector) | Arkin | Le poids du silence | Sécurisation · Marche disjointe | Examiner le coffret du bas ou suivre le tic-tac vers les livres |
| [The Creator](cite.html#universe-the-creator) | Joshua Taylor | Le tour de l’eau | Livraison · Aube de rechange | Rétablir le débit des cultures ou remonter la petite roue des pilotis |
| [The Expendables](cite.html#universe-the-expendables) | Barney Ross | La dernière navette | Réparation · Radio du port | Regrouper les pilotes à la tour ou rappeler l’équipe au ponton |
| [The Purge](cite.html#universe-the-purge) | James Sandin | Une lumière pour le voisin | Balisage · Témoin de veille | Montrer le signal à la fenêtre ou vérifier la réponse du pavillon |
| [The Silence of the Lambs](cite.html#universe-the-silence-of-the-lambs) | Clarice Starling | Une visite sans date | Analyse · Copie du registre | Classer la page aux archives ou confirmer la visite au parloir |
| [Toxic Avenger](cite.html#universe-toxic-avenger) | Toxie | Les reflets de Tromaville | Sécurisation · Barrage flottant | Vérifier le déversoir ou suivre les caisses jusqu’à l’usine |
| [Universal Soldier](cite.html#universe-universal-soldier) | Luc Deveraux | Une halte de plus | Livraison · Joint isotherme | Rendre le compartiment étanche ou isoler le réservoir du froid |
| [Virus](cite.html#universe-virus) | Kit Foster | Feu de quart | Livraison · Feu de secours | Éclairer le canot de sauvetage ou éclairer la passerelle vitrée |
| [Wrong Turn](cite.html#universe-wrong-turn) | Jessie Burlingame | La fourche invisible | Balisage · Ruban de randonnée | Monter à la vigie des bois ou retrouver l’abri des forestiers |
| [Zombi](cite.html#universe-zombi) | Peter West | La veille de Matul | Livraison · Lanterne marine | Hisser la lumière sur le canot ou éclairer le toit de la mission |

#### Vingt-cinq enquêtes à deux itinéraires

Les 25 contrats de cette série ajoutent 50 trajets. Chaque enquête associe un habitant recruté à une pièce de sa vitrine. Lis son indice et récupère un objet de terrain. Après le choix du parcours, franchis les trois repères, livre l’objet et réponds à la question sur ton trajet. Retourne ensuite voir l’habitant puis dépose le rapport à l’ancre. La pièce de collection reste dans sa vitrine. Les balises se trouvent sur les points de passage praticables les plus proches parmi les emplacements réservés, parfois à distance du décor.

| Quartier | Habitant | Enquête | Objet transporté | Choix de parcours |
|---|---|---|---|---|
| [Another](cite.html#universe-another) | Mei Misaki | L’appel de trop | Registre de présence | Comparer les touches du piano ou recompter les sièges |
| [Chappie](cite.html#universe-chappie) | Chappie | Une main de secours | Axe d’essai | Essayer le pivot sous la presse ou rapporter le pivot au rail |
| [Commando](cite.html#universe-commando) | John Matrix | Le bassin tari | Clef de fontaine | Rétablir la fontaine du kiosque ou ouvrir l’arrivée de la villa |
| [Defiance](cite.html#universe-defiance) | Joshua Nolan | Une rue sur batterie | Bobine du relais | Rallumer la clinique ou réveiller la tour |
| [Digimon Celestial Rift](cite.html#universe-digimon-celestial-rift) | Angewomon | Le pétale en retard | Graine de lumière | Rendre la graine au calice ou confier la graine à l’arche |
| [Dynamite Duke](cite.html#universe-dynamite-duke) | Duke | Service de nuit | Galet du convoyeur | Ramener les caisses au hangar ou rétablir les feux du quai |
| [Early Edition](cite.html#universe-early-edition) | Gary Hobson | La brève de demain | Épreuve du journal | Prévenir les habitués du bar ou appeler la gare depuis la cabine |
| [Fantomas](cite.html#universe-fantomas) | Commissaire Juve | Un toit pour deux | Filtre du scanner | Vérifier le reflet de la verrière ou isoler le signal de la parabole |
| [Ghosts of Mars](cite.html#universe-ghosts-of-mars) | Melanie Ballard | La dernière benne | Plaquette de convoi | Identifier le convoi au dépôt ou suivre la poussière vers la pompe |
| [Hazbin Hotel](cite.html#universe-hazbin-hotel) | Charlie Morningstar | Une nuit sans numéro | Étiquette de chambre | Ajouter la chambre au registre ou retrouver l’étage par l’ascenseur |
| [Heart Eyes](cite.html#universe-heart-eyes) | Ally McCabe | Double séance | Cache de projection | Comparer les néons du café ou recadrer le faisceau du projecteur |
| [Heavy Metal 2000](cite.html#universe-heavy-metal-2000) | Julie | Le poids d’Eden | Goupille du treuil | Ramener le crochet au treuil ou dégager la soute |
| [Hell House LLC](cite.html#universe-hell-house-llc) | Alex Taylor | La porte dans le film | Amorce de bobine | Chercher la sortie au bout du couloir ou superposer le cliché au plan |
| [Iron Sky](cite.html#universe-iron-sky) | Renate Richter | Numéro hors orbite | Batterie de secours | Rappeler depuis la parabole ou régler la balise sur l’heure locale |
| [Last Action Hero](cite.html#universe-last-action-hero) | Jack Slater | La place hors champ | Talon de billet | Échanger le talon au guichet ou rendre la place à l’écran |
| [Les Tuche](cite.html#universe-les-tuche) | Jeff Tuche | La finale de Bouzolles | Ballon dégonflé | Rejouer le penalty ou réunir les équipes à la friterie |
| [Police Squad](cite.html#universe-police-squad) | Frank Drebin | Le tampon témoin | Tampon officiel | Rectifier le registre des pièces ou présenter le tampon au témoin |
| [Richard au pays des livres magiques](cite.html#universe-richard-au-pays-des-livres-magiques) | Richard Tyler | Le livre sans fin | Plume des voyages | Écrire une fin en mer ou confier la page au merveilleux |
| [Rocky](cite.html#universe-rocky) | Rocky Balboa | Encore une reprise | Battant de la cloche | Donner le signal sur le ring ou rendre le signal au coin bleu |
| [Rubber](cite.html#universe-rubber) | Robert Tire | La piste en boucle | Empreinte de gomme | Suivre la boucle des pompes ou chercher la trace devant le motel |
| [Sharknado](cite.html#universe-sharknado) | Fin Shepard | Balise dans la houle | Bouée de ponton | Signaler le chenal au bateau ou renseigner le poste de secours |
| [Skyline](cite.html#universe-skyline) | Jarrod | L’autre ciel | Filtre ambré | Protéger les fenêtres de la villa ou guider le bateau hors du reflet |
| [Spy Kids](cite.html#universe-spy-kids) | Carmen Cortez | Deux boutons rouges | Cadran miniature | Régler la plongée du sous-marin ou préparer le départ de la fusée |
| [The Da Vinci Code](cite.html#universe-the-da-vinci-code) | Robert Langdon | La lettre sous le cadre | Rosace de papier | Lire le cadre de la galerie ou compléter l’inventaire au bureau |
| [Zorro](cite.html#universe-zorro) | Diego de la Vega | L’heure du puits | Cordon de la cloche | Avertir les écuries ou rétablir le cordon du puits |

#### Quinze enquêtes précédentes

Chacune des 15 enquêtes propose une décision et deux trajets de trois repères, soit 30 itinéraires. Dix enquêtes comprennent un objet à transporter. Les repères utilisent les positions réservées aux déplacements dans la Cité. Pour distinguer un repère de trajet du décor à proximité, suis le nom indiqué dans la transmission.

| Quartier | Résident | Contrat | Première piste |
|---|---|---|---|
| [Cowboy Bebop](cite.html#universe-cowboy-bebop) | Jet Black | La prime en face B | Je refuse de payer trois fois pour un solo de huit mesures. Retrouve la première pièce. |
| [Death Note](cite.html#universe-death-note) | L Lawliet | Le poids d’un morceau de sucre | Avant de chercher un nom sur la feuille, vérifiez comment elle est arrivée ici. |
| [Digimon](cite.html#universe-digimon) | Izzy & Tentomon | Un appel à trois sonneries | Écoute jusqu’au bout. Tentomon a reconnu un bruit de l’autre côté du pont. |
| [Dino Crisis](cite.html#universe-dino-crisis) | Regina | Trois doigts dans le béton | Il me faut un passage où faire sortir les blessés sur une civière. |
| [Discworld](cite.html#universe-discworld) | Sam Vimes | Le péage à la patte | Retrouvez-moi les autres passagers avant que le péager ne leur fasse payer le retour. |
| [Ecco the Dolphin](cite.html#universe-ecco-the-dolphin) | Ecco | La baie à deux voix | Ecco trace un cercle autour de toi. À chaque tour, deux notes courtes remontent des profondeurs. |
| [Exit 8](cite.html#universe-exit-8) | Lost Commuter | Le carreau de trop | J’ai fait demi-tour à la flèche verte. Je suis revenu du même côté du panneau. |
| [Freddi Fish](cite.html#universe-freddi-fish) | Freddi Fish | Une adresse à marée basse | Aide-moi à retrouver l’expéditeur avant que Luther mange tous les biscuits. |
| [Frieren: Beyond Journeys End](cite.html#universe-frieren-beyond-journeys-end) | Frieren | La saison d’une visite | Je connais ce détour. Il y avait une petite maison ici, il y a quatre-vingts ans. |
| [Fullmetal Alchemist](cite.html#universe-fullmetal-alchemist) | Alphonse Elric | Ce qui manque au cercle | Trouve d’où venait ce pavé. Les maçons ont laissé deux reçus pour une seule livraison. |
| [Ghost in the Shell](cite.html#universe-ghost-in-the-shell) | Togusa | L’ombre de la vedette | J’ai besoin d’un témoin qui ne dépende pas du réseau du port. |
| [H2G2](cite.html#universe-h2g2) | Arthur Dent | Correspondance pour le thé | Je voulais du thé en cabine. Le vaisseau m’a attribué un siège côté hublot. |
| [Les Visiteurs du Futur](cite.html#universe-les-visiteurs-du-futur) | Raph | Le dernier métro d’hier | Mon ticket est encore valable hier. C’est normal, ça ? |
| [Pingu](cite.html#universe-pingu) | Pingu | La luge qui écrivait | Pingu brandit deux enveloppes et désigne un patin de travers. |
| [Zootopia](cite.html#universe-zootopia) | Judy Hopps | À hauteur de souris | À ma hauteur, tout paraît normal. Essaie d’écouter au ras du sol. |

#### Les vingt-quatre contrats précédents

| Quartier | Résident | Contrat | Première piste |
|---|---|---|---|
| [BioShock](cite.html#universe-bioshock) | Brigid Tenenbaum | Du sel sur les ordonnances | Découvre où l’océan entre avant de déplacer les patients. |
| [Deadman Wonderland](cite.html#universe-deadman-wonderland) | Ganta Igarashi | Le tour de trop | Vérifie si les derniers ont eu leur part. |
| [Deponia](cite.html#universe-deponia) | Goal | Café en altitude | Il me reste une tasse et trois boulons. Fais vite. |
| [Dungeon Meshi](cite.html#universe-dungeon-meshi) | Senshi | Une part pour le retour | Marque le passage avant que la soupe épaississe. |
| [Elfen Lied](cite.html#universe-elfen-lied) | Kouta | Une mesure entre deux vagues | Trouve un rythme qui traverse le bruit des vagues. |
| [Flashback](cite.html#universe-flashback) | Conrad B. Hart | Le souvenir à rebours | Retrouve une preuve que je peux vérifier sur place. |
| [Gantz](cite.html#universe-gantz) | Masaru Kato | La place vide | Assure-toi qu’on ne laisse personne derrière. |
| [Ghostbusters](cite.html#universe-ghostbusters) | Egon Spengler | Le fantôme de la plomberie | Vérifie si notre pensionnaire sait traverser les tuyaux. |
| [Goat Simulator](cite.html#universe-goat-simulator) | Pilgor | Atterrissage à la ferme | Bêêê ! Une empreinte de sabot pointe vers le clocher. |
| [Gunnm](cite.html#universe-gunnm) | Gally | Le tour fantôme | Cherche ce qui tourne encore sous les stands. |
| [Inuyashiki](cite.html#universe-inuyashiki) | Ichiro Inuyashiki | Une fenêtre reste allumée | Aide-moi à distinguer un appel d’un reflet. |
| [Invincible](cite.html#universe-invincible) | Atom Eve | Le poids du ciel | Repère où la charge se reporte sur le toit. |
| [Kaamelott](cite.html#universe-kaamelott) | Arthur Pendragon | La séance des absents | Éclaircissez ça avant que je convoque les absents pour leur demander où ils étaient. |
| [Magicka](cite.html#universe-magicka) | Blue Wizard | Chaud devant, glace derrière | Trouve une sortie pour l’eau avant le prochain sort. |
| [Murder Drones](cite.html#universe-murder-drones) | Uzi Doorman | Le sas éternue | Trouve qui insiste pour entrer à moins quarante. |
| [Noob](cite.html#universe-noob) | Sparadrap | Une guilde pour le prix de deux | J’ai accepté les deux invitations. Comment je fais maintenant ? |
| [Palworld](cite.html#universe-palworld) | Lamball | Le vent de travers | Lamball s’accroche à une aile de toile trempée. |
| [Rayman](cite.html#universe-rayman) | Globox | Le refrain des feuilles | Retrouve la mesure avant que tout s’endorme. |
| [Sam & Max](cite.html#universe-sam-max) | Sam | Un appel sur quatre roues | Retrouve qui a commandé une voiture de patrouille pour notre bureau. |
| [Spy x Family](cite.html#universe-spy-x-family) | Loid Forger | Une minute de récréation | Synchronise le retour en classe sans désigner de fautif. |
| [Spyro](cite.html#universe-spyro) | Spyro | Un soleil de poche | Cherche un rayon qui dure plus longtemps qu’un battement d’ailes. |
| [Sword Art Online: Gun Gale Online](cite.html#universe-sword-art-online-gun-gale-online) | Sinon | La silhouette fixe | Vérifie ce que le mirage fait au classement. |
| [Tail Concerto](cite.html#universe-tail-concerto) | Waffle Ryebread | Le quai qui monte | Vérifie ce qui soulève le ponton sans effrayer les passagers. |
| [Tomba](cite.html#universe-tomba) | Charles | Le courrier des spores | Retrouve un signe que je puisse lire même en plein nuage. |

### 159 nouvelles épreuves

Dans chaque quartier, rejoins le premier repère à pied et interagis avec lui. La deuxième étape ouvre une salle. Après avoir validé ta sortie, rends-toi au troisième repère. Choisis un univers pour consulter son plan dans l’atlas.

#### Des modules de Hadley’s Hope aux ateliers du Survivaure

| Univers | Épreuve | Départ | Intérieur | Arrivée |
|---|---|---|---|---|
| [Aliens](cite.html#universe-aliens) | Le dernier transpondeur | Retrouver la balise du mineur | Dévier l’appel de détresse · [Barricades du poste Delta](interieurs.html?world=Aliens) | Guider le rover de relève |
| [Aliens vs Predator: Requiem](cite.html#universe-aliens-vs-predator-requiem) | Une impulsion à Gunnison | Prendre le câble du moniteur | Relancer le poste de veille · [Bloc de stase](interieurs.html?world=Aliens%20vs%20Predator%3A%20Requiem) | Signaler le pouls aux urgences |
| [Crash Bandicoot](cite.html#universe-crash-bandicoot) | Le verger englouti | Jauger le trop-plein | Dégager la rigole sous les caisses · [Le monte-charge aux mangues](interieurs.html?world=Crash%20Bandicoot) | Vérifier la terre du verger |
| [Deadman Wonderland](cite.html#universe-deadman-wonderland) | Le dossard du condamné | Comparer deux billets jumeaux | Retrouver le numéro d’écrou · [Fosse des condamnés](interieurs.html?world=Deadman%20Wonderland) | Corriger la liste des coureurs |
| [Death Note](cite.html#universe-death-note) | L’heure du huis clos | Noter l’heure du feu rouge | Vérifier le verrou intérieur · [Inventaire sous scellés](interieurs.html?world=Death%20Note) | Reconstituer la seconde entrée |
| [Deponia](cite.html#universe-deponia) | Des roues pour Kuvaq | Dénicher deux pneus assortis | Monter le chariot de tri · [Compacteur à pédales](interieurs.html?world=Deponia) | Tester la pente du tas |
| [Digimon](cite.html#universe-digimon) | Le fruit hors réseau | Lire le motif de la pomme | Récupérer le fichier du verger · [Serre numérique](interieurs.html?world=Digimon) | Saisir le code des pépins |
| [Discworld](cite.html#universe-discworld) | Le rideau de l’Invisible | Emprunter une pièce inachevée | Retrouver le dernier acte · [Loges à contrepoids](interieurs.html?world=Discworld) | Rendre le texte au mage |
| [Doom](cite.html#universe-doom) | Le verrou du four 03 | Relever le témoin de chauffe | Restaurer le courant du sas · [Batteries du gouffre](interieurs.html?world=Doom) | Verrouiller la porte est |
| [Doom Sweeper — Safe Apocalypse](cite.html#universe-doom-sweeper-safe-apocalypse) | La crevaison du convoi | Choisir une jante intacte | Demander un cric par radio · [Antenne du bivouac](interieurs.html?world=Doom%20Sweeper%20%E2%80%94%20Safe%20Apocalypse) | Remplacer la roue du bus |
| [Dungeon Meshi](cite.html#universe-dungeon-meshi) | La tourte des profondeurs | Sélectionner les chapeaux dorés | Cuire la tourte du donjon · [Cuisine des profondeurs](interieurs.html?world=Dungeon%20Meshi) | Glisser la tourte au panier |
| [Ecco the Dolphin](cite.html#universe-ecco-the-dolphin) | L’herbier sans courant | Suivre les brins immobiles | Rouvrir le tunnel de corail · [Patinoire des récifs](interieurs.html?world=Ecco%20the%20Dolphin) | Observer le retour des bulles |
| [Elfen Lied](cite.html#universe-elfen-lied) | L’eau derrière le verre | Repérer le reflux de mer | Isoler la vitre fêlée · [Défenses sous verre](interieurs.html?world=Elfen%20Lied) | Refermer la chambre étanche |
| [Exit 8](cite.html#universe-exit-8) | L’ascenseur sans palier | Noter la canette à l’envers | Chercher le bouton manquant · [Interphone du huitième](interieurs.html?world=Exit%208) | Compter les marches à rebours |
| [Final Fantasy VIII](cite.html#universe-final-fantasy-viii) | Le manuel des SeeD | Noter la cote au tableau | Retrouver le manuel de terrain · [Les rayons suspendus](interieurs.html?world=Final%20Fantasy%20VIII) | Rejoindre la promotion |
| [Final Fantasy XIII](cite.html#universe-final-fantasy-xiii) | Suspendus à un fil | Mesurer le mou du câble | Rétablir la tension du pont · [Passerelle de givre](interieurs.html?world=Final%20Fantasy%20XIII) | Bloquer le treuil de rive |
| [Final Fantasy XV](cite.html#universe-final-fantasy-xv) | La garde d’Insomnia | Compter les éclats du rempart | Retrouver la lampe de garde · [Loggia des régisseurs](interieurs.html?world=Final%20Fantasy%20XV) | Signaler le passage libre |
| [Flashback](cite.html#universe-flashback) | Une issue sur Titan | Récupérer la sonde de test | Réactiver le pilote automatique · [Module amnésique](interieurs.html?world=Flashback) | Transmettre le cap de sortie |
| [Freddi Fish](cite.html#universe-freddi-fish) | Le trésor qui pousse | Suivre les graines à la dérive | Retrouver le sachet de varech · [Écrin de nacre](interieurs.html?world=Freddi%20Fish) | Ressemer le carré de Mamie |
| [Frieren: Beyond Journeys End](cite.html#universe-frieren-beyond-journeys-end) | Des violettes en hiver | Déchiffrer le dicton gravé | Chercher le sort de floraison · [Herbier du grenier](interieurs.html?world=Frieren%3A%20Beyond%20Journeys%20End) | Faire refleurir le parterre |
| [Fullmetal Alchemist](cite.html#universe-fullmetal-alchemist) | L’ordre en double | Noter l’indicatif de Central | Retrouver l’ordre original · [Greffe des transmutations](interieurs.html?world=Fullmetal%20Alchemist) | Annuler le faux départ |
| [Futurama](cite.html#universe-futurama) | Poste pneumatique | Lire la pression à l’est | Détourner le courrier urgent · [Bagagerie orbitale](interieurs.html?world=Futurama) | Vérifier la bifurcation |
| [Gantz](cite.html#universe-gantz) | Le compte de la sphère | Lire le numéro de charge | Vérifier le total des points · [La chambre sans reflet](interieurs.html?world=Gantz) | Afficher le score corrigé |
| [Ghostbusters](cite.html#universe-ghostbusters) | Sous les deux flèches | Mesurer le flux à l’ouest | Stabiliser le seuil du temple · [Paratonnerres du temple](interieurs.html?world=Ghostbusters) | Confirmer la chute à l’est |
| [Goat Simulator](cite.html#universe-goat-simulator) | Foin en libre-service | Choisir la botte la plus ronde | Franchir les doubles portes · [Baluchons de luzerne](interieurs.html?world=Goat%20Simulator) | Livrer le foin à la caisse |
| [Inuyashiki](cite.html#universe-inuyashiki) | Les laveurs du ciel | Repérer le câble détendu | Reprendre la commande du treuil · [Central de veille](interieurs.html?world=Inuyashiki) | Faire descendre la nacelle |
| [Invincible](cite.html#universe-invincible) | La rue dans les airs | Interrompre le métro aérien | Libérer la rampe des secours · [Dalle des navettes](interieurs.html?world=Invincible) | Indiquer le point de refuge |
| [Les Aventuriers du Survivaure](cite.html#universe-les-aventuriers-du-survivaure) | Une pression très relative | Emprunter la clé du mécano | Dévisser le couvercle coincé · [Soupapes de la cantine](interieurs.html?world=Les%20Aventuriers%20du%20Survivaure) | Tester le vrai signal d’alarme |

#### Du Paris de la Brigade aux quais de Savanna Central

| Univers | Épreuve | Départ | Intérieur | Arrivée |
|---|---|---|---|---|
| [Les Visiteurs du Futur](cite.html#universe-les-visiteurs-du-futur) | Une seconde avant l’impact | Dater la marque de l’impact | Récupérer l’alerte de demain · [Refuge hors du temps](interieurs.html?world=Les%20Visiteurs%20du%20Futur) | Alerter la brigade d’hier |
| [Magicka](cite.html#universe-magicka) | Poussière de foudre | Émietter la géode | Cuire la poudre enchantée · [Foyer des conjurateurs](interieurs.html?world=Magicka) | Réveiller l’autel de foudre |
| [Mass Effect](cite.html#universe-mass-effect) | Sous les cascades du Présidium | Isoler le signal sous l’eau | Décoder le message diplomatique · [Rotonde des transits](interieurs.html?world=Mass%20Effect) | Rendre le pli au messager |
| [Minecraft](cite.html#universe-minecraft) | De la veine au lingot | Choisir la veine de fer | Dégager la galerie basse · [Galerie des filons](interieurs.html?world=Minecraft) | Fondre le premier lingot |
| [Murder Drones](cite.html#universe-murder-drones) | La nuit des batteries | Repérer la cellule gelée | Relancer le chauffage d’urgence · [Dalle de secours gelée](interieurs.html?world=Murder%20Drones) | Dégivrer la pompe du puits |
| [Noob](cite.html#universe-noob) | Remède de niveau un | Relever le prix du remède | Trouver la recette du débutant · [Index des aventuriers](interieurs.html?world=Noob) | Puiser l’eau de Centralis |
| [Palworld](cite.html#universe-palworld) | La farine des collines | Récolter les grains mûrs | Débloquer la meule du moulin · [Grenier à farine](interieurs.html?world=Palworld) | Cuire les galettes du bivouac |
| [Pingu](cite.html#universe-pingu) | Goûter sous la banquise | Remonter la ligne de pêche | Trouver le seau isotherme · [Le cellier de la banquise](interieurs.html?world=Pingu) | Livrer le goûter de l’école |
| [Predator](cite.html#universe-predator) | Silence dans la canopée | Extraire la radio de bord | Étouffer le grésillement · [Affût du col](interieurs.html?world=Predator) | Émettre sous le torrent |
| [Rayman](cite.html#universe-rayman) | Les bulles voyageuses | Cueillir une bulle d’eau | Traverser le bois des chapeaux · [Clairière givrée](interieurs.html?world=Rayman) | Arroser les jeunes pousses |
| [Sam & Max](cite.html#universe-sam-max) | Un alibi en première page | Découper le titre du jour | Relier les coupures au tableau · [Dossiers à ficelle](interieurs.html?world=Sam%20%26%20Max) | Taper le démenti du suspect |
| [Sonic](cite.html#universe-sonic) | Le souffle de Green Hill | Suivre les pétales du virage | Ouvrir le conduit du col · [Ailerons du col](interieurs.html?world=Sonic) | Vérifier la montée du vent |
| [Spider: The Video Game](cite.html#universe-spider-the-video-game) | La mémoire du quartz | Mesurer les battements du quartz | Restaurer le dernier souvenir · [Circuit de défense](interieurs.html?world=Spider%3A%20The%20Video%20Game) | Contrôler le témoin de lecture |
| [Spy x Family](cite.html#universe-spy-x-family) | Un match sous couverture | Échanger les brassards | Récupérer le ballon marqué · [Gymnase sous écoute](interieurs.html?world=Spy%20x%20Family) | Servir au-dessus du filet |
| [Spyro](cite.html#universe-spyro) | Un reflet pour le portail | Sélectionner le joyau violet | Retrouver sa monture dans la tour · [Tour des gemmes éoliennes](interieurs.html?world=Spyro) | Éveiller le portail de pierre |
| [Stargate Infinity](cite.html#universe-stargate-infinity) | Premiers secours en orbite | Lancer l’exercice des cadets | Retrouver la trousse bleue · [Hangar des colis stellaires](interieurs.html?world=Stargate%20Infinity) | Équiper la capsule de survie |
| [Stargate Universe](cite.html#universe-stargate-universe) | Cap sur la prochaine étoile | Relever l’angle de la naine rouge | Exhumer le dernier cap du Destiny · [La relève sans lumière](interieurs.html?world=Stargate%20Universe) | Reporter le cap au pupitre |
| [Sword Art Online: Gun Gale Online](cite.html#universe-sword-art-online-gun-gale-online) | Le bord de la tempête | Capter la limite de zone | Lire les marques de la citerne · [Réserve des vigies](interieurs.html?world=Sword%20Art%20Online%3A%20Gun%20Gale%20Online) | Baliser la sortie des dunes |
| [Tail Concerto](cite.html#universe-tail-concerto) | Le colis sans ailes | Peser la caisse légère | Obtenir le visa aérien · [Grenier des saisies](interieurs.html?world=Tail%20Concerto) | Confier la caisse au biplan |
| [The Simpsons](cite.html#universe-the-simpsons) | L’excuse du chien | Copier le devoir du jour | Chercher le cahier au cellier · [Cellier des voisins](interieurs.html?world=The%20Simpsons) | Retirer la page de la clôture |
| [Tomba](cite.html#universe-tomba) | Le nid en couleurs | Repérer le fruit tricolore | Retrouver la coquille rayée · [Tunnels de résine polie](interieurs.html?world=Tomba) | Replacer la coquille au nid |
| [Zootopia](cite.html#universe-zootopia) | Express pour Toundraville | Retirer le billet givré | Vérifier la voiture réfrigérée · [Wagon des congères](interieurs.html?world=Zootopia) | Régler l’heure de correspondance |

#### Dans les pas des chasseurs et des explorateurs

| Univers | Épreuve | Départ | Intérieur | Arrivée |
|---|---|---|---|---|
| [A Nightmare on Elm Street](cite.html#universe-a-nightmare-on-elm-street) | La sonnerie du dortoir | Prendre le réveil sous le lit | Accorder les coups de tuyau · [La cave qui respire](interieurs.html?world=A%20Nightmare%20on%20Elm%20Street) | Faire résonner le réveil |
| [Alien 3](cite.html#universe-alien-3) | Le poids des absents | Peser le contrepoids brisé | Fondre le lest de rechange · [Couloir des scories](interieurs.html?world=Alien%203) | Couler le nouveau contrepoids |
| [Alien vs Predator](cite.html#universe-alien-vs-predator) | L’offrande des glaces | Relever l’empreinte de la stèle | Retrouver l’anneau dans la glace · [Nef sous la calotte](interieurs.html?world=Alien%20vs%20Predator) | Restituer l’anneau au sceau |
| [Alien Resurrection](cite.html#universe-alien-resurrection) | Le casier de trop | Lire les numéros manquants | Relever le givre intact · [Cuves cryogéniques](interieurs.html?world=Alien%20Resurrection) | Contester le relevé de bord |
| [Alien: Covenant](cite.html#universe-alien-covenant) | Pèlerins de poussière | Suivre les pas pétrifiés | Recopier le geste des gisants · [Sacristie des cendres](interieurs.html?world=Alien%3A%20Covenant) | Compléter la procession gravée |
| [Alien: Romulus](cite.html#universe-alien-romulus) | Une voix dans la soute | Capter la balise du puits de fret | Rétablir la liaison radio · [Voie de contrôle 02](interieurs.html?world=Alien%3A%20Romulus) | Hisser la capsule de survie |
| [Prometheus](cite.html#universe-prometheus) | Le souffle de pierre | Emprunter la sonde de terrain | Sonder le creux du visage · [Soubassement du monolithe](interieurs.html?world=Prometheus) | Localiser l’arrivée d’air |
| [Predator 2](cite.html#universe-predator-2) | Le toit invisible | Ramasser des éclats de glace | Refroidir la gaine de retour · [Évaporateurs du toit](interieurs.html?world=Predator%202) | Étendre le voile de givre |
| [Predators](cite.html#universe-predators) | Les soleils de la réserve | Mesurer les ombres croisées | Reconstruire la course des astres · [Cabane des longues-vues](interieurs.html?world=Predators) | Repérer l’angle mort de l’affût |
| [Prey](cite.html#universe-prey) | La piste des joncs | Cueillir les tiges coudées | Tresser un sifflet de piste · [Cercle des guetteurs](interieurs.html?world=Prey) | Imiter le cri des oiseaux |
| [Assassin's Creed](cite.html#universe-assassin-s-creed) | Le fanion du guetteur | Détacher le fanion déchiré | Coudre le signe des drapiers · [Séchoir des drapiers](interieurs.html?world=Assassin%27s%20Creed) | Hisser le signal de relève |
| [Avatar (Na'vi)](cite.html#universe-avatar-na-vi) | Les graines de la nuit | Recueillir les graines de rive | Tisser une poche de fougère · [Canopée des spores](interieurs.html?world=Avatar%20%28Na%27vi%29) | Nicher les graines aux racines |
| [Banlieue 13](cite.html#universe-banlieue-13) | La course des antennes | Capter la radio du bloc | Détourner le micro du croupier · [Salle des mises](interieurs.html?world=Banlieue%2013) | Relayer le rendez-vous des toits |
| [Bendy and the Ink Machine](cite.html#universe-bendy-and-the-ink-machine) | Un rire en négatif | Tracer la bouche effacée | Tirer une épreuve inversée · [Cylindres d’encrage](interieurs.html?world=Bendy%20and%20the%20Ink%20Machine) | Projeter le sourire à rebours |
| [Borderlands 2](cite.html#universe-borderlands-2) | Chauffage de fortune | Tester les batteries du chantier | Rallumer le chauffage du poste · [Barrage des cristaux de sel](interieurs.html?world=Borderlands%202) | Dégivrer le traîneau postal |
| [Boruto: Two Blue Vortex](cite.html#universe-boruto-two-blue-vortex) | Les gradins témoins | Tracer la griffe sur le mur | Récupérer l’image brouillée · [Écran de veille éteint](interieurs.html?world=Boruto%3A%20Two%20Blue%20Vortex) | Retrouver le siège du témoin |
| [Breaking Bad](cite.html#universe-breaking-bad) | Le service de nuit | Compter les draps du chariot | Chercher le jeton de nuit · [Tunnel des rinceuses](interieurs.html?world=Breaking%20Bad) | Glisser le jeton dans le linge |
| [Buffy the Vampire Slayer](cite.html#universe-buffy-the-vampire-slayer) | L’éclipse du gymnase | Découper la photo du bal | Identifier le signe de l’éclipse · [Réserve des grimoires](interieurs.html?world=Buffy%20the%20Vampire%20Slayer) | Localiser la prochaine ombre |
| [Chainsaw Man](cite.html#universe-chainsaw-man) | Huitième étage, encore | Marquer la tasse renversée | Appeler le rez-de-chaussée · [Mezzanine sans fin](interieurs.html?world=Chainsaw%20Man) | Retrouver la tache du café |
| [Cthulhu](cite.html#universe-cthulhu) | La marée verticale | Marquer le niveau de la mer | Suivre la vague qui monte au mur · [Crypte du ressac](interieurs.html?world=Cthulhu) | Graver la cote au plafond |

#### Des berges d’Inkwell Isle aux toits de World Marshal

| Univers | Épreuve | Départ | Intérieur | Arrivée |
|---|---|---|---|---|
| [Cuphead](cite.html#universe-cuphead) | Le six de la fête | Repérer le dé sans points | Peindre six pois à la main · [Galerie de tir foraine](interieurs.html?world=Cuphead) | Échanger le dé contre un lot |
| [Cyberpunk: Edgerunners](cite.html#universe-cyberpunk-edgerunners) | Dernière rame avant l’aube | Lire le numéro du dernier wagon | Réveiller le coursier de nuit · [Appartements sous la voie](interieurs.html?world=Cyberpunk%3A%20Edgerunners) | Flécher la sortie du viaduc |
| [Dandadan](cite.html#universe-dandadan) | La course du talisman | Noter le souffle du tunnel | Nouer le talisman du seuil · [Vestibule des talismans](interieurs.html?world=Dandadan) | Suspendre le nœud au porche |
| [Dead by Daylight](cite.html#universe-dead-by-daylight) | Un cri dans le charbon | Prendre le sifflet du mineur | Dévier l’écho dans la forge · [Étau des disparus](interieurs.html?world=Dead%20by%20Daylight) | Lancer le wagonnet leurre |
| [Deus Ex](cite.html#universe-deus-ex) | Le bras fantôme | Repérer le bras retiré du marché | Comparer les capteurs de prise · [Clinique des augmentations](interieurs.html?world=Deus%20Ex) | Publier l’avis de rappel |
| [Devil May Cry](cite.html#universe-devil-may-cry) | Le lys des profondeurs | Cueillir le lys de la vasque | Révéler le sceau sous les dalles · [Narthex des lames](interieurs.html?world=Devil%20May%20Cry) | Déposer le lys sur le sceau |
| [F.E.A.R.](cite.html#universe-f-e-a-r) | Le dossier qui respire | Récupérer la photo déchirée | Suivre le souffle entre les boîtes · [Dépôt des appels perdus](interieurs.html?world=F.E.A.R.) | Épingler la photo retrouvée |
| [Friday the 13th](cite.html#universe-friday-the-13th) | Fin de baignade | Prendre la liste des nageurs | Compter les couverts intacts · [Office du camp désert](interieurs.html?world=Friday%20the%2013th) | Signaler le nageur absent |
| [Gears of War](cite.html#universe-gears-of-war) | Ceux du rempart | Ramasser les plaques de la garde | Chercher les noms du dernier rang · [Tribune de défense](interieurs.html?world=Gears%20of%20War) | Inscrire la relève disparue |
| [Godzilla](cite.html#universe-godzilla) | Une foulée de géant | Mesurer la première empreinte | Reporter le pas sur le cadastre · [Standard antisismique](interieurs.html?world=Godzilla) | Dérouter le bus des réfugiés |
| [HITMAN — World of Assassination](cite.html#universe-hitman-world-of-assassination) | Le mannequin de réserve | Retirer le carton d’invitation | Épingler le numéro de passage · [Salon des topiaires](interieurs.html?world=HITMAN%20%E2%80%94%20World%20of%20Assassination) | Prendre place en coulisse |
| [Horizon Zero Dawn](cite.html#universe-horizon-zero-dawn) | Midi au marché | Observer le rayon décalé | Réorienter le miroir du levant · [Flèche des automates](interieurs.html?world=Horizon%20Zero%20Dawn) | Sonner l’ouverture des étals |
| [John Wick](cite.html#universe-john-wick) | Encre sous la vapeur | Trouver la serviette marquée | Révéler l’encre à la vapeur · [Étuve des draps rouges](interieurs.html?world=John%20Wick) | Lire le message en miroir |
| [La Casa de Papel](cite.html#universe-la-casa-de-papel) | La carte des coffres | Emprunter le plan de sécurité | Repérer la cloison commune · [Galerie des coffres jumeaux](interieurs.html?world=La%20Casa%20de%20Papel) | Vérifier la vue en mezzanine |
| [Le Cinquième Element](cite.html#universe-le-cinqui-me-element) | Une loge pour les étoiles | Ramasser le programme oublié | Retrouver le billet de la loge · [Duplex des hublots](interieurs.html?world=Le%20Cinqui%C3%A8me%20Element) | Conduire le spectateur en loge |
| [Le Donjon de Naheulbeuk](cite.html#universe-le-donjon-de-naheulbeuk) | La potion de bon sens | Lire la recette à l’envers | Redresser les étiquettes · [Chaudron réfrigéré](interieurs.html?world=Le%20Donjon%20de%20Naheulbeuk) | Ranger la potion de bon sens |
| [Left 4 Dead](cite.html#universe-left-4-dead) | La dernière civière | Débloquer la roue de la civière | Dégager le palier encombré · [Escaliers de quarantaine](interieurs.html?world=Left%204%20Dead) | Embarquer le dernier blessé |
| [Mad Max: Fury Road](cite.html#universe-mad-max-fury-road) | La route des os | Dessiner les côtes fossiles | Comparer les cartes du convoi · [Tourelles de la citerne](interieurs.html?world=Mad%20Max%3A%20Fury%20Road) | Flécher la piste des fossiles |
| [Men in Black](cite.html#universe-men-in-black) | Visa de trois minutes | Repérer l’escale la plus brève | Ouvrir le sas des arrivées · [Sas des arrivées secrètes](interieurs.html?world=Men%20in%20Black) | Tamponner le visa express |
| [Metal Gear Rising](cite.html#universe-metal-gear-rising) | La poutre en sursis | Relever la coupe en biseau | Libérer le bras de soutien · [Barrière de découpe](interieurs.html?world=Metal%20Gear%20Rising) | Verrouiller le pivot porteur |

#### Du Géofront à Battle City

| Univers | Épreuve | Départ | Intérieur | Arrivée |
|---|---|---|---|---|
| [Neon Genesis Evangelion](cite.html#universe-neon-genesis-evangelion) | La ville descend | Relever le retard de l’îlot | Recaler la séquence de descente · [Pupitres du dôme](interieurs.html?world=Neon%20Genesis%20Evangelion) | Engager le treuil de secours |
| [One Punch Man](cite.html#universe-one-punch-man) | Sauvetage de rang C | Décrocher le chat du parc | Soigner la patte égratignée · [Réception blindée](interieurs.html?world=One%20Punch%20Man) | Déposer le rapport héroïque |
| [Quake](cite.html#universe-quake) | Le serment des braises | Prélever une braise captive | Chauffer la marque du seuil · [Four des éclairs](interieurs.html?world=Quake) | Imprimer la rune sur la gueule |
| [Reflets d’Acide](cite.html#universe-reflets-d-acide) | Le dernier H | Compter les lettres du cri | Rattraper la consonne en écho · [Puits des échos doubles](interieurs.html?world=Reflets%20d%E2%80%99Acide) | Rendre sa chute au cri |
| [Rick & Morty](cite.html#universe-rick-morty) | Vélo d’un autre moi | Noter le numéro du cadre | Échanger les deux selles parallèles · [Spirale à zéro degré](interieurs.html?world=Rick%20%26%20Morty) | Vérifier la dimension d’origine |
| [RoboCop](cite.html#universe-robocop) | Patrouille de l’acier | Prélever les scories du wagon | Rejouer le trajet du pont · [Pont des lingotières](interieurs.html?world=RoboCop) | Identifier la bobine volée |
| [Saw](cite.html#universe-saw) | La bande muette | Faire tourner la bande vierge | Écouter le tic-tac dans la gaine · [Clapets du compte à rebours](interieurs.html?world=Saw) | Régler les secondes manquantes |
| [SCP Foundation](cite.html#universe-scp-foundation) | La visite de personne | Lire la signature invisible | Recenser les chaises occupées · [Couloir d’isolement 12](interieurs.html?world=SCP%20Foundation) | Annoter la séquence vide |
| [Silent Hill f](cite.html#universe-silent-hill-f) | Le courrier des lys | Trier les enveloppes humides | Retrouver le cachet fleuri · [Cellier des fleurs sèches](interieurs.html?world=Silent%20Hill%20f) | Enfouir la lettre sans adresse |
| [Solo Leveling](cite.html#universe-solo-leveling) | La règle effacée | Frotter la ligne effacée | Relever le texte du linteau · [Les gardes du second seuil](interieurs.html?world=Solo%20Leveling) | Restituer le dernier précepte |
| [Squid Game](cite.html#universe-squid-game) | Une seconde de vert | Mesurer le bref feu vert | Comparer les deux chronomètres · [Loge des observateurs](interieurs.html?world=Squid%20Game) | Diffuser le signal corrigé |
| [Stranger Things](cite.html#universe-stranger-things) | Au revers de l’image | Isoler le reflet de la forêt | Retrouver la bobine inversée · [Section des coupures](interieurs.html?world=Stranger%20Things) | Émettre l’image à l’endroit |
| [Sword Art Online](cite.html#universe-sword-art-online) | Le pain des débutants | Acheter trois pains du départ | Composer des rations de groupe · [Chambres du palier](interieurs.html?world=Sword%20Art%20Online) | Ravitailler les nouveaux venus |
| [Terminator](cite.html#universe-terminator) | Une nuit hors réseau | Ramasser la batterie de secours | Rétablir la veille passive · [Batterie du dernier étage](interieurs.html?world=Terminator) | Prévenir le refuge du survol |
| [The Dark Knight](cite.html#universe-the-dark-knight) | L’ascenseur fantôme | Suivre le câble sans tension | Appeler l’étage condamné · [Cage des câbles](interieurs.html?world=The%20Dark%20Knight) | Évacuer la cabine arrêtée |
| [The Walking Dead — Telltale](cite.html#universe-the-walking-dead-telltale) | Un billet pour la rive | Sortir le plan de la voiture | Retrouver le mot des évacués · [Véranda du square](interieurs.html?world=The%20Walking%20Dead%20%E2%80%94%20Telltale) | Laisser le plan au débarcadère |
| [Titanfall 2](cite.html#universe-titanfall-2) | Une maison à l’envers | Repérer les fenêtres inversées | Inverser le plan de montage · [Commande des chaînes](interieurs.html?world=Titanfall%202) | Retourner la façade suspendue |
| [Wakfu](cite.html#universe-wakfu) | La soupe d’Emelka | Choisir la courge la plus mûre | Moudre les graines du grenier · [Réserve de graines gelées](interieurs.html?world=Wakfu) | Épaissir la soupe de l’auberge |
| [Yu-Gi-Oh](cite.html#universe-yu-gi-oh) | Le tirage du ciel | Vérifier les cartes de sélection | Tirer la paire des finalistes · [Pupitre des vents](interieurs.html?world=Yu-Gi-Oh) | Lever le plateau de duel |

#### De la nécropole grecque au sanctuaire de Nosgoth

| Univers | Épreuve | Départ | Intérieur | Arrivée |
|---|---|---|---|---|
| [Altered Beast](cite.html#universe-altered-beast) | La force des cendres | Comparer les deux urnes | Ranimer le blason du fauve · [Vestibule des fauves](interieurs.html?world=Altered%20Beast) | Sceller le pacte du temple |
| [Ash vs Evil Dead](cite.html#universe-ash-vs-evil-dead) | Passager dans la boîte à gants | Suivre les coups dans la portière | Déloger la main de la glacière · [Cuisine sur cales](interieurs.html?world=Ash%20vs%20Evil%20Dead) | Enfermer la fugitive dans le fût |
| [Battle Royale](cite.html#universe-battle-royale) | L’avant-dernier maillot | Prendre le maillot de réserve | Retrouver la photo de classe · [Casier des interdits](interieurs.html?world=Battle%20Royale) | Déposer le maillot du capitaine |
| [Ben 10](cite.html#universe-ben-10) | Pique-nique intersidéral | Identifier le sandwich suspect | Consulter le menu intergalactique · [Glacière de la route](interieurs.html?world=Ben%2010) | Griller les algues de l’espace |
| [Borderlands](cite.html#universe-borderlands) | Rodéo dans la poussière | Démonter le klaxon de l’épave | Accorder le klaxon du désert · [Atelier des pare-chocs](interieurs.html?world=Borderlands) | Réveiller le pilote assoupi |
| [Camera Cafe](cite.html#universe-camera-cafe) | L’expresso en double | Réclamer le ticket du café | Consulter la clause des gobelets · [Fichier des pauses](interieurs.html?world=Camera%20Cafe) | Dupliquer la note de frais |
| [Charmed](cite.html#universe-charmed) | Trois flammes pour une | Isoler les trois flammes bleues | Traduire la formule de lumière · [Mezzanine des charmes](interieurs.html?world=Charmed) | Rallumer le vitrail du grenier |
| [Cloverfield](cite.html#universe-cloverfield) | Sous les phares | Compter les lampadaires éteints | Allumer les phares du camion · [Fourgon des secours](interieurs.html?world=Cloverfield) | Baliser la portion éclairée |
| [Croc](cite.html#universe-croc) | La cloche du bac | Décrocher la corde du puits | Réparer le battant de la cloche · [Tanière des baies gelées](interieurs.html?world=Croc) | Annoncer le retour du bac |
| [Evil Dead](cite.html#universe-evil-dead) | La dernière corde | Vérifier l’amarre du pont | Récupérer la chaîne de la cave · [Faux fond de la cave](interieurs.html?world=Evil%20Dead) | Assurer la berline du chalet |
| [Famille Pirate](cite.html#universe-famille-pirate) | L’impôt sur les noix de coco | Compter les noix du bosquet | Rectifier le manifeste du bord · [Entrepont du butin](interieurs.html?world=Famille%20Pirate) | Payer la tournée en noix de coco |
| [Godzilla The Animated Series](cite.html#universe-godzilla-the-animated-series) | Écailles de passage | Prélever l’écaille du récif | Comparer les stries de croissance · [Cuves littorales](interieurs.html?world=Godzilla%20The%20Animated%20Series) | Embarquer l’échantillon daté |
| [Gremlins](cite.html#universe-gremlins) | Le velours brûlé | Ramasser le morceau de velours | Repérer le trou dans le rideau · [Balcon de minuit](interieurs.html?world=Gremlins) | Commander du tissu ignifugé |
| [Home Alone](cite.html#universe-home-alone) | Livraison en luge | Trier les colis sous la neige | Remplacer les étiquettes trempées · [Vestibule savonné](interieurs.html?world=Home%20Alone) | Charger les cadeaux sur la luge |
| [Ice Age](cite.html#universe-ice-age) | La dent du géant | Relever la courbe des défenses | Chercher la pointe sous les pins · [Goulet du glacier](interieurs.html?world=Ice%20Age) | Réunir les fragments sur la dalle |
| [Inside Out](cite.html#universe-inside-out) | Retour aux souvenirs du jour | Retirer le colis de souvenirs | Libérer la goulotte engorgée · [Silo des souvenirs](interieurs.html?world=Inside%20Out) | Relancer le tri de nuit |
| [Kill Bill](cite.html#universe-kill-bill) | La neige sur la lame | Cueillir la branche de prunier | Retrouver le sabre sans fourreau · [Paravent des lames](interieurs.html?world=Kill%20Bill) | Déneiger la lame |
| [Killzone](cite.html#universe-killzone) | Les lanternes de Pyrrhus | Recenser les lampes brisées | Rétablir le courant du ministère · [Parvis des décrets](interieurs.html?world=Killzone) | Éclairer la zone d’arrivée |
| [La Cite de la Peur](cite.html#universe-la-cite-de-la-peur) | L’invité sans tapis | Mesurer la file des vedettes | Retrouver le rouleau de moquette · [Bobines de la première](interieurs.html?world=La%20Cite%20de%20la%20Peur) | Dérouler le tapis sur les marches |
| [Legacy of Kain](cite.html#universe-legacy-of-kain) | Les âges de la pierre | Mesurer l’âge de la fissure | Retrouver sa jumelle spectrale · [Abside des marées pâles](interieurs.html?world=Legacy%20of%20Kain) | Réunir les deux moitiés du sceau |

#### Du donjon de Montmirail aux sous-sols de la ferme des Perron

| Univers | Épreuve | Départ | Intérieur | Arrivée |
|---|---|---|---|---|
| [Les Visiteurs](cite.html#universe-les-visiteurs) | La charrette sans cheval | Relever les armoiries du fourgon | Chercher le blason dans les rôles · [Escalier des oubliettes](interieurs.html?world=Les%20Visiteurs) | Signaler le destrier de fer |
| [Lilo & Stitch](cite.html#universe-lilo-stitch) | La planche de la famille | Choisir la planche ébréchée | Restaurer la fleur peinte · [Véranda des embruns](interieurs.html?world=Lilo%20%26%20Stitch) | Rendre la planche au club |
| [LittleBigPlanet](cite.html#universe-littlebigplanet) | Un ciel rapiécé | Dévider le fil rouge | Découper le nuage de feutre · [Réserve des bobines](interieurs.html?world=LittleBigPlanet) | Recoudre le ballon percé |
| [M3GAN](cite.html#universe-m3gan) | L’angle du sourire | Rejouer le test du sourire | Mesurer le retard de mimétisme · [Banc des réflexes](interieurs.html?world=M3GAN) | Afficher les deux expressions |
| [Mr. Bean](cite.html#universe-mr-bean) | La copie du fond | Choisir la feuille du dessous | Retrouver la gomme introuvable · [Tiroirs à crayons](interieurs.html?world=Mr.%20Bean) | Rendre la page encore blanche |
| [Oddworld](cite.html#universe-oddworld) | La pause des mâchoires | Repérer la dent usée | Dégager la chaussure coincée · [Chambre des mâchoires](interieurs.html?world=Oddworld) | Rendre la chaussure à l’ouvrier |
| [Parasite Eve](cite.html#universe-parasite-eve) | Le rang épargné | Repérer le fauteuil intact | Retrouver le plan de réservation · [Coulisse des murmures](interieurs.html?world=Parasite%20Eve) | Identifier la sortie du témoin |
| [Psycho-Pass](cite.html#universe-psycho-pass) | Le drone insomniaque | Repérer le drone encore actif | Relire son parcours holographique · [Chambre des profils](interieurs.html?world=Psycho-Pass) | Programmer sa mise en veille |
| [REC](cite.html#universe-rec) | Le palier oublié | Recenser les noms des locataires | Photographier le bouton masqué · [Cage de confinement](interieurs.html?world=REC) | Appeler l’appartement oublié |
| [Roger Rabbit](cite.html#universe-roger-rabbit) | La porte en pot | Prélever le bleu de la réserve | Mélanger une ombre de tunnel · [Patinoire des gouaches](interieurs.html?world=Roger%20Rabbit) | Peindre une sortie de secours |
| [Shaun of the Dead](cite.html#universe-shaun-of-the-dead) | Le plan du vendredi | Appeler les habitués | Réserver le coin des vivants · [Réserve de la dernière tournée](interieurs.html?world=Shaun%20of%20the%20Dead) | Récupérer de quoi grignoter |
| [Small Soldiers](cite.html#universe-small-soldiers) | Le convoi de la vitrine | Recoller le rail soulevé | Séparer les armées de jouets · [Allée des figurines](interieurs.html?world=Small%20Soldiers) | Lancer le train de la trêve |
| [Soul Calibur](cite.html#universe-soul-calibur) | Un fourreau pour la nuit | Recueillir l’éclat maudit | Forger un fourreau de garde · [Foyer des épées](interieurs.html?world=Soul%20Calibur) | Confier l’éclat à la sentinelle |
| [Starship Troopers](cite.html#universe-starship-troopers) | Le largage décalé | Retrouver le numéro du colis | Rectifier le plan de largage · [Soute des renforts](interieurs.html?world=Starship%20Troopers) | Baliser la zone de ravitaillement |
| [Steins;Gate](cite.html#universe-steins-gate) | Un message venu de demain | Noter l’heure de l’envoi | Récupérer l’accusé de réception · [Ondes de traverse](interieurs.html?world=Steins%3BGate) | Calculer le décalage temporel |
| [Streets of Rage](cite.html#universe-streets-of-rage) | La dette du billard | Ramasser le jeton du perdant | Retrouver le livre des paris · [Arrière-boutique électrique](interieurs.html?world=Streets%20of%20Rage) | Solder la dette du quartier |
| [Team Fortress 2](cite.html#universe-team-fortress-2) | Le drapeau météo | Décrocher la toile rouge | Réparer la girouette de la cour · [Rouage des pales](interieurs.html?world=Team%20Fortress%202) | Annoncer le vent aux deux camps |
| [Tekken](cite.html#universe-tekken) | Le salut des gardes | Écouter la cloche du temple | Répéter le salut de la garde · [Salle des gardes rouges](interieurs.html?world=Tekken) | Ouvrir la séance du dojo |
| [Téléchat](cite.html#universe-t-l-chat) | L’interview du câble | Délier le câble du micro | Recueillir le récit du fil · [Régie des objets](interieurs.html?world=T%C3%A9l%C3%A9chat) | Diffuser le témoignage en direct |
| [The Conjuring](cite.html#universe-the-conjuring) | La balançoire arrêtée | Relever la hauteur de la corde | Identifier les coups du dessous · [Descente des veilleuses](interieurs.html?world=The%20Conjuring) | Transmettre le rythme au verger |

#### De Hamunaptra aux hangars du désert

| Univers | Épreuve | Départ | Intérieur | Arrivée |
|---|---|---|---|---|
| [The Mummy](cite.html#universe-the-mummy) | La jarre des voyageurs | Assembler le col de la jarre | Déchiffrer le cartouche enfoui · [Puits des offrandes](interieurs.html?world=The%20Mummy) | Remettre le relevé aux fouilleurs |
| [The Ring](cite.html#universe-the-ring) | Le cheval hors champ | Figer le dernier plan du pré | Retrouver le box ouvert · [Sellerie du dernier soir](interieurs.html?world=The%20Ring) | Suivre les traces sur la falaise |
| [Tremors](cite.html#universe-tremors) | Faire du bruit ailleurs | Repérer le gravier qui tremble | Récupérer le réveil de l’épicier · [Dépôt des conserves](interieurs.html?world=Tremors) | Déposer le réveil sur le capot |
| [Uzumaki](cite.html#universe-uzumaki) | Un tour de lumière | Décalquer la spirale du rivage | Compter les tours de la lentille · [Lanterne en spirale](interieurs.html?world=Uzumaki) | Comparer la course du remous |
| [War of the Worlds](cite.html#universe-war-of-the-worlds) | La dernière traversée de Bayonne | Retirer les billets restants | Rassembler les familles séparées · [Quai des départs](interieurs.html?world=War%20of%20the%20Worlds) | Donner le départ du bac |
| [Zombies Ate My Neighbors](cite.html#universe-zombies-ate-my-neighbors) | Les voisins du grand bain | Récupérer la bouée de rechange | Gonfler le canot des voisins · [Vestiaire du grand bain](interieurs.html?world=Zombies%20Ate%20My%20Neighbors) | Repêcher les baigneurs oubliés |
| [NieR](cite.html#universe-nier) | La mémoire du guetteur | Trier les débris d’androïde | Restaurer le journal de patrouille · [Vigie des ruines blanches](interieurs.html?world=NieR) | Transmettre la dernière veille |
| [No Man's Sky](cite.html#universe-no-man-s-sky) | Un nom pour les étoiles | Scanner les baies stellaires | Consulter le journal du naufragé · [Relais des glaces stellaires](interieurs.html?world=No%20Man%27s%20Sky) | Baptiser la flore de la prairie |
| [Guilty Gear](cite.html#universe-guilty-gear) | Le mécanisme des roses | Mesurer le tour de la roue | Régler la floraison mécanique · [Orangerie des rouages](interieurs.html?world=Guilty%20Gear) | Sonner l’heure des roses |
| [Metal Slug](cite.html#universe-metal-slug) | Convoi sur trois roues | Choisir le pneu de rechange | Redresser la jante blindée · [Hangar des chenilles](interieurs.html?world=Metal%20Slug) | Remonter la roue du tout-terrain |

### 116 parcours et énigmes de quartier

Choisis une épreuve dans la boussole et rejoins le départ sur le plan. L’étape centrale se joue en intérieur. Une fois la salle traversée, retrouve le dernier repère dehors pour achever l’épreuve.

#### Des racines suspendues au club du Sabbat

| Univers | Épreuve | Départ | Intérieur | Arrivée |
|---|---|---|---|---|
| [Agony](cite.html#universe-agony) | La goutte à rebours | Recueillir la sève | Suivre la goutte qui remonte · [Voûte des racines](interieurs.html?world=Agony) | Nourrir la gousse |
| [American Dad](cite.html#universe-american-dad) | Essorage secret | Cibler le point mobile | Décoder sa pulsation · [Baie des écoutes](interieurs.html?world=American%20Dad) | Interrompre l’essorage |
| [Baby Cart](cite.html#universe-baby-cart) | Un gué sans traces | Mesurer l’essieu | Interroger les porteurs · [Palier des voyageurs](interieurs.html?world=Baby%20Cart) | Réserver le bac |
| [BlazBlue](cite.html#universe-blazblue) | Minuit au jardin | Tracer l’ombre au sol | Consulter le cadran · [Nef du soleil bas](interieurs.html?world=BlazBlue) | Comparer les deux lunes |
| [BRINK](cite.html#universe-brink) | La rue tangue | Dévider le câble | Sangler les logements · [Coursive des radeaux](interieurs.html?world=BRINK) | Tendre l’amarre |
| [Brütal Legend](cite.html#universe-br-tal-legend) | Les accords du vent | Écouter la lame | Retrouver la note basse · [L’Arène des amplis](interieurs.html?world=Br%C3%BCtal%20Legend) | Faire gronder les basses |
| [Buckshot Roulette](cite.html#universe-buckshot-roulette) | Une mesure de silence | Repérer le pic sonore | Couper la piste grave · [Régie à huis clos](interieurs.html?world=Buckshot%20Roulette) | Rattraper la capsule |
| [Cells at Work!](cite.html#universe-cells-at-work) | Entre deux battements | Charger l’oxygène | Obtenir le numéro de voie · [Réserve de plaquettes](interieurs.html?world=Cells%20at%20Work%21) | Aiguiller le convoi |
| [Choo-Choo Charles](cite.html#universe-choo-choo-charles) | Le rail qui tremble | Bloquer l’aiguillage | Desserrer le frein · [Cabine à vapeur](interieurs.html?world=Choo-Choo%20Charles) | Signaler le départ |
| [Chucky](cite.html#universe-chucky) | Le poids du vide | Peser le carton témoin | Suivre les petits pas · [Filtre des jouets](interieurs.html?world=Chucky) | Comparer les semelles |
| [Cool Spot](cite.html#universe-cool-spot) | Consigne de marée | Ramasser la capsule | Retrouver sa bouteille · [Comptoir des glaçons](interieurs.html?world=Cool%20Spot) | Récupérer la consigne |
| [Counter-Strike](cite.html#universe-counter-strike) | Du sable sous la porte | Détacher un fil | Tester le courant d’air · [Galerie des transmissions](interieurs.html?world=Counter-Strike) | Baliser la sortie du souk |
| [Croc: Legend of the Gobbos](cite.html#universe-croc-legend-of-the-gobbos) | Trois coups dans le bois | Prélever une brindille | Faire résonner la souche · [Les marches de sève](interieurs.html?world=Croc%3A%20Legend%20of%20the%20Gobbos) | Débloquer la serrure |
| [Crypt of the NecroDancer](cite.html#universe-crypt-of-the-necrodancer) | Le quatrième temps | Compter les claquements | Jouer le temps manquant · [Clavier de la crypte](interieurs.html?world=Crypt%20of%20the%20NecroDancer) | Ouvrir sur le contretemps |
| [Crysis](cite.html#universe-crysis) | Givre sur le lagon | Capter le craquement | Localiser le point froid · [Poste des courants froids](interieurs.html?world=Crysis) | Prévenir la vedette |
| [Daikatana](cite.html#universe-daikatana) | Mille ans en boucle | Copier la date ancienne | Inverser la turbine · [Couloir des turbines](interieurs.html?world=Daikatana) | Vérifier le siècle |
| [Dante's Inferno](cite.html#universe-dante-s-inferno) | Le prix du passeur | Recueillir les cendres | Déchiffrer l’épitaphe · [Caveau du passeur](interieurs.html?world=Dante%27s%20Inferno) | Murmurer le nom du défunt |
| [Day of the Dead](cite.html#universe-day-of-the-dead) | Un souffle de trop | Suspendre la ventilation | Écouter à la cloison · [Unité de réveil](interieurs.html?world=Day%20of%20the%20Dead) | Consigner le surnombre |
| [Dead Rising](cite.html#universe-dead-rising) | Une paire en solde | Relever la pointure | Retrouver la chaussure gauche · [Galerie au sol ciré](interieurs.html?world=Dead%20Rising) | Lancer un avis de recherche |
| [Devilman](cite.html#universe-devilman) | L’octave du Sabbat | Prendre le son témoin | Suivre la voix aiguë · [Fosse de la lune noire](interieurs.html?world=Devilman) | Isoler la piste fantôme |

#### Du chapiteau numérique au grenier des Cotton

| Univers | Épreuve | Départ | Intérieur | Arrivée |
|---|---|---|---|---|
| [Digital Circus](cite.html#universe-digital-circus) | La nacelle disparue | Compter les nacelles | Chercher le siège absent · [Piste des étoiles filantes](interieurs.html?world=Digital%20Circus) | Annuler le billet en trop |
| [Disenchantment](cite.html#universe-disenchantment) | Une tournée pour le ravin | Attraper la chope volante | Réclamer la tournée · [Balcon des tonneaux](interieurs.html?world=Disenchantment) | Lever un verre au vent |
| [Duke Nukem](cite.html#universe-duke-nukem) | Une étoile au comptoir | Décrocher l’étoile | Emprunter une échelle · [Salle des basses](interieurs.html?world=Duke%20Nukem) | Réparer l’enseigne |
| [Earthworm Jim](cite.html#universe-earthworm-jim) | La roue de rebut | Marquer un pneu | Déclarer le fugueur · [Ferrailles en orbite](interieurs.html?world=Earthworm%20Jim) | Rattraper la roue marquée |
| [Evil Dead (2013)](cite.html#universe-evil-dead-2013) | Sous les planches | Localiser le cliquetis | Vérifier la trappe · [Réduit des ronces](interieurs.html?world=Evil%20Dead%20%282013%29) | Récupérer le cadenas |
| [Evolve](cite.html#universe-evolve) | Une ombre sur les cuves | Relever les vibrations | Repérer le sens de fuite · [Conduite des eaux grises](interieurs.html?world=Evolve) | Baliser la piste du col |
| [Extreme Ghostbusters](cite.html#universe-extreme-ghostbusters) | Alerte au sous-sol | Étalonner le détecteur | Stabiliser la cellule · [Anneaux de confinement](interieurs.html?world=Extreme%20Ghostbusters) | Ranger le piège vide |
| [Family Guy](cite.html#universe-family-guy) | Un brin de pelouse | Sortir les cisailles | Demander le droit de tonte · [Sous-sol de la glacière](interieurs.html?world=Family%20Guy) | Poster le brin coupé |
| [Finding Frankie](cite.html#universe-finding-frankie) | L’ovation silencieuse | Écouter le grincement | Localiser le micro caché · [Toboggan en mousse](interieurs.html?world=Finding%20Frankie) | Mesurer les applaudissements |
| [From](cite.html#universe-from) | Un virage de trop | Copier l’entaille | Déposer le relevé · [Le palier des silhouettes](interieurs.html?world=From) | Reconnaître la marque |
| [Gex](cite.html#universe-gex) | Une image d’avance | Filmer le virage | Isoler la prochaine image · [Projecteur à rebours](interieurs.html?world=Gex) | Vérifier la prédiction |
| [Goemon's Great Adventure](cite.html#universe-goemon-s-great-adventure) | Le dernier lampion | Récupérer la mèche | Guetter la cloche du soir · [Carillon des marchands](interieurs.html?world=Goemon%27s%20Great%20Adventure) | Éclairer la traverse |
| [Guitar Hero](cite.html#universe-guitar-hero) | Une note au bord du feu | Repérer la corde tendue | Prolonger la résonance · [Pupitre des retours](interieurs.html?world=Guitar%20Hero) | Relancer le mur du son |
| [Halloween](cite.html#universe-halloween) | La tournée interrompue | Ramasser les bonbons | Trouver une lampe de poche · [Garage sans fenêtre](interieurs.html?world=Halloween) | Éclairer les traces de pneus |
| [Happy Wheels](cite.html#universe-happy-wheels) | Un écrou en tête | Lâcher l’écrou | Prévenir les arbitres · [Pente des tribunes](interieurs.html?world=Happy%20Wheels) | Inscrire son temps |
| [HAWKEN](cite.html#universe-hawken) | La pièce sauteuse | Repérer le choc | Récupérer un amortisseur · [Atelier du pilote](interieurs.html?world=HAWKEN) | Stabiliser le relais |
| [Heart of Darkness](cite.html#universe-heart-of-darkness) | Le pont d’éclipse | Relever l’ombre du balcon | Emprunter une plume · [Lanterne des plumes](interieurs.html?world=Heart%20of%20Darkness) | Éprouver le pont d’ombre |
| [Hellblade: Senua’s Sacrifice](cite.html#universe-hellblade-senua-s-sacrifice) | La rune de l’estran | Relever l’angle du mât | Aligner les membrures · [Membrures de l’épave](interieurs.html?world=Hellblade%3A%20Senua%E2%80%99s%20Sacrifice) | Graver la rune retrouvée |
| [Hello Neighbor](cite.html#universe-hello-neighbor) | La clé qui descend | Guetter le déclic | Suivre les pas du voisin · [Couloir des serrures](interieurs.html?world=Hello%20Neighbor) | Surveiller la cave |
| [Hellraiser](cite.html#universe-hellraiser) | Un carré de lumière | Suivre le rayon | Repérer l’angle du carré · [Malle du grenier](interieurs.html?world=Hellraiser) | Revenir d’un cran |

#### De Miami à la station du Tram

| Univers | Épreuve | Départ | Intérieur | Arrivée |
|---|---|---|---|---|
| [Hotline Miami](cite.html#universe-hotline-miami) | La ligne rose | Décrocher au néon | Demander la cassette · [Terrasse du plongeoir](interieurs.html?world=Hotline%20Miami) | Réécouter le message |
| [House of the Dead](cite.html#universe-house-of-the-dead) | Le fiacre sans attelage | Examiner les roues | Consulter le registre · [Transept des morts](interieurs.html?world=House%20of%20the%20Dead) | Retrouver le cocher |
| [House of the Dead 2](cite.html#universe-house-of-the-dead-2) | La gondole à la dérive | Compter les coups | Relever l’heure de marée · [Salle de bal des hautes eaux](interieurs.html?world=House%20of%20the%20Dead%202) | Rattraper la gondole |
| [House of the Dead 3](cite.html#universe-house-of-the-dead-3) | Bris de serre | Examiner le toit brisé | Lire le rapport de croissance · [Banque de tissus gelés](interieurs.html?world=House%20of%20the%20Dead%203) | Sauver les relevés EFI |
| [Insidious](cite.html#universe-insidious) | La lueur de l’autre côté | Éteindre sa lanterne | Suivre le second faisceau · [Couloir des portes rouges](interieurs.html?world=Insidious) | Chercher son reflet |
| [JoJo's Bizarre Adventure](cite.html#universe-jojo-s-bizarre-adventure) | Neuf secondes de poussière | Retourner le sablier | Compter les pas dans le noir · [Galerie du zénith](interieurs.html?world=JoJo%27s%20Bizarre%20Adventure) | Guetter la chute d’eau |
| [Killer Instinct](cite.html#universe-killer-instinct) | La réplique du Tigre | Frapper le gong du seuil | Attendre la réplique · [Autel du tigre](interieurs.html?world=Killer%20Instinct) | Répondre au second coup |
| [Land of the Dead](cite.html#universe-land-of-the-dead) | La tour sans reflet | Observer le sillage | Diriger le projecteur · [Ascenseurs du refuge](interieurs.html?world=Land%20of%20the%20Dead) | Donner l’alerte sur la rive |
| [Les Zinzins de l’espace](cite.html#universe-les-zinzins-de-l-espace) | Décollage sous les tuiles | Mesurer la lucarne | Replier les antennes · [Soute sous les tuiles](interieurs.html?world=Les%20Zinzins%20de%20l%E2%80%99espace) | Tenter le décollage |
| [Like a Dragon](cite.html#universe-like-a-dragon) | Kamurocho en veille | Noter le dernier néon | Situer son reflet · [Pavillon des enseignes](interieurs.html?world=Like%20a%20Dragon) | Appeler la boutique |
| [Lost Planet 2](cite.html#universe-lost-planet-2) | L’acier sous les dunes | Dégager le sémaphore | Faire avancer le convoi · [Wagon des minerais gelés](interieurs.html?world=Lost%20Planet%202) | Vérifier le dernier attelage |
| [Mad Max](cite.html#universe-mad-max) | Pas une goutte à perdre | Repérer le filet irisé | Peser la perte de carburant · [Pont-bascule des pillards](interieurs.html?world=Mad%20Max) | Remplir le dernier bidon |
| [Malcolm in the Middle](cite.html#universe-malcolm-in-the-middle) | Le ballon d’hier | Mesurer la trace ronde | Retrouver le vieux ballon · [Réserve des pièces perdues](interieurs.html?world=Malcolm%20in%20the%20Middle) | Rejouer le tir de la veille |
| [Marathon](cite.html#universe-marathon) | Priorité au vide | Accepter la consigne | Libérer le sas vide · [Quai des sas jumeaux](interieurs.html?world=Marathon) | Consulter le journal de bord |
| [Marble Hornets](cite.html#universe-marble-hornets) | L’arbre en surnombre | Rembobiner le plan fixe | Compter les cimes · [Guérite des bandes](interieurs.html?world=Marble%20Hornets) | Recadrer la clairière |
| [Mars Attacks](cite.html#universe-mars-attacks) | Un cuivre venu du ciel | Faire taire les cuivres | Ouvrir la séance d’écoute · [Chambre des délégués](interieurs.html?world=Mars%20Attacks) | Répondre à la note tenue |
| [Mashle](cite.html#universe-mashle) | Le mystère du chou | Suivre le sucre glace | Récupérer la poignée · [Galerie des insignes](interieurs.html?world=Mashle) | Chercher un sort de réparation |
| [Max Payne 2](cite.html#universe-max-payne-2) | La garde de nuit | Noter le pic du tracé | Gagner l’étage de garde · [Palier des urgences](interieurs.html?world=Max%20Payne%202) | Attendre le prochain phare |
| [MediEvil](cite.html#universe-medievil) | Le doigt de pierre | Dégager la mousse | Suivre la main de pierre · [Caveau en dévers](interieurs.html?world=MediEvil) | Identifier la tombe oubliée |
| [Natural Selection 2](cite.html#universe-natural-selection-2) | Le dernier tram du quai | Lire le dernier départ | Repérer le mur vivant · [Cloison des ruches](interieurs.html?world=Natural%20Selection%202) | Évacuer la rame |

#### Des rayons de Miskatonic à la cour de Taiyo

| Univers | Épreuve | Départ | Intérieur | Arrivée |
|---|---|---|---|---|
| [Necronomicon](cite.html#universe-necronomicon) | Déjà rendu demain | Retirer la fiche de prêt | Vérifier la cote du livre · [Fonds des noms enfouis](interieurs.html?world=Necronomicon) | Dater le retour de demain |
| [Night of the Living Dead](cite.html#universe-night-of-the-living-dead) | Le bulletin du soir | Choisir les madriers | Renforcer la barricade · [Couloir des volets](interieurs.html?world=Night%20of%20the%20Living%20Dead) | Couvrir le soupirail |
| [Oggy et les Cafards](cite.html#universe-oggy-et-les-cafards) | Trois traces de fraise | Examiner les sillons | Fouiller le bac à glaçons · [Compartiment à glaçons](interieurs.html?world=Oggy%20et%20les%20Cafards) | Sauver la dernière part |
| [Overlord Anime](cite.html#universe-overlord-anime) | La ronde simultanée | Relever la signature | Comparer les registres · [Chambre aux deux clés](interieurs.html?world=Overlord%20Anime) | Signaler le double émargement |
| [Parasyte](cite.html#universe-parasyte) | Des fenêtres qui clignent | Compter les fenêtres | Retrouver le plan d’origine · [Registre des mutations](interieurs.html?world=Parasyte) | Transmettre les écarts |
| [Payday](cite.html#universe-payday) | Des pas dans le coffre | Écouter le premier écho | Identifier le pas décalé · [Portique du dépôt](interieurs.html?world=Payday) | Signaler le contretemps |
| [Planete Hurlante](cite.html#universe-planete-hurlante) | Un sifflement sous la glace | Relever le sillon frais | Comparer les détections · [Fréquences de l’abri](interieurs.html?world=Planete%20Hurlante) | Fermer la piste 01 |
| [Plants vs. Zombies](cite.html#universe-plants-vs-zombies) | Le tournesol de garde | Repérer la fleur de guet | Récupérer le sac de graines · [Véranda des semis](interieurs.html?world=Plants%20vs.%20Zombies) | Semer le rang de défense |
| [Poppy Playtime](cite.html#universe-poppy-playtime) | Un carton par éclair | Numéroter les caisses | Contrôler le tapis à l’arrêt · [Étage des convoyeurs](interieurs.html?world=Poppy%20Playtime) | Retrouver la caisse zéro |
| [Predator: Badlands](cite.html#universe-predator-badlands) | Le saut de Genna | Mesurer l’empreinte | Retrouver le relevé du site · [Écoutille des prélèvements](interieurs.html?world=Predator%3A%20Badlands) | Situer le point de chute |
| [Predator: Killer of Killers](cite.html#universe-predator-killer-of-killers) | Trois âges du métal | Examiner la trace de hache | Comparer l’entaille de lame · [Balcon des trophées](interieurs.html?world=Predator%3A%20Killer%20of%20Killers) | Identifier le dernier impact |
| [Prey (2006)](cite.html#universe-prey-2006) | Des semelles au plafond | Vérifier la pesanteur | Franchir le seuil inversé · [Chambre des orbites](interieurs.html?world=Prey%20%282006%29) | Rejoindre les empreintes |
| [PUBG](cite.html#universe-pubg) | La fumée d’Erangel | Noter le sens du vent | Retrouver la trace au sol · [Grenier de parachutage](interieurs.html?world=PUBG) | Charger les provisions |
| [Puppet Master](cite.html#universe-puppet-master) | Le sel des marionnettes | Récolter un grain de sel | Nettoyer la boîte à musique · [Entresol des marionnettes](interieurs.html?world=Puppet%20Master) | Détendre les fils |
| [Putt-Putt](cite.html#universe-putt-putt) | Un klaxon pour le zoo | Lire la flèche à l’envers | Emprunter une clé plate · [Piste de lustrage](interieurs.html?world=Putt-Putt) | Redresser le panneau |
| [Rambo](cite.html#universe-rambo) | Les pas de la cascade | Écouter le grondement | Suivre les traces humides · [Travers-banc de la mine](interieurs.html?world=Rambo) | Repérer la branche pliée |
| [Red Faction](cite.html#universe-red-faction) | Une flèche dans la poussière | Identifier le minerai | Lire la flèche au sol · [Puits des câbles rouges](interieurs.html?world=Red%20Faction) | Indiquer la bonne galerie |
| [Remember Me](cite.html#universe-remember-me) | La passante du quai | Capturer le premier reflet | Retrouver la passante · [Belvédère des réminiscences](interieurs.html?world=Remember%20Me) | Classer le souvenir double |
| [Ristar](cite.html#universe-ristar) | Cinq pointes de rosée | Repérer le cercle au sol | Recueillir la rosée · [Calice de cristal](interieurs.html?world=Ristar) | Dessiner l’étoile de lumière |
| [Rival Schools](cite.html#universe-rival-schools) | La craie du tournoi | Choisir la craie du club | Délimiter le ring · [Vestibule des clubs](interieurs.html?world=Rival%20Schools) | Convoquer les finalistes |

#### Des pentes de papier aux ateliers de CREO

| Univers | Épreuve | Départ | Intérieur | Arrivée |
|---|---|---|---|---|
| [Rock of Ages](cite.html#universe-rock-of-ages) | Le pli de la pente | Mesurer le sillon | Redresser le fronton · [Rampe des comédiens](interieurs.html?world=Rock%20of%20Ages) | Vérifier la pente adverse |
| [RRRrrrr!!!](cite.html#universe-rrrrrrr) | Un shampoing presque parfait | Écarter la mousse | Repérer la trace intacte · [Linteau des premières flammes](interieurs.html?world=RRRrrrr%21%21%21) | Retrouver le pied mouillé |
| [Rugrats](cite.html#universe-rugrats) | L’anse du pont-levis | Redresser l’anse | Franchir les douves · [Douves du bac à sable](interieurs.html?world=Rugrats) | Récupérer le trésor de verre |
| [Rurouni Kenshin](cite.html#universe-rurouni-kenshin) | L’enseigne de demain | Choisir la teinture | Lire le nom sur le fourreau · [Réserve des sabres](interieurs.html?world=Rurouni%20Kenshin) | Peindre l’enseigne |
| [Serious Sam](cite.html#universe-serious-sam) | Le midi de Karnak | Lire l’ombre de la borne | Aligner les colonnes · [Portique des soleils](interieurs.html?world=Serious%20Sam) | Saluer le soleil de midi |
| [Skullgirls](cite.html#universe-skullgirls) | Le boulevard en sourdine | Compter les lampes éteintes | Trouver le contrebassiste · [Balcon des suites](interieurs.html?world=Skullgirls) | Annoncer le concert |
| [Solar Opposites](cite.html#universe-solar-opposites) | Une haie ton sur ton | Lire la teinte du pot | Rétablir le nuancier de bord · [Givre du cratère](interieurs.html?world=Solar%20Opposites) | Comparer les boutures |
| [Splatterhouse](cite.html#universe-splatterhouse) | Le pouls du manoir | Compter les battements | Tenir une note grave · [Soufflerie des grandes orgues](interieurs.html?world=Splatterhouse) | Mesurer le passage rouvert |
| [Super Meat Boy](cite.html#universe-super-meat-boy) | La piste de sciure | Observer l’empreinte | Retrouver les copeaux · [Boyau des scies](interieurs.html?world=Super%20Meat%20Boy) | Baliser la réception |
| [SUPERHOT](cite.html#universe-superhot) | Un pas, un quart de tour | Noter le reflet immobile | Avancer sous la verrière · [Verrière écarlate](interieurs.html?world=SUPERHOT) | Vérifier la rotation |
| [Teen Titans](cite.html#universe-teen-titans) | Un T sur la baie | Capter l’appel des bateaux | Tracer la zone d’ombre · [Vigie des deux ailes](interieurs.html?world=Teen%20Titans) | Allumer les deux bouées |
| [The Backrooms — Kane Pixels](cite.html#universe-the-backrooms-kane-pixels) | La sixième prise | Filmer la tache jaune | Comparer les six prises · [Allée des dossiers blancs](interieurs.html?world=The%20Backrooms%20%E2%80%94%20Kane%20Pixels) | Tenter un appel de sortie |
| [The Batman Who Laughs](cite.html#universe-the-batman-who-laughs) | Le rire des maillons | Repérer le maillon aigu | Forger un anneau silencieux · [Combles des enclumes](interieurs.html?world=The%20Batman%20Who%20Laughs) | Suspendre le contrepoids |
| [The Big Bang Theory](cite.html#universe-the-big-bang-theory) | Trois centimètres à gauche | Recopier les coordonnées | Emprunter un mètre au voisin · [Palier des colis](interieurs.html?world=The%20Big%20Bang%20Theory) | Replacer le coussin |
| [The Brave Little Toaster](cite.html#universe-the-brave-little-toaster) | Le refrain du rebut | Repérer la voix coincée | Faire suspendre la presse · [Guichet des rebuts](interieurs.html?world=The%20Brave%20Little%20Toaster) | Dégager la vieille radio |
| [The Forest](cite.html#universe-the-forest) | La bûche manquante | Refaire le compte du bois | Retrouver l’écorce fraîche · [Puits des racines noyées](interieurs.html?world=The%20Forest) | Inspecter la palissade |
| [The Grudge](cite.html#universe-the-grudge) | Une pièce d’avance | Faire craquer une marche | Écouter à la trappe · [Alcôve des combles](interieurs.html?world=The%20Grudge) | Repérer la cloison qui bouge |
| [The Predator](cite.html#universe-the-predator) | La boucle thermique | Prendre le viseur thermique | Suivre la forme chaude · [Arsenal de récupération](interieurs.html?world=The%20Predator) | Comparer les images du convoi |
| [The Smurfs](cite.html#universe-the-smurfs) | Le parfum de la clairière | Cueillir les baies mûres | Récupérer la recette · [Réserve des baies d’hiver](interieurs.html?world=The%20Smurfs) | Garnir la tarte du gué |
| [The Surge](cite.html#universe-the-surge) | Le harnais solitaire | Lire le numéro de série | Ramener le harnais au sol · [Pylône des modules](interieurs.html?world=The%20Surge) | Débrancher le bloc moteur |

#### De la campagne du Texas à la clairière de FernGully

| Univers | Épreuve | Départ | Intérieur | Arrivée |
|---|---|---|---|---|
| [The Texas Chain Saw Massacre](cite.html#universe-the-texas-chain-saw-massacre) | Après le vent | Attendre l’arrêt des pales | Repérer le second moteur · [Débarras du chemin](interieurs.html?world=The%20Texas%20Chain%20Saw%20Massacre) | Rejoindre le fourgon |
| [The Truman Show](cite.html#universe-the-truman-show) | La quatrième répétition | Compter les passages du vélo | Retarder le signal · [Terrasse des figurants](interieurs.html?world=The%20Truman%20Show) | Surprendre le régisseur |
| [Tokyo Ghoul](cite.html#universe-tokyo-ghoul) | Un message dans la buée | Suivre l’odeur du café | Déchiffrer le tracé sur verre · [Refuge au-dessus du comptoir](interieurs.html?world=Tokyo%20Ghoul) | Retrouver le bassin des carpes |
| [Tom Clancy’s Splinter Cell](cite.html#universe-tom-clancy-s-splinter-cell) | L’ombre des pales | Mesurer le cycle des pales | Identifier le dossier de nuit · [Couloir des écoutes](interieurs.html?world=Tom%20Clancy%E2%80%99s%20Splinter%20Cell) | Transmettre le rapport |
| [Toy Soldiers](cite.html#universe-toy-soldiers) | La carte sous la table | Observer les veines du bois | Dessiner les routes de poche · [Tranchée miniature](interieurs.html?world=Toy%20Soldiers) | Compléter la carte du front |
| [Turok](cite.html#universe-turok) | Une goutte par marche | Écarter les lianes | Remonter la piste d’eau · [Vannes de la jungle](interieurs.html?world=Turok) | Marquer le gué praticable |
| [Twisted Metal](cite.html#universe-twisted-metal) | Le virage en double | Tracer la courbe haute | Comparer les pneus usés · [Arène des carcasses](interieurs.html?world=Twisted%20Metal) | Baliser la sortie basse |
| [Unreal](cite.html#universe-unreal) | Un éclat sur le Deck 16 | Lire le débit de pompe | Pister le reflet vert · [Bassin de refroidissement](interieurs.html?world=Unreal) | Libérer le trop-plein |
| [Unreal Tournament](cite.html#universe-unreal-tournament) | Un départ sur chaque rive | Armer le départ rouge | Synchroniser les départs · [Arène du pendule](interieurs.html?world=Unreal%20Tournament) | Confirmer le signal bleu |
| [Unreal Tournament 2004](cite.html#universe-unreal-tournament-2004) | Le battement de Rankin | Écouter la pluie sur tôle | Identifier le bruit régulier · [Chambre de surpression](interieurs.html?world=Unreal%20Tournament%202004) | Tester la sirène d’atelier |
| [Wallace & Gromit](cite.html#universe-wallace-gromit) | Côté beurre en haut | Mesurer le saut du pain | Ajuster le ressort du 62 · [Mezzanine des inventions](interieurs.html?world=Wallace%20%26%20Gromit) | Servir la tartine au thé |
| [Warhammer 40,000: Space Marine](cite.html#universe-warhammer-40-000-space-marine) | Les marteaux de Graia | Relever la cadence ouest | Régler la coulée de métal · [Batterie des hauts fourneaux](interieurs.html?world=Warhammer%2040%2C000%3A%20Space%20Marine) | Accorder la presse est |
| [Wolfenstein](cite.html#universe-wolfenstein) | L’air du pont | Repérer le filet d’air | Repérer le pont depuis la tour · [Escalier du guet](interieurs.html?world=Wolfenstein) | Baliser la courtine |
| [Woodruff](cite.html#universe-woodruff) | La ville à l’envers | Suivre les tuyaux reflétés | Acheter un miroir de poche · [Comptoir des mixtures](interieurs.html?world=Woodruff) | Observer la ville haute |
| [Worms](cite.html#universe-worms) | Une bouchée de falaise | Comparer les deux balayages | Vérifier le plan du terrier · [Redoute souterraine](interieurs.html?world=Worms) | Mesurer le bord manquant |
| [Zak et Crysta](cite.html#universe-zak-et-crysta) | La première repousse | Dégager la sciure | Recueillir la sève du cœur · [Les passerelles de la sève](interieurs.html?world=Zak%20et%20Crysta) | Veiller sur la jeune pousse |

### 72 épreuves de quartier

Choisis le nom de l’épreuve dans la boussole. Sur place, ouvre le plan puis lance le parcours. Chaque ligne indique les trois objectifs dans leur ordre de validation. Le lien du quartier ouvre son plan dans l’atlas.

#### Des remparts de Konoha au port de Mêlée

| Univers | Épreuve | Départ | Étape intermédiaire | Arrivée |
|---|---|---|---|---|
| [Naruto](cite.html#universe-naruto) | Le rouleau sans sceau | Étudier la ronde | Reprendre le rouleau | Répéter le signe secret |
| [Halo](cite.html#universe-halo) | Relève sous le feu | Équiper la relève | Défendre le quai ouest | Guider le transport |
| [Resident Evil](cite.html#universe-resident-evil) | Panne au commissariat | Déclipser la batterie | Rallumer le poste | Baliser la pharmacie |
| [The Matrix](cite.html#universe-the-matrix) | Deux fois la même ligne | Décrocher à la sonnerie | Isoler la ligne doublée | Raccrocher le double |
| [BioShock](cite.html#universe-bioshock) | La dernière ordonnance | Lire le numéro du lit | Retrouver la dose | La porter au malade |
| [Silent Hill](cite.html#universe-silent-hill) | Chambre 07 | Examiner le billet | Fouiller la chambre 07 | Rendre le bagage oublié |
| [28 Days Later](cite.html#universe-28-days-later) | Terminus Westminster | Écouter le répondeur | Fouiller l’étage du bus | Indiquer la rive sûre |
| [Alien](cite.html#universe-alien) | Un bruit dans la soute | Localiser le choc | Inspecter les conduits | Fermer la prise d’air |
| [Cyberpunk](cite.html#universe-cyberpunk) | Une seconde vue à crédit | Troquer une puce | Régler l’implant optique | Capter la mire de nuit |
| [Tomb Raider](cite.html#universe-tomb-raider) | La chambre du déversoir | Bloquer la roue | Explorer la chambre | Lire la roche à sec |
| [Ghost in the Shell](cite.html#universe-ghost-in-the-shell) | Le reflet de trop | Repérer le reflet décalé | Remonter au signal source | Avertir la vedette |
| [Dead Space](cite.html#universe-dead-space) | Dérive du pont | Relever la poussée | Corriger la dérive | Verrouiller l’ancrage |
| [Attack on Titan](cite.html#universe-attack-on-titan) | Le dernier bac | Donner l’alarme | Sécuriser le châtelet | Embarquer les évacués |
| [Fallout](cite.html#universe-fallout) | Un ticket pour deux | Pointer le ticket double | Chercher les jumeaux | Servir deux rations |
| [Dragon Ball Z](cite.html#universe-dragon-ball-z) | À l’ombre de trois soleils | Préparer le terreau | Recueillir une graine | Planter la troisième pousse |
| [Blade Runner](cite.html#universe-blade-runner) | La rétine sous la pluie | Relever le trajet de nuit | Examiner le négatif | Comparer les deux iris |
| [Stargate](cite.html#universe-stargate) | Un huitième écho | Confirmer le code radio | Sécuriser le retour | Vérifier la sonde |
| [Pirates of the Caribbean](cite.html#universe-pirates-of-the-caribbean) | Le pavillon de contrebande | Découdre le faux pavillon | Retrouver le vrai sceau | Hisser le bon pavillon |
| [Dino Crisis](cite.html#universe-dino-crisis) | Le verrou du bunker 03 | Récupérer le badge | Fouiller le bunker 03 | Réalimenter la clôture |
| [Secret of Monkey Island](cite.html#universe-secret-of-monkey-island) | La taxe sur les mouettes | Compter les passagères | Contester la note | Faire fuir les mouettes |

#### Les 24 mondes originaux

| Univers | Épreuve | Départ | Étape intermédiaire | Arrivée |
|---|---|---|---|---|
| [Aegea: War of the Moirai](cite.html#universe-aegea-war-of-the-moirai) | La boucle des Moires | Saisir le fil rouge | Attendre le pivot du mur | Libérer le dernier nœud |
| [Aetherion: Seven Laws of Magic](cite.html#universe-aetherion-seven-laws-of-magic) | Le visa clandestin | Suivre la page volante | Vérifier le huitième visa | Libérer le sort sans licence |
| [Aevum Fracture](cite.html#universe-aevum-fracture) | Le billet du lendemain | Imprimer la date d’hier | Retrouver le bon minuit | Poinçonner le billet |
| [Helios 56](cite.html#universe-helios-56) | Un dimanche lunaire | Réserver le dimanche | Identifier la valise | Charger le bagage lunaire |
| [Ilyr Concordat](cite.html#universe-ilyr-concordat) | Une page de silence | Faire vibrer le verre | Laisser une page de silence | Recueillir la réponse |
| [Imperium Aeternum](cite.html#universe-imperium-aeternum) | Quatre noms pour une place | Comparer les décrets | Dater les quatre noms | Proclamer le nom du jour |
| [Infernum: Nine Pits](cite.html#universe-infernum-nine-pits) | Le regret payé deux fois | Peser le basalte | Rayer le double débit | Brûler la quittance |
| [Iron Tempest](cite.html#universe-iron-tempest) | L’ordre vieux de quarante ans | Noter l’indicatif | Consulter le vieux registre | Dégager le numéro sous la suie |
| [Kemet: The Devoured Sun](cite.html#universe-kemet-the-devoured-sun) | Le nom sous la plume | Relever la plume gauche | Restituer le nom effacé | Guider la barque solaire |
| [Mandate of Nine Heavens](cite.html#universe-mandate-of-nine-heavens) | La requête du fleuve | Déplier le rouleau humide | Auditionner le fleuve | Apposer le sceau de pluie |
| [Meridian Clockwork](cite.html#universe-meridian-clockwork) | Les secondes à rebours | Observer le sable en amont | Inverser le remontage | Contrôler le sablier aval |
| [Méridien Creux](cite.html#universe-m-ridien-creux) | Vingt lots de trois secondes | Racheter les vingt lots | Reforger la minute | Rendre le jeton qui bat |
| [Mythos Primordia](cite.html#universe-mythos-primordia) | L’île d’une voyelle | Prendre un long souffle | Tenir la première voyelle | Écouter la vague minuscule |
| [Neon Requiem](cite.html#universe-neon-requiem) | Du soleil pour la rame de nuit | Troquer une minute bleue | Plier l’oiseau de papier | Éclairer la cabine |
| [Nexus de Convergence](cite.html#universe-nexus-de-convergence) | Une barque sans passager | Décalquer le nom manquant | Renouer le fil de cuivre | Guetter la barque invisible |
| [Nine Realms: Last Twilight](cite.html#universe-nine-realms-last-twilight) | La main dans le givre | Mouler l’empreinte tiède | Reconnaître le voyageur | Graver son retour |
| [Tawantinsuyu: The Split Sun](cite.html#universe-tawantinsuyu-the-split-sun) | Quatre brins dans l’ombre | Réunir les quatre brins | Nouer les quatre couleurs | Lire le chemin dans l’ombre |
| [Thalassa Mnémique](cite.html#universe-thalassa-mn-mique) | Le nom de la marée basse | Rappeler la sonde | Déchiffrer la coquille | Rendre son nom à l’île |
| [The Aether Crown](cite.html#universe-the-aether-crown) | Trois coups dans la brume | Reconnaître le poinçon | Réinstaller la soupape | Hisser le panier de cuivre |
| [The Crownless Sea](cite.html#universe-the-crownless-sea) | Le suffrage du large | Ouvrir le scrutin | Recenser les équipages | Compter la voix du large |
| [The Drowned Testament](cite.html#universe-the-drowned-testament) | Le clocher de basse mer | Éclairer le cap | Superposer les deux cartes | Écouter la cloche du reflux |
| [Valedor: The Shattered Crown](cite.html#universe-valedor-the-shattered-crown) | Le chant de l’enclume | Débarquer l’enclume | Examiner la fêlure | Comparer les deux timbres |
| [Viridienne Ultime](cite.html#universe-viridienne-ultime) | Une lune de pollen | Choisir la graine-planète | Projeter la petite éclipse | Suivre le pollen en orbite |
| [Yomi no Kage](cite.html#universe-yomi-no-kage) | L’encre de la Parade | Incliner la tablette pâlie | Tracer le nom en miroir | Rappeler la centième ombre |

#### Des ruines d’Adal aux rails de Shibuya-chō

| Univers | Épreuve | Départ | Étape intermédiaire | Arrivée |
|---|---|---|---|---|
| [Absolver: Downfall](cite.html#universe-absolver-downfall) | La garde du masque fendu | Dégager la pierre gravée | Imiter la garde de la stèle | Sceller le masque fendu |
| [Asterix & Obelix](cite.html#universe-asterix-obelix) | Une broche trop courte | Mesurer le sanglier | Rallonger la broche | Lancer la première cuisson |
| [Atomic Heart](cite.html#universe-atomic-heart) | Le pas du défilé | Repérer le pas manquant | Recaler l’automate | Relancer le défilé |
| [Back to the Future](cite.html#universe-back-to-the-future) | Une minute avant l’orage | Emprunter le journal | Vérifier l’heure de l’orage | Isoler le câble de la place |
| [Beyond Good & Evil](cite.html#universe-beyond-good-evil) | Le reflet des abattoirs | Repérer le sillage vert | Photographier la cargaison | Cacher la pellicule |
| [Boruto: Naruto Next Generations](cite.html#universe-boruto-naruto-next-generations) | Un point pour la Feuille | Recueillir la contestation | Revoir le dernier échange | Corriger le score |
| [Naruto Shippuden](cite.html#universe-naruto-shippuden) | Une lettre sous l’averse | Plier le messager de papier | Glisser la lettre à l’abri | Lâcher le pli sur le bassin |
| [Chicken Run](cite.html#universe-chicken-run) | Les œufs prennent la route | Compter les places vides | Préparer la fausse livraison | Dissimuler les passagères |
| [Cowboy Bebop](cite.html#universe-cowboy-bebop) | Une prime au bout du câble | Identifier le remorqueur | Vérifier le manifeste | Repêcher le colis perdu |
| [Dark Souls](cite.html#universe-dark-souls) | La dernière braise du bourg | Recueillir une braise | Raviver le foyer de l’hospice | Rallumer les torches |
| [Demon Slayer](cite.html#universe-demon-slayer) | L’escalier à contretemps | Écouter le roulement | Repérer le palier inversé | Rétablir le sens des marches |
| [Final Fantasy VII](cite.html#universe-final-fantasy-vii) | La vapeur sous les rails | Repérer la fuite de Mako | Fermer la dérivation | Prévenir la gare suspendue |
| [Half-Life](cite.html#universe-half-life) | Le chariot sans étiquette | Lire le numéro de lot | Retrouver la fiche de mesure | Ranger le bon échantillon |
| [Harry Potter](cite.html#universe-harry-potter) | Le hibou du mauvais clocher | Détacher le pli égaré | Retrouver le destinataire | Confier le pli au hibou |
| [Kaamelott](cite.html#universe-kaamelott) | La doléance du bailli | Compter les bottes de foin | Vérifier la dîme du bailli | Plaider pour le cheval |
| [Metal Gear](cite.html#universe-metal-gear) | Une piste à contrevent | Suivre les pas dans la neige | Repérer la caisse déplacée | Signaler le faux départ |
| [Mirror's Edge](cite.html#universe-mirror-s-edge) | Le pli des toits rouges | Trouver le repère rouge | Récupérer la sacoche | Remettre le pli au relais |
| [Portal](cite.html#universe-portal) | Le témoin de chute | Lâcher le poids témoin | Mesurer le temps de chute | Rattraper le poids |
| [Stargate Atlantis](cite.html#universe-stargate-atlantis) | Le bouclier des marées | Lire la balise de marée | Suivre la crête de la vague | Lever le bouclier |
| [Star Wars](cite.html#universe-star-wars) | Sable dans la turbine | Démonter le filtre | Chasser le sable fin | Tester la poussée |
| [The Last of Us](cite.html#universe-the-last-of-us) | Un cartable en quarantaine | Fouiller sous la banquette | Identifier le cartable | Prévenir la famille |
| [The Lord of the Rings](cite.html#universe-the-lord-of-the-rings) | L’éclaireur des cendres | Suivre les traces grises | Compter les feux de garde | Signaler la voie libre |
| [Tintin](cite.html#universe-tintin) | Le message du pigeonnier | Détacher le billet roulé | Chercher le pot marqué | Rapporter le pendule |
| [Voyage de Chihiro](cite.html#universe-voyage-de-chihiro) | Un bain pour le passeur | Réunir les herbes fraîches | Chauffer la décoction | Parfumer le bain de voyage |
| [Yakuza](cite.html#universe-yakuza) | Une place au premier rang | Retirer le billet en trop | Retrouver le retardataire | Rejoindre la première |
| [Zero Escape: The Nonary Games](cite.html#universe-zero-escape-the-nonary-games) | Le chiffre de la coursive | Relever les trois numéros | Calculer la racine numérique | Choisir la porte du groupe |
| [The Thing](cite.html#universe-the-thing) | Le silence de la base 31 | Écouter la fréquence vide | Retrouver le journal radio | Relayer le dernier appel |
| [Jet Set Radio](cite.html#universe-jet-set-radio) | La flèche de Shibuya-chō | Choisir le spray fluorescent | Tracer la flèche du toit | Relier les deux fresques |

## Rallye photo

Les 525 quartiers d’univers possèdent chacun trois détails à reconnaître et à photographier. Les quatre secteurs de liaison restent hors concours. À [Resaca](cite.html#universe-tail-concerto), observe la silhouette du dirigeable et les pontons avant d’ouvrir le plan.

1. Appuie sur **M** ou touche la carte. Ouvre **Rallye photo**. Chaque vignette montre une partie du paysage dessiné par le moteur.
2. Cherche un des trois décors dans la rue. Pour obtenir de l’aide, choisis **Voir le trajet**, puis **Rejoindre** sur le plan illustré. Un mouvement manuel interrompt la marche.
3. Une fois au point indiqué, rouvre le plan et choisis **Prendre la photo**. L’action exige un passage dégagé à proximité du point de vue. La vignette s’élargit et révèle le nom du décor. Tu peux revenir plus tard pour les autres clichés, même si tu as ouvert le raccourci ou changé de langue.
4. À **3/3**, choisis **Enregistrer le triptyque**. Cette planche PNG de 1 400 × 600 pixels rassemble les trois vues du paysage. La sauvegarde conserve les identifiants des décors photographiés. Les images sont redessinées à l’ouverture du rallye.

Dans la boussole, **Parcourir les quartiers** propose deux filtres. **Rallyes photo à terminer** place en tête les visites où il reste un seul cliché à prendre. **Triptyques débloqués** retrouve les quartiers à 3/3. Le compteur de l’atlas porte sur les lieux accessibles à ton équipe. Si un quartier change de plan, seuls les décors encore présents dans son rallye sont comptés.

Les prises sont indépendantes des timbres de la boussole. Les trois photos peuvent être prises dans l’ordre de ton choix.

## Visiter un décor et collectionner les cartes postales

Sur le plan du quartier, ouvre **Itinéraire à pied** et descends jusqu’à **Au pied des décors**. Chaque option correspond à un élément que tu peux isoler dans l’atelier de la bible. Choisis par exemple **Ichiraku** à Konoha. La vue illustrée s’ouvre et un cadre doré désigne le bâtiment. Le cercle vert marque le point où tu t’arrêteras. **Rejoindre** lance le trajet. Tu peux reprendre la main à tout moment. Les 7 611 destinations de ce groupe excluent les portes, dont l’accès dépend des deux relais.

Dans la **boussole**, ouvre **Cartes postales**. Chaque carte donne le nom du lieu et celui de sa traversée. Son timbre retrace la position des cinq anneaux. Les visites déjà inscrites dans ta sauvegarde comptent dès l’ouverture du carnet. Seuls les quartiers accessibles à ton équipe apparaissent.

| Timbre | Comment l’obtenir |
|---|---|
| Bronze | Passe à pied sur les trois roses des vents du quartier. |
| Argent | Une fois les trois panoramas découverts, allume les deux relais du quartier. |
| Or | Termine aussi le contre-la-montre des relais. Active un relais, franchis la porte et active l’autre relais. Ton meilleur temps apparaît sur la carte. |

Les conditions peuvent être remplies dans n’importe quel ordre. Choisis une carte dans la liste ou utilise les flèches. **Retourner sur place** rejoint le quartier par les portails. **Enregistrer la carte** produit un PNG de 1 200 × 840 pixels dans la langue du jeu. L’album reprend les informations de visite et les records sans ajouter d’objet à l’inventaire.

## Les rues de Konoha

Entre par [Naruto](cite.html#universe-naruto). À la sortie du portail, la rotonde rouge sert de point de repère. À l’ouest, le rideau et les bols signalent Ichiraku. À l’est, la longue façade de l’Académie ouvre sur le chemin du canal. Le relief ocre du nord porte quatre sceaux de pierre originaux.

**Promenade conseillée.** Remonte la rue du marché vers l’Académie. La chaussée qui longe le canal permet de passer derrière la palissade lorsque la porte est encore fermée. Prends le pont haut vers le **belvédère des cascades**. Suis la rive orientale vers les **sources des bains** puis le pont bas vers l’**anse des lotus**. Des chemins dans les bambous mènent au terrain des genins. Le troisième pont, au milieu du canal, ramène au quartier des commerces.

**Lecture du plan.** Les 30 voies relient 45 emprises, dont 25 ouvrages dessinés indépendamment et 20 éléments du terrain. Le passage central s’ouvre après activation des deux relais. Les trois ponts restent praticables avant l’ouverture. La position des trois panoramas et les étapes de l’enquête de Sakura sont conservées.

Le [tome 1](https://naruto-official.com/en/comics/01_83) fixe l’époque. Les épisodes [1](https://naruto-official.com/en/anime/naruto1/list/01_225), [2](https://naruto-official.com/en/anime/naruto1/list/01_226) et [168](https://naruto-official.com/en/anime/naruto1/list/01_392) documentent le village, l’Académie et la boutique de nouilles. Les volumes, les distances, le tracé du canal et les sceaux sont des choix de la Cité.

| Autre Trame | Repères à chercher |
|---|---|
| [Naruto Shippuden](cite.html#universe-naruto-shippuden) | À [Ame](https://naruto-official.com/en/anime/naruto2/list/01_573), les passerelles ont des caniveaux, des tuyaux et des reflets mobiles sous l’averse. |
| [Boruto](cite.html#universe-boruto-naruto-next-generations) | Les rails et l’ombre des trains ponctuent la ville [modernisée](https://naruto-official.com/en/anime/boruto). L’arène rappelle le [rassemblement des équipes](https://naruto-official.com/en/anime/boruto/list/01_1000). |
| [Two Blue Vortex](cite.html#universe-boruto-two-blue-vortex) | Les griffures et les gradins brisés reprennent le tracé de l’arène pour rendre le changement d’époque visible. Ce rapprochement est une proposition artistique. |

## Deux autres itinéraires

### Halo · Liaison des hangars

![Le pont d’envol encadré par les pylônes et les failles](captures/cite-halo.jpg)

La bande centrale sépare deux pylônes. En montant, tu débouches sur la coursive en lacets au-dessus des cascades. À l’ouest, le coude contourne une faille avant de descendre à la rampe d’extraction. À l’est, le pont de relève et le passage des hangars forment une boucle qui raccourcit le trajet quand les deux relais sont actifs. Les balises restent visibles lorsque les animations sont réduites.

### Resident Evil · Détour par la pharmacie

![Le parvis du commissariat de Raccoon City sous la pluie](captures/cite-raccoon.jpg)

Face au commissariat, le passage piéton de gauche mène à la pharmacie et à la ruelle arrière. À droite, l’escalier de service rejoint la même ruelle, plus près du garage. Les véhicules immobilisés découpent les places de stationnement. En bas du boulevard, le quai des ambulances marque le second relais. Le détour reste praticable dans les deux sens avant l’ouverture de la barrière.

## Choisir un centre sur mesure

Dans le jeu, ouvre la **boussole**, puis **Parcourir les quartiers** et choisis **Centres sur mesure**. Le filtre suit les destinations débloquées par tes recrutements. Il conserve les quartiers où tu as déjà relevé tous les panoramas. Dans l’[atlas hors ligne](cite.html), la même sélection donne accès aux 525 centres du catalogue, y compris les trois parcours décrits ci-dessus.

Chaque ligne correspond au cœur jouable. Les voies et les emprises du pourtour ne sont pas incluses. Une emprise peut être un bâtiment, une porte ou un obstacle du terrain.

### Les 75 derniers centres

Les 75 lieux de cette série ajoutent **894 voies**, **928 emprises** et **225 étapes d’épreuve**. Les 1 153 PNG comprennent les décors centraux, les passages ouverts et les deux éléments périphériques de chaque lieu. Les 76 premiers centres qui restaient à raconter ont aussi reçu leur récit de panorama, en français et en anglais. Tu peux relire un récit déjà découvert dans une ancienne sauvegarde.

#### Des coulisses du manoir au bureau de médiation

| Centre | Voies | Emprises | Conseil de visite | Épreuve et étapes |
|---|---:|---:|---|---|
| [ASMRZ](cite.html#universe-asmrz) | 14 | 13 | Observe le balancier à gauche du fronton, puis suis les empreintes du parquet vers le piano et le rideau. | **Le dernier service** · Remonter le balancier → Retrouver la partition → Ouvrir les tentures |
| [Atarashii Gakko](cite.html#universe-atarashii-gakko) | 15 | 14 | Remonte le bord du terrain jusqu’au panier, puis longe le toit de l’académie pour gagner les casiers. | **La coupe de la récré** · Sonner la récréation → Retendre le filet → Ranger les maillots |
| [Aural Vampire](cite.html#universe-aural-vampire) | 14 | 13 | Suis la courbe du croissant rouge jusqu’au néon aux crocs. L’orgue borde la rue de gauche. | **L’éclipse du club** · Choisir le disque noir → Accorder le grand tuyau → Allumer les deux crocs |
| [Beat Banger — Safe Rhythm Studio](cite.html#universe-beat-banger-safe-rhythm-studio) | 14 | 13 | Depuis la portée, remonte entre les deux toms et la cabine puis bifurque vers les baguettes croisées. | **Quatre temps en cabine** · Saisir les baguettes → Fixer la cadence → Vérifier la prise |
| [Big Mouth](cite.html#universe-big-mouth) | 15 | 14 | Longe le damier jusqu’aux portes du gymnase. À gauche, le casier du milieu se reconnaît à sa couleur. | **Avant la sonnerie** · Vérifier l’horaire → Refermer le casier → Déverrouiller le gymnase |
| [Bring Me the Horizon](cite.html#universe-bring-me-the-horizon) | 14 | 14 | Remonte la pointe de la courbe lumineuse depuis le parvis pour atteindre le moniteur entre batterie et ventilateur. | **Le pouls de la salle** · Lire la charge → Relancer la ventilation → Stabiliser le signal |
| [Buckethead](cite.html#universe-buckethead) | 15 | 13 | Repère la roue dentée la plus large. Sa dent du haut pointe entre le manège et le géant mécanique. | **Le géant de la fête** · Retirer un jeton → Débloquer la nacelle → Embrayer la grande roue |
| [Despicer](cite.html#universe-despicer) | 13 | 13 | Contourne les deux failles jusqu’au pont de pierre et vise le voilier à droite du cône de lave. | **La rive des braises** · Choisir le prisme → Raviver le foyer → Larguer les amarres |
| [Die Antwoord](cite.html#universe-die-antwoord) | 14 | 13 | Suis les deux chevrons peints sur le béton puis passe entre les caissons et le fourgon pour trouver les aérosols. | **Les caisses du concert** · Défaire les sangles → Trier les couleurs → Orienter les enceintes |
| [Discipline: The Record of a Crusade](cite.html#universe-discipline-the-record-of-a-crusade) | 16 | 13 | Pars du cachet doré au sol et remonte jusqu’au guichet entre les tiroirs et le grand tampon. | **Le cachet de Saint Arcadia** · Extraire la chemise → Apposer le cachet → Déposer le dossier |
| [Elvira](cite.html#universe-elvira) | 14 | 13 | Choisis la bande de film qui remonte à droite pour rejoindre les bobines près de la marquise. | **Projection à Falwell** · Préparer les entrées → Monter la bobine → Éclairer la marquise |
| [Gushing over Magical Girls — Safe Adult Reinterpretation](cite.html#universe-gushing-over-magical-girls-safe-adult-reinterpretation) | 14 | 13 | Traverse les boucles entrelacées du tapis et cherche l’étoile de la médaille à droite des rubans. | **Le salut aux rubans** · Dérouler les rubans → Centrer la cible → Accrocher la médaille |
| [Haydee — Safe Adaptation](cite.html#universe-haydee-safe-adaptation) | 15 | 13 | Remonte les chevrons entre les deux lignes vertes puis longe la grille pour trouver les portes à flèche. | **La ligne de secours** · Coupler les trois cellules → Dégager la grille → Appeler l’élévateur |
| [Hoshi](cite.html#universe-hoshi) | 15 | 13 | Entre les cercles de pluie, suis les parapluies peints vers la fontaine puis reviens au velours du théâtre. | **Une averse à Paris** · Déployer les toiles → Régler les jets → Lever le rideau |
| [House of 1000 Corpses](cite.html#universe-house-of-1000-corpses) | 15 | 13 | Le grand rayon au nord de l’étoile pointe vers l’automate. La roulotte est à sa droite. | **La clé de l’automate** · Ouvrir la roulotte → Récupérer la clé → Remonter le mécanisme |
| [Italian Brainrot](cite.html#universe-italian-brainrot) | 15 | 13 | Suis les deux bras de lecture du sol vers les platines, entre les bobines et les arcades. | **Un refrain en pièces** · Rembobiner les bandes → Repérer le raccord → Synchroniser les disques |
| [Joker New 52](cite.html#universe-joker-new-52) | 13 | 13 | Pars des gyrophares à droite, suis les losanges au sol et contourne le barrage pour atteindre le char. | **Le char égaré** · Vérifier les gyrophares → Identifier la déviation → Immobiliser le char |
| [Karune Cal](cite.html#universe-karune-cal) | 15 | 13 | Remonte les pistes en dents de scie vers la charpente en croix. Cherche les bulles de la cuve sur sa gauche. | **L’écho de la friche** · Inspecter la vitre → Repérer la poutre → Réorienter l’antenne |
| [Kazaam](cite.html#universe-kazaam) | 13 | 13 | Suis les barres de son jusqu’au poste à poignée puis prends à droite pour trouver l’échelle sous le toit. | **La bande du toit** · Retrouver la fréquence → Arrimer les montants → Localiser l’émetteur |
| [Killer Tomatoes from Outer Space](cite.html#universe-killer-tomatoes-from-outer-space) | 14 | 13 | Depuis les fruits dessinés au sol, passe entre les tubes colorés et le toit transparent de la serre. | **La récolte fugitive** · Compter les tomates → Comparer les couleurs → Fermer la serre |
| [Kyary Pamyu Pamyu](cite.html#universe-kyary-pamyu-pamyu) | 14 | 13 | Les pois étoilés mènent à la chaise suspendue entre les sucettes et l’armoire pastel. | **La chambre sans gravité** · Ouvrir le battant étoilé → Suivre les spirales → Retrouver la chaise |
| [Les Aventures de Saturnin](cite.html#universe-les-aventures-de-saturnin) | 14 | 13 | Prends le pont de gauche vers le moulin et tourne à droite pour rejoindre les marteaux croisés de Popof. | **La roue de Popof** · Choisir la clé → Recaler les aubes → Ranger les marteaux |
| [Les Chevaliers du Fiel](cite.html#universe-les-chevaliers-du-fiel) | 16 | 13 | Compte les emplacements en épi pour repérer le fourgon et le bureau entre les cônes et le parking. | **Le dernier bon de sortie** · Lire le planning → Contrôler le fourgon → Signer le bon |
| [Les Inconnus](cite.html#universe-les-inconnus) | 15 | 13 | Entre les bandes de couleur et la régie, repère les roulettes du canapé puis les bobines de la caméra. | **Silence sur le plateau** · Bloquer les roulettes → Cadrer le salon → Afficher la mire |
| [Les Kassos](cite.html#universe-les-kassos) | 15 | 13 | Suis la file en S jusqu’au distributeur orange, puis cherche le numéro lumineux et la vitre du guichet. | **Le ticket froissé** · Prendre un ticket → Lire le numéro → Présenter le billet |

#### Du plateau de jeu au carrefour des courants

| Centre | Voies | Emprises | Conseil de visite | Épreuve et étapes |
|---|---:|---:|---|---|
| [Little Big](cite.html#universe-little-big) | 10 | 12 | Pars du clavier au bord de la piste framboise et remonte les marches vers le buzzer turquoise avant de rejoindre la roue de loterie. | **La manche éclair** · Relire le décompte → Armer le buzzer → Vérifier la roue |
| [Man with a Mission](cite.html#universe-man-with-a-mission) | 10 | 12 | Suis les empreintes des loups entre la pile d’enceintes et la régie de montagne. La parabole est au-delà du dernier pic éclairé. | **L’écho de la crête** · Préparer le retour → Repérer le sommet → Pointer le récepteur |
| [Marilyn Manson](cite.html#universe-marilyn-manson) | 10 | 12 | Rejoins la mire en suivant les coins du cadre peints au sol. La caméra attend de l’autre côté du grand diaphragme. | **Le point de coupe** · Isoler le canal → Centrer l’iris → Recaler le pied |
| [Marvel Zombies — MCU Animation](cite.html#universe-marvel-zombies-mcu-animation) | 10 | 12 | Prends la file jaune du taxi vide et cherche l’autre véhicule derrière les haubans du pont. | **Le dernier départ** · Compter les taxis → Lire le sens du pont → Inspecter le car |
| [Meet the Feebles](cite.html#universe-meet-the-feebles) | 10 | 12 | Remonte la croix des cordages depuis le piano et passe entre les portants et la malle renforcée. | **Rappel en coulisse** · Accorder le piano → Retrouver les costumes → Fermer la malle |
| [Minions](cite.html#universe-minions) | 10 | 12 | Depuis le coffre à volant rond, longe les engrenages vers le lanceur jaune puis le mandrin de la perceuse. | **Le ressort du coffre** · Noter le cadran → Bloquer la fusée → Ranger le foret |
| [Nicolas et Pimprenelle](cite.html#universe-nicolas-et-pimprenelle) | 10 | 12 | Longe la courbe de sable depuis le nuage jusqu’au croissant au-dessus du balcon et cherche la cloche en contrebas. | **Le sable du soir** · Recueillir la poussière → Observer le croissant → Étouffer la cloche |
| [Onechanbara](cite.html#universe-onechanbara) | 10 | 12 | Pars de la rame et suis le double rail fluorescent vers la descente du métro. Le mât des directions indique la sortie. | **L’heure du dernier train** · Lire la destination → Vérifier l’escalier → Repérer la sortie |
| [Pee-wee](cite.html#universe-pee-wee) | 10 | 12 | Longe le grand huit peint sur le sol depuis la boîte à outils. La bicyclette rouge domine la jonction des deux roues. | **La roue libre** · Choisir une clé → Ajuster le pédalier → Tester le pavillon |
| [Peepoodo — Safe Educational Adaptation](cite.html#universe-peepoodo-safe-educational-adaptation) | 10 | 12 | Choisis la boucle aux grands crayons et suis la ligne de pétales jusqu’aux cinq pastilles du tableau, puis au carnet ouvert. | **La leçon en couleurs** · Trier les craies → Relier les couleurs → Ouvrir le carnet |
| [Postal](cite.html#universe-postal) | 10 | 12 | Prends la file en lacets depuis le réfrigérateur et repère le toit rayé de la boutique avant de sortir par les chariots. | **À court de lait** · Vérifier le frigo → Compter les caisses → Dégager le chariot |
| [Queen Bee](cite.html#universe-queen-bee) | 10 | 12 | Suis les losanges au sol entre le micro et le triptyque doré. Les costumes se trouvent derrière la pointe suivante. | **La doublure de verre** · Placer le micro → Comparer les reflets → Choisir la tenue |
| [Repo! The Genetic Opera](cite.html#universe-repo-the-genetic-opera) | 10 | 12 | Passe devant les tuyaux de l’orgue puis remonte les nervures de l’éventail pour trouver les trois loges avant le masque. | **L’appel des loges** · Retrouver l’accord → Compter les loges → Récupérer le masque |
| [Rick Astley](cite.html#universe-rick-astley) | 10 | 12 | Suis les chevrons entre le gramophone et la grande ogive bleue. L’autre diagonale du bal conduit au piano. | **Le parquet du bal** · Orienter le pavillon → Repérer les vitraux → Compter les touches |
| [Rocky Horror Picture Show](cite.html#universe-rocky-horror-picture-show) | 10 | 12 | Traverse le damier depuis les bobines vers le rideau cramoisi, puis suis les reflets roses jusqu’au grand fauteuil. | **Faux départ au bal** · Observer les spirales → Vérifier le rideau → Réserver le fauteuil |
| [Samantha Oups!](cite.html#universe-samantha-oups) | 10 | 12 | Depuis le téléviseur, prends le tapis qui évite la cloison du salon. Le téléphone attend derrière la porte turquoise. | **Le quiproquo du salon** · Lire la chaîne → Regarder les coussins → Décrocher le combiné |
| [Sartorius Stedim Biotech](cite.html#universe-sartorius-stedim-biotech) | 10 | 12 | Reste sur le parvis dallé entre le groupe de pins et la grande vitre claire. Suis la limite de l’ombre pour trouver le banc. | **Les ombres du parvis** · Évaluer l’ombre → Lire le reflet → Trouver le banc |
| [Sausage Party](cite.html#universe-sausage-party) | 10 | 12 | Emprunte la première file depuis le chariot et longe les barres rouges qui mènent de la pyramide de conserves à la vitrine froide. | **Le détour du panier** · Prendre le chariot → Comparer les rangées → Trouver le rayon froid |
| [Scary Movie](cite.html#universe-scary-movie) | 10 | 12 | Au téléphone, remonte vers les fenêtres jaunes du perron et suis la guirlande qui mène aux enceintes. | **Le message noyé** · Décrocher le téléphone → Vérifier la porte → Baisser les enceintes |
| [Shaka Ponk](cite.html#universe-shaka-ponk) | 10 | 12 | Remonte le lacet vert depuis la batterie jusqu’à l’arbre aux moniteurs puis longe les câbles vers la console. | **La liane de secours** · Régler la batterie → Allumer la canopée → Basculer la console |
| [Sinister](cite.html#universe-sinister) | 10 | 12 | Depuis la malle, suis les trous carrés de la pellicule dans le halo du projecteur et dirige-toi vers les bobines. | **La boîte sans date** · Chercher dans la malle → Vérifier la lumière → Classer les bobines |
| [Skibidi](cite.html#universe-skibidi) | 10 | 12 | Fais le tour des cônes de visée depuis la caméra. Au pied de la tour, longe les plots orange pour trouver la parabole. | **L’angle oublié** · Lire le viseur → Inspecter la tour → Vérifier la parabole |
| [Slender Man](cite.html#universe-slender-man) | 10 | 12 | Entre les pins, suis les coins de papier pâle vers les anciennes douches. Le chemin tourne ensuite vers la réserve d’eau. | **Les papiers humides** · Examiner les troncs → Examiner les carreaux → Trouver la cuve |
| [Soldier of Fortune](cite.html#universe-soldier-of-fortune) | 10 | 12 | Descends les marches jusqu’à la bande jaune du quai. Le rail qui passe devant le tunnel te ramène à la rame. | **Le changement de quai** · Lire le palier → Relever le signal → Vérifier la rame |
| [Spermageddon](cite.html#universe-spermageddon) | 10 | 12 | Pars de l’étoile suspendue et suis le ruban turquoise autour de la perle jusqu’au globe irisé. | **Le flot des couleurs** · Repérer l’étoile → Aligner la conque → Suivre le globe |

#### De la fête de quartier à la mission de Matul

| Centre | Voies | Emprises | Conseil de visite | Épreuve et étapes |
|---|---:|---:|---|---|
| [Spoof Movie](cite.html#universe-spoof-movie) | 10 | 12 | Suis la diagonale du capot jusqu’aux deux membranes roses puis descends entre les faisceaux vers la platine. | **Deux capots et une platine** · Retrouver la pochette oubliée → Remettre le disque en place → Régler les basses du croisement |
| [Spy Fox](cite.html#universe-spy-fox) | 12 | 12 | Remonte la pointe du V entre la cuve et le poste de contrôle pour atteindre la clayette aux cinq bouteilles. | **L’envoi en trop** · Peser la livraison → Isoler la cinquième bouteille → Transmettre le numéro de lot |
| [Squirrel with a Gun](cite.html#universe-squirrel-with-a-gun) | 10 | 12 | Pars du bassin au sud-ouest, longe la double fourche en terre et remonte jusqu’au balcon du grand chêne. | **La cache sous le chêne** · Repérer le reflet doré → Ramasser le gland → Le hisser au balcon |
| [Stan Helsing](cite.html#universe-stan-helsing) | 10 | 12 | Coupe par le passage en losange entre les maisons puis suis les pointillés jusqu’aux trois sourires. | **Les lanternes de garde** · Retirer les trois mèches → Prendre une flamme → Éclairer les sourires |
| [Stellar Dream — Safe Colony Mission](cite.html#universe-stellar-dream-safe-colony-mission) | 12 | 12 | Remonte la coursive centrale sous la planète puis emprunte le bras droit vers la console cyan. | **Les trois orbites** · Cadrer les crêtes nuageuses → Relever l’ombre du globe → Comparer les deux mesures |
| [Superhero Movie](cite.html#universe-superhero-movie) | 12 | 12 | Passe entre les ailettes du toit et la parabole, puis remonte la chicane vers la citerne sur pilotis. | **L’ombre aux quatre ailes** · Suivre le reflet du toit → Localiser l’ombre sur les lattes → Confirmer le passage |
| [Tanya the Evil](cite.html#universe-tanya-the-evil) | 10 | 12 | Rejoins les madriers sous la nacelle puis bifurque vers le hangar au bord des nuages. | **La brèche dans les nuages** · Observer la trouée → Annoncer l’accalmie → Ouvrir le carnet de vol |
| [Tenacious D](cite.html#universe-tenacious-d) | 12 | 12 | Depuis le médiator du sud, remonte entre les deux faisceaux et cherche la grille argentée du micro. | **Le dernier rappel** · Récupérer le médiator → Brancher l’ampli → Lancer le duel |
| [Terrifier](cite.html#universe-terrifier) | 11 | 12 | Compte les losanges au sol en partant du guichet et remonte depuis le deuxième vers les miroirs. | **Entrée jumelle** · Récupérer un billet double → Identifier la nacelle reflétée → Retrouver son reflet exact |
| [The Amazing Patate Show](cite.html#universe-the-amazing-patate-show) | 12 | 12 | Rejoins les repères de ruban au sol puis vise les deux bobines entre le projecteur et le fond blanc. | **Une prise en blanc** · Retrouver le chapeau → Remettre le fond blanc → Cadrer la scène |
| [The Binding of Isaac: Rebirth](cite.html#universe-the-binding-of-isaac-rebirth) | 12 | 12 | Traverse le couloir en escalier qui longe le cellier et suis le reflet du filament jusqu’aux poutres. | **Lueur sous la porte** · Prendre la petite clé → Chercher le fusible → Rallumer la cave |
| [The Darkness](cite.html#universe-the-darkness) | 13 | 12 | Suis les deux rails de la ligne du nord et retrouve les phares entre le guichet et l’extracteur. | **L’ombre du terminus** · Vérifier le dernier départ → Compter les lampes actives → Signaler le retour de la rame |
| [The Expendables](cite.html#universe-the-expendables) | 11 | 12 | Prends la rampe près du canot et coupe la cour par la ligne oblique qui mène à l’hélice. | **La liaison insulaire** · Relever le numéro du canot → Retrouver les bagages → Préparer le départ |
| [The Horribly Slow Murderer](cite.html#universe-the-horribly-slow-murderer) | 10 | 12 | Remonte la faïence depuis la marmite puis quitte la diagonale au niveau du grand couvert argenté. | **Le bruit du tiroir** · Contrôler le couvercle → Compter les couverts → Ranger la cuillère |
| [The Purge](cite.html#universe-the-purge) | 12 | 12 | Remonte la cour rectangulaire jusqu’au volet à lames entre la maison et les moniteurs. | **Les volets muets** · Vérifier la batterie → Écouter le signal de fin → Relever le volet |
| [The Silence of the Lambs](cite.html#universe-the-silence-of-the-lambs) | 13 | 12 | Compte les traverses du couloir depuis l’ouest et remonte la troisième jusqu’à la vitre verte. | **Le registre des visites** · Retrouver le registre → Annoncer la visite → Contrôler le son au parloir |
| [Tommy Heavenly6](cite.html#universe-tommy-heavenly6) | 13 | 12 | Traverse en diagonale le tapis des vitraux et remonte la ligne centrale vers la rosace. | **La nef en couleurs** · Choisir le ruban → Nouer les bouquets → Suivre le reflet rose |
| [Torbahead](cite.html#universe-torbahead) | 10 | 12 | Suis la boucle de gauche du huit jusqu’au cadran, puis ressors par la boucle de droite vers l’écran. | **Encore un bonjour** · Prendre la clé → Remonter le ressort → Contrôler le retour à l’image |
| [Trololo](cite.html#universe-trololo) | 11 | 12 | Suis les paliers depuis la droite et remonte les marches sous les globes de lumière. | **Un direct sans paroles** · Pointer les lampes → Vérifier le cadre → Marquer la marche du départ |
| [Ultra Vomit](cite.html#universe-ultra-vomit) | 10 | 12 | Quitte le sentier de la batterie pour rejoindre les troncs liés sous la voûte des sapins. | **Rappel dans les branches** · Retrouver la rallonge → Rétablir le retour → Allumer les projecteurs |
| [Universal Soldier](cite.html#universe-universal-soldier) | 11 | 12 | Remonte la voie centrale et repère les deux essieux sous les vitres givrées du convoi. | **Le givre du convoi** · Lire la température → Contrôler la ventilation → Vérifier le double vitrage |
| [VelociPastor](cite.html#universe-velocipastor) | 12 | 12 | Coupe la ruelle par les diagonales du marché pour rejoindre la façade de briques et ses deux lanternes. | **Le chemin de papier** · Choisir les lanternes → Récupérer les bougies → Éclairer le porche |
| [Within Temptation](cite.html#universe-within-temptation) | 12 | 12 | Suis les racines qui encerclent la boucle de pierre et vise le panneau lumineux entre les lianes. | **La lumière sous les feuilles** · Réveiller la cellule → Vérifier les lignes de lumière → Retrouver le motif sous les lianes |
| [Wrong Turn](cite.html#universe-wrong-turn) | 11 | 12 | À la bifurcation, laisse la piste des voitures sur ta droite et vise la cabine à barreaux croisés. | **Le détour de la vigie** · Repérer le toit du guet → Relever le bon embranchement → Prévenir le bivouac |
| [Zombi](cite.html#universe-zombi) | 11 | 12 | Remonte les planches depuis le canot et tourne entre les palmiers et le muret vers les marches de la mission. | **L’appel de Matul** · Relever la ligne de marée → Identifier la cloche → Annoncer le retour au rivage |

### De l’aire de départ aux remparts de l’atelier

Ces 50 nouveaux centres réunissent **614 voies**, **722 emprises** et **722 décors indépendants**. Avec les 50 versions ouvertes des passages, la série fournit 772 PNG centraux. Les deux décors du pourtour de chaque quartier portent le total de ce lot à 872 PNG.

Les 50 lieux ont chacun un parcours de trois actions et un premier panorama raconté dans les deux langues. Dans **Panoramas racontés**, cherche « journal des retards » ou « crossing index ». Le titre et les trois actions de chaque épreuve sont indiqués dans la dernière colonne.

#### Du tarmac aux rizières

| Univers | Voies | Emprises | Repères de visite | Parcours en jeu |
|---|---:|---:|---|---|
| [Adoprixtoxis](cite.html#universe-adoprixtoxis) | 12 | 16 | Depuis le radar, suis les feux orange du tarmac jusqu’à la rampe et garde le mât à trois lampes sur ta droite. | **Un écho de trop** · Repérer l’écho → Allumer le dernier feu → Abaisser la rampe |
| [Digimon Celestial Rift](cite.html#universe-digimon-celestial-rift) | 13 | 15 | Pour rejoindre l’arche d’or blanc, remonte les liens de la constellation depuis l’étoile centrale entre les deux ailes du pont. | **La constellation brisée** · Choisir le prisme → Aligner les orbites → Compléter l’étoile |
| [Dynamite Duke](cite.html#universe-dynamite-duke) | 12 | 15 | Longe la rangée de caisses bleues depuis le sud et prends le couloir entre le mirador et la porte rayée du bunker. | **Relève au bunker** · Compter les caisses → Signaler le convoi → Lever le verrou |
| [Evolution](cite.html#universe-evolution) | 13 | 15 | Suis la courbe ocre jusqu’aux aiguilles violettes puis cherche la lumière qui filtre entre les deux moitiés de la météorite. | **Une lumière sous la roche** · Repérer l’éclat → Comparer les reflets → Relever la lueur |
| [Evolution: The Animated Series](cite.html#universe-evolution-the-animated-series) | 14 | 16 | Dans la cour, repère la tente turquoise entre le microscope et le tube éclairé puis sors par l’allée qui coupe l’anneau en deux. | **Le reflet du Genus** · Régler la lentille → Noter les couleurs → Classer le relevé |
| [MDK](cite.html#universe-mdk) | 12 | 16 | Remonte le ruban métallique entre les baies du pont et vise le reflet bleu du grand hublot derrière le gyroscope rouge. | **L’ombre du géant** · Stabiliser le gyroscope → Pointer la lunette → Tracer la silhouette |
| [Nemesis — Awaken Realms](cite.html#universe-nemesis-awaken-realms) | 13 | 16 | Depuis le sas octogonal, suis les veilleuses jusqu’aux trois capsules et longe le mur de droite pour trouver le moniteur. | **Un réveil sans équipage** · Vérifier le tracé → Compter les capsules → Sceller le sas |
| [R.E.P.O.](cite.html#universe-r-e-p-o) | 12 | 15 | Prends le couloir du vase, passe devant le chariot de verres et remonte jusqu’au cadran de la balance pour éviter les palettes. | **Le prix du verre** · Examiner le vase → Vérifier le poids → Caler le chargement |
| [Sanctum](cite.html#universe-sanctum) | 12 | 15 | Contourne le noyau par la chicane ouest et suis les lignes turquoise pour retrouver la brèche lumineuse du mur. | **Le souffle de la Porte** · Lire la pression → Alimenter le noyau → Rétablir la barrière |
| [The Creator](cite.html#universe-the-creator) | 12 | 15 | Depuis la maison sur pilotis, suis la digue de terre vers la vanne puis tourne à droite pour longer la grande roue d’irrigation. | **L’eau entre les digues** · Orienter la roue → Ouvrir la vanne → Contrôler les pousses |

#### Salles de concert et places en musique

| Univers | Voies | Emprises | Repères de visite | Parcours en jeu |
|---|---:|---:|---|---|
| [Babymetal](cite.html#universe-babymetal) | 14 | 15 | Depuis le gong, suis les deux courbes rouges du parvis pour retrouver la sphère à droite des pointes du portail. | **Le réveil des orbites** · Frapper le gong → Aligner la sphère → Éclairer les pointes |
| [Band-Maid](cite.html#universe-band-maid) | 13 | 15 | Le croisement des tapis ramène à l’escalier de piano entre les rideaux rubis et saphir. | **Le service du rappel** · Faire infuser le thé → Préparer la desserte → Sonner le rappel |
| [Bigflo & Oli](cite.html#universe-bigflo-oli) | 14 | 14 | Repère les huit colonnes et l’horloge de la place, puis longe les briques roses vers la voûte grise du Zénith. | **Deux voix sous la voûte** · Choisir l’affiche → Tester les micros → Allumer la marquise |
| [Deadmau5](cite.html#universe-deadmau5) | 15 | 15 | Les deux rails en diagonale reprennent les couleurs du cube et se rejoignent sous son arête blanche. | **L’arête blanche** · Lire les courbes → Régler le moteur → Aligner les faces |
| [Eminem](cite.html#universe-eminem) | 13 | 15 | Depuis le palier ouest, suis le câble des platines pour gagner le cercle de lumière sous la voûte du micro. | **La prise de minuit** · Caler le disque → Essayer le micro → Lancer la bande |
| [Ghost](cite.html#universe-ghost) | 18 | 15 | Place-toi entre les deux bas-côtés pour remonter les rais rouges jusqu’aux trois lancettes de la nef. | **Les voix de la nef** · Armer les soufflets → Accorder les tuyaux → Sonner le bourdon |
| [Ladybaby](cite.html#universe-ladybaby) | 11 | 14 | Remonte la file des lanternes depuis le chaudron jusqu’aux paniers de bambou pour trouver la boutique aux rubans. | **La fournée du matin** · Remuer la pâte → Cuire les manjū → Nouer les boîtes |
| [Nightwish](cite.html#universe-nightwish) | 14 | 14 | Au croisement des pistes de neige, les lampes du manège dessinent un cercle sous la grande roue. | **Le tour de minuit** · Prendre un billet → Remonter la boîte → Lancer le manège |
| [Skrillex](cite.html#universe-skrillex) | 15 | 14 | La grue à aimant et la rampe verte se font face de chaque côté des deux pistes en zigzag. | **La scène de ferraille** · Lever une épave → Aplatir la coque → Caler le plateau |
| [Vocaloid](cite.html#universe-vocaloid) | 14 | 14 | Depuis les touches du clavier de rue, suis les bandes du passage central pour voir l’onde bicolore au-dessus du carrefour. | **Le refrain de lumière** · Jouer un accord → Centrer le losange → Projeter l’onde |

#### Du bar de Chicago à la cour de l’hacienda

| Univers | Voies | Emprises | Repères de visite | Parcours en jeu |
|---|---:|---:|---|---|
| [Early Edition](cite.html#universe-early-edition) | 11 | 14 | Suis les feuilles crème depuis le distributeur rouge jusqu’à la porte du bar, juste avant l’horloge du métro. | **Une minute avant la une** · Ramasser le journal → Vérifier l’heure → Prévenir la rédaction |
| [Fantomas](cite.html#universe-fantomas) | 12 | 14 | Depuis la lucarne à double vitrage, traverse les pontons sous les six pots de cheminée pour rejoindre la parabole. | **Le signal des toits** · Sortir le récepteur → Orienter la parabole → Relayer le message |
| [La Petite Histoire de France](cite.html#universe-la-petite-histoire-de-france) | 11 | 14 | Cherche les cinq traits sur le comptoir entre la pile de tonneaux et la marmite suspendue. | **Le ragoût des voyageurs** · Prendre la commande → Remuer la marmite → Servir les assiettes |
| [Last Action Hero](cite.html#universe-last-action-hero) | 11 | 14 | La bande de pellicule guide le regard de la cabine à deux bobines vers le billet doré à droite de l’écran. | **La séance impossible** · Récupérer la bobine → Charger le projecteur → Aligner les étoiles |
| [Les Tuche](cite.html#universe-les-tuche) | 13 | 14 | Rejoins le point de penalty entre la maison à volets verts et le kiosque surmonté d’un cornet de frites. | **Le penalty de Bouzolles** · Lacer les crampons → Gonfler le ballon → Viser la lucarne |
| [Rocky](cite.html#universe-rocky) | 12 | 14 | Remonte les chevrons blancs et suis la branche rouge de l’allée étoilée pour trouver le gong à gauche du ring. | **Les préparatifs du championnat** · Contrôler la pesée → Serrer les gants → Frapper le gong |
| [Sharknado](cite.html#universe-sharknado) | 12 | 14 | Quitte les planches de la grande roue au panneau jaune et longe la bretelle vers la bouée rayée. | **La vedette de secours** · Détacher la bouée → Amorcer le moteur → Larguer les amarres |
| [Skyline](cite.html#universe-skyline) | 13 | 14 | Depuis les jumelles à droite de la colonne bleue, vise le pavillon rouge au bout du ponton. | **L’écho de la marina** · Observer le faisceau → Hisser le signal → Déployer les voiles |
| [The Da Vinci Code](cite.html#universe-the-da-vinci-code) | 11 | 14 | Suis les losanges du parquet depuis la pyramide vitrée jusqu’au médaillon sous les trois tableaux. | **Les trois étoiles du Louvre** · Relever les étoiles → Comparer les cadres → Consigner la solution |
| [Zorro](cite.html#universe-zorro) | 10 | 14 | Face aux trois arcades, prends à droite sous la cloche puis descends vers le puits couvert de tuiles. | **L’eau des écuries** · Remonter le seau → Remplir l’abreuvoir → Ouvrir les boxes |

#### Falaises, enclos et forêts

| Univers | Voies | Emprises | Repères de visite | Parcours en jeu |
|---|---:|---:|---|---|
| [Commando](cite.html#universe-commando) | 10 | 15 | Depuis le bassin, prends l’allée de droite entre les massifs de fleurs puis longe la galerie jusqu’à la fontaine du jardin. | **L’eau de la villa** · Trouver l’arrivée d’eau → Régler les deux jets → Arroser les roses |
| [Heart Eyes](cite.html#universe-heart-eyes) | 9 | 14 | Remonte les faisceaux de phares et passe sous la ligne de cœurs pour rejoindre le café à gauche de l’écran. | **La séance de minuit** · Retirer le billet → Charger la bobine → Cadrer la pleine lune |
| [Heavy Metal 2000](cite.html#universe-heavy-metal-2000) | 11 | 15 | Suis les rails entre les plaques aux cristaux roses puis monte au treuil à droite de la citadelle. | **Le lot d’Eden** · Repérer le filon rose → Charger le wagonnet → Aiguiller le convoi |
| [Kung Pow](cite.html#universe-kung-pow) | 9 | 14 | Entre les deux chutes, traverse la cour ronde et prends le ponton de gauche pour retrouver le grand gong de bronze. | **Le salut des cascades** · Donner le départ → Tester les trois bras → Frapper le gong |
| [Metal: Hellsinger](cite.html#universe-metal-hellsinger) | 12 | 14 | Quitte la piste de braises par l’est pour longer les tuyaux enflammés et redescendre au gong par les gradins. | **Le contretemps de feu** · Battre la mesure → Accorder les graves → Donner le contretemps |
| [Overgrowth](cite.html#universe-overgrowth) | 10 | 14 | Depuis la maison aux drapeaux blancs, suis les cordes du pont vers l’ouest pour trouver le moulin au-dessus de l’eau. | **Les cordes du village** · Choisir un cordage → Nouer la corde de cloche → Hisser le drapeau blanc |
| [Redneck Rampage](cite.html#universe-redneck-rampage) | 9 | 14 | Les traces de poules traversent les ornières devant les portes rouges et conduisent à la boîte aux lettres près du puits. | **La dernière botte** · Sangler le ballot → Charger la remorque → Rentrer le foin |
| [Rubber](cite.html#universe-rubber) | 11 | 14 | Repère la bande noire du côté des pompes et suis sa boucle autour de la piscine jusqu’au balcon du motel. | **L’empreinte solitaire** · Observer les crampons → Relever la première trace → Marquer la fin de piste |
| [Siren Head](cite.html#universe-siren-head) | 9 | 15 | Suis le câble noir vers l’ouest en passant près du boîtier à voyant rouge pour remonter jusqu’à la cabane radio. | **La ligne dans la brume** · Régler le récepteur → Contrôler le voyant → Isoler la fréquence |
| [The Wild Thornberrys](cite.html#universe-the-wild-thornberrys) | 9 | 14 | Depuis le fourgon, descends entre les ornières puis suis les traces de pattes vers l’ouest pour rejoindre la mare. | **La piste des acacias** · Repérer la mare → Préparer l’objectif → Photographier les traces |

#### Halls, classes et passages secrets

| Univers | Voies | Emprises | Repères de visite | Parcours en jeu |
|---|---:|---:|---|---|
| [Hazbin Hotel](cite.html#universe-hazbin-hotel) | 13 | 14 | Depuis la baie écarlate, suis les losanges du tapis vers le piano puis remonte par le salon pour voir la grille de l’ascenseur. | **La valise sans chambre** · Vérifier les loquets → Retrouver le cachet → Rendre la clef |
| [Helluva Boss](cite.html#universe-helluva-boss) | 13 | 14 | Le fil rose du téléphone mène aux contrats en attente et les chevrons du sol dessinent la file en S devant le guichet. | **Dernier contrat du soir** · Prendre l’appel → Poser le cachet → Glisser le contrat |
| [Negima](cite.html#universe-negima) | 13 | 14 | Suis la racine qui soulève les dalles vers la gauche pour atteindre l’horloge puis le pont rouge du ruisseau. | **La cloche de la 3-A** · Lire l’horaire → Vérifier l’heure → Sonner la rentrée |
| [Police Squad](cite.html#universe-police-squad) | 13 | 14 | Suis les semelles du couloir jusqu’aux repères jaunes et compare la banane sous verre à la toise penchée. | **Le témoin à peau jaune** · Relever l’étiquette → Redresser la toise → Taper la déposition |
| [Re-Animator](cite.html#universe-re-animator) | 13 | 14 | Les reflets verts traversent la galerie des tiroirs et rejoignent le coude du couloir près de la lampe de garde. | **La ronde de minuit** · Lire le registre → Relever l’heure → Vérifier les étiquettes |
| [Richard au pays des livres magiques](cite.html#universe-richard-au-pays-des-livres-magiques) | 15 | 14 | Pars de la rose des vents et suis le tapis rouge entre les ailes violette et verte jusqu’au navire de papier. | **Un cap entre les pages** · Dérouler le message → Repérer la croix → Hisser le fanion |
| [Rosario + Vampire](cite.html#universe-rosario-vampire) | 12 | 14 | Depuis le lampion rose de l’abribus, suis la ligne pointillée vers la droite pour faire le tour du terminus sous la tour. | **Le dernier car** · Vérifier le départ → Récupérer le cartable → Déposer le cartable |
| [Shadow Man](cite.html#universe-shadow-man) | 13 | 14 | Entre les deux filets turquoise du sol, regarde les ogives de la nef se resserrer autour de la fente bleue. | **L’accord des profondeurs** · Tenir une note → Compter les ondes → Frapper le bourdon |
| [Spawn](cite.html#universe-spawn) | 13 | 14 | À droite de la rosace verte, suis les briques luisantes vers la citerne et cherche le passage couvert entre les entrepôts. | **Le reflet impossible** · Repérer la fuite → Suivre la lueur → Examiner la rosace |
| [Spy Kids](cite.html#universe-spy-kids) | 15 | 14 | Les boucles bleues mènent au submersible jaune à gauche et à la fusée à droite, avec l’atelier au creux des deux roues. | **Un cran de travers** · Choisir le pignon → Ajuster la pince → Emboîter le pignon |

### Des bureaux d’Usseewa aux écluses de Tromaville

Ces 50 centres réunissent **617 voies**, **734 emprises** et **734 décors indépendants**. En comptant les 50 versions ouvertes des passages, la série fournit 784 PNG centraux. Les deux décors du pourtour de chaque quartier portent le total de ce lot à 884 PNG.

Les 50 lieux ont chacun un parcours de trois actions et un premier panorama raconté dans les deux langues. Dans **Panoramas racontés**, cherche « registre de la 3-3 » ou « jade inscriptions ». Les indications de visite décrivent le décor. La dernière colonne donne les interactions dans leur ordre de jeu.

#### Des baies vitrées aux gradins

| Univers | Voies | Emprises | Repères de visite | Parcours en jeu |
|---|---:|---:|---|---|
| [Ado](cite.html#universe-ado) | 13 | 14 | Traverse la passerelle vitrée entre les tours pour distinguer la fenêtre dorée au milieu des bandes rouges des bureaux. | **La fenêtre de veille** · Relever le signal → Inverser le faisceau → Identifier le bureau |
| [Another](cite.html#universe-another) | 13 | 16 | Sur le palier de la 3-3, compare les deux tableaux de présence entre les casiers et la porte de la salle vide. | **L’absence en 3-3** · Compter les inscrits → Comparer les appels → Marquer la porte |
| [Bella Poarch](cite.html#universe-bella-poarch) | 18 | 15 | Suis les bobines de fil le long de la chaîne des mannequins jusqu’au poste de couture de la fabrique. | **Réglage de la chaîne** · Débrayer le bras → Retendre le fil → Relancer la chaîne |
| [Bible Black](cite.html#universe-bible-black) | 14 | 17 | Au-delà des rayonnages circulaires de la réserve, cherche le grand registre au pied de l’escalier scellé. | **L’inventaire clos** · Relever la cote → Comparer les sceaux → Déchiffrer le verrou |
| [Billie Eilish](cite.html#universe-billie-eilish) | 15 | 15 | Emprunte le couloir blanc entre les cloisons colorées pour découvrir la paroi jaune au dernier virage de la chicane. | **Le code des trois portes** · Lire le bleu → Accorder le vert → Confirmer le corail |
| [Black Eyed Peas](cite.html#universe-black-eyed-peas) | 17 | 16 | Depuis la régie du studio, observe les trois faisceaux de lumière qui convergent sur le grand écran blanc. | **La convergence des faisceaux** · Orienter la source → Régler le miroir → Tester la projection |
| [Blackpink](cite.html#universe-blackpink) | 16 | 15 | Entre les lotus et les pierres du jardin, retrouve la scène du geomungo en passant sous la grande arche. | **Les accords du jardin** · Frapper le cercle → Pincer le losange → Tenir le triangle |
| [Daft Punk](cite.html#universe-daft-punk) | 14 | 15 | Depuis le bord de la scène, repère les arêtes sombres de la pyramide qui séparent les rangées de diodes. | **Courant de crête** · Armer le circuit → Raccorder le relais → Allumer le sommet |
| [Gorillaz](cite.html#universe-gorillaz) | 16 | 15 | Longe les filets de la plage de débris pour retrouver le disque échoué entre les flotteurs et la barge du studio. | **La barge prisonnière** · Dénouer la maille → Libérer le flotteur → Hisser le filet |
| [Guns N Roses](cite.html#universe-guns-n-roses) | 17 | 15 | Du haut de la coursive, compte les blocs de sièges qui entourent la pelouse entre les projecteurs du stade. | **Les places dorées** · Pointer la place A → Régler le faisceau → Isoler la place C |

#### Plateaux, places et coulisses

| Univers | Voies | Emprises | Repères de visite | Parcours en jeu |
|---|---:|---:|---|---|
| [How to Make a Monster](cite.html#universe-how-to-make-a-monster) | 11 | 14 | À hauteur de l’objectif central, compare les marques du plateau avec celles qui bordent le rail de capture. | **Le cadre témoin** · Fixer la première mire → Mesurer la parallaxe → Calibrer la caméra |
| [Indila](cite.html#universe-indila) | 11 | 14 | En faisant le tour du kiosque, cherche la coupole de l’immeuble d’angle au croisement des boulevards. | **L’eau du carrefour** · Repérer le ruissellement → Dévier l’eau → Dégager la grille |
| [Korn](cite.html#universe-korn) | 12 | 14 | Arrête-toi à la dernière case de marelle pour voir le bord de la fosse entre le toboggan et les balançoires. | **Le chemin de la fosse** · Aligner la balançoire → Repérer la pente → Baliser le bord |
| [Lady Gaga](cite.html#universe-lady-gaga) | 12 | 14 | D’un escalier à l’autre, observe la silhouette du cristal au milieu des harpes qui encadrent la place. | **Le cristal de pluie** · Ouvrir la vanne → Accorder le débit → Lire les reflets |
| [Lil Nas X](cite.html#universe-lil-nas-x) | 12 | 14 | Descends la rampe depuis le disque solaire pour suivre le changement de couleur entre le marbre clair et le gouffre. | **Deux ombres à midi** · Mesurer le disque → Reporter l’ombre → Aligner les arches |
| [Linkin Park](cite.html#universe-linkin-park) | 10 | 14 | Explore les trois lits de pierre au pied du monument pour voir l’anneau se détacher sur la poussière du désert. | **Les lits de pierre** · Copier le tracé → Mesurer la dalle → Recomposer l’anneau |
| [MagiC JacK](cite.html#universe-magic-jack) | 12 | 14 | Depuis la tribune du tribunal, retrouve le banc des témoins en suivant l’allée qui longe les dossiers empilés. | **L’heure de l’audience** · Ouvrir le dossier → Vérifier l’heure → Déposer la preuve |
| [Michael Jackson](cite.html#universe-michael-jackson) | 11 | 14 | Avance depuis le guichet du Palace jusqu’à la grille du cimetière pour voir les barreaux sous les ampoules de la marquise. | **La dernière séance** · Lire le billet → Rallumer le fronton → Vérifier la grille |
| [Moonwalker](cite.html#universe-moonwalker) | 12 | 13 | Derrière les banquettes du Club 30, cherche le meilleur angle sur la piste entre le piano et le comptoir. | **Le pas manquant** · Retrouver la partition → Rejouer les notes → Marquer le dernier pas |
| [Noelle Perna](cite.html#universe-noelle-perna) | 11 | 13 | Sous l’auvent jaune du bar, retrouve la chaise qui fait face à la ruelle entre les volets turquoise et l’estrade. | **La balance du café** · Brancher l’ampli → Tester le retour → Ouvrir le micro |

#### Prismes, machines et maquettes

| Univers | Voies | Emprises | Repères de visite | Parcours en jeu |
|---|---:|---:|---|---|
| [Nyan Cat](cite.html#universe-nyan-cat) | 12 | 14 | Gravis les escaliers de pixels qui relient les sept couleurs du ciel entre l’île de gâteau et l’observatoire. | **La couleur perdue** · Observer la traîne → Extraire la nuance → Aligner le prisme |
| [Oliver Tree](cite.html#universe-oliver-tree) | 13 | 14 | Redescends de la rampe en bois par les lacets de la piste jusqu’au monte-charge qui dessert les silos. | **La remontée** · Pointer la descente → Baliser la sortie → Relancer le treuil |
| [PSY](cite.html#universe-psy) | 12 | 14 | Au bout des allées de service jaunes, cherche le carré de lumière bleue entre les voitures et les projecteurs. | **Les reflets du garage** · Relever la plaque → Comparer les reflets → Valider le numéro |
| [Rammstein](cite.html#universe-rammstein) | 12 | 14 | Depuis la console de mixage, suis l’avenue métallique jusqu’aux deux pylônes en feu qui marquent l’accès aux coulisses. | **Avant les flammes** · Inspecter la tour ouest → Tester la tour est → Autoriser la régie |
| [Rob Zombie](cite.html#universe-rob-zombie) | 13 | 14 | Dans la lumière des ampoules du tunnel, retrouve le bolide violet entre la voûte noire et le carrousel de cuivre. | **La roue du tunnel** · Couper le moteur → Aligner les dents → Caler le carrousel |
| [Seaman](cite.html#universe-seaman) | 12 | 14 | Depuis le canapé du salon, compare les trois vitres de l’aquarium en suivant la courbe de la moquette. | **La fuite du salon** · Observer les remous → Éclairer les bulles → Colmater la vitre |
| [Shakira](cite.html#universe-shakira) | 13 | 14 | Suis l’une des passerelles jumelles jusqu’à la cage blanche dont l’ombre s’étire entre deux escaliers métalliques. | **Ombre de lune** · Orienter la parabole → Lire la phase → Aligner les barreaux |
| [Splice](cite.html#universe-splice) | 13 | 14 | Depuis les bacs de la serre, cherche les symboles qui surmontent les trois vitres vert d’eau du laboratoire. | **La serre isolée** · Lire le premier motif → Superposer les reflets → Transmettre le code |
| [Sub Urban](cite.html#universe-sub-urban) | 12 | 14 | Monte l’escalier des jouets pour comparer la largeur de sa dernière marche à celle du berceau sous la fenêtre de travers. | **La cour impossible** · Compter les marches → Mesurer le berceau → Vérifier la perspective |
| [Subverse — Safe Galactic Rebellion](cite.html#universe-subverse-safe-galactic-rebellion) | 12 | 14 | Près du sas hexagonal, compare les postes de bâbord et de tribord qui encadrent la coursive en fer à cheval. | **Le pont déployé** · Alimenter bâbord → Alimenter tribord → Déployer la passerelle |

#### Du banquet aux deux chœurs

| Univers | Voies | Emprises | Repères de visite | Parcours en jeu |
|---|---:|---:|---|---|
| [System of a Down](cite.html#universe-system-of-a-down) | 13 | 15 | Entre les tables du banquet, remonte la piste des roues du chariot jusqu’aux cuivres et aux tambours du défilé. | **Service en plein défilé** · Charger le chariot → Préparer les plateaux → Dresser la table |
| [The Collector](cite.html#universe-the-collector) | 10 | 16 | Repère les fils du vestibule entre le piano et la bibliothèque avant d’approcher les marches qui descendent au sous-sol. | **Une pièce de plus** · Retrouver le plan → Reporter les mesures → Débloquer la serrure |
| [The Weeknd](cite.html#universe-the-weeknd) | 12 | 14 | Depuis le pied du palmier, repère la grande enseigne du casino au-dessus des voitures baignées de néons. | **La lettre éteinte** · Relever le reflet → Compter les lettres → Réparer l’enseigne |
| [Them!](cite.html#universe-them) | 10 | 14 | Remonte la crête depuis le camion du désert pour situer l’entrée du nid entre les deux parois rocheuses. | **Sous les dunes** · Mesurer à l’ouest → Comparer à l’est → Localiser le nid |
| [Virus](cite.html#universe-virus) | 10 | 14 | Sur le pont du Volkov, compte les pales de cuivre des deux hélices déposées près du treuil et du canot orange. | **Les cales du Volkov** · Isoler les cales → Contrôler la pression → Réarmer la pince |
| [Angels Fall First](cite.html#universe-angels-fall-first) | 11 | 15 | Approche de la rampe du transport par la voie du débarquement pour comparer les disques bleus des turbines du quai. | **Les amarres jumelles** · Arrimer le nez → Bloquer le palan → Stabiliser la rampe |
| [BIT.TRIP](cite.html#universe-bit-trip) | 9 | 14 | Sur la seconde rangée de dalles, retrouve la pulsation des carrés dans les barres colorées de l’égaliseur. | **Battement décalé** · Relever la pulsation → Superposer les ondes → Caler le rythme |
| [Chappie](cite.html#universe-chappie) | 15 | 15 | Au bord de la fosse des châssis, compare la position des deux bras mécaniques par rapport aux rails de montage. | **Le châssis témoin** · Libérer le bras gauche → Recentrer le bras droit → Vérifier le gabarit |
| [Defiance](cite.html#universe-defiance) | 10 | 15 | Tourne dans la ruelle des générateurs pour retrouver les néons du NeedWant au-dessus des auvents rouillés de la grande rue. | **L’arrière du NeedWant** · Réamorcer le groupe → Tester l’enseigne → Rouvrir la ruelle |
| [E.Y.E: Divine Cybermancy](cite.html#universe-e-y-e-divine-cybermancy) | 9 | 14 | À mi-chemin entre les deux chœurs, cherche le grand sceau turquoise au-dessus de la faille qui traverse la nef. | **Les deux chœurs** · Accorder le chœur ouest → Accorder le chœur est → Sceller la nef |

#### Mines, galeries et passages couverts

| Univers | Voies | Emprises | Repères de visite | Parcours en jeu |
|---|---:|---:|---|---|
| [Ghosts of Mars](cite.html#universe-ghosts-of-mars) | 11 | 15 | Pars de la trémie de la mine pour suivre la seconde voie de l’aiguillage à travers la poussière rouge du canyon. | **La desserte du canyon** · Fermer la trémie → Libérer le wagon → Aiguiller vers le quai |
| [H2G2](cite.html#universe-h2g2) | 11 | 16 | Depuis la carte du ciel, fais le tour de la console d’improbabilité en suivant les courbes de la passerelle. | **Un saut très improbable** · Choisir une orbite → Régler la fréquence → Fixer la destination |
| [Hell House LLC](cite.html#universe-hell-house-llc) | 11 | 15 | Compare le plan du sous-sol à l’escalier de l’hôtel depuis le palier où les lampes de secours brillent en rouge. | **La fausse sortie** · Lire le premier plan → Comparer les sorties → Identifier l’escalier |
| [Interstellar Marines](cite.html#universe-interstellar-marines) | 12 | 16 | Dans la galerie d’exercice, cherche le point où la cible se détache du bord de la cloison rayée face aux capteurs. | **Hors du cône** · Lire le champ de vision → Dévier le capteur → Valider le parcours |
| [Iron Sky](cite.html#universe-iron-sky) | 13 | 16 | Suis les rails du hangar lunaire jusqu’au traîneau pour distinguer les contacts de cuivre au pied du dôme. | **Les rails du hangar** · Charger la batterie → Tester la bobine → Alimenter le rail |
| [Jersey Devil](cite.html#universe-jersey-devil) | 12 | 16 | À la balustrade de la mezzanine, compare les ailes du papillon de la vitrine aux côtes du fossile du musée. | **Ombres de collection** · Orienter la lampe → Tracer les ailes → Compléter la silhouette |
| [Killing Floor 2](cite.html#universe-killing-floor-2) | 10 | 16 | Depuis la terrasse du café, suis la verrière de la galerie jusqu’au bus calciné qui barre la rue des décombres. | **La galerie de secours** · Baliser le bus → Évaluer la brèche → Poser la passerelle |
| [Phantasmagoria](cite.html#universe-phantasmagoria) | 13 | 16 | Emprunte les deux couloirs de la bibliothèque pour retrouver le miroir voilé entre la cheminée et la chapelle du manoir. | **Le plan du manoir** · Lire le cadastre → Inverser le dessin → Repérer le passage |
| [The Ball](cite.html#universe-the-ball) | 12 | 15 | Entre les deux galeries des grottes, compare les trois cuvettes de pierre qui jalonnent la rampe de la sphère. | **Le poids du jade** · Tracer le glyphe → Orienter la rampe → Vérifier la cuvette |
| [Toxic Avenger](cite.html#universe-toxic-avenger) | 12 | 16 | Remonte le canal industriel depuis les écluses pour repérer les reflets verts des cuves près de la grille du club de sport. | **Le canal de livraison** · Couper l’arrivée → Tourner la roue → Libérer l’écluse |

### Du pont de la Guidance aux îlots de Resaca

Les 50 centres de cette série réunissent **693 voies**, **728 emprises** et **728 décors indépendants**. Avec les 50 versions ouvertes des passages, la série fournit 778 PNG centraux. Les deux décors du pourtour de chaque quartier portent le total de ce lot à 878 PNG.

Essaie [Kurouzu](cite.html#universe-uzumaki) et [Resaca](cite.html#universe-tail-concerto). Le premier quartier enroule ses rues autour d’un phare. Dans le second, les quais des îlots suspendus donnent sur un dirigeable. Dans **Panoramas racontés**, cherche « pêcheurs de Kurouzu » ou « pilotes de Resaca ». Le premier panorama de chaque quartier de cette série révèle une note en français et en anglais.

#### Des ruines d’Adal au phare de Kurouzu

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [Absolver: Downfall](cite.html#universe-absolver-downfall) | 14 | 14 | Compte les trois arches du pont de grès, puis cherche l’accès à la mine sur le flanc des ruines. |
| [Baby Cart](cite.html#universe-baby-cart) | 13 | 14 | Remonte le gué de pierre jusqu’à la roue du moulin. Les deux rives donnent une vue différente sur ses pales. |
| [Battle Royale](cite.html#universe-battle-royale) | 15 | 14 | Pars de l’horloge de l’école et retrouve l’écran des secteurs depuis le bord de la cour. |
| [Devilman](cite.html#universe-devilman) | 14 | 14 | La pointe du V fuchsia indique l’entrée du club. Longe les caissons pour la voir de côté. |
| [Goemon's Great Adventure](cite.html#universe-goemon-s-great-adventure) | 16 | 14 | Repère les brochettes de mochi sous l’auvent de l’échoppe, au milieu des lanternes de la route d’Edo. |
| [Hellblade: Senua’s Sacrifice](cite.html#universe-hellblade-senua-s-sacrifice) | 15 | 14 | Suis les boucliers le long de la coque brisée avant de remonter vers le feu de rive. |
| [Kill Bill](cite.html#universe-kill-bill) | 14 | 14 | La neige souligne la courbe du bassin bleu. Cherche la lanterne et la fontaine en bambou sur ses bords. |
| [Rurouni Kenshin](cite.html#universe-rurouni-kenshin) | 15 | 14 | Longe les deux façades en bois, puis suis les rails du tram jusqu’à l’horloge en briques. |
| [Uzumaki](cite.html#universe-uzumaki) | 15 | 14 | Prends la rue qui s’enroule autour du phare. Ses bandes restent visibles par-dessus les maisons. |

#### Des tribunes aux toits de la ville

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [Deadman Wonderland](cite.html#universe-deadman-wonderland) | 14 | 15 | Contourne la piste ovale. De la tribune, les couleurs de fête foraine dissimulent les limites de la prison. |
| [Elfen Lied](cite.html#universe-elfen-lied) | 14 | 15 | Retrouve la ligne du large entre deux cuves vitrées, puis va jusqu’aux brise-lames de Kamakura. |
| [Gantz](cite.html#universe-gantz) | 14 | 15 | Place-toi entre la sphère et les baies vitrées pour comparer les lumières de Tokyo à leur reflet. |
| [Gunnm](cite.html#universe-gunnm) | 14 | 15 | Remonte la file des stands de Motorball pour voir comment la piste se relève dans le virage. |
| [Inuyashiki](cite.html#universe-inuyashiki) | 14 | 15 | Garde les balises rouges en vue en parcourant les décrochements de la terrasse de Shinjuku. |
| [Invincible](cite.html#universe-invincible) | 15 | 15 | Cherche la citerne qui se détache de la ligne des tours de Chicago en suivant le bord du toit. |
| [Murder Drones](cite.html#universe-murder-drones) | 14 | 15 | Reconnais le sas à ses bandes obliques. Les bords de la porte disparaissent sous le givre de Copper 9. |
| [Sword Art Online: Gun Gale Online](cite.html#universe-sword-art-online-gun-gale-online) | 14 | 14 | Suis le sable qui gagne l’avenue. À la coupure du viaduc, fais le tour des travées pour retrouver la chaussée. |

#### Décharges, ateliers et îlots suspendus

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [Deponia](cite.html#universe-deponia) | 13 | 15 | Remonte la butte de roues dentées rouillées jusqu’à l’aimant suspendu au bras de la grue. |
| [Flashback](cite.html#universe-flashback) | 13 | 14 | Cherche l’éclat du cristal de mémoire entre les passerelles du laboratoire englouties par la jungle. |
| [Goat Simulator](cite.html#universe-goat-simulator) | 13 | 15 | Prends le rond-point par la grange et longe le toboggan pour retrouver la tour coiffée de cornes. |
| [Magicka](cite.html#universe-magicka) | 13 | 15 | Repère la pointe de la tour d’Aldrheim et les huit couleurs de la roue des éléments dans la cour. |
| [Noob](cite.html#universe-noob) | 14 | 15 | Entre la bibliothèque et le palais impérial, cherche le cachet rouge sur le panneau de la guilde. |
| [Palworld](cite.html#universe-palworld) | 13 | 16 | Garde le moulin en vue depuis la balise de départ. Le chemin de la prairie passe au pied des arches en ruine. |
| [Sam & Max](cite.html#universe-sam-max) | 13 | 14 | Le téléphone vert et le tableau d’indices encadrent la fenêtre. Approche-toi pour regarder à travers les stores. |
| [Tail Concerto](cite.html#universe-tail-concerto) | 14 | 16 | Retrouve le dirigeable amarré devant le quai. Depuis le ponton, cherche le mât et le petit avion. |
| [Tomba](cite.html#universe-tomba) | 14 | 14 | À partir du grand champignon rose, suis la spirale de rondins pour retrouver la passerelle dans les hauteurs. |

#### Corniches et façades nocturnes

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [Banlieue 13](cite.html#universe-banlieue-13) | 14 | 14 | Sur les toits de B13, repère l’enseigne lumineuse. Les échelles marquent les changements de niveau. |
| [Duke Nukem](cite.html#universe-duke-nukem) | 13 | 14 | Suis les palmiers du boulevard jusqu’à la marquise étoilée du cinéma de Hollywood. |
| [Hotline Miami](cite.html#universe-hotline-miami) | 13 | 14 | Traverse les motifs fluo du hall de motel et cherche le téléphone rose qui domine la réception. |
| [Max Payne 2](cite.html#universe-max-payne-2) | 13 | 14 | Pars du poste de garde. Le tracé de l’électrocardiogramme permet de le reconnaître depuis le couloir. |
| [Payday](cite.html#universe-payday) | 13 | 14 | Fais face au fronton de la banque. À droite des colonnes, retrouve le coffre depuis le bord du parvis. |
| [PUBG](cite.html#universe-pubg) | 12 | 16 | Cherche le rouge du largage dans les champs d’Erangel, puis repère le camion près de la ferme. |
| [Rambo](cite.html#universe-rambo) | 13 | 15 | Entre deux rangs de sapins, retrouve l’entrée sombre de la mine depuis le pied de la cascade. |
| [Tom Clancy’s Splinter Cell](cite.html#universe-tom-clancy-s-splinter-cell) | 12 | 14 | Depuis la corniche du ministère, repère la verrière et les grandes pales de la soufflerie dans la nuit. |

#### Laboratoires, forteresses et forêts

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [Daikatana](cite.html#universe-daikatana) | 14 | 15 | Suis le serpentin lumineux de la galerie d’azote pour trouver les tubes de verre du laboratoire. |
| [F.E.A.R.](cite.html#universe-f-e-a-r) | 15 | 15 | Pars des ascenseurs et cherche les papiers éparpillés au pied des bureaux sous les néons. |
| [GTFO](cite.html#universe-gtfo) | 16 | 14 | Entre les huit côtés du scanner et l’iris du sas, repère l’axe d’ouverture de la porte. |
| [Hexen](cite.html#universe-hexen) | 16 | 14 | Pour t’orienter devant les sept arches, suis les rayons de la rosace au centre de la cour de Cronos. |
| [Metal Slug](cite.html#universe-metal-slug) | 15 | 15 | Repère le camion ensablé entre les fûts et la tente. La piste continue dans les traces du convoi. |
| [Serious Sam](cite.html#universe-serious-sam) | 16 | 15 | Place-toi dans l’axe de la cour de Karnak pour voir les colonnes former deux rangées successives. |
| [Turok](cite.html#universe-turok) | 14 | 15 | Suis les fougères et les lianes jusqu’à la grande arche couverte de mousse de la Terre perdue. |
| [Wolfenstein](cite.html#universe-wolfenstein) | 15 | 15 | Suis les galeries du château jusqu’au pont qui mène à la herse. Repère les embrasures en chemin. |

#### Jouets, machines et circuits

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [Cool Spot](cite.html#universe-cool-spot) | 12 | 15 | Traverse le sable blanc en gardant les ballons en vue, puis retrouve le pont formé par les bouteilles. |
| [Happy Wheels](cite.html#universe-happy-wheels) | 13 | 14 | Cherche les roues à côté du tremplin. Le portique de départ domine les obstacles du circuit. |
| [Rock of Ages](cite.html#universe-rock-of-ages) | 13 | 14 | Compare les plis de la scène en papier aux pentes des deux fortins, de part et d’autre du rocher. |
| [Small Soldiers](cite.html#universe-small-soldiers) | 13 | 15 | Suis la boucle du petit train. Devant la vitrine de la boutique, les jouets passent à ta hauteur. |
| [Super Meat Boy](cite.html#universe-super-meat-boy) | 14 | 15 | Suis le bord du balcon forestier et cherche le passage entre les dents de la scie et la souche. |
| [Toy Soldiers](cite.html#universe-toy-soldiers) | 14 | 15 | Au bord de la table, cherche le hangar entre le blindé et le bunker de la maquette militaire. |
| [Twisted Metal](cite.html#universe-twisted-metal) | 13 | 14 | Remonte les lacets bordés de pneus en direction de la citerne pour retrouver le viaduc du tournoi. |
| [Worms](cite.html#universe-worms) | 13 | 14 | Explore la corniche coiffée d’herbe. La girouette et le radar servent de points de repère sur l’îlot. |

### De l’atelier de Joey Drew à la ville basse des Boozooks

Les 50 centres de cette série réunissent **742 voies**, **728 emprises** et **728 décors indépendants**. Avec les 50 versions ouvertes des passages, la série fournit 778 PNG centraux. Les deux décors du pourtour de chaque quartier portent le total de ce lot à 878 PNG.

Essaie [la Croisette](cite.html#universe-la-cite-de-la-peur) et [l’atelier de Joey Drew](cite.html#universe-bendy-and-the-ink-machine). Cherche « montée des projectionnistes » ou « sheets from the press » dans les panoramas racontés pour comparer le cinéma à l’atelier d’animation. Sur la Croisette, le tapis rouge et les cordons distribuent les chemins autour de la cabine. Dans l’atelier, suis les taches d’encre sur les lattes.

#### Ateliers, salles de jeux et maisons

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [Bendy and the Ink Machine](cite.html#universe-bendy-and-the-ink-machine) | 14 | 14 | Sur les lattes de l’atelier, remonte les gouttes noires jusqu’à la presse. Les deux embranchements latéraux évitent la flaque. |
| [Choo-Choo Charles](cite.html#universe-choo-choo-charles) | 15 | 14 | Depuis le croisement des rails, suis la diagonale jusqu’au réservoir sur pilotis. Le hangar borde la ligne haute. |
| [Chucky](cite.html#universe-chucky) | 17 | 14 | Pars de la pince suspendue, longe le convoyeur et cherche les caisses marquées d’une étoile dans l’allée du bas. |
| [Finding Frankie](cite.html#universe-finding-frankie) | 16 | 15 | Les disques bleus relient les modules rembourrés. Suis les diagonales du sol violet vers le panneau aux doubles chevrons. |
| [Gremlins](cite.html#universe-gremlins) | 15 | 15 | Au pied du sapin, gagne la façade éclairée du cinéma par la chaussée enneigée qui dessine un losange. |
| [Hello Neighbor](cite.html#universe-hello-neighbor) | 15 | 16 | Les palissades découpent les jardins. Passe entre les planches clouées et le garage pour revenir au couloir principal. |
| [M3GAN](cite.html#universe-m3gan) | 15 | 13 | Suis les traits blancs du laboratoire autour de la dalle de démonstration. La vitrine est entre les deux consoles. |
| [Poppy Playtime](cite.html#universe-poppy-playtime) | 14 | 14 | Le ruban tricolore descend de la machine vers la bifurcation. Repère la roue rouge avant de repartir vers les caisses. |
| [Puppet Master](cite.html#universe-puppet-master) | 15 | 15 | Sous la grande horloge, une étoile de tapis mène au petit théâtre de l’atelier. Longe ensuite les boiseries de l’hôtel. |

#### Des refuges aux jardins de banlieue

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [Ash vs Evil Dead](cite.html#universe-ash-vs-evil-dead) | 14 | 13 | Sur l’aire de stationnement, cherche la caravane à auvent puis compare les itinéraires de part et d’autre de la remorque. |
| [Day of the Dead](cite.html#universe-day-of-the-dead) | 14 | 16 | Au fond de l’abri de Floride, les accès du laboratoire donnent sur le couloir principal. Repère la voie de sortie avant le retour. |
| [From](cite.html#universe-from) | 14 | 13 | Depuis la route, cherche le chemin qui monte vers Colony House. Observe la courbe au moment de redescendre. |
| [Insidious](cite.html#universe-insidious) | 15 | 14 | Avance vers le seuil des Lambert et regarde où le sol disparaît dans la brume de part et d’autre de la porte. |
| [Land of the Dead](cite.html#universe-land-of-the-dead) | 14 | 14 | Longe les quais jusqu’au pied de Fiddler’s Green. La rive offre du recul pour repérer les accès de la tour. |
| [REC](cite.html#universe-rec) | 16 | 15 | Utilise les volées de l’escalier en fer pour te repérer entre le palier et les pièces de l’immeuble. |
| [Shaun of the Dead](cite.html#universe-shaun-of-the-dead) | 15 | 14 | Repère l’enseigne du Winchester depuis le trottoir opposé. Reviens en longeant les façades de la rue. |
| [The Walking Dead — Telltale](cite.html#universe-the-walking-dead-telltale) | 16 | 14 | Pars des vitrines condamnées et cherche une traversée entre les commerces avant de regagner la rue principale. |
| [Zombies Ate My Neighbors](cite.html#universe-zombies-ate-my-neighbors) | 15 | 15 | Fais le tour de la piscine en passant par les ouvertures des clôtures. Le retour longe les jardins voisins. |

#### Scènes, arènes et rues de combat

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [BlazBlue](cite.html#universe-blazblue) | 16 | 14 | La rosace du pavillon se prolonge sur le pavement. Longe le bord des parterres entre les ifs et les fontaines. |
| [Brütal Legend](cite.html#universe-br-tal-legend) | 16 | 16 | Du cercle de Bladehenge, vise les lames entre les murs d’amplis. Des braseros ponctuent les bifurcations. |
| [Crypt of the NecroDancer](cite.html#universe-crypt-of-the-necrodancer) | 15 | 15 | Suis la grille des dalles mauves jusqu’aux tuyaux de l’orgue. Les coffres occupent les côtés du damier. |
| [Guitar Hero](cite.html#universe-guitar-hero) | 15 | 16 | Pars de la fosse et remonte les cinq cordes colorées vers la scène. Les retours d’ampli signalent les côtés de la rampe. |
| [Killer Instinct](cite.html#universe-killer-instinct) | 16 | 15 | Sous les crocs du fronton, le cercle du sanctuaire distribue les voies qui passent entre les brasiers. |
| [Rival Schools](cite.html#universe-rival-schools) | 16 | 14 | Cours le long des lignes de sprint. À la hauteur des paniers, remonte l’allée qui mène à l’horloge du lycée. |
| [Skullgirls](cite.html#universe-skullgirls) | 17 | 14 | La façade du théâtre se déploie en éventail sur le sol. Suis ses rayons entre la billetterie et les voitures. |
| [Streets of Rage](cite.html#universe-streets-of-rage) | 16 | 14 | Sur le quai de Wood Oak, l’enseigne au verre et la boule de billard permettent de distinguer deux entrées voisines. |
| [Tekken](cite.html#universe-tekken) | 15 | 15 | Entre par la cour du Hon-Maru, puis quitte l’axe du dojo pour longer les bâtiments qui encadrent la place. |

#### Passerelles et mondes de poche

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [Croc](cite.html#universe-croc) | 14 | 15 | Depuis la roue du moulin, suis la route du château entre les bras d’eau. Un obélisque à gemme borde le passage. |
| [Croc: Legend of the Gobbos](cite.html#universe-croc-legend-of-the-gobbos) | 14 | 15 | Choisis une passerelle en bois entre les champignons et le tronc habité. Les planches se rejoignent près de la cage. |
| [Earthworm Jim](cite.html#universe-earthworm-jim) | 15 | 14 | Repère le tapis à rouleaux de la casse. Suis les bandes jaunes autour des pneus jusqu’au crochet de la grue. |
| [Freddi Fish](cite.html#universe-freddi-fish) | 14 | 15 | La porte au grand coquillage fait face aux chenaux turquoise. Prends la branche qui longe les plants de varech. |
| [Gex](cite.html#universe-gex) | 15 | 15 | L’écran au bouton de lecture surplombe la bifurcation des pistes bleues. Une bobine et une antenne encadrent le réseau. |
| [Heart of Darkness](cite.html#universe-heart-of-darkness) | 15 | 15 | Le disque sombre de l’éclipse domine les passerelles de bois. Emprunte la diagonale entre les maisons surélevées. |
| [Putt-Putt](cite.html#universe-putt-putt) | 15 | 15 | Contourne le rond-point à la pompe rouge. La grande flèche aux traces de pattes signale la direction du zoo. |
| [Ristar](cite.html#universe-ristar) | 16 | 15 | Sur les sentiers semés de points d’or, cherche l’anneau étoilé qui domine la fleur bleue de la clairière. |

#### Ports, colonies et vaisseaux

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [BRINK](cite.html#universe-brink) | 15 | 15 | Monte vers les caisses empilées sur le quai. Les doubles flèches blanches indiquent les raccords du pont des cargos. |
| [Evolve](cite.html#universe-evolve) | 15 | 15 | À la fourche de terre, repère les jauges des cuves puis reviens par la branche qui longe les conduites. |
| [HAWKEN](cite.html#universe-hawken) | 15 | 15 | Sur les dalles ocre, suis les rosaces qui rythment les croisements devant les étals aux stores rayés. |
| [Killzone](cite.html#universe-killzone) | 15 | 15 | Le cercle de la zone d’arrivée interrompt les voies du boulevard. Cherche les deux turbines de la grande façade. |
| [Lost Planet 2](cite.html#universe-lost-planet-2) | 15 | 15 | Les deux aiguillages se croisent sous le train minier jaune. Reviens par la voie qui longe les cristaux rouges. |
| [Marathon](cite.html#universe-marathon) | 16 | 15 | Suis les pointillés lumineux jusqu’à la console verte. À gauche du terminal, une échelle dessert le niveau inférieur. |
| [Natural Selection 2](cite.html#universe-natural-selection-2) | 16 | 15 | Le quai contraste avec les gaines qui gagnent le mur de la station. Cherche les deux portes de la rame. |
| [No Man's Sky](cite.html#universe-no-man-s-sky) | 15 | 15 | Le cercle de relevé est face à la balise. Quitte son axe pour longer le ruisseau turquoise entre fleurs et cristaux. |

#### Plateaux, greniers et villes francophones

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [Camera Cafe](cite.html#universe-camera-cafe) | 14 | 14 | Du distributeur à gobelets, suis la traînée de feuilles entre le photocopieur et le combiné téléphonique. |
| [La Cite de la Peur](cite.html#universe-la-cite-de-la-peur) | 13 | 14 | Remonte le tapis rouge entre les cordons dorés. Deux bobines couronnent la cabine de projection. |
| [Les Visiteurs du Futur](cite.html#universe-les-visiteurs-du-futur) | 14 | 14 | La chaussée fissurée passe devant le cadran de la porte temporelle. Repère l’anneau au sol près des ruines. |
| [Les Zinzins de l’espace](cite.html#universe-les-zinzins-de-l-espace) | 12 | 14 | Sous les combles, les poutres conduisent à la soucoupe. Un hublot rond éclaire le côté du hangar. |
| [RRRrrrr!!!](cite.html#universe-rrrrrrr) | 12 | 14 | Quitte le cercle de pierres de l’enquête pour rejoindre la hutte. Le bassin de shampoing borde l’autre chemin. |
| [Téléchat](cite.html#universe-t-l-chat) | 12 | 14 | Les lignes du plateau convergent sur la table du journal. Retrouve le téléphone rouge entre l’écran et la radio. |
| [Woodruff](cite.html#universe-woodruff) | 14 | 14 | Suis les passerelles au-dessus du canal. Le manomètre géant et les vannes permettent de retrouver la ville basse. |

### Des chaudières d’Elm Street à la forêt de FernGully

Les 50 centres de cette série réunissent **749 voies**, **726 emprises** et **716 décors indépendants**. Le terrain intègre les dix autres emprises. Avec les 50 versions ouvertes des passages, la série fournit 766 PNG centraux. Les deux décors du pourtour de chaque quartier portent le total de ce lot à 866 PNG.

Dans la **boussole**, ouvre **Parcourir les quartiers**. L’aperçu de chaque lieu montre les environs de l’arrivée et indique combien de relais sont activés. Une fois les deux relais allumés, la mention **Passage ouvert** apparaît. Choisis l’image pour rejoindre le quartier ou l’un des trois boutons pour viser un panorama précis. Les aperçus apparaissent par pages de six, uniquement pendant la consultation de l’index.

Le filtre **Panoramas racontés** rassemble 501 quartiers. Cherche « palier du huitième » pour trouver l’hôtel de Chainsaw Man, puis marche jusqu’au premier panorama. Après la découverte, tu peux relire le récit depuis la fiche de la boussole, même après avoir changé de quartier.

Dans l’[atlas hors ligne](cite.html), ouvre **Panoramas racontés** puis cherche « sentier des igloos » ou « igloo trail ». Sous la carte, ouvre **Récit du panorama** pour lire les textes français et anglais et tracer le chemin de la visite. La bible présente les textes avant déblocage pour faciliter la revue des décors. Elle ne modifie aucune sauvegarde.

#### Maisons hantées et cauchemars

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [A Nightmare on Elm Street](cite.html#universe-a-nightmare-on-elm-street) | 16 | 15 | À Elm Street, suis les conduites rouges de la chaudière puis cherche le passage entre les lits décalés. |
| [Hellraiser](cite.html#universe-hellraiser) | 16 | 14 | Dans le grenier des Cotton, prends la lucarne comme repère et suis les losanges du plancher entre les chaînes. |
| [Saw](cite.html#universe-saw) | 17 | 14 | Au sous-sol, repère le compte à rebours. Remonte les lignes du carrelage fissuré entre les installations des douches. |
| [The Ring](cite.html#universe-the-ring) | 16 | 15 | Au ranch des Morgan, compte les sept dalles du chemin près du puits, puis retrouve la direction des bâtiments. |
| [The Grudge](cite.html#universe-the-grudge) | 16 | 15 | Dans la maison des Saeki, lis les joints des tatamis pour retrouver la trappe du grenier. |
| [The Conjuring](cite.html#universe-the-conjuring) | 14 | 15 | Traverse le verger des Perron jusqu’aux portes inclinées de la cave. Retrouve le départ des marches. |
| [Marble Hornets](cite.html#universe-marble-hornets) | 17 | 16 | À Rosswood Park, vise la caméra de la clairière. Reprends le sentier de l’enquête derrière les arbres. |
| [Splatterhouse](cite.html#universe-splatterhouse) | 15 | 15 | Dans le manoir West, rejoins le grand orgue puis repère la descente vers l’autel. |
| [Agony](cite.html#universe-agony) | 17 | 14 | Suis les racines qui servent de pont à la forêt flottante. Cherche une seconde traversée derrière la grande arche. |

#### Des vaisseaux sanguins au dirigeable de Battle City

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [Cells at Work!](cite.html#universe-cells-at-work) | 14 | 14 | Dans la moelle rouge, remonte les embranchements des vaisseaux vers la pompe à double conduite. |
| [Chainsaw Man](cite.html#universe-chainsaw-man) | 15 | 13 | Suis le huit tissé dans la moquette. Sur le palier de l’hôtel, cherche l’escalier qui te ramène au couloir. |
| [Dandadan](cite.html#universe-dandadan) | 13 | 14 | Au tunnel de Shono, compare les lignes de fuite roses et le chemin qui conduit au seuil des Ayase. |
| [Death Note](cite.html#universe-death-note) | 14 | 14 | Retrouve l’accès de livraison du Yellow Box en suivant les murs de tôle jaune de l’entrepôt. |
| [Dungeon Meshi](cite.html#universe-dungeon-meshi) | 14 | 14 | Dans le Royaume d’Or, rejoins la marmite. Les ustensiles délimitent la cuisine au fond des souterrains. |
| [One Punch Man](cite.html#universe-one-punch-man) | 14 | 15 | Sur l’esplanade de la ville A, repère la tour de l’Association avant de traverser le quartier des candidats. |
| [Psycho-Pass](cite.html#universe-psycho-pass) | 15 | 14 | Au Bureau de la Sécurité publique, suis le reflet du panneau holographique entre les postes d’inspection. |
| [Yu-Gi-Oh](cite.html#universe-yu-gi-oh) | 14 | 14 | Sur le dirigeable de Battle City, compare les deux rangées de cinq emplacements qui bordent le plateau de duel. |
| [Parasyte](cite.html#universe-parasyte) | 15 | 14 | Sur le parvis de la mairie, repère la déformation de la façade. Contourne les ramifications de la matière vivante. |

#### Déserts, convois et colonies

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [Mad Max](cite.html#universe-mad-max) | 15 | 15 | À la raffinerie, identifie la citerne dans la poussière puis fais le tour du circuit des livraisons. |
| [Mad Max: Fury Road](cite.html#universe-mad-max-fury-road) | 15 | 15 | Sur la piste du Porte-Guerre, compare les trois traces du convoi aux croisements dans le désert. |
| [Tremors](cite.html#universe-tremors) | 16 | 15 | À Perfection, suis les traces de la rue principale jusqu’au toit de l’épicerie sans perdre de vue les façades. |
| [Mars Attacks](cite.html#universe-mars-attacks) | 14 | 14 | Face au dôme du Capitole, choisis une branche de la promenade qui coupe la pelouse de Washington. |
| [War of the Worlds](cite.html#universe-war-of-the-worlds) | 15 | 15 | À l’embarcadère, suis la file des évacués vers la rampe du bac puis longe la rive. |
| [Starship Troopers](cite.html#universe-starship-troopers) | 17 | 15 | Sur Klendathu, passe des marques du débarquement aux affleurements qui dominent la plaine. |
| [Planete Hurlante](cite.html#universe-planete-hurlante) | 16 | 14 | À New Alamo, suis la limite de l’abri des sentinelles. Retrouve le passage entre les décombres. |
| [Red Faction](cite.html#universe-red-faction) | 15 | 13 | À la mine d’Ultor, rejoins le puits par les voies techniques creusées dans la roche rouge. |

#### Métropoles et bases de surveillance

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [Ben 10](cite.html#universe-ben-10) | 16 | 15 | Au camp des Tennyson, passe du chemin de randonnée à la halte du camping-car. |
| [Godzilla](cite.html#universe-godzilla) | 15 | 15 | À Tokyo, contourne le cratère du carrefour. Retrouve l’axe d’évacuation entre les bâtiments endommagés. |
| [Godzilla The Animated Series](cite.html#universe-godzilla-the-animated-series) | 16 | 14 | À Jamaica Bay, longe le ponton du navire de recherche pour rejoindre la base de H.E.A.T. |
| [Cloverfield](cite.html#universe-cloverfield) | 17 | 14 | Sur le pont de Brooklyn, cherche la bretelle de Manhattan en suivant l’alignement des câbles. |
| [Le Cinquième Element](cite.html#universe-le-cinqui-me-element) | 16 | 15 | Sur le pont du Fhloston Paradise, vise la grande baie du salon de l’hôtel volant. |
| [Men in Black](cite.html#universe-men-in-black) | 15 | 14 | Dans la centrale du MIB, rejoins la salle de contrôle en passant entre les accès de service. |
| [Teen Titans](cite.html#universe-teen-titans) | 14 | 13 | Dans la baie de Jump City, prends le sommet de la tour en T comme repère pour gagner la rive. |
| [The Batman Who Laughs](cite.html#universe-the-batman-who-laughs) | 17 | 15 | Depuis les rues du Multivers Noir, suis les chaînes qui relient les flèches de Gotham. |

#### Maisons, écoles et plateaux de tournage

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [Home Alone](cite.html#universe-home-alone) | 14 | 14 | Chez les McCallister, compare les deux traces de luge au bas du perron glacé. |
| [Mr. Bean](cite.html#universe-mr-bean) | 12 | 15 | Dans la salle d’examen, change de rangée entre les pupitres pour retrouver la table de surveillance. |
| [Malcolm in the Middle](cite.html#universe-malcolm-in-the-middle) | 14 | 14 | Sur la pelouse de Malcolm, contourne les obstacles du jardin en suivant les traces du ballon. |
| [The Big Bang Theory](cite.html#universe-the-big-bang-theory) | 15 | 15 | À Pasadena, rejoins le canapé du 4A puis cherche le tableau d’équations. |
| [The Truman Show](cite.html#universe-the-truman-show) | 15 | 14 | À Seahaven, fais la boucle du matin sur la presqu’île. Repère le point où la rue rejoint le front de mer. |
| [Buffy the Vampire Slayer](cite.html#universe-buffy-the-vampire-slayer) | 17 | 14 | À Sunnydale, suis les huit côtés de la galerie de la bibliothèque et repère les accès entre les étagères. |
| [Charmed](cite.html#universe-charmed) | 15 | 15 | Dans le grenier Halliwell, cherche les trois angles du chemin qui entoure le Livre des Ombres. |
| [Roger Rabbit](cite.html#universe-roger-rabbit) | 15 | 14 | À l’entrepôt Acme, la piste de peinture indique le chemin qui mène au seuil de Toonville. |

#### De la glace au jardin miniature

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [Ice Age](cite.html#universe-ice-age) | 13 | 14 | Dans la neige, suis le passage du troupeau jusqu’à la faille de glace. Repère le chemin de l’autre rive. |
| [Inside Out](cite.html#universe-inside-out) | 15 | 15 | Au quartier général, remonte le trajet des sphères de souvenir vers la console des émotions. |
| [LittleBigPlanet](cite.html#universe-littlebigplanet) | 14 | 15 | Dans les jardins de carton, repère les coutures du chemin et le grand rideau de feutrine. |
| [Pingu](cite.html#universe-pingu) | 14 | 14 | Dans le village de glace, rejoins le trou de pêche en suivant les passages entre les igloos. |
| [Plants vs. Zombies](cite.html#universe-plants-vs-zombies) | 13 | 16 | Sur la pelouse, passe d’une rangée plantée à l’autre par les traverses du jardin. |
| [Rugrats](cite.html#universe-rugrats) | 13 | 16 | Au jardin des Cornichon, explore le pourtour du bac à sable au pied des jouets géants. |
| [The Brave Little Toaster](cite.html#universe-the-brave-little-toaster) | 14 | 15 | À la casse d’Ernie, passe entre les piles de tôle pour retrouver la presse à ferraille. |
| [Zak et Crysta](cite.html#universe-zak-et-crysta) | 15 | 16 | Dans la forêt de FernGully, suis le sillon du Broyeur et rejoins le bord de la clairière. |

### Des clairières de Knowby à West Wallaby Street

Les 50 centres de cette série réunissent **751 voies**, **740 emprises** et **671 décors indépendants**. Le terrain intègre directement les 69 autres emprises. Avec les 50 versions ouvertes des passages, la série fournit 721 PNG centraux.

Dans la **boussole**, ouvre **Parcourir les quartiers**, puis **Panoramas racontés**. Ce filtre rassemble les 501 quartiers dotés d’une observation locale en français et en anglais, parmi ceux que tu as débloqués. Cherche « registre de ponte » pour retrouver la ferme des Tweedy ou « miettes » pour rejoindre la cuisine d’Oggy. Marche jusqu’au premier panorama pour lire le récit. Les deux autres panoramas ont des noms propres au lieu. Le filtre conserve tes découvertes et le total de l’atlas.

Les fiches de ce lot ajoutent 44 références qui évoquent le lieu et 6 références de contexte. Les tracés, les raccourcis et les dessins du jeu sont des créations pour la Cité. Ouvre le lien de chaque quartier pour examiner ses deux états de passage et exporter ses calques.

#### Chalets, fermes et campements

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [Evil Dead](cite.html#universe-evil-dead) | 18 | 15 | Entre le chalet des Knowby et la trappe, suis le sentier de la clairière jusqu’aux arbres tordus. |
| [Evil Dead (2013)](cite.html#universe-evil-dead-2013) | 18 | 15 | Retrouve les deux rives du ruisseau devant le chalet familial. Les planches servent de repères au milieu des flaques. |
| [Friday the 13th](cite.html#universe-friday-the-13th) | 17 | 14 | À Crystal Lake, compare les deux accès au lac et suis les reflets des cabanes jusqu’au ponton. |
| [Halloween](cite.html#universe-halloween) | 17 | 16 | À Haddonfield, passe d’une rue à l’autre par les allées des maisons. Suis les feuilles et les citrouilles. |
| [Night of the Living Dead](cite.html#universe-night-of-the-living-dead) | 17 | 15 | Suis les sillons gris de la ferme jusqu’aux fenêtres barricadées. Repère les sorties entre les champs. |
| [Dead by Daylight](cite.html#universe-dead-by-daylight) | 18 | 16 | Au domaine MacMillan, cherche l’aiguillage dans la brume. Les rails rouillés mènent aux bâtiments de la mine. |
| [The Texas Chain Saw Massacre](cite.html#universe-the-texas-chain-saw-massacre) | 18 | 16 | Longe la route écrasée de soleil, puis quitte le goudron au niveau du moulin pour retrouver la ferme texane. |

#### Cités anciennes et sanctuaires

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [Cthulhu](cite.html#universe-cthulhu) | 13 | 13 | À R’lyeh, suis l’arête de pierre qui surplombe la mer. Compare les angles des escaliers et les reflets. |
| [Necronomicon](cite.html#universe-necronomicon) | 13 | 13 | Depuis le tapis grenat de Miskatonic, cherche les pupitres au pied des vitraux. Passe entre les rayonnages. |
| [The Mummy](cite.html#universe-the-mummy) | 12 | 13 | À Hamunaptra, longe le bord des tranchées pour retrouver le chemin des terrasses de pierre. |
| [Altered Beast](cite.html#universe-altered-beast) | 13 | 12 | Monte la bande pourpre de la nécropole grecque en prenant les colonnades comme repères. |
| [MediEvil](cite.html#universe-medievil) | 13 | 13 | Dans le cimetière de Gallowmere, suis la bifurcation des pavés de guingois entre les tombes. |
| [Legacy of Kain](cite.html#universe-legacy-of-kain) | 13 | 13 | Compte les neuf piliers de Nosgoth et cherche la traversée de la fracture lumineuse. |
| [Dante's Inferno](cite.html#universe-dante-s-inferno) | 13 | 13 | Aux portes de l’Enfer, remonte les neuf degrés de basalte jusqu’au seuil le plus étroit. |

#### Usines et villes du futur

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [Atomic Heart](cite.html#universe-atomic-heart) | 16 | 15 | Au complexe 3826, remonte les rayons du parvis jusqu’à la fusée de l’exposition. |
| [Deus Ex](cite.html#universe-deus-ex) | 15 | 15 | Sur le parvis de Sarif, les reflets ambrés des laboratoires révèlent l’angle des façades de Détroit. |
| [RoboCop](cite.html#universe-robocop) | 16 | 15 | À la fonderie du vieux Détroit, relève le croisement des rails à la lumière du métal en fusion. |
| [Oddworld](cite.html#universe-oddworld) | 15 | 15 | Dans les enclos de RuptureFarms, passe des cages au broyeur en prenant la sirène comme repère. |
| [NieR](cite.html#universe-nier) | 15 | 15 | Au camp de la Résistance, suis les dalles soulevées par les racines entre les abris de fortune. |
| [The Surge](cite.html#universe-the-surge) | 15 | 15 | Dans le secteur abandonné de CREO, remonte les chevrons orange jusqu’aux bras articulés. |
| [Remember Me](cite.html#universe-remember-me) | 15 | 15 | Sur les toits de Néo-Paris, cherche les marches de métal entre les mansardes éclairées au néon. |

#### Laboratoires et lieux sinistrés

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [House of the Dead](cite.html#universe-house-of-the-dead) | 15 | 15 | Remonte le tapis du manoir Curien. Le fiacre et les pétales signalent le départ de l’allée. |
| [House of the Dead 2](cite.html#universe-house-of-the-dead-2) | 16 | 16 | Prends le campanile comme repère et retrouve la gondole en longeant les quais de la ville de Goldman. |
| [House of the Dead 3](cite.html#universe-house-of-the-dead-3) | 17 | 15 | Compare les trois directions du centre de recherche EFI. Le verre brisé indique la serre éventrée. |
| [Dead Rising](cite.html#universe-dead-rising) | 16 | 15 | Dans le centre commercial de Willamette, suis les losanges du carrelage en direction de l’escalator. |
| [Dino Crisis](cite.html#universe-dino-crisis) | 15 | 15 | Suis les empreintes à trois doigts qui coupent la piste de service du complexe d’Ibis Island. |
| [Parasite Eve](cite.html#universe-parasite-eve) | 14 | 16 | Au Carnegie Hall, choisis une branche de l’allée de velours pour rejoindre la scène du piano. |
| [Stranger Things](cite.html#universe-stranger-things) | 16 | 15 | Remonte la faille rouge du parking de Hawkins en direction du laboratoire. |

#### Des rues de Londres aux toits de Manhattan

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [28 Days Later](cite.html#universe-28-days-later) | 15 | 15 | À Westminster, suis le décalage de la chaussée du pont jusqu’au bus à l’arrêt. |
| [Breaking Bad](cite.html#universe-breaking-bad) | 15 | 15 | Sous la blanchisserie, compare les caillebotis des deux chaînes de lavage et la desserte des cuves. |
| [Ghostbusters](cite.html#universe-ghostbusters) | 15 | 15 | Sur le toit du 55 Central Park West, suis les degrés violets au-dessus de Manhattan. |
| [Extreme Ghostbusters](cite.html#universe-extreme-ghostbusters) | 16 | 15 | Devant les portes de garage de la caserne 23, repère les accès à la cour de manœuvre. |
| [John Wick](cite.html#universe-john-wick) | 16 | 15 | Aux bains du Red Circle, longe les bassins rectangulaires en suivant les coudes des passerelles. |
| [La Casa de Papel](cite.html#universe-la-casa-de-papel) | 14 | 14 | Dans la Fabrique de Madrid, les convoyeurs se croisent près des presses. Repère le chemin des billets. |
| [HITMAN — World of Assassination](cite.html#universe-hitman-world-of-assassination) | 15 | 15 | Dans la cour du palais parisien, parcours les deux branches du podium en T entre les projecteurs. |

#### Couloirs, épreuves et pistes

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [Exit 8](cite.html#universe-exit-8) | 14 | 15 | Sous les néons de la sortie 8, remonte les deux boucles du marquage jaune. Compare les affiches. |
| [The Backrooms — Kane Pixels](cite.html#universe-the-backrooms-kane-pixels) | 14 | 16 | Suis les marques des anciennes cloisons dans la moquette. Les angles du couloir brisent les lignes de vue. |
| [SUPERHOT](cite.html#universe-superhot) | 13 | 14 | Dans l’atrium blanc, relie les passerelles en observant l’orientation des éclats rouges. |
| [Zero Escape: The Nonary Games](cite.html#universe-zero-escape-the-nonary-games) | 13 | 14 | Sur le pont du Gigantic, remonte le teck jusqu’à la proue et repère les portes numérotées. |
| [Squid Game](cite.html#universe-squid-game) | 13 | 14 | Traverse le sable entre les deux lignes de craie. Observe la cour depuis le bout du terrain. |
| [Digital Circus](cite.html#universe-digital-circus) | 14 | 15 | Sous le chapiteau, suis les damiers colorés vers la grande roue et compare les pistes. |
| [Buckshot Roulette](cite.html#universe-buckshot-roulette) | 14 | 15 | Dans le sous-sol du club, suis les deux câbles du haut-parleur et du vumètre vers la table. |

#### Banlieues, ateliers et demeures

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [Family Guy](cite.html#universe-family-guy) | 14 | 17 | À Quahog, traverse par les bandes blanches. L’allée fleurie rejoint le perron à double pignon. |
| [American Dad](cite.html#universe-american-dad) | 16 | 15 | Dans le sous-sol des Smith, suis les câbles bleus depuis l’escalier de bois jusqu’au grand radar. |
| [Disenchantment](cite.html#universe-disenchantment) | 16 | 16 | Depuis la couronne pavée de Dreamland, cherche le balcon royal entre la flèche penchée et le beffroi. |
| [Rick & Morty](cite.html#universe-rick-morty) | 16 | 15 | Fais le tour de la fosse entre les bandes jaunes. À gauche de l’établi, la spirale verte domine le garage. |
| [Solar Opposites](cite.html#universe-solar-opposites) | 15 | 16 | Remonte les sillons de la pelouse vers la soucoupe plantée dans le toit du pavillon bleu. |
| [Oggy et les Cafards](cite.html#universe-oggy-et-les-cafards) | 15 | 15 | Dans la cuisine, suis les miettes du frigo à la pièce montée. La confiture indique le chemin du retour. |
| [Chicken Run](cite.html#universe-chicken-run) | 15 | 15 | À la ferme des Tweedy, suis les empreintes du convoyeur jusqu’au manomètre du four. Retrouve les quatre poulaillers. |
| [Wallace & Gromit](cite.html#universe-wallace-gromit) | 14 | 15 | Du 62 West Wallaby Street, gagne le grille-pain mécanique en suivant les tartines beurrées. |

### Des allées de Moulinsart aux faubourgs de Jacinto

Ces 50 centres réunissent **753 voies**, **742 emprises** et **643 décors indépendants**. Les 99 autres emprises sont peintes dans le sol. Avec les 50 versions ouvertes des passages, la série fournit 693 PNG centraux.

Dans la **boussole**, ouvre **Parcourir les quartiers**, puis **Centres adaptés**. Cherche « allée des domestiques » à Moulinsart ou « Échos du réseau » à New Port City. Chaque quartier de cette série possède deux noms de panorama locaux et une observation à découvrir sur le premier panorama. Les trois identifiants de visite et les découvertes de ta sauvegarde restent les mêmes. L’atelier de la bible donne les trois positions et l’observation dans la fiche d’ensemble.

#### Domaines, villages et donjons

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [Tintin](cite.html#universe-tintin) | 15 | 15 | Pars du losange bleu dans la cour d’honneur. Les graviers bifurquent entre les deux roseraies. La grille de l’orangerie se contourne par le parc. |
| [Kaamelott](cite.html#universe-kaamelott) | 15 | 15 | Fais le tour des douze places du conseil. Rejoins les écuries par la palissade ou par l’arrière du guet. |
| [Le Donjon de Naheulbeuk](cite.html#universe-le-donjon-de-naheulbeuk) | 15 | 15 | Passe entre les rayons de livres et la porte à l’œil rouge. Les flacons du laboratoire indiquent le détour vers la guérite. |
| [The Smurfs](cite.html#universe-the-smurfs) | 15 | 15 | Depuis la fleur de la clairière, suis les chapeaux bleu, rouge et violet. L’escargot indique le long chemin autour de la haie. |
| [Wakfu](cite.html#universe-wakfu) | 16 | 15 | Remonte le marché d’Emelka vers l’enseigne de la marmite. Les cultures en terrasses séparent le silo de la chaîne du moulin. |
| [Reflets d’Acide](cite.html#universe-reflets-d-acide) | 15 | 15 | Pars de la spirale verte et rejoins le cristal suspendu entre les torches. Le sentier de la descente passe à l’ouest de la chaîne. |
| [Les Visiteurs](cite.html#universe-les-visiteurs) | 15 | 16 | Repère les deux poivrières de la grande salle, puis rejoins le pont. Compare la charrette et le fourgon moderne sur l’autre rive. |
| [Famille Pirate](cite.html#universe-famille-pirate) | 15 | 15 | Suis les planches depuis l’ancre jusqu’au mât de la maison. Le récif permet de contourner la chaîne près du phare. |

#### Pyramides et zones de confinement

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [Alien vs Predator](cite.html#universe-alien-vs-predator) | 15 | 16 | Depuis le carrefour de glace de Bouvetøya, suis les dalles sombres vers la pyramide enfouie. |
| [Alien: Covenant](cite.html#universe-alien-covenant) | 15 | 16 | Sous les arcades des Ingénieurs, retrouve la cathédrale au bout du passage de la nécropole. |
| [Prometheus](cite.html#universe-prometheus) | 16 | 16 | Choisis l’un des deux circuits striés autour des dépôts d’urnes du dôme de LV-223. |
| [Predator: Killer of Killers](cite.html#universe-predator-killer-of-killers) | 15 | 15 | Depuis le disque central, explore les rampes de l’arène aux trois trophées. Cette version est installée à bord du vaisseau. |
| [The Predator](cite.html#universe-the-predator) | 15 | 16 | Remonte l’axe 07 entre les deux ponts de levage jusqu’à la coque bleue du hangar. |
| [Prey (2006)](cite.html#universe-prey-2006) | 15 | 16 | Suis le pont violet sous le grand puits de la Sphère. Les changements de perspective marquent les jonctions. |
| [SCP Foundation](cite.html#universe-scp-foundation) | 15 | 15 | Relève les numéros des sas 04, 12 et 19 pour retrouver ton chemin dans l’aile de confinement. |

#### Toits et viaducs

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [Predator 2](cite.html#universe-predator-2) | 15 | 15 | Traverse les toits de brique de Los Angeles en pleine canicule, en gardant les sorties d’air comme repères. |
| [Cyberpunk: Edgerunners](cite.html#universe-cyberpunk-edgerunners) | 14 | 14 | Prends la bretelle supérieure de Santo Domingo et retrouve le croisement des voies sous le viaduc. |
| [Like a Dragon](cite.html#universe-like-a-dragon) | 15 | 15 | Suis le tapis carmin autour de la terrasse au sommet de la Millennium Tower. |
| [Metal Gear Rising](cite.html#universe-metal-gear-rising) | 15 | 14 | Sur les toits de Denver, cherche les plaques composites et les raccords métalliques de World Marshal. |
| [Steins;Gate](cite.html#universe-steins-gate) | 16 | 15 | Sur les toits d’Akihabara, la ligne de cuivre conduit d’un atelier à l’autre sous les antennes. |
| [Terminator](cite.html#universe-terminator) | 15 | 15 | Passe des dalles éclatées aux passerelles du Los Angeles de 2029 en suivant les marquages de la Résistance. |
| [The Dark Knight](cite.html#universe-the-dark-knight) | 16 | 15 | Lis les terrasses de Gotham comme un échiquier et cherche les liaisons entre les immeubles. |

#### Écoles et forteresses

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [Demon Slayer](cite.html#universe-demon-slayer) | 15 | 14 | Compare les deux escaliers de la forteresse dimensionnelle. L’un semble retourner sous sa propre volée. |
| [Fullmetal Alchemist](cite.html#universe-fullmetal-alchemist) | 13 | 14 | Suis les diagonales de la cour de Central entre les rangées de façades militaires et les anneaux des alchimistes. |
| [JoJo's Bizarre Adventure](cite.html#universe-jojo-s-bizarre-adventure) | 16 | 14 | Depuis les carreaux prune et safran de la cour du Caire, passe des arcades au sablier puis à la coupole. |
| [Overlord Anime](cite.html#universe-overlord-anime) | 15 | 14 | Repère les bifurcations du velours écarlate dans les allées du tombeau de Nazarick. |
| [Solo Leveling](cite.html#universe-solo-leveling) | 14 | 14 | Au premier linteau, passe entre les deux brasiers bleus. Le second seuil se trouve à droite du cercle. |
| [Spy x Family](cite.html#universe-spy-x-family) | 16 | 14 | Traverse le terrain vert par les allées obliques. Une balle rouge rebondit sous les arcades de brique de l’école Eden. |
| [Mashle](cite.html#universe-mashle) | 15 | 14 | Les bordures étoilées, les blasons et les grimoires suspendus conduisent au hall des élus d’Easton. |

#### Forêts et reliefs

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [Predators](cite.html#universe-predators) | 18 | 16 | Repère les trois astres au-dessus des totems de la réserve. Les chevrons de terre rouge indiquent le départ de la piste. |
| [Prey](cite.html#universe-prey) | 18 | 15 | Cherche la bifurcation des empreintes dans la boue au pied des tipis des Grandes Plaines. |
| [Predator: Badlands](cite.html#universe-predator-badlands) | 18 | 16 | Sur Genna, remonte les pistes d’ocre entre les plantes carnivores vers la coque envahie de lianes. |
| [Crysis](cite.html#universe-crysis) | 17 | 16 | À la fourche des pontons de Lingshan, choisis l’une des deux branches pour retrouver la plage du poste radio. |
| [Digimon](cite.html#universe-digimon) | 18 | 15 | Sur l’Île des Fichiers, les chemins couleur miel dessinent des circuits. Trois cabines se dressent au milieu du verger. |
| [The Forest](cite.html#universe-the-forest) | 18 | 15 | Les traces de bottes dans la péninsule ramènent au feu du camp. Retrouve le départ de la piste entre les arbres. |
| [Frieren: Beyond Journeys End](cite.html#universe-frieren-beyond-journeys-end) | 18 | 16 | Suis les fleurs du souvenir depuis le moulin jusqu’au mémorial. Les stèles jumelles balisent la traverse de l’ouest. |

#### Îles, canaux et rivages

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [Beyond Good & Evil](cite.html#universe-beyond-good-evil) | 13 | 13 | À Hillys, repère l’atelier des aéroglisseurs à la pointe du quai de pierre, puis passe d’un canal à l’autre. |
| [Discworld](cite.html#universe-discworld) | 14 | 13 | Traverse le pont de cuivre entre les parapets des deux rives de l’Ankh. |
| [Ghost in the Shell](cite.html#universe-ghost-in-the-shell) | 14 | 14 | À New Port City, compare les deux voies du canal en prenant les reflets des verrières comme point de repère. |
| [Lilo & Stitch](cite.html#universe-lilo-stitch) | 13 | 13 | Retrouve le chemin de la maison dans le sable blond du littoral de Kauai. |
| [Ecco the Dolphin](cite.html#universe-ecco-the-dolphin) | 13 | 13 | Dans la baie natale, passe entre les deux pentes en suivant le courant turquoise. |
| [Cuphead](cite.html#universe-cuphead) | 13 | 13 | Longe les méandres de la rivière peinte sur les berges d’Inkwell Isle. |
| [Zootopia](cite.html#universe-zootopia) | 14 | 13 | Dans la gare de Savanna Central, compare les chemins prévus pour les voyageurs de trois tailles. |

#### Ponts, coursives et arènes

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [Counter-Strike](cite.html#universe-counter-strike) | 14 | 15 | Depuis la rosace du souk, vise l’escalier sous les créneaux, puis suis les bordures ocre de la promenade en zigzag. |
| [Left 4 Dead](cite.html#universe-left-4-dead) | 13 | 15 | Repère les balises rouges sur les bords du toit de l’hôpital Mercy avant de rejoindre l’aire d’évacuation. |
| [Team Fortress 2](cite.html#universe-team-fortress-2) | 14 | 16 | Choisis une rive entre les deux chantiers et cherche la traversée du canal. |
| [Unreal](cite.html#universe-unreal) | 14 | 16 | Monte en diagonale sur les caillebotis pour comparer les deux cuves de hauteurs différentes. |
| [Unreal Tournament](cite.html#universe-unreal-tournament) | 14 | 16 | Depuis le losange de départ, suis l’une des passerelles croisées vers la roue de chronométrage. |
| [Unreal Tournament 2004](cite.html#universe-unreal-tournament-2004) | 14 | 16 | À Rankin, les dalles de fonte mouillées conduisent à la verrière en dents de scie de l’atelier. |
| [Gears of War](cite.html#universe-gears-of-war) | 14 | 15 | Depuis la rosace marine, monte les marches de la rotonde restée intacte dans les faubourgs de Jacinto. |

### Des quais de Port Royal au village gaulois

Ouvre **Galerie des 525 centres** dans l’atlas pour comparer les arrivées par groupes de six. Choisis une image pour passer au plan complet et à ses fiches de décor. Le champ de recherche accepte les mots dans le désordre, sans accents. Dans la boussole du jeu, le filtre **Centres adaptés** permet de parcourir les univers adaptés déjà accessibles. Essaie « Destiny Stargate » ou « île Mêlée ».

Les 38 centres de cette série ajoutent **593 voies**, **574 emprises** et **494 décors indépendants**. Les 80 emprises restantes appartiennent au sol. Avec les 38 variantes de portes ouvertes, la série fournit 532 PNG centraux. Les 40 extensions disposant d’une fiche locale `data/mosaicUniversePlaces.js` ont désormais toutes un centre sur mesure. Elles font partie du total de 450.

| Univers | Voies | Emprises | Repères de visite |
|---|---:|---:|---|
| [Pirates of the Caribbean](cite.html#universe-pirates-of-the-caribbean) | 17 | 17 | Oriente-toi avec la rose des vents. Remonte vers le cadran solaire du bastion, puis gagne la jetée par la digue qui contourne les cabestans. |
| [Secret of Monkey Island](cite.html#universe-secret-of-monkey-island) | 16 | 17 | Depuis la roue incrustée, passe entre la taverne et l’horloge. Suis les planches vers l’anse à l’ouest pour éviter la chaîne de la chaloupe. |
| [Aliens](cite.html#universe-aliens) | 15 | 16 | Franchis la marque 426 et suis le long couloir pressurisé du poste des opérations. |
| [Aliens vs Predator: Requiem](cite.html#universe-aliens-vs-predator-requiem) | 15 | 15 | Depuis le H blanc de la terrasse, repère les feux du bord avant de rejoindre les urgences dans la nuit. |
| [Alien 3](cite.html#universe-alien-3) | 15 | 16 | Cherche la coulée sous la grille circulaire et suis les chemins de fer ajourés au-dessus des fourneaux. |
| [Alien: Romulus](cite.html#universe-alien-romulus) | 16 | 16 | Sur le quai bicolore A-B, choisis une coursive radiale pour contourner le puits de fret. |
| [Alien Resurrection](cite.html#universe-alien-resurrection) | 15 | 16 | Passe entre les filtres de la plateforme 08 et longe les cuves éclairées du laboratoire. |
| [The Thing](cite.html#universe-the-thing) | 16 | 16 | Pars du baraquement 31. Retrouve dans la neige les doubles traces de chenilles qui suivent la crête. |
| [Futurama](cite.html#universe-futurama) | 15 | 15 | Suis les deux boucles de verre menthe autour de New New York en prenant le tube du haut comme repère. |
| [The Simpsons](cite.html#universe-the-simpsons) | 15 | 15 | Contourne les maisons à pignon par les deux boucles du bus. Les massifs séparent la rue des jardins. |
| [Jet Set Radio](cite.html#universe-jet-set-radio) | 16 | 15 | Repère le croisement des rails rose et citron à la gare routière de Shibuya-chō. Change de ligne devant la façade aux haut-parleurs. |
| [Tokyo Ghoul](cite.html#universe-tokyo-ghoul) | 16 | 15 | Remonte la venelle des libraires vers la verrière. Le reflet des fenêtres ambrées annonce le café. |
| [Back to the Future](cite.html#universe-back-to-the-future) | 15 | 14 | Traverse la pelouse en diagonale entre le disquaire et le bar à milkshakes. Retrouve la place de Hill Valley en 1955. |
| [Yakuza](cite.html#universe-yakuza) | 16 | 15 | Longe le parvis du cinéma et vise la tour aux écrans bleus au bout de l’avenue de Kamurocho. |
| [Stargate](cite.html#universe-stargate) | 15 | 14 | Remonte la rampe du bunker du SGC dans l’axe du plan d’eau vertical. |
| [Stargate Atlantis](cite.html#universe-stargate-atlantis) | 14 | 13 | Pars de la rosace en cuivre sous le bouclier. À chaque départ de pont, observe la position des escaliers de la Porte. |
| [Stargate Infinity](cite.html#universe-stargate-infinity) | 14 | 14 | À l’arche d’évacuation du SGC, repère les flèches orange au sol et dépasse le simulateur. |
| [Stargate Universe](cite.html#universe-stargate-universe) | 14 | 13 | Entre dans la galerie sombre du Destiny. Les côtes de bronze guident le regard vers la baie stellaire. |
| [Les Aventuriers du Survivaure](cite.html#universe-les-aventuriers-du-survivaure) | 14 | 14 | Sur le pont du NHL2987, prends la rose des vents comme point de départ pour retrouver le comptoir de cantine. |
| [Cowboy Bebop](cite.html#universe-cowboy-bebop) | 14 | 13 | Regagne le hangar par la passerelle d’amarrage. La plaque tournante est striée comme un disque vinyle. |
| [Final Fantasy VIII](cite.html#universe-final-fantasy-viii) | 17 | 15 | Suis la galerie circulaire autour de la rotonde de céramique et de verre du hall de Balamb Garden. |
| [Final Fantasy XIII](cite.html#universe-final-fantasy-xiii) | 16 | 15 | Cherche le train immobilisé sur son rail dans la travée nord de Hanging Edge. |
| [Final Fantasy XV](cite.html#universe-final-fantasy-xv) | 15 | 15 | Remonte le boulevard nocturne de Lucis. Les deux diagonales s’écartent à l’entrée du parvis de la Citadelle. |
| [Guilty Gear](cite.html#universe-guilty-gear) | 17 | 15 | Choisis l’une des deux promenades en pétale et rejoins la serre des roses. |
| [Soul Calibur](cite.html#universe-soul-calibur) | 15 | 15 | Traverse la cour de dalles fendues entre les fossés et attaque la montée du trône. |
| [Sword Art Online](cite.html#universe-sword-art-online) | 16 | 15 | Oriente-toi entre le clocher et la fontaine à cristal de la place du Départ. |
| [Doom Sweeper — Safe Apocalypse](cite.html#universe-doom-sweeper-safe-apocalypse) | 13 | 15 | Depuis les hachures de la bretelle, retrouve la séparation des deux chaussées fissurées du viaduc. |
| [Spider: The Video Game](cite.html#universe-spider-the-video-game) | 14 | 15 | À l’échelle des composants, longe la rangée de broches de la mémoire, puis suis les pistes de cuivre. |
| [Quake](cite.html#universe-quake) | 14 | 15 | Repère la grille octogonale portée au rouge et les deux volées obliques du complexe. |
| [Titanfall 2](cite.html#universe-titanfall-2) | 13 | 15 | Suis les rouleaux d’ouest en est depuis le plateau tournant du hall de l’usine. |
| [Neon Genesis Evangelion](cite.html#universe-neon-genesis-evangelion) | 14 | 15 | Dans le Géofront, tourne à soixante degrés en suivant les joints des plaques hexagonales. |
| [Warhammer 40,000: Space Marine](cite.html#universe-warhammer-40-000-space-marine) | 15 | 16 | Quitte la voie d’apparat écarlate pour l’allée des marteaux du manufactorum. |
| [Crash Bandicoot](cite.html#universe-crash-bandicoot) | 18 | 16 | Remonte vers les ruines à gradins en suivant les trois chevrons de fruits qui surplombent les caisses. |
| [Predator](cite.html#universe-predator) | 19 | 16 | Pars de la carlingue et suis les empreintes jusqu’à leur disparition sous les fougères. |
| [Avatar (Na'vi)](cite.html#universe-avatar-na-vi) | 18 | 16 | Suis les nervures bleues du sol sous la voûte bioluminescente du sous-bois de Pandora. |
| [Rayman](cite.html#universe-rayman) | 19 | 15 | Reste sur la piste ocre et suis les spirales des grandes feuilles roses de la forêt. |
| [Horizon Zero Dawn](cite.html#universe-horizon-zero-dawn) | 18 | 15 | Depuis la corniche, emprunte les marches de grès qui relient les deux places ensoleillées de la capitale carja. |
| [Asterix & Obelix](cite.html#universe-asterix-obelix) | 19 | 16 | Emprunte la rue du marché et fais le tour des menhirs du village gaulois. |

### Les 24 mondes originaux

Ouvre la boussole et choisis **Mondes originaux**. Les destinations proposées dépendent de tes recrutements. Sur le plan local, rejoins les trois étapes de la **Promenade** dans l’ordre qui te plaît. Une phrase se révèle sous chaque étape après le passage à pied. Au Port Sans Pavillon, par exemple, les trois observations vont des nœuds sur les mâts au vote d’une voix venue de la mer.

Les 72 notes existent en français et en anglais. Les visites des anciennes sauvegardes les révèlent aussi. Les notes ne consomment aucune ressource et ne modifient ni le score de traversée ni les trois panoramas. Dans l’atelier, le prompt d’ensemble rassemble les notes et les coordonnées du parcours.

Les 17 nouveaux centres originaux ci-dessous complètent ceux du [Nexus](cite.html#universe-nexus-de-convergence), de [Neon Requiem](cite.html#universe-neon-requiem), de [The Aether Crown](cite.html#universe-the-aether-crown), de [The Crownless Sea](cite.html#universe-the-crownless-sea), de [Thalassa](cite.html#universe-thalassa-mn-mique), de [Méridien Creux](cite.html#universe-m-ridien-creux) et de [Viridienne](cite.html#universe-viridienne-ultime). Pour les 20 univers du manifeste de campagne, chaque prompt cite le tableau de référence du niveau et la palette du jeu.

![La place aux Mille Cadrans de Méridiana](captures/cite-meridiana.jpg)

| Quartier | Voies | Emprises | Parcours conseillé |
|---|---:|---:|---|
| [Meridian Clockwork](cite.html#universe-meridian-clockwork) | 14 | 15 | Fais le tour de la rose de lapis de Méridiana. Les cadrans et les contrepoids donnent la cadence de chaque bifurcation. |
| [Aevum Fracture](cite.html#universe-aevum-fracture) | 14 | 15 | Passe d’une gare à la suivante. Trois failles bleues divisent la chaussée en quatre époques qui se rejoignent à minuit. |
| [Mythos Primordia](cite.html#universe-mythos-primordia) | 15 | 16 | Entre les rayonnages vides, retrouve les cinq sons autour de la table des archives. Le fond indigo laisse voir les formes suspendues. |
| [Aetherion: Seven Laws of Magic](cite.html#universe-aetherion-seven-laws-of-magic) | 15 | 16 | Pars des sept branches de l’étoile incrustée dans le parquet. Retrouve le livre ouvert parmi les travées violettes. |
| [Infernum: Nine Pits](cite.html#universe-infernum-nine-pits) | 15 | 16 | Compte les neuf points du plateau de pesée avant de traverser le marché. Le fléau de la balance domine les chaînes des étals. |
| [Valedor: The Shattered Crown](cite.html#universe-valedor-the-shattered-crown) | 15 | 16 | Depuis la couronne fendue, remonte vers la cloche. Les ateliers encadrent la place à égale distance du bronze. |
| [Imperium Aeternum](cite.html#universe-imperium-aeternum) | 13 | 16 | Au Forum, pars de la mosaïque et suis les deux branches de la voie sacrée qui contournent la colonne aux quatre ombres. |
| [Kemet: The Devoured Sun](cite.html#universe-kemet-the-devoured-sun) | 15 | 16 | Descends entre les cartouches de la Salle des Deux Vérités. Le disque noir ailé surplombe la pesée. |
| [Aegea: War of the Moirai](cite.html#universe-aegea-war-of-the-moirai) | 18 | 16 | À chaque tournant, retrouve le fil rouge parmi les courbes des rails en bronze. Les passages coupent les anneaux du labyrinthe. |
| [Mandate of Nine Heavens](cite.html#universe-mandate-of-nine-heavens) | 17 | 16 | Remonte les lacets du fleuve jusqu’aux guichets des pétitions. Cherche les neuf sceaux vermillon du Bureau. |
| [Ilyr Concordat](cite.html#universe-ilyr-concordat) | 14 | 14 | Longe la coursive bleue vers les arbres de Nym. Les voies des délégations se rejoignent sous le verre violet. |
| [Helios 56](cite.html#universe-helios-56) | 14 | 14 | Place-toi sur la rosace de la parade de Tomorrowville. La fusée indique le côté des départs lunaires. |
| [Iron Tempest](cite.html#universe-iron-tempest) | 14 | 14 | Repère les deux bandes de roulage de Zephyr. Elles séparent les abris voûtés de la voie du train blindé. |
| [The Drowned Testament](cite.html#universe-the-drowned-testament) | 16 | 16 | La rose des vents de Greywake sépare l’Institut Pelagic à l’ouest et la goélette à l’est. Reviens par le phare. |
| [Yomi no Kage](cite.html#universe-yomi-no-kage) | 13 | 17 | Fais le tour de la cour octogonale de l’Archive Onmyō, puis retrouve les tablettes qui blanchissent au passage de la Parade. |
| [Tawantinsuyu: The Split Sun](cite.html#universe-tawantinsuyu-the-split-sun) | 17 | 16 | Pars du palier en croix sous le Soleil Noir. Les fanions indiquent les quatre itinéraires de la route haute. |
| [Nine Realms: Last Twilight](cite.html#universe-nine-realms-last-twilight) | 16 | 15 | Suis les paliers irisés du Bifröst entre Yggdrasil et le cercle des neuf pierres. Le givre marque les changements de direction. |

### Huit nouvelles adaptations

![Le pont laqué des bains au crépuscule](captures/cite-bains.jpg)

| Quartier | Voies | Emprises | Parcours conseillé |
|---|---:|---:|---|
| [Voyage de Chihiro](cite.html#universe-voyage-de-chihiro) | 17 | 17 | Franchis le pont laqué face aux lanternes. À gauche, la roue du moulin indique le chemin des cèdres. À droite, passe derrière les chaudières pour contourner l’écluse. |
| [Blade Runner](cite.html#universe-blade-runner) | 17 | 14 | Repère l’œil lumineux sur la façade. Les rues obliques montent vers les terrasses et la ligne de tram sous la pluie. |
| [Mirror's Edge](cite.html#universe-mirror-s-edge) | 13 | 15 | Suis la trace rouge à travers les toits blancs. Les diagonales débouchent sur la flèche vitrée. |
| [Metal Gear](cite.html#universe-metal-gear) | 15 | 14 | Traverse le cercle de l’héliport de Shadow Moses. Repère les deux pistes de service qui quittent le quai dans la neige. |
| [Borderlands](cite.html#universe-borderlands) | 15 | 18 | À Fyrestone, la grande éolienne signale la séparation des ornières. Suis celle qui longe le panneau de récupération. |
| [Borderlands 2](cite.html#universe-borderlands-2) | 13 | 17 | Sur le plateau de Southern Shelf, retrouve les deux branches de la piste entre le disque d’amarrage et les portes de Liar’s Berg. |
| [Spyro](cite.html#universe-spyro) | 16 | 16 | Depuis la prairie des Artisans, remonte entre les gemmes de la lagune et le moulin. Le chemin tourne deux fois avant le portail. |
| [Minecraft](cite.html#universe-minecraft) | 16 | 14 | Dans la carrière, repère la galerie boisée et les deux treuils. Les rails suivent les créneaux du bord supérieur. |

Ces 25 centres représentent **377 voies**, **389 emprises** et **343 décors indépendants**. Les 46 autres emprises sont intégrées au sol. Avec les 25 portes ouvertes, on obtient 368 PNG centraux pour ce lot.

### Dix-huit autres quartiers

![Les quais et le navire au Port Sans Pavillon](captures/cite-port.jpg)

| Quartier | Voies | Emprises | Parcours conseillé |
|---|---:|---:|---|
| [Alien](cite.html#universe-alien) | 14 | 16 | Remonte le rail des chariots vers le treuil du Nostromo. Le monte-charge de l’ouest permet de contourner la grille. |
| [Mass Effect](cite.html#universe-mass-effect) | 14 | 15 | Entre la navette et le tableau des départs, rejoins la verrière. Les deux baies donnent sur le trafic de la Citadelle. |
| [Dead Space](cite.html#universe-dead-space) | 15 | 17 | Suis la ligne cyan du pont entre les deux ouvertures sur la fournaise. De là, observe les nervures au-dessus de la galerie. |
| [The Aether Crown](cite.html#universe-the-aether-crown) | 13 | 15 | Depuis les chaudières du Marché de Cuivre, prends la première rampe en dents de scie et redescends par le second tablier. |
| [The Crownless Sea](cite.html#universe-the-crownless-sea) | 15 | 15 | Sur le ponton du Port Sans Pavillon, longe le bassin de radoub. La rose des vents indique les planches qui mènent à la cloche. |
| [Assassin's Creed](cite.html#universe-assassin-s-creed) | 14 | 15 | Les diagonales de la place séparent la coupole du campanile. Rejoins les terrasses entre les toits de Florence. |
| [Dark Souls](cite.html#universe-dark-souls) | 15 | 16 | Repère les torches de la barbacane depuis le foyer. Les quatre escaliers coupent les lacets de la rue des pèlerins. |
| [Devil May Cry](cite.html#universe-devil-may-cry) | 15 | 15 | Le tapis grenat se sépare devant la rosace de marbre. Contourne la basilique du côté de l’orgue pour retrouver l’escalier. |
| [Doom](cite.html#universe-doom) | 15 | 15 | Depuis la plateforme octogonale, vise le four 03. Sur le quai de fret, compare les passerelles au-dessus de la lave. |
| [Cyberpunk](cite.html#universe-cyberpunk) | 17 | 15 | Pars des reflets roses du marché de Kabuki et remonte les deux passerelles qui se rejoignent derrière la halle. |
| [Silent Hill f](cite.html#universe-silent-hill-f) | 14 | 15 | Descends des cèdres jusqu’aux lanternes. Les massifs écarlates d’Ebisugaoka jalonnent le détour des bains. |
| [The Last of Us](cite.html#universe-the-last-of-us) | 14 | 16 | À Boston, longe les briques au nord pour éviter le barrage du mirador, puis rejoins la cour de distribution. |
| [BioShock](cite.html#universe-bioshock) | 14 | 16 | À Rapture, suis les incrustations en éventail jusqu’à la pharmacie. Reviens par les hublots de la bathysphère. |
| [Fallout](cite.html#universe-fallout) | 13 | 16 | Contourne la guérite par le marché et retrouve la file de rationnement entre la citerne et les réserves. |
| [Portal](cite.html#universe-portal) | 14 | 15 | Suis les pointillés des deux cadres de test. Le rail descend par paliers entre le piston et le puits de maintenance. |
| [Sonic](cite.html#universe-sonic) | 15 | 16 | Prends la crête au-dessus des lagunes. La palmeraie te ramène sous l’arche de terre rouge, entre les deux mâts. |
| [Tomb Raider](cite.html#universe-tomb-raider) | 15 | 16 | Emprunte la passerelle devant les trois chutes, puis les marches taillées dans la falaise vers les roues de pierre. |
| [Attack on Titan](cite.html#universe-attack-on-titan) | 16 | 15 | Longe la courtine de Shiganshina et emprunte les ruelles à colombages pour déboucher devant les tours jumelles. |

Ces 18 centres ajoutent **262 voies** et **279 emprises**. Parmi celles-ci, **232 décors** sont dessinés séparément et disposent tous d’un prompt individuel. Les 47 autres emprises délimitent des parties fixes du sol. Les 18 versions ouvertes des passages portent le total de ce lot à **250 sprites centraux**.

![Le parvis de Rapture et les incrustations en éventail](captures/cite-rapture.jpg)

### Seize autres parcours

| Quartier | Voies | Emprises | Parcours conseillé |
|---|---:|---:|---|
| [Viridienne Ultime](cite.html#universe-viridienne-ultime) | 12 | 13 | Pars de la pépinière, longe les prismes et remonte les racines jusqu’à la terrasse du Soleil-Racine. |
| [Méridien Creux](cite.html#universe-m-ridien-creux) | 13 | 15 | Repère le grand cadran au sol et passe entre les comptoirs pour contourner le péage. |
| [Thalassa Mnémique](cite.html#universe-thalassa-mn-mique) | 12 | 15 | Depuis la rose des vents, suis les allées de part et d’autre de l’Archive de sel jusqu’aux sondes. |
| [Naruto Shippuden](cite.html#universe-naruto-shippuden) | 14 | 17 | Remonte la coursive d’Ame au-dessus des écluses. Les conduites indiquent les changements de direction. |
| [Boruto: Naruto Next Generations](cite.html#universe-boruto-naruto-next-generations) | 18 | 16 | Suis les rails jusqu’au fronton des examens et retrouve les entrées A et B. |
| [Boruto: Two Blue Vortex](cite.html#universe-boruto-two-blue-vortex) | 16 | 18 | Retrouve le cercle des examens sous les décombres et cherche les passages qui ont survécu. |
| [Silent Hill](cite.html#universe-silent-hill) | 16 | 17 | Suis l’ancienne ligne 07 entre la clinique et les sapins de South Vale. |
| [The Matrix](cite.html#universe-the-matrix) | 16 | 18 | Compte les cabines de part et d’autre du central pour retrouver la bonne rue. |
| [Nexus de Convergence](cite.html#universe-nexus-de-convergence) | 16 | 14 | Suis les allées violettes jusqu’à la rose astrale et remonte vers le balcon de la Route X. |
| [Neon Requiem](cite.html#universe-neon-requiem) | 15 | 14 | Cherche le comptoir sous le soleil artificiel de Nadir-9 et suis les reflets du bazar. |
| [Final Fantasy VII](cite.html#universe-final-fantasy-vii) | 14 | 14 | Longe la cuve éclairée au Mako et observe les rails sous la passerelle. |
| [Half-Life](cite.html#universe-half-life) | 13 | 15 | Repère le chariot, puis suis la bifurcation orange jusqu’à la chambre d’essai. |
| [Dragon Ball Z](cite.html#universe-dragon-ball-z) | 16 | 18 | Suis les lagunes en remontant les falaises sous les trois soleils de Namek. |
| [Star Wars](cite.html#universe-star-wars) | 15 | 15 | Prends les lacets du canyon pour atteindre les tribunes des mécaniciens de Mos Espa. |
| [Harry Potter](cite.html#universe-harry-potter) | 14 | 14 | Choisis un des deux escaliers depuis la rose des vents et retrouve la galerie des hiboux. |
| [The Lord of the Rings](cite.html#universe-the-lord-of-the-rings) | 15 | 16 | Compare les deux chaussées de la tour de veille au-dessus des coulées de lave. |

Ces 16 centres comptent **235 voies**, **249 emprises** et **111 fiches de décors centraux**. Les façades, le sol et les itinéraires d’Ame, des deux époques de Boruto, de Namek, de Mos Espa, de South Vale, de Matrix, du Nexus et de Nadir-9 ont été retravaillés.

Les 525 centres réunissent **7 332 voies** et **7 612 emprises** dans leurs plans dédiés. La simulation vérifie 10 500 trajets et 1 050 traversées chronométrées dans les deux sens. Les captures montrent l’arrivée dans le jeu. Les essais au clavier et au tactile simulé à Moulinsart, dans le gouffre de Reflets d’Acide, à Port Royal, sur l’île de Mêlée, à Rapture et au Marché de Cuivre couvrent aussi le plan illustré, le zoom, les deux relais, l’ouverture du passage et le retour à la Galerie.

![Les passerelles et les trois chutes de la Vallée perdue](captures/cite-vallee.jpg)

## Du territoire au tracé

Les 525 plans centraux ont chacun un dessin et un réseau de voies propres. Les cinq anneaux, les deux relais, le raccourci et le portail de retour sont communs aux quartiers. Les chemins périphériques, les services et certains modèles d’accessoires restent partagés. La couverture des centres mesure le nombre de plans réalisés. Les intérieurs et les activités ont leurs propres indicateurs.

![Les 24 bâtiments repères des mondes originaux](captures/cite-reperes.png)

Les horloges de Meridian Clockwork, le phare du Drowned Testament et la verrière de Viridienne reprennent des motifs de leurs panoramas. Le bâtiment visible et l’endroit d’où l’on observe le paysage ont des positions distinctes.

## Atelier des sprites

Dans l’[atlas interactif](cite.html), choisis un lieu, puis **Atelier des sprites**. Trois exports décrivent l’ensemble du quartier. **Sol seul** fournit le fond à l’échelle de jeu, sans personnages, bâtiments indépendants, relais ou interface. **Décor complet** réunit le terrain et les bâtiments en 2 880 × 1 800 pixels, sans marqueurs ni interface. Le nom du PNG indique si le passage est ouvert ou fermé. **Prompt du quartier et tracés** décrit la composition, le centre des emprises et les axes de circulation.

Choisis ensuite un bâtiment dans la liste. **Situer sur le plan** agrandit la carte et encadre le bâtiment. Le damier permet de contrôler ses contours. **PNG transparent** extrait le rendu de référence. **Prompt .txt** conserve les sources, les matières, les dimensions, le pivot et la base de collision. Pour la porte des relais, bascule le raccourci dans le plan afin de comparer ses deux états. Les deux états partagent la même taille et le même pivot, y compris pour les barrières suspendues. Le pivot est exprimé depuis le coin supérieur gauche du PNG. Place-le au centre du bord inférieur de la collision, décalé de 24 unités vers le bas pour retrouver l’appui des pieds.

Pour chacun des 18 postes de **BIT.TRIP**, **The Ball**, **Chappie**, **R.E.P.O.**, **Sanctum** et **The Da Vinci Code**, le bouton **Afficher le poste réglé** permet de comparer le décor au repos et après validation. Les fichiers `-calibrated.png` et leurs prompts décrivent le second état. Le cadre et le pivot sont communs aux deux versions. Ce réglage de prévisualisation ne touche pas à la sauvegarde du jeu.

La commande `python3 scripts/bibleCite/browser.py --pack /tmp/quartiers.zip` écrit un dossier par Trame. Chaque dossier contient les PNG, les prompts individuels, le plan de production et le fichier `ancrages.json`. Le catalogue comprend 8 679 PNG transparents, dont 525 paires de passages et 18 paires de postes. Les dessins proviennent des calques du moteur. Les références en ligne sont des liens documentaires. Aucune image externe n’est chargée pour faire fonctionner le jeu ou la bible.

### Contrôler les variantes

L’export compare les fichiers PNG de toute la collection. En cas de doublon, il signale les deux chemins à vérifier. Ce contrôle a permis de distinguer 25 accessoires ou états de passage qui partageaient leur dessin. Il ne mesure pas les ressemblances de style. Les emprises de collision de ces décors restent inchangées.

- À [Rapture](cite.html#universe-bioshock), compare les deux quais. À [Nice](cite.html#universe-noelle-perna), le petit parasol rayé distingue le guéridon sous les volets.
- Dans [Saw](cite.html#universe-saw), observe les aiguilles des deux manomètres sur les conduites extérieures en ouvrant la grille des filtres.
- Dans [Matrix](cite.html#universe-the-matrix), les lecteurs du contrôle de transfert affichent deux pistes lumineuses après la disparition des faisceaux rouges.

## Provenance et limites

Le catalogue réunit 24 mondes originaux et 501 adaptations. Les 1 034 citations renvoient à 1 027 adresses distinctes. Les 501 adaptations ont une référence d’univers et une référence au lieu ou au décor. Parmi ces dernières, 113 nouvelles fiches documentent un parti pris de dessin. Par exemple, le pont de Manhattan précise la structure du tablier et la gare de Shinjuku éclaire l’organisation des accès. Pour les sites fictifs, un exemple de construction, de matière ou de signalétique peut guider le dessin. Ces analogies sont indiquées dans les sources. Les trajectoires, les proportions et les raccordements sont des créations pour la Cité. La couverture documentaire ne mesure pas une fidélité visuelle à l’échelle 1:1.

Une fiche de clip, un synopsis ou une couverture peut confirmer une époque ou une ambiance. La mention « lieu » ne garantit ni le visionnage de la séquence, ni l’exactitude des distances. Les prompts distinguent le contexte documentaire de la composition proposée. Pour corriger ou compléter les références, éditer [le registre](../../scripts/bibleCite/references.json), puis reconstruire l’atlas.

## Couverture du catalogue complet

| Critère | Mesure | Couverture |
|---|---:|---:|
| Quartiers avec nom, repère, ambiance et traversée en français et anglais | 525 / 525 | 100 % |
| Quartiers avec plan, tracé et collisions distincts | 525 / 525 | 100 % |
| Mondes originaux avec bâtiment repère spécifique | 24 / 24 | 100 % |
| Trajets depuis l’arrivée vers 20 destinations fixes, porte fermée | 10 500 / 10 500 | 100 % |
| Panoramas accessibles dans les quartiers | 1 575 / 1 575 | 100 % |
| Traversées aller et retour validées puis relues en sauvegarde | 1 050 / 1 050 | 100 % |
| Promenades avec validation des trois étapes et rechargement | 1 575 / 1 575 | 100 % |
| Quartiers avec épreuve ou parcours de proximité | 525 / 525 | 100 % |
| Quartiers avec intérieur jouable | 525 / 525 | 100 % |
| Anciens parcours guidés dotés d’une salle jouable | 169 / 169 | 100 % |
| Mondes originaux avec intérieur, épreuve et contrat | 24 / 24 | 100 % |
| Intérieurs avec solution vérifiée | 525 / 525 | 100 % |
| Tournées de rue avec sceau à obtenir | 1 575 / 1 575 | 100 % |
| Quartiers avec rallye photo et triptyque à débloquer | 525 / 525 | 100 % |
| Clichés accessibles et relus en sauvegarde par simulation | 1 575 / 1 575 | 100 % |
| Cartes postales de quartier déblocables | 525 / 525 | 100 % |
| Approches des décors, passage fermé | 7 611 / 7 611 | 100 % |
| Quartiers avec prompt d’ensemble, export de sol et atelier de décors | 525 / 525 | 100 % |
| Cœurs de quartiers avec plan et architecture entièrement spécifiques | 525 / 525 | 100 % |
| Extensions avec fiche de lieu locale et centre sur mesure | 40 / 40 | 100 % |
| Mondes originaux avec centre sur mesure | 24 / 24 | 100 % |
| Notes de promenade bilingues des mondes originaux | 72 / 72 | 100 % |
| Univers adaptés avec centre sur mesure | 501 / 501 | 100 % |
| Adaptations avec récit bilingue du premier panorama | 501 / 501 | 100 % |
| Adaptations avec source externe | 501 / 501 | 100 % |
| Adaptations avec source sur le lieu ou le décor | 501 / 501 | 100 % |
| Univers avec au moins une des 564 missions de personnage | 525 / 525 | 100 % |
| Quartiers avec horaires et météo locale | 525 / 525 | 100 % |
| Tournées selon la phase et l’état du raccourci | 4 200 / 4 200 | 100 % |
| Salles avec comptoir, gardien et boutique | 525 / 525 | 100 % |
| Victoires accessibles, duel et expert | 1 050 / 1 050 | 100 % |
| Combinaisons gagnantes vérifiées avec les deux bonus | 2 100 / 2 100 | 100 % |
| Articles achetables pour l’éclaireur | 1 575 / 1 575 | 100 % |

Les 525 quartiers occupent chacun 2 880 × 1 800 unités, contre 1 920 × 1 180 auparavant. Leur surface augmente de 128,81 %. Les quatre secteurs centraux s’ajoutent aux quartiers d’univers. Ils portent le total à 1 587 panoramas et 1 058 traversées. Les 275 univers sans mission de personnage spécifique conservent leurs activités d’exploration. Chaque carte représente une reconstruction originale dans la Cité. Les mesures portent sur les éléments indiqués et ne certifient pas une reproduction à l’identique des univers de référence.

## Répertoire des gardiens

Le lien du quartier ouvre le comptoir en entraînement. Le conseil décrit l’attaque de base. Les neuf familles de tirs se combinent avec la rotation du bouclier, les phases et la difficulté.

| Quartier | Salle | Gardien | Accueil | Matière | Conseil |
|---|---|---|---|---|---|
| [28 Days Later](interieurs.html?world=28%20Days%20Later&counter=1) | Impériale du bus | Cale verrouillée | Ezra · archiviste de nuit | toile de fret | Avance entre les rangées obliques. |
| [A Nightmare on Elm Street](interieurs.html?world=A%20Nightmare%20on%20Elm%20Street&counter=1) | La cave qui respire | Fournaise | Venn · mécanicien | scories de forge | Avance entre les rangées obliques. |
| [Absolver: Downfall](interieurs.html?world=Absolver%3A%20Downfall&counter=1) | Cour des stèles | Midi fixe | Sola · maîtresse de cour | ambre solaire | Le quadrillage se resserre puis se rouvre. |
| [Ado](interieurs.html?world=Ado&counter=1) | Régie du contre-jour | Midi fixe | Isel · régisseuse | ambre solaire | Le quadrillage se resserre puis se rouvre. |
| [Adoprixtoxis](interieurs.html?world=Adoprixtoxis&counter=1) | Pont de veille | Œil oblique | Nell · quartier-maître | pierre de veille | Les impacts forment des losanges autour du noyau. |
| [Aegea: War of the Moirai](interieurs.html?world=Aegea%3A%20War%20of%20the%20Moirai&counter=1) | Vestibule du mur pivotant | Dent de fer | Zora · épigraphiste | acier bleui | Deux colonnes avancent ensemble. |
| [Aetherion: Seven Laws of Magic](interieurs.html?world=Aetherion%3A%20Seven%20Laws%20of%20Magic&counter=1) | Chambre du huitième visa | Sceau de cire | Tess · serrurière | papier laqué | Le faisceau balaie un côté à chaque tour. |
| [Aevum Fracture](interieurs.html?world=Aevum%20Fracture&counter=1) | Galerie de minuit | Heure perdue | Lio · aiguilleur | rouages dorés | Le quadrillage se resserre puis se rouvre. |
| [Agony](interieurs.html?world=Agony&counter=1) | Voûte des racines | Fournaise | Zora · épigraphiste | scories de forge | Avance entre les rangées obliques. |
| [Alien](interieurs.html?world=Alien&counter=1) | Conduits de recyclage | Dent de fer | Nell · quartier-maître | acier bleui | Avance entre les rangées obliques. |
| [Alien 3](interieurs.html?world=Alien%203&counter=1) | Couloir des scories | Dent de fer | Venn · mécanicien | acier bleui | Évite la croix, puis les diagonales. |
| [Alien Resurrection](interieurs.html?world=Alien%20Resurrection&counter=1) | Cuves cryogéniques | Dose critique | Mina · analyste de terrain | fibre stérile | Le danger glisse le long des diagonales. |
| [Alien vs Predator](interieurs.html?world=Alien%20vs%20Predator&counter=1) | Nef sous la calotte | Front de givre | Zora · épigraphiste | cristaux de givre | Le danger glisse le long des diagonales. |
| [Alien: Covenant](interieurs.html?world=Alien%3A%20Covenant&counter=1) | Sacristie des cendres | Glas de bronze | Zora · épigraphiste | bronze gravé | Le tir passe d’un quart de salle à l’autre. |
| [Alien: Romulus](interieurs.html?world=Alien%3A%20Romulus&counter=1) | Voie de contrôle 02 | Fréquence morte | Nell · quartier-maître | maille conductrice | Évite la croix, puis les diagonales. |
| [Aliens](interieurs.html?world=Aliens&counter=1) | Barricades du poste Delta | Rempart mobile | Nell · quartier-maître | plaques composites | Évite la croix, puis les diagonales. |
| [Aliens vs Predator: Requiem](interieurs.html?world=Aliens%20vs%20Predator%3A%20Requiem&counter=1) | Bloc de stase | Dose critique | Mina · analyste de terrain | fibre stérile | Avance entre les rangées obliques. |
| [Altered Beast](interieurs.html?world=Altered%20Beast&counter=1) | Vestibule des fauves | Midi fixe | Zora · épigraphiste | ambre solaire | Évite la croix, puis les diagonales. |
| [American Dad](interieurs.html?world=American%20Dad&counter=1) | Baie des écoutes | Fréquence morte | Lio · aiguilleur | maille conductrice | Le tir passe d’un quart de salle à l’autre. |
| [Angels Fall First](interieurs.html?world=Angels%20Fall%20First&counter=1) | Halle des palans | Griffe du treuil | Venn · mécanicien | cordage de pont | Deux colonnes avancent ensemble. |
| [Another](interieurs.html?world=Another&counter=1) | Bureau des absences | Sceau de cire | Ezra · archiviste de nuit | papier laqué | Avance entre les rangées obliques. |
| [Ash vs Evil Dead](interieurs.html?world=Ash%20vs%20Evil%20Dead&counter=1) | Cuisine sur cales | Axe libre | Venn · mécanicien | gomme renforcée | Avance entre les rangées obliques. |
| [ASMRZ](interieurs.html?world=ASMRZ&counter=1) | Salon des partitions | Clavier muet | Ophélie · intendante | ébène verni | Le quadrillage se resserre puis se rouvre. |
| [Assassin's Creed](interieurs.html?world=Assassin's%20Creed&counter=1) | Séchoir des drapiers | Griffe du treuil | Ophélie · intendante | cordage de pont | Le tir passe d’un quart de salle à l’autre. |
| [Asterix & Obelix](interieurs.html?world=Asterix%20%26%20Obelix&counter=1) | Réserve des broches | Fournaise | Ophélie · intendante | scories de forge | Deux colonnes avancent ensemble. |
| [Atarashii Gakko](interieurs.html?world=Atarashii%20Gakko&counter=1) | Vestiaire du gymnase | Passe-partout | Sola · maîtresse de cour | fer forgé | Deux colonnes avancent ensemble. |
| [Atomic Heart](interieurs.html?world=Atomic%20Heart&counter=1) | Salle des automates | Dent de fer | Mina · analyste de terrain | acier bleui | Deux colonnes avancent ensemble. |
| [Attack on Titan](interieurs.html?world=Attack%20on%20Titan&counter=1) | Poste haut du châtelet | Rempart mobile | Zora · épigraphiste | plaques composites | Les impacts forment des losanges autour du noyau. |
| [Aural Vampire](interieurs.html?world=Aural%20Vampire&counter=1) | Tribune de l’orgue | Clavier muet | Tess · serrurière | ébène verni | Le quadrillage se resserre puis se rouvre. |
| [Avatar (Na'vi)](interieurs.html?world=Avatar%20%28Na'vi%29&counter=1) | Canopée des spores | Ronce vive | Sola · maîtresse de cour | soie de feuille | Le tir passe d’un quart de salle à l’autre. |
| [Baby Cart](interieurs.html?world=Baby%20Cart&counter=1) | Palier des voyageurs | Axe libre | Sola · maîtresse de cour | gomme renforcée | Le tir passe d’un quart de salle à l’autre. |
| [Babymetal](interieurs.html?world=Babymetal&counter=1) | Chambre de la sphère | Astre captif | Isel · régisseuse | poussière orbitale | Le quadrillage se resserre puis se rouvre. |
| [Back to the Future](interieurs.html?world=Back%20to%20the%20Future&counter=1) | Tour de l’orage | Ciel fendu | Ophélie · intendante | quartz d’orage | Les impacts forment des losanges autour du noyau. |
| [Band-Maid](interieurs.html?world=Band-Maid&counter=1) | Office de la desserte | Couvert royal | Ophélie · intendante | étain martelé | Deux colonnes avancent ensemble. |
| [Banlieue 13](interieurs.html?world=Banlieue%2013&counter=1) | Salle des mises | Taille étoile | Lio · aiguilleur | facettes de cristal | Évite la croix, puis les diagonales. |
| [Battle Royale](interieurs.html?world=Battle%20Royale&counter=1) | Casier des interdits | Glas de bronze | Ezra · archiviste de nuit | bronze gravé | Le faisceau balaie un côté à chaque tour. |
| [Beat Banger — Safe Rhythm Studio](interieurs.html?world=Beat%20Banger%20%E2%80%94%20Safe%20Rhythm%20Studio&counter=1) | Cabine de tempo | Crête sonore | Isel · régisseuse | verre vibrant | Le quadrillage se resserre puis se rouvre. |
| [Bella Poarch](interieurs.html?world=Bella%20Poarch&counter=1) | Réserve des marionnettes | Double jeu | Isel · régisseuse | velours de scène | Deux colonnes avancent ensemble. |
| [Ben 10](interieurs.html?world=Ben%2010&counter=1) | Glacière de la route | Heure perdue | Lio · aiguilleur | rouages dorés | Le danger glisse le long des diagonales. |
| [Bendy and the Ink Machine](interieurs.html?world=Bendy%20and%20the%20Ink%20Machine&counter=1) | Cylindres d’encrage | Dernière prise | Venn · mécanicien | pellicule argentée | Avance entre les rangées obliques. |
| [Beyond Good & Evil](interieurs.html?world=Beyond%20Good%20%26%20Evil&counter=1) | Consigne du fret | Cale verrouillée | Nell · quartier-maître | toile de fret | Le faisceau balaie un côté à chaque tour. |
| [Bible Black](interieurs.html?world=Bible%20Black&counter=1) | Salle du double sceau | Sceau de cire | Ophélie · intendante | papier laqué | Le faisceau balaie un côté à chaque tour. |
| [Big Mouth](interieurs.html?world=Big%20Mouth&counter=1) | Couloir des casiers | Passe-partout | Ophélie · intendante | fer forgé | Deux colonnes avancent ensemble. |
| [Bigflo & Oli](interieurs.html?world=Bigflo%20%26%20Oli&counter=1) | Loge des micros | Porte-voix | Isel · régisseuse | fil de cuivre | Le quadrillage se resserre puis se rouvre. |
| [Billie Eilish](interieurs.html?world=Billie%20Eilish&counter=1) | Chambre verte | Ronce vive | Lio · aiguilleur | soie de feuille | Avance entre les rangées obliques. |
| [BioShock](interieurs.html?world=BioShock&counter=1) | Réserve de la pharmacie | Dose critique | Tess · serrurière | fibre stérile | Laisse passer les deux lignes de la vague. |
| [BIT.TRIP](interieurs.html?world=BIT.TRIP&counter=1) | Piste des impulsions | Crête sonore | Lio · aiguilleur | verre vibrant | Le danger glisse le long des diagonales. |
| [Black Eyed Peas](interieurs.html?world=Black%20Eyed%20Peas&counter=1) | Studio des reflets | Taille étoile | Isel · régisseuse | facettes de cristal | Le quadrillage se resserre puis se rouvre. |
| [Blackpink](interieurs.html?world=Blackpink&counter=1) | Loge du losange | Taille étoile | Isel · régisseuse | facettes de cristal | Le quadrillage se resserre puis se rouvre. |
| [Blade Runner](interieurs.html?world=Blade%20Runner&counter=1) | Laboratoire des négatifs | Dernière prise | Lio · aiguilleur | pellicule argentée | Le faisceau balaie un côté à chaque tour. |
| [BlazBlue](interieurs.html?world=BlazBlue&counter=1) | Nef du soleil bas | Midi fixe | Sola · maîtresse de cour | ambre solaire | Évite la croix, puis les diagonales. |
| [Borderlands](interieurs.html?world=Borderlands&counter=1) | Atelier des pare-chocs | Axe libre | Venn · mécanicien | gomme renforcée | Évite la croix, puis les diagonales. |
| [Borderlands 2](interieurs.html?world=Borderlands%202&counter=1) | Barrage des cristaux de sel | Front de givre | Nell · quartier-maître | cristaux de givre | Le danger glisse le long des diagonales. |
| [Boruto: Naruto Next Generations](interieurs.html?world=Boruto%3A%20Naruto%20Next%20Generations&counter=1) | Galerie des échanges | Pli secret | Sola · maîtresse de cour | vélin filigrané | Le quadrillage se resserre puis se rouvre. |
| [Boruto: Two Blue Vortex](interieurs.html?world=Boruto%3A%20Two%20Blue%20Vortex&counter=1) | Écran de veille éteint | Lune creuse | Sola · maîtresse de cour | argent lunaire | Avance entre les rangées obliques. |
| [Breaking Bad](interieurs.html?world=Breaking%20Bad&counter=1) | Tunnel des rinceuses | Lame de fond | Venn · mécanicien | écume de verre | Le danger glisse le long des diagonales. |
| [Bring Me the Horizon](interieurs.html?world=Bring%20Me%20the%20Horizon&counter=1) | Centrale d’aération | Vent contraire | Venn · mécanicien | bambou fendu | Les impacts forment des losanges autour du noyau. |
| [BRINK](interieurs.html?world=BRINK&counter=1) | Coursive des radeaux | Lame de fond | Ezra · archiviste de nuit | écume de verre | Laisse passer les deux lignes de la vague. |
| [Brütal Legend](interieurs.html?world=Br%C3%BCtal%20Legend&counter=1) | L’Arène des amplis | Face cachée | Isel · régisseuse | vinyle nacré | Évite la croix, puis les diagonales. |
| [Buckethead](interieurs.html?world=Buckethead&counter=1) | Treuil du géant | Griffe du treuil | Venn · mécanicien | cordage de pont | Deux colonnes avancent ensemble. |
| [Buckshot Roulette](interieurs.html?world=Buckshot%20Roulette&counter=1) | Régie à huis clos | Crête sonore | Isel · régisseuse | verre vibrant | Le faisceau balaie un côté à chaque tour. |
| [Buffy the Vampire Slayer](interieurs.html?world=Buffy%20the%20Vampire%20Slayer&counter=1) | Réserve des grimoires | Sceau de cire | Ophélie · intendante | papier laqué | Le tir passe d’un quart de salle à l’autre. |
| [Camera Cafe](interieurs.html?world=Camera%20Cafe&counter=1) | Fichier des pauses | Couvert royal | Ezra · archiviste de nuit | étain martelé | Le quadrillage se resserre puis se rouvre. |
| [Cells at Work!](interieurs.html?world=Cells%20at%20Work!&counter=1) | Réserve de plaquettes | Dose critique | Mina · analyste de terrain | fibre stérile | Les impacts forment des losanges autour du noyau. |
| [Chainsaw Man](interieurs.html?world=Chainsaw%20Man&counter=1) | Mezzanine sans fin | Heure perdue | Ezra · archiviste de nuit | rouages dorés | Le tir passe d’un quart de salle à l’autre. |
| [Chappie](interieurs.html?world=Chappie&counter=1) | Banc des servomoteurs | Arc électrique | Venn · mécanicien | filament chargé | Évite la croix, puis les diagonales. |
| [Charmed](interieurs.html?world=Charmed&counter=1) | Mezzanine des charmes | Lune creuse | Ophélie · intendante | argent lunaire | Le tir passe d’un quart de salle à l’autre. |
| [Chicken Run](interieurs.html?world=Chicken%20Run&counter=1) | Quai des fausses livraisons | Cale verrouillée | Venn · mécanicien | toile de fret | Deux colonnes avancent ensemble. |
| [Choo-Choo Charles](interieurs.html?world=Choo-Choo%20Charles&counter=1) | Cabine à vapeur | Axe libre | Venn · mécanicien | gomme renforcée | Évite la croix, puis les diagonales. |
| [Chucky](interieurs.html?world=Chucky&counter=1) | Filtre des jouets | Vent contraire | Venn · mécanicien | bambou fendu | Avance entre les rangées obliques. |
| [Cloverfield](interieurs.html?world=Cloverfield&counter=1) | Fourgon des secours | Fréquence morte | Ezra · archiviste de nuit | maille conductrice | Les impacts forment des losanges autour du noyau. |
| [Commando](interieurs.html?world=Commando&counter=1) | Chambre des deux jets | Lame de fond | Venn · mécanicien | écume de verre | Laisse passer les deux lignes de la vague. |
| [Cool Spot](interieurs.html?world=Cool%20Spot&counter=1) | Comptoir des glaçons | Face cachée | Isel · régisseuse | vinyle nacré | Le danger glisse le long des diagonales. |
| [Counter-Strike](interieurs.html?world=Counter-Strike&counter=1) | Galerie des transmissions | Fréquence morte | Nell · quartier-maître | maille conductrice | Évite la croix, puis les diagonales. |
| [Cowboy Bebop](interieurs.html?world=Cowboy%20Bebop&counter=1) | Compartiment du manifeste | Sceau de cire | Nell · quartier-maître | papier laqué | Le faisceau balaie un côté à chaque tour. |
| [Crash Bandicoot](interieurs.html?world=Crash%20Bandicoot&counter=1) | Le monte-charge aux mangues | Cale verrouillée | Venn · mécanicien | toile de fret | Le tir passe d’un quart de salle à l’autre. |
| [Croc](interieurs.html?world=Croc&counter=1) | Tanière des baies gelées | Ronce vive | Sola · maîtresse de cour | soie de feuille | Le danger glisse le long des diagonales. |
| [Croc: Legend of the Gobbos](interieurs.html?world=Croc%3A%20Legend%20of%20the%20Gobbos&counter=1) | Les marches de sève | Ronce vive | Ophélie · intendante | soie de feuille | Le tir passe d’un quart de salle à l’autre. |
| [Crypt of the NecroDancer](interieurs.html?world=Crypt%20of%20the%20NecroDancer&counter=1) | Clavier de la crypte | Clavier muet | Zora · épigraphiste | ébène verni | Le quadrillage se resserre puis se rouvre. |
| [Crysis](interieurs.html?world=Crysis&counter=1) | Poste des courants froids | Front de givre | Nell · quartier-maître | cristaux de givre | Le danger glisse le long des diagonales. |
| [Cthulhu](interieurs.html?world=Cthulhu&counter=1) | Crypte du ressac | Œil oblique | Zora · épigraphiste | pierre de veille | Laisse passer les deux lignes de la vague. |
| [Cuphead](interieurs.html?world=Cuphead&counter=1) | Galerie de tir foraine | Étoile filante | Isel · régisseuse | mica étoilé | Évite la croix, puis les diagonales. |
| [Cyberpunk](interieurs.html?world=Cyberpunk&counter=1) | Clinique des optiques | Œil oblique | Lio · aiguilleur | pierre de veille | Le quadrillage se resserre puis se rouvre. |
| [Cyberpunk: Edgerunners](interieurs.html?world=Cyberpunk%3A%20Edgerunners&counter=1) | Appartements sous la voie | Arc électrique | Lio · aiguilleur | filament chargé | Le tir passe d’un quart de salle à l’autre. |
| [Daft Punk](interieurs.html?world=Daft%20Punk&counter=1) | Salle des vocodeurs | Porte-voix | Lio · aiguilleur | fil de cuivre | Le quadrillage se resserre puis se rouvre. |
| [Daikatana](interieurs.html?world=Daikatana&counter=1) | Couloir des turbines | Vent contraire | Venn · mécanicien | bambou fendu | Évite la croix, puis les diagonales. |
| [Dandadan](interieurs.html?world=Dandadan&counter=1) | Vestibule des talismans | Glas de bronze | Sola · maîtresse de cour | bronze gravé | Le quadrillage se resserre puis se rouvre. |
| [Dante's Inferno](interieurs.html?world=Dante's%20Inferno&counter=1) | Caveau du passeur | Ancre des brumes | Zora · épigraphiste | nacre des quais | Laisse passer les deux lignes de la vague. |
| [Dark Souls](interieurs.html?world=Dark%20Souls&counter=1) | Crypte de l’hospice | Passe-partout | Zora · épigraphiste | fer forgé | Avance entre les rangées obliques. |
| [Day of the Dead](interieurs.html?world=Day%20of%20the%20Dead&counter=1) | Unité de réveil | Dose critique | Mina · analyste de terrain | fibre stérile | Avance entre les rangées obliques. |
| [Dead by Daylight](interieurs.html?world=Dead%20by%20Daylight&counter=1) | Étau des disparus | Dent de fer | Venn · mécanicien | acier bleui | Avance entre les rangées obliques. |
| [Dead Rising](interieurs.html?world=Dead%20Rising&counter=1) | Galerie au sol ciré | Cale verrouillée | Ezra · archiviste de nuit | toile de fret | Le danger glisse le long des diagonales. |
| [Dead Space](interieurs.html?world=Dead%20Space&counter=1) | Timonerie de secours | Axe libre | Nell · quartier-maître | gomme renforcée | Les impacts forment des losanges autour du noyau. |
| [Deadman Wonderland](interieurs.html?world=Deadman%20Wonderland&counter=1) | Fosse des condamnés | Double jeu | Isel · régisseuse | velours de scène | Évite la croix, puis les diagonales. |
| [Deadmau5](interieurs.html?world=Deadmau5&counter=1) | Moteurs du cube | Dent de fer | Venn · mécanicien | acier bleui | Les impacts forment des losanges autour du noyau. |
| [Death Note](interieurs.html?world=Death%20Note&counter=1) | Inventaire sous scellés | Sceau de cire | Tess · serrurière | papier laqué | Le faisceau balaie un côté à chaque tour. |
| [Defiance](interieurs.html?world=Defiance&counter=1) | Sous-station du néon | Arc électrique | Lio · aiguilleur | filament chargé | Les impacts forment des losanges autour du noyau. |
| [Demon Slayer](interieurs.html?world=Demon%20Slayer&counter=1) | Palier inversé | Lune creuse | Sola · maîtresse de cour | argent lunaire | Le faisceau balaie un côté à chaque tour. |
| [Deponia](interieurs.html?world=Deponia&counter=1) | Compacteur à pédales | Dent de fer | Venn · mécanicien | acier bleui | Deux colonnes avancent ensemble. |
| [Despicer](interieurs.html?world=Despicer&counter=1) | Foyer des braises | Fournaise | Venn · mécanicien | scories de forge | Avance entre les rangées obliques. |
| [Deus Ex](interieurs.html?world=Deus%20Ex&counter=1) | Clinique des augmentations | Œil oblique | Mina · analyste de terrain | pierre de veille | Le faisceau balaie un côté à chaque tour. |
| [Devil May Cry](interieurs.html?world=Devil%20May%20Cry&counter=1) | Narthex des lames | Fournaise | Zora · épigraphiste | scories de forge | Évite la croix, puis les diagonales. |
| [Devilman](interieurs.html?world=Devilman&counter=1) | Fosse de la lune noire | Lune creuse | Zora · épigraphiste | argent lunaire | Évite la croix, puis les diagonales. |
| [Die Antwoord](interieurs.html?world=Die%20Antwoord&counter=1) | Entrepôt bichrome | Cale verrouillée | Lio · aiguilleur | toile de fret | Deux colonnes avancent ensemble. |
| [Digimon](interieurs.html?world=Digimon&counter=1) | Serre numérique | Ronce vive | Lio · aiguilleur | soie de feuille | Le danger glisse le long des diagonales. |
| [Digimon Celestial Rift](interieurs.html?world=Digimon%20Celestial%20Rift&counter=1) | Salle des orbites | Astre captif | Mina · analyste de terrain | poussière orbitale | Le quadrillage se resserre puis se rouvre. |
| [Digital Circus](interieurs.html?world=Digital%20Circus&counter=1) | Piste des étoiles filantes | Étoile filante | Isel · régisseuse | mica étoilé | Le danger glisse le long des diagonales. |
| [Dino Crisis](interieurs.html?world=Dino%20Crisis&counter=1) | Bunker 03 · laboratoire | Rempart mobile | Mina · analyste de terrain | plaques composites | Avance entre les rangées obliques. |
| [Discipline: The Record of a Crusade](interieurs.html?world=Discipline%3A%20The%20Record%20of%20a%20Crusade&counter=1) | Chancellerie des cachets | Sceau de cire | Ophélie · intendante | papier laqué | Le faisceau balaie un côté à chaque tour. |
| [Discworld](interieurs.html?world=Discworld&counter=1) | Loges à contrepoids | Lune creuse | Isel · régisseuse | argent lunaire | Le tir passe d’un quart de salle à l’autre. |
| [Disenchantment](interieurs.html?world=Disenchantment&counter=1) | Balcon des tonneaux | Couvert royal | Ophélie · intendante | étain martelé | Le tir passe d’un quart de salle à l’autre. |
| [Doom](interieurs.html?world=Doom&counter=1) | Batteries du gouffre | Fournaise | Nell · quartier-maître | scories de forge | Évite la croix, puis les diagonales. |
| [Doom Sweeper — Safe Apocalypse](interieurs.html?world=Doom%20Sweeper%20%E2%80%94%20Safe%20Apocalypse&counter=1) | Antenne du bivouac | Fréquence morte | Nell · quartier-maître | maille conductrice | Les impacts forment des losanges autour du noyau. |
| [Dragon Ball Z](interieurs.html?world=Dragon%20Ball%20Z&counter=1) | Grenier des semences | Ronce vive | Sola · maîtresse de cour | soie de feuille | Le faisceau balaie un côté à chaque tour. |
| [Duke Nukem](interieurs.html?world=Duke%20Nukem&counter=1) | Salle des basses | Crête sonore | Lio · aiguilleur | verre vibrant | Évite la croix, puis les diagonales. |
| [Dungeon Meshi](interieurs.html?world=Dungeon%20Meshi&counter=1) | Cuisine des profondeurs | Couvert royal | Venn · mécanicien | étain martelé | Le quadrillage se resserre puis se rouvre. |
| [Dynamite Duke](interieurs.html?world=Dynamite%20Duke&counter=1) | Hangar du convoi | Cale verrouillée | Nell · quartier-maître | toile de fret | Les impacts forment des losanges autour du noyau. |
| [E.Y.E: Divine Cybermancy](interieurs.html?world=E.Y.E%3A%20Divine%20Cybermancy&counter=1) | Transept oriental | Midi fixe | Tess · serrurière | ambre solaire | Le quadrillage se resserre puis se rouvre. |
| [Early Edition](interieurs.html?world=Early%20Edition&counter=1) | Horloge de la rédaction | Heure perdue | Ezra · archiviste de nuit | rouages dorés | Le quadrillage se resserre puis se rouvre. |
| [Earthworm Jim](interieurs.html?world=Earthworm%20Jim&counter=1) | Ferrailles en orbite | Dernier étage | Venn · mécanicien | titane orbital | Deux colonnes avancent ensemble. |
| [Ecco the Dolphin](interieurs.html?world=Ecco%20the%20Dolphin&counter=1) | Patinoire des récifs | Lame de fond | Zora · épigraphiste | écume de verre | Le danger glisse le long des diagonales. |
| [Elfen Lied](interieurs.html?world=Elfen%20Lied&counter=1) | Défenses sous verre | Dose critique | Mina · analyste de terrain | fibre stérile | Évite la croix, puis les diagonales. |
| [Elvira](interieurs.html?world=Elvira&counter=1) | Cabine de projection | Dernière prise | Isel · régisseuse | pellicule argentée | Avance entre les rangées obliques. |
| [Eminem](interieurs.html?world=Eminem&counter=1) | Studio des prises | Porte-voix | Isel · régisseuse | fil de cuivre | Le quadrillage se resserre puis se rouvre. |
| [Evil Dead](interieurs.html?world=Evil%20Dead&counter=1) | Faux fond de la cave | Passe-partout | Ophélie · intendante | fer forgé | Avance entre les rangées obliques. |
| [Evil Dead (2013)](interieurs.html?world=Evil%20Dead%20%282013%29&counter=1) | Réduit des ronces | Ronce vive | Ophélie · intendante | soie de feuille | Avance entre les rangées obliques. |
| [Evolution](interieurs.html?world=Evolution&counter=1) | Laboratoire des reflets | Œil oblique | Mina · analyste de terrain | pierre de veille | Avance entre les rangées obliques. |
| [Evolution: The Animated Series](interieurs.html?world=Evolution%3A%20The%20Animated%20Series&counter=1) | Réserve chromatique | Taille étoile | Mina · analyste de terrain | facettes de cristal | Le quadrillage se resserre puis se rouvre. |
| [Evolve](interieurs.html?world=Evolve&counter=1) | Conduite des eaux grises | Griffe du treuil | Venn · mécanicien | cordage de pont | Laisse passer les deux lignes de la vague. |
| [Exit 8](interieurs.html?world=Exit%208&counter=1) | Interphone du huitième | Œil oblique | Ezra · archiviste de nuit | pierre de veille | Le tir passe d’un quart de salle à l’autre. |
| [Extreme Ghostbusters](interieurs.html?world=Extreme%20Ghostbusters&counter=1) | Anneaux de confinement | Ciel fendu | Mina · analyste de terrain | quartz d’orage | Les impacts forment des losanges autour du noyau. |
| [F.E.A.R.](interieurs.html?world=F.E.A.R.&counter=1) | Dépôt des appels perdus | Pli secret | Ezra · archiviste de nuit | vélin filigrané | Avance entre les rangées obliques. |
| [Fallout](interieurs.html?world=Fallout&counter=1) | Dortoir des jumeaux | Lune creuse | Nell · quartier-maître | argent lunaire | Avance entre les rangées obliques. |
| [Famille Pirate](interieurs.html?world=Famille%20Pirate&counter=1) | Entrepont du butin | Ancre des brumes | Venn · mécanicien | nacre des quais | Le tir passe d’un quart de salle à l’autre. |
| [Family Guy](interieurs.html?world=Family%20Guy&counter=1) | Sous-sol de la glacière | Couvert royal | Ophélie · intendante | étain martelé | Le danger glisse le long des diagonales. |
| [Fantomas](interieurs.html?world=Fantomas&counter=1) | Poste des paraboles | Fréquence morte | Lio · aiguilleur | maille conductrice | Le faisceau balaie un côté à chaque tour. |
| [Final Fantasy VII](interieurs.html?world=Final%20Fantasy%20VII&counter=1) | Conduite de dérivation | Vent contraire | Venn · mécanicien | bambou fendu | Laisse passer les deux lignes de la vague. |
| [Final Fantasy VIII](interieurs.html?world=Final%20Fantasy%20VIII&counter=1) | Les rayons suspendus | Sceau de cire | Ophélie · intendante | papier laqué | Le tir passe d’un quart de salle à l’autre. |
| [Final Fantasy XIII](interieurs.html?world=Final%20Fantasy%20XIII&counter=1) | Passerelle de givre | Arc électrique | Lio · aiguilleur | filament chargé | Le danger glisse le long des diagonales. |
| [Final Fantasy XV](interieurs.html?world=Final%20Fantasy%20XV&counter=1) | Loggia des régisseurs | Étoile filante | Isel · régisseuse | mica étoilé | Le tir passe d’un quart de salle à l’autre. |
| [Finding Frankie](interieurs.html?world=Finding%20Frankie&counter=1) | Toboggan en mousse | Double jeu | Isel · régisseuse | velours de scène | Le danger glisse le long des diagonales. |
| [Flashback](interieurs.html?world=Flashback&counter=1) | Module amnésique | Astre captif | Mina · analyste de terrain | poussière orbitale | Le faisceau balaie un côté à chaque tour. |
| [Freddi Fish](interieurs.html?world=Freddi%20Fish&counter=1) | Écrin de nacre | Ancre des brumes | Tess · serrurière | nacre des quais | Laisse passer les deux lignes de la vague. |
| [Friday the 13th](interieurs.html?world=Friday%20the%2013th&counter=1) | Office du camp désert | Couvert royal | Ophélie · intendante | étain martelé | Avance entre les rangées obliques. |
| [Frieren: Beyond Journeys End](interieurs.html?world=Frieren%3A%20Beyond%20Journeys%20End&counter=1) | Herbier du grenier | Corolle de verre | Ophélie · intendante | pétales tressés | Le tir passe d’un quart de salle à l’autre. |
| [From](interieurs.html?world=From&counter=1) | Le palier des silhouettes | Lune creuse | Ophélie · intendante | argent lunaire | Le tir passe d’un quart de salle à l’autre. |
| [Fullmetal Alchemist](interieurs.html?world=Fullmetal%20Alchemist&counter=1) | Greffe des transmutations | Contrepoids | Tess · serrurière | bronze de balance | Le quadrillage se resserre puis se rouvre. |
| [Futurama](interieurs.html?world=Futurama&counter=1) | Bagagerie orbitale | Pli secret | Lio · aiguilleur | vélin filigrané | Deux colonnes avancent ensemble. |
| [Gantz](interieurs.html?world=Gantz&counter=1) | La chambre sans reflet | Œil oblique | Lio · aiguilleur | pierre de veille | Évite la croix, puis les diagonales. |
| [Gears of War](interieurs.html?world=Gears%20of%20War&counter=1) | Tribune de défense | Rempart mobile | Nell · quartier-maître | plaques composites | Évite la croix, puis les diagonales. |
| [Gex](interieurs.html?world=Gex&counter=1) | Projecteur à rebours | Dernière prise | Isel · régisseuse | pellicule argentée | Le quadrillage se resserre puis se rouvre. |
| [Ghost](interieurs.html?world=Ghost&counter=1) | Grand soufflet | Vent contraire | Tess · serrurière | bambou fendu | Le quadrillage se resserre puis se rouvre. |
| [Ghost in the Shell](interieurs.html?world=Ghost%20in%20the%20Shell&counter=1) | Antenne de dérivation | Fréquence morte | Lio · aiguilleur | maille conductrice | Le faisceau balaie un côté à chaque tour. |
| [Ghostbusters](interieurs.html?world=Ghostbusters&counter=1) | Paratonnerres du temple | Ciel fendu | Ophélie · intendante | quartz d’orage | Évite la croix, puis les diagonales. |
| [Ghosts of Mars](interieurs.html?world=Ghosts%20of%20Mars&counter=1) | Dépôt du wagon | Cale verrouillée | Venn · mécanicien | toile de fret | Deux colonnes avancent ensemble. |
| [Goat Simulator](interieurs.html?world=Goat%20Simulator&counter=1) | Baluchons de luzerne | Ronce vive | Venn · mécanicien | soie de feuille | Deux colonnes avancent ensemble. |
| [Godzilla](interieurs.html?world=Godzilla&counter=1) | Standard antisismique | Ciel fendu | Ezra · archiviste de nuit | quartz d’orage | Les impacts forment des losanges autour du noyau. |
| [Godzilla The Animated Series](interieurs.html?world=Godzilla%20The%20Animated%20Series&counter=1) | Cuves littorales | Lame de fond | Mina · analyste de terrain | écume de verre | Laisse passer les deux lignes de la vague. |
| [Goemon's Great Adventure](interieurs.html?world=Goemon's%20Great%20Adventure&counter=1) | Carillon des marchands | Glas de bronze | Sola · maîtresse de cour | bronze gravé | Le tir passe d’un quart de salle à l’autre. |
| [Gorillaz](interieurs.html?world=Gorillaz&counter=1) | Ballasts du moulin | Axe libre | Tess · serrurière | gomme renforcée | Laisse passer les deux lignes de la vague. |
| [Gremlins](interieurs.html?world=Gremlins&counter=1) | Balcon de minuit | Dernière prise | Isel · régisseuse | pellicule argentée | Évite la croix, puis les diagonales. |
| [GTFO](interieurs.html?world=GTFO&counter=1) | Chambre de purge | Dose critique | Nell · quartier-maître | fibre stérile | Avance entre les rangées obliques. |
| [Guilty Gear](interieurs.html?world=Guilty%20Gear&counter=1) | Orangerie des rouages | Corolle de verre | Sola · maîtresse de cour | pétales tressés | Le tir passe d’un quart de salle à l’autre. |
| [Guitar Hero](interieurs.html?world=Guitar%20Hero&counter=1) | Pupitre des retours | Crête sonore | Isel · régisseuse | verre vibrant | Le quadrillage se resserre puis se rouvre. |
| [Gunnm](interieurs.html?world=Gunnm&counter=1) | Glissière des stands | Axe libre | Venn · mécanicien | gomme renforcée | Le danger glisse le long des diagonales. |
| [Guns N Roses](interieurs.html?world=Guns%20N%20Roses&counter=1) | Poursuite de scène | Lampe de veille | Isel · régisseuse | laiton poli | Le quadrillage se resserre puis se rouvre. |
| [Gushing over Magical Girls — Safe Adult Reinterpretation](interieurs.html?world=Gushing%20over%20Magical%20Girls%20%E2%80%94%20Safe%20Adult%20Reinterpretation&counter=1) | Pavillon de la cible | Œil oblique | Sola · maîtresse de cour | pierre de veille | Le quadrillage se resserre puis se rouvre. |
| [H2G2](interieurs.html?world=H2G2&counter=1) | Cabine des fréquences | Fréquence morte | Nell · quartier-maître | maille conductrice | Le quadrillage se resserre puis se rouvre. |
| [Half-Life](interieurs.html?world=Half-Life&counter=1) | Salle de métrologie | Contrepoids | Mina · analyste de terrain | bronze de balance | Avance entre les rangées obliques. |
| [Halloween](interieurs.html?world=Halloween&counter=1) | Garage sans fenêtre | Lampe de veille | Venn · mécanicien | laiton poli | Avance entre les rangées obliques. |
| [Halo](interieurs.html?world=Halo&counter=1) | Batterie du quai ouest | Rempart mobile | Nell · quartier-maître | plaques composites | Les impacts forment des losanges autour du noyau. |
| [Happy Wheels](interieurs.html?world=Happy%20Wheels&counter=1) | Pente des tribunes | Axe libre | Venn · mécanicien | gomme renforcée | Le danger glisse le long des diagonales. |
| [Harry Potter](interieurs.html?world=Harry%20Potter&counter=1) | Courrier des hiboux | Pli secret | Ophélie · intendante | vélin filigrané | Le faisceau balaie un côté à chaque tour. |
| [HAWKEN](interieurs.html?world=HAWKEN&counter=1) | Atelier du pilote | Dent de fer | Nell · quartier-maître | acier bleui | Évite la croix, puis les diagonales. |
| [Haydee — Safe Adaptation](interieurs.html?world=Haydee%20%E2%80%94%20Safe%20Adaptation&counter=1) | Coursive des grilles | Passe-partout | Mina · analyste de terrain | fer forgé | Le faisceau balaie un côté à chaque tour. |
| [Hazbin Hotel](interieurs.html?world=Hazbin%20Hotel&counter=1) | Conciergerie de l’hôtel | Glas de bronze | Ophélie · intendante | bronze gravé | Le faisceau balaie un côté à chaque tour. |
| [Heart Eyes](interieurs.html?world=Heart%20Eyes&counter=1) | Chambre noire du cinéma | Dernière prise | Isel · régisseuse | pellicule argentée | Avance entre les rangées obliques. |
| [Heart of Darkness](interieurs.html?world=Heart%20of%20Darkness&counter=1) | Lanterne des plumes | Midi fixe | Sola · maîtresse de cour | ambre solaire | Avance entre les rangées obliques. |
| [Heavy Metal 2000](interieurs.html?world=Heavy%20Metal%202000&counter=1) | Quai du wagonnet | Cale verrouillée | Venn · mécanicien | toile de fret | Deux colonnes avancent ensemble. |
| [Helios 56](interieurs.html?world=Helios%2056&counter=1) | Salle des consignes solaires | Midi fixe | Nell · quartier-maître | ambre solaire | Deux colonnes avancent ensemble. |
| [Hell House LLC](interieurs.html?world=Hell%20House%20LLC&counter=1) | Escalier de service | Passe-partout | Ezra · archiviste de nuit | fer forgé | Avance entre les rangées obliques. |
| [Hellblade: Senua’s Sacrifice](interieurs.html?world=Hellblade%3A%20Senua%E2%80%99s%20Sacrifice&counter=1) | Membrures de l’épave | Ancre des brumes | Zora · épigraphiste | nacre des quais | Laisse passer les deux lignes de la vague. |
| [Hello Neighbor](interieurs.html?world=Hello%20Neighbor&counter=1) | Couloir des serrures | Passe-partout | Ophélie · intendante | fer forgé | Le tir passe d’un quart de salle à l’autre. |
| [Hellraiser](interieurs.html?world=Hellraiser&counter=1) | Malle du grenier | Griffe du treuil | Tess · serrurière | cordage de pont | Avance entre les rangées obliques. |
| [Helluva Boss](interieurs.html?world=Helluva%20Boss&counter=1) | Bureau du courrier | Pli secret | Ophélie · intendante | vélin filigrané | Le faisceau balaie un côté à chaque tour. |
| [Hexen](interieurs.html?world=Hexen&counter=1) | Tour des sept reflets | Taille étoile | Zora · épigraphiste | facettes de cristal | Le tir passe d’un quart de salle à l’autre. |
| [HITMAN — World of Assassination](interieurs.html?world=HITMAN%20%E2%80%94%20World%20of%20Assassination&counter=1) | Salon des topiaires | Corolle de verre | Ophélie · intendante | pétales tressés | Le faisceau balaie un côté à chaque tour. |
| [Home Alone](interieurs.html?world=Home%20Alone&counter=1) | Vestibule savonné | Front de givre | Ophélie · intendante | cristaux de givre | Le danger glisse le long des diagonales. |
| [Horizon Zero Dawn](interieurs.html?world=Horizon%20Zero%20Dawn&counter=1) | Flèche des automates | Midi fixe | Venn · mécanicien | ambre solaire | Évite la croix, puis les diagonales. |
| [Hoshi](interieurs.html?world=Hoshi&counter=1) | Sous-sol des jets | Lame de fond | Tess · serrurière | écume de verre | Laisse passer les deux lignes de la vague. |
| [Hotline Miami](interieurs.html?world=Hotline%20Miami&counter=1) | Terrasse du plongeoir | Lame de fond | Lio · aiguilleur | écume de verre | Évite la croix, puis les diagonales. |
| [House of 1000 Corpses](interieurs.html?world=House%20of%201000%20Corpses&counter=1) | Pièce aux clés | Passe-partout | Ophélie · intendante | fer forgé | Avance entre les rangées obliques. |
| [House of the Dead](interieurs.html?world=House%20of%20the%20Dead&counter=1) | Transept des morts | Glas de bronze | Zora · épigraphiste | bronze gravé | Évite la croix, puis les diagonales. |
| [House of the Dead 2](interieurs.html?world=House%20of%20the%20Dead%202&counter=1) | Salle de bal des hautes eaux | Lame de fond | Ophélie · intendante | écume de verre | Laisse passer les deux lignes de la vague. |
| [House of the Dead 3](interieurs.html?world=House%20of%20the%20Dead%203&counter=1) | Banque de tissus gelés | Dose critique | Mina · analyste de terrain | fibre stérile | Le danger glisse le long des diagonales. |
| [How to Make a Monster](interieurs.html?world=How%20to%20Make%20a%20Monster&counter=1) | Banc de parallaxe | Œil oblique | Mina · analyste de terrain | pierre de veille | Avance entre les rangées obliques. |
| [Ice Age](interieurs.html?world=Ice%20Age&counter=1) | Goulet du glacier | Front de givre | Yuri · veilleur des glaces | cristaux de givre | Le danger glisse le long des diagonales. |
| [Ilyr Concordat](interieurs.html?world=Ilyr%20Concordat&counter=1) | Salle des actes muets | Sceau de cire | Zora · épigraphiste | papier laqué | Le faisceau balaie un côté à chaque tour. |
| [Imperium Aeternum](interieurs.html?world=Imperium%20Aeternum&counter=1) | Tombeau des quatre noms | Sceau de cire | Zora · épigraphiste | papier laqué | Le quadrillage se resserre puis se rouvre. |
| [Indila](interieurs.html?world=Indila&counter=1) | Cave du canal | Lame de fond | Tess · serrurière | écume de verre | Laisse passer les deux lignes de la vague. |
| [Infernum: Nine Pits](interieurs.html?world=Infernum%3A%20Nine%20Pits&counter=1) | Registre des dettes | Sceau de cire | Venn · mécanicien | papier laqué | Le faisceau balaie un côté à chaque tour. |
| [Inside Out](interieurs.html?world=Inside%20Out&counter=1) | Silo des souvenirs | Taille étoile | Lio · aiguilleur | facettes de cristal | Le tir passe d’un quart de salle à l’autre. |
| [Insidious](interieurs.html?world=Insidious&counter=1) | Couloir des portes rouges | Lampe de veille | Ophélie · intendante | laiton poli | Avance entre les rangées obliques. |
| [Interstellar Marines](interieurs.html?world=Interstellar%20Marines&counter=1) | Alcôve des capteurs | Œil oblique | Nell · quartier-maître | pierre de veille | Le faisceau balaie un côté à chaque tour. |
| [Inuyashiki](interieurs.html?world=Inuyashiki&counter=1) | Central de veille | Fréquence morte | Ezra · archiviste de nuit | maille conductrice | Évite la croix, puis les diagonales. |
| [Invincible](interieurs.html?world=Invincible&counter=1) | Dalle des navettes | Axe libre | Ezra · archiviste de nuit | gomme renforcée | Le tir passe d’un quart de salle à l’autre. |
| [Iron Sky](interieurs.html?world=Iron%20Sky&counter=1) | Soute des bobines | Face cachée | Nell · quartier-maître | vinyle nacré | Les impacts forment des losanges autour du noyau. |
| [Iron Tempest](interieurs.html?world=Iron%20Tempest&counter=1) | Soute du registre | Sceau de cire | Nell · quartier-maître | papier laqué | Avance entre les rangées obliques. |
| [Italian Brainrot](interieurs.html?world=Italian%20Brainrot&counter=1) | Studio du raccord | Dernière prise | Lio · aiguilleur | pellicule argentée | Le quadrillage se resserre puis se rouvre. |
| [Jersey Devil](interieurs.html?world=Jersey%20Devil&counter=1) | Tour des ailes | Ronce vive | Zora · épigraphiste | soie de feuille | Le faisceau balaie un côté à chaque tour. |
| [Jet Set Radio](interieurs.html?world=Jet%20Set%20Radio&counter=1) | Régie pirate sur le toit | Crête sonore | Lio · aiguilleur | verre vibrant | Le quadrillage se resserre puis se rouvre. |
| [John Wick](interieurs.html?world=John%20Wick&counter=1) | Étuve des draps rouges | Vent contraire | Sola · maîtresse de cour | bambou fendu | Évite la croix, puis les diagonales. |
| [JoJo's Bizarre Adventure](interieurs.html?world=JoJo's%20Bizarre%20Adventure&counter=1) | Galerie du zénith | Étoile filante | Sola · maîtresse de cour | mica étoilé | Le tir passe d’un quart de salle à l’autre. |
| [Joker New 52](interieurs.html?world=Joker%20New%2052&counter=1) | Bureau des déviations | Fréquence morte | Lio · aiguilleur | maille conductrice | Le faisceau balaie un côté à chaque tour. |
| [Kaamelott](interieurs.html?world=Kaamelott&counter=1) | Réserve du bailli | Contrepoids | Ophélie · intendante | bronze de balance | Deux colonnes avancent ensemble. |
| [Karune Cal](interieurs.html?world=Karune%20Cal&counter=1) | Gril des cintres | Double jeu | Isel · régisseuse | velours de scène | Deux colonnes avancent ensemble. |
| [Kazaam](interieurs.html?world=Kazaam&counter=1) | Coulisses du génie | Étoile filante | Ophélie · intendante | mica étoilé | Deux colonnes avancent ensemble. |
| [Kemet: The Devoured Sun](interieurs.html?world=Kemet%3A%20The%20Devoured%20Sun&counter=1) | Antichambre du cartouche | Œil oblique | Zora · épigraphiste | pierre de veille | Le faisceau balaie un côté à chaque tour. |
| [Kill Bill](interieurs.html?world=Kill%20Bill&counter=1) | Paravent des lames | Corolle de verre | Sola · maîtresse de cour | pétales tressés | Évite la croix, puis les diagonales. |
| [Killer Instinct](interieurs.html?world=Killer%20Instinct&counter=1) | Autel du tigre | Fournaise | Sola · maîtresse de cour | scories de forge | Évite la croix, puis les diagonales. |
| [Killer Tomatoes from Outer Space](interieurs.html?world=Killer%20Tomatoes%20from%20Outer%20Space&counter=1) | Serre des couleurs | Ronce vive | Mina · analyste de terrain | soie de feuille | Deux colonnes avancent ensemble. |
| [Killing Floor 2](interieurs.html?world=Killing%20Floor%202&counter=1) | Poste de la brèche | Rempart mobile | Nell · quartier-maître | plaques composites | Les impacts forment des losanges autour du noyau. |
| [Killzone](interieurs.html?world=Killzone&counter=1) | Parvis des décrets | Rempart mobile | Nell · quartier-maître | plaques composites | Évite la croix, puis les diagonales. |
| [Korn](interieurs.html?world=Korn&counter=1) | Rampe des coulisses | Étoile filante | Venn · mécanicien | mica étoilé | Avance entre les rangées obliques. |
| [Kung Pow](interieurs.html?world=Kung%20Pow&counter=1) | Salle des trois bras | Vent contraire | Sola · maîtresse de cour | bambou fendu | Le quadrillage se resserre puis se rouvre. |
| [Kyary Pamyu Pamyu](interieurs.html?world=Kyary%20Pamyu%20Pamyu&counter=1) | Chambre des spirales | Face cachée | Lio · aiguilleur | vinyle nacré | Le quadrillage se resserre puis se rouvre. |
| [La Casa de Papel](interieurs.html?world=La%20Casa%20de%20Papel&counter=1) | Galerie des coffres jumeaux | Passe-partout | Tess · serrurière | fer forgé | Le tir passe d’un quart de salle à l’autre. |
| [La Cite de la Peur](interieurs.html?world=La%20Cite%20de%20la%20Peur&counter=1) | Bobines de la première | Dernière prise | Isel · régisseuse | pellicule argentée | Le quadrillage se resserre puis se rouvre. |
| [La Petite Histoire de France](interieurs.html?world=La%20Petite%20Histoire%20de%20France&counter=1) | Cuisine du chaudron | Fournaise | Ophélie · intendante | scories de forge | Deux colonnes avancent ensemble. |
| [Lady Gaga](interieurs.html?world=Lady%20Gaga&counter=1) | Pompe du grand bassin | Lame de fond | Tess · serrurière | écume de verre | Laisse passer les deux lignes de la vague. |
| [Ladybaby](interieurs.html?world=Ladybaby&counter=1) | Four des manjū | Fournaise | Sola · maîtresse de cour | scories de forge | Deux colonnes avancent ensemble. |
| [Land of the Dead](interieurs.html?world=Land%20of%20the%20Dead&counter=1) | Ascenseurs du refuge | Rempart mobile | Ezra · archiviste de nuit | plaques composites | Le tir passe d’un quart de salle à l’autre. |
| [Last Action Hero](interieurs.html?world=Last%20Action%20Hero&counter=1) | Magasin du projectionniste | Dernière prise | Isel · régisseuse | pellicule argentée | Deux colonnes avancent ensemble. |
| [Le Cinquième Element](interieurs.html?world=Le%20Cinqui%C3%A8me%20Element&counter=1) | Duplex des hublots | Astre captif | Ophélie · intendante | poussière orbitale | Le tir passe d’un quart de salle à l’autre. |
| [Le Donjon de Naheulbeuk](interieurs.html?world=Le%20Donjon%20de%20Naheulbeuk&counter=1) | Chaudron réfrigéré | Dose critique | Mina · analyste de terrain | fibre stérile | Le danger glisse le long des diagonales. |
| [Left 4 Dead](interieurs.html?world=Left%204%20Dead&counter=1) | Escaliers de quarantaine | Dose critique | Ezra · archiviste de nuit | fibre stérile | Le tir passe d’un quart de salle à l’autre. |
| [Legacy of Kain](interieurs.html?world=Legacy%20of%20Kain&counter=1) | Abside des marées pâles | Lune creuse | Zora · épigraphiste | argent lunaire | Laisse passer les deux lignes de la vague. |
| [Les Aventures de Saturnin](interieurs.html?world=Les%20Aventures%20de%20Saturnin&counter=1) | Roue à aubes | Axe libre | Venn · mécanicien | gomme renforcée | Laisse passer les deux lignes de la vague. |
| [Les Aventuriers du Survivaure](interieurs.html?world=Les%20Aventuriers%20du%20Survivaure&counter=1) | Soupapes de la cantine | Couvert royal | Venn · mécanicien | étain martelé | Laisse passer les deux lignes de la vague. |
| [Les Chevaliers du Fiel](interieurs.html?world=Les%20Chevaliers%20du%20Fiel&counter=1) | Garage du fourgon | Cale verrouillée | Venn · mécanicien | toile de fret | Deux colonnes avancent ensemble. |
| [Les Inconnus](interieurs.html?world=Les%20Inconnus&counter=1) | Salon du tournage | Dernière prise | Isel · régisseuse | pellicule argentée | Le quadrillage se resserre puis se rouvre. |
| [Les Kassos](interieurs.html?world=Les%20Kassos&counter=1) | Local des dossiers | Sceau de cire | Lio · aiguilleur | papier laqué | Le faisceau balaie un côté à chaque tour. |
| [Les Tuche](interieurs.html?world=Les%20Tuche&counter=1) | Remise aux ballons | Astre captif | Ophélie · intendante | poussière orbitale | Deux colonnes avancent ensemble. |
| [Les Visiteurs](interieurs.html?world=Les%20Visiteurs&counter=1) | Escalier des oubliettes | Passe-partout | Zora · épigraphiste | fer forgé | Le tir passe d’un quart de salle à l’autre. |
| [Les Visiteurs du Futur](interieurs.html?world=Les%20Visiteurs%20du%20Futur&counter=1) | Refuge hors du temps | Heure perdue | Nell · quartier-maître | rouages dorés | Les impacts forment des losanges autour du noyau. |
| [Les Zinzins de l’espace](interieurs.html?world=Les%20Zinzins%20de%20l%E2%80%99espace&counter=1) | Soute sous les tuiles | Dernier étage | Venn · mécanicien | titane orbital | Deux colonnes avancent ensemble. |
| [Like a Dragon](interieurs.html?world=Like%20a%20Dragon&counter=1) | Pavillon des enseignes | Lune creuse | Lio · aiguilleur | argent lunaire | Le tir passe d’un quart de salle à l’autre. |
| [Lil Nas X](interieurs.html?world=Lil%20Nas%20X&counter=1) | Galerie des ombres | Lune creuse | Zora · épigraphiste | argent lunaire | Le faisceau balaie un côté à chaque tour. |
| [Lilo & Stitch](interieurs.html?world=Lilo%20%26%20Stitch&counter=1) | Véranda des embruns | Lame de fond | Ophélie · intendante | écume de verre | Laisse passer les deux lignes de la vague. |
| [Linkin Park](interieurs.html?world=Linkin%20Park&counter=1) | Sous-sol de la dalle | Dent de fer | Venn · mécanicien | acier bleui | Deux colonnes avancent ensemble. |
| [Little Big](interieurs.html?world=Little%20Big&counter=1) | Plateau du buzzer | Glas de bronze | Isel · régisseuse | bronze gravé | Le quadrillage se resserre puis se rouvre. |
| [LittleBigPlanet](interieurs.html?world=LittleBigPlanet&counter=1) | Réserve des bobines | Griffe du treuil | Isel · régisseuse | cordage de pont | Deux colonnes avancent ensemble. |
| [Lost Planet 2](interieurs.html?world=Lost%20Planet%202&counter=1) | Wagon des minerais gelés | Front de givre | Venn · mécanicien | cristaux de givre | Le danger glisse le long des diagonales. |
| [M3GAN](interieurs.html?world=M3GAN&counter=1) | Banc des réflexes | Œil oblique | Mina · analyste de terrain | pierre de veille | Évite la croix, puis les diagonales. |
| [Mad Max](interieurs.html?world=Mad%20Max&counter=1) | Pont-bascule des pillards | Contrepoids | Venn · mécanicien | bronze de balance | Évite la croix, puis les diagonales. |
| [Mad Max: Fury Road](interieurs.html?world=Mad%20Max%3A%20Fury%20Road&counter=1) | Tourelles de la citerne | Axe libre | Venn · mécanicien | gomme renforcée | Évite la croix, puis les diagonales. |
| [MagiC JacK](interieurs.html?world=MagiC%20JacK&counter=1) | Tour de l’heure | Heure perdue | Ophélie · intendante | rouages dorés | Le quadrillage se resserre puis se rouvre. |
| [Magicka](interieurs.html?world=Magicka&counter=1) | Foyer des conjurateurs | Fournaise | Sola · maîtresse de cour | scories de forge | Évite la croix, puis les diagonales. |
| [Malcolm in the Middle](interieurs.html?world=Malcolm%20in%20the%20Middle&counter=1) | Réserve des pièces perdues | Axe libre | Venn · mécanicien | gomme renforcée | Deux colonnes avancent ensemble. |
| [Man with a Mission](interieurs.html?world=Man%20with%20a%20Mission&counter=1) | Refuge du sommet | Ronce vive | Sola · maîtresse de cour | soie de feuille | Le faisceau balaie un côté à chaque tour. |
| [Mandate of Nine Heavens](interieurs.html?world=Mandate%20of%20Nine%20Heavens&counter=1) | Cour du fleuve | Lame de fond | Sola · maîtresse de cour | écume de verre | Laisse passer les deux lignes de la vague. |
| [Marathon](interieurs.html?world=Marathon&counter=1) | Quai des sas jumeaux | Astre captif | Nell · quartier-maître | poussière orbitale | Évite la croix, puis les diagonales. |
| [Marble Hornets](interieurs.html?world=Marble%20Hornets&counter=1) | Guérite des bandes | Dernière prise | Ophélie · intendante | pellicule argentée | Le tir passe d’un quart de salle à l’autre. |
| [Marilyn Manson](interieurs.html?world=Marilyn%20Manson&counter=1) | Chambre de l’iris | Œil oblique | Isel · régisseuse | pierre de veille | Avance entre les rangées obliques. |
| [Mars Attacks](interieurs.html?world=Mars%20Attacks&counter=1) | Chambre des délégués | Astre captif | Ezra · archiviste de nuit | poussière orbitale | Évite la croix, puis les diagonales. |
| [Marvel Zombies — MCU Animation](interieurs.html?world=Marvel%20Zombies%20%E2%80%94%20MCU%20Animation&counter=1) | Poste sous le pont | Rempart mobile | Nell · quartier-maître | plaques composites | Avance entre les rangées obliques. |
| [Mashle](interieurs.html?world=Mashle&counter=1) | Galerie des insignes | Étoile filante | Sola · maîtresse de cour | mica étoilé | Le tir passe d’un quart de salle à l’autre. |
| [Mass Effect](interieurs.html?world=Mass%20Effect&counter=1) | Rotonde des transits | Astre captif | Lio · aiguilleur | poussière orbitale | Le tir passe d’un quart de salle à l’autre. |
| [Max Payne 2](interieurs.html?world=Max%20Payne%202&counter=1) | Palier des urgences | Dose critique | Ezra · archiviste de nuit | fibre stérile | Évite la croix, puis les diagonales. |
| [MDK](interieurs.html?world=MDK&counter=1) | Nid de visée | Œil oblique | Nell · quartier-maître | pierre de veille | Les impacts forment des losanges autour du noyau. |
| [MediEvil](interieurs.html?world=MediEvil&counter=1) | Caveau en dévers | Lune creuse | Zora · épigraphiste | argent lunaire | Le danger glisse le long des diagonales. |
| [Meet the Feebles](interieurs.html?world=Meet%20the%20Feebles&counter=1) | Magasin des costumes | Double jeu | Isel · régisseuse | velours de scène | Avance entre les rangées obliques. |
| [Men in Black](interieurs.html?world=Men%20in%20Black&counter=1) | Sas des arrivées secrètes | Dernier étage | Lio · aiguilleur | titane orbital | Le tir passe d’un quart de salle à l’autre. |
| [Meridian Clockwork](interieurs.html?world=Meridian%20Clockwork&counter=1) | Remontoir des horloges | Heure perdue | Tess · serrurière | rouages dorés | Deux colonnes avancent ensemble. |
| [Méridien Creux](interieurs.html?world=M%C3%A9ridien%20Creux&counter=1) | Forge des minutes | Heure perdue | Venn · mécanicien | rouages dorés | Deux colonnes avancent ensemble. |
| [Metal Gear](interieurs.html?world=Metal%20Gear&counter=1) | Entrepôt de diversion | Cale verrouillée | Nell · quartier-maître | toile de fret | Le faisceau balaie un côté à chaque tour. |
| [Metal Gear Rising](interieurs.html?world=Metal%20Gear%20Rising&counter=1) | Barrière de découpe | Arc électrique | Nell · quartier-maître | filament chargé | Évite la croix, puis les diagonales. |
| [Metal Slug](interieurs.html?world=Metal%20Slug&counter=1) | Hangar des chenilles | Cale verrouillée | Nell · quartier-maître | toile de fret | Évite la croix, puis les diagonales. |
| [Metal: Hellsinger](interieurs.html?world=Metal%3A%20Hellsinger&counter=1) | Sanctuaire des graves | Crête sonore | Zora · épigraphiste | verre vibrant | Le quadrillage se resserre puis se rouvre. |
| [Michael Jackson](interieurs.html?world=Michael%20Jackson&counter=1) | Galerie du fronton | Midi fixe | Lio · aiguilleur | ambre solaire | Avance entre les rangées obliques. |
| [Minecraft](interieurs.html?world=Minecraft&counter=1) | Galerie des filons | Dent de fer | Zora · épigraphiste | acier bleui | Le tir passe d’un quart de salle à l’autre. |
| [Minions](interieurs.html?world=Minions&counter=1) | Soute de la fusée | Dernier étage | Venn · mécanicien | titane orbital | Deux colonnes avancent ensemble. |
| [Mirror's Edge](interieurs.html?world=Mirror's%20Edge&counter=1) | Passerelle des messagers | Pli secret | Lio · aiguilleur | vélin filigrané | Le faisceau balaie un côté à chaque tour. |
| [Moonwalker](interieurs.html?world=Moonwalker&counter=1) | Studio du clavier | Clavier muet | Isel · régisseuse | ébène verni | Le quadrillage se resserre puis se rouvre. |
| [Mr. Bean](interieurs.html?world=Mr.%20Bean&counter=1) | Tiroirs à crayons | Sceau de cire | Ezra · archiviste de nuit | papier laqué | Le quadrillage se resserre puis se rouvre. |
| [Murder Drones](interieurs.html?world=Murder%20Drones&counter=1) | Dalle de secours gelée | Front de givre | Nell · quartier-maître | cristaux de givre | Le danger glisse le long des diagonales. |
| [Mythos Primordia](interieurs.html?world=Mythos%20Primordia&counter=1) | Rotonde des voyelles | Sceau de cire | Zora · épigraphiste | papier laqué | Le quadrillage se resserre puis se rouvre. |
| [Naruto](interieurs.html?world=Naruto&counter=1) | Archives du bureau des missions | Sceau de cire | Sola · maîtresse de cour | papier laqué | Le faisceau balaie un côté à chaque tour. |
| [Naruto Shippuden](interieurs.html?world=Naruto%20Shippuden&counter=1) | Bureau des plis secrets | Pli secret | Sola · maîtresse de cour | vélin filigrané | Le faisceau balaie un côté à chaque tour. |
| [Natural Selection 2](interieurs.html?world=Natural%20Selection%202&counter=1) | Cloison des ruches | Ronce vive | Nell · quartier-maître | soie de feuille | Évite la croix, puis les diagonales. |
| [Necronomicon](interieurs.html?world=Necronomicon&counter=1) | Fonds des noms enfouis | Sceau de cire | Tess · serrurière | papier laqué | Avance entre les rangées obliques. |
| [Negima](interieurs.html?world=Negima&counter=1) | Pavillon des heures | Heure perdue | Sola · maîtresse de cour | rouages dorés | Le quadrillage se resserre puis se rouvre. |
| [Nemesis — Awaken Realms](interieurs.html?world=Nemesis%20%E2%80%94%20Awaken%20Realms&counter=1) | Soute des capsules | Dose critique | Nell · quartier-maître | fibre stérile | Avance entre les rangées obliques. |
| [Neon Genesis Evangelion](interieurs.html?world=Neon%20Genesis%20Evangelion&counter=1) | Pupitres du dôme | Rempart mobile | Nell · quartier-maître | plaques composites | Les impacts forment des losanges autour du noyau. |
| [Neon Requiem](interieurs.html?world=Neon%20Requiem&counter=1) | Atelier des oiseaux pliés | Ronce vive | Lio · aiguilleur | soie de feuille | Le faisceau balaie un côté à chaque tour. |
| [Nexus de Convergence](interieurs.html?world=Nexus%20de%20Convergence&counter=1) | Nœud du fil de cuivre | Arc électrique | Lio · aiguilleur | filament chargé | Le quadrillage se resserre puis se rouvre. |
| [Nicolas et Pimprenelle](interieurs.html?world=Nicolas%20et%20Pimprenelle&counter=1) | Mansarde du croissant | Lune creuse | Ophélie · intendante | argent lunaire | Le quadrillage se resserre puis se rouvre. |
| [NieR](interieurs.html?world=NieR&counter=1) | Vigie des ruines blanches | Lune creuse | Nell · quartier-maître | argent lunaire | Évite la croix, puis les diagonales. |
| [Night of the Living Dead](interieurs.html?world=Night%20of%20the%20Living%20Dead&counter=1) | Couloir des volets | Lampe de veille | Ophélie · intendante | laiton poli | Les impacts forment des losanges autour du noyau. |
| [Nightwish](interieurs.html?world=Nightwish&counter=1) | Atelier des automates | Dent de fer | Ophélie · intendante | acier bleui | Deux colonnes avancent ensemble. |
| [Nine Realms: Last Twilight](interieurs.html?world=Nine%20Realms%3A%20Last%20Twilight&counter=1) | Refuge du voyageur | Étoile filante | Zora · épigraphiste | mica étoilé | Le faisceau balaie un côté à chaque tour. |
| [No Man's Sky](interieurs.html?world=No%20Man's%20Sky&counter=1) | Relais des glaces stellaires | Astre captif | Lio · aiguilleur | poussière orbitale | Le danger glisse le long des diagonales. |
| [Noelle Perna](interieurs.html?world=Noelle%20Perna&counter=1) | Loge du retour | Porte-voix | Isel · régisseuse | fil de cuivre | Le quadrillage se resserre puis se rouvre. |
| [Noob](interieurs.html?world=Noob&counter=1) | Index des aventuriers | Sceau de cire | Ophélie · intendante | papier laqué | Le tir passe d’un quart de salle à l’autre. |
| [Nyan Cat](interieurs.html?world=Nyan%20Cat&counter=1) | Laboratoire du spectre | Taille étoile | Lio · aiguilleur | facettes de cristal | Le quadrillage se resserre puis se rouvre. |
| [Oddworld](interieurs.html?world=Oddworld&counter=1) | Chambre des mâchoires | Dent de fer | Venn · mécanicien | acier bleui | Deux colonnes avancent ensemble. |
| [Oggy et les Cafards](interieurs.html?world=Oggy%20et%20les%20Cafards&counter=1) | Compartiment à glaçons | Front de givre | Ophélie · intendante | cristaux de givre | Le danger glisse le long des diagonales. |
| [Oliver Tree](interieurs.html?world=Oliver%20Tree&counter=1) | Sortie des artistes | Étoile filante | Isel · régisseuse | mica étoilé | Le faisceau balaie un côté à chaque tour. |
| [One Punch Man](interieurs.html?world=One%20Punch%20Man&counter=1) | Réception blindée | Dose critique | Ezra · archiviste de nuit | fibre stérile | Évite la croix, puis les diagonales. |
| [Onechanbara](interieurs.html?world=Onechanbara&counter=1) | Palier de secours | Étoile filante | Sola · maîtresse de cour | mica étoilé | Avance entre les rangées obliques. |
| [Overgrowth](interieurs.html?world=Overgrowth&counter=1) | Tour de la cloche | Glas de bronze | Sola · maîtresse de cour | bronze gravé | Le faisceau balaie un côté à chaque tour. |
| [Overlord Anime](interieurs.html?world=Overlord%20Anime&counter=1) | Chambre aux deux clés | Taille étoile | Tess · serrurière | facettes de cristal | Le tir passe d’un quart de salle à l’autre. |
| [Palworld](interieurs.html?world=Palworld&counter=1) | Grenier à farine | Ronce vive | Venn · mécanicien | soie de feuille | Deux colonnes avancent ensemble. |
| [Parasite Eve](interieurs.html?world=Parasite%20Eve&counter=1) | Coulisse des murmures | Double jeu | Isel · régisseuse | velours de scène | Avance entre les rangées obliques. |
| [Parasyte](interieurs.html?world=Parasyte&counter=1) | Registre des mutations | Œil oblique | Ezra · archiviste de nuit | pierre de veille | Le faisceau balaie un côté à chaque tour. |
| [Payday](interieurs.html?world=Payday&counter=1) | Portique du dépôt | Passe-partout | Tess · serrurière | fer forgé | Le faisceau balaie un côté à chaque tour. |
| [Pee-wee](interieurs.html?world=Pee-wee&counter=1) | Remise du vélocipède | Axe libre | Venn · mécanicien | gomme renforcée | Deux colonnes avancent ensemble. |
| [Peepoodo — Safe Educational Adaptation](interieurs.html?world=Peepoodo%20%E2%80%94%20Safe%20Educational%20Adaptation&counter=1) | Salle des nuances | Taille étoile | Mina · analyste de terrain | facettes de cristal | Le quadrillage se resserre puis se rouvre. |
| [Phantasmagoria](interieurs.html?world=Phantasmagoria&counter=1) | Atelier du revers | Taille étoile | Ophélie · intendante | facettes de cristal | Avance entre les rangées obliques. |
| [Pingu](interieurs.html?world=Pingu&counter=1) | Le cellier de la banquise | Front de givre | Yuri · veilleur des glaces | cristaux de givre | Le danger glisse le long des diagonales. |
| [Pirates of the Caribbean](interieurs.html?world=Pirates%20of%20the%20Caribbean&counter=1) | Chambre des sceaux de l’amirauté | Ancre des brumes | Ophélie · intendante | nacre des quais | Le faisceau balaie un côté à chaque tour. |
| [Planete Hurlante](interieurs.html?world=Planete%20Hurlante&counter=1) | Fréquences de l’abri | Fréquence morte | Nell · quartier-maître | maille conductrice | Évite la croix, puis les diagonales. |
| [Plants vs. Zombies](interieurs.html?world=Plants%20vs.%20Zombies&counter=1) | Véranda des semis | Ronce vive | Sola · maîtresse de cour | soie de feuille | Les impacts forment des losanges autour du noyau. |
| [Police Squad](interieurs.html?world=Police%20Squad&counter=1) | Bureau des signalements | Rempart mobile | Ezra · archiviste de nuit | plaques composites | Le faisceau balaie un côté à chaque tour. |
| [Poppy Playtime](interieurs.html?world=Poppy%20Playtime&counter=1) | Étage des convoyeurs | Dent de fer | Venn · mécanicien | acier bleui | Le tir passe d’un quart de salle à l’autre. |
| [Portal](interieurs.html?world=Portal&counter=1) | Chambre de chute | Astre captif | Mina · analyste de terrain | poussière orbitale | Deux colonnes avancent ensemble. |
| [Postal](interieurs.html?world=Postal&counter=1) | Local des colis | Pli secret | Venn · mécanicien | vélin filigrané | Deux colonnes avancent ensemble. |
| [Predator](interieurs.html?world=Predator&counter=1) | Affût du col | Œil oblique | Nell · quartier-maître | pierre de veille | Le faisceau balaie un côté à chaque tour. |
| [Predator 2](interieurs.html?world=Predator%202&counter=1) | Évaporateurs du toit | Vent contraire | Venn · mécanicien | bambou fendu | Le danger glisse le long des diagonales. |
| [Predator: Badlands](interieurs.html?world=Predator%3A%20Badlands&counter=1) | Écoutille des prélèvements | Œil oblique | Mina · analyste de terrain | pierre de veille | Le faisceau balaie un côté à chaque tour. |
| [Predator: Killer of Killers](interieurs.html?world=Predator%3A%20Killer%20of%20Killers&counter=1) | Balcon des trophées | Double jeu | Isel · régisseuse | velours de scène | Évite la croix, puis les diagonales. |
| [Predators](interieurs.html?world=Predators&counter=1) | Cabane des longues-vues | Ronce vive | Nell · quartier-maître | soie de feuille | Le faisceau balaie un côté à chaque tour. |
| [Prey](interieurs.html?world=Prey&counter=1) | Cercle des guetteurs | Midi fixe | Sola · maîtresse de cour | ambre solaire | Évite la croix, puis les diagonales. |
| [Prey (2006)](interieurs.html?world=Prey%20%282006%29&counter=1) | Chambre des orbites | Astre captif | Lio · aiguilleur | poussière orbitale | Le tir passe d’un quart de salle à l’autre. |
| [Prometheus](interieurs.html?world=Prometheus&counter=1) | Soubassement du monolithe | Astre captif | Zora · épigraphiste | poussière orbitale | Le quadrillage se resserre puis se rouvre. |
| [PSY](interieurs.html?world=PSY&counter=1) | Salle des miroirs | Taille étoile | Lio · aiguilleur | facettes de cristal | Le quadrillage se resserre puis se rouvre. |
| [Psycho-Pass](interieurs.html?world=Psycho-Pass&counter=1) | Chambre des profils | Contrepoids | Lio · aiguilleur | bronze de balance | Le faisceau balaie un côté à chaque tour. |
| [PUBG](interieurs.html?world=PUBG&counter=1) | Grenier de parachutage | Cale verrouillée | Nell · quartier-maître | toile de fret | Le faisceau balaie un côté à chaque tour. |
| [Puppet Master](interieurs.html?world=Puppet%20Master&counter=1) | Entresol des marionnettes | Clavier muet | Venn · mécanicien | ébène verni | Le tir passe d’un quart de salle à l’autre. |
| [Putt-Putt](interieurs.html?world=Putt-Putt&counter=1) | Piste de lustrage | Axe libre | Venn · mécanicien | gomme renforcée | Le danger glisse le long des diagonales. |
| [Quake](interieurs.html?world=Quake&counter=1) | Four des éclairs | Fournaise | Zora · épigraphiste | scories de forge | Évite la croix, puis les diagonales. |
| [Queen Bee](interieurs.html?world=Queen%20Bee&counter=1) | Coulisses de cristal | Taille étoile | Isel · régisseuse | facettes de cristal | Le quadrillage se resserre puis se rouvre. |
| [R.E.P.O.](interieurs.html?world=R.E.P.O.&counter=1) | Quai des caisses fragiles | Cale verrouillée | Venn · mécanicien | toile de fret | Deux colonnes avancent ensemble. |
| [Rambo](interieurs.html?world=Rambo&counter=1) | Travers-banc de la mine | Fournaise | Nell · quartier-maître | scories de forge | Évite la croix, puis les diagonales. |
| [Rammstein](interieurs.html?world=Rammstein&counter=1) | Tour des chaudières | Fournaise | Venn · mécanicien | scories de forge | Les impacts forment des losanges autour du noyau. |
| [Rayman](interieurs.html?world=Rayman&counter=1) | Clairière givrée | Corolle de verre | Isel · régisseuse | pétales tressés | Le danger glisse le long des diagonales. |
| [Re-Animator](interieurs.html?world=Re-Animator&counter=1) | Garde du laboratoire | Dose critique | Mina · analyste de terrain | fibre stérile | Avance entre les rangées obliques. |
| [REC](interieurs.html?world=REC&counter=1) | Cage de confinement | Dose critique | Ezra · archiviste de nuit | fibre stérile | Le tir passe d’un quart de salle à l’autre. |
| [Red Faction](interieurs.html?world=Red%20Faction&counter=1) | Puits des câbles rouges | Griffe du treuil | Venn · mécanicien | cordage de pont | Le tir passe d’un quart de salle à l’autre. |
| [Redneck Rampage](interieurs.html?world=Redneck%20Rampage&counter=1) | Hangar de la remorque | Cale verrouillée | Venn · mécanicien | toile de fret | Deux colonnes avancent ensemble. |
| [Reflets d’Acide](interieurs.html?world=Reflets%20d%E2%80%99Acide&counter=1) | Puits des échos doubles | Glas de bronze | Zora · épigraphiste | bronze gravé | Le tir passe d’un quart de salle à l’autre. |
| [Remember Me](interieurs.html?world=Remember%20Me&counter=1) | Belvédère des réminiscences | Œil oblique | Lio · aiguilleur | pierre de veille | Le tir passe d’un quart de salle à l’autre. |
| [Repo! The Genetic Opera](interieurs.html?world=Repo!%20The%20Genetic%20Opera&counter=1) | Galerie des loges | Double jeu | Tess · serrurière | velours de scène | Le faisceau balaie un côté à chaque tour. |
| [Resident Evil](interieurs.html?world=Resident%20Evil&counter=1) | Commissariat · salle des scellés | Contrepoids | Ezra · archiviste de nuit | bronze de balance | Avance entre les rangées obliques. |
| [Richard au pays des livres magiques](interieurs.html?world=Richard%20au%20pays%20des%20livres%20magiques&counter=1) | Salle des cartes | Sceau de cire | Ophélie · intendante | papier laqué | Le faisceau balaie un côté à chaque tour. |
| [Rick & Morty](interieurs.html?world=Rick%20%26%20Morty&counter=1) | Spirale à zéro degré | Astre captif | Mina · analyste de terrain | poussière orbitale | Le danger glisse le long des diagonales. |
| [Rick Astley](interieurs.html?world=Rick%20Astley&counter=1) | Tribune des vitraux | Taille étoile | Ophélie · intendante | facettes de cristal | Le quadrillage se resserre puis se rouvre. |
| [Ristar](interieurs.html?world=Ristar&counter=1) | Calice de cristal | Corolle de verre | Sola · maîtresse de cour | pétales tressés | Le danger glisse le long des diagonales. |
| [Rival Schools](interieurs.html?world=Rival%20Schools&counter=1) | Vestibule des clubs | Glas de bronze | Sola · maîtresse de cour | bronze gravé | Évite la croix, puis les diagonales. |
| [Rob Zombie](interieurs.html?world=Rob%20Zombie&counter=1) | Mécanisme des mâchoires | Dent de fer | Venn · mécanicien | acier bleui | Avance entre les rangées obliques. |
| [RoboCop](interieurs.html?world=RoboCop&counter=1) | Pont des lingotières | Rempart mobile | Venn · mécanicien | plaques composites | Évite la croix, puis les diagonales. |
| [Rock of Ages](interieurs.html?world=Rock%20of%20Ages&counter=1) | Rampe des comédiens | Double jeu | Isel · régisseuse | velours de scène | Le danger glisse le long des diagonales. |
| [Rocky](interieurs.html?world=Rocky&counter=1) | Vestiaire du ring | Rempart mobile | Ophélie · intendante | plaques composites | Deux colonnes avancent ensemble. |
| [Rocky Horror Picture Show](interieurs.html?world=Rocky%20Horror%20Picture%20Show&counter=1) | Arrière-scène du domaine | Double jeu | Isel · régisseuse | velours de scène | Avance entre les rangées obliques. |
| [Roger Rabbit](interieurs.html?world=Roger%20Rabbit&counter=1) | Patinoire des gouaches | Dernière prise | Venn · mécanicien | pellicule argentée | Le danger glisse le long des diagonales. |
| [Rosario + Vampire](interieurs.html?world=Rosario%20%2B%20Vampire&counter=1) | Vestiaire de l’école | Passe-partout | Sola · maîtresse de cour | fer forgé | Le faisceau balaie un côté à chaque tour. |
| [RRRrrrr!!!](interieurs.html?world=RRRrrrr!!!&counter=1) | Linteau des premières flammes | Fournaise | Zora · épigraphiste | scories de forge | Le quadrillage se resserre puis se rouvre. |
| [Rubber](interieurs.html?world=Rubber&counter=1) | Atelier des traces | Axe libre | Venn · mécanicien | gomme renforcée | Le faisceau balaie un côté à chaque tour. |
| [Rugrats](interieurs.html?world=Rugrats&counter=1) | Douves du bac à sable | Lame de fond | Zora · épigraphiste | écume de verre | Laisse passer les deux lignes de la vague. |
| [Rurouni Kenshin](interieurs.html?world=Rurouni%20Kenshin&counter=1) | Réserve des sabres | Sceau de cire | Sola · maîtresse de cour | papier laqué | Le tir passe d’un quart de salle à l’autre. |
| [Sam & Max](interieurs.html?world=Sam%20%26%20Max&counter=1) | Dossiers à ficelle | Passe-partout | Ezra · archiviste de nuit | fer forgé | Le quadrillage se resserre puis se rouvre. |
| [Samantha Oups!](interieurs.html?world=Samantha%20Oups!&counter=1) | Salon à double fond | Passe-partout | Ophélie · intendante | fer forgé | Le faisceau balaie un côté à chaque tour. |
| [Sanctum](interieurs.html?world=Sanctum&counter=1) | Rempart des relais | Rempart mobile | Nell · quartier-maître | plaques composites | Évite la croix, puis les diagonales. |
| [Sartorius Stedim Biotech](interieurs.html?world=Sartorius%20Stedim%20Biotech&counter=1) | Salle des prismes | Taille étoile | Mina · analyste de terrain | facettes de cristal | Le quadrillage se resserre puis se rouvre. |
| [Sausage Party](interieurs.html?world=Sausage%20Party&counter=1) | Réserve des rayons | Cale verrouillée | Venn · mécanicien | toile de fret | Deux colonnes avancent ensemble. |
| [Saw](interieurs.html?world=Saw&counter=1) | Clapets du compte à rebours | Heure perdue | Tess · serrurière | rouages dorés | Le faisceau balaie un côté à chaque tour. |
| [Scary Movie](interieurs.html?world=Scary%20Movie&counter=1) | Couloir de la porte rouge | Passe-partout | Ezra · archiviste de nuit | fer forgé | Avance entre les rangées obliques. |
| [SCP Foundation](interieurs.html?world=SCP%20Foundation&counter=1) | Couloir d’isolement 12 | Œil oblique | Mina · analyste de terrain | pierre de veille | Avance entre les rangées obliques. |
| [Seaman](interieurs.html?world=Seaman&counter=1) | Galerie des bulles | Lame de fond | Tess · serrurière | écume de verre | Laisse passer les deux lignes de la vague. |
| [Secret of Monkey Island](interieurs.html?world=Secret%20of%20Monkey%20Island&counter=1) | Cellier de la taverne | Couvert royal | Ophélie · intendante | étain martelé | Deux colonnes avancent ensemble. |
| [Serious Sam](interieurs.html?world=Serious%20Sam&counter=1) | Portique des soleils | Midi fixe | Zora · épigraphiste | ambre solaire | Évite la croix, puis les diagonales. |
| [Shadow Man](interieurs.html?world=Shadow%20Man&counter=1) | Bassin des ondes | Lame de fond | Zora · épigraphiste | écume de verre | Laisse passer les deux lignes de la vague. |
| [Shaka Ponk](interieurs.html?world=Shaka%20Ponk&counter=1) | Passerelle de la canopée | Ronce vive | Isel · régisseuse | soie de feuille | Les impacts forment des losanges autour du noyau. |
| [Shakira](interieurs.html?world=Shakira&counter=1) | Alcôve des phases | Lune creuse | Zora · épigraphiste | argent lunaire | Le quadrillage se resserre puis se rouvre. |
| [Sharknado](interieurs.html?world=Sharknado&counter=1) | Moteur des quais | Dent de fer | Venn · mécanicien | acier bleui | Laisse passer les deux lignes de la vague. |
| [Shaun of the Dead](interieurs.html?world=Shaun%20of%20the%20Dead&counter=1) | Réserve de la dernière tournée | Couvert royal | Ophélie · intendante | étain martelé | Les impacts forment des losanges autour du noyau. |
| [Silent Hill](interieurs.html?world=Silent%20Hill&counter=1) | Chambre 07 | Passe-partout | Ezra · archiviste de nuit | fer forgé | Avance entre les rangées obliques. |
| [Silent Hill f](interieurs.html?world=Silent%20Hill%20f&counter=1) | Cellier des fleurs sèches | Corolle de verre | Ophélie · intendante | pétales tressés | Avance entre les rangées obliques. |
| [Sinister](interieurs.html?world=Sinister&counter=1) | Local du projecteur | Dernière prise | Ezra · archiviste de nuit | pellicule argentée | Avance entre les rangées obliques. |
| [Siren Head](interieurs.html?world=Siren%20Head&counter=1) | Poste des sirènes | Fréquence morte | Nell · quartier-maître | maille conductrice | Avance entre les rangées obliques. |
| [Skibidi](interieurs.html?world=Skibidi&counter=1) | Salle de surveillance | Œil oblique | Lio · aiguilleur | pierre de veille | Les impacts forment des losanges autour du noyau. |
| [Skrillex](interieurs.html?world=Skrillex&counter=1) | Atelier de la coque | Dent de fer | Lio · aiguilleur | acier bleui | Deux colonnes avancent ensemble. |
| [Skullgirls](interieurs.html?world=Skullgirls&counter=1) | Balcon des suites | Double jeu | Isel · régisseuse | velours de scène | Le tir passe d’un quart de salle à l’autre. |
| [Skyline](interieurs.html?world=Skyline&counter=1) | Toit des signaux | Fréquence morte | Nell · quartier-maître | maille conductrice | Les impacts forment des losanges autour du noyau. |
| [Slender Man](interieurs.html?world=Slender%20Man&counter=1) | Salle aux carreaux | Passe-partout | Ophélie · intendante | fer forgé | Avance entre les rangées obliques. |
| [Small Soldiers](interieurs.html?world=Small%20Soldiers&counter=1) | Allée des figurines | Cale verrouillée | Nell · quartier-maître | toile de fret | Évite la croix, puis les diagonales. |
| [Solar Opposites](interieurs.html?world=Solar%20Opposites&counter=1) | Givre du cratère | Astre captif | Lio · aiguilleur | poussière orbitale | Le danger glisse le long des diagonales. |
| [Soldier of Fortune](interieurs.html?world=Soldier%20of%20Fortune&counter=1) | Salle des transmissions | Fréquence morte | Nell · quartier-maître | maille conductrice | Le faisceau balaie un côté à chaque tour. |
| [Solo Leveling](interieurs.html?world=Solo%20Leveling&counter=1) | Les gardes du second seuil | Taille étoile | Zora · épigraphiste | facettes de cristal | Évite la croix, puis les diagonales. |
| [Sonic](interieurs.html?world=Sonic&counter=1) | Ailerons du col | Vent contraire | Lio · aiguilleur | bambou fendu | Le danger glisse le long des diagonales. |
| [Soul Calibur](interieurs.html?world=Soul%20Calibur&counter=1) | Foyer des épées | Fournaise | Sola · maîtresse de cour | scories de forge | Évite la croix, puis les diagonales. |
| [Spawn](interieurs.html?world=Spawn&counter=1) | Crypte de la lueur | Midi fixe | Zora · épigraphiste | ambre solaire | Le faisceau balaie un côté à chaque tour. |
| [Spermageddon](interieurs.html?world=Spermageddon&counter=1) | Crypte des marées | Lame de fond | Tess · serrurière | écume de verre | Laisse passer les deux lignes de la vague. |
| [Spider: The Video Game](interieurs.html?world=Spider%3A%20The%20Video%20Game&counter=1) | Circuit de défense | Dent de fer | Mina · analyste de terrain | acier bleui | Évite la croix, puis les diagonales. |
| [Splatterhouse](interieurs.html?world=Splatterhouse&counter=1) | Soufflerie des grandes orgues | Clavier muet | Ophélie · intendante | ébène verni | Avance entre les rangées obliques. |
| [Splice](interieurs.html?world=Splice&counter=1) | Salle d’observation | Œil oblique | Mina · analyste de terrain | pierre de veille | Avance entre les rangées obliques. |
| [Spoof Movie](interieurs.html?world=Spoof%20Movie&counter=1) | Cabine des platines | Face cachée | Isel · régisseuse | vinyle nacré | Le quadrillage se resserre puis se rouvre. |
| [Spy Fox](interieurs.html?world=Spy%20Fox&counter=1) | Réserve des échantillons | Dose critique | Mina · analyste de terrain | fibre stérile | Le faisceau balaie un côté à chaque tour. |
| [Spy Kids](interieurs.html?world=Spy%20Kids&counter=1) | Atelier des pinces | Dent de fer | Mina · analyste de terrain | acier bleui | Deux colonnes avancent ensemble. |
| [Spy x Family](interieurs.html?world=Spy%20x%20Family&counter=1) | Gymnase sous écoute | Double jeu | Sola · maîtresse de cour | velours de scène | Le faisceau balaie un côté à chaque tour. |
| [Spyro](interieurs.html?world=Spyro&counter=1) | Tour des gemmes éoliennes | Taille étoile | Zora · épigraphiste | facettes de cristal | Le tir passe d’un quart de salle à l’autre. |
| [Squid Game](interieurs.html?world=Squid%20Game&counter=1) | Loge des observateurs | Double jeu | Tess · serrurière | velours de scène | Le faisceau balaie un côté à chaque tour. |
| [Squirrel with a Gun](interieurs.html?world=Squirrel%20with%20a%20Gun&counter=1) | Réserve de glands | Ronce vive | Ophélie · intendante | soie de feuille | Le faisceau balaie un côté à chaque tour. |
| [Stan Helsing](interieurs.html?world=Stan%20Helsing&counter=1) | Crypte des brasiers | Fournaise | Zora · épigraphiste | scories de forge | Avance entre les rangées obliques. |
| [Star Wars](interieurs.html?world=Star%20Wars&counter=1) | Filtre à sable du hangar | Midi fixe | Venn · mécanicien | ambre solaire | Deux colonnes avancent ensemble. |
| [Stargate](interieurs.html?world=Stargate&counter=1) | Contrôle de l’iris | Œil oblique | Nell · quartier-maître | pierre de veille | Les impacts forment des losanges autour du noyau. |
| [Stargate Atlantis](interieurs.html?world=Stargate%20Atlantis&counter=1) | Rotonde des grandes vagues | Lame de fond | Tess · serrurière | écume de verre | Laisse passer les deux lignes de la vague. |
| [Stargate Infinity](interieurs.html?world=Stargate%20Infinity&counter=1) | Hangar des colis stellaires | Cale verrouillée | Nell · quartier-maître | toile de fret | Deux colonnes avancent ensemble. |
| [Stargate Universe](interieurs.html?world=Stargate%20Universe&counter=1) | La relève sans lumière | Heure perdue | Lio · aiguilleur | rouages dorés | Avance entre les rangées obliques. |
| [Starship Troopers](interieurs.html?world=Starship%20Troopers&counter=1) | Soute des renforts | Dernier étage | Nell · quartier-maître | titane orbital | Les impacts forment des losanges autour du noyau. |
| [Steins;Gate](interieurs.html?world=Steins%3BGate&counter=1) | Ondes de traverse | Heure perdue | Lio · aiguilleur | rouages dorés | Le quadrillage se resserre puis se rouvre. |
| [Stellar Dream — Safe Colony Mission](interieurs.html?world=Stellar%20Dream%20%E2%80%94%20Safe%20Colony%20Mission&counter=1) | Observatoire du globe | Astre captif | Nell · quartier-maître | poussière orbitale | Le quadrillage se resserre puis se rouvre. |
| [Stranger Things](interieurs.html?world=Stranger%20Things&counter=1) | Section des coupures | Ciel fendu | Mina · analyste de terrain | quartz d’orage | Avance entre les rangées obliques. |
| [Streets of Rage](interieurs.html?world=Streets%20of%20Rage&counter=1) | Arrière-boutique électrique | Arc électrique | Lio · aiguilleur | filament chargé | Évite la croix, puis les diagonales. |
| [Sub Urban](interieurs.html?world=Sub%20Urban&counter=1) | Machinerie du berceau | Étoile filante | Isel · régisseuse | mica étoilé | Avance entre les rangées obliques. |
| [Subverse — Safe Galactic Rebellion](interieurs.html?world=Subverse%20%E2%80%94%20Safe%20Galactic%20Rebellion&counter=1) | Batterie tribord | Rempart mobile | Nell · quartier-maître | plaques composites | Les impacts forment des losanges autour du noyau. |
| [Super Meat Boy](interieurs.html?world=Super%20Meat%20Boy&counter=1) | Boyau des scies | Griffe du treuil | Venn · mécanicien | cordage de pont | Le faisceau balaie un côté à chaque tour. |
| [Superhero Movie](interieurs.html?world=Superhero%20Movie&counter=1) | Combles du plateau | Dernière prise | Isel · régisseuse | pellicule argentée | Le faisceau balaie un côté à chaque tour. |
| [SUPERHOT](interieurs.html?world=SUPERHOT&counter=1) | Verrière écarlate | Taille étoile | Lio · aiguilleur | facettes de cristal | Le danger glisse le long des diagonales. |
| [Sword Art Online](interieurs.html?world=Sword%20Art%20Online&counter=1) | Chambres du palier | Passe-partout | Ophélie · intendante | fer forgé | Le tir passe d’un quart de salle à l’autre. |
| [Sword Art Online: Gun Gale Online](interieurs.html?world=Sword%20Art%20Online%3A%20Gun%20Gale%20Online&counter=1) | Réserve des vigies | Lame de fond | Sola · maîtresse de cour | écume de verre | Laisse passer les deux lignes de la vague. |
| [System of a Down](interieurs.html?world=System%20of%20a%20Down&counter=1) | Office des plateaux | Couvert royal | Isel · régisseuse | étain martelé | Deux colonnes avancent ensemble. |
| [Tail Concerto](interieurs.html?world=Tail%20Concerto&counter=1) | Grenier des saisies | Pli secret | Venn · mécanicien | vélin filigrané | Le tir passe d’un quart de salle à l’autre. |
| [Tanya the Evil](interieurs.html?world=Tanya%20the%20Evil&counter=1) | Poste météo | Ciel fendu | Nell · quartier-maître | quartz d’orage | Les impacts forment des losanges autour du noyau. |
| [Tawantinsuyu: The Split Sun](interieurs.html?world=Tawantinsuyu%3A%20The%20Split%20Sun&counter=1) | Galerie des quatre nœuds | Face cachée | Zora · épigraphiste | vinyle nacré | Le quadrillage se resserre puis se rouvre. |
| [Team Fortress 2](interieurs.html?world=Team%20Fortress%202&counter=1) | Rouage des pales | Vent contraire | Venn · mécanicien | bambou fendu | Évite la croix, puis les diagonales. |
| [Teen Titans](interieurs.html?world=Teen%20Titans&counter=1) | Vigie des deux ailes | Rempart mobile | Nell · quartier-maître | plaques composites | Le tir passe d’un quart de salle à l’autre. |
| [Tekken](interieurs.html?world=Tekken&counter=1) | Salle des gardes rouges | Rempart mobile | Sola · maîtresse de cour | plaques composites | Évite la croix, puis les diagonales. |
| [Téléchat](interieurs.html?world=T%C3%A9l%C3%A9chat&counter=1) | Régie des objets | Porte-voix | Isel · régisseuse | fil de cuivre | Le quadrillage se resserre puis se rouvre. |
| [Tenacious D](interieurs.html?world=Tenacious%20D&counter=1) | Cabine des amplis | Crête sonore | Isel · régisseuse | verre vibrant | Le quadrillage se resserre puis se rouvre. |
| [Terminator](interieurs.html?world=Terminator&counter=1) | Batterie du dernier étage | Arc électrique | Nell · quartier-maître | filament chargé | Évite la croix, puis les diagonales. |
| [Terrifier](interieurs.html?world=Terrifier&counter=1) | Cabine de la grande roue | Axe libre | Venn · mécanicien | gomme renforcée | Avance entre les rangées obliques. |
| [Thalassa Mnémique](interieurs.html?world=Thalassa%20Mn%C3%A9mique&counter=1) | Conque des souvenirs | Lame de fond | Tess · serrurière | écume de verre | Laisse passer les deux lignes de la vague. |
| [The Aether Crown](interieurs.html?world=The%20Aether%20Crown&counter=1) | Salle des soupapes célestes | Étoile filante | Venn · mécanicien | mica étoilé | Deux colonnes avancent ensemble. |
| [The Amazing Patate Show](interieurs.html?world=The%20Amazing%20Patate%20Show&counter=1) | Studio du fond blanc | Dernière prise | Isel · régisseuse | pellicule argentée | Deux colonnes avancent ensemble. |
| [The Backrooms — Kane Pixels](interieurs.html?world=The%20Backrooms%20%E2%80%94%20Kane%20Pixels&counter=1) | Allée des dossiers blancs | Pli secret | Ezra · archiviste de nuit | vélin filigrané | Avance entre les rangées obliques. |
| [The Ball](interieurs.html?world=The%20Ball&counter=1) | Dallage des sphères | Midi fixe | Zora · épigraphiste | ambre solaire | Le danger glisse le long des diagonales. |
| [The Batman Who Laughs](interieurs.html?world=The%20Batman%20Who%20Laughs&counter=1) | Combles des enclumes | Double jeu | Venn · mécanicien | velours de scène | Évite la croix, puis les diagonales. |
| [The Big Bang Theory](interieurs.html?world=The%20Big%20Bang%20Theory&counter=1) | Palier des colis | Heure perdue | Ophélie · intendante | rouages dorés | Le tir passe d’un quart de salle à l’autre. |
| [The Binding of Isaac: Rebirth](interieurs.html?world=The%20Binding%20of%20Isaac%3A%20Rebirth&counter=1) | Cave des fusibles | Arc électrique | Ophélie · intendante | filament chargé | Avance entre les rangées obliques. |
| [The Brave Little Toaster](interieurs.html?world=The%20Brave%20Little%20Toaster&counter=1) | Guichet des rebuts | Dent de fer | Venn · mécanicien | acier bleui | Deux colonnes avancent ensemble. |
| [The Collector](interieurs.html?world=The%20Collector&counter=1) | Atelier du collectionneur | Passe-partout | Venn · mécanicien | fer forgé | Le faisceau balaie un côté à chaque tour. |
| [The Conjuring](interieurs.html?world=The%20Conjuring&counter=1) | Descente des veilleuses | Lampe de veille | Ophélie · intendante | laiton poli | Le tir passe d’un quart de salle à l’autre. |
| [The Creator](interieurs.html?world=The%20Creator&counter=1) | Centrale du déversoir | Lame de fond | Venn · mécanicien | écume de verre | Laisse passer les deux lignes de la vague. |
| [The Crownless Sea](interieurs.html?world=The%20Crownless%20Sea&counter=1) | Greffe des équipages | Ancre des brumes | Tess · serrurière | nacre des quais | Laisse passer les deux lignes de la vague. |
| [The Da Vinci Code](interieurs.html?world=The%20Da%20Vinci%20Code&counter=1) | Galerie des chiffres | Passe-partout | Tess · serrurière | fer forgé | Le tir passe d’un quart de salle à l’autre. |
| [The Dark Knight](interieurs.html?world=The%20Dark%20Knight&counter=1) | Cage des câbles | Œil oblique | Ezra · archiviste de nuit | pierre de veille | Le tir passe d’un quart de salle à l’autre. |
| [The Darkness](interieurs.html?world=The%20Darkness&counter=1) | Galerie des lampes | Lampe de veille | Lio · aiguilleur | laiton poli | Avance entre les rangées obliques. |
| [The Drowned Testament](interieurs.html?world=The%20Drowned%20Testament&counter=1) | Bassin des cartes noyées | Sceau de cire | Tess · serrurière | papier laqué | Laisse passer les deux lignes de la vague. |
| [The Expendables](interieurs.html?world=The%20Expendables&counter=1) | Hangar des bagages | Cale verrouillée | Nell · quartier-maître | toile de fret | Deux colonnes avancent ensemble. |
| [The Forest](interieurs.html?world=The%20Forest&counter=1) | Puits des racines noyées | Lame de fond | Zora · épigraphiste | écume de verre | Laisse passer les deux lignes de la vague. |
| [The Grudge](interieurs.html?world=The%20Grudge&counter=1) | Alcôve des combles | Œil oblique | Ophélie · intendante | pierre de veille | Avance entre les rangées obliques. |
| [The Horribly Slow Murderer](interieurs.html?world=The%20Horribly%20Slow%20Murderer&counter=1) | Vaisselier de minuit | Heure perdue | Ophélie · intendante | rouages dorés | Avance entre les rangées obliques. |
| [The Last of Us](interieurs.html?world=The%20Last%20of%20Us&counter=1) | Salle des pupitres | Sceau de cire | Ophélie · intendante | papier laqué | Avance entre les rangées obliques. |
| [The Lord of the Rings](interieurs.html?world=The%20Lord%20of%20the%20Rings&counter=1) | Tour des feux de garde | Fournaise | Zora · épigraphiste | scories de forge | Les impacts forment des losanges autour du noyau. |
| [The Matrix](interieurs.html?world=The%20Matrix&counter=1) | Répartiteur de la ligne fantôme | Fréquence morte | Lio · aiguilleur | maille conductrice | Le quadrillage se resserre puis se rouvre. |
| [The Mummy](interieurs.html?world=The%20Mummy&counter=1) | Puits des offrandes | Midi fixe | Zora · épigraphiste | ambre solaire | Le tir passe d’un quart de salle à l’autre. |
| [The Predator](interieurs.html?world=The%20Predator&counter=1) | Arsenal de récupération | Cale verrouillée | Nell · quartier-maître | toile de fret | Évite la croix, puis les diagonales. |
| [The Purge](interieurs.html?world=The%20Purge&counter=1) | Abri du signal | Fréquence morte | Ezra · archiviste de nuit | maille conductrice | Les impacts forment des losanges autour du noyau. |
| [The Ring](interieurs.html?world=The%20Ring&counter=1) | Sellerie du dernier soir | Dernière prise | Ophélie · intendante | pellicule argentée | Avance entre les rangées obliques. |
| [The Silence of the Lambs](interieurs.html?world=The%20Silence%20of%20the%20Lambs&counter=1) | Sas du parloir | Passe-partout | Ezra · archiviste de nuit | fer forgé | Le faisceau balaie un côté à chaque tour. |
| [The Simpsons](interieurs.html?world=The%20Simpsons&counter=1) | Cellier des voisins | Couvert royal | Ophélie · intendante | étain martelé | Deux colonnes avancent ensemble. |
| [The Smurfs](interieurs.html?world=The%20Smurfs&counter=1) | Réserve des baies d’hiver | Ronce vive | Ophélie · intendante | soie de feuille | Le danger glisse le long des diagonales. |
| [The Surge](interieurs.html?world=The%20Surge&counter=1) | Pylône des modules | Arc électrique | Venn · mécanicien | filament chargé | Le tir passe d’un quart de salle à l’autre. |
| [The Texas Chain Saw Massacre](interieurs.html?world=The%20Texas%20Chain%20Saw%20Massacre&counter=1) | Débarras du chemin | Griffe du treuil | Venn · mécanicien | cordage de pont | Avance entre les rangées obliques. |
| [The Thing](interieurs.html?world=The%20Thing&counter=1) | Radio de la station polaire | Fréquence morte | Mina · analyste de terrain | maille conductrice | Avance entre les rangées obliques. |
| [The Truman Show](interieurs.html?world=The%20Truman%20Show&counter=1) | Terrasse des figurants | Dernière prise | Isel · régisseuse | pellicule argentée | Le faisceau balaie un côté à chaque tour. |
| [The Walking Dead — Telltale](interieurs.html?world=The%20Walking%20Dead%20%E2%80%94%20Telltale&counter=1) | Véranda du square | Lampe de veille | Ophélie · intendante | laiton poli | Les impacts forment des losanges autour du noyau. |
| [The Weeknd](interieurs.html?world=The%20Weeknd&counter=1) | Atelier des lettres | Pli secret | Lio · aiguilleur | vélin filigrané | Le quadrillage se resserre puis se rouvre. |
| [The Wild Thornberrys](interieurs.html?world=The%20Wild%20Thornberrys&counter=1) | Affût photographique | Dernière prise | Mina · analyste de terrain | pellicule argentée | Le faisceau balaie un côté à chaque tour. |
| [Them!](interieurs.html?world=Them!&counter=1) | Salle de l’échantillon est | Dose critique | Mina · analyste de terrain | fibre stérile | Avance entre les rangées obliques. |
| [Tintin](interieurs.html?world=Tintin&counter=1) | Réserve des pots marqués | Couvert royal | Ophélie · intendante | étain martelé | Le faisceau balaie un côté à chaque tour. |
| [Titanfall 2](interieurs.html?world=Titanfall%202&counter=1) | Commande des chaînes | Dent de fer | Venn · mécanicien | acier bleui | Évite la croix, puis les diagonales. |
| [Tokyo Ghoul](interieurs.html?world=Tokyo%20Ghoul&counter=1) | Refuge au-dessus du comptoir | Couvert royal | Ophélie · intendante | étain martelé | Le tir passe d’un quart de salle à l’autre. |
| [Tom Clancy’s Splinter Cell](interieurs.html?world=Tom%20Clancy%E2%80%99s%20Splinter%20Cell&counter=1) | Couloir des écoutes | Œil oblique | Ezra · archiviste de nuit | pierre de veille | Le faisceau balaie un côté à chaque tour. |
| [Tomb Raider](interieurs.html?world=Tomb%20Raider&counter=1) | Chambre des contrepoids | Contrepoids | Zora · épigraphiste | bronze de balance | Deux colonnes avancent ensemble. |
| [Tomba](interieurs.html?world=Tomba&counter=1) | Tunnels de résine polie | Griffe du treuil | Zora · épigraphiste | cordage de pont | Le danger glisse le long des diagonales. |
| [Tommy Heavenly6](interieurs.html?world=Tommy%20Heavenly6&counter=1) | Loge des bouquets | Corolle de verre | Isel · régisseuse | pétales tressés | Deux colonnes avancent ensemble. |
| [Torbahead](interieurs.html?world=Torbahead&counter=1) | Boîte à ressorts | Dent de fer | Venn · mécanicien | acier bleui | Deux colonnes avancent ensemble. |
| [Toxic Avenger](interieurs.html?world=Toxic%20Avenger&counter=1) | Galerie de la vanne | Axe libre | Venn · mécanicien | gomme renforcée | Laisse passer les deux lignes de la vague. |
| [Toy Soldiers](interieurs.html?world=Toy%20Soldiers&counter=1) | Tranchée miniature | Rempart mobile | Nell · quartier-maître | plaques composites | Évite la croix, puis les diagonales. |
| [Tremors](interieurs.html?world=Tremors&counter=1) | Dépôt des conserves | Couvert royal | Venn · mécanicien | étain martelé | Deux colonnes avancent ensemble. |
| [Trololo](interieurs.html?world=Trololo&counter=1) | Régie du cadre | Dernière prise | Ophélie · intendante | pellicule argentée | Le quadrillage se resserre puis se rouvre. |
| [Turok](interieurs.html?world=Turok&counter=1) | Vannes de la jungle | Ronce vive | Zora · épigraphiste | soie de feuille | Laisse passer les deux lignes de la vague. |
| [Twisted Metal](interieurs.html?world=Twisted%20Metal&counter=1) | Arène des carcasses | Axe libre | Venn · mécanicien | gomme renforcée | Évite la croix, puis les diagonales. |
| [Ultra Vomit](interieurs.html?world=Ultra%20Vomit&counter=1) | Console du retour | Crête sonore | Isel · régisseuse | verre vibrant | Le quadrillage se resserre puis se rouvre. |
| [Universal Soldier](interieurs.html?world=Universal%20Soldier&counter=1) | Centrale de froid | Front de givre | Nell · quartier-maître | cristaux de givre | Les impacts forment des losanges autour du noyau. |
| [Unreal](interieurs.html?world=Unreal&counter=1) | Bassin de refroidissement | Arc électrique | Mina · analyste de terrain | filament chargé | Le danger glisse le long des diagonales. |
| [Unreal Tournament](interieurs.html?world=Unreal%20Tournament&counter=1) | Arène du pendule | Heure perdue | Lio · aiguilleur | rouages dorés | Évite la croix, puis les diagonales. |
| [Unreal Tournament 2004](interieurs.html?world=Unreal%20Tournament%202004&counter=1) | Chambre de surpression | Fournaise | Venn · mécanicien | scories de forge | Évite la croix, puis les diagonales. |
| [Uzumaki](interieurs.html?world=Uzumaki&counter=1) | Lanterne en spirale | Lame de fond | Zora · épigraphiste | écume de verre | Le tir passe d’un quart de salle à l’autre. |
| [Valedor: The Shattered Crown](interieurs.html?world=Valedor%3A%20The%20Shattered%20Crown&counter=1) | Tour de la brisure | Arc électrique | Zora · épigraphiste | filament chargé | Les impacts forment des losanges autour du noyau. |
| [VelociPastor](interieurs.html?world=VelociPastor&counter=1) | Nef aux cierges | Fournaise | Zora · épigraphiste | scories de forge | Le faisceau balaie un côté à chaque tour. |
| [Viridienne Ultime](interieurs.html?world=Viridienne%20Ultime&counter=1) | Verrière des éclipses | Lune creuse | Mina · analyste de terrain | argent lunaire | Le quadrillage se resserre puis se rouvre. |
| [Virus](interieurs.html?world=Virus&counter=1) | Chambre pressurisée | Vent contraire | Venn · mécanicien | bambou fendu | Laisse passer les deux lignes de la vague. |
| [Vocaloid](interieurs.html?world=Vocaloid&counter=1) | Cabine du losange | Taille étoile | Lio · aiguilleur | facettes de cristal | Le quadrillage se resserre puis se rouvre. |
| [Voyage de Chihiro](interieurs.html?world=Voyage%20de%20Chihiro&counter=1) | Chaudière des bains | Fournaise | Sola · maîtresse de cour | scories de forge | Laisse passer les deux lignes de la vague. |
| [Wakfu](interieurs.html?world=Wakfu&counter=1) | Réserve de graines gelées | Ronce vive | Ophélie · intendante | soie de feuille | Le danger glisse le long des diagonales. |
| [Wallace & Gromit](interieurs.html?world=Wallace%20%26%20Gromit&counter=1) | Mezzanine des inventions | Dent de fer | Venn · mécanicien | acier bleui | Le tir passe d’un quart de salle à l’autre. |
| [War of the Worlds](interieurs.html?world=War%20of%20the%20Worlds&counter=1) | Quai des départs | Ancre des brumes | Ezra · archiviste de nuit | nacre des quais | Laisse passer les deux lignes de la vague. |
| [Warhammer 40,000: Space Marine](interieurs.html?world=Warhammer%2040%2C000%3A%20Space%20Marine&counter=1) | Batterie des hauts fourneaux | Fournaise | Nell · quartier-maître | scories de forge | Évite la croix, puis les diagonales. |
| [Within Temptation](interieurs.html?world=Within%20Temptation&counter=1) | Galerie des rais | Midi fixe | Tess · serrurière | ambre solaire | Le quadrillage se resserre puis se rouvre. |
| [Wolfenstein](interieurs.html?world=Wolfenstein&counter=1) | Escalier du guet | Fréquence morte | Nell · quartier-maître | maille conductrice | Le tir passe d’un quart de salle à l’autre. |
| [Woodruff](interieurs.html?world=Woodruff&counter=1) | Comptoir des mixtures | Couvert royal | Venn · mécanicien | étain martelé | Le quadrillage se resserre puis se rouvre. |
| [Worms](interieurs.html?world=Worms&counter=1) | Redoute souterraine | Rempart mobile | Zora · épigraphiste | plaques composites | Évite la croix, puis les diagonales. |
| [Wrong Turn](interieurs.html?world=Wrong%20Turn&counter=1) | Poste du carrefour | Œil oblique | Ophélie · intendante | pierre de veille | Avance entre les rangées obliques. |
| [Yakuza](interieurs.html?world=Yakuza&counter=1) | Salon de nuit | Lune creuse | Lio · aiguilleur | argent lunaire | Le faisceau balaie un côté à chaque tour. |
| [Yomi no Kage](interieurs.html?world=Yomi%20no%20Kage&counter=1) | Archives du nom inversé | Sceau de cire | Sola · maîtresse de cour | papier laqué | Le faisceau balaie un côté à chaque tour. |
| [Yu-Gi-Oh](interieurs.html?world=Yu-Gi-Oh&counter=1) | Pupitre des vents | Face cachée | Isel · régisseuse | vinyle nacré | Le quadrillage se resserre puis se rouvre. |
| [Zak et Crysta](interieurs.html?world=Zak%20et%20Crysta&counter=1) | Les passerelles de la sève | Ronce vive | Sola · maîtresse de cour | soie de feuille | Le tir passe d’un quart de salle à l’autre. |
| [Zero Escape: The Nonary Games](interieurs.html?world=Zero%20Escape%3A%20The%20Nonary%20Games&counter=1) | Salle des racines numériques | Crête sonore | Mina · analyste de terrain | verre vibrant | Le quadrillage se resserre puis se rouvre. |
| [Zombi](interieurs.html?world=Zombi&counter=1) | Beffroi de la cloche | Glas de bronze | Ezra · archiviste de nuit | bronze gravé | Avance entre les rangées obliques. |
| [Zombies Ate My Neighbors](interieurs.html?world=Zombies%20Ate%20My%20Neighbors&counter=1) | Vestiaire du grand bain | Lame de fond | Venn · mécanicien | écume de verre | Le danger glisse le long des diagonales. |
| [Zootopia](interieurs.html?world=Zootopia&counter=1) | Wagon des congères | Axe libre | Lio · aiguilleur | gomme renforcée | Le danger glisse le long des diagonales. |
| [Zorro](interieurs.html?world=Zorro&counter=1) | Citerne de l’abreuvoir | Lame de fond | Zora · épigraphiste | écume de verre | Laisse passer les deux lignes de la vague. |

## Vérification et mise à jour

L’[atlas](cite.html) fonctionne hors connexion. Cherche un lieu, sélectionne **Traversée 1–5** ou clique sur un point du sol. Le bouton du raccourci simule la porte sans toucher à la sauvegarde. Les cartes utilisent les tracés, décors et collisions fixes du jeu. Les résidents en mouvement et les objets de mission dépendent de la partie et sont absents de l’atlas.

- `python3 scripts/bibleCite/exportInteriors.py calques.zip` crée une nouvelle archive avec 588 fonds opaques, 588 exemples de partie transparents et les 525 fichiers d’ancrages. Choisis un nom de fichier libre. Les coordonnées sont en pixels depuis le coin supérieur gauche. Pour le premier étage, le personnage se trouve sur le palier A.
- `python3 scripts/bibleCite/guardians.py` joue les 1 050 duels et achète les 1 575 articles dans les 525 comptoirs hors ligne.
- `python3 scripts/bibleCite/practice.py` joue les 525 salles hors ligne dans Chromium. La recherche de parcours minimaux utilise les mouvements du moteur. Les solutions prennent entre 8 et 78 tours par salle, soit 18 171 tours au total.
- `npm run test:cite` contrôle les trajets, les interactions, le placement des habitants et les missions.
- `npm run bible:cite` actualise le fichier de visite. `npm run test:bible` contrôle sa fraîcheur et les fiches de Mêlée et de costumes.
- `python3 scripts/bibleCite/browser.py` vérifie les 525 rendus hors ligne avec Chromium et Playwright.
- La simulation des trois événements teste les 1 575 tournées avec le raccourci ouvert puis fermé, soit 9 450 approches. Pour contrôler le clavier et le tactile dans Chromium, utilise les options `--world Aliens --profile both --street-only` de `scripts/browserMosaicWorlds.py`.
- Les essais de jeu utilisent le composant de la Cité et le profil de test « QA ». Avec `scripts/browserMosaicWorlds.py`, les options `--world "The Crownless Sea" --profile both --notes` testent aussi le déblocage des trois notes dans les deux langues. Les scripts `scripts/browserMosaicWorlds.py` et `scripts/browserMosaicAtlas.py` exercent le clavier, le tactile simulé et le portail de retour dans une version locale de `scripts/fixtures/city-extinction.html`.

### Les Arcades

[Aller de la première porte à la seconde dans Neon Requiem](interieurs.html?world=Neon%20Requiem&arcades=1) · [Prendre le chemin inverse](interieurs.html?world=Neon%20Requiem&arcades=2)

Ouvre le plan du quartier, puis choisis **Arcades · 1 → 2** ou **Arcades · 2 → 1**. Le personnage marche jusqu’à une des deux enseignes des ateliers. Appuie sur **E** ou **Interagir** pour passer le relais à l’éclaireur. La livraison terminée, tu ressors physiquement devant l’autre enseigne. Quitter une tournée inachevée ramène à la porte de départ.

**La tournée.** Un bon de la guilde finance un achat au marché. Apporte la matière à l’atelier de gravure, puis remets le colis marqué du motif local à la messagerie. Les deux commerces extérieurs échangent leurs fonctions sur le chemin du retour. Les toits s’effacent à l’approche et les ouvertures dorées des deux façades permettent de traverser chaque bâtiment. Dans les deux couloirs ferroviaires, l’arrivée d’un convoi ferme temporairement un pont. Le signal rouge et la croix interdisent l’entrée. Attends un tour ou cherche l’autre pont. Une action interdite ne consomme aucun tour.

**Marcher.** Déplace-toi avec les flèches, ZQSD ou WASD, les boutons directionnels, un toucher au sol ou sur le petit plan. **G** lance ou interrompt une marche vers le prochain comptoir. Un feu rouge interrompt ce trajet. **T** laisse passer un tour. **E** valide les trois échanges puis la sortie. **R** repart du début. La limite est de 480 tours. **P** suspend ou reprend la tournée et **Échap** revient en arrière. Changer d’onglet interrompt la marche et met le passage en pause.

**Les fanions.** Une étoile signale la traversée. Pour la seconde, ramasse les trois losanges turquoise en une seule tournée. Le fanion de cette direction gagne alors une bordure dorée. L’éclaireur porte automatiquement le premier fanion. Pour en changer ou le retirer, retourne dans le même sens sous les arcades et utilise le bouton du fanion. Le meilleur temps en tours et la meilleure livraison dorée sont conservés séparément. Les filtres de l’atlas recensent les trajets à terminer, les fanions à dorer et ceux déjà gagnés parmi les quartiers accessibles. Les essais de la Bible ont une progression temporaire indépendante.

| Vérification sur le catalogue complet | Résultat |
|---|---:|
| Plans de rue distincts de 43 × 19 cases | 525/525 · 100 % |
| Dalles praticables accessibles | 282 710/282 710 · 100 % |
| Boutiques accessibles par leurs deux portes | 1 575/1 575 · 100 % |
| Traversées dorées résolues dans les deux sens | 1 050/1 050 · 100 % |
| Accès et sortie aux enseignes, raccourci ouvert puis fermé | 2 100/2 100 · 100 % |

La topographie et les commerces suivent les points du parcours de quartier. Les plans combinent des éléments de décor partagés, les matériaux et les motifs des guildes du jeu. Vingt-quatre biomes et neuf types de sol alimentent les scènes. Les vues de la rue utilisent une caméra mobile sur 1 032 × 456 pixels logiques, avec des dalles de 24 pixels et le panorama du lieu en arrière-plan. Les façades et le fanion sont dessinés par le moteur. Ces mesures portent sur les trajets jouables. Une revue artistique de tous les lieux reste à faire.

Le test de simulation parcourt les 1 050 trajets dorés en 106 à 155 tours chacun, avec 1 545 tours d’attente au total. Il vérifie le rejet des itinéraires tronqués, les records et l’équipement après relecture. Le test Chromium parcourt deux quartiers de la Cité, Halo et Naruto, et deux essais de la Bible, Neon Requiem et Resident Evil. Il contrôle l’interruption de la marche, les achats, les trois objets, les deux portes, le sol visible sous l’éclaireur, la remise du fanion et le retour. Les parcours utilisent le clavier en français à 1 280 px et le tactile en anglais à 390 et 320 px.

```sh
node --test scripts/mosaicArcades.test.mjs
node scripts/bibleCite/interiors.mjs
python3 scripts/bibleCite/arcades.py --url http://127.0.0.1:5173/scripts/fixtures/city-extinction.html
```

Sans l’option `--url`, seuls les deux parcours de la Bible sont exécutés.

### Le signal des toits

[Essayer dans Neon Requiem](interieurs.html?world=Neon%20Requiem&arcades=1) · [Traverser le port en sens inverse](interieurs.html?world=The%20Crownless%20Sea&arcades=2)

**Accès.** Depuis le plan du quartier, choisis l’une des deux directions des Arcades. La tournée peut rester entièrement au niveau de la rue. Pour prendre de la hauteur, appuie sur **H** ou **Vers les toits**. L’éclaireur marche jusqu’à un escalier bleu dans une boutique. Appuie à nouveau pour monter. La même commande permet de choisir une descente et de revenir dans la boutique correspondante. On peut aussi se rendre à un autre escalier à pied ou en touchant le plan.

**Trouver les lanternes.** Chaque terrasse abrite une personne en mouvement. Approche la vigie, l’allumeur et la courrière sur leur case ou sur une case voisine par un côté. Utilise **E** ou **Parler** pour recevoir une lanterne. **G** calcule un rendez-vous sur le trajet du personnage. Tu peux interrompre cette marche et reprendre la main. Les lanternes déjà obtenues restent dans la sacoche en changeant d’étage.

**Traverser les voies.** Une passerelle directe se ferme pendant trois tours sur huit dans chaque couloir. Une croix rouge signale la rafale. Appuie sur **T** pour patienter ou suis la corniche extérieure. Même lorsque les deux passerelles pivotent, le détour reste praticable. Le passage au-dessus d’une boutique laisse ses marchandises et les losanges du sol à leur place.

**Allumer le phare.** Rapporte les trois lanternes au centre de la terrasse du milieu. Le vent tombe deux tours sur six. Utilise le compte à rebours, attends avec **T** et lance le signal avec **E** pendant l’accalmie. Le faisceau maintient les passerelles ouvertes jusqu’à la fin de la tournée. Les convois de la rue continuent de circuler.

**Gagner l’étoile.** Redescends et termine la livraison dans la limite habituelle de 480 tours. Une étoile d’argent orne alors le fanion de cette direction. Elle se cumule avec sa bordure dorée. L’atlas de la Cité permet de rechercher les signaux à lancer et les étoiles déjà gagnées. Le meilleur trajet avec phare possède son propre record. Les parcours antérieurs restent valides et une sortie sans livraison ne donne rien. L’essai hors ligne conserve ces résultats jusqu’au rechargement de la page.

| Contrôle | Résultat |
|---|---:|
| Plans en hauteur distincts | 525/525 · 100 % |
| Escaliers testés à la montée et à la descente | 3 150/3 150 · 100 % |
| Terrasses dotées d’une patrouille de douze cases | 1 575/1 575 · 100 % |
| Passerelles directes et contournements | 2 100/2 100 · 100 % |
| Cases praticables des toits accessibles | 104 993/104 993 · 100 % |
| Livraisons avec signal et trois losanges, deux directions | 1 050/1 050 · 100 % |

Le moteur a terminé ces trajets en 186 à 253 tours. Les 282 710 dalles de la rue restent accessibles. Les silhouettes en pixel art, les motifs des corniches et les lanternes sont dessinés par le code de la Cité. Six silhouettes d’habitants sont partagées entre les quartiers. Les plans reprennent les positions des boutiques et leur palette. L’examen visuel exhaustif reste à réaliser.

Les essais Chromium ont couvert Neon Requiem et Resident Evil dans la Bible hors ligne, puis Halo et Naruto depuis le plan de la Cité. Ces quatre parcours en français et anglais utilisent le clavier ou le tactile, entre 320 et 1 280 px. Ils contrôlent notamment l’arrêt de la marche en pause, les deux étages, les rencontres, le signal, le retour et la récompense.

```sh
node --test scripts/mosaicArcades.test.mjs scripts/mosaicArcadesRoofs.test.mjs
node scripts/bibleCite/interiors.mjs
python3 scripts/bibleCite/arcades.py --roofs --url http://127.0.0.1:5173/scripts/fixtures/city-extinction.html
```

## La gare des trois comptoirs

Dans chacune des 525 Arcades, une porte violette au comptoir ouvre une halle et un quai. La rue et les toits restent accessibles sans prendre le train. Les trois baies portent le nom des lieux du quartier. Les escaliers bleus se superposent aux deux plans de 43 × 19 cases. Deux passages piétons entre les baies permettent de traverser chaque étage sans billet.

1. Rejoins un comptoir avec **N** puis utilise **N** sur place pour entrer. Dans la halle, suis la receveuse avec **G**. **E** à son contact donne un billet pour les trois arrêts, valable jusqu’à la fin de la tournée.
2. **H** mène à l’escalier, puis change d’étage sur la dalle bleue. Au quai, **N** rejoint l’embarcadère. Choisis l’arrêt **1**, **2** ou **3** à l’écran ou au clavier. Chaque quai ouvre trois tours sur huit. **T** laisse passer un tour.
3. Le premier trajet provoque une panne à l’arrivée. Retrouve l’aiguilleur, récupère son fusible et pose-le au relais pendant la coupure de deux tours sur six. Le phare des toits donne un départ immédiat et sécurise la réparation. La ligne réparée reste disponible pendant la tournée.
4. Regagne la halle avec **H** puis la rue avec **N**. L’insigne ⚡ et le meilleur temps de tournée avec réparation s’enregistrent en terminant la livraison à la porte opposée. Dans le terminal, les filtres *Gare* distinguent les pannes restantes des lignes rétablies, dans chaque sens. Les meilleurs temps de rue, de dorure et de phare restent indépendants.

Les six agents de chaque gare alternent guichet, inspection, déplacement et pause. Seuls les tours de jeu avancent leurs horaires. Les commandes de guidage et les boutons tactiles fonctionnent en français et en anglais. Le plan miniature accepte les destinations au toucher. La pause interrompt la marche et l’option système de réduction des animations supprime les transitions.

| Contrôle automatisé | Couverture |
| --- | ---: |
| Halles accessibles d’un bout à l’autre | 525/525 · 100 % · 258 520 dalles |
| Quais accessibles d’un bout à l’autre | 525/525 · 100 % · 210 367 dalles |
| Emplois du temps vérifiés sur un cycle complet | 3 150/3 150 · 100 % |
| Trajets directs entre arrêts, contrôlés aux huit phases de départ | 3 150/3 150 · 100 % |
| Livraison dorée et ligne rétablie sans phare | 1 050/1 050 · 100 % · 158 à 210 tours |
| Livraison dorée, phare et ligne rétablie | 1 050/1 050 · 100 % · 238 à 317 tours sur 480 |

Ces chiffres mesurent les trajets et la validité des preuves de parcours. Les 1 050 plans proviennent de quatre familles architecturales adaptées aux onze styles des intérieurs, avec palettes, vitrages, silhouettes de quartier, mobilier et navettes en pixel art. Chaque étage présente 525 configurations de collision distinctes. Le contrôle visuel par échantillon porte sur quatre quartiers.

L’essai hors ligne se lance dans [les intérieurs](interieurs.html?world=Neon%20Requiem&arcades=1&lang=fr). Il conserve les insignes uniquement pendant la session du guide. Les parcours se vérifient avec `node --test scripts/mosaicArcades*.test.mjs` et `python3 scripts/bibleCite/arcades.py --station --roofs`. Pour inclure les entrées physiques de la Cité, ajouter `--url` avec l’adresse locale de la page de test `scripts/fixtures/city-extinction.html`.

### Arcades · la ligne panoramique

Dans chaque quartier, les deux portes d’atelier exposent le tracé des cinq étapes de l’épreuve de rue. Le point bleu indique le départ, l’ambre l’arrivée. Retrouve cette gravure dans les ateliers et sur le mur du fond des trois boutiques. Les vitres des salles, les façades et les verrières de la gare reprennent les silhouettes du quartier. À bord, les trois comptoirs apparaissent dans le paysage entre le ciel, les rails et les poutrelles du premier plan.

1. Rejoins la gare par le comptoir violet avec **N**. Suis la receveuse avec **G**, demande ton billet avec **E** et descends au quai avec **H**. **N** te guide jusqu’au départ. Si le signal est rouge, avance l’horloge avec **T** ou allume le phare des toits avant de prendre ton billet.
2. Choisis l’arrêt à l’écran. **1**, **2**, **3** gardent le trajet direct. **4**, **5**, **6** permettent de piloter vers les mêmes arrêts. Le plan de la cabine montre les trois voies, les barrières rouges et la prochaine travée encadrée de blanc.
3. **↑**, **→** ou **↓** font avancer d’une travée en montant, en restant à niveau ou en descendant. Une voie bloquée ne coûte aucun tour. Vise les lentilles dorées aux travées 3, 7 et 11. **←** recule d’une travée et rend la lentille que tu quittes. **C** te ramène sur le quai de départ avec ton billet. Chaque déplacement ou retour au quai coûte un tour. **P** suspend la partie.
4. Franchis la quinzième travée avec les trois lentilles, rétablis le courant à la station en panne et livre le colis à la porte opposée. Le fanion porte alors trois éclats turquoise. Une lentille manquée ? Reprends le pilotage avant de terminer ta tournée. Les filtres *Panorama* de l’atlas recensent les sens encore à conduire et les records validés. Chaque record ◈ mesure la tournée entière et reste indépendant des records de vitesse, dorure, phare et réparation.

| Vérification | Couverture |
| --- | ---: |
| Tracés de rue distincts gravés sur les deux entrées | 525/525 quartiers · 100 % |
| Portes des ateliers habillées | 1 050/1 050 · 100 % |
| Habillages de navette rattachés au biome | 24/24 biomes · 9 familles · 100 % |
| Liaisons orientées avec parcours distinct et trois lentilles accessibles | 3 150/3 150 · 100 % |
| Tournées dorées, panorama et réparation sans phare | 1 050/1 050 · 100 % · 174 à 225 tours |
| Tournées dorées, panorama, phare et réparation | 1 050/1 050 · 100 % · 254 à 326 tours sur 480 |

Les bâtiments réemploient les motifs architecturaux des quartiers. Le tracé, les couleurs et les noms viennent des données de chaque lieu. Les neuf familles de portes et de véhicules sont communes à plusieurs quartiers. Les pourcentages portent sur la couverture des fonctions et les parcours simulés. Le contrôle visuel en partie a porté sur quatre quartiers, en français et en anglais, avec clavier et commandes tactiles dans Chromium.

[Essayer les Arcades de Neon Requiem](interieurs.html?world=Neon%20Requiem&arcades=1&lang=fr) fonctionne hors ligne avec les records de la session d’essai. Les parcours se vérifient avec `node --test scripts/mosaicArcades*.test.mjs` puis `python3 scripts/bibleCite/arcades.py --scenic --roofs`. Pour inclure les portes de la Cité, ajouter `--url` avec l’adresse locale de `scripts/fixtures/city-extinction.html`.

La commande `python3 scripts/bibleCite/exportPanoramas.py panoramas.zip` crée une nouvelle archive. Chaque dossier contient la vue initiale 480 × 288, le ciel, les façades, la navette, les deux portes et un fichier `ligne.json` avec les six itinéraires. Les éléments détourés gardent leur transparence et les points d’ancrage figurent dans le guide de l’archive.

### Arcades · les atriums des guildes

Une mosaïque lumineuse sur les portes des ateliers et à gauche des comptoirs signale l’atrium du quartier. Dans la rue des Arcades, **B** rejoint le comptoir le plus proche. Appuie de nouveau sur **B** pour entrer. Les trois portes de l’atrium débouchent dans les trois boutiques. À l’arrivée, seule la porte d’entrée est ouverte. Retrouve les trois repères du quartier, puis réveille le vitrail pour relier les boutiques jusqu’à la fin de la tournée.

- **Envol** — Dans la Volière des minutes bleues de Neon Requiem, les lucioles suivent les oiseaux de papier du marché. Intercepte la lumière dorée sur sa dalle avec **E**. Elle se déplace tous les trois tours.
- **Résonance** — Dans la salle des purgeurs de The Aether Crown, accorde chaque socle pendant ses deux tours dorés sur six. Quand le signal est rouge, son chiffre indique le temps d’attente. Utilise **T** pour avancer d’un tour.
- **Marée** — Dans l’Hémicycle de The Crownless Sea, rapporte chaque perle à la vasque avant de repartir. Le dépôt de la troisième réveille le vitrail. Les passerelles mobiles alternent trois tours d’ouverture et trois tours de fermeture. Les allées fixes restent praticables.

Les flèches permettent de marcher. Une pression sur une dalle prépare un trajet qui tient compte des ponts. **G** rejoint la prochaine cible ou interrompt la marche. Sur place, **E** agit et **B** permet de repartir par une porte ouverte. Les boutons tactiles proposent les mêmes actions. **P** suspend la partie sans avancer les événements.

Le raccourci s’ouvre pendant la tournée. Pour garder l’insigne de verre et ton temps, termine la livraison dans la rue et sors par la porte opposée. Les filtres *Atriums* de l’atlas distinguent les sens à terminer des réussites. Le meilleur temps avec vitrail est vérifié par relecture des commandes et enregistré séparément de la dorure, du phare, de la réparation et du panorama.

| Vérification | Couverture |
| --- | ---: |
| Plans d’atrium et motifs de vitrail distincts | 525/525 · 100 % |
| Plans et vitraux dessinés individuellement pour les promenades originales | 24/24 · 100 % de ces promenades, 24/525 · 4,57 % du catalogue |
| Plans composés à partir des données locales | 501/525 · 95,43 % du catalogue |
| Événements jouables | 167 Envol, 214 Résonance, 144 Marée |
| Dalles praticables avec les ponts fermés | 48 865/48 865 · 100 % |
| Dalles de pont vérifiées sur un cycle complet | 1 990/1 990 · 100 % |
| Trajets entre boutiques en passant par l’atrium | 3 150/3 150 · 100 % · 98 tours au plus |
| Tournées avec vitrail, dorure, phare, panorama et réparation | 1 050/1 050 · 100 % · 324 à 425 tours sur 480 |

Les 24 plans originaux définissent chacun la disposition de quinze travées et le dessin de neuf rangées de verre. Les autres quartiers associent les noms et coordonnées des étapes locales, la silhouette des bâtiments et les matériaux du biome. Les chiffres mesurent les agencements et les parcours. La vérification visuelle en partie se fait sur un échantillon.

[Essayer les Arcades de Neon Requiem](interieurs.html?world=Neon%20Requiem&arcades=1&lang=fr) puis utiliser **B**. Les records du guide restent dans la session d’essai. Pour les contrôles, exécuter `node --test scripts/mosaicArcades*.test.mjs`, `python3 scripts/bibleCite/arcades.py --court` puis `python3 scripts/bibleCite/courtAtlas.py --sheet atriums.png`. Cette dernière commande vérifie les 525 rendus et illustre six plans originaux. L’option `--url` de `arcades.py` accepte l’adresse locale de `scripts/fixtures/city-extinction.html` pour tester les portes de la Cité.

La commande `python3 scripts/bibleCite/courtAtlas.py --layers atriums.zip` exporte la salle sans vitrail et son vitrail transparent. Le verre de 45 × 45 pixels se place à (250, 32) dans la salle de 544 × 432 pixels. Le contrôle compare la recomposition au décor éclairé pour les 525 quartiers.

### Arcades · les commandes de l’étage

Les trois comptoirs du quartier ont ouvert un étage au-dessus du vitrail. À Nadir-9, le bureau de nuit relie les bornes de la passerelle, le marché et le quai. Dans The Aether Crown, des conduites de cuivre encadrent la salle des machines. Les réserves de The Crownless Sea donnent sur les mâts du port. Les noms figurant auprès des habitants correspondent aux trois lieux de chaque quartier.

1. Dans la rue, utilise **B** pour rejoindre le comptoir puis **B** pour entrer dans l’atrium. Termine l’événement local et réveille le vitrail. Sur la dalle marquée **H**, monte à l’étage. À distance, **H** guide tes pas jusqu’à cette dalle.
2. Repère le comptoir doré. Marche jusqu’à la rosace au sol puis parle au premier habitant avec **E**. La commande dépend du métier local et du tour de la rencontre. En changeant de sens de livraison, le client et le destinataire échangent leurs rôles.
3. Rends-toi à l’atelier et appuie sur **E** pour voir les trois pièces. Choisis avec **1**, **2** ou **3**. En cas d’oubli, **E** rappelle la demande. Une erreur laisse la commande en attente sans consommer de tour. Une fois la bonne pièce préparée, le paquet apparaît dans les mains du personnage.
4. Remets la pièce au destinataire avec **E**. La navette de la gare partira désormais sans attendre pendant cette tournée. Le billet reste nécessaire. Reviens à l’escalier bleu avec **H** et redescends. Tu peux aussi descendre au milieu d’une commande et la reprendre avant de quitter la tournée.
5. Termine la livraison de rue par la porte opposée pour conserver la boucle d’or du fanion et le record ◉. Dans l’atlas, les filtres *Étage* suivent les commandes restantes et celles déjà livrées, dans chaque sens. Le record mesure la tournée entière. Chaque sauvegarde garde les commandes de jeu permettant de vérifier le parcours.

**G** guide jusqu’à la prochaine action. Toucher un comptoir envoie le personnage sur la bonne dalle. **P** suspend la partie. Les commandes et indications existent en français et en anglais.

| Mesure | Couverture |
| --- | ---: |
| Établissements avec plan d’étage saisi à la main | 525/525 · 100 % |
| Plans d’étage distincts après conversion en collisions | 525/525 · 100 % |
| Dalles praticables de l’étage reliées à l’escalier | 56 044/56 044 · 100 % |
| Postes d’habitants accessibles | 1 575/1 575 · 100 % |
| Choix erronés refusés aux établis dans les deux sens | 2 100/2 100 · 100 % |
| Livraisons avec commande, vitrail, dorure, phare, panorama et réparation | 1 050/1 050 · 100 % · 360 à 465 tours sur 480 |
| Rez-de-chaussée dessinés individuellement | 48/525 · 9,14 % |
| Ensemble des deux niveaux dessinés individuellement | 573/1 050 · 54,57 % |

Chaque étage possède un plan de neuf travées décrit individuellement dans `mosaicGalleryPlans.js`. Les fenêtres et les ateliers partagent dix familles de métiers, trente pièces et quinze types de mobilier. Le nombre de postes compte les habitants présents dans les salles. Les silhouettes et les répliques sont réutilisées. Les 477 autres rez-de-chaussée restent composés à partir des données locales.

Vingt-quatre atriums supplémentaires possèdent un plan et un vitrail dessinés pour le Nexus. La balise des trois rampes répond aux hangars de Halo. Le dispensaire du dernier tram relie les réserves du quartier Resident Evil. Dans le quartier Naruto, les bains des coursiers reprennent le tracé du torrent. Ces lieux sont des créations du Nexus. Les anciens plans sont conservés pour relire les records existants. Un test reprend les 48 tournées enregistrées dans les deux sens avant les travaux. Les nouvelles livraisons doivent suivre le plan actuel.

[Essayer les Arcades de Neon Requiem](interieurs.html?world=Neon%20Requiem&arcades=1&lang=fr), puis utiliser **B**. Les records du guide restent dans la session d’essai. Pour les contrôles, exécuter `node --test scripts/mosaicArcades*.test.mjs scripts/mosaicGallery.test.mjs` puis `python3 scripts/bibleCite/arcades.py --gallery`. L’option `--url` accepte l’adresse locale de `scripts/fixtures/city-extinction.html` pour tester les portes de la Cité.

La commande `python3 scripts/bibleCite/courtAtlas.py --nexus-sheet nexus.png --gallery-sheet galeries.png --layers ateliers.zip` produit deux planches de six salles et quatre images par quartier. Le décor de l’atrium accueille le vitrail de 45 × 45 au point (250, 32). Les habitants se superposent à l’étage, les deux calques mesurant 544 × 432. L’index JSON indique les coordonnées du joueur et des habitants à chaque comptoir, les choix de l’atelier et la grille de circulation.

Les tournées vérifiées dans Chromium après réaménagement ont pris 391 tours dans le quartier Halo, 404 dans Resident Evil, 423 dans Naruto et 390 dans BioShock. Les deux trajets depuis les portes de la Cité, Halo sur ordinateur et Naruto sur petit écran, ont confirmé les objectifs du guide.

### Arcades · 525 rez-de-chaussée à explorer

**Les 477 derniers atriums ont désormais un plan fixe dessiné pour leur quartier.** Dans *Les cabines du déjà-vu*, franchis les passerelles mobiles pour rejoindre les trois rangées de cloisons. Dans *Le saut des corolles roses*, intercepte les lucioles entre les plantations et les bassins. Dans *Les sept jours du puits*, chaque goutte doit revenir à la margelle avant la suivante.

Depuis la rue des Arcades, utilise **B** pour rejoindre le comptoir puis **B** pour entrer. Le vitrail indique la dalle à rejoindre après les trois socles. **G** guide jusqu’à la prochaine action. Avec **E**, attrape une luciole, accorde un socle pendant son éclair doré ou transporte une goutte selon le quartier. Une passerelle s’ouvre trois tours sur six. Si elle est fermée, attends avec **T** ou contourne le bassin par les allées fixes.

Le vitrail allumé ouvre les trois sorties et l’escalier **H**. À l’étage, accepte la commande, choisis la pièce à l’établi avec **1**, **2** ou **3** et livre-la au destinataire. La navette part alors sans attente avec ton billet. Pour enregistrer tes exploits, termine la livraison dans la rue et sors par la porte opposée.

[Explorer les cabines du déjà-vu](interieurs.html?world=The%20Matrix&arcades=1&lang=fr) · [Explorer le saut des corolles roses](interieurs.html?world=Rayman&arcades=1&lang=fr) · [Explorer les sept jours du puits](interieurs.html?world=The%20Ring&arcades=2&lang=fr)

| Contrôle | Résultat |
| --- | ---: |
| Plans individuels des atriums | 48 → 525/525 · 100 % |
| Plans individuels des deux niveaux | 573 → 1 050/1 050 · 100 % |
| Tracés de circulation distincts au rez-de-chaussée, même en excluant les ponts | 525/525 · 100 % |
| Dalles permanentes accessibles en bas | 50 101/50 101 · 100 % |
| Cases de pont avec cycle vérifié | 2 075/2 075 · 100 % |
| Épreuves locales | 228 Envol · 198 Résonance · 99 Marée |
| Vitraux distincts | 525/525 · 100 % |
| Liaisons entre les trois comptoirs | 3 150/3 150 · 100 % |
| Tournées avec dorure, phare, vitrail, panorama et réparation | 1 050/1 050 · 323 à 428 tours |
| Mêmes tournées avec commande de l’étage | 1 050/1 050 · 355 à 461 tours sur 480 |
| Anciens parcours relus | 954 avec étage et 48 antérieurs à l’étage · 100 % des témoins |

Les quinze travées de chaque rez-de-chaussée fixent la position des socles, du vitrail, des bassins, des machines, des cloisons et des plantations. Le jeu partage une grille de 17 × 11 dalles et un ensemble commun de matériaux. Les plans reprennent les noms et repères des parcours du dépôt. Les 48 premiers vitraux ont été rejoints par [477 autres dessins individuels](#arcades--du-vitrail-à-la-ligne-dhorizon). Dans la rue, dix styles de devanture signalent les métiers des 1 575 comptoirs, des mâts à voiles de la chambre des marées aux colonnes lumineuses de la régie.

**Archive de création.** Décompresse l’archive complète et ouvre `VISITE.html`. Recherche un quartier et active les repères. Le curseur des tours montre les ponts disponibles. Les boutons de téléchargement donnent accès aux cinq PNG de chaque lieu, soit 2 625 images. Le vitrail est indépendant de la salle et les habitants de l’étage. Une planche de 648 × 168 px réunit les trois façades de chaque rue. L’index JSON contient les découpes, les repères et les grilles.

Pour reproduire les contrôles, exécuter `node --test scripts/mosaicArcades*.test.mjs scripts/mosaicGallery.test.mjs`, puis `python3 scripts/bibleCite/courtAtlas.py --district-sheet atriums.png --fronts facades.png --layers ateliers.zip`. Les épreuves Chromium ont aussi couvert quatre tournées dans le guide et deux depuis la Cité, sur ordinateur et mobile.

### Les rues après minuit

Les vingt quartiers des lettres et l’Atrium des Ancres accueillent les [tournées de Lise](README.md#les-fenêtres-de-minuit). Après une victoire dans une voie du Revers, le bouton du quartier et le journal permettent de partir sur les toits. La veille ajoute deux réverbères au point d’arrivée. L’envol attire des hirondelles de papier qui suivent tes déplacements. Le réglage de mouvement réduit stabilise la lumière et le vol des oiseaux.

### Arcades · du vitrail à la ligne d’horizon

Depuis la rue du quartier, regarde les bâtiments au-dessus des comptoirs. Le même motif revient sur leurs socles, sur les devantures, puis sur la grande verrière de l’atrium. Dans *Les cabines du déjà-vu*, deux cabines dessinent une porte à double battant. Dans *Écho des chaînes de fret*, deux maillons rappellent les palans du quai. *Les sept jours du puits* se reconnaît au toit qui abrite la margelle. Les noms des 525 vitraux figurent dans la visionneuse des calques.

**Retrouver le motif en jeu.** Depuis la rue, utilise **B** pour rejoindre le comptoir puis pour entrer. Après les trois socles, rejoins le dessin lumineux au sol avec **G**. La dalle de ce motif sert aussi d’escalier **H** vers l’étage une fois le vitrail réveillé.

[Les cabines du déjà-vu](interieurs.html?world=The%20Matrix&arcades=1&lang=fr) · [Écho des chaînes de fret](interieurs.html?world=Alien&arcades=2&lang=fr) · [Les sept jours du puits](interieurs.html?world=The%20Ring&arcades=1&lang=fr)

| Contrôle | Couverture |
| --- | ---: |
| Vitraux entièrement dessinés par quartier | 48 → 525/525 · 100 % |
| Dessins de neuf rangées distincts, sans tenir compte de la couleur | 525/525 · 100 % |
| Nouveaux motifs différant d’au moins trois carreaux de toute autre composition | 477/477 · 100 % |
| Quartiers avec trois bâtiments choisis pour le panorama | 525/525 · 100 % |
| Repères architecturaux placés | 1 575/1 575 · 100 % |
| Tournées avec dorure, phare, vitrail, panorama, réparation et commande | 1 050/1 050 · 355 à 461 tours sur 480 |

Les 477 nouvelles silhouettes sont des dessins originaux sur neuf cases de côté. Chaque quartier possède son propre motif, avec des sujets proches lorsque les lieux se ressemblent. Les trois bâtiments de chaque rue proviennent de dix-huit types architecturaux. Leurs 417 combinaisons utilisent les couleurs, la hauteur des toits et le ciel du quartier. Ces bâtiments servent de repères visuels dans la bande panoramique. Les accès jouables restent ceux des comptoirs.

**Archive de création.** Décompresse l’archive complète puis ouvre `VISITE.html`. La recherche reconnaît aussi le nom du vitrail. L’onglet *Panorama* donne le nom des trois bâtiments d’ouest en est. Le fichier `panorama.png` mesure 432 × 144 px. Le vitrail de 45 × 45 px se pose à (250, 32) sur le calque de salle. Avec l’étage, les habitants et les façades, cela donne six PNG par quartier, soit 3 150 images. Le fichier `index.json` détaille les neuf rangées du vitrail, les coordonnées des bâtiments et les grilles jouables.

Pour reproduire les contrôles, exécuter `node --test scripts/mosaicArcades*.test.mjs scripts/mosaicGallery.test.mjs`, puis `python3 scripts/bibleCite/courtAtlas.py --district-sheet atriums.png --fronts facades.png --panoramas panoramas.png --layers ateliers.zip`. Les essais Chromium ont couvert quatre tournées dans le guide et deux depuis la Cité, sur ordinateur et mobile.

Les vingt quartiers du courrier et l’Atrium accueillent aussi [la veillée des réponses](README.md#la-veillée-des-réponses). Les fanions indiquent la réponse épinglée depuis le carnet de Lise.

## Les venelles et la navette

### Une nuit à l’Échelle des sondes

[Essaie la traversée de Thalassa](interieurs.html?world=Thalassa%20Mn%C3%A9mique&arcades=1&venelles=1) ou rejoins le quartier dans la Cité et ouvre les **Arcades**. Choisis **Venelle**. L’indication dorée donne le prochain geste. Tu peux te déplacer avec les flèches, avec ZQSD ou en touchant une dalle. **M** rapproche la vue. **G** lance ou interrompt la marche vers la prochaine action. Arrivé devant une porte, appuie sur **E**.

1. **Maison A.** Écoute les trois cloches. À Thalassa, sonne la troisième, puis la première, puis la deuxième. Une fausse note fait reprendre la séquence. Les autres stations peuvent suivre un autre ordre.
2. **Maison B.** Passe derrière la caisse et pousse-la sur la dalle turquoise. Le guide indique où te mettre. Il te laisse pousser en avançant ou avec **E**. Une caisse coincée revient sur son repère avec **X**. Pour revenir dans la rue, utilise **B**.
3. **Maison C.** Présente les deux preuves au conseil. **1** relève le ponton des noms. **2** rend les voix aux sondes. Recommence le service pour obtenir l’autre vote. Les deux ouvrages et les lanternes restent dans le quartier.

**V** ramène aux Arcades et garde la visite en cours. **R** reprend le service depuis son départ. Le budget de 480 actions laisse le temps d’observer les maisons. La boussole de la Cité permet de retrouver une visite interrompue. Le guide utilise son propre carnet sur l’appareil.

### Les trois balises

Après les deux votes, sors dans la rue puis appuie sur **H**. Suis la description, déplace la lunette avec les flèches puis confirme avec **E**. Sur un écran tactile, touche directement le détail recherché. **M** active la loupe ×3 et **G** donne un indice. Chaque relevé révèle une note du quartier. Les trois ensemble ouvrent l’export du panorama. **B** te ramène sur le quai.

Le [carnet des belvédères](belvederes.html?world=Thalassa%20Mn%C3%A9mique) ouvre aussi les vues indépendamment des votes. Les 24 panoramas des mondes originaux racontent un événement autour d’un monument. Dans les 501 autres quartiers, les indices renvoient à trois toitures construites à partir des maisons du quartier. Les décors de fond et les trois repères restent alignés quand on passe du carnet à la rue.

### Le dernier départ

Appuie sur **T** dans la rue restaurée. Trois voyageurs doivent traverser et la navette ne compte que deux places. Les deux ponts se franchissent en sens opposés. Les flèches du plan montrent la direction autorisée.

| Commande | Geste |
| --- | --- |
| 1 à 6 ou arrêt sur le plan | Embarquer ou déposer la personne indiquée. La distance s’ajoute à chaque choix. |
| G | Obtenir une suggestion pour le prochain arrêt à partir de la tournée actuelle. |
| X ou R | Retirer le dernier arrêt ou effacer tout l’itinéraire. |
| E | Lancer la navette quand les six arrêts sont inscrits, puis abréger le trajet si besoin. |
| P | Mettre en pause. |
| L | Charger son meilleur parcours. |
| B | Regagner la venelle. |

Le classement se fait en dalles, retour au dépôt inclus. Il existe 54 ordres autorisés par quartier. Le record de chaque ligne est conservé après vérification de toute la tournée. Les trajets optimaux vont de 78 à 110 dalles sur les plans actuels. Cherche les lignes ouvertes, les trajets à raccourcir et les records atteints dans la boussole de la Cité. Après un premier trajet, la navette suit le meilleur parcours dans la rue.

### Fabriquer un décor indépendant

Dans **Calques et plan**, conserve le plan JSON comme référence pour les seuils, les repères et les deux états des ouvrages. Une vue complète occupe 1 200 × 792 px. La dalle de rue mesure 52 × 26 px, celle d’une salle 92 × 46 px. Le centre de la dalle (11, 11) tombe à (600, 448). Les deux axes obliques montent vers les bords lointains. Garde ce point fixe dans toutes les variantes. Le masque de passage doit laisser voir le joueur derrière la façade.

| Élément | Consigne de dessin et référence |
| --- | --- |
| Quai de Thalassa | Prendre [la rue restaurée](captures/sondes.png) comme référence. Tailler les dalles bleu pétrole en larges losanges humides. Sertir les arêtes proches d’un filet de cuivre, laisser une encoche claire dans les écluses et dégager le chenal entre les deux ponts. Détacher les deux voiliers, le treuil et le filet des maçonneries. Séparer reflets et fenêtres du dessin de jour. |
| Maison A | Aligner le seuil sur la case du fichier. Garder la silhouette haute, les trois sondeurs et leurs anneaux métalliques sur des couches séparées. Faire correspondre l’emblème du toit au vitrail de la maison. Exclure les lettres, les pastilles et les indicateurs de mission. |
| Belvédère | Utiliser le [cadre de la lunette](captures/reperage.png) et une projection frontale de 864 × 288 px. Séparer ciel, lointain, monument, quai et reflet. Réserver la position et le rayon des trois observations jusque dans la version à double définition. |
| Navette | Reprendre [les berges et les arrêts](captures/dernier-depart.png). Sur une cellule de 152 × 144 px, ancrer le véhicule à (76, 104). Décliner les directions droite, bas, gauche et haut. Détacher coque, occupants et toit. Distinguer les passagers par leurs accessoires et leur emplacement. |

Les fiches de quartier restent la référence pour le nom des habitations, la palette et les motifs. 525 venelles ont un tracé, un ordre de cloches, un titre et un incident écrits individuellement en accord avec les deux décisions locales. Les 24 premières ont cinq sections de berge. Les 501 suivantes en ont sept. La palette, les trois commerces, les vitraux et les familles de toits sont ceux du quartier.

**Retrouver une visite en cours.** Une venelle dont les portes ont été déplacées conserve son ancien tracé si tu as mis de côté une livraison, déjà voté ou ouvert le service de navette. Tes pas sont rejoués sur la bonne carte et le nombre de dalles de ton meilleur trajet reste le même. Les nouvelles visites dans les quartiers intacts utilisent le dernier plan. Dans la Bible, les fichiers de dessin présentent toujours ce nouveau plan. Les deux bords du canal se rejoignent dans les 1 928 coudes du parcours. Là où deux cases d’eau ne se touchent que par un coin, 48 grilles dans 44 quartiers matérialisent l’écoulement. Ces grilles ne remplacent aucun pont et ne s’empruntent pas à pied.

Le décompte des plans jouables ne mesure pas une ressemblance visuelle exacte.

## La grande traverse

[Échelle des sondes](promenades.html?traverse=1&world=Thalassa%20Mn%C3%A9mique&driver=neris_vale&suit=cross) · [Contretemps des bureaux](promenades.html?traverse=1&world=Ado) · [Dernier bus pour la Tamise](promenades.html?traverse=1&world=28%20Days%20Later)

Le conseil a rouvert la rue. Les trois passagers de la navette attendent chacun un pli. Depuis la venelle, appuie sur **C** après les deux votes. Le parcours du carnet s’ouvre directement avec **Grande traverse**. La première commande de déplacement lance le chronomètre. Le temps de lecture au départ est libre.

| Geste | Effet |
| --- | --- |
| ← →, Q/D, A/D, croix ou stick | Courir. Les rampes ralentissent la montée et accélèrent la descente. |
| Espace, ↑, Z, W, E ou bouton principal | Sauter. Traverse le balcon par le bas et retombe dessus. |
| Toucher | Garde un doigt sur la direction et saute avec l’autre. |
| F | Activer la visée ou revenir au saut manuel. La visée dessine la trajectoire prévue. À l’étoile, appuie et maintiens ta direction. |
| Y | Changer de sens. Trois autres plis et un second record t’attendent. Le changement de sens relance le départ. |
| G | Suivre la course de démonstration au ralenti. Elle ne modifie aucun record. |
| R, P, B | Recommencer, suspendre, revenir à la rue ou au carnet des hauts chemins. |

Sur deux balcons voisins, la visée peut mémoriser ton appui jusqu’à un dixième de seconde avant le saut. S’arrêter, se retourner, suspendre ou couper la visée annule cette anticipation. Ton fantôme reproduit l’instant du saut réel.

En passant près du centre d’un balcon numéroté, tu prends le pli. Pose les pieds sur la bande claire au premier contact pour obtenir une étoile et un élan de trois quarts de seconde. Un pli oublié se récupère en faisant demi-tour. Avec les trois plis, rejoins la navette au sol avant 90 secondes. Elle attend à droite à l’aller, à gauche au retour. Enchaîne deux balcons voisins pour gagner de la hauteur. La caméra suit le coursier au-dessus des toits. Chaque sens conserve ton meilleur chrono et son fantôme. La boussole montre les retours à courir, les allers-retours terminés et les six étoiles obtenues sur les deux meilleurs temps.

### Du récit à la chaussée

À Westminster, l’affiche entendue sur le pont revient dans les mains de la colleuse et les trois adresses retrouvent une lumière au retour des hauteurs. À Ado, l’intérimaire passe sa fiche à l’envers et le dernier signe vient de la fenêtre dorée. La navette et les hauteurs se jouent dans l’ordre que tu veux.

Les 525 rues couvrent les 24 univers originaux et 501 autres quartiers. Leur tracé latéral se compose de neuf secteurs choisis à la main, avec 26 familles de façades. Un exemple par famille peut apparaître dans plusieurs rues. Cette mesure est distincte du dessin des plans en losanges. Les seuils, les sonneries, les chemins en hauteur et les arrêts des sauvegardes antérieures restent à leur place.

Sur le [retour de la liaison des hangars](promenades.html?world=Halo&traverse=1&west=1), les deux quais encadrent une crête à cinq niveaux. Depuis le phare, remonte vers les ruines, passe sous le mât et saute vers le hangar. La navette rejoint la grève tout en bas.

### Dessiner les calques

Sous la rue, ouvre **Plan des neuf secteurs et consignes de dessin**. Chaque chiffre sur la vue d’ensemble indique l’ordre des plis dans le sens de sa flèche. Touche le dessin ou choisis un secteur avec les boutons. Les touches gauche et droite passent d’un bouton à l’autre. Le changement de secteur laisse le coursier à sa place. **Redémarrer** ouvre la tournée opposée en gardant la même fiche.

**Façade** et **Sol** montrent les deux pièces sur un damier de transparence. Exporte chaque PNG à 432 × 540 px. Pour réassembler la rue, pose les neuf pièces bord à bord, sans redimensionnement. Le point (216, y) de chaque tuile doit coïncider avec (at, y) sur le plan général. Les consignes TXT reprennent la scène, le dessin de référence, les couleurs du lieu, les pentes et la position des balcons. Reprends le vitrail du quartier sur les trois enseignes actives. Les deux fins de l’histoire se déplient séparément.

Essaie [la lisière et le terrain d’exercice](promenades.html?world=Naruto&traverse=1), puis [les conduites de la ville de pluie](promenades.html?world=Naruto%20Shippuden&traverse=1&west=1). Les deux itinéraires proposent une interprétation graphique originale autour des lieux indiqués dans leurs fiches.

Choisis le sens de la tournée avant d’ouvrir **Rues et calques**. Enregistre le plan JSON et les quatre images. Le retour déplace les vitraux et les bandes claires sur les trois autres balcons. Les coordonnées restent mesurées depuis la gauche. Chaque secteur fait 432 px. La position horizontale est donnée par `at` et la chaussée par `y`. Place le balcon à `rail`, sur la largeur indiquée par deux fois `half`. Les valeurs 1, 2 et 4 repèrent les cachets de la tournée. Laisse la bande claire de 64 px lisible, sans affiche devant le marcheur.

| Calque | Consigne |
| --- | --- |
| Panorama | 1 620 × 540 px. Dans la fenêtre de 960 × 540, faire défiler le lointain de 660 px pour une marche de 2 928 px au premier plan. |
| Façades | 3 888 × 540 px transparents. Reprendre [les balcons du phare](captures/traversee-de-jour.png), leurs détails de cuivre et le vitrail du quartier. Garder les ouvertures de la galerie transparentes. |
| Sol et balcons | 3 888 × 540 px transparents. Réserver 240 px de palier et 192 px de rampe par secteur. Fixer les appuis sous les poutres. |
| Navette | 166 × 154 px, point d’ancrage à (83, 111). Garder les deux voyageurs visibles dans les ouvertures. |

## Les hauts chemins

La marée s’est retirée. Du seuil des venelles, tu vois le cuivre des écluses et, plus haut, le verre où les plongeurs ont déposé leurs noms. Sur [les degrés du sel](promenades.html?world=Thalassa%20Mn%C3%A9mique), le chemin le plus court commence par le Moteur de marée, avec la lanterne turquoise. Les trois autres feux sont répartis sur les terrasses du corail, du sas et du registre.

En jeu, termine les deux chantiers de la venelle puis, dehors, appuie sur **J**. Le [carnet autonome](promenades.html) ouvre directement les 525 promenades et conserve les progrès dans le navigateur, séparément de la partie. Le nom de la promenade, les repères et les consignes existent en français et en anglais. Certains noms de lieu conservent leur nom d’origine dans les deux langues.

| Geste | Effet |
| --- | --- |
| Flèches, ZQSD ou WASD | Marcher d’une case. Les quatre directions suivent le damier en losanges. Maintenir une direction tactile fait avancer en continu. |
| Dalle, repère, numéro 1 à 4 | Rejoindre la case choisie sans toucher aux interrupteurs. |
| E sur la maison ou sur ⇄ | Alterner entre turquoise ◆ et ambre ■. La dernière action à la maison valide la promenade quand tous les feux brillent. |
| E au pied d’un repère | Allumer le feu avec la couleur indiquée. Les passerelles de ce feu acceptent alors les deux couleurs. |
| G | Suivre la première partie d’un plus court chemin depuis ta position. Les actions sur place restent manuelles. Un second appui arrête la marche. |
| M, P | Changer de cadrage ou suspendre la partie. |
| X, R | Défaire une action ou repartir de la maison. Le meilleur trajet reste inscrit. |
| B, V dans les Arcades | Retrouver la venelle ou quitter la rue en gardant la marche en cours. |

L’étoile indique le coût minimal, en comptant les pas et les actions. Une marche peut atteindre 720 actions. Les itinéraires optimaux prennent de 93 à 141 actions. Le jeu vérifie la suite de commandes à la reprise. La boussole regroupe les hauts chemins prêts, ceux à reprendre, ceux dont le score peut être amélioré et les retours avec étoile. Les feux ouverts au cours d’une tentative restent ouverts à la reprise de cette tentative. Repartir ferme les passerelles pour la nouvelle traversée.

### Du circuit à la promenade

[Voir le jour sur les degrés du sel](captures/degres-du-sel.png) · [Le même quartier à la nuit tombée](captures/veille-du-sel.png) · [Les quatre minuits](promenades.html?world=Aevum%20Fracture)

Chaque plan reprend les virages de son circuit sur une grille de 45 × 33. Pour que le marcheur puisse contourner les socles, la promenade écarte les pièces que le pilote voit dans le même axe. Les 24 univers originaux ont une implantation, une altitude, des couleurs de feu et un dénouement écrits pour chaque lieu. Dans les 501 autres quartiers, le plan conserve les positions et les feux issus de la fiche du circuit. La hauteur de chaque repère a été choisie en lisant les lieux et le dénouement du trajet. Les treuils dominent les quais, les vannes descendent vers les berges et les antennes servent de points de mire. Le dessinateur dispose de six hauteurs de socle et le marcheur monte ou descend un degré à la fois.

Dans `mosaicRidgeStories.js`, lis chaque repère dans l’ordre du carnet de course. Les quatre premiers champs indiquent la colonne, la rangée, l’altitude et la couleur. Le dernier précise l’installation locale. On trouve l’antenne (a), le treuil (g), la vanne (v), le foyer (h), la presse (p), la roue (r), le carillon (b), le miroir (m), la frondaison (f) et le registre (l).

Sur les 501 plans révisés, 1 258 socles et 145 657 cases praticables changent d’altitude. Les 525 itinéraires optimaux antérieurs restent valides, soit 54 940 actions rejouées. Sur les 459 464 paires de cases voisines, 115 321 comportent une marche. Le dénivelé cumulé à la montée sur une boucle optimale va de 7 à 22 degrés.

Tous les quartiers ont leur propre profil de hauteur. La promenade représente un itinéraire original dans la Cité-Mosaïque. La comparaison avec des décors extérieurs au projet reste à faire.

| Contrôle | Résultat |
| --- | ---: |
| Plans distincts, accessibles avec toutes les barrières fermées | 525/525 · 100 % |
| Repères reliés à la boucle et utilisables avec la bonne lanterne | 1 588/1 588 · 100 % |
| Passerelles vérifiées avant et après l’allumage | 2 985/2 985 · 100 % |
| Quartiers où reprise, meilleur trajet, navette et carnet d’observation coexistent | 525/525 · 100 % |

### Préparer les calques du quartier

Dans **Plans et calques**, enregistre le plan JSON et la vue d’ensemble en 2 512 × 1 648. Sépare ensuite le panorama, les dalles, les abords, les monuments et les balises. La vue complète ajoute les socles, les ombres, les reflets d’eau et la profondeur des objets. Les cinq études isolées servent de référence pour le dessin.

Pour créer un nouveau décor de Thalassa, cadre en projection isométrique sur le centre de dalle fourni par `pixel`. Laisse un losange de 64 × 32 par case libre et dix pixels entre deux niveaux. Sur le socle nord-ouest, dessine le corail en tiges de verre qui s’épaississent aux ramifications. Garde des bords couleur d’écume et des creux indigo. Tourne les deux piliers du sas vers l’escalier. Place l’axe du moteur dans le fût en laiton et réserve une ouverture entre les deux plaques du registre. Isole la couronne lumineuse de la maçonnerie. Les chiffres, le guidage au sol et le marcheur sont ajoutés en jeu. Utilise [la planche du circuit](pilotage.html?world=Thalassa%20Mn%C3%A9mique#architecture) pour les huit angles et l’albédo. Conserve les repères de la feuille JSON si tu redessines une façade.
