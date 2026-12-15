import manifest from '../src/game/originalUniversesManifest.json' with { type: 'json' };
import { after, afterEach, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createServer } from './fixtures/ssrTestServer.mjs';
import { advanceEventContacts } from '../src/game/resonanceEvents.js';
import { combatEventPreview } from '../src/game/combatEventPreview.js';
import { getResonanceEvent, isFullGaugeEvent } from '../src/game/resonanceEventRules.js';
import { getCombatEventDamageMultiplier, tickCombatEventBuffs } from '../src/game/combatEventBuffs.js';
import { resolveEquippedCombatEvent } from '../src/game/combatEventItem.js';

let vite, types;
const engines = [];
before(async () => {
  vite = await createServer({ appType: 'custom', logLevel: 'silent', server: { middlewareMode: true } });
  const [{ EngineRpg }, { EngineTactics }, { EngineSmash }] = await Promise.all([
    vite.ssrLoadModule('/src/game/engineRpg.js'), vite.ssrLoadModule('/src/game/engineTactics.js'), vite.ssrLoadModule('/src/game/engineSmash.js')
  ]);
  types = { RPG: EngineRpg, Tactics: EngineTactics, Smash: EngineSmash };
});
afterEach(() => engines.splice(0).forEach(e => e.dispose?.()));
after(async () => { await vite?.close(); });
function make(mode) {
  const hero = { id: 'carrier', name: 'Carrier', universe: 'Nexus de Convergence', category: 'test', stats: { hp: 200, atk: 20, def: 0, spd: 5 },
    simple: { type: 'melee', dmg: 1 }, secondary: { type: 'bullet', dmg: 1, cd: 3 }, defense: { reduce: 0.4, dur: 2 }, special: { type: 'melee', dmg: 2 } };
  const enemy = { id: 'test-enemy', name: 'Test', hp: 1000, atk: 5, def: 0, spd: 1, weapon: 'melee' };
  const e = new types[mode](760, 420, [hero], { monsters: [enemy], bosses: [], customRoster: [enemy] }, { add() {} }, () => {}, () => {},
    { universe: 'Nexus de Convergence', customBattle: { singleRoster: true, opponentControl: 'p2' } });
  if (mode === 'Smash') e.syncPreMatchFromServer(3000);
  engines.push(e); return e;
}
for (const mode of ['RPG', 'Tactics', 'Smash']) {
  test(`${mode} successful artifact activation returns true to the UI`, () => {
    const e = make(mode); e.heroes[0].currentHp = 50;
    assert.equal(e.triggerCombatEvent('heal_squad'), true);
    assert.equal(e.heroes[0].currentHp, 200);
  });
  for (const state of ['paused', 'disposed', 'gameOver']) test(`${mode} artifacts reject ${state} without effects`, () => {
    const e = make(mode); e.heroes[0].currentHp = 50; e[state] = true;
    assert.equal(e.triggerCombatEvent('heal_squad'), false);
    assert.equal(e.heroes[0].currentHp, 50);
  });
  test(`${mode} malformed artifact effects do not trigger default attacks`, () => {
    const e = make(mode); const hp = e.enemies.map(unit => unit.currentHp);
    for (const effect of [null, '', ' ', undefined, 12]) assert.equal(e.triggerCombatEvent(effect), false);
    assert.deepEqual(e.enemies.map(unit => unit.currentHp), hp);
  });
}
const catalog = { Local: { id: 'local-event', effect: 'iris_invuln' }, Other: { id: 'other-event', effect: 'heal_squad' } };
test('equipped crossover event resolves by exact ID and respects hidden/disabled catalog entries', () => {
  assert.equal(resolveEquippedCombatEvent('other-event', catalog), catalog.Other);
  assert.equal(resolveEquippedCombatEvent('invented-event', catalog), null);
  assert.equal(resolveEquippedCombatEvent('other-event', catalog, new Set(['Other'])), null);
  assert.equal(resolveEquippedCombatEvent('other-event', catalog, new Set(), new Set(['other-event'])), null);
});
const source = readFileSync(new URL('../src/components/GameCanvas.jsx', import.meta.url), 'utf8');
const handler = source.slice(source.indexOf('  const handleActivateEventItem ='), source.indexOf('  const swapActiveHero ='));
for (const scenario of ['success', 'rejected', 'paused', 'dead', 'disabled', 'no-items', 'targeting']) {
  test(`actual GameCanvas event handler: ${scenario}, correct artifact and one synchronous use`, () => {
    const effects = []; const notifications = []; const latch = { current: false };
    const engine = { heroes: [{ id: 'carrier', currentHp: scenario === 'dead' ? 0 : 200 }],
      getTargetingState: () => scenario === 'targeting', triggerCombatEvent: effect => { effects.push(effect); return scenario !== 'rejected'; } };
    const run = new Function('engineRef', 'sessionPausedRef', 'eventItemUsedRef', 'eventItemUsed', 'battleCompleted', 'stage',
      'HEROES_DB', 'activeHeroId', 'hiddenUniverseSet', 'equippedEventItems', 'EVENT_ITEMS_DB', 'disabledGearSet', 'resolveEquippedCombatEvent', 'setEventItemUsed',
      `${handler}; return handleActivateEventItem;`)(
      { current: engine }, { current: scenario === 'paused' }, latch, false, false, { mode: 'RPG', disableItems: scenario === 'no-items' },
      [{ id: 'carrier', universe: 'Local' }], 'carrier', new Set(), { carrier: 'other-event' }, catalog,
      new Set(scenario === 'disabled' ? ['other-event'] : []), resolveEquippedCombatEvent, used => notifications.push(used));
    run(); run();
    if (scenario === 'success') { assert.deepEqual(effects, ['heal_squad']); assert.deepEqual(notifications, [true]); }
    else if (scenario === 'rejected') { assert.deepEqual(effects, ['heal_squad', 'heal_squad']); assert.equal(latch.current, false); }
    else { assert.deepEqual(effects, []); assert.equal(latch.current, false); }
  });
}

for (const mode of ['RPG', 'Tactics', 'Smash']) {
  test(`${mode} the entire event catalogue activates in real engine instances with no fallback`, async () => {
    const { EVENT_ITEMS_DB } = await vite.ssrLoadModule('/src/game/heroes.js');
    const { ORIGINAL_CAMPAIGN_UNIVERSES } = await vite.ssrLoadModule('/src/game/originalUniverseWave.js');
    const worlds = Object.keys(EVENT_ITEMS_DB);
    assert.equal(worlds.length,525);
    for (const universe of worlds) {
      const item = EVENT_ITEMS_DB[universe];
      const engine = make(mode);
      const actor = engine.heroes[0];
      actor.atb = 100;
      actor.specialCharge = 3;
      actor.currentHp = 50;
      actor.statusEffects.glitched = 120;
      const enemy = engine.enemies[0];
      const original = ORIGINAL_CAMPAIGN_UNIVERSES.includes(universe);
      const rule = getResonanceEvent(item.effect);
      assert.equal(isFullGaugeEvent(item.effect), original, universe);
      if (original) {
        assert.ok(rule && !rule.family,universe);
        const world = manifest.universes.find(w => w.universe === universe);
        const {effect} = world.battleItems.find(i => i.id === item.effect);
        const echoes = (rule.pulses || []).reduce((sum, n) => sum + n, 0);
        assert.equal(rule.hit + echoes + 3 * (rule.burn || 0), effect.ultimateDamage, universe);
        assert.ok(rule.hit > 0, universe);
        assert.equal(rule.charge, effect.charge, universe);
        assert.equal(rule.heal, effect.heal, universe);
      }
      assert.equal(engine.triggerCombatEvent(item.effect, actor), true, universe);
      if (original) {
        assert.equal(actor.specialCharge, 3 + rule.charge, universe);
        assert.equal(actor.currentHp, 50 + (rule.heal || 0), universe);
      }
      if (mode === 'RPG' && original) assert.equal(actor.atb, 0, universe);
      if (rule) {
        for (const lang of ['fr','en']) {
          const text = combatEventPreview(item, actor, lang, mode);
          assert.ok(text && !/undefined|NaN|\[object/.test(text),universe);
        }
        if (rule.heal) assert.ok(actor.currentHp > 50,universe);
        if (rule.shield) assert.equal(actor.battleItemShield,rule.shield,universe);
        if (rule.rally) assert.equal(getCombatEventDamageMultiplier(actor),1.35,universe);
        if (rule.slow) assert.equal(enemy.combatEventBuffs.resonance_slow,360,universe);
        if (rule.weaken) assert.equal(getCombatEventDamageMultiplier(enemy),0.6,universe);
        if (rule.pulses || rule.burn || rule.delayed) {
          for (let t=0;t<180;t++) advanceEventContacts(engine);
          assert.equal(engine.eventContacts.length,0,universe);
        }
        if (rule.hit || rule.delayed) assert.ok(enemy.currentHp < enemy.maxHp,universe);
        else assert.equal(enemy.currentHp,enemy.maxHp,universe);
      }
      assert.ok(Number.isFinite(enemy.currentHp) && Number.isFinite(actor.currentHp),universe);
      engines.pop().dispose();
    }
  });

  test(`${mode} a full gauge is required in RPG and a disabled or empty activation is free`, () => {
    const engine = make(mode);
    const hero = engine.heroes[0];
    hero.specialCharge=94;
    hero.atb=99;
    const id='alien_concordat_unbroken';
    if (mode==='RPG') assert.equal(engine.triggerCombatEvent(id,hero),false);
    assert.equal(engine.triggerCombatEvent('unregistered-event',hero),false);
    assert.equal(engine.triggerCombatEvent(id,{...hero,atb:100}),false);
    assert.equal(hero.atb,99);
    assert.equal(engine.enemies[0].currentHp,engine.enemies[0].maxHp);
    hero.atb=100;
    engine.paused=true;
    assert.equal(engine.triggerCombatEvent(id,hero),false);
    engine.paused=false;
    assert.equal(hero.atb,100);
    assert.equal(hero.specialCharge,94);
    hero.statusEffects.glitched=40;
    assert.equal(engine.triggerCombatEvent(id,hero),true);
    assert.equal(hero.statusEffects.glitched,0);
    assert.equal(hero.battleItemShield,100);
    assert.equal(hero.specialCharge,100);
    assert.equal(engine.eventContacts.length,4);
    const before=engine.enemies[0].currentHp;
    engine.paused=true;
    for(let i=0;i<50;i++) engine.update();
    assert.equal(engine.eventContacts[0].ticks,12);
    engine.paused=false;
    for(let i=0;i<12;i++) engine.update();
    assert.ok(engine.enemies[0].currentHp<before);
    engine.dispose();
    assert.equal(engine.eventContacts.length,0);
  });

  test(`${mode} healing does not hit foes, purge precedes the cap, food boosts expire`, () => {
    const e=make(mode);
    const hero=e.heroes[0], foe=e.enemies[0], hp=foe.currentHp;
    hero.currentHp=45;
    Object.assign(hero.statusEffects,{infected:100,radiated:120,glitched:45});
    assert.equal(e.triggerCombatEvent('prometheus_medpod',hero),true);
    assert.equal(hero.currentHp,195);
    assert.equal(hero.statusEffects.glitched,45);
    assert.equal(hero.statusEffects.infected+hero.statusEffects.radiated,0);
    hero.currentHp=10;
    assert.equal(e.triggerCombatEvent('meshi_feast',hero),true);
    assert.equal(hero.currentHp,130);
    assert.equal(foe.currentHp,hp);
    assert.equal(getCombatEventDamageMultiplier(hero),1.35);
    for(let i=0;i<480;i++) tickCombatEventBuffs(hero);
    assert.equal(getCombatEventDamageMultiplier(hero),1);
  });

  test(`${mode} drain is limited by actual enemy HP, item shields and squad capacity`, () => {
    const e=make(mode), hero=e.heroes[0], foe=e.enemies[0];
    hero.currentHp=50;
    foe.currentHp=13;
    foe.battleItemShield=200;
    e.triggerCombatEvent('azure_drain',hero);
    assert.equal(hero.currentHp,50);
    foe.battleItemShield=0;
    const friend={...hero,currentHp:199}, dead={...hero,currentHp:0};
    e.heroes.push(friend,dead);
    e.triggerCombatEvent('azure_drain',hero);
    assert.equal(50+199+13-foe.currentHp,hero.currentHp+friend.currentHp);
    assert.equal(dead.currentHp,0);
  });

  test(`${mode} the delayed contact does not leak to another wave`, () => {
    const e=make(mode);
    e.triggerCombatEvent('self_destruct',e.heroes[0]);
    const enemy=e.enemies[0];
    for(let i=0;i<179;i++) advanceEventContacts(e);
    assert.equal(enemy.currentHp,enemy.maxHp);
    const next={...enemy};
    e.enemies=[next];
    advanceEventContacts(e);
    assert.equal(next.currentHp,next.maxHp);
    assert.equal(enemy.currentHp,enemy.maxHp);
  });
}

test('the ordinary shield and bound signature previews respect the actual carrier',async()=>{
  const { EVENT_ITEMS_DB }=await vite.ssrLoadModule('/src/game/heroes.js');
  const event=EVENT_ITEMS_DB.Portal;
  assert.match(combatEventPreview(event,{id:'chell',name:'Chell',universe:'Portal'},'fr'),/Invocation.*Chell/);
  assert.match(combatEventPreview(event,{id:'not-bound',name:'Other',universe:'Portal'},'en'),/Shield 140/);
});
