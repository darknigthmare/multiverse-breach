import { faceGridUnitToward, getGridFacingBonus, getGridFacingVector } from './tacticalFacing.js';
import { getTerrainUnitFootprint } from './tacticsTerrain.js';
import { getCombatHealingAmount } from './combatHealing.js';
import { getTacticsGuardFront, getTacticsGuardOptions } from './tacticsGuard.js';
import { canUseTacticsAttack } from './tacticsAttackCommitment.js';
import { projectedCampaignGrid } from './tacticsCampaignFields.js';

const address = unit => unit.surfaceId ?? (unit.gridX + ',' + unit.gridY);

function arrivalDelta(engine, surface) {
  const actor = engine.activeUnit;
  if (address(actor) === surface.id) return 0;
  if (surface.type === 'hazard' && !engine.hazardsDisabled) {
    return -Math.min(6, Math.max(0, actor.currentHp - (actor.isBoss ? 1 : 0)));
  }
  return surface.type === 'heal' && engine.activeUnitType === 'hero' ? getCombatHealingAmount(actor, 8) : 0;
}

function canPlanArrival(runtime, surface) {
  const e = runtime.engine, actor = e.activeUnit;
  if (!surface || !e.canCommandActiveUnit() || e.actionPhase !== 'move' || address(actor) === surface.id
    || e.isTacticsControlled(actor) || e.sourceTacticsWave16.proxy || e.sourceTacticsWave16.action
    || (e.activeUnitType === 'hero' ? e.autoBattle : e.opponentControl !== 'p2')
    || actor.currentHp + arrivalDelta(e, surface) <= 0) return false;
  return true;
}

export function arrivalGuardOptions(runtime, surface) {
  if (!canPlanArrival(runtime, surface)) return [];
  const e = runtime.engine;
  return (getTacticsGuardOptions(e, surface) || []).filter(choice => runtime.isVisible(choice.surfaceId));
}

// Only offer direct aims at visible occupants. Indirect area attacks on an
// empty surface and scripted abilities keep their normal manual controls.
export function arrivalAimOptions(runtime, surface) {
  const e = runtime.engine;
  if (!canPlanArrival(runtime, surface) || e.sourceScene) return [];
  const valid = e.getValidAttackTargetTypes();
  const direct = runtime.entries().filter(({ type, unit }) => valid.includes(type)
    && (type !== 'obstacle' || unit.type === 'objective') && runtime.isVisible(unit.surfaceId));
  return directAims(e, surface, direct.map(entry => entry.unit));
}

function directAims(e, surface, direct) {
  const actor = e.activeUnit;
  const projected = { ...actor, _tacticsSourceUnit: actor, gridX: surface.x,
    gridY: surface.y, gridZ: surface.z, surfaceId: e.verticalTerrain ? surface.id : undefined };
  const options = [];
  for (const slot of ['simple', 'secondary', 'special']) {
    if (!actor[slot] || e.sourceTacticsWave16.owns(actor, slot) || !canUseTacticsAttack(e, actor, slot)) continue;
    const profile = e.getAttackProfile(actor, slot);
    if (profile.effect && profile.effect !== 'damage') continue;
    for (const unit of direct) {
      if (!e.canAttackCell(projected, unit, profile)) continue;
      const entries = e.getAttackTargets(projected, unit, slot);
      if (!entries.some(entry => entry.unit === unit)) continue;
      const targets = entries.map(({ unit: target }) => ({
        name: target.name || target.label || target.type, surfaceId: address(target),
        hp: target.currentHp ?? target.hp, effect: 'damage',
        ...e.getDamagePreview(actor, target, slot, target, projected)
      }));
      const surfaceId = address(unit);
      options.push({ id: 'aim:' + slot + ':' + surfaceId, slot, surfaceId, targets,
        x: unit.gridX, y: unit.gridY,
        name: e.getActionDefinition(actor, slot)?.name,
        target: targets.find(entry => entry.surfaceId === surfaceId) });
    }
  }
  return options;
}

// Flat campaign maps keep their immediate board clicks. An optional planning
// menu exposes the same direct aims without converting the map to a 3D board.
export function campaignApproach(e, id) {
  if (!e || e.verticalTerrain || e.sourceScene || e.activeUnitType !== 'hero'
    || e.actionPhase !== 'move' || !e.canCommandActiveUnit() || e.autoBattle) return null;
  const moves = e.movementRange.filter(move => move.cost > 0).map(move => {
    const type = e.getTileAt(move.x, move.y)?.type;
    const surface = { ...move, id: move.x + ',' + move.y, type };
    return { ...surface, tileDelta: arrivalDelta(e, surface) };
  });
  const selected = moves.find(move => move.id === id) || moves[0];
  if (!selected) return null;
  const targets = [...e.enemies.filter(unit => unit.currentHp > 0),
    ...e.obstacles.filter(unit => unit.type === 'objective' && unit.hp > 0)];
  const arrivalAims = canPlanArrival({ engine: e }, selected)
    ? directAims(projectedCampaignGrid(e, selected), selected, targets) : [];
  return { moves, selected, arrivalAims };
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
    const arrivalAims = arrivalAimOptions(runtime, selected);
    const arrivalAim = arrivalAims.find(option => runtime.matchesArrivalAim(option));
    const risk = exposure(runtime, selected, choice?.guard, true);
    const arrivalGuards = options.map(({ surfaceId, guard }) => {
      const defender = { gridX: selected.x, gridY: selected.y, facingVector: guard.direction };
      const exposed = risk.incoming.filter(foe => getGridFacingBonus(foe, defender).label === 'BACK').length;
      return { id: surfaceId, direction: guard.direction, exposed };
    });
    return {
      ...risk, arrivalGuards, arrivalGuard: arrivalGuards.find(option => option.id === choice?.surfaceId),
      arrivalAims, arrivalAim, affected: arrivalAim?.targets.map(target => target.surfaceId),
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

// Run the same move as a board click (including the GameCanvas pickup hook).
// The caller confirms the follow-up separately and may always change targets.
export function advanceCampaignApproach(e, turn, destination, aimId, onMove) {
  const plan = campaignApproach(e, destination);
  if (!plan || turn !== e.turnSerial || plan.selected.id !== destination) return null;
  const aim = plan.arrivalAims.find(entry => entry.id === aimId);
  if (aimId && !aim) return null;
  const caster = e.activeUnit;
  const target = aim && e.getUnitAtCell(aim.x, aim.y)?.unit;
  const result = onMove(plan.selected.x, plan.selected.y);
  if (result?.type !== 'move' || !target || turn !== e.turnSerial || caster !== e.activeUnit
    || !e.canCommandActiveUnit() || e.actionPhase !== 'action'
    || !e.canAttackCell(caster, target, aim.slot)
    || !e.getAttackTargets(caster, target, aim.slot).some(hit => hit.unit === target)
    || !e.selectAction(aim.slot)) return null;
  return { aim, target, life: e.actorLifetimes.get(target) };
}
