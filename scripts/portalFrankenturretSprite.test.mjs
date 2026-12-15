import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import sharp from 'sharp';
import { ENEMIES_DB } from '../src/game/enemies.js';
import { getEnemySpriteSheetSrc, getSpriteFrameForLayout, getSpriteSheetLayout } from '../src/game/spriteAssets.js';
import { loadRecordedStaticSpriteDeliveries } from './recordedStaticSpriteDelivery.mjs';

const output = '/sprites/generated/bosses/portal/frankenturret-cube.png';
const atRoot = path => new URL(`../${path}`, import.meta.url);
const sourcePath = 'DLC/Portal/assets/sprites/generated/bosses/portal/frankenturret-cube.png';
const provenancePath = 'docs/assets/FRANKENTURRET_STATIC_2026-12-15.json';
const bytes = await readFile(atRoot(sourcePath));
const metadata = await sharp(bytes, { failOn: 'error' }).metadata();
const { data, info } = await sharp(bytes).raw().toBuffer({ resolveWithObject: true });
const states = ['idle', 'run', 'attack', 'defense', 'support', 'special', 'hit', 'dead'];
const actor = ENEMIES_DB.Portal.monsters.find(entry => entry.name === 'Frankenturret Cube');

test('Frankenturret is a real single-frame RGBA PNG published from its canonical DLC bytes', async () => {
  assert.equal(metadata.format, 'png');
  assert.equal(metadata.width, 1254);
  assert.equal(metadata.height, 1254);
  assert.equal(metadata.channels, 4);
  assert.equal(metadata.hasAlpha, true);
  assert.equal(metadata.pages || 1, 1);
  assert.equal(bytes.length, 832328);
  assert.equal(createHash('sha256').update(bytes).digest('hex'), '3bb56b7d39cad638be4fbf182ef47814276ca8ea17364d9bfcb95336de6c593a');
  assert.deepEqual(await readFile(atRoot(`public${output}`)), bytes);
});

test('the static crop preserves every meaningful alpha pixel and grounds the feet', () => {
  const bounds = { left: info.width, top: info.height, right: 0, bottom: 0 };
  let visiblePixels = 0;
  let fullyTransparentPixels = 0;
  let maximumAlphaOutside = 0;
  const sourceHeight = info.height - getSpriteSheetLayout(output).trim.bottom;
  for (let y = 0; y < info.height; y += 1) for (let x = 0; x < info.width; x += 1) {
    const alpha = data[(y * info.width + x) * info.channels + 3];
    if (alpha === 0) fullyTransparentPixels += 1;
    if (y >= sourceHeight) maximumAlphaOutside = Math.max(maximumAlphaOutside, alpha);
    if (alpha <= 1) continue;
    visiblePixels += 1;
    bounds.left = Math.min(bounds.left, x);
    bounds.top = Math.min(bounds.top, y);
    bounds.right = Math.max(bounds.right, x + 1);
    bounds.bottom = Math.max(bounds.bottom, y + 1);
  }
  assert.equal(visiblePixels, 364452);
  assert.equal(fullyTransparentPixels, 1203878);
  assert.deepEqual(bounds, { left: 240, top: 171, right: 1008, bottom: 1120 });
  assert.equal(sourceHeight - bounds.bottom, 24);
  assert.ok(maximumAlphaOutside <= 1, 'only negligible alpha-1 fringe can be outside the source rectangle');
});

test('the current Portal roster and all animation states select one complete static frame', () => {
  assert.ok(actor);
  assert.equal(ENEMIES_DB.Portal.monsters.filter(entry => entry.name === actor.name).length, 1);
  assert.equal(getEnemySpriteSheetSrc({ ...actor, universe: 'Portal' }), output);
  assert.equal(actor.incarnation, 'Portal 2 (2011) — Wheatley turret-cube hybrid');
  assert.equal(actor.referenceUrl, 'https://theportalwiki.com/wiki/File:Portal2_MonsterTurret_b.png');
  for (const source of [output, `https://multiverse.test${output}?v=static`]) {
    const layout = getSpriteSheetLayout(source);
    assert.equal(layout.columns, 1);
    assert.equal(layout.rows, 1);
    assert.equal(layout.sourceFacing, 'left');
    for (const state of states) for (const time of [0, 9, 39, 400]) {
      assert.deepEqual(getSpriteFrameForLayout(state, time, layout), { row: 0, col: 0, trim: { bottom: 110 } });
    }
  }
});

test('the actual generation receipt preserves the static delivery and source facing when future animation prompts are rebuilt', async () => {
  const receipt = JSON.parse(await readFile(atRoot(provenancePath), 'utf8'));
  const manifest = JSON.parse(await readFile(atRoot('public/sprites/generated/sprite-manifest.json'), 'utf8'));
  const availability = JSON.parse(await readFile(atRoot('public/sprites/generated/sprite-availability.json'), 'utf8'));
  const matches = manifest.entries.filter(entry => entry.output === output);
  assert.equal(matches.length, 1);
  const recorded = matches[0];
  assert.equal(recorded.id, 'portal-frankenturret-cube');
  assert.equal(recorded.kind, 'enemy');
  assert.equal(recorded.referenceUrl, actor.referenceUrl);
  assert.equal(recorded.visualAnchor, actor.visualAnchor);
  assert.equal(recorded.provenanceRecord, provenancePath);
  const indexed = availability.groups.filter(group => group.outputs.includes(output));
  assert.equal(indexed.length, 1);
  assert.equal(indexed[0].source, 'openai');
  const preserved = await loadRecordedStaticSpriteDeliveries({
    entries: [{ ...recorded, frame: { width: 256, height: 256, columns: 4, rows: ['idle', 'run', 'attack', 'hit'] }, spritePrompt: 'Future animation proposal' }],
    previousManifest: { entries: [recorded] },
    readReceipt: path => {
      assert.equal(path, provenancePath);
      return receipt;
    },
    readImage: requestedOutput => {
      assert.equal(requestedOutput, output);
      return bytes;
    },
    getSpriteSheetLayout
  });
  assert.equal(preserved.size, 1);
  const delivered = preserved.get('enemy:portal-frankenturret-cube');
  assert.ok(delivered);
  assert.deepEqual(delivered.frame, { width: 1254, height: 1254, columns: 1, rows: ['idle'] });
  assert.equal(delivered.sourceFacing, 'left');
  assert.equal(delivered.frameCount, 1);
  assert.equal(delivered.animated, false);
  assert.equal(delivered.animationStatus, 'pending');
  assert.equal(delivered.canonicalFidelityApproved, false);
  assert.equal(delivered.exactOneToOneStatus, 'unverified');
  assert.equal(delivered.spritePrompt, receipt.generation.prompt);
  assert.deepEqual(delivered.renderTrim, { bottom: 110 });
});

test('the production draw routine orients the left-facing source toward either target without changing default sources', async () => {
  const renderer = await readFile(atRoot('src/game/renderer.js'), 'utf8');
  const start = renderer.indexOf('const drawGeneratedSpriteSheet = ');
  const end = renderer.indexOf('export class ParticleSystem', start);
  assert.ok(start >= 0 && end > start, 'production renderer extraction markers');
  const normalOutput = '/sprites/generated/bosses/test/default-facing.png';
  const leftImage = { currentSrc: `https://multiverse.test${output}`, src: output, complete: true, naturalWidth: 1254, naturalHeight: 1254 };
  const normalImage = { currentSrc: normalOutput, src: normalOutput, complete: true, naturalWidth: 1024, naturalHeight: 1024 };
  const draw = new Function('getFirstAvailableSpriteSheet', 'getSpriteSheetLayout', 'getSpriteFrameForLayout', 'drawMirelleItemVfx',
    `${renderer.slice(start, end)}\nreturn drawGeneratedSpriteSheet;`)(
    src => ({ status: 'ready', image: src === output ? leftImage : normalImage }),
    getSpriteSheetLayout, getSpriteFrameForLayout, () => {}
  );
  const near = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-8, `${actual} != ${expected}`);
  for (const height of [48, 96, 126]) for (const facing of [-1, 1]) for (const state of states) {
    for (const source of [output, normalOutput]) {
      const calls = [];
      const context = {
        save() {}, restore() {},
        translate: (...args) => calls.push(['translate', ...args]),
        scale: (...args) => calls.push(['scale', ...args]),
        drawImage: (...args) => calls.push(['drawImage', ...args])
      };
      assert.equal(draw(context, 250, 300, { ...actor, universe: 'Portal', state, spriteSource: source }, 39,
        facing, height, getEnemySpriteSheetSrc, () => assert.fail('already loaded')), 'drawn');
      assert.deepEqual(calls[0], ['translate', 250, 300]);
      assert.deepEqual(calls[1], ['scale', source === output ? -facing : facing, 1]);
      const [, actualImage, sx, sy, sw, sh, dx, dy, dw, dh] = calls[2];
      assert.equal(context.imageSmoothingEnabled, false);
      assert.equal(context.filter, 'none');
      near(dx, -dw / 2);
      near(dw / sw, dh / sh);
      near(dh, height);
      if (source === output) {
        assert.equal(actualImage, leftImage);
        assert.deepEqual([sx, sy, sw, sh], [0, 0, 1254, 1144]);
        near(dy + 1120 * dh / sh, 0);
      } else {
        assert.equal(actualImage, normalImage);
        assert.equal(sw, 256);
        assert.equal(sh, 256);
      }
    }
  }
});
