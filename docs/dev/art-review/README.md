# Atelier visuel de développement

La [production continue](production.html) suit les 4 937 acteurs runtime, les
1 469 chemins de raster absents et les 525 quartiers du commit source épinglé.
Ses checkpoints immuables conservent les journaux, les PNG natifs, les références,
les tentatives et leurs empreintes pendant que les trois chantiers poursuivent
leur file. Une correction enrichit la même cible ; une arme séparée constitue
un fichier supplémentaire, jamais un personnage supplémentaire.

Le banc lit les régions natives des séquences réellement produites, sans
interpolation de dessins, avec une échelle commune. Les flèches ou WASD déplacent
l’avatar uniquement sur les surfaces mesurées des images candidates. Les props
placés dans ce prototype et les appuis approximatifs restent signalés. Les
copies historiques ne sont pas modifiées. Ce banc ne valide ni une animation,
ni une carte canonique entière, ni une intégration dans le jeu principal.

Les journaux de travail `continuous/{missing-actors,combat-families,stages}.json`
peuvent évoluer entre deux checkpoints. Le registre publié
[continuous-production.json](continuous-production.json) pointe exclusivement
vers les copies figées de `continuous/checkpoints/`. Il distingue les candidats
produits, les appels en cours, les refus clos et les approbations encore absentes.
Les [mentions additionnelles](continuous/source/additional-mentions.json)
séparent les instances de rencontre des archétypes partagés et des compagnons
non combattants ; leur nombre n’augmente pas artificiellement le roster.

```bash
python3 scripts/artReview/buildContinuous.py --checkpoint checkpoint-NNNN
node --test scripts/artReview/continuousRuntime.test.mjs
python3 scripts/artReview/browserContinuous.py --output /tmp/continuous-check
```

La construction vérifie les empreintes des fichiers, les copies Git et les
pointeurs LFS, puis écrit `/tmp/mb-continuous-paths.nul` pour indexer exactement
les fichiers de ce checkpoint. Elle refuse d’écraser un checkpoint existant.
Les PNG qui ont encore un défaut technique sont conservés avec ce défaut ouvert.

Les [grands lots](bulk-review.html) conservent les vagues 05 à 07. Chaque vague
répartit 64 cibles entre trois agents : 24 sprites dont le chemin résolu est
absent, 24 personnages à reprendre et 16 études de décors. Le sélecteur conserve
les compteurs par vague et permet de consulter leur cumul. Cette page possède
ses filtres, comparaisons d’anciens atlas et aperçus de silhouettes à 72 px.
Le panneau des acteurs charge à la demande les 4 937 identités actives ; il
filtre les chemins absents, les quarantaines et les candidats du lot courant.
Le [registre fusionné](bulk-production.json), la [bible récente](bible-wave-07.md)
et le [bilan récent](integration-wave-07.md) conservent les sources, les limites des
références, les refus et les écarts visuels. Les anciennes collections restent
inchangées. Ce lot ne transforme pas automatiquement ses poses en animations,
ses images en cartes jouables ou ses fichiers en assets approuvés pour le jeu.

Le panneau « Échecs et reprises » distingue les écarts de modèle, de lieu ou de
pose des mesures techniques d’alpha et des refus du fournisseur. Les corrections
possèdent un lien `retryOf` vérifié vers le PNG antérieur exact. Le [suivi des
reprises](bulk/wave-07/retry-audit.json) conserve ces liens ; une nouvelle
proposition ne déclare pas le défaut résolu. Les refus connus restent clos.
Les marges natives du corps opaque (alpha≥128) et de tout pixel non nul sont
mesurées séparément. Le centre inférieur mesuré est provisoire : il ne valide
ni les pieds, ni une collision, ni un ancrage dans le moteur.

Le [laboratoire jouable](workshop.html) assemble quatre univers avec plans de
parallaxe, collisions et palettes locales. Le
[bilan d’assemblage](integration-workshop-wave-04.md) et la
[bible correspondante](bible-workshop-wave-04.md) distinguent les éléments
utilisables des études d’animation non validées. Le laboratoire reste dans
la documentation de développement et ne remplace aucun mode du jeu.

La galerie présente les illustrations, sprites, décors et objets en cours de
production. Chaque fiche conserve sa continuité, sa consigne de génération, les
références disponibles et l’ancienne version lorsque celle-ci existe.

Ouvrir la galerie depuis un serveur HTTP lancé à la racine du dépôt.

```bash
python3 -m http.server 49665 --bind 127.0.0.1
```

L’adresse locale est `http://127.0.0.1:49665/docs/dev/art-review/`.
Le dossier est autonome. Il possède ses copies d’anciennes images et de
références, ainsi que les nouveaux fichiers et les catalogues. Il peut aussi
être servi directement depuis son propre répertoire ou depuis l’archive extraite.

```bash
cd docs/dev/art-review
python3 -m http.server 49665 --bind 127.0.0.1
```

Dans ce cas, ouvrir `http://127.0.0.1:49665/`. La page n’appelle aucun CDN et
n’utilise aucune police distante. Les catalogues JSON se téléchargent localement.
Les outils de régénération et de contrôle navigateur s’exécutent depuis le dépôt.

Les registres des vagues se trouvent dans `bulk/wave-05/`, `bulk/wave-06/` et `bulk/wave-07/`.
Après leur mise à jour, les commandes suivantes reconstruisent le catalogue,
la bible et le registre des acteurs, puis vérifient leur reproductibilité.

```bash
python3 scripts/artReview/testRetryBulk.py
python3 scripts/artReview/buildBulk.py
python3 scripts/artReview/buildBulk.py --check
python3 scripts/artReview/browserBulk.py --output /tmp/MB-art-bulk-browser --chromium /usr/bin/chromium
```

L’assembleur vérifie les empreintes, les dimensions, l’alpha réel, les grilles
d’anciens atlas et les copies issues des révisions Git déclarées. Ces contrôles
de fichier restent séparés de la revue de ressemblance. Le contrôle navigateur
exerce les quatre formats, les filtres, le registre complet, les comparaisons,
les poses d’atlas, les fonds et les liens de téléchargement locaux.

L’inventaire technique des scènes est également reproductible avec
`scripts/artReview/auditBulkStages.py --source-files CHEMIN_DU_DEPOT_COMPLET --check`.
Le script relit les profils courants, les manifestes et les fichiers réels,
vérifie leurs révisions et compare le résultat à `stage-global-audit.json`.
Un checkout partiel doit désigner une copie complète avec `--source-files`.

Les pages tierces collectées comme preuves restent des sources brutes
`.source.txt`, sans exécution de leur HTML ou de leurs lecteurs externes.
`source-captures.json` conserve leurs noms initiaux et leurs empreintes exactes.
Les registres originaux de génération restent inchangés ; le catalogue résout
leurs captures vers ces fichiers de texte autonomes.

Le [bilan de la troisième vague](integration-wave-03.md) détaille ses treize
images, ses trois refus et la correction du cadre Portal. Sa
[bible de production](bible-wave-03.md) conserve les seize prompts exacts, leurs
références, les continuités et les découpes à prévoir avant assemblage. Les
bilans des [première](integration.md) et [deuxième](integration-wave-02.md)
vagues restent consultables.
Pour exporter la collection complète avec ses références et ses rapports,
exécuter depuis la racine du dépôt la commande suivante.

```bash
python3 scripts/artReview/packageGallery.py --output /tmp/Multiverse-Breach-grands-lots-vague-07.zip
```

L’export vérifie les empreintes des fichiers et relit l’archive produite. Son
manifeste indique la révision Git et la présence éventuelle de modifications
locales au moment de l’export.

Le dossier appartient à `docs/dev/`. Aucun fichier de cette galerie n’est importé
dans l’application React ou ajouté au menu du jeu. Les nouvelles images restent
des propositions de développement jusqu’à une intégration volontaire dans les
registres du jeu et aux contrôles propres à chaque mode.

## Utilisation

- Rechercher par univers, titre, famille, continuité ou description.
- Filtrer les ressources générées, celles à produire, les comparaisons
  disponibles ou les fidélités explicitement approuvées.
- Choisir une vague pour retrouver son lot de production. Les compteurs de
  l’en-tête décrivent toutes les propositions de l’atelier. Le panneau placé
  sous les filtres donne séparément les nombres et pourcentages de la vague
  choisie. Ces valeurs mesurent la production de cette galerie.
- Ouvrir une fiche pour consulter l’ancienne et la nouvelle image côte à côte.
- Choisir « Superposer » et utiliser le curseur, les flèches du clavier ou les
  touches Début et Fin pour examiner la comparaison.
- Cocher « Taille réelle » dans le mode côte à côte pour parcourir les pixels
  d’origine. Le fond quadrillé rend la transparence visible.
- Choisir « Blanc », « Sombre » ou « Damier » pour vérifier les contours et la
  transparence. Les nouvelles poses de personnages disposent aussi d’un aperçu
  dans des cadres de 64 × 96 et 128 × 192 pixels.
- Fermer avec Échap ou le bouton de fermeture. Le focus retourne à la ressource
  ouverte. `Alt` et les flèches gauche/droite parcourent les fiches filtrées.
- Télécharger les nouveaux fichiers et consulter les sources depuis la fiche.
- Ouvrir « Référence, provenance et consigne de génération » pour retrouver les
  essais remplacés ou écartés. Leurs liens ouvrent les fichiers locaux à la
  demande, avec leur empreinte et les observations conservées.
- Partager une sélection avec l’adresse courante. Recherche, filtres, pagination
  et ressource ouverte sont conservés dans les paramètres de l’URL. Le lien
  retient aussi le mode côte à côte ou superposé, le fond, la pose de l’ancien
  atlas, l’affichage de l’atlas entier, la taille native et le curseur.
- Déplier « Le registre complet » pour consulter les quatre familles de chaque
  univers. La recherche et les pages de 25 univers permettent de parcourir la
  revue générale sans charger des milliers de cartes d’images.
- Déplier « L’inventaire du dépôt » pour retrouver les ressources déclarées,
  filtrer les chemins par univers ou famille et ouvrir leurs sources sur GitHub.
  L’inventaire se charge à l’ouverture du panneau. Les images distantes se
  consultent en ouvrant volontairement leur lien.
- Consulter `visual-review.md` pour les observations visuelles de cette vague et
  `review-captures/scales.png` pour le contrôle des petites échelles.

## Signification des compteurs

« Visuels générés » compte les entrées `generated` possédant un nouveau chemin.
« Contrôlés techniquement » exige au moins un contrôle et la réussite explicite
de tous les contrôles déclarés pour cette entrée.
« Fidélités approuvées » exige `fidelityApproved: true` ou
`canonicalApproved: true` ou `canonicalFidelityApproved: true`. Le code
n’approuve aucune génération automatiquement.
« À produire ou bloqués » compte les entrées qui ne remplissent pas le premier
critère. Le filtre « Génération refusée » montre séparément les refus du
fournisseur, avec leur motif dans la fiche. Ces nombres décrivent le catalogue
chargé et sa portée documentée.

Le filtre « Vague » utilise le champ `batch` de chaque entrée. Les entrées
historiques sans ce champ appartiennent à la vague 1. Les anciens liens
`?asset=naruto-sprite` restent valides. Une comparaison précise peut se partager
avec `?batch=1&asset=naruto-sprite&pose=4&bg=white&mode=wipe&wipe=35`.
Le fond d’aperçu conserve les couleurs d’origine du fichier.

Les cadrages ou définitions de deux générations peuvent différer. La
superposition conserve leurs proportions et sert à leur revue visuelle. Elle ne
constitue pas une mesure automatique de fidélité.

Le registre `backlog.json` décrit les états `not-audited`, `queued`, `blocked`
et `review-required` par famille. Une case de revue peut couvrir plusieurs assets.
L’état `not-audited` indique que l’examen reste à faire.

## Catalogue

La page lit `catalogue.json` à côté du HTML. Les chemins d’images sont relatifs à
la galerie. Le schéma principal contient `entries`, `updatedAt` et, lorsque le
registre est disponible, `inventory.universes`.

Le catalogue peut déclarer `batches` avec les champs `id`, `label` et `review`.
Ce dernier objet contient les chemins relatifs `markdown`, `json` et `capture`
du rapport de la vague. Les liens de revue suivent la vague sélectionnée. Quand
toutes les vagues sont affichées, la capture de la dernière vague apparaît et
les autres rapports restent accessibles par leurs liens.

Chaque entrée contient `id`, `universe`, `category`, `title`, `continuity`,
`status`, `old`, `candidate`, `reference`, `brief`, `prompt`, `checks`, `notes`
et `runtimeIntegrated`. Les familles attendues sont `illustration`, `sprite`,
`decor` et `prop`. Une entrée sans image reste consultable avec sa consigne.

Une ancienne image conserve son empreinte `old.sha256`. Les dimensions et la
transparence des candidats sont décrites dans leur métadonnée `candidate`.
Le champ facultatif `attempts` conserve les chemins locaux `src`, les libellés
`label`, les empreintes `sha256`, le statut ou `outcome`, les motifs `reason` et
les notes des essais précédents. `attemptLog` peut pointer vers le journal des
générations, y compris les refus qui n’ont produit aucun fichier. Les anciens
essais restent des liens à ouvrir volontairement.

Le champ facultatif `canonicalReferences` décrit des captures indépendantes
conservées localement avec leur URL de fichier, leur page source, leur date,
leur empreinte et leur portée. Ces références sont présentées dans un bloc
distinct des comparaisons générées du projet. Elles ne reçoivent pas de fausse
provenance Git. Les miniatures chargent uniquement les copies locales.

Pour la troisième vague, `generation.promptSha256` conserve l’empreinte de la
consigne exécutée et `generation.inputReferences` celle de chaque image donnée
au service. Le contrôle vérifie ces entrées avant d’accepter le catalogue.

La galerie ne modifie ni les fichiers d’origine, ni la sauvegarde du joueur, ni
les fichiers du catalogue depuis le navigateur.

L’inventaire `inventory.json` recense les chemins déclarés par les manifestes
de la révision indiquée. Il conserve les chemins publics, les chemins source,
les liens GitHub épinglés et les empreintes des manifestes. Le nombre d’univers
déclarés peut dépasser le nombre de quartiers du jeu lorsque le dépôt possède
des collections supplémentaires. Cette édition déclare 13 615 fichiers dans
507 manifestes et 526 univers, dont les 525 quartiers et la collection existante
Cloud Meadow.

Le contrôle de l’inventaire peut utiliser un checkout complet en lecture.

```bash
node scripts/artReview/buildInventory.mjs --source-root /chemin/du/checkout-complet --check
```

## Vérification de la galerie

Le test navigateur utilise les fichiers réels du catalogue et lance un serveur
HTTP local temporaire sur un port libre.

```bash
python3 scripts/artReview/browserArtReview.py --output /tmp/art-review-check
```

Pour sélectionner un Chromium déjà installé, ajouter par exemple
`--chromium /usr/bin/chromium`. Cette option a été utilisée pour la vague 3.

Les contrôles propres au laboratoire réutilisent les images réelles et les
petits contrats de temps et de commandes du jeu, copiés avec provenance.

```bash
node scripts/artReview/buildWorkshopAssets.mjs --check
node scripts/artReview/auditWorkshopAssets.mjs
node --test scripts/artReview/workshopRuntime.test.mjs scripts/artReview/paletteWorkshop.test.mjs
python3 scripts/artReview/browserWorkshop.py --chromium /usr/bin/chromium --output /tmp/workshop-check
```

Le manifeste [workshop-assets.json](workshop-assets.json) conserve les mesures,
les ancrages et les états de prévisualisation. Le
[journal de génération](execution-workshop-wave-04.json) inclut les essais
conservés et la pose corrective refusée. La génération d’un fichier n’active
pas une animation dont les cellules ou le mouvement échouent à la revue.

Il vérifie les quatre formats 1280 × 920, 390 × 844, 320 × 568 et 568 × 320,
les filtres de vague, les compteurs, les anciens liens, les profils d’URL,
les comparaisons, la superposition au clavier, le retour du focus,
la sélection d’une pose dans les anciens atlas, les fonds d’aperçu, les fichiers
refusés, les fichiers d’essais conservés et leurs empreintes, le registre des
univers et l’inventaire des sources. Les captures
et le bilan JSON sont écrits dans le dossier choisi. Il s’agit du contrôle de la
galerie de développement. La fidélité artistique et le rendu dans le jeu se
jugent lors de leurs revues dédiées.

Le [bilan de livraison](integration.md) précise les pourcentages du lot, les
limites de fidélité et la séparation des outils internes. Les vérifications du
garde développeur et de la présentation existante sont reproductibles depuis le
dépôt avec les fichiers DLC nécessaires.

```bash
node --test scripts/developerWorkspace.test.mjs scripts/developerWorkspacePresentation.test.mjs
node --test scripts/shellImmersionPresentation.test.mjs
```
