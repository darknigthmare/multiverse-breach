import { faceGridUnitToward, getGridFacingBonus, getGridFacingVector } from './tacticalFacing.js';
import { getTerrainUnitFootprint } from './tacticsTerrain.js';
import { getCombatHealingAmount } from './combatHealing.js';
import { getTacticsGuardFront, getTacticsGuardOptions } from './tacticsGuard.js';

function arrivalDelta(engine, surface) {
  const actor = engine.activeUnit;
  if (actor.surfaceId === surface.id) return 0;
  if (surface.type === 'hazard' && !engine.hazardsDisabled) {
    return -Math.min(6, Math.max(0, actor.currentHp - (actor.isBoss ? 1 : 0)));
  }
  return surface.type === 'heal' && engine.activeUnitType === 'hero' ? getCombatHealingAmount(actor, 8) : 0;
}

export function arrivalGuardOptions(runtime, surface) {
  const e = runtime.engine, actor = e.activeUnit;
  if (!surface || !e.canCommandActiveUnit() || e.actionPhase !== 'move' || actor.surfaceId === surface.id
    || e.isTacticsControlled(actor) || e.sourceTacticsWave16.proxy || e.sourceTacticsWave16.action
    || (e.activeUnitType === 'hero' ? e.autoBattle : e.opponentControl !== 'p2')
    || actor.currentHp + arrivalDelta(e, surface) <= 0) return [];
  return (getTacticsGuardOptions(e, surface) || []).filter(choice => runtime.isVisible(choice.surfaceId));
}

// Estimates use a projected position only for geometry. Buffs, barriers and
// identity-bound protection are still read from the real combatant.
function exposure(runtime, selected, guard, moving = false) {
  const e = runtime.engine, actor = e.activeUnit;
  const projected = { ...actor };
  const tileDelta = moving ? arrivalDelta(e, selected) : 0;
  if (moving) {
    faceGridUnitToward(projected, selected);
    Object.assign(projected, { gridX: selected.x, gridY: selected.y, gridZ: selected.z, surfaceId: selected.id });
    projected.currentHp += tileDelta;
  }
  if (guard) {
    projected.facingVector = guard.direction;
    projected.tacticsStance = guard;
  }
  const side = e.activeUnitType === 'hero' ? 'enemy' : 'hero';
  runtime.threats(side);
  const footprint = getTerrainUnitFootprint(e.terrain, projected, projected) || [];
  const incoming = [];
  for (const [attacker, cells] of runtime.threatSources[side]) {
    if (!footprint.some(surface => cells.has(surface.id))) continue;
    const slot = side === 'hero' ? 'simple' : 'enemy';
    const preview = e.getDamagePreview(attacker, actor, slot, projected);
    incoming.push({ name: attacker.name, surfaceId: attacker.surfaceId,
      gridX: attacker.gridX, gridY: attacker.gridY, ...preview });
  }
  return { kind: moving ? 'move' : 'guard', direction: getGridFacingVector(projected),
    guardFront: guard && getTacticsGuardFront(e, projected, guard.direction),
    reduction: guard?.reduce, incoming, tileDelta, lethal: actor.currentHp + tileDelta <= 0 };
}

export function getTacticsForecast(runtime, selected, move, attack) {
  const e = runtime.engine, actor = e.activeUnit;
  if (!selected || !e.canCommandActiveUnit() || e.isTacticsControlled(actor)
    || (e.activeUnitType === 'enemy' && e.opponentControl !== 'p2')) return null;
  if (e.actionPhase === 'move') {
    if (!move) return null;
    const options = arrivalGuardOptions(runtime, selected);
    const choice = options.find(option => option.surfaceId === runtime.arrivalGuardId);
    const risk = exposure(runtime, selected, choice?.guard, true);
    const arrivalGuards = options.map(({ surfaceId, guard }) => {
      const defender = { gridX: selected.x, gridY: selected.y, facingVector: guard.direction };
      const exposed = risk.incoming.filter(foe => getGridFacingBonus(foe, defender).label === 'BACK').length;
      return { id: surfaceId, direction: guard.direction, exposed };
    });
    return {
      ...risk, arrivalGuards, arrivalGuard: arrivalGuards.find(option => option.id === choice?.surfaceId),
      remainingMovement: choice ? 0 : Math.max(0, e.movementBudget - e.movementSpent - move.cost),
      haltedBy: move.haltedBy, lostMovement: move.lostMovement
    };
  }
  if (attack?.guard) return exposure(runtime, selected, attack.guard);
  if (!attack || !e.selectedAction) return null;
  const slot = e.selectedAction, profile = e.getAttackProfile(actor, slot);
  const anchor = { gridX: selected.x, gridY: selected.y, surfaceId: selected.id };
  const targets = e.getAttackTargets(actor, anchor, slot, e.activeUnitType).map(entry => {
    const { unit } = entry;
    const result = { name: unit.name || unit.label || unit.type, surfaceId: unit.surfaceId,
      hp: unit.currentHp ?? unit.hp, effect: profile.effect };
    if (profile.effect === 'damage') {
      return { ...result, ...e.getDamagePreview(actor, unit, slot) };
    }
    if (profile.effect === 'heal') result.healing = entry.amount
      ?? getCombatHealingAmount(unit, unit.maxHp * (profile.healRatio || 0.15));
    if (profile.effect === 'revive') result.healing = entry.amount
      ?? Math.max(1, Math.round(unit.maxHp * (profile.reviveRatio || 0.3)));
    if (profile.effect === 'guard') result.guard = profile.guardReduce;
    if (profile.effect === 'buff') result.buff = profile.buffMultiplier;
    return result;
  });
  const affected = profile.effect === 'damage'
    ? e.getAttackResolutionContext(actor, anchor, slot, e.activeUnitType).impactCells.map(cell => cell.surfaceId)
    : targets.map(entry => entry.surfaceId);
  return { kind: 'action', effect: profile.effect, range: profile.range, shape: profile.shape,
    name: e.getActionDefinition(actor, slot)?.name || profile.name, targets, affected };
}
