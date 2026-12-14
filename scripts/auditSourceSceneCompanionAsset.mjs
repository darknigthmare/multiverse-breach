import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createAssetSourceResolver } from './assetSourceResolver.mjs';
import { inspectReferencedCharacterPng } from './installReferencedCharacterImages.mjs';
import { SARII_SOURCE_SCENE_ANIMATION, SARII_SOURCE_SCENE_VISUAL } from '../src/game/sourceSceneCompanionVisuals.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');

// Reuse the character packer's pixel checks without declaring the narrative
// dog a hero/boss. This validates bytes and playback geometry, not film fidelity.
export async function auditSourceSceneCompanionAsset() {
  const record = JSON.parse(await readFile(path.join(root, 'docs/audits/sarii-prey-motion-2026-12-14.json'), 'utf8'));
  const resolveSource = createAssetSourceResolver(root);
  const animation = SARII_SOURCE_SCENE_ANIMATION;
  assert.equal(record.kind, 'non-combat-companion');
  assert.equal(record.id, SARII_SOURCE_SCENE_VISUAL.propId);
  assert.equal(record.stageId, SARII_SOURCE_SCENE_VISUAL.stageId);
  assert.equal(record.output, animation.assetPath);
  assert.equal(record.canonicalFidelityApproved, false);
  assert.equal(record.review.canonicalFidelityApproved, false);
  const bytes = await readFile(path.join(root, resolveSource(record.output, 'Prey')));
  const seed = await readFile(path.join(root, resolveSource(record.seed.output, 'Prey')));
  assert.equal(sha256(bytes), record.image.sha256);
  assert.equal(bytes.length, record.image.bytes);
  assert.equal(sha256(seed), record.seed.sha256);
  assert.equal(record.seed.output, SARII_SOURCE_SCENE_VISUAL.assetPath);
  const geometry = await inspectReferencedCharacterPng(bytes);
  for (const key of ['nonemptyCells', 'minimumGuard', 'visiblePixelsByCell', 'visibleFootBaselinesByCell']) {
    assert.deepEqual(geometry[key], record.processing[key], `Packed image changed: ${key}`);
  }
  assert.equal(geometry.nonemptyCells, 16);
  assert.equal(record.processing.sourceVisiblePixels, record.processing.assignedVisiblePixels);
  assert.equal(record.frames.columns, animation.columns);
  assert.equal(record.frames.rows, animation.rows);
  assert.deepEqual(record.frames.idle, animation.idleFrames);
  assert.deepEqual(record.frames.walk, animation.walkFrames);
  assert.ok(geometry.visibleFootBaselinesByCell.every(value => value === animation.feetY * animation.frameSize));
  const tallestIdle = Math.max(...record.frames.bounds.filter(frame => animation.idleFrames.includes(frame.cell))
    .map(frame => frame.bottom - frame.top + 1));
  assert.equal(animation.referenceHeight, tallestIdle);
  return { verified: 1, nonemptyCells: 16, idleFrames: 4, walkFrames: 8, reservedFrames: 4,
    kind: record.kind, canonicalFidelityApproved: false };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  auditSourceSceneCompanionAsset().then(result => console.log(JSON.stringify(result)))
    .catch(error => { console.error(error.message); process.exitCode = 1; });
}
