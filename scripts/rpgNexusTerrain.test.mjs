import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { createServer } from './fixtures/ssrTestServer.mjs';
import { getOcCampaignMission, OC_CAMPAIGN_MISSIONS } from '../src/game/ocCampaign.js';
import { nexusSite } from '../src/game/rpgNexusTerrain.js';
import { campaignFloorMaterial } from '../src/game/rpgArenaFloor.js';

let server, EngineRpg, installSignatureDirector, getOpenAiBackdropSrc;
before(async () => {
  server = await createServer({ appType: 'custom', logLevel: 'silent', server: { middlewareMode: true } });
  ({ EngineRpg } = await server.ssrLoadModule('/src/game/engineRpg.js'));
  ({ installSignatureDirector } = await server.ssrLoadModule('/src/game/signatureDirector.js'));
  ({ getOpenAiBackdropSrc } = await server.ssrLoadModule('/src/game/renderer.js'));
});
after(async () => { await server.close(); });

function battle(t, id, stage = getOcCampaignMission(id)) {
  const heroes = ['Ancre', 'Bastion', 'Mirelle'].map(name => ({
    name, id: name, stats: { hp: 200, atk: 15, def: 3, spd: 3 }, universe: 'Nexus de Convergence',
    simple: { name: 'Strike', type: 'melee', dmg: 1 },
    secondary: { name: 'Arc', type: 'bullet', dmg: 1.5, cd: 3 }
  }));
  const monsters = ['Echo Sans-Auteur', 'Drone', 'Archiviste'].map(name =>
    ({ id: name, name, hp: 420, atk: 15, def: 0, spd: 1 }));
  const e = new EngineRpg(760, 360, heroes, { monsters, bosses: [monsters[1]] },
    { add() {} }, () => {}, () => {}, stage);
  installSignatureDirector(e, { mode: 'RPG' });
  t.after(() => e.dispose());
  e.enemyGlobalRecovery = 9999;
  e.heroes.forEach(unit => { unit.atb = 100; });
  e.enemies.forEach(unit => { unit.atb = 0; });
  return e;
}

function advance(e, ticks) {
  for (let step = 0; step < ticks; step++) e.update();
}

function choose(e, index, actor = e.heroes[0], type = 'simple') {
  assert.ok(e.beginTargeting(actor, type));
  assert.ok(e.selectTerrain(index));
  assert.ok(e.confirmTargeting());
}

test('the four campaign panoramas and floors are keyed by chapter, never by user provided paths', () => {
  const missions = OC_CAMPAIGN_MISSIONS.filter(stage => stage.mode === 'RPG');
  assert.equal(missions.length, 4);
  assert.equal(new Set(missions.map(stage => campaignFloorMaterial(stage).surface)).size, 4);
  for (const stage of missions) {
    const site = nexusSite(stage);
    assert.equal(site.id, stage.id);
    assert.equal(site.panorama, stage.image);
    assert.ok(existsSync('public' + stage.image));
    assert.equal(getOpenAiBackdropSrc(stage.universe, stage.mode, { ...stage, image: 'override' }), stage.image);
    for (const patch of [{ mode: 'Smash' }, { universe: 'other' }, { customBattle: {} }, { id: -1 },
      { forceBaseArena: true }, { dlcSuppressedArena: true }, { chapterId: '__proto__' }]) {
      const changed = { ...stage, ...patch };
      assert.equal(nexusSite(changed), null);
      assert.equal(campaignFloorMaterial(changed), null);
      assert.notEqual(getOpenAiBackdropSrc(changed.universe, changed.mode, changed), stage.image);
    }
  }
});

for (const id of [8801, 8804, 8807, 8809]) {
  test(id + ' · pause, cancellation and a stale target cannot commit any marker', t => {
    const e = battle(t, id);
    const actor = e.heroes[0];
    assert.equal(e.selectTerrain(1), false);
    assert.ok(e.beginTargeting(actor, 'simple'));
    for (const invalid of [-1, 0.5, '1', 4, undefined]) assert.equal(e.selectTerrain(invalid), false);
    assert.ok(e.selectTerrain(1));
    assert.equal(e.getTargetingState().terrain.index, 1);
    assert.ok(e.selectTerrain(1));
    assert.equal(e.getTargetingState().terrain.index, undefined);
    assert.ok(e.selectTerrain(0));
    e.setPaused(true);
    assert.equal(e.selectTerrain(2), false);
    assert.equal(e.confirmTargeting(), false);
    e.setPaused(false);
    assert.ok(e.cancelTargeting());
    assert.ok(e.beginTargeting(actor, 'simple'));
    assert.equal(e.getTargetingState().terrain.index, undefined);
    assert.ok(e.selectTerrain(2));
    e.enemies.find(unit => unit.battleId === e.targeting.selectedTargetIds[0]).currentHp = 0;
    assert.equal(e.confirmTargeting(), false);
    assert.equal(e.terrain.claimed.size, 0);
    assert.equal(e.terrain.holds.size, 0);
    assert.equal(e.terrain.shield, 0);
    assert.equal(actor.atb, 100);
    assert.ok(e.cancelTargeting());
    assert.ok(e.triggerAbility(actor, 'simple'));
    assert.equal(e.terrain.claimed.size, 0);
  });
}

test('Atrium · echo shares a beacon only while alive and no marker resets on the boss wave', t => {
  const e = battle(t, 8801);
  const [actor, second, third] = e.heroes;
  const [echo, rival] = e.enemies;
  second.cooldown = 10;
  choose(e, 0);
  assert.equal(actor.atb, 25);
  assert.equal(echo.atb, 25);
  assert.equal(rival.atb, 0);
  echo.currentHp = 0;
  choose(e, 1, third, 'secondary');
  assert.equal(second.cooldown, 0);
  assert.equal(third.cooldown, 0);
  choose(e, 2, second);
  assert.equal(echo.specialCharge, 0);
  assert.equal(actor.specialCharge, 42);
  assert.equal(e.terrain.claimed.size, 3);
  e.enemies.forEach(unit => { unit.currentHp = 0; });
  advance(e, 1);
  assert.equal(e.wave, 2);
  assert.equal(e.terrain.available(0), false);
});

test('Ledger · each of four pieces of evidence can be sacrificed, the third closes the register', t => {
  for (let skip = 0; skip < 4; skip++) {
    const e = battle(t, 8804);
    const order = [0, 1, 2, 3].filter(index => index !== skip);
    const [hero] = e.heroes;
    hero.currentHp = hero.maxHp / 2;
    for (const [j, index] of order.entries()) {
      choose(e, index, e.heroes[j]);
      assert.equal(e.enemies[0].atb, [10, 30, 60][j]);
      assert.equal(e.terrain.available(index), false);
    }
    assert.equal(e.terrain.available(skip), false);
    assert.equal(e.terrain.claimed.size, 3);
    assert.equal(hero.currentHp, hero.maxHp / 2 + (skip === 2 ? 0 : Math.round(hero.maxHp * .24)));
  }
});

test('Route X · all markers hold for exactly 90 live ticks after impact, then restore formation', t => {
  const e = battle(t, 8807);
  const [actor, other] = e.heroes;
  const home = [actor.x, actor.y];
  for (const index of [0, 1, 2, 3]) {
    actor.atb = 100;
    actor.cooldown = 0;
    choose(e, index, actor, index % 2 ? 'secondary' : 'simple');
    const hold = e.terrain.holds.get(index);
    assert.equal(hold.ticks, 0);
    for (let n = 0; n < 80 && !hold.ticks; n++) e.update();
    assert.equal(hold.ticks, 1);
    assert.deepEqual([actor.x, actor.y], [hold.x, hold.y]);
    assert.ok(e.beginTargeting(other, 'simple'));
    assert.equal(e.selectTerrain(index), false);
    advance(e, 30);
    assert.equal(hold.ticks, 1);
    e.cancelTargeting();
    e.setPaused(true);
    advance(e, 30);
    assert.equal(hold.ticks, 1);
    e.setPaused(false);
    advance(e, 88);
    assert.equal(e.terrain.claimed.size, index);
    advance(e, 1);
    assert.equal(e.terrain.claimed.size, index + 1);
    assert.deepEqual([actor.x, actor.y], home);
    assert.equal(e.terrain.holds.size, 0);
  }
});

test('Route X · departure, KO and disposal release only the appropriate reserved markers', t => {
  const e = battle(t, 8807);
  const [a, b, c] = e.heroes;
  const homes = e.heroes.map(actor => [actor.x, actor.y]);
  choose(e, 0, a);
  choose(e, 1, b);
  choose(e, 2, c);
  advance(e, 50);
  a.x += 32;
  e.applyDamage(e.enemies[0], b, 10000);
  e.update();
  assert.deepEqual([...e.terrain.holds.keys()], [2]);
  assert.equal(e.terrain.available(0), true);
  assert.equal(e.terrain.available(1), true);
  e.dispose();
  assert.equal(e.terrain.holds.size, 0);
  assert.deepEqual(e.heroes.map(actor => [actor.homeX, actor.homeY]), homes);
  assert.equal(e.terrain.claimed.size, 0);
});

test('Veyr · all three exits apply one shield against an enemy impact and reveal the next best route', t => {
  const e = battle(t, 8809);
  for (const [i, index] of [1, 2, 0].entries()) {
    const actor = e.heroes[i];
    assert.ok(e.beginTargeting(actor, 'simple'));
    assert.ok(e.getTargetingState().terrain.nodes[index].safest);
    assert.ok(e.selectTerrain(index));
    assert.ok(e.getTargetingState().terrain.nodes[index].cost[0]);
    assert.ok(e.confirmTargeting());
    const amount = [80, 60, 40][i];
    assert.equal(e.terrain.shield, amount);
    assert.equal(e.terrain.available(0), false);
    e.applyDamage(actor, e.enemies[0], 10);
    assert.equal(e.terrain.shield, amount);
    const protectedDamage = e.applyDamage(e.enemies[1], actor, 100);
    assert.equal(e.terrain.shield, 0);
    const normalDamage = e.applyDamage(e.enemies[1], actor, 100);
    assert.ok(protectedDamage < normalDamage);
  }
});

test('the sites are optional and an automatic party can still finish both waves exactly once', t => {
  for (const id of [8801, 8804, 8807, 8809]) {
    const e = battle(t, id);
    const results = [];
    e.onComplete = result => results.push(result);
    for (const hero of e.heroes) hero.stats.atk = 900;
    e.autoBattle = true;
    for (let tick = 0; tick < 2200 && !e.gameOver; tick++) e.update();
    assert.ok(e.gameOver, id);
    assert.equal(e.wave, 2);
    advance(e, 180);
    assert.deepEqual(results, ['victory']);
    assert.equal(e.terrain.claimed.size, 0);
  }
});

test('the core and optional original sites bind the exact mission and stay out of free battles', async () => {
  const { getExpandedStages } = await server.ssrLoadModule('/src/game/expandedUniverses.js');
  const { originalRpgSite } = await import('../src/game/originalRpgSites.js');
  const stages = getExpandedStages().filter(stage => stage.mode === 'RPG' && stage.originalContent);
  assert.equal(stages.filter(stage => !stage.ocDlc).length, 20);
  assert.equal(stages.length, 23);
  assert.equal(new Set(stages.map(stage => originalRpgSite(stage).title[0])).size, 23);
  for (const stage of stages) {
    const site = originalRpgSite(stage);
    assert.equal(site.nodes.length, 3);
    for (const patch of [{ mode: 'Smash' }, { universe: 'wrong' }, { id: -1 }, { customBattle: {} },
      { contentPackId: '' }, { isCustomBattle: true }, { forceBaseArena: true }, { dlcSuppressedArena: true }])
      assert.equal(originalRpgSite({ ...stage, ...patch }), null);
  }
});

test('each of the 138 site orders commits two distinct choices, with only 69 linked rewards', async t => {
  const { getExpandedStages } = await server.ssrLoadModule('/src/game/expandedUniverses.js');
  const stages = getExpandedStages().filter(stage => stage.mode === 'RPG' && stage.originalContent);
  const variants = new Set();
  let linked = 0, paths = 0;
  for (const stage of stages) {
    for (let first = 0; first < 3; first++) for (let second = 0; second < 3; second++) {
      if (first === second) continue;
      const engine = battle(t, stage.id, stage);
      const a = engine.heroes[0], b = engine.heroes[1], witness = engine.heroes[2];
      assert.equal(engine.terrain.site.id, stage.id);
      assert.ok(engine.beginTargeting(a, 'simple'));
      assert.ok(engine.selectTerrain(first));
      assert.ok(engine.cancelTargeting());
      assert.equal(engine.terrain.next, null);
      choose(engine, first, a);
      const expected = engine.terrain.site.nodes[first].next;
      assert.notEqual(expected, first);
      assert.equal(engine.terrain.next, expected);
      assert.ok(engine.beginTargeting(b, 'simple'));
      assert.equal(engine.selectTerrain(first), false);
      assert.ok(engine.selectTerrain(second));
      const snapshot = engine.getTargetingState().terrain;
      assert.equal(snapshot.next, expected);
      const node = snapshot.nodes[second], bonus = snapshot.link;
      const success = second === expected;
      const applied = key => (node[key] || 0) + (success ? bonus[key] || 0 : 0);
      Object.assign(witness, { cooldown: 20, currentHp: 40, specialCharge: 0, atb: 10 });
      engine.enemies[0].atb = 64;
      Object.assign(engine.enemies[1], { atb: 60, actionPending: true });
      engine.setPaused(true);
      assert.equal(engine.confirmTargeting(), false);
      engine.setPaused(false);
      assert.ok(engine.confirmTargeting());
      assert.equal(engine.terrain.claimed.size, 2);
      assert.equal(engine.terrain.linked, success);
      assert.equal(witness.currentHp, 40 + applied('heal') * 2);
      assert.equal(witness.atb, 10 + applied('atb'));
      assert.equal(witness.specialCharge, applied('charge'));
      assert.equal(witness.cooldown, applied('reset') ? 0 : 20);
      assert.equal(engine.enemies[0].atb, 64 - applied('delay') + (node.pressure || 0));
      assert.equal(engine.enemies[1].atb, 60);
      assert.equal(engine.terrain.absorb(100), 100 - applied('shield'));
      assert.equal(engine.terrain.absorb(100), 100);
      assert.ok(snapshot.nodes.every((_, i) => !engine.terrain.available(i)));
      paths++;
      if (success) { linked++; variants.add(Object.keys(bonus)[0]); }
    }
  }
  assert.deepEqual([paths, linked, variants.size], [138, 69, 6]);
});

test('all 525 district orders work in the live RPG engine and preserve peaceful, story and PvP exclusions', async t => {
  const { buildCustomRuntimeStage, DEFAULT_CUSTOM_BATTLE_PRESET } = await server.ssrLoadModule('/src/game/customBattle.js');
  const { districtRpgSite, districtSiteFor } = await import('../src/game/districtRpgSites.js');
  const { interiorPlans } = await import('../src/game/mosaicInteriorPlans.js');
  const { originalRpgSite } = await import('../src/game/originalRpgSites.js');
  const { getExpandedStages } = await server.ssrLoadModule('/src/game/expandedUniverses.js');
  const catalog = [...getExpandedStages(),...OC_CAMPAIGN_MISSIONS];
  const narrative = catalog.filter(x=>nexusSite(x)||originalRpgSite(x)||districtRpgSite(x));
  t.diagnostic(narrative.length+' campaign sites in '+new Set(narrative.map(s=>s.universe)).size+' worlds');
  const distinct = new Set();
  let orders=0,links=0;
  for(const universe of Object.keys(interiorPlans)){
    const stage = buildCustomRuntimeStage({preset:{...DEFAULT_CUSTOM_BATTLE_PRESET,mode:'RPG',opponentControl:'cpu'},
      rpgDistrict:universe,enemyData:{customRoster:[]}});
    const site = districtRpgSite(stage);
    assert.equal(site,districtSiteFor(universe));
    assert.equal(stage.universe,universe);
    assert.ok(site.nodes.every(n=>n.label.every(Boolean) && n.x>.32 && n.x<.68 && n.y>.68 && n.y<.89));
    assert.equal(new Set(site.nodes.map(n=>n.next)).size,3);
    distinct.add(JSON.stringify([site.nodes,site.link]));
    for(const patch of [{rpgDistrict:null},{mode:'Tactics'},{nonCombat:true},{sourceSceneId:'held'},{forceBaseArena:true},
      {dlcSuppressedArena:true},{customBattle:{opponentControl:'p2'}}]){
      assert.equal(districtRpgSite({...stage,...patch}),null);
    }
    for(let i=0;i<3;i++)for(let j=0;j<3;j++){
      if(i===j)continue;
      let clean;
      const engine=battle({after:fn=>{clean=fn;}},stage.id,stage);
      try {
        assert.equal(engine.floorMaterial.accent,site.color);
        assert.equal(engine.terrain.site.id,site.id);
        choose(engine,i,engine.heroes[0]);
        assert.equal(engine.terrain.next,site.nodes[i].next);
        assert.ok(!engine.terrain.available(i));
        choose(engine,j,engine.heroes[1]);
        assert.equal(engine.terrain.claimed.size,2);
        assert.equal(engine.terrain.linked,site.nodes[i].next===j);
        if(engine.terrain.linked)links++;
        orders++;
      } finally {clean();}
    }
  }
  assert.deepEqual([distinct.size,orders,links],[525,3150,1575]);
  assert.equal(districtSiteFor('__proto__'),null);
});
