import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { applyDeliveries, selectDeliveries } from './publishCgContinuations.mjs';

const receipt = 'docs/cg/brokk-embervein-finale-2026-12-14.json';
const load = name => JSON.parse(readFileSync(new URL('../' + name, import.meta.url)));

test('a receipt must match the installed record, including the review and slot', () => {
  const registry = load(receipt);
  const changes = selectDeliveries([receipt], registry);
  assert.equal(changes.get('brokk_embervein').size, 10);
  assert.throws(() => selectDeliveries([receipt, receipt], registry), /Duplicate delivery/);
  registry.entries[0].title.fr += '!';
  assert.throws(() => selectDeliveries([receipt], registry), /Install the exact reviewed delivery/);
});

function fixture() {
  const entry = load(receipt).entries[0];
  const { characterId, id, type, themeSource, backgroundId, poseBrief, themeBrief } = entry;
  const changes = new Map([[characterId, new Map([['CG06', entry]])]]);
  const pending = { status: 'needs-theme/reference', selectedType: type, authoredBriefFile: themeSource };
  const matrix = { CG01: { status: 'generated', entryId: 'first' }, CG06: pending };
  const plan = {
    subjects: [{ characterId, matrix, entryIds: ['first'] }],
    entries: [{ id: 'first', history: 'retained' }], backgrounds: [{ id: 'earlier' }],
    summary: { generated: 1 }
  };
  const fresh = structuredClone(plan);
  fresh.subjects[0].entryIds.push(id);
  fresh.subjects[0].matrix.CG06 = {
    status: 'generated', generatedImageCount: 1, type, entryId: id, themeSource: [themeSource],
    backgroundId, themeBrief, poseBrief
  };
  fresh.entries[0].history = 'rebuilt';
  fresh.entries.push({ id });
  fresh.backgrounds.push({ id: backgroundId });
  fresh.summary.generated++;
  const bible = { subjects: [{ characterId, localVisuals: [], cgRequirements: { themes: {
    CG06: { status: 'planned-not-generated', continuityStatus: 'source-identity-in-original-scene' }
  } } }] };
  return { plan, fresh, bible, changes };
}

test('republication is idempotent and preserves unrelated artwork and source qualifications', () => {
  const { plan, fresh, bible, changes } = fixture();
  assert.equal(applyDeliveries(plan, bible, fresh, changes), 1);
  assert.equal(plan.entries[0].history, 'retained');
  assert.equal(plan.subjects[0].matrix.CG01.entryId, 'first');
  const dossier = bible.subjects[0];
  assert.equal(dossier.localVisuals.length, 2);
  assert(dossier.localVisuals.every(v => v.role === 'project-generated-art' && !v.selectedInRuntime));
  assert.equal(dossier.cgRequirements.themes.CG06.status, 'generated');
  assert.equal(dossier.cgRequirements.themes.CG06.visualFidelityApproved, false);
  const before = structuredClone([plan, bible]);
  assert.equal(applyDeliveries(plan, bible, fresh, changes), 0);
  assert.deepEqual([plan, bible], before);
});

test('neither an exclusion nor a different alternative can be overwritten by a receipt', () => {
  for (const change of [{ status: 'not-applicable-source-reviewed' }, { selectedType: 'different' }]) {
    const { plan, fresh, bible, changes } = fixture();
    Object.assign(plan.subjects[0].matrix.CG06, change);
    assert.throws(() => applyDeliveries(plan, bible, fresh, changes), /exclusion|Wrong alternative/);
  }
});

test('each newly installed scene needs its own receipt before publication', () => {
  const { plan, fresh, bible, changes } = fixture();
  fresh.summary.generated++;
  assert.throws(() => applyDeliveries(plan, bible, fresh, changes), /Another delivery/);
});
