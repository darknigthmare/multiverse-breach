import { getGridFacingBonus, getGridFacingVector } from './tacticalFacing.js';
import { getTacticsSupportProfile } from './tacticsSupport.js';

// A guard points at a direction. The adjacent cell is never a recipient or
// destination, so a wall or another unit there does not invalidate the order.
export function getTacticsGuardOptions(engine) {
  const actor = engine.activeUnit;
  if (engine.selectedAction !== 'defense' || !actor?.defense || engine.sourceScene
    || engine.sourceTacticsWave16.owns(actor, 'defense') || getTacticsSupportProfile(actor, 'defense')) return null;
  const profile = engine.getAttackProfile(actor, 'defense');
  if (engine.verticalTerrain && (profile.effect !== 'guard' || profile.targetSide !== 'self')) return null;
  const reduce = Math.max(0, Math.min(1, Number(profile.guardReduce ?? actor.defense.reduce ?? 0.4)));
  if (!(reduce > 0)) return null;
  const choices = [];
  const add = (x, y, surfaceId) => {
    const dx = x - actor.gridX, dy = y - actor.gridY;
    if (Math.max(Math.abs(dx), Math.abs(dy)) > 1) return;
    if (!dx && !dy && surfaceId !== actor.surfaceId) return;
    const direction = dx || dy ? { x: dx, y: dy } : getGridFacingVector(actor);
    choices.push({ x, y, surfaceId, guard: { direction, reduce } });
  };
  if (engine.verticalTerrain) {
    // A bridge and the floor beneath it represent the same heading. Show
    // exactly one arrow per direction on the layer nearest to the defender.
    for (const stack of engine.terrain.byCell.values()) {
      const nearest = stack.reduce((a, b) => Math.abs(a.z - actor.gridZ) <= Math.abs(b.z - actor.gridZ) ? a : b);
      add(nearest.x, nearest.y, nearest.id);
    }
  } else {
    for (let y = actor.gridY - 1; y <= actor.gridY + 1; y++) {
      for (let x = actor.gridX - 1; x <= actor.gridX + 1; x++) if (engine.isInsideGrid(x, y)) add(x, y);
    }
  }
  return choices;
}

export function getTacticsPersonalGuard(attacker, defender) {
  if (defender?.tacticsStance) {
    // Specials ignore the *bonus damage* for flanking. The direction of
    // incoming damage still decides whether the personal guard can block it.
    if (getGridFacingBonus(attacker, defender).label === 'BACK') return 0;
    return defender.tacticsStance.reduce;
  }
  return defender?.state === 'defense' && defender.defense
    ? Math.max(0, Math.min(1, Number(defender.defense.reduce) || 0)) : 0;
}

export function releaseTacticsGuard(unit) {
  if (!unit?.tacticsStance) return;
  delete unit.tacticsStance;
  if (unit.state === 'defense' && !unit.stateTimer) unit.state = 'idle';
}

export function drawTacticsGuard(ctx, point, direction, scale, active = false) {
  const angle = Math.atan2(direction.y, direction.x);
  const cos = Math.cos(angle), sin = Math.sin(angle);
  const vertex = (x, y) => [point.x + (cos * x - sin * y) * scale,
    point.y + (sin * x + cos * y) * scale];
  ctx.save();
  ctx.beginPath();
  const offset = active ? 14 : 0;
  ctx.moveTo(...vertex(offset - 4, -8));
  ctx.lineTo(...vertex(offset + 4, 0));
  ctx.lineTo(...vertex(offset - 4, 8));
  ctx.lineWidth = 6 * scale; ctx.strokeStyle = '#09273e'; ctx.stroke();
  ctx.lineWidth = 3 * scale; ctx.strokeStyle = active ? '#5efff5' : '#b9ffff'; ctx.stroke();
  ctx.restore();
}
