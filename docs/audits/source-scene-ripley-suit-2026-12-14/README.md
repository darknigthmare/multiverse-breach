# Narcissus pressure suit: native visual review — 2026-12-14

## Result and scope

The actual `EngineTactics` renderer passes this native Canvas review for **Narcissus 50102** at **1040 × 460** logical pixels. Ripley keeps her existing appearance before `suit`; after the native command succeeds, both her body and her timeline portrait use the new pressure-suit atlas. The costume remains selected through the mission's native victory state.

The fixture produces five scene captures and one atlas composite. It executes all eight authored commands through the real engine methods, completes the encounter in **9 turns**, and observes **one victory callback**. The authored stage and global hero data remain unchanged. Global `tactics`, `rpg`, `melee` and `auto` image selectors still return the existing Ripley atlas.

**Renderer: `@napi-rs/canvas` Canvas2D. `browserTested: false`. `canonicalFidelityApproved: false`.** These results verify the costume integration and the documented native mission route. They do not certify exact film costume construction, source-camera geometry or character motion. Application navigation, React panels, DOM/CSS, browser fonts, responsive sizing, keyboard/pointer event dispatch, audio and performance were not exercised.

This directory is a separate review snapshot. It supersedes the earlier continuation review's statement that the Narcissus pressure suit is missing; the older captures remain unchanged as evidence of that earlier state.

## Observed rendering

| Area | Observation from the actual captures |
| --- | --- |
| Before `suit` | At spawn and at the locker, Ripley retains the blue jumpsuit sheet. The body and timeline portrait agree. No pressure-suit image is drawn. |
| After `suit` | At the same locker cell, the white-grey suit, helmet and clear face opening are visible in the body and timeline portrait. The original jumpsuit image is absent from that draw. |
| Continued mission | `grappleGun`, `harness`, `flush`, `hatch`, `harpoon`, `close` and `thrust` remain usable through their existing native command sequence. The suit remains visible at the controls and in the completed encounter. |
| Layering | The dedicated Narcissus background is drawn before the first native board cell in every capture. Grid, props, danger regions, Ripley and the timeline remain above the background. |
| Mission markers | The native `SUIT`, `CONTROLS`, `HATCH` and `JONES` labels are emitted in every capture. Ripley can overlap the label of the cell she occupies; this is visible at `SUIT` and `CONTROLS` and also occurs with the earlier jumpsuit. This review does not claim that occupied-cell labels are unobstructed. |
| End state | The native mission reaches 8/8 commands and the `victory` result. The final capture retains Ripley's suit and portrait; the Big Chap image is no longer drawn. |
| Atlas | All sixteen packed poses are visible in the checkerboard composite. Helmet, hands and boots stay inside their cells. The transparent areas reveal the checkerboard, with no opaque rectangular background. |

### Scale and ground anchors

Measurements use visible source pixels with alpha greater than 12 and the production draw transforms. They do not use the empty transparent extent of the sprite quad.

| Captured state | Cell | Visible height | Visible feet relative to native actor anchor |
| --- | --- | ---: | ---: |
| Initial jumpsuit | `(0, 2)` | 56.50 px | +2.88 px |
| Jumpsuit before `suit` | `(1, 1)` | 51.58 px | +2.74 px |
| Suit equipped | `(1, 1)` | 55.57 px | +2.24 px |
| Suit, hatch open | `(3, 3)` | 61.91 px | +2.47 px |
| Suit, encounter complete | `(3, 3)` | 61.09 px | +2.47 px |

The native perspective scaling depends on the actor's row. The captures also use different idle columns from the animation clock. These numbers establish the observed display size and ground contact; they are not a claim that the two costumes have identical silhouette heights.

## Native actions and lifecycle

The fixture supplies deterministic 60 Hz timestamps to `createFixedStepClock`, calls the real `engine.update()` for each returned step, and draws the scene after every frame. It walks Ripley with `sourceSceneRoute` and `handleCellClick`, then calls `triggerSourceSceneAction` with the current native turn token. It never writes to the encounter's completed-command set or forces a victory flag.

The recorded action order is:

1. `suit`
2. `grappleGun`
3. `harness`
4. `flush`
5. `hatch`
6. `harpoon`
7. `close`
8. `thrust`

The captured render context from before `suit` becomes invalid after the successful command. A current equipped context remains valid at victory, then becomes invalid when the engine is disposed. After the final command, 122 additional fixed steps exercise the native completion delay and observe exactly one `victory` callback. The callback is recorded by the fixture; it does not navigate the application.

The focused [actor visual regression tests](../../../scripts/sourceSceneActorVisuals.test.mjs) cover delayed renderer callbacks and other context transitions separately. This native fixture verifies the stable loaded drawing and the complete mission route above.

## Captures and machine-readable evidence

| Capture | Native command state |
| --- | --- |
| [Initial](narcissus-initial-1040x460.png) | No command completed; Ripley at spawn. |
| [At the locker before the suit](narcissus-before-suit-1040x460.png) | No command completed; Ripley has moved to `(1, 1)`. |
| [Suit equipped](narcissus-suit-equipped-1040x460.png) | `suit` completed. |
| [Hatch open](narcissus-hatch-open-1040x460.png) | `suit`, `grappleGun`, `harness`, `flush`, `hatch` completed. |
| [Encounter complete](narcissus-complete-1040x460.png) | All eight commands completed; native victory state. |

- [Pressure-suit atlas on checkerboard](ripley-pressure-suit-alpha-review.png): all sixteen source poses, with review cell borders and numbers. The final runtime PNG is not modified by this composite.
- [runtime-review.json](runtime-review.json): image hashes, asset ownership paths, native draw events, source crops, body silhouettes, portrait sources, command log, completion callback and global-selector checks.
- [render-native.mjs](render-native.mjs): reproducible harness, confined to this review directory.
- [Asset normalization audit](../ripley-narcissus-pressure-suit-reference-sprite-2026-12-14.json): independent technical packing and source records for the new atlas.

The reviewed runtime atlas is `DLC/Alien/assets/sprites/generated/heroes/alien/ripley-narcissus-pressure-suit-source-scene-2026-12-14.png`, 1024 × 1024 pixels. Its SHA-256 is `c6ba8208360a713c939c072446dec9317aee9c14947db2bddd53df0640aab3ca`.

## Remaining visual limits

- This atlas supplies the pressure-suit appearance. It does not add a separately drawn lance-grappin, an attached seat harness, a seated pose or a film-exact harpoon-firing animation. Those mission commands continue to use their existing native presentation.
- The saved scene captures use the naturally reached idle frames. The atlas composite displays every packed pose, but does not by itself certify walking cadence, hit motion or frame-to-frame anatomical fidelity.
- The result remains a generated interpretation based on references. Native rendering and technical packing success do not establish absolute 1:1 visual fidelity.
- The test does not exercise browser network loading, React controls, save persistence or the application return-to-hub flow. The global-hero and authored-stage immutability checks apply to this native fixture.

## Reproduce

The normal repository dependencies and the four canonical image files listed by `--check-inputs` must be present. `@napi-rs/canvas` must be resolvable by Node, either normally or through `NODE_PATH`; it is not added as a product dependency. Asset resolution uses `listAssetSourceEntries()` and the real DLC ownership paths. In this checkout, inventory came from the Git index, so newly installed assets must be indexed before running the fixture.

From the repository root:

```bash
node docs/audits/source-scene-ripley-suit-2026-12-14/render-native.mjs --check-inputs
node docs/audits/source-scene-ripley-suit-2026-12-14/render-native.mjs
```

The script does not fetch files, install assets or alter runtime code. A normal run overwrites only this directory's five captures, atlas composite and JSON report. This README records the separate visual inspection of all six resulting images.
