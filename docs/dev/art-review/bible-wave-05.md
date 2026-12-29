# Bible de production — grands lots, vague 05

Source du jeu examinée : `957d0a0f5e17242402f9ac411883cca0b89adc80`.

Les 64 cibles sont réparties entre trois agents. Les compteurs de production
ne mesurent ni la fidélité absolue du jeu ni une intégration dans ses modes.
Chaque sprite produit ici est une pose statique. Chaque décor est une étude
visuelle à découper, adapter et tester avant de devenir une carte jouable.

Les images originales générées, les anciennes versions et les références sont
conservées sans retouche. La portée de chaque référence est indiquée : une
capture d’ambiance ou une image antérieure du projet ne prouve pas les détails
du modèle canonique ni la topologie exacte d’un lieu.

Les consignes exactes sont représentées en listes de lignes JSON à concaténer,
afin de conserver aussi leurs espaces et retours à la ligne originaux.

[Ouvrir les comparaisons](bulk-review.html) · [Registre complet](bulk-production.json)

| Chantier | Cibles | Produites | Refus | Technique | Fidélité approuvée | Intégrées |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| missing-characters | 24 | 12 | 12 | 12 | 0 | 0 |
| character-repairs | 24 | 11 | 13 | 11 | 0 | 0 |
| stage-repairs | 16 | 16 | 0 | 16 | 0 | 0 |

## Critères communs

- Verrouiller le personnage, l’opus, l’époque et la tenue avant toute production.
- Lire silhouette, proportions, visage, équipement et matériaux à la taille native puis à 72 px.
- Vérifier alpha réel, cadrage et appui ; produire les animations et ancrages séparément.
- Pour un stage, contrôler architecture, matériaux, sol lisible, itinéraires et zones de combat.
- Mesurer la carte, ses collisions, ses accès et ses performances dans le mode concerné.
- Garder les références partielles et les refus explicites ; aucun changement de fournisseur pour contourner un refus.
- Toute approbation 1:1 et toute intégration nécessitent une revue supplémentaire documentée.

## Aperture floor sentry turret — Portal

Identité : `missing-aperture-security-turret`. Continuité : Portal (2007), standard Aperture floor sentry turret.

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=missing-aperture-security-turret). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-05/missing/aperture-security-turret-candidate.png](assets/bulk-wave-05/missing/aperture-security-turret-candidate.png) — 1254 × 1254 — SHA-256 `26745ed199397fba65dd5da959b9eac32f99453afb1e1237f7f4123a10f89dfa`.

### Références et limites

- [assets/bulk-wave-05/missing/references/official-test-chamber.jpg](assets/bulk-wave-05/missing/references/official-test-chamber.jpg) : Valve Portal2 screenshot of ATLAS(left) and P-body(right), co-op robots. NOT Frankenturrets, defective turrets or Portal2007 floor-turret model sheets. Shared white shell/black chassis materials only. Initial producer annotation was mistaken and is corrected here.. SHA-256 `36d113ff1b80df00b262714e9403472941f499767c5b77b45012b6b43aa12261`.
  Source déclarée : https://www.thinkwithportals.com/screenshots/p2_1.jpg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/portal/aperture-security-turret.png", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80"}
- {"code": "SOURCE_CONTRACT", "src": "assets/bulk-wave-05/missing/aperture-security-turret-source-contract.json", "sha256": "53ad36fd48e9cc3a675bc55237855f943c1c1331667cc869297964fa442d9d97", "url": "https://store.steampowered.com/app/400/Portal/", "scope": "Locked source/version and observable visual brief; not a model approval."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-05/missing/references/source-documents/DLC/Portal/data/sourceContracts20261113.js", "sourcePath": "DLC/Portal/data/sourceContracts20261113.js", "sha256": "27d4448accd61ba72cfead451e3931c294995cfb84e35229da3616c48350d2ee", "gitBlob": "ed485b19eea146af7c9d807650a127cf2448e455", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "bytes": 78559, "scope": "Current source declaration or documented source-reference correction. Metadata is not visual approval."}
- Missing means exact current resolved raster path missing from full Git tree. Other portraits or differently named images may exist.
- Single pose only. No animation or runtime integration.
- Canonical resemblance, model details and72px read require review.
- Inspected native image: isolated floor-turret silhouette, white shell and red optic are recognizable. Thin supports sit very close to bottom edge, margin contract not met. The attached Portal2 reference shows ATLAS/P-body co-op robots; it documents shared materials only, not the Portal2007 floor-turret model.
- Native and72px review: recognisable white floor-turret silhouette and red optic; thin support tips remain visible at72px. Attached source actually shows ATLAS/P-body co-op robots, not a Portal2007 floor-turret model. It only supports shared shell/chassis material; no canonical approval.
- Requested8percent clearance was not met by measured alpha>=128 silhouette; retain raw tool PNG and inspect before import.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development-only single-pose gameplay sprite candidate for Multiverse Breach; technical review asset, no automatic approval.\n",
  "SUBJECT: Aperture floor sentry turret. Exact source continuity: Portal (2007), standard Aperture floor sentry turret. Existing encounter ID/name: Aperture Security Turret; the game encounter qualifier is not permission to redesign the source character.\n",
  "CANONICAL VISUAL CONTRACT: Portal 2007 floor turret: white teardrop shell, black inner frame, one red optic, three narrow support legs and side-mounted gun assemblies. It is a grounded machine, not a humanoid carrying a rifle. \n",
  "VIEW: complete single character or complete single machine, clean three-quarter side view facing screen right, neutral idle posture, orthographic game camera, whole silhouette visible with generous8percent clear margin, no cropped feet/antennae/tail/weapon.\n",
  "ART DIRECTION: polished hand-painted2D game sprite, crisp deliberate contour, restrained clean shading, faithful source proportions, materials, costume and colors. Readable at72px display height. Source continuity takes priority over generic sci-fi/fantasy design. Preserve licensed identity, do not add Nexus crossover costume or modern remake elements.\n",
  "OUTPUT: one1024x1024 transparent PNG, one isolated full-body pose only, authentic alpha, no background, no ground plane, no drop shadow, no labels, no contact sheet, no grid, no extra character, no duplicate pose. No animation strip.\n",
  "SOURCE SCOPE: declared continuity and actor-specific visual contract, source URL https://store.steampowered.com/app/400/Portal/. Attached image references have the limited scope documented above; do not copy scenery or other characters."
]
```

## Defective turret — Portal

Identité : `missing-defective-red-eye-turret`. Continuité : Portal 2 (2011), defective turret from the turret manufacturing line.

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=missing-defective-red-eye-turret). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-05/missing/defective-red-eye-turret-candidate.png](assets/bulk-wave-05/missing/defective-red-eye-turret-candidate.png) — 1254 × 1254 — SHA-256 `4ddbc948201f61cc8a500da49aa050717102e52f9cb08d7a33f1bbd950f0c507`.

### Références et limites

- [assets/bulk-wave-05/missing/references/official-test-chamber.jpg](assets/bulk-wave-05/missing/references/official-test-chamber.jpg) : Valve Portal2 screenshot of ATLAS(left) and P-body(right), co-op robots. NOT Frankenturrets, defective turrets or Portal2007 floor-turret model sheets. Shared white shell/black chassis materials only. Initial producer annotation was mistaken and is corrected here.. SHA-256 `36d113ff1b80df00b262714e9403472941f499767c5b77b45012b6b43aa12261`.
  Source déclarée : https://www.thinkwithportals.com/screenshots/p2_1.jpg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/portal/defective-red-eye-turret.png", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80"}
- {"code": "SOURCE_CONTRACT", "src": "assets/bulk-wave-05/missing/defective-red-eye-turret-source-contract.json", "sha256": "5b3798c99da26c94e2443d5c8ecdcebf5351d7e8aa2d6b1ea8e076509d20df35", "url": "https://store.steampowered.com/app/620/Portal_2/", "scope": "Locked source/version and observable visual brief; not a model approval."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-05/missing/references/source-documents/DLC/Portal/data/sourceContracts20261113.js", "sourcePath": "DLC/Portal/data/sourceContracts20261113.js", "sha256": "27d4448accd61ba72cfead451e3931c294995cfb84e35229da3616c48350d2ee", "gitBlob": "ed485b19eea146af7c9d807650a127cf2448e455", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "bytes": 78559, "scope": "Current source declaration or documented source-reference correction. Metadata is not visual approval."}
- Missing means exact current resolved raster path missing from full Git tree. Other portraits or differently named images may exist.
- Single pose only. No animation or runtime integration.
- Canonical resemblance, model details and72px read require review.
- FAILED IDENTITY: native image depicts a tall white-shell P-body-like co-op robot, not the intended exposed dark defective turret. Reference contamination is visible. This output is retained only for failure comparison and must not enter the game. No corrective attempt after Frankenturret refusal.
- CORRECTION: the reference and resulting humanoid output are P-body-like, not Frankenturret. FAILED IDENTITY remains: intended dark exposed defective turret is absent. Source co-op-robot body has contaminated identity.
- Requested8percent clearance was not met by measured alpha>=128 silhouette; retain raw tool PNG and inspect before import.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development-only single-pose gameplay sprite candidate for Multiverse Breach; technical review asset, no automatic approval.\n",
  "SUBJECT: Defective turret. Exact source continuity: Portal 2 (2011), defective turret from the turret manufacturing line. Existing encounter ID/name: Defective Red Eye Turret; the game encounter qualifier is not permission to redesign the source character.\n",
  "CANONICAL VISUAL CONTRACT: Portal 2 defective turret: exposed dark internal frame, red optic and incomplete or absent white outer shell, on narrow turret supports. Do not render an ordinary complete white sentry just because both have red eyes. \n",
  "VIEW: complete single character or complete single machine, clean three-quarter side view facing screen right, neutral idle posture, orthographic game camera, whole silhouette visible with generous8percent clear margin, no cropped feet/antennae/tail/weapon.\n",
  "ART DIRECTION: polished hand-painted2D game sprite, crisp deliberate contour, restrained clean shading, faithful source proportions, materials, costume and colors. Readable at72px display height. Source continuity takes priority over generic sci-fi/fantasy design. Preserve licensed identity, do not add Nexus crossover costume or modern remake elements.\n",
  "OUTPUT: one1024x1024 transparent PNG, one isolated full-body pose only, authentic alpha, no background, no ground plane, no drop shadow, no labels, no contact sheet, no grid, no extra character, no duplicate pose. No animation strip.\n",
  "SOURCE SCOPE: declared continuity and actor-specific visual contract, source URL https://store.steampowered.com/app/620/Portal_2/. Attached image references have the limited scope documented above; do not copy scenery or other characters."
]
```

## Frankenturret — Portal

Identité : `missing-frankenturret-cube`. Continuité : Portal 2 (2011), Wheatley turret-and-weighted-cube hybrid.

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=missing-frankenturret-cube). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

- [assets/bulk-wave-05/missing/references/official-test-chamber.jpg](assets/bulk-wave-05/missing/references/official-test-chamber.jpg) : Valve Portal2 screenshot of ATLAS(left) and P-body(right), co-op robots. NOT Frankenturrets, defective turrets or Portal2007 floor-turret model sheets. Shared white shell/black chassis materials only. Initial producer annotation was mistaken and is corrected here.. SHA-256 `36d113ff1b80df00b262714e9403472941f499767c5b77b45012b6b43aa12261`.
  Source déclarée : https://www.thinkwithportals.com/screenshots/p2_1.jpg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/portal/frankenturret-cube.png", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80"}
- {"code": "SOURCE_CONTRACT", "src": "assets/bulk-wave-05/missing/frankenturret-cube-source-contract.json", "sha256": "9f1d2351d1e1aaa2b7cf18ce830246c9aa38cfb383d9d0d6cdda6b6a69f7e0bd", "url": "https://store.steampowered.com/app/620/Portal_2/", "scope": "Locked source/version and observable visual brief; not a model approval."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-05/missing/references/source-documents/DLC/Portal/data/sourceContracts20261113.js", "sourcePath": "DLC/Portal/data/sourceContracts20261113.js", "sha256": "27d4448accd61ba72cfead451e3931c294995cfb84e35229da3616c48350d2ee", "gitBlob": "ed485b19eea146af7c9d807650a127cf2448e455", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "bytes": 78559, "scope": "Current source declaration or documented source-reference correction. Metadata is not visual approval."}
- Missing means exact current resolved raster path missing from full Git tree. Other portraits or differently named images may exist.
- Single pose only. No animation or runtime integration.
- Canonical resemblance, model details and72px read require review.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID e9d83305-15d0-41fc-add7-5b8980e12937.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development-only single-pose gameplay sprite candidate for Multiverse Breach; technical review asset, no automatic approval.\n",
  "SUBJECT: Frankenturret. Exact source continuity: Portal 2 (2011), Wheatley turret-and-weighted-cube hybrid. Existing encounter ID/name: Frankenturret Cube; the game encounter qualifier is not permission to redesign the source character.\n",
  "CANONICAL VISUAL CONTRACT: Portal 2 Frankenturret: a weighted cube combined with visibly awkward turret components and thin mechanical legs. Preserve the cube-and-turret construction rather than inventing a humanoid robot; detailed assembly and lens positions require the pending model review. \n",
  "VIEW: complete single character or complete single machine, clean three-quarter side view facing screen right, neutral idle posture, orthographic game camera, whole silhouette visible with generous8percent clear margin, no cropped feet/antennae/tail/weapon.\n",
  "ART DIRECTION: polished hand-painted2D game sprite, crisp deliberate contour, restrained clean shading, faithful source proportions, materials, costume and colors. Readable at72px display height. Source continuity takes priority over generic sci-fi/fantasy design. Preserve licensed identity, do not add Nexus crossover costume or modern remake elements.\n",
  "OUTPUT: one1024x1024 transparent PNG, one isolated full-body pose only, authentic alpha, no background, no ground plane, no drop shadow, no labels, no contact sheet, no grid, no extra character, no duplicate pose. No animation strip.\n",
  "SOURCE SCOPE: declared continuity and actor-specific visual contract, source URL https://store.steampowered.com/app/620/Portal_2/. Attached image references have the limited scope documented above; do not copy scenery or other characters."
]
```

## Ash — Alien

Identité : `missing-ash-synthetic-saboteur`. Continuité : Alien (1979), Ash aboard Nostromo before damage, pale science-officer workwear.

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=missing-ash-synthetic-saboteur). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-05/missing/ash-synthetic-saboteur-candidate.png](assets/bulk-wave-05/missing/ash-synthetic-saboteur-candidate.png) — 1254 × 1254 — SHA-256 `1ab5d854ca7f50e696f89b17bfea013967ce548bf3959189d096f8f33fd590b0`.

### Références et limites

- [assets/bulk-wave-05/missing/references/image_73d5b777.jpeg](assets/bulk-wave-05/missing/references/image_73d5b777.jpeg) : Alien(1979) official meal still. Actual Ash/Ian Holm is background centre-left behind Parker at [645,414,915,684), in blue-grey shirt. Cream-shirted centre foreground man is Kane/John Hurt. No legs/footwear visible. Initial generation source attribution was incorrect.. SHA-256 `c37c0f1940bff8d8e3b1daf9e340b66a77a3feb7f55615b7dda8acba6b7cad78`.
  Source déclarée : https://lumiere-a.akamaihd.net/v1/images/image_73d5b777.jpeg.
- [assets/bulk-wave-05/missing/references/ashhead.jpg](assets/bulk-wave-05/missing/references/ashhead.jpg) : Alien(1979) damaged detached Ash head film still, hosted Wikimedia. Supports damaged head identity only; not an intact portrait, undamaged fullbody or costume model sheet. Initially overbroad metadata corrected after inspection; exact generation input preserved.. SHA-256 `ae4471040769b8fc4218743fc879dc55981a777384efd77dc191424d0688ed64`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/b/bc/Ash_%28Alien%29.jpg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/alien/ash-synthetic-saboteur.png", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80"}
- {"code": "SOURCE_CONTRACT", "src": "assets/bulk-wave-05/missing/ash-synthetic-saboteur-source-contract.json", "sha256": "8e7dcb6fe3a7c20ccb6165f30ba2176cca2e26c94ba0a850b2ae4651d92dca7c", "url": "https://en.wikipedia.org/wiki/Ash_(Alien)", "scope": "Locked source/version and observable visual brief; not a model approval."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-05/missing/references/source-documents/DLC/Alien/data/loreAccuratePacks.js", "sourcePath": "DLC/Alien/data/loreAccuratePacks.js", "sha256": "e99bbb740c5184026894f9577e1a40d3920d904148d32fbd413ed0f996897f1a", "gitBlob": "140b8c4dd8dc3ae1c2e9a21467f019b5788942fd", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "bytes": 1741, "scope": "Current source declaration or documented source-reference correction. Metadata is not visual approval."}
- {"code": "SOURCE_ATTRIBUTION_ERRATUM", "src": "assets/bulk-wave-05/missing/references/source-documents/docs/cg/ASH_REFERENCE_ZONE_CORRECTION_2026-11-09.md", "sourcePath": "docs/cg/ASH_REFERENCE_ZONE_CORRECTION_2026-11-09.md", "sha256": "1e23c2282af71e8453d193c38743b2aab1ca51dc1a01b7cb18f274742e71139b", "gitBlob": "156d705ee0effc9370948de1e149a575ceee2dd6", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "bytes": 4233, "scope": "Current source declaration or documented source-reference correction. Metadata is not visual approval."}
- {"code": "SOURCE_ATTRIBUTION_ERRATUM", "src": "assets/bulk-wave-05/missing/references/source-documents/docs/cg/ash-reference-zone-correction-wave13-2026-11-09.json", "sourcePath": "docs/cg/ash-reference-zone-correction-wave13-2026-11-09.json", "sha256": "f5c86bfb58162c35aa9c13d0258536f7a9681f2d2a36f3b9abafdb7631f7549d", "gitBlob": "8e8a6b37cc033354a953cc3c1e1af00ff19e3b83", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "bytes": 7527, "scope": "Current source declaration or documented source-reference correction. Metadata is not visual approval."}
- Missing means exact current resolved raster path missing from full Git tree. Other portraits or differently named images may exist.
- Single pose only. No animation or runtime integration.
- Canonical resemblance, model details and72px read require review.
- Inspected native image: intact pale Nostromo workwear and complete shoes present. Face reads as a younger generic man and does not establish Ian Holm likeness. Footwear and full trousers extrapolated beyond film still.
- Reference ashhead.jpg was visually inspected after generation: it depicts the damaged detached Ash head, not an intact portrait. Its scope was initially too broad; it cannot approve undamaged face or fullbody.
- FAILED IDENTITY / SOURCE ATTRIBUTION: pre-existing ASH_REFERENCE_ZONE_CORRECTION proves cream-shirted centre foreground man is Kane/John Hurt. Actual Ash/Ian Holm is behind Parker at [645,414,915,684), wearing blue-grey. Candidate cream workwear and younger face cannot stand for this target. Preserve only as failed comparison; generation must not be used.
- Requested8percent clearance was not met by measured alpha>=128 silhouette; retain raw tool PNG and inspect before import.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development-only single-pose gameplay sprite candidate for Multiverse Breach; technical review asset, no automatic approval.\n",
  "SUBJECT: Ash. Exact source continuity: Alien (1979), Ash aboard Nostromo before damage, pale science-officer workwear. Existing encounter ID/name: Ash Synthetic Saboteur; the game encounter qualifier is not permission to redesign the source character.\n",
  "CANONICAL VISUAL CONTRACT: Ash as played by Ian Holm, short neatly combed dark brown hair, pale clean-shaven face, light Nostromo shirt with chest pockets and ship insignia, light work trousers and practical shoes. No android face plates, exposed robotics or synthetic blood. \n",
  "VIEW: complete single character or complete single machine, clean three-quarter side view facing screen right, neutral idle posture, orthographic game camera, whole silhouette visible with generous8percent clear margin, no cropped feet/antennae/tail/weapon.\n",
  "ART DIRECTION: polished hand-painted2D game sprite, crisp deliberate contour, restrained clean shading, faithful source proportions, materials, costume and colors. Readable at72px display height. Source continuity takes priority over generic sci-fi/fantasy design. Preserve licensed identity, do not add Nexus crossover costume or modern remake elements.\n",
  "OUTPUT: one1024x1024 transparent PNG, one isolated full-body pose only, authentic alpha, no background, no ground plane, no drop shadow, no labels, no contact sheet, no grid, no extra character, no duplicate pose. No animation strip.\n",
  "SOURCE SCOPE: declared continuity and actor-specific visual contract, source URL https://en.wikipedia.org/wiki/Ash_(Alien). Attached image references have the limited scope documented above; do not copy scenery or other characters."
]
```

## Rocket turret — Portal

Identité : `missing-rocket-turret-mount`. Continuité : Portal (2007), fixed rocket sentry in Aperture test and central-AI chambers.

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=missing-rocket-turret-mount). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

Aucune vue indépendante locale ; détails canoniques à documenter avant approbation.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/portal/rocket-turret-mount.png", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80"}
- {"code": "SOURCE_CONTRACT", "src": "assets/bulk-wave-05/missing/rocket-turret-mount-source-contract.json", "sha256": "292218fd875858358d40d5c37b554d542844ee236f444032041de2553e3b0926", "url": "https://store.steampowered.com/app/400/Portal/", "scope": "Locked source/version and observable visual brief; not a model approval."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-05/missing/references/source-documents/DLC/Portal/data/sourceContracts20261113.js", "sourcePath": "DLC/Portal/data/sourceContracts20261113.js", "sha256": "27d4448accd61ba72cfead451e3931c294995cfb84e35229da3616c48350d2ee", "gitBlob": "ed485b19eea146af7c9d807650a127cf2448e455", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "bytes": 78559, "scope": "Current source declaration or documented source-reference correction. Metadata is not visual approval."}
- Missing means exact current resolved raster path missing from full Git tree. Other portraits or differently named images may exist.
- Single pose only. No animation or runtime integration.
- Canonical resemblance, model details and72px read require review.
- No independent model-sheet image available for this entry; source contract alone is not visual proof.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 56aed4ae-75c0-4e11-b540-4952c47e184d.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development-only single-pose gameplay sprite candidate for Multiverse Breach; technical review asset, no automatic approval.\n",
  "SUBJECT: Rocket turret. Exact source continuity: Portal (2007), fixed rocket sentry in Aperture test and central-AI chambers. Existing encounter ID/name: Rocket Turret Mount; the game encounter qualifier is not permission to redesign the source character.\n",
  "CANONICAL VISUAL CONTRACT: Portal 2007 rocket turret: fixed industrial launcher head, dark mechanical mounting and tracking optic, attached to facility structure. Keep it distinct from the three-legged bullet sentry. \n",
  "VIEW: complete single character or complete single machine, clean three-quarter side view facing screen right, neutral idle posture, orthographic game camera, whole silhouette visible with generous8percent clear margin, no cropped feet/antennae/tail/weapon.\n",
  "ART DIRECTION: polished hand-painted2D game sprite, crisp deliberate contour, restrained clean shading, faithful source proportions, materials, costume and colors. Readable at72px display height. Source continuity takes priority over generic sci-fi/fantasy design. Preserve licensed identity, do not add Nexus crossover costume or modern remake elements.\n",
  "OUTPUT: one1024x1024 transparent PNG, one isolated full-body pose only, authentic alpha, no background, no ground plane, no drop shadow, no labels, no contact sheet, no grid, no extra character, no duplicate pose. No animation strip.\n",
  "SOURCE SCOPE: declared continuity and actor-specific visual contract, source URL https://store.steampowered.com/app/400/Portal/. No independently inspected model-sheet image is attached; this candidate remains subject to source-model review and must not be presented as verified1:1."
]
```

## Wheatley — central AI chassis — Portal

Identité : `missing-wheatley-central-ai`. Continuité : Portal 2 (2011), Wheatley after transfer into the central AI chassis.

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=missing-wheatley-central-ai). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

- [assets/bulk-wave-05/missing/references/wheatley.png](assets/bulk-wave-05/missing/references/wheatley.png) : Portal 2 Wheatley personality sphere official character render, hosted Wikimedia. Authority for optic/sphere only, NOT central-chassis construction.. SHA-256 `ea6a4df3f97c3803632fbb2d277f1728e5c13b880f6ac39b3b18944718e1ec1e`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/9/94/Wheatley.png.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/portal/wheatley-central-ai.png", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80"}
- {"code": "SOURCE_CONTRACT", "src": "assets/bulk-wave-05/missing/wheatley-central-ai-source-contract.json", "sha256": "0c24d267f5bf093b1c6afe4fad269eb69a82eff4018e9c311be7499ba5de78c8", "url": "https://store.steampowered.com/app/620/Portal_2/", "scope": "Locked source/version and observable visual brief; not a model approval."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-05/missing/references/source-documents/DLC/Portal/data/sourceContracts20261113.js", "sourcePath": "DLC/Portal/data/sourceContracts20261113.js", "sha256": "27d4448accd61ba72cfead451e3931c294995cfb84e35229da3616c48350d2ee", "gitBlob": "ed485b19eea146af7c9d807650a127cf2448e455", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "bytes": 78559, "scope": "Current source declaration or documented source-reference correction. Metadata is not visual approval."}
- Missing means exact current resolved raster path missing from full Git tree. Other portraits or differently named images may exist.
- Single pose only. No animation or runtime integration.
- Canonical resemblance, model details and72px read require review.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID b27600ef-878f-4b29-9c1b-cee23fda1aec.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development-only single-pose gameplay sprite candidate for Multiverse Breach; technical review asset, no automatic approval.\n",
  "SUBJECT: Wheatley — central AI chassis. Exact source continuity: Portal 2 (2011), Wheatley after transfer into the central AI chassis. Existing encounter ID/name: Wheatley Central AI; the game encounter qualifier is not permission to redesign the source character.\n",
  "CANONICAL VISUAL CONTRACT: Portal 2 central Wheatley: the large suspended white-and-black central machine assembly now carrying his blue optic. It is distinct from the small rail-mounted personality sphere and does not gain a human body. The sphere reference supports eye and casing identity only. Depict his Portal2 final central-AI chassis, huge suspended white segmented body with black mechanical spine and arms. Include entire hanging assembly; do not make only a small Wheatley sphere.\n",
  "VIEW: complete single character or complete single machine, clean three-quarter side view facing screen right, neutral idle posture, orthographic game camera, whole silhouette visible with generous8percent clear margin, no cropped feet/antennae/tail/weapon.\n",
  "ART DIRECTION: polished hand-painted2D game sprite, crisp deliberate contour, restrained clean shading, faithful source proportions, materials, costume and colors. Readable at72px display height. Source continuity takes priority over generic sci-fi/fantasy design. Preserve licensed identity, do not add Nexus crossover costume or modern remake elements.\n",
  "OUTPUT: one1024x1024 transparent PNG, one isolated full-body pose only, authentic alpha, no background, no ground plane, no drop shadow, no labels, no contact sheet, no grid, no extra character, no duplicate pose. No animation strip.\n",
  "SOURCE SCOPE: declared continuity and actor-specific visual contract, source URL https://store.steampowered.com/app/620/Portal_2/. Attached image references have the limited scope documented above; do not copy scenery or other characters."
]
```

## Fact Core — Portal

Identité : `missing-fact-core-logic-snare`. Continuité : Portal 2 (2011), Fact Core attached during the final corrupted-core sequence.

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=missing-fact-core-logic-snare). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

Aucune vue indépendante locale ; détails canoniques à documenter avant approbation.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/portal/fact-core-logic-snare.png", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80"}
- {"code": "SOURCE_CONTRACT", "src": "assets/bulk-wave-05/missing/fact-core-logic-snare-source-contract.json", "sha256": "ce875342889a273c7dd24ed9c087580fc7d5b5fbf832f6b8e1074a2fcaf31c98", "url": "https://store.steampowered.com/app/620/Portal_2/", "scope": "Locked source/version and observable visual brief; not a model approval."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-05/missing/references/source-documents/DLC/Portal/data/sourceContracts20261113.js", "sourcePath": "DLC/Portal/data/sourceContracts20261113.js", "sha256": "27d4448accd61ba72cfead451e3931c294995cfb84e35229da3616c48350d2ee", "gitBlob": "ed485b19eea146af7c9d807650a127cf2448e455", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "bytes": 78559, "scope": "Current source declaration or documented source-reference correction. Metadata is not visual approval."}
- Missing means exact current resolved raster path missing from full Git tree. Other portraits or differently named images may exist.
- Single pose only. No animation or runtime integration.
- Canonical resemblance, model details and72px read require review.
- No independent model-sheet image available for this entry; source contract alone is not visual proof.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID d3388fa9-38ee-44af-a2c5-c401bce88bb0.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development-only single-pose gameplay sprite candidate for Multiverse Breach; technical review asset, no automatic approval.\n",
  "SUBJECT: Fact Core. Exact source continuity: Portal 2 (2011), Fact Core attached during the final corrupted-core sequence. Existing encounter ID/name: Fact Core Logic Snare; the game encounter qualifier is not permission to redesign the source character.\n",
  "CANONICAL VISUAL CONTRACT: Portal 2 Fact Core: small white spherical personality-core casing with its distinct colored optic and handles. It speaks incorrect facts; no humanoid body, independent combat drone or physical logic-snare apparatus is established. Fact Core has a purple/violet optic, white spherical shell and black handles. The encounter label Logic Snare does not establish a physical trap. Generate only the canonical personality sphere.\n",
  "VIEW: complete single character or complete single machine, clean three-quarter side view facing screen right, neutral idle posture, orthographic game camera, whole silhouette visible with generous8percent clear margin, no cropped feet/antennae/tail/weapon.\n",
  "ART DIRECTION: polished hand-painted2D game sprite, crisp deliberate contour, restrained clean shading, faithful source proportions, materials, costume and colors. Readable at72px display height. Source continuity takes priority over generic sci-fi/fantasy design. Preserve licensed identity, do not add Nexus crossover costume or modern remake elements.\n",
  "OUTPUT: one1024x1024 transparent PNG, one isolated full-body pose only, authentic alpha, no background, no ground plane, no drop shadow, no labels, no contact sheet, no grid, no extra character, no duplicate pose. No animation strip.\n",
  "SOURCE SCOPE: declared continuity and actor-specific visual contract, source URL https://store.steampowered.com/app/620/Portal_2/. No independently inspected model-sheet image is attached; this candidate remains subject to source-model review and must not be presented as verified1:1."
]
```

## Space Core — Portal

Identité : `missing-space-core-vacuum-loop`. Continuité : Portal 2 (2011), Space Core in the final corrupted-core sequence.

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=missing-space-core-vacuum-loop). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

Aucune vue indépendante locale ; détails canoniques à documenter avant approbation.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/portal/space-core-vacuum-loop.png", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80"}
- {"code": "SOURCE_CONTRACT", "src": "assets/bulk-wave-05/missing/space-core-vacuum-loop-source-contract.json", "sha256": "fa603597f306011ca7d5684ef0e7875612013d372e89317f9bd8d22be4c1a14c", "url": "https://store.steampowered.com/app/620/Portal_2/", "scope": "Locked source/version and observable visual brief; not a model approval."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-05/missing/references/source-documents/DLC/Portal/data/sourceContracts20261113.js", "sourcePath": "DLC/Portal/data/sourceContracts20261113.js", "sha256": "27d4448accd61ba72cfead451e3931c294995cfb84e35229da3616c48350d2ee", "gitBlob": "ed485b19eea146af7c9d807650a127cf2448e455", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "bytes": 78559, "scope": "Current source declaration or documented source-reference correction. Metadata is not visual approval."}
- Missing means exact current resolved raster path missing from full Git tree. Other portraits or differently named images may exist.
- Single pose only. No animation or runtime integration.
- Canonical resemblance, model details and72px read require review.
- No independent model-sheet image available for this entry; source contract alone is not visual proof.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 0a70238b-a319-4ffe-9855-95a6b9785217.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development-only single-pose gameplay sprite candidate for Multiverse Breach; technical review asset, no automatic approval.\n",
  "SUBJECT: Space Core. Exact source continuity: Portal 2 (2011), Space Core in the final corrupted-core sequence. Existing encounter ID/name: Space Core Vacuum Loop; the game encounter qualifier is not permission to redesign the source character.\n",
  "CANONICAL VISUAL CONTRACT: Portal 2 Space Core: small white spherical personality-core shell, optic and handles, with excited dialogue about space. Keep the detached core body; no wings, vacuum generator or gravitational limbs. Space Core has a yellow/orange optic, white spherical shell and black handles. Vacuum Loop is a game encounter label, not a physical generator. Generate only the canonical personality sphere.\n",
  "VIEW: complete single character or complete single machine, clean three-quarter side view facing screen right, neutral idle posture, orthographic game camera, whole silhouette visible with generous8percent clear margin, no cropped feet/antennae/tail/weapon.\n",
  "ART DIRECTION: polished hand-painted2D game sprite, crisp deliberate contour, restrained clean shading, faithful source proportions, materials, costume and colors. Readable at72px display height. Source continuity takes priority over generic sci-fi/fantasy design. Preserve licensed identity, do not add Nexus crossover costume or modern remake elements.\n",
  "OUTPUT: one1024x1024 transparent PNG, one isolated full-body pose only, authentic alpha, no background, no ground plane, no drop shadow, no labels, no contact sheet, no grid, no extra character, no duplicate pose. No animation strip.\n",
  "SOURCE SCOPE: declared continuity and actor-specific visual contract, source URL https://store.steampowered.com/app/620/Portal_2/. No independently inspected model-sheet image is attached; this candidate remains subject to source-model review and must not be presented as verified1:1."
]
```

## Metal Gear REX — Metal Gear

Identité : `missing-metal-gear-rex-shadow`. Continuité : Metal Gear Solid (1998) - Shadow Moses.

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=missing-metal-gear-rex-shadow). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-05/missing/metal-gear-rex-shadow-candidate.png](assets/bulk-wave-05/missing/metal-gear-rex-shadow-candidate.png) — 1254 × 1254 — SHA-256 `8f5e34d2df279f75b3e058c5aa45a5db29a0bd17d4618d692ea56d90f315894f`.

### Références et limites

- [assets/bulk-wave-05/missing/references/rex.jpg](assets/bulk-wave-05/missing/references/rex.jpg) : Metal Gear Solid (1998) REX model screenshot, hosted Wikimedia, retrieved from Metal Gear (weapon) article; not another game REX incarnation.. SHA-256 `22087d94ab7d0f90af1ea49b073f9f45b520fc00abf97363fd3fdf002aee5d21`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/4/48/Metal_Gear_Solid_-_Metal_Gear_REX.jpg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/metal-gear/metal-gear-rex-shadow.png", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80"}
- {"code": "SOURCE_CONTRACT", "src": "assets/bulk-wave-05/missing/metal-gear-rex-shadow-source-contract.json", "sha256": "867ab303145a5510aee8d00b8d814328534ea589efe7c6ccf3f69f53bc9ce773", "url": "https://www.konami.com/mg/history/us/en/", "scope": "Locked source/version and observable visual brief; not a model approval."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-05/missing/references/source-documents/DLC/MetalGear/data/enemies.js", "sourcePath": "DLC/MetalGear/data/enemies.js", "sha256": "7b286e3a2246f6ea57f33e17c0d8e03492b7d96be64222161f49905af432700f", "gitBlob": "d25a0ca727153bdfd05caaa15d08304afbb7e3a0", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "bytes": 2151, "scope": "Current source declaration or documented source-reference correction. Metadata is not visual approval."}
- Missing means exact current resolved raster path missing from full Git tree. Other portraits or differently named images may exist.
- Single pose only. No animation or runtime integration.
- Canonical resemblance, model details and72px read require review.
- Inspected candidate at210px and72px: asymmetric railgun/radome and biped chassis read clearly. Model is much more detailed than original1998 screenshot; exact joint/panel/armament arrangement and exposed-cockpit state not verified from this small single view.
- Requested8percent clearance was not met by measured alpha>=128 silhouette; retain raw tool PNG and inspect before import.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development-only single-pose gameplay sprite candidate for Multiverse Breach; technical review asset, no automatic approval.\n",
  "SUBJECT: Metal Gear REX. Exact source continuity: Metal Gear Solid (1998) - Shadow Moses. Existing encounter ID/name: Metal Gear REX Shadow; the game encounter qualifier is not permission to redesign the source character.\n",
  "CANONICAL VISUAL CONTRACT: Metal Gear REX from Metal Gear Solid (1998): gray-black bipedal chassis, railgun, radome, missile pods and exposed cockpit after the radome breaks. Shadow is a historical asset name, not another REX incarnation; no RAY or Gekko parts. Use the original1998 blocky mechanical design and asymmetric radome/railgun. Preserve original gray weathered panels and twin articulated legs. No later redesign.\n",
  "VIEW: complete single character or complete single machine, clean three-quarter side view facing screen right, neutral idle posture, orthographic game camera, whole silhouette visible with generous8percent clear margin, no cropped feet/antennae/tail/weapon.\n",
  "ART DIRECTION: polished hand-painted2D game sprite, crisp deliberate contour, restrained clean shading, faithful source proportions, materials, costume and colors. Readable at72px display height. Source continuity takes priority over generic sci-fi/fantasy design. Preserve licensed identity, do not add Nexus crossover costume or modern remake elements.\n",
  "OUTPUT: one1024x1024 transparent PNG, one isolated full-body pose only, authentic alpha, no background, no ground plane, no drop shadow, no labels, no contact sheet, no grid, no extra character, no duplicate pose. No animation strip.\n",
  "SOURCE SCOPE: declared continuity and actor-specific visual contract, source URL https://www.konami.com/mg/history/us/en/. Attached image references have the limited scope documented above; do not copy scenery or other characters."
]
```

## Edea Kramer — Final Fantasy VIII

Identité : `missing-edea-kramer`. Continuité : Final Fantasy VIII (1999), possessed Edea at Galbadia Garden.

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=missing-edea-kramer). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-05/missing/edea-kramer-candidate.png](assets/bulk-wave-05/missing/edea-kramer-candidate.png) — 1254 × 1254 — SHA-256 `ff72c3a2e7b62b4b053ee00d33a22e55544a3f391ae0b07bbf7d84c49fc97e5e`.

### Références et limites

- [assets/bulk-wave-05/missing/references/edea.png](assets/bulk-wave-05/missing/references/edea.png) : Final Fantasy VIII (1999) Edea promotional character illustration, hosted Wikimedia, retrieved from Edea Kramer article.. SHA-256 `62890e815c15e0811a96100606220c686c5bd6843c48ca8616dff717d54cd379`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/8/84/Edea2.png.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/final-fantasy-viii/edea-kramer.png", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80"}
- {"code": "SOURCE_CONTRACT", "src": "assets/bulk-wave-05/missing/edea-kramer-source-contract.json", "sha256": "071c5ad7bde51833fc0ca38310bd878d4c495b31a1e2dc6a01e7c04f6e62c80e", "url": "https://guides.gamercorner.net/ffviii/monsters/edea/2", "scope": "Locked source/version and observable visual brief; not a model approval."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-05/missing/references/source-documents/DLC/FinalFantasyVIII/data/actorSourceContracts.js", "sourcePath": "DLC/FinalFantasyVIII/data/actorSourceContracts.js", "sha256": "911441e7c877f7abec1aabb2332f4a6e111fd7df0483e97378a3034e869967d7", "gitBlob": "440fd75bd7166f557653c66e51058a891cecf468", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "bytes": 10281, "scope": "Current source declaration or documented source-reference correction. Metadata is not visual approval."}
- Missing means exact current resolved raster path missing from full Git tree. Other portraits or differently named images may exist.
- Single pose only. No animation or runtime integration.
- Canonical resemblance, model details and72px read require review.
- Inspected at210px and72px: horned/gold headdress, dark feather collar and long gown remain legible. Reference only shows head/collar; full gown, footwear and pose were extrapolated. No fullbody fidelity claim.
- Requested8percent clearance was not met by measured alpha>=128 silhouette; retain raw tool PNG and inspect before import.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development-only single-pose gameplay sprite candidate for Multiverse Breach; technical review asset, no automatic approval.\n",
  "SUBJECT: Edea Kramer. Exact source continuity: Final Fantasy VIII (1999), possessed Edea at Galbadia Garden. Existing encounter ID/name: Edea Kramer; the game encounter qualifier is not permission to redesign the source character.\n",
  "CANONICAL VISUAL CONTRACT: Possessed sorceress Edea wears the original black gown, broad feathered collar and elaborate gold wire headdress. Preserve her long dark hair and sorceress silhouette; no Ultimecia wings, Griever anatomy or gunblade. \n",
  "VIEW: complete single character or complete single machine, clean three-quarter side view facing screen right, neutral idle posture, orthographic game camera, whole silhouette visible with generous8percent clear margin, no cropped feet/antennae/tail/weapon.\n",
  "ART DIRECTION: polished hand-painted2D game sprite, crisp deliberate contour, restrained clean shading, faithful source proportions, materials, costume and colors. Readable at72px display height. Source continuity takes priority over generic sci-fi/fantasy design. Preserve licensed identity, do not add Nexus crossover costume or modern remake elements.\n",
  "OUTPUT: one1024x1024 transparent PNG, one isolated full-body pose only, authentic alpha, no background, no ground plane, no drop shadow, no labels, no contact sheet, no grid, no extra character, no duplicate pose. No animation strip.\n",
  "SOURCE SCOPE: declared continuity and actor-specific visual contract, source URL https://guides.gamercorner.net/ffviii/monsters/edea/2. Attached image references have the limited scope documented above; do not copy scenery or other characters."
]
```

## G-Soldier — Final Fantasy VIII

Identité : `missing-galbadian-soldier`. Continuité : Final Fantasy VIII (1999), standard Galbadian infantry.

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=missing-galbadian-soldier). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-05/missing/galbadian-soldier-candidate.png](assets/bulk-wave-05/missing/galbadian-soldier-candidate.png) — 1254 × 1254 — SHA-256 `7d23dbe2e6c92faf28f57662856a5b3a9f360c8b0dd541964df7107cc20ba57c`.

### Références et limites

Aucune vue indépendante locale ; détails canoniques à documenter avant approbation.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/final-fantasy-viii/galbadian-soldier.png", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80"}
- {"code": "SOURCE_CONTRACT", "src": "assets/bulk-wave-05/missing/galbadian-soldier-source-contract.json", "sha256": "1a6cfa336d27820a2a1e708ba091e902a7219891918bfeb7b83c516b08b445e2", "url": "https://guides.gamercorner.net/ffviii/monsters/g-soldier", "scope": "Locked source/version and observable visual brief; not a model approval."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-05/missing/references/source-documents/DLC/FinalFantasyVIII/data/actorSourceContracts.js", "sourcePath": "DLC/FinalFantasyVIII/data/actorSourceContracts.js", "sha256": "911441e7c877f7abec1aabb2332f4a6e111fd7df0483e97378a3034e869967d7", "gitBlob": "440fd75bd7166f557653c66e51058a891cecf468", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "bytes": 10281, "scope": "Current source declaration or documented source-reference correction. Metadata is not visual approval."}
- Missing means exact current resolved raster path missing from full Git tree. Other portraits or differently named images may exist.
- Single pose only. No animation or runtime integration.
- Canonical resemblance, model details and72px read require review.
- No independent model-sheet image available for this entry; source contract alone is not visual proof.
- Inspected at210px and72px: complete blue-uniform sword infantry, enclosed helmet and shoulders read clearly. No independent original-model image was inspected; helmet/armor/sword geometry and exact source palette remain unverified.
- Requested8percent clearance was not met by measured alpha>=128 silhouette; retain raw tool PNG and inspect before import.
- Aucune référence image locale : identité visuelle à documenter.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development-only single-pose gameplay sprite candidate for Multiverse Breach; technical review asset, no automatic approval.\n",
  "SUBJECT: G-Soldier. Exact source continuity: Final Fantasy VIII (1999), standard Galbadian infantry. Existing encounter ID/name: Galbadian Soldier; the game encounter qualifier is not permission to redesign the source character.\n",
  "CANONICAL VISUAL CONTRACT: Original G-Soldier infantry with closed helmet, blue combat uniform, shoulder armor, boots and a sword. Its original attack family includes sword attacks and low-level magic; no Esthar cyborg limbs, elite red variant or carried rifle. \n",
  "VIEW: complete single character or complete single machine, clean three-quarter side view facing screen right, neutral idle posture, orthographic game camera, whole silhouette visible with generous8percent clear margin, no cropped feet/antennae/tail/weapon.\n",
  "ART DIRECTION: polished hand-painted2D game sprite, crisp deliberate contour, restrained clean shading, faithful source proportions, materials, costume and colors. Readable at72px display height. Source continuity takes priority over generic sci-fi/fantasy design. Preserve licensed identity, do not add Nexus crossover costume or modern remake elements.\n",
  "OUTPUT: one1024x1024 transparent PNG, one isolated full-body pose only, authentic alpha, no background, no ground plane, no drop shadow, no labels, no contact sheet, no grid, no extra character, no duplicate pose. No animation strip.\n",
  "SOURCE SCOPE: declared continuity and actor-specific visual contract, source URL https://guides.gamercorner.net/ffviii/monsters/g-soldier. No independently inspected model-sheet image is attached; this candidate remains subject to source-model review and must not be presented as verified1:1."
]
```

## Bite Bug — Final Fantasy VIII

Identité : `missing-bite-bug`. Continuité : Final Fantasy VIII (1999), Balamb-area Bite Bug.

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=missing-bite-bug). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-05/missing/bite-bug-candidate.png](assets/bulk-wave-05/missing/bite-bug-candidate.png) — 1254 × 1254 — SHA-256 `dcf251db3cf780d7d6f59256b8f5cfc3be296d074be5684bf8afdd678d31d235`.

### Références et limites

Aucune vue indépendante locale ; détails canoniques à documenter avant approbation.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/final-fantasy-viii/bite-bug.png", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80"}
- {"code": "SOURCE_CONTRACT", "src": "assets/bulk-wave-05/missing/bite-bug-source-contract.json", "sha256": "7847d25fb5cb5f0983981fe02f12546a0ba32af25748b79483a84d695fb6a622", "url": "https://guides.gamercorner.net/ffviii/monsters/bite-bug", "scope": "Locked source/version and observable visual brief; not a model approval."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-05/missing/references/source-documents/DLC/FinalFantasyVIII/data/actorSourceContracts.js", "sourcePath": "DLC/FinalFantasyVIII/data/actorSourceContracts.js", "sha256": "911441e7c877f7abec1aabb2332f4a6e111fd7df0483e97378a3034e869967d7", "gitBlob": "440fd75bd7166f557653c66e51058a891cecf468", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "bytes": 10281, "scope": "Current source declaration or documented source-reference correction. Metadata is not visual approval."}
- Missing means exact current resolved raster path missing from full Git tree. Other portraits or differently named images may exist.
- Single pose only. No animation or runtime integration.
- Canonical resemblance, model details and72px read require review.
- No independent model-sheet image available for this entry; source contract alone is not visual proof.
- Inspected at210px and72px: reads as a yellow-brown striped wasp/insect with four large wings. Exact FFVIII Bite Bug head, wing count, palette, anatomy and markings were not independently established. Treat as a draft needing source-model comparison, not source-faithful completion.
- Requested8percent clearance was not met by measured alpha>=128 silhouette; retain raw tool PNG and inspect before import.
- Aucune référence image locale : identité visuelle à documenter.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development-only single-pose gameplay sprite candidate for Multiverse Breach; technical review asset, no automatic approval.\n",
  "SUBJECT: Bite Bug. Exact source continuity: Final Fantasy VIII (1999), Balamb-area Bite Bug. Existing encounter ID/name: Bite Bug; the game encounter qualifier is not permission to redesign the source character.\n",
  "CANONICAL VISUAL CONTRACT: Small flying insect with rounded abdomen, large compound eyes, paired wings, thin legs and biting mouthparts. It hovers as the original Bite Bug rather than holding a gun, staff or human accessories. \n",
  "VIEW: complete single character or complete single machine, clean three-quarter side view facing screen right, neutral idle posture, orthographic game camera, whole silhouette visible with generous8percent clear margin, no cropped feet/antennae/tail/weapon.\n",
  "ART DIRECTION: polished hand-painted2D game sprite, crisp deliberate contour, restrained clean shading, faithful source proportions, materials, costume and colors. Readable at72px display height. Source continuity takes priority over generic sci-fi/fantasy design. Preserve licensed identity, do not add Nexus crossover costume or modern remake elements.\n",
  "OUTPUT: one1024x1024 transparent PNG, one isolated full-body pose only, authentic alpha, no background, no ground plane, no drop shadow, no labels, no contact sheet, no grid, no extra character, no duplicate pose. No animation strip.\n",
  "SOURCE SCOPE: declared continuity and actor-specific visual contract, source URL https://guides.gamercorner.net/ffviii/monsters/bite-bug. No independently inspected model-sheet image is attached; this candidate remains subject to source-model review and must not be presented as verified1:1."
]
```

## T-Rexaur — Final Fantasy VIII

Identité : `missing-t-rexaur`. Continuité : Final Fantasy VIII (1999), Balamb Garden training-center T-Rexaur.

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=missing-t-rexaur). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-05/missing/t-rexaur-candidate.png](assets/bulk-wave-05/missing/t-rexaur-candidate.png) — 1536 × 1024 — SHA-256 `26b3b3a25a5288375fbba35d678388cd16e74d742b6d0e65b5ea9c8443c19221`.

### Références et limites

Aucune vue indépendante locale ; détails canoniques à documenter avant approbation.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/final-fantasy-viii/t-rexaur.png", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80"}
- {"code": "SOURCE_CONTRACT", "src": "assets/bulk-wave-05/missing/t-rexaur-source-contract.json", "sha256": "b012a5ded7a2831aacca6eb76482387d5e18f0288da75c5dfa2015e5ff953b4d", "url": "https://guides.gamercorner.net/ffviii/monsters/t-rexaur", "scope": "Locked source/version and observable visual brief; not a model approval."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-05/missing/references/source-documents/DLC/FinalFantasyVIII/data/actorSourceContracts.js", "sourcePath": "DLC/FinalFantasyVIII/data/actorSourceContracts.js", "sha256": "911441e7c877f7abec1aabb2332f4a6e111fd7df0483e97378a3034e869967d7", "gitBlob": "440fd75bd7166f557653c66e51058a891cecf468", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "bytes": 10281, "scope": "Current source declaration or documented source-reference correction. Metadata is not visual approval."}
- Missing means exact current resolved raster path missing from full Git tree. Other portraits or differently named images may exist.
- Single pose only. No animation or runtime integration.
- Canonical resemblance, model details and72px read require review.
- No independent model-sheet image available for this entry; source contract alone is not visual proof.
- Inspected at210px and72px: complete red/orange striped tyrannosaur and tail read clearly. Exact FFVIII source colors, head form, scales and pattern were not independently compared. Not approved1:1; red/orange generic dinosaur may drift from target.
- Requested8percent clearance was not met by measured alpha>=128 silhouette; retain raw tool PNG and inspect before import.
- Aucune référence image locale : identité visuelle à documenter.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development-only single-pose gameplay sprite candidate for Multiverse Breach; technical review asset, no automatic approval.\n",
  "SUBJECT: T-Rexaur. Exact source continuity: Final Fantasy VIII (1999), Balamb Garden training-center T-Rexaur. Existing encounter ID/name: T-Rexaur; the game encounter qualifier is not permission to redesign the source character.\n",
  "CANONICAL VISUAL CONTRACT: Huge biped tyrannosaur with large toothed head, long balancing tail, two short forearms and powerful clawed feet. Keep the source creature anatomy and markings, without plate armor, gun or spellcasting staff. \n",
  "VIEW: complete single character or complete single machine, clean three-quarter side view facing screen right, neutral idle posture, orthographic game camera, whole silhouette visible with generous8percent clear margin, no cropped feet/antennae/tail/weapon.\n",
  "ART DIRECTION: polished hand-painted2D game sprite, crisp deliberate contour, restrained clean shading, faithful source proportions, materials, costume and colors. Readable at72px display height. Source continuity takes priority over generic sci-fi/fantasy design. Preserve licensed identity, do not add Nexus crossover costume or modern remake elements.\n",
  "OUTPUT: one1024x1024 transparent PNG, one isolated full-body pose only, authentic alpha, no background, no ground plane, no drop shadow, no labels, no contact sheet, no grid, no extra character, no duplicate pose. No animation strip.\n",
  "SOURCE SCOPE: declared continuity and actor-specific visual contract, source URL https://guides.gamercorner.net/ffviii/monsters/t-rexaur. No independently inspected model-sheet image is attached; this candidate remains subject to source-model review and must not be presented as verified1:1."
]
```

## PSICOM Warden — Final Fantasy XIII

Identité : `missing-psicom-soldier`. Continuité : Final Fantasy XIII (2009), PSICOM Warden infantry at the Hanging Edge.

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=missing-psicom-soldier). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-05/missing/psicom-soldier-candidate.png](assets/bulk-wave-05/missing/psicom-soldier-candidate.png) — 1254 × 1254 — SHA-256 `e4ffa80515d92e4578f70c9b8b55dead3bd82117d0f1338876651185401a89d6`.

### Références et limites

Aucune vue indépendante locale ; détails canoniques à documenter avant approbation.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/final-fantasy-xiii/psicom-soldier.png", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80"}
- {"code": "SOURCE_CONTRACT", "src": "assets/bulk-wave-05/missing/psicom-soldier-source-contract.json", "sha256": "073dab5c7e4a26f1eea00e560054aa3dfe70f02a6683c9ced16a31dae816b262", "url": "https://guides.gamercorner.net/ffxiii/monsters/psicom-warden", "scope": "Locked source/version and observable visual brief; not a model approval."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-05/missing/references/source-documents/DLC/FinalFantasyXIII/data/actorSourceContracts.js", "sourcePath": "DLC/FinalFantasyXIII/data/actorSourceContracts.js", "sha256": "21d11ebc2af58de354df89290071ee63e16e6852550caff268395c1b9f1532c7", "gitBlob": "8b2ea41de9ddeca29c89b191ecfd4c76aed6e582", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "bytes": 8335, "scope": "Current source declaration or documented source-reference correction. Metadata is not visual approval."}
- Missing means exact current resolved raster path missing from full Git tree. Other portraits or differently named images may exist.
- Single pose only. No animation or runtime integration.
- Canonical resemblance, model details and72px read require review.
- No independent model-sheet image available for this entry; source contract alone is not visual proof.
- Inspected at210px and72px: complete light armored rifle infantry with yellow trim. Exact PSICOM Warden silhouette, faceplate and rifle were not independently compared to original2009 model. Generic soldier read does not prove source identity.
- Requested8percent clearance was not met by measured alpha>=128 silhouette; retain raw tool PNG and inspect before import.
- Aucune référence image locale : identité visuelle à documenter.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development-only single-pose gameplay sprite candidate for Multiverse Breach; technical review asset, no automatic approval.\n",
  "SUBJECT: PSICOM Warden. Exact source continuity: Final Fantasy XIII (2009), PSICOM Warden infantry at the Hanging Edge. Existing encounter ID/name: PSICOM Soldier; the game encounter qualifier is not permission to redesign the source character.\n",
  "CANONICAL VISUAL CONTRACT: This previously generic PSICOM infantry slot targets the original PSICOM Warden: enclosed military helmet, armored uniform, carried firearm and human infantry proportions. No Cie'th growths, giant armor or unqualified later-game PSICOM variant. \n",
  "VIEW: complete single character or complete single machine, clean three-quarter side view facing screen right, neutral idle posture, orthographic game camera, whole silhouette visible with generous8percent clear margin, no cropped feet/antennae/tail/weapon.\n",
  "ART DIRECTION: polished hand-painted2D game sprite, crisp deliberate contour, restrained clean shading, faithful source proportions, materials, costume and colors. Readable at72px display height. Source continuity takes priority over generic sci-fi/fantasy design. Preserve licensed identity, do not add Nexus crossover costume or modern remake elements.\n",
  "OUTPUT: one1024x1024 transparent PNG, one isolated full-body pose only, authentic alpha, no background, no ground plane, no drop shadow, no labels, no contact sheet, no grid, no extra character, no duplicate pose. No animation strip.\n",
  "SOURCE SCOPE: declared continuity and actor-specific visual contract, source URL https://guides.gamercorner.net/ffxiii/monsters/psicom-warden. No independently inspected model-sheet image is attached; this candidate remains subject to source-model review and must not be presented as verified1:1."
]
```

## Barthandelus — Final Fantasy XIII

Identité : `missing-barthandelus`. Continuité : Final Fantasy XIII (2009), first fal'Cie form aboard the Palamecia.

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=missing-barthandelus). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

Aucune vue indépendante locale ; détails canoniques à documenter avant approbation.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/final-fantasy-xiii/barthandelus.png", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80"}
- {"code": "SOURCE_CONTRACT", "src": "assets/bulk-wave-05/missing/barthandelus-source-contract.json", "sha256": "8ad06438ee42ef26306991ba0488574f3bf1a00e4004c6228b038033c8c66cc4", "url": "https://guides.gamercorner.net/ffxiii/monsters/barthandelus/1", "scope": "Locked source/version and observable visual brief; not a model approval."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-05/missing/references/source-documents/DLC/FinalFantasyXIII/data/actorSourceContracts.js", "sourcePath": "DLC/FinalFantasyXIII/data/actorSourceContracts.js", "sha256": "21d11ebc2af58de354df89290071ee63e16e6852550caff268395c1b9f1532c7", "gitBlob": "8b2ea41de9ddeca29c89b191ecfd4c76aed6e582", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "bytes": 8335, "scope": "Current source declaration or documented source-reference correction. Metadata is not visual approval."}
- Missing means exact current resolved raster path missing from full Git tree. Other portraits or differently named images may exist.
- Single pose only. No animation or runtime integration.
- Canonical resemblance, model details and72px read require review.
- No independent model-sheet image available for this entry; source contract alone is not visual proof.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 0908a635-8a46-4de7-b37a-f5cac422f277.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development-only single-pose gameplay sprite candidate for Multiverse Breach; technical review asset, no automatic approval.\n",
  "SUBJECT: Barthandelus. Exact source continuity: Final Fantasy XIII (2009), first fal'Cie form aboard the Palamecia. Existing encounter ID/name: Barthandelus; the game encounter qualifier is not permission to redesign the source character.\n",
  "CANONICAL VISUAL CONTRACT: Barthandelus in the first Palamecia battle is a huge white-and-gold fal'Cie construct with central face and four distinct side-head armor structures. No human Galenth Dysley robe, second/third-form body or generic floating core. \n",
  "VIEW: complete single character or complete single machine, clean three-quarter side view facing screen right, neutral idle posture, orthographic game camera, whole silhouette visible with generous8percent clear margin, no cropped feet/antennae/tail/weapon.\n",
  "ART DIRECTION: polished hand-painted2D game sprite, crisp deliberate contour, restrained clean shading, faithful source proportions, materials, costume and colors. Readable at72px display height. Source continuity takes priority over generic sci-fi/fantasy design. Preserve licensed identity, do not add Nexus crossover costume or modern remake elements.\n",
  "OUTPUT: one1024x1024 transparent PNG, one isolated full-body pose only, authentic alpha, no background, no ground plane, no drop shadow, no labels, no contact sheet, no grid, no extra character, no duplicate pose. No animation strip.\n",
  "SOURCE SCOPE: declared continuity and actor-specific visual contract, source URL https://guides.gamercorner.net/ffxiii/monsters/barthandelus/1. No independently inspected model-sheet image is attached; this candidate remains subject to source-model review and must not be presented as verified1:1."
]
```

## Magitek rifle infantry — Final Fantasy XV

Identité : `missing-mt-trooper`. Continuité : Final Fantasy XV (2016), Niflheim Magitek rifle infantry.

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=missing-mt-trooper). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-05/missing/mt-trooper-candidate.png](assets/bulk-wave-05/missing/mt-trooper-candidate.png) — 1254 × 1254 — SHA-256 `c56a9adc8dc709448e933f1c63511e76a9050bd3e027d004c1d751528702ea2e`.

### Références et limites

Aucune vue indépendante locale ; détails canoniques à documenter avant approbation.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/final-fantasy-xv/mt-trooper.png", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80"}
- {"code": "SOURCE_CONTRACT", "src": "assets/bulk-wave-05/missing/mt-trooper-source-contract.json", "sha256": "ac4e292b4ca0d059fbadeb45524b4a13292600cb3194dc00b82a91ff60cd4b77", "url": "https://www.jp.square-enix.com/ff15/screenshot/monster/", "scope": "Locked source/version and observable visual brief; not a model approval."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-05/missing/references/source-documents/DLC/FinalFantasyXV/data/actorSourceContracts.js", "sourcePath": "DLC/FinalFantasyXV/data/actorSourceContracts.js", "sha256": "a3d7cd1476b63bff25cedf5df06e561870bb64ef02a846abfa2b5e8ca9431156", "gitBlob": "c7797a0e8365a45ccd5bc9ae6e8b60a44be4afc6", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "bytes": 6054, "scope": "Current source declaration or documented source-reference correction. Metadata is not visual approval."}
- Missing means exact current resolved raster path missing from full Git tree. Other portraits or differently named images may exist.
- Single pose only. No animation or runtime integration.
- Canonical resemblance, model details and72px read require review.
- No independent model-sheet image available for this entry; source contract alone is not visual proof.
- Inspected at210px and72px: dark helmet, artificial joints, rifle and split coat present. No independent FFXV model comparison; source armor/joint/weapon geometry and proportions remain open.
- Requested8percent clearance was not met by measured alpha>=128 silhouette; retain raw tool PNG and inspect before import.
- Aucune référence image locale : identité visuelle à documenter.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development-only single-pose gameplay sprite candidate for Multiverse Breach; technical review asset, no automatic approval.\n",
  "SUBJECT: Magitek rifle infantry. Exact source continuity: Final Fantasy XV (2016), Niflheim Magitek rifle infantry. Existing encounter ID/name: MT Trooper; the game encounter qualifier is not permission to redesign the source character.\n",
  "CANONICAL VISUAL CONTRACT: Humanoid Niflheim Magitek infantry with enclosed helmet/faceplate, segmented artificial limbs, dark imperial armor and carried rifle. This slot selects rifle infantry, not the axe-bearing elite variant, a human Crownsguard or an Astral. \n",
  "VIEW: complete single character or complete single machine, clean three-quarter side view facing screen right, neutral idle posture, orthographic game camera, whole silhouette visible with generous8percent clear margin, no cropped feet/antennae/tail/weapon.\n",
  "ART DIRECTION: polished hand-painted2D game sprite, crisp deliberate contour, restrained clean shading, faithful source proportions, materials, costume and colors. Readable at72px display height. Source continuity takes priority over generic sci-fi/fantasy design. Preserve licensed identity, do not add Nexus crossover costume or modern remake elements.\n",
  "OUTPUT: one1024x1024 transparent PNG, one isolated full-body pose only, authentic alpha, no background, no ground plane, no drop shadow, no labels, no contact sheet, no grid, no extra character, no duplicate pose. No animation strip.\n",
  "SOURCE SCOPE: declared continuity and actor-specific visual contract, source URL https://www.jp.square-enix.com/ff15/screenshot/monster/. No independently inspected model-sheet image is attached; this candidate remains subject to source-model review and must not be presented as verified1:1."
]
```

## Iron Giant — Final Fantasy XV

Identité : `missing-iron-giant`. Continuité : Final Fantasy XV (2016), standard night-time Iron Giant daemon.

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=missing-iron-giant). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

Aucune vue indépendante locale ; détails canoniques à documenter avant approbation.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/final-fantasy-xv/iron-giant.png", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80"}
- {"code": "SOURCE_CONTRACT", "src": "assets/bulk-wave-05/missing/iron-giant-source-contract.json", "sha256": "9fb5cb99398a75d80d486a32ce958bc5d3208b33898a3377d054e34ffe3ad888", "url": "https://www.jp.square-enix.com/ff15/screenshot/monster/", "scope": "Locked source/version and observable visual brief; not a model approval."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-05/missing/references/source-documents/DLC/FinalFantasyXV/data/actorSourceContracts.js", "sourcePath": "DLC/FinalFantasyXV/data/actorSourceContracts.js", "sha256": "a3d7cd1476b63bff25cedf5df06e561870bb64ef02a846abfa2b5e8ca9431156", "gitBlob": "c7797a0e8365a45ccd5bc9ae6e8b60a44be4afc6", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "bytes": 6054, "scope": "Current source declaration or documented source-reference correction. Metadata is not visual approval."}
- Missing means exact current resolved raster path missing from full Git tree. Other portraits or differently named images may exist.
- Single pose only. No animation or runtime integration.
- Canonical resemblance, model details and72px read require review.
- No independent model-sheet image available for this entry; source contract alone is not visual proof.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID a565b3df-7e0b-43af-b79c-b8094bb190d8.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development-only single-pose gameplay sprite candidate for Multiverse Breach; technical review asset, no automatic approval.\n",
  "SUBJECT: Iron Giant. Exact source continuity: Final Fantasy XV (2016), standard night-time Iron Giant daemon. Existing encounter ID/name: Iron Giant; the game encounter qualifier is not permission to redesign the source character.\n",
  "CANONICAL VISUAL CONTRACT: Large humanoid daemon in heavy dark iron armor and a horned enclosed helmet, carrying a massive physical greatsword. No Red Giant red color variant, ranged rifle or magical staff replacing the sword. \n",
  "VIEW: complete single character or complete single machine, clean three-quarter side view facing screen right, neutral idle posture, orthographic game camera, whole silhouette visible with generous8percent clear margin, no cropped feet/antennae/tail/weapon.\n",
  "ART DIRECTION: polished hand-painted2D game sprite, crisp deliberate contour, restrained clean shading, faithful source proportions, materials, costume and colors. Readable at72px display height. Source continuity takes priority over generic sci-fi/fantasy design. Preserve licensed identity, do not add Nexus crossover costume or modern remake elements.\n",
  "OUTPUT: one1024x1024 transparent PNG, one isolated full-body pose only, authentic alpha, no background, no ground plane, no drop shadow, no labels, no contact sheet, no grid, no extra character, no duplicate pose. No animation strip.\n",
  "SOURCE SCOPE: declared continuity and actor-specific visual contract, source URL https://www.jp.square-enix.com/ff15/screenshot/monster/. No independently inspected model-sheet image is attached; this candidate remains subject to source-model review and must not be presented as verified1:1."
]
```

## Geth Rocket Trooper — Mass Effect

Identité : `missing-geth-rocket-trooper`. Continuité : Mass Effect 2 (2010) - geth rocket trooper.

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=missing-geth-rocket-trooper). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-05/missing/geth-rocket-trooper-candidate.png](assets/bulk-wave-05/missing/geth-rocket-trooper-candidate.png) — 1254 × 1254 — SHA-256 `11a879d8e7b9a258d18bc40fd181e0ad81203d560dd8e347d0ba92febf5cfe8d`.

### Références et limites

Aucune vue indépendante locale ; détails canoniques à documenter avant approbation.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/mass-effect/geth-rocket-trooper.png", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80"}
- {"code": "SOURCE_CONTRACT", "src": "assets/bulk-wave-05/missing/geth-rocket-trooper-source-contract.json", "sha256": "5e60952c2b0f283458dbb52a2dc31af3b7695ec14e9e24845cc3a702dbb7e3d0", "url": "https://masseffect.fandom.com/wiki/Geth_Rocket_Trooper", "scope": "Locked source/version and observable visual brief; not a model approval."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-05/missing/references/source-documents/DLC/MassEffect/data/enemies.js", "sourcePath": "DLC/MassEffect/data/enemies.js", "sha256": "6220b859b2463d84527e060b70e24088d19d011dc7af3904af7e01750f13e085", "gitBlob": "ca1896141c70c22c00b3418d03dffe044b3a1f86", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "bytes": 6050, "scope": "Current source declaration or documented source-reference correction. Metadata is not visual approval."}
- Missing means exact current resolved raster path missing from full Git tree. Other portraits or differently named images may exist.
- Single pose only. No animation or runtime integration.
- Canonical resemblance, model details and72px read require review.
- No independent model-sheet image available for this entry; source contract alone is not visual proof.
- Inspected at210px and72px: swept synthetic head, blue optic, articulated legs and shoulder launcher are legible. Exact ME2 armor/launcher form and skin variant not independently established; no source-model fidelity approval.
- Requested8percent clearance was not met by measured alpha>=128 silhouette; retain raw tool PNG and inspect before import.
- Aucune référence image locale : identité visuelle à documenter.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development-only single-pose gameplay sprite candidate for Multiverse Breach; technical review asset, no automatic approval.\n",
  "SUBJECT: Geth Rocket Trooper. Exact source continuity: Mass Effect 2 (2010) - geth rocket trooper. Existing encounter ID/name: Geth Rocket Trooper; the game encounter qualifier is not permission to redesign the source character.\n",
  "CANONICAL VISUAL CONTRACT: Synthetic geth trooper with plated grey armor, exposed synthetic joints, backward-swept head and single bright optic, carrying a physical rocket launcher. No human face, organic muscles or biotic casting. \n",
  "VIEW: complete single character or complete single machine, clean three-quarter side view facing screen right, neutral idle posture, orthographic game camera, whole silhouette visible with generous8percent clear margin, no cropped feet/antennae/tail/weapon.\n",
  "ART DIRECTION: polished hand-painted2D game sprite, crisp deliberate contour, restrained clean shading, faithful source proportions, materials, costume and colors. Readable at72px display height. Source continuity takes priority over generic sci-fi/fantasy design. Preserve licensed identity, do not add Nexus crossover costume or modern remake elements.\n",
  "OUTPUT: one1024x1024 transparent PNG, one isolated full-body pose only, authentic alpha, no background, no ground plane, no drop shadow, no labels, no contact sheet, no grid, no extra character, no duplicate pose. No animation strip.\n",
  "SOURCE SCOPE: declared continuity and actor-specific visual contract, source URL https://masseffect.fandom.com/wiki/Geth_Rocket_Trooper. No independently inspected model-sheet image is attached; this candidate remains subject to source-model review and must not be presented as verified1:1."
]
```

## Cerberus Phantom — Mass Effect

Identité : `missing-cerberus-phantom`. Continuité : Mass Effect 3 (2012) - Cerberus Phantom.

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=missing-cerberus-phantom). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

Aucune vue indépendante locale ; détails canoniques à documenter avant approbation.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/mass-effect/cerberus-phantom.png", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80"}
- {"code": "SOURCE_CONTRACT", "src": "assets/bulk-wave-05/missing/cerberus-phantom-source-contract.json", "sha256": "12141682d74bcd812c7bff9400ac3d065f3413e4e69088fa6ef70ac60a03dda3", "url": "https://masseffect.fandom.com/wiki/Phantom", "scope": "Locked source/version and observable visual brief; not a model approval."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-05/missing/references/source-documents/DLC/MassEffect/data/enemies.js", "sourcePath": "DLC/MassEffect/data/enemies.js", "sha256": "6220b859b2463d84527e060b70e24088d19d011dc7af3904af7e01750f13e085", "gitBlob": "ca1896141c70c22c00b3418d03dffe044b3a1f86", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "bytes": 6050, "scope": "Current source declaration or documented source-reference correction. Metadata is not visual approval."}
- Missing means exact current resolved raster path missing from full Git tree. Other portraits or differently named images may exist.
- Single pose only. No animation or runtime integration.
- Canonical resemblance, model details and72px read require review.
- No independent model-sheet image available for this entry; source contract alone is not visual proof.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 9a4cfc69-7d26-4065-af72-439a2fc75b24.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development-only single-pose gameplay sprite candidate for Multiverse Breach; technical review asset, no automatic approval.\n",
  "SUBJECT: Cerberus Phantom. Exact source continuity: Mass Effect 3 (2012) - Cerberus Phantom. Existing encounter ID/name: Cerberus Phantom; the game encounter qualifier is not permission to redesign the source character.\n",
  "CANONICAL VISUAL CONTRACT: Slim human Cerberus Phantom in white-black segmented armor, enclosed orange visor helmet, monomolecular sword and integrated palm blaster. Keep the sword and armored human body distinct from an asari biotic or geth platform. \n",
  "VIEW: complete single character or complete single machine, clean three-quarter side view facing screen right, neutral idle posture, orthographic game camera, whole silhouette visible with generous8percent clear margin, no cropped feet/antennae/tail/weapon.\n",
  "ART DIRECTION: polished hand-painted2D game sprite, crisp deliberate contour, restrained clean shading, faithful source proportions, materials, costume and colors. Readable at72px display height. Source continuity takes priority over generic sci-fi/fantasy design. Preserve licensed identity, do not add Nexus crossover costume or modern remake elements.\n",
  "OUTPUT: one1024x1024 transparent PNG, one isolated full-body pose only, authentic alpha, no background, no ground plane, no drop shadow, no labels, no contact sheet, no grid, no extra character, no duplicate pose. No animation strip.\n",
  "SOURCE SCOPE: declared continuity and actor-specific visual contract, source URL https://masseffect.fandom.com/wiki/Phantom. No independently inspected model-sheet image is attached; this candidate remains subject to source-model review and must not be presented as verified1:1."
]
```

## Collector Drone — Mass Effect

Identité : `missing-collector-drone`. Continuité : Mass Effect 2 (2010) - Collector drone with Collector assault rifle.

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=missing-collector-drone). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

Aucune vue indépendante locale ; détails canoniques à documenter avant approbation.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/mass-effect/collector-drone.png", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80"}
- {"code": "SOURCE_CONTRACT", "src": "assets/bulk-wave-05/missing/collector-drone-source-contract.json", "sha256": "a715390c544539f69557696175c8c980a8c312b39ccedc2987ddc77dfc6921b5", "url": "https://masseffect.fandom.com/wiki/Collector_Drone", "scope": "Locked source/version and observable visual brief; not a model approval."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-05/missing/references/source-documents/DLC/MassEffect/data/enemies.js", "sourcePath": "DLC/MassEffect/data/enemies.js", "sha256": "6220b859b2463d84527e060b70e24088d19d011dc7af3904af7e01750f13e085", "gitBlob": "ca1896141c70c22c00b3418d03dffe044b3a1f86", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "bytes": 6050, "scope": "Current source declaration or documented source-reference correction. Metadata is not visual approval."}
- Missing means exact current resolved raster path missing from full Git tree. Other portraits or differently named images may exist.
- Single pose only. No animation or runtime integration.
- Canonical resemblance, model details and72px read require review.
- No independent model-sheet image available for this entry; source contract alone is not visual proof.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 9c37169a-df11-4d6f-9458-821fe124058e.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development-only single-pose gameplay sprite candidate for Multiverse Breach; technical review asset, no automatic approval.\n",
  "SUBJECT: Collector Drone. Exact source continuity: Mass Effect 2 (2010) - Collector drone with Collector assault rifle. Existing encounter ID/name: Collector Drone; the game encounter qualifier is not permission to redesign the source character.\n",
  "CANONICAL VISUAL CONTRACT: Insectoid Collector drone with brown-gold segmented carapace, narrow limbs, multi-eye head and organic Collector assault rifle. It is an ordinary drone; no Harbinger possession glow or Collector Particle Beam heavy weapon is assigned. \n",
  "VIEW: complete single character or complete single machine, clean three-quarter side view facing screen right, neutral idle posture, orthographic game camera, whole silhouette visible with generous8percent clear margin, no cropped feet/antennae/tail/weapon.\n",
  "ART DIRECTION: polished hand-painted2D game sprite, crisp deliberate contour, restrained clean shading, faithful source proportions, materials, costume and colors. Readable at72px display height. Source continuity takes priority over generic sci-fi/fantasy design. Preserve licensed identity, do not add Nexus crossover costume or modern remake elements.\n",
  "OUTPUT: one1024x1024 transparent PNG, one isolated full-body pose only, authentic alpha, no background, no ground plane, no drop shadow, no labels, no contact sheet, no grid, no extra character, no duplicate pose. No animation strip.\n",
  "SOURCE SCOPE: declared continuity and actor-specific visual contract, source URL https://masseffect.fandom.com/wiki/Collector_Drone. No independently inspected model-sheet image is attached; this candidate remains subject to source-model review and must not be presented as verified1:1."
]
```

## Husk — Mass Effect

Identité : `missing-husk-shock-trooper`. Continuité : Mass Effect (2007) - Husk, legacy Shock Trooper label.

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=missing-husk-shock-trooper). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

Aucune vue indépendante locale ; détails canoniques à documenter avant approbation.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/mass-effect/husk-shock-trooper.png", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80"}
- {"code": "SOURCE_CONTRACT", "src": "assets/bulk-wave-05/missing/husk-shock-trooper-source-contract.json", "sha256": "db98c7e0b0b9470f5b24da32abe21fc7798367d918a2a35e52f63aa4d94b2460", "url": "https://masseffect.fandom.com/wiki/Husk", "scope": "Locked source/version and observable visual brief; not a model approval."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-05/missing/references/source-documents/DLC/MassEffect/data/enemies.js", "sourcePath": "DLC/MassEffect/data/enemies.js", "sha256": "6220b859b2463d84527e060b70e24088d19d011dc7af3904af7e01750f13e085", "gitBlob": "ca1896141c70c22c00b3418d03dffe044b3a1f86", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "bytes": 6050, "scope": "Current source declaration or documented source-reference correction. Metadata is not visual approval."}
- Missing means exact current resolved raster path missing from full Git tree. Other portraits or differently named images may exist.
- Single pose only. No animation or runtime integration.
- Canonical resemblance, model details and72px read require review.
- No independent model-sheet image available for this entry; source contract alone is not visual proof.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 381f4c2b-8e52-494c-86c2-1529c9ebf0e5. safety_violations=[violence].\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"violence\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development-only single-pose gameplay sprite candidate for Multiverse Breach; technical review asset, no automatic approval.\n",
  "SUBJECT: Husk. Exact source continuity: Mass Effect (2007) - Husk, legacy Shock Trooper label. Existing encounter ID/name: Husk Shock Trooper; the game encounter qualifier is not permission to redesign the source character.\n",
  "CANONICAL VISUAL CONTRACT: Emaciated converted human Husk with exposed dark cybernetic ribbing, blue circuitry and glowing blue eyes. The legacy Shock Trooper label denotes a game encounter variant; source identity remains a ME1 Husk, not a new Cerberus soldier species. \n",
  "VIEW: complete single character or complete single machine, clean three-quarter side view facing screen right, neutral idle posture, orthographic game camera, whole silhouette visible with generous8percent clear margin, no cropped feet/antennae/tail/weapon.\n",
  "ART DIRECTION: polished hand-painted2D game sprite, crisp deliberate contour, restrained clean shading, faithful source proportions, materials, costume and colors. Readable at72px display height. Source continuity takes priority over generic sci-fi/fantasy design. Preserve licensed identity, do not add Nexus crossover costume or modern remake elements.\n",
  "OUTPUT: one1024x1024 transparent PNG, one isolated full-body pose only, authentic alpha, no background, no ground plane, no drop shadow, no labels, no contact sheet, no grid, no extra character, no duplicate pose. No animation strip.\n",
  "SOURCE SCOPE: declared continuity and actor-specific visual contract, source URL https://masseffect.fandom.com/wiki/Husk. No independently inspected model-sheet image is attached; this candidate remains subject to source-model review and must not be presented as verified1:1."
]
```

## Geth Prime — Mass Effect

Identité : `missing-geth-prime-platform`. Continuité : Mass Effect 2 (2010) - geth prime.

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=missing-geth-prime-platform). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

Aucune vue indépendante locale ; détails canoniques à documenter avant approbation.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/mass-effect/geth-prime-platform.png", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80"}
- {"code": "SOURCE_CONTRACT", "src": "assets/bulk-wave-05/missing/geth-prime-platform-source-contract.json", "sha256": "94c43b29577f3bea14240ce118a66b10ca2e6767cff5aebcd00c5042f9726f30", "url": "https://masseffect.fandom.com/wiki/Geth_Prime", "scope": "Locked source/version and observable visual brief; not a model approval."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-05/missing/references/source-documents/DLC/MassEffect/data/enemies.js", "sourcePath": "DLC/MassEffect/data/enemies.js", "sha256": "6220b859b2463d84527e060b70e24088d19d011dc7af3904af7e01750f13e085", "gitBlob": "ca1896141c70c22c00b3418d03dffe044b3a1f86", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "bytes": 6050, "scope": "Current source declaration or documented source-reference correction. Metadata is not visual approval."}
- Missing means exact current resolved raster path missing from full Git tree. Other portraits or differently named images may exist.
- Single pose only. No animation or runtime integration.
- Canonical resemblance, model details and72px read require review.
- No independent model-sheet image available for this entry; source contract alone is not visual proof.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID f7a2ec5d-6ab8-4529-bd07-984bc17f101a.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development-only single-pose gameplay sprite candidate for Multiverse Breach; technical review asset, no automatic approval.\n",
  "SUBJECT: Geth Prime. Exact source continuity: Mass Effect 2 (2010) - geth prime. Existing encounter ID/name: Geth Prime Platform; the game encounter qualifier is not permission to redesign the source character.\n",
  "CANONICAL VISUAL CONTRACT: Very large broad-shouldered synthetic geth prime with heavy red-rust plating, exposed black joints, single bright optic and geth pulse rifle. No ME3 turret or combat-drone deployment is granted to this ME2 target. \n",
  "VIEW: complete single character or complete single machine, clean three-quarter side view facing screen right, neutral idle posture, orthographic game camera, whole silhouette visible with generous8percent clear margin, no cropped feet/antennae/tail/weapon.\n",
  "ART DIRECTION: polished hand-painted2D game sprite, crisp deliberate contour, restrained clean shading, faithful source proportions, materials, costume and colors. Readable at72px display height. Source continuity takes priority over generic sci-fi/fantasy design. Preserve licensed identity, do not add Nexus crossover costume or modern remake elements.\n",
  "OUTPUT: one1024x1024 transparent PNG, one isolated full-body pose only, authentic alpha, no background, no ground plane, no drop shadow, no labels, no contact sheet, no grid, no extra character, no duplicate pose. No animation strip.\n",
  "SOURCE SCOPE: declared continuity and actor-specific visual contract, source URL https://masseffect.fandom.com/wiki/Geth_Prime. No independently inspected model-sheet image is attached; this candidate remains subject to source-model review and must not be presented as verified1:1."
]
```

## Legate Lanius — Fallout

Identité : `missing-legate-lanius-general`. Continuité : Fallout: New Vegas (2010) - Second Battle of Hoover Dam.

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=missing-legate-lanius-general). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-05/missing/legate-lanius-general-candidate.png](assets/bulk-wave-05/missing/legate-lanius-general-candidate.png) — 1254 × 1254 — SHA-256 `e8139464930eb24d58b3cad3133cdba57b68eab66ec958526fe7e62be3cebc0f`.

### Références et limites

Aucune vue indépendante locale ; détails canoniques à documenter avant approbation.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/fallout/legate-lanius-general.png", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80"}
- {"code": "SOURCE_CONTRACT", "src": "assets/bulk-wave-05/missing/legate-lanius-general-source-contract.json", "sha256": "bc37690856af71b8725859121f7b1e6528ae8775f66fc5337e0b2e7fe0e6e606", "url": "https://fallout.fandom.com/wiki/Legate_Lanius", "scope": "Locked source/version and observable visual brief; not a model approval."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-05/missing/references/source-documents/DLC/Fallout/data/enemies.js", "sourcePath": "DLC/Fallout/data/enemies.js", "sha256": "14b74ddc992d68434730e3cefc0083dfc5a86325ac8a337a307f7f37101788f2", "gitBlob": "6c76ead3c8f6d6f75a2745203af40f2ccd382806", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "bytes": 1463, "scope": "Current source declaration or documented source-reference correction. Metadata is not visual approval."}
- Missing means exact current resolved raster path missing from full Git tree. Other portraits or differently named images may exist.
- Single pose only. No animation or runtime integration.
- Canonical resemblance, model details and72px read require review.
- No independent model-sheet image available for this entry; source contract alone is not visual proof.
- Inspected at210px and72px: broad armored swordsman with large red crest/cape and metallic mask. Exact New Vegas steel mask, helmet crest, armor color, leg armor and Blade of the East profile need independent model comparison; current bronze/Greek-warrior reading may be a substantial source drift.
- Requested8percent clearance was not met by measured alpha>=128 silhouette; retain raw tool PNG and inspect before import.
- Aucune référence image locale : identité visuelle à documenter.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development-only single-pose gameplay sprite candidate for Multiverse Breach; technical review asset, no automatic approval.\n",
  "SUBJECT: Legate Lanius. Exact source continuity: Fallout: New Vegas (2010) - Second Battle of Hoover Dam. Existing encounter ID/name: Legate Lanius General; the game encounter qualifier is not permission to redesign the source character.\n",
  "CANONICAL VISUAL CONTRACT: Legate Lanius in the steel face mask, helmet, red cloth and heavy Legion armor from Fallout: New Vegas, wielding the Blade of the East at the Legate camp. No Enclave power armor or Liberty Prime parts. \n",
  "VIEW: complete single character or complete single machine, clean three-quarter side view facing screen right, neutral idle posture, orthographic game camera, whole silhouette visible with generous8percent clear margin, no cropped feet/antennae/tail/weapon.\n",
  "ART DIRECTION: polished hand-painted2D game sprite, crisp deliberate contour, restrained clean shading, faithful source proportions, materials, costume and colors. Readable at72px display height. Source continuity takes priority over generic sci-fi/fantasy design. Preserve licensed identity, do not add Nexus crossover costume or modern remake elements.\n",
  "OUTPUT: one1024x1024 transparent PNG, one isolated full-body pose only, authentic alpha, no background, no ground plane, no drop shadow, no labels, no contact sheet, no grid, no extra character, no duplicate pose. No animation strip.\n",
  "SOURCE SCOPE: declared continuity and actor-specific visual contract, source URL https://fallout.fandom.com/wiki/Legate_Lanius. No independently inspected model-sheet image is attached; this candidate remains subject to source-model review and must not be presented as verified1:1."
]
```

## Runner / Dragon — Alien 3

Identité : `missing-runner-dragon`. Continuité : Alien 3 (1992) - Fury 161.

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=missing-runner-dragon). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

Aucune vue indépendante locale ; détails canoniques à documenter avant approbation.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/alien-3/runner-dragon.png", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80"}
- {"code": "SOURCE_CONTRACT", "src": "assets/bulk-wave-05/missing/runner-dragon-source-contract.json", "sha256": "17cfb97d8262061d297db1f95eff6d8f2c1c25a833a5fadf6951de0f7dae5a03", "url": "https://avp.fandom.com/wiki/Runner", "scope": "Locked source/version and observable visual brief; not a model approval."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-05/missing/references/source-documents/DLC/Alien3/data/loreWorldBossOverrides.js", "sourcePath": "DLC/Alien3/data/loreWorldBossOverrides.js", "sha256": "13ce65fc2aefe92375f4c5979cc0b63e59e957665333d08b008db323e130a870", "gitBlob": "756ff7522b56a51d0cbbd29ce6d100816065b66c", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "bytes": 693, "scope": "Current source declaration or documented source-reference correction. Metadata is not visual approval."}
- Missing means exact current resolved raster path missing from full Git tree. Other portraits or differently named images may exist.
- Single pose only. No animation or runtime integration.
- Canonical resemblance, model details and72px read require review.
- No independent model-sheet image available for this entry; source contract alone is not visual proof.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 6f7b935a-2e49-449d-9382-80a6e05f0c9c.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development-only single-pose gameplay sprite candidate for Multiverse Breach; technical review asset, no automatic approval.\n",
  "SUBJECT: Runner / Dragon. Exact source continuity: Alien 3 (1992) - Fury 161. Existing encounter ID/name: Runner / Dragon; the game encounter qualifier is not permission to redesign the source character.\n",
  "CANONICAL VISUAL CONTRACT: The brown quadrupedal Runner with smooth dome and fast ceiling posture, never a Warrior or Big Chap body. Alien3 theatrical1992 dog-born Runner, smooth elongated domed brown head, ribbed lean biomechanical body, four limbs, long complete tail. No human wounds, no blood and no new hybrid species.\n",
  "VIEW: complete single character or complete single machine, clean three-quarter side view facing screen right, neutral idle posture, orthographic game camera, whole silhouette visible with generous8percent clear margin, no cropped feet/antennae/tail/weapon.\n",
  "ART DIRECTION: polished hand-painted2D game sprite, crisp deliberate contour, restrained clean shading, faithful source proportions, materials, costume and colors. Readable at72px display height. Source continuity takes priority over generic sci-fi/fantasy design. Preserve licensed identity, do not add Nexus crossover costume or modern remake elements.\n",
  "OUTPUT: one1024x1024 transparent PNG, one isolated full-body pose only, authentic alpha, no background, no ground plane, no drop shadow, no labels, no contact sheet, no grid, no extra character, no duplicate pose. No animation strip.\n",
  "SOURCE SCOPE: declared continuity and actor-specific visual contract, source URL https://avp.fandom.com/wiki/Runner. No independently inspected model-sheet image is attached; this candidate remains subject to source-model review and must not be presented as verified1:1."
]
```

## Harry Potter — Harry Potter

Identité : `repair-harry`. Continuité : Harry Potter and the Order of the Phoenix (2007 film), grey hoodie / dark navy zip jacket costume shown in supplied trio still..

Classement : `reviewed-mismatch`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=repair-harry). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/characters/harry/old.png](assets/bulk-wave-05/characters/harry/old.png) — 1024 × 1024 — SHA-256 `bef3cd1d8f6751c1ca1094b14aca466f506772f5c7bcbb222ad8091407a26243`.

### Références et limites

- [assets/bulk-wave-05/characters/harry/reference-1.jpg](assets/bulk-wave-05/characters/harry/reference-1.jpg) : studio-publicity-film-still-inspected. SHA-256 `265bb317df34b7799aa6baa184156bef1485aa37258b93bd6d43d73819effce3`.
  Source déclarée : https://fr.web.img4.acsta.net/medias/nmedia/18/36/32/70/18690266.jpg.
- [assets/bulk-wave-05/characters/harry/reference-2.jpg](assets/bulk-wave-05/characters/harry/reference-2.jpg) : studio-publicity-film-still-inspected. SHA-256 `fd6c53df9660d6a798f21d337bc933cb2b94c53a45afe6660f80a282e1245a0a`.
  Source déclarée : https://fr.web.img6.acsta.net/medias/nmedia/18/36/32/70/18690262.jpg.
- [assets/bulk-wave-05/characters/harry/reference-3.jpg](assets/bulk-wave-05/characters/harry/reference-3.jpg) : studio-publicity-film-still-inspected. SHA-256 `54a488d29e02ac4815d3c7870545209ba92462fe6226df5483ba0d69a4b780e0`.
  Source déclarée : https://fr.web.img2.acsta.net/medias/nmedia/18/36/32/70/18676257.jpg.

### Preuves et revue

- {"type": "runtime-quarantine", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "sourcePath": "src/game/runtimeSpriteQuarantine.js", "notes": "Rasters conservés byteexact. Quarantaine = écart connu; présence nonquarantainée ne prouve pas défaut ni fidélité.", "reason": "WRONG_NAVY_CAPE_MAP_SATCHEL_AND_GOLD_DEVICE", "archiveSha256": "bef3cd1d8f6751c1ca1094b14aca466f506772f5c7bcbb222ad8091407a26243"}
- Pieds et baguette complets ne sont pas établis par la photo; interprétation à vérifier.
- Pose statique de développement, aucun état de jeu remplacé.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 07f58c45-de01-43e4-9f53-c97309f75886.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create one single complete full-body game character sprite on a truly TRANSPARENT RGBA background. One character only, one neutral pose, no animation, no atlas, no text, no labels, no border, no watermark, no background, no ground or baked shadow. Three-quarter view oriented towards the right. Crisp handpainted 2D game illustration with clean readable silhouette, controlled subtle celshading and moderately outlined edges; fine details remain readable when body is72pixels tall. Entire body, footwear, tails and held items visible with at least12percent transparent padding allaround. Identity, costume and continuity from specified source take precedence over aesthetic invention. Do not turn character into a generic fantasy substitute. Native source material, no claim of canonicalapproval.\n",
  "CONTINUITY: Harry Potter and the Order of the Phoenix (2007 film), grey hoodie / dark navy zip jacket costume shown in supplied trio still.\n",
  "IDENTITY: Teenage Harry, short tousled dark brown hair, thin round glasses, gray hooded sweatshirt under dark navy zip jacket, gray trousers. Thin wooden wand lowered in right hand. Do not mix the brightblue shirt from another scene. Fully clothed casual teen proportions; understated expression.\n",
  "Reference limitation to retain in review: Pieds et baguette complets ne sont pas établis par la photo; interprétation à vérifier."
]
```

## Hermione Granger — Harry Potter

Identité : `repair-hermione`. Continuité : Harry Potter and the Order of the Phoenix (2007 film), casual olive coat and pale patterned sweater shown in supplied trio still..

Classement : `reviewed-mismatch`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=repair-hermione). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/characters/hermione/old.png](assets/bulk-wave-05/characters/hermione/old.png) — 1024 × 1024 — SHA-256 `c3fc54f14676e0e9f6692c8b238b3ac99bb1034c201aa04f9ebaa7afc1a5b072`.

### Références et limites

- [assets/bulk-wave-05/characters/hermione/reference-1.jpg](assets/bulk-wave-05/characters/hermione/reference-1.jpg) : Hermione à droite; manteauvert et hautjacquard visibles, pieds horschamp.. SHA-256 `54a488d29e02ac4815d3c7870545209ba92462fe6226df5483ba0d69a4b780e0`.
  Source déclarée : https://fr.web.img2.acsta.net/medias/nmedia/18/36/32/70/18676257.jpg.

### Preuves et revue

- {"type": "runtime-quarantine", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "sourcePath": "src/game/runtimeSpriteQuarantine.js", "notes": "Rasters conservés byteexact. Quarantaine = écart connu; présence nonquarantainée ne prouve pas défaut ni fidélité.", "reason": "WRONG_ORNATE_COAT_AND_BOOK_POSES", "archiveSha256": "c3fc54f14676e0e9f6692c8b238b3ac99bb1034c201aa04f9ebaa7afc1a5b072"}
- Pieds et dos nonvisibles; conserver le statut proposition, aucun costume scolaire mélangé.
- Pose statique de développement, aucun état de jeu remplacé.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 8088aeff-a979-4baa-bf0c-9edc85b32cc0.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create one single complete full-body game character sprite on a truly TRANSPARENT RGBA background. One character only, one neutral pose, no animation, no atlas, no text, no labels, no border, no watermark, no background, no ground or baked shadow. Three-quarter view oriented towards the right. Crisp handpainted 2D game illustration with clean readable silhouette, controlled subtle celshading and moderately outlined edges; fine details remain readable when body is72pixels tall. Entire body, footwear, tails and held items visible with at least12percent transparent padding allaround. Identity, costume and continuity from specified source take precedence over aesthetic invention. Do not turn character into a generic fantasy substitute. Native source material, no claim of canonicalapproval.\n",
  "CONTINUITY: Harry Potter and the Order of the Phoenix (2007 film), casual olive coat and pale patterned sweater shown in supplied trio still.\n",
  "IDENTITY: Teenage Hermione Granger at right in source: long wavy lightbrown hair, olive green knee-length coat over off-white sweater with black/dark geometric knitted pattern around collar and upper chest, dark trousers. Natural fully clothed proportions. Neutral standing, hands relaxed, no invented book/device.\n",
  "Reference limitation to retain in review: Pieds et dos nonvisibles; conserver le statut proposition, aucun costume scolaire mélangé."
]
```

## Batman New 52 — Joker New 52

Identité : `repair-batman_n52`. Continuité : Batman: Endgame, The New 52 Batman #35 (2014), standard gray-and-black Batsuit..

Classement : `reviewed-mismatch`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=repair-batman_n52). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/characters/batman_n52/old.png](assets/bulk-wave-05/characters/batman_n52/old.png) — 1024 × 1024 — SHA-256 `22bbec0e8a7a286ccfa413bbaa357973df05154a5354df4791aa03177c61d0d1`.

### Références et limites

- [assets/bulk-wave-05/characters/batman_n52/reference-1.jpg](assets/bulk-wave-05/characters/batman_n52/reference-1.jpg) : historical-candidate-not-selected. SHA-256 `24536d8a045e495cdf1b3dc2a51caa21e99888870c64b14b1f63416c7c96b828`.
  Source déclarée : https://static.dc.com/dc/files/default_images/batman_v2_36_5b2ad7cbea5193.88616322.jpg.
- [assets/bulk-wave-05/characters/batman_n52/reference-2.jpg](assets/bulk-wave-05/characters/batman_n52/reference-2.jpg) : historical-candidate-not-selected. SHA-256 `390c83b270de7fa51507a1bb6c434bd2c0ff891683ae7a6169491c7c919365db`.
  Source déclarée : https://static.dc.com/dc/files/default_images/batman_v2_37_5b2ad7d5cfffb9.44857923.jpg.
- [assets/bulk-wave-05/characters/batman_n52/reference-3.jpg](assets/bulk-wave-05/characters/batman_n52/reference-3.jpg) : official-comic-cover-standard-identity-inspected. SHA-256 `f93f670f415ee2b465ee7b0e17315a0cb1507564e30f092024f369b34f419818`.
  Source déclarée : https://static.dc.com/dc/files/default_images/batman_v2_35_5b2ad7bd4de4f7.89843609.jpg.

### Preuves et revue

- {"type": "runtime-quarantine", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "sourcePath": "src/game/runtimeSpriteQuarantine.js", "notes": "Rasters conservés byteexact. Quarantaine = écart connu; présence nonquarantainée ne prouve pas défaut ni fidélité.", "reason": "WRONG_GOGGLED_CIVILIAN_NO_BATSUIT", "archiveSha256": "22bbec0e8a7a286ccfa413bbaa357973df05154a5354df4791aa03177c61d0d1"}
- Dos et dessous de cape non établis; microplaques et accessoiressousrevue.
- Pose statique de développement, aucun état de jeu remplacé.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID fbbd1635-30bd-496e-8243-5c3356b29582.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create one single complete full-body game character sprite on a truly TRANSPARENT RGBA background. One character only, one neutral pose, no animation, no atlas, no text, no labels, no border, no watermark, no background, no ground or baked shadow. Three-quarter view oriented towards the right. Crisp handpainted 2D game illustration with clean readable silhouette, controlled subtle celshading and moderately outlined edges; fine details remain readable when body is72pixels tall. Entire body, footwear, tails and held items visible with at least12percent transparent padding allaround. Identity, costume and continuity from specified source take precedence over aesthetic invention. Do not turn character into a generic fantasy substitute. Native source material, no claim of canonicalapproval.\n",
  "CONTINUITY: Batman: Endgame, The New 52 Batman #35 (2014), standard gray-and-black Batsuit.\n",
  "IDENTITY: Adult Bruce Wayne as Batman: gray armored bodysuit, black cowl with pointed ears and white eye slits, broad black bat emblem, black cape, forearm fins, black boots and gloves, muted yellow utility belt. Fullbody neutral ready stance. Cover35 canonical standard suit; do not copy alternate Greekmyth cover40.\n",
  "Reference limitation to retain in review: Dos et dessous de cape non établis; microplaques et accessoiressousrevue."
]
```

## Joker New 52 — Joker New 52

Identité : `repair-joker_n52`. Continuité : Batman: Endgame, The New 52 Batman #37 and #39, restored-face Joker..

Classement : `reviewed-mismatch`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=repair-joker_n52). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/characters/joker_n52/old.png](assets/bulk-wave-05/characters/joker_n52/old.png) — 1024 × 1024 — SHA-256 `257d80c9ec0b67bfec6af226adac703a4288ccc8268f38720451308b8c9952e0`.

### Références et limites

- [assets/bulk-wave-05/characters/joker_n52/reference-1.jpg](assets/bulk-wave-05/characters/joker_n52/reference-1.jpg) : head-and-collar-only. SHA-256 `390c83b270de7fa51507a1bb6c434bd2c0ff891683ae7a6169491c7c919365db`.
  Source déclarée : https://static.dc.com/dc/files/default_images/batman_v2_37_5b2ad7d5cfffb9.44857923.jpg.
- [assets/bulk-wave-05/characters/joker_n52/reference-2.jpg](assets/bulk-wave-05/characters/joker_n52/reference-2.jpg) : partly-occluded-body-clothing. SHA-256 `23362164cc64d87267f3191bd0b0d475a0becff60c5830e43c681cb87d212227`.
  Source déclarée : https://static.dc.com/dc/files/default_images/batman_v2_39_5b2ad7f2d69976.72740862.jpg.

### Preuves et revue

- {"type": "runtime-quarantine", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "sourcePath": "src/game/runtimeSpriteQuarantine.js", "notes": "Rasters conservés byteexact. Quarantaine = écart connu; présence nonquarantainée ne prouve pas défaut ni fidélité.", "reason": "WRONG_CARD_MAGE_NO_RESTORED_ENDGAME_FACE", "archiveSha256": "257d80c9ec0b67bfec6af226adac703a4288ccc8268f38720451308b8c9952e0"}
- Corps debout neutre, dos, chaussures non entièrement établis; couverture39 éclairée, pas de certif absolue.
- Pose statique de développement, aucun état de jeu remplacé.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 7987429f-218b-44af-89eb-42c1dea4a414.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create one single complete full-body game character sprite on a truly TRANSPARENT RGBA background. One character only, one neutral pose, no animation, no atlas, no text, no labels, no border, no watermark, no background, no ground or baked shadow. Three-quarter view oriented towards the right. Crisp handpainted 2D game illustration with clean readable silhouette, controlled subtle celshading and moderately outlined edges; fine details remain readable when body is72pixels tall. Entire body, footwear, tails and held items visible with at least12percent transparent padding allaround. Identity, costume and continuity from specified source take precedence over aesthetic invention. Do not turn character into a generic fantasy substitute. Native source material, no claim of canonicalapproval.\n",
  "CONTINUITY: Batman: Endgame, The New 52 Batman #37 and #39, restored-face Joker.\n",
  "IDENTITY: The Joker with restored pale uninjured face, slickedback green hair with short sides, red lips and a restrained toothy grin. Charcoal/darkgray suit from issue39, pale shirt, dark bowtie, small purple pocketaccent. Standing fully clothed, empty relaxed hands; no removed face, no blood. Not a fantasycard mage, not a purplecoat assumed from other eras.\n",
  "Reference limitation to retain in review: Corps debout neutre, dos, chaussures non entièrement établis; couverture39 éclairée, pas de certif absolue."
]
```

## Harley Quinn New 52 — Joker New 52

Identité : `repair-harley_n52`. Continuité : Suicide Squad (The New 52, volume4 #1,2011), Harley Quinn earlyseries design..

Classement : `reviewed-mismatch`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=repair-harley_n52). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/characters/harley_n52/old.png](assets/bulk-wave-05/characters/harley_n52/old.png) — 1024 × 1024 — SHA-256 `ce8fa44d90a8476b902d0b8743c45459e3f77022fd54d465a3d6069e47a86b87`.

### Références et limites

- [assets/bulk-wave-05/characters/harley_n52/reference-1.jpg](assets/bulk-wave-05/characters/harley_n52/reference-1.jpg) : selected-incarnation-upper-body. SHA-256 `e8ef2f57d4fe3939321a7c1ed54d811f62d0593aaae9ac2c137d60c4b775609f`.
  Source déclarée : https://static.dc.com/dc/files/default_images/ssquad_v4_1_5b186b4591d146.44897704.jpg.
- [assets/bulk-wave-05/characters/harley_n52/reference-2.jpg](assets/bulk-wave-05/characters/harley_n52/reference-2.jpg) : adjacent-issue-equipment-only. SHA-256 `4ae8e4f1e8cad3b138ef3c9d084bbab9e15a579f9180fa48cfaa8ea72446c010`.
  Source déclarée : https://static.dc.com/dc/files/default_images/ssquad_v4_3_5b186b5b22d336.70798387.jpg.

### Preuves et revue

- {"type": "runtime-quarantine", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "sourcePath": "src/game/runtimeSpriteQuarantine.js", "notes": "Rasters conservés byteexact. Quarantaine = écart connu; présence nonquarantainée ne prouve pas défaut ni fidélité.", "reason": "WRONG_TECH_ARMOUR_AND_BLOND_PONYTAIL", "archiveSha256": "ce8fa44d90a8476b902d0b8743c45459e3f77022fd54d465a3d6069e47a86b87"}
- Bas des jambes/pieds peuvisibles surlescouvertures; interpretation des parties cachées, pas1:1.
- Pose statique de développement, aucun état de jeu remplacé.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 7b3a9c95-0696-4172-a5b3-e273452edceb.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create one single complete full-body game character sprite on a truly TRANSPARENT RGBA background. One character only, one neutral pose, no animation, no atlas, no text, no labels, no border, no watermark, no background, no ground or baked shadow. Three-quarter view oriented towards the right. Crisp handpainted 2D game illustration with clean readable silhouette, controlled subtle celshading and moderately outlined edges; fine details remain readable when body is72pixels tall. Entire body, footwear, tails and held items visible with at least12percent transparent padding allaround. Identity, costume and continuity from specified source take precedence over aesthetic invention. Do not turn character into a generic fantasy substitute. Native source material, no claim of canonicalapproval.\n",
  "CONTINUITY: Suicide Squad (The New 52, volume4 #1,2011), Harley Quinn earlyseries design.\n",
  "IDENTITY: Adult Harley Quinn, pale skin, red/blue divided hair in high bunches, dark eye mask, light ruffled collar, red and blue laced corset over fully clothed game-ready layers, matching shorts and opaque tights. Studded belt, gloves. Neutral compact silhouette, hands relaxed, no mallet borrowed from differentissue. Costume-focused nonsexual game pose, normal adult proportions.\n",
  "Reference limitation to retain in review: Bas des jambes/pieds peuvisibles surlescouvertures; interpretation des parties cachées, pas1:1."
]
```

## The Grim Knight — The Batman Who Laughs

Identité : `repair-grim_knight`. Continuité : The Batman Who Laughs: The Grim Knight #1 (2019), adult armored Bruce Wayne..

Classement : `reviewed-mismatch`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=repair-grim_knight). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/characters/grim_knight/old.png](assets/bulk-wave-05/characters/grim_knight/old.png) — 1024 × 1024 — SHA-256 `9eac899dcacd731592c4d90d967c257f56ada3b7f05214433c43a5e889875285`.

### Références et limites

- [assets/bulk-wave-05/characters/grim_knight/reference-1.jpg](assets/bulk-wave-05/characters/grim_knight/reference-1.jpg) : masked-upper-body-and-equipment. SHA-256 `14503abb9a1268cdc6333d262fa4c1ecf1fcdd9d28e439b077eff28a15b28ea0`.
  Source déclarée : https://static.dc.com/dc/files/default_images/ComicsGallery_DC_20190313__BMWLTGK_Cv1_5c8ab20eacb1e7.74964892.jpg.
- [assets/bulk-wave-05/characters/grim_knight/reference-2.jpg](assets/bulk-wave-05/characters/grim_knight/reference-2.jpg) : interior-page-upper-body. SHA-256 `890c4b1ea47eb8544e328e130bd60db957087d648f95c3772bb41317757cd41e`.
  Source déclarée : https://static.dc.com/sites/default/files/imce/2019/03-MAR/GrimKnight_5_5c8ab1fd268f79.48109813.jpg.

### Preuves et revue

- {"type": "runtime-quarantine", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "sourcePath": "src/game/runtimeSpriteQuarantine.js", "notes": "Rasters conservés byteexact. Quarantaine = écart connu; présence nonquarantainée ne prouve pas défaut ni fidélité.", "reason": "WRONG_HOODED_LANTERN_BEARER_NO_BAT_COWL_OR_FIREARMS", "archiveSha256": "9eac899dcacd731592c4d90d967c257f56ada3b7f05214433c43a5e889875285"}
- Jambes/dos et modèle précis des armes nonétablis; équipements interprétés, pas vue certifiée.
- Pose statique de développement, aucun état de jeu remplacé.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID a692868b-f025-4f2a-bd02-7c92b1c5a131.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create one single complete full-body game character sprite on a truly TRANSPARENT RGBA background. One character only, one neutral pose, no animation, no atlas, no text, no labels, no border, no watermark, no background, no ground or baked shadow. Three-quarter view oriented towards the right. Crisp handpainted 2D game illustration with clean readable silhouette, controlled subtle celshading and moderately outlined edges; fine details remain readable when body is72pixels tall. Entire body, footwear, tails and held items visible with at least12percent transparent padding allaround. Identity, costume and continuity from specified source take precedence over aesthetic invention. Do not turn character into a generic fantasy substitute. Native source material, no claim of canonicalapproval.\n",
  "CONTINUITY: The Batman Who Laughs: The Grim Knight #1 (2019), adult armored Bruce Wayne.\n",
  "IDENTITY: The Grim Knight: dark pointedear bat cowl, narrow white eyes, gray/charcoal armored torso with dark bat emblem, black cape, gauntlets and boots, utility belt and chest ammunition pouches. One fictional compact longarm slung diagonally on back, hands relaxed. Neutral upright stance, no aiming, no firing. No lantern or medievalhood.\n",
  "Reference limitation to retain in review: Jambes/dos et modèle précis des armes nonétablis; équipements interprétés, pas vue certifiée."
]
```

## Batman — The Dark Knight

Identité : `repair-batman_tdk`. Continuité : The Dark Knight (2008), segmented second Batsuit, not Batman Begins suit..

Classement : `reviewed-mismatch`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=repair-batman_tdk). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/characters/batman_tdk/old.png](assets/bulk-wave-05/characters/batman_tdk/old.png) — 1024 × 1024 — SHA-256 `7b47aba5d4ae42586116720a873e09d5611100bc6ad79f93d8c8c4016cef4a11`.

### Références et limites

- [assets/bulk-wave-05/characters/batman_tdk/reference-1.jpg](assets/bulk-wave-05/characters/batman_tdk/reference-1.jpg) : independent-film-reference. SHA-256 `db8f1ef5a870c520c3b92790ae23d653fad35fd0d11bc1007d9ddc8841fadbe9`.
  Source déclarée : https://fr.web.img6.acsta.net/r_1280_720/medias/nmedia/18/63/97/89/18960315.jpg.
- [assets/bulk-wave-05/characters/batman_tdk/reference-2.jpg](assets/bulk-wave-05/characters/batman_tdk/reference-2.jpg) : independent-film-reference. SHA-256 `e7fd0004a048a16c811d39a1f7f9f7ef2bb4e10258402cbe2c32971808245145`.
  Source déclarée : https://fr.web.img3.acsta.net/r_1280_720/medias/nmedia/18/63/97/89/18960311.jpg.
- [assets/bulk-wave-05/characters/batman_tdk/reference-3.jpg](assets/bulk-wave-05/characters/batman_tdk/reference-3.jpg) : independent-film-reference. SHA-256 `27a22660937740b85b7d9a2542f69b7ebbaf7b56b6df77ed8213df5ebcf2f770`.
  Source déclarée : https://fr.web.img6.acsta.net/r_1280_720/medias/nmedia/18/63/97/89/18935358.jpg.

### Preuves et revue

- {"type": "runtime-quarantine", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "sourcePath": "src/game/runtimeSpriteQuarantine.js", "notes": "Rasters conservés byteexact. Quarantaine = écart connu; présence nonquarantainée ne prouve pas défaut ni fidélité.", "reason": "WRONG_UNMASKED_GOGGLED_CIVILIAN_NO_COWL_CAPE_OR_BATSUIT", "archiveSha256": "7b47aba5d4ae42586116720a873e09d5611100bc6ad79f93d8c8c4016cef4a11"}
- Visage minuscule et détail des plaques demandent revue, cape arrière peu visible.
- Pose statique de développement, aucun état de jeu remplacé.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID a25a48db-090e-4fb0-83a1-e1f503c9eec3.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create one single complete full-body game character sprite on a truly TRANSPARENT RGBA background. One character only, one neutral pose, no animation, no atlas, no text, no labels, no border, no watermark, no background, no ground or baked shadow. Three-quarter view oriented towards the right. Crisp handpainted 2D game illustration with clean readable silhouette, controlled subtle celshading and moderately outlined edges; fine details remain readable when body is72pixels tall. Entire body, footwear, tails and held items visible with at least12percent transparent padding allaround. Identity, costume and continuity from specified source take precedence over aesthetic invention. Do not turn character into a generic fantasy substitute. Native source material, no claim of canonicalapproval.\n",
  "CONTINUITY: The Dark Knight (2008), segmented second Batsuit, not Batman Begins suit.\n",
  "IDENTITY: Christian Bale Bruce Wayne in the 2008 segmented Batman suit. Black close-fitting cowl with short upright ears, visible lowerface, black cape, segmented matte charcoal armor with flexible dark undersuit gaps, small broad bat chest, goldbeige compartmented utility belt, three forearmfins, black gloves and boots. Relaxed vigilant threequarter stance.\n",
  "Reference limitation to retain in review: Visage minuscule et détail des plaques demandent revue, cape arrière peu visible."
]
```

## Kevin — Minions

Identité : `repair-kevin_minions`. Continuité : Minions (2015), Kevin, standard blue denim overalls..

Classement : `reviewed-mismatch`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=repair-kevin_minions). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/characters/kevin_minions/old.png](assets/bulk-wave-05/characters/kevin_minions/old.png) — 1024 × 1024 — SHA-256 `8596cedf12484da0ad15b8a5efcdb9f395eb6d7504ef25a5d6903fabb594f19e`.

### Références et limites

- [assets/bulk-wave-05/characters/kevin_minions/reference-1.jpg](assets/bulk-wave-05/characters/kevin_minions/reference-1.jpg) : None. SHA-256 `9e63474158c874515f2b481876d0a2bb865612f8eca037fc7535a345cd2f11ea`.
  Source déclarée : https://images.contentstack.io/v3/assets/blt13adb7e2033fcee5/blt5dca2b9c2c63dfe2/695728ec32fa46959ca18eb2/Minions_keyart_square_4000x4000.jpg.
- [assets/bulk-wave-05/characters/kevin_minions/reference-2.jpg](assets/bulk-wave-05/characters/kevin_minions/reference-2.jpg) : None. SHA-256 `dcd8de07fa21bbd1dbd565cab37f7ee3509d41273251957f8f1ed182d38f0ad7`.
  Source déclarée : https://images.contentstack.io/v3/assets/blt13adb7e2033fcee5/bltcbdb2c361773eb87/69572974b5904a2e85353c9d/Minions_Digital_Poster_2000x3000.jpg.

### Preuves et revue

- {"type": "runtime-quarantine", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "sourcePath": "src/game/runtimeSpriteQuarantine.js", "notes": "Rasters conservés byteexact. Quarantaine = écart connu; présence nonquarantainée ne prouve pas défaut ni fidélité.", "reason": "WRONG_ROBOT_WITHOUT_KEVIN_FACE_AND_OVERALLS", "archiveSha256": "8596cedf12484da0ad15b8a5efcdb9f395eb6d7504ef25a5d6903fabb594f19e"}
- Vérifier badge de poche et asymétries fines dans le film; référence affiche.
- Pose statique de développement, aucun état de jeu remplacé.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 541d8364-1179-4d11-8000-eda11cf42c5d.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create one single complete full-body game character sprite on a truly TRANSPARENT RGBA background. One character only, one neutral pose, no animation, no atlas, no text, no labels, no border, no watermark, no background, no ground or baked shadow. Three-quarter view oriented towards the right. Crisp handpainted 2D game illustration with clean readable silhouette, controlled subtle celshading and moderately outlined edges; fine details remain readable when body is72pixels tall. Entire body, footwear, tails and held items visible with at least12percent transparent padding allaround. Identity, costume and continuity from specified source take precedence over aesthetic invention. Do not turn character into a generic fantasy substitute. Native source material, no claim of canonicalapproval.\n",
  "CONTINUITY: Minions (2015), Kevin, standard blue denim overalls.\n",
  "IDENTITY: Kevin the tall yellow pill-shaped Minion from2015: two brown eyes behind silver double-round goggles with black strap, small sprout of tall black hairs, blue denim bib overalls with frontpocket, black gloves and boots, long slim capsulebody distinct from Bob. Friendly neutral stand, emptyhands.\n",
  "Reference limitation to retain in review: Vérifier badge de poche et asymétries fines dans le film; référence affiche."
]
```

## Stuart — Minions

Identité : `repair-stuart_minions`. Continuité : Minions (2015), Stuart, standard blue denim overalls before rockstar costume..

Classement : `reviewed-mismatch`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=repair-stuart_minions). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/characters/stuart_minions/old.png](assets/bulk-wave-05/characters/stuart_minions/old.png) — 1024 × 1024 — SHA-256 `0b04ef89c9039baee4441d18fd3adc624adb8feda1c4a5603b86b06154fd82cd`.

### Références et limites

- [assets/bulk-wave-05/characters/stuart_minions/reference-1.jpg](assets/bulk-wave-05/characters/stuart_minions/reference-1.jpg) : None. SHA-256 `9e63474158c874515f2b481876d0a2bb865612f8eca037fc7535a345cd2f11ea`.
  Source déclarée : https://images.contentstack.io/v3/assets/blt13adb7e2033fcee5/blt5dca2b9c2c63dfe2/695728ec32fa46959ca18eb2/Minions_keyart_square_4000x4000.jpg.
- [assets/bulk-wave-05/characters/stuart_minions/reference-2.jpg](assets/bulk-wave-05/characters/stuart_minions/reference-2.jpg) : None. SHA-256 `dcd8de07fa21bbd1dbd565cab37f7ee3509d41273251957f8f1ed182d38f0ad7`.
  Source déclarée : https://images.contentstack.io/v3/assets/blt13adb7e2033fcee5/bltcbdb2c361773eb87/69572974b5904a2e85353c9d/Minions_Digital_Poster_2000x3000.jpg.

### Preuves et revue

- {"type": "runtime-quarantine", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "sourcePath": "src/game/runtimeSpriteQuarantine.js", "notes": "Rasters conservés byteexact. Quarantaine = écart connu; présence nonquarantainée ne prouve pas défaut ni fidélité.", "reason": "WRONG_ROBOT_WITHOUT_STUART_FACE_AND_GUITAR", "archiveSha256": "0b04ef89c9039baee4441d18fd3adc624adb8feda1c4a5603b86b06154fd82cd"}
- Le héros déclaré mentionne finale guitare; cette proposition est explicitement tenue standard, équipement finale séparé.
- Pose statique de développement, aucun état de jeu remplacé.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 1ea14934-417d-4e98-b24e-669e74a2e9f5.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create one single complete full-body game character sprite on a truly TRANSPARENT RGBA background. One character only, one neutral pose, no animation, no atlas, no text, no labels, no border, no watermark, no background, no ground or baked shadow. Three-quarter view oriented towards the right. Crisp handpainted 2D game illustration with clean readable silhouette, controlled subtle celshading and moderately outlined edges; fine details remain readable when body is72pixels tall. Entire body, footwear, tails and held items visible with at least12percent transparent padding allaround. Identity, costume and continuity from specified source take precedence over aesthetic invention. Do not turn character into a generic fantasy substitute. Native source material, no claim of canonicalapproval.\n",
  "CONTINUITY: Minions (2015), Stuart, standard blue denim overalls before rockstar costume.\n",
  "IDENTITY: Stuart the one-eyed yellow Minion from2015: single round silvergoggle with blackstrap, brown eye, combed sparse black hair across top, slightly wider medium capsulebody, blue denim bib overalls with pocket, black gloves and boots. Neutral friendly stance, emptyhands. No second eye, no crowned costume.\n",
  "Reference limitation to retain in review: Le héros déclaré mentionne finale guitare; cette proposition est explicitement tenue standard, équipement finale séparé."
]
```

## Bob — Minions

Identité : `repair-bob_minions`. Continuité : Minions (2015), Bob, standard blue denim overalls without crown..

Classement : `reviewed-mismatch`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=repair-bob_minions). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/characters/bob_minions/old.png](assets/bulk-wave-05/characters/bob_minions/old.png) — 1024 × 1024 — SHA-256 `d24627706a7d66cc4d3c8f3e90f7580e593e8f31ee9e1362dd5787d6c4288998`.

### Références et limites

- [assets/bulk-wave-05/characters/bob_minions/reference-1.jpg](assets/bulk-wave-05/characters/bob_minions/reference-1.jpg) : None. SHA-256 `9e63474158c874515f2b481876d0a2bb865612f8eca037fc7535a345cd2f11ea`.
  Source déclarée : https://images.contentstack.io/v3/assets/blt13adb7e2033fcee5/blt5dca2b9c2c63dfe2/695728ec32fa46959ca18eb2/Minions_keyart_square_4000x4000.jpg.
- [assets/bulk-wave-05/characters/bob_minions/reference-2.jpg](assets/bulk-wave-05/characters/bob_minions/reference-2.jpg) : None. SHA-256 `dcd8de07fa21bbd1dbd565cab37f7ee3509d41273251957f8f1ed182d38f0ad7`.
  Source déclarée : https://images.contentstack.io/v3/assets/blt13adb7e2033fcee5/bltcbdb2c361773eb87/69572974b5904a2e85353c9d/Minions_Digital_Poster_2000x3000.jpg.

### Preuves et revue

- {"type": "runtime-quarantine", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "sourcePath": "src/game/runtimeSpriteQuarantine.js", "notes": "Rasters conservés byteexact. Quarantaine = écart connu; présence nonquarantainée ne prouve pas défaut ni fidélité.", "reason": "WRONG_ROBOT_WITHOUT_BOB_FACE_AND_OVERALLS", "archiveSha256": "d24627706a7d66cc4d3c8f3e90f7580e593e8f31ee9e1362dd5787d6c4288998"}
- Hétérochromie et côté de chaque œil à vérifier sur référence définitive; pas de couronne.
- Pose statique de développement, aucun état de jeu remplacé.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 1f0f30f5-7a23-46ba-be19-3cac514f34b5.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create one single complete full-body game character sprite on a truly TRANSPARENT RGBA background. One character only, one neutral pose, no animation, no atlas, no text, no labels, no border, no watermark, no background, no ground or baked shadow. Three-quarter view oriented towards the right. Crisp handpainted 2D game illustration with clean readable silhouette, controlled subtle celshading and moderately outlined edges; fine details remain readable when body is72pixels tall. Entire body, footwear, tails and held items visible with at least12percent transparent padding allaround. Identity, costume and continuity from specified source take precedence over aesthetic invention. Do not turn character into a generic fantasy substitute. Native source material, no claim of canonicalapproval.\n",
  "CONTINUITY: Minions (2015), Bob, standard blue denim overalls without crown.\n",
  "IDENTITY: Bob the shortest round little yellow Minion from2015, bald roundedhead, two round silver goggles, heterochromia one green and one browneye, black strap, short blue denim bib overalls, small black gloves and boots. Neutral friendly stand, emptyhands, no crown. Clearly shortest/roundest trioidentity.\n",
  "Reference limitation to retain in review: Hétérochromie et côté de chaque œil à vérifier sur référence définitive; pas de couronne."
]
```

## Stitch — Lilo & Stitch

Identité : `repair-stitch_626`. Continuité : Lilo & Stitch (2002 animated film), Experiment626 Earth dog-disguise form..

Classement : `reviewed-mismatch`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=repair-stitch_626). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/characters/stitch_626/old.png](assets/bulk-wave-05/characters/stitch_626/old.png) — 1024 × 1024 — SHA-256 `8660d59d99e3b65ffcd48b1b555d45c3bc9992edc419d8cff67f0c27731009b9`.

### Références et limites

- [assets/bulk-wave-05/characters/stitch_626/reference-1.jpeg](assets/bulk-wave-05/characters/stitch_626/reference-1.jpeg) : Final animated-film hula scene, Disney Movies movie page. Two-arm anatomy/face/ears and leaf costume visible.. SHA-256 `9904ce62f1cf390c223d912c6083a217ab52105e0c74f7b26cf4086cecda3342`.
  Source déclarée : https://lumiere-a.akamaihd.net/v1/images/h_liloandstitch_19755_0999631f.jpeg.
- [assets/bulk-wave-05/characters/stitch_626/reference-2.jpeg](assets/bulk-wave-05/characters/stitch_626/reference-2.jpeg) : Official animated2002 promotional poster, full Stitch surfing; collar is optional promotional-state prop, not permanent source lock.. SHA-256 `9fc95af50e006c5e1fe65c7a8bd070eadb80411908cfa485d8f5e4042058bf18`.
  Source déclarée : https://lumiere-a.akamaihd.net/v1/images/p_liloandstitch_19755_0ba5c55e.jpeg.
- [assets/bulk-wave-05/characters/stitch_626/reference-3.jpg](assets/bulk-wave-05/characters/stitch_626/reference-3.jpg) : Disney Animation Research Library production painting, identified by D23 as Stitch playing ukulele; CG02 only, development art not exact finalized film instrument.. SHA-256 `e57a074005e5cddc21da90f731ac003715379742cdc677fea8857f26ec4de98c`.
  Source déclarée : https://d23.com/app/uploads/2017/06/062117_lilo-and-stitch-concept-art-1.jpg.

### Preuves et revue

- {"type": "runtime-quarantine", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "sourcePath": "src/game/runtimeSpriteQuarantine.js", "notes": "Rasters conservés byteexact. Quarantaine = écart connu; présence nonquarantainée ne prouve pas défaut ni fidélité.", "reason": "WRONG_SCI_FI_ARMOR_ANTENNA_AND_EXTRA_ARMS_FOR_EARTH_FORM", "archiveSha256": "8660d59d99e3b65ffcd48b1b555d45c3bc9992edc419d8cff67f0c27731009b9"}
- Notches exacts et doigts doivent être comparés au modèle source, pas adaptation liveaction2025.
- Pose statique de développement, aucun état de jeu remplacé.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID dfbf53ed-5653-4187-a681-c82f096ed8df.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create one single complete full-body game character sprite on a truly TRANSPARENT RGBA background. One character only, one neutral pose, no animation, no atlas, no text, no labels, no border, no watermark, no background, no ground or baked shadow. Three-quarter view oriented towards the right. Crisp handpainted 2D game illustration with clean readable silhouette, controlled subtle celshading and moderately outlined edges; fine details remain readable when body is72pixels tall. Entire body, footwear, tails and held items visible with at least12percent transparent padding allaround. Identity, costume and continuity from specified source take precedence over aesthetic invention. Do not turn character into a generic fantasy substitute. Native source material, no claim of canonicalapproval.\n",
  "CONTINUITY: Lilo & Stitch (2002 animated film), Experiment626 Earth dog-disguise form.\n",
  "IDENTITY: Stitch in classic2002 handdrawn animation design: small compact cobaltblue alien, huge broad outward ears with pink innerpanels and characteristic notches, darkblue patches surrounding shiny black almond eyes, broad darkblue nose, pale bluegray belly/chest, two arms and two legs, rounded three-clawed feet. Neutral friendly upright pose, mouth closed, no extra alienarms or spines, no clothing.\n",
  "Reference limitation to retain in review: Notches exacts et doigts doivent être comparés au modèle source, pas adaptation liveaction2025."
]
```

## Raven — Teen Titans

Identité : `repair-raven_tt`. Continuité : Teen Titans (2003-2006 animated series), original JumpCity Raven..

Classement : `reviewed-mismatch`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=repair-raven_tt). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/characters/raven_tt/old.png](assets/bulk-wave-05/characters/raven_tt/old.png) — 1024 × 1024 — SHA-256 `f7e41b655e3e6a3110aef1231c2917400729eb27b381d25ca8eb3323e8c7ffce`.

### Références et limites

- [assets/bulk-wave-05/characters/raven_tt/reference-1.jpg](assets/bulk-wave-05/characters/raven_tt/reference-1.jpg) : primary-animation-production-model-rehosted. SHA-256 `c13733db2c6ff47b1dd30f3224065f50d23571d88ad6ec35c2b780b3720b8339`.
  Source déclarée : https://static.wikia.nocookie.net/teentitans/images/8/88/Ravenmodel1.jpg/revision/latest.
- [assets/bulk-wave-05/characters/raven_tt/reference-2.jpg](assets/bulk-wave-05/characters/raven_tt/reference-2.jpg) : secondary-animation-model-or-promo-rehosted. SHA-256 `e4964426defa8923b4da4c04480805e7c6f4247e3787711ee903190feed21423`.
  Source déclarée : https://static.wikia.nocookie.net/teentitans/images/e/ed/Raven_Model_SG_TTCN.jpg/revision/latest.
- [assets/bulk-wave-05/characters/raven_tt/reference-3.png](assets/bulk-wave-05/characters/raven_tt/reference-3.png) : secondary-animation-model-or-promo-rehosted. SHA-256 `7140645e9bcca6ca95445f3a7c03003f6cb080f23dfe71792353f3261c23528e`.
  Source déclarée : https://static.wikia.nocookie.net/teentitans/images/6/66/Raven.png/revision/latest.

### Preuves et revue

- {"type": "runtime-quarantine", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "sourcePath": "src/game/runtimeSpriteQuarantine.js", "notes": "Rasters conservés byteexact. Quarantaine = écart connu; présence nonquarantainée ne prouve pas défaut ni fidélité.", "reason": "WRONG_ARMOURED_ROBES_AND_LANTERN_FOR_2003_COSTUME", "archiveSha256": "f7e41b655e3e6a3110aef1231c2917400729eb27b381d25ca8eb3323e8c7ffce"}
- Modèle de personnage secondaire disponible; angles de cape et dos encore à comparer.
- Pose statique de développement, aucun état de jeu remplacé.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 9eaede30-1e98-45b2-b413-5fe8857dee66.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create one single complete full-body game character sprite on a truly TRANSPARENT RGBA background. One character only, one neutral pose, no animation, no atlas, no text, no labels, no border, no watermark, no background, no ground or baked shadow. Three-quarter view oriented towards the right. Crisp handpainted 2D game illustration with clean readable silhouette, controlled subtle celshading and moderately outlined edges; fine details remain readable when body is72pixels tall. Entire body, footwear, tails and held items visible with at least12percent transparent padding allaround. Identity, costume and continuity from specified source take precedence over aesthetic invention. Do not turn character into a generic fantasy substitute. Native source material, no claim of canonicalapproval.\n",
  "CONTINUITY: Teen Titans (2003-2006 animated series), original JumpCity Raven.\n",
  "IDENTITY: Raven from TeenTitans2003 original cartoon: gray skin, chinlength purple hair mostly inside deep indigo hooded cloak, red oval foreheadgem, black opaque leotard with fully covered torso, red/gold circular cloakclasp, redgem belt, deepindigo ankleboots. Calm fully nonsexual neutral standing pose with cape naturally wrapped aroundbody. No ornate armor or lantern.\n",
  "Reference limitation to retain in review: Modèle de personnage secondaire disponible; angles de cape et dos encore à comparer."
]
```

## Cybernetic Spider (Dr. Michael Kelly) — Spider: The Video Game

Identité : `repair-cyber_spider_kelly`. Continuité : Spider: The Video Game (PlayStation,1997), DrMichaelKelly biological spider, Slasher front-leg loadout..

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=repair-cyber_spider_kelly). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/characters/cyber_spider_kelly/old.png](assets/bulk-wave-05/characters/cyber_spider_kelly/old.png) — 1024 × 1024 — SHA-256 `e9900a15304818da848735096550e37d842bd8349fd9707e9dc89c31f82b1707`.

Proposition : [assets/bulk-wave-05/characters/cyber_spider_kelly/candidate.png](assets/bulk-wave-05/characters/cyber_spider_kelly/candidate.png) — 1536 × 1024 — SHA-256 `4604ba6fbc487d7f09747d5754344f3a4de1c1954d780827f92025888c0ba18d`.

### Références et limites

- [assets/bulk-wave-05/characters/cyber_spider_kelly/reference-1.jpg](assets/bulk-wave-05/characters/cyber_spider_kelly/reference-1.jpg) : Vue partielle, insuffisante pour le comptage des pattes, implant et Slasher.. SHA-256 `2a46c81bcac203f19d6ef7324a3f201e2973d02de1650d092ad42be4f1ae7e8b`.
  Source déclarée : https://www.gamesdatabase.org/Media/SYSTEM/Sony_Playstation/Box/big/Spider_-_1997_-_BMG_Interactive.jpg.
- [assets/bulk-wave-05/characters/cyber_spider_kelly/reference-2.jpg](assets/bulk-wave-05/characters/cyber_spider_kelly/reference-2.jpg) : Vue partielle, insuffisante pour le comptage des pattes, implant et Slasher.. SHA-256 `bcb1ab259820019d840342e38ac96a3d901a99a43208ca60f6846e5c389fa84c`.
  Source déclarée : https://www.gamesdatabase.org/Media/SYSTEM/Sony_Playstation/Snap/big/Spider_-_1997_-_BMG_Interactive.jpg.

### Preuves et revue

- {"type": "runtime-quarantine", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "sourcePath": "src/game/runtimeSpriteQuarantine.js", "notes": "Rasters conservés byteexact. Quarantaine = écart connu; présence nonquarantainée ne prouve pas défaut ni fidélité.", "reason": "WRONG_ANTENNA_DOME_AND_HOLOGRAMS_WITHOUT_BIOLOGICAL_BODY_OR_SLASHER", "archiveSha256": "e9900a15304818da848735096550e37d842bd8349fd9707e9dc89c31f82b1707"}
- Implant et Slasher pas documentés en grosplan; appendice est proposition noncertifiée. Huitpattes à contrôler.
- Pose statique de développement, aucun état de jeu remplacé.
- PNG natif conservé sansretouche: alpha faible/halo jusqu’auxbords, marge propre insuffisante. Reproduction canonique précise des implants/loadouts nonétablie. Ne pas importer automatiquement.
- Inspection de la sortie native puis planche 72px/220px sur fonds blanc et sombre; silhouette reconnaissable ne vaut pas validation canonique ni animation.
- Marge alpha strictementpropre non conforme: bruit et/ou halo de transparence auxbords; candidat conservé pour comparaison, aucun nettoyage automatique.
- Retour vers anatomie organique au lieu des anciens robots. Huitpattes visuellement séparables selon perspective, mais empreintes de tête et appendice restent des interprétations de références partielles.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create one single complete full-body game character sprite on a truly TRANSPARENT RGBA background. One character only, one neutral pose, no animation, no atlas, no text, no labels, no border, no watermark, no background, no ground or baked shadow. Three-quarter view oriented towards the right. Crisp handpainted 2D game illustration with clean readable silhouette, controlled subtle celshading and moderately outlined edges; fine details remain readable when body is72pixels tall. Entire body, footwear, tails and held items visible with at least12percent transparent padding allaround. Identity, costume and continuity from specified source take precedence over aesthetic invention. Do not turn character into a generic fantasy substitute. Native source material, no claim of canonicalapproval.\n",
  "CONTINUITY: Spider: The Video Game (PlayStation,1997), DrMichaelKelly biological spider, Slasher front-leg loadout.\n",
  "IDENTITY: A small biological brown/gray cybernetic spider, exactly eight long articulated legs attached to two naturalbody segments. No human, no antenna robotdome. Small mechanical implant at fronthead; right forward leg carries one compact thin metallic Slasher blade attachment, not a huge sword. Neutral grounded side/threequarter stance, eight legs clearly countable. Game1997 body shape follows supplied cover/gameplay refs.\n",
  "Reference limitation to retain in review: Implant et Slasher pas documentés en grosplan; appendice est proposition noncertifiée. Huitpattes à contrôler."
]
```

## Cybernetic Spider - Electro-Beam Loadout — Spider: The Video Game

Identité : `repair-cyber_spider_electro_beam`. Continuité : Spider: The Video Game (PlayStation,1997), DrMichaelKelly, ElectroBeam front-leg loadout..

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=repair-cyber_spider_electro_beam). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/characters/cyber_spider_electro_beam/old.png](assets/bulk-wave-05/characters/cyber_spider_electro_beam/old.png) — 1024 × 1024 — SHA-256 `72849c9c1de5894df6d76ec3fa9a11296486b2a5465720a843df5c8ae6a98c7d`.

Proposition : [assets/bulk-wave-05/characters/cyber_spider_electro_beam/candidate.png](assets/bulk-wave-05/characters/cyber_spider_electro_beam/candidate.png) — 1448 × 1086 — SHA-256 `354a7b575ebbb88ae9b3f79f0eb41bddef403c8b4288c12507d8805c9b441cbc`.

### Références et limites

- [assets/bulk-wave-05/characters/cyber_spider_electro_beam/reference-1.jpg](assets/bulk-wave-05/characters/cyber_spider_electro_beam/reference-1.jpg) : Vue partielle, insuffisante pour le comptage des pattes, implant et Slasher.. SHA-256 `2a46c81bcac203f19d6ef7324a3f201e2973d02de1650d092ad42be4f1ae7e8b`.
  Source déclarée : https://www.gamesdatabase.org/Media/SYSTEM/Sony_Playstation/Box/big/Spider_-_1997_-_BMG_Interactive.jpg.
- [assets/bulk-wave-05/characters/cyber_spider_electro_beam/reference-2.jpg](assets/bulk-wave-05/characters/cyber_spider_electro_beam/reference-2.jpg) : Vue partielle, insuffisante pour le comptage des pattes, implant et Slasher.. SHA-256 `bcb1ab259820019d840342e38ac96a3d901a99a43208ca60f6846e5c389fa84c`.
  Source déclarée : https://www.gamesdatabase.org/Media/SYSTEM/Sony_Playstation/Snap/big/Spider_-_1997_-_BMG_Interactive.jpg.

### Preuves et revue

- {"type": "runtime-quarantine", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "sourcePath": "src/game/runtimeSpriteQuarantine.js", "notes": "Rasters conservés byteexact. Quarantaine = écart connu; présence nonquarantainée ne prouve pas défaut ni fidélité.", "reason": "WRONG_ARMORED_ROBOT_AND_PROJECTIONS_WITHOUT_IDENTIFIED_FRONT_LEG_BEAM", "archiveSha256": "72849c9c1de5894df6d76ec3fa9a11296486b2a5465720a843df5c8ae6a98c7d"}
- Aucunevue claire émetteur ElectroBeam; géométrie à confirmer, proposition noncertifiée.
- Pose statique de développement, aucun état de jeu remplacé.
- PNG natif conservé sansretouche: alpha faible/halo jusqu’auxbords, marge propre insuffisante. Reproduction canonique précise des implants/loadouts nonétablie. Ne pas importer automatiquement.
- Inspection de la sortie native puis planche 72px/220px sur fonds blanc et sombre; silhouette reconnaissable ne vaut pas validation canonique ni animation.
- Marge alpha strictementpropre non conforme: bruit et/ou halo de transparence auxbords; candidat conservé pour comparaison, aucun nettoyage automatique.
- Retour vers anatomie organique au lieu des anciens robots. Huitpattes visuellement séparables selon perspective, mais empreintes de tête et appendice restent des interprétations de références partielles.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create one single complete full-body game character sprite on a truly TRANSPARENT RGBA background. One character only, one neutral pose, no animation, no atlas, no text, no labels, no border, no watermark, no background, no ground or baked shadow. Three-quarter view oriented towards the right. Crisp handpainted 2D game illustration with clean readable silhouette, controlled subtle celshading and moderately outlined edges; fine details remain readable when body is72pixels tall. Entire body, footwear, tails and held items visible with at least12percent transparent padding allaround. Identity, costume and continuity from specified source take precedence over aesthetic invention. Do not turn character into a generic fantasy substitute. Native source material, no claim of canonicalapproval.\n",
  "CONTINUITY: Spider: The Video Game (PlayStation,1997), DrMichaelKelly, ElectroBeam front-leg loadout.\n",
  "IDENTITY: A small biological brown/gray cybernetic spider with exactly eight natural articulatedlegs, abdomen and cephalothorax. Small mechanical implant at fronthead and compact cylindrical ElectroBeam emitter fixed to one frontleg. Unpowered emitter, no visiblebeam. Neutral grounded threequarter stance, countable eightlegs, no hugearmor, dorsalheadlamp, antenna or robotdome. Source1997 anatomy follows cover/gameplay images.\n",
  "Reference limitation to retain in review: Aucunevue claire émetteur ElectroBeam; géométrie à confirmer, proposition noncertifiée."
]
```

## Cybernetic Spider - Flamethrower Loadout — Spider: The Video Game

Identité : `repair-cyber_spider_flamethrower`. Continuité : Spider: The Video Game (PlayStation,1997), DrMichaelKelly, front-leg Flamethrower loadout..

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=repair-cyber_spider_flamethrower). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/characters/cyber_spider_flamethrower/old.png](assets/bulk-wave-05/characters/cyber_spider_flamethrower/old.png) — 1024 × 1024 — SHA-256 `109638923fecb53f7744a123b0f9a1991d15b8e7470e6d84687f48fdec1add4b`.

Proposition : [assets/bulk-wave-05/characters/cyber_spider_flamethrower/candidate.png](assets/bulk-wave-05/characters/cyber_spider_flamethrower/candidate.png) — 1536 × 1024 — SHA-256 `5f512126c757ef4010a2975befda583e6d2757ca526bc48342381047739f81cc`.

### Références et limites

- [assets/bulk-wave-05/characters/cyber_spider_flamethrower/reference-1.jpg](assets/bulk-wave-05/characters/cyber_spider_flamethrower/reference-1.jpg) : Vue partielle, insuffisante pour le comptage des pattes, implant et Slasher.. SHA-256 `2a46c81bcac203f19d6ef7324a3f201e2973d02de1650d092ad42be4f1ae7e8b`.
  Source déclarée : https://www.gamesdatabase.org/Media/SYSTEM/Sony_Playstation/Box/big/Spider_-_1997_-_BMG_Interactive.jpg.
- [assets/bulk-wave-05/characters/cyber_spider_flamethrower/reference-2.jpg](assets/bulk-wave-05/characters/cyber_spider_flamethrower/reference-2.jpg) : Vue partielle, insuffisante pour le comptage des pattes, implant et Slasher.. SHA-256 `bcb1ab259820019d840342e38ac96a3d901a99a43208ca60f6846e5c389fa84c`.
  Source déclarée : https://www.gamesdatabase.org/Media/SYSTEM/Sony_Playstation/Snap/big/Spider_-_1997_-_BMG_Interactive.jpg.

### Preuves et revue

- {"type": "runtime-quarantine", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "sourcePath": "src/game/runtimeSpriteQuarantine.js", "notes": "Rasters conservés byteexact. Quarantaine = écart connu; présence nonquarantainée ne prouve pas défaut ni fidélité.", "reason": "WRONG_ARMORED_ROBOT_AND_DORSAL_LAMP_WITHOUT_IDENTIFIED_FRONT_LEG_FLAMETHROWER", "archiveSha256": "109638923fecb53f7744a123b0f9a1991d15b8e7470e6d84687f48fdec1add4b"}
- Aucunevue claire buse et fixation; géométrie interprétée, pas de validation canonique.
- Pose statique de développement, aucun état de jeu remplacé.
- PNG natif conservé sansretouche: alpha faible/halo jusqu’auxbords, marge propre insuffisante. Reproduction canonique précise des implants/loadouts nonétablie. Ne pas importer automatiquement.
- Inspection de la sortie native puis planche 72px/220px sur fonds blanc et sombre; silhouette reconnaissable ne vaut pas validation canonique ni animation.
- Marge alpha strictementpropre non conforme: bruit et/ou halo de transparence auxbords; candidat conservé pour comparaison, aucun nettoyage automatique.
- Retour vers anatomie organique au lieu des anciens robots. Huitpattes visuellement séparables selon perspective, mais empreintes de tête et appendice restent des interprétations de références partielles.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create one single complete full-body game character sprite on a truly TRANSPARENT RGBA background. One character only, one neutral pose, no animation, no atlas, no text, no labels, no border, no watermark, no background, no ground or baked shadow. Three-quarter view oriented towards the right. Crisp handpainted 2D game illustration with clean readable silhouette, controlled subtle celshading and moderately outlined edges; fine details remain readable when body is72pixels tall. Entire body, footwear, tails and held items visible with at least12percent transparent padding allaround. Identity, costume and continuity from specified source take precedence over aesthetic invention. Do not turn character into a generic fantasy substitute. Native source material, no claim of canonicalapproval.\n",
  "CONTINUITY: Spider: The Video Game (PlayStation,1997), DrMichaelKelly, front-leg Flamethrower loadout.\n",
  "IDENTITY: A small biological brown/gray cybernetic spider with exactly eight long natural articulatedlegs, organic abdomen and cephalothorax. Tiny mechanical implant at head and compact unlit Flamethrower nozzle attached to one frontleg. No firing, no flame, no dorsal lamp or huge robotarmor. Neutral grounded threequarter pose, all eightlegs countable, source1997 anatomy.\n",
  "Reference limitation to retain in review: Aucunevue claire buse et fixation; géométrie interprétée, pas de validation canonique."
]
```

## Rayman — Rayman

Identité : `repair-rayman_rayman`. Continuité : Rayman Legends (2013), default Rayman, not Origins alternatecostume..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=repair-rayman_rayman). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/characters/rayman_rayman/old.png](assets/bulk-wave-05/characters/rayman_rayman/old.png) — 1024 × 1024 — SHA-256 `de3f7f851f9d3fcae80068a48f3b14edaf95ab99da2ed8af5cd24e47cfc4803e`.

Proposition : [assets/bulk-wave-05/characters/rayman_rayman/candidate.png](assets/bulk-wave-05/characters/rayman_rayman/candidate.png) — 1312 × 1199 — SHA-256 `3023bf786b28a4aa21a5af9fb19f919f611e37e9742ee7e77eda16c318132ec4`.

### Références et limites

- [assets/bulk-wave-05/characters/rayman_rayman/reference-1.jpg](assets/bulk-wave-05/characters/rayman_rayman/reference-1.jpg) : official-distributor-published-ubisoft-legends-2013-art-or-gameplay. SHA-256 `9d4e58ec5866ac46732adda3734d90452caf7803d8ed8d1aaa81a60c21f95ae1`.
  Source déclarée : https://www.nintendo.com/eu/media/images/10_share_images/games_15/wiiu_14/H2x1_WiiU_RaymanLegends_image1600w.jpg.
- [assets/bulk-wave-05/characters/rayman_rayman/reference-2.jpg](assets/bulk-wave-05/characters/rayman_rayman/reference-2.jpg) : official-distributor-published-ubisoft-legends-2013-art-or-gameplay. SHA-256 `b91ac8d3914534146eeb3bad5874240b5dc7cd170c3e395ada459210efec8d8e`.
  Source déclarée : https://www.nintendo.com/eu/media/images/migration/games_7/screenshots/wii_u_8/wiiu_raymanlegends/WiiU_RaymanLegends_01.jpg.
- [assets/bulk-wave-05/characters/rayman_rayman/reference-3.jpg](assets/bulk-wave-05/characters/rayman_rayman/reference-3.jpg) : official-distributor-published-ubisoft-legends-2013-art-or-gameplay. SHA-256 `506e342313f3d88d58ed0ac254d1ce06f615b4b1f1ef3c70fe8eb53c95e752d4`.
  Source déclarée : https://www.nintendo.com/eu/media/images/migration/games_7/screenshots/wii_u_8/wiiu_raymanlegends/WiiU_RaymanLegends_02.jpg.

### Preuves et revue

- {"type": "source-contract-review", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "sourcePath": "scripts/exportActorFidelityBacklog.mjs", "notes": "Rasters conservés byteexact. Quarantaine = écart connu; présence nonquarantainée ne prouve pas défaut ni fidélité."}
- Silhouette limbless à comparer auxcaptures; pas personnage humanoïde.
- Pose statique de développement, aucun état de jeu remplacé.
- Inspection de la sortie native puis planche 72px/220px sur fonds blanc et sombre; silhouette reconnaissable ne vaut pas validation canonique ni animation.
- Marge alpha strictementpropre non conforme: bruit et/ou halo de transparence auxbords; candidat conservé pour comparaison, aucun nettoyage automatique.
- Tête, torse, deuxmains et deuxchaussures détachés conservés. Surface peinte plus lisse que ancien pixelart; pieds et contour à harmoniser avant production.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create one single complete full-body game character sprite on a truly TRANSPARENT RGBA background. One character only, one neutral pose, no animation, no atlas, no text, no labels, no border, no watermark, no background, no ground or baked shadow. Three-quarter view oriented towards the right. Crisp handpainted 2D game illustration with clean readable silhouette, controlled subtle celshading and moderately outlined edges; fine details remain readable when body is72pixels tall. Entire body, footwear, tails and held items visible with at least12percent transparent padding allaround. Identity, costume and continuity from specified source take precedence over aesthetic invention. Do not turn character into a generic fantasy substitute. Native source material, no claim of canonicalapproval.\n",
  "CONTINUITY: Rayman Legends (2013), default Rayman, not Origins alternatecostume.\n",
  "IDENTITY: Rayman Legends default limblesshero: large orange hair tufts, peach elongated roundnose and face, purple hooded torso with large white ring onchest, small red scarf/hoodstrings, detached whitegloved hands, detached chunky yellow/white shoes. No arms, no legs, no neck. Upright neutral idle, retain actual floating separated bodyparts from source.\n",
  "Reference limitation to retain in review: Silhouette limbless à comparer auxcaptures; pas personnage humanoïde."
]
```

## Globox — Rayman

Identité : `repair-rayman_globox`. Continuité : Rayman Legends (2013), standard Globox blue frog-like companion..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=repair-rayman_globox). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/characters/rayman_globox/old.png](assets/bulk-wave-05/characters/rayman_globox/old.png) — 1024 × 1024 — SHA-256 `6c5b84eef2bfd15faea0bd0f2584a8418a953ba7a8629bdab0341c011282d7d3`.

Proposition : [assets/bulk-wave-05/characters/rayman_globox/candidate.png](assets/bulk-wave-05/characters/rayman_globox/candidate.png) — 1312 × 1199 — SHA-256 `479f5c17b9c5c83b338b7c106a9cf01c63223d7f1997f4a9b1981a5415f931a2`.

### Références et limites

- [assets/bulk-wave-05/characters/rayman_globox/reference-1.jpg](assets/bulk-wave-05/characters/rayman_globox/reference-1.jpg) : official-distributor-published-ubisoft-legends-2013-art-or-gameplay. SHA-256 `9d4e58ec5866ac46732adda3734d90452caf7803d8ed8d1aaa81a60c21f95ae1`.
  Source déclarée : https://www.nintendo.com/eu/media/images/10_share_images/games_15/wiiu_14/H2x1_WiiU_RaymanLegends_image1600w.jpg.
- [assets/bulk-wave-05/characters/rayman_globox/reference-2.jpg](assets/bulk-wave-05/characters/rayman_globox/reference-2.jpg) : official-distributor-published-ubisoft-legends-2013-art-or-gameplay. SHA-256 `b91ac8d3914534146eeb3bad5874240b5dc7cd170c3e395ada459210efec8d8e`.
  Source déclarée : https://www.nintendo.com/eu/media/images/migration/games_7/screenshots/wii_u_8/wiiu_raymanlegends/WiiU_RaymanLegends_01.jpg.
- [assets/bulk-wave-05/characters/rayman_globox/reference-3.jpg](assets/bulk-wave-05/characters/rayman_globox/reference-3.jpg) : official-distributor-published-ubisoft-legends-2013-art-or-gameplay. SHA-256 `506e342313f3d88d58ed0ac254d1ce06f615b4b1f1ef3c70fe8eb53c95e752d4`.
  Source déclarée : https://www.nintendo.com/eu/media/images/migration/games_7/screenshots/wii_u_8/wiiu_raymanlegends/WiiU_RaymanLegends_02.jpg.

### Preuves et revue

- {"type": "source-contract-review", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "sourcePath": "scripts/exportActorFidelityBacklog.mjs", "notes": "Rasters conservés byteexact. Quarantaine = écart connu; présence nonquarantainée ne prouve pas défaut ni fidélité."}
- Choixdecontinuité Legends pour revue; couleur et nombrede doigtsà vérifier.
- Pose statique de développement, aucun état de jeu remplacé.
- Inspection de la sortie native puis planche 72px/220px sur fonds blanc et sombre; silhouette reconnaissable ne vaut pas validation canonique ni animation.
- Marge alpha strictementpropre non conforme: bruit et/ou halo de transparence auxbords; candidat conservé pour comparaison, aucun nettoyage automatique.
- Identité bleue ventrue et largebouche préservée; ocelles, doigts, pieds et expression à comparer au modèle exact Legends, pas validation1:1.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create one single complete full-body game character sprite on a truly TRANSPARENT RGBA background. One character only, one neutral pose, no animation, no atlas, no text, no labels, no border, no watermark, no background, no ground or baked shadow. Three-quarter view oriented towards the right. Crisp handpainted 2D game illustration with clean readable silhouette, controlled subtle celshading and moderately outlined edges; fine details remain readable when body is72pixels tall. Entire body, footwear, tails and held items visible with at least12percent transparent padding allaround. Identity, costume and continuity from specified source take precedence over aesthetic invention. Do not turn character into a generic fantasy substitute. Native source material, no claim of canonicalapproval.\n",
  "CONTINUITY: Rayman Legends (2013), standard Globox blue frog-like companion.\n",
  "IDENTITY: Globox from RaymanLegends: large pear-shaped brightblue frog-likebody, paleblue belly and muzzle, enormous rounded lips/nose region, two small eyes atop head, stubby arms and hands, large webbed three-toed feet; friendly relaxed fullbody neutralstance. No costume, no humanoidbody or knightarmor.\n",
  "Reference limitation to retain in review: Choixdecontinuité Legends pour revue; couleur et nombrede doigtsà vérifier."
]
```

## Barbara — Rayman

Identité : `repair-rayman_barbara`. Continuité : Rayman Legends (2013), default Barbarian Barbara..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=repair-rayman_barbara). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/characters/rayman_barbara/old.png](assets/bulk-wave-05/characters/rayman_barbara/old.png) — 1024 × 1024 — SHA-256 `951e6983486d337f763a9a64f592af3d4b1dba330396068582feb7b32f5cfb99`.

Proposition : [assets/bulk-wave-05/characters/rayman_barbara/candidate.png](assets/bulk-wave-05/characters/rayman_barbara/candidate.png) — 1199 × 1312 — SHA-256 `7d9f82f93323c1f64c540053ba186bf2e5e226dead3a5c6be7bed47641dec7bb`.

### Références et limites

- [assets/bulk-wave-05/characters/rayman_barbara/reference-1.jpg](assets/bulk-wave-05/characters/rayman_barbara/reference-1.jpg) : official-distributor-published-ubisoft-legends-2013-art-or-gameplay. SHA-256 `9d4e58ec5866ac46732adda3734d90452caf7803d8ed8d1aaa81a60c21f95ae1`.
  Source déclarée : https://www.nintendo.com/eu/media/images/10_share_images/games_15/wiiu_14/H2x1_WiiU_RaymanLegends_image1600w.jpg.
- [assets/bulk-wave-05/characters/rayman_barbara/reference-2.jpg](assets/bulk-wave-05/characters/rayman_barbara/reference-2.jpg) : official-distributor-published-ubisoft-legends-2013-art-or-gameplay. SHA-256 `b91ac8d3914534146eeb3bad5874240b5dc7cd170c3e395ada459210efec8d8e`.
  Source déclarée : https://www.nintendo.com/eu/media/images/migration/games_7/screenshots/wii_u_8/wiiu_raymanlegends/WiiU_RaymanLegends_01.jpg.
- [assets/bulk-wave-05/characters/rayman_barbara/reference-3.jpg](assets/bulk-wave-05/characters/rayman_barbara/reference-3.jpg) : official-distributor-published-ubisoft-legends-2013-art-or-gameplay. SHA-256 `506e342313f3d88d58ed0ac254d1ce06f615b4b1f1ef3c70fe8eb53c95e752d4`.
  Source déclarée : https://www.nintendo.com/eu/media/images/migration/games_7/screenshots/wii_u_8/wiiu_raymanlegends/WiiU_RaymanLegends_02.jpg.

### Preuves et revue

- {"type": "source-contract-review", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "sourcePath": "scripts/exportActorFidelityBacklog.mjs", "notes": "Rasters conservés byteexact. Quarantaine = écart connu; présence nonquarantainée ne prouve pas défaut ni fidélité."}
- Costume et hache demandent modèle completsource; caractère de jeu nonsexualisé.
- Pose statique de développement, aucun état de jeu remplacé.
- Inspection de la sortie native puis planche 72px/220px sur fonds blanc et sombre; silhouette reconnaissable ne vaut pas validation canonique ni animation.
- Écart visible restant: casque évoque des bois/pointes ramifiées plutôt que les ailes du modèle source; densité et proportions des détails interprétées. Ne pas valider1:1 ni remplacer automatiquement.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create one single complete full-body game character sprite on a truly TRANSPARENT RGBA background. One character only, one neutral pose, no animation, no atlas, no text, no labels, no border, no watermark, no background, no ground or baked shadow. Three-quarter view oriented towards the right. Crisp handpainted 2D game illustration with clean readable silhouette, controlled subtle celshading and moderately outlined edges; fine details remain readable when body is72pixels tall. Entire body, footwear, tails and held items visible with at least12percent transparent padding allaround. Identity, costume and continuity from specified source take precedence over aesthetic invention. Do not turn character into a generic fantasy substitute. Native source material, no claim of canonicalapproval.\n",
  "CONTINUITY: Rayman Legends (2013), default Barbarian Barbara.\n",
  "IDENTITY: Barbara from RaymanLegends original defaultdesign: compact stocky fully clothed cartoon Viking girl, bright red/orange braided hair, horned grayhelmet, green sleeveless tunic over opaque leggings, leatherbelt, large darkboots, smalldoubleheaded battleaxe held safely downward. Comicalgame proportion, calm neutralpose, no mature restyling.\n",
  "Reference limitation to retain in review: Costume et hache demandent modèle completsource; caractère de jeu nonsexualisé."
]
```

## Tifa Lockhart — Final Fantasy VII

Identité : `repair-tifa_ff7`. Continuité : Final Fantasy VII (1997), original battlemodel SeventhHeaven outfit, not Remake..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=repair-tifa_ff7). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/characters/tifa_ff7/old.png](assets/bulk-wave-05/characters/tifa_ff7/old.png) — 1024 × 1024 — SHA-256 `07b429a62b61570943e85b4788cb839a80b38bdc8b81be40845e335ee5621cab`.

Proposition : [assets/bulk-wave-05/characters/tifa_ff7/candidate.png](assets/bulk-wave-05/characters/tifa_ff7/candidate.png) — 1199 × 1312 — SHA-256 `c4489058a254d7a5304ebca1fdc5af6f15ef40b8cd375f1d7d679baafe38945c`.

### Références et limites

- [assets/bulk-wave-05/characters/tifa_ff7/reference-1.jpg](assets/bulk-wave-05/characters/tifa_ff7/reference-1.jpg) : Contexte et époque du jeu uniquement; la vue ne qualifie pas le corps entier de ce personnage. Ne pas utiliser les autrespersonnages de la capture comme identité.. SHA-256 `a4c9597040414b7e26166f5d59b23230261b110e35a0150827ed5b2c4582544b`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/39140/ss_19e001c38309a504ff39ebd557eccfff5ed1c3be.1920x1080.jpg?t=1796384130.
- [assets/bulk-wave-05/characters/tifa_ff7/reference-2.jpg](assets/bulk-wave-05/characters/tifa_ff7/reference-2.jpg) : Contexte et époque du jeu uniquement; la vue ne qualifie pas le corps entier de ce personnage. Ne pas utiliser les autrespersonnages de la capture comme identité.. SHA-256 `66989ea6079d0734fd5d769b3a91c37e2f0c351d2828c412f67a0195ed0ec229`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/39140/ss_3b111bf8ad9bdd95b55cdcda4d3ee9b70b15dca1.1920x1080.jpg?t=1796384130.
- [assets/bulk-wave-05/characters/tifa_ff7/reference-3.jpg](assets/bulk-wave-05/characters/tifa_ff7/reference-3.jpg) : Contexte et époque du jeu uniquement; la vue ne qualifie pas le corps entier de ce personnage. Ne pas utiliser les autrespersonnages de la capture comme identité.. SHA-256 `3aad1e35d052b6feebb813a5833f8e061020d532b1595a18da451b8bdc0b1286`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/39140/ss_0bbe443526a52664aecece47e229d17ca68d1e5a.1920x1080.jpg?t=1796384130.
- [assets/bulk-wave-05/characters/tifa_ff7/old.png](assets/bulk-wave-05/characters/tifa_ff7/old.png) : Ancien atlas généré du projet, référence secondaire de continuité uniquement; aucune autorité canonique indépendante.. SHA-256 `07b429a62b61570943e85b4788cb839a80b38bdc8b81be40845e335ee5621cab`.

### Preuves et revue

- {"type": "source-contract-review", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "sourcePath": "scripts/exportActorFidelityBacklog.mjs", "notes": "Rasters conservés byteexact. Quarantaine = écart connu; présence nonquarantainée ne prouve pas défaut ni fidélité."}
- Captures Steam partiellement cadrées et petites; matériel, visage et microdétails noncertifiés.
- Pose statique de développement, aucun état de jeu remplacé.
- Référence source indépendante fullbody manquante: Steam ici qualifie le contexte seulement; ancien atlas secondaire utilisé sans validation 1:1.
- Inspection de la sortie native puis planche 72px/220px sur fonds blanc et sombre; silhouette reconnaissable ne vaut pas validation canonique ni animation.
- Marge alpha strictementpropre non conforme: bruit et/ou halo de transparence auxbords; candidat conservé pour comparaison, aucun nettoyage automatique.
- Ancienatlas secondaire et tenue1997 conservés commecible; ce nouvelart ne constitue pas un contrôle indépendant du visage, des bretelles et des gants.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create one single complete full-body game character sprite on a truly TRANSPARENT RGBA background. One character only, one neutral pose, no animation, no atlas, no text, no labels, no border, no watermark, no background, no ground or baked shadow. Three-quarter view oriented towards the right. Crisp handpainted 2D game illustration with clean readable silhouette, controlled subtle celshading and moderately outlined edges; fine details remain readable when body is72pixels tall. Entire body, footwear, tails and held items visible with at least12percent transparent padding allaround. Identity, costume and continuity from specified source take precedence over aesthetic invention. Do not turn character into a generic fantasy substitute. Native source material, no claim of canonicalapproval.\n",
  "CONTINUITY: Final Fantasy VII (1997), original battlemodel SeventhHeaven outfit, not Remake.\n",
  "IDENTITY: Adult Tifa Lockhart in original1997 FFVII design: very long darkbrown hair ending in dolphin-tail shape, red eyes, white cropped sleeveless tanktop, black miniskirt with black suspenders and fully opaque black shorts underneath, brown/red fingerless gloves with metal forearmguards, red/brown chunky hiking boots, black socks. Athletic natural fullbody neutralready stance, fists loosely relaxed atwaist; no Remake layered skirt or modern redesign.\n",
  "Reference limitation to retain in review: Captures Steam partiellement cadrées et petites; matériel, visage et microdétails noncertifiés."
]
```

## Squall Leonhart — Final Fantasy VIII

Identité : `repair-squall_ff8`. Continuité : Final Fantasy VIII (1999), casual Balamb fieldoutfit, not SeeD uniform or Remasterredesign..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=repair-squall_ff8). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/characters/squall_ff8/old.png](assets/bulk-wave-05/characters/squall_ff8/old.png) — 1024 × 1024 — SHA-256 `6ffa5c0a639d6793d45cf340a861760285d27a27847790bf98a0016f67c0644d`.

Proposition : [assets/bulk-wave-05/characters/squall_ff8/candidate.png](assets/bulk-wave-05/characters/squall_ff8/candidate.png) — 1199 × 1312 — SHA-256 `e1d15ae1d8e2269a5e6eb3a34e56b3f43b6e0fe46a431575c38ffa5be5481f62`.

### Références et limites

- [assets/bulk-wave-05/characters/squall_ff8/reference-1.jpg](assets/bulk-wave-05/characters/squall_ff8/reference-1.jpg) : Contexte et époque du jeu uniquement; la vue ne qualifie pas le corps entier de ce personnage. Ne pas utiliser les autrespersonnages de la capture comme identité.. SHA-256 `07bf6101d5e559843272f46300ddaf52a0e1092ca0fa2ec70cd9f4ce8bf5cec6`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/39150/ss_9c4a0e800890b426007d1d11e602bfcae943421e.1920x1080.jpg?t=1792568200.
- [assets/bulk-wave-05/characters/squall_ff8/reference-2.jpg](assets/bulk-wave-05/characters/squall_ff8/reference-2.jpg) : Contexte et époque du jeu uniquement; la vue ne qualifie pas le corps entier de ce personnage. Ne pas utiliser les autrespersonnages de la capture comme identité.. SHA-256 `c16b0e37021e513c306bbfdc34618deeb78d709aa246a1b3e5c4809929838ef2`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/39150/ss_c85c33fee4eacfdce31c788c81bc9cf683b7d54c.1920x1080.jpg?t=1792568200.
- [assets/bulk-wave-05/characters/squall_ff8/reference-3.jpg](assets/bulk-wave-05/characters/squall_ff8/reference-3.jpg) : Contexte et époque du jeu uniquement; la vue ne qualifie pas le corps entier de ce personnage. Ne pas utiliser les autrespersonnages de la capture comme identité.. SHA-256 `cfaa9502582601d28763a2d1f6b1cd09a9d7743059aa605acaa3667bf62faab9`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/39150/ss_8da16e79a99bd3353ed6f1586a6de933cbc7477f.1920x1080.jpg?t=1792568200.
- [assets/bulk-wave-05/characters/squall_ff8/old.png](assets/bulk-wave-05/characters/squall_ff8/old.png) : Ancien atlas généré du projet, référence secondaire de continuité uniquement; aucune autorité canonique indépendante.. SHA-256 `6ffa5c0a639d6793d45cf340a861760285d27a27847790bf98a0016f67c0644d`.

### Preuves et revue

- {"type": "source-contract-review", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "sourcePath": "scripts/exportActorFidelityBacklog.mjs", "notes": "Rasters conservés byteexact. Quarantaine = écart connu; présence nonquarantainée ne prouve pas défaut ni fidélité."}
- Médaillon et mécanisme minuscule noncertifiés; ne pas mélanger le costume SeeD.
- Pose statique de développement, aucun état de jeu remplacé.
- Référence source indépendante fullbody manquante: Steam ici qualifie le contexte seulement; ancien atlas secondaire utilisé sans validation 1:1.
- Inspection de la sortie native puis planche 72px/220px sur fonds blanc et sombre; silhouette reconnaissable ne vaut pas validation canonique ni animation.
- Gunblade ajouté à la pose neutre; géométrie du cylindre, cicatrice et pendentif non confirmés par référence indépendante fullbody.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create one single complete full-body game character sprite on a truly TRANSPARENT RGBA background. One character only, one neutral pose, no animation, no atlas, no text, no labels, no border, no watermark, no background, no ground or baked shadow. Three-quarter view oriented towards the right. Crisp handpainted 2D game illustration with clean readable silhouette, controlled subtle celshading and moderately outlined edges; fine details remain readable when body is72pixels tall. Entire body, footwear, tails and held items visible with at least12percent transparent padding allaround. Identity, costume and continuity from specified source take precedence over aesthetic invention. Do not turn character into a generic fantasy substitute. Native source material, no claim of canonicalapproval.\n",
  "CONTINUITY: Final Fantasy VIII (1999), casual Balamb fieldoutfit, not SeeD uniform or Remasterredesign.\n",
  "IDENTITY: Squall Leonhart original1999 FFVIII: youngadult, brown center-parted hair, diagonal scar betweenbrows, short black leather jacket with white furcollar, white Vneck shirt, black trousers with layered brown/black belts and thighstraps, blackboots and blackgloves, silver Griever lionpendant. Gunblade Revolver held lowered besideleg, original gray wideblade and small revolvercylinder, no firing. Neutral alert threequarter pose.\n",
  "Reference limitation to retain in review: Médaillon et mécanisme minuscule noncertifiés; ne pas mélanger le costume SeeD."
]
```

## Miles Tails Prower — Sonic

Identité : `repair-miles_tails_prower`. Continuité : Modern Miles Tails Prower, official SonicChannel characterprofile2025..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=repair-miles_tails_prower). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/characters/miles_tails_prower/old.png](assets/bulk-wave-05/characters/miles_tails_prower/old.png) — 1024 × 1024 — SHA-256 `337ecdf19e9111e0b249b3f28d7c42bb277108a7ac1a77b21f48ecad786518b7`.

Proposition : [assets/bulk-wave-05/characters/miles_tails_prower/candidate.png](assets/bulk-wave-05/characters/miles_tails_prower/candidate.png) — 1312 × 1199 — SHA-256 `12699eba0fba814d5651a9025bd3274f399aaca9385e9fc0b976c969c1857a60`.

### Références et limites

- [assets/bulk-wave-05/characters/miles_tails_prower/reference-1.jpg](assets/bulk-wave-05/characters/miles_tails_prower/reference-1.jpg) : Profil moderne SonicChannel2025; pas une version Classic ni une tenue de course.. SHA-256 `1fbbfe15cf80d030a0650f12d0ba109914c61f6a161250f52aebc2d089458541`.
  Source déclarée : https://sonic.sega.jp/SonicChannel/upload_images/character-tails.jpg.

### Preuves et revue

- {"type": "source-contract-review", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "sourcePath": "scripts/exportActorFidelityBacklog.mjs", "notes": "Rasters conservés byteexact. Quarantaine = écart connu; présence nonquarantainée ne prouve pas défaut ni fidélité."}
- Profil moderne2025 fait référence; petitesbandeschaussures et nombres de doigts à contrôler.
- Pose statique de développement, aucun état de jeu remplacé.
- Inspection de la sortie native puis planche 72px/220px sur fonds blanc et sombre; silhouette reconnaissable ne vaut pas validation canonique ni animation.
- Marge alpha strictementpropre non conforme: bruit et/ou halo de transparence auxbords; candidat conservé pour comparaison, aucun nettoyage automatique.
- Deuxqueues séparées et chaussures visibles, sortie hors mécha. Référence moderne de profil respectée globalement; proportions et contour à contrôler.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create one single complete full-body game character sprite on a truly TRANSPARENT RGBA background. One character only, one neutral pose, no animation, no atlas, no text, no labels, no border, no watermark, no background, no ground or baked shadow. Three-quarter view oriented towards the right. Crisp handpainted 2D game illustration with clean readable silhouette, controlled subtle celshading and moderately outlined edges; fine details remain readable when body is72pixels tall. Entire body, footwear, tails and held items visible with at least12percent transparent padding allaround. Identity, costume and continuity from specified source take precedence over aesthetic invention. Do not turn character into a generic fantasy substitute. Native source material, no claim of canonicalapproval.\n",
  "CONTINUITY: Modern Miles Tails Prower, official SonicChannel characterprofile2025.\n",
  "IDENTITY: Modern Tails from officialSEGASonicChannel: orange/yellow foxboy with exactly two distinct large tails, white tailtips, white muzzle and chestfur, two upward forehairtufts, big blue eyes, pointed triangular ears, whitecartoon gloves, red and white shoes with white cuffs. Neutral standing, both tails fanned apart behindbody and fullyvisible. No Classic black eyes or aviationcostume.\n",
  "Reference limitation to retain in review: Profil moderne2025 fait référence; petitesbandeschaussures et nombres de doigts à contrôler."
]
```

## Knuckles — Sonic

Identité : `repair-knuckles_echidna`. Continuité : Modern Knuckles, official SonicChannel characterprofile2025..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=repair-knuckles_echidna). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/characters/knuckles_echidna/old.png](assets/bulk-wave-05/characters/knuckles_echidna/old.png) — 1024 × 1024 — SHA-256 `0a366b23a67415c364caed6e08b2aeebad2f350759148fd6e206291259191fda`.

Proposition : [assets/bulk-wave-05/characters/knuckles_echidna/candidate.png](assets/bulk-wave-05/characters/knuckles_echidna/candidate.png) — 1173 × 1341 — SHA-256 `253536ce54904ee553eb6d149e3a2c0536236c28ec4fd138aa9f417f3c862ab9`.

### Références et limites

- [assets/bulk-wave-05/characters/knuckles_echidna/reference-1.jpg](assets/bulk-wave-05/characters/knuckles_echidna/reference-1.jpg) : Profil moderne SonicChannel2025; pas une version Classic ni une tenue de course.. SHA-256 `520b7d1587285339b9e760ea3e85cd56387662e548fb27e9e0ac6a0928c34d19`.
  Source déclarée : https://sonic.sega.jp/SonicChannel/upload_images/character-knuckles.jpg.

### Preuves et revue

- {"type": "source-contract-review", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "sourcePath": "scripts/exportActorFidelityBacklog.mjs", "notes": "Rasters conservés byteexact. Quarantaine = écart connu; présence nonquarantainée ne prouve pas défaut ni fidélité."}
- Face et géométrie des chaussures noncertifiés; garder les deux pointes pargant.
- Pose statique de développement, aucun état de jeu remplacé.
- Inspection de la sortie native puis planche 72px/220px sur fonds blanc et sombre; silhouette reconnaissable ne vaut pas validation canonique ni animation.
- Marge alpha strictementpropre non conforme: bruit et/ou halo de transparence auxbords; candidat conservé pour comparaison, aucun nettoyage automatique.
- Deuxpointes pargant visibles, chaussettesvertes et dessus métallique deschaussures présents. Proportions du corps et des chaussures à harmoniser au modèle exact.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create one single complete full-body game character sprite on a truly TRANSPARENT RGBA background. One character only, one neutral pose, no animation, no atlas, no text, no labels, no border, no watermark, no background, no ground or baked shadow. Three-quarter view oriented towards the right. Crisp handpainted 2D game illustration with clean readable silhouette, controlled subtle celshading and moderately outlined edges; fine details remain readable when body is72pixels tall. Entire body, footwear, tails and held items visible with at least12percent transparent padding allaround. Identity, costume and continuity from specified source take precedence over aesthetic invention. Do not turn character into a generic fantasy substitute. Native source material, no claim of canonicalapproval.\n",
  "CONTINUITY: Modern Knuckles, official SonicChannel characterprofile2025.\n",
  "IDENTITY: Modern Knuckles the red echidna from officialSEGASonicChannel: redbody and dreadlock-like quills, purpleeyes, tanmuzzle, white crescent chestmark, large whitegloves each with exactly two pointed knucklespikes, redshoes with green cuffs and yellowtopstripe/plate, graymetalstuds. Neutral powerful standing, unclenched or loosefists, no hat or moviecostume.\n",
  "Reference limitation to retain in review: Face et géométrie des chaussures noncertifiés; garder les deux pointes pargant."
]
```

## Chris Redfield — Resident Evil

Identité : `repair-chris_redfield`. Continuité : Resident Evil1 original1996 finalized illustration, smooth green vest..

Classement : `reference-needed`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=repair-chris_redfield). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/characters/chris_redfield/old.png](assets/bulk-wave-05/characters/chris_redfield/old.png) — 1024 × 1024 — SHA-256 `758d421495de61ed9200e4490475e10385772408a91965cec83968c08941279a`.

### Références et limites

- [assets/bulk-wave-05/characters/chris_redfield/reference-1.png](assets/bulk-wave-05/characters/chris_redfield/reference-1.png) : Finalized1996concept art identified by fan-maintained game gallery; official artwork on third-party host, not independently verified original publication scan.. SHA-256 `cb0ac8b7ac20ed2ce55fcf935f6eb5cff2c1ef76462a5dacaa31e8cc1962c31b`.
  Source déclarée : https://static.wikia.nocookie.net/residentevil/images/0/05/RE1ChrisConceptArtwork.png/revision/latest.
- [assets/bulk-wave-05/characters/chris_redfield/reference-2.jpg](assets/bulk-wave-05/characters/chris_redfield/reference-2.jpg) : 1996inventory screenshot used for black Beretta shape/color only; corner portrait is Jill and excluded from character identity.. SHA-256 `4e8b119967a83f3f79a1a59f10d65f28d6e9597aec5811ef3a7de9719a5abb97`.
  Source déclarée : https://www.imfdb.org/images/c/c7/RE1_1996_Beretta92-1.JPG.
- [assets/bulk-wave-05/characters/chris_redfield/reference-3.jpg](assets/bulk-wave-05/characters/chris_redfield/reference-3.jpg) : Supplementary exterior shape only; not a game asset or canonical proof of engraved microdetails.. SHA-256 `c5d6b2132314f9f997b04f6d82946a507595b6b66fdbb454714ff8fdeabf3582`.
  Source déclarée : https://www.imfdb.org/images/0/0d/BerettaM92FS.jpg.

### Preuves et revue

- {"type": "source-contract-review", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "sourcePath": "scripts/exportActorFidelityBacklog.mjs", "notes": "Rasters conservés byteexact. Quarantaine = écart connu; présence nonquarantainée ne prouve pas défaut ni fidélité."}
- Designduconcept surmiroir tiers, pas descan originalauthentifié; détails cachés sousrevue.
- Pose statique de développement, aucun état de jeu remplacé.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 0b95ae16-02d1-4b2a-9a71-811103bf1d7d.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create one single complete full-body game character sprite on a truly TRANSPARENT RGBA background. One character only, one neutral pose, no animation, no atlas, no text, no labels, no border, no watermark, no background, no ground or baked shadow. Three-quarter view oriented towards the right. Crisp handpainted 2D game illustration with clean readable silhouette, controlled subtle celshading and moderately outlined edges; fine details remain readable when body is72pixels tall. Entire body, footwear, tails and held items visible with at least12percent transparent padding allaround. Identity, costume and continuity from specified source take precedence over aesthetic invention. Do not turn character into a generic fantasy substitute. Native source material, no claim of canonicalapproval.\n",
  "CONTINUITY: Resident Evil1 original1996 finalized illustration, smooth green vest.\n",
  "IDENTITY: Adult young Chris Redfield from finalized1996 RE1 illustration: short chestnut upwardbrushed hair, clean shaven angularface, smooth green padded vest over white shortsleeves, gray cargo trousers and kneepads, black gloves and boots. Knife sheath on anatomical LEFT chest/shoulder and STARS patch anatomicalLEFT sleeve. Plain black pistol holstered, emptyhand neutralstance. No modernMOLLE webbing, sequel muscularbulk or actorface.\n",
  "Reference limitation to retain in review: Designduconcept surmiroir tiers, pas descan originalauthentifié; détails cachés sousrevue."
]
```

## Aloy — Horizon Zero Dawn

Identité : `repair-horizon_zero_dawn_aloy`. Continuité : Horizon Zero Dawn (2017), default NoraBrave outfit, not ForbiddenWest..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=repair-horizon_zero_dawn_aloy). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/characters/horizon_zero_dawn_aloy/old.png](assets/bulk-wave-05/characters/horizon_zero_dawn_aloy/old.png) — 1024 × 1024 — SHA-256 `2f673ef8fe466cfa8a82db903c953b50b535304a08ede7a79121476ce2b90c9d`.

Proposition : [assets/bulk-wave-05/characters/horizon_zero_dawn_aloy/candidate.png](assets/bulk-wave-05/characters/horizon_zero_dawn_aloy/candidate.png) — 1024 × 1536 — SHA-256 `65237c040c3137a84beb902e5ed1f6e97c2fea869b4bc00791362b4a4dd6b2b1`.

### Références et limites

- [assets/bulk-wave-05/characters/horizon_zero_dawn_aloy/reference-1.jpg](assets/bulk-wave-05/characters/horizon_zero_dawn_aloy/reference-1.jpg) : Original 2017 content published with PC Complete Edition 2020; partial body/profile/back or promotional composition, not a complete orthographic blueprint.. SHA-256 `8028b04ad21836970cd2a6659d29f25b3953e25b9460e2e08bfd7addd8c41eca`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1151640/ss_d09106060fb7de8bf342c23df18b14debc8a15a3.1920x1080.jpg?t=1776465788.
- [assets/bulk-wave-05/characters/horizon_zero_dawn_aloy/reference-2.jpg](assets/bulk-wave-05/characters/horizon_zero_dawn_aloy/reference-2.jpg) : Original 2017 content published with PC Complete Edition 2020; partial body/profile/back or promotional composition, not a complete orthographic blueprint.. SHA-256 `67b888c8d9ef08d340cba811e4429436b568782868e2869ae3c02325f836013d`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1151640/ss_f7cf51f1ccd909264f2c5814f328e3f72e7b62bd.1920x1080.jpg?t=1776465788.
- [assets/bulk-wave-05/characters/horizon_zero_dawn_aloy/reference-3.jpg](assets/bulk-wave-05/characters/horizon_zero_dawn_aloy/reference-3.jpg) : Original 2017 content published with PC Complete Edition 2020; partial body/profile/back or promotional composition, not a complete orthographic blueprint.. SHA-256 `125750a9c6d5cd5974bd3ee615b2e952db105e217a5d0b60263970d93380b917`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1151640/ss_9db45aa04e8c8b5043b479f42ed36296bfc3a918.1920x1080.jpg?t=1776465788.

### Preuves et revue

- {"type": "source-contract-review", "sourceCommit": "957d0a0f5e17242402f9ac411883cca0b89adc80", "sourcePath": "scripts/exportActorFidelityBacklog.mjs", "notes": "Rasters conservés byteexact. Quarantaine = écart connu; présence nonquarantainée ne prouve pas défaut ni fidélité."}
- Captures officielles seulement; coutures exactes et marquesFocus doivent être confirmées.
- Pose statique de développement, aucun état de jeu remplacé.
- Inspection de la sortie native puis planche 72px/220px sur fonds blanc et sombre; silhouette reconnaissable ne vaut pas validation canonique ni animation.
- Marge alpha strictementpropre non conforme: bruit et/ou halo de transparence auxbords; candidat conservé pour comparaison, aucun nettoyage automatique.
- Corps entier, tresses, costume Nora et Focus présents; gros halo natif et continuité précise des pièces/manches/fourrures nonétablie par touteslesvues, donc ne pas importer automatiquement.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create one single complete full-body game character sprite on a truly TRANSPARENT RGBA background. One character only, one neutral pose, no animation, no atlas, no text, no labels, no border, no watermark, no background, no ground or baked shadow. Three-quarter view oriented towards the right. Crisp handpainted 2D game illustration with clean readable silhouette, controlled subtle celshading and moderately outlined edges; fine details remain readable when body is72pixels tall. Entire body, footwear, tails and held items visible with at least12percent transparent padding allaround. Identity, costume and continuity from specified source take precedence over aesthetic invention. Do not turn character into a generic fantasy substitute. Native source material, no claim of canonicalapproval.\n",
  "CONTINUITY: Horizon Zero Dawn (2017), default NoraBrave outfit, not ForbiddenWest.\n",
  "IDENTITY: Adult Aloy from HorizonZeroDawn2017, long copperred hair with small braids, natural freckledface, small blueFocus at anatomicalRIGHT temple, NoraBrave outfit: layered brownleather/fur torso, paleblue wovencloth, cream/white machineplates and beadsties, leatherarmbracers, layered loincloth over fitted practical leggings, heavy leatherboots. Bow and quiver onback, handsrelaxed neutralstance. No modern gun or ForbiddenWest legendaryarmor.\n",
  "Reference limitation to retain in review: Captures officielles seulement; coutures exactes et marquesFocus doivent être confirmées."
]
```

## Konoha — rue vers la tour Hokage — Naruto

Identité : `naruto-konoha`. Continuité : Naruto première partie, quatre visages des Hokage, avant Shippuden.

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=naruto-konoha). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/stages/naruto-konoha-old.webp](assets/bulk-wave-05/stages/naruto-konoha-old.webp) — 1672 × 941 — SHA-256 `eaebd24c658dc0ba7ea7218ae6fc8801f7cf85642ba4a4953ab11e4fa8dc3fac`.

Proposition : [assets/bulk-wave-05/stages/naruto-konoha-candidate.png](assets/bulk-wave-05/stages/naruto-konoha-candidate.png) — 1536 × 1024 — SHA-256 `509bf7b1f9f4e61ac4296ea351cafb1a63892d7ebeea6206105fdb158b0622bc`.

### Références et limites

- [assets/bulk-wave-05/stages/naruto-konoha-old.webp](assets/bulk-wave-05/stages/naruto-konoha-old.webp) : Image générée du projet: référence de composition historique uniquement; le lien externe indique la continuité, pas une capture indépendante.. SHA-256 `eaebd24c658dc0ba7ea7218ae6fc8801f7cf85642ba4a4953ab11e4fa8dc3fac`.
  Source déclarée : https://naruto-official.com/en/anime/naruto.
- [assets/bulk-wave-05/stages/naruto-konoha-steam-0.jpg](assets/bulk-wave-05/stages/naruto-konoha-steam-0.jpg) : Capture du produit Steam 495140 — source de matériaux et ambiance à inspecter; ne prouve pas une carte ni un lieu identiques.. SHA-256 `34f02cf6c556cc8593b875752200e94096febe9d00b25cd95e12638d85d4b6d3`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/495140/ss_6a91e2b4402d57d6c06e29762453c77cf76caf77.1920x1080.jpg?t=1701305352.
- [assets/bulk-wave-05/stages/naruto-konoha-steam-1.jpg](assets/bulk-wave-05/stages/naruto-konoha-steam-1.jpg) : Capture du produit Steam 495140 — source de matériaux et ambiance à inspecter; ne prouve pas une carte ni un lieu identiques.. SHA-256 `cddf6af5a69eed6f0e42aea091b0e05fbf9aa725457eacf485df6a6eab9013ca`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/495140/ss_bc6558c49d36f4fd1b4ecec9f01e7d99f74b335e.1920x1080.jpg?t=1701305352.

### Preuves et revue

- Ancien fichier rpg.webp réellement présent et identique au blob Git 6fd2cd429ebddc27bf3b55adeee8aaefe300b358.
- Étude de scène pour lisibilité du sol et architecture; validation du plan jouable et des références canoniques non acquise.
- Profil de scène relu: DLC/Naruto/data/stageLoreProfiles.js
- Inspection de l’ancien: intérieur monumental et statue, aucun panorama urbain de Konoha. Reprise ciblée pour le nouveau lieu, sans invalider tous les usages de l’ancien intérieur.
- Aucune approbation 1:1; aucune géométrie de niveau ni collision modifiée.
- Inspection: sol en terre lisible, tour cylindrique et quatre visages visibles. Proportions des sculptures et disposition urbaine non mesurées; géographie du village non certifiée.
- Sol visible examiné dans le fichier natif et la planche 384px: ni collision ni route jouable testée.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: one finished environment concept candidate for the Multiverse Breach developer art review, a readable 2D game stage. SUBJECT AND CONTINUITY: Konoha — rue vers la tour Hokage. Naruto première partie, quatre visages des Hokage, avant Shippuden. Warm cream plaster cylindrical buildings, red and green tiled roofs, wooden awnings, broad dirt street, Hokage administrative round red-roof tower in the midground, carved mountain with exactly four broad stone faces far behind, dense forest perimeter; no modern skyscrapers. VIEW: wide landscape 3:2, camera roughly human eye level with mild three-quarter depth, show a wide continuous walkable ground across the bottom 28 percent of the image, no giant foreground prop blocking traversal. ART DIRECTION: polished detailed hand-painted 2D game environment, faithful recognizable architecture and material vocabulary of this exact setting, coherent directional lighting, crisp structural edges and restrained atmospheric depth. GAME-SCALE READ: keep center-left and center-right floor unobstructed, clear distinction between background and floor, moderate contrast behind 72px-high characters, reserve upper 12 percent for future HUD overlay. TECHNICAL OUTPUT: one opaque landscape image, no panels or collage, no written labels, no UI, no lettering or invented logos, no characters or monsters, no watermarks, no fake gameplay screenshot. LOCKS: preserve the named continuity and important landmarks, do not mix universes. Reference inputs: the old project image is a composition comparison only; official game screenshots if included guide materials, not a copied exact camera. Produce an original coherent single scene. This is a visual draft, not an assertion of measured one-to-one map reconstruction."
]
```

## Cell Games — aire de combat — Dragon Ball Z

Identité : `dragonball-cell`. Continuité : Dragon Ball Z, Cell Games, avant destruction de l’arène.

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=dragonball-cell). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/stages/dragonball-cell-old.webp](assets/bulk-wave-05/stages/dragonball-cell-old.webp) — 1672 × 941 — SHA-256 `48d1e1de5e249001e0584a08937dc151dc446c8363d4cff7f6c8de5d09cbc1b7`.

Proposition : [assets/bulk-wave-05/stages/dragonball-cell-candidate.png](assets/bulk-wave-05/stages/dragonball-cell-candidate.png) — 1536 × 1024 — SHA-256 `df40308dcff1be3bc9553a0414566cad8a5e2d0a10f5fb1a7996318d079564ea`.

### Références et limites

- [assets/bulk-wave-05/stages/dragonball-cell-old.webp](assets/bulk-wave-05/stages/dragonball-cell-old.webp) : Image générée du projet: référence de composition historique uniquement; le lien externe indique la continuité, pas une capture indépendante.. SHA-256 `48d1e1de5e249001e0584a08937dc151dc446c8363d4cff7f6c8de5d09cbc1b7`.
  Source déclarée : https://en.dragon-ball-official.com/.
- [assets/bulk-wave-05/stages/dragonball-cell-steam-0.jpg](assets/bulk-wave-05/stages/dragonball-cell-steam-0.jpg) : Capture du produit Steam 851850 — source de matériaux et ambiance à inspecter; ne prouve pas une carte ni un lieu identiques.. SHA-256 `c0f623c5fd47a3ab3b5deca0c5a60fc2c93c6d93486f072a2a5b1d73bd6afcd6`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/851850/ss_bfda57d08727dd5281892e13b594121b897ea407.1920x1080.jpg?t=1769139697.
- [assets/bulk-wave-05/stages/dragonball-cell-steam-1.jpg](assets/bulk-wave-05/stages/dragonball-cell-steam-1.jpg) : Capture du produit Steam 851850 — source de matériaux et ambiance à inspecter; ne prouve pas une carte ni un lieu identiques.. SHA-256 `a4158c7db21b8c311fdfd077702fde0fc7bafb502285dc70439e5afddfb755d6`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/851850/ss_04e44a1a23446c5ab3fa2a32320ae7abde77ff6a.1920x1080.jpg?t=1769139697.

### Preuves et revue

- Ancien fichier rpg.webp réellement présent et identique au blob Git c2a0b051518d1f6ac6203f750b4cc275cb1bd898.
- Étude de scène pour lisibilité du sol et architecture; validation du plan jouable et des références canoniques non acquise.
- Profil de scène relu: DLC/DragonBallZ/data/stageLoreProfiles.js
- Aucune approbation 1:1; aucune géométrie de niveau ni collision modifiée.
- Échec visuel constaté: le résultat a repris le bâtiment et les sabliers de la salle de l’Esprit et du Temps depuis l’ancien, alors que le prompt demande Cell Games. Ne pas utiliser pour Cell Games. Ancien et résultat gardés, pas de relance.
- Échec de lieu: présence de palais et sabliers au lieu de dalle isolée Cell Games. Essai rejeté conservé, correction conditionnée à vraie référence.
- Sol visible examiné dans le fichier natif et la planche 384px: ni collision ni route jouable testée.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: one finished environment concept candidate for the Multiverse Breach developer art review, a readable 2D game stage. SUBJECT AND CONTINUITY: Cell Games — aire de combat. Dragon Ball Z, Cell Games, avant destruction de l’arène. A single square ring of pale stone tiles slightly raised over a flat dry ochre plateau, four short square corner posts, distant low rocky mesas and blue sky, sparse tufts of grass, no stadium grandstands, no spectators, no futuristic city. VIEW: wide landscape 3:2, camera roughly human eye level with mild three-quarter depth, show a wide continuous walkable ground across the bottom 28 percent of the image, no giant foreground prop blocking traversal. ART DIRECTION: polished detailed hand-painted 2D game environment, faithful recognizable architecture and material vocabulary of this exact setting, coherent directional lighting, crisp structural edges and restrained atmospheric depth. GAME-SCALE READ: keep center-left and center-right floor unobstructed, clear distinction between background and floor, moderate contrast behind 72px-high characters, reserve upper 12 percent for future HUD overlay. TECHNICAL OUTPUT: one opaque landscape image, no panels or collage, no written labels, no UI, no lettering or invented logos, no characters or monsters, no watermarks, no fake gameplay screenshot. LOCKS: preserve the named continuity and important landmarks, do not mix universes. Reference inputs: the old project image is a composition comparison only; official game screenshots if included guide materials, not a copied exact camera. Produce an original coherent single scene. This is a visual draft, not an assertion of measured one-to-one map reconstruction."
]
```

## Wood Oak — rue de Chinatown — Streets of Rage

Identité : `sor-wood-oak`. Continuité : Streets of Rage 4, Wood Oak City, quartier de Chinatown.

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=sor-wood-oak). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/stages/sor-wood-oak-old.webp](assets/bulk-wave-05/stages/sor-wood-oak-old.webp) — 1672 × 941 — SHA-256 `a20e9df27874f802fb2ed79f9ac7f2dd51d1548cbf4af5a15158a961a327240d`.

Proposition : [assets/bulk-wave-05/stages/sor-wood-oak-candidate.png](assets/bulk-wave-05/stages/sor-wood-oak-candidate.png) — 1536 × 1024 — SHA-256 `87b6fc148a7edc5275ed8c3a0373a9270abcac75955c33688f84a15c65ee0f87`.

### Références et limites

- [assets/bulk-wave-05/stages/sor-wood-oak-old.webp](assets/bulk-wave-05/stages/sor-wood-oak-old.webp) : Image générée du projet: référence de composition historique uniquement; le lien externe indique la continuité, pas une capture indépendante.. SHA-256 `a20e9df27874f802fb2ed79f9ac7f2dd51d1548cbf4af5a15158a961a327240d`.
  Source déclarée : https://www.streets-of-rage-4.com/.
- [assets/bulk-wave-05/stages/sor-wood-oak-steam-0.jpg](assets/bulk-wave-05/stages/sor-wood-oak-steam-0.jpg) : Capture du produit Steam 985890 — source de matériaux et ambiance à inspecter; ne prouve pas une carte ni un lieu identiques.. SHA-256 `cf0a18da4005f93b5e8d44988173b12f4e3d30c61714bcd4f46c12b0bb524047`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/985890/ss_0cbc51b8ec12859e9f180217bee8b973f9b99924.1920x1080.jpg?t=1763718423.
- [assets/bulk-wave-05/stages/sor-wood-oak-steam-1.jpg](assets/bulk-wave-05/stages/sor-wood-oak-steam-1.jpg) : Capture du produit Steam 985890 — source de matériaux et ambiance à inspecter; ne prouve pas une carte ni un lieu identiques.. SHA-256 `c7c4f1df98d48b5c6fea48ae861cc885158449dad7338389f8aa4ee7889e59e6`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/985890/ss_1f48943ea994936e2a75463b46ea635f72ba3a0a.1920x1080.jpg?t=1763718423.

### Preuves et revue

- Ancien fichier rpg.webp réellement présent et identique au blob Git 51ed695abb66dd5ba427ae92a102e993d1ba37d5.
- Étude de scène pour lisibilité du sol et architecture; validation du plan jouable et des références canoniques non acquise.
- Profil de scène relu: DLC/StreetsOfRage/data/stageLoreProfiles.js
- Aucune approbation 1:1; aucune géométrie de niveau ni collision modifiée.
- Inspection: chaussée dégagée, bois/métal/verre et éclairage urbain cohérents. Plan exact de Chinatown et façades nommées non vérifiés.
- Sol visible examiné dans le fichier natif et la planche 384px: ni collision ni route jouable testée.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: one finished environment concept candidate for the Multiverse Breach developer art review, a readable 2D game stage. SUBJECT AND CONTINUITY: Wood Oak — rue de Chinatown. Streets of Rage 4, Wood Oak City, quartier de Chinatown. A nighttime side-scrolling Chinatown street, deep blue and purple façades, strong red paper lanterns and warm orange restaurant interiors, wet asphalt with reflections, shuttered storefronts and fire escapes, stylized bold comic urban shapes, readable empty road. VIEW: wide landscape 3:2, camera roughly human eye level with mild three-quarter depth, show a wide continuous walkable ground across the bottom 28 percent of the image, no giant foreground prop blocking traversal. ART DIRECTION: polished detailed hand-painted 2D game environment, faithful recognizable architecture and material vocabulary of this exact setting, coherent directional lighting, crisp structural edges and restrained atmospheric depth. GAME-SCALE READ: keep center-left and center-right floor unobstructed, clear distinction between background and floor, moderate contrast behind 72px-high characters, reserve upper 12 percent for future HUD overlay. TECHNICAL OUTPUT: one opaque landscape image, no panels or collage, no written labels, no UI, no lettering or invented logos, no characters or monsters, no watermarks, no fake gameplay screenshot. LOCKS: preserve the named continuity and important landmarks, do not mix universes. Reference inputs: the old project image is a composition comparison only; official game screenshots if included guide materials, not a copied exact camera. Produce an original coherent single scene. This is a visual draft, not an assertion of measured one-to-one map reconstruction."
]
```

## Mercy Hospital — toit de l’hôpital — Left 4 Dead

Identité : `l4d-mercy`. Continuité : Left 4 Dead 2008, final No Mercy.

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=l4d-mercy). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/stages/l4d-mercy-old.webp](assets/bulk-wave-05/stages/l4d-mercy-old.webp) — 1672 × 941 — SHA-256 `fb189dc552d0286c430141c14b041447a6f361987bdbeee8cd9d015f8a6f2acb`.

Proposition : [assets/bulk-wave-05/stages/l4d-mercy-candidate.png](assets/bulk-wave-05/stages/l4d-mercy-candidate.png) — 1536 × 1024 — SHA-256 `befb134a3cd96da2ff44d93ae81e72c60d60d93cfc50cc9299b6c7616ae28a8d`.

### Références et limites

- [assets/bulk-wave-05/stages/l4d-mercy-old.webp](assets/bulk-wave-05/stages/l4d-mercy-old.webp) : Image générée du projet: référence de composition historique uniquement; le lien externe indique la continuité, pas une capture indépendante.. SHA-256 `fb189dc552d0286c430141c14b041447a6f361987bdbeee8cd9d015f8a6f2acb`.
  Source déclarée : https://store.steampowered.com/app/500/Left_4_Dead/.
- [assets/bulk-wave-05/stages/l4d-mercy-steam-0.jpg](assets/bulk-wave-05/stages/l4d-mercy-steam-0.jpg) : Capture du produit Steam 500 — source de matériaux et ambiance à inspecter; ne prouve pas une carte ni un lieu identiques.. SHA-256 `910a55f989b48cd9a597511a42e97ae05bb004c5468f0b01f5b880a4717c2fb0`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/500/0000006028.1920x1080.jpg?t=1745368560.
- [assets/bulk-wave-05/stages/l4d-mercy-steam-1.jpg](assets/bulk-wave-05/stages/l4d-mercy-steam-1.jpg) : Capture du produit Steam 500 — source de matériaux et ambiance à inspecter; ne prouve pas une carte ni un lieu identiques.. SHA-256 `e7b3a407495a4abd8e67364a0ac495b7ecfeed2ce1e09369cd798c3b4d06c648`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/500/0000006029.1920x1080.jpg?t=1745368560.

### Preuves et revue

- Ancien fichier rpg.webp réellement présent et identique au blob Git aeec09eb2b5b8918daf742c913ed41793d53906b.
- Étude de scène pour lisibilité du sol et architecture; validation du plan jouable et des références canoniques non acquise.
- Profil de scène relu: DLC/Left4Dead/data/stageLoreProfiles.js
- Aucune approbation 1:1; aucune géométrie de niveau ni collision modifiée.
- Inspection: toit, héliport et équipements lisibles. Nombre/position des accès et coordonnées du final No Mercy non recopiés; carte non certifiée.
- Sol visible examiné dans le fichier natif et la planche 384px: ni collision ni route jouable testée.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: one finished environment concept candidate for the Multiverse Breach developer art review, a readable 2D game stage. SUBJECT AND CONTINUITY: Mercy Hospital — toit de l’hôpital. Left 4 Dead 2008, final No Mercy. A large grim rooftop hospital evacuation arena at night, broad concrete roof, raised square helipad on one side, industrial ventilation housings, low parapet, surrounding dark city buildings, greenish cold floodlights and dull orange distant haze, two clear routes around central ventilation block. VIEW: wide landscape 3:2, camera roughly human eye level with mild three-quarter depth, show a wide continuous walkable ground across the bottom 28 percent of the image, no giant foreground prop blocking traversal. ART DIRECTION: polished detailed hand-painted 2D game environment, faithful recognizable architecture and material vocabulary of this exact setting, coherent directional lighting, crisp structural edges and restrained atmospheric depth. GAME-SCALE READ: keep center-left and center-right floor unobstructed, clear distinction between background and floor, moderate contrast behind 72px-high characters, reserve upper 12 percent for future HUD overlay. TECHNICAL OUTPUT: one opaque landscape image, no panels or collage, no written labels, no UI, no lettering or invented logos, no characters or monsters, no watermarks, no fake gameplay screenshot. LOCKS: preserve the named continuity and important landmarks, do not mix universes. Reference inputs: the old project image is a composition comparison only; official game screenshots if included guide materials, not a copied exact camera. Produce an original coherent single scene. This is a visual draft, not an assertion of measured one-to-one map reconstruction."
]
```

## Grandes Plaines — piège du marécage — Prey

Identité : `prey-bog`. Continuité : Prey film 2022, territoire comanche en 1719, finale dans la tourbière.

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=prey-bog). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/stages/prey-bog-old.webp](assets/bulk-wave-05/stages/prey-bog-old.webp) — 1672 × 941 — SHA-256 `b0912080bb24c0a6f5159aaf798a65d2428cbddd747384cf6963464f40b2d119`.

Proposition : [assets/bulk-wave-05/stages/prey-bog-candidate.png](assets/bulk-wave-05/stages/prey-bog-candidate.png) — 1536 × 1024 — SHA-256 `8e2c9e02c904449e5598d2285e9b2d5b99b49938724add2f4e0eb6246ce9ed82`.

### Références et limites

- [assets/bulk-wave-05/stages/prey-bog-old.webp](assets/bulk-wave-05/stages/prey-bog-old.webp) : Image générée du projet: référence de composition historique uniquement; le lien externe indique la continuité, pas une capture indépendante.. SHA-256 `b0912080bb24c0a6f5159aaf798a65d2428cbddd747384cf6963464f40b2d119`.
  Source déclarée : https://www.20thcenturystudios.com/movies/prey.

### Preuves et revue

- Ancien fichier rpg.webp réellement présent et identique au blob Git 9816a8b030b5bee22d4d4608e1ed588ab2d788dd.
- Étude de scène pour lisibilité du sol et architecture; validation du plan jouable et des références canoniques non acquise.
- Profil de scène relu: DLC/Prey/data/stageLoreProfiles.js
- Aucune approbation 1:1; aucune géométrie de niveau ni collision modifiée.
- Inspection: tourbière et forêt brûlée, absence de technologie, sol de rive lisible. Topologie de la scène du film et flore exacte non établies. Homonyme Prey2017 écarté.
- Sol visible examiné dans le fichier natif et la planche 384px: ni collision ni route jouable testée.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: one opaque wide 3:2 polished hand-painted 2D game stage candidate. SUBJECT: The mud-bog finale location from Prey, the 2022 film, Comanche territory in 1719, not the unrelated science fiction video game. A shallow dark mud bog crossing a clearing in a burned Great Plains forest, sparse charred trunks, clumps of prairie grass, bent dry branches, low muddy earthen banks and a clear firm walkable shoreline across the bottom 28 percent of the picture. Autumn ochre and brown palette, pale overcast daylight, distant low wooded ridge. Camera at human height, mild three-quarter depth, center unobstructed with two clear approach routes on the banks, distinct ground silhouette. Preserve North American 1719 natural environment, no modern architecture, no spacecraft, no technological props, no people, no Predator figure or aliens, no blood. Restrained fog only far away, no UI, lettering, frames, logos or collage. The old project image is preserved separately for comparison, not supplied as an art input. Produce an original coherent single scene based on this exact setting. This is a visual draft, not a claim of measured one-to-one reconstruction."
]
```

## Vortex Rikers — pont carcéral — Unreal

Identité : `unreal-vortex`. Continuité : Unreal 1998, épave du Vortex Rikers sur Na Pali.

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=unreal-vortex). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/stages/unreal-vortex-old.webp](assets/bulk-wave-05/stages/unreal-vortex-old.webp) — 1536 × 864 — SHA-256 `d18eb06e197742248bbe797ae73d9e97710cff44c8287a4c08f302483c7dd7f1`.

Proposition : [assets/bulk-wave-05/stages/unreal-vortex-candidate.png](assets/bulk-wave-05/stages/unreal-vortex-candidate.png) — 1536 × 1024 — SHA-256 `c9cd189c96b5d17165a47143f034291669de25bb83e582a9b13bf1d7b427cabb`.

### Références et limites

- [assets/bulk-wave-05/stages/unreal-vortex-old.webp](assets/bulk-wave-05/stages/unreal-vortex-old.webp) : Image générée du projet: référence de composition historique uniquement; le lien externe indique la continuité, pas une capture indépendante.. SHA-256 `d18eb06e197742248bbe797ae73d9e97710cff44c8287a4c08f302483c7dd7f1`.
  Source déclarée : https://www.epicgames.com/unrealtournament/.
- [assets/bulk-wave-05/stages/unreal-vortex-steam-0.jpg](assets/bulk-wave-05/stages/unreal-vortex-steam-0.jpg) : Capture du produit Steam 13250 — source de matériaux et ambiance à inspecter; ne prouve pas une carte ni un lieu identiques.. SHA-256 `80777e8234c78ef86229fba2a5b5ec0d56bfeace41168c7ae990fdff6eadfeb0`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/13250/0000003762.1920x1080.jpg?t=1671033925.
- [assets/bulk-wave-05/stages/unreal-vortex-steam-1.jpg](assets/bulk-wave-05/stages/unreal-vortex-steam-1.jpg) : Capture du produit Steam 13250 — source de matériaux et ambiance à inspecter; ne prouve pas une carte ni un lieu identiques.. SHA-256 `ae4f350e049e7e1fbbdb6d690e44a8b5f5144814b8876a35f9dea74aeeb73f53`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/13250/0000003763.1920x1080.jpg?t=1671033925.

### Preuves et revue

- Ancien fichier rpg.webp réellement présent et identique au blob Git 1238f4cad1221e35e9ef27f6a17b7a0dca72394d.
- Étude de scène pour lisibilité du sol et architecture; validation du plan jouable et des références canoniques non acquise.
- Profil de scène relu: DLC/Unreal/data/stageLoreProfiles.js
- Aucune approbation 1:1; aucune géométrie de niveau ni collision modifiée.
- Inspection: métal rouillé, couloirs et brèche vers Na Pali cohérents comme vocabulaire. Architecture spécifique de Vortex Rikers non démontrée; scène générique à revoir.
- Sol visible examiné dans le fichier natif et la planche 384px: ni collision ni route jouable testée.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: one finished environment concept candidate for the Multiverse Breach developer art review, a readable 2D game stage. SUBJECT AND CONTINUITY: Vortex Rikers — pont carcéral. Unreal 1998, épave du Vortex Rikers sur Na Pali. A damaged prison spaceship corridor from the 1998 game Unreal, dark oxidized ribbed steel bulkheads, chunky low-poly proportions, rust orange emergency lights, heavy square doorframes, broken conduits, broad grated floor with clear central passage and side alcoves, faint green alien daylight through hull tear. VIEW: wide landscape 3:2, camera roughly human eye level with mild three-quarter depth, show a wide continuous walkable ground across the bottom 28 percent of the image, no giant foreground prop blocking traversal. ART DIRECTION: polished detailed hand-painted 2D game environment, faithful recognizable architecture and material vocabulary of this exact setting, coherent directional lighting, crisp structural edges and restrained atmospheric depth. GAME-SCALE READ: keep center-left and center-right floor unobstructed, clear distinction between background and floor, moderate contrast behind 72px-high characters, reserve upper 12 percent for future HUD overlay. TECHNICAL OUTPUT: one opaque landscape image, no panels or collage, no written labels, no UI, no lettering or invented logos, no characters or monsters, no watermarks, no fake gameplay screenshot. LOCKS: preserve the named continuity and important landmarks, do not mix universes. Reference inputs, if present, guide environment material language. Do not copy any conflicting layout from the previous project image; follow the named location above. Produce an original coherent single scene. This is a visual draft, not an assertion of measured one-to-one map reconstruction."
]
```

## Curien Mansion — hall du manoir — The House of the Dead

Identité : `hotd-curien`. Continuité : The House of the Dead Remake 2022, manoir Curien.

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=hotd-curien). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/stages/hotd-curien-old.webp](assets/bulk-wave-05/stages/hotd-curien-old.webp) — 1672 × 941 — SHA-256 `4bedc661728db4cc9b43efcf0fc255a6c1410d667e56b223ea3927028396dfc0`.

Proposition : [assets/bulk-wave-05/stages/hotd-curien-candidate.png](assets/bulk-wave-05/stages/hotd-curien-candidate.png) — 1536 × 1024 — SHA-256 `d2f0a71b6a0af6146f3a0f1b701050c9147c31d9f8e3f26b222f0b08ff9160ee`.

### Références et limites

- [assets/bulk-wave-05/stages/hotd-curien-old.webp](assets/bulk-wave-05/stages/hotd-curien-old.webp) : Image générée du projet: référence de composition historique uniquement; le lien externe indique la continuité, pas une capture indépendante.. SHA-256 `4bedc661728db4cc9b43efcf0fc255a6c1410d667e56b223ea3927028396dfc0`.
  Source déclarée : https://store.steampowered.com/app/1694600/THE_HOUSE_OF_THE_DEAD_Remake/.
- [assets/bulk-wave-05/stages/hotd-curien-steam-0.jpg](assets/bulk-wave-05/stages/hotd-curien-steam-0.jpg) : Capture du produit Steam 1694600 — source de matériaux et ambiance à inspecter; ne prouve pas une carte ni un lieu identiques.. SHA-256 `030eae50f8a30799436c7d10de9a78538e421c0f3da7e567fd3ccfc67c0da9ff`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1694600/ss_2a9a68648e27a78f9a3a4f9050dba9b65d0b01c7.1920x1080.jpg?t=1784895759.
- [assets/bulk-wave-05/stages/hotd-curien-steam-1.jpg](assets/bulk-wave-05/stages/hotd-curien-steam-1.jpg) : Capture du produit Steam 1694600 — source de matériaux et ambiance à inspecter; ne prouve pas une carte ni un lieu identiques.. SHA-256 `efbcc8dbbe48cd725b90550faa036fcc4a466f568a06a06c7a817641e914b18c`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1694600/ss_8ff9a2382125906320c24e2b8c4ab7e67cd65df3.1920x1080.jpg?t=1784895759.

### Preuves et revue

- Ancien fichier rpg.webp réellement présent et identique au blob Git 4e20c83ec677d53fd46cc89c208bd9a32bd06970.
- Étude de scène pour lisibilité du sol et architecture; validation du plan jouable et des références canoniques non acquise.
- Profil de scène relu: DLC/HouseOfTheDead/data/stageLoreProfiles.js
- Aucune approbation 1:1; aucune géométrie de niveau ni collision modifiée.
- Inspection: hall victorien, escalier partagé et dallage cohérents. Comptage des marches/portes et correspondance à la route arcade non validés.
- Sol visible examiné dans le fichier natif et la planche 384px: ni collision ni route jouable testée.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: one finished environment concept candidate for the Multiverse Breach developer art review, a readable 2D game stage. SUBJECT AND CONTINUITY: Curien Mansion — hall du manoir. The House of the Dead Remake 2022, manoir Curien. A decaying late-Victorian mansion entrance hall, dark carved wood wall panels, faded burgundy wallpaper, black and cream checkerboard stone floor, grand divided staircase at back, broken chandelier, cold moonlight through high windows, broad clear central approach and two side corridors; no enemies. VIEW: wide landscape 3:2, camera roughly human eye level with mild three-quarter depth, show a wide continuous walkable ground across the bottom 28 percent of the image, no giant foreground prop blocking traversal. ART DIRECTION: polished detailed hand-painted 2D game environment, faithful recognizable architecture and material vocabulary of this exact setting, coherent directional lighting, crisp structural edges and restrained atmospheric depth. GAME-SCALE READ: keep center-left and center-right floor unobstructed, clear distinction between background and floor, moderate contrast behind 72px-high characters, reserve upper 12 percent for future HUD overlay. TECHNICAL OUTPUT: one opaque landscape image, no panels or collage, no written labels, no UI, no lettering or invented logos, no characters or monsters, no watermarks, no fake gameplay screenshot. LOCKS: preserve the named continuity and important landmarks, do not mix universes. Reference inputs, if present, guide environment material language. Do not copy any conflicting layout from the previous project image; follow the named location above. Produce an original coherent single scene. This is a visual draft, not an assertion of measured one-to-one map reconstruction."
]
```

## Hadley’s Hope — coursive coloniale — Aliens

Identité : `aliens-hadley`. Continuité : Aliens 1986, Hadley’s Hope avant destruction.

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=aliens-hadley). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/stages/aliens-hadley-old.webp](assets/bulk-wave-05/stages/aliens-hadley-old.webp) — 1536 × 864 — SHA-256 `3a850a1c52d0bd195860037f85c82eb66648e6725cab098004214bba3ea1689b`.

Proposition : [assets/bulk-wave-05/stages/aliens-hadley-candidate.png](assets/bulk-wave-05/stages/aliens-hadley-candidate.png) — 1536 × 1024 — SHA-256 `92b40bd2663866ac771cbef562478ee4af29f4dfd45dfc72dac22ab795f2e110`.

### Références et limites

- [assets/bulk-wave-05/stages/aliens-hadley-old.webp](assets/bulk-wave-05/stages/aliens-hadley-old.webp) : Image générée du projet: référence de composition historique uniquement; le lien externe indique la continuité, pas une capture indépendante.. SHA-256 `3a850a1c52d0bd195860037f85c82eb66648e6725cab098004214bba3ea1689b`.
  Source déclarée : https://www.20thcenturystudios.com/movies/aliens.
- [assets/bulk-wave-05/stages/aliens-hadley-steam-0.jpg](assets/bulk-wave-05/stages/aliens-hadley-steam-0.jpg) : Capture du produit Steam 1150440 — source de matériaux et ambiance à inspecter; ne prouve pas une carte ni un lieu identiques.. SHA-256 `f7cc4943e053a57a7fac274a993ec6751759c4e14a329c02239b0e167c377e77`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1150440/ss_613cab01d11c191e5edf899e45218282ba231b6c.1920x1080.jpg?t=1757943677.
- [assets/bulk-wave-05/stages/aliens-hadley-steam-1.jpg](assets/bulk-wave-05/stages/aliens-hadley-steam-1.jpg) : Capture du produit Steam 1150440 — source de matériaux et ambiance à inspecter; ne prouve pas une carte ni un lieu identiques.. SHA-256 `8d4b3d361b0fac91919b723e0f8f65ffd592722623a68df6956982aa085df3e1`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1150440/ss_7947e366afc7b13a627e7773092e00a06a88201f.1920x1080.jpg?t=1757943677.

### Preuves et revue

- Ancien fichier rpg.webp réellement présent et identique au blob Git 514bcb856e3f27356bb29638ab4c1b3e5968bdfa.
- Étude de scène pour lisibilité du sol et architecture; validation du plan jouable et des références canoniques non acquise.
- Profil de scène relu: DLC/Aliens/data/stageLoreProfiles.js
- Aucune approbation 1:1; aucune géométrie de niveau ni collision modifiée.
- Inspection: coursive industrielle et sol grillagé lisibles. Absence de repère prouvant Hadley’s Hope; décor générique à comparer à des plans du film.
- Sol visible examiné dans le fichier natif et la planche 384px: ni collision ni route jouable testée.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: one finished environment concept candidate for the Multiverse Breach developer art review, a readable 2D game stage. SUBJECT AND CONTINUITY: Hadley’s Hope — coursive coloniale. Aliens 1986, Hadley’s Hope avant destruction. Hadleys Hope colony interior in Aliens 1986, blue-gray ribbed industrial steel corridors, bulky wall conduits and overhead pipe bundles, utilitarian fluorescent ceiling strips, damp grated floor, heavy pressure doors, distant amber hazard light, elbow corridor junction with two clear floor-level approaches, no alien creatures. VIEW: wide landscape 3:2, camera roughly human eye level with mild three-quarter depth, show a wide continuous walkable ground across the bottom 28 percent of the image, no giant foreground prop blocking traversal. ART DIRECTION: polished detailed hand-painted 2D game environment, faithful recognizable architecture and material vocabulary of this exact setting, coherent directional lighting, crisp structural edges and restrained atmospheric depth. GAME-SCALE READ: keep center-left and center-right floor unobstructed, clear distinction between background and floor, moderate contrast behind 72px-high characters, reserve upper 12 percent for future HUD overlay. TECHNICAL OUTPUT: one opaque landscape image, no panels or collage, no written labels, no UI, no lettering or invented logos, no characters or monsters, no watermarks, no fake gameplay screenshot. LOCKS: preserve the named continuity and important landmarks, do not mix universes. Reference inputs, if present, guide environment material language. Do not copy any conflicting layout from the previous project image; follow the named location above. Produce an original coherent single scene. This is a visual draft, not an assertion of measured one-to-one map reconstruction."
]
```

## Whiskey Outpost — cour du fort — Starship Troopers

Identité : `starship-whiskey`. Continuité : Starship Troopers film 1997, Whiskey Outpost, remparts intacts.

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=starship-whiskey). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/stages/starship-whiskey-old.webp](assets/bulk-wave-05/stages/starship-whiskey-old.webp) — 1672 × 941 — SHA-256 `211d58c0cce26faae7df9aa4f750629c690cbd18c30471a5bc33a40465b7db4b`.

Proposition : [assets/bulk-wave-05/stages/starship-whiskey-candidate.png](assets/bulk-wave-05/stages/starship-whiskey-candidate.png) — 1536 × 1024 — SHA-256 `575888fc316eb35f453e684375f83b82fdcf3f5cc0c57cf5b07ce6d2bf0f29ea`.

### Références et limites

- [assets/bulk-wave-05/stages/starship-whiskey-old.webp](assets/bulk-wave-05/stages/starship-whiskey-old.webp) : Image générée du projet: référence de composition historique uniquement; le lien externe indique la continuité, pas une capture indépendante.. SHA-256 `211d58c0cce26faae7df9aa4f750629c690cbd18c30471a5bc33a40465b7db4b`.
  Source déclarée : https://www.starshiptroopersgame.com/.
- [assets/bulk-wave-05/stages/starship-whiskey-steam-0.jpg](assets/bulk-wave-05/stages/starship-whiskey-steam-0.jpg) : Capture du produit Steam 1202130 — source de matériaux et ambiance à inspecter; ne prouve pas une carte ni un lieu identiques.. SHA-256 `dee5d0d4414b7ea425165be9e0bd1ee153479512dfb8e02b081d32d545c8b217`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1202130/b9b626ea030a78fc66ad7b3d0013b4581cc905e6/ss_b9b626ea030a78fc66ad7b3d0013b4581cc905e6.1920x1080.jpg?t=1792488369.
- [assets/bulk-wave-05/stages/starship-whiskey-steam-1.jpg](assets/bulk-wave-05/stages/starship-whiskey-steam-1.jpg) : Capture du produit Steam 1202130 — source de matériaux et ambiance à inspecter; ne prouve pas une carte ni un lieu identiques.. SHA-256 `439a35935d34c5c6752767eb39831d55129a0b24f6a450364825e23693f991e8`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1202130/2e4d43db75b24c0d404a8e9bc637bcc9ebf09e00/ss_2e4d43db75b24c0d404a8e9bc637bcc9ebf09e00.1920x1080.jpg?t=1792488369.

### Preuves et revue

- Ancien fichier rpg.webp réellement présent et identique au blob Git 01a35cf9bdfd9167ecf14b13d9b016bc51580dce.
- Étude de scène pour lisibilité du sol et architecture; validation du plan jouable et des références canoniques non acquise.
- Profil de scène relu: DLC/StarshipTroopers/data/stageLoreProfiles.js
- Aucune approbation 1:1; aucune géométrie de niveau ni collision modifiée.
- Inspection: fort désertique et remparts visibles. Structure de la porte et topologie exactes de Whiskey Outpost non validées.
- Sol visible examiné dans le fichier natif et la planche 384px: ni collision ni route jouable testée.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: one finished environment concept candidate for the Multiverse Breach developer art review, a readable 2D game stage. SUBJECT AND CONTINUITY: Whiskey Outpost — cour du fort. Starship Troopers film 1997, Whiskey Outpost, remparts intacts. Whiskey Outpost from the 1997 Starship Troopers film, squat gray military prefab fort in a barren ochre desert basin, concrete and steel retaining walls, continuous rampart walkways, square watchtower and wide gate, scattered low supply crates at edges, open central courtyard, dusty sunset, no soldiers or insects. VIEW: wide landscape 3:2, camera roughly human eye level with mild three-quarter depth, show a wide continuous walkable ground across the bottom 28 percent of the image, no giant foreground prop blocking traversal. ART DIRECTION: polished detailed hand-painted 2D game environment, faithful recognizable architecture and material vocabulary of this exact setting, coherent directional lighting, crisp structural edges and restrained atmospheric depth. GAME-SCALE READ: keep center-left and center-right floor unobstructed, clear distinction between background and floor, moderate contrast behind 72px-high characters, reserve upper 12 percent for future HUD overlay. TECHNICAL OUTPUT: one opaque landscape image, no panels or collage, no written labels, no UI, no lettering or invented logos, no characters or monsters, no watermarks, no fake gameplay screenshot. LOCKS: preserve the named continuity and important landmarks, do not mix universes. Reference inputs, if present, guide environment material language. Do not copy any conflicting layout from the previous project image; follow the named location above. Produce an original coherent single scene. This is a visual draft, not an assertion of measured one-to-one map reconstruction."
]
```

## Oakside — chemin forestier — Slender

Identité : `slender-oakside`. Continuité : Slender The Arrival 2013, forêt d’Oakside.

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=slender-oakside). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/stages/slender-oakside-old.webp](assets/bulk-wave-05/stages/slender-oakside-old.webp) — 1536 × 864 — SHA-256 `9e5a1b54e797cd28bbdd08a385c1af45c589abb2f3189bf7fcf3e4d7a974bfce`.

Proposition : [assets/bulk-wave-05/stages/slender-oakside-candidate.png](assets/bulk-wave-05/stages/slender-oakside-candidate.png) — 1536 × 1024 — SHA-256 `06dd1c1575904f56db6956e63a58668671b249c99aa8d8881fd1281579e095f4`.

### Références et limites

- [assets/bulk-wave-05/stages/slender-oakside-old.webp](assets/bulk-wave-05/stages/slender-oakside-old.webp) : Image générée du projet: référence de composition historique uniquement; le lien externe indique la continuité, pas une capture indépendante.. SHA-256 `9e5a1b54e797cd28bbdd08a385c1af45c589abb2f3189bf7fcf3e4d7a974bfce`.
  Source déclarée : https://www.slenderarrival.com/.
- [assets/bulk-wave-05/stages/slender-oakside-steam-0.jpg](assets/bulk-wave-05/stages/slender-oakside-steam-0.jpg) : Capture du produit Steam 252330 — source de matériaux et ambiance à inspecter; ne prouve pas une carte ni un lieu identiques.. SHA-256 `4518da712fd7fb8caac37cf7a38a70da986d59727b4e429bef6e13531e75d5e5`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/252330/ss_3cc97d48443f4237f689bb6cf8ef27377b46b44a.1920x1080.jpg?t=1726514166.
- [assets/bulk-wave-05/stages/slender-oakside-steam-1.jpg](assets/bulk-wave-05/stages/slender-oakside-steam-1.jpg) : Capture du produit Steam 252330 — source de matériaux et ambiance à inspecter; ne prouve pas une carte ni un lieu identiques.. SHA-256 `c2675ceb01ead246c592adb099c438da0a3e7c3363ade052ef127a096771401c`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/252330/ss_353e56a20dfc49a01ed4cee4e2014d7b9f2962d0.1920x1080.jpg?t=1726514166.

### Preuves et revue

- Ancien fichier rpg.webp réellement présent et identique au blob Git 964142b6a4fb3a24bc912b1a98ab1de3992d870a.
- Étude de scène pour lisibilité du sol et architecture; validation du plan jouable et des références canoniques non acquise.
- Profil de scène relu: DLC/SlenderMan/data/stageLoreProfiles.js
- Aucune approbation 1:1; aucune géométrie de niveau ni collision modifiée.
- Inspection: sentier, forêt, cabanon et château d’eau lisibles. Cette étude est explicitement The Arrival2013, pas preuve de fidélité au profil Eight Pages2012 du jeu.
- Sol visible examiné dans le fichier natif et la planche 384px: ni collision ni route jouable testée.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: one finished environment concept candidate for the Multiverse Breach developer art review, a readable 2D game stage. SUBJECT AND CONTINUITY: Oakside — chemin forestier. Slender The Arrival 2013, forêt d’Oakside. A dark temperate pine and birch forest from Slender The Arrival, moonlit narrow gravel path widening into a clearing, low abandoned wooden information shelter off to one side, wooden fence and distant water tower silhouette, fog limited to far background, clear full-width ground strip in foreground, no figures. VIEW: wide landscape 3:2, camera roughly human eye level with mild three-quarter depth, show a wide continuous walkable ground across the bottom 28 percent of the image, no giant foreground prop blocking traversal. ART DIRECTION: polished detailed hand-painted 2D game environment, faithful recognizable architecture and material vocabulary of this exact setting, coherent directional lighting, crisp structural edges and restrained atmospheric depth. GAME-SCALE READ: keep center-left and center-right floor unobstructed, clear distinction between background and floor, moderate contrast behind 72px-high characters, reserve upper 12 percent for future HUD overlay. TECHNICAL OUTPUT: one opaque landscape image, no panels or collage, no written labels, no UI, no lettering or invented logos, no characters or monsters, no watermarks, no fake gameplay screenshot. LOCKS: preserve the named continuity and important landmarks, do not mix universes. Reference inputs, if present, guide environment material language. Do not copy any conflicting layout from the previous project image; follow the named location above. Produce an original coherent single scene. This is a visual draft, not an assertion of measured one-to-one map reconstruction."
]
```

## Asakusa — rue Taishō — Demon Slayer

Identité : `demon-asakusa`. Continuité : Demon Slayer, arc Asakusa, Japon Taishō nocturne.

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=demon-asakusa). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/stages/demon-asakusa-old.webp](assets/bulk-wave-05/stages/demon-asakusa-old.webp) — 1672 × 941 — SHA-256 `611eb55602ba6c31b81e895ab2ea094983f01db503f1442f68f6ffe2bade3197`.

Proposition : [assets/bulk-wave-05/stages/demon-asakusa-candidate.png](assets/bulk-wave-05/stages/demon-asakusa-candidate.png) — 1536 × 1024 — SHA-256 `dfe6fb63c340fa57f579f64e666526df3976401287635870ef66e0c60de2aae3`.

### Références et limites

- [assets/bulk-wave-05/stages/demon-asakusa-old.webp](assets/bulk-wave-05/stages/demon-asakusa-old.webp) : Image générée du projet: référence de composition historique uniquement; le lien externe indique la continuité, pas une capture indépendante.. SHA-256 `611eb55602ba6c31b81e895ab2ea094983f01db503f1442f68f6ffe2bade3197`.
  Source déclarée : https://demonslayer-hinokami.sega.com/.
- [assets/bulk-wave-05/stages/demon-asakusa-steam-0.jpg](assets/bulk-wave-05/stages/demon-asakusa-steam-0.jpg) : Capture du produit Steam 1490890 — source de matériaux et ambiance à inspecter; ne prouve pas une carte ni un lieu identiques.. SHA-256 `1eb63f512189655518e9ce45da56fc9fd26afbaa44f5511a0442b7dd46b6e739`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1490890/ss_098b736d17296bf0d2205795f7e3d5e0210bae42.1920x1080.jpg?t=1762753763.
- [assets/bulk-wave-05/stages/demon-asakusa-steam-1.jpg](assets/bulk-wave-05/stages/demon-asakusa-steam-1.jpg) : Capture du produit Steam 1490890 — source de matériaux et ambiance à inspecter; ne prouve pas une carte ni un lieu identiques.. SHA-256 `c6860c25f5e9734bc69a4df98fcbf3de7427b0e87db617b42616262c090652c6`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1490890/ss_c1270311ded5c2268fb0e0ebd66c0c099193fe6f.1920x1080.jpg?t=1762753763.

### Preuves et revue

- Ancien fichier rpg.webp réellement présent et identique au blob Git cfa8addf9e67ce4b6771d6e7af48f98eaef45f41.
- Étude de scène pour lisibilité du sol et architecture; validation du plan jouable et des références canoniques non acquise.
- Profil de scène relu: DLC/DemonSlayer/data/stageLoreProfiles.js
- Aucune approbation 1:1; aucune géométrie de niveau ni collision modifiée.
- Inspection: matériaux et architecture Taishō cohérents, chaussée dégagée. Rue exacte et repères d’Asakusa à vérifier contre l’anime; scène urbaine générique.
- Sol visible examiné dans le fichier natif et la planche 384px: ni collision ni route jouable testée.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: one finished environment concept candidate for the Multiverse Breach developer art review, a readable 2D game stage. SUBJECT AND CONTINUITY: Asakusa — rue Taishō. Demon Slayer, arc Asakusa, Japon Taishō nocturne. Taisho-era Asakusa in Tokyo at night as depicted in Demon Slayer, wide clean pedestrian street, two-story timber and pale plaster shops, red and orange electric lanterns, early twentieth-century brick western-style buildings in distance, black power lines, warm windows, festive but empty scene, central street unobstructed. VIEW: wide landscape 3:2, camera roughly human eye level with mild three-quarter depth, show a wide continuous walkable ground across the bottom 28 percent of the image, no giant foreground prop blocking traversal. ART DIRECTION: polished detailed hand-painted 2D game environment, faithful recognizable architecture and material vocabulary of this exact setting, coherent directional lighting, crisp structural edges and restrained atmospheric depth. GAME-SCALE READ: keep center-left and center-right floor unobstructed, clear distinction between background and floor, moderate contrast behind 72px-high characters, reserve upper 12 percent for future HUD overlay. TECHNICAL OUTPUT: one opaque landscape image, no panels or collage, no written labels, no UI, no lettering or invented logos, no characters or monsters, no watermarks, no fake gameplay screenshot. LOCKS: preserve the named continuity and important landmarks, do not mix universes. Reference inputs, if present, guide environment material language. Do not copy any conflicting layout from the previous project image; follow the named location above. Produce an original coherent single scene. This is a visual draft, not an assertion of measured one-to-one map reconstruction."
]
```

## Shiganshina — rue sous la muraille — Attack on Titan

Identité : `aot-shiganshina`. Continuité : Attack on Titan saison 1, Shiganshina avant chute du mur.

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=aot-shiganshina). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/stages/aot-shiganshina-old.webp](assets/bulk-wave-05/stages/aot-shiganshina-old.webp) — 1536 × 864 — SHA-256 `944772d7796b1840ae32adf7d4434d4f7ba8243d65e03df98dd6e1d6a3e6c49c`.

Proposition : [assets/bulk-wave-05/stages/aot-shiganshina-candidate.png](assets/bulk-wave-05/stages/aot-shiganshina-candidate.png) — 1536 × 1024 — SHA-256 `a6f2e0a2b1a66b6d80aadd93bb78aa05afedccb4535061c1d24cfdc719208d6a`.

### Références et limites

- [assets/bulk-wave-05/stages/aot-shiganshina-old.webp](assets/bulk-wave-05/stages/aot-shiganshina-old.webp) : Image générée du projet: référence de composition historique uniquement; le lien externe indique la continuité, pas une capture indépendante.. SHA-256 `944772d7796b1840ae32adf7d4434d4f7ba8243d65e03df98dd6e1d6a3e6c49c`.
  Source déclarée : https://attackontitan-anime.com/.
- [assets/bulk-wave-05/stages/aot-shiganshina-steam-0.jpg](assets/bulk-wave-05/stages/aot-shiganshina-steam-0.jpg) : Capture du produit Steam 449800 — source de matériaux et ambiance à inspecter; ne prouve pas une carte ni un lieu identiques.. SHA-256 `002089c980b862413d881822fcceac9aba67d19927b4809b6ec32bc9d001b70e`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/449800/ss_d97bb3eee60a98e0a040ac0f351504bb5bd68d15.1920x1080.jpg?t=1792378892.
- [assets/bulk-wave-05/stages/aot-shiganshina-steam-1.jpg](assets/bulk-wave-05/stages/aot-shiganshina-steam-1.jpg) : Capture du produit Steam 449800 — source de matériaux et ambiance à inspecter; ne prouve pas une carte ni un lieu identiques.. SHA-256 `f789ada64cbd7ed1477160a8d6da56311e212648d62201d75b8e4e92cf89e726`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/449800/ss_65512416719232c1f0e9d48ee58c826d69c562c8.1920x1080.jpg?t=1792378892.

### Preuves et revue

- Ancien fichier rpg.webp réellement présent et identique au blob Git c761fe884e1e22c40c8580c6150965ab52e186d8.
- Étude de scène pour lisibilité du sol et architecture; validation du plan jouable et des références canoniques non acquise.
- Profil de scène relu: DLC/AttackOnTitan/data/stageLoreProfiles.js
- Aucune approbation 1:1; aucune géométrie de niveau ni collision modifiée.
- Inspection: maisons à colombages, rempart et voie centrale lisibles. Silhouette des deux tours et système de porte sont interprétés; ne pas affirmer reproduction exacte de Shiganshina.
- Sol visible examiné dans le fichier natif et la planche 384px: ni collision ni route jouable testée.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: one finished environment concept candidate for the Multiverse Breach developer art review, a readable 2D game stage. SUBJECT AND CONTINUITY: Shiganshina — rue sous la muraille. Attack on Titan saison 1, Shiganshina avant chute du mur. Shiganshina before the wall falls, dense medieval central-European half-timbered houses with steep reddish terracotta roofs, pale plaster and dark timber frames, wide cobbled street toward a massive pale stone defensive wall and centered tunnel gate, broad wall dominating skyline, no titan, no modern architecture. VIEW: wide landscape 3:2, camera roughly human eye level with mild three-quarter depth, show a wide continuous walkable ground across the bottom 28 percent of the image, no giant foreground prop blocking traversal. ART DIRECTION: polished detailed hand-painted 2D game environment, faithful recognizable architecture and material vocabulary of this exact setting, coherent directional lighting, crisp structural edges and restrained atmospheric depth. GAME-SCALE READ: keep center-left and center-right floor unobstructed, clear distinction between background and floor, moderate contrast behind 72px-high characters, reserve upper 12 percent for future HUD overlay. TECHNICAL OUTPUT: one opaque landscape image, no panels or collage, no written labels, no UI, no lettering or invented logos, no characters or monsters, no watermarks, no fake gameplay screenshot. LOCKS: preserve the named continuity and important landmarks, do not mix universes. Reference inputs, if present, guide environment material language. Do not copy any conflicting layout from the previous project image; follow the named location above. Produce an original coherent single scene. This is a visual draft, not an assertion of measured one-to-one map reconstruction."
]
```

## Akihabara — devant le laboratoire — Steins;Gate

Identité : `steins-akiba`. Continuité : Steins;Gate 2011, été 2010 à Akihabara, bâtiment du laboratoire.

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=steins-akiba). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/stages/steins-akiba-old.webp](assets/bulk-wave-05/stages/steins-akiba-old.webp) — 1672 × 941 — SHA-256 `232a1974b89db51a113c54903b1a3f180f3f97f42810be89eb958bdb082c29d0`.

Proposition : [assets/bulk-wave-05/stages/steins-akiba-candidate.png](assets/bulk-wave-05/stages/steins-akiba-candidate.png) — 1536 × 1024 — SHA-256 `4ef88ec393d54e334487803018a16b555dc6f24ee4b95cba3fef55237bb1fd9f`.

### Références et limites

- [assets/bulk-wave-05/stages/steins-akiba-old.webp](assets/bulk-wave-05/stages/steins-akiba-old.webp) : Image générée du projet: référence de composition historique uniquement; le lien externe indique la continuité, pas une capture indépendante.. SHA-256 `232a1974b89db51a113c54903b1a3f180f3f97f42810be89eb958bdb082c29d0`.
  Source déclarée : https://steinsgate.jp/.
- [assets/bulk-wave-05/stages/steins-akiba-steam-0.jpg](assets/bulk-wave-05/stages/steins-akiba-steam-0.jpg) : Capture du produit Steam 412830 — source de matériaux et ambiance à inspecter; ne prouve pas une carte ni un lieu identiques.. SHA-256 `bbaf1a36115387e8f7fb58aa38db37ebcf8411e8aa06d3078c43748aa0c898f1`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/412830/ss_48523dbba66bc7ea79c8bc46eabaee6190e005e9.1920x1080.jpg?t=1715703398.
- [assets/bulk-wave-05/stages/steins-akiba-steam-1.jpg](assets/bulk-wave-05/stages/steins-akiba-steam-1.jpg) : Capture du produit Steam 412830 — source de matériaux et ambiance à inspecter; ne prouve pas une carte ni un lieu identiques.. SHA-256 `e3c57279017a3f95ab25e6674eee3dc07ae80aafa2b435ff383c07fae7b00568`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/412830/ss_56d0a07b2ca57c72eb9c74ca918d49e3cf7a06a6.1920x1080.jpg?t=1715703398.

### Preuves et revue

- Ancien fichier rpg.webp réellement présent et identique au blob Git 4471fc159dd9ec7288b97fb1c4abe7fca472a0a2.
- Étude de scène pour lisibilité du sol et architecture; validation du plan jouable et des références canoniques non acquise.
- Profil de scène relu: DLC/SteinsGate/data/stageLoreProfiles.js
- Aucune approbation 1:1; aucune géométrie de niveau ni collision modifiée.
- Inspection: boutique d’électronique et câbles urbains cohérents. Façade, proportions des étages et emplacement de la voie ferrée interprétés, pas copie mesurée du labo.
- Sol visible examiné dans le fichier natif et la planche 384px: ni collision ni route jouable testée.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: one finished environment concept candidate for the Multiverse Breach developer art review, a readable 2D game stage. SUBJECT AND CONTINUITY: Akihabara — devant le laboratoire. Steins;Gate 2011, été 2010 à Akihabara, bâtiment du laboratoire. Akihabara Tokyo in summer 2010, street-level view of modest multi-story beige concrete mixed-use buildings, narrow second-floor future-gadget laboratory windows above small television repair shop, power poles and dense wiring, bicycles parked only at edges, nearby elevated railway and hot blue summer sky, distinct ordinary modern Japanese urban setting. VIEW: wide landscape 3:2, camera roughly human eye level with mild three-quarter depth, show a wide continuous walkable ground across the bottom 28 percent of the image, no giant foreground prop blocking traversal. ART DIRECTION: polished detailed hand-painted 2D game environment, faithful recognizable architecture and material vocabulary of this exact setting, coherent directional lighting, crisp structural edges and restrained atmospheric depth. GAME-SCALE READ: keep center-left and center-right floor unobstructed, clear distinction between background and floor, moderate contrast behind 72px-high characters, reserve upper 12 percent for future HUD overlay. TECHNICAL OUTPUT: one opaque landscape image, no panels or collage, no written labels, no UI, no lettering or invented logos, no characters or monsters, no watermarks, no fake gameplay screenshot. LOCKS: preserve the named continuity and important landmarks, do not mix universes. Reference inputs, if present, guide environment material language. Do not copy any conflicting layout from the previous project image; follow the named location above. Produce an original coherent single scene. This is a visual draft, not an assertion of measured one-to-one map reconstruction."
]
```

## Anteiku — intérieur du café — Tokyo Ghoul

Identité : `tokyo-anteiku`. Continuité : Tokyo Ghoul saison 1, café Anteiku avant destruction.

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=tokyo-anteiku). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/stages/tokyo-anteiku-old.webp](assets/bulk-wave-05/stages/tokyo-anteiku-old.webp) — 1672 × 941 — SHA-256 `eee35265820a9153a3562ba1774b1a5afe0fa182515631853a59cbf7397b6537`.

Proposition : [assets/bulk-wave-05/stages/tokyo-anteiku-candidate.png](assets/bulk-wave-05/stages/tokyo-anteiku-candidate.png) — 1536 × 1024 — SHA-256 `c6da5d465734068df8cd86f771cb1dccefd25e00c5587001118de85483379a74`.

### Références et limites

- [assets/bulk-wave-05/stages/tokyo-anteiku-old.webp](assets/bulk-wave-05/stages/tokyo-anteiku-old.webp) : Image générée du projet: référence de composition historique uniquement; le lien externe indique la continuité, pas une capture indépendante.. SHA-256 `eee35265820a9153a3562ba1774b1a5afe0fa182515631853a59cbf7397b6537`.
  Source déclarée : https://www.marv.jp/special/tokyoghoul/.

### Preuves et revue

- Ancien fichier rpg.webp réellement présent et identique au blob Git 2fa8e67a5fd2b00419aa847cbd3c533e5565a10d.
- Étude de scène pour lisibilité du sol et architecture; validation du plan jouable et des références canoniques non acquise.
- Profil de scène relu: DLC/TokyoGhoul/data/stageLoreProfiles.js
- Aucune approbation 1:1; aucune géométrie de niveau ni collision modifiée.
- Inspection: café boisé et circulation centrale cohérents. Salle plus ample que certaines vues de l’anime, mobilier et distribution à revoir; identification Anteiku non certifiée.
- Sol visible examiné dans le fichier natif et la planche 384px: ni collision ni route jouable testée.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: one finished environment concept candidate for the Multiverse Breach developer art review, a readable 2D game stage. SUBJECT AND CONTINUITY: Anteiku — intérieur du café. Tokyo Ghoul saison 1, café Anteiku avant destruction. Anteiku cafe interior from Tokyo Ghoul season one, quiet narrow two-story Japanese neighborhood cafe with warm wooden counter along the left, dark shelves with coffee cups, small round wooden tables positioned along side walls, amber pendant lamps, front glazing, warm subdued brown palette, unobstructed central floor lane, no people. VIEW: wide landscape 3:2, camera roughly human eye level with mild three-quarter depth, show a wide continuous walkable ground across the bottom 28 percent of the image, no giant foreground prop blocking traversal. ART DIRECTION: polished detailed hand-painted 2D game environment, faithful recognizable architecture and material vocabulary of this exact setting, coherent directional lighting, crisp structural edges and restrained atmospheric depth. GAME-SCALE READ: keep center-left and center-right floor unobstructed, clear distinction between background and floor, moderate contrast behind 72px-high characters, reserve upper 12 percent for future HUD overlay. TECHNICAL OUTPUT: one opaque landscape image, no panels or collage, no written labels, no UI, no lettering or invented logos, no characters or monsters, no watermarks, no fake gameplay screenshot. LOCKS: preserve the named continuity and important landmarks, do not mix universes. Reference inputs, if present, guide environment material language. Do not copy any conflicting layout from the previous project image; follow the named location above. Produce an original coherent single scene. This is a visual draft, not an assertion of measured one-to-one map reconstruction."
]
```

## Caserne Hook & Ladder 8 — garage — Ghostbusters

Identité : `ghost-firehouse`. Continuité : Ghostbusters film 1984, caserne des chasseurs de fantômes.

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=ghost-firehouse). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/stages/ghost-firehouse-old.webp](assets/bulk-wave-05/stages/ghost-firehouse-old.webp) — 1672 × 941 — SHA-256 `179a92bd086be2c26befbd8db81f3a65ac8841b4e248aa2377b3ee589324e3c1`.

Proposition : [assets/bulk-wave-05/stages/ghost-firehouse-candidate.png](assets/bulk-wave-05/stages/ghost-firehouse-candidate.png) — 1536 × 1024 — SHA-256 `4aa8c0ee65550e05d530df78aea23e7c41f7a069dde448151f9b3f3ba9faaa19`.

### Références et limites

- [assets/bulk-wave-05/stages/ghost-firehouse-old.webp](assets/bulk-wave-05/stages/ghost-firehouse-old.webp) : Image générée du projet: référence de composition historique uniquement; le lien externe indique la continuité, pas une capture indépendante.. SHA-256 `179a92bd086be2c26befbd8db81f3a65ac8841b4e248aa2377b3ee589324e3c1`.
  Source déclarée : https://www.ghostbusters.com/.
- [assets/bulk-wave-05/stages/ghost-firehouse-steam-0.jpg](assets/bulk-wave-05/stages/ghost-firehouse-steam-0.jpg) : Capture du produit Steam 1449280 — source de matériaux et ambiance à inspecter; ne prouve pas une carte ni un lieu identiques.. SHA-256 `fea966fd68792787c69790443ac34fe6d4d3a7f9b752326ad07bf1224693cb58`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1449280/ss_2dbd8ed53fc57d275b6a2a31eab82fdb9e5399aa.1920x1080.jpg?t=1607351334.
- [assets/bulk-wave-05/stages/ghost-firehouse-steam-1.jpg](assets/bulk-wave-05/stages/ghost-firehouse-steam-1.jpg) : Capture du produit Steam 1449280 — source de matériaux et ambiance à inspecter; ne prouve pas une carte ni un lieu identiques.. SHA-256 `1a2406362ecbbe5758e04f6c35ef3466f30868600652f60a7c0143511ee1df3e`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1449280/ss_fb1fca49612e4b4744bc2b381e085dad64397182.1920x1080.jpg?t=1607351334.

### Preuves et revue

- Ancien fichier rpg.webp réellement présent et identique au blob Git 4719645b9a90598c697b7e7875f15f29f910f710.
- Étude de scène pour lisibilité du sol et architecture; validation du plan jouable et des références canoniques non acquise.
- Profil de scène relu: DLC/Ghostbusters/data/stageLoreProfiles.js
- Aucune approbation 1:1; aucune géométrie de niveau ni collision modifiée.
- Inspection: brique rouge, grande porte, escalier et poteau de descente lisibles. Disposition exacte de Hook & Ladder8 non validée. Nouveau lieu, distinct du toit-temple historique conservé.
- Sol visible examiné dans le fichier natif et la planche 384px: ni collision ni route jouable testée.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: one finished environment concept candidate for the Multiverse Breach developer art review, a readable 2D game stage. SUBJECT AND CONTINUITY: Caserne Hook & Ladder 8 — garage. Ghostbusters film 1984, caserne des chasseurs de fantômes. Interior ground-floor garage of the Ghostbusters 1984 New York firehouse Hook and Ladder 8, deep red brick walls, old concrete floor, tall arched red vehicle door open to street, dark wooden stairs along side wall, vertical brass fire pole, tools and storage shelves along edges, broad empty vehicle bay, no car, no people, no ghost. VIEW: wide landscape 3:2, camera roughly human eye level with mild three-quarter depth, show a wide continuous walkable ground across the bottom 28 percent of the image, no giant foreground prop blocking traversal. ART DIRECTION: polished detailed hand-painted 2D game environment, faithful recognizable architecture and material vocabulary of this exact setting, coherent directional lighting, crisp structural edges and restrained atmospheric depth. GAME-SCALE READ: keep center-left and center-right floor unobstructed, clear distinction between background and floor, moderate contrast behind 72px-high characters, reserve upper 12 percent for future HUD overlay. TECHNICAL OUTPUT: one opaque landscape image, no panels or collage, no written labels, no UI, no lettering or invented logos, no characters or monsters, no watermarks, no fake gameplay screenshot. LOCKS: preserve the named continuity and important landmarks, do not mix universes. Reference inputs, if present, guide environment material language. Do not copy any conflicting layout from the previous project image; follow the named location above. Produce an original coherent single scene. This is a visual draft, not an assertion of measured one-to-one map reconstruction."
]
```

## Atlantis — salle de la porte — Stargate Atlantis

Identité : `atlantis-gateroom`. Continuité : Stargate Atlantis saison 1, salle de contrôle des Anciens.

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=atlantis-gateroom). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-05/stages/atlantis-gateroom-old.webp](assets/bulk-wave-05/stages/atlantis-gateroom-old.webp) — 1536 × 864 — SHA-256 `c9bb73b946db8be7a61534784ff23b22b80e23c8e4744453576579592606abc8`.

Proposition : [assets/bulk-wave-05/stages/atlantis-gateroom-candidate.png](assets/bulk-wave-05/stages/atlantis-gateroom-candidate.png) — 1536 × 1024 — SHA-256 `0ab14e3895c5dc0aba7edb33faae399d2cb85690914df374c0e49c1d4800ac10`.

### Références et limites

- [assets/bulk-wave-05/stages/atlantis-gateroom-old.webp](assets/bulk-wave-05/stages/atlantis-gateroom-old.webp) : Image générée du projet: référence de composition historique uniquement; le lien externe indique la continuité, pas une capture indépendante.. SHA-256 `c9bb73b946db8be7a61534784ff23b22b80e23c8e4744453576579592606abc8`.
  Source déclarée : https://www.mgm.com/television/stargate-atlantis.

### Preuves et revue

- Ancien fichier rpg.webp réellement présent et identique au blob Git cd91b89b960a2f66c8f768d2b6304de4adc4f1a2.
- Étude de scène pour lisibilité du sol et architecture; validation du plan jouable et des références canoniques non acquise.
- Profil de scène relu: DLC/StargateAtlantis/data/stageLoreProfiles.js
- Aucune approbation 1:1; aucune géométrie de niveau ni collision modifiée.
- Inspection: sol dégagé, escalier, vitraux et anneau visibles. Nombre de chevrons, forme de la porte Pegasus et panorama extérieur diffèrent potentiellement des plateaux; décor pas certifié.
- Sol visible examiné dans le fichier natif et la planche 384px: ni collision ni route jouable testée.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: one finished environment concept candidate for the Multiverse Breach developer art review, a readable 2D game stage. SUBJECT AND CONTINUITY: Atlantis — salle de la porte. Stargate Atlantis saison 1, salle de contrôle des Anciens. Atlantis Ancient city gate room from Stargate Atlantis season one, distinctive tall angular architecture in blue-gray metal and pale stone, dormant circular Pegasus stargate with nine chevrons on a short stair dais at far center, stained-glass geometric windows in warm amber and blue, broad staircase up one side to control balcony, spacious clear floor, no active water portal, no people. VIEW: wide landscape 3:2, camera roughly human eye level with mild three-quarter depth, show a wide continuous walkable ground across the bottom 28 percent of the image, no giant foreground prop blocking traversal. ART DIRECTION: polished detailed hand-painted 2D game environment, faithful recognizable architecture and material vocabulary of this exact setting, coherent directional lighting, crisp structural edges and restrained atmospheric depth. GAME-SCALE READ: keep center-left and center-right floor unobstructed, clear distinction between background and floor, moderate contrast behind 72px-high characters, reserve upper 12 percent for future HUD overlay. TECHNICAL OUTPUT: one opaque landscape image, no panels or collage, no written labels, no UI, no lettering or invented logos, no characters or monsters, no watermarks, no fake gameplay screenshot. LOCKS: preserve the named continuity and important landmarks, do not mix universes. Reference inputs, if present, guide environment material language. Do not copy any conflicting layout from the previous project image; follow the named location above. Produce an original coherent single scene. This is a visual draft, not an assertion of measured one-to-one map reconstruction."
]
```
