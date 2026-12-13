import { after, afterEach, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { preparedLegacySignature } from './fixtures/preparedLegacySignature.mjs';
import { createServer } from './fixtures/ssrTestServer.mjs';

let vite, Fighter, heroes, enemies, kits, flights, codex, priority;
const engines = [];
before(async () => {
  vite = await createServer({ appType: 'custom', logLevel: 'silent', server: { middlewareMode: true } });
  ({ EngineFighter: Fighter } = await vite.ssrLoadModule('/src/game/engineFighter.js'));
  ({ HEROES_DB: heroes } = await vite.ssrLoadModule('/src/game/heroes.js'));
  ({ ENEMIES_DB: enemies } = await vite.ssrLoadModule('/src/game/enemies.js'));
  ({ SIGNATURE_SOURCE_KITS: kits } = await vite.ssrLoadModule('/src/game/signatureSourceKits.js'));
  flights = await vite.ssrLoadModule('/src/game/fighterSignatureFlights.js');
  codex = await vite.ssrLoadModule('/src/game/signatureCodex.js');
  priority = await vite.ssrLoadModule('/src/game/combat/sourceKitPriority.js');
});
afterEach(() => engines.splice(0).forEach(e => e.dispose()));
after(async () => vite?.close());

function sourceFor(d) {
  if (d.actorId) return heroes.find(h => h.id === d.actorId);
  const pool = enemies[d.universe];
  const a = [...(pool.monsters || []), ...(pool.bosses || []), pool.worldBoss]
    .find(a => a && (a.canonicalName || a.name) === d.enemyName);
  return { ...a, universe: d.universe, id: a.id || d.enemyId || d.key,
    stats: a.stats || { hp: a.hp || 200, atk: a.atk || 18, def: a.def || 10, spd: a.spd || 8 } };
}
const dummy = id => ({ id, name: id, universe: 'QA', stats: { hp: 500, atk: 18, def: 10, spd: 8 } });
const advance = (e, ticks) => { for (let i = 0; i < ticks; i++) e.update(1 / 60); };
function fixture(key, side = 'player', actor = null) {
  const d = kits[key];
  const source = actor || preparedLegacySignature(sourceFor(d), d);
  const teams = camp => [camp === side ? source : dummy(camp), dummy(camp + '-reserve')];
  const e = new Fighter(960, 540, teams('player'), teams('cpu'), { add() {} }, () => {}, () => {}, { opponentControl: 'p2' });
  engines.push(e);
  e.countdown = 0;
  const a = e.getActive(side), b = e.getOpponent(side);
  const sign = side === 'player' ? 1 : -1;
  Object.assign(a, { x: sign === 1 ? 150 : 810, meter: 100, attackPower: 18 });
  b.x = a.x + sign * (d.range - 4);
  const hits = [], apply = e.applyHit.bind(e);
  e.applyHit = (...args) => {
    const amount = apply(...args);
    if (amount > 0 && args[0] === a) hits.push({ target: args[1], amount });
    return amount;
  };
  return { e, a, b, hits, sign, d, side };
}

test('every legacy flight profile uses its own release, reach, contact count and total budget on both sides', async t => {
  const profiles = Object.values(kits).filter(d => flights.fighterFlightDelivery(d.key));
  assert.equal(profiles.length, 40);
  for (const d of profiles) for (const side of ['player', 'cpu']) await t.test(side + ' ' + d.key, () => {
    const raw = sourceFor(d), before = JSON.stringify(raw);
    const selected = priority.hasSelectedCombatSource(raw);
    if (selected) assert.equal(flights.getFighterFlightDefinition(raw), null, 'reviewed native kit has priority');
    const { e, a, b, hits, sign } = fixture(d.key, side, selected ? null : raw);
    const view = codex.getSignatureCodex(a);
    assert.equal(view.fighterDelivery, flights.fighterFlightDelivery(d.key));
    for (const lang of ['fr', 'en']) assert.match(codex.getSignatureSummary(view, lang), /Fighter/);
    assert.equal(e.getSnapshot()[side].superName, d.name);
    b.x = a.x + sign * (d.range + 1);
    assert.equal(e.triggerSideAction(side, 'super'), false);
    assert.equal(a.meter, 100);
    b.x = a.x + sign * (d.range - 4);
    assert.equal(e.triggerSideAction(side, 'super'), true);
    assert.equal(a.action.flight, view.fighterDelivery);
    assert.equal(e.announcement, d.name);
    assert.equal(a.action.identity.name, d.name);
    assert.equal(a.meter, 0);
    advance(e, 28);
    assert.equal(hits.length, 0, 'release is not an immediate hit');
    e.setPaused(true);
    advance(e, 60);
    assert.equal(hits.length, 0, 'pause freezes all flights');
    e.setPaused(false);
    advance(e, 260);
    assert.equal(hits.length, d.hits);
    assert.ok(hits.every(hit => hit.target === b));
    assert.ok(Math.abs(e.stats[side].damage - 37.8) < 1e-8, 'one defended super budget');
    assert.equal(JSON.stringify(raw), before);
    assert.doesNotThrow(() => JSON.stringify(e.teams));
  });
});

for (const key of ['city_hunter', 'hexen_parias', 'lightning_ff13', 'team_fortress_2_soldier', 'Quake::Ogre']) {
  test(key + ' discards old contacts on departure, KO, interruption, identity change, round end and disposal', () => {
    for (const exit of ['tag', 'ko', 'interrupt', 'source', 'round', 'dispose']) {
      const { e, a, b, hits } = fixture(key);
      assert.equal(e.triggerPlayerAction('super'), true);
      if (exit !== 'interrupt') advance(e, 28);
      if (exit === 'tag') assert.equal(e.requestTag('cpu', 1), true);
      if (exit === 'ko') {
        e.applyHit(b, a, { type: 'heavy', base: 9999 });
        Object.assign(a, { currentHp: a.maxHp, state: 'idle', koDelay: 0 });
      }
      if (exit === 'interrupt') e.applyHit(b, a, { type: 'heavy', base: 1 });
      if (exit === 'source') a.special = { ...a.special };
      if (exit === 'round') { e.endRound('victory'); e.resetForNextRound(); e.countdown = 0; }
      if (exit === 'dispose') e.dispose();
      advance(e, 240);
      assert.equal(hits.length, 0, exit);
      assert.equal(e.stats.player.damage, 0, exit);
    }
  });
}
test('the impact can be evaded after release and blocked in the committed direction', () => {
  for (const key of ['city_hunter', 'lightning_ff13', 'Quake::Ogre', 'rinoa_ff8']) {
    for (const defense of ['dodge', 'guard', 'immune']) {
      const { e, b, hits } = fixture(key);
      e.triggerPlayerAction('super');
      advance(e, 28);
      if (defense === 'dodge') b.x += 140;
      if (defense === 'immune') b.invulnerable = 5;
      if (defense === 'guard') e.setSideInput('cpu', { guard: true });
      advance(e, 180);
      if (defense === 'guard') assert.deepEqual(hits.map(h => h.amount), [7.6], key);
      else assert.equal(hits.length, 0, key);
    }
  }
});
test('unrelated sources, custom supers and noncombatants do not acquire a flight', () => {
  const d = kits.city_hunter, a = preparedLegacySignature(sourceFor(d), d);
  for (const patch of [{ universe: 'QA' }, { nonCombat: true }, { combatEligible: false },
    { fighterAttacks: { super: {} } }, { special: { ...a.special, fighterProfile: {} } }]) {
    assert.equal(flights.getFighterFlightDefinition({ ...a, ...patch }), null);
  }
});

test('an AI out of range keeps its meter, approaches, then releases its charged super', () => {
  const { e, a, b, d } = fixture('city_hunter', 'cpu');
  b.x = a.x - d.range - 70;
  e.opponentControl = 'cpu';
  const random = Math.random;
  try {
    Math.random = () => 0;
    e.update(1 / 60);
    assert.equal(a.meter, 100);
    assert.ok(a.vx < 0);
    for (let i = 0; i < 100 && !a.action; i++) e.update(1 / 60);
    assert.equal(a.action?.flight, 'disc');
    assert.ok(Math.abs(a.x - b.x) <= d.range);
    assert.equal(a.meter, 0);
  } finally { Math.random = random; }
});

test('HUD reports actual distance, maximum reach and active command on both human sides', () => {
  for (const side of ['player', 'cpu']) {
    const { e, a, b, sign } = fixture('city_hunter', side);
    const labels = [];
    const ctx = { fillRect() {}, strokeRect() {}, fillText(label) { labels.push([label, this.fillStyle]); } };
    for (const distance of [362, 340]) {
      b.x = a.x + sign * distance;
      e.drawFighterBar(ctx, a, 28, 26, 344, side === 'cpu');
      assert.deepEqual(labels.at(-1), [(side === 'cpu' ? '[O] ' : '[R] ') + distance + ' / 360',
        distance > 360 ? '#b8c9d0' : '#ffea00']);
    }
  }
});
