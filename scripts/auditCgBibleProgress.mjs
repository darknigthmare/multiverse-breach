#!/usr/bin/env node
// Read-only audit of the 15-slot bible against the gallery actually used in game.
// Historical receipt statuses are intentionally not evidence of current media.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import sharp from 'sharp';
import { CG_GALLERY_CATALOG } from '../src/game/cg/cgRosterCatalog.js';
import { resolveCgVersions } from '../src/game/cg/cgRevisions.js';
import { MANIFEST_FILE, SLOT_IDS } from './buildCgGlobalBatch.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const readJson = name => JSON.parse(readFileSync(path.join(ROOT, name), 'utf8'));
const assetKeys = { source: 'sourcePath', master: 'imagePath', thumbnail: 'thumbnailPath' };
const increment = (counts, key) => { counts[key] = (counts[key] || 0) + 1; };
const digest = data => createHash('sha256').update(data).digest('hex');

export async function inspectCgAsset(root, kind, file, pin) {
  assert.match(file, /^\/cg\/(?:[a-z0-9-]+\/)+[a-z0-9-]+\.(png|webp)$/);
  const data = await readFile(path.join(root, 'public', file));
  assert(!data.subarray(0, 48).toString().startsWith('version https://git-lfs.github.com/'), 'Git LFS pointer');
  const sha256 = digest(data);
  if (pin) {
    assert.equal(pin.path, file, 'Unexpected media path');
    assert.equal(data.length, pin.bytes, 'Byte length differs');
    assert.equal(sha256, pin.sha256, 'SHA-256 differs');
  }
  const { width, height, format, channels, hasAlpha } = await sharp(data).metadata();
  assert.equal(format, kind === 'source' ? 'png' : 'webp', 'Unexpected image format');
  assert(channels === 3 && !hasAlpha, 'Opaque RGB required');
  assert.equal(width * 4, height * 3, 'Expected 3:4');
  if (pin) assert(width === pin.width && height === pin.height, 'Unexpected dimensions');
  if (kind === 'source') assert(width >= 1000 && height >= 1300, 'Source too small');
  else assert.equal(width, kind === 'master' ? 1536 : 384, 'Unexpected derivative size');
  return sha256;
}

function indexBy(rows, key) {
  const result = new Map(rows.map(row => [row[key], row]));
  assert.equal(result.size, rows.length, 'Duplicate ' + key);
  return result;
}

export async function auditCgProgress({
  plan, bible, batch, originals, catalog = CG_GALLERY_CATALOG, root = ROOT,
  hero, oc = false, gaps = false, archives = [], inspect = inspectCgAsset
}) {
  const definitions = indexBy(catalog, 'id');
  const master = indexBy(originals, 'id');
  const deliveries = indexBy(plan.entries, 'id');
  const authority = indexBy(bible.subjects, 'characterId');
  const queue = indexBy(batch.subjects, 'characterId');
  const subjects = indexBy(plan.subjects, 'characterId');
  const previous = new Map(archives.map(item => [item.cgId + '/' + item.revisionId, item.assets]));
  const slotTypes = indexBy(plan.slots, 'slot');
  assert.deepEqual([...slotTypes.keys()], SLOT_IDS, 'Expected CG01 through CG15');
  assert.equal(subjects.size, authority.size, 'Inconsistent bible size');
  assert.equal(subjects.size, queue.size, 'Inconsistent queue size');
  if (hero) assert(subjects.has(hero), 'Unknown hero ' + hero);
  const totals = {
    subjects: 0, subjectsComplete: 0, subjectsPartial: 0, subjectsUnstarted: 0,
    slots: 0, notApplicable: 0, published: 0, available: 0, unavailable: 0, unproduced: 0,
    archived: 0, archivedAvailable: 0, checkedFiles: 0, filesWithoutRecordedHash: 0
  };
  const report = { totals, originals: { available: 0, applicable: 0, subjectsIllustrated: 0, portraits: 0, portraitsApplicable: 0, subjectsComplete: 0, unproduced: 0, readyForGeneration: 0 }, bySlot: {}, unproducedByQueue: {}, corrections: {},
    originalReferences: { subjects: 0, verified: 0, missing: [] }, issues: [] };
  if (hero || gaps) report.subjects = [];
  const seen = new Set();
  const fingerprints = new Map();
  const universes = new Map();
  for (const [characterId, subject] of subjects) {
    const profile = authority.get(characterId);
    const jobs = indexBy(queue.get(characterId).jobs, 'slot');
    const themes = profile.cgRequirements.themes;
    assert.deepEqual(Object.keys(themes).sort(), SLOT_IDS, characterId + ' incomplete bible');
    assert.deepEqual(Object.keys(subject.matrix).sort(), SLOT_IDS, characterId + ' incomplete matrix');
    assert.deepEqual([...jobs.keys()].sort(), SLOT_IDS, characterId + ' incomplete queue');
    if (hero && characterId !== hero) continue;
    const isOriginal = profile.incarnation?.status === 'original-project-canon';
    if (oc && !isOriginal) continue;
    let hasVerifiedReference = false;
    totals.subjects++;
    const row = { characterId, universe: subject.universe, available: 0, notApplicable: [], missing: {} };
    if (isOriginal) {
      report.originalReferences.subjects++;
      const refs = queue.get(characterId).references.identity.filter(ref =>
        ref.identityUse === 'internal-original-authority' && ref.qualifiesIdentity && ref.viewed);
      const valid = [];
      for (const ref of refs) {
        try {
          assert(profile.localVisuals.some(item => item.canonicalProjectReference && item.viewed
            && item.path === ref.path && item.sha256 === ref.sha256), 'Missing internal portrait in bible');
          assert.match(ref.resolvedPath, /^(?:(?:public|DLC\/[\w-]+\/assets)\/(?:images|sprites|visuals)|docs\/cg\/references)\/[\w/.,+-]+$/);
          assert.match(ref.sourceFile, /^docs\/cg\/[a-zA-Z0-9/_.-]+\.json$/);
          assert(![ref.resolvedPath, ref.sourceFile].some(file => file.includes('..')));
          for (const [file, expected] of [[ref.resolvedPath, ref.sha256], [ref.sourceFile, ref.sourceReceiptSha256]]) {
            assert.equal(digest(await readFile(path.join(root, file))), expected, 'Reference SHA-256 differs');
          }
          valid.push(ref.resolvedPath);
        } catch (error) {
          report.issues.push({ characterId, file: ref.resolvedPath, reason: error.message.split('\n')[0] });
        }
      }
      hasVerifiedReference = valid.length > 0;
      if (hasVerifiedReference) report.originalReferences.verified++;
      else report.originalReferences.missing.push(characterId);
      if (hero) row.identityReferences = valid;
    }
    for (const [slot, cell] of Object.entries(subject.matrix)) {
      const job = jobs.get(slot);
      const slotCount = report.bySlot[slot] ??= { available: 0, unavailable: 0, unproduced: 0, notApplicable: 0 };
      const count = key => { totals[key]++; slotCount[key]++; };
      totals.slots++;
      const key = characterId + '/' + slot;
      if (cell.status.startsWith('not-applicable-')) {
        assert(!cell.entryId && (cell.source || (cell.reason && cell.sourceRefs?.length)), key + ' undocumented N/A');
        assert.equal(job.queueStatus, 'not-applicable-documented', key + ' inconsistent N/A');
        count('notApplicable');
        row.notApplicable.push(slot);
        continue;
      }
      if (isOriginal && slot === 'CG01') report.originals.portraitsApplicable++;
      if (cell.status !== 'generated') {
        assert(!job.currentAssets && !cell.generatedImageCount, key + ' inconsistent queue');
        count('unproduced');
        if (isOriginal) {
          report.originals.unproduced++;
          if (hasVerifiedReference && job.queueStatus === 'ready-for-generation') report.originals.readyForGeneration++;
        }
        increment(report.unproducedByQueue, job.queueStatus);
        row.missing[slot] = job.queueStatus;
        continue;
      }
      totals.published++;
      const id = cell.entryId;
      assert(!seen.has(id), key + ' repeated gallery ID');
      seen.add(id);
      const entry = deliveries.get(id);
      const definition = definitions.get(id);
      const original = master.get(id);
      assert(entry?.galleryRegistered && definition && original, key + ' missing from registry');
      assert(slotTypes.get(slot).types.includes(cell.type), key + ' wrong type');
      for (const record of [entry, definition, original]) {
        assert(record.characterId === characterId && record.type === cell.type, key + ' identity mismatch');
      }
      assert.equal(themes[slot].type, cell.type, key + ' bible mismatch');
      assert.equal(job.production.entryId, id, key + ' job mismatch');
      assert.deepEqual(job.currentAssets, entry.currentAssets, key + ' job media mismatch');
      if (/correction/.test(job.queueStatus)) increment(report.corrections, job.queueStatus);
      const versions = resolveCgVersions(definition, { unlockedHeroes: [characterId] });
      assert(versions.length && versions[0].revisionId === entry.currentRevisionId, key + ' wrong selected version');
      for (const version of versions) {
        if (!version.isCurrent) totals.archived++;
        // Recover the two intermediate revisions from the historical delivery audit.
        const assets = version.revisionId === 'catalog-original' ? original.assets
          : version.isCurrent ? entry.currentAssets : previous.get(id + '/' + version.revisionId);
        if (version.isCurrent) assert.deepEqual(assets, entry.currentAssets, key + ' manifest mismatch');
        let ok = true;
        for (const [kind, field] of Object.entries(assetKeys)) {
          const file = version[field];
          if (!assets) totals.filesWithoutRecordedHash++;
          try {
            if (assets) assert(assets[kind]?.sha256, 'Missing SHA-256');
            const digest = await inspect(root, kind, file, assets?.[kind]);
            const owner = fingerprints.get(digest);
            assert(!owner, 'Repeated image bytes from ' + owner);
            fingerprints.set(digest, file);
            totals.checkedFiles++;
          } catch (error) {
            ok = false;
            report.issues.push({ key, version: version.revisionId, file, reason: error.code === 'ENOENT'
              ? 'Unavailable in this checkout' : error.message.split('\n')[0] });
          }
        }
        if (!version.isCurrent) {
          if (ok) totals.archivedAvailable++;
        } else if (ok) {
          count('available');
          row.available++;
          if (isOriginal && slot === 'CG01') report.originals.portraits++;
        } else {
          count('unavailable');
          row.missing[slot] = 'unavailable-in-checkout';
        }
      }
    }
    row.applicable = SLOT_IDS.length - row.notApplicable.length;
    const complete = row.available === row.applicable;
    const world = universes.get(row.universe) || {
      name: row.universe, subjects: 0, subjectsComplete: 0, available: 0, applicable: 0
    };
    world.subjects++;
    if (complete) world.subjectsComplete++;
    world.available += row.available;
    world.applicable += row.applicable;
    universes.set(row.universe, world);
    if (isOriginal) {
      if (row.available > 0) report.originals.subjectsIllustrated++;
      if (complete) report.originals.subjectsComplete++;
      report.originals.available += row.available;
      report.originals.applicable += row.applicable;
    }
    if (complete) totals.subjectsComplete++;
    else if (row.available) totals.subjectsPartial++;
    else totals.subjectsUnstarted++;
    if (hero || (gaps && !complete)) report.subjects.push(row);
  }
  if (!hero && !oc) {
    assert.equal(seen.size, definitions.size, 'Gallery artwork outside the production matrix');
    assert.equal(seen.size, master.size, 'Manifest artwork outside the production matrix');
  }
  assert(totals.subjects, 'Empty selection');
  totals.universes = universes.size;
  // Give unfinished collections priority. Compare exact ratios, including
  // unavailable local assets in the denominator and excluding documented N/A.
  const rank = row => row.available === row.applicable ? 2 : row.available ? 0 : 1;
  report.byUniverse = [...universes.values()].sort((a, b) =>
    rank(a) - rank(b) || b.available * a.applicable - a.available * b.applicable
    || String(a.name).localeCompare(String(b.name), 'fr'));
  totals.applicable = totals.slots - totals.notApplicable;
  totals.availablePercent = Number((100 * totals.available / totals.applicable).toFixed(3));
  return report;
}

const themesFr = [
  'Portrait', 'Équipement', 'Décor', 'Scène d’univers', 'Action', 'Entrée', 'Victoire', 'Défaite',
  'Plage', 'Service', 'Humour', 'Alignement inversé', 'Variante ou costume', 'Version zombie', 'Débuts ou avenir'
];
const numberFr = value => value.toLocaleString('fr-FR', { maximumFractionDigits: 3 });

export function formatCgProgress({ totals, originals, originalReferences, bySlot, byUniverse, issues, subjects }, selection = {}) {
  const ratio = (label, done, total) => {
    const percent = total ? numberFr(100 * done / total) + ' %' : '—';
    return '| ' + [label, numberFr(done), numberFr(total), percent].join(' | ') + ' |';
  };
  const lines = [
    '# Bible des illustrations · ' + (selection.hero || (selection.oc ? 'Créations originales' : 'Ensemble du catalogue')), '',
    '| Périmètre | Nombre | Total | Part |', '| --- | ---: | ---: | ---: |',
    ratio('Illustrations disponibles', totals.available, totals.applicable),
    ratio('Cases à produire', totals.unproduced, totals.applicable),
    ratio('Livraisons indisponibles sur ce poste', totals.unavailable, totals.applicable),
    ratio('Fiches complètes', totals.subjectsComplete, totals.subjects),
    ratio('Fiches partielles', totals.subjectsPartial, totals.subjects),
    ratio('Fiches sans illustration disponible', totals.subjectsUnstarted, totals.subjects),
    ratio('Variantes archivées accessibles', totals.archivedAvailable, totals.archived)
  ];
  if (byUniverse?.length) {
    const applicable = byUniverse.filter(world => world.applicable);
    lines.push(ratio('Univers entièrement illustrés', applicable.filter(world => world.available === world.applicable).length, applicable.length));
  }
  if (originalReferences.subjects) lines.push(
    ratio('Illustrations de personnages originaux', originals.available, originals.applicable),
    ratio('Personnages originaux avec au moins une illustration', originals.subjectsIllustrated, originalReferences.subjects),
    ratio('Portraits CG01 des originaux', originals.portraits, originals.portraitsApplicable),
    ratio('Séries originales complètes', originals.subjectsComplete, originalReferences.subjects),
    ratio('Références originales vérifiées', originalReferences.verified, originalReferences.subjects)
  );
  if (originals.unproduced) lines.push(
    ratio('Scènes originales prêtes parmi celles à produire', originals.readyForGeneration, originals.unproduced));
  lines.push('', '## Par thème', '', '| Thème | Disponibles | Applicables | Part |', '| --- | ---: | ---: | ---: |');
  SLOT_IDS.forEach((id, i) => {
    const { available, unavailable, unproduced } = bySlot[id];
    lines.push(ratio(id + ' · ' + themesFr[i], available, available + unavailable + unproduced));
  });
  if (byUniverse?.length && (selection.oc || selection.universes)) {
    lines.push('', '## Par univers', '', '| Univers | Disponibles | Applicables | Part | Séries complètes |',
      '| --- | ---: | ---: | ---: | ---: |');
    for (const row of byUniverse) {
      const name = String(row.name).replaceAll('|', '\\|');
      lines.push(ratio(name, row.available, row.applicable) + ' ' + row.subjectsComplete + '/' + row.subjects + ' |');
    }
  }
  if (subjects?.length) {
    lines.push('', '## Par fiche', '', '| Identifiant | Disponibles | Applicables | Part |', '| --- | ---: | ---: | ---: |');
    for (const row of subjects) lines.push(ratio(row.characterId, row.available, row.applicable));
  }
  lines.push('', numberFr(totals.notApplicable) + ' cases hors périmètre. ' + numberFr(totals.checkedFiles)
    + ' fichiers vérifiés. Les variantes comptent séparément. La fidélité visuelle reste à évaluer.');
  if (issues.length) lines.push('', '**Anomalies à examiner**', '', ...issues.map(item =>
    '- ' + (item.key || item.characterId) + ' · ' + item.file + ' · ' + item.reason));
  return lines.join('\n');
}

async function main() {
  const { values } = parseArgs({ options: {
    hero: { type: 'string' }, oc: { type: 'boolean' }, gaps: { type: 'boolean' }, bilan: { type: 'boolean' },
    universes: { type: 'boolean' }, help: { type: 'boolean' }
  } });
  if (values.help) {
    console.log('node scripts/auditCgBibleProgress.mjs [--hero ID] [--oc] [--gaps] [--bilan] [--universes]\nRead-only audit. Use --bilan for French Markdown, --universes for a per-world breakdown. File failures return 1. No visual approval is inferred.');
    return;
  }
  const report = await auditCgProgress({
    ...values,
    plan: readJson('docs/cg/roster-production-2026-10-18.json'),
    bible: readJson('docs/cg/roster-fidelity-bible-2026-10-18.json'),
    batch: readJson(MANIFEST_FILE),
    archives: readJson('docs/cg/fidelity-delivery-wave12-2026-11-01.json').registeredRevisions,
    originals: [...readJson('public/cg/cg-manifest.json').entries,
      ...readJson('src/game/cg/cgRosterArtwork.generated.json').entries]
  });
  console.log(values.bilan ? formatCgProgress(report, values) : JSON.stringify(report, null, 2));
  if (report.issues.length) process.exitCode = 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
