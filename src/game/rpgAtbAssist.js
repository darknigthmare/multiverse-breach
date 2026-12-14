import { rpgUnitId } from './rpgTargeting.js';
import { getCombatEventSpeedMultiplier } from './combatEventBuffs.js';

const ASSIST_COST = 40;

// Keep the forecast and live enemy gauge on the same simulation clock.
export function enemyAtbRate(enemy) {
  return (enemy.spd || enemy.atk || 8) * getCombatEventSpeedMultiplier(enemy) * .035 + .08;
}

export function ticksToEnemyTurn(enemy, recovery) {
  const rate = enemyAtbRate(enemy);
  const remaining = 100 - enemy.atb;
  const stopped = Math.max(0, recovery - 1);
  const slowed = Math.max(0, (enemy.statusEffects?.glitched || 0) - stopped);
  const slowTicks = Math.min(slowed, Math.ceil(remaining * 2 / rate));
  return stopped + Math.max(1, slowTicks + Math.ceil((remaining - slowTicks * rate / 2) / rate));
}

function affinity(actor, partner) {
  const origin = actor.sourceUniverse || actor.universe;
  if (origin && origin === (partner.sourceUniverse || partner.universe)) return { kind: 'universe', delay: 70 };
  if (actor.category && actor.category === partner.category) return { kind: 'category', delay: 60 };
  return { kind: 'team', delay: 50 };
}

// A support order modifies only the first accepted hit on the chosen enemy.
// It never creates a second attack, steals a turn already in progress, or
// changes a character's authored damage, targeting or resource contract.
export class RpgAtbAssist {
  reservations = new WeakMap();

  reset(unit) {
    this.reservations.delete(unit);
  }

  blocked(target) {
    const order = this.reservations.get(target);
    return Boolean(order && (order.applied || (order.actor.actionPending
      && order.actor.rpgActionVersion === order.version)));
  }

  preview(engine, context, resolved, selection) {
    const { actor, profile, abilityType, side } = context;
    const target = resolved.anchor;
    const [team, opposition] = side === 'player' ? [engine.heroes, engine.enemies] : [engine.enemies, engine.heroes];
    if (!['simple', 'secondary'].includes(abilityType) || profile?.effect !== 'damage'
      || !profile.multiplier || profile.shape !== 'single' || profile.delivery === 'radial' || profile.action?.encounterKind
      || ['summon', 'summon_aoe'].includes(profile.action?.type)
      || profile.action?.sourceGoldenLuteWave17 || profile.action?.targeting?.sourceGoldenLuteWave17
      || !team.includes(actor) || !opposition.includes(target) || !resolved.valid || team.length < 2) return null;
    const locked = this.blocked(target);
    const charging = Number.isFinite(target.atb) && target.atb >= ASSIST_COST && !target.actionPending;
    const partners = team.filter(unit => unit !== actor && unit.currentHp > 0).map(unit => {
      const { kind, delay } = affinity(actor, unit);
      return {
        id: rpgUnitId(unit), name: unit.name, atb: Math.floor(unit.atb), kind, delay,
        ready: !locked && charging && engine.canAssist(unit, side, ASSIST_COST)
      };
    });
    if (!partners.length && !selection) return null;
    const selected = selection && partners.find(entry => entry.id === rpgUnitId(selection.partner));
    return {
      cost: ASSIST_COST, selectedId: selection ? rpgUnitId(selection.partner) : null, partners, locked,
      targetId: rpgUnitId(target), targetAtb: Math.floor(target.atb), targetName: target.name, charging,
      valid: !selection || Boolean(selected?.ready && team.includes(selection.partner)
        && selection.life === (engine.actorLifetimes.get(selection.partner) || 0)
        && selection.target === target && selection.targetLife === (engine.actorLifetimes.get(target) || 0))
    };
  }

  commit(engine, actor, selection) {
    const { partner, target } = selection;
    const { delay } = affinity(actor, partner);
    partner.atb -= ASSIST_COST;
    const order = { actor, version: actor.rpgActionVersion, applied: false };
    this.reservations.set(target, order);
    engine.particles.add(partner.x, partner.y - 48, 0, -.6, '#8cf8f3', 11, 42, 'text', '−' + ASSIST_COST + ' ATB');
    return victim => {
      if (victim !== target || order.applied || this.reservations.get(target) !== order
        || target.actionPending || target.currentHp <= 0 || target.atb <= 0
        || !engine.resolveActor(partner, selection.side) || partner.currentHp <= 0
        || selection.life !== (engine.actorLifetimes.get(partner) || 0)) return;
      const loss = Math.min(target.atb, delay);
      order.applied = true;
      target.atb -= loss;
      engine.particles.add(target.x, target.y - 54, 0, -.75, '#8cf8f3', 14, 64, 'text', '−' + Math.floor(loss) + ' ATB');
      engine.playSfx('confirm');
    };
  }
}
