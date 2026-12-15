import { getResonanceEvent, isFullGaugeEvent } from './resonanceEventRules.js';
import { grantCombatEventBuff } from './combatEventBuffs.js';
import { grantBattleItemShield } from './battleItemShield.js';
import { applyCombatHealing, getCombatHealingAmount } from './combatHealing.js';
import { cleanseRpgStatuses } from './rpgSupport.js';

const alive = (unit) => unit.currentHp > 0;
const point = (engine, unit) => engine.getUnitScreenPosition?.(unit.gridX, unit.gridY, unit.surfaceId) || unit;
function feedback(engine, unit, color, text, offset = 42) {
  const { x, y } = point(engine, unit);
  engine.particles.add(x, y - offset, 0, -0.7, color, 12, 52, 'text', text);
}

function heal(engine, unit, hp) {
  const gained = applyCombatHealing(unit, hp);
  if (gained) feedback(engine, unit, '#70ffb3', '+' + gained);
  return gained;
}

// Split only the HP actually lost, redistributing excess to allies still able to heal.
function shareDrain(engine, heroes, pool) {
  let missing = heroes.filter((hero) => getCombatHealingAmount(hero, pool) > 0);
  while (pool > 0 && missing.length) {
    const portion = Math.ceil(pool / missing.length);
    const before = pool;
    for (const hero of missing) pool -= heal(engine, hero, Math.min(portion, pool));
    if (before === pool) break;
    missing = missing.filter((hero) => getCombatHealingAmount(hero, pool) > 0);
  }
}

// Keep real contacts in each engine, including encounter HP floors, barriers and immunities.
function impact(engine, mode, target, amount, push) {
  const source = { stats: { atk: 1 }, simple: { dmg: 1 }, primaryColor: '#ffda8c' };
  const hp = target.currentHp;
  if (mode === 'Tactics') {
    engine.applyDamage({ ...source, gridX: target.gridX - 1, gridY: target.gridY }, target, amount, null, {
      ignoreCover: true,
    });
  } else {
    source.x = target.x - 30;
    source.y = target.y;
    if (mode === 'Smash') engine.applyDamage(source, target, amount, push ?? 10);
    else engine.applyDamage(source, target, amount);
  }
  return Math.max(0, hp - target.currentHp);
}

function addCharge(engine, hero, amount) {
  if (!amount || !Number.isFinite(hero.specialCharge)) return;
  const gained = Math.max(0, Math.min(amount, 100 - hero.specialCharge));
  hero.specialCharge += gained;
  if (gained) feedback(engine, hero, '#f3e5ff', '✦ +' + gained, 26);
}

// Entries hold the original target identities. Never retarget a later wave.
// The same simulation clock that advances event buffs drives these contacts.
function schedule(engine, mode, targets, delays, amounts, kind = 'hit', push) {
  engine.eventContacts ||= [];
  amounts.forEach((amount, i) => engine.eventContacts.push({ mode, targets, amount, kind, push, ticks: (i + 1) * delays }));
}

export function advanceEventContacts(engine) {
  if (!engine.eventContacts?.length || engine.disposed || engine.paused || engine.gameOver) return;
  const queue = engine.eventContacts;
  engine.eventContacts = [];
  for (const entry of queue) {
    if (--entry.ticks > 0) {
      engine.eventContacts.push(entry);
      continue;
    }
    const roster = entry.kind === 'hit' ? engine.enemies : engine.heroes;
    for (const unit of entry.targets) {
      if (engine.gameOver || engine.disposed) return;
      if (!roster.includes(unit) || !alive(unit)) continue;
      if (entry.kind === 'regen') heal(engine, unit, entry.amount);
      else if (entry.kind === 'recharge') addCharge(engine, unit, entry.amount);
      else impact(engine, entry.mode, unit, entry.amount, entry.push ?? 4);
    }
  }
}

const strongest = (best, enemy) => (enemy.currentHp > best.currentHp ? enemy : best);
const weakest = (weak, hero) => (hero.currentHp / hero.maxHp < weak.currentHp / weak.maxHp ? hero : weak);

export function activateResonanceEvent(engine, mode, effect, carrier) {
  const rule = getResonanceEvent(effect);
  if (!rule) return null; // Native commands are handled by the calling engine.
  const heroes = engine.heroes.filter(alive);
  const enemies = engine.enemies.filter(alive);
  if (!heroes.length || (carrier && !heroes.includes(carrier))) return false;
  const selection = rule.strongest ? strongest : rule.weakestFoe ? weakest : null;
  const targets = selection && enemies.length ? [enemies.reduce(selection)] : enemies;
  if ((rule.hit || rule.delayed || selection) && !targets.length) return false;
  const acting = carrier || engine.getActiveHero?.() || heroes[0];
  const critical = rule.lastStand && acting.currentHp * 2 <= acting.maxHp ? rule.lastStand : 0;
  if (mode === 'RPG' && isFullGaugeEvent(effect)) {
    const actor = carrier || engine.getActiveHero?.();
    if (!heroes.includes(actor) || !(actor.atb >= 100) || actor.actionPending || engine.getTargetingState?.())
      return false;
    actor.atb = 0;
  }

  engine.playSfx('special');
  engine.particles.add(
    engine.width / 2,
    engine.height / 2,
    0,
    0,
    rule.heal ? '#73ffbe' : '#7be8ff',
    240,
    26,
    'glitch',
  );
  const rescue = rule.rescue && heroes.reduce(weakest);
  let removed = 0;
  for (const hero of heroes) {
    if (rule.cleanse) removed += cleanseRpgStatuses(hero, rule.cleanse);
    if (rule.heal || rescue === hero) heal(engine, hero, rule.heal || rule.rescue);
    addCharge(engine, hero, rule.charge);
    if (rule.ward) {
      grantCombatEventBuff(hero, 'iris_invuln', rule.ward * 60);
      feedback(engine, hero, '#77dbff', '◇ ' + rule.ward + ' s', 78);
    }
    if (rule.rhythm) {
      grantCombatEventBuff(hero, 'resonance_rhythm');
      feedback(engine, hero, '#ffb8ed', '♫ ×1.5', 112);
    }
    if (rule.shield) {
      const gained = grantBattleItemShield(hero, rule.shield);
      if (gained) feedback(engine, hero, '#74dfff', '◇ +' + gained, 62);
    }
    if (rule.rally || rule.double) {
      grantCombatEventBuff(hero, rule.double ? 'quad_damage' : 'resonance_rally');
      feedback(engine, hero, '#ffcd71', rule.double ? '×2' : '×1.35', 78);
    }
    if (rule.haste) {
      grantCombatEventBuff(hero, 'resonance_haste');
      feedback(engine, hero, '#86fff4', '» +30%', 95);
    }
  }
  let drained = 0;
  for (const enemy of targets) {
    if (rule.dispel && enemy.combatEventBuffs) {
      for (const id of ['quad_damage', 'magia_erebea', 'resonance_rally', 'resonance_haste', 'resonance_rhythm', 'iris_invuln'])
        delete enemy.combatEventBuffs[id];
    }
    const shatter = enemy.battleItemShield > 0 ? rule.perBrokenShield || 0 : 0;
    if (rule.breach) enemy.battleItemShield = 0;
    if (rule.slow) grantCombatEventBuff(enemy, 'resonance_slow');
    if (rule.weaken) grantCombatEventBuff(enemy, 'resonance_weaken');
    if (rule.weaken || rule.slow) feedback(engine, enemy, '#ccabff', rule.slow ? '» −60%' : '×0.6', 60);
    if (rule.hit) {
      const amount = rule.hit + critical + shatter + Math.min(5, removed) * (rule.perCleanse || 0);
      const lost = impact(engine, mode, enemy, amount, rule.push);
      if (rule.drain) drained += Math.min(lost, rule.hit);
    }
  }
  if (drained > 0) shareDrain(engine, heroes, drained);
  for (const kind of ['regen', 'recharge']) {
    if (rule[kind]) schedule(engine, mode, heroes, 60, Array(3).fill(rule[kind]), kind);
  }
  if (rule.delayed) schedule(engine, mode, targets, 180, [rule.delayed], 'hit', rule.push);
  if (rule.pulses) schedule(engine, mode, targets, 12, rule.pulses);
  if (rule.burn) schedule(engine, mode, targets, 60, [rule.burn, rule.burn, rule.burn]);
  return true;
}
