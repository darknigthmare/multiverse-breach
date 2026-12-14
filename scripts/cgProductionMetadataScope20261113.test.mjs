import assert from 'node:assert/strict';
import { test } from 'node:test';
import fs, { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { register, syncBuiltinESMExports } from 'node:module';

register('./sourceSceneTestLoader.mjs', import.meta.url);
const { HEROES_DB } = await import('../src/game/heroes.js');
const { CG_CATALOG } = await import('../src/game/cg/cgCatalog.js');
const { buildCgRosterProductionMetadataPlan, serializeCgRosterProductionPlan, buildCgRosterProductionReport } = await import('./buildCgRosterProductionPlan.mjs');
const { loadCgPublishedDeliveryMetadata, CG_PUBLISHED_DELIVERY_METADATA_PINS,
  CG_GITHUB_2333_DELIVERY_METADATA_PINS, CG_GITHUB_4BB_DELIVERY_METADATA_PINS,
  CG_GITHUB_50C_DELIVERY_METADATA_PINS, CG_GITHUB_056_DELIVERY_METADATA_PINS } = await import('./cgPublishedDeliveryMetadata.mjs');
const { validateCgRosterProductionSnapshot, CG_LOCAL_CANDIDATE_AMENDMENT_SHA256, CG_CURRENT_DESCRIPTOR_AMENDMENT_SHA256,
  CG_SOURCE_METADATA_AMENDMENT_SHA256 } = await import('./cgRosterPlanSnapshot.mjs');
const ROOT = fileURLToPath(new URL('..', import.meta.url));
const read = file => readFileSync(new URL('../' + file, import.meta.url));
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const metadata = loadCgPublishedDeliveryMetadata(ROOT);
let resultPromise;
const result = () => resultPromise ||= buildCgRosterProductionMetadataPlan();
const validate = plan => validateCgRosterProductionSnapshot({ root: ROOT, rebuilt: plan, validationScope: 'metadata-only',
  heroes: HEROES_DB, catalog: CG_CATALOG, serialize: serializeCgRosterProductionPlan, buildReport: buildCgRosterProductionReport });

async function withoutDeliveryImages(run) {
  const original = fs.readFileSync;
  const reads = [];
  fs.readFileSync = (filename, ...args) => {
    if (/\/public\/cg\/.*\.(?:png|webp)$/i.test(String(filename).replaceAll('\\', '/'))) reads.push(filename);
    return original(filename, ...args);
  };
  syncBuiltinESMExports();
  try { return await run(); }
  finally {
    fs.readFileSync = original;
    syncBuiltinESMExports();
    assert.deepEqual(reads, [], 'Metadata validation must not read delivered CG image bytes');
  }
}

test('metadata-only reconstruction validates the 1952 current deliveries under a complete publication pin', async () => {
  const envelope = await withoutDeliveryImages(result);
  assert.equal(envelope.validationScope, 'metadata-only');
  assert.equal(envelope.physicalMediaChecked, false);
  assert.deepEqual(envelope.deliveryMetadataPins, CG_PUBLISHED_DELIVERY_METADATA_PINS);
  const planFile = 'docs/cg/roster-production-2026-10-18.json';
  assert.equal(CG_GITHUB_2333_DELIVERY_METADATA_PINS[planFile], 'ce0e0a87c4308f39207b550721b94a1c6cd117775be853ba93f2336863b6132e');
  assert.equal(CG_GITHUB_4BB_DELIVERY_METADATA_PINS[planFile], 'a352390f77b72e35c8238bf265a88739bebeaa6edefeb6d4ff61bb7d1309a7ed');
  assert.equal(CG_GITHUB_50C_DELIVERY_METADATA_PINS[planFile], 'b8d3c9b98ebf8701be1c056e4b4770f12e31c00518216ab8dea18a78e3f77f9b');
  assert.equal(CG_GITHUB_056_DELIVERY_METADATA_PINS[planFile], 'b76f8cf5e2e222b156bb3577d4a92e665823f3287324711da4d19133555134ab');
  assert.equal(CG_PUBLISHED_DELIVERY_METADATA_PINS[planFile], hash(read(planFile)));
  assert.equal(envelope.plan.summary.generated, 1952);
  assert.equal(envelope.plan.entries.length, 3746);
  assert.equal(envelope.plan.subjects.length, 1912);
  metadata.assertDeliveredEntries(envelope.plan);
});

for (const [commit, count, pins] of [
  ['4bb931b66', 1696, CG_GITHUB_4BB_DELIVERY_METADATA_PINS],
  ['50c8dde80', 1722, CG_GITHUB_50C_DELIVERY_METADATA_PINS],
  ['056825caa', 1757, CG_GITHUB_056_DELIVERY_METADATA_PINS]
]) test(`a genuine ${commit} registry cannot be combined with the later production plan`, () => {
  const registry = 'src/game/cg/cgRosterArtwork.generated.json';
  const current = JSON.parse(read(registry));
  const prior = Buffer.from(JSON.stringify({ ...current, entries: current.entries.slice(0, count) }, null, 2) + '\n');
  assert.equal(hash(prior), pins[registry]);
  const original = fs.readFileSync;
  fs.readFileSync = (filename, ...args) => String(filename).replaceAll('\\', '/').endsWith(registry)
    ? prior : original(filename, ...args);
  syncBuiltinESMExports();
  try {
    assert.throws(() => loadCgPublishedDeliveryMetadata(ROOT), /metadata changed: src\/game\/cg\/cgRosterArtwork/);
  } finally {
    fs.readFileSync = original;
    syncBuiltinESMExports();
  }
});

test('metadata validates five historical cohorts and preserves all source, availability and Revan receipts', async () => {
  const { plan } = await result();
  const proof = await withoutDeliveryImages(() => validate(plan));
  assert.equal(proof.mode, 'current-cg-publication');
  assert.equal(proof.validationScope, 'metadata-only');
  assert.deepEqual(proof.historicalDeliveries, {
    '2333c2c0c5': 1436, f22f97912: 1766, '4bb931b66': 1779, '50c8dde80': 1805, '056825caa': 1840
  });
  assert.equal(proof.currentDeliveries, 1952);
  assert.deepEqual(proof.wave14, { references: 8, costumeReferences: 9, pendingBriefs: 0, seriesAdditions: 173, fulfilledBriefs: 147 });
  assert.equal(proof.sourceReceipts, 1990);
  assert.equal(proof.candidateSubjects, 604);
  assert.equal(proof.descriptorFields, 211);
  assert.equal(proof.amendmentSha256, CG_SOURCE_METADATA_AMENDMENT_SHA256);
  assert.equal(proof.deliveredEntriesPreserved, 1436);
  assert.equal(proof.deliveredDescriptorEntriesPreserved, 30);
  assert.equal(proof.historicalCgMediaRevalidated, false);
  assert.equal(proof.reviewedRuntimeCorrection.objectsVerified, 3);
  assert.equal(proof.reviewedRuntimeCorrection.visualFidelityApproved, false);
  assert.ok(proof.currentSourceMetadataAmendment);
  assert.ok(proof.historicalReferenceAvailabilityAmendment);
  assert.equal(hash(read('scripts/fixtures/cg-local-candidates-amendment-2026-11-09.json')), CG_LOCAL_CANDIDATE_AMENDMENT_SHA256);
  assert.equal(hash(read('scripts/fixtures/cg-current-descriptors-amendment-2026-11-09.json')), CG_CURRENT_DESCRIPTOR_AMENDMENT_SHA256);
});

test('metadata reconstruction cannot rewrite prompts, paths, references, approvals, revisions or delivery totals', async t => {
  const plan = (await result()).plan;
  const index = plan.entries.findIndex(entry => entry.generatedImageCount === 1);
  const mutate = edit => {
    const entries = plan.entries.slice();
    entries[index] = structuredClone(entries[index]);
    edit(entries[index]);
    return { ...plan, entries };
  };
  const mutations = {
    prompt: entry => { entry.promptBrief = 'Unreviewed replacement prompt'; },
    assetPath: entry => { entry.currentAssets.source.path = '/cg/unreviewed/replacement.png'; },
    reference: entry => { entry.sourceEvidence = 'docs/cg/unreviewed-reference.json'; },
    approval: entry => { entry.fidelityReview = 'approved-1-to-1'; },
    revision: entry => { entry.currentRevisionId = 'unreviewed-revision'; },
    deliveryCount: entry => { entry.generatedImageCount = 2; },
    gallery: entry => { entry.galleryRegistered = false; }
  };
  for (const [name, edit] of Object.entries(mutations)) await t.test(name, () => {
    assert.throws(() => metadata.assertDeliveredEntries(mutate(edit)), /delivered CG entry changed/);
  });
  await t.test('new delivery', () => {
    const extra = { ...plan.entries[index], id: 'cg:unreviewed:new-delivery' };
    assert.throws(() => metadata.assertDeliveredEntries({ ...plan, entries: [...plan.entries, extra] }), /cannot add or remove CG deliveries/);
  });
  await t.test('removed delivery', () => {
    assert.throws(() => metadata.assertDeliveredEntries({ ...plan, entries: plan.entries.filter((_, at) => at !== index) }), /cannot add or remove CG deliveries/);
  });
  await t.test('duplicate ID displacing a real delivery while preserving the total', () => {
    const entries = [...plan.entries];
    const second = entries.findIndex((row, i) => i !== index && row.generatedImageCount);
    entries[second] = entries[index];
    assert.throws(() => metadata.assertDeliveredEntries({ ...plan, entries }), /Duplicate CG delivery/);
  });
});

test('metadata-only revision lookup rejects a different owner, revision or output path', () => {
  const published = JSON.parse(read('docs/cg/roster-production-2026-10-18.json'));
  const registry = JSON.parse(read('src/game/cg/cgRevisions.generated.json'));
  const revision = registry.revisions.find(record => published.entries.some(entry => entry.id === record.cgId && entry.currentRevisionId === record.revisionId));
  assert.ok(revision);
  const frozen = published.entries.find(entry => entry.id === revision.cgId);
  const definition = { id: frozen.id, type: frozen.type }, hero = { id: frozen.characterId };
  const version = { revisionId: revision.revisionId, sourcePath: revision.sourcePath, imagePath: revision.imagePath, thumbnailPath: revision.thumbnailPath };
  assert.deepEqual(metadata.assetsForRevision(definition, hero, version, revision), frozen.currentAssets);
  assert.throws(() => metadata.assetsForRevision(definition, { id: 'unreviewed-owner' }, version, revision));
  assert.throws(() => metadata.assetsForRevision(definition, hero, { ...version, revisionId: 'unreviewed-revision' }, revision));
  assert.throws(() => metadata.assetsForRevision(definition, hero, { ...version, sourcePath: '/cg/unreviewed/path.png' }, revision));
});

test('the exact snapshot projection rejects changed candidate owners, paths and fidelity approval', async () => {
  const plan = (await result()).plan;
  const index = plan.subjects.findIndex(subject => subject.characterId === 'marcus');
  const mutate = edit => {
    const subjects = plan.subjects.slice(); subjects[index] = structuredClone(subjects[index]); edit(subjects[index]);
    return { ...plan, subjects };
  };
  assert.throws(() => validate(mutate(subject => { subject.characterId = 'unreviewed-owner'; })), /subject ID\/order changed/);
  assert.throws(() => validate(mutate(subject => { subject.universe = 'Unrelated source'; })), /source universe changed/);
  assert.throws(() => validate(mutate(subject => { subject.identity.localCandidates[0].path = '/sprites/unreviewed.png'; })), /current candidate declaration changed/);
  assert.throws(() => validate(mutate(subject => { subject.identity.visualFidelityApproved = true; })), /cannot approve CG fidelity/);
});
