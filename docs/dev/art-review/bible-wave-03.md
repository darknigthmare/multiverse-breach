# Bible de production graphique — vague 3
Cette bible conserve les consignes exactes exécutées, leurs références et les suites d’assemblage. Les treize candidats actuels restent des études non intégrées. Les scènes sont des compositions cohérentes avec les sources documentées, sans relevé exact de la topologie canonique. Les pourcentages de génération ne constituent pas une approbation 1:1.
Les personnages, les modules architecturaux et les objets possèdent des fichiers distincts. Les illustrations complètes conservent leur éclairage et leurs matières dans un seul PNG. Les calques de profondeur et cartes de matériaux ci-dessous restent à produire.
## Découpes à produire avant assemblage
| Univers et continuité | Découpes et assemblage futurs | Contraintes de fidélité |
| --- | --- | --- |
| Final Fantasy VII original, 1997 | Sol en caillebotis, garde-corps, marches, supports, tuyauteries, machines du fond et lumière Mako en calques distincts. Définir les raccords du module sans inventer des mesures canoniques. | Cloud violet avec épaulière gauche, palette industrielle sombre et lumière verte mesurée. La Materia s’appuie sur une génération antérieure, sans gros plan indépendant du jeu original. |
| Crash Bandicoot 4, 2020 | Séparer chemin sec, parois, végétation proche, forêt éloignée, lave et effets. Définir les bords de saut et raccords du pont. Exporter chaque basket et les masques de palette séparément. | Silhouette et vêtements Crash 4. Basalte facetté, palmiers orange, grandes masses vertes. Ne pas mélanger les modèles N. Sane Trilogy ou Titans. |
| Spyro Reignited, 2018 | Séparer terrasses, ponts, bâtiments, îles éloignées, nuages, cascades et fenêtres lumineuses. Exporter chaque élément avant de construire les distances de saut. | Spyro quadrupède violet, quatre pattes, deux ailes, cornes dorées, membranes orange. Architecture pierre sable, toits orange/turquoise et joyaux verts de la capture. |
| Portal 2, 2011 | Séparer les panneaux, le cadre circulaire, les volets mobiles, les indicateurs, l’ascenseur et ses attaches. Exporter chaque Long Fall Boot, son ressort et les points d’attache. | Chell en combinaison abaissée, débardeur clair et bottes à ressort arrière. Le cadre final est circulaire. Il ne contient pas les volets ni leur animation. Les points cyan restent des dessins sans logique de circuit. |
Les masques de palettes, normales, occlusion ambiante et émissions devront être définis à partir des futurs exports séparés. Aucune de ces cartes ni aucun effet dynamique ne sont déduits automatiquement de la présence de reflets dessinés.
## Consignes exécutées et références

### Midgar · infrastructure Mako de 1997

Continuité — Final Fantasy VII (1997), Cloud en tenue SOLDIER-style violette du modèle de combat original, infrastructure Mako de Midgar. Aucune tenue Remake ou Advent Children.

État — image produite, à revoir.

[Ancienne image conservée](assets/final-fantasy-vii/old-illustration.webp) · [Référence du projet](assets/final-fantasy-vii/reference-illustration.webp) · [Source de continuité](https://store.steampowered.com/app/39140/FINAL_FANTASY_VII/)

[Capture officielle Steam · fragment industriel de Midgar](assets/final-fantasy-vii/canon-original-steam-7.jpg) · [Page source](https://store.steampowered.com/app/39140/FINAL_FANTASY_VII/)

Capture de bataille contre Guard Scorpion. Plancher métallique, supports, tuyaux et palette industrielle sont visibles. La capture ne documente ni la carte complète de Midgar, ni une architecture reconstruite à l’échelle, ni les autres salles du réacteur.

[Candidat principal](assets/final-fantasy-vii/illustration.png) — 1536 × 1024 pixels. SHA-256 `7ebadedba5780f69ec382c0d90f81b9f9b7d79f187dc8eadd0bd207fe7754f05`.

Images effectivement fournies à la génération finale

- [canon-original-steam-7.jpg](assets/final-fantasy-vii/canon-original-steam-7.jpg) — SHA-256 `e26b5ef067348f1586081ca103fabebb272b7ceec5510f1227eb001c6cc28bac`.

Prompt exact, conservé dans `scripts/artReview/prompts-wave-03.json`

```text
Create an empty playable Mako-reactor infrastructure interior in Midgar from the ORIGINAL Final Fantasy VII (1997), using the attached official original-game Steam reactor battle screenshot for dark industrial steel supports, machinery, pipes and worn metal floor language. Wide 1536 by 1024 composition. A broad continuous dry steel-grating catwalk fills the lower third and leads from lower-left past a side stair to a clearly visible central industrial doorway. Large steel cross-braces, heavy riveted supports, rounded pipes and deep machinery recesses provide distinct lateral layers. Muted charcoal, olive-brown and oxidized metal palette, with restrained green Mako illumination from distant machinery and warm work lights to keep the foreground walkable surface clear. No green liquid crossing the route and no hidden foreground gap. Detailed hand-painted 2D RPG background, readable platform edges and upper-left key light. Original coherent reactor-room composition based on the visible materials, not an exact surveyed replica of a named reactor or a claim to reconstruct all Midgar. No people, creatures, weapons, robots, battle HUD, command text, numbers, Shinra logos, signs, labels, frame, split view or collage.
```

[Ouvrir la fiche de développement](index.html?batch=3&asset=final-fantasy-vii-illustration)

### Cloud · tenue violette originale de 1997

Continuité — Final Fantasy VII (1997), Cloud en tenue SOLDIER-style violette du modèle de combat original, infrastructure Mako de Midgar. Aucune tenue Remake ou Advent Children.

État — génération refusée, aucune nouvelle image.

[Ancienne image conservée](assets/final-fantasy-vii/old-sprite.png) · [Référence du projet](assets/final-fantasy-vii/reference-sprite.png) · [Source de continuité](https://store.steampowered.com/app/39140/FINAL_FANTASY_VII/)

[Capture officielle Steam · Cloud original en combat](assets/final-fantasy-vii/canon-original-steam-1.jpg) · [Page source](https://store.steampowered.com/app/39140/FINAL_FANTASY_VII/)

Le modèle de combat, les cheveux anguleux et le costume violet sont visibles sous un éclairage vert et une interface. La résolution du modèle et la pose masquent les détails du visage, les petites coutures et plusieurs faces de l’équipement.

Images effectivement fournies à la génération finale

- [canon-original-steam-1.jpg](assets/final-fantasy-vii/canon-original-steam-1.jpg) — SHA-256 `66989ea6079d0734fd5d769b3a91c37e2f0c351d2828c412f67a0195ed0ec229`.
- [old-sprite.png](assets/final-fantasy-vii/old-sprite.png) — SHA-256 `5ba9805159c0a161d62454d95b681cd5e9ac0b96632b086e1fed27a280eb88bc`.

Prompt exact, conservé dans `scripts/artReview/prompts-wave-03.json`

```text
Create ONE complete isolated full-body sprite of adult Cloud Strife from the ORIGINAL Final Fantasy VII (1997) default battle incarnation. Use the attached original-game Steam screenshot for the violet SOLDIER-style costume and silhouette, and the previous project atlas only as a historical comparison. Spiky golden blond hair with large angular locks, blue-green eyes, sleeveless dark violet high-neck top, matching loose dark violet trousers, brown leather harness and belt, brown gloves and heavy brown boots. A single rounded grey metal pauldron sits on the anatomical LEFT shoulder; the right upper arm remains unarmoured. Neutral balanced ready stance, facing three-quarter towards screen right, both empty hands visibly clear of the body. Preserve original 1997 outfit rather than a black Remake ribbed costume or Advent Children sleeve. Refined hand-painted 2D game character art, readable silhouette and controlled cel shading, warm upper-left light. Square true transparent background, entire hair, fingertips and both complete boots inside central 72 percent with ample blank margin on every side. No sword or other held object, cape, goggles, exaggerated armour, environment, floor, circular shadow, lettering, frame, grid, extra character or second pose. Fine details invisible in the old low-resolution screenshot remain an interpretation, not a studio turnaround reconstruction.
```

[Ouvrir la fiche de développement](index.html?batch=3&asset=final-fantasy-vii-sprite)

### Midgar · passerelle industrielle indépendante

Continuité — Final Fantasy VII (1997), Cloud en tenue SOLDIER-style violette du modèle de combat original, infrastructure Mako de Midgar. Aucune tenue Remake ou Advent Children.

État — image produite, à revoir.

[Ancienne image conservée](assets/final-fantasy-vii/old-decor.webp) · [Référence du projet](assets/final-fantasy-vii/reference-decor.webp) · [Source de continuité](https://store.steampowered.com/app/39140/FINAL_FANTASY_VII/)

[Capture officielle Steam · fragment industriel de Midgar](assets/final-fantasy-vii/canon-original-steam-7.jpg) · [Page source](https://store.steampowered.com/app/39140/FINAL_FANTASY_VII/)

Capture de bataille contre Guard Scorpion. Plancher métallique, supports, tuyaux et palette industrielle sont visibles. La capture ne documente ni la carte complète de Midgar, ni une architecture reconstruite à l’échelle, ni les autres salles du réacteur.

[Candidat principal](assets/final-fantasy-vii/decor.png) — 1254 × 1254 pixels. SHA-256 `2af15e876d6457b72b4dfaa1548cc7a763efbc31d742b9df7bb3369b123a7548`.

Images effectivement fournies à la génération finale

- [canon-original-steam-7.jpg](assets/final-fantasy-vii/canon-original-steam-7.jpg) — SHA-256 `e26b5ef067348f1586081ca103fabebb272b7ceec5510f1227eb001c6cc28bac`.

Prompt exact, conservé dans `scripts/artReview/prompts-wave-03.json`

```text
Create ONE independent industrial catwalk module for Midgar Mako-reactor infrastructure from ORIGINAL Final Fantasy VII (1997), using the attached official original-game reactor screenshot for heavy steel supports and industrial materials. Complete short broad metal-grating walkway section seen in three-quarter orthographic side view, with two square steel support legs, bolted side beams, a short safety rail on the back edge and a curved utility pipe fixed underneath. Charcoal and worn olive-brown metal, small restrained green reflected light on one edge and warm upper-left key light. Both connection ends and the full support bases are clearly visible, dry walking deck unobstructed. Refined hand-painted 2D game asset, strong clean silhouette and readable details. Square genuine transparent background including all gaps between legs and railing bars, module inside central 75 percent with wide clear margin on all sides. No whole reactor room, Mako pool, attached terrain plane, machinery backdrop, floor shadow, characters, weapons, robots, text, sign, logo, numerals, frame or second module. This is a newly composed modular interpretation, not an exact measured piece from a canonical level.
```

[Ouvrir la fiche de développement](index.html?batch=3&asset=final-fantasy-vii-decor)

### Restore Materia · orbe verte

Continuité — Final Fantasy VII (1997), Cloud en tenue SOLDIER-style violette du modèle de combat original, infrastructure Mako de Midgar. Aucune tenue Remake ou Advent Children.

État — image produite, à revoir.

[Ancienne image conservée](assets/final-fantasy-vii/old-prop.png) · [Référence du projet](assets/final-fantasy-vii/reference-prop.png) · [Source de continuité](https://github.com/darknigthmare/multiverse-breach/blob/64b6c9dab0fe68f43374b50ae1fd6fb753dcea98/DLC/FinalFantasyVII/assets/sprites/generated/items/final-fantasy-vii/restore-materia.png)

[Candidat principal](assets/final-fantasy-vii/prop.png) — 1254 × 1254 pixels. SHA-256 `d314b0b6933fef8a92ff8bb090c7df68e1ee5d53dd114bd560bf632bf2c2aebc`.

Images effectivement fournies à la génération finale

- [reference-prop.png](assets/final-fantasy-vii/reference-prop.png) — SHA-256 `59604d4aa8d7a80fc2a7d976c97f9027c4875a86ccb941a986684590f78fa320`.

Prompt exact, conservé dans `scripts/artReview/prompts-wave-03.json`

```text
Create ONE isolated green Restore Materia orb from the ORIGINAL Final Fantasy VII (1997), preserving the simple green magic-materia identity of the attached existing project item. A single round translucent emerald-green sphere with a bright lime-green inner luminous swirl and a soft glass-like upper-left highlight, darker emerald lower edge and a clean circular silhouette. Compact, precious polished orb, no mechanical casing or gem-cut outer facets. Refined hand-painted 2D RPG game-item art, clear material separation and restrained internal light so the orb stays readable at small scale. Square true transparent background, sphere inside central 55 percent with generous blank transparent margin all around, no outer glow extending to the edges. No hand, stand, floor, pedestal, jewellery setting, rune lettering, words, label, magic staff, sword, duplicate orbs, UI, frame, checkerboard painted into the image or collage. Source item is previous project artwork rather than an independent original-game closeup, so this is a documented interpretation without a claim of exact canonical texture reconstruction.
```

[Ouvrir la fiche de développement](index.html?batch=3&asset=final-fantasy-vii-prop)

### Crash 4 · île volcanique

Continuité — Crash Bandicoot 4: It’s About Time (2020), modèle de base Toys for Bob / Activision. Aucun mélange avec N. Sane Trilogy ou Titans.

État — image produite, à revoir.

[Ancienne image conservée](assets/crash-bandicoot/old-illustration.webp) · [Référence du projet](assets/crash-bandicoot/reference-illustration.png) · [Source de continuité](https://www.crashbandicoot.com/content/dam/atvi/Crash/crash-touchui/quantum/home/gallery/Quantum_Screenshot_Marketing_Reveal_04.png)

[Candidat principal](assets/crash-bandicoot/illustration.png) — 1536 × 1024 pixels. SHA-256 `da90e06c384940983ab5597b6ea0b5edc52b0c49bb64cd342f9c757bec2a5920`.

Images effectivement fournies à la génération finale

- [reference-decor.png](assets/crash-bandicoot/reference-decor.png) — SHA-256 `809aec6c189a1024540cb98669c31fdcfcf0df39dfe9a9047902e9f8fdec5359`.

Prompt exact, conservé dans `scripts/artReview/prompts-wave-03.json`

```text
Create a detailed empty environment illustration for a playable Crash Bandicoot 4: It's About Time (2020) tropical volcanic island zone, using the attached official Activision volcanic landscape screenshot for rock shapes, orange palms, vegetation and stylized material language. Wide 1536 by 1024 composition. A continuous broad dry basalt-and-earth path fills the lower third and curves safely from lower-left to a stone ledge on the right, with a clearly visible traversable connection. Separate lateral basalt shelves, stepped volcanic rock walls, small warm lava channels well outside the main path, orange palm crowns, broad green trees and distant dark lava spires under blue sky. Warm lava accents remain secondary to the legible unbroken foreground walking surface. Rich clean hand-painted stylized game art, warm light from upper-left, clear depth and uncluttered focal route. Original coherent layout based on the source, without claiming an exact measured in-game level. No characters, masks, enemies, weapons, collectible rows, floating fruit, HUD, titles, logos, numerals, frame, watermark, comparison split or collage.
```

[Ouvrir la fiche de développement](index.html?batch=3&asset=crash-bandicoot-illustration)

### Crash · modèle Toys for Bob de 2020

Continuité — Crash Bandicoot 4: It’s About Time (2020), modèle de base Toys for Bob / Activision. Aucun mélange avec N. Sane Trilogy ou Titans.

État — génération refusée, aucune nouvelle image.

[Ancienne image conservée](assets/crash-bandicoot/old-sprite.png) · [Référence du projet](assets/crash-bandicoot/reference-sprite.png) · [Source de continuité](https://www.crashbandicoot.com/content/dam/atvi/Crash/crash-touchui/quantum/home/gallery/Quantum_Screenshot_Marketing_Reveal_01.png)

Images effectivement fournies à la génération finale

- [reference-sprite.png](assets/crash-bandicoot/reference-sprite.png) — SHA-256 `7e047643f8e329264f6b02df490b98557b5eb36f594de676379874fedcdf06f8`.

Prompt exact, conservé dans `scripts/artReview/prompts-wave-03.json`

```text
Create ONE new standalone full-body character sprite study of Crash Bandicoot, locked to Crash Bandicoot 4: It's About Time (2020), using the attached official game screenshot only for character design. New original neutral ready-to-run pose, three-quarter view facing right, both feet planted, arms separated from the torso, friendly confident expression. Preserve the 2020 stylized proportions: orange fur, short red-orange spiky hair, long pointed ears, large cream muzzle and chest patch, green eyes, dark burgundy nose, expressive thick eyebrows, blue jeans with thick rolled light-blue cuffs, dark fingerless gloves, red high-top sneakers with pale laces and white rubber soles. Keep all fingers, shoe tips, ears and hair inside the frame. Crisp sculptural cartoon shading, broad readable color groups and clean silhouette suitable for a 72-pixel-tall game character, matching the reference's orange/blue/red palette without copying its pose or layout. One static pose only, not an animation atlas. Output a square 1280 by 1280 PNG with REAL transparent alpha, centered whole character, minimum 70 pixels completely transparent padding on every edge. No floor, shadow card, platform, scenery, Aku Aku, fruit, gems, particles, writing, logos, watermark, UI or duplicate figures. Do not mix the original trilogy, N. Sane Trilogy, movie, or mascot suit designs.
```

[Ouvrir la fiche de développement](index.html?batch=3&asset=crash-bandicoot-sprite)

### Crash 4 · pont de basalte indépendant

Continuité — Crash Bandicoot 4: It’s About Time (2020), modèle de base Toys for Bob / Activision. Aucun mélange avec N. Sane Trilogy ou Titans.

État — image produite, à revoir.

[Ancienne image conservée](assets/crash-bandicoot/old-decor.webp) · [Référence du projet](assets/crash-bandicoot/reference-decor.png) · [Source de continuité](https://www.crashbandicoot.com/content/dam/atvi/Crash/crash-touchui/quantum/home/gallery/Quantum_Screenshot_Marketing_Reveal_04.png)

[Candidat principal](assets/crash-bandicoot/decor.png) — 1254 × 1254 pixels. SHA-256 `7acef87f94bf62b4018635f4e25fd1de5f47cd001d27d04e0e80bcdff7b10057`.

Images effectivement fournies à la génération finale

- [reference-decor.png](assets/crash-bandicoot/reference-decor.png) — SHA-256 `809aec6c189a1024540cb98669c31fdcfcf0df39dfe9a9047902e9f8fdec5359`.

Prompt exact, conservé dans `scripts/artReview/prompts-wave-03.json`

```text
Create ONE independent architectural scenery module for a Crash Bandicoot 4: It's About Time (2020) volcanic island stage, using the attached official landscape screenshot for stylized basalt and warm volcanic material shapes. An entire broad walkable basalt bridge segment with two chunky stone supports and a short dry flat stone deck, three-quarter orthographic side view, both deck ends visible and free for later assembly. Compact angular charcoal rocks with brown warm edges, a sparse golden-orange palm sprout attached to only one outside support, no lava crossing the walking surface. Refined hand-painted 2D platform-game asset, clear silhouette, upper-left lighting and restrained detail readable at small scale. Square canvas, genuinely transparent background including the gap underneath the bridge. All rocks, palm tips and supports fully inside central 76 percent with at least 10 percent clear margin on every side. One coherent piece, no landscape backdrop, terrain plane, character, mask, crate, sky, detached collectibles, ground shadow, lettering, interface, frame or duplicate module.
```

[Ouvrir la fiche de développement](index.html?batch=3&asset=crash-bandicoot-decor)

### Crash 4 · baskets rouges indépendantes

Continuité — Crash Bandicoot 4: It’s About Time (2020), modèle de base Toys for Bob / Activision. Aucun mélange avec N. Sane Trilogy ou Titans.

État — image produite, à revoir.

[Ancienne image conservée](assets/crash-bandicoot/old-prop.webp) · [Référence du projet](assets/crash-bandicoot/reference-prop.png) · [Source de continuité](https://www.crashbandicoot.com/content/dam/atvi/Crash/crash-touchui/quantum/home/gallery/Quantum_Screenshot_Marketing_Reveal_01.png)

[Candidat principal](assets/crash-bandicoot/prop.png) — 1254 × 1254 pixels. SHA-256 `b04670fb40946f8cd6ed28d620994a37258b1f9fb4d6069cd74b2bb604b78e13`.

Images effectivement fournies à la génération finale

- [reference-sprite.png](assets/crash-bandicoot/reference-sprite.png) — SHA-256 `7e047643f8e329264f6b02df490b98557b5eb36f594de676379874fedcdf06f8`.

Prompt exact, conservé dans `scripts/artReview/prompts-wave-03.json`

```text
Create ONE matched pair of empty red sneakers worn by Crash Bandicoot in Crash Bandicoot 4: It's About Time (2020), using the attached official Activision character screenshot only for the shoe design. Two separate complete shoes side by side, one three-quarter front and the other three-quarter outer side, slightly apart. Broad red canvas-like uppers, rounded toes, white laces and white rubber sole edging with pale grey undersides. Keep the sides red without a white wave, swoosh, horizontal strap or invented brand marking. Chunky cartoon proportions from the Crash 4 reference, readable clean silhouette and hand-painted 2D game-item shading with soft upper-left light. Square image with genuine transparent background, pair occupies central 65 percent, generous clear margin around both whole shoes. The shoes are empty equipment, no feet or legs inside, no person, mitts, shoe box, pedestal, floor, contact-shadow disk, text, logo, label, frame, extra footwear or additional view.
```

[Ouvrir la fiche de développement](index.html?batch=3&asset=crash-bandicoot-prop)

### Reignited · cours des îles flottantes

Continuité — Spyro Reignited Trilogy (2018), modèle quadrupède de base Toys for Bob / Activision. Aucun mélange avec Skylanders ou The Legend of Spyro.

État — image produite, à revoir.

[Ancienne image conservée](assets/spyro/old-illustration.webp) · [Référence du projet](assets/spyro/reference-illustration.jpg) · [Source de continuité](https://store.steampowered.com/app/996580/Spyro_Reignited_Trilogy/)

[Candidat principal](assets/spyro/illustration.png) — 1536 × 1024 pixels. SHA-256 `cf6dbbba3116877b5d38f045db1a34efc082ee8eef70854ebe31ee6368b56b27`.

Images effectivement fournies à la génération finale

- [reference-illustration.jpg](assets/spyro/reference-illustration.jpg) — SHA-256 `fc9762cabb87396c1e31de6329dfc77f66c21df5488c8cd436c943fbede8d930`.

Prompt exact, conservé dans `scripts/artReview/prompts-wave-03.json`

```text
Create a beautiful empty playable fantasy environment in the visual language of Spyro Reignited Trilogy (2018), closely following the attached official publisher screenshot's floating-island stone architecture, jewel-green windows, tapered colourful roofs, soft clouds and purple-pink sky. Wide 1536 by 1024 composition. A broad continuous grass-bordered pale stone terrace fills the lower third, connected by a fully visible turquoise-topped arched stone bridge to a second courtyard. Sandy-beige masonry, bright lawn, softly exaggerated pointed green and orange tiled roofs, gold trim and diamond-shaped green window lights. A few rocky floating islands recede above the cloud sea in the background. Keep all foreground landings wide, clear and visibly connected, without an unmarked gap across the main walking route. Rich hand-painted platform-game background, clean readable edge shapes and soft warm upper-left sunlight. Original coherent layout based on the reference, not a claim of exact named level geometry. No dragon, fairy, enemy, NPC, collectible rows, gate title text, UI, signs, logos, frame, comparison split or collage.
```

[Ouvrir la fiche de développement](index.html?batch=3&asset=spyro-illustration)

### Spyro · quadrupède Reignited de 2018

Continuité — Spyro Reignited Trilogy (2018), modèle quadrupède de base Toys for Bob / Activision. Aucun mélange avec Skylanders ou The Legend of Spyro.

État — génération refusée, aucune nouvelle image.

[Ancienne image conservée](assets/spyro/old-sprite.png) · [Référence du projet](assets/spyro/reference-sprite.jpg) · [Source de continuité](https://www.spyrothedragon.com/content/dam/atvi/spyro/common/3-games/SPYRO_TheDragon_KeyArt_FINAL.jpg)

Images effectivement fournies à la génération finale

- [reference-sprite.jpg](assets/spyro/reference-sprite.jpg) — SHA-256 `ff1484940ec528779ff1d69149aca9be7bf0323d65a1aed8402e5c857a700a6a`.

Prompt exact, conservé dans `scripts/artReview/prompts-wave-03.json`

```text
Use the attached official Activision/Toys for Bob Spyro Reignited Trilogy (2018) key art to preserve Spyro's identity. Create ONE complete isolated quadrupedal Spyro in a neutral alert stance, three-quarter profile facing screen right, all four paws grounded and two small batlike wings slightly open so their separate attachments are readable. Small compact dragon body with large expressive head, saturated purple hide, short broad rounded purple muzzle, violet irises with white sclerae and arched purple brows. Two long swept golden segmented horns, golden central crest and small dorsal spines, segmented golden-orange throat and belly, orange wing membranes supported by golden edges, purple tail ending in a golden-orange arrow/flame tip. Compact paws with pale ivory-grey claws. Exactly four dragon legs and two wings, no human hands or humanoid torso. Crisp hand-painted 2D game character art with controlled cel shading and consistent warm upper-left light. Square transparent canvas, whole horns, wings, paws and long tail tip inside central 72 percent with generous transparent margin on every side. No Skylanders, Legend of Spyro, adult dragon redesign, human clothes, Sparx, flame breath, gem, scenery, shadow disk, lettering, grid, frame, extra pose or duplicated anatomy.
```

[Ouvrir la fiche de développement](index.html?batch=3&asset=spyro-sprite)

### Reignited · pont à arche indépendant

Continuité — Spyro Reignited Trilogy (2018), modèle quadrupède de base Toys for Bob / Activision. Aucun mélange avec Skylanders ou The Legend of Spyro.

État — image produite, à revoir.

[Ancienne image conservée](assets/spyro/old-decor.webp) · [Référence du projet](assets/spyro/reference-decor.jpg) · [Source de continuité](https://store.steampowered.com/app/996580/Spyro_Reignited_Trilogy/)

[Candidat principal](assets/spyro/decor.png) — 1254 × 1254 pixels. SHA-256 `84a12a447621444c14c225e63ca846b6547a47795a820e0f60af0e4dc3cded0f`.

Images effectivement fournies à la génération finale

- [reference-illustration.jpg](assets/spyro/reference-illustration.jpg) — SHA-256 `fc9762cabb87396c1e31de6329dfc77f66c21df5488c8cd436c943fbede8d930`.

Prompt exact, conservé dans `scripts/artReview/prompts-wave-03.json`

```text
Create ONE independent complete small stone arch-bridge scenery module for Spyro Reignited Trilogy (2018), using the attached official floating-island screenshot as the architectural reference. Three-quarter orthographic side view. Sandy-beige dressed-stone bridge with an elegant open arch underneath, a turquoise smooth walkable top, gold-edged decorative diamond green jewel motifs integrated into its side and short rounded masonry end blocks. Preserve the soft whimsical proportions and warm stone palette of Reignited. Entire bridge and both ends visible, the open arch is genuinely empty transparent space. Polished hand-painted 2D game asset, clean silhouette, controlled shading, warm upper-left light. Square truly transparent background, whole module in central 75 percent with generous blank margin all around. No attached island, ground plane, scenery, sky, castle backdrop, dragon, gem hovering separately, character, typography, labels, portal lettering, pedestal, shadow disk or extra module.
```

[Ouvrir la fiche de développement](index.html?batch=3&asset=spyro-decor)

### Reignited · gemme verte indépendante

Continuité — Spyro Reignited Trilogy (2018), modèle quadrupède de base Toys for Bob / Activision. Aucun mélange avec Skylanders ou The Legend of Spyro.

État — image produite, à revoir.

[Ancienne image conservée](assets/spyro/old-prop.webp) · [Référence du projet](assets/spyro/reference-prop.jpg) · [Source de continuité](https://store.steampowered.com/app/996580/Spyro_Reignited_Trilogy/)

[Candidat principal](assets/spyro/prop.png) — 1254 × 1254 pixels. SHA-256 `b7812d414a70460aa2e683cb53771196213171f02c6a5a5a7ec76a77f77595f7`.

Images effectivement fournies à la génération finale

- [reference-prop.jpg](assets/spyro/reference-prop.jpg) — SHA-256 `c44742948d5594f99ac1a681ea14a25fcd4661c77f032fa05f787438e9e70e30`.

Prompt exact, conservé dans `scripts/artReview/prompts-wave-03.json`

```text
Create ONE complete isolated green collectible quest gem from Spyro Reignited Trilogy (2018), using the small green faceted gem visible at lower centre of the attached official Steam screenshot as the object reference and the existing project gem only as a historical comparison. A squat elongated emerald-green faceted crystal jewel in three-quarter view, sharply defined geometric planes, flat top facets and a pointed lower edge, bright lime-green highlights with darker emerald side faces. Keep the simple readable treasure-gem silhouette and saturated translucent green material, not a red jewel or a tall natural mineral cluster. Rich hand-painted 2D game item with crisp edges and restrained reflections lit from upper-left. Square true transparent background with the single gem inside central 60 percent and a wide blank margin on all four sides. No currency number, text, jewellery setting, stand, pedestal, floor, glow disk, ground shadow, sparkles extending into margins, dragon, duplicate gem, frame or comparison collage.
```

[Ouvrir la fiche de développement](index.html?batch=3&asset=spyro-prop)

### Aperture · salle de test Portal 2

Continuité — Portal 2 (Valve, 2011), Chell du modèle final avec combinaison orange abaissée et Long Fall Boots. Aucune combinaison fermée Portal 1.

État — image produite, à revoir.

[Ancienne image conservée](assets/portal/old-illustration.webp) · [Référence du projet](assets/portal/reference-illustration.jpg) · [Source de continuité](https://www.thinkwithportals.com/screenshots/old_testchamber.jpg)

[Candidat principal](assets/portal/illustration.png) — 1536 × 1024 pixels. SHA-256 `6dfae17095b5b7162d57235b1be6f590a8aa0a692928cbab12bd661ae72dc751`.

Images effectivement fournies à la génération finale

- [reference-illustration.jpg](assets/portal/reference-illustration.jpg) — SHA-256 `caed25be9d22abf178eaf9ec7d4befdced8f3c83540295400aa7ebeace93dcd5`.

Prompt exact, conservé dans `scripts/artReview/prompts-wave-03.json`

```text
Create an empty Aperture Science test-chamber environment faithful to Portal 2 (Valve, 2011), using the attached official old_testchamber screenshot for modular white-grey panels, structural framework, cylindrical elevator machinery and cyan dotted indicator lines. Wide 1536 by 1024 image. A wide uninterrupted pale panel floor fills the foreground and lower third, leading into a clearly visible passage on the right, with raised but accessible lateral walkways. Large clean tiled wall faces, dark recessed steel supports, a glass observation room high in the background, a few damaged hanging panels and sparse vines along remote edges. The cyan dotted indicator path follows a wall, not a painted obstruction across the floor. Strong clean readable playable ground, physically plausible architectural assembly and cool restrained lighting. Detailed hand-painted 2D science-fiction environment, softly lit from upper-left, dark distant depth. A newly composed room based on visible source architecture, no claim of an exact numbered chamber. No humans, robots, turrets, portal devices, floating cubes, active beam crossing the player route, HUD, text, test numerals, hazard labels, logos, frame, comparison split or collage.
```

[Ouvrir la fiche de développement](index.html?batch=3&asset=portal-illustration)

### Chell · modèle final Portal 2 de 2011

Continuité — Portal 2 (Valve, 2011), Chell du modèle final avec combinaison orange abaissée et Long Fall Boots. Aucune combinaison fermée Portal 1.

État — image produite, à revoir.

[Ancienne image conservée](assets/portal/old-sprite.png) · [Référence du projet](assets/portal/reference-sprite.png) · [Source de continuité](https://wiki.teamfortress.com/wiki/File:Chell.png)

[Candidat principal](assets/portal/sprite.png) — 1254 × 1254 pixels. SHA-256 `dcad566fc6a10f5daafa17344e363b03f6581d2178bc2a6d890f97e2eb3e8506`.

Images effectivement fournies à la génération finale

- [reference-sprite.png](assets/portal/reference-sprite.png) — SHA-256 `c70c53827a69a8c4bcd223413655cc1bc8cae8ba68ca27b1d498129bc12dc8d8`.
- [reference-prop.png](assets/portal/reference-prop.png) — SHA-256 `12e8edafe708ab1e348ff1997335c0fcd9c223e89cc7bc2c1a208f9ce611a9a1`.

Prompt exact, conservé dans `scripts/artReview/prompts-wave-03.json`

```text
Use the attached local render of Chell's final Portal 2 (Valve, 2011) model as the identity reference and the attached official Long Fall Boot diagram for her footwear. Create ONE complete isolated full-body sprite of Chell, adult athletic human woman with warm olive skin, dark brown hair tied in a practical ponytail and loose front strands, neutral determined face. Portal 2 outfit exactly: white sleeveless tank with pale blue-grey edging, orange jumpsuit upper half lowered and sleeves tied at her waist, orange trousers rolled below the knees. White Long Fall Boots with black toe and sole, open dark calf sections and black straps, separate curved black rear springs behind the heels. Neutral balanced stance facing three-quarter screen right, arms relaxed and empty hands separated from her hips. Preserve ordinary human proportions, not exaggerated anatomy. Refined hand-painted 2D game character art, crisp silhouette and controlled shading, upper-left light. Square image, real transparent background, entire ponytail, fingers, rear boot braces and both complete feet inside central 72 percent with generous blank margins. No closed Portal 1 torso jumpsuit, gun, cube, robot, scenery, floor, circular shadow, text, label, frame, grid, second pose or cropped footwear. Fine facial details remain an interpretation of the small source render.
```

[Ouvrir la fiche de développement](index.html?batch=3&asset=portal-sprite)

### Aperture · cadre de sortie circulaire

Continuité — Portal 2 (Valve, 2011), Chell du modèle final avec combinaison orange abaissée et Long Fall Boots. Aucune combinaison fermée Portal 1.

État — image produite, à revoir.

[Ancienne image conservée](assets/portal/old-decor.webp) · [Référence du projet](assets/portal/reference-decor.jpg) · [Source de continuité](https://www.thinkwithportals.com/screenshots/old_testchamber.jpg)

[Candidat principal](assets/portal/decor.png) — 1254 × 1254 pixels. SHA-256 `5fa67cbc0a61a30f008cd7f04d29c7254c1af720282eb43e4a6e6595ba5072f7`.

Images effectivement fournies à la génération finale

- [decor-attempt-01.png](assets/portal/decor-attempt-01.png) — SHA-256 `d8cbdebb7af52955cafea5540dfd394734c5a213e83fecbf899b5b6149938214`.
- [reference-illustration.jpg](assets/portal/reference-illustration.jpg) — SHA-256 `caed25be9d22abf178eaf9ec7d4befdced8f3c83540295400aa7ebeace93dcd5`.

Prompt exact, conservé dans `scripts/artReview/prompts-wave-03.json`

```text
Correct the architecture of the supplied Portal 2 scenery module. Image 1 is the previous rectangular proposal to retain only for its white-grey panel material, dark machinery, clean rendering and independent transparent cutout presentation. Image 2, the official Valve Portal 2 (2011) old test chamber screenshot, is the design authority: its exit is a CIRCULAR mechanical doorway. Create ONE complete isolated modular wall bay with a large circular dark gunmetal door frame set into square pale white-grey tiled panels, a rounded concentric inner metal rim with subtle mechanical seams, and a short flat tiled threshold at floor level. The circular door is fully OPEN and its empty central passage must have real transparent alpha with no door leaf, glass, scene or dark disk filling it. The side panel on the left has a short vertical line of small cyan indicator dots, subordinate to the doorway. Use the source's restrained manufactured industrial shapes and panel proportions, not a futuristic fantasy portal or a rectangular inner opening. Three-quarter orthographic front view with little perspective distortion, complete top, side edges and threshold visible. Refined hand-painted 2D game scenery, pale panels and dark mechanisms matching the earlier render, cool upper-left lighting and precise material separation. Output a single square PNG with TRUE transparent background and at least 70 pixels completely clear around every outside edge; all negative space in the round passage also transparent. No background room, ground plane extending outside the threshold, scenery, humans, robots, active portal energy, cubes, signs, exit pictograms, writing, digits, logo, labels, floor shadow, duplicate door or comparison layout. This is a new modular interpretation of the screenshot's circular exit frame, not an exact measured reconstruction of the entire chamber.
```

[Ouvrir la fiche de développement](index.html?batch=3&asset=portal-decor)

### Long Fall Boots · paire indépendante

Continuité — Portal 2 (Valve, 2011), Chell du modèle final avec combinaison orange abaissée et Long Fall Boots. Aucune combinaison fermée Portal 1.

État — image produite, à revoir.

[Ancienne image conservée](assets/portal/old-prop.webp) · [Référence du projet](assets/portal/reference-prop.png) · [Source de continuité](https://wiki.teamfortress.com/wiki/File:Long_fall_boot_diagram.png)

[Candidat principal](assets/portal/prop.png) — 1254 × 1254 pixels. SHA-256 `7a5ce7112f6cc31c717c368f33d932cff65fcbe9dc5499616880eded2990405c`.

Images effectivement fournies à la génération finale

- [reference-prop.png](assets/portal/reference-prop.png) — SHA-256 `12e8edafe708ab1e348ff1997335c0fcd9c223e89cc7bc2c1a208f9ce611a9a1`.

Prompt exact, conservé dans `scripts/artReview/prompts-wave-03.json`

```text
Create ONE matched pair of empty Long Fall Boots from Portal 2 (Valve, 2011), following the attached official Aperture promotional boot diagram. Both complete boots side by side in complementary three-quarter views, separated clearly, one showing the curved rear spring and the other showing the white front shell. White shin and heel shell, black rounded toe and sole, open rear calf area with two black straps, and a slender separate black spring/brace descending behind the heel before curving underneath. Preserve the characteristic open calf and rear brace geometry, not sealed armoured greaves, ordinary sneakers or futuristic ski boots. Clean readable hand-painted 2D game-item render, precise material separation, soft upper-left light. Square true transparent background, both complete boots inside central 65 percent with wide blank margin around all spring ends and toes. Empty boots without feet, legs or mannequin. No technical diagram lines, arrows, numerals, labels, Aperture logo, text, portal device, floor, pedestal, shadow disk, box, additional boots, cropped spring or collage.
```

[Ouvrir la fiche de développement](index.html?batch=3&asset=portal-prop)

Le premier cadre Portal rectangulaire et son prompt sont conservés dans le [journal des essais](attempts-wave-03.json). Les variantes de cadrage, les sujets antérieurs groupés et les limites individuelles sont décrits dans la [revue visuelle](reviews/wave-03.md).
