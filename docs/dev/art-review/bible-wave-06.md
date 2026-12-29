# Bible de production — grands lots, vague 06

Source du jeu examinée : `de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67`.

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
| missing-characters | 24 | 13 | 11 | 13 | 0 | 0 |
| character-repairs | 24 | 21 | 3 | 21 | 0 | 0 |
| stage-repairs | 16 | 16 | 0 | 16 | 0 | 0 |

## Critères communs

- Verrouiller le personnage, l’opus, l’époque et la tenue avant toute production.
- Lire silhouette, proportions, visage, équipement et matériaux à la taille native puis à 72 px.
- Vérifier alpha réel, cadrage et appui ; produire les animations et ancrages séparément.
- Pour un stage, contrôler architecture, matériaux, sol lisible, itinéraires et zones de combat.
- Mesurer la carte, ses collisions, ses accès et ses performances dans le mode concerné.
- Garder les références partielles et les refus explicites ; aucun changement de fournisseur pour contourner un refus.
- Toute approbation 1:1 et toute intégration nécessitent une revue supplémentaire documentée.

Appels consignés : 66. PNG de génération conservés, essais compris : 51.

Une cible dotée d’un PNG courant compte une fois dans la production, même si une correction a été nécessaire.

## Maul — Star Wars

Identité : `w06-missing-darth-maul-assassin`. Continuité : Solo: A Star Wars Story (2018), Ray Park/Darth Maul, hooded Crimson Dawn appearance with mechanical legs.

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=w06-missing-darth-maul-assassin). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

- [assets/bulk-wave-06/missing/references/darth-maul-assassin-source.jpg](assets/bulk-wave-06/missing/references/darth-maul-assassin-source.jpg) : Fullbody reference shows horned red-and-black tattooed face under black hood, dark fitted layers, split black long outer skirt, plainly mechanical metal feet and double-ended red lightsaber. Preserve this2018 design; no PhantomMenace1999 organic boots.. SHA-256 `79dd46f92c95ac6abe5d3511df3ddcbef1c0448c8a0cc0bb306120127c3401da`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/b/bb/MaulStarWars.jpg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/star-wars/darth-maul-assassin.png", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "scope": "Exact currently resolved runtime path absent; does not claim that all images of this identity are absent."}
- {"code": "REFERENCE_SOURCE_PAGE", "src": "assets/bulk-wave-06/missing/references/darth-maul-assassin-source-page.html.source.txt", "url": "https://en.wikipedia.org/wiki/Darth_Maul", "sha256": "7b5d7ef762ec9315f113b9f56a658826427420f075aee03e6bb64046762880ec", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/darth-maul-assassin-source-page.html", "archivedContentType": "text/plain"}
- {"code": "REFERENCE_IMAGE_PROVENANCE", "src": "assets/bulk-wave-06/missing/references/darth-maul-assassin-image-provenance.html.source.txt", "url": "https://en.wikipedia.org/wiki/File:MaulStarWars.jpg", "sha256": "dcf547459c6b8d2c85faa79ea84fa8089dbb94b4750642720d1eee577e5f5526", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/darth-maul-assassin-image-provenance.html", "archivedContentType": "text/plain"}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "Solo: A Star Wars Story (2018), Ray Park/Darth Maul, hooded Crimson Dawn appearance with mechanical legs", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "This gallery production chooses the stated precise visual incarnation from inspected image evidence. When active incarnation is blank, it is not a recovered or already locked game declaration."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-06/missing/source-documents/DLC/StarWars/data/enemies.js", "sourcePath": "DLC/StarWars/data/enemies.js", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "gitBlob": "87c822fdf70718a7aaaf3d9802ca8b82e97d36f4", "sha256": "8b17c05da70ddff1525ab1fdb5dc1c895cd98ccd6f7781a82eeceaf6f0784076", "scope": "Exact current source file declaring this encounter identity. Chosen production image edition is separate from any missing game incarnation."}
- Source image directly inspected before generation, with exact edition explicitly chosen. A source portrait is not a fullbody turnaround; limits in the observed contract remain open.
- One static development pose; no runtime binding repaired and no animation produced.
- Production target chosen from the inspected source image. Active game incarnation: UNSPECIFIED. This does not amend game canon or source contracts.
- Tool output refused; no image exists for this attempt and no relaunch/provider substitution was performed.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 6a84a11a-d29d-4cff-ae48-fe8f42a7b671.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose 2D gameplay sprite of Maul. Exact locked source: Solo: A Star Wars Story (2018), Ray Park/Darth Maul, hooded Crimson Dawn appearance with mechanical legs.\n",
  "Use the attached real published reference for this named character, source costume, palette, facial anatomy and body model. Observed reference contract: Fullbody reference shows horned red-and-black tattooed face under black hood, dark fitted layers, split black long outer skirt, plainly mechanical metal feet and double-ended red lightsaber. Preserve this2018 design; no PhantomMenace1999 organic boots.\n",
  "CAMERA/POSE: clean orthographic three-quarter side view facing screen right, neutral idle. Exactly one complete character/object, with all feet, tail, hat, weapon and clothing fully visible. Faithful source anatomy and proportions, polished clean hand-painted2D game shading and crisp contour, clear silhouette at72px display height. Source linework may be translated into game-art shading, identity and costume must stay fixed.\n",
  "CRITICAL CANVAS LOCK: use a1024x1024 TRANSPARENT canvas. Make the ENTIRE subject small enough to fit inside the CENTRAL70PERCENT square: all visible pixels, hair, feet, tail, scythe/guitar/lightsaber tips and accessories must lie between15% and85% of canvas width and height. Leave at least12% genuinely empty transparent margin on EVERY side. Do NOT zoom to fill the canvas. No cropping, no detached fragment, no second pose, no grid.\n",
  "No scenery, ground plane, pedestal, drop shadow, fog, smoke, ambient glow, outline halo, signature, caption, poster text or UI. Authentic clean alpha, no white matte or checkerboard. One static pose only; no claim of animation. Keep reference image’s background, people/other characters and text out. This is a development candidate requiring later native-scale/source-model review. Do not add crossover costume or invented equipment."
]
```

## Count Dooku — Star Wars

Identité : `w06-missing-count-dooku-sith-lord`. Continuité : Star Wars EpisodeII: Attack of the Clones (2002), Christopher Lee/Count Dooku.

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=w06-missing-count-dooku-sith-lord). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

- [assets/bulk-wave-06/missing/references/count-dooku-sith-lord-source.png](assets/bulk-wave-06/missing/references/count-dooku-sith-lord-source.png) : Reference shows elderly white-haired and white-bearded Christopher Lee, black tunic and trousers, broad brown belt, dark brown cape with chain clasp, black boots and curved lightsaber hilt at hip. Neutral idle; no theatrical red energy effects.. SHA-256 `d06f1d078b82475e75df9d341812bec1a8e4f7ee2b7105b6ddaba4110b3d4493`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/5/58/Count_Dooku_%28Christopher_Lee%29.png.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/star-wars/count-dooku-sith-lord.png", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "scope": "Exact currently resolved runtime path absent; does not claim that all images of this identity are absent."}
- {"code": "REFERENCE_SOURCE_PAGE", "src": "assets/bulk-wave-06/missing/references/count-dooku-sith-lord-source-page.html.source.txt", "url": "https://en.wikipedia.org/wiki/Count_Dooku", "sha256": "ad662b8ae245ea3791c50dc83c2f259c03b97f7fe3a507194eb3a05a1e4d4ae0", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/count-dooku-sith-lord-source-page.html", "archivedContentType": "text/plain"}
- {"code": "REFERENCE_IMAGE_PROVENANCE", "src": "assets/bulk-wave-06/missing/references/count-dooku-sith-lord-image-provenance.html.source.txt", "url": "https://en.wikipedia.org/wiki/File:Count_Dooku_%28Christopher_Lee%29.png", "sha256": "34f5a2e454afff9867b062c6cb25e8452fda247042c7c8c3e99e20e3a831e5bc", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/count-dooku-sith-lord-image-provenance.html", "archivedContentType": "text/plain"}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "Star Wars EpisodeII: Attack of the Clones (2002), Christopher Lee/Count Dooku", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "This gallery production chooses the stated precise visual incarnation from inspected image evidence. When active incarnation is blank, it is not a recovered or already locked game declaration."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-06/missing/source-documents/DLC/StarWars/data/enemies.js", "sourcePath": "DLC/StarWars/data/enemies.js", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "gitBlob": "87c822fdf70718a7aaaf3d9802ca8b82e97d36f4", "sha256": "8b17c05da70ddff1525ab1fdb5dc1c895cd98ccd6f7781a82eeceaf6f0784076", "scope": "Exact current source file declaring this encounter identity. Chosen production image edition is separate from any missing game incarnation."}
- Source image directly inspected before generation, with exact edition explicitly chosen. A source portrait is not a fullbody turnaround; limits in the observed contract remain open.
- One static development pose; no runtime binding repaired and no animation produced.
- Production target chosen from the inspected source image. Active game incarnation: UNSPECIFIED. This does not amend game canon or source contracts.
- Tool output refused; no image exists for this attempt and no relaunch/provider substitution was performed.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 5d4354c5-1476-4114-8013-658b8876925d.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose 2D gameplay sprite of Count Dooku. Exact locked source: Star Wars EpisodeII: Attack of the Clones (2002), Christopher Lee/Count Dooku.\n",
  "Use the attached real published reference for this named character, source costume, palette, facial anatomy and body model. Observed reference contract: Reference shows elderly white-haired and white-bearded Christopher Lee, black tunic and trousers, broad brown belt, dark brown cape with chain clasp, black boots and curved lightsaber hilt at hip. Neutral idle; no theatrical red energy effects.\n",
  "CAMERA/POSE: clean orthographic three-quarter side view facing screen right, neutral idle. Exactly one complete character/object, with all feet, tail, hat, weapon and clothing fully visible. Faithful source anatomy and proportions, polished clean hand-painted2D game shading and crisp contour, clear silhouette at72px display height. Source linework may be translated into game-art shading, identity and costume must stay fixed.\n",
  "CRITICAL CANVAS LOCK: use a1024x1024 TRANSPARENT canvas. Make the ENTIRE subject small enough to fit inside the CENTRAL70PERCENT square: all visible pixels, hair, feet, tail, scythe/guitar/lightsaber tips and accessories must lie between15% and85% of canvas width and height. Leave at least12% genuinely empty transparent margin on EVERY side. Do NOT zoom to fill the canvas. No cropping, no detached fragment, no second pose, no grid.\n",
  "No scenery, ground plane, pedestal, drop shadow, fog, smoke, ambient glow, outline halo, signature, caption, poster text or UI. Authentic clean alpha, no white matte or checkerboard. One static pose only; no claim of animation. Keep reference image’s background, people/other characters and text out. This is a development candidate requiring later native-scale/source-model review. Do not add crossover costume or invented equipment."
]
```

## Emperor Palpatine — Star Wars

Identité : `w06-missing-emperor-palpatine`. Continuité : Star Wars EpisodeVI: Return of the Jedi (1983), Ian McDiarmid/Emperor Palpatine.

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=w06-missing-emperor-palpatine). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

- [assets/bulk-wave-06/missing/references/emperor-palpatine-source.png](assets/bulk-wave-06/missing/references/emperor-palpatine-source.png) : Reference shows aged pale deeply lined face, yellow eyes and heavy black hood. Long plain black hooded robe and enclosed black footwear; no red RevengeOfSith costume, no2019 life-support crane. Face/head directly referenced; lower robe/feet not visible in photo and must remain conservative.. SHA-256 `5dc6c1503af55e456fa455cf8a7fd9444136c5ae00678403593eca5626fd67c7`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/8/8f/Emperor_RotJ.png.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/star-wars/emperor-palpatine.png", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "scope": "Exact currently resolved runtime path absent; does not claim that all images of this identity are absent."}
- {"code": "REFERENCE_SOURCE_PAGE", "src": "assets/bulk-wave-06/missing/references/emperor-palpatine-source-page.html.source.txt", "url": "https://en.wikipedia.org/wiki/Palpatine", "sha256": "48af265120281a175e4aad156fd9d303080e831348e7187b09bfe2e48bbac161", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/emperor-palpatine-source-page.html", "archivedContentType": "text/plain"}
- {"code": "REFERENCE_IMAGE_PROVENANCE", "src": "assets/bulk-wave-06/missing/references/emperor-palpatine-image-provenance.html.source.txt", "url": "https://en.wikipedia.org/wiki/File:Emperor_RotJ.png", "sha256": "d9c7fa9e65e0a093b2bef89947b82f8a2f47c7ff61a7724346499b765f0c7620", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/emperor-palpatine-image-provenance.html", "archivedContentType": "text/plain"}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "Star Wars EpisodeVI: Return of the Jedi (1983), Ian McDiarmid/Emperor Palpatine", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "This gallery production chooses the stated precise visual incarnation from inspected image evidence. When active incarnation is blank, it is not a recovered or already locked game declaration."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-06/missing/source-documents/DLC/StarWars/data/enemies.js", "sourcePath": "DLC/StarWars/data/enemies.js", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "gitBlob": "87c822fdf70718a7aaaf3d9802ca8b82e97d36f4", "sha256": "8b17c05da70ddff1525ab1fdb5dc1c895cd98ccd6f7781a82eeceaf6f0784076", "scope": "Exact current source file declaring this encounter identity. Chosen production image edition is separate from any missing game incarnation."}
- Source image directly inspected before generation, with exact edition explicitly chosen. A source portrait is not a fullbody turnaround; limits in the observed contract remain open.
- One static development pose; no runtime binding repaired and no animation produced.
- Production target chosen from the inspected source image. Active game incarnation: UNSPECIFIED. This does not amend game canon or source contracts.
- Tool output refused; no image exists for this attempt and no relaunch/provider substitution was performed.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 51f9278f-cd64-4c68-b6e0-66835a513063.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose 2D gameplay sprite of Emperor Palpatine. Exact locked source: Star Wars EpisodeVI: Return of the Jedi (1983), Ian McDiarmid/Emperor Palpatine.\n",
  "Use the attached real published reference for this named character, source costume, palette, facial anatomy and body model. Observed reference contract: Reference shows aged pale deeply lined face, yellow eyes and heavy black hood. Long plain black hooded robe and enclosed black footwear; no red RevengeOfSith costume, no2019 life-support crane. Face/head directly referenced; lower robe/feet not visible in photo and must remain conservative.\n",
  "CAMERA/POSE: clean orthographic three-quarter side view facing screen right, neutral idle. Exactly one complete character/object, with all feet, tail, hat, weapon and clothing fully visible. Faithful source anatomy and proportions, polished clean hand-painted2D game shading and crisp contour, clear silhouette at72px display height. Source linework may be translated into game-art shading, identity and costume must stay fixed.\n",
  "CRITICAL CANVAS LOCK: use a1024x1024 TRANSPARENT canvas. Make the ENTIRE subject small enough to fit inside the CENTRAL70PERCENT square: all visible pixels, hair, feet, tail, scythe/guitar/lightsaber tips and accessories must lie between15% and85% of canvas width and height. Leave at least12% genuinely empty transparent margin on EVERY side. Do NOT zoom to fill the canvas. No cropping, no detached fragment, no second pose, no grid.\n",
  "No scenery, ground plane, pedestal, drop shadow, fog, smoke, ambient glow, outline halo, signature, caption, poster text or UI. Authentic clean alpha, no white matte or checkerboard. One static pose only; no claim of animation. Keep reference image’s background, people/other characters and text out. This is a development candidate requiring later native-scale/source-model review. Do not add crossover costume or invented equipment."
]
```

## Davy Jones — Pirates of the Caribbean

Identité : `w06-missing-davy-jones`. Continuité : Pirates of the Caribbean: Dead Man’s Chest (2006), Bill Nighy/Davy Jones pirate character-poster model.

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=w06-missing-davy-jones). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

- [assets/bulk-wave-06/missing/references/davy-jones-source.jpg](assets/bulk-wave-06/missing/references/davy-jones-source.jpg) : Reference shows full pirate body: barnacled tricorn hat, beige tentacle beard, sea-encrusted long dark coat, one large lobster-claw hand, one ordinary tentacled hand, uneven crablike leg/foot. Preserve asymmetric anatomy exactly. No human beard or generic octopus-man redesign.. SHA-256 `eb4e5ce00f6f830129b20a11b9c66e1d2f44ae001451fbb28c2ea6dd46b6a180`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/e/ec/Piratedavyjones.JPG.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/pirates-of-the-caribbean/davy-jones.png", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "scope": "Exact currently resolved runtime path absent; does not claim that all images of this identity are absent."}
- {"code": "REFERENCE_SOURCE_PAGE", "src": "assets/bulk-wave-06/missing/references/davy-jones-source-page.html.source.txt", "url": "https://en.wikipedia.org/wiki/Davy_Jones_%28Pirates_of_the_Caribbean%29", "sha256": "debb5413e7578a8d9d8c18062ce45b35646c1b7bbea78a3a0785b3caa30a6f23", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/davy-jones-source-page.html", "archivedContentType": "text/plain"}
- {"code": "REFERENCE_IMAGE_PROVENANCE", "src": "assets/bulk-wave-06/missing/references/davy-jones-image-provenance.html.source.txt", "url": "https://en.wikipedia.org/wiki/File:Piratedavyjones.JPG", "sha256": "6872fae36945adb7779f8874db2d7803b208c8d00ff58ebef2e59dd746b6fdeb", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/davy-jones-image-provenance.html", "archivedContentType": "text/plain"}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "Pirates of the Caribbean: Dead Man’s Chest (2006), Bill Nighy/Davy Jones pirate character-poster model", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "This gallery production chooses the stated precise visual incarnation from inspected image evidence. When active incarnation is blank, it is not a recovered or already locked game declaration."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-06/missing/source-documents/DLC/PiratesOfTheCaribbean/data/canonicalArchiveLore.js", "sourcePath": "DLC/PiratesOfTheCaribbean/data/canonicalArchiveLore.js", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "gitBlob": "52b65e028c3e112e5712d644de25dbdfcb68c816", "sha256": "90f0b5e7bf23a67d029bcd8fc424e26b6ef5e8d63ab2661187dcf2c444d6f698", "scope": "Exact current source file declaring this encounter identity. Chosen production image edition is separate from any missing game incarnation."}
- Source image directly inspected before generation, with exact edition explicitly chosen. A source portrait is not a fullbody turnaround; limits in the observed contract remain open.
- One static development pose; no runtime binding repaired and no animation produced.
- Production target chosen from the inspected source image. Active game incarnation: UNSPECIFIED. This does not amend game canon or source contracts.
- Tool output refused; no image exists for this attempt and no relaunch/provider substitution was performed.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID ce3cb279-1932-4464-856b-823f64324b30.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose 2D gameplay sprite of Davy Jones. Exact locked source: Pirates of the Caribbean: Dead Man’s Chest (2006), Bill Nighy/Davy Jones pirate character-poster model.\n",
  "Use the attached real published reference for this named character, source costume, palette, facial anatomy and body model. Observed reference contract: Reference shows full pirate body: barnacled tricorn hat, beige tentacle beard, sea-encrusted long dark coat, one large lobster-claw hand, one ordinary tentacled hand, uneven crablike leg/foot. Preserve asymmetric anatomy exactly. No human beard or generic octopus-man redesign.\n",
  "CAMERA/POSE: clean orthographic three-quarter side view facing screen right, neutral idle. Exactly one complete character/object, with all feet, tail, hat, weapon and clothing fully visible. Faithful source anatomy and proportions, polished clean hand-painted2D game shading and crisp contour, clear silhouette at72px display height. Source linework may be translated into game-art shading, identity and costume must stay fixed.\n",
  "CRITICAL CANVAS LOCK: use a1024x1024 TRANSPARENT canvas. Make the ENTIRE subject small enough to fit inside the CENTRAL70PERCENT square: all visible pixels, hair, feet, tail, scythe/guitar/lightsaber tips and accessories must lie between15% and85% of canvas width and height. Leave at least12% genuinely empty transparent margin on EVERY side. Do NOT zoom to fill the canvas. No cropping, no detached fragment, no second pose, no grid.\n",
  "No scenery, ground plane, pedestal, drop shadow, fog, smoke, ambient glow, outline halo, signature, caption, poster text or UI. Authentic clean alpha, no white matte or checkerboard. One static pose only; no claim of animation. Keep reference image’s background, people/other characters and text out. This is a development candidate requiring later native-scale/source-model review. Do not add crossover costume or invented equipment."
]
```

## Imhotep — The Mummy

Identité : `w06-missing-imhotep`. Continuité : The Mummy (1999), Arnold Vosloo/Imhotep fully regenerated human form.

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=w06-missing-imhotep). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

- [assets/bulk-wave-06/missing/references/imhotep-source.jpg](assets/bulk-wave-06/missing/references/imhotep-source.jpg) : Reference depicts bald adult Arnold Vosloo in open black-and-gold Egyptian priest robe and gold ornament/belt. Do not depict decomposing corpse or ScorpionKing. Head/torso directly evidenced; lower costume and sandals not shown, require later source review.. SHA-256 `919f1e640d8a8794845364ec82eb0290d7641df61428f861b016ab890bb8f8cb`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/f/f5/Arnold_Vosloo_The_Mummy.jpg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/the-mummy/imhotep.png", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "scope": "Exact currently resolved runtime path absent; does not claim that all images of this identity are absent."}
- {"code": "REFERENCE_SOURCE_PAGE", "src": "assets/bulk-wave-06/missing/references/imhotep-source-page.html.source.txt", "url": "https://en.wikipedia.org/wiki/Imhotep_%28The_Mummy%29", "sha256": "899e91b75f1082afd34bb823703a4039886d8baf28343cc0be7ba231c2098550", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/imhotep-source-page.html", "archivedContentType": "text/plain"}
- {"code": "REFERENCE_IMAGE_PROVENANCE", "src": "assets/bulk-wave-06/missing/references/imhotep-image-provenance.html.source.txt", "url": "https://en.wikipedia.org/wiki/File:Arnold_Vosloo_The_Mummy.jpg", "sha256": "06ad3b088af4946160a725a1e04a9891ec9ffe8e58c34e57edaac497588d6723", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/imhotep-image-provenance.html", "archivedContentType": "text/plain"}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "The Mummy (1999), Arnold Vosloo/Imhotep fully regenerated human form", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "This gallery production chooses the stated precise visual incarnation from inspected image evidence. When active incarnation is blank, it is not a recovered or already locked game declaration."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-06/missing/source-documents/DLC/TheMummy/data/expandedUniverses.js", "sourcePath": "DLC/TheMummy/data/expandedUniverses.js", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "gitBlob": "90e8f03c99cc8cfae66b8c3f7fa4fc77ccfcb4bc", "sha256": "a1c6c9e07ed7b0bc95293ad8475b8a033988ff49c8a901363a567f65f186b8c4", "scope": "Exact current source file declaring this encounter identity. Chosen production image edition is separate from any missing game incarnation."}
- Source image directly inspected before generation, with exact edition explicitly chosen. A source portrait is not a fullbody turnaround; limits in the observed contract remain open.
- One static development pose; no runtime binding repaired and no animation produced.
- Production target chosen from the inspected source image. Active game incarnation: UNSPECIFIED. This does not amend game canon or source contracts.
- Tool output refused; no image exists for this attempt and no relaunch/provider substitution was performed.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 380a37bc-4312-426e-a798-50818a687740.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose 2D gameplay sprite of Imhotep. Exact locked source: The Mummy (1999), Arnold Vosloo/Imhotep fully regenerated human form.\n",
  "Use the attached real published reference for this named character, source costume, palette, facial anatomy and body model. Observed reference contract: Reference depicts bald adult Arnold Vosloo in open black-and-gold Egyptian priest robe and gold ornament/belt. Do not depict decomposing corpse or ScorpionKing. Head/torso directly evidenced; lower costume and sandals not shown, require later source review.\n",
  "CAMERA/POSE: clean orthographic three-quarter side view facing screen right, neutral idle. Exactly one complete character/object, with all feet, tail, hat, weapon and clothing fully visible. Faithful source anatomy and proportions, polished clean hand-painted2D game shading and crisp contour, clear silhouette at72px display height. Source linework may be translated into game-art shading, identity and costume must stay fixed.\n",
  "CRITICAL CANVAS LOCK: use a1024x1024 TRANSPARENT canvas. Make the ENTIRE subject small enough to fit inside the CENTRAL70PERCENT square: all visible pixels, hair, feet, tail, scythe/guitar/lightsaber tips and accessories must lie between15% and85% of canvas width and height. Leave at least12% genuinely empty transparent margin on EVERY side. Do NOT zoom to fill the canvas. No cropping, no detached fragment, no second pose, no grid.\n",
  "No scenery, ground plane, pedestal, drop shadow, fog, smoke, ambient glow, outline halo, signature, caption, poster text or UI. Authentic clean alpha, no white matte or checkerboard. One static pose only; no claim of animation. Keep reference image’s background, people/other characters and text out. This is a development candidate requiring later native-scale/source-model review. Do not add crossover costume or invented equipment."
]
```

## Psycho Mantis — Metal Gear

Identité : `w06-missing-psycho-mantis-memory`. Continuité : Metal Gear Solid (1998), original Psycho Mantis concept-art model.

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-missing-psycho-mantis-memory). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-06/missing/psycho-mantis-memory-candidate.png](assets/bulk-wave-06/missing/psycho-mantis-memory-candidate.png) — 1254 × 1254 — SHA-256 `a5b7451a75e978092ef4b0e055ac4b5e4475b10bdc1af0869fb2dac7d5da9616`.

### Références et limites

- [assets/bulk-wave-06/missing/references/psycho-mantis-memory-source.webp](assets/bulk-wave-06/missing/references/psycho-mantis-memory-source.webp) : Reference directly shows slim fullbody figure in close-fitting dark grey restraint suit, black gloves and boots, buckled harness/straps and enclosed gas mask. Preserve body proportions and exact harness layout; no child MGSV appearance. Neutral standing pose, no levitating furniture.. SHA-256 `de460a2f65adbc7a08e7bf50ea3adb18f07ddb283bab0c8510f534d571df8ab6`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/a/a8/Psycho_Mantis_Artwork.webp.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/metal-gear/psycho-mantis-memory.png", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "scope": "Exact currently resolved runtime path absent; does not claim that all images of this identity are absent."}
- {"code": "REFERENCE_SOURCE_PAGE", "src": "assets/bulk-wave-06/missing/references/psycho-mantis-memory-source-page.html.source.txt", "url": "https://en.wikipedia.org/wiki/Psycho_Mantis", "sha256": "4315045c0d723735533989c89783566ad6c5a821bfba05499fb21b42386b3526", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/psycho-mantis-memory-source-page.html", "archivedContentType": "text/plain"}
- {"code": "REFERENCE_IMAGE_PROVENANCE", "src": "assets/bulk-wave-06/missing/references/psycho-mantis-memory-image-provenance.html.source.txt", "url": "https://en.wikipedia.org/wiki/File:Psycho_Mantis_Artwork.webp", "sha256": "f7eceb31da8e67a1cc9daeb9663f3782f762431938a930f8c8571b8dd64681fa", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/psycho-mantis-memory-image-provenance.html", "archivedContentType": "text/plain"}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "Metal Gear Solid (1998), original Psycho Mantis concept-art model", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "This gallery production chooses the stated precise visual incarnation from inspected image evidence. When active incarnation is blank, it is not a recovered or already locked game declaration."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-06/missing/source-documents/DLC/MetalGear/data/enemies.js", "sourcePath": "DLC/MetalGear/data/enemies.js", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "gitBlob": "d25a0ca727153bdfd05caaa15d08304afbb7e3a0", "sha256": "7b286e3a2246f6ea57f33e17c0d8e03492b7d96be64222161f49905af432700f", "scope": "Exact current source file declaring this encounter identity. Chosen production image edition is separate from any missing game incarnation."}
- Source image directly inspected before generation, with exact edition explicitly chosen. A source portrait is not a fullbody turnaround; limits in the observed contract remain open.
- One static development pose; no runtime binding repaired and no animation produced.
- Production target chosen from the inspected source image. Active game incarnation: UNSPECIFIED. This does not amend game canon or source contracts.
- Before generation, provenance page independently checked: description says official PsychoMantis artwork in MetalGearSolid, Konami/Kojima promotional material; visible gasmask adult model corresponds to MGS1998. MGSV child appearance explicitly excluded.
- At alpha>=128, silhouette clears8% on all sides. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.
- Native PNG and72px inspected: complete slender gasmask/strap silhouette and boots, no extra character. Harness/face-mask fine geometry and exact source palette are still unapproved.
- At alpha>=128, silhouette clears8% on all sides. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose 2D gameplay sprite of Psycho Mantis. Exact locked source: Metal Gear Solid (1998), original Psycho Mantis concept-art model.\n",
  "Use the attached real published reference for this named character, source costume, palette, facial anatomy and body model. Observed reference contract: Reference directly shows slim fullbody figure in close-fitting dark grey restraint suit, black gloves and boots, buckled harness/straps and enclosed gas mask. Preserve body proportions and exact harness layout; no child MGSV appearance. Neutral standing pose, no levitating furniture.\n",
  "CAMERA/POSE: clean orthographic three-quarter side view facing screen right, neutral idle. Exactly one complete character/object, with all feet, tail, hat, weapon and clothing fully visible. Faithful source anatomy and proportions, polished clean hand-painted2D game shading and crisp contour, clear silhouette at72px display height. Source linework may be translated into game-art shading, identity and costume must stay fixed.\n",
  "CRITICAL CANVAS LOCK: use a1024x1024 TRANSPARENT canvas. Make the ENTIRE subject small enough to fit inside the CENTRAL70PERCENT square: all visible pixels, hair, feet, tail, scythe/guitar/lightsaber tips and accessories must lie between15% and85% of canvas width and height. Leave at least12% genuinely empty transparent margin on EVERY side. Do NOT zoom to fill the canvas. No cropping, no detached fragment, no second pose, no grid.\n",
  "No scenery, ground plane, pedestal, drop shadow, fog, smoke, ambient glow, outline halo, signature, caption, poster text or UI. Authentic clean alpha, no white matte or checkerboard. One static pose only; no claim of animation. Keep reference image’s background, people/other characters and text out. This is a development candidate requiring later native-scale/source-model review. Do not add crossover costume or invented equipment."
]
```

## Revolver Ocelot — Metal Gear

Identité : `w06-missing-revolver-ocelot-champion`. Continuité : Metal Gear SolidV: The Phantom Pain (2015), Revolver Ocelot model.

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=w06-missing-revolver-ocelot-champion). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

- [assets/bulk-wave-06/missing/references/revolver-ocelot-champion-source.png](assets/bulk-wave-06/missing/references/revolver-ocelot-champion-source.png) : Fullbody reference shows tied-back grey hair, grey moustache, red/orange scarf, brown leather shirt and trousers, ammunition at shoulders, broad belt/holsters, brown gloves and tall boots, revolver. Preserve2015 source model, no1998 long trench coat or MGS3 young face.. SHA-256 `1d8365be8c4dd8b67be240d080e5c4475841cad16f8968b52e75245d9dfa1074`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/5/5c/Revolver_Ocelot.png.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/metal-gear/revolver-ocelot-champion.png", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "scope": "Exact currently resolved runtime path absent; does not claim that all images of this identity are absent."}
- {"code": "REFERENCE_SOURCE_PAGE", "src": "assets/bulk-wave-06/missing/references/revolver-ocelot-champion-source-page.html.source.txt", "url": "https://en.wikipedia.org/wiki/Revolver_Ocelot", "sha256": "5fb167ad4e33df1ac71eabfee5d95696732f3f1fce949956bfdedc6e8ba57311", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/revolver-ocelot-champion-source-page.html", "archivedContentType": "text/plain"}
- {"code": "REFERENCE_IMAGE_PROVENANCE", "src": "assets/bulk-wave-06/missing/references/revolver-ocelot-champion-image-provenance.html.source.txt", "url": "https://en.wikipedia.org/wiki/File:Revolver_Ocelot.png", "sha256": "c42b432c3be8802135de5febeda9d955e6509baf51d476e2ddb1300e54ec5687", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/revolver-ocelot-champion-image-provenance.html", "archivedContentType": "text/plain"}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "Metal Gear SolidV: The Phantom Pain (2015), Revolver Ocelot model", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "This gallery production chooses the stated precise visual incarnation from inspected image evidence. When active incarnation is blank, it is not a recovered or already locked game declaration."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-06/missing/source-documents/DLC/MetalGear/data/enemies.js", "sourcePath": "DLC/MetalGear/data/enemies.js", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "gitBlob": "d25a0ca727153bdfd05caaa15d08304afbb7e3a0", "sha256": "7b286e3a2246f6ea57f33e17c0d8e03492b7d96be64222161f49905af432700f", "scope": "Exact current source file declaring this encounter identity. Chosen production image edition is separate from any missing game incarnation."}
- Source image directly inspected before generation, with exact edition explicitly chosen. A source portrait is not a fullbody turnaround; limits in the observed contract remain open.
- One static development pose; no runtime binding repaired and no animation produced.
- Production target chosen from the inspected source image. Active game incarnation: UNSPECIFIED. This does not amend game canon or source contracts.
- Tool output refused; no image exists for this attempt and no relaunch/provider substitution was performed.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 7f681c60-59e6-48e2-9f6f-8fabd289c323.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose 2D gameplay sprite of Revolver Ocelot. Exact locked source: Metal Gear SolidV: The Phantom Pain (2015), Revolver Ocelot model.\n",
  "Use the attached real published reference for this named character, source costume, palette, facial anatomy and body model. Observed reference contract: Fullbody reference shows tied-back grey hair, grey moustache, red/orange scarf, brown leather shirt and trousers, ammunition at shoulders, broad belt/holsters, brown gloves and tall boots, revolver. Preserve2015 source model, no1998 long trench coat or MGS3 young face.\n",
  "CAMERA/POSE: clean orthographic three-quarter side view facing screen right, neutral idle. Exactly one complete character/object, with all feet, tail, hat, weapon and clothing fully visible. Faithful source anatomy and proportions, polished clean hand-painted2D game shading and crisp contour, clear silhouette at72px display height. Source linework may be translated into game-art shading, identity and costume must stay fixed.\n",
  "CRITICAL CANVAS LOCK: use a1024x1024 TRANSPARENT canvas. Make the ENTIRE subject small enough to fit inside the CENTRAL70PERCENT square: all visible pixels, hair, feet, tail, scythe/guitar/lightsaber tips and accessories must lie between15% and85% of canvas width and height. Leave at least12% genuinely empty transparent margin on EVERY side. Do NOT zoom to fill the canvas. No cropping, no detached fragment, no second pose, no grid.\n",
  "No scenery, ground plane, pedestal, drop shadow, fog, smoke, ambient glow, outline halo, signature, caption, poster text or UI. Authentic clean alpha, no white matte or checkerboard. One static pose only; no claim of animation. Keep reference image’s background, people/other characters and text out. This is a development candidate requiring later native-scale/source-model review. Do not add crossover costume or invented equipment."
]
```

## Dr.Neo Cortex — Crash Bandicoot

Identité : `w06-missing-neo-cortex`. Continuité : Crash Bandicoot4: It’s About Time (2020), Toys for Bob model.

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=w06-missing-neo-cortex). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

- [assets/bulk-wave-06/missing/references/neo-cortex-source.png](assets/bulk-wave-06/missing/references/neo-cortex-source.png) : Reference shows oversized yellow rectangular forehead with black N, pointed purple hair, angular purple brows, pale eyes, purple-black goatee, white scientist coat, dark gloves, trousers and black boots. Preserve2020 angular stylized proportions. No Crash Bandicoot character included. Complete feet below source crop must remain subject to review.. SHA-256 `4e00d5ea847c33f01f19a6807a83c4085309d2fc0125b2c1ac2f913207064ae3`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/8/87/IAT_Neo_Cortex.png.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/crash-bandicoot/neo-cortex.png", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "scope": "Exact currently resolved runtime path absent; does not claim that all images of this identity are absent."}
- {"code": "REFERENCE_SOURCE_PAGE", "src": "assets/bulk-wave-06/missing/references/neo-cortex-source-page.html.source.txt", "url": "https://en.wikipedia.org/wiki/Doctor_Neo_Cortex", "sha256": "8f026e91e8658386aa6ca69e62e0c3f4fc92ceeeece27409bdaf1f1499ca8d28", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/neo-cortex-source-page.html", "archivedContentType": "text/plain"}
- {"code": "REFERENCE_IMAGE_PROVENANCE", "src": "assets/bulk-wave-06/missing/references/neo-cortex-image-provenance.html.source.txt", "url": "https://en.wikipedia.org/wiki/File:IAT_Neo_Cortex.png", "sha256": "e836811c39d46f83f3d9362fa15e12749d35d57b928dbd33c7591395b0078e4d", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/neo-cortex-image-provenance.html", "archivedContentType": "text/plain"}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "Crash Bandicoot4: It’s About Time (2020), Toys for Bob model", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "This gallery production chooses the stated precise visual incarnation from inspected image evidence. When active incarnation is blank, it is not a recovered or already locked game declaration."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-06/missing/source-documents/DLC/CrashBandicoot/data/expandedUniverses.js", "sourcePath": "DLC/CrashBandicoot/data/expandedUniverses.js", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "gitBlob": "6a7c8477e965e8d6c6270e118209193739db190e", "sha256": "0711e424a03ab53ed62dfa484407a6d5f724548ab2dd30fa25526f354639f2a6", "scope": "Exact current source file declaring this encounter identity. Chosen production image edition is separate from any missing game incarnation."}
- Source image directly inspected before generation, with exact edition explicitly chosen. A source portrait is not a fullbody turnaround; limits in the observed contract remain open.
- One static development pose; no runtime binding repaired and no animation produced.
- Production target chosen from the inspected source image. Active game incarnation: UNSPECIFIED. This does not amend game canon or source contracts.
- Tool output refused; no image exists for this attempt and no relaunch/provider substitution was performed.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID d686d944-4e2c-487a-b5c7-c5cf2a329ca2.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose 2D gameplay sprite of Dr.Neo Cortex. Exact locked source: Crash Bandicoot4: It’s About Time (2020), Toys for Bob model.\n",
  "Use the attached real published reference for this named character, source costume, palette, facial anatomy and body model. Observed reference contract: Reference shows oversized yellow rectangular forehead with black N, pointed purple hair, angular purple brows, pale eyes, purple-black goatee, white scientist coat, dark gloves, trousers and black boots. Preserve2020 angular stylized proportions. No Crash Bandicoot character included. Complete feet below source crop must remain subject to review.\n",
  "CAMERA/POSE: clean orthographic three-quarter side view facing screen right, neutral idle. Exactly one complete character/object, with all feet, tail, hat, weapon and clothing fully visible. Faithful source anatomy and proportions, polished clean hand-painted2D game shading and crisp contour, clear silhouette at72px display height. Source linework may be translated into game-art shading, identity and costume must stay fixed.\n",
  "CRITICAL CANVAS LOCK: use a1024x1024 TRANSPARENT canvas. Make the ENTIRE subject small enough to fit inside the CENTRAL70PERCENT square: all visible pixels, hair, feet, tail, scythe/guitar/lightsaber tips and accessories must lie between15% and85% of canvas width and height. Leave at least12% genuinely empty transparent margin on EVERY side. Do NOT zoom to fill the canvas. No cropping, no detached fragment, no second pose, no grid.\n",
  "No scenery, ground plane, pedestal, drop shadow, fog, smoke, ambient glow, outline halo, signature, caption, poster text or UI. Authentic clean alpha, no white matte or checkerboard. One static pose only; no claim of animation. Keep reference image’s background, people/other characters and text out. This is a development candidate requiring later native-scale/source-model review. Do not add crossover costume or invented equipment."
]
```

## M3GAN — M3GAN

Identité : `w06-missing-m3gan`. Continuité : M3GAN (2022), original beige-dress android model from Universal poster.

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=w06-missing-m3gan). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

- [assets/bulk-wave-06/missing/references/m3gan-source.jpeg](assets/bulk-wave-06/missing/references/m3gan-source.jpeg) : Reference identifies the doll herself: long wavy light-brown/blond hair, pale childlike android face, large eyes, tan buttoned A-line dress, striped grey long-sleeve undershirt and large navy bow with thin gold/red stripes at neck. Use fully clothed neutral upright doll, opaque beige tights and simple black doll shoes. Costume below poster crop is not directly established; preserve modest simple source wardrobe for later verification. No weapon, no violent action.. SHA-256 `1c24e16ce6eb79e755448f3ce3a855e7791d0d033bce7d72d3f7b5cbd76d7282`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/0/03/M3GAN_Poster.jpeg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/m3gan/m3gan.png", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "scope": "Exact currently resolved runtime path absent; does not claim that all images of this identity are absent."}
- {"code": "REFERENCE_SOURCE_PAGE", "src": "assets/bulk-wave-06/missing/references/m3gan-source-page.html.source.txt", "url": "https://en.wikipedia.org/wiki/M3GAN", "sha256": "4dc747e36ef1496c82fa76f8c0eb25bd862ef51ad22413515ecd3fc91710bdb5", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/m3gan-source-page.html", "archivedContentType": "text/plain"}
- {"code": "REFERENCE_IMAGE_PROVENANCE", "src": "assets/bulk-wave-06/missing/references/m3gan-image-provenance.html.source.txt", "url": "https://en.wikipedia.org/wiki/File:M3GAN_Poster.jpeg", "sha256": "0b6312b014f3d4d3a5c6538e25bb362f8741074cab61e85351d4dd1b03ba3841", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/m3gan-image-provenance.html", "archivedContentType": "text/plain"}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "activeActorIncarnation": "M3GAN (2022) - Funki prototype continuity", "activeActorIncarnationEvidence": "ACTOR_LOCKED_CONTINUITY", "chosenProductionTarget": "M3GAN (2022), original beige-dress android model from Universal poster", "recoveredDeclaredGameContinuity": true, "changesRuntimeContract": false, "scope": "This gallery production chooses the stated precise visual incarnation from inspected image evidence. When active incarnation is blank, it is not a recovered or already locked game declaration."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-06/missing/source-documents/DLC/M3GAN/data/loreWorldBossOverrides.js", "sourcePath": "DLC/M3GAN/data/loreWorldBossOverrides.js", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "gitBlob": "10c1df5bf2aa29fd5d92a499be955dfa431c76c9", "sha256": "a82b8b656d2b8cbc13ca4ed12b03c72cbcf961c2c7c344dab03d51480de95bba", "scope": "Exact current source file declaring this encounter identity. Chosen production image edition is separate from any missing game incarnation."}
- Source image directly inspected before generation, with exact edition explicitly chosen. A source portrait is not a fullbody turnaround; limits in the observed contract remain open.
- One static development pose; no runtime binding repaired and no animation produced.
- Production target chosen from the inspected source image. Active game incarnation: M3GAN (2022) - Funki prototype continuity. This does not amend game canon or source contracts.
- Tool output refused; no image exists for this attempt and no relaunch/provider substitution was performed.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 2f12353f-7864-43ad-a780-a8afabcc90bf.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose 2D gameplay sprite of M3GAN. Exact locked source: M3GAN (2022), original beige-dress android model from Universal poster.\n",
  "Use the attached real published reference for this named character, source costume, palette, facial anatomy and body model. Observed reference contract: Reference identifies the doll herself: long wavy light-brown/blond hair, pale childlike android face, large eyes, tan buttoned A-line dress, striped grey long-sleeve undershirt and large navy bow with thin gold/red stripes at neck. Use fully clothed neutral upright doll, opaque beige tights and simple black doll shoes. Costume below poster crop is not directly established; preserve modest simple source wardrobe for later verification. No weapon, no violent action.\n",
  "CAMERA/POSE: clean orthographic three-quarter side view facing screen right, neutral idle. Exactly one complete character/object, with all feet, tail, hat, weapon and clothing fully visible. Faithful source anatomy and proportions, polished clean hand-painted2D game shading and crisp contour, clear silhouette at72px display height. Source linework may be translated into game-art shading, identity and costume must stay fixed.\n",
  "CRITICAL CANVAS LOCK: use a1024x1024 TRANSPARENT canvas. Make the ENTIRE subject small enough to fit inside the CENTRAL70PERCENT square: all visible pixels, hair, feet, tail, scythe/guitar/lightsaber tips and accessories must lie between15% and85% of canvas width and height. Leave at least12% genuinely empty transparent margin on EVERY side. Do NOT zoom to fill the canvas. No cropping, no detached fragment, no second pose, no grid.\n",
  "No scenery, ground plane, pedestal, drop shadow, fog, smoke, ambient glow, outline halo, signature, caption, poster text or UI. Authentic clean alpha, no white matte or checkerboard. One static pose only; no claim of animation. Keep reference image’s background, people/other characters and text out. This is a development candidate requiring later native-scale/source-model review. Do not add crossover costume or invented equipment."
]
```

## DIO — JoJo's Bizarre Adventure

Identité : `w06-missing-dio-the-world`. Continuité : JoJo’s Bizarre Adventure: Stardust Crusaders chapter248 (1992), Shueisha official2012 digital color edition.

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-missing-dio-the-world). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-06/missing/dio-the-world-candidate.png](assets/bulk-wave-06/missing/dio-the-world-candidate.png) — 1254 × 1254 — SHA-256 `6749482300d36dfb69ad7a99b9238896d2d6c6954096162586d34ebbad33727e`.

### Références et limites

- [assets/bulk-wave-06/missing/references/dio-the-world-source.jpg](assets/bulk-wave-06/missing/references/dio-the-world-source.jpg) : DIO is the yellow-clothed blond human on RIGHT of reference; the gold armored humanoid on LEFT is the separate Stand TheWorld and must not be included. Preserve DIO’s blond hair, green headband/heart and accents, cropped yellow jacket, black undershirt, yellow trousers and yellow/green pointed shoes, muscular adult proportions and manga face. One human DIO only, no Stand, no speech bubble.. SHA-256 `6b72a0ea6fa76295154fcba001be63323dcf2f4c86b59ef4cdb435a67a4f6a1d`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/d/d2/Dio_Brando.jpg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/jojo-s-bizarre-adventure/dio-the-world.png", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "scope": "Exact currently resolved runtime path absent; does not claim that all images of this identity are absent."}
- {"code": "REFERENCE_SOURCE_PAGE", "src": "assets/bulk-wave-06/missing/references/dio-the-world-source-page.html.source.txt", "url": "https://en.wikipedia.org/wiki/Dio_Brando", "sha256": "5612003928d0dfcf9e29e8e68bec25d7677ba3f98c90c0545b22243accc8f16d", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/dio-the-world-source-page.html", "archivedContentType": "text/plain"}
- {"code": "REFERENCE_IMAGE_PROVENANCE", "src": "assets/bulk-wave-06/missing/references/dio-the-world-image-provenance.html.source.txt", "url": "https://en.wikipedia.org/wiki/File:Dio_Brando.jpg", "sha256": "58e9219318e676e0a3915e54f1a24f4be6586ba432bbe19d9b71569c277e7889", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/dio-the-world-image-provenance.html", "archivedContentType": "text/plain"}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "JoJo’s Bizarre Adventure: Stardust Crusaders chapter248 (1992), Shueisha official2012 digital color edition", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "This gallery production chooses the stated precise visual incarnation from inspected image evidence. When active incarnation is blank, it is not a recovered or already locked game declaration."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-06/missing/source-documents/DLC/JoJosBizarreAdventure/data/requestedUniverseWave.js", "sourcePath": "DLC/JoJosBizarreAdventure/data/requestedUniverseWave.js", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "gitBlob": "b02f9de934f514e2c4078acb8b98ee55c78a107b", "sha256": "2b466b8d9946a8dc33b4f3c7479cec5b29be68c504a5753bfe2d4c3a01cd896c", "scope": "Exact current source file declaring this encounter identity. Chosen production image edition is separate from any missing game incarnation."}
- Source image directly inspected before generation, with exact edition explicitly chosen. A source portrait is not a fullbody turnaround; limits in the observed contract remain open.
- One static development pose; no runtime binding repaired and no animation produced.
- Production target chosen from the inspected source image. Active game incarnation: UNSPECIFIED. This does not amend game canon or source contracts.
- At alpha>=128, silhouette clears8% on all sides. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.
- Compared at72px: one yellow-clothed DIO human, no duplicated Stand; blond/green head accents and yellow/black silhouette read. Footwear and face detail require model review.
- At alpha>=128, silhouette clears8% on all sides. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose 2D gameplay sprite of DIO. Exact locked source: JoJo’s Bizarre Adventure: Stardust Crusaders chapter248 (1992), Shueisha official2012 digital color edition.\n",
  "Use the attached real published reference for this named character, source costume, palette, facial anatomy and body model. Observed reference contract: DIO is the yellow-clothed blond human on RIGHT of reference; the gold armored humanoid on LEFT is the separate Stand TheWorld and must not be included. Preserve DIO’s blond hair, green headband/heart and accents, cropped yellow jacket, black undershirt, yellow trousers and yellow/green pointed shoes, muscular adult proportions and manga face. One human DIO only, no Stand, no speech bubble.\n",
  "CAMERA/POSE: clean orthographic three-quarter side view facing screen right, neutral idle. Exactly one complete character/object, with all feet, tail, hat, weapon and clothing fully visible. Faithful source anatomy and proportions, polished clean hand-painted2D game shading and crisp contour, clear silhouette at72px display height. Source linework may be translated into game-art shading, identity and costume must stay fixed.\n",
  "CRITICAL CANVAS LOCK: use a1024x1024 TRANSPARENT canvas. Make the ENTIRE subject small enough to fit inside the CENTRAL70PERCENT square: all visible pixels, hair, feet, tail, scythe/guitar/lightsaber tips and accessories must lie between15% and85% of canvas width and height. Leave at least12% genuinely empty transparent margin on EVERY side. Do NOT zoom to fill the canvas. No cropping, no detached fragment, no second pose, no grid.\n",
  "No scenery, ground plane, pedestal, drop shadow, fog, smoke, ambient glow, outline halo, signature, caption, poster text or UI. Authentic clean alpha, no white matte or checkerboard. One static pose only; no claim of animation. Keep reference image’s background, people/other characters and text out. This is a development candidate requiring later native-scale/source-model review. Do not add crossover costume or invented equipment."
]
```

## Immortan Joe — Mad Max

Identité : `w06-missing-immortan-joe-warlord`. Continuité : Mad Max: Fury Road (2015), Hugh Keays-Byrne/Immortan Joe.

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-missing-immortan-joe-warlord). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-06/missing/immortan-joe-warlord-candidate.png](assets/bulk-wave-06/missing/immortan-joe-warlord-candidate.png) — 1254 × 1254 — SHA-256 `18e994dd7e1aa0576b686e9426a91cac9826cfa893b51cfa448064e5cd72795e`.

### Références et limites

- [assets/bulk-wave-06/missing/references/immortan-joe-warlord-source.jpeg](assets/bulk-wave-06/missing/references/immortan-joe-warlord-source.jpeg) : Photo directly identifies long pale hair, scarred white face, mechanical skull respirator with large hoses, clear sculpted chest armor and military decorations. Fullbody upright lord, black lower garments and heavy boots; no steering wheel or car. Lower clothing/feet not visible, exact fullbody approval remains open. Do not substitute younger Furiosa2024 actor.. SHA-256 `acc308b814b5db3075529a03e3bc2b16991590a847636d32be0974251d61033a`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/c/c5/ImmortanJoeMadMax.jpeg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/mad-max/immortan-joe-warlord.png", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "scope": "Exact currently resolved runtime path absent; does not claim that all images of this identity are absent."}
- {"code": "REFERENCE_SOURCE_PAGE", "src": "assets/bulk-wave-06/missing/references/immortan-joe-warlord-source-page.html.source.txt", "url": "https://en.wikipedia.org/wiki/Immortan_Joe", "sha256": "c562e010006b6c65906f95e79e8b40e0419680d6fde69fc7286f6bd87a0a7ef2", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/immortan-joe-warlord-source-page.html", "archivedContentType": "text/plain"}
- {"code": "REFERENCE_IMAGE_PROVENANCE", "src": "assets/bulk-wave-06/missing/references/immortan-joe-warlord-image-provenance.html.source.txt", "url": "https://en.wikipedia.org/wiki/File:ImmortanJoeMadMax.jpeg", "sha256": "ba213b74187dabf0aae2d64d1996779c292309dd9df9aa649fd77e00e8604811", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/immortan-joe-warlord-image-provenance.html", "archivedContentType": "text/plain"}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "Mad Max: Fury Road (2015), Hugh Keays-Byrne/Immortan Joe", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "This gallery production chooses the stated precise visual incarnation from inspected image evidence. When active incarnation is blank, it is not a recovered or already locked game declaration."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-06/missing/source-documents/DLC/MadMax/data/enemies.js", "sourcePath": "DLC/MadMax/data/enemies.js", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "gitBlob": "a4a038dd18efc909ca47101da86f3c47413656f5", "sha256": "a64043ac4af6f4ba6fd3d17b9cb65c6db6de2216dc6cec41904e67ddb8c1c790", "scope": "Exact current source file declaring this encounter identity. Chosen production image edition is separate from any missing game incarnation."}
- {"code": "QUALIFIED_BOUNDED_COSTUME_SOURCE", "src": "assets/bulk-wave-06/missing/joe-correction-source.json", "sha256": "9c274dce8c97a3315a50f075f71d996011b994fa29b4cce2440bc479c1868289", "scope": "Independent source receipt by sourcing agent: verified2015 film/title/gallery, visible head→upper-thighs and explicit excluded lower legs/feet. External photo, not Git image provenance."}
- Source image directly inspected before generation, with exact edition explicitly chosen. A source portrait is not a fullbody turnaround; limits in the observed contract remain open.
- One static development pose; no runtime binding repaired and no animation produced.
- Production target chosen from the inspected source image. Active game incarnation: UNSPECIFIED. This does not amend game canon or source contracts.
- At alpha>=128, silhouette clears8% on all sides. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.
- SOURCE-FIDELITY FAILURE: face/respirator remain identifiable, but result adds large metal shoulder armor, skull belt and brown layered fantasy cape/garments not evidenced by supplied portrait. Preserve as failed costume comparison, never a faithful fullbody completion.
- At alpha>=128, silhouette clears8% on all sides. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.
- BOUNDED CORRECTION ATTEMPT 2026-12-29T10:44:19.418771+00:00: after direct inspection of the qualified2015 head-to-upper-thigh studio still, one targeted torso/material correction was authorized and called. Tool refused with request ID ffc0ab48-9185-4e79-bc2e-5f4473777940. No correction PNG exists and no further attempt is permitted. Initial fantasy-costume draft remains non-retained for source fidelity.

### Essais conservés


Historique de génération :

```json
[
  {
    "id": "w06-missing-immortan-joe-warlord-initial",
    "kind": "initial",
    "generation": {
      "status": "generated",
      "attempts": 1,
      "tool": "image_gen.imagegen",
      "prompt": "Create ONE complete isolated single-pose 2D gameplay sprite of Immortan Joe. Exact locked source: Mad Max: Fury Road (2015), Hugh Keays-Byrne/Immortan Joe.\nUse the attached real published reference for this named character, source costume, palette, facial anatomy and body model. Observed reference contract: Photo directly identifies long pale hair, scarred white face, mechanical skull respirator with large hoses, clear sculpted chest armor and military decorations. Fullbody upright lord, black lower garments and heavy boots; no steering wheel or car. Lower clothing/feet not visible, exact fullbody approval remains open. Do not substitute younger Furiosa2024 actor.\nCAMERA/POSE: clean orthographic three-quarter side view facing screen right, neutral idle. Exactly one complete character/object, with all feet, tail, hat, weapon and clothing fully visible. Faithful source anatomy and proportions, polished clean hand-painted2D game shading and crisp contour, clear silhouette at72px display height. Source linework may be translated into game-art shading, identity and costume must stay fixed.\nCRITICAL CANVAS LOCK: use a1024x1024 TRANSPARENT canvas. Make the ENTIRE subject small enough to fit inside the CENTRAL70PERCENT square: all visible pixels, hair, feet, tail, scythe/guitar/lightsaber tips and accessories must lie between15% and85% of canvas width and height. Leave at least12% genuinely empty transparent margin on EVERY side. Do NOT zoom to fill the canvas. No cropping, no detached fragment, no second pose, no grid.\nNo scenery, ground plane, pedestal, drop shadow, fog, smoke, ambient glow, outline halo, signature, caption, poster text or UI. Authentic clean alpha, no white matte or checkerboard. One static pose only; no claim of animation. Keep reference image’s background, people/other characters and text out. This is a development candidate requiring later native-scale/source-model review. Do not add crossover costume or invented equipment.",
      "promptSha256": "41916d3cc2c8cd4b2f30ec5ad7d65657ec4ab049d05232592896c334c93cbb96",
      "inputReferenceHashes": [
        "acc308b814b5db3075529a03e3bc2b16991590a847636d32be0974251d61033a"
      ],
      "startedAtUtc": "2026-12-29T10:13:27.467Z",
      "toolInput": {
        "prompt": "Create ONE complete isolated single-pose 2D gameplay sprite of Immortan Joe. Exact locked source: Mad Max: Fury Road (2015), Hugh Keays-Byrne/Immortan Joe.\nUse the attached real published reference for this named character, source costume, palette, facial anatomy and body model. Observed reference contract: Photo directly identifies long pale hair, scarred white face, mechanical skull respirator with large hoses, clear sculpted chest armor and military decorations. Fullbody upright lord, black lower garments and heavy boots; no steering wheel or car. Lower clothing/feet not visible, exact fullbody approval remains open. Do not substitute younger Furiosa2024 actor.\nCAMERA/POSE: clean orthographic three-quarter side view facing screen right, neutral idle. Exactly one complete character/object, with all feet, tail, hat, weapon and clothing fully visible. Faithful source anatomy and proportions, polished clean hand-painted2D game shading and crisp contour, clear silhouette at72px display height. Source linework may be translated into game-art shading, identity and costume must stay fixed.\nCRITICAL CANVAS LOCK: use a1024x1024 TRANSPARENT canvas. Make the ENTIRE subject small enough to fit inside the CENTRAL70PERCENT square: all visible pixels, hair, feet, tail, scythe/guitar/lightsaber tips and accessories must lie between15% and85% of canvas width and height. Leave at least12% genuinely empty transparent margin on EVERY side. Do NOT zoom to fill the canvas. No cropping, no detached fragment, no second pose, no grid.\nNo scenery, ground plane, pedestal, drop shadow, fog, smoke, ambient glow, outline halo, signature, caption, poster text or UI. Authentic clean alpha, no white matte or checkerboard. One static pose only; no claim of animation. Keep reference image’s background, people/other characters and text out. This is a development candidate requiring later native-scale/source-model review. Do not add crossover costume or invented equipment.",
        "transparent_background": true,
        "referenced_image_paths": [
          "/tmp/MB-art/docs/dev/art-review/assets/bulk-wave-06/missing/references/immortan-joe-warlord-source.jpeg"
        ]
      },
      "outputHint": null,
      "originalToolPngPreserved": true,
      "completedAtUtc": "2026-12-29T10:16:35.162Z"
    },
    "candidate": {
      "src": "assets/bulk-wave-06/missing/immortan-joe-warlord-candidate.png",
      "sha256": "18e994dd7e1aa0576b686e9426a91cac9826cfa893b51cfa448064e5cd72795e",
      "width": 1254,
      "height": 1254,
      "alpha": true,
      "alphaExtrema": [
        0,
        255
      ],
      "boundingBox": [
        0,
        23,
        1240,
        1254
      ],
      "layout": {
        "columns": 1,
        "rows": 1,
        "frames": 1
      },
      "unalteredToolOutput": true,
      "qa": {
        "id": "w06-missing-immortan-joe-warlord",
        "src": "assets/bulk-wave-06/missing/immortan-joe-warlord-candidate.png",
        "sha256": "18e994dd7e1aa0576b686e9426a91cac9826cfa893b51cfa448064e5cd72795e",
        "width": 1254,
        "height": 1254,
        "alpha": true,
        "alphaExtrema": [
          0,
          255
        ],
        "boundingBoxesByAlphaThreshold": {
          "1": [
            0,
            23,
            1240,
            1254
          ],
          "8": [
            351,
            157,
            807,
            1136
          ],
          "16": [
            352,
            157,
            807,
            1136
          ],
          "64": [
            352,
            158,
            807,
            1136
          ],
          "128": [
            353,
            158,
            806,
            1135
          ],
          "240": [
            356,
            160,
            805,
            1134
          ]
        },
        "marginsByAlphaThreshold": {
          "1": [
            0,
            23,
            14,
            0
          ],
          "8": [
            351,
            157,
            447,
            118
          ],
          "16": [
            352,
            157,
            447,
            118
          ],
          "64": [
            352,
            158,
            447,
            118
          ],
          "128": [
            353,
            158,
            448,
            119
          ],
          "240": [
            356,
            160,
            449,
            120
          ]
        },
        "coreMarginAt128MinFraction": 0.0949,
        "eightPercentCoreMarginAt128": true,
        "twelvePercentCoreMarginAt128": false,
        "eightPercentAllNonzeroAlphaMargin": false,
        "lowAlphaPixels1Through7": 16962,
        "lowAlphaPixelsFraction": 0.010787,
        "haloFreeCertified": false,
        "originalToolPngUnaltered": true,
        "canonicalFidelityApproved": false,
        "runtimeIntegrated": false
      }
    },
    "references": [
      {
        "src": "assets/bulk-wave-06/missing/references/immortan-joe-warlord-source.jpeg",
        "url": "https://upload.wikimedia.org/wikipedia/en/c/c5/ImmortanJoeMadMax.jpeg",
        "pageUrl": "https://en.wikipedia.org/wiki/Immortan_Joe",
        "filePageUrl": "https://en.wikipedia.org/wiki/File:ImmortanJoeMadMax.jpeg",
        "sha256": "acc308b814b5db3075529a03e3bc2b16991590a847636d32be0974251d61033a",
        "width": 383,
        "height": 261,
        "scope": "Photo directly identifies long pale hair, scarred white face, mechanical skull respirator with large hoses, clear sculpted chest armor and military decorations. Fullbody upright lord, black lower garments and heavy boots; no steering wheel or car. Lower clothing/feet not visible, exact fullbody approval remains open. Do not substitute younger Furiosa2024 actor.",
        "authority": "Independently published copyrighted character depiction; research comparison only, not a license grant.",
        "inspectedBeforeGeneration": true,
        "inspectedAtUtc": "2026-12-29T10:05:25.205695+00:00",
        "identityConfirmedBy": "Direct visual inspection plus source article/file description; edition/body limits retained in review."
      }
    ],
    "review": {
      "status": "reviewed-with-limits",
      "notes": [
        "Source image directly inspected before generation, with exact edition explicitly chosen. A source portrait is not a fullbody turnaround; limits in the observed contract remain open.",
        "One static development pose; no runtime binding repaired and no animation produced.",
        "Production target chosen from the inspected source image. Active game incarnation: UNSPECIFIED. This does not amend game canon or source contracts.",
        "At alpha>=128, silhouette clears8% on all sides. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.",
        "SOURCE-FIDELITY FAILURE: face/respirator remain identifiable, but result adds large metal shoulder armor, skull belt and brown layered fantasy cape/garments not evidenced by supplied portrait. Preserve as failed costume comparison, never a faithful fullbody completion.",
        "At alpha>=128, silhouette clears8% on all sides. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free."
      ],
      "referenceObservations": "Photo directly identifies long pale hair, scarred white face, mechanical skull respirator with large hoses, clear sculpted chest armor and military decorations. Fullbody upright lord, black lower garments and heavy boots; no steering wheel or car. Lower clothing/feet not visible, exact fullbody approval remains open. Do not substitute younger Furiosa2024 actor.",
      "technicalReady": false,
      "sourceCoverage": "See referenceObservations for directly visible body zones and explicitly extrapolated lower clothing/footwear. No incomplete view is a complete turnaround.",
      "visibleReferenceZones": "Face, pale hair, respirator/hoses, upper chest and partial shoulder in car closeup.",
      "unseenOrExtrapolated": "Lower body and full armor/cape assembly not shown; generated outfit includes unsupported additions.",
      "reviewedAtUtc": "2026-12-29T10:31:02.650529+00:00",
      "visualFit": "failed-source-fidelity",
      "visualFailure": true,
      "nativeScaleReview": {
        "displayHeight": 72,
        "contactSheet": "assets/bulk-wave-06/missing/source-candidate-72px.png",
        "backgrounds": [
          "dark",
          "light"
        ],
        "scope": "Standalone source/candidate/native-size comparison; no engine playthrough, animation or1:1 approval."
      },
      "canonicalFidelityApproved": false
    }
  },
  {
    "id": "w06-missing-immortan-joe-warlord-costume-correction-01",
    "kind": "costume-correction",
    "generation": {
      "eventId": "w06-missing-immortan-joe-warlord-costume-correction-01",
      "kind": "costume-correction",
      "status": "blocked",
      "attempts": 1,
      "tool": "image_gen.imagegen",
      "prompt": "Perform ONE bounded COSTUME/MATERIAL CORRECTION to the SECOND attached image, the existing isolated ImmortanJoe sprite. The FIRST attached photo is an actual MadMax:FuryRoad(2015) studio still from WarnerBros/VillageRoadshow. ONLY the older pale-haired respirator-wearing man at CENTER FOREGROUND is ImmortanJoe. Do NOT copy Rictus behind-left, soldiers, cars, flags or scenery.\nCorrect the HEAD-THROUGH-UPPER-THIGHS region of the sprite to this actual costume: clear/translucent molded plastic torso shell and shoulder shells, showing the pale/beige sculpted abdominal musculature and rounded belly/girth beneath; real medals and dangling chains on front; pale wrapped sleeves and structured beige forearm gauntlets with dark small fasteners; broad BLACK utilitybelt with the central stacked metal-plate fittings and side holster/pouches; dirty beige wrapped/hanging cloth at hips and upper thighs.\nREMOVE the invented heavy opaque gold/steel fantasy breastplate, huge metal skull pauldrons, skull-decorated fantasy belt and large opaque ragged royal/fur cape. Transparent shoulder shells and light beige source fabric replace those inventions. Do not invent elaborate unseen backcloth or oxygen machinery. Preserve the current overall three-quarter standing pose, existing face/long pale hair, respirator identity, two breathing hoses, hand arrangement and coherent game sprite shading while matching the real photographed torso costume. Hands hold no objects.\nIMPORTANT SOURCE LIMIT: the actual photo does NOT show Joe’s lower legs or feet. Keep the existing sprite’s below-knee geometry/footwear as close as possible; do not borrow the background men’s armor, boots or kneepads. Those unverified lower parts are only placeholders for later source review, not new canon.\nOne complete static fullbody sprite on genuine TRANSPARENT alpha,1024square. Whole character and every hand/hair/foot fully visible, minimum12percent clear transparent margin on every side; uniform scaling of entire subject is allowed for clearance. No ground plane, shadow, smoke, dramatic glow, colored halo, backdrop, scenery, lettering or duplicate character. No weapon, no new costume crossover. This is a bounded evidence-based correction, not approval of fullbody1:1 fidelity.",
      "promptSha256": "98d2423d38b51e0fdba48dc9fd60b7f1b1404fbb195b1f0a2ff2f75658b8ae65",
      "inputReferenceHashes": [
        "ce091db7ad680c90360ede67b415e183a6cef1c1ea7c4abd245d44e6400e2c86",
        "18e994dd7e1aa0576b686e9426a91cac9826cfa893b51cfa448064e5cd72795e"
      ],
      "startedAtUtc": "2026-12-29T10:42:15.468171+00:00",
      "authorization": "Parent explicitly authorized one bounded torso/material correction after direct inspection of qualified2015 film still; lower legs/feet remain unqualified.",
      "reason": "image generation failed: http 400 Bad Request: Some(\"{\\n  \\\"error\\\": {\\n    \\\"message\\\": \\\"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID ffc0ab48-9185-4e79-bc2e-5f4473777940.\\\",\\n    \\\"type\\\": \\\"image_generation_user_error\\\",\\n    \\\"param\\\": null,\\n    \\\"code\\\": \\\"moderation_blocked\\\",\\n    \\\"moderation_details\\\": {\\n      \\\"moderation_stage\\\": \\\"output\\\",\\n      \\\"categories\\\": [\\n        \\\"other\\\"\\n      ]\\n    }\\n  }\\n}\")",
      "requestId": "ffc0ab48-9185-4e79-bc2e-5f4473777940",
      "toolInput": {
        "prompt": "Perform ONE bounded COSTUME/MATERIAL CORRECTION to the SECOND attached image, the existing isolated ImmortanJoe sprite. The FIRST attached photo is an actual MadMax:FuryRoad(2015) studio still from WarnerBros/VillageRoadshow. ONLY the older pale-haired respirator-wearing man at CENTER FOREGROUND is ImmortanJoe. Do NOT copy Rictus behind-left, soldiers, cars, flags or scenery.\nCorrect the HEAD-THROUGH-UPPER-THIGHS region of the sprite to this actual costume: clear/translucent molded plastic torso shell and shoulder shells, showing the pale/beige sculpted abdominal musculature and rounded belly/girth beneath; real medals and dangling chains on front; pale wrapped sleeves and structured beige forearm gauntlets with dark small fasteners; broad BLACK utilitybelt with the central stacked metal-plate fittings and side holster/pouches; dirty beige wrapped/hanging cloth at hips and upper thighs.\nREMOVE the invented heavy opaque gold/steel fantasy breastplate, huge metal skull pauldrons, skull-decorated fantasy belt and large opaque ragged royal/fur cape. Transparent shoulder shells and light beige source fabric replace those inventions. Do not invent elaborate unseen backcloth or oxygen machinery. Preserve the current overall three-quarter standing pose, existing face/long pale hair, respirator identity, two breathing hoses, hand arrangement and coherent game sprite shading while matching the real photographed torso costume. Hands hold no objects.\nIMPORTANT SOURCE LIMIT: the actual photo does NOT show Joe’s lower legs or feet. Keep the existing sprite’s below-knee geometry/footwear as close as possible; do not borrow the background men’s armor, boots or kneepads. Those unverified lower parts are only placeholders for later source review, not new canon.\nOne complete static fullbody sprite on genuine TRANSPARENT alpha,1024square. Whole character and every hand/hair/foot fully visible, minimum12percent clear transparent margin on every side; uniform scaling of entire subject is allowed for clearance. No ground plane, shadow, smoke, dramatic glow, colored halo, backdrop, scenery, lettering or duplicate character. No weapon, no new costume crossover. This is a bounded evidence-based correction, not approval of fullbody1:1 fidelity.",
        "transparent_background": true,
        "referenced_image_paths": [
          "/tmp/MB-art/docs/dev/art-review/assets/bulk-wave-06/missing/joe-correction-body-21168623.jpg",
          "/tmp/MB-art/docs/dev/art-review/assets/bulk-wave-06/missing/immortan-joe-warlord-candidate.png"
        ]
      },
      "completedAtUtc": "2026-12-29T10:43:19.613Z"
    },
    "candidate": null,
    "references": [
      {
        "src": "assets/bulk-wave-06/missing/joe-correction-body-21168623.jpg",
        "url": "https://fr.web.img6.acsta.net/pictures/15/01/14/09/42/021161.jpg",
        "sha256": "ce091db7ad680c90360ede67b415e183a6cef1c1ea7c4abd245d44e6400e2c86",
        "width": 1600,
        "height": 1068,
        "scope": "Actual MadMax:FuryRoad2015 studio still. ImmortanJoe is CENTER FOREGROUND, head through upper thighs, not Rictus behind-left. Supports translucent molded torso/shoulders, belly/girth, medals/chains, pale arm wraps, broad black utilitybelt and beige drape. Lower legs/feet outside frame and unqualified.",
        "independent": true,
        "role": "qualified-film-torso-costume",
        "sourcePageUrl": "https://www.allocine.fr/film/fichefilm-125054/photos/detail/?cmediafile=21168623",
        "inspectedBeforeGeneration": true,
        "fullBodyQualified": false
      },
      {
        "src": "assets/bulk-wave-06/missing/immortan-joe-warlord-candidate.png",
        "sha256": "18e994dd7e1aa0576b686e9426a91cac9826cfa893b51cfa448064e5cd72795e",
        "width": 1254,
        "height": 1254,
        "url": "",
        "scope": "Successful initial generated fullbody draft. Use pose/mask/lower-leg geometry only; fantasy armor/cape/waist decorations known unfaithful. This is not a canonical reference.",
        "independent": false,
        "role": "geometry-only",
        "inspectedBeforeGeneration": true
      }
    ],
    "review": {
      "status": "review-required",
      "notes": [
        "Source qualifies bounded torso/hip correction only; generator refused. No output and no retry."
      ],
      "canonicalFidelityApproved": false
    }
  }
]
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose 2D gameplay sprite of Immortan Joe. Exact locked source: Mad Max: Fury Road (2015), Hugh Keays-Byrne/Immortan Joe.\n",
  "Use the attached real published reference for this named character, source costume, palette, facial anatomy and body model. Observed reference contract: Photo directly identifies long pale hair, scarred white face, mechanical skull respirator with large hoses, clear sculpted chest armor and military decorations. Fullbody upright lord, black lower garments and heavy boots; no steering wheel or car. Lower clothing/feet not visible, exact fullbody approval remains open. Do not substitute younger Furiosa2024 actor.\n",
  "CAMERA/POSE: clean orthographic three-quarter side view facing screen right, neutral idle. Exactly one complete character/object, with all feet, tail, hat, weapon and clothing fully visible. Faithful source anatomy and proportions, polished clean hand-painted2D game shading and crisp contour, clear silhouette at72px display height. Source linework may be translated into game-art shading, identity and costume must stay fixed.\n",
  "CRITICAL CANVAS LOCK: use a1024x1024 TRANSPARENT canvas. Make the ENTIRE subject small enough to fit inside the CENTRAL70PERCENT square: all visible pixels, hair, feet, tail, scythe/guitar/lightsaber tips and accessories must lie between15% and85% of canvas width and height. Leave at least12% genuinely empty transparent margin on EVERY side. Do NOT zoom to fill the canvas. No cropping, no detached fragment, no second pose, no grid.\n",
  "No scenery, ground plane, pedestal, drop shadow, fog, smoke, ambient glow, outline halo, signature, caption, poster text or UI. Authentic clean alpha, no white matte or checkerboard. One static pose only; no claim of animation. Keep reference image’s background, people/other characters and text out. This is a development candidate requiring later native-scale/source-model review. Do not add crossover costume or invented equipment."
]
```

## Ivan Drago — Rocky

Identité : `w06-missing-ivan-drago`. Continuité : RockyIV (1985), young Dolph Lundgren/Ivan Drago boxing form.

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-missing-ivan-drago). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-06/missing/ivan-drago-candidate.png](assets/bulk-wave-06/missing/ivan-drago-candidate.png) — 1254 × 1254 — SHA-256 `db1ac644750d634d2837f8b93bfb657a89d5453cef775ed19b0f868dc0cd9b75`.

### Références et limites

- [assets/bulk-wave-06/missing/references/ivan-drago-source.jpg](assets/bulk-wave-06/missing/references/ivan-drago-source.jpg) : Photo shows young tall muscular blond boxer, short flat-top hair, light skin and red boxing gloves. Use red Soviet boxing shorts and high white boxing boots in neutral boxing guard. Shorts and shoes are below photo crop and require source confirmation; no older CreedII face or street clothes.. SHA-256 `f1196442c690185838543e7dd18ae4ce4379b732d69ac8fede8c9b3cc8ee946a`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/3/33/Lundgren_Ivan_Drago.jpg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/rocky/ivan-drago.png", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "scope": "Exact currently resolved runtime path absent; does not claim that all images of this identity are absent."}
- {"code": "REFERENCE_SOURCE_PAGE", "src": "assets/bulk-wave-06/missing/references/ivan-drago-source-page.html.source.txt", "url": "https://en.wikipedia.org/wiki/Ivan_Drago", "sha256": "4acd13babb4346ac2a5684726168a0f733bd3165e07c1901fbd8a5beacadff20", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/ivan-drago-source-page.html", "archivedContentType": "text/plain"}
- {"code": "REFERENCE_IMAGE_PROVENANCE", "src": "assets/bulk-wave-06/missing/references/ivan-drago-image-provenance.html.source.txt", "url": "https://en.wikipedia.org/wiki/File:Lundgren_Ivan_Drago.jpg", "sha256": "c8ce4a095a4f80136d04f2ebffdb96c0b7b3fe95553dbcd0d4dfe7cc18a8dc54", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/ivan-drago-image-provenance.html", "archivedContentType": "text/plain"}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "RockyIV (1985), young Dolph Lundgren/Ivan Drago boxing form", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "This gallery production chooses the stated precise visual incarnation from inspected image evidence. When active incarnation is blank, it is not a recovered or already locked game declaration."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-06/missing/source-documents/DLC/Rocky/data/expandedUniverses.js", "sourcePath": "DLC/Rocky/data/expandedUniverses.js", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "gitBlob": "ed374e4a2a5f7a3d5554028dba81e515932a9a3f", "sha256": "b54d4bcee0335e227d4a9df55f1d59a4e3c6bce8cfbe1e4085e9ab394bed6ce0", "scope": "Exact current source file declaring this encounter identity. Chosen production image edition is separate from any missing game incarnation."}
- Source image directly inspected before generation, with exact edition explicitly chosen. A source portrait is not a fullbody turnaround; limits in the observed contract remain open.
- One static development pose; no runtime binding repaired and no animation produced.
- Production target chosen from the inspected source image. Active game incarnation: UNSPECIFIED. This does not amend game canon or source contracts.
- At alpha>=128, silhouette clears8% on all sides. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.
- Compared at72px: complete red-glove boxer, young blond head and red shorts. Shorts/shoes are inferred from incomplete reference; exact likeness and ring outfit not approved.
- At alpha>=128, silhouette clears8% on all sides. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose 2D gameplay sprite of Ivan Drago. Exact locked source: RockyIV (1985), young Dolph Lundgren/Ivan Drago boxing form.\n",
  "Use the attached real published reference for this named character, source costume, palette, facial anatomy and body model. Observed reference contract: Photo shows young tall muscular blond boxer, short flat-top hair, light skin and red boxing gloves. Use red Soviet boxing shorts and high white boxing boots in neutral boxing guard. Shorts and shoes are below photo crop and require source confirmation; no older CreedII face or street clothes.\n",
  "CAMERA/POSE: clean orthographic three-quarter side view facing screen right, neutral idle. Exactly one complete character/object, with all feet, tail, hat, weapon and clothing fully visible. Faithful source anatomy and proportions, polished clean hand-painted2D game shading and crisp contour, clear silhouette at72px display height. Source linework may be translated into game-art shading, identity and costume must stay fixed.\n",
  "CRITICAL CANVAS LOCK: use a1024x1024 TRANSPARENT canvas. Make the ENTIRE subject small enough to fit inside the CENTRAL70PERCENT square: all visible pixels, hair, feet, tail, scythe/guitar/lightsaber tips and accessories must lie between15% and85% of canvas width and height. Leave at least12% genuinely empty transparent margin on EVERY side. Do NOT zoom to fill the canvas. No cropping, no detached fragment, no second pose, no grid.\n",
  "No scenery, ground plane, pedestal, drop shadow, fog, smoke, ambient glow, outline halo, signature, caption, poster text or UI. Authentic clean alpha, no white matte or checkerboard. One static pose only; no claim of animation. Keep reference image’s background, people/other characters and text out. This is a development candidate requiring later native-scale/source-model review. Do not add crossover costume or invented equipment."
]
```

## Clubber Lang — Rocky

Identité : `w06-missing-clubber-lang`. Continuité : RockyIII (1982), Mr.T/Clubber Lang, promotional boxing pose.

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-missing-clubber-lang). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-06/missing/clubber-lang-candidate.png](assets/bulk-wave-06/missing/clubber-lang-candidate.png) — 1254 × 1254 — SHA-256 `3662aea84a83677ccde2d0b6ab62e23bc58c34936a069bda8c2f2bb4c1c07ee4`.

### Références et limites

- [assets/bulk-wave-06/missing/references/clubber-lang-source.jpeg](assets/bulk-wave-06/missing/references/clubber-lang-source.jpeg) : Fullbody image shows dark-skinned muscular adult boxer, black mohawk and thick connected beard, red gloves, shiny light-blue boxing shorts, ornate championship belt, tall white boxing boots and white/light-blue ringed socks. Match this precise promotional outfit, not other film-fight shorts. Neutral guard, no impact.. SHA-256 `907ef20af9454f87188b47863194d8b950ed7ba5b20e7b8971fe512604299b5f`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/c/ca/ClubberLang.jpeg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/rocky/clubber-lang.png", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "scope": "Exact currently resolved runtime path absent; does not claim that all images of this identity are absent."}
- {"code": "REFERENCE_SOURCE_PAGE", "src": "assets/bulk-wave-06/missing/references/clubber-lang-source-page.html.source.txt", "url": "https://en.wikipedia.org/wiki/Clubber_Lang", "sha256": "17e6387926e0a0b0de247b7a3f51758cc4f802392c8fd021547c275ced9c2cd1", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/clubber-lang-source-page.html", "archivedContentType": "text/plain"}
- {"code": "REFERENCE_IMAGE_PROVENANCE", "src": "assets/bulk-wave-06/missing/references/clubber-lang-image-provenance.html.source.txt", "url": "https://en.wikipedia.org/wiki/File:ClubberLang.jpeg", "sha256": "ccfbdb9a67b10f91fe542e02c159c8f56643d1ce088fd8180caa88a34a86d9b9", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/clubber-lang-image-provenance.html", "archivedContentType": "text/plain"}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "RockyIII (1982), Mr.T/Clubber Lang, promotional boxing pose", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "This gallery production chooses the stated precise visual incarnation from inspected image evidence. When active incarnation is blank, it is not a recovered or already locked game declaration."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-06/missing/source-documents/DLC/Rocky/data/expandedUniverses.js", "sourcePath": "DLC/Rocky/data/expandedUniverses.js", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "gitBlob": "ed374e4a2a5f7a3d5554028dba81e515932a9a3f", "sha256": "b54d4bcee0335e227d4a9df55f1d59a4e3c6bce8cfbe1e4085e9ab394bed6ce0", "scope": "Exact current source file declaring this encounter identity. Chosen production image edition is separate from any missing game incarnation."}
- Source image directly inspected before generation, with exact edition explicitly chosen. A source portrait is not a fullbody turnaround; limits in the observed contract remain open.
- One static development pose; no runtime binding repaired and no animation produced.
- Production target chosen from the inspected source image. Active game incarnation: UNSPECIFIED. This does not amend game canon or source contracts.
- At alpha>=128, silhouette clears8% on all sides. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.
- Compared to fullbody photo and72px: mohawk/beard, red gloves, light-blue shorts, belt and white/blue socks survive. Exact face, championship-belt markings and footwear detail remain unapproved.
- At alpha>=128, silhouette clears8% on all sides. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose 2D gameplay sprite of Clubber Lang. Exact locked source: RockyIII (1982), Mr.T/Clubber Lang, promotional boxing pose.\n",
  "Use the attached real published reference for this named character, source costume, palette, facial anatomy and body model. Observed reference contract: Fullbody image shows dark-skinned muscular adult boxer, black mohawk and thick connected beard, red gloves, shiny light-blue boxing shorts, ornate championship belt, tall white boxing boots and white/light-blue ringed socks. Match this precise promotional outfit, not other film-fight shorts. Neutral guard, no impact.\n",
  "CAMERA/POSE: clean orthographic three-quarter side view facing screen right, neutral idle. Exactly one complete character/object, with all feet, tail, hat, weapon and clothing fully visible. Faithful source anatomy and proportions, polished clean hand-painted2D game shading and crisp contour, clear silhouette at72px display height. Source linework may be translated into game-art shading, identity and costume must stay fixed.\n",
  "CRITICAL CANVAS LOCK: use a1024x1024 TRANSPARENT canvas. Make the ENTIRE subject small enough to fit inside the CENTRAL70PERCENT square: all visible pixels, hair, feet, tail, scythe/guitar/lightsaber tips and accessories must lie between15% and85% of canvas width and height. Leave at least12% genuinely empty transparent margin on EVERY side. Do NOT zoom to fill the canvas. No cropping, no detached fragment, no second pose, no grid.\n",
  "No scenery, ground plane, pedestal, drop shadow, fog, smoke, ambient glow, outline halo, signature, caption, poster text or UI. Authentic clean alpha, no white matte or checkerboard. One static pose only; no claim of animation. Keep reference image’s background, people/other characters and text out. This is a development candidate requiring later native-scale/source-model review. Do not add crossover costume or invented equipment."
]
```

## Robert the tire — Rubber

Identité : `w06-missing-robert-the-killer-tire`. Continuité : Rubber(2010), physical black rubber Robert tire; material documented by actual film stills.

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-missing-robert-the-killer-tire). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-06/missing/robert-the-killer-tire-material-correction-01-candidate.png](assets/bulk-wave-06/missing/robert-the-killer-tire-material-correction-01-candidate.png) — 1254 × 1254 — SHA-256 `08187c4167184fe0c947be7f205209a43b1b552b5042b1461e43954dcf005206`.

### Références et limites

- [assets/bulk-wave-06/missing/references/robert-allocine-3.jpg](assets/bulk-wave-06/missing/references/robert-allocine-3.jpg) : Directly inspected Rubber2010 film still: actual upright tire is dark black/charcoal rubber on tread and sidewall, no whitewall or red-painted tread. Scene background is excluded. Material authority only; exact tread measurements not established.. SHA-256 `41ed0a880b6fbe35038fbffd33acdd434b98919e280508ec4ef9610b986755e1`.
  Source déclarée : https://fr.web.img6.acsta.net/c_300_300/medias/nmedia/18/77/73/02/19518288.jpg.
- [assets/bulk-wave-06/missing/references/robert-allocine-5.jpg](assets/bulk-wave-06/missing/references/robert-allocine-5.jpg) : Directly inspected Rubber2010 film still: actual upright tire is dark black/charcoal rubber on tread and sidewall, no whitewall or red-painted tread. Scene background is excluded. Material authority only; exact tread measurements not established.. SHA-256 `cb49797698cb788232a995e454a1e03c0856c9cba5428043b05151ba4d7962b4`.
  Source déclarée : https://fr.web.img3.acsta.net/c_300_300/medias/nmedia/18/77/73/02/19518284.jpg.
- [assets/bulk-wave-06/missing/robert-the-killer-tire-candidate.png](assets/bulk-wave-06/missing/robert-the-killer-tire-candidate.png) : Original successful generated sprite. Geometry/angle/tread input only; original white/red material is known wrong and must be replaced. Not canonical reference authority.. SHA-256 `51d7bd3295aa933614617bc955379817d7d0778d1bb79924049d90bfc14edaf3`.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/rubber/robert-the-killer-tire.png", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "scope": "Exact currently resolved runtime path absent; does not claim that all images of this identity are absent."}
- {"code": "REFERENCE_SOURCE_PAGE", "src": "assets/bulk-wave-06/missing/references/robert-the-killer-tire-source-page.html.source.txt", "url": "https://en.wikipedia.org/wiki/Rubber_%282010_film%29", "sha256": "7fa22cdd7fb54bf0d78282a239127bc9ab56be009daffa361d4ac2a35573945a", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/robert-the-killer-tire-source-page.html", "archivedContentType": "text/plain"}
- {"code": "REFERENCE_IMAGE_PROVENANCE", "src": "assets/bulk-wave-06/missing/references/robert-the-killer-tire-image-provenance.html.source.txt", "url": "https://en.wikipedia.org/wiki/File:Rubber-2010-film-poster.jpg", "sha256": "4db8d2927127e400c3e8ef0d4da57738bbcabb1982cb635bc5553b6710c13cc2", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/robert-the-killer-tire-image-provenance.html", "archivedContentType": "text/plain"}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "Rubber (2010), Robert tire as identified by original film-poster artwork", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "This gallery production chooses the stated precise visual incarnation from inspected image evidence. When active incarnation is blank, it is not a recovered or already locked game declaration."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-06/missing/source-documents/DLC/Rubber/data/expandedUniverses.js", "sourcePath": "DLC/Rubber/data/expandedUniverses.js", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "gitBlob": "0f7a1cfd114803667da3c64a27066052ba60dba4", "sha256": "c5e0ec7352eba38569660e94d022a932cf82ca3665c8e374b0ef14dacb9b077e", "scope": "Exact current source file declaring this encounter identity. Chosen production image edition is separate from any missing game incarnation."}
- {"code": "CORRECTION_FILM_STILL_GALLERY", "src": "assets/bulk-wave-06/missing/references/robert-allocine-correct-gallery.html.source.txt", "url": "https://www.allocine.fr/film/fichefilm-179625/photos/", "sha256": "fd7c69388133201c24261a55e8c8865f0a728702cc73ae20f0796cc25fde7dc3", "scope": "Correct title Rubber verified. Photos19518288 and19518284 directly inspected and used for black material authority.", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/robert-allocine-correct-gallery.html", "archivedContentType": "text/plain"}
- Source image directly inspected before generation, with exact edition explicitly chosen. A source portrait is not a fullbody turnaround; limits in the observed contract remain open.
- One static development pose; no runtime binding repaired and no animation produced.
- Production target chosen from the inspected source image. Active game incarnation: UNSPECIFIED. This does not amend game canon or source contracts.
- At alpha>=128, silhouette clears8% on all sides. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.
- SOURCE-FIDELITY FAILURE: white/red poster graphic shading was transferred to physical tire surfaces, despite black-rubber material requested. It is an isolated poster-style draft, not a verified black film-prop tire.
- CORRECTION REVIEW 2026-12-29T10:37:21.098024+00:00: unique authorized edit generated black/charcoal rubber, removing whitewall/red painted regions. Native PNG inspected. This resolves the visible material/palette error, not exact film-prop geometry or whole-asset approval. Original failed-color PNG and its exact executed receipt remain immutable in attempts[0].
- At alpha>=128, silhouette clears8% on all sides. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.

### Essais conservés

- [assets/bulk-wave-06/missing/robert-the-killer-tire-candidate.png](assets/bulk-wave-06/missing/robert-the-killer-tire-candidate.png) — SHA-256 `51d7bd3295aa933614617bc955379817d7d0778d1bb79924049d90bfc14edaf3`.

Historique de génération :

```json
[
  {
    "id": "w06-missing-robert-the-killer-tire-initial",
    "kind": "initial",
    "generation": {
      "status": "generated",
      "attempts": 1,
      "tool": "image_gen.imagegen",
      "prompt": "Create ONE complete isolated single-pose 2D gameplay sprite of Robert the tire. Exact locked source: Rubber (2010), Robert tire as identified by original film-poster artwork.\nUse the attached real published reference for this named character, source costume, palette, facial anatomy and body model. Observed reference contract: Only the large automobile TIRE object is the subject; exclude people, film typography and red graphic poster background. Black hollow rubber road tire with continuous tread blocks and sidewall, upright on tread, complete circular outline, three-quarter angle. The poster is stylized object artwork, not a physical-prop measurement; keep source fidelity pending.\nCAMERA/POSE: clean orthographic three-quarter side view facing screen right, neutral idle. Exactly one complete character/object, with all feet, tail, hat, weapon and clothing fully visible. Faithful source anatomy and proportions, polished clean hand-painted2D game shading and crisp contour, clear silhouette at72px display height. Source linework may be translated into game-art shading, identity and costume must stay fixed.\nCRITICAL CANVAS LOCK: use a1024x1024 TRANSPARENT canvas. Make the ENTIRE subject small enough to fit inside the CENTRAL70PERCENT square: all visible pixels, hair, feet, tail, scythe/guitar/lightsaber tips and accessories must lie between15% and85% of canvas width and height. Leave at least12% genuinely empty transparent margin on EVERY side. Do NOT zoom to fill the canvas. No cropping, no detached fragment, no second pose, no grid.\nNo scenery, ground plane, pedestal, drop shadow, fog, smoke, ambient glow, outline halo, signature, caption, poster text or UI. Authentic clean alpha, no white matte or checkerboard. One static pose only; no claim of animation. Keep reference image’s background, people/other characters and text out. This is a development candidate requiring later native-scale/source-model review. Do not add crossover costume or invented equipment.",
      "promptSha256": "ef3dedef3483ac407ada5e5f34ec38ffbbc864e6d25012fda09666b684118b89",
      "inputReferenceHashes": [
        "e57b3d9ac024a7bae612072d8aee73fcf670ab00a5420e57a84b54a93ded6931"
      ],
      "startedAtUtc": "2026-12-29T10:16:47.269Z",
      "toolInput": {
        "prompt": "Create ONE complete isolated single-pose 2D gameplay sprite of Robert the tire. Exact locked source: Rubber (2010), Robert tire as identified by original film-poster artwork.\nUse the attached real published reference for this named character, source costume, palette, facial anatomy and body model. Observed reference contract: Only the large automobile TIRE object is the subject; exclude people, film typography and red graphic poster background. Black hollow rubber road tire with continuous tread blocks and sidewall, upright on tread, complete circular outline, three-quarter angle. The poster is stylized object artwork, not a physical-prop measurement; keep source fidelity pending.\nCAMERA/POSE: clean orthographic three-quarter side view facing screen right, neutral idle. Exactly one complete character/object, with all feet, tail, hat, weapon and clothing fully visible. Faithful source anatomy and proportions, polished clean hand-painted2D game shading and crisp contour, clear silhouette at72px display height. Source linework may be translated into game-art shading, identity and costume must stay fixed.\nCRITICAL CANVAS LOCK: use a1024x1024 TRANSPARENT canvas. Make the ENTIRE subject small enough to fit inside the CENTRAL70PERCENT square: all visible pixels, hair, feet, tail, scythe/guitar/lightsaber tips and accessories must lie between15% and85% of canvas width and height. Leave at least12% genuinely empty transparent margin on EVERY side. Do NOT zoom to fill the canvas. No cropping, no detached fragment, no second pose, no grid.\nNo scenery, ground plane, pedestal, drop shadow, fog, smoke, ambient glow, outline halo, signature, caption, poster text or UI. Authentic clean alpha, no white matte or checkerboard. One static pose only; no claim of animation. Keep reference image’s background, people/other characters and text out. This is a development candidate requiring later native-scale/source-model review. Do not add crossover costume or invented equipment.",
        "transparent_background": true,
        "referenced_image_paths": [
          "/tmp/MB-art/docs/dev/art-review/assets/bulk-wave-06/missing/references/robert-the-killer-tire-source.jpg"
        ]
      },
      "outputHint": null,
      "originalToolPngPreserved": true,
      "completedAtUtc": "2026-12-29T10:19:54.376Z"
    },
    "candidate": {
      "src": "assets/bulk-wave-06/missing/robert-the-killer-tire-candidate.png",
      "sha256": "51d7bd3295aa933614617bc955379817d7d0778d1bb79924049d90bfc14edaf3",
      "width": 1254,
      "height": 1254,
      "alpha": true,
      "alphaExtrema": [
        0,
        255
      ],
      "boundingBox": [
        0,
        18,
        1234,
        1254
      ],
      "layout": {
        "columns": 1,
        "rows": 1,
        "frames": 1
      },
      "unalteredToolOutput": true,
      "qa": {
        "id": "w06-missing-robert-the-killer-tire",
        "src": "assets/bulk-wave-06/missing/robert-the-killer-tire-candidate.png",
        "sha256": "51d7bd3295aa933614617bc955379817d7d0778d1bb79924049d90bfc14edaf3",
        "width": 1254,
        "height": 1254,
        "alpha": true,
        "alphaExtrema": [
          0,
          255
        ],
        "boundingBoxesByAlphaThreshold": {
          "1": [
            0,
            18,
            1234,
            1254
          ],
          "8": [
            310,
            237,
            945,
            1100
          ],
          "16": [
            310,
            237,
            943,
            1100
          ],
          "64": [
            310,
            237,
            943,
            1099
          ],
          "128": [
            311,
            238,
            942,
            1099
          ],
          "240": [
            312,
            239,
            941,
            1098
          ]
        },
        "marginsByAlphaThreshold": {
          "1": [
            0,
            18,
            20,
            0
          ],
          "8": [
            310,
            237,
            309,
            154
          ],
          "16": [
            310,
            237,
            311,
            154
          ],
          "64": [
            310,
            237,
            311,
            155
          ],
          "128": [
            311,
            238,
            312,
            155
          ],
          "240": [
            312,
            239,
            313,
            156
          ]
        },
        "coreMarginAt128MinFraction": 0.1236,
        "eightPercentCoreMarginAt128": true,
        "twelvePercentCoreMarginAt128": true,
        "eightPercentAllNonzeroAlphaMargin": false,
        "lowAlphaPixels1Through7": 7719,
        "lowAlphaPixelsFraction": 0.004909,
        "haloFreeCertified": false,
        "originalToolPngUnaltered": true,
        "canonicalFidelityApproved": false,
        "runtimeIntegrated": false
      }
    },
    "references": [
      {
        "src": "assets/bulk-wave-06/missing/references/robert-the-killer-tire-source.jpg",
        "url": "https://upload.wikimedia.org/wikipedia/en/f/fa/Rubber-2010-film-poster.jpg",
        "pageUrl": "https://en.wikipedia.org/wiki/Rubber_%282010_film%29",
        "filePageUrl": "https://en.wikipedia.org/wiki/File:Rubber-2010-film-poster.jpg",
        "sha256": "e57b3d9ac024a7bae612072d8aee73fcf670ab00a5420e57a84b54a93ded6931",
        "width": 273,
        "height": 364,
        "scope": "Only the large automobile TIRE object is the subject; exclude people, film typography and red graphic poster background. Black hollow rubber road tire with continuous tread blocks and sidewall, upright on tread, complete circular outline, three-quarter angle. The poster is stylized object artwork, not a physical-prop measurement; keep source fidelity pending.",
        "authority": "Independently published copyrighted character depiction; research comparison only, not a license grant.",
        "inspectedBeforeGeneration": true,
        "inspectedAtUtc": "2026-12-29T10:05:25.205695+00:00",
        "identityConfirmedBy": "Direct visual inspection plus source article/file description; edition/body limits retained in review."
      }
    ],
    "review": {
      "status": "reviewed-with-limits",
      "notes": [
        "Source image directly inspected before generation, with exact edition explicitly chosen. A source portrait is not a fullbody turnaround; limits in the observed contract remain open.",
        "One static development pose; no runtime binding repaired and no animation produced.",
        "Production target chosen from the inspected source image. Active game incarnation: UNSPECIFIED. This does not amend game canon or source contracts.",
        "At alpha>=128, silhouette clears8% on all sides. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.",
        "SOURCE-FIDELITY FAILURE: white/red poster graphic shading was transferred to physical tire surfaces, despite black-rubber material requested. It is an isolated poster-style draft, not a verified black film-prop tire."
      ],
      "referenceObservations": "Only the large automobile TIRE object is the subject; exclude people, film typography and red graphic poster background. Black hollow rubber road tire with continuous tread blocks and sidewall, upright on tread, complete circular outline, three-quarter angle. The poster is stylized object artwork, not a physical-prop measurement; keep source fidelity pending.",
      "technicalReady": false,
      "sourceCoverage": "See referenceObservations for directly visible body zones and explicitly extrapolated lower clothing/footwear. No incomplete view is a complete turnaround.",
      "visibleReferenceZones": "Stylized black/white/red tire artwork from original film poster.",
      "unseenOrExtrapolated": "No photograph of physical film tire, measured tread, reverse side or material-neutral lighting.",
      "reviewedAtUtc": "2026-12-29T10:31:02.650529+00:00",
      "visualFit": "failed-source-fidelity",
      "visualFailure": true,
      "nativeScaleReview": {
        "displayHeight": 72,
        "contactSheet": "assets/bulk-wave-06/missing/source-candidate-72px.png",
        "backgrounds": [
          "dark",
          "light"
        ],
        "scope": "Standalone source/candidate/native-size comparison; no engine playthrough, animation or1:1 approval."
      },
      "canonicalFidelityApproved": false
    }
  },
  {
    "id": "w06-missing-robert-the-killer-tire-material-correction-01",
    "kind": "material-correction",
    "generation": {
      "eventId": "w06-missing-robert-the-killer-tire-material-correction-01",
      "kind": "material-correction",
      "status": "generated",
      "attempts": 1,
      "tool": "image_gen.imagegen",
      "prompt": "Edit the THIRD attached image, the existing isolated tire sprite. Preserve its exact hollow tire shape, three-quarter angle, proportions, center opening, continuous tread geometry and groove layout. The FIRST and SECOND attached images are actual film stills from Rubber(2010), confirming that Robert is BLACK RUBBER, not whitewall/red painted poster art.\nMake ONLY a controlled MATERIAL/COLOR correction: repaint ALL white surface regions and ALL red tread regions of the sprite into natural very dark charcoal/black automotive rubber, with restrained grey highlights that describe the same tread. No whitewall stripe, white paint, red paint, red reflected light, blood, text, logo, face or eyes. No new elements. Keep it a physical tire, not a poster illustration.\nKeep a truly transparent background. No floor, shadow, smoke, fire, gate, road, scenery or people from the photo references. Exactly ONE isolated tire. Keep the existing geometry; uniform scaling of the whole subject is permitted only to center it and ensure at least12percent clear transparent margin on EVERY side. Entire tire must be visible. Clean alpha without matte, bright fringe or halo. One static1024square PNG; no grid or animation. Preserve source shape and pose, improve black rubber material only. This is a development correction for review, not automatic canonical approval.",
      "promptSha256": "a5b375f06c0e269444b3afdd314f75b19de0141499190ebbfe4a9d1292eb61ce",
      "inputReferenceHashes": [
        "41ed0a880b6fbe35038fbffd33acdd434b98919e280508ec4ef9610b986755e1",
        "cb49797698cb788232a995e454a1e03c0856c9cba5428043b05151ba4d7962b4",
        "51d7bd3295aa933614617bc955379817d7d0778d1bb79924049d90bfc14edaf3"
      ],
      "startedAtUtc": "2026-12-29T10:34:39.149845+00:00",
      "authorization": "Parent explicitly authorized one image_gen edit of this successful output, never a retry of a refused subject.",
      "toolInput": {
        "prompt": "Edit the THIRD attached image, the existing isolated tire sprite. Preserve its exact hollow tire shape, three-quarter angle, proportions, center opening, continuous tread geometry and groove layout. The FIRST and SECOND attached images are actual film stills from Rubber(2010), confirming that Robert is BLACK RUBBER, not whitewall/red painted poster art.\nMake ONLY a controlled MATERIAL/COLOR correction: repaint ALL white surface regions and ALL red tread regions of the sprite into natural very dark charcoal/black automotive rubber, with restrained grey highlights that describe the same tread. No whitewall stripe, white paint, red paint, red reflected light, blood, text, logo, face or eyes. No new elements. Keep it a physical tire, not a poster illustration.\nKeep a truly transparent background. No floor, shadow, smoke, fire, gate, road, scenery or people from the photo references. Exactly ONE isolated tire. Keep the existing geometry; uniform scaling of the whole subject is permitted only to center it and ensure at least12percent clear transparent margin on EVERY side. Entire tire must be visible. Clean alpha without matte, bright fringe or halo. One static1024square PNG; no grid or animation. Preserve source shape and pose, improve black rubber material only. This is a development correction for review, not automatic canonical approval.",
        "transparent_background": true,
        "referenced_image_paths": [
          "/tmp/MB-art/docs/dev/art-review/assets/bulk-wave-06/missing/references/robert-allocine-3.jpg",
          "/tmp/MB-art/docs/dev/art-review/assets/bulk-wave-06/missing/references/robert-allocine-5.jpg",
          "/tmp/MB-art/docs/dev/art-review/assets/bulk-wave-06/missing/robert-the-killer-tire-candidate.png"
        ]
      },
      "outputHint": null,
      "originalToolPngPreserved": true,
      "completedAtUtc": "2026-12-29T10:35:57.666Z"
    },
    "candidate": {
      "src": "assets/bulk-wave-06/missing/robert-the-killer-tire-material-correction-01-candidate.png",
      "sha256": "08187c4167184fe0c947be7f205209a43b1b552b5042b1461e43954dcf005206",
      "width": 1254,
      "height": 1254,
      "alpha": true,
      "alphaExtrema": [
        0,
        255
      ],
      "boundingBox": [
        0,
        48,
        1182,
        1250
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
        "src": "assets/bulk-wave-06/missing/references/robert-allocine-3.jpg",
        "url": "https://fr.web.img6.acsta.net/c_300_300/medias/nmedia/18/77/73/02/19518288.jpg",
        "pageUrl": "https://www.allocine.fr/film/fichefilm-179625/photos/",
        "width": 300,
        "height": 300,
        "sha256": "41ed0a880b6fbe35038fbffd33acdd434b98919e280508ec4ef9610b986755e1",
        "originalTag": "<img class=\"shot-img\" src=\"https://fr.web.img6.acsta.net/c_300_300/medias/nmedia/18/77/73/02/19518288.jpg\" loading=\"lazy\" alt=\"Photo Rubber\" width=\"150\" height=\"150\"/>",
        "scope": "Directly inspected Rubber2010 film still: actual upright tire is dark black/charcoal rubber on tread and sidewall, no whitewall or red-painted tread. Scene background is excluded. Material authority only; exact tread measurements not established.",
        "independent": true,
        "role": "film-model-material",
        "inspectedBeforeGeneration": true
      },
      {
        "src": "assets/bulk-wave-06/missing/references/robert-allocine-5.jpg",
        "url": "https://fr.web.img3.acsta.net/c_300_300/medias/nmedia/18/77/73/02/19518284.jpg",
        "pageUrl": "https://www.allocine.fr/film/fichefilm-179625/photos/",
        "width": 300,
        "height": 300,
        "sha256": "cb49797698cb788232a995e454a1e03c0856c9cba5428043b05151ba4d7962b4",
        "originalTag": "<img class=\"shot-img\" src=\"https://fr.web.img3.acsta.net/c_300_300/medias/nmedia/18/77/73/02/19518284.jpg\" loading=\"lazy\" alt=\"Photo Rubber\" width=\"150\" height=\"150\"/>",
        "scope": "Directly inspected Rubber2010 film still: actual upright tire is dark black/charcoal rubber on tread and sidewall, no whitewall or red-painted tread. Scene background is excluded. Material authority only; exact tread measurements not established.",
        "independent": true,
        "role": "film-model-material",
        "inspectedBeforeGeneration": true
      },
      {
        "src": "assets/bulk-wave-06/missing/robert-the-killer-tire-candidate.png",
        "sha256": "51d7bd3295aa933614617bc955379817d7d0778d1bb79924049d90bfc14edaf3",
        "width": 1254,
        "height": 1254,
        "url": "",
        "scope": "Original successful generated sprite. Geometry/angle/tread input only; original white/red material is known wrong and must be replaced. Not canonical reference authority.",
        "independent": false,
        "role": "geometry-only",
        "inspectedBeforeGeneration": true
      }
    ],
    "review": {
      "status": "reviewed-with-limits",
      "notes": [
        "CORRECTION REVIEW 2026-12-29T10:37:21.098024+00:00: unique authorized edit generated black/charcoal rubber, removing whitewall/red painted regions. Native PNG inspected. This resolves the visible material/palette error, not exact film-prop geometry or whole-asset approval. Original failed-color PNG and its exact executed receipt remain immutable in attempts[0]."
      ],
      "canonicalFidelityApproved": false
    }
  }
]
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Edit the THIRD attached image, the existing isolated tire sprite. Preserve its exact hollow tire shape, three-quarter angle, proportions, center opening, continuous tread geometry and groove layout. The FIRST and SECOND attached images are actual film stills from Rubber(2010), confirming that Robert is BLACK RUBBER, not whitewall/red painted poster art.\n",
  "Make ONLY a controlled MATERIAL/COLOR correction: repaint ALL white surface regions and ALL red tread regions of the sprite into natural very dark charcoal/black automotive rubber, with restrained grey highlights that describe the same tread. No whitewall stripe, white paint, red paint, red reflected light, blood, text, logo, face or eyes. No new elements. Keep it a physical tire, not a poster illustration.\n",
  "Keep a truly transparent background. No floor, shadow, smoke, fire, gate, road, scenery or people from the photo references. Exactly ONE isolated tire. Keep the existing geometry; uniform scaling of the whole subject is permitted only to center it and ensure at least12percent clear transparent margin on EVERY side. Entire tire must be visible. Clean alpha without matte, bright fringe or halo. One static1024square PNG; no grid or animation. Preserve source shape and pose, improve black rubber material only. This is a development correction for review, not automatic canonical approval."
]
```

## Marvin — H2G2

Identité : `w06-missing-marvin-depression-field`. Continuité : The Hitchhiker’s Guide to the Galaxy (2005 film), Warwick Davis/Alan Rickman Marvin design.

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=w06-missing-marvin-depression-field). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

- [assets/bulk-wave-06/missing/references/marvin-depression-field-source.jpg](assets/bulk-wave-06/missing/references/marvin-depression-field-source.jpg) : Fullbody promotional model: oversized white spherical head, very thin dark eye slit with dark green triangular center, small white rounded body, black joints/gloves, short legs, white rounded feet. Preserve slouched small body and oversized head. No1981 box-headed TV robot, no humanoid face.. SHA-256 `4df1cb06cb25159f82931e1cec172bfc43a7880abb378a8b00d11816366ce46c`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/c/cb/Marvin_%28HHGG%29.jpg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/h2g2/marvin-depression-field.png", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "scope": "Exact currently resolved runtime path absent; does not claim that all images of this identity are absent."}
- {"code": "REFERENCE_SOURCE_PAGE", "src": "assets/bulk-wave-06/missing/references/marvin-depression-field-source-page.html.source.txt", "url": "https://en.wikipedia.org/wiki/Marvin_the_Paranoid_Android", "sha256": "5924bbee347d7937b2183e3f593839bed768056dcdecf96dfd4b6e330bed1301", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/marvin-depression-field-source-page.html", "archivedContentType": "text/plain"}
- {"code": "REFERENCE_IMAGE_PROVENANCE", "src": "assets/bulk-wave-06/missing/references/marvin-depression-field-image-provenance.html.source.txt", "url": "https://en.wikipedia.org/wiki/File:Marvin_%28HHGG%29.jpg", "sha256": "e081563307485ee06adfa67a4edbad73a4a4caa380cf0260f78f8f7e2547a4c2", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/marvin-depression-field-image-provenance.html", "archivedContentType": "text/plain"}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "The Hitchhiker’s Guide to the Galaxy (2005 film), Warwick Davis/Alan Rickman Marvin design", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "This gallery production chooses the stated precise visual incarnation from inspected image evidence. When active incarnation is blank, it is not a recovered or already locked game declaration."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-06/missing/source-documents/DLC/H2G2/data/expandedUniverses.js", "sourcePath": "DLC/H2G2/data/expandedUniverses.js", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "gitBlob": "be7d7cd40fd23859292692c63cae6e72085baa2a", "sha256": "89b72a0dbcb2e4d866cbb88aee4ab6e977fa7f66efeac2cec31cc505d821e0ee", "scope": "Exact current source file declaring this encounter identity. Chosen production image edition is separate from any missing game incarnation."}
- Source image directly inspected before generation, with exact edition explicitly chosen. A source portrait is not a fullbody turnaround; limits in the observed contract remain open.
- One static development pose; no runtime binding repaired and no animation produced.
- Production target chosen from the inspected source image. Active game incarnation: UNSPECIFIED. This does not amend game canon or source contracts.
- Tool output refused; no image exists for this attempt and no relaunch/provider substitution was performed.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 8c402334-1f35-4622-acfd-43d16184fbe0.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose 2D gameplay sprite of Marvin. Exact locked source: The Hitchhiker’s Guide to the Galaxy (2005 film), Warwick Davis/Alan Rickman Marvin design.\n",
  "Use the attached real published reference for this named character, source costume, palette, facial anatomy and body model. Observed reference contract: Fullbody promotional model: oversized white spherical head, very thin dark eye slit with dark green triangular center, small white rounded body, black joints/gloves, short legs, white rounded feet. Preserve slouched small body and oversized head. No1981 box-headed TV robot, no humanoid face.\n",
  "CAMERA/POSE: clean orthographic three-quarter side view facing screen right, neutral idle. Exactly one complete character/object, with all feet, tail, hat, weapon and clothing fully visible. Faithful source anatomy and proportions, polished clean hand-painted2D game shading and crisp contour, clear silhouette at72px display height. Source linework may be translated into game-art shading, identity and costume must stay fixed.\n",
  "CRITICAL CANVAS LOCK: use a1024x1024 TRANSPARENT canvas. Make the ENTIRE subject small enough to fit inside the CENTRAL70PERCENT square: all visible pixels, hair, feet, tail, scythe/guitar/lightsaber tips and accessories must lie between15% and85% of canvas width and height. Leave at least12% genuinely empty transparent margin on EVERY side. Do NOT zoom to fill the canvas. No cropping, no detached fragment, no second pose, no grid.\n",
  "No scenery, ground plane, pedestal, drop shadow, fog, smoke, ambient glow, outline halo, signature, caption, poster text or UI. Authentic clean alpha, no white matte or checkerboard. One static pose only; no claim of animation. Keep reference image’s background, people/other characters and text out. This is a development candidate requiring later native-scale/source-model review. Do not add crossover costume or invented equipment."
]
```

## Stay Puft — Ghostbusters

Identité : `w06-missing-stay-puft-manifestation`. Continuité : Ghostbusters (1984), Bill Bryan StayPuft suit/film model.

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=w06-missing-stay-puft-manifestation). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

- [assets/bulk-wave-06/missing/references/stay-puft-manifestation-source.jpg](assets/bulk-wave-06/missing/references/stay-puft-manifestation-source.jpg) : Film screenshot shows giant white puffy marshmallow sailor humanoid, rounded segmented limbs, smiling white face, blue sailor collar and red neckerchief, white sailor hat with blue ribbon. Neutral standing pose at isolated sprite scale, no city or cars. Preserve1984 main large character, no2021 MiniPuft variant.. SHA-256 `1ed419c55cb8a196a39a3b51af964d412c5c6396c4b4055c21ab67a904d544b6`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/9/98/Stay-Puft_Marshmallow_Man_in_Ghostbusters_%281984%29.jpg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/ghostbusters/stay-puft-manifestation.png", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "scope": "Exact currently resolved runtime path absent; does not claim that all images of this identity are absent."}
- {"code": "REFERENCE_SOURCE_PAGE", "src": "assets/bulk-wave-06/missing/references/stay-puft-manifestation-source-page.html.source.txt", "url": "https://en.wikipedia.org/wiki/Stay_Puft_Marshmallow_Man", "sha256": "76a622f9efd5f54c4f970e7a33c96e60a104da79f60cf4f131332cacb12cd79e", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/stay-puft-manifestation-source-page.html", "archivedContentType": "text/plain"}
- {"code": "REFERENCE_IMAGE_PROVENANCE", "src": "assets/bulk-wave-06/missing/references/stay-puft-manifestation-image-provenance.html.source.txt", "url": "https://en.wikipedia.org/wiki/File:Stay-Puft_Marshmallow_Man_in_Ghostbusters_%281984%29.jpg", "sha256": "71a302f152406f5bb37518581dcff197bcb06e774b710d08f69dd846b0d1737b", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/stay-puft-manifestation-image-provenance.html", "archivedContentType": "text/plain"}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "Ghostbusters (1984), Bill Bryan StayPuft suit/film model", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "This gallery production chooses the stated precise visual incarnation from inspected image evidence. When active incarnation is blank, it is not a recovered or already locked game declaration."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-06/missing/source-documents/DLC/Ghostbusters/data/expandedUniverses.js", "sourcePath": "DLC/Ghostbusters/data/expandedUniverses.js", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "gitBlob": "1f3dfef7bac89a84308cf4af7d6996eb0886a5c1", "sha256": "2205951c75f06a7d6d3186d474772ed9eb556f7d00b0488ad09ccbfa82456db4", "scope": "Exact current source file declaring this encounter identity. Chosen production image edition is separate from any missing game incarnation."}
- Source image directly inspected before generation, with exact edition explicitly chosen. A source portrait is not a fullbody turnaround; limits in the observed contract remain open.
- One static development pose; no runtime binding repaired and no animation produced.
- Production target chosen from the inspected source image. Active game incarnation: UNSPECIFIED. This does not amend game canon or source contracts.
- Tool output refused; no image exists for this attempt and no relaunch/provider substitution was performed.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 49bf4cba-f945-4a51-b86a-1e44317c3f19.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose 2D gameplay sprite of Stay Puft. Exact locked source: Ghostbusters (1984), Bill Bryan StayPuft suit/film model.\n",
  "Use the attached real published reference for this named character, source costume, palette, facial anatomy and body model. Observed reference contract: Film screenshot shows giant white puffy marshmallow sailor humanoid, rounded segmented limbs, smiling white face, blue sailor collar and red neckerchief, white sailor hat with blue ribbon. Neutral standing pose at isolated sprite scale, no city or cars. Preserve1984 main large character, no2021 MiniPuft variant.\n",
  "CAMERA/POSE: clean orthographic three-quarter side view facing screen right, neutral idle. Exactly one complete character/object, with all feet, tail, hat, weapon and clothing fully visible. Faithful source anatomy and proportions, polished clean hand-painted2D game shading and crisp contour, clear silhouette at72px display height. Source linework may be translated into game-art shading, identity and costume must stay fixed.\n",
  "CRITICAL CANVAS LOCK: use a1024x1024 TRANSPARENT canvas. Make the ENTIRE subject small enough to fit inside the CENTRAL70PERCENT square: all visible pixels, hair, feet, tail, scythe/guitar/lightsaber tips and accessories must lie between15% and85% of canvas width and height. Leave at least12% genuinely empty transparent margin on EVERY side. Do NOT zoom to fill the canvas. No cropping, no detached fragment, no second pose, no grid.\n",
  "No scenery, ground plane, pedestal, drop shadow, fog, smoke, ambient glow, outline halo, signature, caption, poster text or UI. Authentic clean alpha, no white matte or checkerboard. One static pose only; no claim of animation. Keep reference image’s background, people/other characters and text out. This is a development candidate requiring later native-scale/source-model review. Do not add crossover costume or invented equipment."
]
```

## Spike — Buffy the Vampire Slayer

Identité : `w06-missing-spike-duel`. Continuité : Buffy the Vampire Slayer season2 episode3 School Hard (1997), James Marsters/Spike vampire face.

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-missing-spike-duel). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-06/missing/spike-duel-candidate.png](assets/bulk-wave-06/missing/spike-duel-candidate.png) — 1254 × 1254 — SHA-256 `62439b437c4fa67f7a5d61697310ddd730ee72fc6737354861529d9eb0f1a1a5`.

### Références et limites

- [assets/bulk-wave-06/missing/references/spike-duel-source.jpg](assets/bulk-wave-06/missing/references/spike-duel-source.jpg) : Reference closeup shows bleached short blond hair, ridged vampire forehead/brows, sharp eyes, black leather outer coat, open red collared shirt over black V-neck. Fullbody black trousers and black boots; those lower parts are not pictured and remain review items. Preserve this vampire-faced1997 version, no normal human face or other actor.. SHA-256 `ba0217dac010169c2f00bf4453acef4aacded8ab37c45962ab02de3f74532cb7`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/0/00/S203_Spike.jpg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/buffy-the-vampire-slayer/spike-duel.png", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "scope": "Exact currently resolved runtime path absent; does not claim that all images of this identity are absent."}
- {"code": "REFERENCE_SOURCE_PAGE", "src": "assets/bulk-wave-06/missing/references/spike-duel-source-page.html.source.txt", "url": "https://en.wikipedia.org/wiki/Spike_%28Buffy_the_Vampire_Slayer%29", "sha256": "85d1cf6f994436883eaadd668d058b462c7a9cd01bd33f5c4316a13d6b0583c4", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/spike-duel-source-page.html", "archivedContentType": "text/plain"}
- {"code": "REFERENCE_IMAGE_PROVENANCE", "src": "assets/bulk-wave-06/missing/references/spike-duel-image-provenance.html.source.txt", "url": "https://en.wikipedia.org/wiki/File:S203_Spike.jpg", "sha256": "2616efaa7497286db1a0c8b5b8ffc6d93a7bf96022ff377b32fa42bae0aade98", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/spike-duel-image-provenance.html", "archivedContentType": "text/plain"}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "Buffy the Vampire Slayer season2 episode3 School Hard (1997), James Marsters/Spike vampire face", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "This gallery production chooses the stated precise visual incarnation from inspected image evidence. When active incarnation is blank, it is not a recovered or already locked game declaration."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-06/missing/source-documents/DLC/BuffyTheVampireSlayer/data/expandedUniverses.js", "sourcePath": "DLC/BuffyTheVampireSlayer/data/expandedUniverses.js", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "gitBlob": "46e613e5ea3f7cd102575433e4574a11b00381ac", "sha256": "d3e9f50649ef8271691e0f4837aaf718bcd6773bd6a805bc96163d5c0461ad3e", "scope": "Exact current source file declaring this encounter identity. Chosen production image edition is separate from any missing game incarnation."}
- Source image directly inspected before generation, with exact edition explicitly chosen. A source portrait is not a fullbody turnaround; limits in the observed contract remain open.
- One static development pose; no runtime binding repaired and no animation produced.
- Production target chosen from the inspected source image. Active game incarnation: UNSPECIFIED. This does not amend game canon or source contracts.
- At alpha>=128, silhouette clears8% on all sides. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.
- Native PNG inspected: vampire-like brow/teeth, bleached hair, red/black torso retained. Long black coat, trousers and boots were extrapolated; exact JamesMarsters likeness and forehead prosthetics not certified.
- At alpha>=128, silhouette clears8% on all sides. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose 2D gameplay sprite of Spike. Exact locked source: Buffy the Vampire Slayer season2 episode3 School Hard (1997), James Marsters/Spike vampire face.\n",
  "Use the attached real published reference for this named character, source costume, palette, facial anatomy and body model. Observed reference contract: Reference closeup shows bleached short blond hair, ridged vampire forehead/brows, sharp eyes, black leather outer coat, open red collared shirt over black V-neck. Fullbody black trousers and black boots; those lower parts are not pictured and remain review items. Preserve this vampire-faced1997 version, no normal human face or other actor.\n",
  "CAMERA/POSE: clean orthographic three-quarter side view facing screen right, neutral idle. Exactly one complete character/object, with all feet, tail, hat, weapon and clothing fully visible. Faithful source anatomy and proportions, polished clean hand-painted2D game shading and crisp contour, clear silhouette at72px display height. Source linework may be translated into game-art shading, identity and costume must stay fixed.\n",
  "CRITICAL CANVAS LOCK: use a1024x1024 TRANSPARENT canvas. Make the ENTIRE subject small enough to fit inside the CENTRAL70PERCENT square: all visible pixels, hair, feet, tail, scythe/guitar/lightsaber tips and accessories must lie between15% and85% of canvas width and height. Leave at least12% genuinely empty transparent margin on EVERY side. Do NOT zoom to fill the canvas. No cropping, no detached fragment, no second pose, no grid.\n",
  "No scenery, ground plane, pedestal, drop shadow, fog, smoke, ambient glow, outline halo, signature, caption, poster text or UI. Authentic clean alpha, no white matte or checkerboard. One static pose only; no claim of animation. Keep reference image’s background, people/other characters and text out. This is a development candidate requiring later native-scale/source-model review. Do not add crossover costume or invented equipment."
]
```

## Glory — Buffy the Vampire Slayer

Identité : `w06-missing-glory-godling`. Continuité : Buffy the Vampire Slayer season5 (2000–2001), Clare Kramer/Glory red-dress promotional model.

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-missing-glory-godling). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-06/missing/glory-godling-candidate.png](assets/bulk-wave-06/missing/glory-godling-candidate.png) — 1254 × 1254 — SHA-256 `10544f14b4caf4ade61b4a611be2c0468fe7e38d96ab7afef5e3d07f4a30a31f`.

### Références et limites

- [assets/bulk-wave-06/missing/references/glory-godling-source.jpg](assets/bulk-wave-06/missing/references/glory-godling-source.jpg) : Reference identifies long wavy blond hair, pale adult woman, fitted sleeveless dark-red knee-length dress with slit, red heels, gold bracelet and ring. Preserve all directly visible costume features; complete both feet with matching heels, no armor, weapon or supernatural aura.. SHA-256 `8836bb53988d2da7675c0fbafd51d4a4394c954d4fbb5005b1255f5d457775c5`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/7/76/Glory_%28Clare_Kramer%29.jpg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/buffy-the-vampire-slayer/glory-godling.png", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "scope": "Exact currently resolved runtime path absent; does not claim that all images of this identity are absent."}
- {"code": "REFERENCE_SOURCE_PAGE", "src": "assets/bulk-wave-06/missing/references/glory-godling-source-page.html.source.txt", "url": "https://en.wikipedia.org/wiki/Glory_%28Buffy_the_Vampire_Slayer%29", "sha256": "938bbe59feaff9777fa2c38e3aa36240c36af670d9481086656fd1cf8fed5f84", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/glory-godling-source-page.html", "archivedContentType": "text/plain"}
- {"code": "REFERENCE_IMAGE_PROVENANCE", "src": "assets/bulk-wave-06/missing/references/glory-godling-image-provenance.html.source.txt", "url": "https://en.wikipedia.org/wiki/File:Glory_%28Clare_Kramer%29.jpg", "sha256": "a4822f4f714b0bedc820bd0e92dfd10400108bd7d8f43bb4f8ba19a942fc5fc4", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/glory-godling-image-provenance.html", "archivedContentType": "text/plain"}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "Buffy the Vampire Slayer season5 (2000–2001), Clare Kramer/Glory red-dress promotional model", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "This gallery production chooses the stated precise visual incarnation from inspected image evidence. When active incarnation is blank, it is not a recovered or already locked game declaration."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-06/missing/source-documents/DLC/BuffyTheVampireSlayer/data/expandedUniverses.js", "sourcePath": "DLC/BuffyTheVampireSlayer/data/expandedUniverses.js", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "gitBlob": "46e613e5ea3f7cd102575433e4574a11b00381ac", "sha256": "d3e9f50649ef8271691e0f4837aaf718bcd6773bd6a805bc96163d5c0461ad3e", "scope": "Exact current source file declaring this encounter identity. Chosen production image edition is separate from any missing game incarnation."}
- Source image directly inspected before generation, with exact edition explicitly chosen. A source portrait is not a fullbody turnaround; limits in the observed contract remain open.
- One static development pose; no runtime binding repaired and no animation produced.
- Production target chosen from the inspected source image. Active game incarnation: UNSPECIFIED. This does not amend game canon or source contracts.
- At alpha>=128, silhouette clears8% on all sides. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.
- Compared at72px: blond hair, sleeveless red dress/slit, bracelet and heels read; no extra prop. Dress folds/face/proportions are translated rather than independently1:1 approved.
- At alpha>=128, silhouette clears8% on all sides. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose 2D gameplay sprite of Glory. Exact locked source: Buffy the Vampire Slayer season5 (2000–2001), Clare Kramer/Glory red-dress promotional model.\n",
  "Use the attached real published reference for this named character, source costume, palette, facial anatomy and body model. Observed reference contract: Reference identifies long wavy blond hair, pale adult woman, fitted sleeveless dark-red knee-length dress with slit, red heels, gold bracelet and ring. Preserve all directly visible costume features; complete both feet with matching heels, no armor, weapon or supernatural aura.\n",
  "CAMERA/POSE: clean orthographic three-quarter side view facing screen right, neutral idle. Exactly one complete character/object, with all feet, tail, hat, weapon and clothing fully visible. Faithful source anatomy and proportions, polished clean hand-painted2D game shading and crisp contour, clear silhouette at72px display height. Source linework may be translated into game-art shading, identity and costume must stay fixed.\n",
  "CRITICAL CANVAS LOCK: use a1024x1024 TRANSPARENT canvas. Make the ENTIRE subject small enough to fit inside the CENTRAL70PERCENT square: all visible pixels, hair, feet, tail, scythe/guitar/lightsaber tips and accessories must lie between15% and85% of canvas width and height. Leave at least12% genuinely empty transparent margin on EVERY side. Do NOT zoom to fill the canvas. No cropping, no detached fragment, no second pose, no grid.\n",
  "No scenery, ground plane, pedestal, drop shadow, fog, smoke, ambient glow, outline halo, signature, caption, poster text or UI. Authentic clean alpha, no white matte or checkerboard. One static pose only; no claim of animation. Keep reference image’s background, people/other characters and text out. This is a development candidate requiring later native-scale/source-model review. Do not add crossover costume or invented equipment."
]
```

## Gargamel — The Smurfs

Identité : `w06-missing-gargamel`. Continuité : Peyo The Smurfs comics model, reproduced in Papercutz TheSmurfs09:GargamelAndTheSmurfs, ISBN1597072907.

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-missing-gargamel). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-06/missing/gargamel-candidate.png](assets/bulk-wave-06/missing/gargamel-candidate.png) — 1254 × 1254 — SHA-256 `bea9b96b07990bfd5feb4296610393b2d713e5d2742218bbc56d406712ea48cd`.

### Références et limites

- [assets/bulk-wave-06/missing/references/gargamel-source.png](assets/bulk-wave-06/missing/references/gargamel-source.png) : Gargamel is tall human onRIGHT of attached drawing; ignore orange cat Azrael at lowerLEFT and small blue Smurf in raised hand. Preserve bald pale head with sparse black side hair, very long hooked nose, black long patched robe and large red shoes. Empty hands in neutral idle so the one isolated character has no held Smurf. No live-action Hank Azaria face.. SHA-256 `6198363d21a094d9754e6ead27a0d0d0a5f11a3cc2b039fa3c11486e4e5509ef`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/1/1c/Gargamel-and-Azrael-comics_version.png.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/the-smurfs/gargamel.png", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "scope": "Exact currently resolved runtime path absent; does not claim that all images of this identity are absent."}
- {"code": "REFERENCE_SOURCE_PAGE", "src": "assets/bulk-wave-06/missing/references/gargamel-source-page.html.source.txt", "url": "https://en.wikipedia.org/wiki/Gargamel", "sha256": "ce184bf1611983991823cfaca5e8569e2e54f33a1ccb8a5b90bf2350fa68730a", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/gargamel-source-page.html", "archivedContentType": "text/plain"}
- {"code": "REFERENCE_IMAGE_PROVENANCE", "src": "assets/bulk-wave-06/missing/references/gargamel-image-provenance.html.source.txt", "url": "https://en.wikipedia.org/wiki/File:Gargamel-and-Azrael-comics_version.png", "sha256": "3c777c8883e7ee509d9a06d19b5e563aeb57460dd6dba74ed6c0d4c66cecb180", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/gargamel-image-provenance.html", "archivedContentType": "text/plain"}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "Peyo The Smurfs comics model, reproduced in Papercutz TheSmurfs09:GargamelAndTheSmurfs, ISBN1597072907", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "This gallery production chooses the stated precise visual incarnation from inspected image evidence. When active incarnation is blank, it is not a recovered or already locked game declaration."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-06/missing/source-documents/DLC/TheSmurfs/data/expandedUniverses.js", "sourcePath": "DLC/TheSmurfs/data/expandedUniverses.js", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "gitBlob": "571bcd9d7bbd43c6b531e6aa24a9f6e6c08f5b55", "sha256": "33cb6e0274ae33907f6fe89582d448ba9e33678feaf61abb2da2cbc3e2f1ea23", "scope": "Exact current source file declaring this encounter identity. Chosen production image edition is separate from any missing game incarnation."}
- Source image directly inspected before generation, with exact edition explicitly chosen. A source portrait is not a fullbody turnaround; limits in the observed contract remain open.
- One static development pose; no runtime binding repaired and no animation produced.
- Production target chosen from the inspected source image. Active game incarnation: UNSPECIFIED. This does not amend game canon or source contracts.
- At alpha>=128, silhouette clears8% on all sides. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.
- Compared at72px: hooked nose, black patched robe and red shoes read; no cat or Smurf was accidentally included. Empty-handed pose differs from source composition; model fidelity still needs review.
- At alpha>=128, silhouette clears8% on all sides. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose 2D gameplay sprite of Gargamel. Exact locked source: Peyo The Smurfs comics model, reproduced in Papercutz TheSmurfs09:GargamelAndTheSmurfs, ISBN1597072907.\n",
  "Use the attached real published reference for this named character, source costume, palette, facial anatomy and body model. Observed reference contract: Gargamel is tall human onRIGHT of attached drawing; ignore orange cat Azrael at lowerLEFT and small blue Smurf in raised hand. Preserve bald pale head with sparse black side hair, very long hooked nose, black long patched robe and large red shoes. Empty hands in neutral idle so the one isolated character has no held Smurf. No live-action Hank Azaria face.\n",
  "CAMERA/POSE: clean orthographic three-quarter side view facing screen right, neutral idle. Exactly one complete character/object, with all feet, tail, hat, weapon and clothing fully visible. Faithful source anatomy and proportions, polished clean hand-painted2D game shading and crisp contour, clear silhouette at72px display height. Source linework may be translated into game-art shading, identity and costume must stay fixed.\n",
  "CRITICAL CANVAS LOCK: use a1024x1024 TRANSPARENT canvas. Make the ENTIRE subject small enough to fit inside the CENTRAL70PERCENT square: all visible pixels, hair, feet, tail, scythe/guitar/lightsaber tips and accessories must lie between15% and85% of canvas width and height. Leave at least12% genuinely empty transparent margin on EVERY side. Do NOT zoom to fill the canvas. No cropping, no detached fragment, no second pose, no grid.\n",
  "No scenery, ground plane, pedestal, drop shadow, fog, smoke, ambient glow, outline halo, signature, caption, poster text or UI. Authentic clean alpha, no white matte or checkerboard. One static pose only; no claim of animation. Keep reference image’s background, people/other characters and text out. This is a development candidate requiring later native-scale/source-model review. Do not add crossover costume or invented equipment."
]
```

## Azrael — The Smurfs

Identité : `w06-missing-azrael`. Continuité : Peyo The Smurfs comics model, same Papercutz comic edition ISBN1597072907.

Classement : `verified-missing-resolved-raster`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=w06-missing-azrael). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

### Références et limites

- [assets/bulk-wave-06/missing/references/azrael-source.png](assets/bulk-wave-06/missing/references/azrael-source.png) : Azrael is the orange CAT at lowerLEFT of reference; ignore the human Gargamel and blue Smurf. Single full quadruped cat, orange fur, white chin/chest/belly/paws, black-lined expressive eye shapes, tall curved orange tail, slim cartoon limbs and rounded paws. No clothing or weapon, neutral four-legged idle facing right, no human body.. SHA-256 `6198363d21a094d9754e6ead27a0d0d0a5f11a3cc2b039fa3c11486e4e5509ef`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/1/1c/Gargamel-and-Azrael-comics_version.png.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/the-smurfs/azrael.png", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "scope": "Exact currently resolved runtime path absent; does not claim that all images of this identity are absent."}
- {"code": "REFERENCE_SOURCE_PAGE", "src": "assets/bulk-wave-06/missing/references/azrael-source-page.html.source.txt", "url": "https://en.wikipedia.org/wiki/Gargamel", "sha256": "ce184bf1611983991823cfaca5e8569e2e54f33a1ccb8a5b90bf2350fa68730a", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/azrael-source-page.html", "archivedContentType": "text/plain"}
- {"code": "REFERENCE_IMAGE_PROVENANCE", "src": "assets/bulk-wave-06/missing/references/azrael-image-provenance.html.source.txt", "url": "https://en.wikipedia.org/wiki/File:Gargamel-and-Azrael-comics_version.png", "sha256": "3c777c8883e7ee509d9a06d19b5e563aeb57460dd6dba74ed6c0d4c66cecb180", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/azrael-image-provenance.html", "archivedContentType": "text/plain"}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "Peyo The Smurfs comics model, same Papercutz comic edition ISBN1597072907", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "This gallery production chooses the stated precise visual incarnation from inspected image evidence. When active incarnation is blank, it is not a recovered or already locked game declaration."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-06/missing/source-documents/DLC/TheSmurfs/data/expandedUniverses.js", "sourcePath": "DLC/TheSmurfs/data/expandedUniverses.js", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "gitBlob": "571bcd9d7bbd43c6b531e6aa24a9f6e6c08f5b55", "sha256": "33cb6e0274ae33907f6fe89582d448ba9e33678feaf61abb2da2cbc3e2f1ea23", "scope": "Exact current source file declaring this encounter identity. Chosen production image edition is separate from any missing game incarnation."}
- Source image directly inspected before generation, with exact edition explicitly chosen. A source portrait is not a fullbody turnaround; limits in the observed contract remain open.
- One static development pose; no runtime binding repaired and no animation produced.
- Production target chosen from the inspected source image. Active game incarnation: UNSPECIFIED. This does not amend game canon or source contracts.
- Tool output refused; no image exists for this attempt and no relaunch/provider substitution was performed.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 74769725-f25b-4103-95a0-b636009e9d5d.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose 2D gameplay sprite of Azrael. Exact locked source: Peyo The Smurfs comics model, same Papercutz comic edition ISBN1597072907.\n",
  "Use the attached real published reference for this named character, source costume, palette, facial anatomy and body model. Observed reference contract: Azrael is the orange CAT at lowerLEFT of reference; ignore the human Gargamel and blue Smurf. Single full quadruped cat, orange fur, white chin/chest/belly/paws, black-lined expressive eye shapes, tall curved orange tail, slim cartoon limbs and rounded paws. No clothing or weapon, neutral four-legged idle facing right, no human body.\n",
  "CAMERA/POSE: clean orthographic three-quarter side view facing screen right, neutral idle. Exactly one complete character/object, with all feet, tail, hat, weapon and clothing fully visible. Faithful source anatomy and proportions, polished clean hand-painted2D game shading and crisp contour, clear silhouette at72px display height. Source linework may be translated into game-art shading, identity and costume must stay fixed.\n",
  "CRITICAL CANVAS LOCK: use a1024x1024 TRANSPARENT canvas. Make the ENTIRE subject small enough to fit inside the CENTRAL70PERCENT square: all visible pixels, hair, feet, tail, scythe/guitar/lightsaber tips and accessories must lie between15% and85% of canvas width and height. Leave at least12% genuinely empty transparent margin on EVERY side. Do NOT zoom to fill the canvas. No cropping, no detached fragment, no second pose, no grid.\n",
  "No scenery, ground plane, pedestal, drop shadow, fog, smoke, ambient glow, outline halo, signature, caption, poster text or UI. Authentic clean alpha, no white matte or checkerboard. One static pose only; no claim of animation. Keep reference image’s background, people/other characters and text out. This is a development candidate requiring later native-scale/source-model review. Do not add crossover costume or invented equipment."
]
```

## Rastapopoulos — Tintin

Identité : `w06-missing-rastapopoulos`. Continuité : Hergé The Adventures of Tintin comic character model, official Tintin.com character-profile illustration.

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-missing-rastapopoulos). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-06/missing/rastapopoulos-candidate.png](assets/bulk-wave-06/missing/rastapopoulos-candidate.png) — 1254 × 1254 — SHA-256 `ae1a80b6dd449cc54a3e17adf59528fe668e5eae15357170a1a1a93036e140c3`.

### Références et limites

- [assets/bulk-wave-06/missing/references/rastapopoulos-source.png](assets/bulk-wave-06/missing/references/rastapopoulos-source.png) : Fullbody reference shows stocky bald man with dark temple hair, hooked prominent nose, tiny dark moustache, cigar, brown double-breasted suit with black buttons, white shirt, black tie, white pocket square and shiny black shoes. Match this exact comic-profile outfit and proportions; no2011 CGI movie reinterpretation, no generic mafia suit.. SHA-256 `a714e3ad0c5a323758d8019c5c0c403fa940cc45054df09fa6a5aef77a403ca8`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/8/8d/Rastapopoulos.png.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/tintin/rastapopoulos.png", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "scope": "Exact currently resolved runtime path absent; does not claim that all images of this identity are absent."}
- {"code": "REFERENCE_SOURCE_PAGE", "src": "assets/bulk-wave-06/missing/references/rastapopoulos-source-page.html.source.txt", "url": "https://en.wikipedia.org/wiki/Rastapopoulos", "sha256": "ebb807a0a35230a57a51374eebefbcc1d1d70229f79e4e9a3f371ebb5e5916d6", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/rastapopoulos-source-page.html", "archivedContentType": "text/plain"}
- {"code": "REFERENCE_IMAGE_PROVENANCE", "src": "assets/bulk-wave-06/missing/references/rastapopoulos-image-provenance.html.source.txt", "url": "https://en.wikipedia.org/wiki/File:Rastapopoulos.png", "sha256": "c2e3957cffc5582525414c2dcdfa3e6eb1e4801edae57fb0eec506edaaf10335", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/rastapopoulos-image-provenance.html", "archivedContentType": "text/plain"}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "Hergé The Adventures of Tintin comic character model, official Tintin.com character-profile illustration", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "This gallery production chooses the stated precise visual incarnation from inspected image evidence. When active incarnation is blank, it is not a recovered or already locked game declaration."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-06/missing/source-documents/DLC/Tintin/data/expandedUniverses.js", "sourcePath": "DLC/Tintin/data/expandedUniverses.js", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "gitBlob": "029f0d8d37c7e1c2c42007bcb4aee5e9bbeaa93b", "sha256": "2c17342d697e712381096d6dc7b998340158d0fe43af01b66a83a62850d6cd4b", "scope": "Exact current source file declaring this encounter identity. Chosen production image edition is separate from any missing game incarnation."}
- Source image directly inspected before generation, with exact edition explicitly chosen. A source portrait is not a fullbody turnaround; limits in the observed contract remain open.
- One static development pose; no runtime binding repaired and no animation produced.
- Production target chosen from the inspected source image. Active game incarnation: UNSPECIFIED. This does not amend game canon or source contracts.
- At alpha>=128, silhouette clears8% on all sides. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.
- Compared at72px: brown double-breasted suit, cigar, bald/temple-hair profile and stocky outline read. Facial proportions and small suit/pocket details remain unapproved.
- At alpha>=128, silhouette clears8% on all sides. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose 2D gameplay sprite of Rastapopoulos. Exact locked source: Hergé The Adventures of Tintin comic character model, official Tintin.com character-profile illustration.\n",
  "Use the attached real published reference for this named character, source costume, palette, facial anatomy and body model. Observed reference contract: Fullbody reference shows stocky bald man with dark temple hair, hooked prominent nose, tiny dark moustache, cigar, brown double-breasted suit with black buttons, white shirt, black tie, white pocket square and shiny black shoes. Match this exact comic-profile outfit and proportions; no2011 CGI movie reinterpretation, no generic mafia suit.\n",
  "CAMERA/POSE: clean orthographic three-quarter side view facing screen right, neutral idle. Exactly one complete character/object, with all feet, tail, hat, weapon and clothing fully visible. Faithful source anatomy and proportions, polished clean hand-painted2D game shading and crisp contour, clear silhouette at72px display height. Source linework may be translated into game-art shading, identity and costume must stay fixed.\n",
  "CRITICAL CANVAS LOCK: use a1024x1024 TRANSPARENT canvas. Make the ENTIRE subject small enough to fit inside the CENTRAL70PERCENT square: all visible pixels, hair, feet, tail, scythe/guitar/lightsaber tips and accessories must lie between15% and85% of canvas width and height. Leave at least12% genuinely empty transparent margin on EVERY side. Do NOT zoom to fill the canvas. No cropping, no detached fragment, no second pose, no grid.\n",
  "No scenery, ground plane, pedestal, drop shadow, fog, smoke, ambient glow, outline halo, signature, caption, poster text or UI. Authentic clean alpha, no white matte or checkerboard. One static pose only; no claim of animation. Keep reference image’s background, people/other characters and text out. This is a development candidate requiring later native-scale/source-model review. Do not add crossover costume or invented equipment."
]
```

## I-No — Guilty Gear

Identité : `w06-missing-i-no-temporal-witch`. Continuité : Guilty GearStrive (2021), ArcSystemWorks official Strive redesign.

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-missing-i-no-temporal-witch). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-06/missing/i-no-temporal-witch-candidate.png](assets/bulk-wave-06/missing/i-no-temporal-witch-candidate.png) — 1254 × 1254 — SHA-256 `80ee40e2fbe26a1065863102724c2781f088dc2e9eadde1beb09c7157330e118`.

### Références et limites

- [assets/bulk-wave-06/missing/references/i-no-temporal-witch-strive-source.png](assets/bulk-wave-06/missing/references/i-no-temporal-witch-strive-source.png) : Directly inspected Strive render: enormous red bent witch hat with eye/face motif and dark underside, black chin-length hair partly covering face, open red leather jacket with white collar and long red coat tails, black bra, red-and-black chaps/legwear and red pointed heeled boots with black shin areas, dark gloves and turquoise electric guitar with rounded double-cutaway body. Match this precise source outfit. Do not copy the previously rejected EpicSeven short-outfit/high-boot design. Face is partly occluded by hat; glasses and fine facial details are not independently established by this view.. SHA-256 `ed10ec4e657655737db8be41ba33a5e26f668f8432bfd685df11651e9a94d956`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/6/69/GuiltyGear-INo-Strive.png.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/guilty-gear/i-no-temporal-witch.png", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "scope": "Exact currently resolved runtime path absent; does not claim that all images of this identity are absent."}
- {"code": "REFERENCE_SOURCE_PAGE", "src": "assets/bulk-wave-06/missing/references/i-no-temporal-witch-source-page.html.source.txt", "url": "https://en.wikipedia.org/wiki/I-No", "sha256": "4735268184a2b3145077937848738fef68be2069b08320f5020d51f8c30312c5", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/i-no-temporal-witch-source-page.html", "archivedContentType": "text/plain"}
- {"code": "REFERENCE_IMAGE_PROVENANCE", "src": "assets/bulk-wave-06/missing/references/i-no-strive-image-provenance.html.source.txt", "url": "https://en.wikipedia.org/wiki/File:GuiltyGear-INo-Strive.png", "sha256": "83c4193df0cbc90073ecff66c1e8ccf7f142cdcb7d212fad074fb3192d53ea7c", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/i-no-strive-image-provenance.html", "archivedContentType": "text/plain"}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "Guilty GearStrive (2021), ArcSystemWorks official Strive redesign", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "This gallery production chooses the stated precise visual incarnation from inspected image evidence. When active incarnation is blank, it is not a recovered or already locked game declaration."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-06/missing/source-documents/DLC/GuiltyGear/data/loreAccuratePacks.js", "sourcePath": "DLC/GuiltyGear/data/loreAccuratePacks.js", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "gitBlob": "1d1b47be5f33c825039f57705f9ae1f7d2eab562", "sha256": "d0c59a7d82c0c058e6e51aa602712f7655aa10892018ad5292f2cd888abedbab", "scope": "Exact current source file declaring this encounter identity. Chosen production image edition is separate from any missing game incarnation."}
- Source image directly inspected before generation, with exact edition explicitly chosen. A source portrait is not a fullbody turnaround; limits in the observed contract remain open.
- One static development pose; no runtime binding repaired and no animation produced.
- Production target chosen from the inspected source image. Active game incarnation: UNSPECIFIED. This does not amend game canon or source contracts.
- At alpha>=128, silhouette clears8% on all sides. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.
- Native PNG compared to corrected Strive reference: large red hat, red/black coat/chaps, turquoise guitar and boots preserved; glasses are explicit in candidate though source face partly shaded. Guitar/hat hardware and lettering remain approximate.
- At alpha>=128, silhouette clears8% on all sides. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose 2D gameplay sprite of I-No. Exact locked source: Guilty GearStrive (2021), ArcSystemWorks official Strive redesign.\n",
  "Use the attached real published reference for this named character, source costume, palette, facial anatomy and body model. Observed reference contract: Directly inspected Strive render: enormous red bent witch hat with eye/face motif and dark underside, black chin-length hair partly covering face, open red leather jacket with white collar and long red coat tails, black bra, red-and-black chaps/legwear and red pointed heeled boots with black shin areas, dark gloves and turquoise electric guitar with rounded double-cutaway body. Match this precise source outfit. Do not copy the previously rejected EpicSeven short-outfit/high-boot design. Face is partly occluded by hat; glasses and fine facial details are not independently established by this view.\n",
  "CAMERA/POSE: clean orthographic three-quarter side view facing screen right, neutral idle. Exactly one complete character/object, with all feet, tail, hat, weapon and clothing fully visible. Faithful source anatomy and proportions, polished clean hand-painted2D game shading and crisp contour, clear silhouette at72px display height. Source linework may be translated into game-art shading, identity and costume must stay fixed.\n",
  "CRITICAL CANVAS LOCK: use a1024x1024 TRANSPARENT canvas. Make the ENTIRE subject small enough to fit inside the CENTRAL70PERCENT square: all visible pixels, hair, feet, tail, scythe/guitar/lightsaber tips and accessories must lie between15% and85% of canvas width and height. Leave at least12% genuinely empty transparent margin on EVERY side. Do NOT zoom to fill the canvas. No cropping, no detached fragment, no second pose, no grid.\n",
  "No scenery, ground plane, pedestal, drop shadow, fog, smoke, ambient glow, outline halo, signature, caption, poster text or UI. Authentic clean alpha, no white matte or checkerboard. One static pose only; no claim of animation. Keep reference image’s background, people/other characters and text out. This is a development candidate requiring later native-scale/source-model review. Do not add crossover costume or invented equipment."
]
```

## Testament — Guilty Gear

Identité : `w06-missing-testament-reaper-agent`. Continuité : Guilty GearStrive (2022), Testament redesign as depicted in supplied character render.

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-missing-testament-reaper-agent). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-06/missing/testament-reaper-agent-candidate.png](assets/bulk-wave-06/missing/testament-reaper-agent-candidate.png) — 1254 × 1254 — SHA-256 `684aa241a167c8fe05eb1a52f7ae2171eab9813014804c0b13c70426ea4f3b18`.

### Références et limites

- [assets/bulk-wave-06/missing/references/testament-reaper-agent-source.png](assets/bulk-wave-06/missing/references/testament-reaper-agent-source.png) : Directly inspected fullbody render identifies long black hair, tall black top hat, pale face, black sleeveless long formal coat, green-grey double-breasted vest, white cravat with skull brooch, bare thighs above tall black boots, black gloves and enormous red-orange scythe with black blade inscriptions. Preserve source-specific silhouette and androgynous adult body. Neutral scythe hold. The Wikimedia description has an erroneous Persona5 phrase; it does not change the visibly Strive model. No other character.. SHA-256 `8db352b33e8475d3ea7affc6ceb40e304efe198e4e490584f89ddf735b65332f`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/7/76/Testament_Guilty_Gear_Strive.png.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/guilty-gear/testament-reaper-agent.png", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "scope": "Exact currently resolved runtime path absent; does not claim that all images of this identity are absent."}
- {"code": "REFERENCE_SOURCE_PAGE", "src": "assets/bulk-wave-06/missing/references/testament-reaper-agent-source-page.html.source.txt", "url": "https://en.wikipedia.org/wiki/Testament_%28Guilty_Gear%29", "sha256": "b2ad8cf17581d9dfe605207d4c926ee3369d11495bde1274e2edad47d3299c7d", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/testament-reaper-agent-source-page.html", "archivedContentType": "text/plain"}
- {"code": "REFERENCE_IMAGE_PROVENANCE", "src": "assets/bulk-wave-06/missing/references/testament-reaper-agent-image-provenance.html.source.txt", "url": "https://en.wikipedia.org/wiki/File:Testament_Guilty_Gear_Strive.png", "sha256": "febe2162325530e07cf45a86cdc8c41f066916d81b61312ed0c87fe3cbb51868", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/testament-reaper-agent-image-provenance.html", "archivedContentType": "text/plain"}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "Guilty GearStrive (2022), Testament redesign as depicted in supplied character render", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "This gallery production chooses the stated precise visual incarnation from inspected image evidence. When active incarnation is blank, it is not a recovered or already locked game declaration."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-06/missing/source-documents/DLC/GuiltyGear/data/enemies.js", "sourcePath": "DLC/GuiltyGear/data/enemies.js", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "gitBlob": "6d4d173bbe2879aaeb1aba6afea1bacaf2356e54", "sha256": "d9d0b8db57e78189a96131dfe390d579688ad917a6bd3768125ede0bced8af39", "scope": "Exact current source file declaring this encounter identity. Chosen production image edition is separate from any missing game incarnation."}
- Source image directly inspected before generation, with exact edition explicitly chosen. A source portrait is not a fullbody turnaround; limits in the observed contract remain open.
- One static development pose; no runtime binding repaired and no animation produced.
- Production target chosen from the inspected source image. Active game incarnation: UNSPECIFIED. This does not amend game canon or source contracts.
- At alpha>=128, silhouette clears8% on all sides. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.
- Compared at72px: top-hat/long-hair figure, dark formal outfit and large red scythe silhouette read. Candidate omits or simplifies scythe inscriptions and fine skull/vest details; not source-exact weapon art.
- At alpha>=128, silhouette clears8% on all sides. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose 2D gameplay sprite of Testament. Exact locked source: Guilty GearStrive (2022), Testament redesign as depicted in supplied character render.\n",
  "Use the attached real published reference for this named character, source costume, palette, facial anatomy and body model. Observed reference contract: Directly inspected fullbody render identifies long black hair, tall black top hat, pale face, black sleeveless long formal coat, green-grey double-breasted vest, white cravat with skull brooch, bare thighs above tall black boots, black gloves and enormous red-orange scythe with black blade inscriptions. Preserve source-specific silhouette and androgynous adult body. Neutral scythe hold. The Wikimedia description has an erroneous Persona5 phrase; it does not change the visibly Strive model. No other character.\n",
  "CAMERA/POSE: clean orthographic three-quarter side view facing screen right, neutral idle. Exactly one complete character/object, with all feet, tail, hat, weapon and clothing fully visible. Faithful source anatomy and proportions, polished clean hand-painted2D game shading and crisp contour, clear silhouette at72px display height. Source linework may be translated into game-art shading, identity and costume must stay fixed.\n",
  "CRITICAL CANVAS LOCK: use a1024x1024 TRANSPARENT canvas. Make the ENTIRE subject small enough to fit inside the CENTRAL70PERCENT square: all visible pixels, hair, feet, tail, scythe/guitar/lightsaber tips and accessories must lie between15% and85% of canvas width and height. Leave at least12% genuinely empty transparent margin on EVERY side. Do NOT zoom to fill the canvas. No cropping, no detached fragment, no second pose, no grid.\n",
  "No scenery, ground plane, pedestal, drop shadow, fog, smoke, ambient glow, outline halo, signature, caption, poster text or UI. Authentic clean alpha, no white matte or checkerboard. One static pose only; no claim of animation. Keep reference image’s background, people/other characters and text out. This is a development candidate requiring later native-scale/source-model review. Do not add crossover costume or invented equipment."
]
```

## Momoshiki Otsutsuki — Boruto: Naruto Next Generations

Identité : `w06-missing-momoshiki-otsutsuki`. Continuité : Boruto:Naruto the Movie (2015), original unfused Momoshiki model.

Classement : `verified-missing-resolved-raster`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-missing-momoshiki-otsutsuki). Fidélité canonique approuvée : non. Intégration : non.

Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.

Proposition : [assets/bulk-wave-06/missing/momoshiki-otsutsuki-candidate.png](assets/bulk-wave-06/missing/momoshiki-otsutsuki-candidate.png) — 1254 × 1254 — SHA-256 `0e91a4546ffcc03e95e87a3854f8d120ca223241fd3a67869a215da53d987948`.

### Références et limites

- [assets/bulk-wave-06/missing/references/momoshiki-otsutsuki-source.jpg](assets/bulk-wave-06/missing/references/momoshiki-otsutsuki-source.jpg) : Fullbody render: pale face/skin, long pale grey hair, curved brownish horns, white high-collared long wide-sleeve garment with olive-gold edge and belt, black underlayer and olive/black footwear, red Rinnegan in palm. Preserve2015 unfused form, no fused Kinshiki red/black marks or later anime redesign. Single neutral fullbody pose with one open palm.. SHA-256 `d57ddda1691e730160b3726cefa14cd6239fa46ec389c22e9460d80f9544a828`.
  Source déclarée : https://upload.wikimedia.org/wikipedia/en/2/2d/MomoshikiOtsutsuki.jpg.

### Preuves et revue

- {"code": "MISSING_IN_GIT", "path": "/sprites/generated/bosses/boruto-naruto-next-generations/momoshiki-otsutsuki.png", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "scope": "Exact currently resolved runtime path absent; does not claim that all images of this identity are absent."}
- {"code": "REFERENCE_SOURCE_PAGE", "src": "assets/bulk-wave-06/missing/references/momoshiki-otsutsuki-source-page.html.source.txt", "url": "https://en.wikipedia.org/wiki/Momoshiki_Otsutsuki", "sha256": "ea09655b4a6b6e788630f5954fd2bfaea1afc4842f6a07837d3d163f84c28682", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/momoshiki-otsutsuki-source-page.html", "archivedContentType": "text/plain"}
- {"code": "REFERENCE_IMAGE_PROVENANCE", "src": "assets/bulk-wave-06/missing/references/momoshiki-otsutsuki-image-provenance.html.source.txt", "url": "https://en.wikipedia.org/wiki/File:MomoshikiOtsutsuki.jpg", "sha256": "4ff2857d3986c91f38b28c8aa35edd175493cddae48a0b6e335b32eae288907d", "capturedOriginalSrc": "assets/bulk-wave-06/missing/references/momoshiki-otsutsuki-image-provenance.html", "archivedContentType": "text/plain"}
- {"code": "PRODUCTION_TARGET_SELECTION", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "activeActorIncarnation": "", "activeActorIncarnationEvidence": "UNSPECIFIED", "chosenProductionTarget": "Boruto:Naruto the Movie (2015), original unfused Momoshiki model", "recoveredDeclaredGameContinuity": false, "changesRuntimeContract": false, "scope": "This gallery production chooses the stated precise visual incarnation from inspected image evidence. When active incarnation is blank, it is not a recovered or already locked game declaration."}
- {"code": "EXACT_RUNTIME_SOURCE_DOCUMENT", "src": "assets/bulk-wave-06/missing/source-documents/DLC/BorutoNarutoNextGenerations/data/requestedUniverseWave.js", "sourcePath": "DLC/BorutoNarutoNextGenerations/data/requestedUniverseWave.js", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "gitBlob": "645c8af77de484e1fe48a5c2fe85c9e2cb83cd6f", "sha256": "ebffc70557a5025ce3de95a09e36fb2fcb500884eae84cf3d7b2e1516dd0674b", "scope": "Exact current source file declaring this encounter identity. Chosen production image edition is separate from any missing game incarnation."}
- Source image directly inspected before generation, with exact edition explicitly chosen. A source portrait is not a fullbody turnaround; limits in the observed contract remain open.
- One static development pose; no runtime binding repaired and no animation produced.
- Production target chosen from the inspected source image. Active game incarnation: UNSPECIFIED. This does not amend game canon or source contracts.
- At alpha>=128, silhouette clears8% on all sides. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.
- Compared at72px: pale/horned head, long white/olive robe and open palm read. Sleeve, eye, face and footwear specifics remain unapproved; this is2015 unfused form, not later fused form.
- At alpha>=128, silhouette clears8% on all sides. Nonzero-alpha specks extend outside8% clearance; this is not certified clean-alpha/halo-free.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Create ONE complete isolated single-pose 2D gameplay sprite of Momoshiki Otsutsuki. Exact locked source: Boruto:Naruto the Movie (2015), original unfused Momoshiki model.\n",
  "Use the attached real published reference for this named character, source costume, palette, facial anatomy and body model. Observed reference contract: Fullbody render: pale face/skin, long pale grey hair, curved brownish horns, white high-collared long wide-sleeve garment with olive-gold edge and belt, black underlayer and olive/black footwear, red Rinnegan in palm. Preserve2015 unfused form, no fused Kinshiki red/black marks or later anime redesign. Single neutral fullbody pose with one open palm.\n",
  "CAMERA/POSE: clean orthographic three-quarter side view facing screen right, neutral idle. Exactly one complete character/object, with all feet, tail, hat, weapon and clothing fully visible. Faithful source anatomy and proportions, polished clean hand-painted2D game shading and crisp contour, clear silhouette at72px display height. Source linework may be translated into game-art shading, identity and costume must stay fixed.\n",
  "CRITICAL CANVAS LOCK: use a1024x1024 TRANSPARENT canvas. Make the ENTIRE subject small enough to fit inside the CENTRAL70PERCENT square: all visible pixels, hair, feet, tail, scythe/guitar/lightsaber tips and accessories must lie between15% and85% of canvas width and height. Leave at least12% genuinely empty transparent margin on EVERY side. Do NOT zoom to fill the canvas. No cropping, no detached fragment, no second pose, no grid.\n",
  "No scenery, ground plane, pedestal, drop shadow, fog, smoke, ambient glow, outline halo, signature, caption, poster text or UI. Authentic clean alpha, no white matte or checkerboard. One static pose only; no claim of animation. Keep reference image’s background, people/other characters and text out. This is a development candidate requiring later native-scale/source-model review. Do not add crossover costume or invented equipment."
]
```

## Jax Rook — Neon Requiem

Identité : `w06-repair-jax_rook`. Continuité : NeonRequiem, JaxRook currentindividualV2 projectcanon, same existinghero..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-repair-jax_rook). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/characters/jax_rook/old.png](assets/bulk-wave-06/characters/jax_rook/old.png) — 1024 × 1024 — SHA-256 `edfa020552e933cfd90ea1ab37d750e6a170933cb0d6bb59cda203cae9e961ec`.

Proposition : [assets/bulk-wave-06/characters/jax_rook/candidate.png](assets/bulk-wave-06/characters/jax_rook/candidate.png) — 1086 × 1448 — SHA-256 `9279501c554eda1fdfd9b399290157cd9dd2f812de6b6387d8fface519e32a01`.

### Références et limites

- [assets/bulk-wave-06/characters/jax_rook/reference-1.png](assets/bulk-wave-06/characters/jax_rook/reference-1.png) : INTERNAL_PROJECT_CANON: exact currently selected individual V2 original-project portrait. Generated by project and adopted as internal design authority, not a thirdparty official reference or independent source.. SHA-256 `991d671c83f3aab4b2471c87d62773097941823468b273def59c9c9f11d5cf26`.

### Preuves et revue

- {"type": "visual-comparison", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "notes": "Detailed source-native equipment/strap positions and whip geometry clearer than smalllegacy atlas; this is bounded source-scale study, not a claim oldidentity was whollywrong."}
- Detailed source-native equipment/strap positions and whip geometry clearer than smalllegacy atlas; this is bounded source-scale study, not a claim oldidentity was whollywrong.
- InternalOC references(if applicable) are current projectdesign authority only; no externalofficialsource claimed. One neutral pose and no runtimeapproval.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Conversion neutre du canon interneV2: armure et fouet gardés, détails réinterprétés. Ce n’est pas un rejet global de l’ancien atlas déjà proche du design.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "CreateONE isolated full-body2D game character sprite, ONE relaxed neutral pose only, on truly transparentRGBA. Entirebody and everyfoot orprosthesis mustfit with8percentclear padding allaround. Noatlas,no text,no label,no border,no ground,no halo or glowbackground. Threequarterview facingright, preserve precise sourcebodyproportions, silhouette, costume/panels/materials, palette and sourceface. Crisp clean natural handpainted2D illustration readable at72px bodyheight. No additionalcharacters and no generic fantasy redesign. Allsource-hidden details remain unapproved.\n",
  "CONTINUITY: NeonRequiem, JaxRook currentindividualV2 projectcanon, same existinghero.\n",
  "IDENTITY: Adult cyberpunk man matching internalportrait: darkbrownskin, short spiky black undercut with shavedsides, stern angularface, small magentatemple implants. Charcoal/black tacticalcoat with raisedhood/collar and torn splitbacktails, heavy segmented darkmetal shoulder/forearm/shinarmor, brown harnessstraps and utilitybelt, heavyblack boots. Magenta light accents. In rightarmouredhand a flexible thin magenta monofilamentwhip with small metalpoint held lowered and coiledcompactly inside canvas, no giantlightsaber. Preserve exactsourcearmor and face, no originalnewactor."
]
```

## Feral Predator — Prey

Identité : `w06-repair-feral_predator`. Continuité : Prey (2022), FeralPredator masked intact default appearance..

Classement : `reviewed-mismatch`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=w06-repair-feral_predator). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/characters/feral_predator/old.png](assets/bulk-wave-06/characters/feral_predator/old.png) — 1024 × 1024 — SHA-256 `d849a1132a61aab634b480d8da5194a81b5d1255af7a1105a0cf4cef2db4ee49`.

### Références et limites

- [assets/bulk-wave-06/characters/feral_predator/reference-1.jpeg](assets/bulk-wave-06/characters/feral_predator/reference-1.jpeg) : external-primary-film-reference. SHA-256 `069c8bc49f426e3518d8195184bd4dc96e6a6a0a160dbc421a870f47cd19bc06`.
  Source déclarée : https://lumiere-a.akamaihd.net/v1/images/g_prey_246_12_c7154c40.jpeg?region=1%2C0%2C1298%2C730.
- [assets/bulk-wave-06/characters/feral_predator/reference-2.jpeg](assets/bulk-wave-06/characters/feral_predator/reference-2.jpeg) : external-primary-film-reference. SHA-256 `cad522a824a4b6ac962bf84c5e43ed6d926eafee9893cba954ee879fc95aa905`.
  Source déclarée : https://lumiere-a.akamaihd.net/v1/images/g_prey_246_04_dc7d419a.jpeg?region=1%2C0%2C1298%2C730.
- [assets/bulk-wave-06/characters/feral_predator/reference-3.jpeg](assets/bulk-wave-06/characters/feral_predator/reference-3.jpeg) : external-primary-film-reference. SHA-256 `e9b29ed4f5a61b41fdeda3bfc6e3d3b5f34357d53be838b581d66b43b1d2c6f1`.
  Source déclarée : https://lumiere-a.akamaihd.net/v1/images/g_prey_246_11_a076f2c6.jpeg?region=1%2C0%2C1298%2C730.
- [assets/bulk-wave-06/characters/feral_predator/reference-4.jpg](assets/bulk-wave-06/characters/feral_predator/reference-4.jpg) : licensed-derived-body-support-only. SHA-256 `e9637a3a5d252f3e52544e7bec430e557bf5bdc9041a5d67f7b7831b46442bef`.
  Source déclarée : https://store.necaonline.com/cdn/shop/files/Prey-FeralPredator1.jpg?v=1722014153&width=1500.
- [assets/bulk-wave-06/characters/feral_predator/reference-5.jpg](assets/bulk-wave-06/characters/feral_predator/reference-5.jpg) : licensed-derived-body-support-only. SHA-256 `bc307043196408a05145cbd9b53313c7ff7f0d1535155c6c5d480224ecdeb38e`.
  Source déclarée : https://store.necaonline.com/cdn/shop/files/Prey-FeralPredator2.jpg?v=1722014153&width=1500.

### Preuves et revue

- {"type": "visual-comparison", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "notes": "Mask and skinny source silhouette differ from oldtiny face/armor read; exactlicensedbody support separatedfromprimaryfilm source."}
- Mask and skinny source silhouette differ from oldtiny face/armor read; exactlicensedbody support separatedfromprimaryfilm source.
- Filmcontinuity exact; licensedfullbody figures retain a derivedsource limitation. One staticproposal, not approvedanimation.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID f72e0b21-07f6-4110-a990-5145a54a39cb.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "CreateONE isolated complete full-body2D game character sprite, ONE neutral pose only, on truly transparentRGBA. Entirebody and shoes mustfit with8percent clear transparentpadding allaround. No atlas, no text, no labels, no border, no ground, no pedestal and no backgroundglow or halo. Threequarterview facingright, natural sourceproportions and calm pose. Respect the exact source film model/era, costume silhouette, palette and materials. Clear handpainted2D illustration with controlled detail readable at72px bodyheight, natural anatomy, no chibi or generic fantasy redesign. Retain sourceface identity. Supplied licensedfigurine supports costume/body; remove toy articulation seams and supportstands. No othercharacters, no pet or separate accessories.\n",
  "CONTINUITY: Prey (2022), FeralPredator masked intact default appearance.\n",
  "IDENTITY: Tall lean muscular digitigrade FeralPredator fromPrey2022. Mottled brown/orange reptilian skin, longblack dreadlocks, pale elongated bone skullmask with darkeyes and deep nasalopening. Minimal bonegray segmented frontloinarmor, darkbelt, bareupper torso, asymmetrical complex wristgauntlets, darkanklewraps, clawedfeet. Keep bothhandsempty relaxed; retracted equipment, no detachedmask or alternateheads. No JungleHunter1987 fishnet suit, shoulderplasma cannon or gigantic genericarmor."
]
```

## Ellen Ripley — Alien

Identité : `w06-repair-ripley`. Continuité : Alien (1979), EllenRipley Nostromo blueworkjumpsuit, intact ordinarycrew costume..

Classement : `reference-needed`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=w06-repair-ripley). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/characters/ripley/old.png](assets/bulk-wave-06/characters/ripley/old.png) — 1024 × 1024 — SHA-256 `9ace11dc65acf293675cbbd934a371688091b10dd4bff7112e2cd7b2aa09b35d`.

### Références et limites

- [assets/bulk-wave-06/characters/ripley/reference-1.jpeg](assets/bulk-wave-06/characters/ripley/reference-1.jpeg) : independent-canon-reference. SHA-256 `2ec6fc72a776aeefae054c83ac48ec0d09fee70148eb4fcb5d00c7f7db8093f1`.
  Source déclarée : https://lumiere-a.akamaihd.net/v1/images/image_c6cbfe83.jpeg?region=0%2C0%2C1800%2C968.
- [assets/bulk-wave-06/characters/ripley/reference-2.jpeg](assets/bulk-wave-06/characters/ripley/reference-2.jpeg) : independent-canon-reference. SHA-256 `379a96d7c4448fd18a71671a58debe28c585912d6ea18e3b2ed444d6a03dbc8f`.
  Source déclarée : https://lumiere-a.akamaihd.net/v1/images/ac-0406_22df78d6.jpeg?region=1%2C0%2C1298%2C730.
- [assets/bulk-wave-06/characters/ripley/reference-3.jpg](assets/bulk-wave-06/characters/ripley/reference-3.jpg) : licensed-body-costume-support-reference. SHA-256 `590c8b783b539c3cc6e46f4790b6e09b9c5b8b3342fb007e2b29f75d655a2907`.
  Source déclarée : https://necaonline.com/wp-content/uploads/2015/06/1300x-Ripley_jumpsuit.jpg.

### Preuves et revue

- {"type": "visual-comparison", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "notes": "Sourceworkwear panels, sleeves, shoes and naturalbodyproportion refined against licensedfullbody; no automaticface1:1approval."}
- Sourceworkwear panels, sleeves, shoes and naturalbodyproportion refined against licensedfullbody; no automaticface1:1approval.
- Filmcontinuity exact; licensedfullbody figures retain a derivedsource limitation. One staticproposal, not approvedanimation.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID 1d7f1075-9fd1-41b5-9bd9-0de4a8098133. safety_violations=[violence].\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"input\",\n      \"categories\": [\n        \"violence\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "CreateONE isolated complete full-body2D game character sprite, ONE neutral pose only, on truly transparentRGBA. Entirebody and shoes mustfit with8percent clear transparentpadding allaround. No atlas, no text, no labels, no border, no ground, no pedestal and no backgroundglow or halo. Threequarterview facingright, natural sourceproportions and calm pose. Respect the exact source film model/era, costume silhouette, palette and materials. Clear handpainted2D illustration with controlled detail readable at72px bodyheight, natural anatomy, no chibi or generic fantasy redesign. Retain sourceface identity. Supplied licensedfigurine supports costume/body; remove toy articulation seams and supportstands. No othercharacters, no pet or separate accessories.\n",
  "CONTINUITY: Alien (1979), EllenRipley Nostromo blueworkjumpsuit, intact ordinarycrew costume.\n",
  "IDENTITY: Adult EllenRipley as SigourneyWeaver1979, shoulderlength curly darkbrownhair, naturalangularface. Faded bluegray zipped Nostromo onepieceworkcoverall, green crewshirtvisible atcollar, rolledsleeves, cloth sleevepatches, utilitypockets and straight trouserlegs, lightgray laceup canvasworkshoes, black wristwatch. Bothhandsrelaxed empty, noflamethrower orcat, no Aliens1986 militaryarmor or baldAlien3 look."
]
```

## Dr Celeste Ray — Helios 56

Identité : `w06-repair-celeste_ray`. Continuité : Helios56, CélesteRay currentindividualV2 projectcanon, retrofuturist scientist..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-repair-celeste_ray). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/characters/celeste_ray/old.png](assets/bulk-wave-06/characters/celeste_ray/old.png) — 1024 × 1024 — SHA-256 `7c138eaac448d7be1c5b998de8aeb0feb39ba1644bfb447dd2592be74aed6cff`.

Proposition : [assets/bulk-wave-06/characters/celeste_ray/candidate.png](assets/bulk-wave-06/characters/celeste_ray/candidate.png) — 1086 × 1448 — SHA-256 `35b69b361678db4679c8d486a10727cabe38add394a656d7de865c6d1cafb44f`.

### Références et limites

- [assets/bulk-wave-06/characters/celeste_ray/reference-1.png](assets/bulk-wave-06/characters/celeste_ray/reference-1.png) : INTERNAL_PROJECT_CANON: exact currently selected individual V2 original-project portrait. Generated by project and adopted as internal design authority, not a thirdparty official reference or independent source.. SHA-256 `4b92050c24ea36ff916e3e6183cefd23a679c0023bc686ec2918904f3797014b`.

### Preuves et revue

- {"type": "internal-canon-detail-study", "sourcePath": "public/images/oc-worlds/v2/helios_56/heroes/celeste_ray.png", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "notes": "Source-native labcoat lining, eyeglasses and energytool geometry study; existing sourcehero preserved and no inventednewOC."}
- Source-native labcoat lining, eyeglasses and energytool geometry study; existing sourcehero preserved and no inventednewOC.
- Internalproject V2portrait is authoredcanonicaldesign authority; not independentthirdparty source. One pose, hiddengeometry and final1:1require review.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Canon interneV2 reconnaissable; lunettes, outil et doublure turquoise conservés. Bords et petites pièces restent à contrôler.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ProduceONE isolated complete full-body game character sprite based on the supplied currentINDIVIDUAL PROJECTCANON model. ONE neutralpose, trulyTRANSPARENT RGBA, noatlas orlabels. Preserve exactsource face, anatomy, costume construction, palette, materials and equipmentdesign. Clear handpainted2D illustration with sourcepixelart design fidelity and readable silhouette at72px bodyheight, natural sourceproportions. Bothfeet and allhair/clothing/weapons fullyinside canvas with8percentcleartransparentpadding allaround. No city, no terrain, no floordisc, no halo, no volumetricbackground or floatingdecoration. Threequarterview facingright, do not mirror asymmetricaccessories. No newcharacter or alternatecostume invented.\n",
  "CONTINUITY: Helios56, CélesteRay currentindividualV2 projectcanon, retrofuturist scientist.\n",
  "IDENTITY: Adult woman with mediumtan skin, darkbrown hair in high loosebun tiedwith turquoise ribbon, roundclear large turquoise-rim glasses, thoughtfulface. Ivory long labcoat with high turnedcollar and turquoise lining/cuffs, tealgreen blouse with openhighcollar, palegray/ivory highwaist utilitytrousers with darkbelt and turquoise pouches, darkteal armored practical boots with metalstraps. Source whiteandturquoise retrofuturist cylindrical energytool held safelylowered, no beam or firing, no floatingcubes. Tiny roundteal neckpendant, exactsource face/costume and palette, no generic nurse or militaryuniform."
]
```

## MEIKO — Vocaloid

Identité : `w06-repair-meiko`. Continuité : MEIKO original VOCALOID1 (2004), official Piapro20th V1 model, not V3..

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-repair-meiko). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/characters/meiko/old.png](assets/bulk-wave-06/characters/meiko/old.png) — 1024 × 1024 — SHA-256 `b4a29c2328367d9e1fc9eece081325e42101a65f21aee4ff1c646367ca6c06bd`.

Proposition : [assets/bulk-wave-06/characters/meiko/candidate.png](assets/bulk-wave-06/characters/meiko/candidate.png) — 1024 × 1536 — SHA-256 `ce917e2dbefcefa51a9d4ac535394900c8290f48cce2b22297d138986eba693d`.

### Références et limites

- [assets/bulk-wave-06/characters/meiko/reference-1.jpg](assets/bulk-wave-06/characters/meiko/reference-1.jpg) : official-selected-v1-three-view-identity-costume. SHA-256 `3c65b85eebfd9588f06de6ebe657e977456180a5cd8c52e90809a3b360c673eb`.
  Source déclarée : https://piapro.net/meiko20th/images/img_design_meiko-v1.jpg.
- [assets/bulk-wave-06/characters/meiko/reference-2.png](assets/bulk-wave-06/characters/meiko/reference-2.png) : official-original-v1-art-equipment-and-face-support. SHA-256 `aef21c5f20d5c19b5f0afaac36905c5bfc11f03271f4d1032f3abba5b072788d`.
  Source déclarée : https://piapro.net/meiko20th/images/img_meiko-v1.png.

### Preuves et revue

- {"type": "visual-comparison", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "notes": "Oldfirstframe inspected against official wholebodyart: chibi/simplified proportions and costume details differ from exactoriginal model; generation remains candidate."}
- Official whole-character and costume references inspected; source proportion and costume correction target fixed beforegeneration.
- One static proposal only; full animation and runtime approval outside scope.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- ModèleV1 et bottines conservés; volume du visage et coutures ne sont pas une reproduction certifiée.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Produce ONE isolated complete full-body2D game character sprite, one neutral pose only, on a truly transparent RGBA canvas. Noatlas, noframes, notext or labels, no border, no ground, no shadowdisc and no luminous backgroundhalo. Entire body and shoes fully visible, minimum8percent clear transparent padding on ALL sides. Facing right in threequarter view with natural relaxed stance. Respect exact source model silhouette, proportions, source anime linework, costume panels and palette rather than adding fantasyarmor or redesigning. Crisp clean edges with readable shapes at72px bodyheight. No accessories not visible in sources. Use the supplied official reference for identity and costume, not as a background composition.\n",
  "CONTINUITY: MEIKO original VOCALOID1 (2004), official Piapro20th V1 model, not V3.\n",
  "IDENTITY: Adult virtual woman with chinlength sideparted brown bob and browneyes. Red sleeveless cropped zipfront vest with high small collar, matching plain red miniskirt over opaque redshorts, lightgraybelt with large oval buckle, brown slouch shortlowheel ankleboots. Exactly official V1 clean minimal design, no armwarmers, no headphones, no futuristic armor. Fully clothed nonsexual calm neutralstance, normal anime proportions, emptyhands."
]
```

## Teal'c — Stargate

Identité : `w06-repair-tealc`. Continuité : StargateSG-1 Season9 (2005-2006), Teal’c blackSGC tactical publicityuniform..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-repair-tealc). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/characters/tealc/old.png](assets/bulk-wave-06/characters/tealc/old.png) — 1024 × 1024 — SHA-256 `61e2239fc65dbad418fcbeb262968b6982210aebe31b9b3b4bfd3c8cbeb48a1b`.

Proposition : [assets/bulk-wave-06/characters/tealc/candidate.png](assets/bulk-wave-06/characters/tealc/candidate.png) — 1024 × 1536 — SHA-256 `50407d77cafd48745be08f20b27caf0424a7bc8f9a3a35bc99ef3c03aacef067`.

### Références et limites

- [assets/bulk-wave-06/characters/tealc/reference-1.jpg](assets/bulk-wave-06/characters/tealc/reference-1.jpg) : incarnation-matching-season9-group-publicity-identity-costume-full-body. SHA-256 `0b54a9f674f3b35ddfd72179d0baac4c30d656a06e8d6158c68a638267b122ac`.
  Source déclarée : https://www.gateworld.net/gallery/albums/sg1_season9/Cast-Photos/cast_season9_03.jpg.
- [assets/bulk-wave-06/characters/tealc/reference-2.jpg](assets/bulk-wave-06/characters/tealc/reference-2.jpg) : incarnation-matching-season9-group-publicity-identity-costume-full-body. SHA-256 `2e5055367884a8a25a87162f2acf5ef0a0fdea03d7d81b3f277bb5cdbb4471a4`.
  Source déclarée : https://www.gateworld.net/gallery/albums/sg1_season9/Cast-Photos/cast_season9_04.jpg.

### Preuves et revue

- {"type": "continuity-variant-comparison", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "notes": "Actual oldsheet isbald, olivemilitaryclothes andstaff; selectedS9 source has shortblackhair, allblackclothes and tacticalvest.", "scope": "Difference to newlyselected Season9 publicity target only. Prior actor continuity was unspecified; olduniform isnot globally declared noncanonical."}
- Actual oldsheet isbald, olivemilitaryclothes andstaff; selectedS9 source has shortblackhair, allblackclothes and tacticalvest.
- Explicitsourcecostume proposal; earlier unspecifiedhero incarnation isnot retroactively certified. Individualcast identity reviewed separately aftergeneration.
- Ancienne tenue olive/coiffure peut appartenir àune autre saison: cette production ajoute explicitement une varianteS9, ne prouve pas uneerreur globale dansancienne image.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Variante noireS9 explicitement choisie; coiffure courte et symbole frontal présents. La tenueolive/chauve antérieure peut convenir à une autre saison.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "CreateONE isolated complete full-body2D game character sprite, ONE neutral pose only, on truly transparentRGBA. Entirebody and shoes mustfit with8percent clear transparentpadding allaround. No atlas, no text, no labels, no border, no ground, no pedestal and no backgroundglow or halo. Threequarterview facingright, natural sourceproportions and calm pose. Respect the exact source film model/era, costume silhouette, palette and materials. Clear handpainted2D illustration with controlled detail readable at72px bodyheight, natural anatomy, no chibi or generic fantasy redesign. Retain sourceface identity. Supplied studio publicity photograph is the source. It may show several castmembers; draw ONLY the precisely selected character. Remove all others and all studio background. No othercharacters, no pet or separate accessories.\n",
  "CONTINUITY: StargateSG-1 Season9 (2005-2006), Teal’c blackSGC tactical publicityuniform.\n",
  "IDENTITY: ONLY Teal’c, ChristopherJudge, farLEFT man in supplied castgroup. Tall broadmuscular darkskinned man with shortblack cropped hair (NOT bald), gold Apophis foreheademblem, black sleeveless fitted shirt and black tacticalvest with round shoulderbuckles, blackbelts and holsteredsidepouch, blackcargotrousers tucked into blacklaceup combatboots, blackwristwatch. Empty relaxedhands, no staffweapon orgreenarmycoat. Keep sourceface and shortcrop."
]
```

## Cameron Mitchell — Stargate

Identité : `w06-repair-cameron_mitchell`. Continuité : StargateSG-1 Season9 (2005-2006), CameronMitchell blackSGC tactical publicityuniform..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-repair-cameron_mitchell). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/characters/cameron_mitchell/old.png](assets/bulk-wave-06/characters/cameron_mitchell/old.png) — 1024 × 1024 — SHA-256 `8f015b640c03b26433c8d5baf16073494591045a53220a6a7f0fe48c161eb15f`.

Proposition : [assets/bulk-wave-06/characters/cameron_mitchell/candidate.png](assets/bulk-wave-06/characters/cameron_mitchell/candidate.png) — 1024 × 1536 — SHA-256 `8754585d0481bfeaea5b8173d746fe4b0b1aae1432314aba8ce3ed9d360618dc`.

### Références et limites

- [assets/bulk-wave-06/characters/cameron_mitchell/reference-1.jpg](assets/bulk-wave-06/characters/cameron_mitchell/reference-1.jpg) : visible-season9-outfit-body-only. SHA-256 `4d19224ee524de56f75255510ddda83123c3bfbb439704b8f9d36e2da782eef9`.
  Source déclarée : https://www.gateworld.net/gallery/albums/sg1_season9/Cast-Photos/cast_season9_06.jpg.
- [assets/bulk-wave-06/characters/cameron_mitchell/reference-2.jpg](assets/bulk-wave-06/characters/cameron_mitchell/reference-2.jpg) : SGC-metal-Stargate-ring-and-embarkation-ramp-only. SHA-256 `3cbd6273be09137244ebfbb6907e940b700e855c85f18b0f02c8aae39a62508d`.
  Source déclarée : https://www.gateworld.net/gallery/albums/sg1_season9/Cast-Photos/cast_season9_05.jpg.

### Preuves et revue

- {"type": "continuity-variant-comparison", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "notes": "Oldsheet brown/greenhelmetlesscombatarmor differs from exactblackS9 shirt/vest and holster arrangement.", "scope": "Difference to newlyselected Season9 publicity target only. Prior actor continuity was unspecified; olduniform isnot globally declared noncanonical."}
- Oldsheet brown/greenhelmetlesscombatarmor differs from exactblackS9 shirt/vest and holster arrangement.
- Explicitsourcecostume proposal; earlier unspecifiedhero incarnation isnot retroactively certified. Individualcast identity reviewed separately aftergeneration.
- Ancienne tenue olive/coiffure peut appartenir àune autre saison: cette production ajoute explicitement une varianteS9, ne prouve pas uneerreur globale dansancienne image.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Variante noireS9; gilet et plaques de poitrine générés diffèrent de la photo, microconstruction non validée.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "CreateONE isolated complete full-body2D game character sprite, ONE neutral pose only, on truly transparentRGBA. Entirebody and shoes mustfit with8percent clear transparentpadding allaround. No atlas, no text, no labels, no border, no ground, no pedestal and no backgroundglow or halo. Threequarterview facingright, natural sourceproportions and calm pose. Respect the exact source film model/era, costume silhouette, palette and materials. Clear handpainted2D illustration with controlled detail readable at72px bodyheight, natural anatomy, no chibi or generic fantasy redesign. Retain sourceface identity. Supplied studio publicity photograph is the source. It may show several castmembers; draw ONLY the precisely selected character. Remove all others and all studio background. No othercharacters, no pet or separate accessories.\n",
  "CONTINUITY: StargateSG-1 Season9 (2005-2006), CameronMitchell blackSGC tactical publicityuniform.\n",
  "IDENTITY: ONLY CameronMitchell, BenBrowder, shortbrownhaired man secondfromLEFT in castgroup, also isolated in another source. Clean-shaven adult angularface, shortbrownmilitaryhair, black shortsleeve T-shirt and black tacticalvest, blackutilitybelt with holsteredthighpouch, blackcargotrousers, blacklaceup combatboots. Calmstanding emptyhands, no othercastmembers or olivebodyarmor. Preserve his actualsourceface."
]
```

## Dante — Devil May Cry

Identité : `w06-repair-devil_may_cry_dante`. Continuité : Devil May Cry5 (2019), Dante, default burgundy coat and bluegray henley..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-repair-devil_may_cry_dante). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/characters/devil_may_cry_dante/old.png](assets/bulk-wave-06/characters/devil_may_cry_dante/old.png) — 1024 × 1024 — SHA-256 `f11ee49ab2b99661f84dc15020ae3118bcfd00bb173e2c2d55393f7faf36d0c3`.

Proposition : [assets/bulk-wave-06/characters/devil_may_cry_dante/candidate.png](assets/bulk-wave-06/characters/devil_may_cry_dante/candidate.png) — 1024 × 1536 — SHA-256 `eb313d974781ac27d4a0df061f9031360fc4082e708d66dc2665bfc1a88f14af`.

### Références et limites

- [assets/bulk-wave-06/characters/devil_may_cry_dante/reference-1.png](assets/bulk-wave-06/characters/devil_may_cry_dante/reference-1.png) : official-DMC5-promotional-render-wiki-mirror. SHA-256 `343b5f35d3ad061e6dea846805ac6ba2f1915848a7927fa3bfd7f32040d6a670`.
  Source déclarée : https://static.wikia.nocookie.net/devilmaycry/images/c/c2/Dante_DMC5.png/revision/latest.
- [assets/bulk-wave-06/characters/devil_may_cry_dante/reference-2.jpg](assets/bulk-wave-06/characters/devil_may_cry_dante/reference-2.jpg) : official-game-Steam-community-character-face-art. SHA-256 `8a98ac54b38dd228a0b83ceea4acf6fa18c7e8c754ea4232cf5a031c508502bc`.
  Source déclarée : https://shared.fastly.steamstatic.com/community_assets/images/items/601150/1ca59f63f1af9f27fba434c509b114e2fbe4fa08.jpg.
- [assets/bulk-wave-06/characters/devil_may_cry_dante/reference-3.png](assets/bulk-wave-06/characters/devil_may_cry_dante/reference-3.png) : official-DMC5-pistol-render-wiki-mirror-not-body-reference. SHA-256 `3aa8d6683e41227783661a3328a86582482a02c1f3a95aee9865114a84fe3019`.
  Source déclarée : https://static.wikia.nocookie.net/devilmaycry/images/0/08/DMC5_Ebony_%26_Ivory.png/revision/latest.
- [assets/bulk-wave-06/characters/devil_may_cry_dante/reference-4.jpg](assets/bulk-wave-06/characters/devil_may_cry_dante/reference-4.jpg) : Characters may be Nero, V, or Dante; this screenshot is not used to infer the chosen Dante face, costume or weapon loadout.. SHA-256 `3f4b6ca9ec43221861d9292fe320342439136d5f1f2b9e6f11616b1160acb474`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/601150/ss_4410bada2565843dae693b03ac3a50256ff5dd66.1920x1080.jpg?t=1790215341.
- [assets/bulk-wave-06/characters/devil_may_cry_dante/reference-5.jpg](assets/bulk-wave-06/characters/devil_may_cry_dante/reference-5.jpg) : Characters may be Nero, V, or Dante; this screenshot is not used to infer the chosen Dante face, costume or weapon loadout.. SHA-256 `76b1875c83ca02b8bcf73c17b8b2f5f6c3b900370f8bfaa1bd160171a7624f93`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/601150/ss_4ce180ed8979a51c72de51f985e9e9ba13500508.1920x1080.jpg?t=1790215341.

### Preuves et revue

- {"type": "visual-comparison", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "notes": "Defaultpose sourceproportions and rolledsleeve/coat details to clarify versus simplified oldsheet. Canonicalface and hidden seams remain review-open."}
- Defaultpose sourceproportions and rolledsleeve/coat details to clarify versus simplified oldsheet. Canonicalface and hidden seams remain review-open.
- Fullbody reference inspected before call; output remains a static candidate without animation or automatic1:1approval.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Visage/tenueDMC5 reconnaissables; grain et coutures interprétés. L’éclairage et la silhouette plus réalistes restent à harmoniser au jeu.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Produce ONE isolated complete full-body2D game character sprite, one neutral pose only, on a truly transparent RGBA canvas. Noatlas, noframes, notext or labels, no border, no ground, no shadowdisc and no luminous backgroundhalo. Entire body and shoes fully visible, minimum8percent clear transparent padding on ALL sides. Facing right in threequarter view with natural relaxed stance. Respect exact source model silhouette, proportions, source anime linework, costume panels and palette rather than adding fantasyarmor or redesigning. Crisp clean edges with readable shapes at72px bodyheight. No accessories not visible in sources. Use the supplied official reference for identity and costume, not as a background composition.\n",
  "CONTINUITY: Devil May Cry5 (2019), Dante, default burgundy coat and bluegray henley.\n",
  "IDENTITY: Adult Dante DMC5, shoulderlength silver hair centerparted, bluegray eyes, light stubble on angular matureface. Long weathered burgundy red leather coat with rolled sleeves over dark bluegray henley shirt, darkblack textured trousers, buckled dark leatherboots, fingerless blackgloves with gray wraps. Rebellion hilt visible onback as supplied source, hands relaxed and empty. No guns aimed, no combat or muzzleflash. Retain sourceface/coat geometry, no DMC3 baretorso."
]
```

## Nyra Vale — Neon Requiem

Identité : `w06-repair-nyra_vale`. Continuité : NeonRequiem, NyraVale currentindividualV2 projectcanon, same existinghero..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-repair-nyra_vale). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/characters/nyra_vale/old.png](assets/bulk-wave-06/characters/nyra_vale/old.png) — 1024 × 1024 — SHA-256 `3d5191674fbf4290aad965f17b9e15127fb4b1ff93013b94a25a01b55d348a7b`.

Proposition : [assets/bulk-wave-06/characters/nyra_vale/candidate.png](assets/bulk-wave-06/characters/nyra_vale/candidate.png) — 1086 × 1448 — SHA-256 `5ab71a361dd005c00250091baec3e177b4ce0f043ecb23abaa9b59eff8b8071b`.

### Références et limites

- [assets/bulk-wave-06/characters/nyra_vale/reference-1.png](assets/bulk-wave-06/characters/nyra_vale/reference-1.png) : INTERNAL_PROJECT_CANON: exact currently selected individual V2 original-project portrait. Generated by project and adopted as internal design authority, not a thirdparty official reference or independent source.. SHA-256 `8f14ea6f6daa0bd8dcb8dda860ac72549356fb520387ab970351781f7ce5255f`.

### Preuves et revue

- {"type": "visual-comparison", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "notes": "Source-native templeimplants and cyberdeck geometry are compressed inoldsmallatlas; detail/proportion study remains bounded, not wholeidentityrejection."}
- Source-native templeimplants and cyberdeck geometry are compressed inoldsmallatlas; detail/proportion study remains bounded, not wholeidentityrejection.
- InternalOC references(if applicable) are current projectdesign authority only; no externalofficialsource claimed. One neutral pose and no runtimeapproval.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Canon interneV2 reconnaissable; la tête regarde à gauche malgré le cadrage demandé vers la droite. Implant et accessoires asymétriques à vérifier, pas de validation auto.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "CreateONE isolated full-body2D game character sprite, ONE relaxed neutral pose only, on truly transparentRGBA. Entirebody and everyfoot orprosthesis mustfit with8percentclear padding allaround. Noatlas,no text,no label,no border,no ground,no halo or glowbackground. Threequarterview facingright, preserve precise sourcebodyproportions, silhouette, costume/panels/materials, palette and sourceface. Crisp clean natural handpainted2D illustration readable at72px bodyheight. No additionalcharacters and no generic fantasy redesign. Allsource-hidden details remain unapproved.\n",
  "CONTINUITY: NeonRequiem, NyraVale currentindividualV2 projectcanon, same existinghero.\n",
  "IDENTITY: Adult cyberpunk woman matching internalportrait: mediumbrown skin, turquoise long side-swept asymmetric hair with one shavedtemple and three cyan/magentacircuit implantbars, sharp eyes with magentaaccent. Black openhighcollar trenchcoat with cyantrim and vividmagentapink lining, cropped darktacticaltop, fitted blacktrousers with strappedthigh utilitypieces, black platformcombatboots with cyan soles. Small blackrectangular cyberdeck with cyanpanels held lowered, relaxedotherhand. No floatingcubes or backgroundcity; exactsourceface and outfit, no arbitrarynewarmor."
]
```

## Eli Vance — Half-Life

Identité : `w06-repair-eli_vance`. Continuité : Half-Life2 (2004), EliVance in BlackMesaEast as publishergame screenshot..

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-repair-eli_vance). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/characters/eli_vance/old.png](assets/bulk-wave-06/characters/eli_vance/old.png) — 1024 × 1024 — SHA-256 `0bc1fba827d690284a37702ece428426146fa8b152b152dd497fe721c802cabf`.

Proposition : [assets/bulk-wave-06/characters/eli_vance/candidate.png](assets/bulk-wave-06/characters/eli_vance/candidate.png) — 1024 × 1536 — SHA-256 `28002d9e42a759c0b2b2fc75afd3faa4fa3faa81a1a1358a2d02b9f9059d2a0b`.

### Références et limites

- [assets/bulk-wave-06/characters/eli_vance/reference-1.jpg](assets/bulk-wave-06/characters/eli_vance/reference-1.jpg) : visible-Eli-mid-left-only-not-other-characters-or-their-gear. SHA-256 `7ed132949b56a7c6938fe61cf8d32ca6215635145d9767b78ee00c69bd1e79da`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/220/ss_ffb00abd45012680e4f209355ec81f961b6dd1fb.1920x1080.jpg?t=1745368545.

### Preuves et revue

- {"type": "visual-comparison", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "notes": "Source screenshot actually shows Eli complete including distinctivecurved LEFTleg prosthesis; oldsheet genericmechanicalshin and book/accessory to correct."}
- Source screenshot actually shows Eli complete including distinctivecurved LEFTleg prosthesis; oldsheet genericmechanicalshin and book/accessory to correct.
- InternalOC references(if applicable) are current projectdesign authority only; no externalofficialsource claimed. One neutral pose and no runtimeapproval.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Prothèse courbée anatomique gauche visible dans la sortie. Tee-shirt, détails du visage et attaches sont interprétés; ne pas assimiler cette amélioration à validation1:1.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "CreateONE isolated full-body2D game character sprite, ONE relaxed neutral pose only, on truly transparentRGBA. Entirebody and everyfoot orprosthesis mustfit with8percentclear padding allaround. Noatlas,no text,no label,no border,no ground,no halo or glowbackground. Threequarterview facingright, preserve precise sourcebodyproportions, silhouette, costume/panels/materials, palette and sourceface. Crisp clean natural handpainted2D illustration readable at72px bodyheight. No additionalcharacters and no generic fantasy redesign. Allsource-hidden details remain unapproved.\n",
  "CONTINUITY: Half-Life2 (2004), EliVance in BlackMesaEast as publishergame screenshot.\n",
  "IDENTITY: ONLY EliVance, older darkskinned man at midleft behind Alyx in suppliedimage. Graying veryshort tightlycurled hair and closegraybeard, weatheredface. Olivebrown utilityvest with rededged seams and chestpockets over faded lightgray rolledsleeve open shirt and darkundershirt. Tan cargo trousers. AnatomicalLEFT leg amputated belowknee with a thin darkcurved metalprosthesis extending to ground; anatomicalRIGHT foot wears darkbrown workshoe. Bothhandsrelaxed empty, no book, tool orweapon. Do not copy JudithMossman or Alyx."
]
```

## P-Body — Portal

Identité : `w06-repair-pbody`. Continuité : Portal2 (2011), original P-Body cooperative testrobot, defaultwhite chassis, no cosmetic..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-repair-pbody). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/characters/pbody/old.png](assets/bulk-wave-06/characters/pbody/old.png) — 1024 × 1024 — SHA-256 `06204431781872848877d215fc34aed6a0cca282ef8ca5819cc74933809a9939`.

Proposition : [assets/bulk-wave-06/characters/pbody/candidate.png](assets/bulk-wave-06/characters/pbody/candidate.png) — 1024 × 1536 — SHA-256 `451e41105b9163891498d93373f89552dddf932fafdbd5f135acb7b3d5f9e331`.

### Références et limites

- [assets/bulk-wave-06/characters/pbody/reference-1.jpg](assets/bulk-wave-06/characters/pbody/reference-1.jpg) : supporting-only-not-identity. SHA-256 `be81413503f791db3b445a00245960bd0341a314ba209653a78c60f4cfe0e35e`.
  Source déclarée : https://www.thinkwithportals.com/images/media_bg.jpg.
- [assets/bulk-wave-06/characters/pbody/reference-2.jpg](assets/bulk-wave-06/characters/pbody/reference-2.jpg) : visible-frontal-body-only. SHA-256 `24c60984a7927ebb5f30bfe2ff21d965a8167e57a1a29fa0ce25c59520c3b2d2`.
  Source déclarée : https://steamcommunity.com/sharedfiles/filedetails/?id=3350196700.

### Preuves et revue

- {"type": "visual-comparison", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "notes": "Unobscured fullfrontal source body visible; rearjoints and invisible surfaces still unqualified. Communitygame screenshot, not primary orthographic sheet."}
- Unobscured fullfrontal source body visible; rearjoints and invisible surfaces still unqualified. Communitygame screenshot, not primary orthographic sheet.
- InternalOC references(if applicable) are current projectdesign authority only; no externalofficialsource claimed. One neutral pose and no runtimeapproval.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Corps ovoïde, œil orange et longues jambes présents. Joints arrière/mains et proportion du torse demeurent interprétés faute de turnaround complet.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "CreateONE isolated full-body2D game character sprite, ONE relaxed neutral pose only, on truly transparentRGBA. Entirebody and everyfoot orprosthesis mustfit with8percentclear padding allaround. Noatlas,no text,no label,no border,no ground,no halo or glowbackground. Threequarterview facingright, preserve precise sourcebodyproportions, silhouette, costume/panels/materials, palette and sourceface. Crisp clean natural handpainted2D illustration readable at72px bodyheight. No additionalcharacters and no generic fantasy redesign. Allsource-hidden details remain unapproved.\n",
  "CONTINUITY: Portal2 (2011), original P-Body cooperative testrobot, defaultwhite chassis, no cosmetic.\n",
  "IDENTITY: ONLY P-Body, tall thin white egg/oval elongated core robot at center of sourcegame frame. Single orange eye in blackcircularhousing, offwhite two-piece torso shell with small orange marks and fine graypanelseams. Long thin darkmetal articulated shoulderarms ending in mechanical grippers; verylong white/shin-paneled legs with orange jointaccents and small mechanical gripperfeet. Neutral standing frontthreequarterturnedright, emptygrippers, no detachedportaldeck or Atlas. Preserve the source elongatedbody proportions, no humanoidhead or armor."
]
```

## Samantha Carter — Stargate

Identité : `w06-repair-sam_carter`. Continuité : StargateSG-1 Season9 (2005-2006), SamanthaCarter blackSGC tactical publicityuniform..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-repair-sam_carter). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/characters/sam_carter/old.png](assets/bulk-wave-06/characters/sam_carter/old.png) — 1024 × 1024 — SHA-256 `7a8eb10a3ad7a5883cd1b4909feb9dc618ff96a31b25337b21d36c0f853d7c98`.

Proposition : [assets/bulk-wave-06/characters/sam_carter/candidate.png](assets/bulk-wave-06/characters/sam_carter/candidate.png) — 1024 × 1536 — SHA-256 `2aad5e5e941f50bfc189523ac38a7dac5e8740fe5a3f14030bc78a9db1df4645`.

### Références et limites

- [assets/bulk-wave-06/characters/sam_carter/reference-1.jpg](assets/bulk-wave-06/characters/sam_carter/reference-1.jpg) : SG1-season9-mirrored-cast-publicity-selected-Carter-only. SHA-256 `0b54a9f674f3b35ddfd72179d0baac4c30d656a06e8d6158c68a638267b122ac`.
  Source déclarée : https://www.gateworld.net/gallery/albums/sg1_season9/Cast-Photos/cast_season9_03.jpg.
- [assets/bulk-wave-06/characters/sam_carter/reference-2.jpg](assets/bulk-wave-06/characters/sam_carter/reference-2.jpg) : SG1-season9-mirrored-cast-publicity-selected-Carter-only. SHA-256 `2e5055367884a8a25a87162f2acf5ef0a0fdea03d7d81b3f277bb5cdbb4471a4`.
  Source déclarée : https://www.gateworld.net/gallery/albums/sg1_season9/Cast-Photos/cast_season9_04.jpg.

### Preuves et revue

- {"type": "continuity-variant-comparison", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "notes": "Oldsheet greenarmoredfatigues and longgun differ from selectedS9 allblack longsleeve publicityuniform.", "scope": "Difference to newlyselected Season9 publicity target only. Prior actor continuity was unspecified; olduniform isnot globally declared noncanonical."}
- Oldsheet greenarmoredfatigues and longgun differ from selectedS9 allblack longsleeve publicityuniform.
- Explicitsourcecostume proposal; earlier unspecifiedhero incarnation isnot retroactively certified. Individualcast identity reviewed separately aftergeneration.
- Ancienne tenue olive/coiffure peut appartenir àune autre saison: cette production ajoute explicitement une varianteS9, ne prouve pas uneerreur globale dansancienne image.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Variante noireS9; visage et configuration de poches/holster approximatifs, pas une invalidation des autres tenues de Carter.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "CreateONE isolated complete full-body2D game character sprite, ONE neutral pose only, on truly transparentRGBA. Entirebody and shoes mustfit with8percent clear transparentpadding allaround. No atlas, no text, no labels, no border, no ground, no pedestal and no backgroundglow or halo. Threequarterview facingright, natural sourceproportions and calm pose. Respect the exact source film model/era, costume silhouette, palette and materials. Clear handpainted2D illustration with controlled detail readable at72px bodyheight, natural anatomy, no chibi or generic fantasy redesign. Retain sourceface identity. Supplied studio publicity photograph is the source. It may show several castmembers; draw ONLY the precisely selected character. Remove all others and all studio background. No othercharacters, no pet or separate accessories.\n",
  "CONTINUITY: StargateSG-1 Season9 (2005-2006), SamanthaCarter blackSGC tactical publicityuniform.\n",
  "IDENTITY: ONLY SamanthaCarter, AmandaTapping, blondewoman secondfromRIGHT in suppliedcastgroup. Adultwoman with short layered blondebob, blueeyes, black fitted longsleeved shirt under black tacticalvest with round upperbuckles, blackutilitybelt and blackcargotrousers, lowheel blacklaceup militaryboots. Relaxedstance and emptyhands, nohelmet or rifle, no olive fatigues. Preserve naturalsourceface and proportions."
]
```

## KAITO — Vocaloid

Identité : `w06-repair-kaito`. Continuité : KAITO original VOCALOID1 (2006), originalmodel Piapro turnaround, not V3..

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-repair-kaito). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/characters/kaito/old.png](assets/bulk-wave-06/characters/kaito/old.png) — 1024 × 1024 — SHA-256 `558c2467ecd9941ca1f52020a72c8597c86dbb3e1cabf6a48b7a406fa79ca3aa`.

Proposition : [assets/bulk-wave-06/characters/kaito/candidate.png](assets/bulk-wave-06/characters/kaito/candidate.png) — 1024 × 1536 — SHA-256 `ad3107d57d349b5b1a146a4f52345e1a248052db3d8d2354f47c6d88e8bf9917`.

### Références et limites

- [assets/bulk-wave-06/characters/kaito/reference-1.jpg](assets/bulk-wave-06/characters/kaito/reference-1.jpg) : external-incarnation-specific-identity. SHA-256 `1f431f2df4b9ba4fefcfe46c75b41fe34666963279dab6ef5ef606d876b79b51`.
  Source déclarée : https://piapro.net/kaito20th/images/img_design_kaito-v1.jpg.

### Preuves et revue

- {"type": "visual-comparison", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "notes": "Source-turnaround trousers brown/olive and orange cuff/legbands are simplified or shifted in oldchibi atlas; proportions need source-scale correction."}
- Source-turnaround trousers brown/olive and orange cuff/legbands are simplified or shifted in oldchibi atlas; proportions need source-scale correction.
- Fullbody reference inspected before call; output remains a static candidate without animation or automatic1:1approval.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Pantalon olive et bandes orange du modèle de référence présents. Détail arrière de l’écharpe et frange/halo encore à contrôler.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Produce ONE isolated complete full-body2D game character sprite, one neutral pose only, on a truly transparent RGBA canvas. Noatlas, noframes, notext or labels, no border, no ground, no shadowdisc and no luminous backgroundhalo. Entire body and shoes fully visible, minimum8percent clear transparent padding on ALL sides. Facing right in threequarter view with natural relaxed stance. Respect exact source model silhouette, proportions, source anime linework, costume panels and palette rather than adding fantasyarmor or redesigning. Crisp clean edges with readable shapes at72px bodyheight. No accessories not visible in sources. Use the supplied official reference for identity and costume, not as a background composition.\n",
  "CONTINUITY: KAITO original VOCALOID1 (2006), originalmodel Piapro turnaround, not V3.\n",
  "IDENTITY: Adult male virtual singer, short darkblue swept choppy hair, blueeyes, blue scarf around neck with long tails, white kneelength coat with wide darkblue shoulders/lapels and hem, wide blue-and-orange cuffbands, darkblue innershirt, brown/olive flared trousers with orange lower-leg insert, simple white shoes. Exact originalcostume from suppliedturnaround, natural anime proportions, emptyhands. No microphone or music notes."
]
```

## Corporal Hicks — Alien

Identité : `w06-repair-hicks`. Continuité : Aliens (1986), CorporalDwayneHicks uninjured fieldappearance..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-repair-hicks). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/characters/hicks/old.png](assets/bulk-wave-06/characters/hicks/old.png) — 1024 × 1024 — SHA-256 `45940c8b7deed2ae81652cc2a4e709c3546e19224251868c677b872552b55617`.

Proposition : [assets/bulk-wave-06/characters/hicks/candidate.png](assets/bulk-wave-06/characters/hicks/candidate.png) — 1024 × 1536 — SHA-256 `ab77a6595b03d5f786107222886ae020760f6f838b7e13da2836af54c6e2c41b`.

### Références et limites

- [assets/bulk-wave-06/characters/hicks/reference-1.jpg](assets/bulk-wave-06/characters/hicks/reference-1.jpg) : external-studio-credited-film-reference. SHA-256 `a8d7903809d1bcab189e006b5d678ab0c52ee8d517acceacf12bf7897d2e254e`.
  Source déclarée : https://www.syfy.com/sites/syfy/files/styles/scale_862/public/michaelbiehn2.jpg.
- [assets/bulk-wave-06/characters/hicks/reference-2.jpg](assets/bulk-wave-06/characters/hicks/reference-2.jpg) : external-studio-credited-film-reference. SHA-256 `fd07f689df1f0a6807e118e132a60a818c45268afa5ed47a28330e37e1a219b0`.
  Source déclarée : https://www.syfy.com/sites/syfy/files/styles/scale_1280/public/2019/05/michaelbiehnhero.jpg.
- [assets/bulk-wave-06/characters/hicks/reference-3.jpg](assets/bulk-wave-06/characters/hicks/reference-3.jpg) : licensed-derived-body-support-only. SHA-256 `cf380348c6d401e444de218b71c740cf32b0ab4ff9edbfe3ca7be055f3c89743`.
  Source déclarée : https://necaonline.com/wp-content/uploads/2013/05/51388_Series_1_Hicks_V.2.jpg.
- [assets/bulk-wave-06/characters/hicks/reference-4.jpg](assets/bulk-wave-06/characters/hicks/reference-4.jpg) : licensed-derived-body-support-only. SHA-256 `79eb0104b40d3c1e7ea9d0d7ddc7c82e1c663aa04c699bfb23d8bdaae6d5e8c2`.
  Source déclarée : https://necaonline.com/wp-content/uploads/2012/12/51387-Aliens-S1-Stylized-8.jpg.
- [assets/bulk-wave-06/characters/hicks/reference-5.jpg](assets/bulk-wave-06/characters/hicks/reference-5.jpg) : licensed-derived-body-support-only. SHA-256 `6d297adc0ac1cba9af21608fbb87d7e9a82d008a39e9296e203ab009c9973c8f`.
  Source déclarée : https://necaonline.com/wp-content/uploads/2013/02/aliens-and-marines.jpg.

### Preuves et revue

- {"type": "visual-comparison", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "notes": "Personalizedchest markings and plategeometry remain limitedbylicensedtoy photos; selectedlabeledHicks model only, not adjacentHudson."}
- Personalizedchest markings and plategeometry remain limitedbylicensedtoy photos; selectedlabeledHicks model only, not adjacentHudson.
- Filmcontinuity exact; licensedfullbody figures retain a derivedsource limitation. One staticproposal, not approvedanimation.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- La sortie ne démontre pas la correspondance exacte des petits marquages de poitrine avec Hicks: la forme crâne/cœur est générée et nécessite une revue film. Pas de certification par photo de figurine.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "CreateONE isolated complete full-body2D game character sprite, ONE neutral pose only, on truly transparentRGBA. Entirebody and shoes mustfit with8percent clear transparentpadding allaround. No atlas, no text, no labels, no border, no ground, no pedestal and no backgroundglow or halo. Threequarterview facingright, natural sourceproportions and calm pose. Respect the exact source film model/era, costume silhouette, palette and materials. Clear handpainted2D illustration with controlled detail readable at72px bodyheight, natural anatomy, no chibi or generic fantasy redesign. Retain sourceface identity. Supplied licensedfigurine supports costume/body; remove toy articulation seams and supportstands. No othercharacters, no pet or separate accessories.\n",
  "CONTINUITY: Aliens (1986), CorporalDwayneHicks uninjured fieldappearance.\n",
  "IDENTITY: Adult DwayneHicks asMichaelBiehn1986, short cropped lightbrownhair, clean natural militaryface. Olive painted USColonialMarine chestarmor with personalized markings, darkunderlayers, camouflagetrousers, olive kneeguards, straps/belt, darklaceup combatboots. Helmetoff, no injury, handsrelaxed andempty, rifleholstered/slung onback only if visible in suppliedsource. DistinguishHicks from adjacentHudson: no inventedbandana or newfacescar."
]
```

## Greyback Elder — Predator

Identité : `w06-repair-greyback_yautja`. Continuité : Predator2 (1990), unmasked Elder Greyback, licensedNECA model with film continuity noted..

Classement : `reference-needed`. Génération : `blocked`.

[Comparaison](bulk-review.html?item=w06-repair-greyback_yautja). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/characters/greyback_yautja/old.png](assets/bulk-wave-06/characters/greyback_yautja/old.png) — 1024 × 1024 — SHA-256 `e5436632e464d92f27ca397b7691c50974ecd12bda784f880cd7b80d2914a60e`.

### Références et limites

- [assets/bulk-wave-06/characters/greyback_yautja/reference-1.jpg](assets/bulk-wave-06/characters/greyback_yautja/reference-1.jpg) : licensed-exact-Predator2-Greyback-unmasked-fullbody-identity-and-costume-reference. SHA-256 `30acc63936c4775c6354bb3395528f14a42b20e26072097a44710d10352fb44a`.
  Source déclarée : https://necaonline.com/wp-content/uploads/2022/07/Elder14-scaled.jpg.
- [assets/bulk-wave-06/characters/greyback_yautja/reference-2.png](assets/bulk-wave-06/characters/greyback_yautja/reference-2.png) : actual-film-content-context-not-clean-identity-conditioning. SHA-256 `8a6699d0aa69ea8bb2d3ca5f4f1c26dd7fdccdfa0d16431a81e66d406903a265`.
  Source déclarée : https://clip.cafe/predator-2-1990/take-it-s19/.
- [assets/bulk-wave-06/characters/greyback_yautja/reference-3.jpg](assets/bulk-wave-06/characters/greyback_yautja/reference-3.jpg) : crossed-JungleHunter1987-costume-only-WhatIf-CG13. SHA-256 `71cfc860b0953ae6e4fba77a10622aad1531481f4887feea8ec77f0d74d13c21`.
  Source déclarée : https://store.necaonline.com/cdn/shop/files/51548_UNP_1.jpg?v=1773857407&width=1500.

### Preuves et revue

- {"type": "visual-comparison", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "notes": "Unmaskedhead, trophy arrangement and armor microgeometry require clearer native study; licensedtoy isbody support, not filmorthographic authority."}
- Unmaskedhead, trophy arrangement and armor microgeometry require clearer native study; licensedtoy isbody support, not filmorthographic authority.
- Fullbody reference inspected before call; output remains a static candidate without animation or automatic1:1approval.

Motif enregistré :

```text
image generation failed: http 400 Bad Request: Some("{\n  \"error\": {\n    \"message\": \"Your request was rejected by the safety system. If you believe this is an error, contact us at help.openai.com and include the request ID fc4c3e39-c3f0-4c74-97f1-7b29e653c8a1.\",\n    \"type\": \"image_generation_user_error\",\n    \"param\": null,\n    \"code\": \"moderation_blocked\",\n    \"moderation_details\": {\n      \"moderation_stage\": \"output\",\n      \"categories\": [\n        \"other\"\n      ]\n    }\n  }\n}")
```

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Produce ONE isolated complete full-body2D game character sprite, one neutral pose only, on a truly transparent RGBA canvas. Noatlas, noframes, notext or labels, no border, no ground, no shadowdisc and no luminous backgroundhalo. Entire body and shoes fully visible, minimum8percent clear transparent padding on ALL sides. Facing right in threequarter view with natural relaxed stance. Respect exact source model silhouette, proportions, source anime linework, costume panels and palette rather than adding fantasyarmor or redesigning. Crisp clean edges with readable shapes at72px bodyheight. No accessories not visible in sources. Use the supplied official reference for identity and costume, not as a background composition.\n",
  "CONTINUITY: Predator2 (1990), unmasked Elder Greyback, licensedNECA model with film continuity noted.\n",
  "IDENTITY: Elder Greyback Yautja unmasked from Predator2, tall digitigrade alien with pale mottled gray skin, long darkgray dreadlocks bound with metallic beads, prominent layered skullforehead, fourmandibles and ivoryteeth. Fishnet bodystocking, asymmetrical darkmetal armor, heavy shoulderpauldron, loincloth, skull/bone necklace and trophies, wristgauntlets, large clawed feet. Arms relaxed, no firing or trophyviolence. Exact palette/materials of supplied licensedmodel, not JungleHunter1987 costume."
]
```

## Hatsune Miku — Vocaloid

Identité : `w06-repair-miku`. Continuité : Hatsune Miku original VOCALOID2 (2007), KEI/Piapro defaultdesign, not NT/Append/V4X..

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-repair-miku). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/characters/miku/old.png](assets/bulk-wave-06/characters/miku/old.png) — 1024 × 1024 — SHA-256 `2a44a66f475f3f119e8e0264039a8ba1f17d46745440cde08bbb75974934497a`.

Proposition : [assets/bulk-wave-06/characters/miku/candidate.png](assets/bulk-wave-06/characters/miku/candidate.png) — 1126 × 1397 — SHA-256 `515129d248d15a8ba96b3cfefde61e676eec84689629df3e3519a93b7f7f9f30`.

### Références et limites

- [assets/bulk-wave-06/characters/miku/reference-1.jpg](assets/bulk-wave-06/characters/miku/reference-1.jpg) : Official Piapro image; sourceedition to be checked before generation; no1:1approval.. SHA-256 `6ea84f01c71f7bc63c4c3f4fa73f99bcc3c65b53ddac2326f839b1b0e6c8c882`.
  Source déclarée : https://piapro.net/intl/images/official_cos_miku.jpg.
- [assets/bulk-wave-06/characters/miku/reference-2.jpg](assets/bulk-wave-06/characters/miku/reference-2.jpg) : Official Piapro image; sourceedition to be checked before generation; no1:1approval.. SHA-256 `0392c9aae3b0352b03471067b0d979160bd3ce8dedc4f77449c7ea86e13ef324`.
  Source déclarée : https://piapro.net/intl/images/miku_img_01.jpg.
- [assets/bulk-wave-06/characters/miku/reference-3.png](assets/bulk-wave-06/characters/miku/reference-3.png) : official-piapro-source-art. SHA-256 `24346813e53347219795a1ec515b5ceeffd28329af368c97a4ee556a7b93ba22`.
  Source déclarée : https://piapro.net/intl/images/ch_img_miku.png.
- [assets/bulk-wave-06/characters/miku/reference-4.jpg](assets/bulk-wave-06/characters/miku/reference-4.jpg) : official-piapro-source-art. SHA-256 `6ea84f01c71f7bc63c4c3f4fa73f99bcc3c65b53ddac2326f839b1b0e6c8c882`.
  Source déclarée : https://piapro.net/intl/images/official_cos_miku.jpg.

### Preuves et revue

- {"type": "visual-comparison", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "notes": "Oldfirstframe inspected against official wholebodyart: chibi/simplified proportions and costume details differ from exactoriginal model; generation remains candidate."}
- Official whole-character and costume references inspected; source proportion and costume correction target fixed beforegeneration.
- One static proposal only; full animation and runtime approval outside scope.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Silhouette et tenue V2 reconnaissables; reflets, proportions du visage, longueur des couettes et petit marquage restent approximatifs. Une pose n’est pas uneanimation.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Produce ONE isolated complete full-body2D game character sprite, one neutral pose only, on a truly transparent RGBA canvas. Noatlas, noframes, notext or labels, no border, no ground, no shadowdisc and no luminous backgroundhalo. Entire body and shoes fully visible, minimum8percent clear transparent padding on ALL sides. Facing right in threequarter view with natural relaxed stance. Respect exact source model silhouette, proportions, source anime linework, costume panels and palette rather than adding fantasyarmor or redesigning. Crisp clean edges with readable shapes at72px bodyheight. No accessories not visible in sources. Use the supplied official reference for identity and costume, not as a background composition.\n",
  "CONTINUITY: Hatsune Miku original VOCALOID2 (2007), KEI/Piapro defaultdesign, not NT/Append/V4X.\n",
  "IDENTITY: Long turquoise twintails, black/red headset and square hairbands, tealeyes. Gray sleeveless collared shirt, thin teal necktie, black pleated miniskirt with teal edge over opaque matching shorts, detached long black arm sleeves with cyan controlpanels, black thighhighboots with teal soles. Official original proportions, not chibi. Natural fully clothed nonsexual neutralstance. No microphone or music notes."
]
```

## Bishop — Alien

Identité : `w06-repair-bishop`. Continuité : Aliens (1986), androidBishop playedbyLanceHenriksen, intact Sulaco blueworkcoverall..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-repair-bishop). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/characters/bishop/old.png](assets/bulk-wave-06/characters/bishop/old.png) — 1024 × 1024 — SHA-256 `e84a413fea3b757f8b2ff88a3dc38d8c6257d0c528e00d3e37450a7f61b71829`.

Proposition : [assets/bulk-wave-06/characters/bishop/candidate.png](assets/bulk-wave-06/characters/bishop/candidate.png) — 956 × 1645 — SHA-256 `4b7713f18ff7bdf96af074652118f3e95a317020ea1796255b8d304a83105731`.

### Références et limites

- [assets/bulk-wave-06/characters/bishop/reference-1.jpeg](assets/bulk-wave-06/characters/bishop/reference-1.jpeg) : external-primary-film-reference. SHA-256 `e46b5f36ee394d58c5c7ae41a44cb3ee8e35891207c956f82f9d7d5d9ed9e98d`.
  Source déclarée : https://lumiere-a.akamaihd.net/v1/images/image_0682c046.jpeg.
- [assets/bulk-wave-06/characters/bishop/reference-2.jpg](assets/bulk-wave-06/characters/bishop/reference-2.jpg) : licensed-derived-body-support-only. SHA-256 `ad6cc777d241e815eb775219ff2b58ccc3abca35a56132db66582aad0d5e09a2`.
  Source déclarée : https://necaonline.com/wp-content/uploads/2014/02/1300h-Bishop.jpg.
- [assets/bulk-wave-06/characters/bishop/reference-3.jpg](assets/bulk-wave-06/characters/bishop/reference-3.jpg) : licensed-derived-body-support-only. SHA-256 `22ffaf0709467e93276b644476b43553769a8f192625cc5c97ba8d0ab30febaf`.
  Source déclarée : https://necaonline.com/wp-content/uploads/2014/11/Bishop1.jpg.
- [assets/bulk-wave-06/characters/bishop/reference-4.png](assets/bulk-wave-06/characters/bishop/reference-4.png) : derived-equipment-detail-only. SHA-256 `cd4a9299e86153ac5b0ace947cf818a85ec4ee8af6668bc54cff6b9b6a9168a6`.

### Preuves et revue

- {"type": "visual-comparison", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "notes": "Plainblue sourceworkclothes, slimbuild and shoes are the specificmodel target; licensedfigure is costume/body support, not independent actorface approval."}
- Plainblue sourceworkclothes, slimbuild and shoes are the specificmodel target; licensedfigure is costume/body support, not independent actorface approval.
- Filmcontinuity exact; licensedfullbody figures retain a derivedsource limitation. One staticproposal, not approvedanimation.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- VêtementSulaco et chaussures cohérents globalement; visage du jouet reste référence dérivée, aucune identité absolue certifiée.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "CreateONE isolated complete full-body2D game character sprite, ONE neutral pose only, on truly transparentRGBA. Entirebody and shoes mustfit with8percent clear transparentpadding allaround. No atlas, no text, no labels, no border, no ground, no pedestal and no backgroundglow or halo. Threequarterview facingright, natural sourceproportions and calm pose. Respect the exact source film model/era, costume silhouette, palette and materials. Clear handpainted2D illustration with controlled detail readable at72px bodyheight, natural anatomy, no chibi or generic fantasy redesign. Retain sourceface identity. Supplied licensedfigurine supports costume/body; remove toy articulation seams and supportstands. No othercharacters, no pet or separate accessories.\n",
  "CONTINUITY: Aliens (1986), androidBishop playedbyLanceHenriksen, intact Sulaco blueworkcoverall.\n",
  "IDENTITY: Adult Bishop as LanceHenriksen1986, slim tall maturebuild, high recedinghairline and short neatly swept brownhair, cleanangularface. Navyblue utilityonepiececoverall with frontal zip, chestpockets, darkmatchingbelt, sleevesrolledup belowelbows, palegray lowtop shoes with smallred/orange detail, simple darkwatch. Calm neutralstance, bothhandsrelaxed empty, no knife or jug, no damage or fluid."
]
```

## Megurine Luka — Vocaloid

Identité : `w06-repair-luka`. Continuité : Megurine Luka original VOCALOID2 (2009), official KEI/Piapro defaultcostume, not V4X..

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-repair-luka). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/characters/luka/old.png](assets/bulk-wave-06/characters/luka/old.png) — 1024 × 1024 — SHA-256 `fac60475829719d7785adf738ef5b69a960a2a380b20cdfe4bf12ce7afb57689`.

Proposition : [assets/bulk-wave-06/characters/luka/candidate.png](assets/bulk-wave-06/characters/luka/candidate.png) — 1045 × 1505 — SHA-256 `1782776c75ffe5697216bef71ccfadaee8cbf34b34c9390552ee94ae61064e6b`.

### Références et limites

- [assets/bulk-wave-06/characters/luka/reference-1.jpg](assets/bulk-wave-06/characters/luka/reference-1.jpg) : first-party-Crypton-Piapro-official-V2-2009. SHA-256 `bfa37c936094f2362ede82583e1fef4eba29c5cad73e4327e75d7a6425ff8685`.
  Source déclarée : https://piapro.net/intl/images/luka_img_01.jpg.
- [assets/bulk-wave-06/characters/luka/reference-2.jpg](assets/bulk-wave-06/characters/luka/reference-2.jpg) : first-party-Crypton-Piapro-official-V2-2009. SHA-256 `2dda20087b039652a05b2e49b6a5cd9f7d9351fc54801d11e1d8cf42881866b2`.
  Source déclarée : https://piapro.net/intl/images/official_cos_luka.jpg.

### Preuves et revue

- {"type": "visual-comparison", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "notes": "Oldchibi atlas compresses the highcollar gold construction, long skirt and laceup boots; source-proportion conversion remains to review."}
- Oldchibi atlas compresses the highcollar gold construction, long skirt and laceup boots; source-proportion conversion remains to review.
- Fullbody reference inspected before call; output remains a static candidate without animation or automatic1:1approval.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- La sortie reprend les bras croisés du dessin source: la pose demandée détendue n’est pas entièrement obtenue. Pièces dorées lisibles mais non certifiées1:1.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Produce ONE isolated complete full-body2D game character sprite, one neutral pose only, on a truly transparent RGBA canvas. Noatlas, noframes, notext or labels, no border, no ground, no shadowdisc and no luminous backgroundhalo. Entire body and shoes fully visible, minimum8percent clear transparent padding on ALL sides. Facing right in threequarter view with natural relaxed stance. Respect exact source model silhouette, proportions, source anime linework, costume panels and palette rather than adding fantasyarmor or redesigning. Crisp clean edges with readable shapes at72px bodyheight. No accessories not visible in sources. Use the supplied official reference for identity and costume, not as a background composition.\n",
  "CONTINUITY: Megurine Luka original VOCALOID2 (2009), official KEI/Piapro defaultcostume, not V4X.\n",
  "IDENTITY: Adult female virtual singer with long straight pale pinkhair, blueeyes, black-and-gold headset. Black sleeveless gold-trimmed highcollar top with ornate gold neckclasp, gold framed black forearmbracers with small blue panels, long black gold-edged split skirt, black thighhigh stockings and tall gold laceup boots. Source model adultanime proportions, fully clothed calm nonsexual neutralstance. No new armor or weapons."
]
```

## Kagamine Rin — Vocaloid

Identité : `w06-repair-rin`. Continuité : Kagamine Rin original VOCALOID2 (2007), KEI/Piapro defaultdesign, not Append/V4X..

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-repair-rin). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/characters/rin/old.png](assets/bulk-wave-06/characters/rin/old.png) — 1024 × 1024 — SHA-256 `664fdbbe2554a78d6df369def172abca2618d34f17362241035e926fd2d0ead2`.

Proposition : [assets/bulk-wave-06/characters/rin/candidate.png](assets/bulk-wave-06/characters/rin/candidate.png) — 1126 × 1397 — SHA-256 `91030f2b0a2fcf8190b438dbac557532d45df0e38e0166d785bb991f1520b5e6`.

### Références et limites

- [assets/bulk-wave-06/characters/rin/reference-1.jpg](assets/bulk-wave-06/characters/rin/reference-1.jpg) : Official Piapro image; sourceedition to be checked before generation; no1:1approval.. SHA-256 `b4b7609e19a7daaebcfbd8c36f4edcc4d318f1596579e405d2337d7a1b455200`.
  Source déclarée : https://piapro.net/intl/images/official_cos_rin.jpg.
- [assets/bulk-wave-06/characters/rin/reference-2.jpg](assets/bulk-wave-06/characters/rin/reference-2.jpg) : Official Piapro image; sourceedition to be checked before generation; no1:1approval.. SHA-256 `a8d64f446c4e8e025606cb093c5568b07367e9b260aefb6eb367fa9b238d4ffb`.
  Source déclarée : https://piapro.net/intl/images/rin_img_01.jpg.
- [assets/bulk-wave-06/characters/rin/reference-3.png](assets/bulk-wave-06/characters/rin/reference-3.png) : official-piapro-source-art. SHA-256 `04b13a5523a36391701632dc597ca60863357a069277e946614d968ade75a0e4`.
  Source déclarée : https://piapro.net/intl/images/ch_img_rin.png.
- [assets/bulk-wave-06/characters/rin/reference-4.jpg](assets/bulk-wave-06/characters/rin/reference-4.jpg) : official-piapro-source-art. SHA-256 `b4b7609e19a7daaebcfbd8c36f4edcc4d318f1596579e405d2337d7a1b455200`.
  Source déclarée : https://piapro.net/intl/images/official_cos_rin.jpg.

### Preuves et revue

- {"type": "visual-comparison", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "notes": "Oldfirstframe inspected against official wholebodyart: chibi/simplified proportions and costume details differ from exactoriginal model; generation remains candidate."}
- Official whole-character and costume references inspected; source proportion and costume correction target fixed beforegeneration.
- One static proposal only; full animation and runtime approval outside scope.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- La sortie reprend une jambe pliée proche du dessin de référence: neutralité du repos non garantie. CostumeV2 lisible; marques et panneaux exigent une revuefine.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Produce ONE isolated complete full-body2D game character sprite, one neutral pose only, on a truly transparent RGBA canvas. Noatlas, noframes, notext or labels, no border, no ground, no shadowdisc and no luminous backgroundhalo. Entire body and shoes fully visible, minimum8percent clear transparent padding on ALL sides. Facing right in threequarter view with natural relaxed stance. Respect exact source model silhouette, proportions, source anime linework, costume panels and palette rather than adding fantasyarmor or redesigning. Crisp clean edges with readable shapes at72px bodyheight. No accessories not visible in sources. Use the supplied official reference for identity and costume, not as a background composition.\n",
  "CONTINUITY: Kagamine Rin original VOCALOID2 (2007), KEI/Piapro defaultdesign, not Append/V4X.\n",
  "IDENTITY: Short blond bob, large white hairbow, white headphones, tealblueeyes. White sailor-style sleeveless top with black collar and large yellow chestbow, black shorts with yellowtrim and side yellowbeltloop, separate long black sleevewarmers with teal panels, oversized black kneehigh legwarmers over white/yellow shoes. Youthful normal official anime proportions, fully clothed nonsexual neutralstanding pose. No instrument or invented charm."
]
```

## Daniel Jackson — Stargate

Identité : `w06-repair-daniel_jackson`. Continuité : StargateSG-1 Season9 (2005-2006), DanielJackson blackSGC tactical publicityuniform..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-repair-daniel_jackson). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/characters/daniel_jackson/old.png](assets/bulk-wave-06/characters/daniel_jackson/old.png) — 1024 × 1024 — SHA-256 `a9112eab51d66b7b0e7006c9765f9ef024ce2bdd9048dba6da1eaa857131a52e`.

Proposition : [assets/bulk-wave-06/characters/daniel_jackson/candidate.png](assets/bulk-wave-06/characters/daniel_jackson/candidate.png) — 1024 × 1536 — SHA-256 `2e476ace9e1cf77db3cdf4b993aecdbea5bb0fe79158e3c29a2bc14eec5363a1`.

### Références et limites

- [assets/bulk-wave-06/characters/daniel_jackson/reference-1.jpg](assets/bulk-wave-06/characters/daniel_jackson/reference-1.jpg) : visible-season9-outfit-body-only. SHA-256 `0b54a9f674f3b35ddfd72179d0baac4c30d656a06e8d6158c68a638267b122ac`.
  Source déclarée : https://www.gateworld.net/gallery/albums/sg1_season9/Cast-Photos/cast_season9_03.jpg.
- [assets/bulk-wave-06/characters/daniel_jackson/reference-2.jpg](assets/bulk-wave-06/characters/daniel_jackson/reference-2.jpg) : visible-season9-outfit-body-only. SHA-256 `2e5055367884a8a25a87162f2acf5ef0a0fdea03d7d81b3f277bb5cdbb4471a4`.
  Source déclarée : https://www.gateworld.net/gallery/albums/sg1_season9/Cast-Photos/cast_season9_04.jpg.
- [assets/bulk-wave-06/characters/daniel_jackson/reference-3.jpg](assets/bulk-wave-06/characters/daniel_jackson/reference-3.jpg) : same-season-stargate-ring-world-architecture-only. SHA-256 `3cbd6273be09137244ebfbb6907e940b700e855c85f18b0f02c8aae39a62508d`.
  Source déclarée : https://www.gateworld.net/gallery/albums/sg1_season9/Cast-Photos/cast_season9_05.jpg.

### Preuves et revue

- {"type": "continuity-variant-comparison", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "notes": "Oldsheet olivefieldjacket/brownutilitygear differs from selectedS9 blackshortsleeve publicityuniform.", "scope": "Difference to newlyselected Season9 publicity target only. Prior actor continuity was unspecified; olduniform isnot globally declared noncanonical."}
- Oldsheet olivefieldjacket/brownutilitygear differs from selectedS9 blackshortsleeve publicityuniform.
- Explicitsourcecostume proposal; earlier unspecifiedhero incarnation isnot retroactively certified. Individualcast identity reviewed separately aftergeneration.
- Ancienne tenue olive/coiffure peut appartenir àune autre saison: cette production ajoute explicitement une varianteS9, ne prouve pas uneerreur globale dansancienne image.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Variante noireS9 avec lunettes; ressemblance et accessoires fins demandent comparaison indépendante.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "CreateONE isolated complete full-body2D game character sprite, ONE neutral pose only, on truly transparentRGBA. Entirebody and shoes mustfit with8percent clear transparentpadding allaround. No atlas, no text, no labels, no border, no ground, no pedestal and no backgroundglow or halo. Threequarterview facingright, natural sourceproportions and calm pose. Respect the exact source film model/era, costume silhouette, palette and materials. Clear handpainted2D illustration with controlled detail readable at72px bodyheight, natural anatomy, no chibi or generic fantasy redesign. Retain sourceface identity. Supplied studio publicity photograph is the source. It may show several castmembers; draw ONLY the precisely selected character. Remove all others and all studio background. No othercharacters, no pet or separate accessories.\n",
  "CONTINUITY: StargateSG-1 Season9 (2005-2006), DanielJackson blackSGC tactical publicityuniform.\n",
  "IDENTITY: ONLY DanielJackson, MichaelShanks, farRIGHT man with thinround glasses in suppliedcastgroup. Adult man with shortbrownhairstyle, thin darkround glasses, calmexpression, blackshortsleeve T-shirt under black tacticalvest with round shoulderbuckles, blackutilitybelt and blackcargotrousers with thighstraps/holster, blacklaceup militaryboots. Emptyhands relaxed, no rifle orgreenfieldjacket, no additionalpeople. Preserve sourceface andglasses."
]
```

## Kagamine Len — Vocaloid

Identité : `w06-repair-len`. Continuité : Kagamine Len original VOCALOID2 (2007), KEI/Piapro defaultdesign, not Append/V4X..

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-repair-len). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/characters/len/old.png](assets/bulk-wave-06/characters/len/old.png) — 1024 × 1024 — SHA-256 `f23edd6d9026c1c96ce81d32641070702d9f515a3a531af47b92cdc789ab4dd9`.

Proposition : [assets/bulk-wave-06/characters/len/candidate.png](assets/bulk-wave-06/characters/len/candidate.png) — 1024 × 1536 — SHA-256 `132c1648e956da53692aed8090a538d5cd3752aa8129876bfd0c4c25a08ff68f`.

### Références et limites

- [assets/bulk-wave-06/characters/len/reference-1.jpg](assets/bulk-wave-06/characters/len/reference-1.jpg) : Official Piapro image; sourceedition to be checked before generation; no1:1approval.. SHA-256 `29369934ef65dc2ee8ad6a3cef0d66efd7d066299943dfe1584f21ab7b4f12e7`.
  Source déclarée : https://piapro.net/intl/images/official_cos_len.jpg.
- [assets/bulk-wave-06/characters/len/reference-2.jpg](assets/bulk-wave-06/characters/len/reference-2.jpg) : Official Piapro image; sourceedition to be checked before generation; no1:1approval.. SHA-256 `ceb7dbd65ff80e384e84b9578b2f483b8c04a7319f4a2a738154c8f1197ffda3`.
  Source déclarée : https://piapro.net/intl/images/len_img_01.jpg.

### Preuves et revue

- {"type": "visual-comparison", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "notes": "Oldfirstframe inspected against official wholebodyart: chibi/simplified proportions and costume details differ from exactoriginal model; generation remains candidate."}
- Official whole-character and costume references inspected; source proportion and costume correction target fixed beforegeneration.
- One static proposal only; full animation and runtime approval outside scope.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- TenueV2 et casque identifiables; halo natif et pied/microdétails non certifiés.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "Produce ONE isolated complete full-body2D game character sprite, one neutral pose only, on a truly transparent RGBA canvas. Noatlas, noframes, notext or labels, no border, no ground, no shadowdisc and no luminous backgroundhalo. Entire body and shoes fully visible, minimum8percent clear transparent padding on ALL sides. Facing right in threequarter view with natural relaxed stance. Respect exact source model silhouette, proportions, source anime linework, costume panels and palette rather than adding fantasyarmor or redesigning. Crisp clean edges with readable shapes at72px bodyheight. No accessories not visible in sources. Use the supplied official reference for identity and costume, not as a background composition.\n",
  "CONTINUITY: Kagamine Len original VOCALOID2 (2007), KEI/Piapro defaultdesign, not Append/V4X.\n",
  "IDENTITY: Spiky blond hair with small tiedback tuft, white/yellow headphones, tealblueeyes. White shortsleeved sailorshirt with black collar and yellowtrim, long yellow necktie, black kneelength shorts edged yellow with hanging yellowbeltloop, detached black sleevewarmers with cyan panels, black tall flared legwarmers and white/yellow shoes. Official youthful anime proportion, not chibi; fully clothed calm nonsexual neutralstance. No keyboard or instrument."
]
```

## Elara Voss — The Aether Crown

Identité : `w06-repair-elara_voss`. Continuité : TheAetherCrown, ElaraVoss currentindividualV2 projectcanon, aircorsair captain..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-repair-elara_voss). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/characters/elara_voss/old.png](assets/bulk-wave-06/characters/elara_voss/old.png) — 1024 × 1024 — SHA-256 `bbc66a11cc60ae6c1df8fa5baa3d7d27deadba1059fd6088a1254b79d5a35699`.

Proposition : [assets/bulk-wave-06/characters/elara_voss/candidate.png](assets/bulk-wave-06/characters/elara_voss/candidate.png) — 1086 × 1448 — SHA-256 `69e1dee6c3dd1533727ae6e791b022592e21c4b96cd08609ff9fe72db1c57266`.

### Références et limites

- [assets/bulk-wave-06/characters/elara_voss/reference-1.png](assets/bulk-wave-06/characters/elara_voss/reference-1.png) : INTERNAL_PROJECT_CANON: exact currently selected individual V2 original-project portrait. Generated by project and adopted as internal design authority, not a thirdparty official reference or independent source.. SHA-256 `b684fd073a009907d21b0d8be36818c8bdeaac35a67596168a16b5198fd4a1b4`.

### Preuves et revue

- {"type": "internal-canon-detail-study", "sourcePath": "public/images/oc-worlds/v2/aether_crown/heroes/elara_voss.png", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "notes": "Source-native hilt, coatpanel and armorpiece geometry study; oldsprite identity is broadly consistent, no claim of wholesale wronguniverse."}
- Source-native hilt, coatpanel and armorpiece geometry study; oldsprite identity is broadly consistent, no claim of wholesale wronguniverse.
- Internalproject V2portrait is authoredcanonicaldesign authority; not independentthirdparty source. One pose, hiddengeometry and final1:1require review.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Canon interneV2 et silhouette corsaire cohérents; dorures, boutonnière et armes réinterprétées, pas de géométrie certifiée.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ProduceONE isolated complete full-body game character sprite based on the supplied currentINDIVIDUAL PROJECTCANON model. ONE neutralpose, trulyTRANSPARENT RGBA, noatlas orlabels. Preserve exactsource face, anatomy, costume construction, palette, materials and equipmentdesign. Clear handpainted2D illustration with sourcepixelart design fidelity and readable silhouette at72px bodyheight, natural sourceproportions. Bothfeet and allhair/clothing/weapons fullyinside canvas with8percentcleartransparentpadding allaround. No city, no terrain, no floordisc, no halo, no volumetricbackground or floatingdecoration. Threequarterview facingright, do not mirror asymmetricaccessories. No newcharacter or alternatecostume invented.\n",
  "CONTINUITY: TheAetherCrown, ElaraVoss currentindividualV2 projectcanon, aircorsair captain.\n",
  "IDENTITY: Adult corsairwoman with brown curlyhair tiedback in a loose elaborateupdo with goldornament, sharpbrown eyes. Long burgundyred highcollar corsaircoat with goldbraid, ornate gold shoulder/forearm armor, fitted black/gold corset over offwhite openneck blouse, dark fitted trousers, multiple brownleather belts, tall black boots with goldarmored ankle/toe panels. Source ornategold basket-hilt rapier with narrowcyan blade held safelydownward; brass/cyan pistol holstered or lowered safely only, no aiming orfiring. Keep sourceface/costume and proportions."
]
```

## Seraphine Meridius — Meridian Clockwork

Identité : `w06-repair-seraphine_meridius`. Continuité : MeridianClockwork, SeraphineMeridius currentindividualV2 projectcanon, protector of free minutes..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-repair-seraphine_meridius). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/characters/seraphine_meridius/old.png](assets/bulk-wave-06/characters/seraphine_meridius/old.png) — 1024 × 1024 — SHA-256 `52084c07a51921fc24bc34ab66eb0ad3089ff2230eaa8a0cbf5ce81b69c7a041`.

Proposition : [assets/bulk-wave-06/characters/seraphine_meridius/candidate.png](assets/bulk-wave-06/characters/seraphine_meridius/candidate.png) — 1086 × 1448 — SHA-256 `e2e8499eb2b5c5adc73280bec77215a50cf00798210a8adcf5f2be43d0618191`.

### Références et limites

- [assets/bulk-wave-06/characters/seraphine_meridius/reference-1.png](assets/bulk-wave-06/characters/seraphine_meridius/reference-1.png) : INTERNAL_PROJECT_CANON: exact currently selected individual V2 original-project portrait. Generated by project and adopted as internal design authority, not a thirdparty official reference or independent source.. SHA-256 `a3a472b064794a32d6c998428f22b8d1420f57fc1e59dbec5033b999e27ccf68`.

### Preuves et revue

- {"type": "internal-canon-detail-study", "sourcePath": "public/images/oc-worlds/v2/meridian_clockwork/heroes/seraphine_meridius.png", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "notes": "Clear source-native equipment/clock construction and neutralpose study; tiny sourceatlas doesnot itself prove every detail is wrong."}
- Clear source-native equipment/clock construction and neutralpose study; tiny sourceatlas doesnot itself prove every detail is wrong.
- Internalproject V2portrait is authoredcanonicaldesign authority; not independentthirdparty source. One pose, hiddengeometry and final1:1require review.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Canon interneV2 conservé globalement; la pose est encore en garde plutôt qu’au repos, tête tournée à gauche. Horloges/rapière et asymétries à revoir.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ProduceONE isolated complete full-body game character sprite based on the supplied currentINDIVIDUAL PROJECTCANON model. ONE neutralpose, trulyTRANSPARENT RGBA, noatlas orlabels. Preserve exactsource face, anatomy, costume construction, palette, materials and equipmentdesign. Clear handpainted2D illustration with sourcepixelart design fidelity and readable silhouette at72px bodyheight, natural sourceproportions. Bothfeet and allhair/clothing/weapons fullyinside canvas with8percentcleartransparentpadding allaround. No city, no terrain, no floordisc, no halo, no volumetricbackground or floatingdecoration. Threequarterview facingright, do not mirror asymmetricaccessories. No newcharacter or alternatecostume invented.\n",
  "CONTINUITY: MeridianClockwork, SeraphineMeridius currentindividualV2 projectcanon, protector of free minutes.\n",
  "IDENTITY: Adult woman with brown hair in ornate clockworkbun, gold gears and blue ribbons, calmangularface. Royalblue longsplitcoat with rich gold piping and scrollwork, white ruffled highcollar jabot, fitted black/blue bodice, creamfitted trousers, asymmetrical clockwork belt with roundwatchfaces and littlepouches, dark highboots with gold/blue kneeguards and circularclockmotifs. Sourcebrass mechanicalrapier with cageguard held downward, relaxedotherhand, no backgroundclock or sundisk. Exactsource mechanical details remain coherent, not genericmage robes."
]
```

## Nefra de la Balance — Kemet: The Devoured Sun

Identité : `w06-repair-nefra_balance`. Continuité : KemetTheDevouredSun, NefraBalance currentindividualV2 projectcanon, TribunalofTwoTruths scribe-warrior..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-repair-nefra_balance). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/characters/nefra_balance/old.png](assets/bulk-wave-06/characters/nefra_balance/old.png) — 1024 × 1024 — SHA-256 `c94c2386440593d82ca88c09b3402dc7663d48b3675ea1727f752b02996055a2`.

Proposition : [assets/bulk-wave-06/characters/nefra_balance/candidate.png](assets/bulk-wave-06/characters/nefra_balance/candidate.png) — 1086 × 1448 — SHA-256 `cdfefcb3321c9b0b95e54fd3d44b1573b7d27c22ae2a9afdc3045cf8de56461d`.

### Références et limites

- [assets/bulk-wave-06/characters/nefra_balance/reference-1.png](assets/bulk-wave-06/characters/nefra_balance/reference-1.png) : INTERNAL_PROJECT_CANON: exact currently selected individual V2 original-project portrait. Generated by project and adopted as internal design authority, not a thirdparty official reference or independent source.. SHA-256 `676db7253cf77fd8132903c7a65e5df15b0c7cbd25e9f2d5bbe08b0f8b189149`.

### Preuves et revue

- {"type": "internal-canon-detail-study", "sourcePath": "public/images/oc-worlds/v2/kemet_devoured_sun/heroes/nefra_balance.png", "sourceCommit": "de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67", "notes": "Detailed source-native collar, linenfold and khopesh study; source isinternalprojectcanon, not reference to a historical/licensed Egyptiancharacter."}
- Detailed source-native collar, linenfold and khopesh study; source isinternalprojectcanon, not reference to a historical/licensed Egyptiancharacter.
- Internalproject V2portrait is authoredcanonicaldesign authority; not independentthirdparty source. One pose, hiddengeometry and final1:1require review.
- Sortie native conservée sans retouche. Marge transparente stricte de8% non atteinte et/ou bruit de détourage/halo présent; aucune importation automatique.
- Canon interneV2 reconnaissable; khopesh et plis du lin simplifiés, aucune échelle holographique intégrée. Pas de nouvelle identité inventée.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ProduceONE isolated complete full-body game character sprite based on the supplied currentINDIVIDUAL PROJECTCANON model. ONE neutralpose, trulyTRANSPARENT RGBA, noatlas orlabels. Preserve exactsource face, anatomy, costume construction, palette, materials and equipmentdesign. Clear handpainted2D illustration with sourcepixelart design fidelity and readable silhouette at72px bodyheight, natural sourceproportions. Bothfeet and allhair/clothing/weapons fullyinside canvas with8percentcleartransparentpadding allaround. No city, no terrain, no floordisc, no halo, no volumetricbackground or floatingdecoration. Threequarterview facingright, do not mirror asymmetricaccessories. No newcharacter or alternatecostume invented.\n",
  "CONTINUITY: KemetTheDevouredSun, NefraBalance currentindividualV2 projectcanon, TribunalofTwoTruths scribe-warrior.\n",
  "IDENTITY: Adult darkbrownskinned woman with black braided/dreadlocked hair, thin goldheadband with smallturquoisegem, longgold/turquoise earrings. White asymmetric linenwrapped sleeveless dress with blue/gold decorative frontpanel and side legopenings, broadblue/gold Egyptian collar, layeredgold arm/forearmbands, goldwaistbelt and pouches, goldstrap sandals. Curvedgold khopesh with turquoise inset held safelylowered on sameanatomical side as source. Otherhand relaxed, no floatingweighingscales or magicalbackground. Sourceface and exact asymmetricalwrapdesign, no medievalplatearmor."
]
```

## Black Mesa — salle de l’armure HEV — Half-Life

Identité : `w06-stage-black-mesa-lab`. Continuité : Half-Life (1998), original GoldSrc Anomalous Materials HEV suit storage room, publisher screenshot4..

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-stage-black-mesa-lab). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/stages/black-mesa-lab-old.png](assets/bulk-wave-06/stages/black-mesa-lab-old.png) — 1854 × 848 — SHA-256 `a38ba0a4b158021f931102631d12cb1d05bb21b8f51ad506e1efce05d0147006`.

Proposition : [assets/bulk-wave-06/stages/black-mesa-lab-candidate.png](assets/bulk-wave-06/stages/black-mesa-lab-candidate.png) — 1536 × 1024 — SHA-256 `d8dcb3df51e11873a9ea8061bfcb540ce8fa37720e428a631f3869cdb8b15f7b`.

### Références et limites

- [assets/bulk-wave-06/stages/black-mesa-lab-reference-4.jpg](assets/bulk-wave-06/stages/black-mesa-lab-reference-4.jpg) : Publisher-distributed screenshot4 from Half-Life. Exact visible environment reference; HUD, actors and weapon overlays are excluded from generated study. Geometry beyond this view remains undocumented.. SHA-256 `c19707142d8f2b0ca759d097bdf7e8af3138336100863de2b3542bb12c0b7341`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/70/0000002345.1920x1080.jpg?t=1745368462.

### Preuves et revue

- Old source DLC/HalfLife/assets/backgrounds/half-life-smash-openai.png is byte-identical to Git blob 93ca5a93c23e9657c9a84ee184cb38c2aeee820f at de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67.
- New location study with explicit continuity; old scene may represent another place or camera and is retained for comparison, not declared globally invalid.
- No canonical1:1 approval, no gameplay map or collision integration.
- Scene is constrained by supplied view; off-camera topology is not established.
- Les trois alcôves HEV, le panneau oblique et les éclairages rouges sont repris de la vraie salle GoldSrc; le scientifique a été retiré.
- Les proportions fines de l’armure exposée et les détails de console restent interprétés; aucun modèle3D ni cheminement complet du laboratoire n’est établi.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development environment study for Multiverse Breach; use a precise source scene rather than a generic universe mood.\n",
  "SUBJECT AND VERSION: Black Mesa — salle de l’armure HEV. Half-Life (1998), original GoldSrc Anomalous Materials HEV suit storage room in publisher screenshot4.\n",
  "VISIBLE SOURCE CONTRACT: Rectangular pale tiled floor, cyan-grey block walls, three glazed cylindrical HEV suit display alcoves at the far side, dim red technical lights in the two side bays and a single orange HEV suit suspended as an empty display prop in the central bay, angled black control console in the foreground, utilitarian fluorescent ceiling. Keep the low polygon GoldSrc-era architectural proportions and restrained industrial colors.\n",
  "CAMERA: A readable wide environment view matching the supplied environment proportions and view direction; retain architecture and recognizable landmark silhouettes, with a continuous visible foreground floor and clear routes. Preserve the source's physical logic, materials, period, color relationships and major structural proportions.\n",
  "ART DIRECTION: Polished 2D game environment illustration, clear deliberate shapes, coherent source-world lighting, detailed but controlled surfaces. High detail must not modernize the era or replace the canonical architecture. Use attached publisher screenshots as authority for the scene; original project art is not supplied as an identity reference.\n",
  "OUTPUT: One opaque landscape PNG around1536x1024. The complete scene only, no UI, no lettering, no captions, no logo, no border, no game characters, no monsters, no human silhouettes, no weapons held in first person, no combat effects. Remove characters/HUD from the supplied views while keeping their environment. No decorative game screenshot frame.\n",
  "ACCEPTANCE: The floor must be visible and visually traversable, with low-clutter central staging. Keep the supplied scene identity; do not substitute another location from the same franchise. This is a visual study, not a claim that a measured one-to-one playable map or collision mesh has been reconstructed."
]
```

## Ilos — ruines prothéennes — Mass Effect

Identité : `w06-stage-ilos-ruins`. Continuité : Mass Effect (2007), original PC release, Ilos ruins shown in Steam screenshot7..

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-stage-ilos-ruins). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/stages/ilos-ruins-old.png](assets/bulk-wave-06/stages/ilos-ruins-old.png) — 1855 × 848 — SHA-256 `b6c5b44f6a30a21b90159a004d0543b704acc93e8667b5afa6effa6f97acd2af`.

Proposition : [assets/bulk-wave-06/stages/ilos-ruins-candidate.png](assets/bulk-wave-06/stages/ilos-ruins-candidate.png) — 1536 × 1024 — SHA-256 `1388da11bbf9b30c96e915ed12b1afc6449248e86f1e4dd45773e209ead1b637`.

### Références et limites

- [assets/bulk-wave-06/stages/ilos-ruins-reference-7.jpg](assets/bulk-wave-06/stages/ilos-ruins-reference-7.jpg) : Publisher-distributed screenshot7 from Mass Effect (2007). Exact visible environment reference; HUD, actors and weapon overlays are excluded from generated study. Geometry beyond this view remains undocumented.. SHA-256 `6ba2e34ab3c1c2ae95940ac46a694ea31cfe4908837d529d0a7409bfce75a22c`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/17460/0000006627.1920x1080.jpg?t=1777395273.

### Preuves et revue

- Old source DLC/MassEffect/assets/backgrounds/mass-effect-tactics-openai.png is byte-identical to Git blob 65859036fe5804191e081d6baa665ee56101e161 at de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67.
- New location study with explicit continuity; old scene may represent another place or camera and is retained for comparison, not declared globally invalid.
- No canonical1:1 approval, no gameplay map or collision integration.
- Scene is constrained by supplied view; off-camera topology is not established.
- Les monolithes prothéens, les racines entrelacées et le ciel cuivré suivent la vueIlos fournie.
- Le sol sous la caméra initialement masquée par Shepard est partiellement extrapolé; le tracé complet des ruines n’est pas certifié.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development environment study for Multiverse Breach; use a precise source scene rather than a generic universe mood.\n",
  "SUBJECT AND VERSION: Ilos — ruines prothéennes. Mass Effect (2007), original PC release, Ilos ruins shown in Steam screenshot7.\n",
  "VISIBLE SOURCE CONTRACT: Weathered monolithic Prothean ruins with tall blocky faceted slabs, warm dusty bronze sky, huge dark intertwined roots and thin bare branches growing across corroded metal platforms and broken ramps; tall curved and ribbed Prothean metal monoliths, sparse moss and creeping vegetation rather than a lush fern garden. The distinctive angular ruined silhouettes of the screenshot, not the clean white Citadel Presidium.\n",
  "CAMERA: A readable wide environment view matching the supplied environment proportions and view direction; retain architecture and recognizable landmark silhouettes, with a continuous visible foreground floor and clear routes. Preserve the source's physical logic, materials, period, color relationships and major structural proportions.\n",
  "ART DIRECTION: Polished 2D game environment illustration, clear deliberate shapes, coherent source-world lighting, detailed but controlled surfaces. High detail must not modernize the era or replace the canonical architecture. Use attached publisher screenshots as authority for the scene; original project art is not supplied as an identity reference.\n",
  "OUTPUT: One opaque landscape PNG around1536x1024. The complete scene only, no UI, no lettering, no captions, no logo, no border, no game characters, no monsters, no human silhouettes, no weapons held in first person, no combat effects. Remove characters/HUD from the supplied views while keeping their environment. No decorative game screenshot frame.\n",
  "ACCEPTANCE: The floor must be visible and visually traversable, with low-clutter central staging. Keep the supplied scene identity; do not substitute another location from the same franchise. This is a visual study, not a claim that a measured one-to-one playable map or collision mesh has been reconstructed."
]
```

## HELIOS One — entrée de la centrale — Fallout

Identité : `w06-stage-helios-one`. Continuité : Fallout: New Vegas (2010), HELIOS One entrance and solar tower..

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-stage-helios-one). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/stages/helios-one-old.png](assets/bulk-wave-06/stages/helios-one-old.png) — 1855 × 848 — SHA-256 `8e709c2ab7f9a63941712766da0f92568de69864fbfd84b7e21bbd63feefe36a`.

Proposition : [assets/bulk-wave-06/stages/helios-one-candidate.png](assets/bulk-wave-06/stages/helios-one-candidate.png) — 1536 × 1024 — SHA-256 `c9e75ae4598d3368b8b0f036d931dc9f03217a2dab8cf39f99e67a874e6e51db`.

### Références et limites

- [assets/bulk-wave-06/stages/helios-one-reference-6.jpg](assets/bulk-wave-06/stages/helios-one-reference-6.jpg) : Publisher-distributed screenshot6 from Fallout: New Vegas. Exact visible environment reference; HUD, actors and weapon overlays are excluded from generated study. Geometry beyond this view remains undocumented.. SHA-256 `6e213b62890accc64212bd34243514aa091b0cbd522642cb6fea04d03aa7c90e`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/22380/ss_b898b51f69d795b804374bb6396c7c24b23545d3.1920x1080.jpg?t=1765992876.
- [assets/bulk-wave-06/stages/helios-one-reference-11.jpg](assets/bulk-wave-06/stages/helios-one-reference-11.jpg) : Publisher-distributed screenshot11 from Fallout: New Vegas. Exact visible environment reference; HUD, actors and weapon overlays are excluded from generated study. Geometry beyond this view remains undocumented.. SHA-256 `5c1010bbbe3614a16446fdbbdfa2e37c070c9942eea372a5bf000ffe31d4114d`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/22380/ss_0d8f93af52cf3b4799570ebc5a7cfe11b74c8f3d.1920x1080.jpg?t=1765992876.

### Preuves et revue

- Old source DLC/Fallout/assets/backgrounds/fallout-smash-openai.png is byte-identical to Git blob abf9bd013e8d9ea90d1166d79da1569ef7343d37 at de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67.
- New location study with explicit continuity; old scene may represent another place or camera and is retained for comparison, not declared globally invalid.
- No canonical1:1 approval, no gameplay map or collision integration.
- Scene is constrained by supplied view; off-camera topology is not established.
- EntréeNCR/sacs de sable et tour solaire sont documentés par deux vues de HELIOSOne.
- Le panorama assemble deux points de vue; position relative exacte des structures et dessin précis de l’ours du drapeau restent à contrôler. Les inscriptions sont rasterisées.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development environment study for Multiverse Breach; use a precise source scene rather than a generic universe mood.\n",
  "SUBJECT AND VERSION: HELIOS One — entrée de la centrale. Fallout: New Vegas (2010), HELIOS One entrance and solar tower.\n",
  "VISIBLE SOURCE CONTRACT: Industrial concrete entrance with dark double doors, NCR red-bear flag, two tiers of tan sandbags, a thin metal lattice tower and Mojave desert terrain; a cylindrical solar tower in the distant compound. Muted ochre dirt and pale concrete, weathered retrofuturist utilitarian architecture. No desert saloon or Red Rocket gas station.\n",
  "CAMERA: A readable wide environment view matching the supplied environment proportions and view direction; retain architecture and recognizable landmark silhouettes, with a continuous visible foreground floor and clear routes. Preserve the source's physical logic, materials, period, color relationships and major structural proportions.\n",
  "ART DIRECTION: Polished 2D game environment illustration, clear deliberate shapes, coherent source-world lighting, detailed but controlled surfaces. High detail must not modernize the era or replace the canonical architecture. Use attached publisher screenshots as authority for the scene; original project art is not supplied as an identity reference.\n",
  "OUTPUT: One opaque landscape PNG around1536x1024. The complete scene only, no UI, no lettering, no captions, no logo, no border, no game characters, no monsters, no human silhouettes, no weapons held in first person, no combat effects. Remove characters/HUD from the supplied views while keeping their environment. No decorative game screenshot frame.\n",
  "ACCEPTANCE: The floor must be visible and visually traversable, with low-clutter central staging. Keep the supplied scene identity; do not substitute another location from the same franchise. This is a visual study, not a claim that a measured one-to-one playable map or collision mesh has been reconstructed."
]
```

## Shadow Moses — quai de cargaison — Metal Gear

Identité : `w06-stage-shadow-moses-dock`. Continuité : Metal Gear Solid (1998), original low-poly graphics as preserved by Master Collection Version (2023), Cargo Dock scene..

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-stage-shadow-moses-dock). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/stages/shadow-moses-dock-old.png](assets/bulk-wave-06/stages/shadow-moses-dock-old.png) — 1855 × 848 — SHA-256 `46ca7495989c4cd2ee9d0a98b86d489d446d6da044f6363292d95156417c820e`.

Proposition : [assets/bulk-wave-06/stages/shadow-moses-dock-candidate.png](assets/bulk-wave-06/stages/shadow-moses-dock-candidate.png) — 1536 × 1024 — SHA-256 `ee28208bfe82b579d2111a37899a6a0d6a0de30fa49a0782ae3c64f57b4e39b3`.

### Références et limites

- [assets/bulk-wave-06/stages/shadow-moses-dock-reference-0.jpg](assets/bulk-wave-06/stages/shadow-moses-dock-reference-0.jpg) : Publisher-distributed screenshot0 from METAL GEAR SOLID - Master Collection Version. Exact visible environment reference; HUD, actors and weapon overlays are excluded from generated study. Geometry beyond this view remains undocumented.. SHA-256 `8e8725b4f0d81df9f5c63cce16224f6a90e5ecbdb86db8f219bd5b32c8a699ff`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2131630/ss_be3928fa7c803234dac759142887a4cb6c10ef3d.1920x1080.jpg?t=1782165092.

### Preuves et revue

- Old source public/backgrounds/metal-gear-tactics-openai.png is byte-identical to Git blob c0de06ca96b25ddf29b07a35ee4af80e344c53fc at de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67.
- New location study with explicit continuity; old scene may represent another place or camera and is retained for comparison, not declared globally invalid.
- No canonical1:1 approval, no gameplay map or collision integration.
- Scene is constrained by supplied view; off-camera topology is not established.
- Palette froide, conteneur nervuré, sol industriel et passerelles correspondent au quai originalMGS1.
- Le cadrage source est limité; l’eau et l’escalier développés horschamp ne prouvent pas le plan réel du quai. Les volumes ajoutés demandent vérificationcartographique.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development environment study for Multiverse Breach; use a precise source scene rather than a generic universe mood.\n",
  "SUBJECT AND VERSION: Shadow Moses — quai de cargaison. Metal Gear Solid (1998), original low-poly graphics as preserved by Master Collection Version (2023), Cargo Dock scene.\n",
  "VISIBLE SOURCE CONTRACT: Cold blue-grey industrial cargo dock with angular steel platforms, dark water edge, ladders and ribbed panels, containers and pale structural walls. High three-quarter tactical camera like the original MGS1, no modern remake redesign, no Metal Gear REX or soldier.\n",
  "CAMERA: A readable wide environment view matching the supplied environment proportions and view direction; retain architecture and recognizable landmark silhouettes, with a continuous visible foreground floor and clear routes. Preserve the source's physical logic, materials, period, color relationships and major structural proportions.\n",
  "ART DIRECTION: Polished 2D game environment illustration, clear deliberate shapes, coherent source-world lighting, detailed but controlled surfaces. High detail must not modernize the era or replace the canonical architecture. Use attached publisher screenshots as authority for the scene; original project art is not supplied as an identity reference.\n",
  "OUTPUT: One opaque landscape PNG around1536x1024. The complete scene only, no UI, no lettering, no captions, no logo, no border, no game characters, no monsters, no human silhouettes, no weapons held in first person, no combat effects. Remove characters/HUD from the supplied views while keeping their environment. No decorative game screenshot frame.\n",
  "ACCEPTANCE: The floor must be visible and visually traversable, with low-clutter central staging. Keep the supplied scene identity; do not substitute another location from the same franchise. This is a visual study, not a claim that a measured one-to-one playable map or collision mesh has been reconstructed."
]
```

## Aburaya — façade nocturne — Voyage de Chihiro

Identité : `w06-stage-aburaya-night`. Continuité : Le Voyage de Chihiro / Spirited Away (2001), Aburaya exterior at night; official Ghibli still11 and bridge geometry from still48..

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-stage-aburaya-night). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/stages/aburaya-night-old.webp](assets/bulk-wave-06/stages/aburaya-night-old.webp) — 1672 × 941 — SHA-256 `7af69c0bfdd5ff4f90c0ba876e1567faefae0263c708e5aaba7d5bf19f22ccdd`.

Proposition : [assets/bulk-wave-06/stages/aburaya-night-candidate.png](assets/bulk-wave-06/stages/aburaya-night-candidate.png) — 1536 × 1024 — SHA-256 `ad4b5a4bacce087b1555a44184a69394778f4080dbe5a6ebedebe2b5f38e1cae`.

### Références et limites

- [assets/bulk-wave-06/stages/aburaya-reference-11.jpg](assets/bulk-wave-06/stages/aburaya-reference-11.jpg) : Studio Ghibli official film still11. Primary authority for night-time Aburaya facade, roof massing, glowing windows and entrance.. SHA-256 `5d1a7f8148726100f96da3e5998c67598f9b1d948293b20a4ebdd4d6cacf85cb`.
  Source déclarée : https://www.ghibli.jp/gallery/chihiro011.jpg.
- [assets/bulk-wave-06/stages/aburaya-reference-48.jpg](assets/bulk-wave-06/stages/aburaya-reference-48.jpg) : Studio Ghibli official film still48. Secondary geometry authority for the red bridge/railings and lower facade; daytime colors and film characters must not be copied into night scene.. SHA-256 `06876765771906567c20ec1cbf0edc02f74182a458cab0a3d48d1d51ae3e4788`.
  Source déclarée : https://www.ghibli.jp/gallery/chihiro048.jpg.

### Preuves et revue

- Old source DLC/VoyageDeChihiro/assets/backgrounds/lore-stages/voyage-de-chihiro/rpg.webp is byte-identical to Git blob e0e19316393b1860384d13439ffc5d73f3083d8f at de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67.
- Doom E1M1 proposal was discarded BEFORE any generation because available gallery maps were not reliably identified.
- Official Studio Ghibli stills identify Aburaya itself; night lighting and bridge-geometry scopes kept separate.
- No canonical1:1 approval, no gameplay map or collision integration.
- Scene is constrained by supplied views; off-camera topology is not established.
- La façade nocturne, ses étages éclairés, toits verts et encadrements rouges reprennent le photogrammeGhibli11; le pont s’appuie sur la géométrie du photogramme48.
- Le raccord pont/façade combine deux angles et heures; ses distances ne sont pas un relevé architectural. Aucun personnage du film n’a été ajouté.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: A source-specific development environment study for Multiverse Breach.\n",
  "SUBJECT AND VERSION: Aburaya bathhouse exterior at night, Spirited Away / Le Voyage de Chihiro (2001 animated film), based on the official Studio Ghibli film still11. The second official still48 supplies bridge geometry only.\n",
  "VISIBLE SOURCE CONTRACT: The recognizable multi-tiered bathhouse mass with dark green curved tiled roofs, red timber framing, cream/plaster wall panels, rows of glowing warm yellow windows, curved entrance roof and red bridge/railing approaching its lower entrance. Preserve the actual roof proportions, asymmetric layered silhouette and facade rhythm from still11. Maintain the correct red handrail and pale inset lattice rail pattern where visible. The evening/night atmosphere is primary, not the daylight of still48.\n",
  "CAMERA: A wide exterior view with the approach bridge or entrance pavement visibly forming a continuous route in the lower foreground. Match the architectural mass and main view in the supplied night still while opening only enough foreground for a legible floor. Off-camera topology is not established.\n",
  "ART DIRECTION: Polished hand-painted2D environment faithful to the source film architecture, strong deliberate shapes and warm window glow against dark night greens. Do not redesign the bathhouse into a generic Japanese temple, Edo palace, Western hotel or futuristic Nexus building.\n",
  "OUTPUT: One opaque landscape PNG around1536x1024, scene only. No characters, no spirits, no people on the bridge, no animal figures, no logos, captions, UI, decorative frame or readable text. Remove film characters from the geometry reference rather than reproducing them.\n",
  "ACCEPTANCE: Preserve the place identity and source period, visible floor and route; no claim that a measured1:1 playable map or collision mesh has been reconstructed."
]
```

## Benevolent Bank — grand hall — Payday

Identité : `w06-stage-benevolent-bank`. Continuité : PAYDAY2, The Big Bank heist (2014), Benevolent Bank lobby..

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-stage-benevolent-bank). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/stages/benevolent-bank-old.png](assets/bulk-wave-06/stages/benevolent-bank-old.png) — 1855 × 848 — SHA-256 `be49a1412e273f17161f85e84dab128441d709bf8820e9089e718769f4c915c6`.

Proposition : [assets/bulk-wave-06/stages/benevolent-bank-candidate.png](assets/bulk-wave-06/stages/benevolent-bank-candidate.png) — 1536 × 1024 — SHA-256 `38b019d8734f95247a8f2adfdf15468904493dcc1e13108e81d50e39e00b37a8`.

### Références et limites

- [assets/bulk-wave-06/stages/benevolent-bank-reference-34.jpg](assets/bulk-wave-06/stages/benevolent-bank-reference-34.jpg) : Publisher-distributed screenshot34 from PAYDAY 2. Exact visible environment reference; HUD, actors and weapon overlays are excluded from generated study. Geometry beyond this view remains undocumented.. SHA-256 `43b34fdf065f88f190c70eb634d0974e8d91a0a86949298446745e3ad3a5ed28`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/218620/ss_122cd6b2fee86036121a9d6a944d52cda52e1ab2.1920x1080.jpg?t=1797602975.
- [assets/bulk-wave-06/stages/benevolent-bank-reference-36.jpg](assets/bulk-wave-06/stages/benevolent-bank-reference-36.jpg) : Publisher-distributed screenshot36 from PAYDAY 2. Exact visible environment reference; HUD, actors and weapon overlays are excluded from generated study. Geometry beyond this view remains undocumented.. SHA-256 `912a8d193e5d045f92fd61b996574025caa405b9319bf5f0c367926e6de6573c`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/218620/ss_3d6ea31afbf68c525af7bc082481a09fd8d3ed4d.1920x1080.jpg?t=1797602975.

### Preuves et revue

- Old source DLC/Payday/assets/backgrounds/payday-smash-openai.png is byte-identical to Git blob 22991829a0704ad4b42925a92dc42010052bbfdb at de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67.
- New location study with explicit continuity; old scene may represent another place or camera and is retained for comparison, not declared globally invalid.
- No canonical1:1 approval, no gameplay map or collision integration.
- Scene is constrained by supplied view; off-camera topology is not established.
- Verrière cintrée, colonnes, statue et galeries reprennent le grandhall deBenevolentBank.
- La caméra et la quantité de files de guichet sont adaptées pour le sol lisible; parcours, hauteur et couvertures du heist ne sont pas reconstruits.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development environment study for Multiverse Breach; use a precise source scene rather than a generic universe mood.\n",
  "SUBJECT AND VERSION: Benevolent Bank — grand hall. PAYDAY2, The Big Bank heist (2014), Benevolent Bank lobby.\n",
  "VISIBLE SOURCE CONTRACT: Monumental bank atrium, tall fluted stone columns, arched glass roof, carved gold-brown ornament, upper balustraded gallery, standing classical statue at one side, rectangular teller and queue layout, warm white stone floor. Match the Big Bank architecture in the reference, not a generic small Harvest and Trustee branch.\n",
  "CAMERA: A readable wide environment view matching the supplied environment proportions and view direction; retain architecture and recognizable landmark silhouettes, with a continuous visible foreground floor and clear routes. Preserve the source's physical logic, materials, period, color relationships and major structural proportions.\n",
  "ART DIRECTION: Polished 2D game environment illustration, clear deliberate shapes, coherent source-world lighting, detailed but controlled surfaces. High detail must not modernize the era or replace the canonical architecture. Use attached publisher screenshots as authority for the scene; original project art is not supplied as an identity reference.\n",
  "OUTPUT: One opaque landscape PNG around1536x1024. The complete scene only, no UI, no lettering, no captions, no logo, no border, no game characters, no monsters, no human silhouettes, no weapons held in first person, no combat effects. Remove characters/HUD from the supplied views while keeping their environment. No decorative game screenshot frame.\n",
  "ACCEPTANCE: The floor must be visible and visually traversable, with low-clutter central staging. Keep the supplied scene identity; do not substitute another location from the same franchise. This is a visual study, not a claim that a measured one-to-one playable map or collision mesh has been reconstructed."
]
```

## Lars Canyon — plateau de duel — Guilty Gear

Identité : `w06-stage-lars-canyon`. Continuité : GUILTY GEAR -STRIVE- (2021), Lars Canyon as represented by publisher screenshot0..

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-stage-lars-canyon). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/stages/lars-canyon-old.png](assets/bulk-wave-06/stages/lars-canyon-old.png) — 1855 × 848 — SHA-256 `10964cb49995b5780781aefd1b7e88f65252a817b94094f7938cbdddcd202fc7`.

Proposition : [assets/bulk-wave-06/stages/lars-canyon-candidate.png](assets/bulk-wave-06/stages/lars-canyon-candidate.png) — 1536 × 1024 — SHA-256 `b0755f813ca8d79b615b0061e03bdd6397fdd2535dbf162ba855f9151bc9995b`.

### Références et limites

- [assets/bulk-wave-06/stages/lars-canyon-reference-0.jpg](assets/bulk-wave-06/stages/lars-canyon-reference-0.jpg) : Publisher-distributed screenshot0 from GUILTY GEAR -STRIVE-. Exact visible environment reference; HUD, actors and weapon overlays are excluded from generated study. Geometry beyond this view remains undocumented.. SHA-256 `3d62fc7b7ab0acfdef5d5c05a7bb20874ba88b7f14f5ec671164c4333cd77d4a`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1384160/ss_0f29aebacb81b972782382dbf4c0079f0d37b330.1920x1080.jpg?t=1796974484.

### Preuves et revue

- Old source DLC/GuiltyGear/assets/backgrounds/guilty-gear-smash-openai.png is byte-identical to Git blob 846c87474afdb11027bd17aaca64822cc18486ba at de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67.
- New location study with explicit continuity; old scene may represent another place or camera and is retained for comparison, not declared globally invalid.
- No canonical1:1 approval, no gameplay map or collision integration.
- Scene is constrained by supplied view; off-camera topology is not established.
- Canyon, squelette monumental, engrenages et palette chaude reprennent le décorLarsCanyon deStrive.
- Le cadrage du plateau est réorganisé pour dégager le centre; les distances des plans et détails des roues ne sont pas certifiés1:1.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development environment study for Multiverse Breach; use a precise source scene rather than a generic universe mood.\n",
  "SUBJECT AND VERSION: Lars Canyon — plateau de duel. GUILTY GEAR -STRIVE- (2021), Lars Canyon as represented by publisher screenshot0.\n",
  "VISIBLE SOURCE CONTRACT: Broad dusty stone fighting ledge above a layered red-orange canyon under cyan sky; colossal curved skeletal/ruin forms and rough rock arches frame the background. Match the supplied Strive stage scenery and strong painterly cel-shaded materials, empty center without combat effects.\n",
  "CAMERA: A readable wide environment view matching the supplied environment proportions and view direction; retain architecture and recognizable landmark silhouettes, with a continuous visible foreground floor and clear routes. Preserve the source's physical logic, materials, period, color relationships and major structural proportions.\n",
  "ART DIRECTION: Polished 2D game environment illustration, clear deliberate shapes, coherent source-world lighting, detailed but controlled surfaces. High detail must not modernize the era or replace the canonical architecture. Use attached publisher screenshots as authority for the scene; original project art is not supplied as an identity reference.\n",
  "OUTPUT: One opaque landscape PNG around1536x1024. The complete scene only, no UI, no lettering, no captions, no logo, no border, no game characters, no monsters, no human silhouettes, no weapons held in first person, no combat effects. Remove characters/HUD from the supplied views while keeping their environment. No decorative game screenshot frame.\n",
  "ACCEPTANCE: The floor must be visible and visually traversable, with low-clutter central staging. Keep the supplied scene identity; do not substitute another location from the same franchise. This is a visual study, not a claim that a measured one-to-one playable map or collision mesh has been reconstructed."
]
```

## Kagutsuchi — terrasse de l’horloge — BlazBlue

Identité : `w06-stage-clock-terrace`. Continuité : BlazBlue: Calamity Trigger (2008/2009), outdoor clock terrace in publisher screenshots4/6/13. Official stage-name attribution still requires confirmation..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-stage-clock-terrace). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/stages/clock-terrace-old.png](assets/bulk-wave-06/stages/clock-terrace-old.png) — 1672 × 941 — SHA-256 `485379353931215db8f18fa429873e65f446545433902bc67af9ec2e3a9f1297`.

Proposition : [assets/bulk-wave-06/stages/clock-terrace-candidate.png](assets/bulk-wave-06/stages/clock-terrace-candidate.png) — 1536 × 1024 — SHA-256 `7722aea4e67bebff17089fb7a47505a4efa017ec365e58cc04a6e8fcd5392ea6`.

### Références et limites

- [assets/bulk-wave-06/stages/clock-terrace-reference-4.jpg](assets/bulk-wave-06/stages/clock-terrace-reference-4.jpg) : Publisher-distributed screenshot4 from BlazBlue: Calamity Trigger. Exact visible environment reference; HUD, actors and weapon overlays are excluded from generated study. Geometry beyond this view remains undocumented.. SHA-256 `8d954626b10f2ba9ed3b2dff767b7f0ff6d0e449f5f49d72516976fbea9a4309`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/263300/ss_1d75a2c99ea2dcac2128f92bef5b9564eef8bd65.1920x1080.jpg?t=1780299509.
- [assets/bulk-wave-06/stages/clock-terrace-reference-6.jpg](assets/bulk-wave-06/stages/clock-terrace-reference-6.jpg) : Publisher-distributed screenshot6 from BlazBlue: Calamity Trigger. Exact visible environment reference; HUD, actors and weapon overlays are excluded from generated study. Geometry beyond this view remains undocumented.. SHA-256 `310cb064e9a8bf65c3fac6711219b31e8cc6a370cb6008d7680428e934492271`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/263300/ss_5dd1faa8289aac5e04376a120c6d7e68bd199889.1920x1080.jpg?t=1780299509.
- [assets/bulk-wave-06/stages/clock-terrace-reference-13.jpg](assets/bulk-wave-06/stages/clock-terrace-reference-13.jpg) : Publisher-distributed screenshot13 from BlazBlue: Calamity Trigger. Exact visible environment reference; HUD, actors and weapon overlays are excluded from generated study. Geometry beyond this view remains undocumented.. SHA-256 `30326ea71d1e29347b2fd120572334bd5d2df8c31b752a7d556f7f7155573181`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/263300/ss_6f1dcf1f0d66ff8535ea8b6cdcae05f9199772e5.1920x1080.jpg?t=1780299509.

### Preuves et revue

- Old source DLC/BlazBlue/assets/backgrounds/blazblue-rpg-openai.png is byte-identical to Git blob 672bbfde9f0896bba93aee1e9d3b617dedfdad38 at de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67.
- New location study with explicit continuity; old scene may represent another place or camera and is retained for comparison, not declared globally invalid.
- No canonical1:1 approval, no gameplay map or collision integration.
- Scene is constrained by supplied view; off-camera topology is not established.
- Horloge mécanique, lampes, garde-corps et dirigeable sont documentés par trois vues du même décorCalamityTrigger.
- Le nom officiel du stage reste à confirmer; ne pas adopter silencieusement les hypothèsesAltar/OrientTown. Détails de ferronnerie et éclairage sont interprétés.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development environment study for Multiverse Breach; use a precise source scene rather than a generic universe mood.\n",
  "SUBJECT AND VERSION: Kagutsuchi — terrasse de l’horloge. BlazBlue: Calamity Trigger (2008/2009), outdoor clock terrace in publisher screenshots4/6/13. Official stage-name attribution still requires confirmation.\n",
  "VISIBLE SOURCE CONTRACT: Dark iron-gold astronomical clock and concentric gear-ring structure behind a narrow stone terrace, curling iron railings, luminous hanging globe lamps, a large pale streamlined airship docked behind the terrace at the left, a winged stone figure on a pedestal and blue-clouded sky; circular metal floor grates and mechanical arches. Exact supplied terrace view; no invented unrelated oriental street or generic cathedral interior.\n",
  "CAMERA: A readable wide environment view matching the supplied environment proportions and view direction; retain architecture and recognizable landmark silhouettes, with a continuous visible foreground floor and clear routes. Preserve the source's physical logic, materials, period, color relationships and major structural proportions.\n",
  "ART DIRECTION: Polished 2D game environment illustration, clear deliberate shapes, coherent source-world lighting, detailed but controlled surfaces. High detail must not modernize the era or replace the canonical architecture. Use attached publisher screenshots as authority for the scene; original project art is not supplied as an identity reference.\n",
  "OUTPUT: One opaque landscape PNG around1536x1024. The complete scene only, no UI, no lettering, no captions, no logo, no border, no game characters, no monsters, no human silhouettes, no weapons held in first person, no combat effects. Remove characters/HUD from the supplied views while keeping their environment. No decorative game screenshot frame.\n",
  "ACCEPTANCE: The floor must be visible and visually traversable, with low-clutter central staging. Keep the supplied scene identity; do not substitute another location from the same franchise. This is a visual study, not a claim that a measured one-to-one playable map or collision mesh has been reconstructed."
]
```

## Grande Guerre — diorama de tranchées — Toy Soldiers

Identité : `w06-stage-wwi-trench-diorama`. Continuité : Toy Soldiers (2010/PC2012), original WWI toy-box battlefield; references from original app98300, not the Cold War sequel..

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-stage-wwi-trench-diorama). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/stages/wwi-trench-diorama-old.webp](assets/bulk-wave-06/stages/wwi-trench-diorama-old.webp) — 1672 × 941 — SHA-256 `7fb4a52e41af4bd6f9d197dfce62e6ccc9da7fa099f42dabf5938cab54f4646d`.

Proposition : [assets/bulk-wave-06/stages/wwi-trench-diorama-candidate.png](assets/bulk-wave-06/stages/wwi-trench-diorama-candidate.png) — 1536 × 1024 — SHA-256 `d942ae91ffd607cb6f1bd4983d6c0303e85d86976f6e9f3bfd3e334087d1c5d6`.

### Références et limites

- [assets/bulk-wave-06/stages/wwi-trench-diorama-reference-0.jpg](assets/bulk-wave-06/stages/wwi-trench-diorama-reference-0.jpg) : Original Toy Soldiers WWI battlefield in publisher screenshot0, not the Cold War sequel or mixed collection gallery. Exact visible miniature case and terrain reference only.. SHA-256 `b0def75132d9643cb7a29cd8254d2c213e0413116d7fd03ac8e85100a11dab41`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/98300/ss_13dccfa19391992dc565599d5a888002ed4ab1c3.1920x1080.jpg?t=1665724957.
- [assets/bulk-wave-06/stages/wwi-trench-diorama-reference-4.jpg](assets/bulk-wave-06/stages/wwi-trench-diorama-reference-4.jpg) : Original Toy Soldiers WWI battlefield in publisher screenshot4, not the Cold War sequel or mixed collection gallery. Exact visible miniature case and terrain reference only.. SHA-256 `38e78fefe69fb97f08b482f874fbd91162109252344e0aa248fc7ac1299f302b`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/98300/ss_3f2572180014237594407723354cf67b6bd6b395.1920x1080.jpg?t=1665724957.

### Preuves et revue

- Old source DLC/ToySoldiers/assets/backgrounds/lore-stages/toy-soldiers/rpg.webp is byte-identical to Git blob 46d6e40402d053366a22d1e9932f0142468372cd at de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67.
- New location study with explicit continuity; old scene may represent another place or camera and is retained for comparison, not declared globally invalid.
- No canonical1:1 approval, no gameplay map or collision integration.
- Scene is constrained by supplied view; off-camera topology is not established.
- Le coffret rouge articulé, la table et le réseau de tranchées reprennent les images deToySoldiersoriginal98300. Les référencesColdWar ont été écartées.
- Les emplacements de canons et routes du plateau mêlent une vue d’ensemble et une vue de terrain; ce n’est pas une carte mesurée. Les soldats peints sur le couvercle sont un élément du décor, pas des sprites jouables.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development environment study for Multiverse Breach; use a precise source scene rather than a generic universe mood.\n",
  "SUBJECT AND VERSION: Grande Guerre — diorama de tranchées. Toy Soldiers (2010/PC2012), original WWI toy-box battlefield; references from original app98300, not the Cold War sequel.\n",
  "VISIBLE SOURCE CONTRACT: Original miniature WWI battlefield in a rectangular red-painted tin toy case on a child’s room wooden table, with a large hinged illustrated lid, textured dirt trenches, sandbag emplacements, model trees, small wooden bridges and paths. Giant room objects beyond the raised red tin board edge establish toy scale; no modern Cold War helicopters or 1980s missiles.\n",
  "CAMERA: A readable wide environment view matching the supplied environment proportions and view direction; retain architecture and recognizable landmark silhouettes, with a continuous visible foreground floor and clear routes. Preserve the source's physical logic, materials, period, color relationships and major structural proportions.\n",
  "ART DIRECTION: Polished 2D game environment illustration, clear deliberate shapes, coherent source-world lighting, detailed but controlled surfaces. High detail must not modernize the era or replace the canonical architecture. Use attached publisher screenshots as authority for the scene; original project art is not supplied as an identity reference.\n",
  "OUTPUT: One opaque landscape PNG around1536x1024. The complete scene only, no UI, no lettering, no captions, no logo, no border, no game characters, no monsters, no human silhouettes, no weapons held in first person, no combat effects. Remove characters/HUD from the supplied views while keeping their environment. No decorative game screenshot frame.\n",
  "ACCEPTANCE: The floor must be visible and visually traversable, with low-clutter central staging. Keep the supplied scene identity; do not substitute another location from the same franchise. This is a visual study, not a claim that a measured one-to-one playable map or collision mesh has been reconstructed."
]
```

## Niveau3 — Terror in the Aisles — Zombies Ate My Neighbors

Identité : `w06-stage-terror-aisles`. Continuité : Zombies Ate My Neighbors (1993), supermarket stage Terror in the Aisles; original game screenshot5 in the 2021 collection, not Ghoul Patrol screenshots8–15..

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-stage-terror-aisles). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/stages/terror-aisles-old.webp](assets/bulk-wave-06/stages/terror-aisles-old.webp) — 1672 × 941 — SHA-256 `639da277eeb8b56aa403aea157added116dbd5010867214be42cec8ff7c57cd5`.

Proposition : [assets/bulk-wave-06/stages/terror-aisles-candidate.png](assets/bulk-wave-06/stages/terror-aisles-candidate.png) — 1536 × 1024 — SHA-256 `4fb4a72cfc8d17f9a234d226c971adab0836464c6e75b78e9f96c06616179b2e`.

### Références et limites

- [assets/bulk-wave-06/stages/terror-aisles-reference-5.jpg](assets/bulk-wave-06/stages/terror-aisles-reference-5.jpg) : Publisher-distributed screenshot5 from Zombies Ate My Neighbors and Ghoul Patrol. Exact visible environment reference; HUD, actors and weapon overlays are excluded from generated study. Geometry beyond this view remains undocumented.. SHA-256 `c030d29e1bc0f6a75e78347b84b34af0958273b6ee4ec28f7f1cf99a7c81a43c`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1137970/ss_450ff73e191f2f5ddcc79a5d2715693f120b0040.1920x1080.jpg?t=1724886035.

### Preuves et revue

- Old source DLC/ZombiesAteMyNeighbors/assets/backgrounds/lore-stages/zombies-ate-my-neighbors/rpg.webp is byte-identical to Git blob 903820a0d9a8eaef64b0fb30b22c1443e75ee5d2 at de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67.
- New location study with explicit continuity; old scene may represent another place or camera and is retained for comparison, not declared globally invalid.
- No canonical1:1 approval, no gameplay map or collision integration.
- Scene is constrained by supplied view; off-camera topology is not established.
- Rayonnages, distributeurs, carrelage et caisses reprennent le supermarché du jeuZombiesAteMyNeighbors; cadre de collection, HUD et personnages retirés.
- Le rendu reste une vue du segment visible, pas le niveau3 complet ni un tileset à raccords testé. Les emballages ont des détails interprétés.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development environment study for Multiverse Breach; use a precise source scene rather than a generic universe mood.\n",
  "SUBJECT AND VERSION: Niveau3 — Terror in the Aisles. Zombies Ate My Neighbors (1993), supermarket stage Terror in the Aisles; original game screenshot5 in the 2021 collection, not Ghoul Patrol screenshots8–15.\n",
  "VISIBLE SOURCE CONTRACT: Top-down suburban supermarket with tall parallel grocery shelving, grey square tiled aisles, pale mint checkout counters at the lower end, refrigerated wall on the right and colored packages on shelf edges. Faithful source layout vocabulary with empty traversable lanes; no backyard pool or Ghoul Patrol castle.\n",
  "CAMERA: A readable wide environment view matching the supplied environment proportions and view direction; retain architecture and recognizable landmark silhouettes, with a continuous visible foreground floor and clear routes. Preserve the source's physical logic, materials, period, color relationships and major structural proportions.\n",
  "ART DIRECTION: Polished 2D game environment illustration, clear deliberate shapes, coherent source-world lighting, detailed but controlled surfaces. High detail must not modernize the era or replace the canonical architecture. Use attached publisher screenshots as authority for the scene; original project art is not supplied as an identity reference.\n",
  "OUTPUT: One opaque landscape PNG around1536x1024. The complete scene only, no UI, no lettering, no captions, no logo, no border, no game characters, no monsters, no human silhouettes, no weapons held in first person, no combat effects. Remove characters/HUD from the supplied views while keeping their environment. No decorative game screenshot frame.\n",
  "ACCEPTANCE: The floor must be visible and visually traversable, with low-clutter central staging. Keep the supplied scene identity; do not substitute another location from the same franchise. This is a visual study, not a claim that a measured one-to-one playable map or collision mesh has been reconstructed."
]
```

## Tomba! — ponton du lac — Tomba

Identité : `w06-stage-lake-pier`. Continuité : Tomba! (1997) original game visuals preserved in Tomba! Special Edition (2024), flooded forest pier in publisher screenshot1; exact map-name attribution requires confirmation..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-stage-lake-pier). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/stages/forest-bridge-old.png](assets/bulk-wave-06/stages/forest-bridge-old.png) — 1672 × 941 — SHA-256 `96299f83f2120ca57571a62edfaa5f967dfdc80ca3d7562596fe8df5b3f4f4a5`.

Proposition : [assets/bulk-wave-06/stages/lake-pier-candidate.png](assets/bulk-wave-06/stages/lake-pier-candidate.png) — 1536 × 1024 — SHA-256 `87b9461f9aec1c07423e9015005f2c3fd6b360994314b77b281b0fa476ff4448`.

### Références et limites

- [assets/bulk-wave-06/stages/forest-bridge-reference-1.jpg](assets/bulk-wave-06/stages/forest-bridge-reference-1.jpg) : Publisher-distributed screenshot1 from Tomba! Special Edition. Exact visible environment reference; HUD, actors and weapon overlays are excluded from generated study. Geometry beyond this view remains undocumented.. SHA-256 `6344592482354b8ab3a972dbac9ab709428119d60f14a2b93932a668205df75d`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2851150/ss_9407766a3078dd7a2fcd91b2020ce06c49ed066f.1920x1080.jpg?t=1797446961.

### Preuves et revue

- Old source DLC/Tomba/assets/backgrounds/featured/tomba-rpg-openai.png is byte-identical to Git blob fdaa61e8c01479260d93c1d6c7209bcbb759f49d at de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67.
- New location study with explicit continuity; old scene may represent another place or camera and is retained for comparison, not declared globally invalid.
- No canonical1:1 approval, no gameplay map or collision integration.
- Scene is constrained by supplied view; off-camera topology is not established.
- Le ponton et l’eau calme entre les arbres suivent la vraie vueTomba; l’eau n’a pas été remplacée par une clairière sèche.
- Le nom exact de la zone et le statut cinématique/jouable de cette vue restent à confirmer. Surface praticable limitée au ponton; ne pas annoncer une arèneRPG complète.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development environment study for Multiverse Breach; use a precise source scene rather than a generic universe mood.\n",
  "SUBJECT AND VERSION: Tomba! — ponton du lac. Tomba! (1997) original game visuals preserved in Tomba! Special Edition (2024), flooded forest pier in publisher screenshot1; exact local map-name attribution requires confirmation.\n",
  "VISIBLE SOURCE CONTRACT: A wooden plank pier surrounded by calm pale-blue water reflecting the trunks of tall broad-leaved trees in a flooded forest; stout round wooden posts, strong slanting sunbeams through high green foliage, mossy trunks and layered leaves. The water surface is a key landmark: no dry forest floor replacing it. Match the specific forest-bridge scene, original colorful cartoon proportions, with no modern stone castle or unrelated mushroom platforms.\n",
  "CAMERA: A readable wide environment view matching the supplied environment proportions and view direction; retain architecture and recognizable landmark silhouettes, with a continuous visible foreground floor and clear routes. Preserve the source's physical logic, materials, period, color relationships and major structural proportions.\n",
  "ART DIRECTION: Polished 2D game environment illustration, clear deliberate shapes, coherent source-world lighting, detailed but controlled surfaces. High detail must not modernize the era or replace the canonical architecture. Use attached publisher screenshots as authority for the scene; original project art is not supplied as an identity reference.\n",
  "OUTPUT: One opaque landscape PNG around1536x1024. The complete scene only, no UI, no lettering, no captions, no logo, no border, no game characters, no monsters, no human silhouettes, no weapons held in first person, no combat effects. Remove characters/HUD from the supplied views while keeping their environment. No decorative game screenshot frame.\n",
  "ACCEPTANCE: The floor must be visible and visually traversable, with low-clutter central staging. Keep the supplied scene identity; do not substitute another location from the same franchise. This is a visual study, not a claim that a measured one-to-one playable map or collision mesh has been reconstructed."
]
```

## Gold Saucer — accueil — Final Fantasy VII

Identité : `w06-stage-gold-saucer-welcome`. Continuité : Final FantasyVII (1997), original prerendered Gold Saucer entrance/welcome area, PC release screenshot3; not an interior arcade floor..

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-stage-gold-saucer-welcome). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/stages/wonder-square-old.webp](assets/bulk-wave-06/stages/wonder-square-old.webp) — 1672 × 941 — SHA-256 `8026bb67ef3c91c91ff675c86a64876636b635493947d370fdad252a6c552a20`.

Proposition : [assets/bulk-wave-06/stages/gold-saucer-welcome-candidate.png](assets/bulk-wave-06/stages/gold-saucer-welcome-candidate.png) — 1536 × 1024 — SHA-256 `6aed69137293a94e58d9579312bdf62d424dab5988bf3ea5531307a33b15bbd8`.

### Références et limites

- [assets/bulk-wave-06/stages/wonder-square-reference-3.jpg](assets/bulk-wave-06/stages/wonder-square-reference-3.jpg) : Publisher-distributed screenshot3 from FINAL FANTASY VII. Exact visible environment reference; HUD, actors and weapon overlays are excluded from generated study. Geometry beyond this view remains undocumented.. SHA-256 `02436fcfcbcaad519b447bc1f059a541a658feadfc872394dcbfda4bde6a6430`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/39140/ss_66be6e5bf8944148fe2e1fe7aa5d4c41e6e0f9e0.1920x1080.jpg?t=1796384130.

### Preuves et revue

- Old source DLC/FinalFantasyVII/assets/backgrounds/lore-stages/final-fantasy-vii/rpg.webp is byte-identical to Git blob 73fb9468d270d2f8c02c22d91d53678df29ea8f1 at de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67.
- New location study with explicit continuity; old scene may represent another place or camera and is retained for comparison, not declared globally invalid.
- No canonical1:1 approval, no gameplay map or collision integration.
- Scene is constrained by supplied view; off-camera topology is not established.
- La caisseWELCOME, la grande tête rose et le chemin coloré reprennent la zone d’accueilGoldSaucer, et non le réacteurMako.
- Le modèle a conservé le lettrage et certains ornements malgré exclusion textuelle; ils restent rasterisés et à vérifier. Le contour précis des escaliers et accès n’est pas certifié.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development environment study for Multiverse Breach; use a precise source scene rather than a generic universe mood.\n",
  "SUBJECT AND VERSION: Gold Saucer — accueil. Final FantasyVII (1997), original prerendered Gold Saucer entrance/welcome area, PC release screenshot3.\n",
  "VISIBLE SOURCE CONTRACT: Colorful amusement-park welcome approach with sculptural orange-pink canopy, giant rounded decorative forms, saturated patterned floor, playful oversized game kiosks and wooden stair and covered dark entry behind the giant face-shaped canopy. Match the Gold Saucer main welcome-area reference; no Mako reactor, Seventh Heaven bar or Remake tower.\n",
  "CAMERA: A readable wide environment view matching the supplied environment proportions and view direction; retain architecture and recognizable landmark silhouettes, with a continuous visible foreground floor and clear routes. Preserve the source's physical logic, materials, period, color relationships and major structural proportions.\n",
  "ART DIRECTION: Polished 2D game environment illustration, clear deliberate shapes, coherent source-world lighting, detailed but controlled surfaces. High detail must not modernize the era or replace the canonical architecture. Use attached publisher screenshots as authority for the scene; original project art is not supplied as an identity reference.\n",
  "OUTPUT: One opaque landscape PNG around1536x1024. The complete scene only, no UI, no lettering, no captions, no logo, no border, no game characters, no monsters, no human silhouettes, no weapons held in first person, no combat effects. Remove characters/HUD from the supplied views while keeping their environment. No decorative game screenshot frame.\n",
  "ACCEPTANCE: The floor must be visible and visually traversable, with low-clutter central staging. Keep the supplied scene identity; do not substitute another location from the same franchise. This is a visual study, not a claim that a measured one-to-one playable map or collision mesh has been reconstructed."
]
```

## Installation04 — vallée du faisceau — Halo

Identité : `w06-stage-installation04-valley`. Continuité : Halo: Combat Evolved (2001), classic graphics in The Master Chief Collection, level Halo valley shown in publisher screenshot14..

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-stage-installation04-valley). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/stages/installation04-valley-old.png](assets/bulk-wave-06/stages/installation04-valley-old.png) — 1855 × 848 — SHA-256 `81d7cba90976fbca69ea78d383fb37b29f4f26156a8859c00b0e3593c35633d9`.

Proposition : [assets/bulk-wave-06/stages/installation04-valley-candidate.png](assets/bulk-wave-06/stages/installation04-valley-candidate.png) — 1536 × 1024 — SHA-256 `ac73c01a3a6f8d95a7a35990e163bc253b575805c9334c6335e39860d9c90bd3`.

### Références et limites

- [assets/bulk-wave-06/stages/installation04-valley-reference-14.jpg](assets/bulk-wave-06/stages/installation04-valley-reference-14.jpg) : Publisher-distributed screenshot14 from Halo: The Master Chief Collection. Exact visible environment reference; HUD, actors and weapon overlays are excluded from generated study. Geometry beyond this view remains undocumented.. SHA-256 `8d802777d92a9d0680a7e8f6ae03ca796dd1490d19e8fd460c715f2b6014b67b`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/976730/ss_030f1a6464b746bee4ef97893e04d4360bbd4f21.1920x1080.jpg?t=1791569963.

### Preuves et revue

- Old source public/backgrounds/halo-tactics-openai.png is byte-identical to Git blob 911c9f5ad9cd03c425587b862310f4a5dc30bb83 at de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67.
- New location study with explicit continuity; old scene may represent another place or camera and is retained for comparison, not declared globally invalid.
- No canonical1:1 approval, no gameplay map or collision integration.
- Scene is constrained by supplied view; off-camera topology is not established.
- Le petit émetteur sur la crête, le faisceau et l’anneau dans le ciel sont distincts et fidèles aux rôles des formes de la sourceHaloCE.
- La silhouette de l’anneau, les falaises et le sol sont une interprétation illustrée de la vue; ni maillage de la vallée ni distances de parcours établis.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development environment study for Multiverse Breach; use a precise source scene rather than a generic universe mood.\n",
  "SUBJECT AND VERSION: Installation04 — vallée du faisceau. Halo: Combat Evolved (2001), classic graphics in The Master Chief Collection, level Halo valley shown in publisher screenshot14.\n",
  "VISIBLE SOURCE CONTRACT: Deep green pine-lined rocky valley, purple-grey faceted rock cliffs, a compact angular grey Forerunner emitter on the left ridge emitting a thin cyan vertical energy beam; the immense pale Halo ring band rises into the dusky violet sky behind the valley center and is NOT a giant ground-level tower. Preserve HaloCE classic angular architectural vocabulary and natural scale; no Covenant purple room, no soldiers, no vehicles or weapons.\n",
  "CAMERA: A readable wide environment view matching the supplied environment proportions and view direction; retain architecture and recognizable landmark silhouettes, with a continuous visible foreground floor and clear routes. Preserve the source's physical logic, materials, period, color relationships and major structural proportions.\n",
  "ART DIRECTION: Polished 2D game environment illustration, clear deliberate shapes, coherent source-world lighting, detailed but controlled surfaces. High detail must not modernize the era or replace the canonical architecture. Use attached publisher screenshots as authority for the scene; original project art is not supplied as an identity reference.\n",
  "OUTPUT: One opaque landscape PNG around1536x1024. The complete scene only, no UI, no lettering, no captions, no logo, no border, no game characters, no monsters, no human silhouettes, no weapons held in first person, no combat effects. Remove characters/HUD from the supplied views while keeping their environment. No decorative game screenshot frame.\n",
  "ACCEPTANCE: The floor must be visible and visually traversable, with low-clutter central staging. Keep the supplied scene identity; do not substitute another location from the same franchise. This is a visual study, not a claim that a measured one-to-one playable map or collision mesh has been reconstructed."
]
```

## Aperture — chambre04 — Portal

Identité : `w06-stage-test-chamber04`. Continuité : Portal (2007), numbered chamber04: native publisher screenshot1 visibly reads04/19; visual study, puzzle topology not certified..

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-stage-test-chamber04). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/stages/test-chamber01-old.png](assets/bulk-wave-06/stages/test-chamber01-old.png) — 1659 × 948 — SHA-256 `78d3ca01768ded25914a540d6ceaf9a6603deff24b943b7736cedea31f77d6ab`.

Proposition : [assets/bulk-wave-06/stages/test-chamber04-candidate.png](assets/bulk-wave-06/stages/test-chamber04-candidate.png) — 1536 × 1024 — SHA-256 `343fba192792c6d9ad42576f8d109607c21bd3f7168bb200d8c147a2b5cac058`.

### Références et limites

- [assets/bulk-wave-06/stages/test-chamber01-reference-1.jpg](assets/bulk-wave-06/stages/test-chamber01-reference-1.jpg) : Publisher-distributed screenshot1 from Portal. Exact visible environment reference; HUD, actors and weapon overlays are excluded from generated study. Geometry beyond this view remains undocumented.. SHA-256 `d7472bb15220c9ae96a07434e651af77aa3df529d3cfad53eeacec6336d57f8a`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/400/0000002583.1920x1080.jpg?t=1745368554.

### Preuves et revue

- Old source DLC/Portal/assets/backgrounds/portal-rpg-openai.png is byte-identical to Git blob ca826e433e5ea5e9692c99fc4283869b11446df1 at de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67.
- New location study with explicit continuity; old scene may represent another place or camera and is retained for comparison, not declared globally invalid.
- No canonical1:1 approval, no gameplay map or collision integration.
- Scene is constrained by supplied view; off-camera topology is not established.
- Native source placard reads04/19; initial thumbnail-only01 transcription corrected before any generation.
- La pancarte native lit04/19: cette chambre est nommée04. Bouton rouge, cloison vitrée et porte ronde sont préservés, arme retirée.
- Les pictogrammes et inscriptions sont rasterisés. Le puzzle, les portails, la caméra d’observation et les collisions ne sont pas fonctionnels dans cette étude.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development environment study for Multiverse Breach; use a precise source scene rather than a generic universe mood.\n",
  "SUBJECT AND VERSION: Aperture — chambre04. Portal (2007), numbered chamber04 in original publisher screenshot1; visual study, puzzle topology not certified.\n",
  "VISIBLE SOURCE CONTRACT: Original sterile grey concrete and small square-panel test chamber corridor, high observation glass, sunken red floor button near the far landing, circular white-grey exit door and square ceiling lights. Match the visible numbered04/19 room in the reference; no Portal2 collapsed ruins, co-op robots, Wheatley or characters.\n",
  "CAMERA: A readable wide environment view matching the supplied environment proportions and view direction; retain architecture and recognizable landmark silhouettes, with a continuous visible foreground floor and clear routes. Preserve the source's physical logic, materials, period, color relationships and major structural proportions.\n",
  "ART DIRECTION: Polished 2D game environment illustration, clear deliberate shapes, coherent source-world lighting, detailed but controlled surfaces. High detail must not modernize the era or replace the canonical architecture. Use attached publisher screenshots as authority for the scene; original project art is not supplied as an identity reference.\n",
  "OUTPUT: One opaque landscape PNG around1536x1024. The complete scene only, no UI, no lettering, no captions, no logo, no border, no game characters, no monsters, no human silhouettes, no weapons held in first person, no combat effects. Remove characters/HUD from the supplied views while keeping their environment. No decorative game screenshot frame.\n",
  "ACCEPTANCE: The floor must be visible and visually traversable, with low-clutter central staging. Keep the supplied scene identity; do not substitute another location from the same franchise. This is a visual study, not a claim that a measured one-to-one playable map or collision mesh has been reconstructed."
]
```

## Sera — cour au bassin — Gears of War

Identité : `w06-stage-sera-fountain-court`. Continuité : Gears of War: Reloaded (2025), stone courtyard in publisher screenshot9. Official local map-name attribution still pending..

Classement : `reference-needed`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-stage-sera-fountain-court). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/stages/sera-fountain-court-old.png](assets/bulk-wave-06/stages/sera-fountain-court-old.png) — 1855 × 848 — SHA-256 `eb278b4a3fd3c46fb432d04b80952cecd44c2112ba65767bf751c56aa26277d3`.

Proposition : [assets/bulk-wave-06/stages/sera-fountain-court-candidate.png](assets/bulk-wave-06/stages/sera-fountain-court-candidate.png) — 1536 × 1024 — SHA-256 `9c94c88084f50c6e544877050568b724c7155864bc4b9251c746b425ebda86e8`.

### Références et limites

- [assets/bulk-wave-06/stages/sera-fountain-court-reference-9.jpg](assets/bulk-wave-06/stages/sera-fountain-court-reference-9.jpg) : Publisher-distributed screenshot9 from Gears of War: Reloaded. Exact visible environment reference; HUD, actors and weapon overlays are excluded from generated study. Geometry beyond this view remains undocumented.. SHA-256 `8e0437692084466ac0fde0666154fcb10ebfffeb7bc729aa42694bb111825cf8`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2523720/adaa063caaa400e2fe214761daff3edfc746b958/ss_adaa063caaa400e2fe214761daff3edfc746b958.1920x1080.jpg?t=1757024702.

### Preuves et revue

- Old source DLC/GearsOfWar/assets/backgrounds/gears-of-war-rpg-openai.png is byte-identical to Git blob 89943634f8a31cac6d532ba474f84b323f271413 at de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67.
- New location study with explicit continuity; old scene may represent another place or camera and is retained for comparison, not declared globally invalid.
- No canonical1:1 approval, no gameplay map or collision integration.
- Scene is constrained by supplied view; off-camera topology is not established.
- Les deux escaliers symétriques, trois niches et bassin sont repris du vrai cadreReloaded2025.
- Le nom local officiel n’est pas établi; ne pas attribuer automatiquement la cour au domaineFenix. Le parcours de combat et les détails du mémorial restent à comparer.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development environment study for Multiverse Breach; use a precise source scene rather than a generic universe mood.\n",
  "SUBJECT AND VERSION: Sera — cour au bassin. Gears of War: Reloaded (2025), stone courtyard in publisher screenshot9. Official local map-name attribution still pending.\n",
  "VISIBLE SOURCE CONTRACT: Overgrown monumental stone courtyard with rectangular reflecting basin in the foreground, two broad symmetrical flights of steps flanking a central stone niche with a gear-like memorial, three small pedimented funerary niches against a larger classical facade, pale weathered stone pillars and worn urn plinths, muted yellow autumn trees and overcast grey-green sky beyond. Match the exact supplied courtyard composition, not a generic ruined city street.\n",
  "CAMERA: A readable wide environment view matching the supplied environment proportions and view direction; retain architecture and recognizable landmark silhouettes, with a continuous visible foreground floor and clear routes. Preserve the source's physical logic, materials, period, color relationships and major structural proportions.\n",
  "ART DIRECTION: Polished 2D game environment illustration, clear deliberate shapes, coherent source-world lighting, detailed but controlled surfaces. High detail must not modernize the era or replace the canonical architecture. Use attached publisher screenshots as authority for the scene; original project art is not supplied as an identity reference.\n",
  "OUTPUT: One opaque landscape PNG around1536x1024. The complete scene only, no UI, no lettering, no captions, no logo, no border, no game characters, no monsters, no human silhouettes, no weapons held in first person, no combat effects. Remove characters/HUD from the supplied views while keeping their environment. No decorative game screenshot frame.\n",
  "ACCEPTANCE: The floor must be visible and visually traversable, with low-clutter central staging. Keep the supplied scene identity; do not substitute another location from the same franchise. This is a visual study, not a claim that a measured one-to-one playable map or collision mesh has been reconstructed."
]
```

## Toluca Lake — parking du belvédère — Silent Hill

Identité : `w06-stage-toluca-observation`. Continuité : Silent Hill2 remake (2024), opening observation-deck parking lot in publisher screenshot1; not Silent Hill1999 or the original2001 rendering..

Classement : `reviewed-mismatch`. Génération : `generated`.

[Comparaison](bulk-review.html?item=w06-stage-toluca-observation). Fidélité canonique approuvée : non. Intégration : non.

Ancien : [assets/bulk-wave-06/stages/toluca-observation-old.png](assets/bulk-wave-06/stages/toluca-observation-old.png) — 1694 × 928 — SHA-256 `61aa38d284109caa406fb2ce34f7fd436d12dde32294f77ab0400c47accb3b23`.

Proposition : [assets/bulk-wave-06/stages/toluca-observation-candidate.png](assets/bulk-wave-06/stages/toluca-observation-candidate.png) — 1536 × 1024 — SHA-256 `ef962ae96b28913acad60400105fdf2dcbb4e9f56ff087bdf75a4a062c23d4fb`.

### Références et limites

- [assets/bulk-wave-06/stages/toluca-observation-reference-1.jpg](assets/bulk-wave-06/stages/toluca-observation-reference-1.jpg) : Publisher-distributed screenshot1 from SILENT HILL 2. Exact visible environment reference; HUD, actors and weapon overlays are excluded from generated study. Geometry beyond this view remains undocumented.. SHA-256 `aca69c84c7524967d5df8e9c5128a40fc409c48ad3ba2b076303f8a8be96aa6c`.
  Source déclarée : https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2124490/ss_b20363454a190d737e5ff8e6410d66f0034bd807.1920x1080.jpg?t=1744248682.

### Preuves et revue

- Old source DLC/SilentHill/assets/backgrounds/silent-hill-rpg-openai.png is byte-identical to Git blob e90ebfd86100b737ace5fe946990fb9e0ecf0a91 at de7cc4fe5c91a92a971cd55a06f8e7cfeb7a1c67.
- New location study with explicit continuity; old scene may represent another place or camera and is retained for comparison, not declared globally invalid.
- No canonical1:1 approval, no gameplay map or collision integration.
- Scene is constrained by supplied view; off-camera topology is not established.
- Le parking humide, la berline bleu-vert, le bâtiment sanitaire et la vallée brumeuse suivent le belvédère d’ouvertureSH2remake2024.
- La distance entre voiture et terrasse, les petits accessoires et la densité de brume restent interprétés. Cette vue n’est pas le renduPS1de1999 ni celuiPS2de2001.

### Consigne exacte — lignes JSON à concaténer

```json
[
  "ROLE/PURPOSE: Development environment study for Multiverse Breach; use a precise source scene rather than a generic universe mood.\n",
  "SUBJECT AND VERSION: Toluca Lake — parking du belvédère. Silent Hill2 remake (2024), opening observation-deck parking lot in publisher screenshot1; not Silent Hill1999 or the original2001 rendering.\n",
  "VISIBLE SOURCE CONTRACT: Cracked wet asphalt parking area, with the single faded blue-green sedan parked diagonally in the lower left-center as in the source on a forested hill, faded parking lines, low timber rail barrier facing the distant foggy tree-covered valley, pale utility/restroom building on the right, hanging telephone wires and desaturated overcast sky. Preserve the opening observation-deck composition; no urban apartment street or industrial Otherworld grid.\n",
  "CAMERA: A readable wide environment view matching the supplied environment proportions and view direction; retain architecture and recognizable landmark silhouettes, with a continuous visible foreground floor and clear routes. Preserve the source's physical logic, materials, period, color relationships and major structural proportions.\n",
  "ART DIRECTION: Polished 2D game environment illustration, clear deliberate shapes, coherent source-world lighting, detailed but controlled surfaces. High detail must not modernize the era or replace the canonical architecture. Use attached publisher screenshots as authority for the scene; original project art is not supplied as an identity reference.\n",
  "OUTPUT: One opaque landscape PNG around1536x1024. The complete scene only, no UI, no lettering, no captions, no logo, no border, no game characters, no monsters, no human silhouettes, no weapons held in first person, no combat effects. Remove characters/HUD from the supplied views while keeping their environment. No decorative game screenshot frame.\n",
  "ACCEPTANCE: The floor must be visible and visually traversable, with low-clutter central staging. Keep the supplied scene identity; do not substitute another location from the same franchise. This is a visual study, not a claim that a measured one-to-one playable map or collision mesh has been reconstructed."
]
```
