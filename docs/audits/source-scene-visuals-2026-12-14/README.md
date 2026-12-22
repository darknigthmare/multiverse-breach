# Source scene visual runtime review — 2026-12-14

## Result and scope

The dedicated **Sulaco 50101** and **Prey 50106** backgrounds pass a visual review of framing and layer order at the actual **1040 × 460** logical Canvas resolution. The captures execute the production `drawSourceSceneBackdrop` and `EngineTactics.draw`, with native scene definitions, real sprites where available and native mission commands.

The capture renderer is `@napi-rs/canvas` Canvas2D. **This is not a browser test.** Playwright's Chromium executable was unavailable; the system Chromium launcher also points to an absent binary. Browser download was subsequently blocked by HTTP 403. Browser DOM/CSS, responsive layout, input events and platform font rasterization have not been verified by this fixture.

These are tactical adaptations. Neither the scenery's film geometry nor exact canonical character fidelity is certified by this review. All relevant `canonicalFidelityApproved` fields remain `false`.

## Visual observations

| Area | Observed result |
| --- | --- |
| Sulaco background | Open central and lower metal floor supports the six-row board. Hangar structure remains behind the grid, danger overlays, actor, mission props and tactical HUD. No interactive prop or character is baked into the background. |
| Prey background | Trees frame the edges and upper background. The seven-row board fits the open forest floor. Bog, targeting mask, Naru and Sarii draw over the new image. |
| Image proportions | Both scenery PNGs are 1881 × 836. The production cover crop uses the full width and removes less than 1% vertically at 1040 × 460. It does not stretch the image. |
| Naru | The final capture uses `naru-prey-v2-fidelity-2026-12-14.png`, with its declared 4 × 4 layout. |
| Feral Predator | The pre-existing 1024 × 1024 atlas now uses a 4 × 4 layout. The initial capture shows one pose rather than a composite of sixteen figures. |
| Sarii | The new static image replaces only the companion marker. Its mission label, native follow position and hatchet-return interaction remain intact. Sarii is not added as a fighter. |
| Layering | Grid outlines, danger cells and mission markers stay visible above the scenery. Existing tactical overlays and labels retain their native order. |

### Sarii scale and ground anchor

The original estimate of a 50 px dog against an 80 px Naru was corrected after measuring the real tactical draw. At the initial camera position, Naru's quad is **66.96 px** high. The idle frame's alpha > 12 bounds are `(67,17)–(189,241)` within a 256 px frame, so the visible silhouette is **58.59 px** high.

Sarii's visible height is **32 px**, giving a **0.546** height ratio to Naru. The image keeps its native proportions and uses the measured paw line `1222 / 1254`, top `14 / 1254` and silhouette horizontal centre `(243 + 962) / 2 / 1254`. Its paws stay 3 px above the existing mission-label anchor.

`runtime-review.json` records this calculation from the actual source frame and draw arguments. The dog image remains a referenced static interpretation: reconstructed lower body, feet and hidden tail are not treated as exact source evidence. Its visual status is `close-to-reference`; its canonical approval remains false.

## Captures

- [sulaco-initial-1040x460.png](sulaco-initial-1040x460.png)
- [sulaco-active-1040x460.png](sulaco-active-1040x460.png) — native `loader` command completed.
- [prey-initial-1040x460.png](prey-initial-1040x460.png) — Naru v2, Sarii and correctly sliced masked Feral.
- [prey-active-1040x460.png](prey-active-1040x460.png) — targeting mask aimed, hatchet returned and bog command completed; Sarii follows Naru.
- [runtime-review.json](runtime-review.json) — resource dimensions, draw events, grid/prop positions, completed commands and scale measurement.

## Remaining known limits

- Sulaco requests `/sprites/generated/bosses/aliens/alien-queen.png`, which is absent from the audited Git tree. Its existing cyan procedural fallback is visible. The similarly named bitmap under `bosses/alien/` was inspected and has a drone-like silhouette; no unsupported Queen alias was added.
- After `take_mask`, the existing unmasked Feral `ART PENDING` locator remains. No unmasked character image was invented by this change.
- Sarii has one static pose; independent movement animation and exact film motion are not supplied.
- Native Canvas2D font rendering may differ from a browser. These captures do not cover the React mission panel or a complete pointer/keyboard playthrough.

## Reproduce the capture

Requirements: the normal project dependencies and assets must be present. `@napi-rs/canvas` must also be resolvable by Node, either in the environment or through `NODE_PATH`. This audit-only dependency is not added to the application's runtime package list.

From the repository root:

```bash
node docs/audits/source-scene-visuals-2026-12-14/render-native.mjs
```

The script loads local assets through a minimal image adapter, invokes the production Canvas functions and uses native movement/command APIs. It does not edit gameplay definitions. It overwrites the four captures and `runtime-review.json` in this directory; the written observations in this README are a separate human review of the captured result.

The two scenes are rendered initially and after the documented mission actions. The script asserts background-first layer order, loaded hero/companion images, expected labels and completed native commands. No server, publishing step or browser connection is used.

## Automated verification

The following combined command passed **205 / 205 tests** on the final implementation:

```bash
node --test scripts/sourceSceneCompanionVisuals.test.mjs scripts/sourceSceneVisualAssets.test.mjs scripts/reauditSourceScenes.test.mjs scripts/reauditSourceSceneDlcFactories.test.mjs
```

The 15 new targeted tests cover exact scene and prop identity, custom/suppressed DLC exclusions, asynchronous loading and failure fallback, aspect preservation, Sarii's paw anchor, native label/follow behavior and absence of an extra fighter. The 190 existing tests cover mission routes, source identity, native turn guards, masks, companion actions and DLC factories.

The background and companion descriptors mark only their technical rendering review as `REVIEWED_FOR_RUNTIME`, with method `native-canvas2d-1040x460`. Canonical fidelity remains a separate unresolved status.
