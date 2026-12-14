import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { lstatSync, readFileSync } from 'node:fs';
import path from 'node:path';

// Metadata receipts from GitHub 2333c2c0; these do not certify local image bytes.
export const CG_GITHUB_2333_DELIVERY_METADATA_PINS = Object.freeze({
  'docs/cg/roster-production-2026-10-18.json': 'ce0e0a87c4308f39207b550721b94a1c6cd117775be853ba93f2336863b6132e',
  'docs/cg/roster-production-2026-10-18.md': '7f41a72e423643f671f9443b94ae50a20445a4522b95bdbd343f8e3651dbf0f4',
  'src/game/cg/cgRosterArtwork.generated.json': '1c4f17a19d17462ec9b2e4cadd3239c06706f5a7063d1420ef00da63faa47b5c',
  'src/game/cg/cgRevisions.generated.json': '243eac314849514ec628414ed534963fb1748e0daa9ecd56f251ff216c14d3ee',
  'public/cg/cg-manifest.json': 'd1432abdcaa07edfb654cfd1ef7b2f837a7ec35c6f05da57f2103f11fd236bee'
});
// Select one complete publication by its plan hash. Never accept a mixture
// of a historical registry, a new report and another generation's assets.
const PLAN = 'docs/cg/roster-production-2026-10-18.json';
export const CG_GITHUB_4BB_DELIVERY_METADATA_PINS = Object.freeze({
  ...CG_GITHUB_2333_DELIVERY_METADATA_PINS,
  [PLAN]: 'a352390f77b72e35c8238bf265a88739bebeaa6edefeb6d4ff61bb7d1309a7ed',
  'docs/cg/roster-production-2026-10-18.md': 'd166cd6d6af95cf1b776b2cb0da3b46134671175060b59e4d0174edeea77de6f',
  'src/game/cg/cgRosterArtwork.generated.json': 'c9a222d8b4b521ab7f974619e822ce37d6df51ba0400692718e31df2f1805f85'
});
export const CG_GITHUB_50C_DELIVERY_METADATA_PINS = Object.freeze({
  ...CG_GITHUB_4BB_DELIVERY_METADATA_PINS,
  [PLAN]: 'b8d3c9b98ebf8701be1c056e4b4770f12e31c00518216ab8dea18a78e3f77f9b',
  'docs/cg/roster-production-2026-10-18.md': '02620640bbb136554f8346a686d1174a27508d6630f859d1bb19d1d54446cc9a',
  'src/game/cg/cgRosterArtwork.generated.json': '8d658610dbfb3dac5d28fb3ad095e6d60315479601fc3d25af2752287a8a3492'
});
export const CG_GITHUB_056_DELIVERY_METADATA_PINS = Object.freeze({
  ...CG_GITHUB_50C_DELIVERY_METADATA_PINS,
  [PLAN]: 'b76f8cf5e2e222b156bb3577d4a92e665823f3287324711da4d19133555134ab',
  'docs/cg/roster-production-2026-10-18.md': '8c61e62a344cca3090f6413018a39edec8114919d65dcdb8057ba24a2591ea4a',
  'src/game/cg/cgRosterArtwork.generated.json': '7c4e8406e2a884974d9b21d564cdb5481f7252dc44b9c9acc62b7e807b95a89c'
});
export const CG_PUBLISHED_DELIVERY_METADATA_PINS = Object.freeze({
  ...CG_GITHUB_056_DELIVERY_METADATA_PINS,
  [PLAN]: '68b25fe21b2975d78ba5d4964938ef90f63245094ac480c1b2052ec63681d7d0',
  'docs/cg/roster-production-2026-10-18.md': 'ea98612659d6a5945a3f0c8bf56b986b69a446b0315b4e20cca6d61f08166614',
  'src/game/cg/cgRosterArtwork.generated.json': '47c124d55279179697e983e2649045ee1649c7f21c0b953b8e20711227d9bed2'
});
const publications = [
  { pins: CG_GITHUB_2333_DELIVERY_METADATA_PINS, roster: 1353 },
  { pins: CG_GITHUB_4BB_DELIVERY_METADATA_PINS, roster: 1696 },
  { pins: CG_GITHUB_50C_DELIVERY_METADATA_PINS, roster: 1722 },
  { pins: CG_GITHUB_056_DELIVERY_METADATA_PINS, roster: 1757 },
  { pins: CG_PUBLISHED_DELIVERY_METADATA_PINS, roster: 1869 }
];
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const exact = (actual, expected, label) => {
  assert.equal(digest(JSON.stringify(actual)), digest(JSON.stringify(expected)), label);
  assert.deepEqual(actual, expected, label);
};

export function assertCgRecordedAssetMetadata(asset, variant) {
  assert.match(asset.path, /^\/cg\/[a-zA-Z0-9/_.,+-]+\.(?:png|webp)$/);
  assert.ok(!asset.path.split('/').includes('..'));
  assert.match(asset.sha256, /^[a-f0-9]{64}$/);
  assert.ok(Number.isSafeInteger(asset.bytes) && asset.bytes > 0);
  assert.equal(asset.channels, 3);
  assert.equal(asset.format, variant === 'source' ? 'png' : 'webp');
  assert.equal(asset.width * 4, asset.height * 3);
  if (variant === 'source') assert.ok(asset.width >= 1000 && asset.height >= 1300);
  else assert.deepEqual([asset.width, asset.height], variant === 'master' ? [1536, 2048] : [384, 512]);
}

/** Frozen delivery declarations only; no call here claims to inspect a CG bitmap. */
export function loadCgPublishedDeliveryMetadata(root) {
  const documents = new Map();
  const planPath = path.join(root, PLAN);
  assert.ok(lstatSync(planPath).isFile(), 'CG plan must remain a regular file');
  const planBytes = readFileSync(planPath);
  const planSha = digest(planBytes);
  const publication = publications.find(({ pins }) => pins[PLAN] === planSha);
  assert.ok(publication, 'Published CG metadata changed: ' + PLAN);
  const { pins, roster: expectedRoster } = publication;
  for (const [relative, sha256] of Object.entries(pins)) {
    const filename = path.join(root, relative);
    assert.ok(lstatSync(filename).isFile(), 'CG metadata source must remain a regular file: ' + relative);
    const bytes = relative === PLAN ? planBytes : readFileSync(filename);
    assert.equal(relative === PLAN ? planSha : digest(bytes), sha256, 'Published CG metadata changed: ' + relative);
    if (relative.endsWith('.json')) documents.set(relative, JSON.parse(bytes));
  }
  const published = documents.get(PLAN);
  const generated = published.entries.filter(entry => entry.generatedImageCount > 0);
  const byId = new Map(generated.map(entry => [entry.id, entry]));
  assert.equal(generated.length, expectedRoster + 83);
  assert.equal(byId.size, generated.length);
  assert.equal(published.summary.generated, generated.length);
  assert.equal(documents.get('src/game/cg/cgRosterArtwork.generated.json').entries.length, expectedRoster);
  assert.equal(documents.get('public/cg/cg-manifest.json').entries.length, 83);
  for (const entry of generated) {
    assert.equal(entry.status, 'generated');
    assert.equal(entry.generatedImageCount, 1);
    assert.equal(entry.galleryRegistered, true);
    assert.deepEqual(Object.keys(entry.currentAssets).sort(), ['master', 'source', 'thumbnail']);
  }
  return Object.freeze({
    pins,
    assetsForRevision(definition, hero, currentVersion, currentRevision) {
      const entry = byId.get(definition.id);
      assert.ok(entry, 'Unknown published CG revision: ' + definition.id);
      assert.equal(entry.characterId, hero.id);
      assert.equal(entry.type, definition.type);
      assert.equal(currentRevision.cgId, definition.id);
      assert.equal(entry.currentRevisionId, currentRevision.revisionId);
      assert.equal(entry.currentRevisionId, currentVersion.revisionId);
      const paths = { source: currentVersion.sourcePath, master: currentVersion.imagePath, thumbnail: currentVersion.thumbnailPath };
      for (const [variant, expectedPath] of Object.entries(paths)) {
        assertCgRecordedAssetMetadata(entry.currentAssets[variant], variant);
        assert.equal(entry.currentAssets[variant].path, expectedPath, 'Published CG revision path changed');
        const recorded = currentRevision.assets?.[variant];
        if (recorded) for (const field of ['path', 'sha256', 'bytes', 'width', 'height']) {
          assert.equal(entry.currentAssets[variant][field], recorded[field], 'Published CG revision metadata changed: ' + field);
        }
      }
      return structuredClone(entry.currentAssets);
    },
    assertDeliveredEntries(plan) {
      const actual = plan.entries.filter(entry => entry.generatedImageCount > 0);
      assert.equal(actual.length, generated.length, 'Metadata-only plan cannot add or remove CG deliveries');
      assert.equal(new Set(actual.map(entry => entry.id)).size, generated.length, 'Duplicate CG delivery cannot replace another receipt');
      for (const entry of actual) {
        assert.ok(byId.has(entry.id), 'Metadata-only plan cannot create a CG delivery: ' + entry.id);
        exact(entry, byId.get(entry.id), 'Published delivered CG entry changed: ' + entry.id);
      }
      assert.equal(plan.summary.generated, generated.length);
    }
  });
}
