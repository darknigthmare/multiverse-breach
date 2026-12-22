# Source scene continuation: native visual review — 2026-12-14

## Result and scope

The actual `EngineTactics` renderer passes this native Canvas review for **Narcissus 50102**, **Blast Pit 50103** and **Prey 50106** at **1040 × 460** logical pixels. The run produces ten scene captures and one transparent-atlas review composite. It executes 18 native mission commands across the three scenes and records 446 companion presentation samples during Sarii's follow sequence.

**Renderer: `@napi-rs/canvas` Canvas2D. `browserTested: false`. `canonicalFidelityApproved: false`.** These are tactical adaptations, and successful rendering does not certify exact film/game geometry, costume construction or character movement. React panels, DOM/CSS, browser fonts, responsive sizing, pointer/keyboard dispatch, audio and performance were not exercised.

The earlier `source-scene-visuals-2026-12-14` captures remain unchanged. This directory is a separate continuation snapshot; its animated Sarii evidence supersedes that earlier snapshot's static-companion description for the current implementation.

## Observed rendering

| Area | Observation from the actual captures |
| --- | --- |
| Narcissus | The low wall/floor boundary leaves the five-row board on the metal floor. Recessed analog hardware, conduits and ceiling structure remain above or outside its central play area. `SUIT`, `CONTROLS`, `HATCH` and `JONES` remain separate native markers before and after the documented actions. The wide tactical room is an adaptation, not a reconstruction of every original shuttle dimension. |
| Blast Pit | Faceted riveted walls, cool framing, hazard stripes and the upper test nozzle remain visible above the seven-row board. All six native `O2`, `FUEL`, `POWER`, `TEST FIRE`, `SILO` and `EXIT` markers draw over the background. After the native ignition command, the central threat is replaced by the native `CLEAR` state. |
| Layering | Every captured frame draws its dedicated background before the first native grid cell. Native danger regions, access highlights, props, actors and HUD remain above it. Assertions prove draw order and marker presence; absence of painted interactive duplicates requires visual review of the bitmap. |
| Freeman | Both the body and timeline portrait in scene 50103 use `freeman-hev-mark-iv-source-scene-2026-12-14.png`. No global `freeman.png` image appears in those captures. Outside this scene context, the global selector still returns `freeman.png`; the global hero data is unchanged. |
| Freeman atlas alpha | The final 4 × 4 atlas was inspected composited over a checkerboard. Sixteen poses remain inside their cells; heads, hands and boots are intact, with no opaque background around them. The composite is a review aid made from the untouched runtime PNG. |
| Sarii | The actual companion renderer uses the new motion atlas. The dog walks along the native orthogonal route, arrives beside Naru and then routes around the bog to the opposite bank. It remains a mission companion; each scene still has exactly one playable hero. |
| Movement cost labels | The final captures include the source-scene adjustment that places AP costs in the upper-right corner of accessible cells. In the initial, first-arrival and opposite-bank Prey captures, `SARII` remains readable below the paws and `HERB` stays separate from its AP cost. This resolves the AP/name overlap observed in the first review run at this logical resolution. |

### Scale and ground anchors

Measurements use visible source pixels with alpha greater than 12 and the production draw transforms, not the transparent extent of the sprite quad.

| Subject / captured state | Visible height | Visible feet relative to the native actor anchor |
| --- | ---: | ---: |
| Ripley, initial | 56.50 px | +2.88 px |
| Ripley, active | 59.17 px | +3.01 px |
| Freeman, initial | 58.85 px | +2.35 px |
| Freeman, active | 61.99 px | +2.51 px |
| Sarii, idle | 31.72 px | Paw anchor follows the companion cell |
| Sarii, captured walk frame | 27.19 px | Same native paw baseline |

Across the captured states, Sarii's visible height is approximately 0.47–0.55 of Naru's visible height. The label anchor stays exactly **8 px below the declared paw anchor**, approximately 7.86 px below the last visible alpha pixel. The walking pose naturally lowers the visible head/back silhouette; the renderer preserves a common atlas scale.

## Native clock and follow evidence

The fixture supplies deterministic 60 Hz timestamps to the production `createFixedStepClock`, calls the real `engine.update()` for each returned step and draws the real scene after each frame. It does not interpolate companion positions in the test. Native actions use `handleCellClick`, `triggerSourceSceneAction` and `aimSourceSceneMask`; the fixture does not insert completed-command flags or force mission state.

After the native `sarii_hatchet` action, the middle capture records Sarii at `(1.5, 4)` with `moving: true` and companion animation tick 12. The engine is then paused for 90 frame timestamps, equivalent to 1.5 seconds at the controlled rate. The game animation tick and entire companion presentation remain unchanged. **The middle and paused PNGs have exactly the same SHA-256.** The first resumed draw also preserves that pose, without catching up elapsed pause time.

The first arrival is `(4, 3)`. After the bog interaction and Naru's move to the opposite bank, Sarii arrives at `(7, 5)`. All 446 recorded samples satisfy orthogonal movement, a maximum advance of one twenty-fourth of a cell per rendered fixed step, and exclusion of bog cell `(6, 4)`. This verifies the actual sampler in the native scene; it is not a browser pause-overlay test or a complete campaign playthrough.

The captures stop at the documented command states. They do not execute every remaining command or complete each encounter; no final victory is inferred from this rendering review.

## Captures and machine-readable evidence

| Scene | Captures | Native commands completed |
| --- | --- | --- |
| Narcissus 50102 | [Initial](narcissus-initial-1040x460.png), [active](narcissus-active-1040x460.png) | `suit`, `grappleGun`, `harness`, `flush`, `hatch` |
| Blast Pit 50103 | [Initial](blast-pit-initial-1040x460.png), [active after ignition](blast-pit-active-1040x460.png) | `oxygen`, `fuel`, `power`, `screen`, `ignite` |
| Prey 50106 | [Initial](prey-initial-1040x460.png), [walk middle](prey-walk-middle-1040x460.png), [paused](prey-walk-paused-1040x460.png), [first arrival](prey-walk-arrived-1040x460.png), [active](prey-active-1040x460.png), [bog detour arrival](prey-bog-detour-1040x460.png) | `herb`, `bait`, `flintlock`, `take_mask`, `set_mask`, `aim_mask`, `sarii_hatchet`, `bog` |

- [Freeman atlas on checkerboard](freeman-mark-iv-alpha-review.png): all sixteen source poses, with review cell borders and numbers.
- [runtime-review.json](runtime-review.json): image hashes, asset ownership paths, source crops, native draw events, label positions, silhouettes, global-template checks, commands and companion trace.
- [render-native.mjs](render-native.mjs): reproducible harness, confined to this audit directory.

## Known visual and coverage limits

- **Ripley's pressure suit is missing.** The `suit` command completes normally, but the captured character retains the existing global 1979 Ripley atlas. This review does not certify a matching Narcissus pressure-suit appearance.
- **Blast Pit's tentacles remain procedural.** Their native disappearance after ignition works, but their current shapes and colors are not a reference-approved animated creature reconstruction.
- **Unmasked Feral remains `ART PENDING`.** After `take_mask`, the intentional locator replaces the masked body. Its multiline label is crowded near the aiming-mask/bog markers.
- The runtime initially and finally captured here does not exercise every Freeman pose as an engine state. The checkerboard review inspects all sixteen packed poses; the scene captures specifically prove context selection, body/portrait rendering and feet alignment in the recorded states.
- Image and geometry evidence is local/native. It does not certify browser loading, publication, exact source-camera matching, voice, soundtrack or complete 1:1 fidelity.

## Reproduce

The repository's normal dependencies and the selected canonical assets must be present. `@napi-rs/canvas` must be resolvable by Node, either normally or through `NODE_PATH`; it is not added as a product dependency. Asset resolution uses `listAssetSourceEntries()` and the real DLC ownership registry. In the reviewed checkout, inventory came from the Git index. The script does not fetch files, install assets or change runtime code.

From the repository root:

```bash
node docs/audits/source-scene-continuation-2026-12-14/render-native.mjs --check-inputs
node docs/audits/source-scene-continuation-2026-12-14/render-native.mjs
```

For a selected subset, append `--scenes=50102,50106`. A subset run replaces `runtime-review.json` with that subset; the committed review covers all three scenes. Every normal run overwrites only the selected captures and its report in this directory. The Freeman atlas composite is reproduced when scene 50103 is selected. This README records the separate visual inspection of the resulting evidence.
