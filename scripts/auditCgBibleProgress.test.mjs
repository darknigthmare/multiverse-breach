import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import sharp from 'sharp';
import { CG_GALLERY_CATALOG } from '../src/game/cg/cgRosterCatalog.js';
import { resolveCgVersions } from '../src/game/cg/cgRevisions.js';
import { SLOT_IDS } from './buildCgGlobalBatch.mjs';
import { auditCgProgress, formatCgProgress, inspectCgAsset } from './auditCgBibleProgress.mjs';

function sample() {
  // Two corrections on one immutable identity, one untouched identity, one N/A.
  const leon = CG_GALLERY_CATALOG.find(e => e.characterId === 'leon' && e.type === 'introPose');
  const characterId = leon.characterId;
  const companion = { ...leon, type: 'firstStep', id: 'new-id',
    imagePath: '/cg/demo/leon/new.webp', thumbnailPath: '/cg/demo/leon/new-thumb.webp' };
  const catalog = [leon, companion];
  const slots = SLOT_IDS.map(slot => ({ slot, types: slot === 'CG06' ? ['introPose'] : ['firstStep', 'futureExperienced'] }));
  const matrix = {}, themes = {}, entries = [], jobs = [], originals = [];
  const pins = version => Object.fromEntries([['source', 'sourcePath'], ['master', 'imagePath'], ['thumbnail', 'thumbnailPath']]
    .map(([name, property]) => [name, { path: version[property], sha256: 'test' }]));
  for (const slot of SLOT_IDS) {
    const record = slot === 'CG06' ? leon : slot === 'CG15' ? companion : null;
    if (record) {
      const versions = resolveCgVersions(record, { unlockedHeroes: [characterId] });
      const currentAssets = pins(versions[0]);
      matrix[slot] = { status: 'generated', type: record.type, entryId: record.id };
      themes[slot] = { type: record.type, status: 'planned-not-generated' };
      entries.push({ ...record, currentAssets, galleryRegistered: true, currentRevisionId: versions[0].revisionId });
      originals.push({ ...record, assets: pins(versions.at(-1)) });
      jobs.push({ slot, queueStatus: 'delivered-current', production: matrix[slot], currentAssets });
    } else {
      const skipped = slot === 'CG02';
      matrix[slot] = skipped ? { status: 'not-applicable-in-published-pilot', source: 'review.md' }
        : { status: 'needs-theme/reference' };
      themes[slot] = { status: 'generated' }; // a stale receipt must never count as delivery
      jobs.push({ slot, queueStatus: skipped ? 'not-applicable-documented' : 'needs-reference' });
    }
  }
  return {
    plan: { entries, subjects: [{ characterId, matrix }], slots }, catalog, originals,
    bible: { subjects: [{ characterId, cgRequirements: { themes } }] },
    batch: { subjects: [{ characterId, jobs }] },
    inspect: async (_root, _kind, file) => file, gaps: true
  };
}

test('universe percentages exclude exceptions and keep unavailable artwork in the target', async () => {
  const input = sample();
  input.plan.subjects[0].universe = 'A | B';
  const report = await auditCgProgress(input);
  assert.deepEqual(report.byUniverse, [{
    name: 'A | B', subjects: 1, subjectsComplete: 0, available: 2, applicable: 14
  }]);
  const table = formatCgProgress(report, { universes: true });
  assert.ok(table.includes('| A \\| B | 2 | 14 | 14,286 % | 0/1 |'));
  assert.ok(!table.includes('Scènes originales prêtes parmi celles à produire'));
  const absent = await auditCgProgress({ ...input, inspect: async () => { throw new Error('missing'); } });
  assert.equal(absent.byUniverse[0].applicable, 14);
  assert.equal(absent.byUniverse[0].available, 0);
});

test('counts the two selected gallery works, their archives and the documented N/A separately', async () => {
  const { totals, issues, subjects, unproducedByQueue } = await auditCgProgress(sample());
  assert.deepEqual(issues, []);
  assert.equal(totals.available, 2);
  assert.equal(totals.published, 2);
  assert.equal(totals.archivedAvailable, 2);
  assert.equal(totals.checkedFiles, 12);
  assert.equal(totals.applicable, 14);
  assert.equal(totals.unproduced, 12);
  assert.deepEqual(unproducedByQueue, { 'needs-reference': 12 });
  assert.equal(subjects[0].notApplicable[0], 'CG02');
  assert.equal(subjects[0].missing.CG01, 'needs-reference');
});

test('an older variant never silently fills a missing active file', async () => {
  const input = sample();
  const absent = input.plan.entries[0].currentAssets.thumbnail.path;
  input.inspect = async (_root, _kind, file) => {
    if (file === absent) throw Object.assign(new Error(), { code: 'ENOENT' });
    return file;
  };
  const { totals, issues } = await auditCgProgress(input);
  assert.equal(totals.available, 1);
  assert.equal(totals.unavailable, 1);
  assert.equal(totals.unproduced, 12);
  assert.equal(totals.archivedAvailable, 2);
  assert.equal(issues[0].file, absent);
});

test('same source under a second identifier cannot complete a second slot', async () => {
  const input = sample();
  const sources = input.plan.entries.map(entry => entry.currentAssets.source.path);
  input.inspect = async (_root, _kind, file) => sources.includes(file) ? 'same-digest' : file;
  const { totals, issues } = await auditCgProgress(input);
  assert.equal(totals.available, 1);
  assert.match(issues[0].reason, /Repeated image bytes/);
});

test('missing slot or mutually exclusive type mismatch fails the inventory', async () => {
  const input = sample();
  input.plan.slots[14].types = ['futureExperienced'];
  await assert.rejects(auditCgProgress(input), /CG15 wrong type/);
  delete input.plan.subjects[0].matrix.CG13;
  await assert.rejects(auditCgProgress(input), /incomplete matrix/);
});

test('local media must match dimensions and hashes, and cannot be an LFS pointer', async t => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'cg-count-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const file = '/cg/demo/thumb.webp', target = path.join(root, 'public', file);
  await mkdir(path.dirname(target), { recursive: true });
  const bytes = await sharp({ create: { width: 384, height: 512, channels: 3, background: '#154f98' } }).webp().toBuffer();
  const sha256 = createHash('sha256').update(bytes).digest('hex');
  const pin = { path: file, bytes: bytes.length, width: 384, height: 512, sha256 };
  await writeFile(target, bytes);
  assert.equal(await inspectCgAsset(root, 'thumbnail', file, pin), sha256);
  await assert.rejects(inspectCgAsset(root, 'master', file, pin), /derivative size/);
  await assert.rejects(inspectCgAsset(root, 'thumbnail', file, { ...pin, sha256: 'bad' }), /SHA-256/);
  await writeFile(target, 'version https://git-lfs.github.com/spec/v1\n');
  await assert.rejects(inspectCgAsset(root, 'thumbnail', file, pin), /LFS pointer/);
});

test('an internal reference needs its own matching bitmap, receipt and bible record', async t => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'cg-reference-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const input = { ...sample(), root };
  const ref = { identityUse: 'internal-original-authority', qualifiesIdentity: true, viewed: true,
    path: '/images/demo.png', resolvedPath: 'public/images/demo.png', sourceFile: 'docs/cg/demo.json' };
  input.batch.subjects[0].references = { identity: [ref] };
  for (const [file, key] of [[ref.resolvedPath, 'sha256'], [ref.sourceFile, 'sourceReceiptSha256']]) {
    await mkdir(path.dirname(path.join(root, file)), { recursive: true });
    await writeFile(path.join(root, file), file);
    ref[key] = createHash('sha256').update(file).digest('hex');
  }
  Object.assign(input.bible.subjects[0], { incarnation: { status: 'original-project-canon' },
    localVisuals: [{ ...ref, canonicalProjectReference: true }] });
  input.batch.subjects[0].jobs[0].queueStatus = 'ready-for-generation';
  const valid = await auditCgProgress(input);
  assert.equal(valid.originalReferences.verified, 1);
  assert.deepEqual(valid.originals, { available: 2, applicable: 14, subjectsIllustrated: 1, portraits: 0, portraitsApplicable: 1, subjectsComplete: 0, unproduced: 12, readyForGeneration: 1 });
  assert.match(formatCgProgress(valid), /Scènes originales prêtes parmi celles à produire \| 1 \| 12 \| 8,333 %/);
  assert.match(formatCgProgress(valid), /Personnages originaux avec au moins une illustration \| 1 \| 1 \| 100 %/);
  const noMedia = await auditCgProgress({ ...input, inspect: async () => { throw new Error('missing'); } });
  assert.equal(noMedia.originals.subjectsIllustrated, 0);
  assert.equal(noMedia.originalReferences.verified, 1);
  assert.equal(noMedia.originals.subjectsComplete, 0);
  await writeFile(path.join(root, ref.sourceFile), 'changed');
  const report = await auditCgProgress(input);
  assert.equal(report.originalReferences.verified, 0);
  assert.equal(report.originals.readyForGeneration, 0);
  assert.match(report.issues[0].reason, /Reference SHA-256/);
});

test('December deliveries are accessible through hero ownership, with no invented revisions or approvals', async () => {
  const load = async name => JSON.parse(await readFile(new URL('../docs/cg/' + name, import.meta.url)));
  for (const [name, count] of [
    ['ixo-9-continuation', 8], ['brokk-embervein-continuation', 5], ['brokk-embervein-finale', 10],
    ['korr-venn-finale', 15], ['king-of-pop-avatar-finale', 1]
  ]) {
    const receipt = await load(name + '-2026-12-14.json');
    assert.equal(receipt.entries.length, count);
    const owner = { unlockedHeroes: [receipt.characterId] };
    for (const entry of receipt.entries) {
      const definition = CG_GALLERY_CATALOG.find(row => row.id === entry.id);
      assert(definition);
      assert.deepEqual(resolveCgVersions(definition, {}), []);
      const original = resolveCgVersions(definition, owner).at(-1);
      assert.equal(original.imagePath, entry.assets.master.path);
      assert.equal(original.thumbnailPath, entry.assets.thumbnail.path);
      assert.equal(original.sourcePath, entry.assets.source.path);
      assert.equal(entry.visualReview.canonicalFidelityApproved, false);
      const prompt = await readFile(new URL('../' + entry.promptFile, import.meta.url));
      const slot = 'CG' + String(entry.slotNumber).padStart(2, '0');
      assert.equal(createHash('sha256').update(prompt).digest('hex'), receipt.promptSha256[slot]);
    }
  }
  const plan = await load('korr-venn-wave14-plan-2026-12-14.json');
  assert.deepEqual(plan.slots.map(brief => brief.slot), SLOT_IDS);
  assert.equal(new Set(plan.slots.map(brief => brief.poseBrief)).size, SLOT_IDS.length);
  assert.equal(new Set(plan.slots.map(brief => brief.backgroundBrief)).size, SLOT_IDS.length);
  assert(plan.slots.every(brief => brief.generatedImageCount === 0));
});

test('the French report uses applicable slots and excludes alternative versions from completion', async () => {
  const report = await auditCgProgress(sample());
  const output = formatCgProgress(report);
  assert.match(output, /Illustrations disponibles \| 2 \| 14 \| 14,286 %/);
  assert.match(output, /CG02 · Équipement \| 0 \| 0 \| —/);
  assert.match(output, /CG15 · Débuts ou avenir \| 1 \| 1 \| 100 %/);
  assert.match(output, /Variantes archivées accessibles \| 2 \| 2 \| 100 %/);
  assert.equal(report.subjects[0].applicable, 14);
});
