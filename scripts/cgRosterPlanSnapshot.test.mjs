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

test('the two historical CG publication cohorts remain intact within the new production plan', () => {
  assert.deepEqual(verifyCgDeliveryHistory(published, registry), { '2333c2c0c5': 1436, f22f97912: 1766 });
  assert.equal(published.summary.generated, 1779);
  assert.equal(registry.entries.length, 1696);
});

for (const [index, commit] of [[0, '2333c2c0c5'], [1682, 'f22f97912']]) {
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
