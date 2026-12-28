# Les mains des Passeurs

[Dossier de cadrage](gantelets.json) · [24 insignes en PNG](insignes.zip) · [Réglages du FPS](../TERRAINS.md#gantelets-en-volume)

Dans **Extinction**, choisis la tenue Nexus ou Crossover de l’un des 81 Passeurs originaux. Active **Système → Affichage et interface → Qualité graphique → Gantelets en volume**. Pendant que tu joues, la garde reconnaissable à sa découpe rappelle ta spécialité, le médaillon indique ton atelier et l’insigne garde la mémoire de ton monde d’origine. Un autre instrument apparaît avec chaque arme temporaire.

Sur les six planches, les deux tenues d’un porteur occupent la même case à la même heure. Les vues montrent les poses de l’atelier, y compris les poses de recharge pour les spécialistes du contact. En jeu, seules les animations correspondant à la ressource et à l’action réelle sont déclenchées.

## Atelier hors ligne

[Ouvrir l’atelier de Neris au crépuscule](../gantelets.html?driver=neris_vale&mode=fps&phase=reload&frame=3&suit=cross&sky=dusk&rig=12-04-3&aa=0) · [Pose et dix cartes](neris-gantelet.zip) · [Animation sur huit calques](neris-gestes.zip) · [Planche des 40 poses](neris-gestes.png)

Télécharge `gantelets.html` et ouvre-le dans le navigateur. Cherche un Passeur par son nom ou par son monde. Choisis sa tenue et sa tête d’action. Pendant la recharge, les images du milieu de la rangée montrent la deuxième main. Passe de **Vue FPS** à **Établi** pour voir la pièce en entier. **Insigne** cadre uniquement la broche. Glisse sur le modèle ou utilise les flèches. Avec le focus sur la vue, **Espace** anime les huit images du geste choisi.

**Pièces et couleurs** reprend les trois numéros de l’atelier de couture. Le lien vers la pose conserve aussi les deux teintes, la lumière, l’angle, le cadrage, le geste, le calque et les réglages graphiques. Le lien **Tenue** ouvre le patron FPS sur la même case. Si les deux teintes sont libres, elles apparaissent dans la palette **Gantelet**. **Gantelet 3D** ramène cette pose et ces couleurs à l’atelier. Les retouches locales ne modifient aucune sauvegarde du jeu. Les têtes affichées pour étude sont signalées quand le porteur ne possède pas cette action.

| Bouton | Résultat |
| --- | --- |
| Image affichée | PNG transparent du calque ou de la carte. Quatre tailles de 320 × 280 à 1 280 × 1 120. |
| Huit angles | Établi ou insigne. Deux lignes de quatre vues par pas de 45°, cases de 320 × 280 ou 640 × 560. |
| Quarante poses | Huit images par geste dans l’ordre repos, action, récupération, recharge et vide. Cases de 320 × 280. |
| Calques et cartes | 23 fichiers pour la pose, dont dix vues de matière et de lumière, huit calques, le modèle et ses deux textures. |
| Calques animés | 14 fichiers. Les huit planches superposées à la même origine recomposent la neuvième. Une pièce masquée laisse sa case vide. |
| Modèle 3D | Gantelet articulé ou insigne isolé dans les couleurs choisies. La pose courante est la pose par défaut. |
| Télécharger le lot | Modèles de série des neuf porteurs du lot ou les 24 insignes. Les retouches de l’atelier restent dans les exports individuels. |

Les neuf cartes qui accompagnent l’image éclairée donnent l’albédo, les normales, la profondeur, l’occlusion, les ombres, la rugosité, le caractère métallique, l’émission et la transmission. Elles suivent la caméra. Le GLB embarque séparément les deux textures répétables de la surface. Les zones de la manche qui sortent par le bas de la vue FPS restent visibles sur l’établi.

L’exemple téléchargeable emploie la tenue Crossover de Neris, le montage `12-04-3`, la tête de faisceau et la case 04 de la recharge. Les planches de 2 560 × 1 400 contiennent toutes les cases.

![Les 40 poses du gantelet de Neris](neris-gestes.png)

Pour reconstruire la page seule, lance `node scripts/bibleCite/gloveBook.mjs`. L’option `--check` compare le résultat au fichier livré. Le contrôle navigateur s’exécute séparément avec `python3 scripts/bibleCite/checkGloves.py --out captures-gantelets`.

## Modèles en volume

Les neuf lots contiennent les deux gantelets de chaque Passeur. Le lot des insignes permet de monter les broches séparément. Chaque ZIP inclut son index et les cartes de normales et de matière également embarquées dans les modèles.

| Télécharger | Porteurs | GLB | Poids |
| --- | --- | --- | --- |
| [Lot insignes](gantelets-insignes.zip) | Un insigne par monde | 24 | 2,64 Mo |
| [Lot 1](gantelets-1.zip) | Ancre → Quillon Rusk | 18 | 4,46 Mo |
| [Lot 2](gantelets-2.zip) | Nadir Kest → Bramm Treize | 18 | 4,49 Mo |
| [Lot 3](gantelets-3.zip) | Eira Solenne → Merek Flint | 18 | 4,29 Mo |
| [Lot 4](gantelets-4.zip) | Seraphine Meridius → AURA-7 | 18 | 4,48 Mo |
| [Lot 5](gantelets-5.zip) | Nefra de la Balance → Doros Main-de-Bronze | 18 | 4,36 Mo |
| [Lot 6](gantelets-6.zip) | Eira Hrafnsdóttir → Daichi Kurogane | 18 | 4,23 Mo |
| [Lot 7](gantelets-7.zip) | Lin Yue → Brann Crow | 18 | 4,28 Mo |
| [Lot 8](gantelets-8.zip) | Lyra Hexwind → Ixo-9 | 18 | 4,34 Mo |
| [Lot 9](gantelets-9.zip) | Dr Mara Ell → Safiya Nadir | 18 | 4,30 Mo |

Les 22 pièces sont en mètres, avec +Y vers le haut et −Z vers l’avant. Le point d’origine du gantelet est le poignet droit. Les insignes isolés ont leur propre point d’attache. Chaque objet conserve le nom de sa pièce et son calque de dessin. Les coordonnées de palette et les trois réglages de la tenue figurent dans les métadonnées.

Les clips `idle`, `attack`, `recovery`, `reload` et `empty` reprennent les huit poses du jeu et une clé de fin. Leurs durées de présentation sont indépendantes des délais d’Extinction. Le réglage des voyants utilise `KHR_animation_pointer`. Les lecteurs qui ignorent cette extension gardent les teintes de départ. Le reflet, le halo et la diffusion dans les matières dépendent du logiciel d’affichage.

### Vérifier l’import dans Blender

Les voyants à couleur variable gardent leurs valeurs de métal et de rugosité, avec une surface de lentille lisse. Les normales et l’occlusion restent texturées. Cette séparation permet à Blender 4.3 de lire les changements de couleur sans perdre les cinq gestes.

Pour tester les ZIP publiés sur une nouvelle instance de Blender, lance depuis la racine du dépôt `blender --background --factory-startup --disable-autoexec --python-exit-code 1 --python scripts/bibleCite/checkGlbInBlender.py`. Ce contrôle charge chaque scène, compare ses triangles au fichier source et vérifie les textures et la présence de chaque animation. Il comprend les carrosseries, les insignes et les exemples du phare et de la ronde.

Pour recréer les dix archives hors ligne depuis le dépôt, exécute `node scripts/bibleCite/gloveCrates.mjs ./exports`. Ajoute un numéro de 1 à 9 ou `insignes` pour un seul lot. Les fichiers de la commande sont stockés sans compression ZIP. Les archives jointes ici utilisent la compression Deflate.

## Les vingt-quatre insignes

![Vingt-quatre emblèmes de manche](insignes.png)

Lis de gauche à droite, puis de haut en bas. Le [ZIP](insignes.zip) fournit une vue de jour par monde en 320 × 280 px, avec un fond transparent et une attache au point (160, 140).

| Case | Monde | Insigne | Porteur des couleurs |
| --- | --- | --- | --- |
| 1 | Nexus de Convergence | Ancre suturée | Ancre |
| 2 | Thalassa Mnémique | Nautile de mémoire | Neris Vale |
| 3 | Méridien Creux | Sablier des arriérés | Kael Venn |
| 4 | Viridienne Ultime | Graine en orbite | Eira Solenne |
| 5 | Neon Requiem | Clef de Ghostline | Nyra Vale |
| 6 | The Aether Crown | Dirigeable corsaire | Elara Voss |
| 7 | Meridian Clockwork | Échappement des heures libres | Seraphine Meridius |
| 8 | Iron Tempest | Hélice de reconnaissance | Mara Veylan |
| 9 | Helios 56 | Atome de Tomorrowville | Dr Celeste Ray |
| 10 | Kemet: The Devoured Sun | Scarabée de la barque solaire | Nefra de la Balance |
| 11 | Imperium Aeternum | Flamme du forum | Aurelia Marcellina |
| 12 | Aegea: War of the Moirai | Métier aux trois destins | Thaleia de Naxos |
| 13 | Nine Realms: Last Twilight | Pierre du dernier pont | Eira Hrafnsdóttir |
| 14 | Tawantinsuyu: The Split Sun | Khipu de la route haute | Killa Mayu |
| 15 | Yomi no Kage | Porte aux noms rendus | Rei Kagetsu |
| 16 | Mandate of Nine Heavens | Décret corrigé | Lin Yue |
| 17 | Mythos Primordia | Carte des premières étoiles | Astra Vey |
| 18 | The Crownless Sea | Brick des sans-couronne | Capitaine Ysara Flint |
| 19 | Aetherion: Seven Laws of Magic | Codex des sept lois | Lyra Hexwind |
| 20 | Infernum: Nine Pits | Maillon de l’amnistie | Mercy Ash |
| 21 | Ilyr Concordat | Conclave des cinq peuples | Seyra Tal |
| 22 | The Drowned Testament | Feu de Greywake | Dr Mara Ell |
| 23 | Valedor: The Shattered Crown | Couronne aux sept serments | Aelwen Starbough |
| 24 | Aevum Fracture | Quatre midis de Lume | Élise Varenne |

## Planche 1 · de Ancre à Merek Flint

### Nexus

![Gantelets Nexus, série 1](gantelets-1-nexus.png)

### Crossover

![Gantelets Crossover, série 1](gantelets-1-croises.png)

| Ligne et colonne | Porteur | Garde | Atelier Crossover |
| --- | --- | --- | --- |
| 1 · 1 | Ancre | Ancre à deux pattes | Méridien Creux |
| 1 · 2 | Mirelle Suture | Suture du Voile | Aegea: War of the Moirai |
| 1 · 3 | Bastion Korr | Rempart de l’Atrium | Valedor: The Shattered Crown |
| 1 · 4 | Nova Vey | Ping de Trame | Helios 56 |
| 1 · 5 | Marrow Kade | Sceau tranché | Iron Tempest |
| 1 · 6 | Sable Orison | Balise d’Orison | Viridienne Ultime |
| 1 · 7 | Loom Ivara | Ligne de vie | Yomi no Kage |
| 1 · 8 | Tessera Vale | Deux éclats contradictoires | Ilyr Concordat |
| 1 · 9 | Quillon Rusk | Contre-registre | Aevum Fracture |
| 2 · 1 | Nadir Kest | Couloir de la Ligne sûre | Mythos Primordia |
| 2 · 2 | Elyra Null | Glyphe de refus | Yomi no Kage |
| 2 · 3 | Oryn Xile | Garde de la Route X | Valedor: The Shattered Crown |
| 2 · 4 | Neris Vale | Pavillon du sonar mnémique | Imperium Aeternum |
| 2 · 5 | Oryn Pell | Étrave de pression | Valedor: The Shattered Crown |
| 2 · 6 | Sio Lume | Écho découpé | Mandate of Nine Heavens |
| 2 · 7 | Kael Venn | Revers de minute | Mythos Primordia |
| 2 · 8 | Ysolde Quarz | Œil du fil chronal | Aegea: War of the Moirai |
| 2 · 9 | Bramm Treize | Bouclier des arriérés | The Aether Crown |
| 3 · 1 | Eira Solenne | Corolle de photosphère | Tawantinsuyu: The Split Sun |
| 3 · 2 | Cael Rhizome | Biseau de greffe | Tawantinsuyu: The Split Sun |
| 3 · 3 | Mousse-Nœud | Spores en symbiose | Tawantinsuyu: The Split Sun |
| 3 · 4 | Nyra Vale | Clef de mémoire Ghostline | Imperium Aeternum |
| 3 · 5 | Jax Rook | Carbone de récupération | Valedor: The Shattered Crown |
| 3 · 6 | Imani Quell | Nacelle des implants | Aevum Fracture |
| 3 · 7 | Elara Voss | Voile des quartiers bas | Viridienne Ultime |
| 3 · 8 | Bram Quill | Clef de l’automate libre | Iron Tempest |
| 3 · 9 | Merek Flint | Piston de la grande chaudière | Valedor: The Shattered Crown |

## Planche 2 · de Seraphine Meridius à Daichi Kurogane

### Nexus

![Gantelets Nexus, série 2](gantelets-2-nexus.png)

### Crossover

![Gantelets Crossover, série 2](gantelets-2-croises.png)

| Ligne et colonne | Porteur | Garde | Atelier Crossover |
| --- | --- | --- | --- |
| 1 · 1 | Seraphine Meridius | Échappement des minutes libres | Imperium Aeternum |
| 1 · 2 | Lio Ferrante | Dent de réglage | Imperium Aeternum |
| 1 · 3 | Frère Ors | Battant des heures perdues | Aegea: War of the Moirai |
| 1 · 4 | Mara Veylan | Antenne de l’ordre zéro | Tawantinsuyu: The Split Sun |
| 1 · 5 | Anton Rook | Traverse du train blindé | Valedor: The Shattered Crown |
| 1 · 6 | Ilya Cross | Hélice de nuit | The Crownless Sea |
| 1 · 7 | Dr Celeste Ray | Couronne gamma | Neon Requiem |
| 1 · 8 | Nova Bell | Comète de Tomorrowville | Kemet: The Devoured Sun |
| 1 · 9 | AURA-7 | Dôme de sauvegarde | Imperium Aeternum |
| 2 · 1 | Nefra de la Balance | Balance des deux vérités | Thalassa Mnémique |
| 2 · 2 | Khepri-Sen | Élytres du scarabée d’aube | The Aether Crown |
| 2 · 3 | Taset la Lionne | Crinière du midi | Tawantinsuyu: The Split Sun |
| 2 · 4 | Aurelia Marcellina | Flamme civique | Valedor: The Shattered Crown |
| 2 · 5 | Cassian Varro | Ligne sans empereur | Iron Tempest |
| 2 · 6 | Numa Corvinus | Penne des deux horizons | Kemet: The Devoured Sun |
| 2 · 7 | Thaleia de Naxos | Fil du retour | Tawantinsuyu: The Split Sun |
| 2 · 8 | Melantho l’Inachevée | Quatrième choix | Imperium Aeternum |
| 2 · 9 | Doros Main-de-Bronze | Matrice des cent boucliers | Imperium Aeternum |
| 3 · 1 | Eira Hrafnsdóttir | Pont de Midgard | Imperium Aeternum |
| 3 · 2 | Sten Ulfsson | Crocs du pisteur | Aegea: War of the Moirai |
| 3 · 3 | Yrsa Lieuse-de-Runes | Issue entre les racines | Tawantinsuyu: The Split Sun |
| 3 · 4 | Killa Mayu | Relais de la route haute | Yomi no Kage |
| 3 · 5 | Rumi Illa | Pierres sans mortier | Iron Tempest |
| 3 · 6 | Sumaq Khipu | Nœuds des noms retrouvés | Aegea: War of the Moirai |
| 3 · 7 | Rei Kagetsu | Calendrier des cent esprits | Thalassa Mnémique |
| 3 · 8 | Aoi Mikazuki | Croissant des trois miroirs | Imperium Aeternum |
| 3 · 9 | Daichi Kurogane | Ferrure de la parade nocturne | Mandate of Nine Heavens |

## Planche 3 · de Lin Yue à Safiya Nadir

### Nexus

![Gantelets Nexus, série 3](gantelets-3-nexus.png)

### Crossover

![Gantelets Crossover, série 3](gantelets-3-croises.png)

| Ligne et colonne | Porteur | Garde | Atelier Crossover |
| --- | --- | --- | --- |
| 1 · 1 | Lin Yue | Pinceau de cinabre | The Crownless Sea |
| 1 · 2 | Wei Long | Cornes des fleuves réunis | The Crownless Sea |
| 1 · 3 | Mei Zhen | Tablettes du retour | Aegea: War of the Moirai |
| 1 · 4 | Astra Vey | Astrolabe de l’Avant-Monde | Yomi no Kage |
| 1 · 5 | Korun Né-de-Pierre | Strates de la première montagne | Thalassa Mnémique |
| 1 · 6 | Nyme du Premier Chant | Cordes du premier chant | Aegea: War of the Moirai |
| 1 · 7 | Capitaine Ysara Flint | Sabord sans pavillon | The Drowned Testament |
| 1 · 8 | Milo Quill | Compas des courants impossibles | Aetherion: Seven Laws of Magic |
| 1 · 9 | Brann Crow | Varangue du pont inférieur | Mythos Primordia |
| 2 · 1 | Lyra Hexwind | Feuillets des sept lois | Yomi no Kage |
| 2 · 2 | Orin Vale | Flacons du partage | Tawantinsuyu: The Split Sun |
| 2 · 3 | Nessa Vire | Septième verrou brisé | Iron Tempest |
| 2 · 4 | Mercy Ash | Maillon des sans-contrat | Yomi no Kage |
| 2 · 5 | Azael Vorn | Scories du troisième gouffre | Valedor: The Shattered Crown |
| 2 · 6 | Morcant l’Enchaîné | Chaînes du geôlier | The Aether Crown |
| 2 · 7 | Seyra Tal | Cristal des cinq peuples | Nine Realms: Last Twilight |
| 2 · 8 | Korr Venn | Six appuis draxid | Nine Realms: Last Twilight |
| 2 · 9 | Ixo-9 | Nœuds du chœur Nym | Iron Tempest |
| 3 · 1 | Dr Mara Ell | Lampe de fréquence Pelagic | Aetherion: Seven Laws of Magic |
| 3 · 2 | Jonas Mire | Griffe du quai de Greywake | The Crownless Sea |
| 3 · 3 | Oona Vell | Boussole du rivage absent | Aetherion: Seven Laws of Magic |
| 3 · 4 | Aelwen Starbough | Empennage des sept royaumes | Nine Realms: Last Twilight |
| 3 · 5 | Brokk Embervein | Enclume des serments | Tawantinsuyu: The Split Sun |
| 3 · 6 | Goruk Ash-Tusk | Défenses des clans | Infernum: Nine Pits |
| 3 · 7 | Élise Varenne | Façades des quatre capitales | Thalassa Mnémique |
| 3 · 8 | Tomas Grey | Échafaud de dépose | Iron Tempest |
| 3 · 9 | Safiya Nadir | Sources contradictoires | Mandate of Nine Heavens |

## Repères techniques

Ces vues proviennent du rendu logiciel de `gauntletStudio`. Elles utilisent la projection du jeu, le lissage ×2, les quatre groupes d’effets disponibles et la teinte naturelle de la tenue. Chaque case du gantelet est réduite de 320 × 280 à 160 × 140 px pour la comparaison. Les fichiers de contrôle indiquent les poses et les heures exactes.

La manche sort en bas du cadre. Sur une vue de jeu, la marge porte sur les trois autres bords. Le contrôle de superposition couvre les huit calques visibles, y compris la lumière qui déborde de la silhouette. Il concerne une image pour chacune des 162 tenues. Le contrôle géométrique porte sur les quarante poses de chaque tenue.
