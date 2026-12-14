import { faceGridUnitToward, getGridFacingBonus, getGridFacingVector } from './tacticalFacing.js';
import { getTacticsSupportProfile } from './tacticsSupport.js';
import { getSurfacesAt, getTerrainUnitFootprint } from './tacticsTerrain.js';

// Only the three neighbours strictly in front of the guard project control.
// The preview and path finder both respect the actual floor under a bridge.
export function getTacticsGuardFront(engine, unit, direction) {
  const front = [];
  const vertical = engine.verticalTerrain;
  for (let dx = -1; dx <= 1; dx++) {
    for (let dy = -1; dy <= 1; dy++) {
      if (dx * direction.x + dy * direction.y <= 0) continue;
      const x = unit.gridX + dx, y = unit.gridY + dy;
      if (!engine.isInsideGrid(x, y)) continue;
      const surface = vertical && getSurfacesAt(engine.terrain, x, y)
        .find(s => s.walkable && Math.abs(s.z - unit.gridZ) <= 0.5);
      if (vertical && (!surface || !vertical.lineOfSight(unit, surface.id, {}))) continue;
      if (!vertical && engine.isBlockedTile(x, y)) continue;
      if (engine.obstacles.some(o => o.hp > 0 && o.gridX === x && o.gridY === y
        && (!vertical || o.surfaceId === surface.id))) continue;
      front.push(surface?.id || `${x},${y}`);
    }
  }
  return front;
}

// An actor may leave a zone at the start of a new turn. Only entering a
// newly covered cell ends movement, including the edge of a large footprint.
export function getTacticsGuardStops(engine, unit) {
  const opponents = engine.heroes.includes(unit) ? engine.enemies
    : engine.enemies.includes(unit) ? engine.heroes : [];
  const fronts = new Map();
  for (const guard of opponents) {
    if (!guard.tacticsStance || !engine.isActiveCombatant(guard) || engine.isTacticsControlled(guard)) continue;
    for (const id of getTacticsGuardFront(engine, guard, guard.tacticsStance.direction)) {
      if (!fronts.has(id)) fronts.set(id, guard.name || guard.id);
    }
  }
  if (!fronts.size) return null;
  if (!engine.verticalTerrain) {
    if (!unit.tacticsFootprint) return cell => fronts.get(`${cell.x},${cell.y}`);
    const covered = [...fronts].map(([key, name]) => {
      const [x, y] = key.split(',').map(Number);
      return { x, y, name };
    }).filter(({ x, y }) => !engine.unitOccupiesCell(unit, x, y));
    return cell => {
      const projected = { ...unit, gridX: cell.x, gridY: cell.y };
      return covered.find(({ x, y }) => engine.unitOccupiesCell(projected, x, y))?.name;
    };
  }
  const origins = new Set(getTerrainUnitFootprint(engine.terrain, unit, unit)?.map(s => s.id));
  for (const id of origins) fronts.delete(id);
  return cell => getTerrainUnitFootprint(engine.terrain, cell, unit)
    ?.map(s => fronts.get(s.id)).find(Boolean);
}

export function applyTacticsGuardStop(cell, guardName, budget) {
  return guardName ? { ...cell, haltedBy: guardName, lostMovement: budget - cell.cost, cost: budget } : cell;
}

// A tank with no legal attack can hold a nearby approach. Scripted encounters,
// bosses and support actions keep their own turn rules and cooldowns.
export function tryTacticsTankGuard(engine, unit) {
  if (unit.isBoss || engine.sourceScene || unit.scarabCrew || engine.getEnemyTacticsRole(unit) !== 'tank'
    || engine.isTacticsControlled(unit) || engine.sourceTacticsWave16.owns(unit, 'defense')
    || getTacticsSupportProfile(unit, 'defense')) return false;
  const reduce = Math.min(1, unit.defense ? unit.defense.reduce : 0.4);
  if (!(reduce > 0)) return false;
  const distance = hero => Math.abs(unit.gridX - hero.gridX) + Math.abs(unit.gridY - hero.gridY);
  const closest = engine.heroes.filter(hero => engine.isActiveCombatant(hero) && distance(hero) <= 3
    && Math.abs((hero.gridZ ?? 0) - (unit.gridZ ?? 0)) <= 0.5
    && engine.hasLineOfSight(unit, hero, { requiresLineOfSight: true }))
    .sort((a, b) => distance(a) - distance(b))[0];
  if (!closest) return false;
  faceGridUnitToward(unit, closest);
  const direction = getGridFacingVector(unit);
  if (!getTacticsGuardFront(engine, unit, direction).length) return false;
  unit.tacticsStance = { direction, reduce };
  unit.state = 'defense';
  unit.stateTimer = 0;
  engine.playSfx('shield');
  return true;
}

// A guard points at a direction. The adjacent cell is never a recipient or
// destination, so a wall or another unit there does not invalidate the order.
export function getTacticsGuardOptions(engine, destination = null) {
  const unit = engine.activeUnit;
  if ((!destination && engine.selectedAction !== 'defense') || !unit?.defense || engine.sourceScene
    || engine.sourceTacticsWave16.owns(unit, 'defense') || getTacticsSupportProfile(unit, 'defense')) return null;
  const profile = engine.getAttackProfile(unit, 'defense');
  if (engine.verticalTerrain && (profile.effect !== 'guard' || profile.targetSide !== 'self')) return null;
  const reduce = Math.max(0, Math.min(1, Number(profile.guardReduce ?? unit.defense.reduce ?? 0.4)));
  if (!(reduce > 0)) return null;
  // Keep the skill bound to the real unit. Only the geometric origin changes.
  const actor = destination ? { gridX: destination.x, gridY: destination.y, gridZ: destination.z } : unit;
  const choices = [];
  const add = (x, y, surfaceId) => {
    const dx = x - actor.gridX, dy = y - actor.gridY;
    if (Math.max(Math.abs(dx), Math.abs(dy)) > 1) return;
    if (!dx && !dy && (destination || surfaceId !== actor.surfaceId)) return;
    const direction = dx || dy ? { x: dx, y: dy } : getGridFacingVector(actor);
    choices.push({ x, y, surfaceId, guard: { direction, reduce } });
  };
  if (engine.verticalTerrain) {
    // A bridge and the floor beneath it represent the same heading. Show
    // exactly one arrow per direction on the layer nearest to the defender.
    for (let y = actor.gridY - 1; y <= actor.gridY + 1; y++) {
      for (let x = actor.gridX - 1; x <= actor.gridX + 1; x++) {
        const stack = getSurfacesAt(engine.terrain, x, y);
        if (!stack.length) continue;
        const nearest = stack.reduce((a, b) => Math.abs(a.z - actor.gridZ) <= Math.abs(b.z - actor.gridZ) ? a : b);
        add(x, y, nearest.id);
      }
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
