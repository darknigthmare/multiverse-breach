import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { copyFileSync, linkSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { after } from 'node:test';
import { gunzipSync } from 'node:zlib';
import { CG_GITHUB_2333_DELIVERY_METADATA_PINS } from '../cgPublishedDeliveryMetadata.mjs';

const planPath = 'docs/cg/roster-production-2026-10-18.json';
const hash = bytes => createHash('sha256').update(bytes).digest('hex');

// Test-only historical rows from 2333c2c0c524414c6c7ab84ca86d7e3e40c187ac.
// Preserve the old summary, entry lists, overwritten identity/slot fields and
// replaced requests. Reuse unchanged records, including all delivered artwork.
// Reject even a single byte of drift before any amendment is exercised.
export function historicalCgText(root, serialize) {
  const bytes = readFileSync(new URL('./cg-2333-production-delta.json.gz', import.meta.url));
  assert.equal(hash(bytes), 'aac062f83f43a735d243c6fab531189bc96efe0fbb543dc2e487c992f8e0b5bf');
  const prior = JSON.parse(gunzipSync(bytes));
  const plan = JSON.parse(readFileSync(path.join(root, planPath)));
  const entries = new Map(plan.entries.map(row => [row.id, row]));
  const backgrounds = new Map(plan.backgrounds.map(row => [row.id, row]));
  for (const subject of plan.subjects) {
    const previous = prior.subjects[subject.characterId];
    if (!previous) continue;
    if (previous.identity) subject.identity = previous.identity;
    if (previous.entryIds) subject.entryIds = previous.entryIds;
    Object.assign(subject.matrix, previous.matrix);
  }
  plan.summary = prior.summary;
  plan.entries = plan.subjects.flatMap(owner => owner.entryIds.map(id => prior.entries[id] || entries.get(id)));
  plan.backgrounds = plan.entries.map(row => prior.backgrounds[row.backgroundId] || backgrounds.get(row.backgroundId));
  const text = serialize(plan);
  assert.equal(hash(text), CG_GITHUB_2333_DELIVERY_METADATA_PINS[planPath], 'GitHub 2333 plan must remain byte-exact');
  return text;
}

// Old validators read a fixed relative pathname. Supply an isolated root with
// the original file and the real source receipts. Never replace the live plan.
export function historicalCgRoot(root, serialize) {
  const scratch = path.join(root, '.tmp');
  mkdirSync(scratch, { recursive: true });
  const directory = mkdtempSync(path.join(scratch, 'cg-archive-'));
  after(() => rmSync(directory, { force: true, recursive: true }));
  const attach = relative => {
    const from = path.resolve(root, relative), to = path.resolve(directory, relative);
    assert.ok(to.startsWith(directory + path.sep) && from.startsWith(path.resolve(root) + path.sep));
    assert.equal(realpathSync(from), from, 'Historical inputs require regular paths');
    mkdirSync(path.dirname(to), { recursive: true });
    try { linkSync(from, to); }
    catch (error) {
      if (error.code === 'EEXIST') return;
      if (error.code !== 'EXDEV') throw error;
      copyFileSync(from, to);
    }
  };
  const fixture = name => {
    const relative = 'scripts/fixtures/cg-' + name + '.json';
    attach(relative);
    return JSON.parse(readFileSync(path.join(root, relative)));
  };
  for (const key of ['local-candidates', 'current-descriptors']) fixture(key + '-amendment-2026-11-09');
  for (const key of ['source-metadata', 'reviewed-runtime-correction']) fixture(key + '-amendment-2026-11-13');
  const continuation = fixture('continuation02-metadata-amendment-2026-11-13');
  const source64 = fixture('source64-amendment-2026-11-13');
  for (const pin of [...source64.sourceFiles, ...continuation.sourceFiles]) attach(pin.path);
  attach('public' + continuation.quarantine.bitmap.path);
  attach('docs/rift-dossiers/catalog.json');
  attach('docs/audits/fidelity-p0-wave4-2026-10-01.json');
  for (const owner of fixture('reviewed-availability-amendment-2026-11-13').cases) {
    for (const receipt of owner.sourceReceipts) attach(receipt.path);
    for (const image of owner.identityImages) {
      attach(image.ledgerReceipt.path);
      attach(image.path);
    }
  }
  writeFileSync(path.join(directory, planPath), historicalCgText(root, serialize), { flag: 'wx' });
  return directory;
}
