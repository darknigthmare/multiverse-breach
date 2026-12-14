import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { CG_GALLERY_CATALOG } from '../src/game/cg/cgRosterCatalog.js';
import { resolveCgVersions } from '../src/game/cg/cgRevisions.js';
import {
  normalizePlan, packageOriginalCg, validateCostumeReceipt, validateCostumeReference, validateReview
} from './packageOriginalCg.mjs';

const read = name => readFileSync(new URL('../' + name, import.meta.url));
const json = file => JSON.parse(read(file));
const digest = file => createHash('sha256').update(read(file)).digest('hex');
const receiptPath = key => 'docs/cg/' + key + '-finale-2026-12-14.json';
const reviewPath = key => 'docs/cg/reviews/' + key + '-finale-2026-12-14.json';

function fixture(key) {
  const review = json(reviewPath(key));
  return { review, plan: normalizePlan(review, json(review.planFile)) };
}

test('a project portrait, an authored prompt and a native image are independently pinned', () => {
  const { review, plan } = fixture('brokk-embervein');
  assert.equal(validateReview(review, plan).length, 10);
  assert.throws(() => validateReview(review, { ...plan, referenceSha256: '0'.repeat(64) }));
  const changed = structuredClone(plan);
  changed.slots[5].promptFile = changed.slots[6].promptFile;
  assert.throws(() => validateReview(review, changed), /CG06 prompt changed/);
  review.slots.CG07.nativeSha256 = review.slots.CG06.nativeSha256;
  assert.throws(() => validateReview(review, plan), /Duplicate native image/);
});

test('a delivery cannot silently use an unreviewed slot or different native bytes', async () => {
  const review = reviewPath('brokk-embervein');
  await assert.rejects(packageOriginalCg(review, { sources: { CG05: 'missing.png' } }), /Unreviewed source/);
  const source = new URL('../' + json(json(review).planFile).referencePath, import.meta.url);
  await assert.rejects(packageOriginalCg(review, { sources: { CG06: source } }), /CG06 native image changed/);
});

test('the outfit reference applies only to Korr’s costume and cannot replace identity evidence', () => {
  const { review, plan } = fixture('korr-venn');
  assert.equal(validateReview(review, plan).length, 15);
  const second = review.slots.CG13.costumeReference;
  assert.notEqual(second.sha256, plan.referenceSha256);
  assert.equal(json(receiptPath('korr-venn')).costumeReferences.CG13.usedForIdentity, false);
  second.sha256 = plan.referenceSha256;
  assert.throws(() => validateReview(review, plan), /Missing costume source portrait/);
  delete review.slots.CG13.costumeReference;
  assert.throws(() => validateReview(review, plan), /Missing secondary costume reference/);
});

function costumeFixture(key) {
  const plan = normalizePlan({ slots: {} }, json('docs/cg/' + key + '-wave14-plan-2026-12-14.json'));
  const info = plan.slots.find(row => row.slot === 'CG13');
  const sourceEvidenceFile = info.sourceRefs[1];
  const owner = json(sourceEvidenceFile);
  const reference = owner.references.find(row => row.canonicalProjectReference && row.viewed &&
    ['canonical-original-project-portrait', 'canonical-original-project-sprite-pack'].includes(row.role));
  const costume = {
    sourceEvidenceFile, sourceEvidenceSha256: digest(sourceEvidenceFile),
    path: reference.path.replace(/^public\//, '/'), sha256: reference.sha256
  };
  return { plan, info, owner, costume };
}

test('all eight CG13 plans resolve the specified costume owner, including inspected legacy sprite sheets', () => {
  const pairs = [
    ['oryn-pell', 'sio_lume'], ['sio-lume', 'oryn_pell'],
    ['bramm-treize', 'ysolde_quarz'], ['ysolde-quarz', 'bramm_treize'],
    ['cael-rhizome', 'eira_solenne'], ['mousse-noeud', 'ixo_9'],
    ['elise-varenne', 'tomas_grey'], ['tomas-grey', 'elise_varenne']
  ];
  for (const [key, donor] of pairs) {
    const { plan, info, owner, costume } = costumeFixture(key);
    assert.equal(owner.characterId, donor);
    assert.notEqual(plan.referenceSha256, costume.sha256);
    assert.equal(digest('public' + costume.path), costume.sha256);
    assert.doesNotThrow(() => validateCostumeReference(plan, info, costume));
    for (const slot of plan.slots.filter(row => row.slot !== 'CG13')) {
      assert.doesNotThrow(() => validateCostumeReference(plan, slot));
      assert.throws(() => validateCostumeReference(plan, slot, costume), /Unplanned costume/);
    }
  }
});

test('a costume swap cannot change its owner, bytes, slot, purpose or the subject identity', () => {
  const { plan, info, costume } = costumeFixture('cael-rhizome');
  const wrongOwner = costumeFixture('mousse-noeud').costume;
  assert.throws(() => validateCostumeReference(plan, info), /Missing secondary/);
  assert.throws(() => validateCostumeReference(plan, info, wrongOwner), /Unplanned costume source/);
  assert.throws(() => validateCostumeReference(plan, { ...info, slotNumber: 12 }, costume), /CG13 only/);
  assert.throws(() => validateCostumeReference(plan, info, { ...costume, usedForIdentity: true }), /scope/);
  assert.throws(() => validateCostumeReference(plan, info, { ...costume, referencePurpose: 'identity' }), /scope/);
  assert.throws(() => validateCostumeReference(plan, info, { ...costume, sourceEvidenceSha256: '0'.repeat(64) }),
    /Costume receipt changed/);
  assert.throws(() => validateCostumeReference(plan, info, { ...costume, sha256: plan.referenceSha256 }),
    /Missing costume source/);
  assert.throws(() => validateCostumeReference({ ...plan, characterId: 'eira_solenne' }, info, costume),
    /different costume owner/);
  const portrait = costumeFixture('elise-varenne');
  const historical = portrait.owner.references.find(ref => ref.role === 'previous-atlas-historical-only');
  assert.throws(() => validateCostumeReference(portrait.plan, portrait.info, {
    ...portrait.costume, path: historical.path, sha256: historical.sha256
  }), /Missing costume source/);
});

test('an altered delivery cannot promote a costume to an identity or attach it to a second scene', () => {
  const receipt = json(receiptPath('korr-venn'));
  assert.doesNotThrow(() => validateCostumeReceipt(receipt));
  const altered = structuredClone(receipt);
  altered.costumeReferences.CG13.usedForIdentity = true;
  assert.throws(() => validateCostumeReceipt(altered), /costume-only scope/);
  const missing = structuredClone(receipt);
  delete missing.costumeReferences;
  assert.throws(() => validateCostumeReceipt(missing), /costume-only scope/);
  const swapped = structuredClone(receipt);
  swapped.entries[12].referenceReviewFile = swapped.costumeReferences.CG13.sourceEvidenceFile;
  assert.throws(() => validateCostumeReceipt(swapped));
  receipt.entries[0].sourceRefs.push(receipt.costumeReferences.CG13.path);
  assert.throws(() => validateCostumeReceipt(receipt), /Only CG13/);
});

test('26 authored deliveries have distinct files, exact prompts and one hero-owned gallery slot each', () => {
  const seen = new Set();
  let count = 0;
  for (const key of ['brokk-embervein', 'korr-venn', 'king-of-pop-avatar']) {
    const receipt = json(receiptPath(key));
    assert.equal(receipt.canonicalFidelityApproved, false);
    assert.equal(digest(receipt.reviewFile), receipt.reviewSha256);
    const gallery = CG_GALLERY_CATALOG.filter(entry => entry.characterId === receipt.characterId);
    assert.equal(gallery.length, 15);
    for (const entry of receipt.entries) {
      const slot = 'CG' + String(entry.slotNumber).padStart(2, '0');
      assert.equal(receipt.promptSha256[slot], digest(entry.promptFile));
      assert.equal(entry.visualReview.canonicalFidelityApproved, false);
      const [current] = gallery.filter(item => item.id === entry.id);
      assert.deepEqual(current.unlock, { type: 'heroOwned', heroId: receipt.characterId });
      const versions = resolveCgVersions(current, { unlockedHeroes: [receipt.characterId] });
      const original = versions.find(v => v.revisionId === 'catalog-original');
      assert(original);
      for (const [kind, field] of [['source', 'sourcePath'], ['master', 'imagePath'], ['thumbnail', 'thumbnailPath']]) {
        const asset = entry.assets[kind];
        assert.equal(original[field], asset.path);
        assert.equal(digest('public' + asset.path), asset.sha256);
        assert(!seen.has(asset.sha256));
        seen.add(asset.sha256);
      }
      count++;
    }
  }
  assert.equal(count, 26);
  assert.equal(seen.size, 78);
});

test('a later delivery keeps the dated costume refusal and its exact prompt on record', () => {
  const history = 'docs/cg/king-of-pop-avatar-wave13-2026-11-20.json';
  const receipt = json(receiptPath('king-of-pop-avatar'));
  const event = json(history).blockages.find(entry => entry.slot === 'CG13');
  assert.equal(event.nativeImageReturned, false);
  assert.equal(event.promptSha256, receipt.promptSha256.CG13);
  assert.equal(receipt.entries[0].rightsClass, 'unofficial-fan-art');
  assert(receipt.historicalRefusalEvidenceFiles.includes(history));
});

const essor = key => 'docs/cg/' + key + '-essor-2026-12-14.json';

test('unattempted scenes use their original documentation and cannot be confused with an earlier delivery', () => {
  const receipt = json(essor('azael-vorn'));
  const review = json(receipt.reviewFile);
  const plan = normalizePlan(review, json(review.planFile));
  assert.equal(validateReview(review, plan).length, 13);
  const earlier = json(receipt.historicalReceipt.path);
  assert.deepEqual(earlier.unattemptedSlots.map(s => s.slot), Object.keys(review.slots));
  assert.deepEqual(earlier.entries.map(e => e.slotNumber), [2, 3]);
  for (const entry of earlier.entries) {
    const installed = CG_GALLERY_CATALOG.find(item => item.id === entry.id);
    assert.equal(installed.imagePath, entry.assets.master.path);
  }
  review.historicalReceipt.sha256 = '0'.repeat(64);
  assert.throws(() => validateReview(review, plan), /Historical receipt changed/);
});

test('DLC sprites qualify their own character only and cannot replace costume references', () => {
  const receipt = json(essor('stage-light-mj'));
  const review = json(receipt.reviewFile);
  const plan = normalizePlan(review, json(review.planFile));
  assert.equal(validateReview(review, plan).length, 14);
  assert(!review.slots.CG03);
  const other = json(essor('sio-lume'));
  const otherPlan = json(other.planFile);
  plan.referencePath = 'public' + otherPlan.sourcePath;
  plan.referenceSha256 = otherPlan.sourceSha256;
  assert.throws(() => validateReview(review, plan), /Missing inspected project reference/);
});

test('each Essor and Apogée scene has one independent native PNG and exactly two delivered WebP files', () => {
  const continuations = ['oryn-pell', 'sio-lume', 'ysolde-quarz',
    'bramm-treize', 'cael-rhizome', 'mousse-noeud', 'elise-varenne', 'tomas-grey'];
  const cases = [
    [essor('azael-vorn'), 13], [essor('stage-light-mj'), 14],
    ...continuations.map(key => [essor(key), 1]),
    ...continuations.map(key => ['docs/cg/' + key + '-apogee-2026-12-14.json', 14])
  ];
  const seen = new Set();
  for (const [file, count] of cases) {
    const receipt = json(file);
    const review = json(receipt.reviewFile);
    const plan = normalizePlan(review, json(receipt.planFile));
    const slots = validateReview(review, plan);
    const dlc = plan.manifestContext.path.match(/^DLC\/[^/]+/)?.[0];
    if (file.includes('-apogee-')) {
      assert.equal(review.batch, 'apogee');
      assert.deepEqual(slots.map(s => s.slotNumber), Array.from({ length: 14 }, (_, i) => i + 2));
      assert.equal(receipt.costumeReferences.CG13.usedForIdentity, false);
    }
    assert.equal(slots.length, count);
    assert.equal(receipt.entries.length, count);
    assert.equal(receipt.reviewSha256, digest(receipt.reviewFile));
    for (const [i, entry] of receipt.entries.entries()) {
      const slot = slots[i].slot;
      assert.equal(entry.slotNumber, slots[i].slotNumber);
      if (count === 1) assert.equal(slot, 'CG01');
      assert.equal(receipt.promptSha256[slot], digest(entry.promptFile));
      assert.equal(entry.assets.source.sha256, review.slots[slot].nativeSha256);
      assert.equal(entry.visualReview.canonicalFidelityApproved, false);
      const scene = CG_GALLERY_CATALOG.find(item => item.id === entry.id);
      assert.equal(scene.unlock.heroId, receipt.characterId);
      assert.equal(scene.unlock.type, 'heroOwned');
      const versions = resolveCgVersions(scene, { unlockedHeroes: [receipt.characterId] });
      const original = versions.find(version => version.revisionId === 'catalog-original');
      for (const [kind, field] of [['source', 'sourcePath'], ['master', 'imagePath'], ['thumbnail', 'thumbnailPath']]) {
        const asset = entry.assets[kind];
        assert.equal(original[field], asset.path);
        assert.equal(digest('public' + asset.path), asset.sha256);
        if (dlc) assert.equal(digest(dlc + '/assets' + asset.path), asset.sha256);
        assert(!seen.has(asset.sha256));
        seen.add(asset.sha256);
      }
    }
  }
  assert.equal(seen.size, (35 + 112) * 3);
});
