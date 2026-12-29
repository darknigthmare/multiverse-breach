import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import {
  alphaBounds, applyPalette, createPaletteAtlasMask, createPaletteMask,
  hueDistance, hsvToRgb, paletteMaskPixels, parsePaletteColor,
  resolveAtlasPaletteProfile, resolvePaletteSource, rgbToHsv
} from '../../docs/dev/art-review/workshopPalette.js';

const configuration = JSON.parse(await readFile(new URL('../../docs/dev/art-review/palette-presets.json', import.meta.url), 'utf8'));
const pixels = rows => new Uint8ClampedArray(rows.flat());
const pixelAt = (buffer, width, x, y) => [...buffer.slice((y * width + x) * 4, (y * width + x + 1) * 4)];

test('hue selection wraps around red while primary colors round-trip', () => {
  assert.ok(hueDistance(0.99, 0.01) < 0.021);
  assert.equal(hueDistance(0, 0.5), 0.5);
  for (const input of [[255, 0, 0], [0, 255, 0], [0, 0, 255], [128, 128, 128], [210, 83, 37]]) {
    const hsv = rgbToHsv(...input);
    assert.deepEqual(hsvToRgb(hsv.h, hsv.s, hsv.v), input);
  }
  assert.throws(() => parsePaletteColor('red'), /six chiffres/);
  assert.throws(() => parsePaletteColor('#ff0000;background:black'), /six chiffres/);
});

test('red fabric palette preserves white laces, black soles, alpha and original buffer', () => {
  const source = pixels([[230, 25, 30, 255], [244, 241, 238, 255], [9, 8, 8, 255], [240, 16, 22, 126], [222, 11, 12, 0]]);
  const before = new Uint8ClampedArray(source);
  const mask = createPaletteMask(source, 5, 1, configuration.masks['crash-red-fabric']);
  const output = applyPalette(source, 5, 1, mask, { color: '#356dc8' });
  assert.ok(mask.weights[0] > 0.99 && mask.weights[3] > 0.99);
  assert.equal(mask.weights[1], 0); assert.equal(mask.weights[2], 0); assert.equal(mask.weights[4], 0);
  assert.ok(output[2] > output[0], 'red fabric becomes blue');
  assert.deepEqual(pixelAt(output, 5, 1, 0), pixelAt(source, 5, 1, 0));
  assert.deepEqual(pixelAt(output, 5, 2, 0), pixelAt(source, 5, 2, 0));
  assert.deepEqual(pixelAt(output, 5, 4, 0), pixelAt(source, 5, 4, 0));
  assert.equal(output[3 * 4 + 3], 126);
  assert.deepEqual(source, before);
  assert.notStrictEqual(output, source);
});

test('warm golden highlights in the red fabric follow its tint without selecting cream laces', () => {
  const source = pixels([[255, 173, 85, 255], [238, 219, 193, 255], [115, 83, 63, 255]]);
  const mask = createPaletteMask(source, 3, 1, configuration.masks['crash-red-fabric']);
  assert.ok(mask.weights[0] > 0.99);
  assert.equal(mask.weights[1], 0); assert.equal(mask.weights[2], 0);
  const result = applyPalette(source, 3, 1, mask, { color: '#5479d5' });
  assert.ok(result[2] > result[0]);
  assert.deepEqual(pixelAt(result, 3, 1, 0), pixelAt(source, 3, 1, 0));
});

test('white shell material acquires tint while dark braces and colored skin stay unchanged', () => {
  const source = pixels([[235, 235, 232, 255], [16, 17, 18, 255], [186, 128, 91, 255], [126, 128, 130, 255]]);
  const mask = createPaletteMask(source, 4, 1, configuration.masks['portal-white-shell']);
  const output = applyPalette(source, 4, 1, mask, { color: '#35a778' });
  assert.ok(mask.weights[0] > 0.99);
  assert.equal(mask.weights[1], 0); assert.equal(mask.weights[2], 0);
  assert.ok(output[1] > output[0] && output[1] > output[2], 'neutral white shell receives green hue');
  assert.deepEqual(pixelAt(output, 4, 1, 0), pixelAt(source, 4, 1, 0));
  assert.deepEqual(pixelAt(output, 4, 2, 0), pixelAt(source, 4, 2, 0));
  assert.ok(mask.weights[3] > 0 && mask.weights[3] < 1, 'feathered mid-tone boundary');
});

test('clothing polygon is relative to alpha silhouette and excludes identical-color face and hands', () => {
  const width = 24, height = 32, source = new Uint8ClampedArray(width * height * 4);
  for (let y = 2; y < 30; y++) for (let x = 4; x < 20; x++) source.set([209, 94, 29, 255], (y * width + x) * 4);
  const bounds = alphaBounds(source, width, height);
  assert.deepEqual(bounds, { x: 4, y: 2, width: 16, height: 28 });
  const mask = createPaletteMask(source, width, height, configuration.masks['chell-orange-cloth']);
  assert.equal(mask.weights[5 * width + 12], 0, 'same warm color in face zone is excluded');
  assert.equal(mask.weights[17 * width + 4], 0, 'hand outside garment polygon is excluded');
  assert.equal(mask.weights[28 * width + 12], 0, 'calves below garment polygon are excluded');
  assert.ok(mask.weights[17 * width + 12] > 0.99, 'orange torso garment region is selected');
  const result = applyPalette(source, width, height, mask, { color: '#7c57c9' });
  assert.deepEqual(pixelAt(result, width, 12, 5), pixelAt(source, width, 12, 5));
  assert.deepEqual(pixelAt(result, width, 4, 17), pixelAt(source, width, 4, 17));
  assert.notDeepEqual(pixelAt(result, width, 12, 17), pixelAt(source, width, 12, 17));
});

test('atlas frames receive independent garment regions, excluding each head and unused cells', () => {
  const width = 40, height = 20, source = new Uint8ClampedArray(width * height * 4);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) source.set([210, 92, 24, 255], (y * width + x) * 4);
  const maskConfig = { ...configuration.masks['chell-orange-cloth'], polygon: [[0.25, 0.4], [0.75, 0.4], [0.75, 0.8], [0.25, 0.8]] };
  const mask = createPaletteAtlasMask(source, width, height, maskConfig, { columns: 4, rows: 1, frames: 3 });
  for (const x of [5, 15, 25]) {
    assert.ok(mask.weights[12 * width + x] > 0.99, `frame garment at ${x}`);
    assert.equal(mask.weights[2 * width + x], 0, `frame head at ${x}`);
  }
  assert.equal(mask.weights[12 * width + 35], 0, 'undeclared fourth cell remains untouched');
  assert.equal(mask.frameBounds.length, 3);
  assert.throws(() => createPaletteAtlasMask(source, width, height, maskConfig, { columns: 3, rows: 1 }), /Disposition/);
});

test('original reset restores exact bytes and mask display preserves partial transparency', () => {
  const source = pixels([[230, 25, 30, 255], [230, 25, 30, 128], [230, 25, 30, 0]]);
  const mask = createPaletteMask(source, 3, 1, configuration.masks['crash-red-fabric']);
  const original = applyPalette(source, 3, 1, mask, { mode: 'original' });
  assert.deepEqual(original, source); assert.notStrictEqual(original, source);
  const display = paletteMaskPixels(source, 3, 1, mask);
  assert.equal(display[3], 255); assert.equal(display[7], 128); assert.equal(display[11], 0);
  assert.ok(mask.coverage > 0.99);
});

test('empty image and invalid mask/layout dimensions are handled without fabricating coverage', () => {
  const source = new Uint8ClampedArray(16);
  const mask = createPaletteMask(source, 2, 2, configuration.masks['crash-red-fabric']);
  assert.equal(mask.coverage, 0); assert.equal(mask.bounds, null); assert.equal(mask.selectedPixels, 0);
  assert.throws(() => createPaletteMask(source, 2, 3, configuration.masks['crash-red-fabric']), /RGBA/);
  assert.throws(() => createPaletteMask(source, 2, 2, { mode: 'chromatic', hue: 0, hueRadius: 0 }), /teinte/);
  assert.throws(() => applyPalette(source, 2, 2, { ...mask, width: 3 }, { color: '#f0f0f0' }), /incompatible/);
  assert.throws(() => createPaletteAtlasMask(source, 2, 2, configuration.masks['crash-red-fabric'], { columns: 2, rows: 2, frames: 5 }), /Disposition/);
});

test('source resolution never treats an absent, unreviewed or grouped image as ready equipment', () => {
  const asset = configuration.assets.find(asset => asset.id === 'portal-shoe-left');
  const absent = resolvePaletteSource(asset, { families: [{ id: 'portal', components: {} }] });
  assert.equal(absent.src, 'assets/portal/prop.png'); assert.equal(absent.fallbackUsed, true); assert.equal(absent.runtimePreviewAllowed, false);
  const unreviewed = resolvePaletteSource(asset, { families: [{ id: 'portal', components: { 'shoe-left': { status: 'generated', src: asset.src, technicalReady: false, runtimePreviewAllowed: false } } }] });
  assert.equal(unreviewed.src, asset.src); assert.equal(unreviewed.availableAsSeparateComponent, true); assert.equal(unreviewed.componentTechnicalReady, false); assert.equal(unreviewed.runtimePreviewAllowed, false);
  const ready = resolvePaletteSource(asset, { families: [{ id: 'portal', components: { 'shoe-left': { status: 'generated', src: asset.src, technicalReady: true, runtimePreviewAllowed: true } } }] });
  assert.equal(ready.runtimePreviewAllowed, true);
  assert.equal(ready.fallbackUsed, false);
});

test('skin exclusions apply to their own atlas frame without erasing the other frame garment', () => {
  const width = 20, height = 20, source = new Uint8ClampedArray(width * height * 4);
  for (let pixel = 0; pixel < width * height; pixel++) source.set([210, 92, 24, 255], pixel * 4);
  const maskConfig = { ...configuration.masks['chell-orange-cloth'], polygon: [[0.2, 0.4], [0.9, 0.4], [0.9, 0.8], [0.2, 0.8]], frameExclusions: { 1: [[[0.5, 0.4], [0.9, 0.4], [0.9, 0.65], [0.5, 0.65]]] } };
  const mask = createPaletteAtlasMask(source, width, height, maskConfig, { columns: 2, rows: 1, frames: 2 });
  assert.ok(mask.weights[10 * width + 6] > 0.99);
  assert.equal(mask.weights[10 * width + 16], 0);
  assert.ok(mask.weights[14 * width + 16] > 0.99);
});

test('reviewed atlas mask profiles require the exact source SHA, source path and grid', () => {
  const sourceSha256 = 'a'.repeat(64), sourcePath = 'assets/portal/animation/chell-walk.png';
  const profile = { sourceSha256, columns: 4, rows: 1, frames: 4, frameExclusions: {} };
  const asset = { universeId: 'portal', atlasProfiles: [profile] };
  const manifest = { families: [{ id: 'portal', animation: { src: sourcePath, sha256: sourceSha256 } }] };
  assert.strictEqual(resolveAtlasPaletteProfile(asset, manifest, sourcePath, { columns: 4, rows: 1, frames: 4 }), profile);
  assert.equal(resolveAtlasPaletteProfile(asset, manifest, sourcePath, { columns: 2, rows: 1, frames: 2 }), null);
  assert.equal(resolveAtlasPaletteProfile(asset, manifest, 'assets/portal/sprite.png', { columns: 4, rows: 1, frames: 4 }), null);
  const changed = { families: [{ id: 'portal', animation: { src: sourcePath, sha256: 'b'.repeat(64) } }] };
  assert.equal(resolveAtlasPaletteProfile(asset, changed, sourcePath, { columns: 4, rows: 1, frames: 4 }), null);
});
