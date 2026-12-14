#!/usr/bin/env node
// Prepare a reviewed, portrait-led project-original batch for installCgRosterDeliveries.
// Supply original PNG paths on first import. Subsequent checks use the packaged native PNGs.
// node scripts/packageOriginalCg.mjs docs/cg/reviews/<batch>.json CG06=/path/image.png ... --write
// node scripts/packageOriginalCg.mjs docs/cg/reviews/<batch>.json
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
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
const picture = name => readFileSync(local(name, 'public/images/oc-worlds/v2'));

function publish(files, write) {
  // Refuse conflicts before installing even one new file. Never replace an
  // already packaged source or silently rewrite an existing delivery receipt.
  const pending = [];
  for (const [name, bytes] of files) {
    if (!existsSync(name)) {
      assert(write, 'Missing artifact: ' + name);
      pending.push([name, bytes]);
    } else {
      assert.equal(digest(readFileSync(name)), digest(bytes), 'Existing artifact differs: ' + name);
    }
  }
  for (const [name, bytes] of pending) {
    mkdirSync(path.dirname(name), { recursive: true });
    writeFileSync(name, bytes, { flag: 'wx' });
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
      return {
        ...info, promptFile: info.promptFile || supplied.promptFile,
        authoredPromptSha256: info.authoredPromptSha256 || supplied.promptSha256,
        poseId: info.poseId || key, backgroundId: info.backgroundId || key
      };
    })
  };
}

function validateCostume(info, costume, identityFile) {
  const others = (info.sourceRefs || []).filter(ref => ref !== identityFile);
  if (!others.length) return assert(!costume, 'Unplanned costume reference');
  assert(info.type === 'iconicOutfitSwap' && costume, 'Missing secondary costume reference');
  assert.deepEqual(others, [costume.sourceEvidenceFile]);
  const bytes = evidence(costume.sourceEvidenceFile);
  assert.equal(digest(bytes), costume.sourceEvidenceSha256);
  assert(JSON.parse(bytes).references.some(ref => ref.viewed && ref.canonicalProjectReference &&
    ref.role === 'canonical-original-project-portrait' && ref.path === costume.path &&
    ref.sha256 === costume.sha256), 'Missing costume source portrait');
  assert.equal(digest(picture('public' + costume.path)), costume.sha256);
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
  assert(source.references.some(ref => ref.viewed && ref.canonicalProjectReference &&
    (source.sourceAuthority === 'internalCanonicalOriginalProject' || ref.sourceScope === 'original-project-canon') &&
    ref.role === 'canonical-original-project-portrait' && ref.referencePurpose === 'identity' &&
    'public' + ref.path === plan.referencePath && ref.sha256 === plan.referenceSha256), 'Missing inspected portrait');

  const slots = Object.keys(review.slots).sort();
  assert(slots.length, 'Empty review');
  const used = new Set([plan.referenceSha256]);
  return slots.map(slot => {
    assert.match(slot, /^CG(0[1-9]|1[0-5])$/);
    const info = plan.slots.find(s => s.slot === slot);
    assert(info && info.slotNumber === Number(slot.slice(2)), 'Unplanned slot ' + slot);
    assert(!info.costumeReferences?.length && (!info.sourcePath || 'public' + info.sourcePath === plan.referencePath),
      'Multiple references require a separate review');
    assert.equal(digest(evidence(info.promptFile)), info.authoredPromptSha256, slot + ' prompt changed');
    const { title, summary, note, nativeSha256, poseBrief, costumeReference, background } = review.slots[slot];
    validateCostume(info, costumeReference, plan.sourceEvidenceFile);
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
  for (const key of Object.keys(sources)) assert(Object.hasOwn(review.slots, key), 'Unreviewed source ' + key);
  const { characterId, characterKey, characterName, universeKey, universeName, incarnation,
    sourceEvidenceFile: referenceReviewFile, referencePath, referenceSha256: sourceSha256 } = plan;
  const suffix = batch + '-' + date;
  const receipt = {
    schemaVersion: 1, date, characterId, heroId: characterId, incarnation, planFile,
    canonicalFidelityApproved: false, sourceSha256, reviewFile, reviewSha256: digest(reviewBytes),
    entries: [], promptSha256: {}, deliveredNewSlots: slots.length
  };
  const files = new Map();
  for (const info of slots) {
    const { slot, slotNumber, type, family, canonStatus, backgroundId, poseId, promptFile, themeBrief } = info;
    const { title, summary, note, poseBrief, background: corrections } = review.slots[slot];
    const background = { ...info.background, ...corrections };
    const identity = { characterKey, universeKey, type };
    const paths = buildCgPaths(identity);
    const stem = paths.imagePath.replace(/openai-v1\.webp$/, suffix);
    assert(stem.endsWith(suffix));
    const native = readFileSync(sources[slot] || local('public' + stem + '.png', 'public/cg'));
    assert.equal(digest(native), review.slots[slot].nativeSha256, slot + ' native image changed');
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
  const prepared = [...files].map(([name, bytes]) => [local('public' + name, 'public/cg'), bytes]);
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
