import { rpgUnitId } from './rpgTargeting.js';

const COST = 35;
const life = (engine, unit) => engine.actorLifetimes.get(unit) || 0;
const universe = actor => actor.sourceUniverse || actor.universe;
const damageOrder = (context, targets) => context.side === 'enemy' && targets.length === 1
  && ['simple', 'secondary'].includes(context.abilityType) && context.profile.effect === 'damage'
  && context.profile.shape === 'single' && !context.profile.action?.encounterKind
  && !context.profile.controlKind && !context.profile.action?.sourceGoldenLuteWave17;

// One order per attacker. Store the actual actors and their lives, never a
// roster index that can be recycled by reinforcements or the next wave.
export class RpgCover {
  orders = new WeakMap();

  reset() {
    this.orders = new WeakMap();
  }

  valid(engine, order) {
    return engine.heroes.includes(order.guard) && engine.heroes.includes(order.target)
      && order.guard.currentHp > 0 && order.target.currentHp > 0 && !order.guard.sourceControlWave16?.active
      && life(engine, order.guard) === order.guardLife && life(engine, order.target) === order.targetLife
      && life(engine, order.actor) === order.actorLife && engine.enemies.includes(order.actor);
  }

  preview(engine, context, targets) {
    if (!damageOrder(context, targets) || !engine.heroes.includes(targets[0]) || engine.autoBattle) return null;
    const actor = context.actor;
    const target = targets[0];
    const placed = this.orders.get(actor);
    if (placed && this.valid(engine, placed)) return placed.target === target ? placed.view : null;
    const guard = engine.heroes.filter(unit => unit !== target && engine.canAssist(unit, 'player', COST))
      .sort((a, b) => b.atb - a.atb)[0];
    if (!guard || !Number.isFinite(actor.atb)) return null;
    const precise = actor.atb >= 80;
    const linked = Boolean(universe(target) && universe(target) === universe(guard));
    return {
      actorId: rpgUnitId(actor), targetId: rpgUnitId(target), guardId: rpgUnitId(guard), guardName: guard.name,
      actorLife: life(engine, actor), targetLife: life(engine, target), guardLife: life(engine, guard),
      precise, linked, percent: (precise ? 65 : 40) + (linked ? 10 : 0), cost: COST, active: false
    };
  }

  protect(engine, expected) {
    if (!expected || engine.targeting || engine.autoBattle || engine.opponentControl !== 'cpu') return false;
    const view = engine.getEnemyIntent()?.cover;
    if (!view || view.active || view.actorId !== expected.actorId || view.targetId !== expected.targetId
      || view.guardId !== expected.guardId || view.percent < expected.percent
      || view.actorLife !== expected.actorLife || view.targetLife !== expected.targetLife || view.guardLife !== expected.guardLife) return false;
    const guard = engine.resolveActor(view.guardId, 'player');
    const target = engine.resolveActor(view.targetId, 'player');
    const actor = engine.resolveActor(view.actorId, 'enemy');
    if (!guard || !target || !actor || !engine.canAssist(guard, 'player', COST)) return false;
    this.orders.set(actor, {
      guard, target, actor, guardLife: life(engine, guard), targetLife: life(engine, target), actorLife: life(engine, actor),
      view: { ...view, active: true }
    });
    guard.atb -= COST;
    engine.particles.add(guard.x, guard.y - 60, 0, -.5, '#ffe39f', 12, 40, 'text', '−35 ATB');
    engine.playSfx('shield');
    return true;
  }

  // Bind to the next committed native attack only. An incidental hit, a
  // different victim, a shield absorbing all damage or a second hit cannot
  // trigger this reaction. Spending ATB again after placement is allowed.
  bind(engine, context, targets) {
    const order = this.orders.get(context.actor);
    if (!order) return null;
    this.orders.delete(context.actor);
    if (!damageOrder(context, targets) || order.target !== targets[0]) return null;
    let used = false;
    return (target, damage) => {
      if (used || target !== order.target || damage <= 0 || !this.valid(engine, order)) return damage;
      used = true;
      const prevented = Math.floor(damage * order.view.percent / 100);
      if (prevented > 0) engine.particles.add(target.x, target.y - 70, 0, -.55, '#8efeff', 14, 55, 'text', '◇ +' + prevented);
      return damage - prevented;
    };
  }
}
