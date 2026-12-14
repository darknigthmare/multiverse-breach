import { faceGridUnitToward, getGridFacingVector } from './tacticalFacing.js';
import { getTerrainUnitFootprint } from './tacticsTerrain.js';
import { getCombatHealingAmount } from './combatHealing.js';
import { getTacticsGuardFront } from './tacticsGuard.js';

// Estimates use a projected position only for geometry. Buffs, barriers and
// identity-bound protection are still read from the real combatant.
function exposure(runtime, selected, guard) {
  const e = runtime.engine, actor = e.activeUnit;
  const projected = { ...actor };
  if (guard) {
    projected.facingVector = guard.direction;
    projected.tacticsStance = guard;
  } else {
    faceGridUnitToward(projected, selected);
    Object.assign(projected, { gridX: selected.x, gridY: selected.y, gridZ: selected.z, surfaceId: selected.id });
  }
  const side = e.activeUnitType === 'hero' ? 'enemy' : 'hero';
  runtime.threats(side);
  const footprint = getTerrainUnitFootprint(e.terrain, projected, projected) || [];
  const incoming = [];
  for (const [attacker, cells] of runtime.threatSources[side]) {
    if (!footprint.some(surface => cells.has(surface.id))) continue;
    const slot = side === 'hero' ? 'simple' : 'enemy';
    const preview = e.getDamagePreview(attacker, actor, slot, projected);
    incoming.push({ name: attacker.name, surfaceId: attacker.surfaceId, ...preview });
  }
  const tileDelta = guard ? 0 : selected.type === 'hazard' && !e.hazardsDisabled
    ? -Math.min(6, Math.max(0, actor.currentHp - (actor.isBoss ? 1 : 0)))
    : selected.type === 'heal' && e.activeUnitType === 'hero' ? getCombatHealingAmount(actor, 8) : 0;
  return { kind: guard ? 'guard' : 'move', direction: getGridFacingVector(projected),
    reduction: guard?.reduce, incoming, tileDelta, lethal: actor.currentHp + tileDelta <= 0 };
}

export function getTacticsForecast(runtime, selected, move, attack) {
  const e = runtime.engine, actor = e.activeUnit;
  if (!selected || !e.canCommandActiveUnit() || e.isTacticsControlled(actor)
    || (e.activeUnitType === 'enemy' && e.opponentControl !== 'p2')) return null;
  if (e.actionPhase === 'move') return move ? {
    ...exposure(runtime, selected),
    remainingMovement: Math.max(0, e.movementBudget - e.movementSpent - move.cost),
    haltedBy: move.haltedBy, lostMovement: move.lostMovement
  } : null;
  if (attack?.guard) return {
    ...exposure(runtime, selected, attack.guard),
    guardFront: getTacticsGuardFront(e, actor, attack.guard.direction)
  };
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
