import { drawCityMarker } from './tacticsCityPresentation.js';
import { isMelodyWave17 } from './combat/sourceMechanicsWave17.js';
import { isMediGunProfileWave17, startMediGunBeamWave17 } from './combat/sourceMechanicsWave17.js';
import { isJadeInformationProfileWave17, revealPhotographicEvidenceWave17 } from './combat/sourceMechanicsWave17.js';
import { consumeOkarunAllOutWave17 } from './combat/sourceMechanicsWave17.js';
import { isSourceBubbleCaptureProfileWave17, isSourceBubbleCaptureTargetEligibleWave17 } from './combat/sourceBubbleCaptureWave17.js';
import { armBubbleCaptureWave17, sourceCellWave17 } from './combat/sourceMechanicsWave17.js';
import { getTerrainSurface, getSurfacesAt, terrainSurfaceRef, reachableTerrainSurfaces, findTerrainPath, canOccupyTerrainSurface, getTerrainNeighbors, getTerrainHeightAt, terrainLineOfSight, terrainHeightAdvantage, terrainCoverReduction } from './tacticsTerrain.js';
import { getSurfacePolygon, hitTestTacticsSurface, drawTacticsTerrain } from './tacticsTerrainRenderer.js';
import { faceGridUnitToward } from './tacticalFacing.js';
import { resolveCombatAbility, resolveCombatHeroSpriteActor } from './combatIdentity.js';
import { isMaskedFeralSourceLoadoutProfile } from './combat/sourceLoadoutFeralMasked20261113.js';
import { getCharacterAnimationFrame } from './combat/characterAnimationCatalog.js';
import { getHeroSpriteSheetSrc, getSpriteSheetLayout, getSpriteFrameForLayout } from './spriteAssets.js';
import { drawTacticsScenery, getTacticsSceneryBounds } from './tacticsEnvironmentRenderer.js';
import { drawRecoveryMarker } from './tacticsOriginalPresentation.js';
import { isTacticsPhaselockProfile, getTacticsSourceProfileWave16 } from './tacticsControl.js';
import { isValHealingBurstProfile } from './combat/combatHealingBurstWave15.js';
import { applyCombatHealing } from './combatHealing.js';
import { getBespinVaderTacticsAbility } from './starWarsBespinVader.js';
import { resolveCanonHeroAttackEffect } from './canonHeroAttackEffects.js';

import { applyTacticsSupport } from './tacticsSupport.js';
import { getTacticsForecast, arrivalGuardOptions, arrivalAimOptions } from './tacticsForecast.js';
import { captureTacticsAttackCommitment } from './tacticsAttackCommitment.js';
import { drawTacticsGuard, getTacticsGuardOptions, getTacticsGuardStops, applyTacticsGuardStop, tryTacticsTankGuard } from './tacticsGuard.js';

const rays = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
const living = unit => (unit?.currentHp ?? unit?.hp ?? 0) > 0;
const cell = surface => ({ ...terrainSurfaceRef(surface), gridX: surface.x, gridY: surface.y });

// The vertical board is a capability of the real combat engine. All logical
// operations address surfaces; camera cuts are purely a viewing preference.
export class TacticsVerticalRuntime {
  constructor(engine) {
    this.engine = engine;
    this.terrain = engine.terrain;
    this.visibleLevel = null;
    this.selectedSurfaceId = null;
    this.clearArrivalOrder();
    this.lastMove = null;
    this.revision = 0;
    this.threatSources = {};
    this.threatCache = {};
  }

  surface(ref) { return getTerrainSurface(this.terrain, ref); }
  ability(unit, action) {
    const slot = action === 'enemy' ? 'simple' : action;
    return getBespinVaderTacticsAbility(unit, slot) || resolveCombatAbility(unit, slot);
  }
  definition(unit, action) {
    const source = getTacticsSourceProfileWave16(unit, action);
    if (source) return source.sourceAbility;
    return this.ability(unit, action)?.sourceAbility || unit?.[action === 'enemy' ? 'simple' : action] || null;
  }
  attackProfile(unit, action) {
    const source = getTacticsSourceProfileWave16(unit, action);
    if (source) {
      const raw = source.sourceAbility || {};
      return { ...source, ...Object.assign({}, unit?.tacticsAttacks?.[action], raw.tactics, raw.attackProfile, raw.tacticsProfile) };
    }
    const profile = this.ability(unit, action);
    const raw = this.definition(unit, action) || {};
    const explicit = Object.assign({}, unit?.tacticsAttacks?.[action], raw.tactics, raw.attackProfile, raw.tacticsProfile);
    const fallback = action === 'defense' && raw.reduce != null && !raw.dmg ? 'guard' : 'damage';
    const effect = explicit.effect || profile?.effect || raw.targeting?.effect || fallback;
    const delivery = explicit.delivery || profile?.delivery || raw.targeting?.delivery || 'melee';
    const shape = explicit.shape || (delivery === 'radial' ? 'radial' : profile?.shape || raw.targeting?.shape || 'single');
    const pixelRange = profile?.range || raw.targeting?.range || raw.range;
    const convertedRange = delivery === 'melee' ? Math.max(1, Math.min(3, Math.ceil((pixelRange || 85) / 100)))
      : Math.max(1, Math.min(8, Math.ceil((pixelRange || 480) / 140)));
    const declaredSide = explicit.targetSide || raw.targeting?.targetSide || raw.targetSide;
    const targetSide = action === 'defense' && effect === 'guard' && !declaredSide ? 'self'
      : declaredSide || profile?.targetSide || (effect === 'damage' ? 'enemy' : 'ally');
    const range = targetSide === 'self' ? 0
      : explicit.range ?? raw.tacticsRange ?? profile?.tacticsRange ?? convertedRange;
    return {
      ...profile, ...explicit, effect, delivery, shape, actionType: action, range,
      effectDuration: profile?.effectDuration ?? raw.targeting?.duration ?? raw.dur ?? 2,
      healRatio: profile?.healRatio ?? raw.targeting?.healRatio ?? 0,
      guardReduce: profile?.guardReduce ?? raw.targeting?.reduce ?? raw.reduce ?? 0.4,
      buffMultiplier: profile?.buffMultiplier ?? raw.targeting?.buffMultiplier ?? 1.12,
      reviveRatio: profile?.reviveRatio ?? raw.targeting?.reviveRatio ?? 0.3,
      cleanses: profile?.cleanses ?? raw.targeting?.cleanses ?? false,
      excludeSelf: profile?.excludeSelf ?? raw.targeting?.excludeSelf ?? false,
      minRange: explicit.minRange ?? (effect === 'damage' && delivery !== 'radial' ? 1 : 0),
      areaRadius: explicit.areaRadius ?? explicit.radius ?? (delivery === 'radial'
        ? Math.min(range, Math.max(1, Math.ceil((profile?.areaRadius || raw.targeting?.areaRadius || pixelRange || 140) / 140)))
        : ['area', 'radial'].includes(shape) ? 1 : 0),
      axes: Math.min(8, Math.max(1, explicit.axes || 3)), directions: explicit.directions === 4 ? 4 : 8,
      pierceUnits: !!explicit.pierceUnits, pierceObstacles: !!explicit.pierceObstacles,
      blocksOnUnits: explicit.blocksOnUnits ?? (delivery === 'melee' && effect === 'damage'),
      requiresLineOfSight: explicit.requiresLineOfSight ?? true,
      maxTargets: explicit.maxTargets ?? (shape === 'single' ? 1 : profile?.maxTargets || 8),
      targetSide,
      multiplier: profile?.multiplier ?? raw.dmg ?? 1
    };
  }
  baseDamage(unit, action) {
    const profile = this.attackProfile(unit, action);
    if (profile.effect !== 'damage') return 0;
    const buff = unit.tacticsBuffTicks > 0 ? unit.tacticsBuffMultiplier || 1 : 1;
    return (unit.stats?.atk ?? unit.atk ?? 0) * profile.multiplier * buff;
  }
  drawActor(unit) {
    if (unit.sourceTacticsActionWave16) return this.engine.sourceTacticsWave16.drawActor(unit);
    if (unit.state !== 'special' || !(unit.stateTimer > 0)) return unit;
    const duration = unit.tacticsPresentationTicks || 35;
    const profile = this.ability(unit, 'special');
    const actor = { ...unit, presentationPhase: 'super',
      presentationProgress: Math.max(0, Math.min(1, 1 - unit.stateTimer / duration)),
      presentationImpactProgress: profile?.duration ? profile.hitAt / profile.duration : 0.4 };
    if (!getCharacterAnimationFrame(actor) && resolveCombatHeroSpriteActor(actor)) {
      const layout = getSpriteSheetLayout(getHeroSpriteSheetSrc(actor, 'tactics'));
      actor.presentationFrame = getSpriteFrameForLayout(unit.state, duration - unit.stateTimer, layout);
    }
    return actor;
  }
  project = (x, y, z = 0) => {
    const e = this.engine;
    const point = e.getPerspectivePoint(x, y);
    return { x: point.x, y: point.y - z * e.baseCellH * 0.74 * e.cameraZoom };
  };
  isVisible(id) {
    const surface = this.surface(id);
    return !!surface && (this.visibleLevel === null || surface.minZ <= this.visibleLevel + 0.001);
  }
  bindActor(actor, spawn = null) {
    if (!actor) return;
    let surface = this.surface(actor.surfaceId || spawn?.surfaceId || { x: actor.gridX, y: actor.gridY, z: spawn?.z });
    // Migration of old XY-only entities is explicitly to the lowest walkable
    // floor. Runtime clicks never use this import-only fallback.
    if (!surface) surface = getSurfacesAt(this.terrain, actor.gridX, actor.gridY).find(entry => entry.walkable);
    if (!surface) throw new Error('No Tactics support surface for ' + (actor.id || actor.name));
    actor.surfaceId = surface.id;
    actor.gridZ = surface.z;
    actor.gridX = surface.x;
    actor.gridY = surface.y;
  }
  bindActors() {
    const e = this.engine;
    e.heroes.forEach((unit, index) => this.bindActor(unit, e.battlefield.heroSpawns?.[index]));
    e.enemies.forEach(unit => this.bindActor(unit));
    e.obstacles.forEach(unit => this.bindActor(unit));
    this.bindActor(e.escortUnit, e.battlefield.escortSpawn);
    e.protectedArtifacts.forEach(artifact => this.bindActor(artifact));
    // The character keeps its real footprint and body height. A custom boss
    // cannot inherit a narrow bridge spawn intended for a small infantry unit.
    for (const unit of [...e.heroes, ...e.enemies, ...(e.escortUnit ? [e.escortUnit] : [])]) {
      const options = this.pathOptions(unit);
      if (canOccupyTerrainSurface(this.terrain, unit.surfaceId, options)) continue;
      const origin = this.surface(unit);
      const candidates = [...this.terrain.surfaces].sort((a, b) =>
        (Math.abs(a.x - origin.x) + Math.abs(a.y - origin.y) + Math.abs(a.z - origin.z) * 2)
        - (Math.abs(b.x - origin.x) + Math.abs(b.y - origin.y) + Math.abs(b.z - origin.z) * 2)
        || a.id.localeCompare(b.id));
      const available = candidates.find(surface => canOccupyTerrainSurface(this.terrain, surface.id, options));
      if (!available) throw new Error('No free Tactics footprint for ' + (unit.name || unit.id));
      // This initial placement updates only the address, never the character
      // or its shape.
      Object.assign(unit, { surfaceId: available.id, gridX: available.x, gridY: available.y, gridZ: available.z });
    }
    this.selectedSurfaceId = e.heroes[0]?.surfaceId || this.terrain.surfaces[0]?.id || null;
  }
  position(x, y, surfaceId, centered = true) {
    const support = this.surface(surfaceId || { x, y });
    const worldX = x + (centered ? 0.5 : 0);
    const worldY = y + (centered ? 0.5 : 0);
    return this.project(worldX, worldY, support ? getTerrainHeightAt(support, worldX, worldY) : 0);
  }
  polygon(x, y, inset = 0, surfaceId = null) {
    const support = this.surface(surfaceId || { x, y });
    return support ? getSurfacePolygon(support, this.project, inset) : [];
  }
  pick(x, y) {
    const surface = hitTestTacticsSurface(this.terrain, x, y, { project: this.project, cutLevel: this.visibleLevel });
    if (!surface) return { x: -1, y: -1, col: -1, row: -1, surfaceId: null };
    return { x: surface.x, y: surface.y, col: surface.x, row: surface.y, z: surface.z, surfaceId: surface.id };
  }
  select(id) {
    const surface = this.surface(id);
    if (!surface || !this.isVisible(id)) return false;
    if (surface.id !== this.selectedSurfaceId) this.clearArrivalOrder();
    this.selectedSurfaceId = surface.id;
    this.revision++;
    return true;
  }
  clearArrivalOrder() {
    this.arrivalGuardId = null;
    this.arrivalAim = null;
  }
  matchesArrivalAim(option) {
    const aim = this.arrivalAim;
    return aim?.id === option.id && aim.target.surfaceId === option.surfaceId
      && aim.commitment.canResolve() && aim.commitment.accepts(aim.target);
  }
  selectArrivalOrder(id, destination, turn) {
    const e = this.engine;
    if (!e.canCommandActiveUnit() || e.actionPhase !== 'move' || e.turnSerial !== turn
      || this.selectedSurfaceId !== destination || !e.movementRange.some(move => move.surfaceId === destination)) return false;
    const arrival = this.surface(destination);
    if (id?.startsWith('aim:')) {
      const option = arrivalAimOptions(this, arrival).find(entry => entry.id === id);
      if (!option) return false;
      const { surfaceId, slot } = option;
      const target = this.entries().find(entry => entry.unit.surfaceId === surfaceId)?.unit;
      if (!target) return false;
      this.arrivalGuardId = null;
      this.arrivalAim = { id, slot, target, surfaceId,
        commitment: captureTacticsAttackCommitment(e, e.activeUnit, slot, [{ unit: target }], e.activeUnitType) };
    } else {
      if (id && !arrivalGuardOptions(this, arrival).some(option => option.surfaceId === id)) return false;
      this.arrivalAim = null;
      this.arrivalGuardId = id || null;
    }
    this.revision++;
    return true;
  }
  setLevel(level) {
    if (level !== null && !this.levels().includes(Number(level))) return false;
    this.visibleLevel = level === null ? null : Number(level);
    const planned = this.arrivalGuardId || this.arrivalAim?.surfaceId;
    if (planned && (!this.isVisible(planned) || !this.isVisible(this.selectedSurfaceId))) this.clearArrivalOrder();
    if (!this.isVisible(this.selectedSurfaceId)) {
      const old = this.surface(this.selectedSurfaceId);
      const next = old && getSurfacesAt(this.terrain, old.x, old.y).filter(surface => this.isVisible(surface.id)).at(-1);
      this.selectedSurfaceId = next?.id || this.terrain.surfaces.find(surface => this.isVisible(surface.id))?.id || null;
    }
    this.revision++;
    return true;
  }
  levels() { return [...new Set(this.terrain.surfaces.map(surface => surface.z))].sort((a, b) => a - b); }
  cycleLevel(direction = 1) {
    const levels = [null, ...this.levels()];
    const index = levels.indexOf(this.visibleLevel);
    return this.setLevel(levels[(index + Math.sign(direction) + levels.length) % levels.length]);
  }
  cycleSurface(direction = 1) {
    const selected = this.surface(this.selectedSurfaceId);
    if (!selected) return false;
    const stack = getSurfacesAt(this.terrain, selected.x, selected.y).filter(surface => this.isVisible(surface.id));
    const index = stack.findIndex(surface => surface.id === selected.id);
    return this.select(stack[(index + Math.sign(direction) + stack.length) % stack.length]?.id);
  }
  viewState() {
    const e = this.engine, selected = this.surface(this.selectedSurfaceId);
    const move = e.movementRange?.find(entry => entry.surfaceId === selected?.id);
    const attack = e.attackRange?.find(entry => entry.surfaceId === selected?.id);
    const occupied = selected && this.occupied(selected.x, selected.y, e.activeUnit, selected.id);
    const human = e.activeUnitType === 'hero' || (e.opponentControl === 'p2' && e.activeUnitType === 'enemy');
    const reachable = human && (e.actionPhase === 'move' ? !!move : e.actionPhase === 'action' ? !!attack : false);
    let reason = '';
    if (e.gameOver || e.disposed) reason = 'Combat terminé';
    else if (!human) reason = 'Tour de l’adversaire';
    else if (e.paused) reason = 'Combat en pause';
    else if (e.actionPhase === 'moving') reason = 'Déplacement en cours';
    else if ((!selected?.walkable && !attack?.guard) || (e.actionPhase === 'move' && this.pathOptions(e.activeUnit).isBlocked?.(selected))) reason = 'Surface impraticable';
    else if (e.actionPhase === 'move' && occupied) reason = 'Surface occupée';
    else if (!reachable) reason = e.actionPhase === 'move' ? 'Hors budget ou aucun passage praticable' : 'Hors portée ou ligne de vue obstruée';
    const forecast = getTacticsForecast(this, selected, move, attack);
    // The HUD takes snapshots on selection changes and at its normal cadence.
    // Reuse that footprint during animation instead of resolving targets per frame.
    this.overlay = { revision: this.revision, turn: e.turnSerial, phase: e.actionPhase, action: e.selectedAction, forecast };
    return {
      guardChoices: e.actionPhase === 'action' && e.attackRange?.[0]?.guard
        ? e.attackRange.filter(option => this.isVisible(option.surfaceId)).map(option => ({
          id: option.surfaceId, direction: option.guard.direction, stay: option.surfaceId === e.activeUnit.surfaceId
        })) : [],
      forecast, turnSerial: e.turnSerial, vertical: true, levels: this.levels(), visibleLevel: this.visibleLevel,
      battlefieldInfo: {
        id: e.battlefield.id, label: e.battlefield.label,
        ...(e.battlefield.citySector ? { citySector: e.battlefield.citySector, hazardsDisabled: e.hazardsDisabled } : {}),
        universe: e.battlefield.source?.universe || e.stage.universe,
        work: e.battlefield.source?.work || '', location: e.battlefield.source?.location || '',
        objectiveText: { fr: e.getObjectiveText('fr'), en: e.getObjectiveText('en') }
      },
      selectedSurfaceId: this.selectedSurfaceId, revision: this.revision,
      selectedSurface: selected ? { ...cell(selected), id: selected.id, materialId: selected.materialId,
        ...(selected.materialLabel ? { materialLabel: selected.materialLabel } : {}),
        type: selected.type, moveCost: e.actionPhase === 'move' ? move?.cost : undefined, reachable, reason,
        path: move?.path || [], transitions: move?.transitions || [] } : null,
      stackedSurfaces: selected ? getSurfacesAt(this.terrain, selected.x, selected.y).filter(s => this.isVisible(s.id)).map(s => ({
        id: s.id, surfaceId: s.id, x: s.x, y: s.y, z: s.z, materialId: s.materialId, type: s.type,
        ...(s.materialLabel ? { materialLabel: s.materialLabel } : {})
      })) : []
    };
  }
  unitOccupies(unit, x, y, surfaceId) {
    if (!living(unit)) return false;
    const at = this.surface(unit), target = this.surface(surfaceId || { x, y });
    if (!at || !target || Math.abs(at.z - target.z) > 0.51) return false;
    const width = Math.max(1, Math.round(unit.tacticsFootprint?.width || 1));
    const height = Math.max(1, Math.round(unit.tacticsFootprint?.height || 1));
    const startX = Math.max(0, Math.min(this.terrain.cols - width, unit.gridX - Math.floor((width - 1) / 2)));
    const startY = Math.max(0, Math.min(this.terrain.rows - height, unit.gridY - Math.floor((height - 1) / 2)));
    return x >= startX && x < startX + width && y >= startY && y < startY + height;
  }
  entries(includeDead = false) {
    const e = this.engine;
    return [
      ...e.heroes.map(unit => ({ unit, type: 'hero' })),
      ...e.enemies.map(unit => ({ unit, type: 'enemy' })),
      ...(e.obstacles || []).map(unit => ({ unit, type: 'obstacle' })),
      ...(e.escortUnit ? [{ unit: e.escortUnit, type: 'escort' }] : []),
      ...e.protectedArtifacts.map(unit => ({ unit, type: 'artifact' }))
    ].filter(entry => living(entry.unit) || (includeDead && ['hero', 'enemy'].includes(entry.type)));
  }
  unitAt(x, y, surfaceId) {
    return this.entries().find(entry => this.unitOccupies(entry.unit, x, y, surfaceId)) || null;
  }
  occupied(x, y, ignoreUnit, surfaceId) {
    const surface = this.surface(surfaceId || { x, y });
    if (!surface?.walkable) return true;
    return this.entries().some(entry => entry.unit !== ignoreUnit && this.unitOccupies(entry.unit, x, y, surface.id));
  }
  moveCost(surface, unit) {
    const e = this.engine;
    if (Number.isInteger(surface.gateIndex) && e.sectorObjective && !e.sectorObjective.gateOpen(e, surface)) {
      return Math.max(2, surface.moveCost || 1);
    }
    if (surface.type === 'hazard' && (e.hazardsDisabled || e.enemies.includes(unit))) return 1;
    if (surface.type === 'portalSpawn' && e.enemies.includes(unit)) return 1;
    return surface.moveCost;
  }
  pathOptions(unit, destination = null) {
    const { battlefield, escortUnit } = this.engine;
    const escortLayer = battlefield.escort?.terrainLayer;
    return { unit,
      ...(escortLayer ? {
        isBlocked: surface => unit === escortUnit ? surface.layerId !== escortLayer : surface.layerId === escortLayer
      } : {}),
      isOccupied: surface => surface.id !== destination && this.occupied(surface.x, surface.y, unit, surface.id),
      getMoveCost: surface => this.moveCost(surface, unit) };
  }
  reachable(unit, range) {
    // Long-range objective planning spans several turns. Only the current
    // turn's movement may be interrupted by a guard.
    const stopsMovement = Number.isFinite(range) && getTacticsGuardStops(this.engine, unit);
    const options = this.pathOptions(unit);
    if (stopsMovement) options.stopsMovement = stopsMovement;
    const entries = reachableTerrainSurfaces(this.terrain, unit, range, options);
    return stopsMovement ? entries.map(entry =>
      applyTacticsGuardStop(entry, stopsMovement(entry), range)) : entries;
  }
  move(unit, destination, onComplete = null, plannedRoute = null) {
    if (this.engine.isTacticsControlled(unit)) return false;
    const start = this.surface(unit), target = this.surface(destination);
    if (!start || !target) return false;
    // Keep the validated path, including any detour around a guarded cell.
    const route = plannedRoute || findTerrainPath(this.terrain, start.id, target.id, this.pathOptions(unit));
    if (!route) return false;
    faceGridUnitToward(unit, target);
    unit.sourceLuteCellWave17=sourceCellWave17(unit,{grid:true});
    unit.gridX = target.x; unit.gridY = target.y; unit.gridZ = target.z; unit.surfaceId = target.id;
    this.lastMove = { unitId: unit.runtimeId || unit.id, path: route.path, transitions: route.transitions, cost: route.cost };
    const points = route.path.map(id => this.surface(id));
    if (points.length <= 1) { onComplete?.(); return true; }
    unit.terrainRenderPosition = { x: start.x, y: start.y, z: getTerrainHeightAt(start), surfaceId: start.id };
    Object.assign(unit, this.project(start.x + 0.5, start.y + 0.5, getTerrainHeightAt(start)));
    unit.terrainMotion = { points, transitions: route.transitions, segment: 0, elapsed: 0, onComplete };
    unit.state = 'run'; unit.stateTimer = 0;
    return true;
  }
  updateMotions() {
    const e = this.engine;
    for (const unit of [...e.heroes, ...e.enemies, ...(e.escortUnit ? [e.escortUnit] : [])]) {
      if (unit.tacticsGuardTicks > 0) unit.tacticsGuardTicks--;
      if (unit.tacticsBuffTicks > 0) unit.tacticsBuffTicks--;
      const motion = unit.terrainMotion;
      if (!motion) continue;
      if (e.disposed || !living(unit)) {
        const support = this.surface(unit.terrainRenderPosition?.surfaceId);
        if (support) Object.assign(unit, { surfaceId: support.id, gridX: support.x, gridY: support.y, gridZ: support.z });
        delete unit.terrainMotion; delete unit.terrainRenderPosition;
        if (!living(unit)) { unit.state = 'dead'; unit.stateTimer = 999; }
        if (!e.disposed && !e.gameOver && unit === e.activeUnit) e.endActiveTurn();
        continue;
      }
      const from = motion.points[motion.segment], to = motion.points[motion.segment + 1];
      const teleport = motion.transitions?.[motion.segment]?.kind === 'teleport';
      const duration = teleport ? 8 : 10 + Math.ceil(Math.abs(from.z - to.z) * 5);
      const t = Math.min(1, ++motion.elapsed / duration);
      // Angle passages keep the actor on the entrance until the exit appears.
      // Intermediate coordinates would paint a walk through floors and walls.
      const progress = teleport && t < 1 ? 0 : t;
      const x = from.x + (to.x - from.x) * progress + 0.5, y = from.y + (to.y - from.y) * progress + 0.5;
      const support = progress < 0.5 ? from : to;
      const z = getTerrainHeightAt(support, x, y);
      unit.terrainRenderPosition = { x: x - 0.5, y: y - 0.5, z, surfaceId: support.id };
      Object.assign(unit, this.project(x, y, z));
      if (t < 1) continue;
      if (!teleport) e.applySourceGoldenLuteStepWave17(unit,{x:from.x,y:from.y,z:from.z},{x:to.x,y:to.y,z:to.z});
      motion.segment++; motion.elapsed = 0;
      if (motion.segment < motion.points.length - 1) continue;
      delete unit.terrainMotion;
      delete unit.terrainRenderPosition;
      Object.assign(unit, this.position(unit.gridX, unit.gridY, unit.surfaceId, true, true));
      unit.state = 'idle';
      motion.onComplete?.();
    }
  }
  attackDistance(from, to, profile) {
    const a = this.surface(from), b = this.surface(to);
    if (!a || !b) return Infinity;
    const dz = Math.abs(a.z - b.z);
    if (dz > (profile.maxVerticalRange ?? (profile.delivery === 'melee' ? 0.75 : Infinity))) return Infinity;
    const dx = Math.abs(a.x - b.x), dy = Math.abs(a.y - b.y);
    if (profile.delivery === 'radial' || isValHealingBurstProfile(profile)) return Math.hypot(dx, dy, dz);
    const planar = ['line', 'directional', 'cone', 'multiAxis'].includes(profile.shape) ? Math.max(dx, dy) : dx + dy;
    return Math.hypot(planar, dz);
  }
  lineOfSight(from, to, action = 'simple') {
    const e = this.engine;
    const profile = typeof action === 'object' ? action : e.getAttackProfile(from, action);
    return terrainLineOfSight(this.terrain, from, to, {
      eyeHeight: profile.eyeHeight ?? 1.1, targetHeight: profile.targetHeight ?? 0.9,
      obstacles: e.obstacles, units: [...e.heroes, ...e.enemies, ...(e.escortUnit ? [e.escortUnit] : [])],
      blocksOnUnits: profile.blocksOnUnits, pierceUnits: profile.pierceUnits,
      pierceObstacles: profile.pierceObstacles,
      pierceTerrain: profile.pierceTerrain === true
    });
  }
  attackRange() {
    const e = this.engine, unit = e.activeUnit;
    e.attackRange = [];
    if (!e.selectedAction || !unit) return;
    const profile = e.getAttackProfile(unit, e.selectedAction);
    if (e.selectedAction === 'defense' && profile.effect === 'guard' && profile.targetSide === 'self') {
      const surface = this.surface(unit);
      if (surface) e.attackRange = [cell(surface)];
      return;
    }
    e.attackRange = this.terrain.surfaces.filter(surface => {
      if (!e.canAttackCell(unit, cell(surface), profile)) return false;
      if (profile.effect === 'damage') return true;
      if (isSourceBubbleCaptureProfileWave17(profile) || isTacticsPhaselockProfile(profile)) {
        const entry = this.unitAt(surface.x, surface.y, surface.id);
        return entry?.type === (e.activeUnitType === 'enemy' ? 'hero' : 'enemy') && e.isTacticsControlTargetEligible(entry.unit);
      }
      return this.supportEntries(unit, profile, e.activeUnitType).some(entry => entry.unit.surfaceId === surface.id);
    })
      .map(surface => ({ ...cell(surface), profile }));
  }
  supportEntries(attacker, profile, side) {
    const types = side === 'enemy' ? ['enemy'] : ['hero', 'escort'];
    return this.entries(profile.effect === 'revive').filter(entry => types.includes(entry.type)
      && (profile.effect === 'revive' ? !living(entry.unit) : living(entry.unit))
      && (profile.effect !== 'revive' || canOccupyTerrainSurface(this.terrain, entry.unit, this.pathOptions(entry.unit)))
      && (profile.targetSide !== 'self' || entry.unit === attacker)
      && (!profile.excludeSelf || entry.unit !== attacker));
  }
  impactCells(attacker, target, actionType) {
    const e = this.engine, profile = e.getAttackProfile(attacker, actionType);
    const origin = this.surface(attacker), anchor = this.surface(target);
    if (!origin || !anchor) return [];
    const clearFrom = (from, to) => terrainLineOfSight(this.terrain, from, to, {
      obstacles: e.obstacles, eyeHeight: 0.7, targetHeight: 0.7, pierceTerrain: profile.pierceTerrain === true
    });
    if (profile.shape === 'single') return [cell(anchor)];
    if (['multi', 'group'].includes(profile.shape)) {
      return this.terrain.surfaces.filter(surface => e.canAttackCell(attacker, cell(surface), profile)).map(cell);
    }
    if (['area', 'radial'].includes(profile.shape)) {
      const center = profile.shape === 'radial' ? origin : anchor;
      return this.terrain.surfaces.filter(surface => {
        const offsets = [surface.x - center.x, surface.y - center.y, surface.z - center.z];
        const distance = profile.delivery === 'radial' ? Math.hypot(...offsets) : Math.max(...offsets.map(Math.abs));
        const radius = profile.delivery === 'radial' ? Math.min(profile.areaRadius, profile.range) : profile.areaRadius;
        return distance <= radius && (profile.shape !== 'radial' || surface.id !== origin.id)
          && clearFrom(center.id, surface.id);
      }).map(cell);
    }
    const aim = Math.round(Math.atan2(anchor.y - origin.y, anchor.x - origin.x) / (Math.PI / 4) + 8) % 8;
    const offsets = [0], count = ['cone', 'multiAxis'].includes(profile.shape) ? profile.axes : 1;
    for (let i = 1; offsets.length < count; i++) {
      offsets.push(-i);
      if (offsets.length < count) offsets.push(i);
    }
    const result = new Map();
    for (const offset of offsets) {
      const [dx, dy] = rays[(aim + offset + 8) % 8];
      const planarAim = Math.max(1, Math.abs(anchor.x - origin.x), Math.abs(anchor.y - origin.y));
      for (let n = 1; n <= profile.range; n++) {
        const x = origin.x + dx * n, y = origin.y + dy * n;
        const expectedZ = origin.z + (anchor.z - origin.z) * n / planarAim;
        const surface = getSurfacesAt(this.terrain, x, y).find(s => Math.abs(s.z - expectedZ) <= 0.5);
        if (!surface || !this.lineOfSight(attacker, cell(surface), profile)) continue;
        const distance = this.attackDistance(attacker, cell(surface), profile);
        if (distance < profile.minRange || distance > profile.range) continue;
        result.set(surface.id, cell(surface));
        const occupant = this.unitAt(x, y, surface.id);
        if (occupant && occupant.unit !== attacker._tacticsSourceUnit && profile.blocksOnUnits && !profile.pierceUnits) break;
      }
    }
    return [...result.values()];
  }
  resolution(attacker, target, actionType, attackerType) {
    const e = this.engine, profile = e.getAttackProfile(attacker, actionType);
    if (isSourceBubbleCaptureProfileWave17(profile) || isTacticsPhaselockProfile(profile)) {
      const validTypes = attackerType === 'enemy' ? ['hero'] : ['enemy'];
      const found = this.unitAt(target.gridX ?? target.x, target.gridY ?? target.y, target.surfaceId);
      const candidates = found && validTypes.includes(found.type) && (isSourceBubbleCaptureProfileWave17(profile)?isSourceBubbleCaptureTargetEligibleWave17(profile,found.unit):e.isTacticsControlTargetEligible(found.unit))
        && e.canAttackCell(attacker, found.unit, profile) ? [{ ...found, cell: cell(this.surface(found.unit)), order: 0 }] : [];
      return { profile, validTypes, impactCells: candidates.map(entry => entry.cell), clickedUnit: candidates[0]?.unit || null, candidates };
    }
    if (profile.effect !== 'damage'&&!isJadeInformationProfileWave17(profile)) {
      const eligible = this.supportEntries(attacker, profile, attackerType)
        .filter(entry => e.canAttackCell(attacker, entry.unit, profile));
      const chosen = profile.shape === 'group' ? eligible
        : eligible.filter(entry => entry.unit.surfaceId === target.surfaceId);
      const candidates = chosen.map((entry, order) => ({ ...entry, cell: cell(this.surface(entry.unit)), order }));
      return { profile, validTypes: attackerType === 'enemy' ? ['enemy'] : ['hero', 'escort'],
        impactCells: candidates.map(entry => entry.cell),
        clickedUnit: candidates.find(entry => entry.unit.surfaceId === target.surfaceId)?.unit || null, candidates };
    }
    const validTypes = e.getValidAttackTargetTypes(attackerType);
    const impactCells = this.impactCells(attacker, target, actionType);
    const clickedEntry = this.unitAt(target.gridX ?? target.x, target.gridY ?? target.y, target.surfaceId);
    const clickedUnit = clickedEntry && validTypes.includes(clickedEntry.type) ? clickedEntry.unit : null;
    const seen = new Set(), candidates = [];
    impactCells.forEach((entry, order) => {
      const found = this.unitAt(entry.x, entry.y, entry.surfaceId);
      if (!found || !validTypes.includes(found.type) || seen.has(found.unit)) return;
      seen.add(found.unit);
      candidates.push({ ...found, cell: entry, order });
    });
    return { profile, validTypes, impactCells, clickedUnit,
      candidates: e.orderAttackTargetCandidates(attacker, target, profile, candidates, clickedUnit) };
  }
  anchorFor(attacker, target, action = 'simple', side = 'hero') {
    const e = this.engine, support = this.surface(target);
    if (!support) return null;
    const profile = e.getAttackProfile(attacker, action);
    const candidates = [...this.terrain.surfaces].sort((a, b) => Math.hypot(a.x - support.x, a.y - support.y, a.z - support.z)
      - Math.hypot(b.x - support.x, b.y - support.y, b.z - support.z));
    return candidates.map(cell).find(anchor => e.canAttackCell(attacker, anchor, profile)
      && e.getAttackTargets(attacker, anchor, action, side).some(entry => entry.unit === target)) || null;
  }
  applyAttack(attacker, target, action, damage, status, side, commitment = null) {
    const e = this.engine, profile = e.getAttackProfile(attacker, action);
    const targets = e.getAttackTargets(attacker, target, action, side).filter(entry => !commitment || commitment.accepts(entry.unit));
    const gyroTargets=e.beginSourceGyrodiskActionWave17(attacker,target,action,profile,side);if(gyroTargets)return gyroTargets;
    if (!e.canAttackCell(attacker, target, profile)) return [];
    if(isMelodyWave17(attacker)&&profile.sourceGoldenLuteWave17===true){return e.beginSourceGoldenLuteMoveWave17(attacker,target)?targets:[];}
    if(!consumeOkarunAllOutWave17(attacker,profile))return [];
    const attack = this.definition(attacker, action);
    const canonEffect = profile.effect === 'damage' && resolveCanonHeroAttackEffect(attacker, attack);
    if (canonEffect?.confirmedImpact && targets.length) e.playSfx(canonEffect.sfx);
    const applied = [];
    for (const entry of targets) {
      const { unit } = entry;
      if (profile.effect === 'revive' && (!canOccupyTerrainSurface(this.terrain, unit, this.pathOptions(unit)) || living(unit))) continue;
      applied.push({ unit, type: targets.find(entry => entry.unit === unit)?.type, cell: cell(this.surface(unit)) });
      if(isSourceBubbleCaptureProfileWave17(profile)){armBubbleCaptureWave17(attacker,unit,profile,{hostile:true});continue;}
      if(isJadeInformationProfileWave17(profile)){revealPhotographicEvidenceWave17(attacker,unit,profile,{hostile:e.heroes.includes(attacker)!==e.heroes.includes(unit)});continue;}
      if(isMediGunProfileWave17(profile)){startMediGunBeamWave17(attacker,unit,{allied:e.heroes.includes(attacker)===e.heroes.includes(unit),range:220});continue;}
      if (profile.effect === 'damage') {
        const dealt = e.applyDamage(attacker, unit, damage, status || profile.statusEffect, { actionType: action });
        if (canonEffect?.confirmedImpact && dealt > 0) e.emitTacticsCanonAttackEffect(attacker, unit, attack);
        continue;
      }
      if (entry.profile && !entry.profile.protection) {
        if (profile.effect === 'revive') e.invalidateActorActions(unit);
        const { amount, cleansed } = applyTacticsSupport(attacker, entry);
        const label = amount > 0 ? '+' + Math.round(amount) + ' HP' : cleansed ? 'CLEANSE' : profile.effect.toUpperCase();
        e.particles.add(unit.x, unit.y - 25, 0, -1, '#83e6cc', 10, 36, 'text', label);
        continue;
      }
      const ticks = Math.max(1, Math.round((profile.effectDuration || profile.duration || 2) * 60));
      let label = profile.effect === 'guard' ? 'GARDE' : 'SOUTIEN';
      if (profile.effect === 'heal') {
        const gained = applyCombatHealing(unit, unit.maxHp * (profile.healRatio || 0.15));
        label = gained > 0 ? `+${Math.round(gained)} HP` : null;
      }
      if (profile.effect === 'revive') { e.invalidateActorActions(unit); delete unit.tacticsControl; unit.currentHp = Math.max(1, Math.round(unit.maxHp * (profile.reviveRatio || 0.3))); unit.state = 'idle'; }
      if (profile.effect === 'guard') { unit.tacticsGuardTicks = ticks; unit.tacticsGuardReduce = profile.guardReduce ?? 0.3; }
      if (profile.effect === 'buff') { unit.tacticsBuffTicks = ticks; unit.tacticsBuffMultiplier = profile.buffMultiplier || 1.12; }
      if (profile.effect === 'cleanse' || profile.cleanses) {
        for (const key of Object.keys(unit.statusEffects || {})) unit.statusEffects[key] = 0;
      }
      if (label) e.particles.add(unit.x, unit.y - 25, 0, -1, '#83e6cc', 10, 36, 'text', label);
    }
    return applied;
  }
  threats(side = 'enemy') {
    const e = this.engine;
    const attackers = side === 'hero' ? e.heroes : e.enemies;
    const slot = side === 'hero' ? 'simple' : 'enemy';
    const profileSignature = attackers.map(unit => {
      const p = e.getAttackProfile(unit, slot);
      return [e.isTacticsControlled(unit), p.effect, p.delivery, p.shape, p.range, p.minRange, p.areaRadius, p.axes,
        p.directions, p.maxTargets, p.pierceUnits, p.pierceObstacles, p.pierceTerrain, p.blocksOnUnits].join(':');
    }).join('|');
    const signature = profileSignature + this.entries().map(entry => [entry.type, entry.unit.id, entry.unit.surfaceId,
      entry.unit.tacticsHeight, entry.unit.tacticsFootprint?.width, entry.unit.tacticsFootprint?.height,
      entry.unit.currentHp > 0 || entry.unit.hp > 0].join(':')).join('|');
    if (this.threatCache[side]?.signature === signature
      && attackers.every(unit => !living(unit) || this.threatSources[side].has(unit))) return this.threatCache[side].result;
    const result = new Map(), sources = new Map();
    for (const attacker of attackers.filter(living)) {
      const affected = new Map(), profile = e.getAttackProfile(attacker, slot);
      sources.set(attacker, affected);
      if (profile.effect !== 'damage' && !isJadeInformationProfileWave17(profile)) continue;
      for (const support of this.terrain.surfaces) {
        const anchor = cell(support);
        if (!e.canAttackCell(attacker, anchor, profile)) continue;
        for (const impacted of this.threatCells(attacker, anchor, slot, side)) affected.set(impacted.surfaceId, impacted);
      }
      for (const [id, impacted] of affected) result.set(id, { ...impacted, count: (result.get(id)?.count || 0) + 1 });
    }
    this.threatSources[side] = sources;
    if (side === 'enemy') e.enemyThreatCells = sources;
    this.threatCache[side] = { signature, result };
    return result;
  }
  threatCells(attacker, target, action, side) {
    const e = this.engine, context = this.resolution(attacker, target, action, side);
    if (!Number.isFinite(context.profile.maxTargets)) return context.impactCells;
    const selected = new Set(context.candidates.slice(0, context.profile.maxTargets).map(entry => entry.unit));
    return context.impactCells.filter((impact, order) => {
      const found = this.unitAt(impact.x, impact.y, impact.surfaceId);
      if (found) return context.validTypes.includes(found.type) && selected.has(found.unit);
      const probe = { unit: {}, type: side === 'enemy' ? 'hero' : 'enemy', cell: impact, order };
      const clicked = impact.surfaceId === target.surfaceId ? probe.unit : context.clickedUnit;
      const ordered = e.orderAttackTargetCandidates(attacker, target, context.profile, [...context.candidates, probe], clicked);
      return ordered.indexOf(probe) < context.profile.maxTargets;
    });
  }
  heightModifier(attacker, defender) {
    const result = terrainHeightAdvantage(this.terrain, attacker, defender);
    if (this.surface(attacker)?.type === 'hazard' && !this.engine.hazardsDisabled) {
      return { ...result, multiplier: result.multiplier - 0.12, labels: [...result.labels, 'RISK'] };
    }
    return result;
  }
  coverReduction(attacker, defender, action) {
    if (action === 'special') return 0.15;
    if (this.attackDistance(attacker, defender, { delivery: 'ranged' }) <= 1) return 0;
    return terrainCoverReduction(this.terrain, attacker, defender);
  }
  focusCells(side = 'hero') {
    const e = this.engine;
    if (e.isRecoveryReady()) {
      return e.recoveryDelivered ? [] : [cell(this.surface(e.battlefield.recovery.destination))];
    }
    if (e.sectorObjective?.manual) {
      // Guards intercept intruders. They cannot use locks, decrees or exits.
      return side === 'hero' ? e.sectorObjective.goals(e).map(cell) : [];
    }
    if (side === 'hero' && e.sectorObjective?.rule === 'airlock' && living(e.escortUnit)) {
      return getTerrainNeighbors(this.terrain, e.escortUnit, this.pathOptions(e.activeUnit))
        .map(edge => cell(this.surface(edge.surfaceId)));
    }
    if (['extract', 'escort'].includes(e.objective)) {
      if (side === 'enemy' && e.objective === 'escort' && living(e.escortUnit)) return [cell(this.surface(e.escortUnit))];
      return (e.battlefield.extractionZone || []).map(ref => this.surface(ref)).filter(Boolean).map(cell);
    }
    if (e.objective === 'protect') return e.protectedArtifacts.map(unit => cell(this.surface(unit)));
    if (['commander', 'overload', 'disable'].includes(e.objective)) {
      const list = e.objective === 'disable' ? e.obstacles.filter(unit => unit.type === 'objective') : e.enemies.filter(unit => unit.isBoss);
      return list.filter(living).map(unit => cell(this.surface(unit)));
    }
    const quorum = e.assemblyQuorum;
    if (quorum && side === 'hero' && quorum.signed.size < quorum.required) {
      return this.terrain.surfaces.filter(surface => surface.delegation && !quorum.signed.has(surface.delegation)).map(cell);
    }
    const type = { control: 'objective', portals: 'portalSpawn', artifact: 'artifact' }[e.objective];
    return this.terrain.surfaces.filter(surface => type ? surface.type === type
      : e.objective === 'survive' && ['heal', 'heavyCover', 'lightCover'].includes(surface.type))
      .filter(surface => !e.sealedPortalKeys.has(surface.id) && !e.collectedArtifactKeys.has(surface.id)).map(cell);
  }
  closestObjective(unit, side) {
    return this.focusCells(side).map(goal => {
      const route = findTerrainPath(this.terrain, unit, goal, this.pathOptions(unit, goal.surfaceId));
      return route ? { ...goal, dist: route.cost } : null;
    }).filter(Boolean).sort((a, b) => a.dist - b.dist)[0] || null;
  }
  openSpawn(spawns) {
    const candidates = [...this.terrain.surfaces.filter(surface => surface.type === 'portalSpawn' && !this.engine.sealedPortalKeys.has(surface.id)),
      ...spawns.map(spawn => this.surface(spawn)).filter(Boolean)];
    const available = candidates.find(surface => canOccupyTerrainSurface(this.terrain, surface.id, this.pathOptions({})));
    return available ? cell(available) : null;
  }
  hazardPulse() {
    const e = this.engine;
    if (e.hazardsDisabled) return;
    const hazards = this.terrain.surfaces.filter(surface => surface.type === 'hazard');
    for (const surface of hazards) {
      for (const unit of [...e.heroes, ...e.enemies].filter(living)) {
        const target = this.surface(unit);
        if (!target || Math.hypot(target.x - surface.x, target.y - surface.y, target.z - surface.z) > (e.missionProfile.hazardRadius || 0)) continue;
        if (!terrainLineOfSight(this.terrain, surface.id, target.id, { eyeHeight: 0.1, targetHeight: 0.1 })) continue;
        e.applySourceAmbientDamageWave16(unit, 8 + e.missionProfile.pressure * 2, { floor: unit.isBoss ? 1 : 0, kind: 'vertical-hazard-pulse' });
      }
    }
    if (hazards.length) e.hazardPulses++;
  }
  barrelExplosion(x, y, surfaceId) {
    const e = this.engine, origin = this.surface(surfaceId || { x, y });
    if (!origin) return;
    const point = this.position(x, y, origin.id);
    e.particles.add(point.x, point.y, 0, 0, '#ff4500', 80, 30, 'glitch');
    const attacker = { gridX: x, gridY: y, surfaceId: origin.id, stats: { atk: 1 } };
    for (const entry of this.entries()) {
      const target = this.surface(entry.unit);
      if (!target || (entry.type === 'obstacle' && target.id === origin.id)) continue;
      if (Math.hypot(target.x - x, target.y - y, target.z - origin.z) > 1.5) continue;
      if (!terrainLineOfSight(this.terrain, origin.id, target.id, { eyeHeight: 0.6, targetHeight: 0.6 })) continue;
      e.applyDamage(attacker, entry.unit, 100, null, { ignoreCover: true });
    }
  }
  itemDistance(origin, unit) {
    const a = this.surface(origin), b = this.surface(unit);
    if (!a || !b || !terrainLineOfSight(this.terrain, a.id, b.id, { eyeHeight: 0.8, targetHeight: 0.8 })) return Infinity;
    return Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z);
  }
  zoomAt(factor, x, y) {
    const e = this.engine;
    if (!Number.isFinite(factor) || factor <= 0) return e.getCameraState();
    const oldZoom = e.cameraZoom, next = Math.max(e.minCameraZoom, Math.min(e.maxCameraZoom, oldZoom * factor));
    if (next === oldZoom) return e.getCameraState();
    const relativeX = (x - e.gridStartX) / oldZoom, relativeY = (y - e.gridStartY) / oldZoom;
    e.cameraZoom = next; e.cellW = e.baseCellW * next; e.cellH = e.baseCellH * next;
    e.gridStartX = x - relativeX * next; e.gridStartY = y - relativeY * next;
    e.clampCamera(); e.syncActorsToCamera();
    return e.getCameraState();
  }
  handleClick(x, y, surfaceId) {
    const e = this.engine, surface = this.surface(surfaceId || { x, y });
    const human = e.activeUnitType === 'hero' || (e.activeUnitType === 'enemy' && e.opponentControl === 'p2');
    if (e.gameOver || e.disposed || e.paused || !human || !living(e.activeUnit)) return { handled: false, reason: 'inactive' };
    if (!surface || !this.isVisible(surface.id)) return { handled: false, reason: 'ambiguous-or-hidden-surface' };
    this.select(surface.id);
    const unit = e.activeUnit;
    if (e.actionPhase === 'move') {
      const entry = this.reachable(unit, Math.max(0, e.movementBudget - e.movementSpent)).find(candidate => candidate.surfaceId === surface.id);
      if (!entry) return { handled: false, reason: 'blocked' };
      const guardId = this.arrivalGuardId;
      const aim = this.arrivalAim;
      if (aim && !arrivalAimOptions(this, surface).some(option => this.matchesArrivalAim(option))) {
        this.clearArrivalOrder();
        return { handled: false, reason: 'aim-unavailable' };
      }
      if (guardId && !arrivalGuardOptions(this, surface).some(option => option.surfaceId === guardId)) {
        this.arrivalGuardId = null;
        return { handled: false, reason: 'guard-unavailable' };
      }
      this.clearArrivalOrder();
      const stationary = unit.surfaceId === surface.id;
      e.actionPhase = 'moving';
      e.movementSpent += entry.cost;
      const turn = e.turnSerial;
      const onComplete = () => {
        const stillMoving = () => !e.disposed && !e.gameOver && living(unit) && e.activeUnit === unit
          && e.turnSerial === turn && e.interruptedTurn !== turn && unit.surfaceId === surface.id && e.actionPhase === 'moving';
        if (!stillMoving()) return;
        e.applyStartTileEffect(unit, true, stationary);
        if (e.gameOver) return;
        if (!living(unit)) { e.endActiveTurn(); return; }
        e.onManualMoveArrival?.({ ...cell(surface), side: e.activeUnitType });
        if (!stillMoving()) return;
        e.actionPhase = 'action'; e.selectedAction = 'simple'; e.selectedActionExplicit = false;
        // The arrival can end a mission, trigger a pickup or invalidate the
        // stance. Resolve through the normal guard order only for this life.
        if (guardId && e.canCommandActiveUnit() && this.isVisible(guardId)
          && getTacticsGuardOptions(e, surface)?.some(c => c.surfaceId === guardId)
          && e.selectAction('defense') && e.handleSurfaceClick(guardId).handled) return;
        // Restore only the cursor. A second, explicit input still confirms
        // the attack, using the actual board after hazards and pickups.
        if (aim && e.canCommandActiveUnit() && this.isVisible(aim.surfaceId)
          && aim.target.surfaceId === aim.surfaceId && aim.commitment.canResolve() && aim.commitment.accepts(aim.target)
          && e.canAttackCell(unit, aim.target, aim.slot)
          && e.getAttackTargets(unit, aim.target, aim.slot).some(hit => hit.unit === aim.target)
          && e.selectAction(aim.slot)) {
          this.select(aim.surfaceId);
          return;
        }
        e.calculateAttackRange();
      };
      this.move(unit, surface.id, onComplete, entry);
      e.playSfx('jump');
      return { handled: true, type: 'move', unit, ...cell(surface), cost: entry.cost, path: entry.path };
    }
    if (e.actionPhase !== 'action') return { handled: false, reason: 'moving' };
    const action = e.selectedAction;
    const profile = e.getAttackProfile(unit, action);
    e.calculateAttackRange();
    if (!e.attackRange.some(entry => entry.surfaceId === surface.id)) return { handled: false, reason: 'out-of-range' };
    if (action === 'defense' && profile.effect === 'guard' && profile.targetSide === 'self') {
      if (e.activeUnitType === 'enemy') e.normalizeEnemyActions(unit);
      const guard = this.ability(unit, 'defense');
      unit.defense = { ...unit.defense, reduce: guard?.guardReduce ?? unit.defense?.reduce ?? 0.4 };
      unit.state = 'defense'; unit.stateTimer = (guard?.effectDuration || unit.defense?.dur || 1.2) * 60;
      unit.specialCharge = Math.min(100, (unit.specialCharge || 0) + 10);
      e.playSfx('shield'); e.endActiveTurn();
      return { handled: true, type: 'defense', unit };
    }
    const targets = e.getAttackTargets(unit, cell(surface), action, e.activeUnitType);
    if (!targets.length) return { handled: false, reason: 'no-valid-target' };
    if (action === 'secondary' && unit.cooldown > 0) return { handled: false, reason: 'cooldown' };
    if (action === 'special' && (unit.specialCharge || 0) < 100) return { handled: false, reason: 'charge' };
    if (action === 'special') unit.specialCharge = 0;
    else unit.specialCharge = Math.min(100, (unit.specialCharge || 0) + (action === 'defense' ? 10 : action === 'secondary' ? 25 : 15));
    if (action === 'secondary') unit.cooldown = ((isTacticsPhaselockProfile(profile) ? this.definition(unit, action)?.cd : unit.secondary?.cd) || 3) * 60;
    faceGridUnitToward(unit, surface);
    unit.state = action === 'special' ? 'special' : profile.effect === 'damage' ? 'attack' : 'idle';
    unit.stateTimer = action === 'special' ? 35 : 25;
    if (action === 'special') unit.tacticsPresentationTicks = 35;
    const loadoutContact = isMaskedFeralSourceLoadoutProfile(profile) && profile.effect === 'damage' && profile.delivery === 'melee';
    const impactCue = resolveCanonHeroAttackEffect(unit, this.definition(unit, action))?.confirmedImpact;
    if (!impactCue) e.playSfx(loadoutContact ? 'slash' : profile.effect === 'damage' ? action === 'special' ? 'special' : 'shoot' : 'shield');
    e.applyProfiledAttack(unit, cell(surface), action, e.getActionBaseDamage(unit, action), null, e.activeUnitType);
    e.endActiveTurn();
    return { handled: true, type: 'action', action, target: targets[0], targets };
  }
  push(unit, distance) {
    const direction = Math.sign(distance);
    for (let step = 0; step < Math.abs(distance); step++) {
      const candidates = getTerrainNeighbors(this.terrain, unit, this.pathOptions(unit))
        .filter(entry => entry.x === unit.gridX + direction && entry.y === unit.gridY && entry.kind === 'walk');
      if (!candidates.length) break;
      const next = candidates.sort((a, b) => Math.abs(a.z - unit.gridZ) - Math.abs(b.z - unit.gridZ))[0];
      unit.gridX = next.x; unit.gridY = next.y; unit.gridZ = next.z; unit.surfaceId = next.surfaceId;
    }
  }
  runAI(side) {
    const e = this.engine, unit = e.activeUnit;
    if (e.disposed || e.gameOver || !unit || !living(unit) || e.isTacticsControlled(unit)) return;
    if (side === 'hero' && e.objective === 'escort' && living(e.escortUnit) && !e.enemies.some(living)) {
      this.runEscortAI(unit);
      return;
    }
    const devices = e.objective === 'disable' ? e.obstacles.filter(obstacle => obstacle.type === 'objective' && living(obstacle)) : [];
    const opponents = side === 'hero' ? [...devices, ...e.enemies]
      : e.sectorObjective && e.objective === 'protect' ? [...e.protectedArtifacts, ...e.heroes]
      : [...e.heroes, ...e.protectedArtifacts, ...(e.escortUnit ? [e.escortUnit] : [])];
    const healingBurst = isValHealingBurstProfile(this.ability(unit, 'special'));
    const phaselock = isTacticsPhaselockProfile(this.ability(unit, 'special'));
    const action = side === 'enemy' && !healingBurst && !phaselock ? 'enemy' : unit.specialCharge >= 100 ? 'special' : unit.cooldown <= 0 ? 'secondary' : 'simple';
    const profile = e.getAttackProfile(unit, action);
    const targets = profile.effect === 'damage' || isTacticsPhaselockProfile(profile) ? opponents.filter(living)
      : this.supportEntries(unit, profile, side).map(entry => entry.unit);
    const committedTurn = e.turnSerial;
    const commitment = e.captureSourceActionCommitmentWave16(unit, action, targets);
    const remaining = Math.max(0, e.movementBudget - e.movementSpent);
    const reachable = this.reachable(unit, remaining);
    const goals = e.getObjectiveFocusCells(side).map(ref => this.surface(ref)).filter(Boolean);
    // A sum of distances to all remaining sites strands the squad between
    // floors. Commit movement to one reachable site, retaining normal combat
    // behaviour if all routes are blocked by opponents.
    let objectiveStep;
    if (side === 'hero' && (e.sectorObjective?.manual || e.sectorObjective?.rule === 'airlock' || e.assemblyQuorum || (e.objective === 'artifact' && e.battlefield.recovery))) {
      const ids = new Set(goals.map(goal => goal.id));
      const plans = this.reachable(unit, Infinity);
      let route = plans.find(entry => ids.has(entry.surfaceId));
      if (e.sectorObjective?.carriers.has(unit) && (!route || route.cost > remaining)) {
        // If the ring will turn before we arrive, hold the nearest gate.
        // Chasing the currently open one forever strands a solo witness.
        const gates = new Set(e.sectorObjective.gates.map(gate => gate.id));
        route = plans.find(entry => gates.has(entry.surfaceId));
      }
      const affordable = new Map(reachable.map(entry => [entry.surfaceId, entry]));
      objectiveStep = route?.path.slice().reverse().map(id => affordable.get(id)).find(Boolean);
    }
    let best = objectiveStep || reachable[0], bestScore = -Infinity;
    for (const candidate of objectiveStep ? [] : reachable) {
      const simulated = { ...unit, gridX: candidate.x, gridY: candidate.y, gridZ: candidate.z, surfaceId: candidate.surfaceId, _tacticsSourceUnit: unit };
      let score = -candidate.cost * 0.15;
      let distance = Infinity;
      for (const target of targets) {
        if (this.anchorFor(simulated, target, action, side)) score += 40;
        const path = findTerrainPath(this.terrain, candidate.surfaceId, target.surfaceId, this.pathOptions(unit, target.surfaceId));
        if (path) distance = Math.min(distance, path.cost);
      }
      if (Number.isFinite(distance)) score -= distance * 2;
      for (const goal of goals) {
        const path = findTerrainPath(this.terrain, candidate.surfaceId, goal.id, this.pathOptions(unit, goal.id));
        if (path) score += candidate.surfaceId === goal.id ? 30 : Math.max(-20, 12 - path.cost * 3);
      }
      const support = this.surface(candidate);
      if (support?.type === 'hazard' && !e.hazardsDisabled) score -= 8;
      if (score > bestScore) { best = candidate; bestScore = score; }
    }
    const attack = () => {
      if (!commitment.canResolve()) {
        if (!e.disposed && !e.paused && !e.gameOver && e.activeUnit === unit && e.turnSerial === committedTurn) e.endActiveTurn();
        return;
      }
      e.applyStartTileEffect(unit, true);
      if (e.gameOver) return;
      if (!living(unit)) { e.endActiveTurn(); return; }
      const shot = targets.filter(target => commitment.accepts(target) && (profile.effect === 'revive' ? !living(target) : living(target)))
        .map(target => ({ target, anchor: this.anchorFor(unit, target, action, side) })).find(entry => entry.anchor);
      if (shot) {
        if (healingBurst) {
          e.selectedAction = action; e.actionPhase = 'action';
          if (e.performValHealingAction(shot.anchor.x, shot.anchor.y, shot.anchor.surfaceId).handled) return;
          e.endActiveTurn(); return;
        }
        if ((side === 'hero' || phaselock) && action === 'special') unit.specialCharge = 0;
        if ((side === 'hero' || phaselock) && action === 'secondary') unit.cooldown = ((phaselock ? this.definition(unit, action)?.cd : unit.secondary?.cd) || 3) * 60;
        faceGridUnitToward(unit, shot.anchor);
        unit.state = action === 'special' ? 'special' : profile.effect === 'damage' ? 'attack' : 'idle';
        unit.stateTimer = action === 'special' ? 35 : 25;
        if (action === 'special') unit.tacticsPresentationTicks = 35;
        e.applyProfiledAttack(unit, shot.anchor, action, e.getActionBaseDamage(unit, action), null, side, commitment);
        if (action !== 'special') unit.specialCharge = Math.min(100, (unit.specialCharge || 0) + (phaselock && action === 'secondary' ? 25 : 15));
      } else if (side === 'enemy' && action === 'enemy' && profile.effect === 'damage') tryTacticsTankGuard(e, unit);
      e.endActiveTurn();
    };
    e.actionPhase = 'moving';
    if (!best) { attack(); return; }
    e.movementSpent += best.cost;
    this.move(unit, best.surfaceId, attack, best);
  }
  objectiveContains(zone, unit) {
    // A move reserves its destination immediately. Objectives count arrival.
    if (unit?.terrainMotion) return false;
    const target = this.surface(zone);
    return !!target && this.unitOccupies(unit, target.x, target.y, target.id);
  }
  getEscortRoute(escort, options) {
    return (this.engine.battlefield.extractionZone || [])
      .map(goal => findTerrainPath(this.terrain, escort, goal, options))
      .filter(Boolean).sort((a, b) => a.cost - b.cost)[0];
  }
  runEscortAI(unit) {
    const e = this.engine, escort = e.escortUnit;
    const blockers = this.entries().filter(entry => entry.unit !== escort && entry.unit !== unit);
    const escortOptions = {
      ...this.pathOptions(escort),
      isOccupied: surface => blockers.some(entry => this.unitOccupies(entry.unit, surface.x, surface.y, surface.id))
    };
    const nextStep = this.getEscortRoute(escort, escortOptions)?.path[1];
    const supportOptions = e.battlefield.escort?.terrainLayer
      ? { ...this.pathOptions(unit), isOccupied: escortOptions.isOccupied }
      : escortOptions;
    const adjacent = new Set(getTerrainNeighbors(this.terrain, escort, supportOptions)
      .filter(neighbor => neighbor.surfaceId !== nextStep).map(neighbor => neighbor.surfaceId));
    const remaining = Math.max(0, e.movementBudget - e.movementSpent);
    const plans = this.reachable(unit, Infinity);
    const route = plans.find(plan => adjacent.has(plan.surfaceId));
    const affordable = new Map(this.reachable(unit, remaining).map(entry => [entry.surfaceId, entry]));
    const destination = route?.path.slice().reverse().map(id => affordable.get(id)).find(Boolean);
    if (!destination || destination.surfaceId === unit.surfaceId) {
      e.endActiveTurn();
      return;
    }
    e.actionPhase = 'moving';
    e.movementSpent += destination.cost;
    this.move(unit, destination.surfaceId, () => e.endActiveTurn(), destination);
  }
  advanceEscort() {
    const e = this.engine, escort = e.escortUnit;
    if (e.objective !== 'escort' || !living(escort) || escort.terrainMotion) return;
    const nearby = e.heroes.some(hero => living(hero) && getTerrainNeighbors(this.terrain, escort, { unit: escort })
      .some(neighbor => neighbor.surfaceId === hero.surfaceId));
    if (!nearby) return;
    const route = this.getEscortRoute(escort, this.pathOptions(escort));
    if (!route) return;
    if (route.path.length <= 1) { e.updateTacticsObjective(); return; }
    this.move(escort, route.path[1], () => { escort.state = 'idle'; e.updateTacticsObjective(); });
  }
  draw(ctx, time, lang = 'fr') {
    const e = this.engine;
    const threatMap = this.threats(e.activeUnitType === 'enemy' && e.opponentControl === 'p2' ? 'hero' : 'enemy');
    const movement = new Map((e.actionPhase === 'move' ? e.movementRange : []).map(entry => [entry.surfaceId, entry]));
    const attacks = new Map((e.actionPhase === 'action' ? e.attackRange : []).map(entry => [entry.surfaceId, entry]));
    const overlay = this.overlay;
    const forecast = overlay?.revision === this.revision && overlay.turn === e.turnSerial
      && overlay.phase === e.actionPhase && overlay.action === e.selectedAction ? overlay.forecast : null;
    const affected = new Set(forecast?.affected || []);
    const front = new Set(forecast?.guardFront || []);
    const objectiveIds = new Set(e.getObjectiveFocusCells('hero').map(ref => this.surface(ref)?.id).filter(Boolean));
    const selected = movement.get(this.selectedSurfaceId);
    const previewPath = new Set(selected?.path || []);
    const actors = e.getTacticsDrawOrder()
      .filter(entry => this.isVisible(entry.unit.terrainRenderPosition?.surfaceId || entry.unit.surfaceId))
      .map(entry => {
        const unit = entry.unit, render = unit.terrainRenderPosition;
        const scale = e.getUnitRenderScale(unit.gridY), radius = (unit.isBoss ? 90 : 44) * scale;
        return {
          surfaceId: render?.surfaceId || unit.surfaceId, x: render?.x ?? unit.gridX,
          y: render?.y ?? unit.gridY, z: render?.z ?? unit.gridZ, height: unit.tacticsHeight || 1.6,
          bounds: { left: unit.x - radius, right: unit.x + radius, top: unit.y - radius * 1.6, bottom: unit.y + 12 * scale },
          draw: () => e.drawTacticsUnit(ctx, entry, time, lang)
        };
      });
    for (const obstacle of e.obstacles.filter(living)) {
      const support = this.surface(obstacle);
      if (!support || !this.isVisible(support.id)) continue;
      const point = this.position(support.x, support.y, support.id);
      const sceneryWidth = e.cellW * 0.75;
      const sceneryHeight = Math.max(12, (obstacle.tacticsHeight || 1.2) * e.cellH * 0.74);
      actors.push({ surfaceId: support.id, x: support.x, y: support.y, z: support.z, height: obstacle.tacticsHeight || 1.2,
        ...(obstacle.sceneryKind ? { bounds: getTacticsSceneryBounds(obstacle, point, sceneryWidth, sceneryHeight) } : {}), draw: () => {
        const point = this.position(support.x, support.y, support.id);
        const size = e.cellW * 0.42, height = e.cellH * 0.65;
        const sceneryDrawn = drawTacticsScenery(ctx, { obstacle, point, width: sceneryWidth, height: sceneryHeight });
        if (!sceneryDrawn) {
          ctx.fillStyle = obstacle.color || '#667788'; ctx.fillRect(point.x - size / 2, point.y - height, size, height);
          ctx.strokeStyle = '#a7c3ce'; ctx.strokeRect(point.x - size / 2, point.y - height, size, height);
        }
        const barY = point.y - (sceneryDrawn ? sceneryHeight : height) - 5;
        ctx.fillStyle = '#121d26'; ctx.fillRect(point.x - size / 2, barY, size, 3);
        ctx.fillStyle = '#8bc9dd'; ctx.fillRect(point.x - size / 2, barY, size * obstacle.hp / obstacle.maxHp, 3);
      } });
    }
    drawTacticsTerrain(ctx, this.terrain, {
      project: this.project, cutLevel: this.visibleLevel, actors,
      drawSurfaceOverlay: (context, surface) => {
        const polygon = getSurfacePolygon(surface, this.project, 2);
        if (!polygon.length) return;
        const paint = color => { e.tracePolygonPath(context, polygon); context.fillStyle = color; context.fill(); };
        const signed = e.assemblyQuorum?.signed.has(surface.delegation);
        if (signed) paint('rgba(84,255,208,0.30)');
        else if (objectiveIds.has(surface.id)) paint('rgba(255,216,86,0.18)');
        if (threatMap.has(surface.id)) paint('rgba(242,96,64,0.19)');
        const route = movement.get(surface.id);
        if (route) paint(route.haltedBy ? 'rgba(255,107,34,0.47)' : 'rgba(74,216,156,0.22)');
        const attack = attacks.get(surface.id);
        const support = ['guard','heal','revive','buff','cleanse'].includes(attack?.profile?.effect);
        if (attack?.guard) paint('rgba(61,220,255,0.28)');
        else if (attack) paint(support ? 'rgba(76,226,159,0.25)' : 'rgba(255,112,115,0.23)');
        const point = this.position(surface.x, surface.y, surface.id);
        if (front.has(surface.id) || route?.haltedBy) {
          e.tracePolygonPath(context, getSurfacePolygon(surface, this.project, 5));
          context.strokeStyle = route?.haltedBy ? '#ffc072' : '#5effeb';
          context.fillStyle = route?.haltedBy ? 'rgba(150,45,8,0.5)' : 'rgba(10,255,205,0.32)';
          context.lineWidth = 2.5; context.fill(); context.stroke();
        }
        if (attack?.guard) drawTacticsGuard(context, point, attack.guard.direction, e.cameraZoom);
        const advancing = forecast?.arrivalGuard && surface.id === this.selectedSurfaceId;
        if (affected.has(surface.id)) {
          const friendly = ['guard','heal','revive','buff','cleanse'].includes(forecast.effect);
          paint(friendly ? 'rgba(63,235,190,0.34)' : 'rgba(255,154,74,0.36)');
          e.tracePolygonPath(context, getSurfacePolygon(surface, this.project, 5));
          context.lineWidth = 2; context.strokeStyle = friendly ? '#82ffe2' : '#ffb95e'; context.stroke();
        }
        const recoveryMarker = e.objective === 'artifact' && e.battlefield.recovery
          && (surface.recoveryIndex || surface.recoveryDestination);
        if (surface.id === this.selectedSurfaceId) {
          e.tracePolygonPath(context, polygon); context.strokeStyle = '#fff3b5'; context.lineWidth = 2.5; context.stroke();
        }
        context.fillStyle = 'rgba(235,247,255,0.62)'; context.font = Math.max(8, Math.round(9 * e.cameraZoom)) + 'px monospace';
        context.fillText(String.fromCharCode(65 + surface.x) + (surface.y + 1), polygon[0].x + 4, polygon[0].y + 11);
        if (route?.cost && !advancing) {
          context.fillStyle = route.haltedBy ? '#fff2c4' : '#c1ffe0';
          if (route.haltedBy) context.font = 'bold ' + Math.max(10, Math.round(11 * e.cameraZoom)) + 'px monospace';
          context.fillText(route.haltedBy ? 'STOP' : route.cost + ' PA', point.x - 12, point.y + (recoveryMarker ? 15 : 7));
        }
        if (previewPath.has(surface.id) && selected?.path.length > 1 && e.actionPhase === 'move') {
          context.save();
          e.tracePolygonPath(context, getSurfacePolygon(surface, this.project));
          context.clip(); context.lineWidth = 2; context.strokeStyle = '#b8ffe2';
          context.setLineDash?.([4, 4]); context.beginPath();
          selected.path.forEach((id, index) => {
            const support = this.surface(id), step = this.position(support.x, support.y, id);
            if (index === 0) context.moveTo(step.x, step.y); else context.lineTo(step.x, step.y);
          });
          context.stroke(); context.restore();
        }
        if (advancing) {
          // A single large heading reads at phone scale. The cost remains in
          // the confirmation control, away from the arrow and route.
          drawTacticsGuard(context, point, forecast.direction, 1.4 * e.cameraZoom);
        }
        if (signed) {
          context.save();
          context.font = 'bold 13px sans-serif';
          context.fillStyle = '#06252a';
          context.fillRect(polygon[1].x - 17, polygon[1].y + 1, 16, 15);
          context.fillStyle = '#8dffe4';
          context.fillText('✓', polygon[1].x - 15, polygon[1].y + 13);
          context.restore();
        }
        if (e.battlefield.citySector) drawCityMarker(context, surface, polygon, objectiveIds.has(surface.id), e.hazardsDisabled);
        e.sectorObjective?.drawMarker(e, context, surface, point, objectiveIds.has(surface.id));
        if (recoveryMarker) drawRecoveryMarker(context, point, surface, objectiveIds.has(surface.id), e.cameraZoom);
      }
    });
    e.drawTurnTimeline(ctx);
    e.drawTacticsObjectiveHud(ctx, lang);
    ctx.fillStyle = e.getBattlefieldAccent(); ctx.font = '10px monospace';
    ctx.fillText(e.battlefield.label?.[lang] || e.battlefield.label?.fr || e.battlefield.id, 16, 20);
  }
}
