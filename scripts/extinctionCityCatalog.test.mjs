import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { listTrackedRuntimePaths } from './dlcAssetPaths.mjs';
import { ENEMIES_DB } from '../src/game/enemies.js';
import { HEROES_DB } from '../src/game/heroes.js';
import { createPlayerHero } from '../src/game/playerHero.js';
import { isExtinctionCombatant } from '../src/game/extinctionContent.js';
import { extinctionVanguard,extinctionProtector } from '../src/game/extinctionRoster.js';
import { buildCatalog } from './extinction-city/catalog.mjs';
const trackedFiles = existsSync('TRACKED_FILES.txt') ? readFileSync('TRACKED_FILES.txt','utf8').split('\n') : listTrackedRuntimePaths(process.cwd());
const catalog = buildCatalog('80a54ea5bf203b7991c213775bd3c7ec4d8b3fba',trackedFiles);
test('all resolved characters are preserved in both modes',()=>{
 assert.equal(catalog.counts.heroes,1912);
 assert.equal(catalog.tables.Heros_Extinction.rows.length,1912);
 assert.equal(catalog.tables.Cite_personnages.rows.length,1912);
});
test('all threat occurrences including final boss and finale policies are explicit',()=>{
 const expected = Object.entries(ENEMIES_DB).flatMap(([universe,group]) =>
  (group.monsters || []).map((actor,index) => `Ennemi::${universe}::${actor.id || actor.name}::${index}`));
 assert.equal(expected.length,1519);
 assert.deepEqual(catalog.tables.Ennemis_FPS.rows.map(r=>r[0]).sort(),expected.sort());
 assert.equal(catalog.tables.Boss_FPS.rows.length,1507);
 assert.equal(catalog.tables.Finales_et_politiques.rows.length,129);
 const scene=readFileSync('src/components/HubScreen.jsx','utf8');
 // Shield deployment builds the three protectors in the arena module.
 const arena=readFileSync('src/game/extinctionArena.js','utf8');
 assert.ok(scene.includes('deployExtinctionShield(state, boss)'));
 assert.ok(scene.includes('extinctionVanguard[(index + wave) % extinctionVanguard.length]'));
 assert.ok(arena.includes('...extinctionProtector'));
 assert.ok(scene.includes("kind: 'Champion de Trame'"));
 const roster=[...extinctionVanguard,extinctionProtector];
 const rows=catalog.tables.Runtime_Extinction.rows;
 assert.deepEqual(rows.map(row=>row[0]).sort(),[...roster.map(actor=>actor.kind),'Champion de Trame'].sort());
 for(const enemy of roster){
  const row=rows.find(([kind])=>kind===enemy.kind);
  assert.equal(row[1],String(enemy.hp)+(enemy===extinctionProtector?'':' + 5 × vague'));
  assert.equal(+row[2],enemy.dmg);
  assert.equal(+row[3],enemy.speed);
 }
});
test('each universe has separate mode and city zone contracts',()=>{
 assert.equal(catalog.counts.universes,525);
 assert.equal(catalog.tables.Modes_par_univers.rows.length,525);
 assert.equal(catalog.tables.Cite_zones.rows.length,525);
});
test('noncombat identities do not get four FPS combat actions',()=>{
 assert.equal(catalog.counts.nonCombat,101);
 assert.equal(catalog.tables.Actions_FPS.rows.length,catalog.counts.combatants);
 assert.equal(catalog.counts.personalFpsBindings,3);
 assert.equal(catalog.counts.actionEntries,7244);
 const combatants = [createPlayerHero(), ...HEROES_DB].filter(isExtinctionCombatant);
 assert.deepEqual(catalog.tables.Actions_FPS.rows.map(r=>r[0]).sort(),combatants.map(h=>h.id).sort());
 const effects = new Map(catalog.tables.Projectiles_FPS.rows.map(r=>[r[0],r.slice(3,6)]));
 assert.equal(catalog.counts.projectileEntries,4423);
 assert.equal([...effects.values()].flat().filter(Boolean).length,catalog.counts.projectileEntries);
 for(const hero of combatants) {
  for(const [i,slot] of ['simple','secondary','special'].entries()) {
   const effect = effects.get(hero.id)?.[i];
   if(effect && hero[slot]?.type) assert.ok(effect.includes(`[${hero[slot].type}]`),hero.id+'::'+slot);
  }
 }
});
test('rows have stable unique keys, correct widths and no invented validation',()=>{
 for (const [name,table] of Object.entries(catalog.tables)) {
  assert.ok(table.rows.every(r=>r.length===table.headers.length),name);
  if(name!=='Sources') assert.equal(new Set(table.rows.map(r=>name==='Assets_FPS'?r[0]+'::'+r[3]:r[0])).size,table.rows.length,name);
  assert.ok(!table.rows.some(r=>r.includes('Validé')),name);
 }
});
test('source revision is pinned and invalid revisions are rejected',()=>{
 assert.equal(catalog.sourceCommit.length,40);
 assert.throws(()=>buildCatalog('main',[]));
});

test('source-bound Nexus progress never certifies all roster actions or individual world art',()=>{
 assert.equal(catalog.counts.runtimeSignatureHeroes,12);
 assert.equal(catalog.counts.runtimeSignatureActions,48);
 const actions=catalog.tables.Actions_FPS.rows;
 const coverage = `${catalog.counts.runtimeSignatureActions} actions pour ${catalog.counts.runtimeSignatureHeroes} profils`;
 assert.ok(catalog.tables.Actions_FPS.note.includes(coverage));
 for (const row of actions.filter(r=>r[7].startsWith('Partiel'))) assert.ok(row[7].includes(coverage),row[0]);
 assert.equal(actions.filter(r=>r[7].startsWith('Partiel — 4 actions')).length,12);
 assert.ok(actions.filter(r=>r[7].startsWith('À adapter')).length>1700);
 const relics=catalog.tables.Cite_props.rows.filter(r=>r[0].startsWith('gear::'));
 assert.equal(relics.length,catalog.counts.cityExhibitRecords);
 assert.ok(relics.every(r=>r[7]==='Partiel'&&r[6].includes('modèle personnel encore à produire')));
});
