import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { register } from 'node:module';
import { test } from 'node:test';

register('./sourceSceneTestLoader.mjs', import.meta.url);
const { verifyCgDeliveryHistory } = await import('./cgRosterPlanSnapshot.mjs');
const read = file => JSON.parse(readFileSync(new URL('../' + file, import.meta.url)));
const published = read('docs/cg/roster-production-2026-10-18.json');
const registry = read('src/game/cg/cgRosterArtwork.generated.json');
const changed = (rows, selected, edit) => rows.map(row => row === selected ? edit(structuredClone(row)) : row);

test('the four historical CG publication cohorts remain intact within the new production plan', () => {
  assert.deepEqual(verifyCgDeliveryHistory(published, registry), {
    '2333c2c0c5': 1436, f22f97912: 1766, '4bb931b66': 1779, '50c8dde80': 1805
  });
  assert.equal(published.summary.generated, 1840);
  assert.equal(registry.entries.length, 1757);
});

test('the 26 earlier Wave 14 deliveries still complete three series with unique originals', () => {
  const fresh = registry.entries.slice(1696, 1722);
  assert.equal(fresh.length, 26);
  const existing = new Set(registry.entries.slice(0, 1696).map(row => row.assets.source.sha256));
  const slots = Array.from({ length: 15 }, (_, i) => i + 1);
  const additions = { brokk_embervein: slots.slice(5), korr_venn: slots, mj_performer: [13] };
  for (const [owner, expected] of Object.entries(additions)) {
    const rows = fresh.filter(row => row.characterId === owner);
    const subject = published.subjects.find(row => row.characterId === owner);
    assert.deepEqual(rows.map(row => row.slotNumber).sort((a, b) => a - b), expected);
    assert.equal(subject.entryIds.length, 15);
    for (const row of rows) {
      assert.ok(!existing.has(row.assets.source.sha256));
      existing.add(row.assets.source.sha256);
      const entry = published.entries.find(item => item.id === row.id);
      assert.equal(entry.status, 'generated');
      assert.equal(entry.characterId, owner);
      assert.equal(entry.galleryRegistered, true);
      assert.equal(entry.generatedImageCount, 1);
      for (const key of ['source', 'master', 'thumbnail']) {
        assert.equal(entry.currentAssets[key].sha256, row.assets[key].sha256);
      }
    }
  }
});

test('Essor completes two series and starts eight others without replacing existing images', () => {
  const rows = registry.entries.slice(1722);
  assert.equal(rows.length, 35);
  const fresh = new Map(rows.map(row => [row.id, row]));
  assert.equal(fresh.size, 35);
  const prior = new Set(published.entries.filter(row => row.generatedImageCount && !fresh.has(row.id))
    .map(row => row.currentAssets.source.sha256));
  const solos = ['oryn_pell', 'sio_lume', 'ysolde_quarz', 'bramm_treize', 'cael_rhizome',
    'mousse_noeud', 'elise_varenne', 'tomas_grey'];
  const owners = ['azael_vorn', 'stage_light_mj', ...solos];
  assert.deepEqual(new Set(rows.map(row => row.characterId)), new Set(owners));
  for (const id of owners) {
    const owner = published.subjects.find(row => row.characterId === id);
    const plan = read('docs/cg/' + id.replaceAll('_', '-') + '-wave14-plan-2026-12-14.json');
    const oldSlots = id === 'azael_vorn' ? ['CG02', 'CG03'] : id === 'stage_light_mj' ? ['CG03'] : [];
    const expected = solos.includes(id) ? 1 : 15;
    assert.equal(owner.entryIds.length, expected);
    for (const [slot, cell] of Object.entries(owner.matrix)) {
      const brief = plan.slots.find(row => row.slot === slot);
      const entry = fresh.get(cell.entryId);
      if (oldSlots.includes(slot)) {
        assert.equal(brief, undefined);
        assert.equal(entry, undefined);
        assert.equal(cell.generatedImageCount, 1);
        continue;
      }
      assert.equal(brief.generatedImageCount, 0);
      assert.equal(brief.status, 'planned-not-generated');
      if (expected === 1 && slot !== 'CG01') {
        assert.equal(entry, undefined);
        assert.equal(cell.generatedImageCount, 0);
        continue;
      }
      assert.equal(cell.status, 'generated');
      assert.equal(cell.generatedImageCount, 1);
      assert.equal(entry.type, brief.type);
      assert.equal(entry.slotNumber, brief.slotNumber);
      assert.equal(entry.characterId, id);
      assert.ok(!prior.has(entry.assets.source.sha256));
      prior.add(entry.assets.source.sha256);
      const item = published.entries.find(row => row.id === entry.id);
      assert.equal(item.galleryRegistered, true);
      for (const variant of ['source', 'master', 'thumbnail']) {
        assert.equal(item.currentAssets[variant].sha256, entry.assets[variant].sha256);
      }
    }
  }
});

test('112 of the 147 original briefs stay pending across eight owners', () => {
  const cells = published.subjects.flatMap(owner => Object.values(owner.matrix))
    .filter(cell => cell.authoredBriefFile?.endsWith('-wave14-plan-2026-12-14.json'));
  assert.equal(cells.length, 112);
  assert.ok(cells.every(cell => cell.generatedImageCount === 0 && cell.status.startsWith('needs-')));
  assert.equal(new Set(cells.map(cell => cell.authoredBriefFile)).size, 8);
});

test('a new delivery cannot silently change an unrelated unproduced request, identity or matrix', () => {
  const subject = published.subjects.find(row => row.characterId === 'pomni');
  const entry = published.entries.find(row => row.characterId === subject.characterId);
  assert.equal(entry.generatedImageCount, 0);
  for (const [family, selected, edit] of [
    ['entries', entry, row => ({ ...row, themeContinuity: 'new unrelated edition' })],
    ['subjects', subject, row => { row.identity.visualFidelityApproved = true; return row; }],
    ['subjects', subject, row => { row.matrix.CG02.status = 'not-applicable'; return row; }]
  ]) {
    const plan = { ...published, [family]: changed(published[family], selected, edit) };
    assert.throws(() => verifyCgDeliveryHistory(plan, registry), /outside the reviewed Wave 14/);
  }
});

test('Essor cannot change a Wave 14 identity or an unrelated pending brief', () => {
  const changes = [
    ['stage_light_mj', row => { row.identity.visualFidelityApproved = true; }],
    ['oryn_pell', row => { row.matrix.CG05.themeBrief = 'Another theme'; }]
  ];
  for (const [owner, edit] of changes) {
    const subject = published.subjects.find(row => row.characterId === owner);
    const subjects = changed(published.subjects, subject, row => { edit(row); return row; });
    assert.throws(() => verifyCgDeliveryHistory({ ...published, subjects }, registry), /outside the 35 reviewed Essor slots/);
  }
});

for (const [index, commit] of [[0, '2333c2c0c5'], [1682, 'f22f97912'], [1695, '4bb931b66'], [1721, '50c8dde80']]) {
  test(`CG ${commit} rejects a changed generation receipt, delivered entry, background or matrix`, () => {
    const receipt = registry.entries[index];
    const entry = published.entries.find(row => row.id === receipt.id);
    const background = published.backgrounds.find(row => row.id === entry.backgroundId);
    const subject = published.subjects.find(row => row.characterId === entry.characterId);
    const reason = new RegExp('changed at ' + commit);
    const entries = changed(registry.entries, receipt, row => ({ ...row, promptFile: 'replacement' }));
    assert.throws(() => verifyCgDeliveryHistory(published, { ...registry, entries }), reason);
    const cases = [
      ['entries', entry, row => ({ ...row, promptBrief: 'replacement' })],
      ['entries', entry, row => { row.currentAssets.master.sha256 = '0'.repeat(64); return row; }],
      ['backgrounds', background, row => ({ ...row, description: 'replacement' })],
      ['subjects', subject, row => {
        Object.values(row.matrix).find(cell => cell.entryId === entry.id).status = 'needs-reference';
        return row;
      }]
    ];
    for (const [family, selected, edit] of cases) {
      const plan = { ...published, [family]: changed(published[family], selected, edit) };
      assert.throws(() => verifyCgDeliveryHistory(plan, registry), reason);
    }
  });
}
