import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { getSpriteSheetLayout } from '../src/game/spriteAssets.js';
import { loadRecordedStaticSpriteDeliveries } from './recordedStaticSpriteDelivery.mjs';

const rootFile = relative => new URL(`../${relative}`, import.meta.url);
const key = 'boss:godzilla-the-animated-series-crustaceous-rex';
const output = '/sprites/generated/bosses/godzilla-the-animated-series/crustaceous-rex.png';
const receiptPath = 'docs/assets/CRUSTACEOUS_REX_STATIC_2026-10-29.json';
const manifest = JSON.parse(await readFile(rootFile('public/sprites/generated/sprite-manifest.json'), 'utf8'));
const previous = manifest.entries.find(entry => `${entry.kind}:${entry.id}` === key);
const receipt = JSON.parse(await readFile(rootFile(receiptPath), 'utf8'));
const image = await readFile(rootFile(`public${output}`));
const proposed = (await readFile(rootFile('public/sprites/generated/openai-sprite-prompts.jsonl'), 'utf8'))
  .split(/\r?\n/u).filter(Boolean).map(line => JSON.parse(line))
  .find(entry => `${entry.kind}:${entry.id}` === key);

const load = overrides => loadRecordedStaticSpriteDeliveries({
  entries: [structuredClone(proposed)],
  previousManifest: { entries: [structuredClone(previous)] },
  readReceipt: async relative => {
    assert.equal(relative, receiptPath);
    return JSON.parse(await readFile(rootFile(relative), 'utf8'));
  },
  readImage: async source => {
    assert.equal(source, output);
    return readFile(rootFile(`public${source}`));
  },
  getSpriteSheetLayout,
  ...overrides
});

test('real C-Rex delivery keeps one frame and its receipt while the future prompt remains sixteen poses', async () => {
  assert.ok(proposed && previous, 'the real catalog and delivered manifest contain C-Rex');
  const entries = [structuredClone(proposed)];
  const queueBefore = entries.map(entry => JSON.stringify(entry)).join('\n') + '\n';
  assert.deepEqual(proposed.frame, { width: 256, height: 256, columns: 4, rows: ['idle', 'run', 'attack', 'hit'] });
  assert.match(proposed.prompt, /4 columns x 4 rows/);
  const delivered = (await load({ entries })).get(key);
  assert.deepEqual(delivered.frame, { width: 1254, height: 1254, columns: 1, rows: ['idle'] });
  assert.equal(delivered.available, true);
  assert.equal(delivered.provenanceStatus, 'recorded-static-imagegen');
  assert.equal(delivered.provenanceRecord, receiptPath);
  assert.equal(delivered.outputSha256, receipt.image.sha256);
  assert.equal(delivered.generationId, receipt.generation.generationId);
  assert.equal(delivered.spritePrompt, receipt.generation.prompt);
  assert.equal(delivered.frameCount, 1);
  assert.equal(delivered.animated, false);
  assert.equal(delivered.animationStatus, 'pending');
  assert.equal(delivered.canonicalFidelityApproved, false);
  assert.equal(delivered.exactOneToOneStatus, 'unverified');
  assert.deepEqual(delivered.renderTrim, { bottom: 69 });
  assert.equal(Object.hasOwn(delivered, 'prompt'), false, 'the proof does not rewrite a future-generation prompt');
  assert.equal(entries.map(entry => JSON.stringify(entry)).join('\n') + '\n', queueBefore);
});

test('other entries are not promoted or reinterpreted from their filename or one-frame geometry', async () => {
  const entries = [structuredClone(proposed), { kind: 'stage', id: 'existing-stage', output: '/stage.png', frame: { type: 'environment' }, prompt: 'unchanged' }];
  const before = structuredClone(entries);
  const prior = { ...structuredClone(previous), provenanceStatus: 'legacy-openai-declared' };
  const deliveries = await load({ entries, previousManifest: { entries: [prior] },
    readReceipt: () => assert.fail('an unproven static receipt must not be read'),
    readImage: () => assert.fail('an unproven static image must not be read') });
  assert.equal(deliveries.size, 0);
  assert.deepEqual(entries, before);
});

test('a changed image is rejected instead of losing the recorded static delivery', async () => {
  const changed = Buffer.from(image);
  changed[changed.length - 1] ^= 1;
  await assert.rejects(load({ readImage: async () => changed }), /image hash mismatch/);
});

const receiptFailures = [
  ['different actor', value => { value.id = 'different-actor'; }, /id mismatch/],
  ['different image path', value => { value.output = '/sprites/generated/bosses/other.png'; }, /output mismatch/],
  ['unrecorded provider', value => { value.generation.provider = 'unknown'; }, /provider mismatch/],
  ['changed prompt', value => { value.generation.prompt += '\nchanged'; }, /prompt hash mismatch/],
  ['different generation', value => { value.generation.generationId = 'exec-other'; }, /identifier mismatch/],
  ['incorrect image dimensions', value => { value.image.width = 1024; }, /dimensions mismatch/],
  ['incorrect source facing', value => { value.layout.sourceFacing = 'left'; }, /source facing mismatch/],
  ['incorrect source rectangle', value => { value.layout.sourceRectangle.height -= 1; }, /source rectangle mismatch/],
  ['animation claimed complete', value => { value.animationStatus = 'complete'; }, /claims completed animation/],
  ['unverified fidelity claimed approved', value => { value.canonicalFidelityApproved = true; }, /artistic approval/]
];
for (const [label, change, error] of receiptFailures) {
  test(`static receipt rejects ${label}`, async () => {
    const changed = structuredClone(receipt);
    change(changed);
    await assert.rejects(load({ readReceipt: async () => changed }), error);
  });
}

test('runtime atlas or trim changes cannot silently reuse the old static receipt', async () => {
  await assert.rejects(load({ getSpriteSheetLayout: () => ({ columns: 4, rows: 4 }) }), /layout is not 1x1/);
  await assert.rejects(load({ getSpriteSheetLayout: () => ({ ...getSpriteSheetLayout(output), trim: { bottom: 68 } }) }), /render trim mismatch/);
  await assert.rejects(load({ getSpriteSheetLayout: () => ({ ...getSpriteSheetLayout(output), sourceFacing: 'left' }) }), /source facing mismatch/);
});

test('identity/output conflicts and unsafe receipt paths fail before reading proof files', async () => {
  const noRead = {
    readReceipt: () => assert.fail('invalid identity/path must fail before reading the receipt'),
    readImage: () => assert.fail('invalid identity/path must fail before reading the image')
  };
  await assert.rejects(load({ ...noRead, entries: [] }), /missing or duplicate current\/recorded identity/);
  await assert.rejects(load({ ...noRead, entries: [proposed, proposed] }), /missing or duplicate current\/recorded identity/);
  await assert.rejects(load({ ...noRead, previousManifest: { entries: [previous, previous] } }), /missing or duplicate current\/recorded identity/);
  await assert.rejects(load({ ...noRead, entries: [{ ...proposed, output: '/sprites/generated/bosses/new-asset.png' }] }), /current output or universe mismatch/);
  await assert.rejects(load({ ...noRead, previousManifest: { entries: [{ ...previous, provenanceRecord: 'docs/assets/../../outside.json' }] } }), /invalid receipt path/);
});

test('a missing proof file rejects the reconstruction rather than falling back to default metadata', async () => {
  await assert.rejects(load({ readReceipt: async () => { throw Object.assign(new Error('missing static receipt'), { code: 'ENOENT' }); } }), /missing static receipt/);
});

test('a malformed existing manifest cannot be treated as an empty delivery history', async () => {
  for (const previousManifest of [null, {}, { entries: null }, { entries: {} }]) {
    await assert.rejects(load({ previousManifest }), /entries must be an array/);
  }
});
