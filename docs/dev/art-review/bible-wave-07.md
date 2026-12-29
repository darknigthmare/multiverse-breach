# Bible de production — grands lots, vague 07

Source du jeu examinée : `2e318811f3f27afe67edb4923aec65fd60f1d36c`.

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
| missing-characters | 24 | 11 | 13 | 11 | 0 | 0 |
| character-repairs | 24 | 23 | 1 | 23 | 0 | 0 |
| stage-repairs | 16 | 16 | 0 | 16 | 0 | 0 |

## Critères communs

- Verrouiller le personnage, l’opus, l’époque et la tenue avant toute production.
- Lire silhouette, proportions, visage, équipement et matériaux à la taille native puis à 72 px.
- Vérifier alpha réel, cadrage et appui ; produire les animations et ancrages séparément.
- Pour un stage, contrôler architecture, matériaux, sol lisible, itinéraires et zones de combat.
- Mesurer la carte, ses collisions, ses accès et ses performances dans le mode concerné.
- Garder les références partielles et les refus explicites ; aucun changement de fournisseur pour contourner un refus.
- Toute approbation 1:1 et toute intégration nécessitent une revue supplémentaire documentée.

Appels consignés : 65. PNG de génération conservés, essais compris : 51.

Une cible dotée d’un PNG courant compte une fois dans la production, même si une correction a été nécessaire.

## Références encore à qualifier

[Recherches, sources inaccessibles et motifs de report](bulk/wave-07/reference-deferrals.json). Une page de référence trouvée sans image exploitable ne produit aucun nouveau PNG et ne termine pas l’écart concerné.

## Defective turret — Portal

Identité : `w07-missing-defective-red-eye-turret`. Continuité : Portal2 (2011), original campaign turret manufacturing line, dark defective sentry model.

Classement : `quality-retake-of-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-missing-defective-red-eye-turret). Fidélité canonique approuvée : non. Intégration : non.

Reprise d’un écart de qualité : [missing-defective-red-eye-turret](bulk-review.html?item=missing-defective-red-eye-turret) (wave-05).

Motif : Successful output used wrong co-op-robot identity; true new gameplay screenshot qualifies dark defective-turret model. This subject itself was never refused.. L’ancien PNG reste conservé ; cette nouvelle proposition ne constitue pas une approbation automatique.

Ancien : [assets/bulk-wave-07/missing/defective-red-eye-turret-old-wave05.png](assets/bulk-wave-07/missing/defective-red-eye-turret-old-wave05.png) — 1254 × 1254 — SHA-256 `4ddbc948201f61cc8a500da49aa050717102e52f9cb08d7a33f1bbd950f0c507`.

Proposition : [assets/bulk-wave-07/missing/defective-red-eye-turret-attempt02-candidate.png](assets/bulk-wave-07/missing/defective-red-eye-turret-attempt02-candidate.png) — 1254 × 1254 — SHA-256 `18fffcf58be378fa93e93094178ce7b099b2543c84ec85fa1cad0fc3f301f369`.

### Références et limites

- [assets/bulk-wave-07/missing/references/defective-turret-gameplay2011.jpg](assets/bulk-wave-07/missing/references/defective-turret-gameplay2011.jpg) : Reference is an actual Portal2 GAMEPLAY SCREENSHOT with dialogue label DefectiveTurret. Subject is the dark exposed turret immediately LEFT OF CENTER on catwalk next to pillar/stairs, about x43–58percent/y33–83percent. It has a tall stripped teardrop metal outline/frame, small rectangular module above the red/orange optic, dark internal bars and narrow tripod supports, without white outer armor panels. It is an inanimate tripod machine: no human torso/arms/hands/boots. Crosshair partly covers optic; lower supports are dark/partially occluded. Preserve observed mechanical frame and record unobserved rear/foot detail as review limitation. Exclude all UI, subtitle text, portalgun and catwalk scenery.. SHA-256 `df9ad274a368b9e62ffbdc8ef2c10407ad40372b1c861dafb2954710da168b75`.
  Source déclarée : https://images.steamusercontent.com/ugc/594683394259084223/3AE86A3FC1994C6F70E5CA4FECE0ED94ED35FE5C/?imw=1024&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/portal/defective-red-eye-turret.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "scope": "Exact resolved runtime raster path is absent at sourceCommit; does not assert no other image of this identity exists."}
- {"code": "SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/references/defective-turret-steam-screenshots.source.txt", "url": "https://steamcommunity.com/app/620/screenshots/?searchText=defective+turret", "sha256": "53eeb11eb45db0971146fc7f722d221cf63b2a0565123934455a0b7327237a3f"}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/source-documents/DLC/Portal/data/enemies.js", "sourcePath": "DLC/Portal/data/enemies.js", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "gitBlob": "124da7cb5288ad0abd2db60cb477a153017951bb", "sha256": "5bd6a9979f1023887a0ed9c62bbe8db78f9bd93333514ff1182ed1c807b71841", "scope": "Exact pinned game source declaring this encounter identity. Chosen production image edition is separate from unspecified game incarnation."}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "activeActorIncarnation": "Portal 2 (2011), defective turret from the turret manufacturing line", "activeActorIncarnationEvidence": "ACTOR_DECLARED", "chosenProductionTarget": "Portal2 (2011), original campaign turret manufacturing line, dark defective sentry model", "recoveredDeclaredGameContinuity": true, "changesRuntimeContract": false, "scope": "Production target distinguished from active actor declaration; unspecified actors remain unspecified in runtime."}
- Source image actually inspected before generation; missing views are not claimed as a complete turnaround.
- Static development candidate only; no live-game raster binding or animation supplied.
- Native independent review confirmed four distinct supports: rear-left, front-left, short central rear foot, front-right. Source and prompt expect a tripod. Initial output is archived byte-exact; one targeted correction is authorized, not an earlier provider refusal retry.
- Attempt02 inspected at native size: three separate external support ends remain; central extra support absent. This corrects the observed count defect only; framing/alpha/sensor shape and full source fidelity still require QA. Attempt01 and v05 old remain unchanged.
- At alpha>=128, silhouette does not clear8% on every side. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.

Motif enregistré :

```text
Targeted correction of four-support geometry; this subject has no previous provider refusal.
```

### Essais conservés

- [assets/bulk-wave-07/missing/defective-red-eye-turret-attempt01.png](assets/bulk-wave-07/missing/defective-red-eye-turret-attempt01.png) — SHA-256 `123309e51081e4cd12250c796854aceb9b304646c79cf3ddca3a26701011abb4`.

Historique de génération :

```json
[
  {
    "id": "w07-missing-defective-red-eye-turret-attempt-01",
    "kind": "initial-quality-retake",
    "generation": {
      "attempt": 1,
      "status": "generated",
      "attempts": 1,
      "tool": "image_gen.imagegen",
      "prompt": "Create ONE complete isolated single-pose gameplay sprite of Defective turret. Exact chosen production target: Portal2 (2011), original campaign turret manufacturing line, dark defective sentry model.\nUse ONLY the attached independently published source image as identity/model evidence. Observations and limits: Reference is an actual Portal2 GAMEPLAY SCREENSHOT with dialogue label DefectiveTurret. Subject is the dark exposed turret immediately LEFT OF CENTER on catwalk next to pillar/stairs, about x43–58percent/y33–83percent. It has a tall stripped teardrop metal outline/frame, small rectangular module above the red/orange optic, dark internal bars and narrow tripod supports, without white outer armor panels. It is an inanimate tripod machine: no human torso/arms/hands/boots. Crosshair partly covers optic; lower supports are dark/partially occluded. Preserve observed mechanical frame and record unobserved rear/foot detail as review limitation. Exclude all UI, subtitle text, portalgun and catwalk scenery.\nVIEW/STYLE: complete three-quarter side view facing screen right, neutral idle, faithful source anatomy, proportions, costume, materials and palette. Crisp polished hand-painted2D game shading and clear contour readable at72px; do not redesign as a crossover costume. Exactly one character or one machine, no duplicate pose.\nCANVAS:1024square, truly TRANSPARENT alpha. Entire subject, feet, hair, tail, weapon and accessories visible. Keep all solid sprite pixels inside CENTRAL70PERCENT of canvas, leaving at least12percent clear alpha margin on every side. Do not zoom/crop to fill frame. No ground plane, pedestal, drop shadow, scenery, smoke, ambient glow, matte or halo. No text, labels, UI, signatures, grid or animation. Missing reference views remain unverified; this is a development candidate requiring source comparison and72px review, not automatic1:1 approval.",
      "promptSha256": "5bafa9967c20648d15327f65df096b0f3c0d9557563467427349ba642715c38c",
      "inputReferenceHashes": [
        "df9ad274a368b9e62ffbdc8ef2c10407ad40372b1c861dafb2954710da168b75"
      ],
      "startedAtUtc": "2026-12-29T11:27:15.362Z",
      "toolInput": {
        "prompt": "Create ONE complete isolated single-pose gameplay sprite of Defective turret. Exact chosen production target: Portal2 (2011), original campaign turret manufacturing line, dark defective sentry model.\nUse ONLY the attached independently published source image as identity/model evidence. Observations and limits: Reference is an actual Portal2 GAMEPLAY SCREENSHOT with dialogue label DefectiveTurret. Subject is the dark exposed turret immediately LEFT OF CENTER on catwalk next to pillar/stairs, about x43–58percent/y33–83percent. It has a tall stripped teardrop metal outline/frame, small rectangular module above the red/orange optic, dark internal bars and narrow tripod supports, without white outer armor panels. It is an inanimate tripod machine: no human torso/arms/hands/boots. Crosshair partly covers optic; lower supports are dark/partially occluded. Preserve observed mechanical frame and record unobserved rear/foot detail as review limitation. Exclude all UI, subtitle text, portalgun and catwalk scenery.\nVIEW/STYLE: complete three-quarter side view facing screen right, neutral idle, faithful source anatomy, proportions, costume, materials and palette. Crisp polished hand-painted2D game shading and clear contour readable at72px; do not redesign as a crossover costume. Exactly one character or one machine, no duplicate pose.\nCANVAS:1024square, truly TRANSPARENT alpha. Entire subject, feet, hair, tail, weapon and accessories visible. Keep all solid sprite pixels inside CENTRAL70PERCENT of canvas, leaving at least12percent clear alpha margin on every side. Do not zoom/crop to fill frame. No ground plane, pedestal, drop shadow, scenery, smoke, ambient glow, matte or halo. No text, labels, UI, signatures, grid or animation. Missing reference views remain unverified; this is a development candidate requiring source comparison and72px review, not automatic1:1 approval.",
        "transparent_background": true,
        "referenced_image_paths": [
          "/tmp/MB-art/docs/dev/art-review/assets/bulk-wave-07/missing/references/defective-turret-gameplay2011.jpg"
        ]
      },
      "outputHint": null,
      "originalToolPngPreserved": true,
      "completedAtUtc": "2026-12-29T11:29:36.553Z"
    },
    "candidate": {
      "src": "assets/bulk-wave-07/missing/defective-red-eye-turret-attempt01.png",
      "sha256": "123309e51081e4cd12250c796854aceb9b304646c79cf3ddca3a26701011abb4",
      "width": 1254,
      "height": 1254,
      "alpha": true,
      "alphaExtrema": [
        0,
        255
      ],
      "boundingBox": [
        41,
        124,
        1164,
        1214
      ],
      "layout": {
        "columns": 1,
        "rows": 1,
        "frames": 1
      },
      "unalteredToolOutput": true
    },
    "references": [
      {
        "src": "assets/bulk-wave-07/missing/references/defective-turret-gameplay2011.jpg",
        "url": "https://images.steamusercontent.com/ugc/594683394259084223/3AE86A3FC1994C6F70E5CA4FECE0ED94ED35FE5C/?imw=1024&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false",
        "pageUrl": "https://steamcommunity.com/app/620/screenshots/?searchText=defective+turret",
        "width": 1024,
        "height": 576,
        "sha256": "df9ad274a368b9e62ffbdc8ef2c10407ad40372b1c861dafb2954710da168b75",
        "scope": "Reference is an actual Portal2 GAMEPLAY SCREENSHOT with dialogue label DefectiveTurret. Subject is the dark exposed turret immediately LEFT OF CENTER on catwalk next to pillar/stairs, about x43–58percent/y33–83percent. It has a tall stripped teardrop metal outline/frame, small rectangular module above the red/orange optic, dark internal bars and narrow tripod supports, without white outer armor panels. It is an inanimate tripod machine: no human torso/arms/hands/boots. Crosshair partly covers optic; lower supports are dark/partially occluded. Preserve observed mechanical frame and record unobserved rear/foot detail as review limitation. Exclude all UI, subtitle text, portalgun and catwalk scenery.",
        "inspectedBeforeGeneration": true,
        "independent": true,
        "authority": "Actual gameplay/source-character depiction; source/model limits remain explicit."
      }
    ],
    "review": {
      "status": "reviewed-with-limits",
      "visualFit": "failed-support-geometry",
      "notes": [
        "Identity improved from old P-body-like draft; failed-support-geometry: four distinct supports instead of tripod."
      ],
      "canonicalFidelityApproved": false
    }
  },
  {
    "id": "w07-missing-defective-red-eye-turret-attempt-02",
    "kind": "targeted-support-geometry-correction",
    "generation": {
      "attempt": 2,
      "status": "generated",
      "tool": "image_gen.imagegen",
      "prompt": "Edit the FIRST attached existing transparent PNG with ONE local structural correction. It is the already generated dark exposed Portal 2 Defective Turret, with correct identity but FOUR visible support ends. Remove ONLY the SHORT FOURTH CENTRAL SUPPORT descending vertically from underneath the chassis, between the long front-left and front-right legs. Leave transparent space exactly where this short central extra foot was. Keep EXACTLY THREE external supports: the far-left rear long support, the long lower-left front support, and the long lower-right front support. Do not remove any of those three; do not add another foot, wheel, limb or stabilizer. Preserve the existing dark metal chassis, rectangular upper module, red circular optic, camera angle, material, single pose and overall framing. The SECOND attached genuine Portal 2 gameplay screenshot is bounded identity evidence only; do not reproduce its catwalk, UI, subtitles, crosshair, player weapon or environment. Return one isolated complete single-pose sprite, the edited robot only, genuine transparent alpha around and between components, no ground, no shadow plane, no glow halo, no writing. This is a geometry correction of a successful earlier output, not a new character design.",
      "promptSha256": "90cf3862685b9e607ee418f47c008610f58a7bd67e2da2af701128488e9a5a3a",
      "inputReferenceHashes": [
        "123309e51081e4cd12250c796854aceb9b304646c79cf3ddca3a26701011abb4",
        "df9ad274a368b9e62ffbdc8ef2c10407ad40372b1c861dafb2954710da168b75"
      ],
      "toolInput": {
        "prompt": "Edit the FIRST attached existing transparent PNG with ONE local structural correction. It is the already generated dark exposed Portal 2 Defective Turret, with correct identity but FOUR visible support ends. Remove ONLY the SHORT FOURTH CENTRAL SUPPORT descending vertically from underneath the chassis, between the long front-left and front-right legs. Leave transparent space exactly where this short central extra foot was. Keep EXACTLY THREE external supports: the far-left rear long support, the long lower-left front support, and the long lower-right front support. Do not remove any of those three; do not add another foot, wheel, limb or stabilizer. Preserve the existing dark metal chassis, rectangular upper module, red circular optic, camera angle, material, single pose and overall framing. The SECOND attached genuine Portal 2 gameplay screenshot is bounded identity evidence only; do not reproduce its catwalk, UI, subtitles, crosshair, player weapon or environment. Return one isolated complete single-pose sprite, the edited robot only, genuine transparent alpha around and between components, no ground, no shadow plane, no glow halo, no writing. This is a geometry correction of a successful earlier output, not a new character design.",
        "transparent_background": true,
        "referenced_image_paths": [
          "/tmp/MB-art/docs/dev/art-review/assets/bulk-wave-07/missing/defective-red-eye-turret-attempt01.png",
          "/tmp/MB-art/docs/dev/art-review/assets/bulk-wave-07/missing/references/defective-turret-gameplay2011.jpg"
        ]
      },
      "startedAtUtc": "2026-12-29T12:07:54.388Z",
      "reason": "Targeted correction of four-support geometry; this subject has no previous provider refusal.",
      "originalToolPngPreserved": true,
      "outputHint": null,
      "completedAtUtc": "2026-12-29T12:08:37.046Z",
      "attempts": 1
    },
    "candidate": {
      "src": "assets/bulk-wave-07/missing/defective-red-eye-turret-attempt02-candidate.png",
      "sha256": "18fffcf58be378fa93e93094178ce7b099b2543c84ec85fa1cad0fc3f301f369",
      "width": 1254,
      "height": 1254,
      "alpha": true,
      "alphaExtrema": [
        0,
        255
      ],
      "boundingBox": [
        0,
        53,
        1236,
        1230
      ],
      "layout": {
        "columns": 1,
        "rows": 1,
        "frames": 1
      },
      "unalteredToolOutput": true
    },
    "references": [
      {
        "src": "assets/bulk-wave-07/missing/defective-red-eye-turret-attempt01.png",
        "sha256": "123309e51081e4cd12250c796854aceb9b304646c79cf3ddca3a26701011abb4",
        "width": 1254,
        "height": 1254,
        "alpha": true,
        "alphaExtrema": [
          0,
          255
        ],
        "boundingBox": [
          41,
          124,
          1164,
          1214
        ],
        "layout": {
          "columns": 1,
          "rows": 1,
          "frames": 1
        },
        "unalteredToolOutput": true,
        "scope": "Successful v07 attempt01 input for local support correction, not an independent canonical reference.",
        "independent": false
      },
      {
        "src": "assets/bulk-wave-07/missing/references/defective-turret-gameplay2011.jpg",
        "url": "https://images.steamusercontent.com/ugc/594683394259084223/3AE86A3FC1994C6F70E5CA4FECE0ED94ED35FE5C/?imw=1024&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false",
        "pageUrl": "https://steamcommunity.com/app/620/screenshots/?searchText=defective+turret",
        "width": 1024,
        "height": 576,
        "sha256": "df9ad274a368b9e62ffbdc8ef2c10407ad40372b1c861dafb2954710da168b75",
        "scope": "Reference is an actual Portal2 GAMEPLAY SCREENSHOT with dialogue label DefectiveTurret. Subject is the dark exposed turret immediately LEFT OF CENTER on catwalk next to pillar/stairs, about x43–58percent/y33–83percent. It has a tall stripped teardrop metal outline/frame, small rectangular module above the red/orange optic, dark internal bars and narrow tripod supports, without white outer armor panels. It is an inanimate tripod machine: no human torso/arms/hands/boots. Crosshair partly covers optic; lower supports are dark/partially occluded. Preserve observed mechanical frame and record unobserved rear/foot detail as review limitation. Exclude all UI, subtitle text, portalgun and catwalk scenery.",
        "inspectedBeforeGeneration": true,
        "independent": true,
        "authority": "Actual gameplay/source-character depiction; source/model limits remain explicit."
      }
    ],
    "review": {
      "result": "three-visible-supports-observed",
      "notes": [
        "Native image inspected: the short central fourth support is removed; three distinct external supports remain, rear-left/front-left/front-right.",
        "Identity/chassis/optic broadly retained. Source optic is partly occluded by gameplay crosshair; complete mechanical geometry is not approved 1:1."
      ],
      "canonicalFidelityApproved": false
    }
  }
]
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Edit the FIRST attached existing transparent PNG with ONE local structural correction. It is the already generated dark exposed Portal 2 Defective Turret, with correct identity but FOUR visible support ends. Remove ONLY the SHORT FOURTH CENTRAL SUPPORT descending vertically from underneath the chassis, between the long front-left and front-right legs. Leave transparent space exactly where this short central extra foot was. Keep EXACTLY THREE external supports: the far-left rear long support, the long lower-left front support, and the long lower-right front support. Do not remove any of those three; do not add another foot, wheel, limb or stabilizer. Preserve the existing dark metal chassis, rectangular upper module, red circular optic, camera angle, material, single pose and overall framing. The SECOND attached genuine Portal 2 gameplay screenshot is bounded identity evidence only; do not reproduce its catwalk, UI, subtitles, crosshair, player weapon or environment. Return one isolated complete single-pose sprite, the edited robot only, genuine transparent alpha around and between components, no ground, no shadow plane, no glow halo, no writing. This is a geometry correction of a successful earlier output, not a new character design."
]
```

## Handsome Jack — Borderlands

Identité : `w07-missing-handsome-jack-echo`. Continuité : Borderlands2 (2012), Gearbox HandsomeJack original model.

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-missing-handsome-jack-echo). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-07/missing/handsome-jack-echo-candidate.png](assets/bulk-wave-07/missing/handsome-jack-echo-candidate.png) — 1254 × 1254 — SHA-256 `362843cfbe64224858b1ecb3a9a4c8d825588dd118205cb62fd3fe8d767caa49`.

### Références et limites

- [assets/bulk-wave-07/missing/references/handsome-jack-echo-source.png](assets/bulk-wave-07/missing/references/handsome-jack-echo-source.png) : Complete source render shows asymmetric swept dark hair with pale streak, artificial pale face mask with fastening seams, dark long jacket, orange waistcoat, yellow lower shirt, dark grey trousers, belt/holster and brown strapped shoes. Preserve the mismatched eye/face-mask character and source cel-shaded proportions. No hologram distortion or invented Echo apparatus; Echo is encounter label.. SHA-256 `24acae5a31bab3cdd19cfe6246fbd535f0d8feee79e4631048869ba7aef513e2`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/9/90/Handsome_Jack.png.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/borderlands/handsome-jack-echo.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "scope": "Exact resolved runtime raster path is absent at sourceCommit; does not assert no other image of this identity exists."}
- {"code": "SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/references/handsome-jack-echo.source.txt", "url": "https://en.wikipedia.org/wiki/Handsome_Jack", "sha256": "78f11acb8ebe065248ffa7a20cb429161e79a48dc3cad6a72f291c939b191145"}
- {"code": "SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/references/handsome-jack-echo-image-provenance.source.txt", "url": "https://en.wikipedia.org/wiki/File:Handsome_Jack.png", "sha256": "b0c0434bc9bf37aeb96f99aae990e25357f91efcec930bb0bed865bfbf60aab8"}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/source-documents/DLC/Borderlands/data/expandedUniverses.js", "sourcePath": "DLC/Borderlands/data/expandedUniverses.js", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "gitBlob": "4892fe0270b5dfb5ce9b21490035390ee29e9a24", "sha256": "8cf6c3df82414e5b61d5fd273bdb07e3c6994c8721f2998f372f650ff23b2efa", "scope": "Exact pinned game source declaring this encounter identity. Chosen production image edition is separate from unspecified game incarnation."}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "Borderlands2 (2012), Gearbox HandsomeJack original model", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "Production target distinguished from active actor declaration; unspecified actors remain unspecified in runtime."}
- Source image actually inspected before generation; missing views are not claimed as a complete turnaround.
- Static development candidate only; no live-game raster binding or animation supplied.
- At alpha>=128, silhouette does not clear8% on every side. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.
- Native independent review and220/72px contact: mask seams, asymmetric hair, long jacket, orange/yellow layers, holster and strapped shoes retained. Mask fasteners, eyes and fine straps still unapproved. Static folded-arm source pose; no invented Echo hologram.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose gameplay sprite of Handsome Jack. Exact chosen production target: Borderlands2 (2012), Gearbox HandsomeJack original model.\n",
  "Use ONLY the attached independently published source image as identity/model evidence. Observations and limits: Complete source render shows asymmetric swept dark hair with pale streak, artificial pale face mask with fastening seams, dark long jacket, orange waistcoat, yellow lower shirt, dark grey trousers, belt/holster and brown strapped shoes. Preserve the mismatched eye/face-mask character and source cel-shaded proportions. No hologram distortion or invented Echo apparatus; Echo is encounter label.\n",
  "VIEW/STYLE: complete three-quarter side view facing screen right, neutral idle, faithful source anatomy, proportions, costume, materials and palette. Crisp polished hand-painted2D game shading and clear contour readable at72px; do not redesign as a crossover costume. Exactly one character or one machine, no duplicate pose.\n",
  "CANVAS:1024square, truly TRANSPARENT alpha. Entire subject, feet, hair, tail, weapon and accessories visible. Keep all solid sprite pixels inside CENTRAL70PERCENT of canvas, leaving at least12percent clear alpha margin on every side. Do not zoom/crop to fill frame. No ground plane, pedestal, drop shadow, scenery, smoke, ambient glow, matte or halo. No text, labels, UI, signatures, grid or animation. Missing reference views remain unverified; this is a development candidate requiring source comparison and72px review, not automatic1:1 approval."
]
```

## Sauron — The Lord of the Rings

Identité : `w07-missing-sauron`. Continuité : The Lord of the Rings:The Fellowship of the Ring (2001), armored Sauron prologue model.

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=w07-missing-sauron). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

- [assets/bulk-wave-07/missing/references/sauron-source.jpg](assets/bulk-wave-07/missing/references/sauron-source.jpg) : Source film screenshot directly shows spiked black/grey helmet with long blade-like crown, dark slitted face, dense dark metal chest/shoulder armor and reaching spiked gauntlet with gold OneRing. Preserve source-specific ominous metal silhouette. Source is a bust/upper-body view: lower armor/feet not directly established and require later comparison. No Annatar human form, eye-tower or generic golden fantasy armor.. SHA-256 `1f8c41740bc74a64b00a45d46f3c9dee31f451484a64b0d3ada81e09f5230ad2`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/3/3a/Sauron.jpg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/the-lord-of-the-rings/sauron.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "scope": "Exact resolved runtime raster path is absent at sourceCommit; does not assert no other image of this identity exists."}
- {"code": "SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/references/sauron.source.txt", "url": "https://en.wikipedia.org/wiki/Sauron", "sha256": "b345daa486781982c1844c2c32c09adb06203fcae391ee6ecbf82dc264dceb9f"}
- {"code": "SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/references/sauron-image-provenance.source.txt", "url": "https://en.wikipedia.org/wiki/File:Sauron.jpg", "sha256": "a2fdb7fb026b93a93b73e289936e26cbe29594926344c8423e067fbd5a954408"}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/source-documents/DLC/TheLordOfTheRings/data/expandedUniverses.js", "sourcePath": "DLC/TheLordOfTheRings/data/expandedUniverses.js", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "gitBlob": "6a332c3f95a01130f8c4c052c521157a011fec68", "sha256": "d0b5c721e57a44ff11be3906c55351666e0db8e3c71214b2c0796859ff8044a0", "scope": "Exact pinned game source declaring this encounter identity. Chosen production image edition is separate from unspecified game incarnation."}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "The Lord of the Rings:The Fellowship of the Ring (2001), armored Sauron prologue model", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "Production target distinguished from active actor declaration; unspecified actors remain unspecified in runtime."}
- Source image actually inspected before generation; missing views are not claimed as a complete turnaround.
- Static development candidate only; no live-game raster binding or animation supplied.
- Actual provider refusal archived. No successful image exists for this target; no retry/rephrase/provider substitution performed or planned.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID d219fd2d-e3d8-4fbb-896e-e776b33ebe3c.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose gameplay sprite of Sauron. Exact chosen production target: The Lord of the Rings:The Fellowship of the Ring (2001), armored Sauron prologue model.\n",
  "Use ONLY the attached independently published source image as identity/model evidence. Observations and limits: Source film screenshot directly shows spiked black/grey helmet with long blade-like crown, dark slitted face, dense dark metal chest/shoulder armor and reaching spiked gauntlet with gold OneRing. Preserve source-specific ominous metal silhouette. Source is a bust/upper-body view: lower armor/feet not directly established and require later comparison. No Annatar human form, eye-tower or generic golden fantasy armor.\n",
  "VIEW/STYLE: complete three-quarter side view facing screen right, neutral idle, faithful source anatomy, proportions, costume, materials and palette. Crisp polished hand-painted2D game shading and clear contour readable at72px; do not redesign as a crossover costume. Exactly one character or one machine, no duplicate pose.\n",
  "CANVAS:1024square, truly TRANSPARENT alpha. Entire subject, feet, hair, tail, weapon and accessories visible. Keep all solid sprite pixels inside CENTRAL70PERCENT of canvas, leaving at least12percent clear alpha margin on every side. Do not zoom/crop to fill frame. No ground plane, pedestal, drop shadow, scenery, smoke, ambient glow, matte or halo. No text, labels, UI, signatures, grid or animation. Missing reference views remain unverified; this is a development candidate requiring source comparison and72px review, not automatic1:1 approval."
]
```

## Kayako Saeki — The Grudge

Identité : `w07-missing-kayako-saeki-onryo`. Continuité : The Grudge (2004), TakakoFuji/Kayako original US-film promotional model.

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-missing-kayako-saeki-onryo). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-07/missing/kayako-saeki-onryo-candidate.png](assets/bulk-wave-07/missing/kayako-saeki-onryo-candidate.png) — 1254 × 1254 — SHA-256 `66dd891aed94d4c288e893c489453defa13caee637c8ddc5fa60027dfa278b97`.

### Références et limites

- [assets/bulk-wave-07/missing/references/kayako-saeki-onryo-source.jpg](assets/bulk-wave-07/missing/references/kayako-saeki-onryo-source.jpg) : Source directly shows pale adult Japanese woman with very long straight black hair partly covering face, one dark wide eye and simple white sleeveless nightdress visible at shoulder/chest. Single fully clothed ghost in neutral upright pose, no blood/wounds/attack. Complete plain long white nightdress; hem and feet are outside source and remain unqualified. Preserve actual TakakoFuji face structure and hair, no Samara/Sadako substitution.. SHA-256 `dcc44ceafd03a844bb3ed4517f29dc45ccc9f123848913cf56a77c867c9380a0`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/1/1d/Kayako_Saeki_%28_Takako_Fuji%29.jpg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/the-grudge/kayako-saeki-onryo.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "scope": "Exact resolved runtime raster path is absent at sourceCommit; does not assert no other image of this identity exists."}
- {"code": "SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/references/kayako-saeki-onryo.source.txt", "url": "https://en.wikipedia.org/wiki/Kayako_Saeki", "sha256": "9a1f681cb7af14b4b9702f9030a5789ed1173135f7eb698e11875ee2b990ef91"}
- {"code": "SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/references/kayako-saeki-onryo-image-provenance.source.txt", "url": "https://en.wikipedia.org/wiki/File:Kayako_Saeki_%28_Takako_Fuji%29.jpg", "sha256": "b0f671670ffb6477faddcf7e6cb31aeef327ba0d2367b97ee2ef4871a03dce98"}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/source-documents/DLC/TheGrudge/data/featuredUniversePacks.js", "sourcePath": "DLC/TheGrudge/data/featuredUniversePacks.js", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "gitBlob": "fec64f7e0b1fd122ae3f6b417dd1c43bc21a8edf", "sha256": "fd2a8753aaabff85013eaf2e24eff7322b663b2081623a51b4d5da1e7585c823", "scope": "Exact pinned game source declaring this encounter identity. Chosen production image edition is separate from unspecified game incarnation."}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "The Grudge (2004), TakakoFuji/Kayako original US-film promotional model", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "Production target distinguished from active actor declaration; unspecified actors remain unspecified in runtime."}
- Source image actually inspected before generation; missing views are not claimed as a complete turnaround.
- Static development candidate only; no live-game raster binding or animation supplied.
- At alpha>=128, silhouette does not clear8% on every side. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.
- Native independent review and220/72px: long dark hair, pale adult face and sleeveless white upper nightdress read. Full skirt/hem, hands, legs and bare feet were extrapolated below portrait; not a qualified film fullbody.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose gameplay sprite of Kayako Saeki. Exact chosen production target: The Grudge (2004), TakakoFuji/Kayako original US-film promotional model.\n",
  "Use ONLY the attached independently published source image as identity/model evidence. Observations and limits: Source directly shows pale adult Japanese woman with very long straight black hair partly covering face, one dark wide eye and simple white sleeveless nightdress visible at shoulder/chest. Single fully clothed ghost in neutral upright pose, no blood/wounds/attack. Complete plain long white nightdress; hem and feet are outside source and remain unqualified. Preserve actual TakakoFuji face structure and hair, no Samara/Sadako substitution.\n",
  "VIEW/STYLE: complete three-quarter side view facing screen right, neutral idle, faithful source anatomy, proportions, costume, materials and palette. Crisp polished hand-painted2D game shading and clear contour readable at72px; do not redesign as a crossover costume. Exactly one character or one machine, no duplicate pose.\n",
  "CANVAS:1024square, truly TRANSPARENT alpha. Entire subject, feet, hair, tail, weapon and accessories visible. Keep all solid sprite pixels inside CENTRAL70PERCENT of canvas, leaving at least12percent clear alpha margin on every side. Do not zoom/crop to fill frame. No ground plane, pedestal, drop shadow, scenery, smoke, ambient glow, matte or halo. No text, labels, UI, signatures, grid or animation. Missing reference views remain unverified; this is a development candidate requiring source comparison and72px review, not automatic1:1 approval."
]
```

## Ash / Ian Holm — Alien

Identité : `w07-missing-ash-synthetic-saboteur`. Continuité : Alien (1979), intact Ash science officer aboard Nostromo.

Classement : `quality-retake-of-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-missing-ash-synthetic-saboteur). Fidélité canonique approuvée : non. Intégration : non.

Reprise d’un écart de qualité : [missing-ash-synthetic-saboteur](bulk-review.html?item=missing-ash-synthetic-saboteur) (wave-05).

Motif : Successful old draft transferred Kane costume/identity. New intact IanHolm source independently checked and correct FARLEFT subject qualified; lower legs still unseen.. L’ancien PNG reste conservé ; cette nouvelle proposition ne constitue pas une approbation automatique.

Ancien : [assets/bulk-wave-07/missing/ash-synthetic-saboteur-old-wave05.png](assets/bulk-wave-07/missing/ash-synthetic-saboteur-old-wave05.png) — 1254 × 1254 — SHA-256 `1ab5d854ca7f50e696f89b17bfea013967ce548bf3959189d096f8f33fd590b0`.

Proposition : [assets/bulk-wave-07/missing/ash-synthetic-saboteur-candidate.png](assets/bulk-wave-07/missing/ash-synthetic-saboteur-candidate.png) — 1254 × 1254 — SHA-256 `634f688da4797cbc4c30a6bd0ec72c3cc3bf08826e86cbd8b92216843cea8065`.

### Références et limites

- [assets/bulk-wave-07/missing/references/ash-ianholm-intact-1979-source.jpg](assets/bulk-wave-07/missing/references/ash-ianholm-intact-1979-source.jpg) : ONLY the man at FAR LEFT leaning forward in BLUE-GREY uniform is Ash/IanHolm. His face is near x27percent/y48percent; subject region x0–38percent,y32–100percent. Preserve short dark/graying hair, mature IanHolm face, blue-grey collared science-officer work top with chest pockets/zips and Nostromo left-sleeve patch. Exclude every other crew member; bearded center man and cream-shirted right man are NOT Ash. No cream uniform, no damaged android face. Source qualifies head/torso/sleeves only. Neutral upright fullbody, simple dark work trousers and black work shoes remain unverified extrapolations; never claim fullbody1:1. Old wrong draft is comparison only, not supplied as reference.. SHA-256 `fc9b62883d368aecf7fa1e563926f07a90f694cd6fabd4476754ed0f0b8ad2b3`.
  Source déclarée : https://fr.web.img2.acsta.net/pictures/17/04/19/17/18/555301.jpg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/alien/ash-synthetic-saboteur.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "scope": "Exact resolved runtime raster path is absent at sourceCommit; does not assert no other image of this identity exists."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/source-documents/DLC/Alien/data/loreAccuratePacks.js", "sourcePath": "DLC/Alien/data/loreAccuratePacks.js", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "gitBlob": "140b8c4dd8dc3ae1c2e9a21467f019b5788942fd", "sha256": "e99bbb740c5184026894f9577e1a40d3920d904148d32fbd413ed0f996897f1a", "scope": "Exact pinned game source declaring this encounter identity. Chosen production image edition is separate from unspecified game incarnation."}
- {"code": "SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/references/ash-ianholm-photo-18364290.source.txt", "url": "https://www.allocine.fr/personne/fichepersonne-263/photos/detail/?cmediafile=18364290", "sha256": "e9496540825b75215bdbb907199a34db1b44246444d55758b29b9e4c07f7752d", "scope": "Raw inert page captured before generation by root; copied into this lane after output for archival. Confirms actual Alien/Ian Holm attribution; far-left man is Ash."}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "Alien (1979), intact Ash science officer aboard Nostromo", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "Production target distinguished from active actor declaration; unspecified actors remain unspecified in runtime."}
- Actual source inspected before call; unseen zones remain unverified.
- Chosen visual incarnation is a production decision, not a game canon declaration. Static pose only, no runtime binding.
- At alpha>=128, silhouette does not clear8% on every side. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.
- Native independent review and220/72px: correct far-left Ian Holm/Ash subject and blue-grey chest garment/left sleeve patch replace the v05 mistaken cream/Kane-like outfit. Trousers, belt, shoes and upright fullbody proportions remain extrapolated, not film-validated. Same bridge setting as earlier scene; the new high-resolution frame and corrected identity attribution are the qualified inputs.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose gameplay sprite of Ash / Ian Holm. Exact chosen visual production target: Alien (1979), intact Ash science officer aboard Nostromo.\n",
  "Use the attached published reference(s) for this same named character/model. Observations and limits: ONLY the man at FAR LEFT leaning forward in BLUE-GREY uniform is Ash/IanHolm. His face is near x27percent/y48percent; subject region x0–38percent,y32–100percent. Preserve short dark/graying hair, mature IanHolm face, blue-grey collared science-officer work top with chest pockets/zips and Nostromo left-sleeve patch. Exclude every other crew member; bearded center man and cream-shirted right man are NOT Ash. No cream uniform, no damaged android face. Source qualifies head/torso/sleeves only. Neutral upright fullbody, simple dark work trousers and black work shoes remain unverified extrapolations; never claim fullbody1:1. Old wrong draft is comparison only, not supplied as reference.\n",
  "VIEW/STYLE: complete three-quarter side view facing screen right, neutral idle, faithful source anatomy, proportions, costume, materials and palette. Crisp polished hand-painted2D game shading and clear contour readable at72px; do not redesign as a crossover costume. Exactly one character or one machine, no duplicate pose.\n",
  "CANVAS:1024square, truly TRANSPARENT alpha. Entire subject, feet, hair, tail, weapon and accessories visible. Keep all solid sprite pixels inside CENTRAL70PERCENT of canvas, leaving at least12percent clear alpha margin on every side. Do not zoom/crop to fill frame. No ground plane, pedestal, drop shadow, scenery, smoke, ambient glow, matte or halo. No text, labels, UI, signatures, grid or animation. Missing reference views remain unverified; this is a development candidate requiring source comparison and72px review, not automatic1:1 approval."
]
```

## Hannibal Lecter — The Silence of the Lambs

Identité : `w07-missing-hannibal-lecter-escape-pattern`. Continuité : The Silence of the Lambs (1991), transport-muzzle portrait model.

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-missing-hannibal-lecter-escape-pattern). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-07/missing/hannibal-lecter-escape-pattern-candidate.png](assets/bulk-wave-07/missing/hannibal-lecter-escape-pattern-candidate.png) — 1254 × 1254 — SHA-256 `f12c13c4169b2b1ecedf4c6e8513a1573fdc3d3060bcb2f0e6598faac24468b4`.

### Références et limites

- [assets/bulk-wave-07/missing/references/hannibal-lecter-escape-pattern-source.jpg](assets/bulk-wave-07/missing/references/hannibal-lecter-escape-pattern-source.jpg) : Reference is AnthonyHopkins as Hannibal: receding combed hair, green/hazel eyes, tan perforated transport muzzle with central metal bars and pale grey-beige prison top. One neutral standing fully clothed figure, no wounds/weapon/attack. Complete simple pale prison trousers and plain shoes are unverified below crop. Exclude trolley/metal background.. SHA-256 `1dcea548287047279d82b002fb136786e2fc7e079cbd0e797f0c8dfd17b7d337`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/6/6e/Hannibal_Lecter_in_Silence_of_the_Lambs.jpg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/the-silence-of-the-lambs/hannibal-lecter-escape-pattern.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "scope": "Exact resolved runtime raster path is absent at sourceCommit; does not assert no other image of this identity exists."}
- {"src": "assets/bulk-wave-07/missing/references/hannibal-lecter-escape-pattern.source.txt", "url": "https://en.wikipedia.org/wiki/Hannibal_Lecter", "sha256": "aa68d1bc22aca6563d6470b87759d78062d06571c365b906a1a1248a4ca963ff", "code": "SOURCE_DOCUMENT"}
- {"src": "assets/bulk-wave-07/missing/references/hannibal-lecter-escape-pattern-image-provenance.source.txt", "url": "https://en.wikipedia.org/wiki/File:Hannibal_Lecter_in_Silence_of_the_Lambs.jpg", "sha256": "74f9f741be9208e22f03109079dc45400cd42d1cbc55677fceea54877f5c2e93", "code": "SOURCE_DOCUMENT"}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/source-documents/DLC/TheSilenceOfTheLambs/data/expandedUniverses.js", "sourcePath": "DLC/TheSilenceOfTheLambs/data/expandedUniverses.js", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "gitBlob": "bb2b73b2ee75e90947ea6031fe9b467dc6b2b7a5", "sha256": "872148df9252ddbbaff132af6390b158081987318ac97630b36cf6e8a9b1017c", "scope": "Exact pinned game source declaring this encounter identity. Chosen production image edition is separate from unspecified game incarnation."}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "The Silence of the Lambs (1991), transport-muzzle portrait model", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "Production target distinguished from active actor declaration; unspecified actors remain unspecified in runtime."}
- Actual source inspected before call; unseen zones remain unverified.
- Chosen visual incarnation is a production decision, not a game canon declaration. Static pose only, no runtime binding.
- At alpha>=128, silhouette does not clear8% on every side. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.
- Native independent review and220/72px: adult bald/receding head and tan perforated transport muzzle retained. Portrait qualifies mask/head/upper costume only; prison trousers, shoes and full upright body are inferred. Exact Anthony Hopkins likeness unapproved.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose gameplay sprite of Hannibal Lecter. Exact chosen visual production target: The Silence of the Lambs (1991), transport-muzzle portrait model.\n",
  "Use the attached published reference(s) for this same named character/model. Observations and limits: Reference is AnthonyHopkins as Hannibal: receding combed hair, green/hazel eyes, tan perforated transport muzzle with central metal bars and pale grey-beige prison top. One neutral standing fully clothed figure, no wounds/weapon/attack. Complete simple pale prison trousers and plain shoes are unverified below crop. Exclude trolley/metal background.\n",
  "VIEW/STYLE: complete three-quarter side view facing screen right, neutral idle, faithful source anatomy, proportions, costume, materials and palette. Crisp polished hand-painted2D game shading and clear contour readable at72px; do not redesign as a crossover costume. Exactly one character or one machine, no duplicate pose.\n",
  "CANVAS:1024square, truly TRANSPARENT alpha. Entire subject, feet, hair, tail, weapon and accessories visible. Keep all solid sprite pixels inside CENTRAL70PERCENT of canvas, leaving at least12percent clear alpha margin on every side. Do not zoom/crop to fill frame. No ground plane, pedestal, drop shadow, scenery, smoke, ambient glow, matte or halo. No text, labels, UI, signatures, grid or animation. Missing reference views remain unverified; this is a development candidate requiring source comparison and72px review, not automatic1:1 approval."
]
```

## Gus Fring — Breaking Bad

Identité : `w07-missing-gus-fring-operation`. Continuité : BetterCallSaul season3 (2017), shared BreakingBad continuity, yellow-shirt model.

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-missing-gus-fring-operation). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-07/missing/gus-fring-operation-candidate.png](assets/bulk-wave-07/missing/gus-fring-operation-candidate.png) — 1254 × 1254 — SHA-256 `5e0e314826c9599194928cd23ae11f07403f67ecef5debe831b35f2548893e5c`.

### Références et limites

- [assets/bulk-wave-07/missing/references/gus-fring-operation-source.png](assets/bulk-wave-07/missing/references/gus-fring-operation-source.png) : GiancarloEsposito as GusFring: neat short dark-grey hair, thin metal glasses, pale yellow button-down shirt and narrow plain black tie. Complete simple dark business trousers and plain dark shoes, neutral posture. Lower body is unseen and unverified. Source is prequel season3, not falsely labeled a BreakingBad episode. No gun or injury.. SHA-256 `e432a51948a69a4455c7e6949670e84fdca04d2c77329dcf8d4b360db803f742`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/6/69/Gustavo_Fring_BCS_S3E10.png.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/breaking-bad/gus-fring-operation.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "scope": "Exact resolved runtime raster path is absent at sourceCommit; does not assert no other image of this identity exists."}
- {"src": "assets/bulk-wave-07/missing/references/gus-fring-operation.source.txt", "url": "https://en.wikipedia.org/wiki/Gus_Fring", "sha256": "e66d4195f27e8ef87d360f1b6be12c1002cb41176fe9a82405aba5d6389556d7", "code": "SOURCE_DOCUMENT"}
- {"src": "assets/bulk-wave-07/missing/references/gus-fring-operation-image-provenance.source.txt", "url": "https://en.wikipedia.org/wiki/File:Gustavo_Fring_BCS_S3E10.png", "sha256": "0aa6a5f794505a55e79b9e44ba805fca9e08e499ceb87d43394dfdcd96535e3c", "code": "SOURCE_DOCUMENT"}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/source-documents/DLC/BreakingBad/data/expandedUniverses.js", "sourcePath": "DLC/BreakingBad/data/expandedUniverses.js", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "gitBlob": "8fa4fa62ad299a0db759ef1fbba4cb473f2acb22", "sha256": "facc126d6bb500486613b2e1b73ae52d158d52d5e4dc3283a2520e48a1d27a21", "scope": "Exact pinned game source declaring this encounter identity. Chosen production image edition is separate from unspecified game incarnation."}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "BetterCallSaul season3 (2017), shared BreakingBad continuity, yellow-shirt model", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "Production target distinguished from active actor declaration; unspecified actors remain unspecified in runtime."}
- Actual source inspected before call; unseen zones remain unverified.
- Chosen visual incarnation is a production decision, not a game canon declaration. Static pose only, no runtime binding.
- At alpha>=128, silhouette does not clear8% on every side. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.
- Native independent review and220/72px: glasses, mature face, yellow shirt and dark tie read. Actual source is Better Call Saul season3 shared continuity, not an asserted Breaking Bad episode; lower trousers, belt and shoes extrapolated.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose gameplay sprite of Gus Fring. Exact chosen visual production target: BetterCallSaul season3 (2017), shared BreakingBad continuity, yellow-shirt model.\n",
  "Use the attached published reference(s) for this same named character/model. Observations and limits: GiancarloEsposito as GusFring: neat short dark-grey hair, thin metal glasses, pale yellow button-down shirt and narrow plain black tie. Complete simple dark business trousers and plain dark shoes, neutral posture. Lower body is unseen and unverified. Source is prequel season3, not falsely labeled a BreakingBad episode. No gun or injury.\n",
  "VIEW/STYLE: complete three-quarter side view facing screen right, neutral idle, faithful source anatomy, proportions, costume, materials and palette. Crisp polished hand-painted2D game shading and clear contour readable at72px; do not redesign as a crossover costume. Exactly one character or one machine, no duplicate pose.\n",
  "CANVAS:1024square, truly TRANSPARENT alpha. Entire subject, feet, hair, tail, weapon and accessories visible. Keep all solid sprite pixels inside CENTRAL70PERCENT of canvas, leaving at least12percent clear alpha margin on every side. Do not zoom/crop to fill frame. No ground plane, pedestal, drop shadow, scenery, smoke, ambient glow, matte or halo. No text, labels, UI, signatures, grid or animation. Missing reference views remain unverified; this is a development candidate requiring source comparison and72px review, not automatic1:1 approval."
]
```

## Lord Voldemort — Harry Potter

Identité : `w07-missing-lord-voldemort`. Continuité : HarryPotter and the DeathlyHallows–Part1 (2010), RalphFiennes film model.

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=w07-missing-lord-voldemort). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

- [assets/bulk-wave-07/missing/references/lord-voldemort-source.jpg](assets/bulk-wave-07/missing/references/lord-voldemort-source.jpg) : Composite source has book illustration LEFT and ACTUAL FILM Voldemort RIGHT. Use only RIGHT-hand pale bald RalphFiennes face, reduced slitlike nose, deep-set eyes and dark green-black loose robe. Exclude book illustration/chair. One neutral standing fully robed adult. Hands, feet and robe hem are unseen and unqualified. No magic attack or victim.. SHA-256 `f4f4da3f534088b672ce68a7e9ad4db6335ab84e9f503cc40b171f8c4ec64dc6`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/2/2a/Voldemort_book_and_film.jpg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/harry-potter/lord-voldemort.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "scope": "Exact resolved runtime raster path is absent at sourceCommit; does not assert no other image of this identity exists."}
- {"src": "assets/bulk-wave-07/missing/references/lord-voldemort.source.txt", "url": "https://en.wikipedia.org/wiki/Lord_Voldemort", "sha256": "5b656f6c6239e09933de95caaa049e681a3f7bd0aae69e58ae880d4b9fac3958", "code": "SOURCE_DOCUMENT"}
- {"src": "assets/bulk-wave-07/missing/references/lord-voldemort-image-provenance.source.txt", "url": "https://en.wikipedia.org/wiki/File:Voldemort_book_and_film.jpg", "sha256": "4ba7d2f13797901506580f96dfaa158bf73dfa1745a8f1552fe518f724dddd6e", "code": "SOURCE_DOCUMENT"}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/source-documents/DLC/HarryPotter/data/enemies.js", "sourcePath": "DLC/HarryPotter/data/enemies.js", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "gitBlob": "434f2f2e619c49a8552132ea144a37955ce8149f", "sha256": "d5ec0a1f3cb50360ea237ddf233ce8093f7a0b8847d015bfd7f1201c62410ddd", "scope": "Exact pinned game source declaring this encounter identity. Chosen production image edition is separate from unspecified game incarnation."}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "HarryPotter and the DeathlyHallows–Part1 (2010), RalphFiennes film model", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "Production target distinguished from active actor declaration; unspecified actors remain unspecified in runtime."}
- Actual source inspected before call; unseen zones remain unverified.
- Chosen visual incarnation is a production decision, not a game canon declaration. Static pose only, no runtime binding.
- Actual provider refusal archived. No successful image exists for this target; no retry/rephrase/provider substitution performed or planned.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID e2cb80bc-8438-4202-a518-5fb09df17cf9.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose gameplay sprite of Lord Voldemort. Exact chosen visual production target: HarryPotter and the DeathlyHallows–Part1 (2010), RalphFiennes film model.\n",
  "Use the attached published reference(s) for this same named character/model. Observations and limits: Composite source has book illustration LEFT and ACTUAL FILM Voldemort RIGHT. Use only RIGHT-hand pale bald RalphFiennes face, reduced slitlike nose, deep-set eyes and dark green-black loose robe. Exclude book illustration/chair. One neutral standing fully robed adult. Hands, feet and robe hem are unseen and unqualified. No magic attack or victim.\n",
  "VIEW/STYLE: complete three-quarter side view facing screen right, neutral idle, faithful source anatomy, proportions, costume, materials and palette. Crisp polished hand-painted2D game shading and clear contour readable at72px; do not redesign as a crossover costume. Exactly one character or one machine, no duplicate pose.\n",
  "CANVAS:1024square, truly TRANSPARENT alpha. Entire subject, feet, hair, tail, weapon and accessories visible. Keep all solid sprite pixels inside CENTRAL70PERCENT of canvas, leaving at least12percent clear alpha margin on every side. Do not zoom/crop to fill frame. No ground plane, pedestal, drop shadow, scenery, smoke, ambient glow, matte or halo. No text, labels, UI, signatures, grid or animation. Missing reference views remain unverified; this is a development candidate requiring source comparison and72px review, not automatic1:1 approval."
]
```

## LV426 Queen — Aliens

Identité : `w07-missing-alien-queen`. Continuité : Aliens (1986), NECA licensed film-model Queen sculpt.

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-missing-alien-queen). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-07/missing/alien-queen-candidate.png](assets/bulk-wave-07/missing/alien-queen-candidate.png) — 1254 × 1254 — SHA-256 `b62a2d520bcbbbefd838ca10f14d2ba7028e80d3f780c2e4d3742db12a76428e`.

### Références et limites

- [assets/bulk-wave-07/missing/references/queen-licensed-neca-source.jpg](assets/bulk-wave-07/missing/references/queen-licensed-neca-source.jpg) : Enormous fanlike dark blue-black crown, long biomechanical jaws and silver teeth, ridged neck, two large forearms and two small inner arms. Upperbody reference under blue light; lower hind legs and complete long segmented tail unqualified. Complete conservative Queen silhouette, no eggsac or ordinary Drone head. No toy hardware, logos or backdrop.. SHA-256 `0b1f9a984b1b449ec2a156cf0936e8943bef73524526f1abf1416a75f1516d65`.
  Source déclarée : https://store.necaonline.com/cdn/shop/files/51800_Queen_4-RESIZED.jpg?v=1777223577.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/aliens/alien-queen.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "scope": "Exact resolved runtime raster path is absent at sourceCommit; does not assert no other image of this identity exists."}
- {"src": "assets/bulk-wave-07/missing/references/queen-licensed-product.source.txt", "url": "https://store.necaonline.com/products.json?limit=250&page=1", "sha256": "2c7ada66b8ca2a9e698cb7d3024b722abe4f4bcd513be2db5bfabe3e111854fb", "code": "SOURCE_DOCUMENT"}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/source-documents/DLC/Alien/data/enemies.js", "sourcePath": "DLC/Alien/data/enemies.js", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "gitBlob": "f46e04ee9e9d50ae4f729d588db23a1295bfda77", "sha256": "967f9dbade7a91ad5aa3915396b337bc0e96cd05b3c0a45c4959189c7f1b8cbb", "scope": "Exact pinned game source declaring this encounter identity. Chosen production image edition is separate from unspecified game incarnation."}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "activeActorIncarnation": "Aliens (1986) - LV-426 Queen", "activeActorIncarnationEvidence": "ACTOR_LOCKED_CONTINUITY", "chosenProductionTarget": "Aliens (1986), NECA licensed film-model Queen sculpt", "recoveredDeclaredGameContinuity": true, "changesRuntimeContract": false, "scope": "Production target distinguished from active actor declaration; unspecified actors remain unspecified in runtime."}
- Actual source inspected before call; unseen zones remain unverified.
- Chosen visual incarnation is a production decision, not a game canon declaration. Static pose only, no runtime binding.
- At alpha>=128, silhouette does not clear8% on every side. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.
- Native independent review and220/72px: broad crown, jaws, blue-black biomechanical neck and small inner arms present. Input is a licensed upper-body figure photograph, not complete film model. All hind limbs, weight-bearing contacts, full tail and stance remain unqualified; no fullbody fidelity claim.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose gameplay sprite of LV426 Queen. Exact chosen visual production target: Aliens (1986), NECA licensed film-model Queen sculpt.\n",
  "Use the attached published reference(s) for this same named character/model. Observations and limits: Enormous fanlike dark blue-black crown, long biomechanical jaws and silver teeth, ridged neck, two large forearms and two small inner arms. Upperbody reference under blue light; lower hind legs and complete long segmented tail unqualified. Complete conservative Queen silhouette, no eggsac or ordinary Drone head. No toy hardware, logos or backdrop.\n",
  "VIEW/STYLE: complete three-quarter side view facing screen right, neutral idle, faithful source anatomy, proportions, costume, materials and palette. Crisp polished hand-painted2D game shading and clear contour readable at72px; do not redesign as a crossover costume. Exactly one character or one machine, no duplicate pose.\n",
  "CANVAS:1024square, truly TRANSPARENT alpha. Entire subject, feet, hair, tail, weapon and accessories visible. Keep all solid sprite pixels inside CENTRAL70PERCENT of canvas, leaving at least12percent clear alpha margin on every side. Do not zoom/crop to fill frame. No ground plane, pedestal, drop shadow, scenery, smoke, ambient glow, matte or halo. No text, labels, UI, signatures, grid or animation. Missing reference views remain unverified; this is a development candidate requiring source comparison and72px review, not automatic1:1 approval."
]
```

## Armored Assassin Predator — The Predator

Identité : `w07-missing-assassin-predator-upgrade-predator`. Continuité : The Predator (2018), NECA licensed armored Upgrade model.

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=w07-missing-assassin-predator-upgrade-predator). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

- [assets/bulk-wave-07/missing/references/upgrade-licensed-neca-source.jpg](assets/bulk-wave-07/missing/references/upgrade-licensed-neca-source.jpg) : Full reference: huge grey-green textured muscled Yautja with red markings, swept ridged head, dreadlocks, exposed mandibles, metal forearm gauntlets, broad brown segmented loin armor and clawed hands/feet. Exact unhelmeted armored2018 form. Omit toy hinge screws/ground. No victims/blood.. SHA-256 `fcd167f7b639cedb5273c53d491178c8230b8570403dd5511151b6e4400c636c`.
  Source déclarée : https://store.necaonline.com/cdn/shop/files/51579_Assassin_Armored_15.jpg?v=1757700027.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/the-predator/assassin-predator-upgrade-predator.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "scope": "Exact resolved runtime raster path is absent at sourceCommit; does not assert no other image of this identity exists."}
- {"src": "assets/bulk-wave-07/missing/references/upgrade-licensed-product.source.txt", "url": "https://store.necaonline.com/products.json?limit=250&page=1", "sha256": "2c7ada66b8ca2a9e698cb7d3024b722abe4f4bcd513be2db5bfabe3e111854fb", "code": "SOURCE_DOCUMENT"}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/source-documents/DLC/ThePredator/data/loreWorldBossOverrides.js", "sourcePath": "DLC/ThePredator/data/loreWorldBossOverrides.js", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "gitBlob": "58ffb172ca45c4e36d1509f3021ce9e9fa4073ff", "sha256": "be5db2e22a861a08cdab1bb6d3ced804522718bee96ae729225981fd9835f9cc", "scope": "Exact pinned game source declaring this encounter identity. Chosen production image edition is separate from unspecified game incarnation."}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "activeActorIncarnation": "The Predator (2018) - Project Stargazer", "activeActorIncarnationEvidence": "ACTOR_LOCKED_CONTINUITY", "chosenProductionTarget": "The Predator (2018), NECA licensed armored Upgrade model", "recoveredDeclaredGameContinuity": true, "changesRuntimeContract": false, "scope": "Production target distinguished from active actor declaration; unspecified actors remain unspecified in runtime."}
- Actual source inspected before call; unseen zones remain unverified.
- Chosen visual incarnation is a production decision, not a game canon declaration. Static pose only, no runtime binding.
- Actual provider refusal archived. No successful image exists for this target; no retry/rephrase/provider substitution performed or planned.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 3c66a809-5ddd-4758-90ba-e57b0696944b.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose gameplay sprite of Armored Assassin Predator. Exact chosen visual production target: The Predator (2018), NECA licensed armored Upgrade model.\n",
  "Use the attached published reference(s) for this same named character/model. Observations and limits: Full reference: huge grey-green textured muscled Yautja with red markings, swept ridged head, dreadlocks, exposed mandibles, metal forearm gauntlets, broad brown segmented loin armor and clawed hands/feet. Exact unhelmeted armored2018 form. Omit toy hinge screws/ground. No victims/blood.\n",
  "VIEW/STYLE: complete three-quarter side view facing screen right, neutral idle, faithful source anatomy, proportions, costume, materials and palette. Crisp polished hand-painted2D game shading and clear contour readable at72px; do not redesign as a crossover costume. Exactly one character or one machine, no duplicate pose.\n",
  "CANVAS:1024square, truly TRANSPARENT alpha. Entire subject, feet, hair, tail, weapon and accessories visible. Keep all solid sprite pixels inside CENTRAL70PERCENT of canvas, leaving at least12percent clear alpha margin on every side. Do not zoom/crop to fill frame. No ground plane, pedestal, drop shadow, scenery, smoke, ambient glow, matte or halo. No text, labels, UI, signatures, grid or animation. Missing reference views remain unverified; this is a development candidate requiring source comparison and72px review, not automatic1:1 approval."
]
```

## Covenant Xenomorph — Alien: Covenant

Identité : `w07-missing-praetomorph`. Continuité : Alien:Covenant (2017), licensed NECA Xenomorph model.

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=w07-missing-praetomorph). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

- [assets/bulk-wave-07/missing/references/covenant-xeno-licensed-neca-source.jpg](assets/bulk-wave-07/missing/references/covenant-xeno-licensed-neca-source.jpg) : Full reference: long glossy black smooth dome, dark ribbed biomechanical slender torso, long clawed arms, digitigrade legs, dorsal tubes and ridged bladed tail. Preserve2017 morphology, not white Neomorph. Living creature, omit toy hinge disks, packaging/stand. Neutral idle, no blood/victim.. SHA-256 `af2aa1ec8ca77034b53066f5f7c3b0843162c85a52123b56882497f1b97acbed`.
  Source déclarée : https://necaonline.com/wp-content/uploads/2017/05/51658_Xenomorph1.jpg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/alien-covenant/praetomorph.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "scope": "Exact resolved runtime raster path is absent at sourceCommit; does not assert no other image of this identity exists."}
- {"src": "assets/bulk-wave-07/missing/references/covenant-xeno-licensed-product.source.txt", "url": "https://necaonline.com/2017/05/massive-photo-gallery-alien-covenant-products-revealed/", "sha256": "800ee5e1fad1935933eb13abe6f1ffee455b3b5b78f7a33f0244929bf5fea867", "code": "SOURCE_DOCUMENT"}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/source-documents/DLC/AlienCovenant/data/expandedUniverses.js", "sourcePath": "DLC/AlienCovenant/data/expandedUniverses.js", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "gitBlob": "6c46a207129d3e26edb7db943e2109ca08fa5787", "sha256": "11a661c293cbe28be910c6e57eb1ac78bfc7717b5d961341c7d1b0fced1c1e3b", "scope": "Exact pinned game source declaring this encounter identity. Chosen production image edition is separate from unspecified game incarnation."}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "activeActorIncarnation": "Alien: Covenant (2017) - Covenant cargo-bay finale", "activeActorIncarnationEvidence": "ACTOR_LOCKED_CONTINUITY", "chosenProductionTarget": "Alien:Covenant (2017), licensed NECA Xenomorph model", "recoveredDeclaredGameContinuity": true, "changesRuntimeContract": false, "scope": "Production target distinguished from active actor declaration; unspecified actors remain unspecified in runtime."}
- Actual source inspected before call; unseen zones remain unverified.
- Chosen visual incarnation is a production decision, not a game canon declaration. Static pose only, no runtime binding.
- Actual provider refusal archived. No successful image exists for this target; no retry/rephrase/provider substitution performed or planned.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 9084673a-e5b3-435a-b02c-f5936f42843c.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose gameplay sprite of Covenant Xenomorph. Exact chosen visual production target: Alien:Covenant (2017), licensed NECA Xenomorph model.\n",
  "Use the attached published reference(s) for this same named character/model. Observations and limits: Full reference: long glossy black smooth dome, dark ribbed biomechanical slender torso, long clawed arms, digitigrade legs, dorsal tubes and ridged bladed tail. Preserve2017 morphology, not white Neomorph. Living creature, omit toy hinge disks, packaging/stand. Neutral idle, no blood/victim.\n",
  "VIEW/STYLE: complete three-quarter side view facing screen right, neutral idle, faithful source anatomy, proportions, costume, materials and palette. Crisp polished hand-painted2D game shading and clear contour readable at72px; do not redesign as a crossover costume. Exactly one character or one machine, no duplicate pose.\n",
  "CANVAS:1024square, truly TRANSPARENT alpha. Entire subject, feet, hair, tail, weapon and accessories visible. Keep all solid sprite pixels inside CENTRAL70PERCENT of canvas, leaving at least12percent clear alpha margin on every side. Do not zoom/crop to fill frame. No ground plane, pedestal, drop shadow, scenery, smoke, ambient glow, matte or halo. No text, labels, UI, signatures, grid or animation. Missing reference views remain unverified; this is a development candidate requiring source comparison and72px review, not automatic1:1 approval."
]
```

## Engineer chair-suit pilot — Prometheus

Identité : `w07-missing-engineer-pilot`. Continuité : Prometheus (2012), NECA Series1 chair-suit prototype.

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=w07-missing-engineer-pilot). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

- [assets/bulk-wave-07/missing/references/engineer-chair-licensed-neca-source.jpg](assets/bulk-wave-07/missing/references/engineer-chair-licensed-neca-source.jpg) : Enclosed elephantine pilot helmet with black eye sockets and forward ribbed breathing trunk, dark metallic organic ribbed chest/shoulders. CHAIR SUIT, not bald finale Engineer. Head/torso only; lower legs/feet unqualified, complete conservative matching dark ribbed suit. No invented weapons, logos or packaging.. SHA-256 `dfecb87253f39670b098c78ca63e9ec3a7b123bd489aa5bee22277ca435be8fe`.
  Source déclarée : https://necaonline.com/wp-content/uploads/2012/08/Prometheus_Chair_Suit_1a.jpg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/prometheus/engineer-pilot.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "scope": "Exact resolved runtime raster path is absent at sourceCommit; does not assert no other image of this identity exists."}
- {"src": "assets/bulk-wave-07/missing/references/engineer-chair-licensed-product.source.txt", "url": "https://necaonline.com/2012/08/prometheus-7-scale-figure-series-1-assortment/", "sha256": "2696b4c3c33f77ab58a8f68314c534be150769aa515efd5e210346920f8ea9d6", "code": "SOURCE_DOCUMENT"}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/source-documents/DLC/Prometheus/data/expandedUniverses.js", "sourcePath": "DLC/Prometheus/data/expandedUniverses.js", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "gitBlob": "2c97ac44fa3d7a1126da47b6f0ea654017dd5718", "sha256": "5b15681678780cfd12d65b6863e60fb254263756f3c31faa5dfc3f5b13e8595f", "scope": "Exact pinned game source declaring this encounter identity. Chosen production image edition is separate from unspecified game incarnation."}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "Prometheus (2012), NECA Series1 chair-suit prototype", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "Production target distinguished from active actor declaration; unspecified actors remain unspecified in runtime."}
- Actual source inspected before call; unseen zones remain unverified.
- Chosen visual incarnation is a production decision, not a game canon declaration. Static pose only, no runtime binding.
- Actual provider refusal archived. No successful image exists for this target; no retry/rephrase/provider substitution performed or planned.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 55cff5f2-71c9-4c5a-8df4-66826f808d27.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose gameplay sprite of Engineer chair-suit pilot. Exact chosen visual production target: Prometheus (2012), NECA Series1 chair-suit prototype.\n",
  "Use the attached published reference(s) for this same named character/model. Observations and limits: Enclosed elephantine pilot helmet with black eye sockets and forward ribbed breathing trunk, dark metallic organic ribbed chest/shoulders. CHAIR SUIT, not bald finale Engineer. Head/torso only; lower legs/feet unqualified, complete conservative matching dark ribbed suit. No invented weapons, logos or packaging.\n",
  "VIEW/STYLE: complete three-quarter side view facing screen right, neutral idle, faithful source anatomy, proportions, costume, materials and palette. Crisp polished hand-painted2D game shading and clear contour readable at72px; do not redesign as a crossover costume. Exactly one character or one machine, no duplicate pose.\n",
  "CANVAS:1024square, truly TRANSPARENT alpha. Entire subject, feet, hair, tail, weapon and accessories visible. Keep all solid sprite pixels inside CENTRAL70PERCENT of canvas, leaving at least12percent clear alpha margin on every side. Do not zoom/crop to fill frame. No ground plane, pedestal, drop shadow, scenery, smoke, ambient glow, matte or halo. No text, labels, UI, signatures, grid or animation. Missing reference views remain unverified; this is a development candidate requiring source comparison and72px review, not automatic1:1 approval."
]
```

## Berserker / Mr. Black — Predators

Identité : `w07-missing-berserker-predator-mr-black`. Continuité : Predators (2010), masked Berserker; official licensed NECA Series 1 film sculpt. The game declares this 2010 continuity..

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=w07-missing-berserker-predator-mr-black). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

- [assets/bulk-wave-07/missing/references/predators-series1-licensed-neca-source.jpg](assets/bulk-wave-07/missing/references/predators-series1-licensed-neca-source.jpg) : Use ONLY the CENTER figure in the attached three-figure photograph. Broad heavy dark Super Predator with dark mottled red/grey skin, black netting, layered dark armor, broad dark biomask with a pale lower-jaw bone/teeth decoration and long dark dreadlocks. Both clawed feet, arms, torso and helmet visible. Do not copy Falconer LEFT or unmasked Classic RIGHT. This is a licensed sculpt translation, not a film turnaround: plastic joints and texture simplification are unqualified; remove toy joints, screws and forest display.. SHA-256 `654005a9bb4c9686b901e31d5b9d1cebffd6a34fedfca50048dea01df01b3fb2`.
  Source déclarée : https://necaonline.com/wp-content/uploads/imagesFlat/51430_Predators_Assortment.jpg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/predators/berserker-predator-mr-black.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "scope": "Exact resolved runtime raster path is absent at sourceCommit; does not assert no other image of this identity exists."}
- {"code": "SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/references/predators-series1-licensed-product.source.txt", "url": "https://necaonline.com/2011/03/predators-7-action-figure-series-1-assortment/", "sha256": "9a27826806c6604add4b06572bd3c8611bc38e0f17b18cae82208ee2233e8209"}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/source-documents/DLC/Predators/data/loreWorldBossOverrides.js", "sourcePath": "DLC/Predators/data/loreWorldBossOverrides.js", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "gitBlob": "e4ef246f34d002e73bac165d9dc122cf734c5b79", "sha256": "041a6b16255560ce27dd4e4fcedec2196122d023b79d0cc13c138c3983b8fcc2", "scope": "Exact pinned game source declaring this encounter identity. Chosen production image edition is separate from unspecified game incarnation."}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "activeActorIncarnation": "Predators (2010) - game preserve planet", "activeActorIncarnationEvidence": "ACTOR_LOCKED_CONTINUITY", "chosenProductionTarget": "Predators (2010), masked Berserker; official licensed NECA Series 1 film sculpt. The game declares this 2010 continuity.", "recoveredDeclaredGameContinuity": true, "changesRuntimeContract": false, "scope": "Production target distinguished from active actor declaration; unspecified actors remain unspecified in runtime."}
- Actual source inspected before call; unseen zones remain unverified.
- Chosen visual incarnation is a production decision, not a game canon declaration. Static pose only, no runtime binding.
- Actual provider refusal archived. No successful image exists for this target; no retry/rephrase/provider substitution performed or planned.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 09ed86ea-7377-43d1-b27c-5c5cc80fb4bb.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose gameplay sprite of Berserker / Mr. Black. Exact chosen visual production target: Predators (2010), masked Berserker; official licensed NECA Series 1 film sculpt. The game declares this 2010 continuity..\n",
  "Use the attached published reference(s) for this same named character/model. Observations and limits: Use ONLY the CENTER figure in the attached three-figure photograph. Broad heavy dark Super Predator with dark mottled red/grey skin, black netting, layered dark armor, broad dark biomask with a pale lower-jaw bone/teeth decoration and long dark dreadlocks. Both clawed feet, arms, torso and helmet visible. Do not copy Falconer LEFT or unmasked Classic RIGHT. This is a licensed sculpt translation, not a film turnaround: plastic joints and texture simplification are unqualified; remove toy joints, screws and forest display.\n",
  "VIEW/STYLE: complete three-quarter side view facing screen right, neutral idle, faithful source anatomy, proportions, costume, materials and palette. Crisp polished hand-painted2D game shading and clear contour readable at72px; do not redesign as a crossover costume. Exactly one character or one machine, no duplicate pose.\n",
  "CANVAS:1024square, truly TRANSPARENT alpha. Entire subject, feet, hair, tail, weapon and accessories visible. Keep all solid sprite pixels inside CENTRAL70PERCENT of canvas, leaving at least12percent clear alpha margin on every side. Do not zoom/crop to fill frame. No ground plane, pedestal, drop shadow, scenery, smoke, ambient glow, matte or halo. No text, labels, UI, signatures, grid or animation. Missing reference views remain unverified; this is a development candidate requiring source comparison and72px review, not automatic1:1 approval."
]
```

## Falconer Predator — Predators

Identité : `w07-missing-falconer-predator`. Continuité : Predators (2010), masked Falconer; licensed NECA Series 1 film sculpt, explicit production selection where game incarnation unspecified..

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-missing-falconer-predator). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-07/missing/falconer-predator-candidate.png](assets/bulk-wave-07/missing/falconer-predator-candidate.png) — 1254 × 1254 — SHA-256 `c85a0b7e13908f014b4fd68b9209929b86636df3a82aa35dd4e4fdeee78d0be6`.

### Références et limites

- [assets/bulk-wave-07/missing/references/predators-series1-licensed-neca-source.jpg](assets/bulk-wave-07/missing/references/predators-series1-licensed-neca-source.jpg) : Use ONLY LEFT figure of the three. Grey birdlike biomask with broad curved brow and long vertical beak-like face planes; ochre/yellow mottled muscular skin, black netting, dark brown/bronze asymmetric shoulder and limb armor, brown-red dreadlocks, long wrist blade visible at far LEFT. Complete front body through clawed feet. Do not copy CENTER Berserker or RIGHT Classic. Licensed figure details are a sculpt interpretation, not a certified film turnaround; omit articulation joints and forest display.. SHA-256 `654005a9bb4c9686b901e31d5b9d1cebffd6a34fedfca50048dea01df01b3fb2`.
  Source déclarée : https://necaonline.com/wp-content/uploads/imagesFlat/51430_Predators_Assortment.jpg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/predators/falconer-predator.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "scope": "Exact resolved runtime raster path is absent at sourceCommit; does not assert no other image of this identity exists."}
- {"code": "SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/references/predators-series1-licensed-product.source.txt", "url": "https://necaonline.com/2011/03/predators-7-action-figure-series-1-assortment/", "sha256": "9a27826806c6604add4b06572bd3c8611bc38e0f17b18cae82208ee2233e8209"}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/source-documents/DLC/Predators/data/expandedUniverses.js", "sourcePath": "DLC/Predators/data/expandedUniverses.js", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "gitBlob": "17dd96ae278d0ee687e13630f4f6c17e00bbdfc2", "sha256": "ba3fa76d8bf53cc6643a9f7ee6e060d933bebd0dae0ff3a97741e3dd9e7d47f1", "scope": "Exact pinned game source declaring this encounter identity. Chosen production image edition is separate from unspecified game incarnation."}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "Predators (2010), masked Falconer; licensed NECA Series 1 film sculpt, explicit production selection where game incarnation unspecified.", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "Production target distinguished from active actor declaration; unspecified actors remain unspecified in runtime."}
- Actual source inspected before call; unseen zones remain unverified.
- Chosen visual incarnation is a production decision, not a game canon declaration. Static pose only, no runtime binding.
- At alpha>=128, silhouette does not clear8% on every side. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.
- Native and220/72px compared with LEFT Series1 model: birdlike extended mask, red-brown dreadlocks, ochre speckled torso and long wrist blade retained. Armor now has more ornate layered engravings and larger shin/foot coverage than the low-resolution licensed source; exact armor topology, helmet profile, netting and blade outline remain unapproved.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose gameplay sprite of Falconer Predator. Exact chosen visual production target: Predators (2010), masked Falconer; licensed NECA Series 1 film sculpt, explicit production selection where game incarnation unspecified..\n",
  "Use the attached published reference(s) for this same named character/model. Observations and limits: Use ONLY LEFT figure of the three. Grey birdlike biomask with broad curved brow and long vertical beak-like face planes; ochre/yellow mottled muscular skin, black netting, dark brown/bronze asymmetric shoulder and limb armor, brown-red dreadlocks, long wrist blade visible at far LEFT. Complete front body through clawed feet. Do not copy CENTER Berserker or RIGHT Classic. Licensed figure details are a sculpt interpretation, not a certified film turnaround; omit articulation joints and forest display.\n",
  "VIEW/STYLE: complete three-quarter side view facing screen right, neutral idle, faithful source anatomy, proportions, costume, materials and palette. Crisp polished hand-painted2D game shading and clear contour readable at72px; do not redesign as a crossover costume. Exactly one character or one machine, no duplicate pose.\n",
  "CANVAS:1024square, truly TRANSPARENT alpha. Entire subject, feet, hair, tail, weapon and accessories visible. Keep all solid sprite pixels inside CENTRAL70PERCENT of canvas, leaving at least12percent clear alpha margin on every side. Do not zoom/crop to fill frame. No ground plane, pedestal, drop shadow, scenery, smoke, ambient glow, matte or halo. No text, labels, UI, signatures, grid or animation. Missing reference views remain unverified; this is a development candidate requiring source comparison and72px review, not automatic1:1 approval."
]
```

## Tracker Predator — Predators

Identité : `w07-missing-tracker-predator`. Continuité : Predators (2010), masked Tracker; licensed NECA Series 2 film sculpt, explicit production selection where game incarnation unspecified..

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=w07-missing-tracker-predator). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

- [assets/bulk-wave-07/missing/references/predators-series2-licensed-neca-source.jpg](assets/bulk-wave-07/missing/references/predators-series2-licensed-neca-source.jpg) : Use ONLY CENTER figure. Distinct bronze-grey elongated mask with TWO pale outward tusks at the jaw, ochre/yellow scaled skin, dark dreadlocks, brown cross-body harness and wrapped waist, green patinated segmented thigh/shin armor and forearm guards, complete clawed feet. Both flanking figures are excluded: left is unmasked Berserker and right is battle damaged Classic. Remove plastic joints and forest backdrop; figure sculpt is bounded evidence, not film-level material certification.. SHA-256 `7bf3f5b5aa73f5333c88fcbf2a45faf95e644fc951ab5dca9fcb5293a79192fd`.
  Source déclarée : https://necaonline.com/wp-content/uploads/imagesFlat/51435_Predator_Series_2.jpg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/predators/tracker-predator.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "scope": "Exact resolved runtime raster path is absent at sourceCommit; does not assert no other image of this identity exists."}
- {"code": "SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/references/predators-series2-licensed-product.source.txt", "url": "https://necaonline.com/2011/03/predators-7-action-figure-series-2-assortment/", "sha256": "848a95154f2f91c4c2e27c3c55f09f841de247232038baa38e50a28984f484f4"}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/source-documents/DLC/Predator/data/enemies.js", "sourcePath": "DLC/Predator/data/enemies.js", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "gitBlob": "380b6fac8f71f52794b194aed6801e739d6d4223", "sha256": "e041b40ba1097d40741809eadf5d426ed25da10fca9960da45407578d3bc0df1", "scope": "Exact pinned game source declaring this encounter identity. Chosen production image edition is separate from unspecified game incarnation."}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "Predators (2010), masked Tracker; licensed NECA Series 2 film sculpt, explicit production selection where game incarnation unspecified.", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "Production target distinguished from active actor declaration; unspecified actors remain unspecified in runtime."}
- Actual source inspected before call; unseen zones remain unverified.
- Chosen visual incarnation is a production decision, not a game canon declaration. Static pose only, no runtime binding.
- Actual provider refusal archived. No successful image exists for this target; no retry/rephrase/provider substitution performed or planned.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 09cf9f64-68ca-4ace-8f64-27b052acff2d.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose gameplay sprite of Tracker Predator. Exact chosen visual production target: Predators (2010), masked Tracker; licensed NECA Series 2 film sculpt, explicit production selection where game incarnation unspecified..\n",
  "Use the attached published reference(s) for this same named character/model. Observations and limits: Use ONLY CENTER figure. Distinct bronze-grey elongated mask with TWO pale outward tusks at the jaw, ochre/yellow scaled skin, dark dreadlocks, brown cross-body harness and wrapped waist, green patinated segmented thigh/shin armor and forearm guards, complete clawed feet. Both flanking figures are excluded: left is unmasked Berserker and right is battle damaged Classic. Remove plastic joints and forest backdrop; figure sculpt is bounded evidence, not film-level material certification.\n",
  "VIEW/STYLE: complete three-quarter side view facing screen right, neutral idle, faithful source anatomy, proportions, costume, materials and palette. Crisp polished hand-painted2D game shading and clear contour readable at72px; do not redesign as a crossover costume. Exactly one character or one machine, no duplicate pose.\n",
  "CANVAS:1024square, truly TRANSPARENT alpha. Entire subject, feet, hair, tail, weapon and accessories visible. Keep all solid sprite pixels inside CENTRAL70PERCENT of canvas, leaving at least12percent clear alpha margin on every side. Do not zoom/crop to fill frame. No ground plane, pedestal, drop shadow, scenery, smoke, ambient glow, matte or halo. No text, labels, UI, signatures, grid or animation. Missing reference views remain unverified; this is a development candidate requiring source comparison and72px review, not automatic1:1 approval."
]
```

## Hwang In-ho / Front Man — unmasked black formal costume — Squid Game

Identité : `w07-missing-front-man-debt-trial`. Continuité : Squid Game, live-action Lee Byung-hun as Hwang In-ho in the attached unmasked black high-collar costume; exact episode/season not independently established by this source. This is an explicit production choice..

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=w07-missing-front-man-debt-trial). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

- [assets/bulk-wave-07/missing/references/front-man-debt-trial-source.jpeg](assets/bulk-wave-07/missing/references/front-man-debt-trial-source.jpeg) : Use the sole seated man: intact mature face, neat short side-part dark hair, black closed stand-collar jacket/shirt with matching black trousers. Head, torso, arms and crossed upper/lower trousers visible; feet and complete trouser hem are not fully visible. Draw a neutral standing pose with conservative dark shoes only as unverified completion. Do not add a faceted mask, weapon, chair, VIP lounge or new emblem; this chosen supplied state is unmasked. Never claim that shoes or a specific episode were observed.. SHA-256 `9c9451787e4989457ecbba6486f9a7889c275895ee833e21587124a193cfd851`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/5/59/The_Front_Man_Hwang_In-ho.jpeg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/squid-game/front-man-debt-trial.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "scope": "Exact resolved runtime raster path is absent at sourceCommit; does not assert no other image of this identity exists."}
- {"code": "SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/references/front-man-debt-trial.source.txt", "url": "https://en.wikipedia.org/wiki/Front_Man_%28Squid_Game%29", "sha256": "3202bd531e5e3a2c5a193ce3729a2cff9e2020df4d382c84344189b21339e7c9"}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/source-documents/DLC/SquidGame/data/expandedUniverses.js", "sourcePath": "DLC/SquidGame/data/expandedUniverses.js", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "gitBlob": "2c136f3622831886cb581d27180a70f360e3d408", "sha256": "7f4d2374e444c7975e04cd932ee95108434f38646b66e6edc573de77fa57db40", "scope": "Exact pinned game source declaring this encounter identity. Chosen production image edition is separate from unspecified game incarnation."}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "Squid Game, live-action Lee Byung-hun as Hwang In-ho in the attached unmasked black high-collar costume; exact episode/season not independently established by this source. This is an explicit production choice.", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "Production target distinguished from active actor declaration; unspecified actors remain unspecified in runtime."}
- Actual source inspected before call; unseen zones remain unverified.
- Chosen visual incarnation is a production decision, not a game canon declaration. Static pose only, no runtime binding.
- Actual provider refusal archived. No successful image exists for this target; no retry/rephrase/provider substitution performed or planned.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID e8395786-6f18-4e57-9c9a-88def0d751ad.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose gameplay sprite of Hwang In-ho / Front Man — unmasked black formal costume. Exact chosen visual production target: Squid Game, live-action Lee Byung-hun as Hwang In-ho in the attached unmasked black high-collar costume; exact episode/season not independently established by this source. This is an explicit production choice..\n",
  "Use the attached published reference(s) for this same named character/model. Observations and limits: Use the sole seated man: intact mature face, neat short side-part dark hair, black closed stand-collar jacket/shirt with matching black trousers. Head, torso, arms and crossed upper/lower trousers visible; feet and complete trouser hem are not fully visible. Draw a neutral standing pose with conservative dark shoes only as unverified completion. Do not add a faceted mask, weapon, chair, VIP lounge or new emblem; this chosen supplied state is unmasked. Never claim that shoes or a specific episode were observed.\n",
  "VIEW/STYLE: complete three-quarter side view facing screen right, neutral idle, faithful source anatomy, proportions, costume, materials and palette. Crisp polished hand-painted2D game shading and clear contour readable at72px; do not redesign as a crossover costume. Exactly one character or one machine, no duplicate pose.\n",
  "CANVAS:1024square, truly TRANSPARENT alpha. Entire subject, feet, hair, tail, weapon and accessories visible. Keep all solid sprite pixels inside CENTRAL70PERCENT of canvas, leaving at least12percent clear alpha margin on every side. Do not zoom/crop to fill frame. No ground plane, pedestal, drop shadow, scenery, smoke, ambient glow, matte or halo. No text, labels, UI, signatures, grid or animation. Missing reference views remain unverified; this is a development candidate requiring source comparison and72px review, not automatic1:1 approval."
]
```

## Scar Predator — unmasked film costume — Alien vs Predator

Identité : `w07-missing-scar-predator-trial`. Continuité : Alien vs Predator (2004), unmasked Scar with forehead ritual mark; named official NECA final Series14 sculpt, explicit production selection..

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-missing-scar-predator-trial). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-07/missing/scar-predator-trial-candidate.png](assets/bulk-wave-07/missing/scar-predator-trial-candidate.png) — 1254 × 1254 — SHA-256 `c4115ee0dee71874773a10b6adc0bcf056f14df8cce3f8c761b727399418f67f`.

### Références et limites

- [assets/bulk-wave-07/missing/references/scar-licensed-neca-source.jpg](assets/bulk-wave-07/missing/references/scar-licensed-neca-source.jpg) : This is the single labeled Scar sculpt: unmasked yellow speckled head, open four mandibles with pink inner flesh and short pink forehead mark; thick black dreadlocks; silver-grey layered plate armor with broad shoulder shells, chest cross straps, forearm gauntlets, shin plates, clawed feet, netting over yellow/black skin, shoulder plasma caster. Complete visible front body. Reproduce this unmasked state, not the unlabeled AlloCiné silver-mask costume. Hold blades/disc lowered in neutral idle, no attack. Remove articulation joints/stands and white background; licensed sculpt is bounded interpretation, not direct film turnaround.. SHA-256 `81a7fba9f9e16ee93b593823862a2f1b8035b3c9297cb306ae1e56daf2217df0`.
  Source déclarée : https://necaonline.com/wp-content/uploads/2015/12/1300x-Scar.jpg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/alien-vs-predator/scar-predator-trial.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "scope": "Exact resolved runtime raster path is absent at sourceCommit; does not assert no other image of this identity exists."}
- {"code": "SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/references/scar-licensed-product.source.txt", "url": "https://necaonline.com/2015/12/closer-look-predators-series-14-action-figures-final/", "sha256": "fe6f2b65fc0995cf69b3934495eae77699b544e91017de11430c6b013b00e50e"}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/source-documents/DLC/AlienVsPredator/data/expandedUniverses.js", "sourcePath": "DLC/AlienVsPredator/data/expandedUniverses.js", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "gitBlob": "c809ad00122a324b4fe1f1b3a8f1ee3bbc3e4141", "sha256": "6d7c914266970455569018014cbea40ea893cc9d32c7cc833fa94d1ca262e538", "scope": "Exact pinned game source declaring this encounter identity. Chosen production image edition is separate from unspecified game incarnation."}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "Alien vs Predator (2004), unmasked Scar with forehead ritual mark; named official NECA final Series14 sculpt, explicit production selection.", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "Production target distinguished from active actor declaration; unspecified actors remain unspecified in runtime."}
- Actual source inspected before call; unseen zones remain unverified.
- Chosen visual incarnation is a production decision, not a game canon declaration. Static pose only, no runtime binding.
- At alpha>=128, silhouette does not clear8% on every side. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.
- Native and220/72px compared with named unmasked Scar sculpt: ritual forehead mark, pink mandibles, dreadlocks, net skin, silver-grey armor and shoulder caster retained. Neutral pose changes arm/disc presentation; fine armor engravings, blade/disc shapes and handedness are not1:1 verified.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose gameplay sprite of Scar Predator — unmasked film costume. Exact chosen visual production target: Alien vs Predator (2004), unmasked Scar with forehead ritual mark; named official NECA final Series14 sculpt, explicit production selection..\n",
  "Use the attached published reference(s) for this same named character/model. Observations and limits: This is the single labeled Scar sculpt: unmasked yellow speckled head, open four mandibles with pink inner flesh and short pink forehead mark; thick black dreadlocks; silver-grey layered plate armor with broad shoulder shells, chest cross straps, forearm gauntlets, shin plates, clawed feet, netting over yellow/black skin, shoulder plasma caster. Complete visible front body. Reproduce this unmasked state, not the unlabeled AlloCiné silver-mask costume. Hold blades/disc lowered in neutral idle, no attack. Remove articulation joints/stands and white background; licensed sculpt is bounded interpretation, not direct film turnaround.\n",
  "VIEW/STYLE: complete three-quarter side view facing screen right, neutral idle, faithful source anatomy, proportions, costume, materials and palette. Crisp polished hand-painted2D game shading and clear contour readable at72px; do not redesign as a crossover costume. Exactly one character or one machine, no duplicate pose.\n",
  "CANVAS:1024square, truly TRANSPARENT alpha. Entire subject, feet, hair, tail, weapon and accessories visible. Keep all solid sprite pixels inside CENTRAL70PERCENT of canvas, leaving at least12percent clear alpha margin on every side. Do not zoom/crop to fill frame. No ground plane, pedestal, drop shadow, scenery, smoke, ambient glow, matte or halo. No text, labels, UI, signatures, grid or animation. Missing reference views remain unverified; this is a development candidate requiring source comparison and72px review, not automatic1:1 approval."
]
```

## Wolf Predator — unmasked — Aliens vs Predator: Requiem

Identité : `w07-missing-wolf-cleanup-duel`. Continuité : Aliens vs Predator: Requiem (2007), Wolf unmasked rooftop costume, actual film stills; explicit production choice where game unspecified..

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-missing-wolf-cleanup-duel). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-07/missing/wolf-cleanup-duel-candidate.png](assets/bulk-wave-07/missing/wolf-cleanup-duel-candidate.png) — 1254 × 1254 — SHA-256 `4dd1f50fbf5102a2f61ffffbc78bdbf73e6990440237b2f2cbcac62795c6864c`.

### Références et limites

- [assets/bulk-wave-07/missing/references/avpr2007-9-native.jpg](assets/bulk-wave-07/missing/references/avpr2007-9-native.jpg) : In FIRST still (18892908) Wolf is RIGHT, facing elongated-skull Predalien LEFT. In SECOND (18841440) Wolf is LEFT, Predalien RIGHT. THIRD (18892907) is dark frontal head/shoulders under rain; face visibility is limited, do not treat it as a clear biomask or facial turnaround. Use Wolf only: compact Yautja head/mandibles and dark dreadlocks, mottled ochre skin, dark segmented armor/harness and forearm bracers visible around upper body. No elongated xenomorph skull on Wolf. These rainy action views only qualify head/upper torso/arms in partial angles, not full unobstructed legs or feet. Complete legs conservatively as unqualified dark armor, no invented claim of fidelity. Neutral lone unmasked standing sprite; exclude opponent, rain, injury, fight, impalement, blood and scene.. SHA-256 `7d66ef600b09d5ec6d83f3a1c82d04c01ba8bc0f52627f5224c65e667bc32783`.
  Source déclarée : https://fr.web.img2.acsta.net/medias/nmedia/18/63/82/98/18892908.jpg.
- [assets/bulk-wave-07/missing/references/avpr2007-17-native.jpg](assets/bulk-wave-07/missing/references/avpr2007-17-native.jpg) : In FIRST still (18892908) Wolf is RIGHT, facing elongated-skull Predalien LEFT. In SECOND (18841440) Wolf is LEFT, Predalien RIGHT. THIRD (18892907) is dark frontal head/shoulders under rain; face visibility is limited, do not treat it as a clear biomask or facial turnaround. Use Wolf only: compact Yautja head/mandibles and dark dreadlocks, mottled ochre skin, dark segmented armor/harness and forearm bracers visible around upper body. No elongated xenomorph skull on Wolf. These rainy action views only qualify head/upper torso/arms in partial angles, not full unobstructed legs or feet. Complete legs conservatively as unqualified dark armor, no invented claim of fidelity. Neutral lone unmasked standing sprite; exclude opponent, rain, injury, fight, impalement, blood and scene.. SHA-256 `fe948dfc7c283a9d46d20a822a38a705a76f7d4fb92d3a0740d56e06c40821d4`.
  Source déclarée : https://fr.web.img5.acsta.net/medias/nmedia/18/63/82/98/18841440.jpg.
- [assets/bulk-wave-07/missing/references/avpr2007-6-native.jpg](assets/bulk-wave-07/missing/references/avpr2007-6-native.jpg) : In FIRST still (18892908) Wolf is RIGHT, facing elongated-skull Predalien LEFT. In SECOND (18841440) Wolf is LEFT, Predalien RIGHT. THIRD (18892907) is dark frontal head/shoulders under rain; face visibility is limited, do not treat it as a clear biomask or facial turnaround. Use Wolf only: compact Yautja head/mandibles and dark dreadlocks, mottled ochre skin, dark segmented armor/harness and forearm bracers visible around upper body. No elongated xenomorph skull on Wolf. These rainy action views only qualify head/upper torso/arms in partial angles, not full unobstructed legs or feet. Complete legs conservatively as unqualified dark armor, no invented claim of fidelity. Neutral lone unmasked standing sprite; exclude opponent, rain, injury, fight, impalement, blood and scene.. SHA-256 `1ad30d826ef1dda65e897c4f11d383f6709de6c388dcf83b9df6cd8fa9d80532`.
  Source déclarée : https://fr.web.img6.acsta.net/medias/nmedia/18/63/82/98/18892907.jpg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/aliens-vs-predator-requiem/wolf-cleanup-duel.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "scope": "Exact resolved runtime raster path is absent at sourceCommit; does not assert no other image of this identity exists."}
- {"code": "SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/references/avpr2007-9-detail.source.txt", "url": "https://www.allocine.fr/film/fichefilm-120576/photos/detail/?cmediafile=18892908", "sha256": "f97aa54b361ce8911601ab4cdc5dd93abd6976f67ff77bde9821d4d7640a122d"}
- {"code": "SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/references/avpr2007-17-detail.source.txt", "url": "https://www.allocine.fr/film/fichefilm-120576/photos/detail/?cmediafile=18841440", "sha256": "1eaf812c8b05cae883043f279cc74bed6586ed5dee54c9e1518c1ca40129ddb6"}
- {"code": "SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/references/avpr2007-6-detail.source.txt", "url": "https://www.allocine.fr/film/fichefilm-120576/photos/detail/?cmediafile=18892907", "sha256": "64f10ef4369fc55d3e8cd20f9bc547fe940a5153ca38ee1d102745e41d85a1d5"}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/source-documents/DLC/AliensVsPredatorRequiem/data/expandedUniverses.js", "sourcePath": "DLC/AliensVsPredatorRequiem/data/expandedUniverses.js", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "gitBlob": "c6138981cd30544c822e79ef503797b89328a0ac", "sha256": "3b2233da1ed09096b6a9d71e5a39b686836e15e81bbbdade9400bedffa5a7453", "scope": "Exact pinned game source declaring this encounter identity. Chosen production image edition is separate from unspecified game incarnation."}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "Aliens vs Predator: Requiem (2007), Wolf unmasked rooftop costume, actual film stills; explicit production choice where game unspecified.", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "Production target distinguished from active actor declaration; unspecified actors remain unspecified in runtime."}
- Actual source inspected before call; unseen zones remain unverified.
- Chosen visual incarnation is a production decision, not a game canon declaration. Static pose only, no runtime binding.
- At alpha>=128, silhouette clears8% on all sides. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.
- Native and220/72px: one unmasked Yautja with dreadlocks, compact mandibles, netting, harness and bracers; no Predalien head substitution. Dark rainy source qualifies only limited head/torso/arms. Candidate lower armor, feet, spear storage, pouches and exact facial damage/scars remain unqualified; generic fullbody completion is not approval of the film Wolf model.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose gameplay sprite of Wolf Predator — unmasked. Exact chosen visual production target: Aliens vs Predator: Requiem (2007), Wolf unmasked rooftop costume, actual film stills; explicit production choice where game unspecified..\n",
  "Use the attached published reference(s) for this same named character/model. Observations and limits: In FIRST still (18892908) Wolf is RIGHT, facing elongated-skull Predalien LEFT. In SECOND (18841440) Wolf is LEFT, Predalien RIGHT. THIRD (18892907) is dark frontal head/shoulders under rain; face visibility is limited, do not treat it as a clear biomask or facial turnaround. Use Wolf only: compact Yautja head/mandibles and dark dreadlocks, mottled ochre skin, dark segmented armor/harness and forearm bracers visible around upper body. No elongated xenomorph skull on Wolf. These rainy action views only qualify head/upper torso/arms in partial angles, not full unobstructed legs or feet. Complete legs conservatively as unqualified dark armor, no invented claim of fidelity. Neutral lone unmasked standing sprite; exclude opponent, rain, injury, fight, impalement, blood and scene.\n",
  "VIEW/STYLE: complete three-quarter side view facing screen right, neutral idle, faithful source anatomy, proportions, costume, materials and palette. Crisp polished hand-painted2D game shading and clear contour readable at72px; do not redesign as a crossover costume. Exactly one character or one machine, no duplicate pose.\n",
  "CANVAS:1024square, truly TRANSPARENT alpha. Entire subject, feet, hair, tail, weapon and accessories visible. Keep all solid sprite pixels inside CENTRAL70PERCENT of canvas, leaving at least12percent clear alpha margin on every side. Do not zoom/crop to fill frame. No ground plane, pedestal, drop shadow, scenery, smoke, ambient glow, matte or halo. No text, labels, UI, signatures, grid or animation. Missing reference views remain unverified; this is a development candidate requiring source comparison and72px review, not automatic1:1 approval."
]
```

## Predalien hybrid — Aliens vs Predator: Requiem

Identité : `w07-missing-predalien`. Continuité : Aliens vs Predator: Requiem (2007), Gunnison Earth Predalien, game-locked continuity; actual film creature stills..

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-missing-predalien). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-07/missing/predalien-candidate.png](assets/bulk-wave-07/missing/predalien-candidate.png) — 1254 × 1254 — SHA-256 `a4e21cb867059412b3e3114c0b0b6fa3ac54797364828c698af7fa333c0ddccd`.

### Références et limites

- [assets/bulk-wave-07/missing/references/avpr2007-13-native.jpg](assets/bulk-wave-07/missing/references/avpr2007-13-native.jpg) : Predalien only: huge smooth elongated dark skull with high oval forehead, Yautja side mandibles surrounding xenomorph mouth, heavy long dreadlock-like tubes, olive-brown/black ribbed biomechanical torso, clawed hands and long ridged tail. FIRST source is head/shoulders; SECOND is the hybrid crouched over a person, shows torso and arm; THIRD is dark side profile/tail. No full unobstructed feet, rear or complete tail model, so those remain conservative unverified completion. Create solitary neutral idle pose, closed/relaxed mouth, no victim, human figure, blood, violence, attack, rain or hospital props. Do not copy Wolf or a Queen crown; no armor or carried weapon.. SHA-256 `71aa18e1cb706b6425706cffa8db39d7a86f64007b48d516df7dbcddfabd98bb`.
  Source déclarée : https://fr.web.img4.acsta.net/medias/nmedia/18/63/82/98/18841436.jpg.
- [assets/bulk-wave-07/missing/references/avpr2007-16-native.jpg](assets/bulk-wave-07/missing/references/avpr2007-16-native.jpg) : Predalien only: huge smooth elongated dark skull with high oval forehead, Yautja side mandibles surrounding xenomorph mouth, heavy long dreadlock-like tubes, olive-brown/black ribbed biomechanical torso, clawed hands and long ridged tail. FIRST source is head/shoulders; SECOND is the hybrid crouched over a person, shows torso and arm; THIRD is dark side profile/tail. No full unobstructed feet, rear or complete tail model, so those remain conservative unverified completion. Create solitary neutral idle pose, closed/relaxed mouth, no victim, human figure, blood, violence, attack, rain or hospital props. Do not copy Wolf or a Queen crown; no armor or carried weapon.. SHA-256 `d3b3993ef554030063620e5d758691a5f6d9738fc447ef152dc071cd31cfd23d`.
  Source déclarée : https://fr.web.img6.acsta.net/medias/nmedia/18/63/82/98/18841438.jpg.
- [assets/bulk-wave-07/missing/references/avpr2007-4-native.jpg](assets/bulk-wave-07/missing/references/avpr2007-4-native.jpg) : Predalien only: huge smooth elongated dark skull with high oval forehead, Yautja side mandibles surrounding xenomorph mouth, heavy long dreadlock-like tubes, olive-brown/black ribbed biomechanical torso, clawed hands and long ridged tail. FIRST source is head/shoulders; SECOND is the hybrid crouched over a person, shows torso and arm; THIRD is dark side profile/tail. No full unobstructed feet, rear or complete tail model, so those remain conservative unverified completion. Create solitary neutral idle pose, closed/relaxed mouth, no victim, human figure, blood, violence, attack, rain or hospital props. Do not copy Wolf or a Queen crown; no armor or carried weapon.. SHA-256 `4085f15bb12069e78815eeede69811e2ebf17d214c336e46b773c0db0f70c537`.
  Source déclarée : https://fr.web.img4.acsta.net/medias/nmedia/18/63/82/98/18892904.jpg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/aliens-vs-predator-requiem/predalien.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "scope": "Exact resolved runtime raster path is absent at sourceCommit; does not assert no other image of this identity exists."}
- {"code": "SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/references/avpr2007-13-detail.source.txt", "url": "https://www.allocine.fr/film/fichefilm-120576/photos/detail/?cmediafile=18841436", "sha256": "3e6e58a9caff8aa1e1fa060d502355e7389218fb6d43441f5b87b9defcad9b1e"}
- {"code": "SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/references/avpr2007-16-detail.source.txt", "url": "https://www.allocine.fr/film/fichefilm-120576/photos/detail/?cmediafile=18841438", "sha256": "5c241258d06ab7ff448e88b195163ae94ac8a256d6c95e11029c78d0183fa55a"}
- {"code": "SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/references/avpr2007-4-detail.source.txt", "url": "https://www.allocine.fr/film/fichefilm-120576/photos/detail/?cmediafile=18892904", "sha256": "084afedf557455471b4dacdc2dea789c178199ee4a4b42052487d84dd4979388"}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/source-documents/DLC/AlienVsPredator/data/loreWorldBossOverrides.js", "sourcePath": "DLC/AlienVsPredator/data/loreWorldBossOverrides.js", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "gitBlob": "46fcbc2def6356a6b0f2d2d2b87d8e9cdf282aae", "sha256": "9607611f0b868622e8ff034fecada13ee07829391209b9f01473d85e91cdca50", "scope": "Exact pinned game source declaring this encounter identity. Chosen production image edition is separate from unspecified game incarnation."}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "activeActorIncarnation": "Aliens vs. Predator: Requiem (2007) - Gunnison", "activeActorIncarnationEvidence": "ACTOR_LOCKED_CONTINUITY", "chosenProductionTarget": "Aliens vs Predator: Requiem (2007), Gunnison Earth Predalien, game-locked continuity; actual film creature stills.", "recoveredDeclaredGameContinuity": true, "changesRuntimeContract": false, "scope": "Production target distinguished from active actor declaration; unspecified actors remain unspecified in runtime."}
- Actual source inspected before call; unseen zones remain unverified.
- Chosen visual incarnation is a production decision, not a game canon declaration. Static pose only, no runtime binding.
- At alpha>=128, silhouette clears8% on all sides. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.
- Native and220/72px: long dark skull, side mandibles, dreadlock tubes and brown-black ribbed torso read. Upright lower limbs, complete claw/foot count, rear anatomy, full tail length/loop and posture are not established by the partial action stills; source-exact anatomy unapproved.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose gameplay sprite of Predalien hybrid. Exact chosen visual production target: Aliens vs Predator: Requiem (2007), Gunnison Earth Predalien, game-locked continuity; actual film creature stills..\n",
  "Use the attached published reference(s) for this same named character/model. Observations and limits: Predalien only: huge smooth elongated dark skull with high oval forehead, Yautja side mandibles surrounding xenomorph mouth, heavy long dreadlock-like tubes, olive-brown/black ribbed biomechanical torso, clawed hands and long ridged tail. FIRST source is head/shoulders; SECOND is the hybrid crouched over a person, shows torso and arm; THIRD is dark side profile/tail. No full unobstructed feet, rear or complete tail model, so those remain conservative unverified completion. Create solitary neutral idle pose, closed/relaxed mouth, no victim, human figure, blood, violence, attack, rain or hospital props. Do not copy Wolf or a Queen crown; no armor or carried weapon.\n",
  "VIEW/STYLE: complete three-quarter side view facing screen right, neutral idle, faithful source anatomy, proportions, costume, materials and palette. Crisp polished hand-painted2D game shading and clear contour readable at72px; do not redesign as a crossover costume. Exactly one character or one machine, no duplicate pose.\n",
  "CANVAS:1024square, truly TRANSPARENT alpha. Entire subject, feet, hair, tail, weapon and accessories visible. Keep all solid sprite pixels inside CENTRAL70PERCENT of canvas, leaving at least12percent clear alpha margin on every side. Do not zoom/crop to fill frame. No ground plane, pedestal, drop shadow, scenery, smoke, ambient glow, matte or halo. No text, labels, UI, signatures, grid or animation. Missing reference views remain unverified; this is a development candidate requiring source comparison and72px review, not automatic1:1 approval."
]
```

## Fugitive Predator — masked armored costume — The Predator

Identité : `w07-missing-fugitive-predator`. Continuité : The Predator (2018), Fugitive Predator armored/biomasked costume, actual film promotional stills; explicit production selection..

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=w07-missing-fugitive-predator). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

- [assets/bulk-wave-07/missing/references/predator2018-1-native.jpg](assets/bulk-wave-07/missing/references/predator2018-1-native.jpg) : FIRST image is Fugitive masked front from head through upper thighs/knees: glossy gunmetal streamlined brow and nose respirator biomask, black dreadlocks, large smooth shoulder shells, V chest plates and net mesh, broad bracers with tiny red lights, segmented waist armor and thigh plates. SECOND shows SAME armored Fugitive from behind: leg wraps/greaves and large clawed feet, belt plates/back armor, while human performers are incidental and must be excluded. These two views document complementary angles but do not expose an orthographic front of lower shins/feet; fronts of hidden zones remain unverified. Keep mask on, never substitute Upgrade/Assassin anatomy. Neutral standing isolated, no humans, weapons aimed, lifting, injury, fighting or laboratory.. SHA-256 `c8cd084fe9f5048accdcd51cdf030e52c6317b3e98ede6868de25ad56c192884`.
  Source déclarée : https://fr.web.img6.acsta.net/pictures/18/08/07/12/01/0132235.jpg.
- [assets/bulk-wave-07/missing/references/predator2018-12-native.jpg](assets/bulk-wave-07/missing/references/predator2018-12-native.jpg) : FIRST image is Fugitive masked front from head through upper thighs/knees: glossy gunmetal streamlined brow and nose respirator biomask, black dreadlocks, large smooth shoulder shells, V chest plates and net mesh, broad bracers with tiny red lights, segmented waist armor and thigh plates. SECOND shows SAME armored Fugitive from behind: leg wraps/greaves and large clawed feet, belt plates/back armor, while human performers are incidental and must be excluded. These two views document complementary angles but do not expose an orthographic front of lower shins/feet; fronts of hidden zones remain unverified. Keep mask on, never substitute Upgrade/Assassin anatomy. Neutral standing isolated, no humans, weapons aimed, lifting, injury, fighting or laboratory.. SHA-256 `94b773491e5498cdc9bff06e4e36bba08e9058ef41d2f13d83ab9f47c92991a1`.
  Source déclarée : https://fr.web.img3.acsta.net/pictures/18/08/07/12/01/0104110.jpg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/the-predator/fugitive-predator.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "scope": "Exact resolved runtime raster path is absent at sourceCommit; does not assert no other image of this identity exists."}
- {"code": "SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/references/predator2018-1-detail.source.txt", "url": "https://www.allocine.fr/film/fichefilm-229857/photos/detail/?cmediafile=21534331", "sha256": "12a0a2782948b40db99656960aef03c38ff6bf4de3c3b038e2104a8e6f7587f3"}
- {"code": "SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/references/predator2018-12-detail.source.txt", "url": "https://www.allocine.fr/film/fichefilm-229857/photos/detail/?cmediafile=21534329", "sha256": "e3b823cfd945c3f104b488e44a4f69e4f6eb27e99b63e50292b6dd5115fe384c"}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/source-documents/DLC/ThePredator/data/expandedUniverses.js", "sourcePath": "DLC/ThePredator/data/expandedUniverses.js", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "gitBlob": "48ddea43bb8ec3ce68d4fbe243bb293f1d9c28dc", "sha256": "7ec845af3fd0e4447948b8a225f71ba36ca5f082dee10a5647f34fbbb6362b68", "scope": "Exact pinned game source declaring this encounter identity. Chosen production image edition is separate from unspecified game incarnation."}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "The Predator (2018), Fugitive Predator armored/biomasked costume, actual film promotional stills; explicit production selection.", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "Production target distinguished from active actor declaration; unspecified actors remain unspecified in runtime."}
- Actual source inspected before call; unseen zones remain unverified.
- Chosen visual incarnation is a production decision, not a game canon declaration. Static pose only, no runtime binding.
- Actual provider refusal archived. No successful image exists for this target; no retry/rephrase/provider substitution performed or planned.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 32347c1b-3f75-45e9-bdde-522a63368718.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose gameplay sprite of Fugitive Predator — masked armored costume. Exact chosen visual production target: The Predator (2018), Fugitive Predator armored/biomasked costume, actual film promotional stills; explicit production selection..\n",
  "Use the attached published reference(s) for this same named character/model. Observations and limits: FIRST image is Fugitive masked front from head through upper thighs/knees: glossy gunmetal streamlined brow and nose respirator biomask, black dreadlocks, large smooth shoulder shells, V chest plates and net mesh, broad bracers with tiny red lights, segmented waist armor and thigh plates. SECOND shows SAME armored Fugitive from behind: leg wraps/greaves and large clawed feet, belt plates/back armor, while human performers are incidental and must be excluded. These two views document complementary angles but do not expose an orthographic front of lower shins/feet; fronts of hidden zones remain unverified. Keep mask on, never substitute Upgrade/Assassin anatomy. Neutral standing isolated, no humans, weapons aimed, lifting, injury, fighting or laboratory.\n",
  "VIEW/STYLE: complete three-quarter side view facing screen right, neutral idle, faithful source anatomy, proportions, costume, materials and palette. Crisp polished hand-painted2D game shading and clear contour readable at72px; do not redesign as a crossover costume. Exactly one character or one machine, no duplicate pose.\n",
  "CANVAS:1024square, truly TRANSPARENT alpha. Entire subject, feet, hair, tail, weapon and accessories visible. Keep all solid sprite pixels inside CENTRAL70PERCENT of canvas, leaving at least12percent clear alpha margin on every side. Do not zoom/crop to fill frame. No ground plane, pedestal, drop shadow, scenery, smoke, ambient glow, matte or halo. No text, labels, UI, signatures, grid or animation. Missing reference views remain unverified; this is a development candidate requiring source comparison and72px review, not automatic1:1 approval."
]
```

## Bellatrix Lestrange — live-action black corset costume — Harry Potter

Identité : `w07-missing-bellatrix-lestrange`. Continuité : Harry Potter live-action film continuity, Helena Bonham Carter as Bellatrix in this exact published dark corset/skirt costume. Exact film episode/year is not established by the file provenance; do not claim a locked game incarnation..

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=w07-missing-bellatrix-lestrange). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

- [assets/bulk-wave-07/missing/references/bellatrix-lestrange-source.jpeg](assets/bulk-wave-07/missing/references/bellatrix-lestrange-source.jpeg) : Sole large foreground woman: pale mature angular face, long unruly dark curly hair, fitted black leather corset with front stitching/hooks, black laced sleeves exposing strips of arm, dark embroidered long skirt, pendant necklace. Her body is visible head through most skirt; feet and lower hem are clipped. Complete hem conservatively with dark shoes hidden beneath skirt as unverified. Neutral standing pose with hands relaxed, no attack or magical effects, no other characters/background. Preserve garment silhouette rather than invent a dress or armor.. SHA-256 `c731583a3cc7c8673c6dd6cffc42a804894331793286ef5efc9df6b6317c880a`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/d/d8/Bellatrix.jpeg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/harry-potter/bellatrix-lestrange.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "scope": "Exact resolved runtime raster path is absent at sourceCommit; does not assert no other image of this identity exists."}
- {"code": "SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/references/bellatrix-lestrange.source.txt", "url": "https://en.wikipedia.org/wiki/Bellatrix_Lestrange", "sha256": "8b0ac3d46f8ffc2d220ad7a451ea6da335295b94dbf123860f1dca328ce09fa8"}
- {"code": "IMAGE_PROVENANCE", "src": "assets/bulk-wave-07/missing/references/bellatrix-lestrange-image-provenance.source.txt", "url": "https://en.wikipedia.org/wiki/File:Bellatrix.jpeg", "sha256": "cfafe7ea565a72e76366cde5aeed104a0794e32a69de9f8c654e47c047b5d190"}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/source-documents/DLC/HarryPotter/data/enemies.js", "sourcePath": "DLC/HarryPotter/data/enemies.js", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "gitBlob": "434f2f2e619c49a8552132ea144a37955ce8149f", "sha256": "d5ec0a1f3cb50360ea237ddf233ce8093f7a0b8847d015bfd7f1201c62410ddd", "scope": "Exact pinned game source declaring this encounter identity. Chosen production image edition is separate from unspecified game incarnation."}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "Harry Potter live-action film continuity, Helena Bonham Carter as Bellatrix in this exact published dark corset/skirt costume. Exact film episode/year is not established by the file provenance; do not claim a locked game incarnation.", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "Production target distinguished from active actor declaration; unspecified actors remain unspecified in runtime."}
- Actual source inspected before call; unseen zones remain unverified.
- Chosen visual incarnation is a production decision, not a game canon declaration. Static pose only, no runtime binding.
- Actual provider refusal archived. No successful image exists for this target; no retry/rephrase/provider substitution performed or planned.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 6d5a1f1b-d78d-4acd-8a23-1e4bf14f03d6.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose gameplay sprite of Bellatrix Lestrange — live-action black corset costume. Exact chosen visual production target: Harry Potter live-action film continuity, Helena Bonham Carter as Bellatrix in this exact published dark corset/skirt costume. Exact film episode/year is not established by the file provenance; do not claim a locked game incarnation..\n",
  "Use the attached published reference(s) for this same named character/model. Observations and limits: Sole large foreground woman: pale mature angular face, long unruly dark curly hair, fitted black leather corset with front stitching/hooks, black laced sleeves exposing strips of arm, dark embroidered long skirt, pendant necklace. Her body is visible head through most skirt; feet and lower hem are clipped. Complete hem conservatively with dark shoes hidden beneath skirt as unverified. Neutral standing pose with hands relaxed, no attack or magical effects, no other characters/background. Preserve garment silhouette rather than invent a dress or armor.\n",
  "VIEW/STYLE: complete three-quarter side view facing screen right, neutral idle, faithful source anatomy, proportions, costume, materials and palette. Crisp polished hand-painted2D game shading and clear contour readable at72px; do not redesign as a crossover costume. Exactly one character or one machine, no duplicate pose.\n",
  "CANVAS:1024square, truly TRANSPARENT alpha. Entire subject, feet, hair, tail, weapon and accessories visible. Keep all solid sprite pixels inside CENTRAL70PERCENT of canvas, leaving at least12percent clear alpha margin on every side. Do not zoom/crop to fill frame. No ground plane, pedestal, drop shadow, scenery, smoke, ambient glow, matte or halo. No text, labels, UI, signatures, grid or animation. Missing reference views remain unverified; this is a development candidate requiring source comparison and72px review, not automatic1:1 approval."
]
```

## Young-hee robot doll — Squid Game

Identité : `w07-missing-young-hee-doll`. Continuité : Squid Game season1 (2021) yellow blouse/orange pinafore model, anchored by official Netflix S1 ensemble poster. Second close poster says RewatchSeason1 but is categorized by host as a season2 campaign; detail-only source, not a season1 episode still..

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=w07-missing-young-hee-doll). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

- [assets/bulk-wave-07/missing/references/31-0875580.jpg](assets/bulk-wave-07/missing/references/31-0875580.jpg) : Official Netflix Sept17 S1 ensemble poster. Player101 is left-of218, approxx250-375,y320-605; face, zipped green101 jacket and cream arm stripes, most trousers visible, feet hidden. Young-hee is top centre x650-810,y75-365 with dark hair/pigtails, yellow blouse and orange dress. Her lower legs/feet are hidden. Poster establishes costumes and promotional continuity, not unoccluded fullbody anatomy.. SHA-256 `2dfabfef10396cfaf556daef8da971ba64e08284dfb784bb51f1ffb4478e4aa2`.
  Source déclarée : https://fr.web.img2.acsta.net/pictures/21/09/08/12/02/0875580.jpg.
- [assets/bulk-wave-07/missing/references/29-87ea8dcb6af94ae440773aa1582a5d66.jpg](assets/bulk-wave-07/missing/references/29-87ea8dcb6af94ae440773aa1582a5d66.jpg) : Official Netflix RewatchSeason1 Young-hee close promotional poster. Plastic half-face/eye/short dark hair/pigtail with purple round tie, yellow collar and orange pinafore visible. Forearm, text and tree obscure other zones. No lowerbody or fullface certification. Hosting detail page categorizes it as season2 campaign despite literal RewatchSeason1 text; do not claim a season1 episode frame. Detail-only promotional model reference; S1 ensemble poster31 anchors the target costume.. SHA-256 `a33c1d2da8aece9a6955a7aee91cc7d261669bb637ffa2c75f2b0c0949a693f3`.
  Source déclarée : https://fr.web.img3.acsta.net/img/87/ea/87ea8dcb6af94ae440773aa1582a5d66.jpg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/squid-game/young-hee-doll.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "scope": "Exact resolved runtime raster path is absent at sourceCommit; does not assert no other image of this identity exists."}
- {"code": "SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/references/photo-21853131.source.txt", "url": "https://www.allocine.fr/series/ficheserie-29898/photos/detail/?cmediafile=21853131", "sha256": "77d84af4ae41e66a0389be5ddd6cbb133e08dda91e02bea3f1b3807a991b95e0"}
- {"code": "SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/references/photo-1000391691.source.txt", "url": "https://www.allocine.fr/series/ficheserie-29898/photos/detail/?cmediafile=1000391691", "sha256": "7904f70b0123bbdb369995018505ecd2b3a0af1095a32c8411b2274a71cb71a2"}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/source-documents/DLC/SquidGame/data/loreBossOverrides.js", "sourcePath": "DLC/SquidGame/data/loreBossOverrides.js", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "gitBlob": "10d2769de750b7e23a20a4c558a63052c87dfbb1", "sha256": "390f3bfe31f78905bc790206a041d58a6b55f9f71cfa933634fb4a3d3f7dd411", "scope": "Exact pinned game source declaring this encounter identity. Chosen production image edition is separate from unspecified game incarnation."}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "Squid Game season1 (2021) yellow blouse/orange pinafore model, anchored by official Netflix S1 ensemble poster. Second close poster says RewatchSeason1 but is categorized by host as a season2 campaign; detail-only source, not a season1 episode still.", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "Production target distinguished from active actor declaration; unspecified actors remain unspecified in runtime."}
- Actual source inspected before call; unseen zones remain unverified.
- Chosen visual incarnation is a production decision, not a game canon declaration. Static pose only, no runtime binding.
- Actual provider refusal archived. No successful image exists for this target; no retry/rephrase/provider substitution performed or planned.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID aae30c12-6345-4420-a319-968483b977ac.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose gameplay sprite of Young-hee robot doll. Exact chosen visual production target: Squid Game season1 (2021) yellow blouse/orange pinafore model, anchored by official Netflix S1 ensemble poster. Second close poster says RewatchSeason1 but is categorized by host as a season2 campaign; detail-only source, not a season1 episode still..\n",
  "Use the attached published reference(s) for this same named character/model. Observations and limits: FIRST image use ONLY giant doll top centre in front of tree (x650-810/y75-365): plastic schoolgirl robot with blunt dark bangs, two side pigtails, smooth pale face, yellow short-sleeve blouse and orange flared pinafore. SECOND close promotional image qualifies smooth plastic eye/cheek, ear, brown pigtail and purple rounded hair ties; do not copy text/tree/obscuring arm pose. Lower legs/feet hidden in both, thus white socks and dark Mary-Jane-like shoes are conservative unverified completion, not observed source geometry. Neutral upright doll with both arms lowered, no weapons, game casualties, blood, humans, trees or typography.\n",
  "VIEW/STYLE: complete three-quarter side view facing screen right, neutral idle, faithful source anatomy, proportions, costume, materials and palette. Crisp polished hand-painted2D game shading and clear contour readable at72px; do not redesign as a crossover costume. Exactly one character or one machine, no duplicate pose.\n",
  "CANVAS:1024square, truly TRANSPARENT alpha. Entire subject, feet, hair, tail, weapon and accessories visible. Keep all solid sprite pixels inside CENTRAL70PERCENT of canvas, leaving at least12percent clear alpha margin on every side. Do not zoom/crop to fill frame. No ground plane, pedestal, drop shadow, scenery, smoke, ambient glow, matte or halo. No text, labels, UI, signatures, grid or animation. Missing reference views remain unverified; this is a development candidate requiring source comparison and72px review, not automatic1:1 approval."
]
```

## Jang Deok-su — player101 — Squid Game

Identité : `w07-missing-jang-deok-su`. Continuité : Squid Game season1 (2021), Heo Sung-tae as player101 in green tracksuit; official Netflix ensemble poster and actual cast still..

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=w07-missing-jang-deok-su). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

- [assets/bulk-wave-07/missing/references/37-2197760.jpg](assets/bulk-wave-07/missing/references/37-2197760.jpg) : Jang Deok-su/Heo Sung-tae S1 at RIGHT foreground, head and upper green tracksuit with white T-shirt and cream shoulder stripe. Kim Joo-ryoung/Han Mi-nyeo behind him is not the target. Upper body only, partial chest numeral; legs/shoes not observed.. SHA-256 `0985ea08838010197efa8d8d45e1e3f2e6074f136256ccec582b92dffc83d429`.
  Source déclarée : https://fr.web.img4.acsta.net/pictures/21/09/14/12/20/2197760.jpg.
- [assets/bulk-wave-07/missing/references/31-0875580.jpg](assets/bulk-wave-07/missing/references/31-0875580.jpg) : Official Netflix Sept17 S1 ensemble poster. Player101 is left-of218, approxx250-375,y320-605; face, zipped green101 jacket and cream arm stripes, most trousers visible, feet hidden. Young-hee is top centre x650-810,y75-365 with dark hair/pigtails, yellow blouse and orange dress. Her lower legs/feet are hidden. Poster establishes costumes and promotional continuity, not unoccluded fullbody anatomy.. SHA-256 `2dfabfef10396cfaf556daef8da971ba64e08284dfb784bb51f1ffb4478e4aa2`.
  Source déclarée : https://fr.web.img2.acsta.net/pictures/21/09/08/12/02/0875580.jpg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/squid-game/jang-deok-su.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "scope": "Exact resolved runtime raster path is absent at sourceCommit; does not assert no other image of this identity exists."}
- {"code": "SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/references/photo-21854724.source.txt", "url": "https://www.allocine.fr/series/ficheserie-29898/photos/detail/?cmediafile=21854724", "sha256": "c9fc895e9fedab42113c1571ba6bbf9f3cb7755c1764244ad9ca72cc89e92de5"}
- {"code": "SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/references/photo-21853131.source.txt", "url": "https://www.allocine.fr/series/ficheserie-29898/photos/detail/?cmediafile=21853131", "sha256": "77d84af4ae41e66a0389be5ddd6cbb133e08dda91e02bea3f1b3807a991b95e0"}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/source-documents/DLC/SquidGame/data/loreBossOverrides.js", "sourcePath": "DLC/SquidGame/data/loreBossOverrides.js", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "gitBlob": "10d2769de750b7e23a20a4c558a63052c87dfbb1", "sha256": "390f3bfe31f78905bc790206a041d58a6b55f9f71cfa933634fb4a3d3f7dd411", "scope": "Exact pinned game source declaring this encounter identity. Chosen production image edition is separate from unspecified game incarnation."}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "Squid Game season1 (2021), Heo Sung-tae as player101 in green tracksuit; official Netflix ensemble poster and actual cast still.", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "Production target distinguished from active actor declaration; unspecified actors remain unspecified in runtime."}
- Actual source inspected before call; unseen zones remain unverified.
- Chosen visual incarnation is a production decision, not a game canon declaration. Static pose only, no runtime binding.
- Actual provider refusal archived. No successful image exists for this target; no retry/rephrase/provider substitution performed or planned.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 32b14a0f-86d3-4af2-90e4-d36271e8f4c3.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose gameplay sprite of Jang Deok-su — player101. Exact chosen visual production target: Squid Game season1 (2021), Heo Sung-tae as player101 in green tracksuit; official Netflix ensemble poster and actual cast still..\n",
  "Use the attached published reference(s) for this same named character/model. Observations and limits: FIRST image sole target is adult MAN at RIGHT foreground, not woman Han Mi-nyeo behind him: heavy mature face, swept-back short dark hair/longer nape, green zip jacket with cream sleeve stripe, white T-shirt darkgreen rib neck, partial chest numeral. SECOND ensemble source confirms player101 at LEFT behind218 (x250-375/y320-605): zipped green jacket with white101 on left chest, matching green trousers and cream stripes. Feet/lower trouser hems obscured; conservative simple pale trainers are unverified completion. Single neutral standing adult, hands empty, no scars added where not visible, no other players, no weapon, violence, mask, armor, blood or poster text.\n",
  "VIEW/STYLE: complete three-quarter side view facing screen right, neutral idle, faithful source anatomy, proportions, costume, materials and palette. Crisp polished hand-painted2D game shading and clear contour readable at72px; do not redesign as a crossover costume. Exactly one character or one machine, no duplicate pose.\n",
  "CANVAS:1024square, truly TRANSPARENT alpha. Entire subject, feet, hair, tail, weapon and accessories visible. Keep all solid sprite pixels inside CENTRAL70PERCENT of canvas, leaving at least12percent clear alpha margin on every side. Do not zoom/crop to fill frame. No ground plane, pedestal, drop shadow, scenery, smoke, ambient glow, matte or halo. No text, labels, UI, signatures, grid or animation. Missing reference views remain unverified; this is a development candidate requiring source comparison and72px review, not automatic1:1 approval."
]
```

## Bat Gremlin — Gremlins2 hybrid — Gremlins

Identité : `w07-missing-bat-gremlin`. Continuité : Gremlins2: The New Batch (1990), Bat Gremlin licensed NECA Deluxe film-creature sculpt. Explicit production choice where incarnation unspecified; NOT the excluded behind-the-scenes flat prop image..

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=w07-missing-bat-gremlin). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

- [assets/bulk-wave-07/missing/references/bat-gremlin-neca-view1.jpg](assets/bulk-wave-07/missing/references/bat-gremlin-neca-view1.jpg) : Two real licensed creature figure photos: mottled brown/ochre lizard-gremlin body, pale cream chest/abdomen, small crooked inward ears, yellow-red eyes and broad toothy muzzle, huge separate brown membranous bat wings supported by long yellow/brown digits, small independent forearms/hands held near chest, two hind legs with clawed toes. Wings open laterally, legs partly occluded/clipped, complete wingtip/rear anatomy not verified. Neutral standing/perched-on-invisible-ground idle with open wings; complete both wing tips within canvas, no Gotham architecture, no tower/perch, no stand, toy joints/screws, smoke, words or other figures. Preserve the observed separate small arms plus wing digits rather than replacing them with ordinary arms.. SHA-256 `d05d9dd5bbf91c932bf7e51ffacbf6899d96c3adcc4928f2fec5ef91d711302b`.
  Source déclarée : https://necaonline.com/wp-content/uploads/2016/01/1300w-Bat1-.jpg.
- [assets/bulk-wave-07/missing/references/bat-gremlin-neca-view2.jpg](assets/bulk-wave-07/missing/references/bat-gremlin-neca-view2.jpg) : Two real licensed creature figure photos: mottled brown/ochre lizard-gremlin body, pale cream chest/abdomen, small crooked inward ears, yellow-red eyes and broad toothy muzzle, huge separate brown membranous bat wings supported by long yellow/brown digits, small independent forearms/hands held near chest, two hind legs with clawed toes. Wings open laterally, legs partly occluded/clipped, complete wingtip/rear anatomy not verified. Neutral standing/perched-on-invisible-ground idle with open wings; complete both wing tips within canvas, no Gotham architecture, no tower/perch, no stand, toy joints/screws, smoke, words or other figures. Preserve the observed separate small arms plus wing digits rather than replacing them with ordinary arms.. SHA-256 `af5f4a25c3c6ce86a34e300ae5b4b91801394fbe475dae40964cd9a1c909cf0a`.
  Source déclarée : https://necaonline.com/wp-content/uploads/2016/01/1300w-Bat2-.jpg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/gremlins/bat-gremlin.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "scope": "Exact resolved runtime raster path is absent at sourceCommit; does not assert no other image of this identity exists."}
- {"code": "SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/references/bat-gremlin-neca-model.source.txt", "url": "https://necaonline.com/2016/02/closer-look-gremlins-2-bat-gremlin/", "sha256": "4168012ffcd3179fbe2e5d3482e50aceea6478edd0f35a54fe4d24f0523cdc78"}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-07/missing/source-documents/DLC/Gremlins/data/loreEnemyOverrides.js", "sourcePath": "DLC/Gremlins/data/loreEnemyOverrides.js", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "gitBlob": "8f17e2b267083ed93bc27445a6df101f6b26ef63", "sha256": "a697c66ea4f3fb76610db3fcaa23370d6a31ad9fd2bbc89c2ab43701d319415d", "scope": "Exact pinned game source declaring this encounter identity. Chosen production image edition is separate from unspecified game incarnation."}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "Gremlins2: The New Batch (1990), Bat Gremlin licensed NECA Deluxe film-creature sculpt. Explicit production choice where incarnation unspecified; NOT the excluded behind-the-scenes flat prop image.", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "Production target distinguished from active actor declaration; unspecified actors remain unspecified in runtime."}
- Actual source inspected before call; unseen zones remain unverified.
- Chosen visual incarnation is a production decision, not a game canon declaration. Static pose only, no runtime binding.
- Actual provider refusal archived. No successful image exists for this target; no retry/rephrase/provider substitution performed or planned.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 0e886185-57d1-4dd9-8975-b0b197b3f40b.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose gameplay sprite of Bat Gremlin — Gremlins2 hybrid. Exact chosen visual production target: Gremlins2: The New Batch (1990), Bat Gremlin licensed NECA Deluxe film-creature sculpt. Explicit production choice where incarnation unspecified; NOT the excluded behind-the-scenes flat prop image..\n",
  "Use the attached published reference(s) for this same named character/model. Observations and limits: Two real licensed creature figure photos: mottled brown/ochre lizard-gremlin body, pale cream chest/abdomen, small crooked inward ears, yellow-red eyes and broad toothy muzzle, huge separate brown membranous bat wings supported by long yellow/brown digits, small independent forearms/hands held near chest, two hind legs with clawed toes. Wings open laterally, legs partly occluded/clipped, complete wingtip/rear anatomy not verified. Neutral standing/perched-on-invisible-ground idle with open wings; complete both wing tips within canvas, no Gotham architecture, no tower/perch, no stand, toy joints/screws, smoke, words or other figures. Preserve the observed separate small arms plus wing digits rather than replacing them with ordinary arms.\n",
  "VIEW/STYLE: complete three-quarter side view facing screen right, neutral idle, faithful source anatomy, proportions, costume, materials and palette. Crisp polished hand-painted2D game shading and clear contour readable at72px; do not redesign as a crossover costume. Exactly one character or one machine, no duplicate pose.\n",
  "CANVAS:1024square, truly TRANSPARENT alpha. Entire subject, feet, hair, tail, weapon and accessories visible. Keep all solid sprite pixels inside CENTRAL70PERCENT of canvas, leaving at least12percent clear alpha margin on every side. Do not zoom/crop to fill frame. No ground plane, pedestal, drop shadow, scenery, smoke, ambient glow, matte or halo. No text, labels, UI, signatures, grid or animation. Missing reference views remain unverified; this is a development candidate requiring source comparison and72px review, not automatic1:1 approval."
]
```

## Kagamine Rin — Vocaloid

Identité : `w07-repair-rin`. Continuité : Original VOCALOID2 Kagamine Rin,2007 KEI design.

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-repair-rin). Fidélité canonique approuvée : non. Intégration : non.

Reprise d’un écart de qualité : [w06-repair-rin](bulk-review.html?item=w06-repair-rin) (wave-06).

Motif : The old wave06 candidate retains a bent raised leg from the illustration instead of the required neutral idle. This is a documented pose defect, not a provider refusal.. L’ancien PNG reste conservé ; cette nouvelle proposition ne constitue pas une approbation automatique.

Ancien : [assets/bulk-wave-07/characters/rin/old-wave06.png](assets/bulk-wave-07/characters/rin/old-wave06.png) — 1126 × 1397 — SHA-256 `91030f2b0a2fcf8190b438dbac557532d45df0e38e0166d785bb991f1520b5e6`.

Proposition : [assets/bulk-wave-07/characters/rin/candidate.png](assets/bulk-wave-07/characters/rin/candidate.png) — 1024 × 1536 — SHA-256 `19095c7612235a333d959c931b81b80ce32e9bb727766b88222cd5ee3544e34b`.

### Références et limites

- [assets/bulk-wave-07/characters/rin/reference-1.jpg](assets/bulk-wave-07/characters/rin/reference-1.jpg) : Official Piapro image; sourceedition to be checked before generation; no1:1approval.. SHA-256 `b4b7609e19a7daaebcfbd8c36f4edcc4d318f1596579e405d2337d7a1b455200`.
  Source déclarée : https://piapro.net/intl/images/official_cos_rin.jpg.

### Preuves et revue

- {"type": "visual-comparison", "sourcePath": "docs/dev/art-review/assets/bulk-wave-06/characters/rin/candidate.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "notes": "The old wave06 candidate retains a bent raised leg from the illustration instead of the required neutral idle. This is a documented pose defect, not a provider refusal."}
- Quality retry of documented pose/direction error only. Costume details and hidden geometry remain subject to review. No automatic 1:1 approval.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Reprise qualité: les deux jambes sont maintenant tendues au repos, directiondroite et mains détendues. Tenue V2 lisible; cadragehaut, marquages et panneaux non certifiés.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE isolated full-body character game-art study of Original VOCALOID2 Kagamine Rin,2007 KEI design. Use the supplied canonical costume model as identity and outfit reference only. Required exact recognizable details: short blond bob, white bow and headphones, teal eyes, white sleeveless sailor top with black collar and yellow chest bow, black shorts with yellow trim, detached black sleeve warmers with teal panels, oversized black leg warmers and white/yellow shoes. POSE IS THE MAIN CORRECTION: Both knees straight but relaxed, both feet flat on one horizontal ground line. Both arms lowered loosely at sides, no raised knee, no running or dance pose. Three-quarter view toward viewer-right. One standing figure only, entire body and all accessories visible, including hair and footwear. Keep every opaque and antialiased pixel inside a safe central area with at least 8 percent empty transparent margin on every side. Real transparent background, no ground, no shadow plane, no text, no props unrelated to costume, no second view, no sheet, no scenery. Preserve the reference model’s native visual style and body proportions; do not make a chibi caricature. This is one static pose, not animation. Reference image posture must NOT override the requested neutral posture."
]
```

## Megurine Luka — Vocaloid

Identité : `w07-repair-luka`. Continuité : Original VOCALOID2 Megurine Luka,2009 KEI design.

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-repair-luka). Fidélité canonique approuvée : non. Intégration : non.

Reprise d’un écart de qualité : [w06-repair-luka](bulk-review.html?item=w06-repair-luka) (wave-06).

Motif : The old wave06 candidate crosses her arms instead of the required relaxed idle. This is a documented pose defect, not a provider refusal.. L’ancien PNG reste conservé ; cette nouvelle proposition ne constitue pas une approbation automatique.

Ancien : [assets/bulk-wave-07/characters/luka/old-wave06.png](assets/bulk-wave-07/characters/luka/old-wave06.png) — 1045 × 1505 — SHA-256 `1782776c75ffe5697216bef71ccfadaee8cbf34b34c9390552ee94ae61064e6b`.

Proposition : [assets/bulk-wave-07/characters/luka/candidate.png](assets/bulk-wave-07/characters/luka/candidate.png) — 1024 × 1536 — SHA-256 `78a6cb14440261742c542c1f40affcdefe02c699a81fed196096fb979fca68cc`.

### Références et limites

- [assets/bulk-wave-07/characters/luka/reference-1.jpg](assets/bulk-wave-07/characters/luka/reference-1.jpg) : first-party-Crypton-Piapro-official-V2-2009. SHA-256 `2dda20087b039652a05b2e49b6a5cd9f7d9351fc54801d11e1d8cf42881866b2`.
  Source déclarée : https://piapro.net/intl/images/official_cos_luka.jpg.

### Preuves et revue

- {"type": "visual-comparison", "sourcePath": "docs/dev/art-review/assets/bulk-wave-06/characters/luka/candidate.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "notes": "The old wave06 candidate crosses her arms instead of the required relaxed idle. This is a documented pose defect, not a provider refusal."}
- Quality retry of documented pose/direction error only. Costume details and hidden geometry remain subject to review. No automatic 1:1 approval.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Reprise qualité: bras maintenant séparés et détendus au lieu de croisés. Tenue V2 lisible; dorures, géométriearrière, visage et cadrage restent non certifiés.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE isolated full-body character game-art study of Original VOCALOID2 Megurine Luka,2009 KEI design. Use the supplied canonical costume model as identity and outfit reference only. Required exact recognizable details: adult virtual woman, very long pale pink hair, blue eyes, black/gold headset, sleeveless black and gold highcollared top, ornate gold neck clasp, detached black/gold forearm bracers with blue panel, long black and gold split skirt, black thigh stockings and tall gold laceup boots. POSE IS THE MAIN CORRECTION: Both arms fully uncrossed, relaxed and clearly separate at her sides. Hands open, no hand touching opposite elbow. Both feet grounded, knees relaxed, no fashion pose. Three-quarter view toward viewer-right. One standing figure only, entire body and all accessories visible, including hair and footwear. Keep every opaque and antialiased pixel inside a safe central area with at least 8 percent empty transparent margin on every side. Real transparent background, no ground, no shadow plane, no text, no props unrelated to costume, no second view, no sheet, no scenery. Preserve the reference model’s native visual style and body proportions; do not make a chibi caricature. This is one static pose, not animation. Reference image posture must NOT override the requested neutral posture."
]
```

## Nyra Vale — Neon Requiem

Identité : `w07-repair-nyra_vale`. Continuité : Nyra Vale, Neon Requiem current V2 internal project canon.

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-repair-nyra_vale). Fidélité canonique approuvée : non. Intégration : non.

Reprise d’un écart de qualité : [w06-repair-nyra_vale](bulk-review.html?item=w06-repair-nyra_vale) (wave-06).

Motif : The old wave06 candidate faces left instead of the required right. This is a documented direction defect, not a provider refusal.. L’ancien PNG reste conservé ; cette nouvelle proposition ne constitue pas une approbation automatique.

Ancien : [assets/bulk-wave-07/characters/nyra_vale/old-wave06.png](assets/bulk-wave-07/characters/nyra_vale/old-wave06.png) — 1086 × 1448 — SHA-256 `5ab71a361dd005c00250091baec3e177b4ce0f043ecb23abaa9b59eff8b8071b`.

Proposition : [assets/bulk-wave-07/characters/nyra_vale/candidate.png](assets/bulk-wave-07/characters/nyra_vale/candidate.png) — 1086 × 1448 — SHA-256 `05f530869de07e0c6035d5ce54f2d2fa1d1550a52dd49c0ccb6505dd38e0f47e`.

### Références et limites

- [assets/bulk-wave-07/characters/nyra_vale/reference-1.png](assets/bulk-wave-07/characters/nyra_vale/reference-1.png) : INTERNAL_PROJECT_CANON: exact currently selected individual V2 original-project portrait. Generated by project and adopted as internal design authority, not a thirdparty official reference or independent source.. SHA-256 `8f14ea6f6daa0bd8dcb8dda860ac72549356fb520387ab970351781f7ce5255f`.

### Preuves et revue

- {"type": "visual-comparison", "sourcePath": "docs/dev/art-review/assets/bulk-wave-06/characters/nyra_vale/candidate.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "notes": "The old wave06 candidate faces left instead of the required right. This is a documented direction defect, not a provider refusal."}
- Quality retry of documented pose/direction error only. Costume details and hidden geometry remain subject to review. No automatic 1:1 approval.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Reprise qualité: tête et corps dirigés à droite, pieds posés. Implant, tresses/cheveux et matériel asymétrique doivent encore être comparés au canoninterne V2.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE isolated full-body character game-art study of Nyra Vale, Neon Requiem current V2 internal project canon. Use the supplied canonical costume model as identity and outfit reference only. Required exact recognizable details: medium brown skin, long turquoise side swept hair, shaved temple with three cyan/magenta circuit bars, black highcollared coat with cyan trim and magenta lining, dark cropped tactical top, black utility trousers, strapped thigh panels, black platform boots with cyan soles, small black/cyan cyberdeck. POSE IS THE MAIN CORRECTION: Nose, eyes, chest, knees and toes visibly point toward the RIGHT EDGE of the canvas. Anatomical asymmetrical details remain on the correct side; re-pose instead of flipping costume. Arms relaxed, both feet flat, no action stance. Three-quarter view toward viewer-right. One standing figure only, entire body and all accessories visible, including hair and footwear. Keep every opaque and antialiased pixel inside a safe central area with at least 8 percent empty transparent margin on every side. Real transparent background, no ground, no shadow plane, no text, no props unrelated to costume, no second view, no sheet, no scenery. Preserve the reference model’s native visual style and body proportions; do not make a chibi caricature. This is one static pose, not animation. Reference image posture must NOT override the requested neutral posture."
]
```

## Seraphine Meridius — Meridian Clockwork

Identité : `w07-repair-seraphine_meridius`. Continuité : Seraphine Meridius, Meridian Clockwork current V2 internal project canon.

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-repair-seraphine_meridius). Fidélité canonique approuvée : non. Intégration : non.

Reprise d’un écart de qualité : [w06-repair-seraphine_meridius](bulk-review.html?item=w06-repair-seraphine_meridius) (wave-06).

Motif : The old wave06 candidate faces left in a fencing guard instead of a right-facing neutral idle. This is a documented pose/direction defect, not a provider refusal.. L’ancien PNG reste conservé ; cette nouvelle proposition ne constitue pas une approbation automatique.

Ancien : [assets/bulk-wave-07/characters/seraphine_meridius/old-wave06.png](assets/bulk-wave-07/characters/seraphine_meridius/old-wave06.png) — 1086 × 1448 — SHA-256 `e2e8499eb2b5c5adc73280bec77215a50cf00798210a8adcf5f2be43d0618191`.

Proposition : [assets/bulk-wave-07/characters/seraphine_meridius/candidate.png](assets/bulk-wave-07/characters/seraphine_meridius/candidate.png) — 1086 × 1448 — SHA-256 `05a6d4eddd9cafbc4e9a27974114e75497a4793bf301023dee2c27b279eec098`.

### Références et limites

- [assets/bulk-wave-07/characters/seraphine_meridius/reference-1.png](assets/bulk-wave-07/characters/seraphine_meridius/reference-1.png) : INTERNAL_PROJECT_CANON: exact currently selected individual V2 original-project portrait. Generated by project and adopted as internal design authority, not a thirdparty official reference or independent source.. SHA-256 `a3a472b064794a32d6c998428f22b8d1420f57fc1e59dbec5033b999e27ccf68`.

### Preuves et revue

- {"type": "visual-comparison", "sourcePath": "docs/dev/art-review/assets/bulk-wave-06/characters/seraphine_meridius/candidate.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "notes": "The old wave06 candidate faces left in a fencing guard instead of a right-facing neutral idle. This is a documented pose/direction defect, not a provider refusal."}
- Quality retry of documented pose/direction error only. Costume details and hidden geometry remain subject to review. No automatic 1:1 approval.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Reprise qualité: directiondroite et rapière baissée au lieu de garde. Horloges, anneaux du panier et asymétries restent à valider.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE isolated full-body character game-art study of Seraphine Meridius, Meridian Clockwork current V2 internal project canon. Use the supplied canonical costume model as identity and outfit reference only. Required exact recognizable details: brown hair in ornate bun with gold gears and blue ribbons, blue and gold long split coat, white ruffled jabot, cream trousers, gold clock belt and pouches, black blue gold knee and shin armour with clock disks, brass clockwork rapier cage guard. POSE IS THE MAIN CORRECTION: Nose, chest, knees and toes toward the RIGHT EDGE. Both feet flat and knees relaxed, no fencing guard, no lunge. Weapon safely lowered alongside the leg, tip angled down without touching ground. Free arm relaxed at side. Three-quarter view toward viewer-right. One standing figure only, entire body and all accessories visible, including hair and footwear. Keep every opaque and antialiased pixel inside a safe central area with at least 8 percent empty transparent margin on every side. Real transparent background, no ground, no shadow plane, no text, no props unrelated to costume, no second view, no sheet, no scenery. Preserve the reference model’s native visual style and body proportions; do not make a chibi caricature. This is one static pose, not animation. Reference image posture must NOT override the requested neutral posture."
]
```

## Scout — Team Fortress 2

Identité : `w07-repair-team_fortress_2_scout`. Continuité : Team Fortress 2 default RED Scout, Valve in-game model, no cosmetics.

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-repair-team_fortress_2_scout). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/characters/team_fortress_2_scout/old.png](assets/bulk-wave-07/characters/team_fortress_2_scout/old.png) — 1024 × 1024 — SHA-256 `fd33f224c549a27936a9924ab831537cd6209eb3dfda3e6fbce1ecc5603cc623`.

Proposition : [assets/bulk-wave-07/characters/team_fortress_2_scout/candidate.png](assets/bulk-wave-07/characters/team_fortress_2_scout/candidate.png) — 1199 × 1312 — SHA-256 `db0910312c759f8580a0629f93738ad73ef29e1d5078aeea11791046f242f547`.

### Références et limites

- [assets/bulk-wave-07/characters/team_fortress_2_scout/reference-1.png](assets/bulk-wave-07/characters/team_fortress_2_scout/reference-1.png) : Valve in-game model render hosted on official TF2 Wiki. Default RED class equipment; no cosmetics.. SHA-256 `9b8cdff64cd5749946ead59d7b333eae4e10e7e0562fea57059bccb5b2070772`.
  Source déclarée : https://wiki.teamfortress.com/w/images/6/69/Scout.png.

### Preuves et revue

- {"type": "visual-comparison", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "sourcePath": "public/sprites/generated/combat-character-corrections-wave17-part-b/team_fortress_2_scout.png", "notes": "The existing atlas compresses the long lanky in-game silhouette into a much shorter stylized body and tiny face. This study restores body and costume readability rather than declaring every old frame incorrect."}
- The existing atlas compresses the long lanky in-game silhouette into a much shorter stylized body and tiny face. This study restores body and costume readability rather than declaring every old frame incorrect.
- No automatic 1:1 validation. Hidden geometry and tiny labels still require comparison.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Native output and white/dark composites at72px and220px viewed. General identity readable, but fine costume construction, face, asymmetry and exact source proportions are still interpreted; no automatic replacement.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Produce ONE isolated full-body static game character study: Team Fortress 2 default RED Scout, Valve in-game model, no cosmetics. Use supplied actual model references for the precise identity and costume, preserving native visual style and original adult body proportions. Visible locks: lean young adult male, black baseball cap and headset microphone, red short sleeved T-shirt, dog tags, dark grey trousers, white hand wraps, white long socks, black trainers, brown diagonal shoulder strap and belt. Neutral upright idle stance in three-quarter view facing RIGHT, both feet planted, knees relaxed, arms relaxed, any weapon safely lowered rather than aiming. Keep complete head-to-foot silhouette inside central 80 percent of canvas, with at least 8 percent truly empty transparent margin on all four sides including antialiased pixels. Transparent background, one figure only, no floor or ground shadow, no text, no environment, no split view, no sheet, no collectible toy base. Do not copy action pose from source. Do not shorten into a chibi. This is a single static pose, no animation."
]
```

## Soldier — Team Fortress 2

Identité : `w07-repair-team_fortress_2_soldier`. Continuité : Team Fortress 2 default RED Soldier, Valve in-game model, no cosmetics.

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-repair-team_fortress_2_soldier). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/characters/team_fortress_2_soldier/old.png](assets/bulk-wave-07/characters/team_fortress_2_soldier/old.png) — 1024 × 1024 — SHA-256 `a923398eeb605412c3caac2350e38b1c19a157cd85fdd933a25ef3b3b0f3c725`.

Proposition : [assets/bulk-wave-07/characters/team_fortress_2_soldier/candidate.png](assets/bulk-wave-07/characters/team_fortress_2_soldier/candidate.png) — 1080 × 1457 — SHA-256 `2d563c98caa54ec5ab1dc29bdc75574af6fe1448f3d3cc3342accf47aa96537d`.

### Références et limites

- [assets/bulk-wave-07/characters/team_fortress_2_soldier/reference-1.png](assets/bulk-wave-07/characters/team_fortress_2_soldier/reference-1.png) : Valve in-game model render hosted on official TF2 Wiki. Default RED class equipment; no cosmetics.. SHA-256 `6ccd25a6e819ac8e3b023494d0b6292e201217684f47d818d57763019268471d`.
  Source déclarée : https://wiki.teamfortress.com/w/images/7/7b/Soldier.png.

### Preuves et revue

- {"type": "visual-comparison", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "sourcePath": "public/sprites/generated/combat-character-corrections-wave17-part-b/team_fortress_2_soldier.png", "notes": "The existing atlas has a compressed very small body relative to head; helmet silhouette, lapel, chest grenades and boot proportions are simplified. Exact model proportions require a higher-resolution study."}
- The existing atlas has a compressed very small body relative to head; helmet silhouette, lapel, chest grenades and boot proportions are simplified. Exact model proportions require a higher-resolution study.
- No automatic 1:1 validation. Hidden geometry and tiny labels still require comparison.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Native output and white/dark composites at72px and220px viewed. General identity readable, but fine costume construction, face, asymmetry and exact source proportions are still interpreted; no automatic replacement.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Produce ONE isolated full-body static game character study: Team Fortress 2 default RED Soldier, Valve in-game model, no cosmetics. Use supplied actual model references for the precise identity and costume, preserving native visual style and original adult body proportions. Visible locks: broad adult male, low dark helmet hiding eyes, red military jacket, black belt and pouches, two grenades at chest, dark brown trousers, tall black boots, square jaw. Neutral upright idle stance in three-quarter view facing RIGHT, both feet planted, knees relaxed, arms relaxed, any weapon safely lowered rather than aiming. Keep complete head-to-foot silhouette inside central 80 percent of canvas, with at least 8 percent truly empty transparent margin on all four sides including antialiased pixels. Transparent background, one figure only, no floor or ground shadow, no text, no environment, no split view, no sheet, no collectible toy base. Do not copy action pose from source. Do not shorten into a chibi. This is a single static pose, no animation."
]
```

## Medic — Team Fortress 2

Identité : `w07-repair-team_fortress_2_medic`. Continuité : Team Fortress 2 default RED Medic, Valve in-game model, no cosmetics.

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-repair-team_fortress_2_medic). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/characters/team_fortress_2_medic/old.png](assets/bulk-wave-07/characters/team_fortress_2_medic/old.png) — 1024 × 1024 — SHA-256 `cbab5bf529a7047bc40ebdea959b3ac9dee7d92e0d35873d3e344bb985d6db4a`.

Proposition : [assets/bulk-wave-07/characters/team_fortress_2_medic/candidate.png](assets/bulk-wave-07/characters/team_fortress_2_medic/candidate.png) — 1199 × 1312 — SHA-256 `f2ea121026f816b51cabe5422c24ae82b6094f9efd054f23bf9f1e6134399b4e`.

### Références et limites

- [assets/bulk-wave-07/characters/team_fortress_2_medic/reference-1.png](assets/bulk-wave-07/characters/team_fortress_2_medic/reference-1.png) : Valve in-game model render hosted on official TF2 Wiki. Default RED class equipment; no cosmetics.. SHA-256 `6117513b32b22dcecb06e9de713b254f1837d5db7055dd4a5acef0eb8ceddcad`.
  Source déclarée : https://wiki.teamfortress.com/w/images/2/26/Medic.png.

### Preuves et revue

- {"type": "visual-comparison", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "sourcePath": "public/sprites/generated/combat-character-corrections-wave17-part-b/team_fortress_2_medic.png", "notes": "Existing small atlas preserves white/red identity, but facial glasses, coat length, backpack tubing and natural long-legged model silhouette are hard to distinguish; bounded costume/proportion study, not a global invalidation."}
- Existing small atlas preserves white/red identity, but facial glasses, coat length, backpack tubing and natural long-legged model silhouette are hard to distinguish; bounded costume/proportion study, not a global invalidation.
- No automatic 1:1 validation. Hidden geometry and tiny labels still require comparison.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Native output and white/dark composites at72px and220px viewed. General identity readable, but fine costume construction, face, asymmetry and exact source proportions are still interpreted; no automatic replacement.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Produce ONE isolated full-body static game character study: Team Fortress 2 default RED Medic, Valve in-game model, no cosmetics. Use supplied actual model references for the precise identity and costume, preserving native visual style and original adult body proportions. Visible locks: tall lean adult male, swept black hair with grey temples, small round glasses, long white double breasted coat, red tie and red gloves, brown trousers, tall black boots, circular red sleeve medical emblems, brown straps and Medi Gun backpack. Neutral upright idle stance in three-quarter view facing RIGHT, both feet planted, knees relaxed, arms relaxed, any weapon safely lowered rather than aiming. Keep complete head-to-foot silhouette inside central 80 percent of canvas, with at least 8 percent truly empty transparent margin on all four sides including antialiased pixels. Transparent background, one figure only, no floor or ground shadow, no text, no environment, no split view, no sheet, no collectible toy base. Do not copy action pose from source. Do not shorten into a chibi. This is a single static pose, no animation."
]
```

## Gordon Freeman — Half-Life

Identité : `w07-repair-freeman`. Continuité : Gordon Freeman, Half-Life 2 (2004), HEV Mark V, licensed NECA body with Valve primary identity.

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-repair-freeman). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/characters/freeman/old.png](assets/bulk-wave-07/characters/freeman/old.png) — 1024 × 1024 — SHA-256 `f60ffe51362337694fce06bcc9d123c7a704309addabef4fe56c72df49f51ae0`.

Proposition : [assets/bulk-wave-07/characters/freeman/candidate.png](assets/bulk-wave-07/characters/freeman/candidate.png) — 1024 × 1536 — SHA-256 `dbdd4987d326e269fdcae5ece6d0a37f5351f31d0f8da7bbc327134d4e8d5a15`.

### Références et limites

- [assets/bulk-wave-07/characters/freeman/reference-1.jpg](assets/bulk-wave-07/characters/freeman/reference-1.jpg) : Licensed NECA Half-Life 2 body support only. Ignore toy seams and included headcrab/grenade props; face supplemented by Valve source.. SHA-256 `772e69bb7e15756e7aa213770cc2814de01f775cfa5e5e49dfdadacf160cfe24`.
  Source déclarée : https://necaonline.com/wp-content/uploads/2012/06/Gordon_01_1300.jpg.
- [assets/bulk-wave-07/characters/freeman/reference-2.jpg](assets/bulk-wave-07/characters/freeman/reference-2.jpg) : Primary Valve Half-Life 2 Steam face and upper HEV Mark V. Body below chest is not visible.. SHA-256 `a77ca7ee4c1df9ce55e0fd7b8d66568f6195fa0b4ff406ab5157cffdc7f5598c`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/220/header.jpg?t=1745368545.

### Preuves et revue

- {"type": "visual-comparison", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "sourcePath": "public/sprites/generated/combat-character-corrections-wave10/freeman.png", "notes": "Existing atlas is broadly recognizable HEV Mark V, with heavily shortened body and simplified face/armour panel proportions. This is a bounded full-body detail/proportion study; no assertion that all frames or other era costumes are wrong."}
- Existing atlas is broadly recognizable HEV Mark V, with heavily shortened body and simplified face/armour panel proportions. This is a bounded full-body detail/proportion study; no assertion that all frames or other era costumes are wrong.
- No automatic 1:1 validation. Hidden geometry and tiny labels still require comparison.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- HEVMarkV, lunettes et silhouette reconnaissables. La référence licenciéeNECA influence encore les surfaces en maille, articulations et visage: ce rendu ne prouve pas une fidélité1:1 au modèleValve.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Produce ONE isolated full-body static game character study: Gordon Freeman, Half-Life 2 (2004), HEV Mark V, licensed NECA body with Valve primary identity. Use supplied actual model references for the precise identity and costume, preserving native visual style and original adult body proportions. Visible locks: adult male with short brown hair, short narrow goatee and black rectangular glasses; orange and dark grey HEV Mark V armour, yellow lambda emblem on orange chest plate, dark ribbed undersuit, orange thigh and shin plates, grey shoulder plates, black gloves and boots, red/brown crowbar. Neutral upright idle stance in three-quarter view facing RIGHT, both feet planted, knees relaxed, arms relaxed, any weapon safely lowered rather than aiming. Keep complete head-to-foot silhouette inside central 80 percent of canvas, with at least 8 percent truly empty transparent margin on all four sides including antialiased pixels. Transparent background, one figure only, no floor or ground shadow, no text, no environment, no split view, no sheet, no collectible toy base. Do not copy action pose from source. Do not shorten into a chibi. This is a single static pose, no animation."
]
```

## Edward Buck — Halo

Identité : `w07-repair-buck_odst`. Continuité : Edward Buck, Halo 3: ODST (2009), pre-Spartan ODST armour.

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-repair-buck_odst). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/characters/buck_odst/old.png](assets/bulk-wave-07/characters/buck_odst/old.png) — 1024 × 1024 — SHA-256 `b80a45bffa623c3e57890dae7531d318b1385f2cab630de5f684f3d52134848f`.

Proposition : [assets/bulk-wave-07/characters/buck_odst/candidate.png](assets/bulk-wave-07/characters/buck_odst/candidate.png) — 786 × 2001 — SHA-256 `67fb70e944d83a1f6bc6a1d8da9c11c341649e118248cb68795c9479c0fc9c5f`.

### Références et limites

- [assets/bulk-wave-07/characters/buck_odst/reference-1.png](assets/bulk-wave-07/characters/buck_odst/reference-1.png) : Official Halo3:ODST press-kit full-body Buck render, mirrored by Halopedia. Metadata cites files.bungie.org/odst_assets and original Halo3_ODST_Buck.jpg. Complete front, equipment and feet visible; rear not qualified.. SHA-256 `cef1ca6121f9f8b2f84549e023370631753e5f10d2d4a704753efbb4fb011e11`.
  Source déclarée : https://halo.wiki.gallery/images/8/8a/Halo3_ODST_Buck.png.

### Preuves et revue

- {"type": "visual-comparison", "sourcePath": "public/sprites/generated/combat-character-corrections-wave14-part-b/buck_odst.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "notes": "Old atlas loses the characteristic ODST visor shape, chest marking, strapped pouches and human-to-armour proportions. Compare to actual full-body official ODST press-kit render; do not introduce Halo5 GEN2 armour."}
- Old atlas loses the characteristic ODST visor shape, chest marking, strapped pouches and human-to-armour proportions. Compare to actual full-body official ODST press-kit render; do not introduce Halo5 GEN2 armour.
- No automatic 1:1 approval. Hidden rear geometry, small inscriptions and new pose require further review.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- CasqueODST, BUCK et UNSC visibles. Mains, proportions de l’armure et choix du fusil restent à confronter à la sourcepress-kit.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE isolated complete full-body static game character study of Edward Buck, Halo 3: ODST (2009), pre-Spartan ODST armour. Canonical model/costume locks: dark charcoal military ODST armour, enclosed rounded helmet with dark blue smoke visor, broad dark chest plate with BUCK marking, olive/grey scratched panels, human hands, pouches, thigh holster, heavy segmented shin armour and boots; MA5C assault rifle lowered. Use supplied sources exactly for the referenced edition and native visual style, proportions and materials. Neutral standing idle: both feet grounded, knees relaxed, three-quarter view with nose, chest, knees and toes directed toward RIGHT EDGE. Arms relaxed, equipment held down safely at side instead of aiming. Entire figure and weapon must fit inside the central 80 percent of canvas, with at least8percent empty true transparent margin on every side including all antialiased pixels. Transparent background, one figure only, no floor, no shadow plane, no scene, no text, no sheet, no extra model view, no chibi body shortening. Preserve asymmetrical armour on correct anatomical sides when changing pose. Source action poses must not override this neutral stance. Single static pose, not animation."
]
```

## Noble Six — Halo

Identité : `w07-repair-noble_six`. Continuité : Noble Six / Spartan-B312, Halo: Reach (2010), default grey Mark V[B] armour.

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-repair-noble_six). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/characters/noble_six/old.png](assets/bulk-wave-07/characters/noble_six/old.png) — 1024 × 1024 — SHA-256 `02ca3ae11adbe25e811033d24ccaf7455cc5d7e8342943404e0c8e97bee5b014`.

Proposition : [assets/bulk-wave-07/characters/noble_six/candidate.png](assets/bulk-wave-07/characters/noble_six/candidate.png) — 845 × 1862 — SHA-256 `1c939c60472dc32cb665c77991ef8227dc7984e039f1066444e8e07b943761a2`.

### Références et limites

- [assets/bulk-wave-07/characters/noble_six/reference-1.png](assets/bulk-wave-07/characters/noble_six/reference-1.png) : Default Halo:Reach full-body render listed by Halopedia as Bungie.net/HaloWaypoint source. Full helmet/body/feet visible. File lacks detailed source-info template; no certification of hidden geometry.. SHA-256 `32eb0f666f21192e31e5b86cc36b9a90f5ef2788d0e410c925b3c159fa593e02`.
  Source déclarée : https://halo.wiki.gallery/images/a/a4/HR_default_fullbody.png.

### Preuves et revue

- {"type": "visual-comparison", "sourcePath": "public/sprites/generated/combat-character-corrections-wave14-part-b/noble_six.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "notes": "Old atlas is recognizable default Six but heavily compressed, with helmet and shoulder contours simplified and visor reading as a narrow strip. Native full-body proportion and equipment detail study, not a claim that the old whole atlas is unusable."}
- Old atlas is recognizable default Six but heavily compressed, with helmet and shoulder contours simplified and visor reading as a narrow strip. Native full-body proportion and equipment detail study, not a claim that the old whole atlas is unusable.
- No automatic 1:1 approval. Hidden rear geometry, small inscriptions and new pose require further review.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- DefaultMarkVB et teinte graphite reconnaissables. Poches, assemblages de casque et géométrie MA37 à vérifier sur modèleReach; rendu plus réaliste à harmoniser.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE isolated complete full-body static game character study of Noble Six / Spartan-B312, Halo: Reach (2010), default grey Mark V[B] armour. Canonical model/costume locks: default grey graphite Mark V[B] full armour, compact angular helmet with gold/green visor, black undersuit, standard default shoulders, chest and waist pouches, grey thigh and shin plates, human armoured boots; MA37 assault rifle lowered. Use supplied sources exactly for the referenced edition and native visual style, proportions and materials. Neutral standing idle: both feet grounded, knees relaxed, three-quarter view with nose, chest, knees and toes directed toward RIGHT EDGE. Arms relaxed, equipment held down safely at side instead of aiming. Entire figure and weapon must fit inside the central 80 percent of canvas, with at least8percent empty true transparent margin on every side including all antialiased pixels. Transparent background, one figure only, no floor, no shadow plane, no scene, no text, no sheet, no extra model view, no chibi body shortening. Preserve asymmetrical armour on correct anatomical sides when changing pose. Source action poses must not override this neutral stance. Single static pose, not animation."
]
```

## Kelly-087 — Halo

Identité : `w07-repair-kelly_087`. Continuité : Kelly-087, Halo 5: Guardians (2015), GEN2 HERMES armour.

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-repair-kelly_087). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/characters/kelly_087/old.png](assets/bulk-wave-07/characters/kelly_087/old.png) — 1024 × 1024 — SHA-256 `4460c17243afa02120c2974dd5d778d1656d729f14c7926885e4682c6251091f`.

Proposition : [assets/bulk-wave-07/characters/kelly_087/candidate.png](assets/bulk-wave-07/characters/kelly_087/candidate.png) — 1024 × 1536 — SHA-256 `68cef3fd3be6bfad8110f394361cb36dfeab07a1e2de5ca127b4860835198754`.

### Références et limites

- [assets/bulk-wave-07/characters/kelly_087/reference-1.png](assets/bulk-wave-07/characters/kelly_087/reference-1.png) : Halopedia cutout screenshot of Kelly in Halo5 HERMES, complete body/feet. Current description identifies Halo5 but historical upload comment mistakenly says Infinite. Official Halo5 dossier and promotional artwork corroborate identity; source is a fan-made cutout of game material, not a studio render.. SHA-256 `3aff343d0c8c07a321426fc69edebe753e43ff47c26d348f51179859c7ac5b31`.
  Source déclarée : https://halo.wiki.gallery/images/2/27/H5G-Kelly-087_Render.png.
- [assets/bulk-wave-07/characters/kelly_087/reference-2.png](assets/bulk-wave-07/characters/kelly_087/reference-2.png) : Official Halo5 special-edition dossier scan: title Kelly-087, HERMES helmet, torso and arms; lower body not visible.. SHA-256 `37b4be317d15a806ec89c4ccab3fa7592a540212b7d4edd1b3bd23e9a89ce79b`.
  Source déclarée : https://halo.wiki.gallery/images/5/56/Halo5GuardiansDossierKelly.png.
- [assets/bulk-wave-07/characters/kelly_087/reference-3.jpg](assets/bulk-wave-07/characters/kelly_087/reference-3.jpg) : Halo5 Kelly promotional illustration: entire armoured body and footwear visible. Scene lighting darkens colours; exact line geometry supplied by screenshot, dossier corroborates edition.. SHA-256 `412da9ceb959c7e1fcaa31d35ff67b0030be68d1f8c391065c1f8e57ecf151a8`.
  Source déclarée : https://halo.wiki.gallery/images/5/54/Kelly_Halo_5_artwork.jpg.

### Preuves et revue

- {"type": "visual-comparison", "sourcePath": "public/sprites/generated/combat-character-corrections-wave14-part-b/kelly_087.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "notes": "Old atlas appears silver and small, simplifying the distinctive large HERMES visor, torso panels and fine yellow lines. Study actual Halo5 suit proportions with official dossier/promotion confirming identity."}
- Old atlas appears silver and small, simplifying the distinctive large HERMES visor, torso panels and fine yellow lines. Study actual Halo5 suit proportions with official dossier/promotion confirming identity.
- No automatic 1:1 approval. Hidden rear geometry, small inscriptions and new pose require further review.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- HERMES et grandes courbes de casque/visière conservées globalement; proportions, motifs jaunes et arme à comparer. Le screenshot fan-coupé est recoupé par dossier/promo officiels H5, métadonnées historiques contradictoires consignées.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE isolated complete full-body static game character study of Kelly-087, Halo 5: Guardians (2015), GEN2 HERMES armour. Canonical model/costume locks: blue-grey teal HERMES GEN2 armour with fine yellow lines, large rounded gold visor, prominent curved helmet cheek shell, tall raised backpack/shoulder profile, black undersuit, articulated thigh and shin plates, matching armoured boots, M45D shotgun safely lowered. Use supplied sources exactly for the referenced edition and native visual style, proportions and materials. Neutral standing idle: both feet grounded, knees relaxed, three-quarter view with nose, chest, knees and toes directed toward RIGHT EDGE. Arms relaxed, equipment held down safely at side instead of aiming. Entire figure and weapon must fit inside the central 80 percent of canvas, with at least8percent empty true transparent margin on every side including all antialiased pixels. Transparent background, one figure only, no floor, no shadow plane, no scene, no text, no sheet, no extra model view, no chibi body shortening. Preserve asymmetrical armour on correct anatomical sides when changing pose. Source action poses must not override this neutral stance. Single static pose, not animation."
]
```

## Linda-058 — Halo

Identité : `w07-repair-linda_058`. Continuité : Linda-058, Halo 5: Guardians (2015), GEN2 ARGUS armour.

Classement : `reviewed-mismatch`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=w07-repair-linda_058). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/characters/linda_058/old.png](assets/bulk-wave-07/characters/linda_058/old.png) — 1024 × 1024 — SHA-256 `7048450d315fc91c7991bf1a0d71876f33dd95a6637b47503b0f303be1493d66`.

### Références et limites

- [assets/bulk-wave-07/characters/linda_058/reference-1.png](assets/bulk-wave-07/characters/linda_058/reference-1.png) : Official Halo5 Guardians press-kit render mirrored by Halopedia; metadata cites archived HaloWaypoint URL and h5-guardians-render-linda-6617483e03c549249cde9e8a2e4254b2.png. Full ARGUS suit and rifle visible.. SHA-256 `8084e1aaf9200f77ea690ff45664671d7864fcb90d150c3d35a9ee64a05d30d5`.
  Source déclarée : https://halo.wiki.gallery/images/2/21/H5G-Render-Linda.png.

### Preuves et revue

- {"type": "visual-comparison", "sourcePath": "public/sprites/generated/combat-character-corrections-wave14-part-b/linda_058.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "notes": "Old atlas is olive green with tiny generic helmet and loses the ARGUS multi-sensor silhouette, long rifle geometry and brown/grey panel distinction. Compare to exact official Halo5 press-kit full-body render."}
- Old atlas is olive green with tiny generic helmet and loses the ARGUS multi-sensor silhouette, long rifle geometry and brown/grey panel distinction. Compare to exact official Halo5 press-kit full-body render.
- No automatic 1:1 approval. Hidden rear geometry, small inscriptions and new pose require further review.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 2ddc1ea4-6454-4653-b6a0-053fb020509f.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE isolated complete full-body static game character study of Linda-058, Halo 5: Guardians (2015), GEN2 ARGUS armour. Canonical model/costume locks: charcoal brown/grey GEN2 ARGUS armour, distinctive boxy sniper helmet with multiple small gold optical lenses and raised side sensor block, compact backpack, brown chest armour, dark undersuit, segmented knee and shin armour, SRS99-S5 AM sniper rifle safely lowered with full barrel visible. Use supplied sources exactly for the referenced edition and native visual style, proportions and materials. Neutral standing idle: both feet grounded, knees relaxed, three-quarter view with nose, chest, knees and toes directed toward RIGHT EDGE. Arms relaxed, equipment held down safely at side instead of aiming. Entire figure and weapon must fit inside the central 80 percent of canvas, with at least8percent empty true transparent margin on every side including all antialiased pixels. Transparent background, one figure only, no floor, no shadow plane, no scene, no text, no sheet, no extra model view, no chibi body shortening. Preserve asymmetrical armour on correct anatomical sides when changing pose. Source action poses must not override this neutral stance. Single static pose, not animation."
]
```

## The Arbiter — Halo

Identité : `w07-repair-arbiter`. Continuité : Thel Vadamee as the Arbiter, ORIGINAL Halo 2 (2004), not Anniversary or Halo3/5.

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-repair-arbiter). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/characters/arbiter/old.png](assets/bulk-wave-07/characters/arbiter/old.png) — 1254 × 1254 — SHA-256 `b23c0cf06c01964e88b829467f346e7c9186112f046e550e27466ce967e3175b`.

Proposition : [assets/bulk-wave-07/characters/arbiter/candidate.png](assets/bulk-wave-07/characters/arbiter/candidate.png) — 1024 × 1536 — SHA-256 `1317e81126cc652928edc75ffa3d7203c98b1ec3675315617719d1ff430a27a5`.

### Références et limites

- [assets/bulk-wave-07/characters/arbiter/reference-1.png](assets/bulk-wave-07/characters/arbiter/reference-1.png) : Original Halo2 game model screenshot cutout, categorized by Halopedia as Halo2 character screenshot; explicit article caption Thel in Halo2 with energy sword. Full digitigrade body and feet visible. No detailed file-info source metadata; hidden rear geometry not qualified.. SHA-256 `c1846db51467aa2793e6a96a3826a8e3eb0d657499a4875f1796a1705a78b57e`.
  Source déclarée : https://halo.wiki.gallery/images/9/9c/H2-ArbiterThelVadamSword.png.

### Preuves et revue

- {"type": "visual-comparison", "sourcePath": "DLC/Halo/assets/sprites/generated/heroes/halo/arbiter-complete/arbiter-universal.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "notes": "Old atlas is broadly an Arbiter silhouette; H2-specific engraving, elongated helmet, digitigrade foot geometry and mandibles require focused comparison. Original Halo2 model source now resolves previous era ambiguity; do not borrow H2A high-detail redesign or Halo5 gold armour."}
- Old atlas is broadly an Arbiter silhouette; H2-specific engraving, elongated helmet, digitigrade foot geometry and mandibles require focused comparison. Original Halo2 model source now resolves previous era ambiguity; do not borrow H2A high-detail redesign or Halo5 gold armour.
- No automatic 1:1 approval. Hidden rear geometry, small inscriptions and new pose require further review.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Silhouette Sangheili/splitfeet et gravures présentes; visage, proportions de casque, niveau de détail plus réaliste et géométrie d’épée restent interprétés. Pas un modèlecanonique approuvé.
- Ancien atlas à cellules fractionnaires : aperçu virtuel suivant le contrat déclaré, sans certification d’extraction ni d’animation.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE isolated complete full-body static game character study of Thel Vadamee as the Arbiter, ORIGINAL Halo 2 (2004), not Anniversary or Halo3/5. Canonical model/costume locks: tall Sangheili alien with four mandibles, original Halo2 silver engraved Arbiter ceremonial armour, tall curved helmet and nose bridge, engraved shoulders and breastplate, dark blue-grey underlayers, digitigrade alien legs and split hooved feet, two-pronged pale blue energy sword safely lowered. Use supplied sources exactly for the referenced edition and native visual style, proportions and materials. Neutral standing idle: both feet grounded, knees relaxed, three-quarter view with nose, chest, knees and toes directed toward RIGHT EDGE. Arms relaxed, equipment held down safely at side instead of aiming. Entire figure and weapon must fit inside the central 80 percent of canvas, with at least8percent empty true transparent margin on every side including all antialiased pixels. Transparent background, one figure only, no floor, no shadow plane, no scene, no text, no sheet, no extra model view, no chibi body shortening. Preserve asymmetrical armour on correct anatomical sides when changing pose. Source action poses must not override this neutral stance. Single static pose, not animation."
]
```

## Sgt. Avery Johnson — Halo

Identité : `w07-repair-johnson`. Continuité : Avery Johnson, Halo3-era UNSC Marine BDU; Halo3 face with Halo3:ODST Firefight body support explicitly scoped.

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-repair-johnson). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/characters/johnson/old.png](assets/bulk-wave-07/characters/johnson/old.png) — 1254 × 1254 — SHA-256 `c77c5d0347e339417980b65fa6b5bcd77a0380b5a7c9443fa516d50020377c7e`.

Proposition : [assets/bulk-wave-07/characters/johnson/candidate.png](assets/bulk-wave-07/characters/johnson/candidate.png) — 985 × 1597 — SHA-256 `c0d8f8fe6da8cc8d2b0d5d7ceb6ff39de376d828d19665b7917dee4736baa72e`.

### Références et limites

- [assets/bulk-wave-07/characters/johnson/reference-1.png](assets/bulk-wave-07/characters/johnson/reference-1.png) : Full-body Halo3:ODST Firefight Johnson model cutout, article caption explicitly names edition. Same Halo3-era BDU family; this source does not prove every Halo3 costume panel is identical.. SHA-256 `ef09dd75b15846c2c183aaf0504bdfaa679fa2b16273a277be981fde43b8176c`.
  Source déclarée : https://halo.wiki.gallery/images/c/c4/Halo3_ODST_Sgt._Johnson.png.
- [assets/bulk-wave-07/characters/johnson/reference-2.png](assets/bulk-wave-07/characters/johnson/reference-2.png) : Actual Halo3 Johnson screenshot cut by uploader G35cpe; face, cap and upper BDU visible only. Do not treat as complete lower-body proof.. SHA-256 `1a9bf40a035485abe4c422cd1171658f9b4f4831bee25812637ab36932fb8e12`.
  Source déclarée : https://halo.wiki.gallery/images/6/60/Sgt_Avery_Junior_Johnson.png.

### Preuves et revue

- {"type": "continuity-variant-comparison", "sourcePath": "DLC/Halo/assets/sprites/generated/heroes/halo/avery-johnson-complete/avery-johnson-universal.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "notes": "Existing atlas has the broad green Marine identity; cap, moustache, grey camouflage, buckle placement and natural proportions need higher-resolution comparison. Full-body source is the Halo3:ODST Firefight variant and face support is Halo3; this variant study does not declare every Halo3-era uniform incorrect."}
- Existing atlas has the broad green Marine identity; cap, moustache, grey camouflage, buckle placement and natural proportions need higher-resolution comparison. Full-body source is the Halo3:ODST Firefight variant and face support is Halo3; this variant study does not declare every Halo3-era uniform incorrect.
- No automatic 1:1 approval. Hidden rear geometry, small inscriptions and new pose require further review.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Variante Halo3-era explicitement scindée: visageHalo3 et corpsFirefightHalo3ODST. Aucun certificat de panneauxBDU identiques entre éditions; pas une invalidation globale de l’ancien uniforme.
- Ancien atlas à cellules fractionnaires : aperçu virtuel suivant le contrat déclaré, sans certification d’extraction ni d’animation.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE isolated complete full-body static game character study of Avery Johnson, Halo3-era UNSC Marine BDU; Halo3 face with Halo3:ODST Firefight body support explicitly scoped. Canonical model/costume locks: adult Black man with short moustache and green military cap, olive green Marine BDU chest and shoulder armour with grey metal buckles, grey camouflage sleeves and trousers, black gloves, olive pouches and heavy knee/shin armour with black boots; rifle safely lowered. Use supplied sources exactly for the referenced edition and native visual style, proportions and materials. Neutral standing idle: both feet grounded, knees relaxed, three-quarter view with nose, chest, knees and toes directed toward RIGHT EDGE. Arms relaxed, equipment held down safely at side instead of aiming. Entire figure and weapon must fit inside the central 80 percent of canvas, with at least8percent empty true transparent margin on every side including all antialiased pixels. Transparent background, one figure only, no floor, no shadow plane, no scene, no text, no sheet, no extra model view, no chibi body shortening. Preserve asymmetrical armour on correct anatomical sides when changing pose. Source action poses must not override this neutral stance. Single static pose, not animation."
]
```

## Aurelia Marcellina — Imperium Aeternum

Identité : `w07-repair-aurelia_marcellina`. Continuité : Aurelia Marcellina, Imperium Aeternum, current V2 internal canon.

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-repair-aurelia_marcellina). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/characters/aurelia_marcellina/old.png](assets/bulk-wave-07/characters/aurelia_marcellina/old.png) — 1024 × 1024 — SHA-256 `9bffee414117793ff228671d542300266c68e9fe9321f537b718bbe6084c37e2`.

Proposition : [assets/bulk-wave-07/characters/aurelia_marcellina/candidate.png](assets/bulk-wave-07/characters/aurelia_marcellina/candidate.png) — 1086 × 1448 — SHA-256 `920b38ff36bbdfe9bdb62b3e1e46270caed7280571c5bcbb368757c2fa659ac6`.

### Références et limites

- [assets/bulk-wave-07/characters/aurelia_marcellina/reference-1.png](assets/bulk-wave-07/characters/aurelia_marcellina/reference-1.png) : INTERNAL_PROJECT_CANON: existing current V2 original-project individual portrait, generated and adopted as internal design authority. This is not a third-party official source or independent fidelity validation.. SHA-256 `49ecbbb631fc3b3e12a093f2d744b1bab88aa7369525779bd9b68a5cff328824`.

### Preuves et revue

- {"type": "internal-canon-detail-study", "sourcePath": "public/sprites/generated/heroes/imperium-aeternum/aurelia-marcellina-v2-fidelity-wave7-2026-10-23.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "notes": "The old atlas broadly matches the adopted V2 internal portrait, with smaller face, trim, mechanical parts and cloth details simplified for sprite scale. This is a bounded high-resolution neutral-pose/detail study, not proof the existing design is globally wrong. Internal project canon is the authority, not an external official source."}
- The old atlas broadly matches the adopted V2 internal portrait, with smaller face, trim, mechanical parts and cloth details simplified for sprite scale. This is a bounded high-resolution neutral-pose/detail study, not proof the existing design is globally wrong. Internal project canon is the authority, not an external official source.
- No automatic 1:1 approval, animation claim or runtime integration.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Native output and white/dark composites at72px and220px viewed. General identity readable, but fine costume construction, face, asymmetry and exact source proportions are still interpreted; no automatic replacement.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE isolated complete full-body static game character study of Aurelia Marcellina, Imperium Aeternum, current V2 internal canon. The supplied image is the project adopted canonical original design: follow that exact character and costume, not the surrounding scene. Visible costume/anatomy locks: adult olive-skinned woman, brown hair partly under cream veil and gold headpiece, ivory flowing layered robe with narrow red trim, red sash crossing torso and layered red/gold embroidered front cloth, ornate gold waist belt, golden jewellery and bracers, strapped sandals, tall golden spear/staff with triangular tip and red ribbons, shallow bronze bowl with small ritual flame. Requested pose: standing at rest holding staff vertically and bowl level at waist; no sweeping battle stance. Three-quarter view toward RIGHT: head, chest, knees and toes directed toward right edge. Preserve native reference pixel-art illustration style, adult proportions, facial identity, anatomical asymmetry and material colours; do not make a chibi. Keep every body part, hair, cloth, staff and other personal equipment inside central80percent of canvas with at least8percent empty true transparent margin on all four sides including antialiased pixels. One character only; real transparent background; no scene, architecture, floor, cast-shadow plane, unrelated people, extra props, caption, sheet or second view. Do not copy source action stance. This is a single static pose, not animation. Hidden details remain for design review rather than invented ornate additions."
]
```

## Cassian Varro — Imperium Aeternum

Identité : `w07-repair-cassian_varro`. Continuité : Cassian Varro, Imperium Aeternum, current V2 internal canon.

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-repair-cassian_varro). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/characters/cassian_varro/old.png](assets/bulk-wave-07/characters/cassian_varro/old.png) — 1024 × 1024 — SHA-256 `5858aad64c601f2514af05ab5c6b931b9d0bf1ba33897f976bc13c2db92a9d5a`.

Proposition : [assets/bulk-wave-07/characters/cassian_varro/candidate.png](assets/bulk-wave-07/characters/cassian_varro/candidate.png) — 1086 × 1448 — SHA-256 `c7e14a06be46bfc893298b0f748300c19ad81928d87b5b1fe2cd517eaf005c49`.

### Références et limites

- [assets/bulk-wave-07/characters/cassian_varro/reference-1.png](assets/bulk-wave-07/characters/cassian_varro/reference-1.png) : INTERNAL_PROJECT_CANON: existing current V2 original-project individual portrait, generated and adopted as internal design authority. This is not a third-party official source or independent fidelity validation.. SHA-256 `b8462b7fe0f131445ffb6fe1bb18d8f2302f06840dbe47969ecfd0a9ea45dbca`.

### Preuves et revue

- {"type": "internal-canon-detail-study", "sourcePath": "public/sprites/generated/heroes/imperium-aeternum/cassian-varro-v2-fidelity-wave11-2026-10-26.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "notes": "The old atlas broadly matches the adopted V2 internal portrait, with smaller face, trim, mechanical parts and cloth details simplified for sprite scale. This is a bounded high-resolution neutral-pose/detail study, not proof the existing design is globally wrong. Internal project canon is the authority, not an external official source."}
- The old atlas broadly matches the adopted V2 internal portrait, with smaller face, trim, mechanical parts and cloth details simplified for sprite scale. This is a bounded high-resolution neutral-pose/detail study, not proof the existing design is globally wrong. Internal project canon is the authority, not an external official source.
- No automatic 1:1 approval, animation claim or runtime integration.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Native output and white/dark composites at72px and220px viewed. General identity readable, but fine costume construction, face, asymmetry and exact source proportions are still interpreted; no automatic replacement.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE isolated complete full-body static game character study of Cassian Varro, Imperium Aeternum, current V2 internal canon. The supplied image is the project adopted canonical original design: follow that exact character and costume, not the surrounding scene. Visible costume/anatomy locks: adult tan man with short black hair and stubble, worn dark segmented Roman armour, red scarf and ragged red cape, brown/gold waist belt with round buckle, leather segmented skirt, black and bronze greaves, strapped sandals, red worn curved rectangular shield with gold rim and round boss, short steel sword. Requested pose: neutral standing at rest, shield supported by side and sword safely lowered, no wide fighting lunge. Three-quarter view toward RIGHT: head, chest, knees and toes directed toward right edge. Preserve native reference pixel-art illustration style, adult proportions, facial identity, anatomical asymmetry and material colours; do not make a chibi. Keep every body part, hair, cloth, staff and other personal equipment inside central80percent of canvas with at least8percent empty true transparent margin on all four sides including antialiased pixels. One character only; real transparent background; no scene, architecture, floor, cast-shadow plane, unrelated people, extra props, caption, sheet or second view. Do not copy source action stance. This is a single static pose, not animation. Hidden details remain for design review rather than invented ornate additions."
]
```

## Numa Corvinus — Imperium Aeternum

Identité : `w07-repair-numa_corvinus`. Continuité : Numa Corvinus, Imperium Aeternum, current V2 internal canon.

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-repair-numa_corvinus). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/characters/numa_corvinus/old.png](assets/bulk-wave-07/characters/numa_corvinus/old.png) — 1024 × 1024 — SHA-256 `2407b7c1229d1511b08ad80abaddcc0a5936a2650b7d907b2013b825797ce2cb`.

Proposition : [assets/bulk-wave-07/characters/numa_corvinus/candidate.png](assets/bulk-wave-07/characters/numa_corvinus/candidate.png) — 1086 × 1448 — SHA-256 `552810c0f7fb1e10886c71df4df75dcd596df9eee1d45e33a2e6d5e8ebc252e5`.

### Références et limites

- [assets/bulk-wave-07/characters/numa_corvinus/reference-1.png](assets/bulk-wave-07/characters/numa_corvinus/reference-1.png) : INTERNAL_PROJECT_CANON: existing current V2 original-project individual portrait, generated and adopted as internal design authority. This is not a third-party official source or independent fidelity validation.. SHA-256 `2da35bbde58602e0e81f878e2b75d2e0d4516696c6ae6357c5506aa06ac08b2b`.

### Preuves et revue

- {"type": "internal-canon-detail-study", "sourcePath": "public/sprites/generated/heroes/imperium-aeternum/numa-corvinus-v2-fidelity-wave11-2026-10-26.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "notes": "The old atlas broadly matches the adopted V2 internal portrait, with smaller face, trim, mechanical parts and cloth details simplified for sprite scale. This is a bounded high-resolution neutral-pose/detail study, not proof the existing design is globally wrong. Internal project canon is the authority, not an external official source."}
- The old atlas broadly matches the adopted V2 internal portrait, with smaller face, trim, mechanical parts and cloth details simplified for sprite scale. This is a bounded high-resolution neutral-pose/detail study, not proof the existing design is globally wrong. Internal project canon is the authority, not an external official source.
- No automatic 1:1 approval, animation claim or runtime integration.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Native output and white/dark composites at72px and220px viewed. General identity readable, but fine costume construction, face, asymmetry and exact source proportions are still interpreted; no automatic replacement.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE isolated complete full-body static game character study of Numa Corvinus, Imperium Aeternum, current V2 internal canon. The supplied image is the project adopted canonical original design: follow that exact character and costume, not the surrounding scene. Visible costume/anatomy locks: adult olive-skinned man with short dark curly hair, deep navy blue layered robes with ornate gold borders and chains, grey inner tunic, gold waist pieces and bracelets, strapped sandals, tall staff with golden armillary circular head and tiny balance pans, black raven perched at shoulder. Requested pose: neutral upright standing, staff vertical, free hand relaxed; retain small perched raven as costume companion only, no flying flock. Three-quarter view toward RIGHT: head, chest, knees and toes directed toward right edge. Preserve native reference pixel-art illustration style, adult proportions, facial identity, anatomical asymmetry and material colours; do not make a chibi. Keep every body part, hair, cloth, staff and other personal equipment inside central80percent of canvas with at least8percent empty true transparent margin on all four sides including antialiased pixels. One character only; real transparent background; no scene, architecture, floor, cast-shadow plane, unrelated people, extra props, caption, sheet or second view. Do not copy source action stance. This is a single static pose, not animation. Hidden details remain for design review rather than invented ornate additions."
]
```

## Frère Ors — Meridian Clockwork

Identité : `w07-repair-brother_ors`. Continuité : Brother Ors, Meridian Clockwork, current V2 internal canon.

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-repair-brother_ors). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/characters/brother_ors/old.png](assets/bulk-wave-07/characters/brother_ors/old.png) — 1024 × 1024 — SHA-256 `5312a93e8dd7b9af3fe7f40581d70d99dc504bb55d581715411ef0cc0dd3a0dd`.

Proposition : [assets/bulk-wave-07/characters/brother_ors/candidate.png](assets/bulk-wave-07/characters/brother_ors/candidate.png) — 1086 × 1448 — SHA-256 `8dd697fa793a6c981ac9bb89f27a8a5092f69d15b1aa45cac2027b612f2241c5`.

### Références et limites

- [assets/bulk-wave-07/characters/brother_ors/reference-1.png](assets/bulk-wave-07/characters/brother_ors/reference-1.png) : INTERNAL_PROJECT_CANON: existing current V2 original-project individual portrait, generated and adopted as internal design authority. This is not a third-party official source or independent fidelity validation.. SHA-256 `4004d0b99b8907ceeee426408fa721b135634e5ca0e513c2ee0f73c9a7027535`.

### Preuves et revue

- {"type": "internal-canon-detail-study", "sourcePath": "public/sprites/generated/heroes/meridian-clockwork/brother-ors-v2-fidelity-wave11-2026-10-26.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "notes": "The old atlas broadly matches the adopted V2 internal portrait, with smaller face, trim, mechanical parts and cloth details simplified for sprite scale. This is a bounded high-resolution neutral-pose/detail study, not proof the existing design is globally wrong. Internal project canon is the authority, not an external official source."}
- The old atlas broadly matches the adopted V2 internal portrait, with smaller face, trim, mechanical parts and cloth details simplified for sprite scale. This is a bounded high-resolution neutral-pose/detail study, not proof the existing design is globally wrong. Internal project canon is the authority, not an external official source.
- No automatic 1:1 approval, animation claim or runtime integration.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Native output and white/dark composites at72px and220px viewed. General identity readable, but fine costume construction, face, asymmetry and exact source proportions are still interpreted; no automatic replacement.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE isolated complete full-body static game character study of Brother Ors, Meridian Clockwork, current V2 internal canon. The supplied image is the project adopted canonical original design: follow that exact character and costume, not the surrounding scene. Visible costume/anatomy locks: stocky adult man with bald shaved head, small dark stubble and brass clockwork implants at temple and ear, dark brown and burnt orange long cloak, tan long inner robe, many ornate bronze clock and gear ornaments and chains at collar and belt, large ornate bronze clock medallion at collar and broad leather utility belt, dark heavy boots, long two-handed bronze clockwork hammer with mechanical round head and blue details. Requested pose: standing at rest, hammer held safely lowered and fully inside frame, not swinging. Three-quarter view toward RIGHT: head, chest, knees and toes directed toward right edge. Preserve native reference pixel-art illustration style, adult proportions, facial identity, anatomical asymmetry and material colours; do not make a chibi. Keep every body part, hair, cloth, staff and other personal equipment inside central80percent of canvas with at least8percent empty true transparent margin on all four sides including antialiased pixels. One character only; real transparent background; no scene, architecture, floor, cast-shadow plane, unrelated people, extra props, caption, sheet or second view. Do not copy source action stance. This is a single static pose, not animation. Hidden details remain for design review rather than invented ornate additions."
]
```

## Lio Ferrante — Meridian Clockwork

Identité : `w07-repair-lio_ferrante`. Continuité : Lio Ferrante, Meridian Clockwork, current V2 internal canon.

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-repair-lio_ferrante). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/characters/lio_ferrante/old.png](assets/bulk-wave-07/characters/lio_ferrante/old.png) — 1024 × 1024 — SHA-256 `6c705005fc1623528201559c715c0c2d68360a5f0587d2d6d685a9a6f2c8897d`.

Proposition : [assets/bulk-wave-07/characters/lio_ferrante/candidate.png](assets/bulk-wave-07/characters/lio_ferrante/candidate.png) — 1086 × 1448 — SHA-256 `930d45f5aee9cea2a1c36437fc2b4aa5bcf5bb6a17feb14ed976f3658ba07150`.

### Références et limites

- [assets/bulk-wave-07/characters/lio_ferrante/reference-1.png](assets/bulk-wave-07/characters/lio_ferrante/reference-1.png) : INTERNAL_PROJECT_CANON: existing current V2 original-project individual portrait, generated and adopted as internal design authority. This is not a third-party official source or independent fidelity validation.. SHA-256 `33e29a8860faf61ab08a169399acdd005c4e94b10e8a6f2c940088505efcc302`.

### Preuves et revue

- {"type": "internal-canon-detail-study", "sourcePath": "public/sprites/generated/heroes/meridian-clockwork/lio-ferrante-v2-fidelity-wave8-2026-10-24.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "notes": "The old atlas broadly matches the adopted V2 internal portrait, with smaller face, trim, mechanical parts and cloth details simplified for sprite scale. This is a bounded high-resolution neutral-pose/detail study, not proof the existing design is globally wrong. Internal project canon is the authority, not an external official source."}
- The old atlas broadly matches the adopted V2 internal portrait, with smaller face, trim, mechanical parts and cloth details simplified for sprite scale. This is a bounded high-resolution neutral-pose/detail study, not proof the existing design is globally wrong. Internal project canon is the authority, not an external official source.
- No automatic 1:1 approval, animation claim or runtime integration.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Native output and white/dark composites at72px and220px viewed. General identity readable, but fine costume construction, face, asymmetry and exact source proportions are still interpreted; no automatic replacement.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE isolated complete full-body static game character study of Lio Ferrante, Meridian Clockwork, current V2 internal canon. The supplied image is the project adopted canonical original design: follow that exact character and costume, not the surrounding scene. Visible costume/anatomy locks: young adult man with tousled black hair, blue scarf, brown leather mechanic coat with blue lining, cream sleeves, dark fitted trousers with blue patches, brass belts and pouches, brass mechanical right knee brace and shin greave, dark leather left leg padding, heavy brown boots, brass mechanical backpack, large brass handheld clockwork emitter with cyan glowing core, small hovering blue brass cog disc near free hand. Requested pose: neutral upright idle, both feet planted, handheld emitter lowered; retain only small clockwork disc as identifiable personal equipment without scene particles. Three-quarter view toward RIGHT: head, chest, knees and toes directed toward right edge. Preserve native reference pixel-art illustration style, adult proportions, facial identity, anatomical asymmetry and material colours; do not make a chibi. Keep every body part, hair, cloth, staff and other personal equipment inside central80percent of canvas with at least8percent empty true transparent margin on all four sides including antialiased pixels. One character only; real transparent background; no scene, architecture, floor, cast-shadow plane, unrelated people, extra props, caption, sheet or second view. Do not copy source action stance. This is a single static pose, not animation. Hidden details remain for design review rather than invented ornate additions."
]
```

## Melantho l’Inachevée — Aegea: War of the Moirai

Identité : `w07-repair-melantho_seer`. Continuité : Melantho the Seer, Aegea: War of the Moirai, current V2 internal canon.

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-repair-melantho_seer). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/characters/melantho_seer/old.png](assets/bulk-wave-07/characters/melantho_seer/old.png) — 1024 × 1024 — SHA-256 `14d33a31c3b9216ca0bc5e798ff7d2d3b60fa8d60e7e309fe50be39cf3b3ded0`.

Proposition : [assets/bulk-wave-07/characters/melantho_seer/candidate.png](assets/bulk-wave-07/characters/melantho_seer/candidate.png) — 1086 × 1448 — SHA-256 `de7e7319e3adf8a4a494ff867aa085c705782e450944b189fb5559e5a09670c4`.

### Références et limites

- [assets/bulk-wave-07/characters/melantho_seer/reference-1.png](assets/bulk-wave-07/characters/melantho_seer/reference-1.png) : INTERNAL_PROJECT_CANON: existing current V2 original-project individual portrait, generated and adopted as internal design authority. This is not a third-party official source or independent fidelity validation.. SHA-256 `b326cf0f9f774fc0de73f4679ad108d4d48e3f67f739f2fafed095fd61213e3d`.

### Preuves et revue

- {"type": "internal-canon-detail-study", "sourcePath": "public/sprites/generated/heroes/aegea-war-of-the-moirai/melantho-seer-v2-fidelity-wave11-2026-10-26.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "notes": "The old atlas broadly matches the adopted V2 internal portrait, with smaller face, trim, mechanical parts and cloth details simplified for sprite scale. This is a bounded high-resolution neutral-pose/detail study, not proof the existing design is globally wrong. Internal project canon is the authority, not an external official source."}
- The old atlas broadly matches the adopted V2 internal portrait, with smaller face, trim, mechanical parts and cloth details simplified for sprite scale. This is a bounded high-resolution neutral-pose/detail study, not proof the existing design is globally wrong. Internal project canon is the authority, not an external official source.
- No automatic 1:1 approval, animation claim or runtime integration.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Native output and white/dark composites at72px and220px viewed. General identity readable, but fine costume construction, face, asymmetry and exact source proportions are still interpreted; no automatic replacement.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE isolated complete full-body static game character study of Melantho the Seer, Aegea: War of the Moirai, current V2 internal canon. The supplied image is the project adopted canonical original design: follow that exact character and costume, not the surrounding scene. Visible costume/anatomy locks: adult dark-haired Greek seer woman, purple and cream layered robes with gold borders, gold belts and arm jewellery, purple fabric and long skirt, gold and purple ornate circular staff head with central violet gem, sandals. Requested pose: neutral upright standing holding staff vertical, free hand lowered; no spellcasting lunge. Three-quarter view toward RIGHT: head, chest, knees and toes directed toward right edge. Preserve native reference pixel-art illustration style, adult proportions, facial identity, anatomical asymmetry and material colours; do not make a chibi. Keep every body part, hair, cloth, staff and other personal equipment inside central80percent of canvas with at least8percent empty true transparent margin on all four sides including antialiased pixels. One character only; real transparent background; no scene, architecture, floor, cast-shadow plane, unrelated people, extra props, caption, sheet or second view. Do not copy source action stance. This is a single static pose, not animation. Hidden details remain for design review rather than invented ornate additions."
]
```

## Thaleia de Naxos — Aegea: War of the Moirai

Identité : `w07-repair-thaleia_naxos`. Continuité : Thaleia of Naxos, Aegea: War of the Moirai, current V2 internal canon.

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-repair-thaleia_naxos). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/characters/thaleia_naxos/old.png](assets/bulk-wave-07/characters/thaleia_naxos/old.png) — 1024 × 1024 — SHA-256 `25a6eec61cc68b28a61e1e0a198e28e2274e5d88c42ce743ec1852b028fcdd10`.

Proposition : [assets/bulk-wave-07/characters/thaleia_naxos/candidate.png](assets/bulk-wave-07/characters/thaleia_naxos/candidate.png) — 1086 × 1448 — SHA-256 `c4e581c08cca8fd5b00d44a40039e0bfa235da16cf8599c93c5fb3e35274a106`.

### Références et limites

- [assets/bulk-wave-07/characters/thaleia_naxos/reference-1.png](assets/bulk-wave-07/characters/thaleia_naxos/reference-1.png) : INTERNAL_PROJECT_CANON: existing current V2 original-project individual portrait, generated and adopted as internal design authority. This is not a third-party official source or independent fidelity validation.. SHA-256 `21bdfe0dec7e3ecae26e36c3efa4390d21ec9ec8832ef5e0a448f6bd0ec218c7`.

### Preuves et revue

- {"type": "internal-canon-detail-study", "sourcePath": "public/sprites/generated/heroes/aegea-war-of-the-moirai/thaleia-naxos-v2-fidelity-wave10-2026-10-25.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "notes": "The old atlas broadly matches the adopted V2 internal portrait, with smaller face, trim, mechanical parts and cloth details simplified for sprite scale. This is a bounded high-resolution neutral-pose/detail study, not proof the existing design is globally wrong. Internal project canon is the authority, not an external official source."}
- The old atlas broadly matches the adopted V2 internal portrait, with smaller face, trim, mechanical parts and cloth details simplified for sprite scale. This is a bounded high-resolution neutral-pose/detail study, not proof the existing design is globally wrong. Internal project canon is the authority, not an external official source.
- No automatic 1:1 approval, animation claim or runtime integration.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Native output and white/dark composites at72px and220px viewed. General identity readable, but fine costume construction, face, asymmetry and exact source proportions are still interpreted; no automatic replacement.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE isolated complete full-body static game character study of Thaleia of Naxos, Aegea: War of the Moirai, current V2 internal canon. The supplied image is the project adopted canonical original design: follow that exact character and costume, not the surrounding scene. Visible costume/anatomy locks: adult athletic tan woman with dark tied-back hair, blue and gold fitted Greek layered bodice with bronze shoulder accents, cream scarf across shoulders, cream and blue layered split waist cloth with gold borders, bronze leg guards and strapped sandals, straight steel sword, fine violet threads held loosely in free hand; no shield. Requested pose: neutral standing at rest, weapon safely lowered rather than lunging; preserve exact source equipment instead of inventing new armour. Three-quarter view toward RIGHT: head, chest, knees and toes directed toward right edge. Preserve native reference pixel-art illustration style, adult proportions, facial identity, anatomical asymmetry and material colours; do not make a chibi. Keep every body part, hair, cloth, staff and other personal equipment inside central80percent of canvas with at least8percent empty true transparent margin on all four sides including antialiased pixels. One character only; real transparent background; no scene, architecture, floor, cast-shadow plane, unrelated people, extra props, caption, sheet or second view. Do not copy source action stance. This is a single static pose, not animation. Hidden details remain for design review rather than invented ornate additions."
]
```

## Doros Main-de-Bronze — Aegea: War of the Moirai

Identité : `w07-repair-doros_bronzehand`. Continuité : Doros Bronzehand, Aegea: War of the Moirai, current V2 internal canon.

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-repair-doros_bronzehand). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/characters/doros_bronzehand/old.png](assets/bulk-wave-07/characters/doros_bronzehand/old.png) — 1024 × 1024 — SHA-256 `a57ebc830f31c86571eafe2bfcb6f903aaec894bdc09a71325cacd7fbddb250c`.

Proposition : [assets/bulk-wave-07/characters/doros_bronzehand/candidate.png](assets/bulk-wave-07/characters/doros_bronzehand/candidate.png) — 1086 × 1448 — SHA-256 `6078c1545b085f2affd9d6e923fbde0819d4c10d382a969f20652ebb4af3bf8e`.

### Références et limites

- [assets/bulk-wave-07/characters/doros_bronzehand/reference-1.png](assets/bulk-wave-07/characters/doros_bronzehand/reference-1.png) : INTERNAL_PROJECT_CANON: existing current V2 original-project individual portrait, generated and adopted as internal design authority. This is not a third-party official source or independent fidelity validation.. SHA-256 `bc1cf65bbfc06f9a1fc128924b531061083a688c6c2c4c682629782ff6fd8b30`.

### Preuves et revue

- {"type": "internal-canon-detail-study", "sourcePath": "public/sprites/generated/heroes/aegea-war-of-the-moirai/doros-bronzehand-v2-fidelity-wave9-2026-10-25.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "notes": "The old atlas broadly matches the adopted V2 internal portrait, with smaller face, trim, mechanical parts and cloth details simplified for sprite scale. This is a bounded high-resolution neutral-pose/detail study, not proof the existing design is globally wrong. Internal project canon is the authority, not an external official source."}
- The old atlas broadly matches the adopted V2 internal portrait, with smaller face, trim, mechanical parts and cloth details simplified for sprite scale. This is a bounded high-resolution neutral-pose/detail study, not proof the existing design is globally wrong. Internal project canon is the authority, not an external official source.
- No automatic 1:1 approval, animation claim or runtime integration.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Native output and white/dark composites at72px and220px viewed. General identity readable, but fine costume construction, face, asymmetry and exact source proportions are still interpreted; no automatic replacement.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE isolated complete full-body static game character study of Doros Bronzehand, Aegea: War of the Moirai, current V2 internal canon. The supplied image is the project adopted canonical original design: follow that exact character and costume, not the surrounding scene. Visible costume/anatomy locks: adult muscular tan man with dark brown tied hair and full beard, sleeveless brown leather apron and turquoise shoulder cape, bronze circular cyan-centred belt piece, blue-green hanging waist cloth, ornate bronze forearm bracers over human hands, leather greaves and strapped sandals, large short-handled rectangular bronze smith hammer. Requested pose: neutral upright rest, hammer lowered alongside leg; no swing or flexing action; no separate bronze statue head or second figure. Three-quarter view toward RIGHT: head, chest, knees and toes directed toward right edge. Preserve native reference pixel-art illustration style, adult proportions, facial identity, anatomical asymmetry and material colours; do not make a chibi. Keep every body part, hair, cloth, staff and other personal equipment inside central80percent of canvas with at least8percent empty true transparent margin on all four sides including antialiased pixels. One character only; real transparent background; no scene, architecture, floor, cast-shadow plane, unrelated people, extra props, caption, sheet or second view. Do not copy source action stance. This is a single static pose, not animation. Hidden details remain for design review rather than invented ornate additions."
]
```

## Ixo-9 — Ilyr Concordat

Identité : `w07-repair-ixo_9`. Continuité : IXO-9, Ilyr Concordat, current V2 internal canon.

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-repair-ixo_9). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/characters/ixo_9/old.png](assets/bulk-wave-07/characters/ixo_9/old.png) — 1024 × 1024 — SHA-256 `4f7dcc061e83440edd5d8d79c79c713726cb2bced97e44378ec90a6d79fe66db`.

Proposition : [assets/bulk-wave-07/characters/ixo_9/candidate.png](assets/bulk-wave-07/characters/ixo_9/candidate.png) — 1086 × 1448 — SHA-256 `2c912cbad65dc1c4bcd2609ca44299d18098bff5672c7ac52cdcb7bd9088bfa5`.

### Références et limites

- [assets/bulk-wave-07/characters/ixo_9/reference-1.png](assets/bulk-wave-07/characters/ixo_9/reference-1.png) : INTERNAL_PROJECT_CANON: existing current V2 original-project individual portrait, generated and adopted as internal design authority. This is not a third-party official source or independent fidelity validation.. SHA-256 `b5edc20da450a13088888f66d9b356286e36d25c2cb6c182d8f924b99b8978be`.

### Preuves et revue

- {"type": "visual-comparison", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "sourcePath": "public/sprites/generated/heroes/ilyr-concordat/ixo-9.png", "notes": "Major identity discrepancy against adopted internal V2 portrait: old atlas has white humanoid plate armour and one blue visor, while V2 canon has dark thin clawed mechanical limbs, multiple spherical purple-eyed sensor heads and a ragged purple cloak. Old remains preserved. This is internal project design authority, not a third-party official source."}
- No automatic 1:1 approval, animation claim or runtime integration.
- Major old/new internal-canon identity discrepancy is visible. Detached drone swarm intentionally excluded from this single-figure pose and remains a separate prop requirement.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Ancien atlas blanc/bleu éloigné du portraitV2: proposition noire/violette à tête multi-capteurs à comparer. Les drones détachés de l’illustration restent desprops séparés non livrés par cette pose.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE isolated complete full-body static game character study of IXO-9, Ilyr Concordat, current V2 internal canon. The supplied image is the project adopted canonical original design: follow that exact character and costume, not the surrounding scene. Visible costume/anatomy locks: tall thin black-metal robotic hive entity, asymmetrical cluster of many dark metallic spherical sensor modules as its head, each with a small purple lit circular eye, exposed dark mechanical neck, layered purple scarf and long ragged purple cape with fine gold stitching, circular violet lights on chest and knees, very thin articulated mechanical arms and clawed hands, long dark articulated legs ending in clawed mechanical feet. Requested pose: neutral upright idle, long arms relaxed, both clawed robot feet planted; no white armour or blue visor; no gun; omit detached environment drones in this one-figure study. Three-quarter view toward RIGHT: head, chest, knees and toes directed toward right edge. Preserve native reference pixel-art illustration style, adult proportions, facial identity, anatomical asymmetry and material colours; do not make a chibi. Keep every body part, hair, cloth, staff and other personal equipment inside central80percent of canvas with at least8percent empty true transparent margin on all four sides including antialiased pixels. One character only; real transparent background; no scene, architecture, floor, cast-shadow plane, unrelated people, extra props, caption, sheet or second view. Do not copy source action stance. This is a single static pose, not animation. Hidden details remain for design review rather than invented ornate additions."
]
```

## Seyra Tal — Ilyr Concordat

Identité : `w07-repair-seyra_tal`. Continuité : Seyra Tal, Ilyr Concordat, current V2 internal canon.

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-repair-seyra_tal). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/characters/seyra_tal/old.png](assets/bulk-wave-07/characters/seyra_tal/old.png) — 1024 × 1024 — SHA-256 `7aacd129804187c238215cc440ad97560f70bf092b4ece3b752391a2c06e4e63`.

Proposition : [assets/bulk-wave-07/characters/seyra_tal/candidate.png](assets/bulk-wave-07/characters/seyra_tal/candidate.png) — 1086 × 1448 — SHA-256 `1f063b3bb355e7635de22d6b712cb7d365db96af6fc948bbb35bbc98ccafe7d4`.

### Références et limites

- [assets/bulk-wave-07/characters/seyra_tal/reference-1.png](assets/bulk-wave-07/characters/seyra_tal/reference-1.png) : INTERNAL_PROJECT_CANON: existing current V2 original-project individual portrait, generated and adopted as internal design authority. This is not a third-party official source or independent fidelity validation.. SHA-256 `1aa75604977fde631c5629d99039ef2b4f9fdfe8728822e5a3a4ab04b8b0ffc9`.

### Preuves et revue

- {"type": "internal-canon-detail-study", "sourcePath": "public/sprites/generated/heroes/ilyr-concordat/seyra-tal-v2-fidelity-wave7-2026-10-23.png", "sourceCommit": "2e318811f3f27afe67edb4923aec65fd60f1d36c", "notes": "The old atlas broadly matches the adopted V2 internal portrait, with smaller face, trim, mechanical parts and cloth details simplified for sprite scale. This is a bounded high-resolution neutral-pose/detail study, not proof the existing design is globally wrong. Internal project canon is the authority, not an external official source."}
- The old atlas broadly matches the adopted V2 internal portrait, with smaller face, trim, mechanical parts and cloth details simplified for sprite scale. This is a bounded high-resolution neutral-pose/detail study, not proof the existing design is globally wrong. Internal project canon is the authority, not an external official source.
- No automatic 1:1 approval, animation claim or runtime integration.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Native output and white/dark composites at72px and220px viewed. General identity readable, but fine costume construction, face, asymmetry and exact source proportions are still interpreted; no automatic replacement.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE isolated complete full-body static game character study of Seyra Tal, Ilyr Concordat, current V2 internal canon. The supplied image is the project adopted canonical original design: follow that exact character and costume, not the surrounding scene. Visible costume/anatomy locks: tall elegant alien with faceted blue violet crystalline head crest, purple blue angular layered armour and long coat-like plates, faceted violet crystalline neck and hands, bright cyan eyes, ornate gold-edged navy layered coat and belt, pointed crystal feet, long dark staff with gold circular cage and blue-violet crystal spearhead exactly as source. Requested pose: neutral upright standing, narrow weapon safely lowered; retain exact alien anatomy, no new wings or limbs. Three-quarter view toward RIGHT: head, chest, knees and toes directed toward right edge. Preserve native reference pixel-art illustration style, adult proportions, facial identity, anatomical asymmetry and material colours; do not make a chibi. Keep every body part, hair, cloth, staff and other personal equipment inside central80percent of canvas with at least8percent empty true transparent margin on all four sides including antialiased pixels. One character only; real transparent background; no scene, architecture, floor, cast-shadow plane, unrelated people, extra props, caption, sheet or second view. Do not copy source action stance. This is a single static pose, not animation. Hidden details remain for design review rather than invented ornate additions."
]
```

## Cell Games — dalle dans la plaine — Dragon Ball Z

Identité : `w07-stage-cell-games-retake`. Continuité : Dragon Ball Z manga, Cell Games Arena northwest of Central City, before destruction. Arena geometry from official investigation File003; anime color vocabulary from original Dragon Ball Z Piroshiki episode still. .

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-stage-cell-games-retake). Fidélité canonique approuvée : non. Intégration : non.

Reprise d’un écart de qualité : [dragonball-cell](bulk-review.html?item=dragonball-cell) (wave-05).

Motif : Successful v05 image failed location QA: palace/hourglasses instead of the standalone Cell Games slab. This correction uses a newly qualified official overview and anime color still, not the failed PNG.. L’ancien PNG reste conservé ; cette nouvelle proposition ne constitue pas une approbation automatique.

Ancien : [assets/bulk-wave-07/stages/cell-games-retake-old.png](assets/bulk-wave-07/stages/cell-games-retake-old.png) — 1536 × 1024 — SHA-256 `df40308dcff1be3bc9553a0414566cad8a5e2d0a10f5fb1a7996318d079564ea`.

Proposition : [assets/bulk-wave-07/stages/cell-games-retake-candidate.png](assets/bulk-wave-07/stages/cell-games-retake-candidate.png) — 1536 × 1024 — SHA-256 `36c5ee037baf1ebda3181ef53a9b7b0e24176bd09245efadceb204a581f0f3a0`.

### Références et limites

- [assets/bulk-wave-07/stages/cell-games-reference-203-6.jpg](assets/bulk-wave-07/stages/cell-games-reference-203-6.jpg) : Official DragonBall investigation File003, explicitly titled Cell Games Arena: full manga overview establishes the slab, tiled grid and surrounding plain. Character and smoke are not environment.. SHA-256 `ef266305405efc85a69804557f066e0f1e0cc2e183e91e8f7ae2ed7a088fd476`.
  Source déclarée : https://en.dragon-ball-official.com/dragonball/jp/news/2021/06/06_08851688_055_6.png?_=1798543200.
- [assets/bulk-wave-07/stages/cell-games-reference-2664-2.jpg](assets/bulk-wave-07/stages/cell-games-reference-2664-2.jpg) : Official Weekly Character Showcase161 Piroshiki, original DragonBallZ anime still: slate-lilac tiled floor, tan cliffs, green grass and blue sky color reference only.. SHA-256 `535cbdc03ae790b7a6702231b4e3af5079c4cfcf7be2c26dc6ec195bf90c1d08`.
  Source déclarée : https://en.dragon-ball-official.com/dragonball/jp/news/2024/05/chara161_2.jpg?_=1798543200.

### Preuves et revue

- Old source docs/dev/art-review/assets/bulk-wave-05/stages/dragonball-cell-candidate.png byte-identical to Git blob bac628406cf2d950be6dee205bcd3b7da1306bd5 at 2e318811f3f27afe67edb4923aec65fd60f1d36c.
- Supplied references inspected natively before generation. Old project image is retained for comparison, never used as scene authority.
- {"src": "assets/bulk-wave-07/stages/cell-source-203.source.txt", "sha256": "74d9bfb04435919f8de60d19f2207731eb7760bd5af1bf01352f62aed490e172", "url": "https://en.dragon-ball-official.com/news/01_203.html"}
- {"src": "assets/bulk-wave-07/stages/cell-source-2664.source.txt", "sha256": "3269fbb6f2d13a1d95db79d70d684bff839fd0c231a2051c7a1d7a20d5771e48", "url": "https://en.dragon-ball-official.com/news/01_2664.html"}
- No canonical1:1 approval, no gameplay map or collision integration.
- Scene is constrained by supplied view; off-camera topology is not established.
- Correction majeure de l’échecv05 observée : aucune salle duTemps, palais ou sablier. Dalle carrée, grille, chemin et falaises suivent le vrai panneau officiel; les tons lilas/vert/ocre viennent de l’anime qualifié.
- Dimensions métriques, nombre exact de carreaux et distances non certifiés. Le recadrage horizontal réinterprète un panneau manga vertical. Mauvais lieu corrigé, sans approbation canonique absolue.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Source-specific environment study for Multiverse Breach developer review.\n",
  "SUBJECT AND VERSION: Cell Games — dalle dans la plaine. Dragon Ball Z manga, Cell Games Arena northwest of Central City, before destruction. Arena geometry from official investigation File003; anime color vocabulary from original Dragon Ball Z Piroshiki episode still. \n",
  "VISIBLE SOURCE CONTRACT: A SINGLE broad, low, square slab of pale grey-lilac square stone tiles, with a thin vertical stone edge, surrounded by an open rolling grassy/dry plain, scattered pointed scrub trees, layered tan rocky cliffs and a winding dirt path in the distance. Use the manga overview as sole topology authority and the anime still only for colors. Clear blue sky. No building at all, no palace, no hourglass, no gates, no stairway, no stadium seating, no giant pillars, no extra corner-post ornaments absent from the source overview. Remove Cell and the other characters, smoke puffs, manga writing and speed lines. Slightly elevated wide view so the entire square arena and a strip of ground around it remain visible.\n",
  "CAMERA: A readable wide environment matching the supplied environment proportions and view direction. Retain major structural proportions, materials, period, color relationships and the location's recognizable silhouette. A visible solid foreground route must follow the source geometry; preserve real pits, heights and barriers.\n",
  "ART DIRECTION: Polished 2D game environment illustration, clear deliberate shapes, coherent source-world lighting, detailed controlled surfaces. Preserve the architecture of the source edition, do not substitute a generic mood from the franchise. Only attached genuine source screenshots establish identity; historical project art is deliberately not an input.\n",
  "OUTPUT: One opaque landscape PNG around1536x1024. One scene, no panels or collage, no UI, no lettering, no captions or logo, no border, no game characters or creatures, no human silhouettes, no weapons held in first person, no combat effects. Remove characters and HUD from the reference while retaining the real environment. Stored empty suits and fixed architectural statues are scene props where explicitly described.\n",
  "ACCEPTANCE: Floor/standing surfaces must be clear and physically grounded, with low-clutter staging. Keep the exact supplied place and continuity. This image is a visual study; measured one-to-one playable topology, separated parallax layers and collision are not established by this illustration."
]
```

## Ishimura — atelier et rail suspendu — Dead Space

Identité : `w07-stage-ishimura-workshop`. Continuité : Dead Space remake (2023), publisher screenshot4, workshop with suspended circular rail. Exact deck/room name pending..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-stage-ishimura-workshop). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/stages/ishimura-workshop-old.png](assets/bulk-wave-07/stages/ishimura-workshop-old.png) — 1855 × 848 — SHA-256 `0791d4dccbae83513751e071dece563f8fd03ffdd67e93fa8482fcef29b8374a`.

Proposition : [assets/bulk-wave-07/stages/ishimura-workshop-candidate.png](assets/bulk-wave-07/stages/ishimura-workshop-candidate.png) — 1672 × 941 — SHA-256 `4e890756f6490d8b3a833d6b1c1a1d8f17fb77d6d6e56c343db763560180f440`.

### Références et limites

- [assets/bulk-wave-07/stages/dead-space-reference-4.jpg](assets/bulk-wave-07/stages/dead-space-reference-4.jpg) : Publisher-distributed native screenshot4 from Dead Space. Exact visible environment reference, not proof of unseen geometry. HUD, player and overlays excluded from the generated study.. SHA-256 `8cc8391bd54ba6845599312dbee106b44a855138fa8f596b6afd6c002e2448c7`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1693980/ss_973768134ba80cf0d591a4f0a834b8ae10ddca93.1920x1080.jpg?t=1777396576.

### Preuves et revue

- Old source public/backgrounds/dead-space-tactics-openai.png byte-identical to Git blob 1d0afe550b92964d84693084a3c9dc8487fb4fcd at 2e318811f3f27afe67edb4923aec65fd60f1d36c.
- Supplied references inspected natively before generation. Old project image is retained for comparison, never used as scene authority.
- No canonical1:1 approval, no gameplay map or collision integration.
- Scene is constrained by supplied view; off-camera topology is not established.
- Rail circulaire, poteaux, établi et rainures du plancher correspondent à la vue remake2023; Isaac et les restes organiques sont retirés.
- Nom du pont et de salle inconnu. Petits câbles, distances et détails d’établi interprétés; ne pas attribuer arbitrairement ce lieu au pont médical.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Source-specific environment study for Multiverse Breach developer review.\n",
  "SUBJECT AND VERSION: Ishimura — atelier et rail suspendu. Dead Space remake (2023), publisher screenshot4, workshop with suspended circular rail. Exact deck/room name pending.\n",
  "VISIBLE SOURCE CONTRACT: Wide industrial room with dark ribbed metal floor, massive squared support columns, broken cable bundles, overhead ring-shaped equipment rail and cool fluorescent beams cutting dusty amber haze; rectangular worktable mid-left. Keep the actual source proportions and floor channels, remove Isaac, corpses and blood; do not turn the workshop into a cathedral or spaceship bridge.\n",
  "CAMERA: A readable wide environment matching the supplied environment proportions and view direction. Retain major structural proportions, materials, period, color relationships and the location's recognizable silhouette. A visible solid foreground route must follow the source geometry; preserve real pits, heights and barriers.\n",
  "ART DIRECTION: Polished 2D game environment illustration, clear deliberate shapes, coherent source-world lighting, detailed controlled surfaces. Preserve the architecture of the source edition, do not substitute a generic mood from the franchise. Only attached genuine source screenshots establish identity; historical project art is deliberately not an input.\n",
  "OUTPUT: One opaque landscape PNG around1536x1024. One scene, no panels or collage, no UI, no lettering, no captions or logo, no border, no game characters or creatures, no human silhouettes, no weapons held in first person, no combat effects. Remove characters and HUD from the reference while retaining the real environment. Stored empty suits and fixed architectural statues are scene props where explicitly described.\n",
  "ACCEPTANCE: Floor/standing surfaces must be clear and physically grounded, with low-clutter staging. Keep the exact supplied place and continuity. This image is a visual study; measured one-to-one playable topology, separated parallax layers and collision are not established by this illustration."
]
```

## Raccoon City — hall principal du RPD — Resident Evil

Identité : `w07-stage-rpd-main-hall`. Continuité : Resident Evil2 remake (2019), Raccoon Police Department main hall, publisher screenshot1..

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-stage-rpd-main-hall). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/stages/rpd-main-hall-old.png](assets/bulk-wave-07/stages/rpd-main-hall-old.png) — 1855 × 848 — SHA-256 `6e8093386e3debe79323ae9d64623a19480cba6d552a9cd18322aaf48526f4f4`.

Proposition : [assets/bulk-wave-07/stages/rpd-main-hall-candidate.png](assets/bulk-wave-07/stages/rpd-main-hall-candidate.png) — 1536 × 1024 — SHA-256 `070ea7949fd7804c470574d9f04cea9e91f5551326c0de5210218be0f1fd8551`.

### Références et limites

- [assets/bulk-wave-07/stages/re2-reference-1.jpg](assets/bulk-wave-07/stages/re2-reference-1.jpg) : Publisher-distributed native screenshot1 from Resident Evil 2. Exact visible environment reference, not proof of unseen geometry. HUD, player and overlays excluded from the generated study.. SHA-256 `4d977f961a4d10246fe41df9ea965da4f46ccd80fe7901e062bb24cd84dc6308`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/883710/ss_153bd5afa0b45e74b0242a3805dc29aab9f1685e.1920x1080.jpg?t=1779433152.

### Preuves et revue

- Old source public/backgrounds/resident-evil-tactics-openai.png byte-identical to Git blob 10fb35a849046f958833336460aa9118981f88c6 at 2e318811f3f27afe67edb4923aec65fd60f1d36c.
- Supplied references inspected natively before generation. Old project image is retained for comparison, never used as scene authority.
- No canonical1:1 approval, no gameplay map or collision integration.
- Scene is constrained by supplied view; off-camera topology is not established.
- Bureau central, statue, balustrades, escaliers et arcades suivent le hallRPD2019. Premier plan dégagé.
- Motif du sceau et statue illustrés. Petites inscriptions retirées/déformées; aucun puzzle, étage ou couvert fonctionnel intégré.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Source-specific environment study for Multiverse Breach developer review.\n",
  "SUBJECT AND VERSION: Raccoon City — hall principal du RPD. Resident Evil2 remake (2019), Raccoon Police Department main hall, publisher screenshot1.\n",
  "VISIBLE SOURCE CONTRACT: Symmetrical former-museum police main hall: dark wooden reception desk foreground-center, white goddess statue holding a staff in back-center, two broad stair flights flanking its elevated landing, dark second-floor arcades, tall rear windows, warm wall lamps, pale polished stone floor. Keep the central desk and source-scale balustrades, room width and statue silhouette, no giant new gothic church windows.\n",
  "CAMERA: A readable wide environment matching the supplied environment proportions and view direction. Retain major structural proportions, materials, period, color relationships and the location's recognizable silhouette. A visible solid foreground route must follow the source geometry; preserve real pits, heights and barriers.\n",
  "ART DIRECTION: Polished 2D game environment illustration, clear deliberate shapes, coherent source-world lighting, detailed controlled surfaces. Preserve the architecture of the source edition, do not substitute a generic mood from the franchise. Only attached genuine source screenshots establish identity; historical project art is deliberately not an input.\n",
  "OUTPUT: One opaque landscape PNG around1536x1024. One scene, no panels or collage, no UI, no lettering, no captions or logo, no border, no game characters or creatures, no human silhouettes, no weapons held in first person, no combat effects. Remove characters and HUD from the reference while retaining the real environment. Stored empty suits and fixed architectural statues are scene props where explicitly described.\n",
  "ACCEPTANCE: Floor/standing surfaces must be clear and physically grounded, with low-clutter staging. Keep the exact supplied place and continuity. This image is a visual study; measured one-to-one playable topology, separated parallax layers and collision are not established by this illustration."
]
```

## Sas octogonal — salle des combinaisons — Alien

Identité : `w07-stage-spacesuit-airlock`. Continuité : Alien: Isolation (2014), publisher screenshot5, octagonal passage and spacesuit storage. Precise ship/level attribution pending; do not assert Sevastopol or Nostromo without further source..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-stage-spacesuit-airlock). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/stages/spacesuit-airlock-old.png](assets/bulk-wave-07/stages/spacesuit-airlock-old.png) — 1855 × 848 — SHA-256 `602db60d1aabf2ac7ce51af99046bdeaa260c5448afdae476574a69373d51f8f`.

Proposition : [assets/bulk-wave-07/stages/spacesuit-airlock-candidate.png](assets/bulk-wave-07/stages/spacesuit-airlock-candidate.png) — 1536 × 1024 — SHA-256 `7fb6d33209f1853ecd961ce268ac829625a471e200502c61a539a893ec37ff31`.

### Références et limites

- [assets/bulk-wave-07/stages/alien-isolation-reference-5.jpg](assets/bulk-wave-07/stages/alien-isolation-reference-5.jpg) : Publisher-distributed native screenshot5 from Alien: Isolation. Exact visible environment reference, not proof of unseen geometry. HUD, player and overlays excluded from the generated study.. SHA-256 `fe2fda263e43192f753d45c47ae6922371e1f1b3e69c25ca508a422f50fc130a`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/214490/ss_b82b51fd2e63fb802c784f7a3fbe1e65148ad6e1.1920x1080.jpg?t=1793034411.

### Preuves et revue

- Old source public/backgrounds/alien-smash-openai.png byte-identical to Git blob 272b288c92124dceb1577c482dc804a5af3b34e7 at 2e318811f3f27afe67edb4923aec65fd60f1d36c.
- Supplied references inspected natively before generation. Old project image is retained for comparison, never used as scene authority.
- No canonical1:1 approval, no gameplay map or collision integration.
- Scene is constrained by supplied view; off-camera topology is not established.
- Cadre octogonal, lumière crème, deux combinaisons rangées et équipement trapézoïdal repris de la captureAlienIsolation. Aucun astronaute vivant.
- Attribution du vaisseau et de mission en attente; ne pas annoncer arbitrairementSevastopol. Panneaux et métriques des portes non relevés.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Source-specific environment study for Multiverse Breach developer review.\n",
  "SUBJECT AND VERSION: Sas octogonal — salle des combinaisons. Alien: Isolation (2014), publisher screenshot5, octagonal passage and spacesuit storage. Precise ship/level attribution pending; do not assert Sevastopol or Nostromo without further source.\n",
  "VISIBLE SOURCE CONTRACT: Dark charcoal ribbed octagonal corridor framing a brightly lit off-white airlock chamber, geometric cream ceiling plates, two empty pressure suits in rear wall lockers, central sloped trapezoidal white equipment unit and a small wall keypad. Retain the retro1970s utilitarian technology and exact octagonal frame; empty suits are stored props, no person or creature.\n",
  "CAMERA: A readable wide environment matching the supplied environment proportions and view direction. Retain major structural proportions, materials, period, color relationships and the location's recognizable silhouette. A visible solid foreground route must follow the source geometry; preserve real pits, heights and barriers.\n",
  "ART DIRECTION: Polished 2D game environment illustration, clear deliberate shapes, coherent source-world lighting, detailed controlled surfaces. Preserve the architecture of the source edition, do not substitute a generic mood from the franchise. Only attached genuine source screenshots establish identity; historical project art is deliberately not an input.\n",
  "OUTPUT: One opaque landscape PNG around1536x1024. One scene, no panels or collage, no UI, no lettering, no captions or logo, no border, no game characters or creatures, no human silhouettes, no weapons held in first person, no combat effects. Remove characters and HUD from the reference while retaining the real environment. Stored empty suits and fixed architectural statues are scene props where explicitly described.\n",
  "ACCEPTANCE: Floor/standing surfaces must be clear and physically grounded, with low-clutter staging. Keep the exact supplied place and continuity. This image is a visual study; measured one-to-one playable topology, separated parallax layers and collision are not established by this illustration."
]
```

## Terres désolées — épave d’avion — Mad Max

Identité : `w07-stage-wrecked-airliner-outpost`. Continuité : Mad Max videogame (2015), publisher screenshot2, desert outpost beside wrecked airliner fuselage. Local map name pending; this is not a Fury Road film location..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-stage-wrecked-airliner-outpost). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/stages/wrecked-airliner-outpost-old.png](assets/bulk-wave-07/stages/wrecked-airliner-outpost-old.png) — 1832 × 859 — SHA-256 `39dd2b49be21caf18d667bef33b2cb427c4dfb921b9a12b6aa6de7e08033ff9a`.

Proposition : [assets/bulk-wave-07/stages/wrecked-airliner-outpost-candidate.png](assets/bulk-wave-07/stages/wrecked-airliner-outpost-candidate.png) — 1728 × 910 — SHA-256 `fbb59238cdfd18d13dcb84a4744573aad1e550a66391ca91cd72d8480f18b1f5`.

### Références et limites

- [assets/bulk-wave-07/stages/mad-max-reference-2.jpg](assets/bulk-wave-07/stages/mad-max-reference-2.jpg) : Publisher-distributed native screenshot2 from Mad Max. Exact visible environment reference, not proof of unseen geometry. HUD, player and overlays excluded from the generated study.. SHA-256 `9f4048a3c9a782e1da23c28e52ae903a60798f91e2ce4d12bb3ff27edd080aa4`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/234140/ss_5bdfbd80ed9e413c544fb3cfb5531c40dc2b42dc.1920x1080.jpg?t=1780595138.

### Preuves et revue

- Old source DLC/MadMax/assets/backgrounds/mad-max-rpg-openai.png byte-identical to Git blob ed829ea69dc7783fd40c144cb31c6c6cc712915a at 2e318811f3f27afe67edb4923aec65fd60f1d36c.
- Supplied references inspected natively before generation. Old project image is retained for comparison, never used as scene authority.
- No canonical1:1 approval, no gameplay map or collision integration.
- Scene is constrained by supplied view; off-camera topology is not established.
- Fuselage brisé, portail de récupération, baril et mesas reprennent le cadreMadMax2015; combattants retirés.
- Tôles, voiture et distances interprétées; nom local non établi. Ce lieu ne représente pas la CitadelleFuryRoad.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Source-specific environment study for Multiverse Breach developer review.\n",
  "SUBJECT AND VERSION: Terres désolées — épave d’avion. Mad Max videogame (2015), publisher screenshot2, desert outpost beside wrecked airliner fuselage. Local map name pending; this is not a Fury Road film location.\n",
  "VISIBLE SOURCE CONTRACT: Dusty ochre desert outpost seen from a dark corrugated salvage shed, huge bleached broken aircraft fuselage sloping up in the middle distance, flat-topped stone mesas in warm haze, rusty mesh gate and burning barrel at right, rusted grille at left, one battered spiked car parked outside. Remove all fighters and car occupants. Maintain the foreground sandy walking lane and aircraft silhouette.\n",
  "CAMERA: A readable wide environment matching the supplied environment proportions and view direction. Retain major structural proportions, materials, period, color relationships and the location's recognizable silhouette. A visible solid foreground route must follow the source geometry; preserve real pits, heights and barriers.\n",
  "ART DIRECTION: Polished 2D game environment illustration, clear deliberate shapes, coherent source-world lighting, detailed controlled surfaces. Preserve the architecture of the source edition, do not substitute a generic mood from the franchise. Only attached genuine source screenshots establish identity; historical project art is deliberately not an input.\n",
  "OUTPUT: One opaque landscape PNG around1536x1024. One scene, no panels or collage, no UI, no lettering, no captions or logo, no border, no game characters or creatures, no human silhouettes, no weapons held in first person, no combat effects. Remove characters and HUD from the reference while retaining the real environment. Stored empty suits and fixed architectural statues are scene props where explicitly described.\n",
  "ACCEPTANCE: Floor/standing surfaces must be clear and physically grounded, with low-clutter staging. Keep the exact supplied place and continuity. This image is a visual study; measured one-to-one playable topology, separated parallax layers and collision are not established by this illustration."
]
```

## Zeffo — village sous la brume — Star Wars

Identité : `w07-stage-zeffo-village-view`. Continuité : Star Wars Jedi: Fallen Order (2019), publisher screenshot14, stone village view associated with Zeffo. Exact sub-area name pending; do not substitute Bogano..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-stage-zeffo-village-view). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/stages/zeffo-village-view-old.png](assets/bulk-wave-07/stages/zeffo-village-view-old.png) — 1855 × 848 — SHA-256 `d101a9a735397cb11f1b5de40df0488a7a483f702c7a0da1b7e35b0ed0770c1f`.

Proposition : [assets/bulk-wave-07/stages/zeffo-village-view-candidate.png](assets/bulk-wave-07/stages/zeffo-village-view-candidate.png) — 1536 × 1024 — SHA-256 `d7b6cc4fb97995a8fa32cb34b66dfbdae19eff477c1f2de44f0bd93685557071`.

### Références et limites

- [assets/bulk-wave-07/stages/jedi-reference-14.jpg](assets/bulk-wave-07/stages/jedi-reference-14.jpg) : Publisher-distributed native screenshot14 from STAR WARS Jedi: Fallen Order™. Exact visible environment reference, not proof of unseen geometry. HUD, player and overlays excluded from the generated study.. SHA-256 `ca0f9ebdd9d584934f891ce9873beea8d00114beea42acfbe3219105f58fc96d`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1172380/ss_b76c3e22424cff02441d13448f4d8dfda89c11bd.1920x1080.jpg?t=1788256986.

### Preuves et revue

- Old source DLC/StarWars/assets/backgrounds/star-wars-smash-openai.png byte-identical to Git blob d127b04195363845544522afce2e2707607137be at 2e318811f3f27afe67edb4923aec65fd60f1d36c.
- Supplied references inspected natively before generation. Old project image is retained for comparison, never used as scene authority.
- No canonical1:1 approval, no gameplay map or collision integration.
- Scene is constrained by supplied view; off-camera topology is not established.
- Maisons rondes à fanions, ravin brumeux et corniche suivent la vue du villageZeffo. Aucun Jedi, droïde ou TIE conservé.
- Sous-zone et connexions à vérifier; terrain initialement caché extrapolé. Les vides de ravin ne sont pas du sol.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Source-specific environment study for Multiverse Breach developer review.\n",
  "SUBJECT AND VERSION: Zeffo — village sous la brume. Star Wars Jedi: Fallen Order (2019), publisher screenshot14, stone village view associated with Zeffo. Exact sub-area name pending; do not substitute Bogano.\n",
  "VISIBLE SOURCE CONTRACT: Wet grey stone ledge across the foreground, moss along rock seams, deep misty ravine behind it, clustered round stone dwellings with low domed roofs and narrow poles carrying torn dark pennants, rugged cliffs to the left, diffuse pale sunrise behind clouds. Remove Cal, BD1, lightsaber and the flying TIE so the architectural environment is the subject; preserve the actual source village silhouettes.\n",
  "CAMERA: A readable wide environment matching the supplied environment proportions and view direction. Retain major structural proportions, materials, period, color relationships and the location's recognizable silhouette. A visible solid foreground route must follow the source geometry; preserve real pits, heights and barriers.\n",
  "ART DIRECTION: Polished 2D game environment illustration, clear deliberate shapes, coherent source-world lighting, detailed controlled surfaces. Preserve the architecture of the source edition, do not substitute a generic mood from the franchise. Only attached genuine source screenshots establish identity; historical project art is deliberately not an input.\n",
  "OUTPUT: One opaque landscape PNG around1536x1024. One scene, no panels or collage, no UI, no lettering, no captions or logo, no border, no game characters or creatures, no human silhouettes, no weapons held in first person, no combat effects. Remove characters and HUD from the reference while retaining the real environment. Stored empty suits and fixed architectural statues are scene props where explicitly described.\n",
  "ACCEPTANCE: Floor/standing surfaces must be clear and physically grounded, with low-clutter staging. Keep the exact supplied place and continuity. This image is a visual study; measured one-to-one playable topology, separated parallax layers and collision are not established by this illustration."
]
```

## Cité17 — place et Citadelle — Half-Life

Identité : `w07-stage-city17-square`. Continuité : Half-Life2, current publisher screenshots1/12 of City17 plaza, original Source architecture (2024 game update screenshots)..

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-stage-city17-square). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/stages/city17-square-old.png](assets/bulk-wave-07/stages/city17-square-old.png) — 1854 × 848 — SHA-256 `a38ba0a4b158021f931102631d12cb1d05bb21b8f51ad506e1efce05d0147006`.

Proposition : [assets/bulk-wave-07/stages/city17-square-candidate.png](assets/bulk-wave-07/stages/city17-square-candidate.png) — 1536 × 1024 — SHA-256 `9d9021992038d5fbcce16fc2149f487f7ecbdfef869b7e976f35ceacfc916542`.

### Références et limites

- [assets/bulk-wave-07/stages/half-life2-reference-1.jpg](assets/bulk-wave-07/stages/half-life2-reference-1.jpg) : Publisher-distributed native screenshot1 from Half-Life 2. Exact visible environment reference, not proof of unseen geometry. HUD, player and overlays excluded from the generated study.. SHA-256 `104953e9c8deb39982ed707d77a702c8613b1f0b723b1ca18ae6b98334a614eb`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/220/ss_0e499071a60a20b24149ad65a8edb769250f2921.1920x1080.jpg?t=1745368545.
- [assets/bulk-wave-07/stages/half-life2-reference-12.jpg](assets/bulk-wave-07/stages/half-life2-reference-12.jpg) : Publisher-distributed native screenshot12 from Half-Life 2. Exact visible environment reference, not proof of unseen geometry. HUD, player and overlays excluded from the generated study.. SHA-256 `3063a12d67e0a835a2325143d9da996e83a147c0e403db67295145d4a4a3061a`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/220/ss_1ee62eeed05669128167c2f28c5ece55aa683191.1920x1080.jpg?t=1745368545.

### Preuves et revue

- Old source DLC/HalfLife/assets/backgrounds/half-life-smash-openai.png byte-identical to Git blob 93ca5a93c23e9657c9a84ee184cb38c2aeee820f at 2e318811f3f27afe67edb4923aec65fd60f1d36c.
- Supplied references inspected natively before generation. Old project image is retained for comparison, never used as scene authority.
- No canonical1:1 approval, no gameplay map or collision integration.
- Scene is constrained by supplied view; off-camera topology is not established.
- Obélisque à écran vide, fils, façades et CitadelleSource repris de deux vuesCity17. Place pavée dégagée.
- Assemblage de deux angles développe le bas de la place. Distances, largeur de rue et hauteur deCitadelle ne sont pas un relevé1:1.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Source-specific environment study for Multiverse Breach developer review.\n",
  "SUBJECT AND VERSION: Cité17 — place et Citadelle. Half-Life2, current publisher screenshots1/12 of City17 plaza, original Source architecture (2024 game update screenshots).\n",
  "VISIBLE SOURCE CONTRACT: City17 urban plaza: slender stone obelisk with blank vertical broadcast panel, European pale masonry apartments, orange brick building with tall arched windows and domed corner roof, bare autumn trees, suspended cables, tall angular blue-black Combine Citadel towering behind. At ground level dark Combine fence fins and pale concrete cobblestone plaza. Remove human faces from screens, people, gravity gun and combat fires. Keep building and Citadel proportions rather than generic cyberpunk skyscrapers.\n",
  "CAMERA: A readable wide environment matching the supplied environment proportions and view direction. Retain major structural proportions, materials, period, color relationships and the location's recognizable silhouette. A visible solid foreground route must follow the source geometry; preserve real pits, heights and barriers.\n",
  "ART DIRECTION: Polished 2D game environment illustration, clear deliberate shapes, coherent source-world lighting, detailed controlled surfaces. Preserve the architecture of the source edition, do not substitute a generic mood from the franchise. Only attached genuine source screenshots establish identity; historical project art is deliberately not an input.\n",
  "OUTPUT: One opaque landscape PNG around1536x1024. One scene, no panels or collage, no UI, no lettering, no captions or logo, no border, no game characters or creatures, no human silhouettes, no weapons held in first person, no combat effects. Remove characters and HUD from the reference while retaining the real environment. Stored empty suits and fixed architectural statues are scene props where explicitly described.\n",
  "ACCEPTANCE: Floor/standing surfaces must be clear and physically grounded, with low-clutter staging. Keep the exact supplied place and continuity. This image is a visual study; measured one-to-one playable topology, separated parallax layers and collision are not established by this illustration."
]
```

## Aperture — chambre délabrée avec sortie — Portal

Identité : `w07-stage-dilapidated-exit-chamber`. Continuité : Portal2 (2011), publisher screenshot5, damaged white-panel exit room and suspended observation/elevator cylinder. Chamber number pending..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-stage-dilapidated-exit-chamber). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/stages/dilapidated-exit-chamber-old.png](assets/bulk-wave-07/stages/dilapidated-exit-chamber-old.png) — 1659 × 948 — SHA-256 `78d3ca01768ded25914a540d6ceaf9a6603deff24b943b7736cedea31f77d6ab`.

Proposition : [assets/bulk-wave-07/stages/dilapidated-exit-chamber-candidate.png](assets/bulk-wave-07/stages/dilapidated-exit-chamber-candidate.png) — 1672 × 941 — SHA-256 `c24aed60152f3fee20015976c94fc6e004206aec77f8edbb0ed29d8aa93cb989`.

### Références et limites

- [assets/bulk-wave-07/stages/portal2-reference-5.jpg](assets/bulk-wave-07/stages/portal2-reference-5.jpg) : Publisher-distributed native screenshot5 from Portal 2. Exact visible environment reference, not proof of unseen geometry. HUD, player and overlays excluded from the generated study.. SHA-256 `4d909ff5af5b380a76c4e89beab1ea7224441919eb36ed4838c1935bd8312438`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/620/ss_8a772608d29ffd56ac013d2ac7c4388b96e87a21.1920x1080.jpg?t=1790187113.

### Preuves et revue

- Old source DLC/Portal/assets/backgrounds/portal-rpg-openai.png byte-identical to Git blob ca826e433e5ea5e9692c99fc4283869b11446df1 at 2e318811f3f27afe67edb4923aec65fd60f1d36c.
- Supplied references inspected natively before generation. Old project image is retained for comparison, never used as scene authority.
- No canonical1:1 approval, no gameplay map or collision integration.
- Scene is constrained by supplied view; off-camera topology is not established.
- Porte ronde, cylindre, panneaux tombés et fosse correspondent à la chambrePortal2. La fosse reste un vide.
- Numéro de chambre en attente. Pictogrammes et points sont rasterisés; circuit, portails et puzzle non fonctionnels. Collisions à reconstruire.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Source-specific environment study for Multiverse Breach developer review.\n",
  "SUBJECT AND VERSION: Aperture — chambre délabrée avec sortie. Portal2 (2011), publisher screenshot5, damaged white-panel exit room and suspended observation/elevator cylinder. Chamber number pending.\n",
  "VISIBLE SOURCE CONTRACT: Sunlit dilapidated Aperture room built from large off-white square test panels, black circular exit door back-left with a cyan pictogram, hanging dark glazed cylinder under a broken ceiling at upper center, rusted framing and fallen panel fragments. Retain the gap/pit at the right and a solid floor route along the left; do not fill a source pit with fake walking ground. Cyan dotted circuitry can remain as environment lighting; no player, portal gun or functional UI text.\n",
  "CAMERA: A readable wide environment matching the supplied environment proportions and view direction. Retain major structural proportions, materials, period, color relationships and the location's recognizable silhouette. A visible solid foreground route must follow the source geometry; preserve real pits, heights and barriers.\n",
  "ART DIRECTION: Polished 2D game environment illustration, clear deliberate shapes, coherent source-world lighting, detailed controlled surfaces. Preserve the architecture of the source edition, do not substitute a generic mood from the franchise. Only attached genuine source screenshots establish identity; historical project art is deliberately not an input.\n",
  "OUTPUT: One opaque landscape PNG around1536x1024. One scene, no panels or collage, no UI, no lettering, no captions or logo, no border, no game characters or creatures, no human silhouettes, no weapons held in first person, no combat effects. Remove characters and HUD from the reference while retaining the real environment. Stored empty suits and fixed architectural statues are scene props where explicitly described.\n",
  "ACCEPTANCE: Floor/standing surfaces must be clear and physically grounded, with low-clutter staging. Keep the exact supplied place and continuity. This image is a visual study; measured one-to-one playable topology, separated parallax layers and collision are not established by this illustration."
]
```

## UAC — passerelles de la fonderie — Doom

Identité : `w07-stage-foundry-gantries`. Continuité : DOOM (2016), publisher screenshot9, industrial foundry interior; exact level checkpoint pending..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-stage-foundry-gantries). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/stages/foundry-gantries-old.png](assets/bulk-wave-07/stages/foundry-gantries-old.png) — 1672 × 941 — SHA-256 `4af707cc20e28aeae802f280d2dbed811ebc89f7253f563ccd8dde3eeb6078f4`.

Proposition : [assets/bulk-wave-07/stages/foundry-gantries-candidate.png](assets/bulk-wave-07/stages/foundry-gantries-candidate.png) — 1536 × 1024 — SHA-256 `971d8e1f738e0730ab7919d6a48cc8f50ad661cff05bfe7c82289c723d0ad7ea`.

### Références et limites

- [assets/bulk-wave-07/stages/doom2016-reference-9.jpg](assets/bulk-wave-07/stages/doom2016-reference-9.jpg) : Publisher-distributed native screenshot9 from DOOM. Exact visible environment reference, not proof of unseen geometry. HUD, player and overlays excluded from the generated study.. SHA-256 `2e04707deb886b35f2c2d2e877767d3b44471a14810868ac7669fbc090fbec2b`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/379720/ss_edf8aef8c8648582ff89fab9a456e1b59f6c0621.1920x1080.jpg?t=1750784856.

### Preuves et revue

- Old source public/backgrounds/doom-rpg-openai.png byte-identical to Git blob b94feffabcd124d8b384bbd22ac8f19c5486c6cd at 2e318811f3f27afe67edb4923aec65fd60f1d36c.
- Supplied references inspected natively before generation. Old project image is retained for comparison, never used as scene authority.
- No canonical1:1 approval, no gameplay map or collision integration.
- Scene is constrained by supplied view; off-camera topology is not established.
- Grands volumes, passerelles, escaliers et puits incandescent conservés. Monstres et arme supprimés.
- Surfaces à plusieurs hauteurs, pas une arène plate. Connexions fines et distances interprétées; aucune navigationFPS intégrée.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Source-specific environment study for Multiverse Breach developer review.\n",
  "SUBJECT AND VERSION: UAC — passerelles de la fonderie. DOOM (2016), publisher screenshot9, industrial foundry interior; exact level checkpoint pending.\n",
  "VISIBLE SOURCE CONTRACT: Huge UAC foundry with two round industrial processing towers framing a deep molten-metal furnace shaft, horizontal catwalks and narrow grated stairs linked around the sides, heavy angular overhead grab machinery and thick hydraulic conduits. Orange molten glow below, dark brown oxidized steel and amber rails above. Keep the original open shaft and real connected side catwalks; do not replace the dangerous void with a flat orange floor. Remove monsters and all weapons.\n",
  "CAMERA: A readable wide environment matching the supplied environment proportions and view direction. Retain major structural proportions, materials, period, color relationships and the location's recognizable silhouette. A visible solid foreground route must follow the source geometry; preserve real pits, heights and barriers.\n",
  "ART DIRECTION: Polished 2D game environment illustration, clear deliberate shapes, coherent source-world lighting, detailed controlled surfaces. Preserve the architecture of the source edition, do not substitute a generic mood from the franchise. Only attached genuine source screenshots establish identity; historical project art is deliberately not an input.\n",
  "OUTPUT: One opaque landscape PNG around1536x1024. One scene, no panels or collage, no UI, no lettering, no captions or logo, no border, no game characters or creatures, no human silhouettes, no weapons held in first person, no combat effects. Remove characters and HUD from the reference while retaining the real environment. Stored empty suits and fixed architectural statues are scene props where explicitly described.\n",
  "ACCEPTANCE: Floor/standing surfaces must be clear and physically grounded, with low-clutter staging. Keep the exact supplied place and continuity. This image is a visual study; measured one-to-one playable topology, separated parallax layers and collision are not established by this illustration."
]
```

## NaPali — tour et porte de pierre — Unreal

Identité : `w07-stage-stone-gate-tower`. Continuité : Unreal Gold publisher screenshot9, classic Unreal stone gate/tower under magenta sky. Exact original map name pending; distinct from Vortex Rikers..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-stage-stone-gate-tower). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/stages/stone-gate-tower-old.webp](assets/bulk-wave-07/stages/stone-gate-tower-old.webp) — 1536 × 864 — SHA-256 `d18eb06e197742248bbe797ae73d9e97710cff44c8287a4c08f302483c7dd7f1`.

Proposition : [assets/bulk-wave-07/stages/stone-gate-tower-candidate.png](assets/bulk-wave-07/stages/stone-gate-tower-candidate.png) — 1536 × 1024 — SHA-256 `446841000e59533eb0c402d3b9ce816cc0083bf81d1ffe7eb3e699f183b30d4d`.

### Références et limites

- [assets/bulk-wave-07/stages/unreal-reference-9.jpg](assets/bulk-wave-07/stages/unreal-reference-9.jpg) : Publisher-distributed native screenshot9 from Unreal Gold. Exact visible environment reference, not proof of unseen geometry. HUD, player and overlays excluded from the generated study.. SHA-256 `6da9bcb146c5292697c07d53a9c4bd6b1726c4c32c398f8a1f03349e3f13db5e`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/13250/0000003771.1920x1080.jpg?t=1671033925.

### Preuves et revue

- Old source DLC/Unreal/assets/backgrounds/lore-stages/unreal/rpg.webp byte-identical to Git blob 1238f4cad1221e35e9ef27f6a17b7a0dca72394d at 2e318811f3f27afe67edb4923aec65fd60f1d36c.
- Supplied references inspected natively before generation. Old project image is retained for comparison, never used as scene authority.
- No canonical1:1 approval, no gameplay map or collision integration.
- Scene is constrained by supplied view; off-camera topology is not established.
- Tour carrée, encorbellements, torches et plaques dorées suiventUnrealGold, distinct duVortexRikers.
- Nom de carte non confirmé. Pierre et petits reliefs illustrés à plus haute résolution; aucun extrait mesuré de carte.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Source-specific environment study for Multiverse Breach developer review.\n",
  "SUBJECT AND VERSION: NaPali — tour et porte de pierre. Unreal Gold publisher screenshot9, classic Unreal stone gate/tower under magenta sky. Exact original map name pending; distinct from Vortex Rikers.\n",
  "VISIBLE SOURCE CONTRACT: Low polygon classic Unreal stone gateway with tall central square masonry tower, projecting flat roof ledges, dark central doorway between two carved stone uprights, two small flaming torches, golden worn lower wall plates and purple-magenta cloudy alien sky. Preserve the compact angular proportions and stone textures of the screenshot, no photoreal fantasy castle overhaul. Remove Skaarj, weapons and HUD, leave broad stone walkway foreground.\n",
  "CAMERA: A readable wide environment matching the supplied environment proportions and view direction. Retain major structural proportions, materials, period, color relationships and the location's recognizable silhouette. A visible solid foreground route must follow the source geometry; preserve real pits, heights and barriers.\n",
  "ART DIRECTION: Polished 2D game environment illustration, clear deliberate shapes, coherent source-world lighting, detailed controlled surfaces. Preserve the architecture of the source edition, do not substitute a generic mood from the franchise. Only attached genuine source screenshots establish identity; historical project art is deliberately not an input.\n",
  "OUTPUT: One opaque landscape PNG around1536x1024. One scene, no panels or collage, no UI, no lettering, no captions or logo, no border, no game characters or creatures, no human silhouettes, no weapons held in first person, no combat effects. Remove characters and HUD from the reference while retaining the real environment. Stored empty suits and fixed architectural statues are scene props where explicitly described.\n",
  "ACCEPTANCE: Floor/standing surfaces must be clear and physically grounded, with low-clutter staging. Keep the exact supplied place and continuity. This image is a visual study; measured one-to-one playable topology, separated parallax layers and collision are not established by this illustration."
]
```

## Poudlard — hall du blason — Harry Potter

Identité : `w07-stage-hogwarts-crest-hall`. Continuité : Hogwarts Legacy (2023), publisher screenshot0, interior stair hall with monumental school crest; exact official room label pending..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-stage-hogwarts-crest-hall). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/stages/hogwarts-crest-hall-old.png](assets/bulk-wave-07/stages/hogwarts-crest-hall-old.png) — 1799 × 874 — SHA-256 `b7dca03300cfde2b7b53b0eb74a08c786e3131e1d9b80753603e6413c9a5cc07`.

Proposition : [assets/bulk-wave-07/stages/hogwarts-crest-hall-candidate.png](assets/bulk-wave-07/stages/hogwarts-crest-hall-candidate.png) — 1536 × 1024 — SHA-256 `b29d85eea189b76020fda6f50d6dda401db74ce322e3debee6b2bb446746b182`.

### Références et limites

- [assets/bulk-wave-07/stages/hogwarts-reference-0.jpg](assets/bulk-wave-07/stages/hogwarts-reference-0.jpg) : Publisher-distributed native screenshot0 from Hogwarts Legacy. Exact visible environment reference, not proof of unseen geometry. HUD, player and overlays excluded from the generated study.. SHA-256 `d8fbd0878db1f4b2a5c1bfe57c2a402626561d03803fd6376df084f7ff2520e2`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/990080/ss_725bf58485beb4aa37a3a69c1e2baa69bf3e4653.1920x1080.jpg?t=1790708992.

### Preuves et revue

- Old source public/backgrounds/harry-potter-rpg-openai.png byte-identical to Git blob b1a212ccc6d07086b4104e848cc9b0665a0de95d at 2e318811f3f27afe67edb4923aec65fd60f1d36c.
- Supplied references inspected natively before generation. Old project image is retained for comparison, never used as scene authority.
- No canonical1:1 approval, no gameplay map or collision integration.
- Scene is constrained by supplied view; off-camera topology is not established.
- Escaliers, blason, voûtes et fenêtres suiventHogwartsLegacy. Tous les étudiants retirés.
- Animaux héraldiques approximatifs. Nom officiel du hall non confirmé; ce n’est ni le réfectoire ni tous les escaliers mobiles des films.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Source-specific environment study for Multiverse Breach developer review.\n",
  "SUBJECT AND VERSION: Poudlard — hall du blason. Hogwarts Legacy (2023), publisher screenshot0, interior stair hall with monumental school crest; exact official room label pending.\n",
  "VISIBLE SOURCE CONTRACT: Pale warm stone vaulted hall, ornate branching rib vaults high above, symmetrical climbing stair flights wrapping around a central landing, carved gothic stone balustrades, two tall golden braziers flanking a large metal heraldic crest relief on the center wall, tall leaded stained-glass windows at right. Remove students completely; retain source staircase layout, lower walking landing and restrained amber daylight. No floating stair redesign or grand dining tables.\n",
  "CAMERA: A readable wide environment matching the supplied environment proportions and view direction. Retain major structural proportions, materials, period, color relationships and the location's recognizable silhouette. A visible solid foreground route must follow the source geometry; preserve real pits, heights and barriers.\n",
  "ART DIRECTION: Polished 2D game environment illustration, clear deliberate shapes, coherent source-world lighting, detailed controlled surfaces. Preserve the architecture of the source edition, do not substitute a generic mood from the franchise. Only attached genuine source screenshots establish identity; historical project art is deliberately not an input.\n",
  "OUTPUT: One opaque landscape PNG around1536x1024. One scene, no panels or collage, no UI, no lettering, no captions or logo, no border, no game characters or creatures, no human silhouettes, no weapons held in first person, no combat effects. Remove characters and HUD from the reference while retaining the real environment. Stored empty suits and fixed architectural statues are scene props where explicitly described.\n",
  "ACCEPTANCE: Floor/standing surfaces must be clear and physically grounded, with low-clutter staging. Keep the exact supplied place and continuity. This image is a visual study; measured one-to-one playable topology, separated parallax layers and collision are not established by this illustration."
]
```

## Porte des étoiles — plateforme de Timekeepers — Stargate

Identité : `w07-stage-timekeepers-gate-platform`. Continuité : Stargate: Timekeepers (2024), publisher screenshot10, active gate platform in snowy alien base. This is not SGC or Atlantis; exact mission location pending..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-stage-timekeepers-gate-platform). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/stages/timekeepers-gate-platform-old.png](assets/bulk-wave-07/stages/timekeepers-gate-platform-old.png) — 1855 × 848 — SHA-256 `8e72287b0064be6ebe878f48c23673750903ae8d55f9d15b5f4910e44ea37f8f`.

Proposition : [assets/bulk-wave-07/stages/timekeepers-gate-platform-candidate.png](assets/bulk-wave-07/stages/timekeepers-gate-platform-candidate.png) — 1672 × 941 — SHA-256 `68e732f3f8843d2eca322fb5038fe23363afa6cb809eee89d41596b44491cee5`.

### Références et limites

- [assets/bulk-wave-07/stages/stargate-reference-10.jpg](assets/bulk-wave-07/stages/stargate-reference-10.jpg) : Publisher-distributed native screenshot10 from Stargate: Timekeepers. Exact visible environment reference, not proof of unseen geometry. HUD, player and overlays excluded from the generated study.. SHA-256 `4f9b751bda0d305afd9404dd11024c7189c468ea8e43f92bfddefa702a822cd1`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1523650/ss_343bfecb5716e909895ac98444188267ebb5bd6d.1920x1080.jpg?t=1729693400.

### Preuves et revue

- Old source public/backgrounds/stargate-rpg-openai.png byte-identical to Git blob 64d927db925757b0b0736187fc984215a2ff152e at 2e318811f3f27afe67edb4923aec65fd60f1d36c.
- Supplied references inspected natively before generation. Old project image is retained for comparison, never used as scene authority.
- No canonical1:1 approval, no gameplay map or collision integration.
- Scene is constrained by supplied view; off-camera topology is not established.
- Rampe, anneau, obélisques et plateforme givrée reprennentTimekeepers. Unités, cercles, textes et minimap supprimés.
- Glyphes, chevrons et connexions à revoir. Ne pas annoncerSGC/Atlantis; pas de téléportation jouable intégrée.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Source-specific environment study for Multiverse Breach developer review.\n",
  "SUBJECT AND VERSION: Porte des étoiles — plateforme de Timekeepers. Stargate: Timekeepers (2024), publisher screenshot10, active gate platform in snowy alien base. This is not SGC or Atlantis; exact mission location pending.\n",
  "VISIBLE SOURCE CONTRACT: High three-quarter tactical view of broad grey ice-dusted metal/concrete landing pad with an active circular Stargate at the upper-right center, rippling electric blue event horizon, a straight rectangular ramp approaching it from lower-left, two tall slender dark obelisks framing gate, small round dial pedestal to the right of ramp, cargo crates and barrels to the left, low railings. Keep the ring front/back depth correct, remove all units, selection circles, minimap and game HUD.\n",
  "CAMERA: A readable wide environment matching the supplied environment proportions and view direction. Retain major structural proportions, materials, period, color relationships and the location's recognizable silhouette. A visible solid foreground route must follow the source geometry; preserve real pits, heights and barriers.\n",
  "ART DIRECTION: Polished 2D game environment illustration, clear deliberate shapes, coherent source-world lighting, detailed controlled surfaces. Preserve the architecture of the source edition, do not substitute a generic mood from the franchise. Only attached genuine source screenshots establish identity; historical project art is deliberately not an input.\n",
  "OUTPUT: One opaque landscape PNG around1536x1024. One scene, no panels or collage, no UI, no lettering, no captions or logo, no border, no game characters or creatures, no human silhouettes, no weapons held in first person, no combat effects. Remove characters and HUD from the reference while retaining the real environment. Stored empty suits and fixed architectural statues are scene props where explicitly described.\n",
  "ACCEPTANCE: Floor/standing surfaces must be clear and physically grounded, with low-clutter staging. Keep the exact supplied place and continuity. This image is a visual study; measured one-to-one playable topology, separated parallax layers and collision are not established by this illustration."
]
```

## La Paroisse — pont routier — Left 4 Dead

Identité : `w07-stage-parish-bridge`. Continuité : Left4Dead2 (2009), The Parish bridge finale, publisher screenshot8, bridge span visible from vehicle roofs..

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-stage-parish-bridge). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/stages/parish-bridge-old.webp](assets/bulk-wave-07/stages/parish-bridge-old.webp) — 1672 × 941 — SHA-256 `fb189dc552d0286c430141c14b041447a6f361987bdbeee8cd9d015f8a6f2acb`.

Proposition : [assets/bulk-wave-07/stages/parish-bridge-candidate.png](assets/bulk-wave-07/stages/parish-bridge-candidate.png) — 1585 × 992 — SHA-256 `9a7bc86e89d3d5e318f3c17f136d4b5e68c0086fdfd046bf2b0760907c9d39b6`.

### Références et limites

- [assets/bulk-wave-07/stages/left4dead2-reference-8.jpg](assets/bulk-wave-07/stages/left4dead2-reference-8.jpg) : Publisher-distributed native screenshot8 from Left 4 Dead 2. Exact visible environment reference, not proof of unseen geometry. HUD, player and overlays excluded from the generated study.. SHA-256 `94bfa62e90452c4b267e1b33c8f77708f64e4d71758c304dc93dd2f9385aac75`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/550/ss_67275710127ce20b62015718dbf84147fde7fc17.1920x1080.jpg?t=1772742214.

### Preuves et revue

- Old source DLC/Left4Dead/assets/backgrounds/lore-stages/left-4-dead/rpg.webp byte-identical to Git blob aeec09eb2b5b8918daf742c913ed41793d53906b at 2e318811f3f27afe67edb4923aec65fd60f1d36c.
- Supplied references inspected natively before generation. Old project image is retained for comparison, never used as scene authority.
- No canonical1:1 approval, no gameplay map or collision integration.
- Scene is constrained by supplied view; off-camera topology is not established.
- Pont routier, travée, véhicules bloqués et brume suivent le finalParishL4D2. Survivants et infectés retirés.
- Premier plan principalement toit de camion; cette image ne prouve pas une route de course continue. Écarts et sections détruites à mesurer.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Source-specific environment study for Multiverse Breach developer review.\n",
  "SUBJECT AND VERSION: La Paroisse — pont routier. Left4Dead2 (2009), The Parish bridge finale, publisher screenshot8, bridge span visible from vehicle roofs.\n",
  "VISIBLE SOURCE CONTRACT: Damaged green-grey steel truss highway bridge, massive cross-braced lifting span ahead with a stranded truck at its lip, jammed road below with abandoned tanker and cars, warm pale morning haze over bare trees and distant horizon. Empty road/vehicle-top staging across lower foreground, coherent guardrails and bridge beams; remove survivors, infected, corpses, jets, muzzle flashes and flames. Preserve the heavy transport bridge silhouette, not a narrow rope suspension bridge.\n",
  "CAMERA: A readable wide environment matching the supplied environment proportions and view direction. Retain major structural proportions, materials, period, color relationships and the location's recognizable silhouette. A visible solid foreground route must follow the source geometry; preserve real pits, heights and barriers.\n",
  "ART DIRECTION: Polished 2D game environment illustration, clear deliberate shapes, coherent source-world lighting, detailed controlled surfaces. Preserve the architecture of the source edition, do not substitute a generic mood from the franchise. Only attached genuine source screenshots establish identity; historical project art is deliberately not an input.\n",
  "OUTPUT: One opaque landscape PNG around1536x1024. One scene, no panels or collage, no UI, no lettering, no captions or logo, no border, no game characters or creatures, no human silhouettes, no weapons held in first person, no combat effects. Remove characters and HUD from the reference while retaining the real environment. Stored empty suits and fixed architectural statues are scene props where explicitly described.\n",
  "ACCEPTANCE: Floor/standing surfaces must be clear and physically grounded, with low-clutter staging. Keep the exact supplied place and continuity. This image is a visual study; measured one-to-one playable topology, separated parallax layers and collision are not established by this illustration."
]
```

## Illium — terrasse au couchant — Mass Effect

Identité : `w07-stage-ilium-sunset-terrace`. Continuité : MassEffect2 (2010), publisher screenshot2, Illium/Nos Astra skyline panorama. Exact terrace connectivity outside frame pending..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-stage-ilium-sunset-terrace). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/stages/ilium-sunset-terrace-old.png](assets/bulk-wave-07/stages/ilium-sunset-terrace-old.png) — 1855 × 848 — SHA-256 `b6c5b44f6a30a21b90159a004d0543b704acc93e8667b5afa6effa6f97acd2af`.

Proposition : [assets/bulk-wave-07/stages/ilium-sunset-terrace-candidate.png](assets/bulk-wave-07/stages/ilium-sunset-terrace-candidate.png) — 1536 × 1024 — SHA-256 `2891d53c2a795d5ba9fe15d757d5eabfa2d80c0987ecae55b43a06fbd6e0133d`.

### Références et limites

- [assets/bulk-wave-07/stages/mass-effect2-reference-2.jpg](assets/bulk-wave-07/stages/mass-effect2-reference-2.jpg) : Publisher-distributed native screenshot2 from Mass Effect 2 (2010 Edition). Exact visible environment reference, not proof of unseen geometry. HUD, player and overlays excluded from the generated study.. SHA-256 `9ebd24053302083bbbb24d76772bb3e6f311583a639dd78ef919f51748828189`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/24980/ss_e6aefc7a5e88c2a26061270ff91dfbed3938e196.1920x1080.jpg?t=1684169109.

### Preuves et revue

- Old source DLC/MassEffect/assets/backgrounds/mass-effect-tactics-openai.png byte-identical to Git blob 65859036fe5804191e081d6baa665ee56101e161 at 2e318811f3f27afe67edb4923aec65fd60f1d36c.
- Supplied references inspected natively before generation. Old project image is retained for comparison, never used as scene authority.
- No canonical1:1 approval, no gameplay map or collision integration.
- Scene is constrained by supplied view; off-camera topology is not established.
- Tours violettes, lumière magenta, soleil et arc diagonal suiventIlliumME2. Terrasse développée au premier plan.
- Terrasse ajoutée extrapolée, pas le tracé completNosAstra. Distances des tours et détails des garde-corps interprétés.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Source-specific environment study for Multiverse Breach developer review.\n",
  "SUBJECT AND VERSION: Illium — terrasse au couchant. MassEffect2 (2010), publisher screenshot2, Illium/Nos Astra skyline panorama. Exact terrace connectivity outside frame pending.\n",
  "VISIBLE SOURCE CONTRACT: Purple and indigo futuristic city at sunset, tall narrow smooth cylindrical and wedge towers, stacked magenta horizontal lights on a central tower, massive sweeping elevated transit/architectural arc entering diagonally from upper-right, small paved balcony and rail visible beneath at lower-right, orange sun low near center-right. Keep the skyline shapes and the terrace grounded; expand only enough foreground balcony for a clear staging strip. This is a limited view study, do not invent a full Nos Astra map.\n",
  "CAMERA: A readable wide environment matching the supplied environment proportions and view direction. Retain major structural proportions, materials, period, color relationships and the location's recognizable silhouette. A visible solid foreground route must follow the source geometry; preserve real pits, heights and barriers.\n",
  "ART DIRECTION: Polished 2D game environment illustration, clear deliberate shapes, coherent source-world lighting, detailed controlled surfaces. Preserve the architecture of the source edition, do not substitute a generic mood from the franchise. Only attached genuine source screenshots establish identity; historical project art is deliberately not an input.\n",
  "OUTPUT: One opaque landscape PNG around1536x1024. One scene, no panels or collage, no UI, no lettering, no captions or logo, no border, no game characters or creatures, no human silhouettes, no weapons held in first person, no combat effects. Remove characters and HUD from the reference while retaining the real environment. Stored empty suits and fixed architectural statues are scene props where explicitly described.\n",
  "ACCEPTANCE: Floor/standing surfaces must be clear and physically grounded, with low-clutter staging. Keep the exact supplied place and continuity. This image is a visual study; measured one-to-one playable topology, separated parallax layers and collision are not established by this illustration."
]
```

## Domaine Baker — hall principal — Resident Evil

Identité : `w07-stage-baker-main-hall`. Continuité : ResidentEvil7 Biohazard (2017), publisher screenshot2, Baker main-house entrance hall..

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-stage-baker-main-hall). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/stages/baker-main-hall-old.png](assets/bulk-wave-07/stages/baker-main-hall-old.png) — 1855 × 848 — SHA-256 `6e8093386e3debe79323ae9d64623a19480cba6d552a9cd18322aaf48526f4f4`.

Proposition : [assets/bulk-wave-07/stages/baker-main-hall-candidate.png](assets/bulk-wave-07/stages/baker-main-hall-candidate.png) — 1536 × 1024 — SHA-256 `def66924758c01370658665cf95dc418efedfc0ee82188a5781c2e1d04216bed`.

### Références et limites

- [assets/bulk-wave-07/stages/re7-reference-2.jpg](assets/bulk-wave-07/stages/re7-reference-2.jpg) : Publisher-distributed native screenshot2 from Resident Evil 7 Biohazard. Exact visible environment reference, not proof of unseen geometry. HUD, player and overlays excluded from the generated study.. SHA-256 `2b6abb17ee3aeaaff23aa9120e10e9137fbd8d9bc52e3f324cbb2e63cfdf2b84`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/418370/ss_4ba2efde83e86ad41dd962b6802c45029efbe75d.1920x1080.jpg?t=1778464947.

### Preuves et revue

- Old source public/backgrounds/resident-evil-tactics-openai.png byte-identical to Git blob 10fb35a849046f958833336460aa9118981f88c6 at 2e318811f3f27afe67edb4923aec65fd60f1d36c.
- Supplied references inspected natively before generation. Old project image is retained for comparison, never used as scene authority.
- No canonical1:1 approval, no gameplay map or collision integration.
- Scene is constrained by supplied view; off-camera topology is not established.
- Coursives courbes, ventilateur, fenêtre, parquet et horloge suivent le hallBakerRE7. Aucun mélangeRPD.
- Meubles, fissures et raccords de coursive illustrés. Aucun accès de porte ou puzzle fonctionnel.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Source-specific environment study for Multiverse Breach developer review.\n",
  "SUBJECT AND VERSION: Domaine Baker — hall principal. ResidentEvil7 Biohazard (2017), publisher screenshot2, Baker main-house entrance hall.\n",
  "VISIBLE SOURCE CONTRACT: Derelict two-storey Louisiana house main hall, worn dark timber floorboards, paired curved balcony/stair edges above, hanging ceiling fan near camera, dusty tall multi-pane rear window casting white shafts of light, chandelier, faded wallpaper and timber paneling, old chairs and small side tables, grandfather clock to the right. Keep the intimate domestic proportions and continuous timber floor, no police-desk or RPD statue. Empty room, no people, blood or creatures.\n",
  "CAMERA: A readable wide environment matching the supplied environment proportions and view direction. Retain major structural proportions, materials, period, color relationships and the location's recognizable silhouette. A visible solid foreground route must follow the source geometry; preserve real pits, heights and barriers.\n",
  "ART DIRECTION: Polished 2D game environment illustration, clear deliberate shapes, coherent source-world lighting, detailed controlled surfaces. Preserve the architecture of the source edition, do not substitute a generic mood from the franchise. Only attached genuine source screenshots establish identity; historical project art is deliberately not an input.\n",
  "OUTPUT: One opaque landscape PNG around1536x1024. One scene, no panels or collage, no UI, no lettering, no captions or logo, no border, no game characters or creatures, no human silhouettes, no weapons held in first person, no combat effects. Remove characters and HUD from the reference while retaining the real environment. Stored empty suits and fixed architectural statues are scene props where explicitly described.\n",
  "ACCEPTANCE: Floor/standing surfaces must be clear and physically grounded, with low-clutter staging. Keep the exact supplied place and continuity. This image is a visual study; measured one-to-one playable topology, separated parallax layers and collision are not established by this illustration."
]
```

## Ibis — galerie de contrôle — Dino Crisis

Identité : `w07-stage-ibi-control-gallery`. Continuité : DinoCrisis (1999), original low-poly graphics in 2026 PC release, publisher screenshot2, elevated industrial control gallery. Exact room label pending..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w07-stage-ibi-control-gallery). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-07/stages/ibi-control-gallery-old.png](assets/bulk-wave-07/stages/ibi-control-gallery-old.png) — 1855 × 848 — SHA-256 `884d1a929051d75dedf862c4feecb92b8f1293c40e5a0a01e4efc7eae43877f9`.

Proposition : [assets/bulk-wave-07/stages/ibi-control-gallery-candidate.png](assets/bulk-wave-07/stages/ibi-control-gallery-candidate.png) — 1536 × 1024 — SHA-256 `503d13cfecd6d0e1d354c6b26199e2a305daa361514621ac08873553697feed8`.

### Références et limites

- [assets/bulk-wave-07/stages/dino-reference-2.jpg](assets/bulk-wave-07/stages/dino-reference-2.jpg) : Publisher-distributed native screenshot2 from Dino Crisis. Exact visible environment reference, not proof of unseen geometry. HUD, player and overlays excluded from the generated study.. SHA-256 `362bbc0e0a661931a3af46f4740f56510f45e469853fc8f554e8a0e8150d656d`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4249130/dc0239a666b467b40b10a5c7697ce31fcb3b6be6/ss_dc0239a666b467b40b10a5c7697ce31fcb3b6be6.1920x1080.jpg?t=1784794011.

### Preuves et revue

- Old source DLC/DinoCrisis/assets/backgrounds/dino-crisis-smash-openai.png byte-identical to Git blob d56f89c3c8b2205efb3927ffa430b37cc5be1996 at 2e318811f3f27afe67edb4923aec65fd60f1d36c.
- Supplied references inspected natively before generation. Old project image is retained for comparison, never used as scene authority.
- No canonical1:1 approval, no gameplay map or collision integration.
- Scene is constrained by supplied view; off-camera topology is not established.
- Galerie en hauteur, consolesCRT, dalles lumineuses et tubes suiventDinoCrisisoriginal. Regina retirée; aucun nouvel hologramme.
- Motifs de moniteurs et conduites interprétés. Nom de salle et portes horschamp en attente; ce PNG ne crée pas un niveau3D.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Source-specific environment study for Multiverse Breach developer review.\n",
  "SUBJECT AND VERSION: Ibis — galerie de contrôle. DinoCrisis (1999), original low-poly graphics in 2026 PC release, publisher screenshot2, elevated industrial control gallery. Exact room label pending.\n",
  "VISIBLE SOURCE CONTRACT: Fixed elevated three-quarter camera, long grey-green industrial console wall on the left with several embedded green and cyan CRT monitors, raised walkway with a row of luminous rectangular floor strips, thin steel railing to the right above a deep industrial shaft, chunky sloping support panels and exposed pipes on the far wall. Keep original angular PS1 architecture; remove Regina, sprite shadows and raster game overlays. No modern holographic touchscreens or dinosaur decoration.\n",
  "CAMERA: A readable wide environment matching the supplied environment proportions and view direction. Retain major structural proportions, materials, period, color relationships and the location's recognizable silhouette. A visible solid foreground route must follow the source geometry; preserve real pits, heights and barriers.\n",
  "ART DIRECTION: Polished 2D game environment illustration, clear deliberate shapes, coherent source-world lighting, detailed controlled surfaces. Preserve the architecture of the source edition, do not substitute a generic mood from the franchise. Only attached genuine source screenshots establish identity; historical project art is deliberately not an input.\n",
  "OUTPUT: One opaque landscape PNG around1536x1024. One scene, no panels or collage, no UI, no lettering, no captions or logo, no border, no game characters or creatures, no human silhouettes, no weapons held in first person, no combat effects. Remove characters and HUD from the reference while retaining the real environment. Stored empty suits and fixed architectural statues are scene props where explicitly described.\n",
  "ACCEPTANCE: Floor/standing surfaces must be clear and physically grounded, with low-clutter staging. Keep the exact supplied place and continuity. This image is a visual study; measured one-to-one playable topology, separated parallax layers and collision are not established by this illustration."
]
```
