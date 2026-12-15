import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { createServer } from './fixtures/ssrTestServer.mjs';
import { OPTIONAL_CHARACTER_STORIES } from '../src/game/optionalCharacterStories.js';
import { getNarrativePage, getPersonalStoryTimeline } from '../src/game/narrativeArcIndex.js';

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

test('a personal index beyond 120 cards remains navigable and searchable by either title', () => {
  const groups = Array.from({ length: 145 }, (_, index) => ({
    label: 'Lisa', primaryUniverse: 'Springfield', arcs: [{ title: index === 144
      ? { fr: 'Le recours de Lisa', en: 'Lisa’s appeal' } : { fr: 'Le solo', en: 'The solo' } }]
  }));
  assert.equal(getNarrativePage(groups, { page: 7, pageSize: 24 }).items[0], groups.at(-1));
  for (const query of ['Lisa APPEAL', 'Springfield recours']) {
    assert.deepEqual(getNarrativePage(groups, { page: 7, query }).items, [groups.at(-1)]);
  }
  assert.equal(getNarrativePage(groups, { query: 'absent' }).total, 0);
});

test('the personal objective belongs to its own encounter even if other world stages are linked', () => {
  const arc = arcs.find(item => item.heroId === 'cybil_bennett');
  const trial = project(arc);
  const linked = { id: 101, name: 'Earlier encounter' };
  const before = getPersonalStoryTimeline(arc, [linked, trial], [linked.id], 'fr');
  assert.deepEqual(before.filter(row => row.stage).map(row => row.stage), [linked, trial]);
  assert.match(before.find(row => row.stage === trial).text, /quatorze tours/);
  assert.equal(before.at(-1).status, 'locked');
  assert.ok(!before.at(-1).text.includes(arc.outro.fr));
  const after = getPersonalStoryTimeline(arc, [trial], [trial.id], 'en');
  assert.ok(after.every(node => node.status === 'done'));
  assert.equal(after.at(-1).text, arc.outro.en);
});

test('the City story wave has distinct bilingual arcs and objectives matching the actual personal encounters', async () => {
  const { getTacticsBattlefield } = await vite.ssrLoadModule('/src/game/tacticsBattlefields.js');
  const { createSmashArena } = await vite.ssrLoadModule('/src/game/smashArenas.js');
  const { getStableContentIndex } = await vite.ssrLoadModule('/src/game/dlcContentIdentity.js');
  const worlds = new Set([
    'Halo', 'Resident Evil', 'Silent Hill', 'Stargate', 'Half-Life', 'Metal Gear', 'Doom',
    'Stargate Atlantis', 'Stargate Universe', 'Stargate Infinity', 'Spider: The Video Game',
    'Final Fantasy VII', 'Final Fantasy VIII', 'Final Fantasy XIII', 'Final Fantasy XV',
    'Tomb Raider', 'The Simpsons', 'Futurama', 'Alien', 'Aliens', 'Portal', 'The Matrix', 'Mass Effect'
  ]);
  const people = roster.filter(hero => worlds.has(hero.universe));
  const personal = people.map(hero => arcs.find(arc => arc.heroId === hero.id));
  assert.equal(people.length, 167);
  assert.ok(personal.every(arc => arc && !arc.intro.fr.includes('signature que le Nexus ne peut pas')));
  const stories = personal.filter(arc => arc.personalObjective);
  assert.equal(stories.length, 147);
  assert.deepEqual(new Set(stories.map(arc => arc.heroId)), new Set(Object.keys(OPTIONAL_CHARACTER_STORIES)));
  for (const lang of ['fr', 'en']) {
    for (const field of ['title', 'intro', 'outro']) {
      const texts = stories.map(arc => arc[field][lang].trim());
      assert.ok(texts.every(Boolean));
      assert.equal(new Set(texts).size, stories.length, lang + ' ' + field);
    }
  }
  for (const arc of stories) {
    const stage = project(arc);
    const index = getStableContentIndex('generatedCharacterArcs', arc.heroId, -1);
    assert.ok(index >= 0);
    assert.equal(stage.id, 9300 + index);
    assert.equal(stage.requiredTeam.heroId, arc.heroId);
    assert.equal(stage.rewardItemId, 'char_auto_' + arc.heroId + '_nexus');
    assert.deepEqual(arc.unlock, index % 2 === 0
      ? { type: 'level', value: 2 + index % 4 } : { type: 'clears', value: 2 + index % 10 });
    assert.equal(arc.missions.length, 3);
    assert.ok([arc.intro, ...arc.missions, arc.outro].every(row => row.fr && row.en && row.fr !== row.en));
    const field = stage.mode === 'Tactics' ? getTacticsBattlefield(stage)
      : stage.mode === 'Smash' ? createSmashArena(stage, 760, 360) : null;
    assert.equal(arc.personalObjective, field ? field.objective : 'atb', arc.heroId);
    const target = { extract: 2, portals: 3, control: 3, survive: 14 }[arc.personalObjective];
    if (target) assert.equal(field.objectiveTarget, target, arc.heroId);
  }
});
