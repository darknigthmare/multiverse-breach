import assert from 'node:assert/strict';
import test, { after, before } from 'node:test';
import { createServer } from './fixtures/ssrTestServer.mjs';
import { getPersonalStoryTimeline } from '../src/game/narrativeArcIndex.js';
import { getThreadIncident } from '../src/game/threadIncidents.js';

let vite, heroes, arcs, project, tactics, melee, incidents;
before(async () => {
  vite = await createServer({ appType: 'custom', logLevel: 'silent', server: { middlewareMode: true } });
  const load = name => vite.ssrLoadModule('/src/game/' + name + '.js');
  heroes = (await load('heroes')).HEROES_DB;
  arcs = (await load('narrativeSystems')).CHARACTER_NARRATIVE_ARCS;
  project = (await load('characterArcStage')).projectCharacterArcStage;
  tactics = (await load('tacticsBattlefields')).getTacticsBattlefield;
  melee = (await load('smashArenas')).createSmashArena;
  incidents = heroes.filter(getThreadIncident).map(hero => ({ hero, arc: arcs.find(a => a.heroId === hero.id) }));
});
after(async () => { await vite?.close(); });

test('every personal story has a bilingual opening and preserves its own incarnation’s clue', () => {
  assert.equal(incidents.length, 1555);
  assert.equal(new Set(incidents.map(({ hero }) => hero.universe)).size, 458);
  for (const arc of arcs) {
    for (const row of [arc.intro, ...arc.missions, arc.outro]) assert.ok(row.fr && row.en, arc.heroId);
    assert.doesNotMatch(arc.intro.fr, /signature que le Nexus ne peut pas/);
    assert.doesNotMatch(arc.intro.en, /This personal arc is about how they/);
  }
  for (const lang of ['fr', 'en']) {
    for (const field of ['title', 'intro', 'outro']) {
      const texts = incidents.map(({ arc }) => arc[field][lang]);
      assert.equal(new Set(texts).size, incidents.length, lang + ' ' + field);
    }
    for (const { hero, arc } of incidents) {
      assert.ok(!hero.nonCombat && !arc.nonCombatTrial && !arc.escort, hero.id);
      assert.equal(arc.title[lang], getThreadIncident(hero).title[lang]);
      const clue = arc.title[lang].slice(hero.name.length + 3);
      assert.ok(clue && arc.intro[lang].includes(clue) && arc.outro[lang].includes(clue), hero.id);
      assert.equal(getThreadIncident({ ...hero, universe: 'Nexus de Convergence' }), null);
    }
  }
});

test('titles keep the original arenas, targets and modes, and the final instructions match the live objective', () => {
  const objectiveTypes = new Set();
  for (const { hero, arc } of incidents) {
    const stage = project(arc);
    const resolve = s => s.mode === 'Tactics' ? tactics(s) : s.mode === 'Smash' ? melee(s, 760, 360) : null;
    const field = resolve(stage);
    const before = resolve({ ...stage, name: 'Character Arc - ' + hero.name });
    assert.equal(field?.id, before?.id, hero.id);
    assert.equal(field?.objective, before?.objective, hero.id);
    assert.equal(field?.objectiveTarget, before?.objectiveTarget, hero.id);
    assert.equal(arc.personalObjective, field?.objective || 'atb', hero.id);
    assert.equal(stage.requiredTeam.heroId, hero.id);
    objectiveTypes.add(arc.personalObjective + '/' + (field?.objectiveTarget || 0));
    if (arc.personalObjective === 'control') {
      assert.match(arc.missions[2].fr, field.objectiveTarget === 4 ? /quatre points/ : /trois points/);
      assert.match(arc.missions[2].en, field.objectiveTarget === 4 ? /four points/ : /three points/);
    }
    for (const lang of ['fr', 'en']) {
      const before = getPersonalStoryTimeline(arc, [stage], [], lang);
      assert.equal(before.at(-1).status, 'locked');
      assert.ok(before[1].text.includes(arc.missions[2][lang]));
      const after = getPersonalStoryTimeline(arc, [stage], [stage.id], lang);
      assert.equal(after.at(-1).text, arc.outro[lang]);
    }
  }
  assert.equal(objectiveTypes.size, 18);
});
