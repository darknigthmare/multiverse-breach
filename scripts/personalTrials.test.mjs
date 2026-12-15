import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { createServer } from './fixtures/ssrTestServer.mjs';

let vite, roster, arcs, project, Engine;
before(async () => {
  vite = await createServer({ appType: 'custom', logLevel: 'silent', server: { middlewareMode: true } });
  const load = async (name) => vite.ssrLoadModule('/src/game/' + name + '.js');
  roster = (await load('heroes')).HEROES_DB;
  arcs = (await load('narrativeSystems')).CHARACTER_NARRATIVE_ARCS;
  project = (await load('characterArcStage')).projectCharacterArcStage;
  Engine = (await load('nonCombatTrial')).EngineNonCombatTrial;
});
after(async () => {
  await vite?.close();
});
test('Every non-combat personal arc keeps its IDs, required hero and reward, and can finish without an enemy', () => {
  const people = roster.filter((h) => h.nonCombat);
  const types = new Set();
  assert.equal(people.length, 101);
  for (const hero of people) {
    const arc = arcs.find((a) => a.heroId === hero.id);
    assert.ok(arc, hero.id);
    const stage = project(arc);
    assert.equal(stage.requiredTeam.heroId, hero.id);
    assert.equal(stage.id, arc.stageId);
    assert.equal(stage.rewardItemId, arc.rewardItemId);
    assert.equal(stage.universe, hero.universe);
    assert.equal(stage.mode, 'Smash');
    assert.equal(stage.bossName, null);
    assert.ok(stage.disableItems && stage.disableHazards && stage.nonCombatTrial);
    assert.deepEqual(stage.enemyRoster, []);
    assert.doesNotMatch(JSON.stringify(arc.missions), /Vaincre|Defeat /i);
    for (const lang of ['fr', 'en']) {
      assert.ok(stage.nonCombatTrial.objective[lang]);
      assert.ok(arc.title[lang].includes(hero.name));
    }
    types.add(stage.nonCombatTrial.type);
    const results = [];
    const e = new Engine(
      800,
      450,
      [hero],
      stage.finalePolicy,
      null,
      null,
      (r, s) => results.push([r, s]),
      stage,
    );
    assert.equal(e.enemies.length, 0);
    e.autoBattle = true;
    for (let tick = 0; tick < 1900 && !e.gameOver; tick++) e.update({});
    assert.equal(results.length, 1, hero.id);
    assert.equal(results[0][0], 'victory', hero.id);
    assert.equal(results[0][1].progressPct, 100);
    assert.ok(results[0][1].objects.every((o) => o.completed));
    e.dispose?.();
  }
  assert.equal(types.size, 6);
});
test('A protected escort and active fighters retain their native mission paths', () => {
  const duck = project(arcs.find((a) => a.heroId === 'saturnin_duck'));
  assert.ok(duck.escort);
  assert.equal(duck.nonCombatTrial, undefined);
  assert.ok(duck.requiredTeam.excludedHeroIds.includes('saturnin_duck'));
  const combatIds = new Set(roster.filter((h) => !h.nonCombat).map((h) => h.id));
  assert.ok(arcs.filter((a) => combatIds.has(a.heroId)).every((a) => !a.nonCombatTrial));
});
