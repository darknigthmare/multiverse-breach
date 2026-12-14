#!/usr/bin/env node
// Prepare a reviewed, reference-led project-original batch for installCgRosterDeliveries.
// Supply original PNG paths on first import. Subsequent checks use the packaged native PNGs.
// node scripts/packageOriginalCg.mjs docs/cg/reviews/<batch>.json CG06=/path/image.png ... --write
// node scripts/packageOriginalCg.mjs docs/cg/reviews/<batch>.json
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, linkSync, lstatSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { buildCgId, buildCgPaths, createCgDefinition } from '../src/game/cg/cgSchema.js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const digest = data => createHash('sha256').update(data).digest('hex');
function local(name, folder) {
  assert(name.startsWith(folder + '/') && path.posix.normalize(name) === name, 'Invalid ' + folder + ' path');
  return path.join(ROOT, name);
}
const evidence = name => readFileSync(local(name, 'docs/cg'));
const spriteRoot = 'public/sprites/generated/heroes';
const picture = name => readFileSync(local(name, name.startsWith(spriteRoot + '/')
  ? spriteRoot : 'public/images/oc-worlds/v2'));

function seriesContext(plan) {
  const dlc = plan.manifestContext?.path?.match(/^DLC\/([a-zA-Z0-9]+)\/data\//)?.[1];
  const sprite = plan.referencePath.startsWith(spriteRoot + '/');
  if (!dlc) {
    assert(!sprite, 'An atlas requires an explicit DLC source');
    return { directory: 'public' };
  }
  const directory = 'DLC/' + dlc;
  const manifest = JSON.parse(readFileSync(local(directory + '/manifest.json', 'DLC')));
  assert.equal(manifest.universe, plan.universeName);
  assert.equal(manifest.directory, directory);
  assert(sprite, 'A DLC continuation requires its inspected sprite sheet');
  const declared = plan.manifestContext.existingDecor;
  if (!declared) return { directory: directory + '/assets' };
  assert(declared.id);
  const registry = JSON.parse(readFileSync(path.join(ROOT, 'src/game/cg/cgRosterArtwork.generated.json')));
  const decor = registry.entries.find(entry => entry.id === declared.id);
  assert(decor && decor.type === 'decorSolo' && decor.characterId === plan.characterId);
  assert.equal(decor.rightsClass, 'project-original');
  assert.equal(decor.referenceReviewFile, declared.referenceReviewFile);
  assert.equal(decor.characterKey, plan.characterKey);
  assert.equal(decor.universeKey, plan.universeKey);
  assert.equal(decor.universeName, plan.universeName);
  return { directory: directory + '/assets', decor };
}

function publish(files, write) {
  // Refuse conflicts before installing even one new file. Never replace an
  // already packaged source or silently rewrite an existing delivery receipt.
  const pending = [];
  for (const [name, bytes, source] of files) {
    if (!existsSync(name)) {
      assert(write, 'Missing artifact: ' + name);
      pending.push([name, bytes, source]);
    } else {
      assert.equal(digest(readFileSync(name)), digest(bytes), 'Existing artifact differs: ' + name);
    }
  }
  for (const [name, bytes, source] of pending) {
    mkdirSync(path.dirname(name), { recursive: true });
    if (source) {
      assert(lstatSync(source).isFile() && digest(readFileSync(source)) === digest(bytes),
        'Source changed during packaging: ' + source);
      linkSync(source, name);
    } else writeFileSync(name, bytes, { flag: 'wx' });
  }
}

// Older production plans already pin submitted prompts. Newer plans contain
// briefs only, so a dated review must pin the exact prompt used at delivery.
export function normalizePlan(review, plan) {
  const referencePath = plan.referencePath || 'public' + plan.sourcePath;
  return {
    ...plan, referencePath, referenceSha256: plan.referenceSha256 || plan.sourceSha256,
    sourceEvidenceFile: plan.sourceEvidenceFile || plan.referenceEvidence,
    universeName: plan.universeName || review.universeName,
    slots: plan.slots.map(info => {
      const supplied = review.slots[info.slot];
      if (!supplied) return info;
      const key = [plan.characterKey, review.batch, review.date, info.slot.toLowerCase()].join('-');
      // The fourteen pending designs keep using CG01 as their environment source.
      // Keep its planned ID when the delivery only installs the first portrait.
      const foundation = info.type === 'characterSolo' && Object.keys(review.slots).length === 1;
      const backgroundId = foundation
        ? 'cg-bg-' + plan.universeKey + '-' + plan.characterKey + '-charactersolo' : key;
      return {
        ...info, promptFile: info.promptFile || supplied.promptFile,
        authoredPromptSha256: info.authoredPromptSha256 || supplied.promptSha256,
        poseId: info.poseId || key, backgroundId: info.backgroundId || backgroundId
      };
    })
  };
}

export function validateCostumeReference(plan, info, costume, historyFile) {
  const documented = new Set([plan.sourceEvidenceFile, historyFile, plan.manifestContext?.path]);
  const others = (info.sourceRefs || []).filter(ref => !documented.has(ref));
  if (info.type !== 'iconicOutfitSwap') {
    assert(!costume && !others.length, 'Unplanned costume reference');
    return;
  }
  assert(info.slot === 'CG13' && info.slotNumber === 13, 'Costume references belong to CG13 only');
  assert(costume && others.length === 1, 'Missing secondary costume reference');
  assert.deepEqual(Object.keys(costume).sort(), ['path', 'sha256', 'sourceEvidenceFile', 'sourceEvidenceSha256'],
    'A costume cannot declare identity or override its reference scope');
  assert.equal(info.sourceRefs[0], plan.sourceEvidenceFile, 'The subject must remain the first identity reference');
  assert.deepEqual(others, [costume.sourceEvidenceFile], 'Unplanned costume source');
  const bytes = evidence(costume.sourceEvidenceFile);
  assert.equal(digest(bytes), costume.sourceEvidenceSha256, 'Costume receipt changed');
  const donor = JSON.parse(bytes);
  assert(donor.characterId && donor.characterId !== plan.characterId, 'Expected a different costume owner');
  if (donor.heroId) assert.equal(donor.heroId, donor.characterId);
  const sprite = ('public' + costume.path).startsWith(spriteRoot + '/');
  const role = sprite ? 'canonical-original-project-sprite-pack' : 'canonical-original-project-portrait';
  const ref = donor.references.find(row => row.role === role && row.canonicalProjectReference === true &&
    !row.excluded && !row.excludedFromGeneration &&
    row.viewed === true && row.sha256 === costume.sha256 &&
    (row.path === costume.path || row.path === 'public' + costume.path));
  assert(ref, 'Missing costume source portrait or sprite sheet');
  // Early DLC sheets recorded inspection dates and a byte-identical atlas
  // fingerprint, before individual "inspected" and "referencePurpose" fields.
  const legacySheet = sprite && donor.sourceKind === 'original-project-canon' &&
    ref.inspected == null && ref.referencePurpose == null && ref.viewedAt &&
    donor.retainedSourceCopy?.byteIdenticalToSelectedAtlas === true &&
    donor.retainedSourceCopy.sha256 === costume.sha256;
  assert(legacySheet || (ref.inspected === true && ref.referencePurpose === 'identity' &&
    ref.sourceScope === 'original-project-canon'), 'Expected an inspected original costume owner');
  assert.notEqual(costume.sha256, plan.referenceSha256, 'A costume cannot replace the subject');
  assert.equal(digest(picture('public' + costume.path)), costume.sha256, 'Costume image changed');
}

// Recheck the serialized receipt at both import boundaries. The gallery keeps
// the subject's original identity and only CG13 can cite the borrowed outfit.
export function validateCostumeReceipt(receipt) {
  const swaps = receipt.entries.filter(entry =>
    entry.type === 'iconicOutfitSwap' && entry.rightsClass === 'project-original');
  // Legacy deliveries and fan-art collaborations use separate evidence formats.
  if (!receipt.costumeReferences && (!swaps.length || !receipt.reviewFile)) return;
  assert.equal(swaps.length, 1, 'A costume receipt needs exactly one original outfit swap');
  const [swap] = swaps;
  assert.equal(swap.slotNumber, 13);
  const reviewBytes = evidence(receipt.reviewFile);
  assert.equal(digest(reviewBytes), receipt.reviewSha256, 'Costume review changed');
  const review = JSON.parse(reviewBytes);
  assert.equal(review.planFile, receipt.planFile);
  const plan = normalizePlan(review, JSON.parse(evidence(receipt.planFile)));
  validateReview(review, plan);
  const costume = review.slots.CG13?.costumeReference;
  assert(costume, 'Missing reviewed costume reference');
  assert.deepEqual(receipt.costumeReferences, { CG13: { ...costume, usedForIdentity: false } },
    'The receipt must preserve the reviewed costume-only scope');
  assert.equal(receipt.characterId, plan.characterId);
  assert.equal(receipt.sourceSha256, plan.referenceSha256);
  for (const entry of receipt.entries) {
    assert.equal(entry.characterId, plan.characterId);
    assert.equal(entry.referenceReviewFile, plan.sourceEvidenceFile);
    assert.deepEqual(entry.sourceRefs.slice(0, 2), [plan.sourceEvidenceFile, plan.referencePath.slice(6)]);
    const borrowed = entry.sourceRefs.filter(ref => ref === costume.sourceEvidenceFile || ref === costume.path);
    assert.deepEqual(borrowed, entry === swap ? [costume.sourceEvidenceFile, costume.path] : [],
      'Only CG13 can cite the borrowed costume');
  }
}

export function validateReview(review, plan) {
  assert.equal(review.schemaVersion, 1);
  assert.match(review.batch, /^[a-z][a-z0-9-]*$/);
  assert.match(review.date, /^\d{4}-\d{2}-\d{2}$/);
  assert(plan.universeName && plan.characterId);
  if (plan.heroId) assert.equal(plan.heroId, plan.characterId);
  assert.equal(plan.referenceSha256, digest(picture(plan.referencePath)));
  const bytes = evidence(plan.sourceEvidenceFile);
  assert.equal(plan.sourceEvidenceSha256, digest(bytes));
  const source = JSON.parse(bytes);
  assert.equal(source.characterId, plan.characterId);
  assert.equal(source.heroId, plan.characterId);
  const isSprite = plan.referencePath.startsWith(spriteRoot + '/');
  const role = isSprite ? 'canonical-original-project-sprite-pack' : 'canonical-original-project-portrait';
  const authority = source.references.find(ref => ref.viewed && ref.inspected && ref.role === role &&
    'public' + ref.path === plan.referencePath && ref.sha256 === plan.referenceSha256);
  assert(authority && (source.sourceAuthority === 'internalCanonicalOriginalProject' ||
    authority.sourceScope === 'original-project-canon'), 'Missing inspected project reference');
  // Some V2 receipts predate referencePurpose. Only the originally inspected
  // portrait with the explicit internal-canon scope can supply a missing flag.
  const legacyPortrait = !isSprite && source.sourceKind === 'original-project-internal-canon' &&
    source.sourceActuallyViewed === true && authority.referencePurpose == null &&
    authority.canonicalProjectReference == null;
  assert(legacyPortrait || (authority.canonicalProjectReference && authority.referencePurpose === 'identity'),
    'Expected an identity reference');
  assert.notEqual(authority.usedForIdentity, false);
  let history;
  if (review.historicalReceipt) {
    const data = evidence(review.historicalReceipt.path);
    assert.equal(digest(data), review.historicalReceipt.sha256, 'Historical receipt changed');
    history = JSON.parse(data);
    assert.equal(history.characterId, plan.characterId);
  }
  const manifest = plan.manifestContext;
  if (manifest) {
    const origin = manifest.path.startsWith('DLC/') ? 'DLC' : 'src/game';
    assert.equal(digest(readFileSync(local(manifest.path, origin))), manifest.sha256, 'Manifest changed');
  }
  const slots = Object.keys(review.slots).sort();
  assert(slots.length, 'Empty review');
  const used = new Set([plan.referenceSha256]);
  if (review.slots.CG13?.costumeReference) used.add(review.slots.CG13.costumeReference.sha256);
  return slots.map(slot => {
    assert.match(slot, /^CG(0[1-9]|1[0-5])$/);
    const info = plan.slots.find(s => s.slot === slot);
    assert(info && info.slotNumber === Number(slot.slice(2)), 'Unplanned slot ' + slot);
    assert(!info.costumeReferences?.length && (!info.sourcePath || 'public' + info.sourcePath === plan.referencePath),
      'Multiple references require a separate review');
    assert.equal(digest(evidence(info.promptFile)), info.authoredPromptSha256, slot + ' prompt changed');
    const { title, summary, note, nativeSha256, poseBrief, costumeReference, background } = review.slots[slot];
    if (history) {
      assert(info.sourceRefs.includes(review.historicalReceipt.path));
      assert(history.unattemptedSlots?.some(previous => previous.slot === slot && previous.type === info.type),
        'Historical receipt does not document this pending slot');
    }
    validateCostumeReference(plan, info, costumeReference, review.historicalReceipt?.path);
    for (const key of ['location', 'foreground', 'midground', 'background', 'lighting']) {
      assert((background?.[key] || info.background?.[key])?.length > 15, slot + ' needs ' + key);
    }
    assert(poseBrief?.length > 20, slot + ' needs a pose description');
    for (const text of [title.fr, title.en, summary.fr, summary.en, note, poseBrief]) {
      assert(typeof text === 'string' && text.trim(), 'Missing review text for ' + slot);
    }
    assert.match(nativeSha256, /^[a-f0-9]{64}$/);
    assert(!used.has(nativeSha256), 'Duplicate native image for ' + slot);
    used.add(nativeSha256);
    return info;
  });
}

export async function packageCgAssets(native, stem, slot) {
  const files = new Map();
  const meta = await sharp(native).metadata();
  assert(meta.format === 'png' && meta.channels === 3 && !meta.hasAlpha &&
    meta.width >= 1000 && meta.width * 4 === meta.height * 3, slot + ' expected a 3:4 RGB PNG');
  const assets = {};
  for (const [key, extension, width, quality] of [
    ['source', '.png'], ['master', '.webp', 1536, 92], ['thumbnail', '-thumb.webp', 384, 82]
  ]) {
    const encoded = !width ? native : await sharp(native).resize(width, width * 4 / 3, { fit: 'fill' })
      .webp({ quality, effort: 6, smartSubsample: true }).toBuffer();
    const m = await sharp(encoded).metadata();
    const name = stem + extension;
    files.set(name, encoded);
    assets[key] = { path: name, sha256: digest(encoded), bytes: encoded.length,
      width: m.width, height: m.height, format: m.format, channels: m.channels };
  }
  return { assets, files };
}

export async function packageOriginalCg(reviewFile, { sources = {}, write = false } = {}) {
  const reviewBytes = evidence(reviewFile);
  const review = JSON.parse(reviewBytes);
  const { date, planFile, batch } = review;
  const plan = normalizePlan(review, JSON.parse(evidence(planFile)));
  const slots = validateReview(review, plan);
  const { directory, decor } = seriesContext(plan);
  for (const key of Object.keys(sources)) assert(Object.hasOwn(review.slots, key), 'Unreviewed source ' + key);
  const { characterId, characterKey, characterName, universeKey, universeName, incarnation,
    sourceEvidenceFile: referenceReviewFile, referencePath, referenceSha256: sourceSha256 } = plan;
  const suffix = batch + '-' + date;
  const receipt = {
    schemaVersion: 1, date, characterId, heroId: characterId, incarnation, planFile,
    canonicalFidelityApproved: false, sourceSha256, reviewFile, reviewSha256: digest(reviewBytes),
    ...(review.historicalReceipt && { historicalReceipt: review.historicalReceipt }),
    entries: [], promptSha256: {}, deliveredNewSlots: slots.length
  };
  const files = new Map();
  const originals = new Map();
  for (const info of slots) {
    const { slot, slotNumber, type, family, canonStatus, backgroundId, poseId, promptFile, themeBrief } = info;
    const { title, summary, note, poseBrief, background: corrections } = review.slots[slot];
    const background = { ...info.background, ...corrections };
    const identity = { characterKey, universeKey, type };
    const paths = buildCgPaths(identity);
    const stem = paths.imagePath.replace(/openai-v1\.webp$/, suffix);
    assert(stem.endsWith(suffix));
    const native = readFileSync(sources[slot] || local(directory + stem + '.png', directory + '/cg'));
    assert.equal(digest(native), review.slots[slot].nativeSha256, slot + ' native image changed');
    if (sources[slot]) originals.set(stem + '.png', sources[slot]);
    const { assets, files: assetsToInstall } = await packageCgAssets(native, stem, slot);
    for (const [name, bytes] of assetsToInstall) {
      assert(!files.has(name), 'Duplicate destination ' + name);
      files.set(name, bytes);
    }
    const entry = {
      id: buildCgId(identity), universeKey, universeName, characterKey, characterId, heroId: characterId, characterName,
      title: { fr: characterName + ' — ' + title.fr, en: characterName + ' — ' + title.en },
      type, slotNumber, family, rarity: family === 'What If' ? 'anomaly' : family === 'Fan Art' ? 'rare' : 'stable',
      canonStatus, continuityId: universeKey + '-' + characterKey + '-current-selected-v2-2026',
      contentRating: 'family', ageStatus: 'unknown-family-safe-only', consentStatus: 'no-romance',
      characterReferenceId: characterKey + '-current-selected-v2-original-2026',
      promptId: 'cg-' + characterKey + '-' + type + '-' + suffix,
      promptSummary: summary, publishedAt: date, source: 'openai', rightsClass: 'project-original',
      sourceRefs: [referenceReviewFile, referencePath.slice(6), planFile],
      credits: {
        fr: 'Création originale de Multiverse Breach, illustrée avec OpenAI ImageGen à partir du portrait interne V2.',
        en: 'Original Multiverse Breach artwork illustrated with OpenAI ImageGen from the internal V2 portrait.'
      },
      unlock: { type: 'heroOwned', heroId: characterId },
      imagePath: assets.master.path, thumbnailPath: assets.thumbnail.path, generationMode: 'openai-imagegen-built-in',
      promptFile, referenceReviewFile, backgroundId, backgroundDescription: Object.values(background).join(' '),
      background, poseId, poseBrief, themeBrief, themeSource: planFile,
      visualReview: {
        status: 'internal-reference-compared-with-limitations', canonicalFidelityApproved: false, notes: [note],
        limitations: ['Une seule vue de référence du personnage. Les détails non visibles et la fidélité absolue restent à vérifier.']
      },
      assets
    };
    if (review.historicalReceipt) entry.sourceRefs.push(review.historicalReceipt.path);
    if (directory !== 'public') {
      entry.continuityId = decor?.continuityId || universeKey + '-' + characterKey + '-runtime-atlas-2026';
      entry.characterReferenceId = decor?.characterReferenceId || characterKey + '-project-sprite-pack-2026';
      entry.sourceRefs.push(plan.manifestContext.path);
      entry.credits = {
        fr: 'Création originale de Multiverse Breach, illustrée avec OpenAI ImageGen à partir de la planche de sprites du DLC.',
        en: 'Original Multiverse Breach artwork illustrated with OpenAI ImageGen from the DLC character sprite sheet.'
      };
      entry.visualReview.limitations = ['La planche de sprites fixe la silhouette et la palette. Les détails hors champ restent à vérifier.'];
    }
    const costume = review.slots[slot].costumeReference;
    if (costume) {
      entry.sourceRefs.push(costume.sourceEvidenceFile, costume.path);
      entry.visualReview.limitations.push('La deuxième référence documente uniquement le costume emprunté.');
      receipt.costumeReferences ||= {};
      receipt.costumeReferences[slot] = { ...costume, usedForIdentity: false };
    }
    createCgDefinition({ ...entry, ...paths });
    receipt.entries.push(entry);
    receipt.promptSha256[slot] = info.authoredPromptSha256;
  }
  const output = 'docs/cg/' + characterKey + '-' + suffix + '.json';
  const encoded = JSON.stringify(receipt, null, 2) + '\n';
  assert.doesNotMatch(encoded, /\/workspace\/|\/tmp\/|file:\/\//);
  const prepared = [...files].flatMap(([name, bytes]) => {
    const source = local(directory + name, directory + '/cg');
    const result = [[source, bytes, originals.get(name)]];
    if (directory !== 'public') result.push([local('public' + name, 'public/cg'), bytes, source]);
    return result;
  });
  publish([...prepared, [local(output, 'docs/cg'), encoded]], write);
  return { output, entries: receipt.entries.length, assets: files.size };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [, , review, ...args] = process.argv;
  assert(review, 'Expected a review JSON file, then optional CGxx=/path/image.png and --write');
  const sources = {};
  for (const arg of args.filter(value => value !== '--write')) {
    assert.match(arg, /^CG\d\d=.+\.png$/);
    const key = arg.slice(0, 4);
    assert(!Object.hasOwn(sources, key), 'Duplicate input ' + key);
    sources[key] = arg.slice(5);
  }
  console.log(await packageOriginalCg(review, { sources, write: args.includes('--write') }));
}
