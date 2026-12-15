import assert from 'node:assert/strict';
import test from 'node:test';
import { register } from 'node:module';
register('./sourceSceneTestLoader.mjs', import.meta.url);

const { default: manifest } = await import('../src/game/originalUniversesManifest.json');
const { createSmashArena } = await import('../src/game/smashArenas.js');
const { getExpandedStages } = await import('../src/game/expandedUniverses.js');
const { EngineSmash } = await import('../src/game/engineSmash.js');
const { HEROES_DB } = await import('../src/game/heroes.js');
const { ENEMIES_DB } = await import('../src/game/enemies.js');
const { resolveStageEnemyData } = await import('../src/game/stageEnemyResolver.js');
const { drawOriginalArenaCue, drawOriginalArenaHud } = await import('../src/game/melee/originalArenaPresentation.js');
const { buildCustomRuntimeStage, normalizeCustomBattlePreset } = await import('../src/game/customBattle.js');
const { ORIGINAL_MELEE_ARENAS } = await import('../src/game/melee/originalArenas.js');

const layouts = Object.values(ORIGINAL_MELEE_ARENAS);
const campaign = getExpandedStages();
const stageOf = layout => campaign.find(s => s.stageKey === layout.source.stageKey);
const first = layout => HEROES_DB.find(h => h.universe === layout.source.universe && !h.nonCombat);
const custom = (layout, overrides = {}) => buildCustomRuntimeStage({
  preset: normalizeCustomBattlePreset({ mode: 'Smash', ...overrides }),
  archive: { universe: layout.source.universe },
  enemyData: { customRoster: [first(layout)] }
});
const noop = () => {};
function engine(layout, stage = stageOf(layout) || custom(layout), w = 960, h = 540, done = noop) {
  const native = ENEMIES_DB[stage.universe];
  const data = stage.isCustomBattle ? { ...native, customRoster: [first(layout)] }
    : resolveStageEnemyData({ stage, ...native });
  const e = new EngineSmash(w, h, [first(layout)], data, { add: noop }, noop, done, stage);
  e.syncPreMatchFromServer(3000);
  return e;
}
function place(a, p, x = (p.x1 + p.x2) / 2) {
  Object.assign(a, { x, y: p.y, vx: 0, vy: 0, ledge: null, state: 'idle', stateTimer: 0, jumpHeld: false, airJumps: 1 });
}
function step(e, keys) {
  const actor = e.getActiveHero();
  e.updateStageFlow();
  e.updateLocalVersusMovement(actor, null, keys);
  actor.vy += e.gravity;
  e.applyPhysics(actor);
}

test('the 20 exact campaign keys and Nexus custom use 21 distinct playable layouts without replacing other chapters', () => {
  const ids = new Set(), rules = new Set(), geometry = new Set();
  const types = { rout: 'waves', survive: 'survival', artifact: 'collect', control: 'capture', portals: 'portals', commander: 'boss', overload: 'overload' };
  for (const layout of layouts) {
    const free = createSmashArena(custom(layout), 960, 540);
    assert.equal(free.id, layout.id);
    assert.equal(free.source.universe, layout.source.universe);
    assert.equal(free.objective, types[layout.source.objectiveType]);
    ids.add(free.id); rules.add(free.realm.rule);
    geometry.add(JSON.stringify(free.platforms.map(({ x1, x2, y }) => [x1, x2, y])));
    const mission = manifest.universes.find(u => u.universe === layout.source.universe)?.stages.find(s => s.mode === 'Smash');
    if (mission) {
      const stage = stageOf(layout);
      assert.equal(stage.stageKey, mission.stageKey);
      assert.equal(createSmashArena(stage, 960, 540).id, free.id);
      assert.deepEqual(free.label, mission.name);
      assert.equal(free.objective, types[mission.objectiveType]);
      assert.notEqual(createSmashArena({ ...stage, stageKey: 'unrelated' }, 960, 540).id, free.id);
    } else assert.equal(free.id, 'nexus_relay');
    for (const flag of ['forceBaseArena', 'dlcSuppressedArena']) {
      assert.equal(createSmashArena({ ...custom(layout), [flag]: true }, 960, 540).id, 'training_flat');
    }
    assert.equal(createSmashArena({ ...custom(layout), smashArenaId: 'triplat_duel' }, 960, 540).id, 'triplat_duel');
    assert.equal(createSmashArena(custom(layout, { stageTopologyId: 'FLAT' }), 960, 540).realm, null);
  }
  assert.deepEqual([ids.size, rules.size, geometry.size], [21, 21, 21]);
});

test('every roster and pickup starts above a real support and both flanks are reachable by a real jump', t => {
  let jumps = 0;
  for (const layout of layouts) for (const [w, h] of [[760, 360], [1040, 460], [960, 540]]) {
    const e = engine(layout, custom(layout), w, h);
    try {
      const hero = e.getActiveHero(), floor = e.platforms[0];
      const { heroes, enemies, boss } = e.arena.spawns;
      for (const spawn of [...heroes, ...enemies, boss]) {
        assert.ok(spawn.y === floor.y && floor.x1 < spawn.x && spawn.x < floor.x2, layout.id);
      }
      for (const { x, y } of e.arena.pickups) {
        assert.ok(e.platforms.some(p => p.x1 <= x && x <= p.x2 && p.y >= y && p.y - y < .08 * h), layout.id);
      }
      for (const index of [1, 2]) {
        // Only the lit side is real. Wait for its half of the cycle.
        if (e.realmFlow.rule === 'lantern') {
          e.mobilePlatformElapsedMs = (index - 1) * e.realmFlow.period;
          e.updateStageFlow(0);
        }
        const deck = e.realmFlow.decks[index];
        assert.ok(e.platforms.includes(deck));
        const x = (deck.baseX1 + deck.baseX2) / 2;
        place(hero, floor, x);
        step(e, { jump: true });
        assert.ok(hero.vy < 0, layout.id);
        for (let tick = 0; tick < 112 && !e.isOnGround(hero); tick++) step(e, {});
        const landing = e.isOnGround(hero);
        assert.ok(landing && landing !== floor && hero.airJumps === 1, layout.id + ' at ' + h + ' side ' + index);
        jumps++;
      }
    } finally { e.dispose(); }
  }
  t.diagnostic(jumps + ' grounded jumps across 3 native resolutions');
});

test('every arena has a simulated effect, bilingual signal, restart isolation and a quiet competitive version', () => {
  for (const layout of layouts) {
    const e = engine(layout, custom(layout, { opponentControl: 'p2' }));
    const f = e.realmFlow;
    try {
      const a = e.getActiveHero(), floor = e.platforms[0];
      assert.equal(e.getCombatSummary().objective, 'elimination');
      const cue = [];
      const ctx = new Proxy({}, { get: (o, k) => o[k] || ((...args) => {
        assert.ok(args.every(v => typeof v === 'string' || Number.isFinite(v)), String(k));
        if (k === 'fillText') cue.push(args[0]);
      }) });
      e.mobilePlatformElapsedMs = f.period - 1700;
      e.updateStageFlow(0);
      assert.ok(f.warning, f.rule);
      drawOriginalArenaCue(ctx, e);
      for (const lang of ['fr', 'en']) {
        drawOriginalArenaHud(ctx, e, lang);
        assert.ok(cue.includes(layout.realm.hint[lang]));
      }
      e.setPaused(true);
      const before = e.mobilePlatformElapsedMs;
      e.update();
      assert.equal(e.mobilePlatformElapsedMs, before);
      e.setPaused(false);
      e.mobilePlatformElapsedMs = f.period - 700;
      e.updateDynamicPlatforms();
      const p = f.focus || (f.rule === 'consensus' ? f.decks[1] : floor);
      place(a, p);
      if (f.rule === 'acid') a.x = .94 * e.width;
      if (f.rule === 'gaze') a.facing = -1;
      if (f.rule === 'janus') a.x = f.lane * e.width;
      e.updateStageFlow(0);
      assert.ok(f.hidden || f.pulses > 0, layout.id);
      assert.equal(e.gameOver, false);
      if (f.hidden) assert.ok(!e.platforms.includes(f.hidden));
      const pulses = f.pulses;
      e.updateStageFlow(0);
      assert.equal(f.pulses, pulses, 'an actor cannot farm a single pulse');
      e.mobilePlatformElapsedMs = f.period + 100;
      e.updateStageFlow(0);
      assert.equal(f.cycle, 1);
      if (f.rule !== 'lantern') assert.equal(e.platforms.length, layout.realm.decks.length + 1);
      if (f.rule === 'midnight') assert.notEqual(f.decks[1].y, f.decks[1].baseY);
    } finally { e.dispose(); }
    assert.equal(f.hits.size, 0);
    for (const change of [{ stageVariant: 'competitive' }, { stageEventIntensity: 'off' }]) {
      const quiet = engine(layout, custom(layout, change));
      try {
        quiet.mobilePlatformElapsedMs = f.period - 700;
        quiet.updateStageFlow(0);
        assert.equal(quiet.realmFlow.pulses, 0);
        assert.equal(quiet.realmFlow.hidden, null);
        assert.equal(quiet.platforms.some(p => p.motion), false);
        assert.equal(quiet.realmFlow.enabled, false);
      } finally { quiet.dispose(); }
    }
  }
});

for (const layout of layouts.filter(l => stageOf(l))) {
  test(layout.id + ' honors the live mission and reports completion exactly once', () => {
    const outcomes = [];
    const e = engine(layout, stageOf(layout), 960, 540, outcome => outcomes.push(outcome));
    try {
      assert.ok(e.realmMission);
      const hero = e.getActiveHero();
      // Isolate navigation and scoring from damage by retiring each wave.
      // The boss and guards are all created by the real stage resolver.
      for (let i = 1; i < e.maxWaves; i++) {
        e.enemies.length = 0;
        e.update();
      }
      assert.equal(e.enemies[0].name, e.stage.bossName);
      e.enemies.length = 0;
      e.update();
      if (['capture', 'survival', 'portals', 'collect'].includes(layout.objective)) {
        assert.equal(e.gameOver, false, 'the last enemy cannot skip a mission goal');
        e.autoBattle = true;
        for (let i = 0; i < 6000 && !e.gameOver; i++) e.update();
      }
      assert.ok(hero.currentHp > 0);
      assert.equal(e.meleeOutcomeResult, 'victory', layout.id + ' at ' + hero.x + ',' + hero.y + ' progress ' + e.objectiveProgress);
      assert.equal(e.getCombatSummary().objectivePct, 100);
      for (let i = 0; i < 260; i++) e.update();
      assert.deepEqual(outcomes, ['victory']);
    } finally { e.dispose(); }
  });
}

test('all twenty chapters can be won against their real waves by an unmodified native trio', t => {
  t.mock.method(Math, 'random', () => .5);
  for (const layout of layouts.filter(l => stageOf(l))) {
    const stage = stageOf(layout);
    const heroes = HEROES_DB.filter(h => h.universe === stage.universe).slice(0, 3);
    const opponents = resolveStageEnemyData({ stage, ...ENEMIES_DB[stage.universe] });
    const e = new EngineSmash(960, 540, heroes, opponents, { add: noop }, noop, noop, stage);
    try {
      e.syncPreMatchFromServer(3000);
      e.autoBattle = true;
      for (let i = 0; i < 7200 && !e.gameOver; i++) e.update();
      assert.equal(e.meleeOutcomeResult, 'victory', layout.id);
      assert.equal(e.getCombatSummary().objectivePct, 100, layout.id);
      if (layout.objective === 'capture') assert.ok(e.realmFlow.cycle >= 1, layout.id);
      t.diagnostic(stage.id + ' · ' + e.objectiveTick + ' ticks · ' + e.meleeOutcomeResult);
    } finally { e.dispose(); }
  }
});

test('the gaze can be avoided and light intensity scales the cost of exposed rain', () => {
  for (const [rule, face, intensity, loss] of [['gaze', 1, 'full', 0], ['gaze', -1, 'full', 0],
    ['acid', 1, 'full', 6], ['acid', 1, 'light', 3]]) {
    const layout = layouts.find(l => l.realm.rule === rule);
    const e = engine(layout, custom(layout, { stageEventIntensity: intensity }));
    try {
      const hero = e.getActiveHero();
      const before = hero.currentHp;
      place(hero, e.platforms[0], .94 * e.width);
      hero.facing = face;
      e.mobilePlatformElapsedMs = layout.realm.periodMs - 500;
      e.updateStageFlow(0);
      assert.equal(before - hero.currentHp, loss);
      if (rule === 'gaze') assert.equal(hero.stageSlowMs > 0, face === -1);
    } finally { e.dispose(); }
  }
});
