#!/usr/bin/env node
// Publish only the reviewed continuations already installed by installCgRosterDeliveries.
// Keep all earlier scenes, source judgments, historical attempts and unrelated work intact.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { createGlobalBatch, loadCgGenerationHistory, MANIFEST_FILE } from './buildCgGlobalBatch.mjs';
import { validateCostumeReceipt } from './packageOriginalCg.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const digest = data => createHash('sha256').update(data).digest('hex');
const read = file => {
  assert(!path.isAbsolute(file) && !file.includes('..'));
  return readFileSync(path.join(root, file), 'utf8');
};
const json = file => JSON.parse(read(file));
const encode = value => JSON.stringify(value, null, 2) + '\n';
const pin = (file, contents) => ({ path: file, sha256: digest(contents), bytes: Buffer.byteLength(contents) });
const PLAN = 'docs/cg/roster-production-2026-10-18.json';
const BIBLE = 'docs/cg/roster-fidelity-bible-2026-10-18.json';
const ROSTER = 'src/game/cg/cgRosterArtwork.generated.json';
const unique = rows => [...new Set(rows)];
const byId = rows => new Map(rows.map(row => [row.id, row]));

export function selectDeliveries(files, registry) {
  assert(files.length, 'Pass at least one delivery receipt in docs/cg');
  const installed = byId(registry.entries);
  const changes = new Map();
  for (const file of files) {
    assert.match(file, /^docs\/cg\/[a-z0-9-]+\.json$/);
    const receipt = json(file);
    assert.equal(receipt.schemaVersion, 1);
    assert.equal(receipt.canonicalFidelityApproved, false);
    assert(receipt.entries.length && receipt.entries.length === receipt.deliveredNewSlots);
    validateCostumeReceipt(receipt);
    assert.equal(digest(read(receipt.reviewFile)), receipt.reviewSha256, 'Changed review: ' + file);
    const plan = json(receipt.planFile);
    assert.equal(plan.characterId, receipt.characterId);
    for (const entry of receipt.entries) {
      const slot = 'CG' + String(entry.slotNumber).padStart(2, '0');
      assert.equal(entry.characterId, receipt.characterId);
      assert.equal(entry.type, plan.slots.find(row => row.slot === slot)?.type);
      assert.equal(entry.visualReview.canonicalFidelityApproved, false);
      assert.equal(digest(read(entry.promptFile)), receipt.promptSha256[slot], 'Changed prompt: ' + entry.id);
      assert.deepEqual(installed.get(entry.id), entry, 'Install the exact reviewed delivery first: ' + entry.id);
      const slots = changes.get(entry.characterId) || new Map();
      assert(!slots.has(slot), 'Duplicate delivery: ' + entry.id);
      slots.set(slot, entry);
      changes.set(entry.characterId, slots);
    }
  }
  return changes;
}

export function applyDeliveries(plan, bible, fresh, changes) {
  const revisedSubjects = new Map(fresh.subjects.map(s => [s.characterId, s]));
  const authorities = new Map(bible.subjects.map(s => [s.characterId, s]));
  const updated = new Set(), backgrounds = new Set();
  let added = 0;
  for (const subject of plan.subjects) {
    const slots = changes.get(subject.characterId);
    if (!slots) continue;
    const current = revisedSubjects.get(subject.characterId);
    const dossier = authorities.get(subject.characterId);
    for (const [slot, entry] of slots) {
      const prior = subject.matrix[slot], cell = current.matrix[slot];
      assert(cell.status === 'generated' && cell.generatedImageCount === 1 && cell.entryId === entry.id);
      assert.equal(cell.type, entry.type);
      assert(!prior.status.startsWith('not-applicable'), 'Cannot replace a documented exclusion');
      if (prior.status === 'generated') {
        assert.deepEqual(prior, cell, 'A revision must preserve the previously delivered scene');
      } else {
        assert.equal(prior.type || prior.selectedType, entry.type, 'Wrong alternative: ' + entry.id);
        assert.equal(prior.authoredBriefFile, entry.themeSource, 'Wrong plan: ' + entry.id);
        added++;
      }
      updated.add(entry.id);
      backgrounds.add(cell.backgroundId);
      subject.matrix[slot] = cell;
      const themes = dossier.cgRequirements.themes;
      themes[slot] = {
        slot, type: entry.type, themeBrief: cell.themeBrief, poseBrief: cell.poseBrief,
        backgroundBrief: entry.backgroundDescription, status: 'generated',
        continuityStatus: themes[slot].continuityStatus,
        source: unique([].concat(cell.themeSource, entry.themeSource)),
        sourceComparisonRequired: true, visualFidelityApproved: false
      };
      for (const { path } of [entry.assets.source, entry.assets.master]) {
        const old = dossier.localVisuals.find(v => v.path === path);
        if (old) {
          assert(old.exists && old.role === 'project-generated-art');
          continue;
        }
        const index = dossier.localVisuals.findIndex(v => v.sourceFile);
        dossier.localVisuals.splice(index < 0 ? dossier.localVisuals.length : index, 0, {
          path, role: 'project-generated-art', exists: true, selectedInRuntime: false,
          status: 'existing-project-art-not-independent-canon-proof'
        });
      }
    }
    for (const cell of Object.values(subject.matrix)) {
      if (cell.environmentSourceId) assert.equal(cell.environmentSourceId, subject.matrix.CG01.backgroundId,
        'The first portrait must preserve the environment source of all pending scenes');
    }
    subject.entryIds = current.entryIds;
  }
  assert.equal(updated.size, [...changes.values()].reduce((n, slots) => n + slots.size, 0));
  assert.equal(fresh.summary.generated, plan.summary.generated + added, 'Another delivery is absent from these receipts');
  const merge = (previous, rebuilt, changed) => {
    const saved = byId(previous);
    assert.equal(rebuilt.filter(row => changed.has(row.id)).length, changed.size);
    return rebuilt.map(row => {
      if (changed.has(row.id)) return row;
      assert(saved.has(row.id), 'Unrelated addition: ' + row.id);
      return saved.get(row.id);
    });
  };
  plan.entries = merge(plan.entries, fresh.entries, updated);
  plan.backgrounds = merge(plan.backgrounds, fresh.backgrounds, backgrounds);
  plan.summary = fresh.summary;
  return added;
}

function refreshQueue(batch, plan, bible, changes, files, entries) {
  const generationHistory = loadCgGenerationHistory(root, new Set(changes.keys()));
  const currentVisualReviews = new Map(entries.map(entry => [entry.id, entry.visualReview]));
  const next = createGlobalBatch({ root, plan, bible, inputs: batch.inputs, generationHistory, currentVisualReviews });
  for (const [i, subject] of batch.subjects.entries()) {
    const current = next.subjects[i];
    assert.equal(subject.characterId, current.characterId);
    const conditions = subject.target.sourceCoverage.explicitSourceCoverageConditions || [];
    for (const condition of conditions) {
      if (condition.sourceKind === 'current-bible-field' && condition.sourceFile === BIBLE) {
        condition.sourceSha256 = batch.inputs.bible.sha256;
      }
    }
    const slots = changes.get(subject.characterId);
    if (!slots) continue;
    subject.jobs = subject.jobs.map(prior => {
      if (!slots.has(prior.slot)) return prior;
      const job = current.jobs.find(row => row.slot === prior.slot);
      assert.equal(job.queueStatus, 'delivered-current', subject.characterId + ' ' + prior.slot);
      const history = [...prior.generationHistory, ...job.generationHistory];
      job.generationHistory = [...new Map(history.map(event => [JSON.stringify(event), event])).values()];
      return job;
    });
  }
  const pins = new Map(batch.generationReceiptPins.map(item => [item.path, item]));
  for (const file of files) {
    const receipt = generationHistory.receipts.find(item => item.path === file);
    assert(receipt, 'Unrecognized delivery: ' + file);
    if (pins.has(file)) assert.deepEqual(pins.get(file), receipt, 'Published receipt changed');
    pins.set(file, receipt);
  }
  batch.generationReceiptPins = [...pins.values()].sort((a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0);
  const jobs = batch.subjects.flatMap(subject => subject.jobs);
  const { summary } = batch;
  summary.registeredVersions += plan.summary.generated - summary.actualDeliveredCg;
  summary.actualDeliveredCg = plan.summary.generated;
  summary.remainingSlots = plan.summary.totalRequestedSlotsNotProduced;
  summary.queueStatuses = Object.fromEntries(unique(jobs.map(j => j.queueStatus)).sort()
    .map(status => [status, jobs.filter(j => j.queueStatus === status).length]));
  summary.jobsWithRecordedNonAttempt = jobs.filter(job => job.generationHistory.some(event => event.kind === 'non-attempt')).length;
  summary.currentProviderRefusedOrCorrectionRefusedJobs = jobs.filter(job =>
    ['provider-refused', 'source-correction-refused'].includes(job.queueStatus)).length;
}

async function publish(files, write) {
  const { buildCgRosterProductionPlan, buildCgRosterProductionReport, serializeCgRosterProductionPlan } =
    await import('./buildCgRosterProductionPlan.mjs');
  const registry = json(ROSTER);
  const changes = selectDeliveries(files, registry);
  const batch = json(MANIFEST_FILE);
  for (const input of Object.values(batch.inputs)) {
    if (input.path !== ROSTER) assert.deepEqual(input, pin(input.path, read(input.path)), 'Input changed: ' + input.path);
  }
  const plan = json(PLAN), bible = json(BIBLE);
  const fresh = await buildCgRosterProductionPlan({ historicalRiftEvidence: true });
  const rebuiltSha256 = digest(serializeCgRosterProductionPlan(fresh));
  const added = applyDeliveries(plan, bible, fresh, changes);
  const outputs = new Map([[PLAN, serializeCgRosterProductionPlan(plan)],
    [PLAN.replace('.json', '.md'), buildCgRosterProductionReport(plan)], [BIBLE, encode(bible)]]);
  batch.inputs.plan = pin(PLAN, outputs.get(PLAN));
  batch.inputs.bible = pin(BIBLE, outputs.get(BIBLE));
  batch.inputs.roster = pin(ROSTER, read(ROSTER));
  refreshQueue(batch, plan, bible, changes, files, registry.entries);
  outputs.set(MANIFEST_FILE, encode(batch));
  for (const [file, content] of outputs) {
    if (content === read(file)) continue;
    assert(write, 'Outdated file: ' + file + '. Re-run with --write to publish.');
    writeFileSync(path.join(root, file), content);
  }
  console.log({ added, rebuiltSha256, plan: batch.inputs.plan.sha256, registered: batch.summary.registeredVersions,
    active: batch.summary.actualDeliveredCg, pending: batch.summary.remainingSlots });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = parseArgs({ options: { write: { type: 'boolean' } }, allowPositionals: true });
  await publish(args.positionals, Boolean(args.values.write));
}
