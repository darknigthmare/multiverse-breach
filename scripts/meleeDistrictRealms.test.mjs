import { test } from 'node:test';
import assert from 'node:assert/strict';
import { worlds, customStage, getLevels } from './bibleMelee/catalog.mjs';

const { EngineSmash } = await import('../src/game/engineSmash.js');
const { createSmashArena } = await import('../src/game/smashArenas.js');
const { drawDistrictCue, drawDistrictHud } = await import('../src/game/melee/districtRealmPresentation.js');
const { HEROES_DB } = await import('../src/game/heroes.js');
const noop = () => {};
const hero = HEROES_DB.find(h => h.id === 'arca_mirelle');
const data = { customRoster: [hero] };
const free = worlds.map(name => customStage(name));
const districts = free.filter(s => createSmashArena(s, 1040, 460).realm?.district);
const pairs = districts.map(s => [s, createSmashArena(s, 1040, 460).realm.mode]);
const samples = new Map(pairs.map(([stage, mode]) => [mode, stage]));
function create(stage, width = 1040, height = 460) {
  const match = { ...stage, customBattle: { ...stage.customBattle, opponentControl: 'p2' } };
  const e = new EngineSmash(width, height, [hero], data, { add: noop }, noop, noop, match);
  e.syncPreMatchFromServer(3000);
  return e;
}

test('525 local rules in narrative free matches, with separate authored arenas, automatic pilots and opt-outs', () => {
  const geometry = new Set();
  assert.equal(districts.length, 504);
  assert.equal(samples.size, 9);
  for (const stage of free) {
    const arena = createSmashArena(stage, 1040, 460);
    assert.ok(arena.realm?.rule, stage.universe);
    if (!arena.realm.district) continue;
    const r = arena.realm;
    geometry.add(JSON.stringify(r.marks.map(m => [m.x, m.y, m.half])));
    for (const lang of ['en', 'fr']) {
      assert.ok(r.title[lang] && r.task[lang] && r.hint[lang].includes(r.bonus[lang]));
      assert.ok(r.marks.every(mark => mark.label[lang]));
    }
    for (const [w,h] of [[760,360], [1040,460], [960,540]]) {
      const current = createSmashArena(stage, w, h);
      for (const m of current.realm.marks) {
        const p = current.platforms[m.deck];
        assert.equal(p.kind, 'main');
        assert.equal(p.y, m.y);
        assert.ok(m.x - m.half > p.x1 && m.x + m.half < p.x2, stage.universe);
      }
    }
    for (const overrides of [{ forceBaseArena: true }, { dlcSuppressedArena: true },
      { nonCombatTrial: {} }, { sourceSceneId: 'original' }, { meleeTopologyId: 'FLAT' }]) {
      assert.ok(!createSmashArena({ ...stage, ...overrides }, 1040, 460).realm, stage.universe);
    }
  }
  assert.equal(geometry.size, 504);
  let missions = 0, trials = 0;
  for (const { stage } of getLevels()) {
    const a = createSmashArena(stage, 1040, 460);
    if (stage.nonCombatTrial) {
      assert.ok(!a.realm?.district);
      trials++;
    }
    if (!a.realm?.district) continue;
    const untouched = createSmashArena({ ...stage, sourceSceneId: 'no relay' }, 1040, 460);
    for (const field of ['objective','objectiveNodes','objectiveTarget','platforms','spawns','hazards','pickups']) {
      assert.deepEqual(a[field], untouched[field], stage.id + ' ' + field);
    }
    missions++;
  }
  assert.deepEqual([missions,trials], [541,536]);
});

function put(a, m) {
  Object.assign(a, { x: m.x, y: m.y, vy: 0, vx: 0, guardMeter: 35, cooldown: 200, specialCharge: 0,
    state: 'idle', guarding: false, crouching: false, ledge: null });
}

// Exercise each rule directly with both teams. The separate navigation test
// below drives the same switches through the engine's movement API.
function perform(e, a, direction) {
  const f = e.realmFlow, r = f.realm;
  const next = f.lit ?? direction, m = f.marks[next];
  put(a, m);
  const tick = (n = 1) => { for(let i=0;i<n;i++) e.updateStageFlow(50); };
  if (r.mode === 'freight') a.guarding = true;
  if (r.mode === 'surge') a.vx = 4;
  if (r.count > 1) {
    tick(3);
    assert.equal(f.attempts.get(a).steps, 1);
    a.guarding = false;
    a.x = f.marks[1 - next].x; a.y = f.marks[1 - next].y;
    tick();
    if (r.count === 3) { a.x = m.x; a.y = m.y; tick(); }
  } else if (r.hold) {
    a.crouching = r.mode === 'stealth';
    a.guarding = r.mode === 'defense';
    tick(r.hold / 50 - 1);
    assert.ok(!f.hits.has(a));
    tick();
  } else if (r.window) {
    tick();
    assert.ok(!f.hits.has(a));
    e.mobilePlatformElapsedMs = (f.cycle + 1) * r.periodMs - r.window - 50;
    tick();
  } else {
    tick();
    a.y -= 30; a.vy = r.mode === 'glide' ? 3 : -3;
    tick();
    a.y = m.y; a.vy = 0;
    tick();
  }
  assert.ok(f.hits.has(a), e.stage.universe);
  assert.equal(a.specialCharge, f.scale * r.charge);
  if (r.reward === 'speed') assert.ok(a.stageSpeedBoostMs >= f.scale * 2500 - 50);
  if (r.reward === 'guard') assert.equal(a.guardMeter, 35 + f.scale * 28);
  if (r.reward === 'recovery') assert.equal(a.cooldown, 200 - 90 * f.scale);
  tick(2);
  assert.equal(a.specialCharge, f.scale * r.charge);
}

test('504 districts pay the correct bonus once per actor on both teams, alternate on schedule and stop on pause', () => {
  for (const [index, stage] of districts.entries()) {
    const e = create(stage), f = e.realmFlow;
    try {
      assert.equal(e.realmMission, false);
      const a = e.getActiveHero(), b = e.getActiveOpponent();
      b.x = e.width / 2;
      perform(e, a, index % 2);
      const old = f.lit, at = f.phase;
      e.setPaused(true);
      e.update({ right:true }); assert.equal(f.phase, at);
      e.setPaused(false);
      e.mobilePlatformElapsedMs = f.period - 10;
      a.x = e.width / 2; a.vy = 3;
      e.updateStageFlow(10);
      assert.ok(!f.hits.has(a));
      if (old !== null) assert.equal(f.lit, 1 - old);
      perform(e, b, 1 - index % 2);
      assert.equal(f.pulses, 2);
      const summary = e.getCombatSummary();
      assert.equal(summary.arenaRule, f.rule);
      assert.equal(summary.arenaPulses, 2);
      assert.equal(summary.objective, 'elimination');
      for (const l of ['fr','en']) assert.ok(e.getObjectiveText(l).includes(f.realm.hint[l]));
    } finally { e.dispose(); }
    assert.equal(f.hits.size, 0);
  }
});

test('light intensity scales the actual effects, competitive and disabled matches hide them and stop paying', () => {
  for (const stage of samples.values()) {
    const light = create({ ...stage, meleeEventIntensity: 'light' });
    const quiet = create({ ...stage, meleeStageVariant: 'competitive' });
    const off = create({ ...stage, disableStageEvents: true });
    try {
      assert.equal(light.realmFlow.scale, .5);
      light.getActiveOpponent().x = light.width / 2;
      perform(light, light.getActiveHero(), 0);
      for (const engine of [quiet, off]) {
        assert.equal(engine.realmFlow.enabled, false);
        assert.ok(!engine.getObjectiveText('fr').includes(engine.arena.realm.task.fr));
        const a = engine.getActiveHero();
        put(a, engine.realmFlow.marks[0]);
        for(let i=0;i<100;i++) engine.updateStageFlow(100);
        assert.equal(engine.realmFlow.pulses, 0);
        drawDistrictCue({}, engine.realmFlow);
        drawDistrictHud({}, engine, 'en');
      }
    } finally { light.dispose(); quiet.dispose(); off.dispose(); }
  }
});

test('the two beacons remain on the new supports when a telegraphed arena changes layout', () => {
  const shape = districts.find(stage => createSmashArena(stage, 1040, 460).topologyId === 'TRANSFORMING_EVENT');
  const e = create(shape);
  try {
    for(const plan of [1,2]) {
      e.applyTelegraphedLayout(plan);
      for(const m of e.realmFlow.marks) {
        const p = e.platforms[m.deck];
        assert.equal(p.kind, 'main');
        assert.equal(m.y, p.y);
        assert.ok(m.x >= p.x1 + m.half && m.x <= p.x2 - m.half);
      }
    }
  } finally { e.dispose(); }
});

// Reach a mark from the actual spawn. The runner must jump a split floor and
// drop through an overhead shelf, using only the two local players' controls.
function navigate(e, a, direction) {
  const f = e.realmFlow, r = f.realm;
  const state = f.attempts.get(a);
  const target = f.marks[f.lit ?? state?.next ?? direction];
  const dx = target.x - a.x;
  const p = e.isOnGround(a);
  const keys = { left: dx < -2, right: dx > 2 };
  if (p && p.kind === 'main' && p !== e.platforms[target.deck] &&
    (dx > 0 ? p.x2 - a.x < 23 : a.x - p.x1 < 23)) keys.jump = true;
  if (p?.passThrough && Math.abs(dx) < target.half / 2) return { crouch: true, jump: !a.jumpHeld };
  if (a.vy === 0 && Math.abs(dx) < target.half * .65 && p === e.platforms[target.deck]) {
    if (r.mode === 'stealth') return { crouch: true };
    if (r.mode === 'defense' || r.mode === 'freight' && !state?.steps) return { guard: true };
    if (r.mode === 'glide' || r.mode === 'ascent') return { jump: !a.jumpHeld };
    if (r.mode === 'surge') return { left: direction === 1, right: direction === 0 };
  }
  return keys;
}

test('the 504 new challenges can be completed from spawn with real local movement, without moving actors by script', t => {
  let ticks = 0;
  const failures = [];
  for (const [index, stage] of districts.entries()) {
    const e = create(stage), f = e.realmFlow;
    try {
      const second = index % 2, a = second ? e.getActiveOpponent() : e.getActiveHero();
      for (let n = 0; n < 800 && !f.hits.has(a) && !e.gameOver; n++) {
        if (a.ledge && a.state === 'ledgeHang') e.triggerMeleeAction(second ? 'p2' : 'p1', 'Drop');
        const keys = navigate(e, a, second);
        const other = f.realm.mode === 'duel' ? (second ? { left: e.getActiveHero().x > e.width * .12 } :
          { right: e.getActiveOpponent().x < e.width * .88 }) : {};
        e.update(second ? other : keys, second ? keys : other);
        ticks++;
      }
      if (!f.hits.has(a)) failures.push([stage.universe,f.realm.mode,f.lit,Math.round(a.x),Math.round(a.y),a.state, f.attempts.get(a)?.steps]);
    } finally { e.dispose(); }
  }
  t.diagnostic(ticks+' input frames, '+failures.length+' failed');
  assert.deepEqual(failures.slice(0,20), []);
});
