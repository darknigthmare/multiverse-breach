# Atelier visuel de développement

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

Le dossier appartient à `docs/dev/`. Aucun fichier de cette galerie n’est importé
dans l’application React ou ajouté au menu du jeu. Les nouvelles images restent
des propositions de développement jusqu’à une intégration volontaire dans les
registres du jeu et aux contrôles propres à chaque mode.

## Utilisation

- Rechercher par univers, titre, famille, continuité ou description.
- Filtrer les ressources générées, celles à produire, les comparaisons
  disponibles ou les fidélités explicitement approuvées.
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
- Partager une sélection avec l’adresse courante. Recherche, filtres, pagination
  et ressource ouverte sont conservés dans les paramètres de l’URL.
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

Chaque entrée contient `id`, `universe`, `category`, `title`, `continuity`,
`status`, `old`, `candidate`, `reference`, `brief`, `prompt`, `checks`, `notes`
et `runtimeIntegrated`. Les familles attendues sont `illustration`, `sprite`,
`decor` et `prop`. Une entrée sans image reste consultable avec sa consigne.

Une ancienne image conserve son empreinte `old.sha256`. Les dimensions et la
transparence des candidats sont décrites dans leur métadonnée `candidate`.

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

Il vérifie les quatre formats 1280 × 920, 390 × 844, 320 × 568 et 568 × 320,
les filtres, les comparaisons, la superposition au clavier, le retour du focus,
la sélection d’une pose dans les anciens atlas, les fonds d’aperçu, les fichiers
refusés, le registre des univers et l’inventaire des sources. Les captures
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
