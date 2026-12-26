import { drawGlassMove,glassPaths,markGlassMove,moveHint,takeGlassMove } from './glassChallenges.js';
import { clearSourceMechanicsWave17,stopMediGunBeamWave17 } from './combat/sourceMechanicsWave17.js';
import { isJadeGyrodiskProfileWave17, projectJadeGyrodiskOriginWave17 } from './combat/jadeGyrodiskActionWave17.js';
import { isSourceKittenWave17 } from './combat/sourceMechanicsWave17.js';
import { isJadeInformationProfileWave17, revealPhotographicEvidenceWave17, drawPhotographicEvidenceWave17 } from './combat/sourceMechanicsWave17.js';
import { canUseOkarunAllOutWave17, consumeOkarunAllOutWave17, isOkarunAllOutProfileWave17 } from './combat/sourceMechanicsWave17.js';
import { advanceSourceBubbleCaptureWave17 } from './combat/sourceBubbleCaptureWave17.js';
import { registerSourceWorldWave17 } from './combat/sourceMechanicsWave17.js';
import { isSourceBubbleCaptureProfileWave17, isSourceBubbleCaptureTargetEligibleWave17 } from './combat/sourceBubbleCaptureWave17.js';
import { armBubbleCaptureWave17, isBubbleActorImmobilizedWave17, drawBubbleCapturesWave17 } from './combat/sourceMechanicsWave17.js';
import { isMelodyWave17, isMediGunProfileWave17, startMediGunBeamWave17, hasStockUberProtectionWave17, advanceSourceMechanicsWave17, drawMediGunBeamsWave17, sourceCellWave17, resolveGoldenLuteStepWave17 } from './combat/sourceMechanicsWave17.js';
import { selectSourceSceneParticipants, createSourceSceneEncounter, executeSourceSceneCommand, aimSourceSceneMask, advanceSourceScene, getSourceSceneState, getSourceSceneSummary, runSourceSceneAI } from './sourceSceneEncounter.js';
import { drawSourceSceneBoard } from './sourceScenePresentation.js';
import { canUseTacticsAttack, captureTacticsAttackCommitment } from './tacticsAttackCommitment.js';
import { prepareTacticsHealing } from './tacticsSourceHealing.js';
import { activateCampaignTile, campaignDirective, campaignGoals, campaignKind, campaignProgress,
  convoyGoals, syncConvoy } from './tacticsCampaignFields.js';
import { SectorObjective, drawCivilianRover, isNativeTacticsSector } from './tacticsOriginalObjectives.js';
import { drawCampaignMarkers, drawCampaignPlatform, drawCampaignRoutes } from './tacticsCampaignPresentation.js';
// FF Tactics / Metal Slug Tactics Grid Battle Engine with Obstacles & Synergies
import { prepareStockMedic, createTacticsMedicSupport, getTacticsMedicDefinition } from './stockMedicModes.js';
import { drawPixelSprite, drawPixelEnemy, drawBoss, drawCombatantBust } from './renderer';
import { absorbBattleItemDamage, grantBattleItemShield, previewBattleItemDamage } from './battleItemShield';
import { SYNERGIES_DB } from './heroes';
import { getEffectiveCombatDefense, resolveArchetypeCombatStats } from './combatStatPreparation';
import { applyCombatHealing } from './combatHealing.js';
import { captureTacticsSupportCommitment, getTacticsSupportProfile, getTacticsSupportCandidates, resolveTacticsSupport, applyTacticsSupport, tickTacticsSupport, getTacticsSupportDamageMultiplier, getTacticsSupportGuard } from './tacticsSupport.js';
import { activateResonanceEvent, advanceEventContacts } from './resonanceEvents.js';
import { grantCombatEventBuff, tickCombatEventBuffs, getCombatEventDamageMultiplier, getCombatEventSpeedMultiplier } from './combatEventBuffs.js';
import { getTacticsBattlefield, getTacticsMissionProfile } from './tacticsBattlefields';
import { getGeneratedStageTexturePattern } from './generatedStageAssets';
import { faceGridUnitToward as faceUnitToward, getGridFacingVector, getGridFacingBonus } from './tacticalFacing.js';
import { resolveTacticsEscort, getTacticsEscortPose } from './tacticsEscort.js';
import { drawDeadCalmLanternShip } from './tacticsCrownlessSea.js';
import { normalizeTacticsTerrain } from './tacticsTerrain.js';
import { getTacticsGuardOptions, getTacticsPersonalGuard, releaseTacticsGuard, drawTacticsGuard,
  getTacticsGuardStops, applyTacticsGuardStop, tryTacticsTankGuard } from './tacticsGuard.js';
import { TacticsVerticalRuntime } from './tacticsVerticalRuntime.js';
import { drawTacticsEnvironment, getTacticsEnvironmentProfile } from './tacticsEnvironmentRenderer.js';
import { resolveCombatAbility } from './combatIdentity.js';
import { isMaskedFeralSourceLoadoutProfile } from './combat/sourceLoadoutFeralMasked20261113.js';
import { drawSourceSceneNaruPortrait } from './sourceScenePreyPortraitAssets.js';
import { isTacticsPhaselockProfile, isTacticsUnitControlled, isTacticsPhaselockTargetEligible, drawTacticsPhaselock, TacticsSourceRuntimeWave16, isTacticsSourceControlledWave16 } from './tacticsControl.js';
import { noteSourceDamageWave16 } from './combat/sourceCombatRuntimeWave16.js';
import { isSourceControlProfileWave16 as legacyisSourceControlProfileWave16, isSourceControlTargetEligibleWave16 as legacyisSourceControlTargetEligibleWave16 } from './combat/combatControlWave16.js';
import { allocateSourceSequenceDamageWave16 } from './combat/combatHitSequenceWave16.js';
import { getCharacterSuperVisualState, drawCharacterSuperVisuals } from './combat/characterSuperVisuals.js';
import { isValHealingBurstProfile } from './combat/combatHealingBurstWave15.js';

const isSourceControlProfileWave16 = profile => isSourceBubbleCaptureProfileWave17(profile) || legacyisSourceControlProfileWave16(profile);
const isSourceControlTargetEligibleWave16 = (profile,target) => isSourceBubbleCaptureProfileWave17(profile) ? isSourceBubbleCaptureTargetEligibleWave17(profile,target) : legacyisSourceControlTargetEligibleWave16(profile,target);
import { emitCanonHeroAttackEffect, resolveCanonHeroAttackEffect } from './canonHeroAttackEffects.js';
import { createScarabBoardingEncounter, advanceScarabBoardingEncounter, getScarabEncounterSummary } from './canonScarabEncounter.js';
import { createRexEncounter, applyRexStingerDamage, getRexEncounterSummary, REX_STINGER_ACTION } from './canonRexEncounter.js';
import { prepareRexAttack, getRexAttackIntent, activateRexChaff, finishRexAttack } from './canonRexAttackPatterns.js';
import { getBlackPearlSourceAmmunition } from './canonBlackPearlSourceKits.js';
import { preserveEnemySpriteIdentity } from './enemySpriteIdentity.js';

const COMPASS_DIRECTIONS = [
  { x: 1, y: 0 },
  { x: 1, y: 1 },
  { x: 0, y: 1 },
  { x: -1, y: 1 },
  { x: -1, y: 0 },
  { x: -1, y: -1 },
  { x: 0, y: -1 },
  { x: 1, y: -1 }
];

const getCompassDirectionIndex = (dx, dy) => {
  if (dx === 0 && dy === 0) return 0;
  return (Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) + COMPASS_DIRECTIONS.length)
    % COMPASS_DIRECTIONS.length;
};

const ATTACK_TYPE_RANGED = /bullet|gun|rifle|pistol|shot|laser|beam|projectile|rocket|missile|plasma|zap|magic|spell|sound|music|fire|gravity|ray|caster|sniper|turret|drone|bow|arrow|throw|grenade|bomb|vortex|portal/i;
const ATTACK_TYPE_AREA = /(?:^|_)aoe(?:_|$)|area|explosive|explosion|rocket|grenade|bomb|nuke|vortex|storm|barrage/i;
const ATTACK_TYPE_CONE = /shotgun|spray|flame|flamethrower|bullet_spray|salvo|volley/i;
const ATTACK_TYPE_LINE = /beam|laser|pierc|penetrat|impale/i;

const colorWithAlpha = (hex, alpha) => {
  const value = /^#[0-9a-f]{6}$/i.test(hex || '') ? hex.slice(1) : '39c5bb';
  return `rgba(${parseInt(value.slice(0, 2), 16)}, ${parseInt(value.slice(2, 4), 16)}, ${parseInt(value.slice(4, 6), 16)}, ${alpha})`;
};

export class EngineTactics {
  // Preserve the single-relic interface used by earlier missions and saves.
  get protectedArtifact() { return this.protectedArtifacts[0] || null; }
  set protectedArtifact(value) { this.protectedArtifacts = value ? [value] : []; }

  constructor(width, height, heroes, enemiesData, particles, playSfx, onComplete, stage = {}, onManualMoveArrival = null) {
    this.width = width;
    this.height = height;
    this.particles = particles;
    this.playSfx = playSfx;
    this.onComplete = onComplete;
    this.onManualMoveArrival = onManualMoveArrival;
    this.stage = stage;
    this.opponentControl = stage.customBattle?.opponentControl === 'p2' ? 'p2' : 'cpu';
    this.singleRoster = stage.customBattle?.singleRoster === true
      && Array.isArray(enemiesData.customRoster);
    this.exclusiveEnemyRoster = stage.enemyRosterExclusive === true && !this.singleRoster;
    this.hazardsDisabled = stage.disableHazards === true && !!stage.customBattle;
    this.disposed = false;
    this.paused = false;
    this.timers = new Set();
    this.turnSerial = 0;
    this.actorLifetimes = new WeakMap();
    this.sourceActionDefinitionsWave16 = new WeakMap();
    this.interruptedTurn = null;
    this.generatedTilePattern = null;
    this.battlefield = getTacticsBattlefield(stage);
    this.terrain = normalizeTacticsTerrain(this.battlefield);
    this.missionProfile = getTacticsMissionProfile(stage, this.battlefield);
    this.objective = this.battlefield.objective || 'rout';
    this.objectiveTarget = this.battlefield.objectiveTarget || 1;
    this.objectiveProgress = 0;
    this.objectiveEvents = 0;
    this.extractedHeroIds = new Set();
    this.sealedPortalKeys = new Set();
    this.collectedArtifactKeys = new Set();
    this.recoveryDelivered = false;
    this.escortUnit = null;
    this.turnsElapsed = 0;
    this.alliedTurnsElapsed = 0;
    this.damageDealt = 0;
    this.damageTaken = 0;
    this.reinforcementsCalled = 0;
    this.hazardPulses = 0;
    this.tacticalItemsUsed = 0;
    this.tacticalItemImpact = 0;

    this.rows = this.battlefield.rows || 5;
    this.cols = this.battlefield.cols || 8;
    const campaignGrid = !!this.battlefield.campaignKind;
    this.perspectiveSpread = campaignGrid ? 0.22 : 0.34;
    this.tacticsEnvironment = getTacticsEnvironmentProfile(this.battlefield, 'Tactics', this.stage);
    this.sourceTacticsSector = this.battlefield.modeExclusive === 'Tactics'
      && this.battlefield.formatVersion === 2 && this.tacticsEnvironment?.sourceSpecific === true;
    const perspectiveWidth = this.sourceTacticsSector || campaignGrid ? 1 + this.perspectiveSpread : 1;
    this.cellW = Math.min(campaignGrid ? 110 : 66, Math.floor((this.width - (campaignGrid ? 42 : 140)) / (this.cols * perspectiveWidth)));
    this.gridStartY = Math.max(campaignGrid ? 146 : 106, Math.round(this.height * (campaignGrid ? 0.28 : 0.31)));
    this.cellH = Math.min(
      campaignGrid ? 84 : 56,
      Math.floor(Math.max(180, this.height - this.gridStartY - (campaignGrid ? 72 : this.sourceTacticsSector ? 56 : 24)) / this.rows)
    );
    this.gridStartX = Math.round((this.width - this.cols * this.cellW) / 2);
    // Shared perspective-camera metrics keep rendering and hit-testing aligned.
    this.baseCellW = this.cellW;
    this.baseCellH = this.cellH;
    this.baseGridStartX = this.gridStartX;
    this.baseGridStartY = this.gridStartY;
    this.cameraZoom = 1;
    this.minCameraZoom = 0.72;
    this.maxCameraZoom = 1.85;
    this.verticalTerrain = this.terrain.vertical ? new TacticsVerticalRuntime(this) : null;
    this.tiles = this.verticalTerrain
      ? this.terrain.surfaces.filter(surface => surface.type !== 'normal').map(surface => ({ ...surface, surfaceId: surface.id }))
      : this.battlefield.tiles || [];
    // Signatures belong to the mission, never to a hero or the shared map.
    // In Custom the same board keeps its six-vote control objective.
    const quorum = this.battlefield.campaignQuorum;
    this.assemblyQuorum = quorum && !stage.isCustomBattle && Number(stage.id) === quorum.mission
      && stage.universe === this.battlefield.source.universe && this.objective === 'control'
      ? { required: quorum.required, signed: new Set() } : null;
    this.sectorObjective = this.battlefield.sectorRule ? new SectorObjective(this) : null;
    const artifacts = this.objective === 'protect' ? this.tiles.filter(tile => tile.type === 'artifact') : [];
    if (this.sectorObjective) artifacts.sort((a, b) => a.sectorSite - b.sectorSite);
    this.protectedArtifacts = artifacts.slice(0, this.sectorObjective ? artifacts.length : 1).map(tile => ({
      name: tile.label || 'Origin Shard', gridX: tile.x, gridY: tile.y,
      surfaceId: tile.surfaceId, hp: 140, maxHp: 140
    }));
    if (this.battlefield.escortSpawn) {
      this.escortIdentity = resolveTacticsEscort(stage, undefined, this.battlefield.escort);
      this.escortUnit = {
        ...this.escortIdentity.spriteHero,
        name: this.escortIdentity.name.fr,
        runtimeId: this.escortIdentity.id,
        identity: this.escortIdentity,
        stats: { hp: 120, atk: 0, def: 0, spd: 0 },
        state: 'idle',
        stateTimer: 0,
        extracted: false,
        gridX: this.battlefield.escortSpawn.x,
        gridY: this.battlefield.escortSpawn.y,
        surfaceId: this.battlefield.escortSpawn.surfaceId,
        x: 0,
        y: 0,
        currentHp: 120,
        maxHp: 120,
        facing: 1
      };
    }

    // Convert heroes
    this.heroes = selectSourceSceneParticipants(stage, heroes).map((h, idx) => ({
      ...h,
      stats: { ...h.stats },
      gridX: this.battlefield.heroSpawns?.[idx]?.x ?? 0,
      gridY: this.battlefield.heroSpawns?.[idx]?.y ?? idx + 1,
      surfaceId: this.battlefield.heroSpawns?.[idx]?.surfaceId,
      x: 0, y: 0,
      state: 'idle',
      stateTimer: 0,
      cooldown: 0,
      specialCharge: 0,
      maxHp: h.stats.hp,
      currentHp: h.stats.hp,
      facing: 1,
      statusEffects: { infected: 0, glitched: 0, radiated: 0 }
    }));
    if (this.objective === 'extract' && !this.sectorObjective) {
      this.objectiveTarget = Math.max(1, Math.min(this.objectiveTarget, this.heroes.length));
    }

    // Calculate Synergy Sets
    const categoriesCount = this.heroes.reduce((acc, h) => {
      acc[h.category] = (acc[h.category] || 0) + 1;
      return acc;
    }, {});
    
    this.activeSynergies = SYNERGIES_DB.filter(syn => (categoriesCount[syn.category] || 0) >= 2);
    this.heroes.forEach(hero => {
      hero.stats = resolveArchetypeCombatStats(hero, this.activeSynergies);
      hero.maxHp = hero.stats.hp;
      hero.currentHp = hero.maxHp;
      hero.archetypeSynergiesPrepared = true;
    });

    // The campaign's named adversary commands a finite guard. Do not
    // import later chapter bosses or modify a custom roster.
    this.nativeSector = isNativeTacticsSector(stage, this.battlefield);
    if (this.assemblyQuorum || this.nativeSector) {
      this.missionProfile = { ...this.missionProfile, reinforcementEvery: 0 };
      if (!this.singleRoster && !this.exclusiveEnemyRoster) {
        const commander = enemiesData.bosses?.find(enemy =>
          (stage.bossId && enemy.id === stage.bossId) || (stage.bossName && enemy.name === stage.bossName));
        enemiesData = { ...enemiesData, bosses: commander ? [commander] : [], worldBoss: null };
        this.exclusiveEnemyRoster = true;
      }
    }
    this.enemiesData = enemiesData;
    this.finalePolicy = enemiesData.finalePolicy || null;
    this.enemies = [];
    this.isBossStage = this.singleRoster
      ? enemiesData.customRoster.some(enemy => enemy.isBoss || enemy.isWorldBoss)
      : (enemiesData.bosses?.length || 0) > 0 || !!enemiesData.worldBoss;
    this.sourceScene = createSourceSceneEncounter(stage, this.heroes, enemiesData);
    this.initBoard();
    [...this.heroes, ...this.enemies].forEach(actor => {
      prepareStockMedic(actor, 'Tactics');
      prepareTacticsHealing(actor);
    });
    this.medicSupport = createTacticsMedicSupport(this);
    [...this.heroes, ...this.enemies].forEach(unit => {
      const ammunition = getBlackPearlSourceAmmunition(unit);
      if (ammunition) unit.sourceAmmoRemaining = ammunition.maxShots;
    });
    this.scarabEncounter = createScarabBoardingEncounter(stage, this.battlefield, this.enemies);
    if (this.scarabEncounter) {
      this.objective = 'scarab_boarding';
      this.objectiveTarget = 1 + this.scarabEncounter.crew.length;
      // The catwalk joins the upper deck through one visible boarding cell.
      // Copy shared battlefield tiles so other stages and later battles stay intact.
      this.tiles = [...this.tiles, ...Array.from({ length: this.rows }, (_, y) => ({
        x: this.scarabEncounter.boardingCell.x, y, type: 'blocked'
      })).filter(tile => tile.y !== this.scarabEncounter.boardingCell.y)];
      this.battlefield = { ...this.battlefield, objective: this.objective,
        objectiveTarget: this.objectiveTarget, tiles: this.tiles };
    }
    this.rexEncounter = createRexEncounter(stage, this.battlefield, this.enemies);
    if (this.rexEncounter) {
      this.objective = 'rex_weakpoints';
      this.objectiveTarget = 2;
      this.battlefield = { ...this.battlefield, objective: this.objective, objectiveTarget: 2 };
    }
    // A hand-picked squad may contain fewer commanders than the default
    // formation. Keep the board and base the goal on the actual deployment.
    if (!this.sourceScene && ['commander', 'overload'].includes(this.objective)) {
      const leaders = this.enemies.filter(enemy => enemy.isBoss).length;
      if (!leaders) {
        this.objective = 'rout';
        this.objectiveTarget = 1;
      } else if (this.objective === 'commander') {
        this.objectiveTarget = Math.min(this.objectiveTarget, leaders);
      }
    }
    // Templates and generated sheets can carry their own defaults; runtime
    // facing always follows the actual opposing squad instead.
    this.heroes.forEach(hero => this.faceNearestOpponent(hero, this.enemies));
    this.enemies.forEach(enemy => this.faceNearestOpponent(enemy, this.heroes));
    if (this.escortUnit) faceUnitToward(this.escortUnit, this.battlefield.extractionZone?.[0]);
    if (this.opponentControl === 'p2') {
      this.enemies.forEach(enemy => this.normalizeEnemyActions(enemy));
    }

    this.heroes.forEach((unit, index) => { unit.battleId ||= `tactics:hero:${index}:${unit.id}`; });
    this.enemies.forEach((unit, index) => { unit.battleId ||= `tactics:enemy:${index}:${unit.id}`; });

    // Spawning Destructible Obstacles
    this.obstacles = (this.battlefield.obstacles || []).map(item => ({ ...item }));
    this.verticalTerrain?.bindActors();
    if (this.rexEncounter) this.rexEncounter.attackIntent = prepareRexAttack(this.rexEncounter, this.heroes, this.cols, this.rows);

    this.turnQueue = [];
    this.activeUnit = null;
    this.actionPhase = 'move';
    this.selectedAction = null;
    this.selectedActionExplicit = false;
    this.movementRange = [];
    this.attackRange = [];
    this.enemyThreatCells = new Map();
    this.movementBudget = 2;
    this.movementSpent = 0;

    this.gameOver = false;
    this.battleResult = null;
    this.completionReported = false;
    this.victoryTimer = 0;
    this.autoBattle = false;
    this.isFinalBoss = false;
    this.finalBossRoundCount = 0;

    if(stage.glass?.mode==='tactics' && stage.isCustomBattle && stage.customBattle?.opponentControl==='cpu' &&
        stage.glass.venue===this.battlefield.id && stage.glass.world===this.battlefield.source?.universe){
      if([12,20].includes(stage.glass.support)){
        for(const hero of this.heroes)grantBattleItemShield(hero,stage.glass.support);
      }
      if(glassPaths.includes(stage.glass.path)){
        this.glassMoves={path:stage.glass.path,count:0};
        // A planned route is not an arrival. Vertical moves can be interrupted.
        if(this.verticalTerrain)this.onManualMoveArrival=cell=>{
          takeGlassMove(this,cell);
          onManualMoveArrival?.(cell);
        };
      }
    }
    this.rebuildTurnQueue();
    this.startTurn();
    // Avoid the opening frame sliding every pawn in from the canvas origin.
    this.syncActorsToCamera();
  }

  // Callbacks use the same 60 Hz simulation ticks as statuses and movement.
  // No wall-clock timer can resolve damage while paused, hidden or at x2 speed.
  schedule(callback, delay, { environment = false } = {}) {
    if (this.disposed || this.gameOver || typeof callback !== 'function') return null;
    const timer = { callback, environment, ticks: Math.max(1, Math.ceil((Number.isFinite(Number(delay)) ? Math.max(0, Number(delay)) : 0) * 60 / 1000)) };
    this.timers.add(timer);
    return timer;
  }

  // A turn callback cannot act on a different actor/turn after KO or a skip.
  scheduleTurn(callback, delay, requireAlive = true) {
    const actor = this.activeUnit;
    const serial = this.turnSerial;
    const lifetime = this.actorLifetimes.get(actor) || 0;
    const timer = this.schedule(() => {
      if (this.turnSerial !== serial || this.activeUnit !== actor) return;
      if (requireAlive && (!this.isActiveCombatant(actor) || (this.actorLifetimes.get(actor) || 0) !== lifetime)) return;
      callback();
    }, delay);
    if (timer) { timer.turnSerial = serial; timer.actor = requireAlive ? actor : null; }
    return timer;
  }

  invalidateActorActions(unit) {
    releaseTacticsGuard(unit);
    clearSourceMechanicsWave17([unit], 'life-invalidated');
    if (unit?.currentHp <= 0 || unit?.state === 'dead') this.medicSupport?.onKnockout(unit);
    if (unit?.terrainMotion) {
      const support = this.verticalTerrain?.surface(unit.terrainRenderPosition?.surfaceId || unit.surfaceId);
      if (support) Object.assign(unit, { gridX: support.x, gridY: support.y, gridZ: support.z, surfaceId: support.id });
      delete unit.terrainMotion; delete unit.terrainRenderPosition;
    }
    if (unit?.tacticsGyrodiskActionWave17) unit.tacticsGyrodiskActionWave17.cancelled = true;
    this.actorLifetimes.set(unit, (this.actorLifetimes.get(unit) || 0) + 1);
    for (const timer of this.timers) if (timer.actor === unit) this.timers.delete(timer);
    if (unit === this.activeUnit && this.actionPhase !== 'end') this.interruptedTurn = this.turnSerial;
  }

  // Source actions already spent their charge/cooldown at begin. Retain
  // lives, source identity, skill and turn ownership without charging twice.
  captureSourceActionCommitmentWave16(actor, slot, targets) {
    const kind = unit => this.heroes.includes(unit) ? 'hero' : this.enemies.includes(unit) ? 'enemy'
      : this.obstacles?.includes(unit) ? 'obstacle' : this.protectedArtifacts.includes(unit) ? 'artifact'
        : unit === this.escortUnit ? 'escort' : null;
    const identity = unit => JSON.stringify([unit.sourceHeroId, unit.sourceId, unit.id,
      unit.universe, unit.sourceUniverse, unit.incarnation, unit.continuityScope]);
    const save = unit => ({ unit, kind: kind(unit), identity: identity(unit), life: this.actorLifetimes.get(unit) || 0 });
    const valid = record => !!record?.kind && kind(record.unit) === record.kind
      && identity(record.unit) === record.identity && (this.actorLifetimes.get(record.unit) || 0) === record.life;
    const source = save(actor), turn = this.turnSerial;
    const key = slot === 'enemy' ? 'simple' : slot, action = actor[key];
    const raw = JSON.stringify(action), profile = JSON.stringify(this.getAttackProfile(actor, slot));
    const recipients = new Map(targets.map(entry => { const unit = entry.unit || entry; return [unit, save(unit)]; }));
    return {
      canResolve: () => !this.disposed && !this.paused && !this.gameOver && valid(source)
        && this.activeUnit === actor && this.turnSerial === turn && this.isActiveCombatant(actor)
        && !this.isTacticsControlled(actor) && actor[key] === action && JSON.stringify(actor[key]) === raw
        && JSON.stringify(this.getAttackProfile(actor, slot)) === profile,
      accepts: unit => valid(recipients.get(unit))
    };
  }

  isActiveCombatant(unit = this.activeUnit) {
    return !!unit && Number.isFinite(unit.currentHp) && unit.currentHp > 0
      && unit.state !== 'dead' && (this.heroes.includes(unit) || this.enemies.includes(unit));
  }

  canCommandActiveUnit() {
    return !this.disposed && !this.gameOver && !this.paused && this.isActiveCombatant()
      && this.interruptedTurn !== this.turnSerial && ['move', 'action'].includes(this.actionPhase)
      && !(this.activeUnit.state === 'hit' && this.activeUnit.stateTimer > 0);
  }

  skipActiveTurn() {
    const human = this.activeUnitType === 'hero' || (this.opponentControl === 'p2' && this.activeUnitType === 'enemy');
    if (!human || !this.canCommandActiveUnit()) return false;
    this.endActiveTurn();
    return true;
  }

  advanceScheduledActions() {
    if (this.disposed || this.paused || this.gameOver) return;
    const due = [...this.timers];
    for (const timer of due) {
      if (this.disposed || this.paused || this.gameOver) break;
      if (!this.timers.has(timer)) continue;
      timer.ticks = Math.max(0, timer.ticks - 1);
      if (timer.ticks > 0) continue;
      if (!timer.environment && this.activeUnit?.currentHp > 0 && this.activeUnit.state === 'hit' && this.activeUnit.stateTimer > 0) continue;
      this.timers.delete(timer);
      timer.callback();
    }
  }

  setPaused(paused) {
    this.paused = Boolean(paused);
  }

  dispose() {
    this.verticalTerrain?.clearArrivalOrder();
    clearSourceMechanicsWave17([...this.heroes,...this.enemies],'dispose');
    this._sourceTacticsWave16?.releaseAll('dispose');
    this.clearSourceGyrodiskActionsWave17();
    this.disposed = true;
    this.eventContacts = [];
    this.medicSupport?.dispose();
    this.timers.clear();
    this.turnQueue = [];
    this.activeUnit = null;
    this.actionPhase = 'end';
  }

  normalizeEnemyActions(enemy) {
    if (!enemy) return enemy;
    enemy.simple ||= { name: 'Basic Strike', dmg: 1 };
    enemy.secondary ||= { name: 'Heavy Strike', dmg: 1.35, cd: 3 };
    enemy.special ||= { name: enemy.special || 'Breach Assault', dmg: 1.7 };
    if (typeof enemy.special === 'string') {
      enemy.special = { name: enemy.special, dmg: 1.7 };
    }
    enemy.defense ||= { name: 'Guard', reduce: 0.4, dur: 1.2 };
    // Only initialize absent runtime resources. Reopening P2 commands must
    // not turn malformed values into a ready cooldown or a usable limit.
    if (enemy.cooldown === undefined) enemy.cooldown = 0;
    if (enemy.specialCharge === undefined) enemy.specialCharge = 0;
    prepareStockMedic(enemy, 'Tactics');
    prepareTacticsHealing(enemy);
    return enemy;
  }

  faceNearestOpponent(unit, opponents) {
    const target = opponents.filter(candidate => candidate.currentHp > 0)
      .sort((a, b) => (
        Math.abs(a.gridX - unit.gridX) + Math.abs(a.gridY - unit.gridY)
        - Math.abs(b.gridX - unit.gridX) - Math.abs(b.gridY - unit.gridY)
      ))[0];
    faceUnitToward(unit, target);
  }

  initBoard() {
    // Source threats are environmental scene entities, not arbitrary enemy HP pools.
    if (this.sourceScene) return;
    const monstersList = this.enemiesData.monsters || [];
    const bossesList = this.enemiesData.bosses || [];
    const worldBoss = this.enemiesData.worldBoss;

    const monsterSpawns = this.battlefield.monsterSpawns || [{ x: 5, y: 1 }, { x: 5, y: 2 }, { x: 5, y: 3 }];
    const bossSpawns = this.battlefield.bossSpawns || [{ x: 6, y: 1 }, { x: 6, y: 3 }];
    const worldBossAnchor = worldBoss?.anchor;
    const anchoredWorldBossSpawn = Number.isFinite(worldBossAnchor?.x) && Number.isFinite(worldBossAnchor?.y)
      ? {
          x: Math.max(0, Math.min(this.cols - 1, Math.round(worldBossAnchor.x * (this.cols - 1)))),
          y: Math.max(0, Math.min(this.rows - 1, Math.round(worldBossAnchor.y * (this.rows - 1))))
        }
      : null;
    const worldBossSpawn = anchoredWorldBossSpawn
      || this.battlefield.worldBossSpawn
      || { x: this.cols - 1, y: Math.floor(this.rows / 2) };

    if (this.singleRoster) {
      const reservedCells = new Set(this.verticalTerrain ? [
        ...this.heroes.map(hero => hero.surfaceId),
        ...(this.battlefield.obstacles || []).map(item => item.surfaceId),
        ...this.protectedArtifacts.map(item => item.surfaceId), this.escortUnit?.surfaceId
      ].filter(Boolean) : [
        ...this.heroes.map(hero => `${hero.gridX},${hero.gridY}`),
        ...(this.battlefield.obstacles || []).map(obstacle => `${obstacle.gridX},${obstacle.gridY}`),
        ...(this.protectedArtifact ? [`${this.protectedArtifact.gridX},${this.protectedArtifact.gridY}`] : []),
        ...(this.escortUnit ? [`${this.escortUnit.gridX},${this.escortUnit.gridY}`] : [])
      ]);
      const spawnCandidates = [];
      const appendSpawn = (spawn) => {
        if (!spawn || !this.isInsideGrid(spawn.x, spawn.y) || this.isBlockedTile(spawn.x, spawn.y, spawn.surfaceId)) return;
        const key = this.verticalTerrain ? (spawn.surfaceId || this.verticalTerrain.surface(spawn)?.id) : `${spawn.x},${spawn.y}`;
        if (reservedCells.has(key) || spawnCandidates.some(candidate => (this.verticalTerrain ? candidate.surfaceId === spawn.surfaceId && candidate.x === spawn.x && candidate.y === spawn.y : candidate.x === spawn.x && candidate.y === spawn.y))) return;
        spawnCandidates.push({ x: spawn.x, y: spawn.y, surfaceId: spawn.surfaceId });
      };
      [...monsterSpawns, ...bossSpawns, worldBossSpawn].forEach(appendSpawn);
      for (let c = this.cols - 1; c >= 0 && spawnCandidates.length < 6; c--) {
        for (let r = 0; r < this.rows && spawnCandidates.length < 6; r++) {
          appendSpawn({ x: c, y: r });
        }
      }

      this.enemiesData.customRoster.slice(0, 6).forEach((template, index) => {
        const spawn = spawnCandidates[index] || { x: this.cols - 1, y: index % this.rows };
        const isWorldBoss = template.isWorldBoss === true;
        const isBoss = template.isBoss === true || isWorldBoss;
        const runtimeId = `enemy:custom:${index}:${template.id || template.name}`;
        const maxHp = template.hp || template.stats?.hp || (isBoss ? 450 : 90);
        this.enemies.push({
          ...template,
          runtimeId,
          gridX: spawn.x,
          gridY: spawn.y,
          surfaceId: spawn.surfaceId,
          x: 0,
          y: 0,
          state: 'idle',
          stateTimer: 0,
          atk: template.atk ?? template.stats?.atk ?? (isBoss ? 20 : 8),
          def: template.def ?? template.stats?.def ?? (isBoss ? 10 : 4),
          spd: template.spd ?? template.stats?.spd ?? (isBoss ? 6 : 8),
          maxHp,
          currentHp: maxHp,
          facing: -1,
          isBoss,
          isWorldBoss,
          statusEffects: { infected: 0, glitched: 0, radiated: 0 }
        });
      });
      return;
    }

    // 1. Spawning monsters from the active battlefield profile
    const guardSize = this.nativeSector ? Math.min(3, this.heroes.length) : 3;
    for (let i = 0; i < guardSize && monstersList.length; i++) {
      const template = monstersList[i] || monstersList[0];
      const spawn = monsterSpawns[i] || monsterSpawns[monsterSpawns.length - 1] || { x: this.cols - 3, y: i + 1 };
      this.enemies.push({
        ...template,
        gridX: spawn.x,
        gridY: spawn.y,
        surfaceId: spawn.surfaceId,
        x: 0, y: 0,
        state: 'idle',
        stateTimer: 0,
        maxHp: template.hp || 90,
        currentHp: template.hp || 90,
        facing: -1,
        isBoss: false,
        statusEffects: { infected: 0, glitched: 0, radiated: 0 }
      });
    }

    // 2. Exclusive campaign rosters spawn their exact canonical boss pool.
    // Regular stages retain the classic two-boss formation.
    const bossCount = this.exclusiveEnemyRoster || !bossesList.length ? bossesList.length : 2;
    for (let i = 0; i < bossCount; i++) {
      const template = bossesList[i] || bossesList[0];
      const spawn = bossSpawns[i] || bossSpawns[bossSpawns.length - 1] || { x: this.cols - 2, y: i * 2 + 1 };
      this.enemies.push({
        ...template,
        gridX: spawn.x,
        gridY: spawn.y,
        surfaceId: spawn.surfaceId,
        x: 0, y: 0,
        state: 'idle',
        stateTimer: 0,
        maxHp: template.hp || 450,
        currentHp: template.hp || 450,
        facing: -1,
        isBoss: true,
        statusEffects: { infected: 0, glitched: 0, radiated: 0 }
      });
    }

    // 3. Spawning 1 World Boss at the battlefield command point
    if (worldBoss) {
      this.enemies.push({
        ...worldBoss,
        gridX: worldBossSpawn.x,
        gridY: worldBossSpawn.y,
        surfaceId: worldBossSpawn.surfaceId,
        x: 0, y: 0,
        state: 'idle',
        stateTimer: 0,
        maxHp: worldBoss.hp || 1200,
        currentHp: worldBoss.hp || 1200,
        facing: -1,
        isBoss: true,
        isWorldBoss: true,
        statusEffects: { infected: 0, glitched: 0, radiated: 0 }
      });
    }
  }

  rebuildTurnQueue() {
    const units = [
      ...this.heroes.filter(h => h.currentHp > 0).map(h => ({ unit: h, type: 'hero' })),
      ...this.enemies.filter(e => e.currentHp > 0).map(e => ({ unit: e, type: 'enemy' }))
    ];
    const getSpeed = entry => (entry.unit.stats?.spd ?? entry.unit.spd ?? 1) * getCombatEventSpeedMultiplier(entry.unit);
    units.sort((a, b) => getSpeed(b) - getSpeed(a));
    this.turnQueue = units;
  }

  get sourceTacticsWave16() { return this._sourceTacticsWave16 ||= new TacticsSourceRuntimeWave16(this); }

  startTurn() {
    if (this.disposed || this.gameOver || this.paused || this.sourceTacticsWave16.action) return;
    this.sourceTacticsWave16.beforeTurn();
    for (const unit of [...this.heroes, ...this.enemies]) {
      if (!unit.tacticsControl?.releasePending && unit.currentHp > 0) continue;
      if (!unit.tacticsControl) continue;
      delete unit.tacticsControl;
      if (unit.currentHp > 0 && unit.state === 'hit' && !(unit.stateTimer > 0)) unit.state = 'idle';
    }
    this.turnQueue = this.turnQueue.filter(t => this.isActiveCombatant(t.unit));
    if (this.turnQueue.length === 0) {
      this.rebuildTurnQueue();
      if (this.isFinalBoss) {
        this.finalBossRoundCount++;
        if (this.finalBossRoundCount >= 3) {
          this.finalBossRoundCount = 0;
          this.triggerFinalBossRandomEvent();
        }
      }
    }
    this.turnQueue = this.turnQueue.filter(t => this.isActiveCombatant(t.unit));
    if (this.gameOver || this.turnQueue.length === 0) return;

    this.turnSerial++;
    this.verticalTerrain?.clearArrivalOrder();
    this.interruptedTurn = null;
    if (this.rexEncounter) this.rexEncounter.attackResolving = false;
    for (const timer of this.timers) if (timer.turnSerial !== undefined) this.timers.delete(timer);
    const next = this.turnQueue.shift();
    this.activeUnit = next.unit;
    releaseTacticsGuard(this.activeUnit);
    this.activeUnitType = next.type;
    this.actionPhase = 'move';
    if (this.sourceTacticsWave16.skipControlledTurn(this.activeUnit)) return;
    if(isBubbleActorImmobilizedWave17(this.activeUnit)){this.activeUnit.sourceBubbleCaptureWave17=advanceSourceBubbleCaptureWave17(this.activeUnit.sourceBubbleCaptureWave17,0,{targetTurnConsumed:true});if(isSourceKittenWave17(this.activeUnit))this.activeUnit.sourceKittenReleaseSecondsWave17=.5;this.movementBudget=0;this.movementSpent=0;this.endActiveTurn();return;}
    if (this.isTacticsControlled(this.activeUnit)) {
      this.activeUnit.tacticsControl.remainingTurns = 0;
      this.activeUnit.tacticsControl.releasePending = true;
      this.movementBudget = 0; this.movementSpent = 0;
      this.endActiveTurn();
      return;
    }
    // A lone campaign scout gets one additional movement point on the
    // long routes, without changing free battles, attacks or enemy budgets.
    const scout = this.nativeSector && this.objective !== 'protect' && this.heroes.length === 1
      && this.activeUnitType === 'hero';
    this.movementBudget = this.activeUnit.statusEffects?.glitched > 0 ? 1 : scout ? 3 : 2;
    this.movementSpent = 0;
    this.actionPhase = 'move';
    this.applyStartTileEffect(this.activeUnit);
    if (this.gameOver) return;
    if (!this.isActiveCombatant()) { this.endActiveTurn(); return; }

    if (this.activeUnitType === 'hero') {
      this.faceNearestOpponent(this.activeUnit, this.enemies);
      this.actionPhase = 'move';
      this.selectedAction = null;
      this.selectedActionExplicit = false;
      this.calculateMovementRange();
      if (this.autoBattle) {
        this.scheduleTurn(() => { if (!this.isTacticsControlled(this.activeUnit)) this.runHeroAI(); }, 600);
      }
    } else {
      this.faceNearestOpponent(this.activeUnit, this.heroes);
      if (this.opponentControl === 'p2') {
        this.normalizeEnemyActions(this.activeUnit);
        this.actionPhase = 'move';
        this.selectedAction = null;
        this.selectedActionExplicit = false;
        this.calculateMovementRange();
      } else {
        this.actionPhase = 'enemy_ai';
        this.scheduleTurn(() => { if (!this.isTacticsControlled(this.activeUnit)) this.runEnemyAI(); }, 600);
      }
    }
  }

  calculateMovementRange() {
    const unit = this.activeUnit;
    // Returning from target selection never grants AP that were already spent.
    const range = Math.max(0, this.movementBudget - this.movementSpent);
    this.movementRange = this.getReachableCells(unit, range);
    if(this.glassMoves)markGlassMove(this);
  }

  getReachableCells(unit, range) {
    // Vertical route previews may request the full authored graph. Actual
    // commands still spend the finite movement budget at confirmation.
    const completeVerticalRoute = this.verticalTerrain && range === Number.POSITIVE_INFINITY;
    if (!unit || !this.isInsideGrid(unit.gridX, unit.gridY) || (!Number.isFinite(range) && !completeVerticalRoute) || range < 0) return [];
    if (this.scarabEncounter && unit.scarabHull) return [{ x: unit.gridX, y: unit.gridY, cost: 0 }];
    if (this.rexEncounter && unit === this.rexEncounter.body) return [{ x: unit.gridX, y: unit.gridY, cost: 0 }];
    if (this.isTacticsControlled(unit)) return [];
    if (this.verticalTerrain) return this.verticalTerrain.reachable(unit, range);
    const stopsMovement = getTacticsGuardStops(this, unit);
    const visited = new Set([`${unit.gridX},${unit.gridY}`]);
    const queue = [{ x: unit.gridX, y: unit.gridY, dist: 0 }];
    const cells = [{ x: unit.gridX, y: unit.gridY, cost: 0 }];

    while (queue.length > 0) {
      queue.sort((a, b) => a.dist - b.dist);
      const cell = queue.shift();
      if (cell.dist >= range) continue;

      [
        { x: cell.x + 1, y: cell.y },
        { x: cell.x - 1, y: cell.y },
        { x: cell.x, y: cell.y + 1 },
        { x: cell.x, y: cell.y - 1 }
      ].forEach(next => {
        const key = `${next.x},${next.y}`;
        if (visited.has(key) || !this.isInsideGrid(next.x, next.y)) return;
        if (this.scarabEncounter && unit.scarabCrew && next.x < 5) return;
        if (!this.canOccupyCell(unit, next.x, next.y)) return;

        const moveCost = this.getTileMoveCost(next.x, next.y, unit);
        const nextDist = cell.dist + moveCost;
        if (nextDist > range) return;
        visited.add(key);
        const reachable = { x: next.x, y: next.y, dist: nextDist };
        const guard = stopsMovement?.(reachable);
        cells.push(applyTacticsGuardStop({ x: reachable.x, y: reachable.y, cost: reachable.dist }, guard, range));
        if (!guard) queue.push(reachable);
      });
    }

    return cells;
  }

  getTileMoveCost(c, r, unit = null, surfaceId = null) {
    const tile = this.getTileAt(c, r, surfaceId);
    if (this.verticalTerrain) return tile ? this.verticalTerrain.moveCost(tile, unit) : Infinity;
    if (!tile) return 1;
    if (tile.type === 'high') return 2;
    if (tile.type === 'heavyCover') return 2;
    if (tile.type === 'hazard') {
      if (this.hazardsDisabled) return 1;
      return unit && this.enemies.includes(unit) ? 1 : 2;
    }
    if (tile.type === 'portalSpawn') return unit && this.enemies.includes(unit) ? 1 : 2;
    return 1;
  }

  calculateAttackRange() {
    if (this.sourceTacticsWave16.owns(this.activeUnit, this.selectedAction) && this.selectedAction) {
      this.attackRange = this.sourceTacticsWave16.actors.filter(unit => this.sourceTacticsWave16.resolution(this.activeUnit, unit, this.selectedAction).candidates.length)
        .map(unit => ({ x: unit.gridX, y: unit.gridY, surfaceId: unit.surfaceId, profile: this.getAttackProfile(this.activeUnit, this.selectedAction) }));
      return;
    }
    if (this.activeUnit && this.selectedAction && isValHealingBurstProfile(this.getAttackProfile(this.activeUnit, this.selectedAction))) {
      const unit = this.activeUnit, context = this.getValHealingResolution(unit, unit, this.selectedAction, this.activeUnitType);
      const units = context.candidates.length ? [unit, ...context.candidates.map(entry => entry.unit)] : [];
      this.attackRange = [...new Set(units)].map(target => ({ x: target.gridX, y: target.gridY, surfaceId: target.surfaceId, profile: context.profile }));
      return;
    }
    const guardOptions = getTacticsGuardOptions(this);
    if (guardOptions) { this.attackRange = guardOptions; return; }
    if (this.verticalTerrain) return this.verticalTerrain.attackRange();
    const unit = this.activeUnit;
    this.attackRange = [];
    if (!this.selectedAction || !this.isActiveCombatant(unit)) return;
    const support = getTacticsSupportProfile(unit, this.selectedAction);
    if (support) {
      for (let y = 0; y < this.rows; y++) for (let x = 0; x < this.cols; x++) {
        if (resolveTacticsSupport(this, unit, this.selectedAction, { gridX: x, gridY: y }).length) this.attackRange.push({ x, y, support: true });
      }
      return;
    }

    const profile = this.getAttackProfile(unit, this.selectedAction);
    if(!canUseOkarunAllOutWave17(unit,profile))return;
    const range = profile.range;
    if (this.selectedAction === 'defense') {
      this.attackRange.push({ x: unit.gridX, y: unit.gridY });
      return;
    }

    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        const target = { gridX: c, gridY: r };
        const dist = this.getAttackDistance(unit, target, profile);
        if (
          dist >= profile.minRange
          && dist <= range
          && this.isCellInAttackPattern(unit, target, profile)
          && this.hasLineOfSight(unit, target, this.selectedAction)
        ) {
          this.attackRange.push({ x: c, y: r, profile });
        }
      }
    }
  }

  getStableSourceActionDefinitionWave16(unit, actionType, definition) {
    if (!definition || !unit) return definition;
    const actor = unit._tacticsSourceUnit || unit, slot = actionType === 'enemy' ? 'simple' : actionType;
    const raw = actor[slot], content = JSON.stringify(definition);
    const definitions = this.sourceActionDefinitionsWave16.get(actor) || new Map();
    const cached = definitions.get(actionType);
    if (cached?.raw === raw && cached.content === content) return cached.definition;
    definitions.set(actionType, { raw, content, definition });
    this.sourceActionDefinitionsWave16.set(actor, definitions);
    return definition;
  }

  getActionDefinition(unit, actionType) {
    const source = this.sourceTacticsWave16.profile(unit, actionType);
    if (source) return this.getStableSourceActionDefinitionWave16(unit, actionType, source.sourceAbility);
    if (this.rexEncounter && actionType === 'rex_stinger' && this.heroes.some(hero => hero === unit || hero === unit._tacticsSourceUnit)) return REX_STINGER_ACTION;
    if (this.verticalTerrain) return this.getStableSourceActionDefinitionWave16(unit, actionType, this.verticalTerrain.definition(unit, actionType));
    if (!unit) return null;
    const authored = resolveCombatAbility(unit, actionType === 'enemy' ? 'simple' : actionType);
    if (isMaskedFeralSourceLoadoutProfile(authored)) {
      return this.getStableSourceActionDefinitionWave16(unit, actionType, authored.sourceAbility);
    }
    if (actionType === 'defense') return null;
    if (authored?.delivery === 'radial' || isTacticsPhaselockProfile(authored) || isValHealingBurstProfile(authored)) {
      return this.getStableSourceActionDefinitionWave16(unit, actionType, authored.sourceAbility);
    }
    return actionType === 'enemy' ? unit.simple || null : unit[actionType] || null;
  }

  /**
   * Normalize legacy `type`/`dmg` actions and opt-in tactical profiles behind
   * one contract used by range, preview, player input and AI.
   */
  getAttackProfile(unit = this.activeUnit, actionType = this.selectedAction || 'simple') {
    const source = this.sourceTacticsWave16.profile(unit, actionType);
    if (source) return this.verticalTerrain ? this.verticalTerrain.attackProfile(unit, actionType)
      : { ...source, ...unit?.tacticsAttacks?.[actionType], ...source.sourceAbility?.tactics };
    const support = getTacticsSupportProfile(unit, actionType);
    if (support) return support;
    if (this.verticalTerrain) return this.verticalTerrain.attackProfile(unit, actionType);
    const loadoutDefense = actionType === 'defense' && resolveCombatAbility(unit, 'defense');
    if (isMaskedFeralSourceLoadoutProfile(loadoutDefense)) {
      return { ...loadoutDefense, actionType, delivery: 'self', range: 0, minRange: 0, areaRadius: 0,
        axes: 1, directions: 4, pierceUnits: false, pierceObstacles: false,
        blocksOnUnits: false, requiresLineOfSight: false, maxTargets: 1 };
    }
    if (!unit || actionType === 'defense') {
      return {
        actionType,
        delivery: 'self',
        shape: 'single',
        range: 0,
        minRange: 0,
        areaRadius: 0,
        axes: 1,
        directions: 4,
        pierceUnits: false,
        pierceObstacles: false,
        blocksOnUnits: false,
        requiresLineOfSight: false,
        maxTargets: 1
      };
    }

    const authoredControl = resolveCombatAbility(unit, actionType === 'enemy' ? 'simple' : actionType);
    if(isOkarunAllOutProfileWave17(authoredControl)||isJadeGyrodiskProfileWave17(authoredControl)||isSourceBubbleCaptureProfileWave17(authoredControl)||isJadeInformationProfileWave17(authoredControl)||isMediGunProfileWave17(authoredControl)||isMelodyWave17(unit)){return {...authoredControl,actionType,range:Math.min(8,Math.max(1,Math.ceil((authoredControl.range||140)/140))),minRange:0,areaRadius:0,axes:1,directions:4,maxTargets:1,pierceUnits:false,pierceObstacles:false,blocksOnUnits:false,requiresLineOfSight:true};}
    if (isValHealingBurstProfile(authoredControl)) {
      return { ...authoredControl, actionType, range: Math.min(8, Math.max(1, Math.ceil(authoredControl.range / 140))),
        minRange: 0, areaRadius: 0, axes: 1, directions: 8, maxTargets: 8,
        pierceUnits: true, pierceObstacles: false, pierceTerrain: false, blocksOnUnits: false, requiresLineOfSight: true };
    }
    if (isTacticsPhaselockProfile(authoredControl)) {
      return { ...authoredControl, actionType, delivery: 'control', shape: 'single', targetSide: 'enemy',
        range: Math.min(8, Math.max(1, Math.ceil((authoredControl.range || 480) / 140))), minRange: 1,
        areaRadius: 0, axes: 1, directions: 8, maxTargets: 1, multiplier: 0,
        pierceUnits: false, pierceObstacles: false, pierceTerrain: false, blocksOnUnits: false,
        requiresLineOfSight: true, controlTurns: 1 };
    }
    const action = this.getActionDefinition(unit, actionType) || {};
    const profileSources = [
      unit.tacticsAttacks?.[actionType],
      typeof action.targeting === 'object' ? action.targeting : null,
      action.tactics,
      action.attackProfile,
      action.tacticsProfile
    ].filter(value => value && typeof value === 'object' && !Array.isArray(value));
    const explicit = Object.assign({}, ...profileSources);
    if (explicit.targeting && typeof explicit.targeting === 'object') {
      Object.assign(explicit, explicit.targeting);
    }
    const attackText = [
      action.type,
      action.name,
      unit.weaponType,
      unit.weapon,
      explicit.type,
      explicit.delivery,
      explicit.shape
    ].filter(Boolean).join(' ');
    const actionTypeText = String(action.type || '').toLowerCase();
    const explicitMelee = explicit.ranged === false
      || explicit.delivery === 'melee'
      || /melee|slash|blade|punch|kick|bite|claw|cqc|lunge/i.test(actionTypeText);
    const inferredRanged = explicit.ranged === true
      || explicit.delivery === 'ranged'
      || (!explicitMelee && ATTACK_TYPE_RANGED.test(attackText));
    const delivery = explicit.delivery === 'radial' ? 'radial' : explicitMelee ? 'melee' : inferredRanged ? 'ranged' : actionType === 'simple' ? 'melee' : 'ranged';

    let shape = explicit.shape
      || explicit.pattern
      || (typeof explicit.targeting === 'string' ? explicit.targeting : null)
      || (typeof action.targeting === 'string' ? action.targeting : null);
    if (!shape) {
      if (explicit.multiDirectional || explicit.axes > 1) shape = 'multiAxis';
      else if (explicit.directional) shape = 'directional';
      else if (ATTACK_TYPE_CONE.test(attackText)) shape = 'cone';
      else if (/melee_aoe/i.test(attackText)) shape = 'radial';
      else if (ATTACK_TYPE_AREA.test(attackText)) shape = 'area';
      else if (ATTACK_TYPE_LINE.test(attackText)) shape = 'line';
      else if (explicit.powerful || action.powerful) shape = 'line';
      else shape = 'single';
    }
    const shapeAliases = {
      aoe: 'area',
      zone: 'area',
      cross: 'multiAxis',
      multiaxis: 'multiAxis',
      multidirectional: 'multiAxis',
      multi_directional: 'multiAxis',
      ray: 'directional'
    };
    shape = shapeAliases[String(shape).toLowerCase()] || shape;
    if (delivery === 'radial') shape = 'radial';

    const role = actionType === 'enemy' ? this.getEnemyTacticsRole(unit) : null;
    const fallbackRange = actionType === 'enemy'
      ? this.getEnemyRoleRange(role, unit)
      : actionType === 'secondary'
        ? 3
        : actionType === 'special'
          ? 5
          : unit.isBoss
            ? 2
            : 1;
    const explicitRange = explicit.range ?? action.tacticsRange ?? action.range;
    let range = Math.max(0, Number.isFinite(Number(explicitRange)) ? Number(explicitRange) : fallbackRange);
    let areaRadius = Math.max(
      0,
      Number(explicit.areaRadius ?? explicit.radius ?? (shape === 'area' || shape === 'radial' ? 1 : 0)) || 0
    );
    if (shape === 'radial' && explicitRange === undefined) range = Math.max(1, areaRadius);
    if (delivery === 'radial') {
      range = Math.min(8, Math.max(1, Math.ceil(range / 140)));
      areaRadius = Math.min(range, Math.max(1, Math.ceil(areaRadius / 140)));
    }

    const powerful = !!(explicit.powerful ?? action.powerful);
    const inferredPierce = /pierc|penetrat|impale/i.test(attackText)
      || (shape === 'line' && actionType === 'special');
    const pierceUnits = explicit.pierceUnits
      ?? explicit.penetratesUnits
      ?? explicit.pierce
      ?? action.pierceUnits
      ?? action.pierce
      ?? inferredPierce;
    const explicitMaxTargets = Number(explicit.maxTargets ?? action.maxTargets);
    const naturallyMultiTarget = ['area', 'radial', 'cone', 'multiAxis'].includes(shape);
    const piercingLine = ['line', 'directional'].includes(shape) && (pierceUnits || powerful);
    const maxTargets = Number.isFinite(explicitMaxTargets) && explicitMaxTargets > 0
      ? Math.round(explicitMaxTargets)
      : naturallyMultiTarget || piercingLine
        ? Number.POSITIVE_INFINITY
        : 1;
    const requestedMinRange = explicit.minRange ?? (shape === 'radial' ? 0 : 1);
    const minRange = Number.isFinite(Number(requestedMinRange))
      ? Math.max(0, Number(requestedMinRange))
      : 1;
    const requestedAxes = Math.max(1, Math.min(8, Math.round(Number(explicit.axes) || 3)));
    // A discrete grid cannot split an even cone evenly around its aimed ray
    // while keeping that ray in the footprint. Normalize 2/4/6 to the next
    // odd count so both sides receive the same number of rays.
    const axes = ['cone', 'multiAxis'].includes(shape)
      && requestedAxes < COMPASS_DIRECTIONS.length
      && requestedAxes % 2 === 0
      ? requestedAxes + 1
      : requestedAxes;

    return {
      ...explicit,
      actionType,
      delivery,
      shape,
      range,
      minRange,
      areaRadius,
      axes,
      directions: explicit.directions === 4 || explicit.allowDiagonal === false ? 4 : 8,
      pierceUnits: !!pierceUnits,
      pierceObstacles: !!(explicit.pierceObstacles ?? explicit.penetratesObstacles),
      blocksOnUnits: explicit.blocksOnUnits
        ?? (
          delivery === 'melee'
          && !pierceUnits
          && !powerful
          && ['single', 'directional', 'line'].includes(shape)
        ),
      requiresLineOfSight: explicit.requiresLineOfSight ?? (explicit.lineOfSight !== false),
      maxTargets,
      powerful
    };
  }

  getActionRange(actionType, unit = this.activeUnit) {
    return this.getAttackProfile(unit, actionType).range;
  }

  getAttackDistance(from, to, profile) {
    if (this.verticalTerrain) return this.verticalTerrain.attackDistance(from, to, profile);
    const dx = Math.abs((to.gridX ?? to.x) - (from.gridX ?? from.x));
    const dy = Math.abs((to.gridY ?? to.y) - (from.gridY ?? from.y));
    if (profile.delivery === 'radial' || isValHealingBurstProfile(profile)) return Math.hypot(dx, dy);
    return ['line', 'directional', 'cone', 'multiAxis'].includes(profile.shape)
      ? Math.max(dx, dy)
      : dx + dy;
  }

  isCellInAttackPattern(from, to, profile) {
    if (this.verticalTerrain && (to.gridX ?? to.x) === (from.gridX ?? from.x)
      && (to.gridY ?? to.y) === (from.gridY ?? from.y) && to.surfaceId !== from.surfaceId) {
      return profile.delivery !== 'melee';
    }
    const dx = (to.gridX ?? to.x) - (from.gridX ?? from.x);
    const dy = (to.gridY ?? to.y) - (from.gridY ?? from.y);
    if (dx === 0 && dy === 0) return profile.minRange === 0;
    if (!['line', 'directional', 'cone', 'multiAxis'].includes(profile.shape)) return true;
    const cardinal = dx === 0 || dy === 0;
    const diagonal = Math.abs(dx) === Math.abs(dy);
    return cardinal || (profile.directions === 8 && diagonal);
  }

  /**
   * Shared attack eligibility check for previews, threat overlays and AI.
   * Keeping it centralized prevents CPU units from ignoring directional,
   * minimum-range or unit-blocking rules used by player attacks.
   */
  canAttackCell(from, to, actionTypeOrProfile = 'simple') {
    if (!from || !to || this.isTacticsControlled(from) || !this.isInsideGrid(from.gridX ?? from.x, from.gridY ?? from.y) || !this.isInsideGrid(to.gridX ?? to.x, to.gridY ?? to.y)) return false;
    const profile = typeof actionTypeOrProfile === 'object'
      ? actionTypeOrProfile
      : this.getAttackProfile(from, actionTypeOrProfile);
    if(!canUseOkarunAllOutWave17(from,profile))return false;
    if(isMelodyWave17(from)&&profile.sourceGoldenLuteWave17===true&&!this.getSourceGoldenLuteMoveDestinationWave17(from,to))return false;
    if (isTacticsPhaselockProfile(profile) && (!(from.currentHp > 0)
      || to.currentHp !== undefined && !this.isTacticsControlTargetEligible(to))) return false;
    if (isSourceControlProfileWave16(profile) && to.currentHp !== undefined && !isSourceControlTargetEligibleWave16(profile, to)) return false;
    const distance = this.getAttackDistance(from, to, profile);
    return distance >= profile.minRange
      && distance <= profile.range
      && this.isCellInAttackPattern(from, to, profile)
      && this.hasLineOfSight(from, to, profile);
  }

  /**
   * Find a legal target cell whose resolved footprint actually includes the
   * requested unit. This lets AI place splash/radial attacks on empty cells
   * instead of testing only the victim's own cell.
   */
  getAttackAnchorForTarget(attacker, target, actionType = 'simple', attackerType = 'hero') {
    if (this.verticalTerrain) return this.verticalTerrain.anchorFor(attacker, target, actionType, attackerType);
    if (!attacker || !target) return null;
    const targetX = target.gridX ?? target.x;
    const targetY = target.gridY ?? target.y;
    const profile = this.getAttackProfile(attacker, actionType);
    const candidates = [];
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        candidates.push({ gridX: c, gridY: r });
      }
    }
    // Prefer a direct hit, then the closest legal splash anchor.
    candidates.sort((a, b) => {
      const distanceDelta = Math.abs(a.gridX - targetX) + Math.abs(a.gridY - targetY)
        - Math.abs(b.gridX - targetX) - Math.abs(b.gridY - targetY);
      if (distanceDelta !== 0) return distanceDelta;
      if (a.gridY !== b.gridY) return a.gridY - b.gridY;
      return a.gridX - b.gridX;
    });
    return candidates.find(anchor => (
      this.canAttackCell(attacker, anchor, profile)
      && this.getAttackTargets(attacker, anchor, actionType, attackerType)
        .some(entry => entry.unit === target)
    )) || null;
  }

  getActionBaseDamage(attacker, actionType) {
    if (this.sourceTacticsWave16.owns(attacker, actionType) || this.verticalTerrain) {
      const profile = this.getAttackProfile(attacker, actionType);
      return profile.effect === 'damage' ? (attacker.stats?.atk ?? attacker.atk ?? 0) * profile.multiplier : 0;
    }
    const authored = resolveCombatAbility(attacker, actionType === 'enemy' ? 'simple' : actionType);
    if (isMaskedFeralSourceLoadoutProfile(authored)) {
      return authored.effect === 'damage' ? (attacker.stats?.atk ?? attacker.atk ?? 0) * authored.multiplier : 0;
    }
    if (isValHealingBurstProfile(authored)) return 0;
    if (isTacticsPhaselockProfile(authored)) return 0;
    if (authored?.delivery === 'radial') return authored.effect === 'damage' ? (attacker.atk || 10) * authored.multiplier : 0;
    if (!attacker) return 0;
    if (this.rexEncounter && actionType === 'rex_stinger') return 140 + (attacker.stats?.atk ?? 0);
    const attack = attacker.stats?.atk ?? attacker.atk ?? 0;
    if (actionType === 'secondary') return attack * (attacker.secondary?.dmg ?? 1.35);
    if (actionType === 'special') return attack * (attacker.special?.dmg ?? 1.7);
    return attack * (attacker.simple?.dmg ?? 1);
  }

  selectAction(actionType) {
    if (actionType === 'release-possession' && !this.paused && this.sourceTacticsWave16.proxy) { this.endActiveTurn(); return true; }
    if (this.sourceTacticsWave16.proxy?.body === this.activeUnit && !['attack', 'basic', 'simple'].includes(actionType)) return false;
    if (this.sourceTacticsWave16.action || this.paused && this.sourceTacticsWave16.owns(this.activeUnit)) return false;
    if (this.isTacticsControlled(this.activeUnit)) return false;
    if (this.verticalTerrain && (this.paused || this.actionPhase === 'moving')) return false;
    if (this.verticalTerrain && (!this.activeUnit || this.activeUnit.currentHp <= 0)) return false;
    if (this.sourceScene && !['guard','defense'].includes(actionType)) return false;
    if (actionType === 'rex_stinger') return this.selectRexStingerTarget();
    const isHumanTurn = this.activeUnitType === 'hero'
      || (this.opponentControl === 'p2' && this.activeUnitType === 'enemy');
    if (!this.canCommandActiveUnit() || !isHumanTurn) return false;
    const aliases = {
      attack: 'simple',
      basic: 'simple',
      simple: 'simple',
      strong: 'secondary',
      heavy: 'secondary',
      secondary: 'secondary',
      special: 'special',
      guard: 'defense',
      defense: 'defense'
    };
    const selected = aliases[actionType];
    if (!selected) return false;
    // A removed skill must not be mistaken for a successful cancel/reselection.
    if (!this.activeUnit?.[selected]) return false;
    // A second click on the selected action is an explicit cancel while no
    // target has confirmed it.
    if (
      this.actionPhase === 'action'
      && this.selectedAction === selected
      && this.selectedActionExplicit
    ) {
      return this.cancelSelectedAction();
    }
    const unit = this.activeUnitType === 'enemy'
      ? this.normalizeEnemyActions(this.activeUnit)
      : this.activeUnit;
    if (!unit?.[selected]) return false;
    if (selected !== 'defense' && !getTacticsSupportProfile(unit, selected)
      && !canUseTacticsAttack(this, unit, selected)) return false;
    if (selected === 'secondary' && (!Number.isFinite(unit.cooldown) || unit.cooldown > 0)) return false;
    if (getBlackPearlSourceAmmunition(unit, selected) && unit.sourceAmmoRemaining <= 0) return false;
    if (selected === 'special' && (!Number.isFinite(unit.specialCharge) || unit.specialCharge < 100)) return false;
    this.selectedAction = selected;
    this.verticalTerrain?.clearArrivalOrder();
    this.selectedActionExplicit = true;
    if (this.actionPhase === 'move') {
      this.actionPhase = 'action';
      this.movementRange = [];
    }
    this.calculateAttackRange();
    if (this.verticalTerrain && this.attackRange[0]?.guard) this.selectTerrainSurface(unit.surfaceId);
    return true;
  }

  cancelSelectedAction() {
    const isHumanTurn = this.activeUnitType === 'hero'
      || (this.opponentControl === 'p2' && this.activeUnitType === 'enemy');
    if (!this.canCommandActiveUnit() || !isHumanTurn || this.actionPhase !== 'action') return false;
    this.selectedAction = null;
    this.selectedActionExplicit = false;
    this.attackRange = [];
    this.actionPhase = 'move';
    this.calculateMovementRange();
    return true;
  }

  getFacingVector(unit) {
    return getGridFacingVector(unit);
  }

  getFacingBonus(attacker, defender) {
    return getGridFacingBonus(attacker, defender);
  }

  getTerrainDamageModifier(attacker, defender) {
    if (this.verticalTerrain) return this.verticalTerrain.heightModifier(attacker, defender);
    const attackerTile = this.getTileAt(attacker?.gridX, attacker?.gridY);
    const defenderTile = this.getTileAt(defender?.gridX, defender?.gridY);
    let multiplier = 1;
    const labels = [];
    if (attackerTile?.type === 'high' && defenderTile?.type !== 'high') {
      multiplier += 0.15;
      labels.push('HIGH');
    }
    if (!this.hazardsDisabled && attackerTile?.type === 'hazard') {
      multiplier -= 0.12;
      labels.push('RISK');
    }
    return { multiplier: Math.max(0.65, multiplier), labels };
  }

  getCellsOnLine(from, to) {
    if (!from || !to || !this.isInsideGrid(from.gridX ?? from.x, from.gridY ?? from.y)
      || !this.isInsideGrid(to.gridX ?? to.x, to.gridY ?? to.y)) return [];
    let x0 = Math.round(from.gridX ?? from.x);
    let y0 = Math.round(from.gridY ?? from.y);
    const x1 = Math.round(to.gridX ?? to.x);
    const y1 = Math.round(to.gridY ?? to.y);
    const cells = [];
    const dx = Math.abs(x1 - x0);
    const sx = x0 < x1 ? 1 : -1;
    const dy = -Math.abs(y1 - y0);
    const sy = y0 < y1 ? 1 : -1;
    let error = dx + dy;

    while (!(x0 === x1 && y0 === y1)) {
      const twiceError = 2 * error;
      if (twiceError >= dy) {
        error += dy;
        x0 += sx;
      }
      if (twiceError <= dx) {
        error += dx;
        y0 += sy;
      }
      cells.push({ x: x0, y: y0 });
    }
    return cells;
  }

  hasLineOfSight(from, to, actionType = 'simple') {
    if (!from || !to || !this.isInsideGrid(from.gridX, from.gridY) || !this.isInsideGrid(to.gridX, to.gridY)) return false;
    if (this.verticalTerrain) return this.verticalTerrain.lineOfSight(from, to, actionType);
    const sx = from.gridX;
    const sy = from.gridY;
    const tx = to.gridX;
    const ty = to.gridY;
    if (sx === tx && sy === ty) return true;

    const profile = typeof actionType === 'object'
      ? actionType
      : this.getAttackProfile(from, actionType);
    if (!profile.requiresLineOfSight) return true;

    const targetEntry = this.getUnitAtCell(tx, ty);
    const intermediateCells = this.getCellsOnLine(from, to).slice(0, -1);
    for (const cell of intermediateCells) {
      const blockingObstacle = this.obstacles.some(
        obstacle => obstacle.hp > 0 && obstacle.gridX === cell.x && obstacle.gridY === cell.y
      );
      if (!profile.pierceObstacles && (blockingObstacle || this.isBlockedTile(cell.x, cell.y))) return false;

      if (profile.blocksOnUnits && !profile.pierceUnits) {
        const blockingCharacter = [
          ...this.heroes,
          ...this.enemies,
          ...(this.escortUnit?.currentHp > 0 ? [this.escortUnit] : [])
        ].some(unit => (
          unit !== targetEntry?.unit
          && unit !== from
          && unit !== from._tacticsSourceUnit
          && this.unitOccupiesCell(unit, cell.x, cell.y)
        ));
        if (blockingCharacter) return false;
      }
    }

    return true;
  }

  getCoverReduction(attacker, defender, actionType = 'simple') {
    if (this.verticalTerrain) return this.verticalTerrain.coverReduction(attacker, defender, actionType);
    if (!attacker || !defender || defender.type === 'barrier' || defender.type === 'barrel') return 0;
    if (attacker.gridX === undefined || defender.gridX === undefined) return 0;
    if (actionType === 'special') return 0.15;

    const dist = Math.abs(attacker.gridX - defender.gridX) + Math.abs(attacker.gridY - defender.gridY);
    if (dist <= 1) return 0;

    const adjacentBarriers = this.obstacles.filter(o => {
      if (o.hp <= 0 || o.type !== 'barrier') return false;
      const barrierDist = Math.abs(o.gridX - defender.gridX) + Math.abs(o.gridY - defender.gridY);
      if (barrierDist !== 1) return false;
      const attackerToBarrier = Math.abs(attacker.gridX - o.gridX) + Math.abs(attacker.gridY - o.gridY);
      return attackerToBarrier < dist || o.gridX === defender.gridX || o.gridY === defender.gridY;
    });

    const defenderTile = this.getTileAt(defender.gridX, defender.gridY);
    const tileCover = defenderTile?.type === 'heavyCover' ? 0.35 : defenderTile?.type === 'lightCover' ? 0.2 : 0;
    const heightCover = defenderTile?.type === 'high' && attacker.gridY > defender.gridY ? 0.12 : 0;
    return Math.max(adjacentBarriers.length > 0 ? 0.35 : 0, tileCover, heightCover);
  }

  applySourceAmbientDamageWave16(unit, amount, { floor = 0, kind = 'status' } = {}) {
    if (this.paused || this.disposed || this.gameOver || !(unit?.currentHp > 0)) return 0;
    const damage = Math.min(Math.max(0, unit.currentHp - floor), Math.max(0, Math.round(amount)));
    if (!(damage > 0)) return 0;
    const hp = unit.currentHp;
    if (this.applyEncounterDamage(unit, damage, { kind, silent: true })) return Math.max(0, hp - unit.currentHp);
    const ambient = { id: `tactics-ambient:${kind}`, battleId: `tactics-ambient:${kind}`, currentHp: 1, gridX: unit.gridX, gridY: unit.gridY };
    if (this.sourceTacticsWave16.intercept(unit, ambient, damage, { sourceDeliveryWave16: 'status' })) return 0;
    unit.currentHp = Math.max(floor, unit.currentHp - damage);
    if (unit.currentHp < hp) noteSourceDamageWave16(unit);
    if (hp > 0 && unit.currentHp <= 0) { unit.state = 'dead'; this.invalidateActorActions(unit); }
    return hp - unit.currentHp;
  }

  applyStartTileEffect(unit, arrived = false, stationary = false) {
    if (!unit || unit.currentHp <= 0 || unit.terrainMotion || this.paused || this.gameOver || this.disposed) return;
    if (this.scarabEncounter && this.heroes.includes(unit)) this.updateTacticsObjective();
    const tile = this.getTileAt(unit.gridX, unit.gridY, unit.surfaceId);
    if (!tile) return;
    const { x: px, y: py } = this.gridToScreen(unit.gridX, unit.gridY, true, unit.surfaceId);
    // Confirming our current tile can deliver an objective, but cancelling
    // targeting and choosing it again must not repeat healing or damage.
    if (!stationary && tile.type === 'hazard' && !this.hazardsDisabled) {
      this.applySourceAmbientDamageWave16(unit, 6, { floor: unit.isBoss ? 1 : 0, kind: 'tile-hazard' });
      this.particles.add(px, py - 18, 0, -1, '#ff5b5b', 10, 40, 'text', 'DANGER');
    }
    if (!stationary && tile.type === 'heal' && this.heroes.includes(unit)) {
      const gained = applyCombatHealing(unit, 8);
      if (gained > 0) this.particles.add(px, py - 18, 0, -1, '#2ecc71', 10, 40, 'text', `+${gained} HP`);
    }
    if (campaignKind(this)) {
      if (arrived) activateCampaignTile(this, tile, unit);
      return;
    }
    if (arrived && this.sectorObjective && this.heroes.includes(unit)) {
      this.sectorObjective.arrive(this, unit, tile);
    }
    if (tile.type === 'portalSpawn' && this.heroes.includes(unit)) {
      const key = this.verticalTerrain ? tile.id : `${tile.x},${tile.y}`;
      if (!this.sealedPortalKeys.has(key)) {
        this.sealedPortalKeys.add(key);
        this.objectiveEvents++;
        this.particles.add(px, py - 18, 0, -1, '#b56dff', 10, 45, 'text', 'PORTAIL SCELLE');
        this.updateTacticsObjective();
      }
    }
    const recovery = this.battlefield.recovery;
    if (this.objective === 'artifact' && recovery) {
      // A reserved destination and a unit waiting on it at turn start are
      // not commands. Confirming the occupied tile is a valid delivery.
      if (!arrived || !this.heroes.includes(unit)) return;
      if (tile.id === recovery.destination.surfaceId && this.isRecoveryReady()) {
        this.recoveryDelivered = true;
        this.objectiveEvents++;
        this.particles.add(px, py - 18, 0, -1, '#72ffe0', 10, 45, 'text', '✓');
        this.updateTacticsObjective();
        return;
      }
    }
    if (tile.type === 'artifact' && this.heroes.includes(unit) && this.objective === 'artifact') {
      const key = this.verticalTerrain ? tile.id : `${tile.x},${tile.y}`;
      if (!this.collectedArtifactKeys.has(key)) {
        this.collectedArtifactKeys.add(key);
        this.objectiveEvents++;
        this.particles.add(px, py - 18, 0, -1, '#ffeb3b', 10, 45, 'text', recovery ? tile.label : 'ARTEFACT');
        this.updateTacticsObjective();
      }
    }
  }

  isRecoveryReady() {
    return this.objective === 'artifact' && !!this.battlefield.recovery
      && this.battlefield.recovery.sites.every(site => this.collectedArtifactKeys.has(site.surfaceId));
  }

  getDamageModifiers(attacker, defender, actionType = 'simple', ignoreCover = false) {
    const obstacle = this.protectedArtifacts.includes(defender) || ['barrier', 'barrel', 'objective'].includes(defender?.type);
    const buff = getCombatEventDamageMultiplier(attacker) * getTacticsSupportDamageMultiplier(attacker);
    const facing = ignoreCover || obstacle || actionType === 'special' ? { bonus: 0, label: null } : this.getFacingBonus(attacker, defender);
    const terrain = ignoreCover || obstacle ? { multiplier: 1, labels: [] } : this.getTerrainDamageModifier(attacker, defender);
    const cover = ignoreCover || obstacle ? 0 : this.getCoverReduction(attacker, defender, actionType);
    const defense = obstacle ? 0 : Math.max(0, Math.min(0.3, getEffectiveCombatDefense(defender, attacker) / 100));
    const activeGuard = getTacticsPersonalGuard(attacker, defender);
    const guard = obstacle ? 0 : Math.max(activeGuard, getTacticsSupportGuard(defender));
    return { obstacle, cover, defense, guard, facing, terrain,
      multiplier: buff * (1 - guard) * (1 - cover) * (1 + facing.bonus) * terrain.multiplier * (1 - defense) };
  }

  getDamagePreview(attacker, defender, actionType = 'simple', projectedDefender = defender, projectedAttacker = attacker) {
    if (hasStockUberProtectionWave17(defender, [...this.heroes, ...this.enemies], (a, b) => this.heroes.includes(a) === this.heroes.includes(b))) return { damage: 0, min: 0, max: 0, cover: 0, defense: 0, invulnerable: true };
    if (!this.sourceTacticsWave16.owns(attacker, actionType) && getTacticsSupportProfile(attacker, actionType)) {
      const entry = resolveTacticsSupport(this, attacker, actionType, defender).find(item => item.unit === defender);
      return { damage: 0, cover: 0, defense: 0, effect: entry?.effect, healing: entry?.amount || 0, cleanses: entry?.cleanses || [] };
    }
    if (this.medicSupport?.protects(defender, attacker)
      && [...this.heroes, ...this.enemies].includes(attacker) && attacker !== defender) {
      return { damage: 0, min: 0, max: 0, cover: 0, defense: 0, invulnerable: true };
    }
    if (getBlackPearlSourceAmmunition(attacker, actionType) && attacker.sourceAmmoRemaining <= 0) {
      return { damage: 0, cover: 0, defense: 0, ammunitionDepleted: true };
    }
    if ((this.rexEncounter && defender === this.rexEncounter.body && actionType !== 'rex_stinger')
      || (this.scarabEncounter && defender === this.scarabEncounter.hull)) {
      return { damage: 0, cover: 0, defense: 0, invulnerable: true };
    }
    const base = this.getActionBaseDamage(attacker, actionType);
    const modifiers = this.getDamageModifiers(projectedAttacker, projectedDefender, actionType);
    const hp = modifiers.obstacle ? defender?.hp : projectedDefender?.currentHp ?? defender?.currentHp;
    if (!Number.isFinite(base) || base < 0 || !Number.isFinite(hp) || hp <= 0) return { damage: 0, cover: 0, defense: 0 };
    const amount = variance => Math.min(hp, modifiers.obstacle ? Math.max(0, Math.round(base * modifiers.multiplier))
      : previewBattleItemDamage(defender, Math.round(base * modifiers.multiplier * variance)));
    return { ...modifiers, damage: amount(1), min: amount(0.9), max: amount(1.1) };
  }

  getEnemyThreatMap() {
    if (this.verticalTerrain) return this.verticalTerrain.threats();
    const threatMap = new Map();
    this.enemyThreatCells = new Map();
    this.enemies.forEach(enemy => {
      if (enemy.currentHp <= 0) return;
      const profile = this.getAttackProfile(enemy, 'enemy');
      const threatenedCells = new Map();
      if (this.rexEncounter && enemy === this.rexEncounter.body) {
        (getRexAttackIntent(this.rexEncounter)?.cells || []).forEach(cell => threatenedCells.set(`${cell.x},${cell.y}`, cell));
      } else for (let r = 0; r < this.rows; r++) {
        for (let c = 0; c < this.cols; c++) {
          const target = { gridX: c, gridY: r };
          if (!this.canAttackCell(enemy, target, profile)) continue;
          this.getAttackThreatCellsForAnchor(enemy, target, 'enemy', 'enemy').forEach(cell => {
            threatenedCells.set(`${cell.x},${cell.y}`, cell);
          });
        }
      }
      // Count each enemy once per impacted cell even when several AoE target
      // anchors overlap the same footprint.
      threatenedCells.forEach(cell => {
        const key = `${cell.x},${cell.y}`;
        const current = threatMap.get(key) || { ...cell, count: 0 };
        current.count += 1;
        threatMap.set(key, current);
      });
      this.enemyThreatCells.set(enemy, threatenedCells);
    });
    return threatMap;
  }

  getPerspectiveScaleAtRow(rowCoordinate) {
    const depth = Math.max(0, Math.min(1, rowCoordinate / Math.max(1, this.rows)));
    return 1 + this.perspectiveSpread * depth;
  }

  getPerspectivePoint(columnCoordinate, rowCoordinate) {
    const boardTopWidth = this.cols * this.cellW;
    const scale = this.getPerspectiveScaleAtRow(rowCoordinate);
    const centerX = this.gridStartX + boardTopWidth / 2;
    const left = centerX - boardTopWidth * scale / 2;
    return {
      x: left + columnCoordinate * this.cellW * scale,
      y: this.gridStartY + rowCoordinate * this.cellH
    };
  }

  getCellPolygon(gridX, gridY, inset = 0, surfaceId = null) {
    if (this.verticalTerrain) return this.verticalTerrain.polygon(gridX, gridY, inset, surfaceId);
    const points = [
      this.getPerspectivePoint(gridX, gridY),
      this.getPerspectivePoint(gridX + 1, gridY),
      this.getPerspectivePoint(gridX + 1, gridY + 1),
      this.getPerspectivePoint(gridX, gridY + 1)
    ];
    if (!(inset > 0)) return points;
    const center = points.reduce(
      (acc, point) => ({ x: acc.x + point.x / points.length, y: acc.y + point.y / points.length }),
      { x: 0, y: 0 }
    );
    const ratio = Math.min(0.38, inset / Math.max(1, Math.min(this.cellW, this.cellH)));
    return points.map(point => ({
      x: point.x + (center.x - point.x) * ratio,
      y: point.y + (center.y - point.y) * ratio
    }));
  }

  getCellBounds(gridX, gridY, inset = 0, surfaceId = null) {
    const polygon = this.getCellPolygon(gridX, gridY, inset, surfaceId);
    const xs = polygon.map(point => point.x);
    const ys = polygon.map(point => point.y);
    return {
      left: Math.min(...xs),
      right: Math.max(...xs),
      top: Math.min(...ys),
      bottom: Math.max(...ys),
      width: Math.max(...xs) - Math.min(...xs),
      height: Math.max(...ys) - Math.min(...ys)
    };
  }

  tracePolygonPath(ctx, points) {
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    points.slice(1).forEach(point => ctx.lineTo(point.x, point.y));
    ctx.closePath();
  }

  traceCellPath(ctx, gridX, gridY, inset = 0, surfaceId = null) {
    const polygon = this.getCellPolygon(gridX, gridY, inset, surfaceId);
    if (polygon.length) this.tracePolygonPath(ctx, polygon);
  }

  getBoardPolygon() {
    return [
      this.getPerspectivePoint(0, 0),
      this.getPerspectivePoint(this.cols, 0),
      this.getPerspectivePoint(this.cols, this.rows),
      this.getPerspectivePoint(0, this.rows)
    ];
  }

  getBoardBounds() {
    const polygon = this.verticalTerrain
      ? this.terrain.surfaces.flatMap(surface => this.verticalTerrain.polygon(surface.x, surface.y, 0, surface.id))
      : this.getBoardPolygon();
    const xs = polygon.map(point => point.x);
    const ys = polygon.map(point => point.y);
    return {
      left: Math.min(...xs),
      right: Math.max(...xs),
      top: Math.min(...ys),
      bottom: Math.max(...ys),
      width: Math.max(...xs) - Math.min(...xs),
      height: Math.max(...ys) - Math.min(...ys)
    };
  }

  gridToScreen(gridX, gridY, centered = true, surfaceId = null) {
    if (this.verticalTerrain) return this.verticalTerrain.position(gridX, gridY,
      typeof centered === 'string' ? centered : surfaceId, typeof centered === 'string' ? true : centered);
    return this.getPerspectivePoint(
      gridX + (centered ? 0.5 : 0),
      gridY + (centered ? 0.5 : 0)
    );
  }

  screenToGrid(screenX, screenY) {
    if (this.verticalTerrain) return this.verticalTerrain.pick(screenX, screenY);
    const rowCoordinate = (screenY - this.gridStartY) / this.cellH;
    const boardTopWidth = this.cols * this.cellW;
    const scale = this.getPerspectiveScaleAtRow(rowCoordinate);
    const centerX = this.gridStartX + boardTopWidth / 2;
    const left = centerX - boardTopWidth * scale / 2;
    return {
      x: Math.floor((screenX - left) / (this.cellW * scale)),
      y: Math.floor(rowCoordinate)
    };
  }

  getUnitScreenPosition(gridX, gridY, surfaceId = null) {
    if (this.verticalTerrain) return this.verticalTerrain.position(gridX, gridY, surfaceId, true);
    return this.getPerspectivePoint(gridX + 0.5, gridY + 0.78);
  }

  getUnitRenderScale(gridY) {
    const depth = Math.max(0, Math.min(1, (gridY + 0.5) / Math.max(1, this.rows)));
    const density = this.battlefield?.campaignKind ? Math.max(0.62, Math.min(1, this.baseCellH / 57))
      : this.sourceTacticsSector ? Math.max(0.64, Math.min(1, this.baseCellH / 34)) : 1;
    return this.cameraZoom * (0.82 + depth * 0.22) * density;
  }

  getCameraState() {
    return {
      zoom: this.cameraZoom,
      panX: this.gridStartX - this.baseGridStartX,
      panY: this.gridStartY - this.baseGridStartY
    };
  }

  getTerrainViewState() {
    const view=this.verticalTerrain?.viewState() || {vertical:false};
    const c=this.glassMoves;
    if(!view.vertical||!c)return view;
    const target=this.activeUnitType==='hero' && this.actionPhase==='move' && !this.autoBattle && c.cell;
    return {...view,glass:{count:c.count,path:c.path,cell:target?.surfaceId || null,
      coordinate:target?String.fromCharCode(65+target.x)+(target.y+1):null}};
  }

  inspectGlassMove(surfaceId,turn){
    if(!this.verticalTerrain || !surfaceId || this.glassMoves?.cell?.surfaceId!==surfaceId ||
      turn!==this.turnSerial || this.activeUnitType!=='hero' || this.actionPhase!=='move' ||
      this.autoBattle || !this.canCommandActiveUnit())return false;
    if(!this.verticalTerrain.isVisible(surfaceId))this.setTerrainLevel(null);
    return this.selectTerrainSurface(surfaceId);
  }

  drawDedicatedEnvironment(ctx, animTime, reducedMotion = false) {
    return drawTacticsEnvironment(ctx, {
      battlefield: this.battlefield, width: this.width, height: this.height,
      universe: this.stage.universe, forceBaseArena: this.stage.forceBaseArena,
      dlcSuppressedArena: this.stage.dlcSuppressedArena,
      animTime, reducedMotion, camera: this.getCameraState()
    });
  }

  selectTerrainSurface(id) { return this.verticalTerrain?.select(id) || false; }
  selectArrivalGuard(id, destination, turn) {
    return this.selectArrivalOrder(id, destination, turn);
  }
  selectArrivalOrder(id, destination, turn) {
    return this.verticalTerrain?.selectArrivalOrder(id, destination, turn) || false;
  }
  cycleSelectedSurface(direction) { return this.verticalTerrain?.cycleSurface(direction) || false; }
  setTerrainLevel(level) { return this.verticalTerrain?.setLevel(level) || false; }
  cycleTerrainLevel(direction) { return this.verticalTerrain?.cycleLevel(direction) || false; }
  isTerrainSurfaceVisible(id) { return this.verticalTerrain ? this.verticalTerrain.isVisible(id) : true; }
  handleSurfaceClick(id) {
    const surface = this.verticalTerrain?.surface(id);
    return surface ? this.handleCellClick(surface.x, surface.y, surface.id) : { handled: false, reason: 'unknown-surface' };
  }

  clampCamera() {
    const bounds = this.getBoardBounds();
    const visibleEdgeX = Math.min(88, bounds.width / 2);
    const visibleEdgeY = Math.min(64, bounds.height / 2);
    if (bounds.right < visibleEdgeX) this.gridStartX += visibleEdgeX - bounds.right;
    if (bounds.left > this.width - visibleEdgeX) this.gridStartX -= bounds.left - (this.width - visibleEdgeX);
    if (bounds.bottom < visibleEdgeY) this.gridStartY += visibleEdgeY - bounds.bottom;
    if (bounds.top > this.height - visibleEdgeY) this.gridStartY -= bounds.top - (this.height - visibleEdgeY);
  }

  syncActorsToCamera() {
    [...this.heroes, ...this.enemies].forEach(unit => {
      const rendered = this.verticalTerrain && unit.terrainRenderPosition;
      const screen = rendered
        ? this.verticalTerrain.project(rendered.x + 0.5, rendered.y + 0.5, rendered.z)
        : this.getUnitScreenPosition(unit.gridX, unit.gridY, unit.surfaceId);
      unit.x = screen.x;
      unit.y = screen.y;
    });
    if (this.escortUnit) {
      const rendered = this.verticalTerrain && this.escortUnit.terrainRenderPosition;
      const screen = rendered
        ? this.verticalTerrain.project(rendered.x + 0.5, rendered.y + 0.5, rendered.z)
        : this.getUnitScreenPosition(this.escortUnit.gridX, this.escortUnit.gridY, this.escortUnit.surfaceId);
      this.escortUnit.x = screen.x;
      this.escortUnit.y = screen.y;
    }
  }

  panCameraBy(deltaX, deltaY) {
    if (!Number.isFinite(deltaX) || !Number.isFinite(deltaY)) return this.getCameraState();
    this.gridStartX += deltaX;
    this.gridStartY += deltaY;
    this.clampCamera();
    this.syncActorsToCamera();
    return this.getCameraState();
  }

  zoomCameraAt(factor, anchorX = this.width / 2, anchorY = this.height / 2) {
    if (this.verticalTerrain) return this.verticalTerrain.zoomAt(factor, anchorX, anchorY);
    if (!Number.isFinite(factor) || factor <= 0) return this.getCameraState();
    const previousCellW = this.cellW;
    const previousCellH = this.cellH;
    const boardYAtAnchor = (anchorY - this.gridStartY) / previousCellH;
    const previousBoardWidth = this.cols * previousCellW;
    const previousScale = this.getPerspectiveScaleAtRow(boardYAtAnchor);
    const previousLeft = this.gridStartX + previousBoardWidth / 2 - previousBoardWidth * previousScale / 2;
    const boardXAtAnchor = (anchorX - previousLeft) / (previousCellW * previousScale);
    const nextZoom = Math.max(
      this.minCameraZoom,
      Math.min(this.maxCameraZoom, this.cameraZoom * factor)
    );
    if (nextZoom === this.cameraZoom) return this.getCameraState();

    this.cameraZoom = nextZoom;
    this.cellW = this.baseCellW * nextZoom;
    this.cellH = this.baseCellH * nextZoom;
    // Keep the board coordinate under the cursor fixed while zooming.
    this.gridStartY = anchorY - boardYAtAnchor * this.cellH;
    const nextBoardWidth = this.cols * this.cellW;
    const nextScale = this.getPerspectiveScaleAtRow(boardYAtAnchor);
    this.gridStartX = anchorX
      - nextBoardWidth * (1 - nextScale) / 2
      - boardXAtAnchor * this.cellW * nextScale;
    this.clampCamera();
    this.syncActorsToCamera();
    return this.getCameraState();
  }

  resetCamera() {
    this.cameraZoom = 1;
    this.cellW = this.baseCellW;
    this.cellH = this.baseCellH;
    this.gridStartX = this.baseGridStartX;
    this.gridStartY = this.baseGridStartY;
    this.syncActorsToCamera();
    return this.getCameraState();
  }

  isInsideGrid(c, r) {
    return Number.isInteger(c) && Number.isInteger(r) && c >= 0 && c < this.cols && r >= 0 && r < this.rows;
  }

  getTileAt(c, r, surfaceId = null) {
    if (this.verticalTerrain) return this.verticalTerrain.surface(surfaceId || { x: c, y: r });
    return this.tiles.find(tile => tile.x === c && tile.y === r) || null;
  }

  isBlockedTile(c, r, surfaceId = null) {
    if (this.verticalTerrain) return !this.getTileAt(c, r, surfaceId)?.walkable;
    return this.getTileAt(c, r)?.type === 'blocked';
  }

  unitOccupiesCell(unit, c, r, surfaceId = null) {
    if (this.verticalTerrain) return this.verticalTerrain.unitOccupies(unit, c, r, surfaceId);
    if (!unit || unit.currentHp <= 0) return false;
    const footprint = unit.tacticsFootprint;
    const width = Math.max(1, Math.round(footprint?.width || 1));
    const height = Math.max(1, Math.round(footprint?.height || 1));
    const startX = Math.max(0, Math.min(this.cols - width, unit.gridX - Math.floor((width - 1) / 2)));
    const startY = Math.max(0, Math.min(this.rows - height, unit.gridY - Math.floor((height - 1) / 2)));
    return c >= startX && c < startX + width && r >= startY && r < startY + height;
  }

  canOccupyCell(unit, c, r) {
    if (this.sourceScene?.definition.material === 'shuttle' && this.sourceScene.done.has('harness')
      && unit === this.sourceScene.actor && (c !== unit.gridX || r !== unit.gridY)) return false;
    // Predator 2: the recovered smart disc must cut the net before Harrigan
    // can move; AI and manual movement share the same collision rule.
    if (this.sourceScene?.definition.material === 'ship'
      && this.sourceScene.done.has('net') && !this.sourceScene.done.has('cut_net')
      && unit === this.sourceScene.actor && (c !== unit.gridX || r !== unit.gridY)) return false;
    if (!unit || !this.isInsideGrid(c, r)) return false;
    if (!unit.tacticsFootprint) return !this.isCellOccupied(c, r, unit);
    if ((unit.tacticsFootprint.width || 1) > this.cols || (unit.tacticsFootprint.height || 1) > this.rows) return false;
    const candidate = { ...unit, currentHp: Math.max(1, unit.currentHp || 0), gridX: c, gridY: r };
    for (let y = 0; y < this.rows; y++) for (let x = 0; x < this.cols; x++) {
      if (this.unitOccupiesCell(candidate, x, y) && this.isCellOccupied(x, y, unit)) return false;
    }
    return true;
  }

  isCellOccupied(c, r, ignoreUnit, surfaceId = null) {
    if (this.verticalTerrain) return this.verticalTerrain.occupied(c, r, ignoreUnit, surfaceId);
    const heroOccupies = this.heroes.some(h => h !== ignoreUnit && this.unitOccupiesCell(h, c, r));
    const enemyOccupies = this.enemies.some(e => e !== ignoreUnit && this.unitOccupiesCell(e, c, r));
    const obstacleOccupies = this.obstacles.some(o => o.hp > 0 && o.gridX === c && o.gridY === r);
    const escortOccupies = this.escortUnit?.currentHp > 0 && this.escortUnit !== ignoreUnit && this.escortUnit.gridX === c && this.escortUnit.gridY === r;
    const artifactOccupies = this.objective === 'protect' && this.protectedArtifact?.hp > 0 && this.protectedArtifact.gridX === c && this.protectedArtifact.gridY === r;
    return heroOccupies || enemyOccupies || obstacleOccupies || escortOccupies || artifactOccupies || this.isBlockedTile(c, r);
  }

  pushUnitHorizontally(unit, distance) {
    if (this.scarabEncounter && unit.scarabHull) return;
    if (this.rexEncounter && unit === this.rexEncounter.body) return;
    if (this.verticalTerrain) return this.verticalTerrain.push(unit, distance);
    const direction = Math.sign(distance);
    // Forced movement preserves heading and stops at the first obstruction,
    // including every occupied cell of a large boss footprint.
    for (let step = 0; step < Math.abs(distance); step++) {
      const candidate = { ...unit, gridX: unit.gridX + direction };
      if (!this.isInsideGrid(candidate.gridX, candidate.gridY)) break;
      let blocked = false;
      for (let y = 0; y < this.rows && !blocked; y++) {
        for (let x = 0; x < this.cols && !blocked; x++) {
          blocked = this.unitOccupiesCell(candidate, x, y) && this.isCellOccupied(x, y, unit);
        }
      }
      if (blocked) break;
      unit.gridX = candidate.gridX;
    }
  }

  getUnitAtCell(c, r, surfaceId = null) {
    if (this.verticalTerrain) return this.verticalTerrain.unitAt(c, r, surfaceId);
    const hero = this.heroes.find(h => this.unitOccupiesCell(h, c, r));
    if (hero) return { unit: hero, type: 'hero' };
    const enemy = this.enemies.find(e => this.unitOccupiesCell(e, c, r));
    if (enemy) return { unit: enemy, type: 'enemy' };
    const obstacle = this.obstacles.find(o => o.hp > 0 && o.gridX === c && o.gridY === r);
    if (obstacle) return { unit: obstacle, type: 'obstacle' };
    if (this.objective === 'protect' && this.protectedArtifact?.hp > 0 && this.protectedArtifact.gridX === c && this.protectedArtifact.gridY === r) {
      return { unit: this.protectedArtifact, type: 'artifact' };
    }
    if (this.escortUnit?.currentHp > 0 && this.escortUnit.gridX === c && this.escortUnit.gridY === r) {
      return { unit: this.escortUnit, type: 'escort' };
    }
    return null;
  }

  getAttackImpactCells(attacker, target, actionType = this.selectedAction) {
    if (this.verticalTerrain) return this.verticalTerrain.impactCells(attacker, target, actionType);
    const profile = this.getAttackProfile(attacker, actionType);
    const targetX = target.gridX ?? target.x;
    const targetY = target.gridY ?? target.y;
    const cells = [];
    const seen = new Set();
    const append = (x, y) => {
      const key = `${x},${y}`;
      if (!this.isInsideGrid(x, y) || seen.has(key)) return;
      seen.add(key);
      cells.push({ x, y });
    };
    const appendRay = (direction) => {
      for (let distance = 1; distance <= profile.range; distance++) {
        const x = attacker.gridX + direction.x * distance;
        const y = attacker.gridY + direction.y * distance;
        if (!this.isInsideGrid(x, y)) break;
        if (distance >= profile.minRange) append(x, y);

        const obstacleStopsRay = !profile.pierceObstacles && (
          this.isBlockedTile(x, y)
          || this.obstacles.some(obstacle => obstacle.hp > 0 && obstacle.gridX === x && obstacle.gridY === y)
        );
        const characterStopsRay = profile.blocksOnUnits && !profile.pierceUnits && [
          ...this.heroes,
          ...this.enemies,
          ...(this.escortUnit?.currentHp > 0 ? [this.escortUnit] : [])
        ].some(unit => (
          unit !== attacker
          && unit !== attacker._tacticsSourceUnit
          && this.unitOccupiesCell(unit, x, y)
        ));
        if (obstacleStopsRay || characterStopsRay) break;
      }
    };

    if (profile.shape === 'multi') {
      // A volley consists of distinct legal shots, not a cone or an explosion.
      // Each candidate must satisfy the same range and sight rules as its
      // clicked anchor; the target budget is applied by the shared resolver.
      for (let y = 0; y < this.rows; y++) {
        for (let x = 0; x < this.cols; x++) {
          if (this.canAttackCell(attacker, { gridX: x, gridY: y }, profile)) append(x, y);
        }
      }
    } else if (profile.shape === 'area') {
      for (let y = targetY - profile.areaRadius; y <= targetY + profile.areaRadius; y++) {
        for (let x = targetX - profile.areaRadius; x <= targetX + profile.areaRadius; x++) append(x, y);
      }
    } else if (profile.shape === 'radial') {
      for (let y = attacker.gridY - profile.areaRadius; y <= attacker.gridY + profile.areaRadius; y++) {
        for (let x = attacker.gridX - profile.areaRadius; x <= attacker.gridX + profile.areaRadius; x++) {
          if ((x !== attacker.gridX || y !== attacker.gridY)
            && (profile.delivery !== 'radial' || (Math.hypot(x - attacker.gridX, y - attacker.gridY) <= Math.min(profile.areaRadius, profile.range)
              && this.hasLineOfSight(attacker, { gridX: x, gridY: y }, profile)))) append(x, y);
        }
      }
    } else if (['line', 'directional', 'cone', 'multiAxis'].includes(profile.shape)) {
      let directionIndex = getCompassDirectionIndex(targetX - attacker.gridX, targetY - attacker.gridY);
      if (profile.directions === 4 && directionIndex % 2 !== 0) {
        directionIndex = (Math.round(directionIndex / 2) * 2) % COMPASS_DIRECTIONS.length;
      }
      const rayOffsets = [0];
      const rayCount = ['cone', 'multiAxis'].includes(profile.shape) ? profile.axes : 1;
      for (let offset = 1; rayOffsets.length < rayCount; offset++) {
        rayOffsets.push(-offset);
        if (rayOffsets.length < rayCount) rayOffsets.push(offset);
      }
      rayOffsets.forEach(offset => {
        const index = (directionIndex + offset + COMPASS_DIRECTIONS.length) % COMPASS_DIRECTIONS.length;
        appendRay(COMPASS_DIRECTIONS[index]);
      });
    } else {
      append(targetX, targetY);
    }

    return cells;
  }

  getValidAttackTargetTypes(attackerType = this.activeUnitType) {
    return attackerType === 'enemy'
      ? ['hero', 'obstacle', 'artifact', 'escort']
      : ['enemy', 'obstacle'];
  }

  getAttackTargetPriority(attacker, target, profile, cell) {
    const targetX = target.gridX ?? target.x;
    const targetY = target.gridY ?? target.y;
    if (profile.shape === 'area') {
      return Math.max(Math.abs(cell.x - targetX), Math.abs(cell.y - targetY));
    }
    if (profile.shape === 'radial') {
      return Math.max(Math.abs(cell.x - attacker.gridX), Math.abs(cell.y - attacker.gridY));
    }
    return this.getAttackDistance(attacker, cell, profile);
  }

  orderAttackTargetCandidates(attacker, target, profile, candidates, clickedUnit = null) {
    return [...candidates].sort((a, b) => {
      const aClicked = clickedUnit && a.unit === clickedUnit ? 0 : 1;
      const bClicked = clickedUnit && b.unit === clickedUnit ? 0 : 1;
      if (aClicked !== bClicked) return aClicked - bClicked;

      const priorityDelta = this.getAttackTargetPriority(attacker, target, profile, a.cell)
        - this.getAttackTargetPriority(attacker, target, profile, b.cell);
      if (priorityDelta !== 0) return priorityDelta;
      if (a.cell.y !== b.cell.y) return a.cell.y - b.cell.y;
      if (a.cell.x !== b.cell.x) return a.cell.x - b.cell.x;
      return (a.order || 0) - (b.order || 0);
    });
  }

  getAttackResolutionContext(attacker, target, actionType, attackerType = this.activeUnitType) {
    if (this.sourceTacticsWave16.owns(attacker, actionType)) return this.sourceTacticsWave16.resolution(attacker, target, actionType);
    if (isValHealingBurstProfile(this.getAttackProfile(attacker, actionType))) return this.getValHealingResolution(attacker, target, actionType, attackerType);
    if (this.verticalTerrain) return this.verticalTerrain.resolution(attacker, target, actionType, attackerType);
    const profile = this.getAttackProfile(attacker, actionType);
    const validTypes = isMediGunProfileWave17(profile)?(attackerType==='enemy'?['enemy']:['hero']):isTacticsPhaselockProfile(profile)
      ? (attackerType === 'enemy' ? ['hero'] : ['enemy']) : this.getValidAttackTargetTypes(attackerType);
    const seen = new Set();
    const targetX = target.gridX ?? target.x;
    const targetY = target.gridY ?? target.y;
    // A non-piercing ranged line can select somebody behind another unit, but
    // remains single-target. Area/radial attacks still need their footprint so
    // an empty splash anchor can resolve a target on its fringe.
    const directOnly = profile.maxTargets === 1
      && !profile.blocksOnUnits
      && ['single', 'line', 'directional'].includes(profile.shape);
    const impactCells = directOnly
      ? [{ x: targetX, y: targetY }]
      : this.getAttackImpactCells(attacker, target, actionType);
    const candidates = [];
    impactCells.forEach((cell, order) => {
      const entry = this.getUnitAtCell(cell.x, cell.y);
      if (!entry || !validTypes.includes(entry.type) || seen.has(entry.unit)) return;
      seen.add(entry.unit);
      candidates.push({ ...entry, cell, order });
    });
    const clickedEntry = this.getUnitAtCell(targetX, targetY);
    const clickedUnit = clickedEntry && validTypes.includes(clickedEntry.type)
      ? clickedEntry.unit
      : null;
    return {
      profile,
      validTypes,
      impactCells,
      clickedUnit,
      candidates: this.orderAttackTargetCandidates(
        attacker,
        target,
        profile,
        candidates,
        clickedUnit
      )
    };
  }

  getAttackTargets(attacker, target, actionType, attackerType = this.activeUnitType) {
    if (!this.sourceTacticsWave16.owns(attacker, actionType) && getTacticsSupportProfile(attacker, actionType)) return resolveTacticsSupport(this, attacker, actionType, target);
    const context = this.getAttackResolutionContext(attacker, target, actionType, attackerType);
    return context.candidates
      .filter(entry=>!context.profile.excludeSelf||entry.unit!==attacker)
      .filter(entry => (!isTacticsPhaselockProfile(context.profile) || this.isTacticsControlTargetEligible(entry.unit))&&(!isSourceBubbleCaptureProfileWave17(context.profile)||isSourceBubbleCaptureTargetEligibleWave17(context.profile,entry.unit)))
      .slice(0, context.profile.maxTargets)
      .map(entry => ({ unit: entry.unit, type: entry.type, cell: entry.cell }));
  }

  getAttackThreatCellsForAnchor(attacker, target, actionType = 'enemy', attackerType = 'enemy') {
    if (this.verticalTerrain) return this.verticalTerrain.threatCells(attacker, target, actionType, attackerType);
    const context = this.getAttackResolutionContext(attacker, target, actionType, attackerType);
    if (!Number.isFinite(context.profile.maxTargets)) return context.impactCells;

    const selectedUnits = new Set(
      context.candidates
        .slice(0, context.profile.maxTargets)
        .map(entry => entry.unit)
    );
    const targetX = target.gridX ?? target.x;
    const targetY = target.gridY ?? target.y;

    return context.impactCells.filter((cell, order) => {
      const entry = this.getUnitAtCell(cell.x, cell.y);
      if (entry) {
        return context.validTypes.includes(entry.type) && selectedUnits.has(entry.unit);
      }

      // Evaluate an empty cell as a potential victim without mutating the
      // board. This preserves useful movement previews while respecting the
      // finite target budget already consumed by higher-priority occupants.
      const probe = { unit: {}, type: attackerType === 'enemy' ? 'hero' : 'enemy', cell, order };
      const clickedUnit = cell.x === targetX && cell.y === targetY
        ? probe.unit
        : context.clickedUnit;
      const ordered = this.orderAttackTargetCandidates(
        attacker,
        target,
        context.profile,
        [...context.candidates, probe],
        clickedUnit
      );
      return ordered.indexOf(probe) < context.profile.maxTargets;
    });
  }

  clearSourceGyrodiskActionsWave17() {
    for (const action of this.sourceGyrodiskActionsWave17 || []) {
      action.cancelled = true;
      if (action.actor.tacticsGyrodiskActionWave17 === action) action.actor.tacticsGyrodiskActionWave17 = null;
    }
    this.sourceGyrodiskActionsWave17 = [];
  }

  beginSourceGyrodiskActionWave17(actor, target, slot, profile = this.getAttackProfile(actor, slot), side = this.activeUnitType) {
    const identity = resolveCombatAbility(actor, slot);
    if (!isJadeGyrodiskProfileWave17(identity)) return null;
    if (this.disposed || this.paused || this.gameOver || !this.isActiveCombatant(actor)
      || this.activeUnit !== actor || this.isTacticsControlled(actor) || actor.tacticsGyrodiskActionWave17) return [];
    const targets = this.getAttackTargets(actor, target, slot, side).filter(entry => this.canAttackCell(actor, entry.unit, profile));
    if (!targets.length) return [];
    faceUnitToward(actor, target);
    const action = { actor, identity, profile, slot,
      commitment: this.captureSourceActionCommitmentWave16(actor, slot, targets),
      damageVersion: actor.sourceDamageVersionWave16 || 0, targets: targets.map(entry => entry.unit),
      elapsed: 0, duration: identity.duration, hitAt: identity.hitAt, facing: actor.facing, released: false };
    actor.tacticsGyrodiskActionWave17 = action;
    actor.state = 'attack'; actor.stateTimer = Math.ceil(action.duration * 60);
    (this.sourceGyrodiskActionsWave17 ||= []).push(action);
    return targets;
  }

  advanceSourceGyrodiskActionsWave17() {
    if (this.disposed || this.paused || this.gameOver) return;
    const actors = [...this.heroes, ...this.enemies], finished = [];
    for (const action of this.sourceGyrodiskActionsWave17 || []) {
      const actor = action.actor;
      action.elapsed += 1 / 60;
      if (!action.commitment.canResolve() || !actors.includes(actor) || actor.currentHp <= 0
        || (actor.sourceDamageVersionWave16 || 0) !== action.damageVersion) {
        action.cancelled = true; action.elapsed = action.duration;
      }
      if (!action.cancelled && !action.released && action.elapsed + 1e-9 >= action.hitAt) {
        action.released = true;
        const origin = projectJadeGyrodiskOriginWave17(actor, action,
          (this.heroes.includes(actor) ? 72 : 68) * this.getUnitRenderScale(actor.terrainRenderPosition?.y ?? actor.gridY));
        actor.sourceGyrodiskLastReleaseWave17 = origin;
        for (const target of action.targets) {
          if (!origin || !action.commitment.accepts(target) || !actors.includes(target) || target.currentHp <= 0
            || !this.canAttackCell(actor, target, action.profile)) continue;
          const dx = target.x - origin.x, dy = target.y - 20 - origin.y, length = Math.max(1, Math.hypot(dx, dy));
          this.particles.add(origin.x, origin.y, dx / length * 8, dy / length * 8, '#b6e9dc', 5, Math.max(1, Math.ceil(length / 8)), 'circle');
          this.applyDamage(actor, target, (actor.stats?.atk || actor.atk || 8) * action.profile.multiplier, null, { actionType: action.slot });
        }
      }
      if (action.elapsed + 1e-9 >= action.duration) {
        if (actor.tacticsGyrodiskActionWave17 === action) actor.tacticsGyrodiskActionWave17 = null;
        if (actor.currentHp > 0 && !this.isTacticsControlled(actor)) actor.state = 'idle';
        finished.push(actor);
      }
    }
    this.sourceGyrodiskActionsWave17 = (this.sourceGyrodiskActionsWave17 || []).filter(action => action.elapsed + 1e-9 < action.duration);
    if (finished.includes(this.activeUnit)) this.endActiveTurn();
  }

  getSourceGoldenLuteMoveDestinationWave17(actor,target) {
    if(!isMelodyWave17(actor)||this.isTacticsControlled(actor)||actor.terrainMotion)return null;
    const tx=target.gridX??target.x,ty=target.gridY??target.y;
    return this.getReachableCells(actor,1).filter(c=>Math.abs(c.x-actor.gridX)+Math.abs(c.y-actor.gridY)===1&&(c.z??actor.gridZ??0)===(actor.gridZ||0))
      .sort((a,b)=>(Math.abs(a.x-tx)+Math.abs(a.y-ty))-(Math.abs(b.x-tx)+Math.abs(b.y-ty)))[0]||null;
  }
  beginSourceGoldenLuteMoveWave17(actor,target) {
    const next=this.getSourceGoldenLuteMoveDestinationWave17(actor,target);if(!next)return false;
    if(this.verticalTerrain)return this.verticalTerrain.move(actor,next.surfaceId||next.id||{x:next.x,y:next.y},()=>this.endActiveTurn());
    const from=sourceCellWave17(actor,{grid:true});actor.gridX=next.x;actor.gridY=next.y;actor.state='run';actor.stateTimer=18;
    this.applySourceGoldenLuteStepWave17(actor,from,sourceCellWave17(actor,{grid:true}));return true;
  }

  applySourceGoldenLuteStepWave17(actor,from,to) {
    if(this.disposed||this.paused||this.gameOver||!this.isActiveCombatant(actor)||this.isTacticsControlled(actor)||!isMelodyWave17(actor))return [];
    const opponents=this.heroes.includes(actor)?this.enemies:this.heroes;
    const contacts=resolveGoldenLuteStepWave17(actor,from,to,opponents.map(unit=>({actor:unit,cell:sourceCellWave17(unit,{grid:true}),hostile:true})),{accepted:true,sequence:(actor.sourceLuteStepSequenceWave17||0)+1});
    actor.sourceLuteStepSequenceWave17=(actor.sourceLuteStepSequenceWave17||0)+1;actor.sourceLuteCellWave17=to;
    for(const contact of contacts)this.applyDamage(actor,contact.actor,actor.stats?.atk||actor.atk||8,null,{sourceGoldenLuteContactWave17:contact,actionType:'simple'});
    actor.sourceLuteLastStepWave17={from,to,contacts:contacts.map(({actor:_,...contact})=>contact)};
    return contacts;
  }

  emitTacticsCanonAttackEffect(attacker, defender, action) {
    emitCanonHeroAttackEffect(this.particles,
      { ...attacker, ...this.getUnitScreenPosition(attacker.gridX, attacker.gridY, attacker.surfaceId) },
      this.getUnitScreenPosition(defender.gridX, defender.gridY, defender.surfaceId), action);
  }

  applyProfiledAttack(attacker, target, actionType, baseDamage, statusEffect = null, attackerType = this.activeUnitType, commitment = null) {
    if (!this.isActiveCombatant(attacker) || this.disposed || this.paused || this.gameOver
      || this.isTacticsControlled(attacker) || !this.canAttackCell(attacker, target, actionType)) return [];
    if(attacker.sourceMediGunWave17?.connected&&!isMediGunProfileWave17(this.getAttackProfile(attacker,actionType)))stopMediGunBeamWave17(attacker,'another-command');
    const gyroTargets=this.beginSourceGyrodiskActionWave17(attacker,target,actionType,this.getAttackProfile(attacker,actionType),attackerType);if(gyroTargets)return gyroTargets;
    if (this.sourceTacticsWave16.owns(attacker, actionType)) return this.sourceTacticsWave16.begin(attacker, target, actionType).targets || [];
    const controlProfile = this.getAttackProfile(attacker, actionType);
    if(isMelodyWave17(attacker)&&controlProfile.sourceGoldenLuteWave17===true){return this.beginSourceGoldenLuteMoveWave17(attacker,target)?this.getAttackTargets(attacker,target,actionType,attackerType):[];}
    if(isSourceBubbleCaptureProfileWave17(controlProfile)){const candidates=this.getAttackTargets(attacker,target,actionType,attackerType);return candidates.filter(entry=>this.canAttackCell(attacker,entry.unit,controlProfile)&&armBubbleCaptureWave17(attacker,entry.unit,controlProfile,{hostile:true}));}
    if(isJadeInformationProfileWave17(controlProfile)){const targets=this.getAttackTargets(attacker,target,actionType,attackerType);return targets.filter(entry=>revealPhotographicEvidenceWave17(attacker,entry.unit,controlProfile,{hostile:this.heroes.includes(attacker)!==this.heroes.includes(entry.unit)}));}
    if(isMediGunProfileWave17(controlProfile)){return this.getAttackTargets(attacker,target,actionType,attackerType).filter(entry=>startMediGunBeamWave17(attacker,entry.unit,{allied:this.heroes.includes(attacker)===this.heroes.includes(entry.unit),range:220}));}
    if (isValHealingBurstProfile(controlProfile)) return this.applyValHealingBurst(attacker, target, actionType, attackerType);
    if (isTacticsPhaselockProfile(controlProfile)) return this.applyTacticsControlAttack(attacker, target, actionType, attackerType);
    if (this.verticalTerrain) return this.verticalTerrain.applyAttack(attacker, target, actionType, baseDamage, statusEffect, attackerType, commitment);
    if(!consumeOkarunAllOutWave17(attacker,controlProfile))return [];
    const profile = this.getAttackProfile(attacker, actionType);
    if (profile.delivery === 'radial' && !this.canAttackCell(attacker, target, profile)) return [];
    if (getTacticsSupportProfile(attacker, actionType)) return this.performSupportAction(attacker, target, actionType);
    if (!Number.isFinite(baseDamage) || baseDamage < 0) return [];
    const targets = this.getAttackTargets(attacker, target, actionType, attackerType)
      .filter(entry => !commitment || commitment.accepts(entry.unit));
    const ammunition = getBlackPearlSourceAmmunition(attacker, actionType);
    if (ammunition) {
      if (attacker.sourceAmmoRemaining <= 0 || targets.length === 0
        || !this.canAttackCell(attacker, target, this.getAttackProfile(attacker, actionType))) return [];
      attacker.sourceAmmoRemaining = Math.max(0, attacker.sourceAmmoRemaining - 1);
    }
    const action = this.getActionDefinition(attacker, actionType);
    const canonEffect = resolveCanonHeroAttackEffect(attacker, action);
    if (canonEffect) this.playSfx(canonEffect.sfx);
    targets.forEach(entry => {
      if (this.gameOver || this.disposed || (commitment && !commitment.accepts(entry.unit))) return;
      if (canonEffect && !canonEffect.confirmedImpact) this.emitTacticsCanonAttackEffect(attacker, entry.unit, action);
      const damage = this.applyDamage(attacker, entry.unit, baseDamage, statusEffect, { actionType });
      if (canonEffect?.confirmedImpact && damage > 0) this.emitTacticsCanonAttackEffect(attacker, entry.unit, action);
    });
    return targets;
  }

  isTacticsControlled(unit) { return isBubbleActorImmobilizedWave17(unit) || isTacticsUnitControlled(unit) || isTacticsSourceControlledWave16(unit); }
  isTacticsControlTargetEligible(unit) { return isTacticsPhaselockTargetEligible(unit); }

  getValHealingResolution(attacker, target, actionType, side = this.activeUnitType) {
    const profile = this.getAttackProfile(attacker, actionType), types = side === 'enemy' ? ['enemy'] : ['hero', 'escort'];
    const result = { profile, validTypes: types, impactCells: [], clickedUnit: null, candidates: [] };
    const members = side === 'enemy' ? this.enemies : [...this.heroes, ...(this.escortUnit ? [this.escortUnit] : [])];
    if (!isValHealingBurstProfile(profile) || !members.includes(attacker._tacticsSourceUnit || attacker) || !(attacker.currentHp > 0)) return result;
    if (target.currentHp !== undefined && !members.includes(target)) return result;
    const anchor = this.getUnitAtCell(target.gridX ?? target.x, target.gridY ?? target.y, target.surfaceId);
    if (!anchor || !types.includes(anchor.type) || !(anchor.unit.currentHp > 0)
      || !this.canAttackCell(attacker, anchor.unit, profile)) return result;
    const cap = unit => unit.maxHp * (unit.statusEffects?.radiated > 0 ? .5 : 1);
    if (anchor.unit !== attacker && anchor.unit.currentHp >= cap(anchor.unit)) return result;
    result.candidates = members.filter(unit => unit.currentHp > 0 && unit.currentHp < cap(unit)
      && this.canAttackCell(attacker, unit, profile)).slice(0, profile.maxTargets).map((unit, order) => ({
      unit, type: this.enemies.includes(unit) ? 'enemy' : unit === this.escortUnit ? 'escort' : 'hero',
      cell: { x: unit.gridX, y: unit.gridY, surfaceId: unit.surfaceId }, order
    }));
    result.impactCells = result.candidates.map(entry => entry.cell); result.clickedUnit = anchor.unit;
    return result;
  }

  applyValHealingBurst(attacker, target, actionType, side = this.activeUnitType) {
    if (this.paused || this.disposed || this.gameOver || this.isTacticsControlled(attacker)) return [];
    const context = this.getValHealingResolution(attacker, target, actionType, side), applied = [];
    for (const entry of context.candidates) {
      const unit = entry.unit, cap = unit.maxHp * (unit.statusEffects?.radiated > 0 ? .5 : 1);
      const amount = Math.max(0, Math.min(cap - unit.currentHp, Math.round(unit.maxHp * Math.max(0, Math.min(1, context.profile.healRatio)))));
      if (!(amount > 0)) continue;
      unit.currentHp += amount; applied.push(entry);
      this.particles.add(unit.x, unit.y - 25, 0, -1, '#83e6cc', 10, 36, 'text', '+' + amount);
    }
    return applied;
  }

  performValHealingAction(c, r, surfaceId = null) {
    const actor = this.activeUnit, action = this.selectedAction;
    if (this.paused || this.disposed || this.gameOver || this.actionPhase !== 'action' || actor?.terrainMotion || this.isTacticsControlled(actor)) return { handled: false, reason: 'inactive' };
    const profile = this.getAttackProfile(actor, action);
    if (!isValHealingBurstProfile(profile)) return { handled: false, reason: 'unavailable' };
    if (action === 'special' && actor.specialCharge < 100) return { handled: false, reason: 'charge' };
    if (action === 'secondary' && actor.cooldown > 0) return { handled: false, reason: 'cooldown' };
    const targets = this.applyValHealingBurst(actor, { gridX: c, gridY: r, surfaceId }, action, this.activeUnitType);
    if (!targets.length) return { handled: false, reason: 'no-eligible-target' };
    if (action === 'special') actor.specialCharge = 0;
    else actor.specialCharge = Math.min(100, (actor.specialCharge || 0) + (action === 'secondary' ? 25 : 15));
    if (action === 'secondary') actor.cooldown = (this.getActionDefinition(actor, action)?.cd || 3) * 60;
    actor.state = action === 'special' ? 'special' : 'support'; actor.stateTimer = action === 'special' ? 35 : 25;
    if (action === 'special') actor.tacticsPresentationTicks = 35;
    this.playSfx('shield'); this.endActiveTurn();
    return { handled: true, type: 'action', action, target: targets[0], targets };
  }

  runValHealingAI(side) {
    const actor = this.activeUnit;
    if (this.verticalTerrain || !isValHealingBurstProfile(this.getAttackProfile(actor, 'special'))) return false;
    if (this.paused || this.disposed || this.gameOver || actor.currentHp <= 0 || this.isTacticsControlled(actor)) return true;
    const action = actor.specialCharge >= 100 ? 'special' : actor.cooldown <= 0 ? 'secondary' : 'simple';
    const allies = side === 'enemy' ? this.enemies : this.heroes;
    const wounded = allies.filter(unit => unit.currentHp > 0 && unit.currentHp < unit.maxHp * (unit.statusEffects?.radiated > 0 ? .5 : 1));
    const cast = () => {
      if (this.activeUnit !== actor || this.paused || this.disposed || this.gameOver || actor.currentHp <= 0 || this.isTacticsControlled(actor)) return;
      this.actionPhase = 'action'; this.selectedAction = action;
      if (this.performValHealingAction(actor.gridX, actor.gridY).handled) return;
      // Empty healing never consumes its charge. A medic can take her real
      // defensive turn while waiting for a wounded ally within reach.
      this.selectedAction = 'defense'; actor.state = 'defense'; actor.stateTimer = (actor.defense?.dur || 1.2) * 60;
      actor.specialCharge = Math.min(100, (actor.specialCharge || 0) + 10); this.endActiveTurn();
    };
    const current = this.getValHealingResolution(actor, actor, action, side);
    if (current.candidates.length || !wounded.length) { cast(); return true; }
    const reachable = this.getReachableCells(actor, Math.max(0, this.movementBudget - this.movementSpent));
    const best = [...reachable].sort((a, b) => {
      const distance = entry => Math.min(...wounded.filter(unit => unit !== actor).map(unit => Math.hypot(entry.x - unit.gridX, entry.y - unit.gridY)));
      return distance(a) - distance(b) || (a.cost || 0) - (b.cost || 0);
    })[0];
    if (best) { actor.gridX = best.x; actor.gridY = best.y; this.movementSpent += best.cost || 0; this.syncActorsToCamera(); }
    this.actionPhase = 'moving'; this.schedule(cast, 200);
    return true;
  }

  applyTacticsControlAttack(attacker, target, actionType, attackerType = this.activeUnitType) {
    const profile = this.getAttackProfile(attacker, actionType);
    if (!isTacticsPhaselockProfile(profile) || this.paused || this.disposed || this.gameOver
      || !(attacker?.currentHp > 0) || this.isTacticsControlled(attacker)) return [];
    // Unit objects preserve target identity; cell references select the real
    // current occupant. A removed/dead unit cannot transfer control to a body
    // that happens to have taken its old coordinates.
    if (target?.currentHp !== undefined && (!this.heroes.includes(target) && !this.enemies.includes(target) || target.currentHp <= 0)) return [];
    if (!this.canAttackCell(attacker, target, profile)) return [];
    const opponents = attackerType === 'enemy' ? this.heroes : this.enemies;
    const targets = this.getAttackTargets(attacker, target, actionType, attackerType)
      .filter(entry => opponents.includes(entry.unit) && this.isTacticsControlTargetEligible(entry.unit)).slice(0, 1);
    for (const { unit } of targets) {
      if (this.verticalTerrain && unit.terrainMotion) {
        const support = this.verticalTerrain.surface(unit.terrainRenderPosition?.surfaceId || unit.surfaceId);
        if (support) Object.assign(unit, { gridX: support.x, gridY: support.y, gridZ: support.z, surfaceId: support.id });
        delete unit.terrainMotion; delete unit.terrainRenderPosition;
        this.syncActorsToCamera();
      }
      unit.tacticsControl = { kind: 'phaselock', remainingTurns: 1, releasePending: false,
        sourceHeroId: attacker.sourceHeroId || attacker.sourceId || attacker.id };
      unit.state = 'hit'; unit.stateTimer = 0;
      this.particles.add(unit.x, unit.y - 28, 0, -1, '#af8ade', 10, 36, 'text', 'PHASELOCK');
      if (unit === this.activeUnit) {
        unit.tacticsControl.remainingTurns = 0; unit.tacticsControl.releasePending = true;
        this.endActiveTurn();
      }
    }
    return targets;
  }

  getSupportState() {
    if (this.sourceTacticsWave16.owns(this.activeUnit, this.selectedAction)) return null;
    const profile = getTacticsSupportProfile(this.activeUnit, this.selectedAction);
    if (!profile || this.actionPhase !== 'action') return null;
    const choices = getTacticsSupportCandidates(this, this.activeUnit, profile).map(unit => {
      const targets = resolveTacticsSupport(this, this.activeUnit, this.selectedAction, unit);
      return { unit, targets };
    }).filter(choice => choice.targets.length);
    return { effect: profile.effect, name: profile.name, protection: profile.protection,
      sourceSignatureKey: profile.sourceSignatureKey, range: profile.range,
      group: profile.shape === 'group', choices };
  }

  performSupportAction(actor, anchor, actionType) {
    if (this.disposed || this.paused || this.gameOver || !this.isActiveCombatant(actor)) return [];
    const targets = resolveTacticsSupport(this, actor, actionType, anchor);
    if (targets[0]?.profile.protection === 'stock-uber') {
      if (!this.medicSupport.grant(actor, targets[0].unit, getTacticsMedicDefinition(actor))) return [];
      this.playSfx('shield');
      return targets;
    }
    targets.forEach(entry => {
      if (entry.effect === 'revive') this.invalidateActorActions(entry.unit);
      const applied = applyTacticsSupport(actor, entry);
      const point = this.getUnitScreenPosition(entry.unit.gridX, entry.unit.gridY);
      const label = applied.amount > 0 ? `+${Math.round(applied.amount)} HP` : applied.cleansed ? 'CLEANSE' : entry.effect.toUpperCase();
      this.particles.add(point.x, point.y - 28, 0, -1, '#2ecc71', 11, 40, 'text', label);
    });
    if (targets.length) this.playSfx(targets[0].effect === 'heal' ? 'heal' : 'shield');
    return targets;
  }

  handleCellClick(c, r, surfaceId = null) {
    const sourceHumanTurn = this.activeUnitType === 'hero' || (this.opponentControl === 'p2' && this.activeUnitType === 'enemy');
    if (!sourceHumanTurn || this.disposed || this.paused || this.gameOver || !this.isActiveCombatant()
      || !this.isInsideGrid(c, r) || this.interruptedTurn === this.turnSerial) return { handled: false, reason: 'inactive' };
    if (this.activeUnit.state === 'hit' && this.activeUnit.stateTimer > 0) return { handled: false, reason: 'stunned' };
    if (!this.canCommandActiveUnit()) return { handled: false, reason: 'inactive' };
    registerSourceWorldWave17(this,[this.heroes,this.enemies]);
    if(this.activeUnit&&this.selectedAction&&!canUseOkarunAllOutWave17(this.activeUnit,this.getAttackProfile(this.activeUnit,this.selectedAction)))return{handled:false,reason:'source-all-out-limit'};
    if(this.activeUnit&&!this.activeUnit.sourceLuteCellWave17)this.activeUnit.sourceLuteCellWave17=sourceCellWave17(this.activeUnit,{grid:true});
    const source = this.sourceTacticsWave16.command(c, r, surfaceId);
    if (source) return source;
    if (this.isTacticsControlled(this.activeUnit) || this.paused && isTacticsPhaselockProfile(this.getAttackProfile(this.activeUnit, this.selectedAction))) return { handled: false, reason: 'controlled-or-paused' };
    if (this.actionPhase === 'action' && isValHealingBurstProfile(this.getAttackProfile(this.activeUnit, this.selectedAction))) {
      if (this.activeUnitType !== 'hero' && !(this.opponentControl === 'p2' && this.activeUnitType === 'enemy')) return { handled: false, reason: 'inactive' };
      return this.performValHealingAction(c, r, surfaceId);
    }
    if (this.actionPhase === 'action' && this.selectedAction === 'defense' && this.attackRange[0]?.guard) {
      const unit = this.activeUnit;
      const surface = this.verticalTerrain?.surface(surfaceId || { x: c, y: r });
      if (this.verticalTerrain && (!surface || !this.isTerrainSurfaceVisible(surface.id))) {
        return { handled: false, reason: 'ambiguous-or-hidden-surface' };
      }
      const choice = getTacticsGuardOptions(this)?.find(option => option.x === c && option.y === r
        && option.surfaceId === surface?.id);
      if (!choice) return { handled: false, reason: 'out-of-range' };
      faceUnitToward(unit, choice);
      unit.tacticsStance = choice.guard;
      unit.state = 'defense';
      unit.stateTimer = 0;
      unit.specialCharge = Math.min(100, (unit.specialCharge || 0) + 10);
      this.playSfx('shield');
      this.endActiveTurn();
      return { handled: true, type: 'defense', unit };
    }
    if (this.verticalTerrain) return this.verticalTerrain.handleClick(c, r, surfaceId);
    const isP2EnemyTurn = this.opponentControl === 'p2' && this.activeUnitType === 'enemy';
    if (
      this.disposed || this.paused || this.gameOver || !this.isActiveCombatant()
      || !this.isInsideGrid(c, r) || this.interruptedTurn === this.turnSerial
      || (this.activeUnitType !== 'hero' && !isP2EnemyTurn)
    ) {
      return { handled: false, reason: 'inactive' };
    }
    if (this.activeUnit?.state === 'hit' && this.activeUnit.stateTimer > 0) {
      return { handled: false, reason: 'stunned' };
    }
    if (!this.canCommandActiveUnit()) return { handled: false, reason: 'inactive' };

    if (this.actionPhase === 'move') {
      // A visible highlight may be stale after an obstacle or terrain change.
      const selectedCell = this.getReachableCells(this.activeUnit, Math.max(0, this.movementBudget - this.movementSpent))
        .find(cell => cell.x === c && cell.y === r);
      const inRange = !!selectedCell;
      const sameCell = this.activeUnit.gridX === c && this.activeUnit.gridY === r;
      if (!inRange || (!sameCell && !this.canOccupyCell(this.activeUnit, c, r))) {
        return { handled: false, reason: 'blocked' };
      }

      faceUnitToward(this.activeUnit, { x: c, y: r });
      this.activeUnit.gridX = c;
      this.activeUnit.gridY = r;
      this.movementSpent = Math.min(this.movementBudget, this.movementSpent + (selectedCell.cost || 0));
      if (!sameCell || campaignKind(this)) this.applyStartTileEffect(this.activeUnit, true, sameCell);
      if(!sameCell && this.glassMoves)takeGlassMove(this,selectedCell);
      if (this.gameOver) return { handled: true, type: 'move', unit: this.activeUnit, x: c, y: r };
      if (!this.isActiveCombatant()) {
        this.endActiveTurn();
        return { handled: true, type: 'move', unit: this.activeUnit, x: c, y: r };
      }
      this.playSfx('jump');
      
      this.actionPhase = this.sourceScene ? 'move' : 'action';
      this.selectedAction = this.sourceScene ? null : 'simple';
      if (this.sourceScene) this.calculateMovementRange();
      this.selectedActionExplicit = false;
      this.calculateAttackRange();
      return { handled: true, type: 'move', unit: this.activeUnit, x: c, y: r };
    } else if (this.actionPhase === 'action') {
      if (this.selectedAction === 'rex_stinger' && this.rexEncounter) return this.fireRexStingerAtCell(c, r);
      this.calculateAttackRange();
      const inRange = this.attackRange.some(cell => cell.x === c && cell.y === r);
      if (!inRange) return { handled: false, reason: 'out-of-range' };

      // Revalidate the skill, resources and geometry against the live board.
      const unit = this.activeUnit;
      if (this.selectedAction !== 'rex_stinger' && !unit[this.selectedAction]) return { handled: false, reason: 'unavailable' };
      if (this.selectedAction === 'secondary' && (!Number.isFinite(unit.cooldown) || unit.cooldown > 0)) return { handled: false, reason: 'cooldown' };
      if (this.selectedAction === 'special' && (!Number.isFinite(unit.specialCharge) || unit.specialCharge < 100)) return { handled: false, reason: 'charge' };
      if (this.selectedAction !== 'defense' && !getTacticsSupportProfile(unit, this.selectedAction)
        && !canUseTacticsAttack(this, unit, this.selectedAction)) return { handled: false, reason: 'unavailable' };
      if (!this.canAttackCell(unit, { gridX: c, gridY: r }, this.selectedAction)) return { handled: false, reason: 'blocked' };
      if (getTacticsSupportProfile(unit, this.selectedAction)) {
        const actionType = this.selectedAction;
        const targets = this.performSupportAction(unit, { gridX: c, gridY: r }, actionType);
        if (!targets.length) return { handled: false, reason: 'no-support-target' };
        if (actionType === 'secondary') unit.cooldown = Math.max(0, Number(unit.secondary.cd) || 0) * 60;
        if (actionType === 'special') unit.specialCharge = 0;
        else unit.specialCharge = Math.min(100, (unit.specialCharge || 0) + (actionType === 'secondary' ? 25 : 10));
        unit.state = actionType === 'defense' ? 'defense' : 'attack'; unit.stateTimer = 25;
        this.endActiveTurn();
        return { handled: true, type: 'support', action: actionType, targets };
      }
      const clickedTarget = this.getUnitAtCell(c, r);
      const attacker = this.activeUnitType === 'enemy'
        ? this.normalizeEnemyActions(this.activeUnit)
        : this.activeUnit;
      const targetCell = { gridX: c, gridY: r };
      const impactedTargets = this.getAttackTargets(
        attacker,
        targetCell,
        this.selectedAction,
        this.activeUnitType
      );
      const validTargetTypes=isMediGunProfileWave17(this.getAttackProfile(attacker,this.selectedAction))?(this.activeUnitType==='enemy'?['enemy']:['hero']):this.getValidAttackTargetTypes(this.activeUnitType);
      if ((isMediGunProfileWave17(this.getAttackProfile(attacker,this.selectedAction))||isSourceBubbleCaptureProfileWave17(this.getAttackProfile(attacker,this.selectedAction))||isTacticsPhaselockProfile(this.getAttackProfile(attacker, this.selectedAction))) && !impactedTargets.length) return { handled: false, reason: 'no-valid-target' };
      if (this.getAttackProfile(attacker, this.selectedAction).delivery === 'radial' && !impactedTargets.length) {
        return { handled: false, reason: 'no-valid-target' };
      }
      const target = clickedTarget && validTargetTypes.includes(clickedTarget.type)
        ? clickedTarget
        : impactedTargets[0] || clickedTarget || null;

      if (this.selectedAction === 'defense') {
        if (this.activeUnitType === 'enemy') this.normalizeEnemyActions(this.activeUnit);
        this.activeUnit.state = 'defense';
        this.activeUnit.stateTimer = (this.activeUnit.defense?.dur || 1.2) * 60;
        this.activeUnit.specialCharge = Math.min(100, (this.activeUnit.specialCharge || 0) + 10);
        this.playSfx('shield');
        this.endActiveTurn();
        return { handled: true, type: 'defense', unit: this.activeUnit };
      }

      if (target) {
        if (!validTargetTypes.includes(target.type)) {
          return { handled: false, reason: 'friendly-target' };
        }
        faceUnitToward(attacker, targetCell);

        if (validTargetTypes.includes(target.type)) {
          if (this.selectedAction === 'simple') {
            attacker.state = 'attack';
            attacker.stateTimer = 25;
            const weapon = attacker.weaponType || attacker.weapon;
            if (!resolveCanonHeroAttackEffect(attacker, attacker.simple)) this.playSfx(weapon === 'gun' || weapon === 'laser' ? 'shoot' : 'slash');
            
            let status = null;
            if (attacker.name?.includes('Nemesis')) status = 'infected';
            if (attacker.id === 'neo' || attacker.name?.includes('Smith')) status = 'glitched';
            if (attacker.name?.includes('Deathclaw') || attacker.name?.includes('Cyberdemon')) status = 'radiated';

            this.applyProfiledAttack(
              attacker,
              targetCell,
              'simple',
              this.getActionBaseDamage(attacker, 'simple'),
              status,
              this.activeUnitType
            );
            attacker.specialCharge = Math.min(100, (attacker.specialCharge || 0) + 15);
            this.endActiveTurn();
            return { handled: true, type: 'action', action: 'simple', target, targets: impactedTargets };

          } else if (this.selectedAction === 'secondary') {
            if (attacker.cooldown > 0) return { handled: false, reason: 'cooldown' };
            if (getBlackPearlSourceAmmunition(attacker, 'secondary') && attacker.sourceAmmoRemaining <= 0) return { handled: false, reason: 'ammunition-depleted' };
            attacker.state = 'attack';
            attacker.stateTimer = 25;
            attacker.cooldown = ((isTacticsPhaselockProfile(this.getAttackProfile(attacker, 'secondary'))
              ? this.getActionDefinition(attacker, 'secondary')?.cd : attacker.secondary?.cd) ?? 3) * 60;
            if (!resolveCanonHeroAttackEffect(attacker, attacker.secondary)) {
              this.playSfx(isMaskedFeralSourceLoadoutProfile(resolveCombatAbility(attacker, 'secondary')) ? 'slash' : 'shoot');
            }
            
            this.applyProfiledAttack(
              attacker,
              targetCell,
              'secondary',
              this.getActionBaseDamage(attacker, 'secondary'),
              null,
              this.activeUnitType
            );
            attacker.specialCharge = Math.min(100, (attacker.specialCharge || 0) + 25);
            this.endActiveTurn();
            return { handled: true, type: 'action', action: 'secondary', target, targets: impactedTargets };

          } else if (this.selectedAction === 'special') {
            if ((attacker.specialCharge || 0) < 100) return { handled: false, reason: 'charge' };
            attacker.specialCharge = 0;
            attacker.state = 'special';
            attacker.stateTimer = 35;
            const canonEffect = resolveCanonHeroAttackEffect(attacker, attacker.special);
            const physicalLoadout = isMaskedFeralSourceLoadoutProfile(resolveCombatAbility(attacker, 'special'));
            if (!canonEffect) this.playSfx(physicalLoadout ? 'slash' : 'special');

            const specialScreen = this.gridToScreen(c, r);
            if (!canonEffect && !physicalLoadout) this.particles.add(
              specialScreen.x,
              specialScreen.y,
              0, 0, attacker.primaryColor || attacker.color || '#e74c3c', 120, 30, 'glitch'
            );

            this.applyProfiledAttack(
              attacker,
              targetCell,
              'special',
              this.getActionBaseDamage(attacker, 'special'),
              null,
              this.activeUnitType
            );
            this.endActiveTurn();
            return { handled: true, type: 'action', action: 'special', target, targets: impactedTargets };
          }
        }
      }
    }

    return { handled: false, reason: 'empty-action' };
  }

  endActiveTurn() {
    if (this.disposed || this.paused || this.gameOver || this.actionPhase === 'end') return;
    if((this.sourceGyrodiskActionsWave17||[]).some(action=>action.actor===this.activeUnit))return false;
    if (!this.sourceTacticsWave16.endTurn()) return false;
    if (this.verticalTerrain && this.activeUnit?.terrainMotion) return false;
    this.verticalTerrain?.clearArrivalOrder();
    this.actionPhase = 'end';
    this.turnsElapsed++;
    if (this.activeUnitType === 'hero') this.alliedTurnsElapsed++;
    this.updateTacticsObjective(true);
    this.applyTacticsMissionPressure();
    this.selectedAction = null;
    this.selectedActionExplicit = false;
    this.movementRange = [];
    this.attackRange = [];
    if (this.gameOver) return;
    this.scheduleTurn(() => this.startTurn(), 600, false);
  }

  updateTacticsObjective(advanceTurn = false) {
    if (this.gameOver) return;
    const aliveHeroes = this.heroes.filter(h => h.currentHp > 0);
    if (aliveHeroes.length === 0) {
      this.completeBattle('defeat');
      return;
    }
    if (this.sourceScene) { advanceSourceScene(this, advanceTurn); return; }
    const progress = campaignProgress(this, aliveHeroes);
    if (progress !== null) {
      this.objectiveProgress = progress;
      if (progress >= this.objectiveTarget) this.completeBattle('victory');
      return;
    }
    if (this.objective === 'rex_weakpoints' && this.rexEncounter) {
      // Generic HP edits, hazards and special events cannot skip source targets.
      const rex = this.rexEncounter.body;
      rex.currentHp = rex.maxHp;
      if (rex.state === 'dead') { rex.state = 'idle'; rex.stateTimer = 0; }
      this.objectiveProgress = this.rexEncounter.complete ? 2 : this.rexEncounter.phase === 'cockpit' ? 1 : 0;
      if (this.rexEncounter.complete) this.completeBattle('victory');
      return;
    }

    if (this.objective === 'scarab_boarding' && this.scarabEncounter) {
      const encounter = advanceScarabBoardingEncounter(this.scarabEncounter, aliveHeroes);
      this.objectiveProgress = encounter.progress;
      if (encounter.justBoarded) {
        this.objectiveEvents++;
        const point = this.gridToScreen(this.scarabEncounter.boardingCell.x, this.scarabEncounter.boardingCell.y);
        this.particles.add(point.x, point.y - 24, 0, -1, '#39c5bb', 10, 48, 'text', 'ABORDAGE');
      }
      if (encounter.complete) this.completeBattle('victory');
      return;
    }

    if (this.sectorObjective?.update(this, advanceTurn)) return;
    if (this.objective === 'protect') {
      if (!this.protectedArtifact || this.protectedArtifacts.some(item => item.hp <= 0)) {
        this.completeBattle('defeat');
        return;
      }
      this.objectiveProgress = Math.min(this.objectiveTarget, this.turnsElapsed);
      if (this.objectiveProgress >= this.objectiveTarget) this.completeBattle('victory');
      return;
    }

    if (this.objective === 'portals') {
      this.objectiveProgress = this.sealedPortalKeys.size;
      if (this.objectiveProgress >= this.objectiveTarget) this.completeBattle('victory');
      return;
    }

    if (this.objective === 'artifact') {
      this.objectiveProgress = this.collectedArtifactKeys.size + Number(this.recoveryDelivered);
      if (this.objectiveProgress >= this.objectiveTarget && (!this.battlefield.recovery || this.recoveryDelivered)) {
        this.completeBattle('victory');
      }
      return;
    }

    if (this.objective === 'escort') {
      if (!this.escortUnit || this.escortUnit.currentHp <= 0) {
        this.completeBattle('defeat');
        return;
      }
      const extractionZone = this.battlefield.extractionZone || [];
      const inZone = extractionZone.some(cell => (this.verticalTerrain ? this.verticalTerrain.objectiveContains(cell, this.escortUnit) : cell.x === this.escortUnit.gridX && cell.y === this.escortUnit.gridY));
      if (campaignKind(this) === 'relay') {
        syncConvoy(this);
        if (this.objectiveProgress < 2) return;
      } else this.objectiveProgress = inZone ? 1 : 0;
      if (inZone) {
        if (campaignKind(this) === 'relay') this.objectiveProgress = this.objectiveTarget;
        this.escortUnit.extracted = true;
        this.escortUnit.state = getTacticsEscortPose(this.escortUnit);
        Object.assign(this.escortUnit, this.getUnitScreenPosition(this.escortUnit.gridX, this.escortUnit.gridY, this.escortUnit.surfaceId));
        this.completeBattle('victory');
      }
      return;
    }

    if (this.objective === 'overload') {
      const defeatedBosses = this.enemies.filter(enemy => enemy.isBoss && enemy.currentHp <= 0).length;
      this.objectiveProgress = defeatedBosses;
      if (defeatedBosses > 0) this.completeBattle('victory');
      if (this.turnsElapsed >= this.battlefield.objectiveTurnLimit && defeatedBosses === 0) this.completeBattle('defeat');
      return;
    }

    if (this.objective === 'control') {
      // Source sectors score occupation once when a real unit turn ends.
      // Damage, pickups and other objective refreshes must not farm control.
      if (this.sourceTacticsSector) {
        if (this.turnsElapsed < 1 || this.lastControlEvaluationTurn === this.turnsElapsed) return;
        this.lastControlEvaluationTurn = this.turnsElapsed;
      }
      const objectiveTiles = this.tiles.filter(tile => tile.type === 'objective');
      const heldTiles = objectiveTiles.filter(tile => {
        const heroOnTile = aliveHeroes.some(hero => (this.verticalTerrain ? this.verticalTerrain.objectiveContains(tile, hero) : hero.gridX === tile.x && hero.gridY === tile.y));
        const enemyOnTile = this.enemies.some(enemy => enemy.currentHp > 0 && (this.verticalTerrain ? this.verticalTerrain.objectiveContains(tile, enemy) : enemy.gridX === tile.x && enemy.gridY === tile.y));
        return heroOnTile && !enemyOnTile;
      });
      const quorum = this.assemblyQuorum;
      if (advanceTurn && heldTiles.length > 0) {
        const newSeats = quorum ? heldTiles.filter(tile => tile.delegation && !quorum.signed.has(tile.delegation)) : [];
        for (const seat of newSeats) quorum.signed.add(seat.delegation);
        if (this.objectiveProgress < this.objectiveTarget || newSeats.length) {
          this.objectiveProgress = Math.min(this.objectiveTarget, this.objectiveProgress + heldTiles.length);
          this.objectiveEvents++;
          const message = newSeats.length ? newSeats.map(tile => '✓ ' + tile.label).join(' · ') : quorum ? '+' + heldTiles.length : 'ANCRAGE';
          this.particles.add(this.width / 2, 42, 0, -1, '#ffeb3b', 11, 38, 'text', message);
        }
      }
      if (this.objectiveProgress >= this.objectiveTarget && (!quorum || quorum.signed.size >= quorum.required)) {
        this.completeBattle('victory');
      }
      return;
    }

    if (this.objective === 'extract') {
      const extractionZone = this.battlefield.extractionZone || [];
      aliveHeroes.forEach(hero => {
        const inZone = extractionZone.some(cell => (this.verticalTerrain ? this.verticalTerrain.objectiveContains(cell, hero) : cell.x === hero.gridX && cell.y === hero.gridY));
        if (inZone && !this.extractedHeroIds.has(hero.id)) {
          this.extractedHeroIds.add(hero.id);
          this.objectiveEvents++;
          this.particles.add(hero.x, hero.y - 34, 0, -1, '#39c5bb', 11, 40, 'text', 'EXTRACTION');
        }
      });
      this.objectiveProgress = this.extractedHeroIds.size;
      if (this.objectiveProgress >= this.objectiveTarget) this.completeBattle('victory');
      return;
    }

    if (this.objective === 'disable') {
      const disabled = this.obstacles.filter(item => item.type === 'objective' && item.hp <= 0).length;
      this.objectiveProgress = disabled;
      if (this.objectiveProgress >= this.objectiveTarget) this.completeBattle('victory');
      else if (this.battlefield.objectiveTurnLimit && this.alliedTurnsElapsed >= this.battlefield.objectiveTurnLimit) {
        this.completeBattle('defeat');
      }
      return;
    }

    if (this.objective === 'commander') {
      const defeatedBosses = this.enemies.filter(enemy => enemy.isBoss && enemy.currentHp <= 0).length;
      this.objectiveProgress = defeatedBosses;
      if (this.objectiveProgress >= this.objectiveTarget) this.completeBattle('victory');
      return;
    }

    if (this.objective === 'survive') {
      this.objectiveProgress = Math.min(this.objectiveTarget, this.turnsElapsed);
      if (this.objectiveProgress >= this.objectiveTarget) this.completeBattle('victory');
    }
  }

  completeBattle(result) {
    if (this.gameOver) return;
    this.sourceTacticsWave16.releaseAll();
    clearSourceMechanicsWave17([...this.heroes, ...this.enemies], 'battle-end');
    this.clearSourceGyrodiskActionsWave17();
    this.medicSupport?.dispose();
    this.gameOver = true;
    this.actionPhase = 'end';
    this.selectedAction = null;
    this.movementRange = []; this.attackRange = [];
    this.battleResult = result;
    this.victoryTimer = 0;
    this.timers.clear();
    this.playSfx(result === 'victory' ? 'victory' : 'defeat');
  }

  advanceEscortUnit() {
    if (this.verticalTerrain) return this.verticalTerrain.advanceEscort();
    if (this.objective !== 'escort' || !this.escortUnit || this.escortUnit.currentHp <= 0) return;
    const aliveHeroes = this.heroes.filter(hero => hero.currentHp > 0);
    const hasEscort = aliveHeroes.some(hero => Math.abs(hero.gridX - this.escortUnit.gridX) + Math.abs(hero.gridY - this.escortUnit.gridY) <= 1);
    if (!hasEscort) return;
    syncConvoy(this);
    const extractionZone = convoyGoals(this);
    if (!extractionZone.length) return;
    // Breadth-first routing may briefly move away from extraction to get
    // around cover; the former greedy step could stay on its own cell forever.
    const visited = new Set([`${this.escortUnit.gridX},${this.escortUnit.gridY}`]);
    const queue = [{ x: this.escortUnit.gridX, y: this.escortUnit.gridY, first: null }];
    let next = null;
    for (let index = 0; index < queue.length; index++) {
      const cell = queue[index];
      if (extractionZone.some(target => target.x === cell.x && target.y === cell.y)) {
        next = cell.first;
        if (!next) this.updateTacticsObjective();
        break;
      }
      for (const direction of [{ x: 1, y: 0 }, { x: 0, y: -1 }, { x: 0, y: 1 }, { x: -1, y: 0 }]) {
        const candidate = { x: cell.x + direction.x, y: cell.y + direction.y };
        const key = `${candidate.x},${candidate.y}`;
        if (visited.has(key) || !this.isInsideGrid(candidate.x, candidate.y) || this.isCellOccupied(candidate.x, candidate.y, this.escortUnit)) continue;
        visited.add(key);
        queue.push({ ...candidate, first: cell.first || candidate });
      }
    }
    if (!next) return;
    faceUnitToward(this.escortUnit, next);
    this.escortUnit.gridX = next.x;
    this.escortUnit.gridY = next.y;
    this.escortUnit.state = 'run';
    const escortScreen = this.gridToScreen(next.x, next.y);
    this.particles.add(escortScreen.x, escortScreen.y, 0, -1, '#39c5bb', 9, 34, 'text', 'ESCORTE');
    this.updateTacticsObjective();
  }

  applyTacticsMissionPressure() {
    if (this.sourceScene) return;
    if (this.gameOver || this.turnsElapsed <= 0) return;
    const { reinforcementEvery, hazardPulseEvery } = this.missionProfile;
    this.advanceEscortUnit();
    if (this.gameOver || this.hazardsDisabled) return;
    if (reinforcementEvery > 0 && this.turnsElapsed % reinforcementEvery === 0) {
      this.spawnTacticsReinforcement();
    }
    if (hazardPulseEvery > 0 && this.turnsElapsed % hazardPulseEvery === 0) {
      this.applyHazardPulse();
    }
  }

  findOpenTacticsSpawn(spawns = []) {
    if (this.verticalTerrain) return this.verticalTerrain.openSpawn(spawns);
    const portalSpawns = this.tiles
      .filter(tile => tile.type === 'portalSpawn' && !this.sealedPortalKeys.has(`${tile.x},${tile.y}`))
      .map(tile => ({ x: tile.x, y: tile.y }));
    return [...portalSpawns, ...spawns].find(spawn => this.isInsideGrid(spawn.x, spawn.y) && !this.isCellOccupied(spawn.x, spawn.y, null));
  }

  spawnTacticsReinforcement() {
    const monstersList = this.enemiesData.monsters || [];
    const template = monstersList[this.reinforcementsCalled % Math.max(1, monstersList.length)] || monstersList[0];
    if (!template) return;
    const spawn = this.findOpenTacticsSpawn([
      ...(this.battlefield.monsterSpawns || []),
      ...(this.battlefield.bossSpawns || [])
    ]);
    if (!spawn) return;
    const pressureScale = 0.68 + this.missionProfile.pressure * 0.08;
    const reinforcementScreen = this.getUnitScreenPosition(spawn.x, spawn.y, spawn.surfaceId);
    const reinforcement = {
      ...preserveEnemySpriteIdentity(template, this.stage.universe),
      name: `${template.name} Echo ${this.reinforcementsCalled + 1}`,
      gridX: spawn.x,
      gridY: spawn.y,
      surfaceId: spawn.surfaceId,
      x: reinforcementScreen.x,
      y: reinforcementScreen.y,
      state: 'idle',
      stateTimer: 0,
      maxHp: Math.round((template.hp || 90) * pressureScale),
      currentHp: Math.round((template.hp || 90) * pressureScale),
      facing: -1,
      isBoss: false,
      statusEffects: { infected: 0, glitched: 0, radiated: 0 },
      reinforcement: true
    };
    this.faceNearestOpponent(reinforcement, this.heroes);
    if (this.opponentControl === 'p2') this.normalizeEnemyActions(reinforcement);
    this.enemies.push(reinforcement);
    this.turnQueue.push({ unit: reinforcement, type: 'enemy' });
    this.reinforcementsCalled++;
    this.particles.add(reinforcement.x, reinforcement.y - 34, 0, -1, '#ff8a50', 11, 45, 'text', 'RENFORT');
  }

  applyHazardPulse() {
    if (this.verticalTerrain) return this.verticalTerrain.hazardPulse();
    if (this.hazardsDisabled) return;
    const hazardTiles = this.tiles.filter(tile => tile.type === 'hazard');
    if (!hazardTiles.length) return;
    const radius = this.missionProfile.hazardRadius || 0;
    const units = [
      ...this.heroes.filter(unit => unit.currentHp > 0),
      ...this.enemies.filter(unit => unit.currentHp > 0)
    ];
    hazardTiles.forEach(tile => {
      const { x: px, y: py } = this.gridToScreen(tile.x, tile.y);
      this.particles.add(px, py - 18, 0, -1, '#ff5b5b', 10, 42, 'text', 'SURTENSION');
      units.forEach(unit => {
        const dist = Math.abs(unit.gridX - tile.x) + Math.abs(unit.gridY - tile.y);
        if (dist <= radius) {
          this.applySourceAmbientDamageWave16(unit, 8 + this.missionProfile.pressure * 2, { floor: unit.isBoss ? 1 : 0, kind: 'hazard-pulse' });
          const { x: ux, y: uy } = this.getUnitScreenPosition(unit.gridX, unit.gridY, unit.surfaceId);
          this.particles.add(ux, uy - 28, 0, -1, '#ff5b5b', 10, 38, 'text', 'PULSE');
        }
      });
    });
    this.hazardPulses++;
  }

  applyTacticalBattleItem(pickup, source = 'manual', triggerSide = this.activeUnitType) {
    if (this.sourceScene) return false;
    if (!pickup || this.disposed || this.paused || this.gameOver) return false;
    if (source === 'tactics-step' && this.verticalTerrain && (
      !this.isActiveCombatant() || this.activeUnit.terrainMotion || triggerSide !== this.activeUnitType
      || pickup.surfaceId !== this.activeUnit.surfaceId
    )) return false;
    const tier = pickup.tier || 'pickup';
    const effect = pickup.effect || {};
    const color = pickup.color || '#39c5bb';
    const triggerX = pickup.gridX ?? this.activeUnit?.gridX ?? 0;
    const triggerY = pickup.gridY ?? this.activeUnit?.gridY ?? 0;
    const triggerSurface = this.verticalTerrain?.surface(pickup.surfaceId
      || (pickup.gridX === undefined && pickup.gridY === undefined ? this.activeUnit?.surfaceId : { x: triggerX, y: triggerY }));
    if (this.verticalTerrain && !triggerSurface) return false;
    const opponentTriggered = this.opponentControl === 'p2' && triggerSide === 'enemy';
    const allies = opponentTriggered ? this.enemies : this.heroes;
    const targets = opponentTriggered ? this.heroes : this.enemies;
    const symmetricEffect = [
      'damage',
      'summonDamage',
      'ultimateDamage',
      'heal',
      'shield',
      'charge'
    ].some(key => Number(effect[key]) > 0);
    const itemAttacker = {
      gridX: triggerX,
      gridY: triggerY,
      surfaceId: triggerSurface?.id,
      stats: { atk: 1 },
      simple: { dmg: 1 },
      primaryColor: color
    };
    this.tacticalItemsUsed++;

    // Future effects without an explicit mirrored value stay neutral for P2.
    // Never fall back to the P1-oriented default heal/damage in that case.
    if (opponentTriggered && !symmetricEffect) {
      const neutralScreen = this.gridToScreen(triggerX, triggerY);
      this.particles.add(
        neutralScreen.x,
        neutralScreen.y,
        0,
        -1,
        color,
        10,
        42,
        'text',
        'NEUTRE P2'
      );
      return true;
    }

    if (tier === 'ultimate') {
      const damage = Math.max(effect.ultimateDamage || 180, 160);
      targets.forEach(target => {
        if (target.currentHp > 0) {
          this.tacticalItemImpact += this.applyDamage(itemAttacker, target, damage, null, { ignoreCover: true });
        }
      });
      this.particles.add(this.width / 2, this.gridStartY - 14, 0, -1, color, 14, 52, 'text', 'CARTE ULTIME');
      return true;
    }

    if (tier === 'summon') {
      const target = targets
        .filter(actor => actor.currentHp > 0)
        .sort((a, b) => b.currentHp - a.currentHp)[0];
      if (target) {
        const damage = Math.max(effect.summonDamage || 120, 90);
        this.tacticalItemImpact += this.applyDamage(itemAttacker, target, damage, 'glitched', { ignoreCover: true });
        this.particles.add(target.x, target.y - 44, 0, -1, color, 12, 44, 'text', 'ASSIST');
      }
      const reinforcementBudget = this.missionProfile.reinforcementEvery > 0 ? -1 : 0;
      this.reinforcementsCalled = Math.max(0, this.reinforcementsCalled + reinforcementBudget);
      return true;
    }

    const heal = Math.max(0, Number(effect.heal) || 0);
    const damage = Math.max(0, Number(effect.damage) || 0);
    const charge = Math.max(0, Number(effect.charge) || 0);
    allies.forEach(ally => {
      if (ally.currentHp <= 0) return;
      const dist = this.verticalTerrain ? this.verticalTerrain.itemDistance(triggerSurface.id, ally)
        : Math.abs(ally.gridX - triggerX) + Math.abs(ally.gridY - triggerY);
      if (dist <= 2) {
        const gained = applyCombatHealing(ally, heal);
        const shield = grantBattleItemShield(ally, effect.shield);
        if (typeof ally.specialCharge === 'number') {
          ally.specialCharge = Math.min(100, ally.specialCharge + charge);
        }
        this.tacticalItemImpact += gained + shield;
        this.particles.add(ally.x, ally.y - 28, 0, -1, color, 10, 38, 'text', '+TACT');
      }
    });
    targets.forEach(target => {
      if (target.currentHp <= 0) return;
      const dist = this.verticalTerrain ? this.verticalTerrain.itemDistance(triggerSurface.id, target)
        : Math.abs(target.gridX - triggerX) + Math.abs(target.gridY - triggerY);
      if (damage > 0 && dist <= 1) {
        this.tacticalItemImpact += this.applyDamage(itemAttacker, target, damage, null, { ignoreCover: true });
      }
    });
    const resourceScreen = this.gridToScreen(triggerX, triggerY, true, triggerSurface?.id);
    this.particles.add(resourceScreen.x, resourceScreen.y, 0, -1, color, 10, 42, 'text', 'RESSOURCE');
    return true;
  }

  getObjectiveFocusCells(unitType = 'hero', actor = this.activeUnit) {
    const goals = campaignGoals(this, unitType, actor);
    if (goals) return goals;
    if (this.objective === 'scarab_boarding' && this.scarabEncounter && unitType === 'hero') {
      if (!this.scarabEncounter.boarded) return [{ ...this.scarabEncounter.boardingCell }];
      return this.scarabEncounter.crew.filter(enemy => enemy.currentHp > 0)
        .map(enemy => ({ x: enemy.gridX, y: enemy.gridY, unit: enemy }));
    }
    if (this.verticalTerrain) return this.verticalTerrain.focusCells(unitType);
    if (this.objective === 'extract') return this.battlefield.extractionZone || [];
    if (this.objective === 'control') return this.tiles.filter(tile => tile.type === 'objective').map(tile => ({ x: tile.x, y: tile.y }));
    if (this.objective === 'protect') {
      return this.protectedArtifact ? [{ x: this.protectedArtifact.gridX, y: this.protectedArtifact.gridY, unit: this.protectedArtifact }] : [];
    }
    if (this.objective === 'portals') {
      return this.tiles
        .filter(tile => tile.type === 'portalSpawn' && !this.sealedPortalKeys.has(`${tile.x},${tile.y}`))
        .map(tile => ({ x: tile.x, y: tile.y }));
    }
    if (this.objective === 'artifact') {
      return this.tiles
        .filter(tile => tile.type === 'artifact' && !this.collectedArtifactKeys.has(`${tile.x},${tile.y}`))
        .map(tile => ({ x: tile.x, y: tile.y }));
    }
    if (this.objective === 'escort') {
      if (unitType === 'enemy' && this.escortUnit?.currentHp > 0) return [{ x: this.escortUnit.gridX, y: this.escortUnit.gridY, unit: this.escortUnit }];
      if (this.escortUnit?.currentHp > 0) return [{ x: this.escortUnit.gridX, y: this.escortUnit.gridY, unit: this.escortUnit }, ...(this.battlefield.extractionZone || [])];
    }
    if (this.objective === 'overload') {
      return this.enemies.filter(enemy => enemy.isBoss && enemy.currentHp > 0).map(enemy => ({ x: enemy.gridX, y: enemy.gridY, unit: enemy }));
    }
    if (this.objective === 'disable') {
      return this.obstacles.filter(item => item.type === 'objective' && item.hp > 0).map(item => ({ x: item.gridX, y: item.gridY, unit: item }));
    }
    if (this.objective === 'commander') {
      return this.enemies.filter(enemy => enemy.isBoss && enemy.currentHp > 0).map(enemy => ({ x: enemy.gridX, y: enemy.gridY, unit: enemy }));
    }
    if (this.objective === 'survive' && unitType === 'hero') {
      return this.tiles.filter(tile => ['heal', 'heavyCover', 'lightCover', 'high'].includes(tile.type)).map(tile => ({ x: tile.x, y: tile.y }));
    }
    return [];
  }

  getClosestObjectiveCell(unit, unitType = 'hero') {
    if (this.verticalTerrain) return this.verticalTerrain.closestObjective(unit, unitType);
    const cells = this.getObjectiveFocusCells(unitType, unit);
    if (!cells.length) return null;
    return cells.reduce((best, cell) => {
      const dist = Math.abs(unit.gridX - cell.x) + Math.abs(unit.gridY - cell.y);
      return !best || dist < best.dist ? { ...cell, dist } : best;
    }, null);
  }

  getObjectiveRouteMove(hero, actionType = 'simple') {
    let goals = this.getObjectiveFocusCells('hero', hero);
    if (this.objective === 'disable' || (this.scarabEncounter && this.scarabEncounter.boarded)) {
      const devices = goals.map(goal => goal.unit).filter(Boolean);
      goals = [];
      for (let y = 0; y < this.rows; y++) {
        for (let x = 0; x < this.cols; x++) {
          if (this.isCellOccupied(x, y, hero)) continue;
          const probe = { ...hero, gridX: x, gridY: y, _tacticsSourceUnit: hero };
          const profile = this.getAttackProfile(probe, actionType);
          if (devices.some(device => this.canAttackCell(probe, device, profile)
            && this.getAttackTargets(probe, device, actionType, 'hero').some(entry => entry.unit === device))) {
            goals.push({ x, y });
          }
        }
      }
    }
    if (!goals.length) return null;
    const budget = Math.max(0, this.movementBudget - this.movementSpent);
    const origin = { x: hero.gridX, y: hero.gridY, cost: 0 };
    const queue = [{ ...origin, path: [origin] }];
    const costs = new Map([[`${origin.x},${origin.y}`, 0]]);
    // Find a full route before taking this turn's affordable steps. This can
    // deliberately move away from a beacon to get around a wall or obstacle.
    while (queue.length) {
      queue.sort((a, b) => a.cost - b.cost);
      const cell = queue.shift();
      if (cell.cost !== costs.get(`${cell.x},${cell.y}`)) continue;
      if (goals.some(goal => goal.x === cell.x && goal.y === cell.y)) {
        const stopsMovement = getTacticsGuardStops(this, hero);
        const steps = cell.path.filter(step => step.cost <= budget);
        const stop = steps.find(step => step !== cell.path[0] && stopsMovement?.(step));
        return stop ? applyTacticsGuardStop(stop, stopsMovement(stop), budget) : steps.at(-1);
      }
      for (const delta of [{ x: 1, y: 0 }, { x: 0, y: -1 }, { x: 0, y: 1 }, { x: -1, y: 0 }]) {
        const next = { x: cell.x + delta.x, y: cell.y + delta.y };
        if (!this.isInsideGrid(next.x, next.y) || this.isCellOccupied(next.x, next.y, hero)) continue;
        const cost = cell.cost + this.getTileMoveCost(next.x, next.y, hero);
        const key = `${next.x},${next.y}`;
        if (cost >= (costs.get(key) ?? Infinity)) continue;
        costs.set(key, cost);
        const step = { ...next, cost };
        queue.push({ ...step, path: [...cell.path, step] });
      }
    }
    return null;
  }

  scoreObjectiveMove(unit, cell, objectiveCell, threatMap, unitType = 'hero') {
    const tile = this.getTileAt(cell.x, cell.y);
    const threat = threatMap.get(`${cell.x},${cell.y}`)?.count || 0;
    const objectiveDist = objectiveCell ? Math.abs(objectiveCell.x - cell.x) + Math.abs(objectiveCell.y - cell.y) : 0;
    let score = -objectiveDist * 6 - threat * (unitType === 'hero' ? 5 : 2);
    if (tile?.type === 'high') score += unitType === 'hero' ? 4 : 2;
    if (tile?.type === 'heavyCover') score += unitType === 'hero' ? 5 : 1;
    if (tile?.type === 'lightCover') score += unitType === 'hero' ? 3 : 1;
    if (tile?.type === 'heal' && unitType === 'hero' && unit.currentHp < unit.maxHp) score += 7;
    if (tile?.type === 'hazard' && !this.hazardsDisabled) score -= unitType === 'hero' ? 8 : 3;
    if (tile?.type === 'portalSpawn') score += this.objective === 'portals' && unitType === 'hero' ? 14 : unitType === 'enemy' ? 6 : -2;
    if (tile?.type === 'artifact') score += ['artifact', 'protect', 'escort'].includes(this.objective) && unitType === 'hero' ? 10 : unitType === 'enemy' ? 7 : 0;
    if (this.objective === 'control' && tile?.type === 'objective') score += unitType === 'hero' ? 10 : 8;
    if (this.objective === 'extract' && (this.battlefield.extractionZone || []).some(zone => zone.x === cell.x && zone.y === cell.y)) score += unitType === 'hero' ? 12 : 7;
    if (this.objective === 'escort' && this.escortUnit) {
      const escortDist = Math.abs(this.escortUnit.gridX - cell.x) + Math.abs(this.escortUnit.gridY - cell.y);
      score += unitType === 'hero' ? Math.max(0, 8 - escortDist * 2) : Math.max(0, 7 - escortDist * 2);
    }
    return score;
  }

  getEnemyTacticsRole(enemy) {
    const text = `${enemy.name || ''} ${enemy.weapon || ''} ${enemy.type || ''}`.toLowerCase();
    if (enemy.isBoss) return enemy.spd >= 9 ? 'bossController' : 'tank';
    if (/sniper|rifle|gun|laser|drone|turret|archer|caster/.test(text)) return 'shooter';
    if (/assassin|stalker|hunter|runner|predator|ninja/.test(text) || enemy.spd >= 11) return 'assassin';
    if (/medic|support|priest|engineer|buffer|healer/.test(text)) return 'support';
    if (/brute|tank|heavy|bunker|sentinel|juggernaut/.test(text) || enemy.def >= 10) return 'tank';
    return 'monster';
  }

  getEnemyRoleRange(role, enemy) {
    if (role === 'shooter' || role === 'support' || role === 'bossController') return enemy.isBoss ? 3 : 2;
    if (role === 'assassin') return 1;
    return enemy.isBoss ? 2 : 1;
  }

  getEnemyPreferredTarget(enemy, role, closestHero) {
    if (this.objective === 'protect' && this.protectedArtifact?.hp > 0) return this.protectedArtifact;
    if (this.objective === 'escort' && this.escortUnit?.currentHp > 0) return this.escortUnit;
    if (role === 'assassin') {
      return this.heroes
        .filter(hero => hero.currentHp > 0)
        .sort((a, b) => (a.currentHp / a.maxHp) - (b.currentHp / b.maxHp))[0] || closestHero;
    }
    if (role === 'tank' || role === 'bossController') {
      const objectiveCell = this.getClosestObjectiveCell(enemy, 'enemy');
      if (objectiveCell?.unit) return objectiveCell.unit;
    }
    return closestHero;
  }

  trySupportAI() {
    const actor = this.activeUnit;
    if (!this.isActiveCombatant(actor) || this.paused || this.disposed || this.gameOver
      || this.interruptedTurn === this.turnSerial || ['end', 'resolving', 'source-action', 'source-stun'].includes(this.actionPhase)) return false;
    const reachable = this.getReachableCells(actor, Math.max(0, this.movementBudget - this.movementSpent));
    let best = null;
    for (const actionType of ['special', 'secondary', 'defense', 'simple']) {
      if (actionType === 'special' && (!Number.isFinite(actor.specialCharge) || actor.specialCharge < 100)) continue;
      if (actionType === 'secondary' && (!Number.isFinite(actor.cooldown) || actor.cooldown > 0)) continue;
      const profile = getTacticsSupportProfile(actor, actionType);
      if (!profile) continue;
      for (const cell of reachable) {
        const probe = { ...actor, gridX: cell.x, gridY: cell.y, _tacticsSourceUnit: actor };
        for (const target of getTacticsSupportCandidates(this, probe, profile)) {
          const entries = resolveTacticsSupport(this, probe, actionType, target);
          const score = entries.reduce((total, entry) => total + entry.amount
            + entry.cleanses.length * 12 + (['buff', 'guard'].includes(entry.effect) ? 8 : 0), 0) - (cell.cost || 0) * 2;
          if (score > 0 && (!best || score > best.score)) best = { actionType, cell, target, entries, score };
        }
      }
    }
    if (!best) return false;
    const committedSupport = captureTacticsSupportCommitment(this, actor, best.actionType, best.entries);
    const moved = actor.gridX !== best.cell.x || actor.gridY !== best.cell.y;
    faceUnitToward(actor, best.cell);
    actor.gridX = best.cell.x; actor.gridY = best.cell.y;
    this.movementSpent += best.cell.cost || 0;
    if (moved) this.applyStartTileEffect(actor, true);
    if (this.gameOver) return true;
    if (!this.isActiveCombatant(actor)) { this.endActiveTurn(); return true; }
    const anchor = { gridX: best.target.gridX, gridY: best.target.gridY };
    this.actionPhase = 'resolving';
    this.scheduleTurn(() => {
      const entries = resolveTacticsSupport(this, actor, best.actionType, anchor);
      // Contract and target lifetimes are frozen; geometry and missing HP are not.
      const valid = committedSupport(entries) && entries.some(entry => entry.unit === best.target);
      if (valid && this.performSupportAction(actor, anchor, best.actionType).length) {
        actor.state = 'attack'; actor.stateTimer = 25;
        if (best.actionType === 'secondary') actor.cooldown = Math.round((actor.secondary.cd ?? 3) * 60);
        if (best.actionType === 'special') actor.specialCharge = 0;
        else actor.specialCharge = Math.min(100, actor.specialCharge + (best.actionType === 'secondary' ? 20 : 12));
      }
      if (!this.gameOver) this.endActiveTurn();
    }, 500);
    return true;
  }

  runEnemyAI() {
    if (this.disposed || this.gameOver || this.paused || !this.activeUnit || this.activeUnitType !== 'enemy' || ['end', 'resolving', 'source-action', 'source-stun'].includes(this.actionPhase)) return;
    if (this.activeUnit.state === 'hit' && this.activeUnit.stateTimer > 0) {
      if (![...this.timers].some(timer => timer.actor === this.activeUnit && timer.turnSerial === this.turnSerial)) {
        this.scheduleTurn(() => this.runEnemyAI(), 50);
      }
      return;
    }
    if(isSourceKittenWave17(this.activeUnit)){
      const actor=this.activeUnit;if(this.isTacticsControlled(actor))return;
      const reachable=this.getReachableCells(actor,1).filter(c=>c.x!==actor.gridX||c.y!==actor.gridY);
      const dist=c=>Math.min(...this.heroes.filter(h=>h.currentHp>0).map(h=>Math.abs(h.gridX-c.x)+Math.abs(h.gridY-c.y)));
      const next=reachable.sort((a,b)=>dist(b)-dist(a))[0];
      if(next&&this.verticalTerrain){this.verticalTerrain.move(actor,next.surfaceId||{x:next.x,y:next.y},()=>this.endActiveTurn());return;}
      if(next){actor.gridX=next.x;actor.gridY=next.y;actor.state='run';actor.stateTimer=12;}
      this.endActiveTurn();return;
    }

    if (this.sourceTacticsWave16.ai()) return;
    if (this.isTacticsControlled(this.activeUnit)) return;
    if (this.runValHealingAI('enemy')) return;
    if (this.verticalTerrain) return this.verticalTerrain.runAI('enemy');
    if (this.gameOver || this.activeUnit.currentHp <= 0) {
      this.startTurn();
      return;
    }

    const enemy = this.activeUnit;
    if (this.trySupportAI()) return;
    if (this.rexEncounter && enemy === this.rexEncounter.body) { this.runRexEnemyAI(); return; }
    this.actionPhase = 'resolving';
    const role = this.getEnemyTacticsRole(enemy);

    let closestHero = null;
    let minDist = 999;
    this.heroes.forEach(h => {
      if (h.currentHp > 0) {
        const d = Math.abs(h.gridX - enemy.gridX) + Math.abs(h.gridY - enemy.gridY);
        if (d < minDist) {
          minDist = d;
          closestHero = h;
        }
      }
    });

    if (!closestHero) {
      this.endActiveTurn();
      return;
    }

    const tacticalTarget = this.getEnemyPreferredTarget(enemy, role, closestHero);
    const objectiveCell = ['control', 'extract', 'protect', 'escort', 'portals'].includes(this.objective)
      ? this.getClosestObjectiveCell(enemy, 'enemy')
      : null;
    const pressureTarget = objectiveCell || tacticalTarget || closestHero;
    let bestX = enemy.gridX;
    let bestY = enemy.gridY;
    let bestCost = 0;
    let bestScore = -999;

    // Movement speed halved if glitched
    const maxMoveRange = Math.max(0, this.movementBudget - this.movementSpent);
    const emptyThreatMap = new Map();

    this.getReachableCells(enemy, maxMoveRange).forEach(cell => {
      const pressureDist = Math.abs((pressureTarget.gridX ?? pressureTarget.x) - cell.x) + Math.abs((pressureTarget.gridY ?? pressureTarget.y) - cell.y);
      const simulatedEnemy = {
        ...enemy,
        gridX: cell.x,
        gridY: cell.y,
        _tacticsSourceUnit: enemy
      };
      const hasShot = !!this.getAttackAnchorForTarget(
        simulatedEnemy,
        tacticalTarget,
        'enemy',
        'enemy'
      );
      const objectiveScore = objectiveCell ? this.scoreObjectiveMove(enemy, cell, objectiveCell, emptyThreatMap, 'enemy') : -pressureDist * 4;
      const tile = this.getTileAt(cell.x, cell.y);
      const roleScore =
        (role === 'shooter' && tile?.type === 'high' ? 10 : 0) +
        (role === 'tank' && tile?.type === 'heavyCover' ? 8 : 0) +
        (role === 'assassin' ? Math.max(0, 8 - pressureDist * 2) : 0) +
        (role === 'support' && tile?.type === 'portalSpawn' ? 8 : 0) +
        (role === 'bossController' && tile?.type === 'objective' ? 9 : 0);
      const score = objectiveScore + roleScore + (hasShot ? 12 : 0);
      if (score > bestScore) {
        bestScore = score;
        bestX = cell.x;
        bestY = cell.y;
        bestCost = cell.cost || 0;
      }
    });

    const moved = enemy.gridX !== bestX || enemy.gridY !== bestY;
    faceUnitToward(enemy, { x: bestX, y: bestY });
    enemy.gridX = bestX;
    enemy.gridY = bestY;
    this.movementSpent += bestCost;
    if (moved) this.applyStartTileEffect(enemy);
    if (this.gameOver) return;
    if (!this.isActiveCombatant(enemy)) { this.endActiveTurn(); return; }
    this.playSfx('jump');

    const attackTarget = this.getEnemyPreferredTarget(enemy, role, closestHero);
    // Once movement ends, target intent wins over stale horizontal movement
    // facing, even when this turn ultimately cannot fire.
    faceUnitToward(enemy, attackTarget || closestHero);
    const attackAnchor = this.getAttackAnchorForTarget(enemy, attackTarget, 'enemy', 'enemy');
    const committedAttack = captureTacticsAttackCommitment(this, enemy, 'enemy',
      attackAnchor ? this.getAttackTargets(enemy, attackAnchor, 'enemy', 'enemy') : [], 'enemy');
    let status = null;
    if (enemy.name.includes('Nemesis')) status = 'infected';
    if (enemy.name.includes('Smith')) status = 'glitched';
    if (enemy.name.includes('Deathclaw') || enemy.name.includes('Cyberdemon')) status = 'radiated';

    this.scheduleTurn(() => {
      if (this.isTacticsControlled(enemy)) { this.endActiveTurn(); return; }
      if (!committedAttack.canResolve()) { this.endActiveTurn(); return; }
      if (attackAnchor && committedAttack.accepts(attackTarget) && this.canAttackCell(enemy, attackAnchor, 'enemy')
        && this.getAttackTargets(enemy, attackAnchor, 'enemy', 'enemy').some(entry => entry.unit === attackTarget)) {
        faceUnitToward(enemy, attackAnchor);
        enemy.state = 'attack';
        enemy.stateTimer = 20;
        this.playSfx(enemy.weapon === 'gun' || enemy.weapon === 'laser' ? 'shoot' : 'slash');

        const roleDamage = role === 'tank' ? enemy.atk * 0.9 : role === 'assassin' ? enemy.atk * 1.15 : enemy.atk;
        this.applyProfiledAttack(enemy, attackAnchor, 'enemy', roleDamage, status, 'enemy', committedAttack);
      } else if (!attackAnchor && ['tank', 'bossController'].includes(role)) {
        const obstacle = this.obstacles.find(item => item.hp > 0 && Math.abs(item.gridX - enemy.gridX) + Math.abs(item.gridY - enemy.gridY) <= 1);
        if (obstacle) {
          faceUnitToward(enemy, obstacle);
          enemy.state = 'attack';
          enemy.stateTimer = 20;
          this.applyDamage(enemy, obstacle, enemy.isBoss ? enemy.atk * 1.6 : enemy.atk * 1.1, null, { ignoreCover: true });
        } else tryTacticsTankGuard(this, enemy);
      } else if (!attackAnchor && role === 'support') {
        const ally = this.enemies.filter(e => e.currentHp > 0 && e.currentHp < e.maxHp).sort((a, b) => a.currentHp - b.currentHp)[0];
        if (ally) {
          applyCombatHealing(ally, 18);
          this.particles.add(ally.x, ally.y - 28, 0, -1, '#2ecc71', 10, 38, 'text', 'BUFF');
        }
      }
      this.endActiveTurn();
    }, 400);
  }

  runHeroAI() {
    if (this.disposed || this.paused || this.gameOver || !this.isActiveCombatant() || this.activeUnitType !== 'hero'
      || !['move', 'action'].includes(this.actionPhase) || this.interruptedTurn === this.turnSerial) return;
    if (this.activeUnit.state === 'hit' && this.activeUnit.stateTimer > 0) {
      if (![...this.timers].some(timer => timer.actor === this.activeUnit && timer.turnSerial === this.turnSerial)) {
        this.scheduleTurn(() => this.runHeroAI(), 50);
      }
      return;
    }
    if (this.sourceScene) { runSourceSceneAI(this); return; }
    if (this.rexEncounter) { this.runRexHeroAI(); return; }
    if (this.sourceTacticsWave16.ai()) return;
    if (this.isTacticsControlled(this.activeUnit)) return;
    if (this.runValHealingAI('hero')) return;
    if (this.verticalTerrain) return this.verticalTerrain.runAI('hero');
    if (this.gameOver || this.activeUnit.currentHp <= 0 || this.activeUnitType !== 'hero') return;

    const hero = this.activeUnit;
    // Recasting a buff forever must not keep an agent away from the last pad.
    const kind = campaignKind(this);
    if ((!kind || (kind !== 'proof' && this.enemies.some(u => u.currentHp > 0))) && this.trySupportAI()) return;
    let chosenAction = 'simple';
    if (canUseTacticsAttack(this, hero, 'special')) {
      chosenAction = 'special';
    } else if (canUseTacticsAttack(this, hero, 'secondary')) {
      chosenAction = 'secondary';
    }
    if (getBlackPearlSourceAmmunition(hero, chosenAction) && hero.sourceAmmoRemaining <= 0) chosenAction = 'simple';

    this.actionPhase = 'resolving';
    // 1. Find closest enemy
    let closestEnemy = null;
    let minDist = 999;
    this.enemies.forEach(e => {
      if (e.currentHp > 0 && !(this.scarabEncounter && e.scarabHull)) {
        const d = Math.abs(e.gridX - hero.gridX) + Math.abs(e.gridY - hero.gridY);
        if (d < minDist) {
          minDist = d;
          closestEnemy = e;
        }
      }
    });

    const enemiesCleared = !closestEnemy;
    if (enemiesCleared && this.objective === 'disable') {
      closestEnemy = this.getClosestObjectiveCell(hero, 'hero')?.unit || null;
    }

    if (!closestEnemy) {
      if (this.objective === 'escort' && this.escortUnit?.currentHp > 0) {
        const escort = this.escortUnit;
        const exit = this.battlefield.extractionZone?.[0] || escort;
        const best = this.getReachableCells(hero, Math.max(0, this.movementBudget - this.movementSpent))
          .sort((a, b) => {
            const score = cell => {
              const dx = cell.x - escort.gridX;
              const dy = cell.y - escort.gridY;
              const ahead = dx * ((exit.x ?? exit.gridX) - escort.gridX) + dy * ((exit.y ?? exit.gridY) - escort.gridY) > 0;
              return (Math.abs(dx) + Math.abs(dy)) * 100 + (ahead ? 10 : 0) + (cell.cost || 0);
            };
            return score(a) - score(b);
          })[0];
        if (best) {
          const moved = hero.gridX !== best.x || hero.gridY !== best.y;
          faceUnitToward(hero, best);
          hero.gridX = best.x;
          hero.gridY = best.y;
          this.movementSpent += best.cost || 0;
          if (moved) this.applyStartTileEffect(hero);
        }
      } else {
        const best = this.getObjectiveRouteMove(hero);
        if (best) {
          const moved = hero.gridX !== best.x || hero.gridY !== best.y;
          faceUnitToward(hero, best);
          hero.gridX = best.x;
          hero.gridY = best.y;
          this.movementSpent += best.cost || 0;
          if (moved || campaignKind(this)) this.applyStartTileEffect(hero, true, !moved);
        }
      }
      this.endActiveTurn();
      return;
    }

    // 2. Choose best movement cell
    let bestMoveCell = { x: hero.gridX, y: hero.gridY };
    let bestMoveScore = -999;
    const objectiveCell = this.getClosestObjectiveCell(hero, 'hero');
    const threatMap = this.getEnemyThreatMap();

    this.getReachableCells(hero, Math.max(0, this.movementBudget - this.movementSpent)).forEach(cell => {
      const d = Math.abs(closestEnemy.gridX - cell.x) + Math.abs(closestEnemy.gridY - cell.y);
      const simulatedHero = {
        ...hero,
        gridX: cell.x,
        gridY: cell.y,
        _tacticsSourceUnit: hero
      };
      const attackProfile = this.getAttackProfile(simulatedHero, chosenAction);
      const directShot = this.canAttackCell(simulatedHero, closestEnemy, attackProfile)
        && this.getAttackTargets(simulatedHero, closestEnemy, chosenAction, 'hero')
          .some(entry => entry.unit === closestEnemy);
      const splashAnchor = directShot
        ? null
        : this.getAttackAnchorForTarget(
          simulatedHero,
          closestEnemy,
          chosenAction,
          'hero'
        );
      const hasShot = directShot || !!splashAnchor;
      const objectiveScore = objectiveCell ? this.scoreObjectiveMove(hero, cell, objectiveCell, threatMap, 'hero') : -d * 4;
      const score = objectiveScore + (hasShot ? 10 : 0);
      if (score > bestMoveScore) {
        bestMoveScore = score;
        bestMoveCell = cell;
      }
    });
    if (enemiesCleared && this.objective === 'disable') {
      bestMoveCell = this.getObjectiveRouteMove(hero, chosenAction) || bestMoveCell;
    }
    if (this.scarabEncounter || campaignGoals(this, 'hero', hero)) {
      bestMoveCell = this.getObjectiveRouteMove(hero, chosenAction) || bestMoveCell;
    }

    // Move there
    const startCell = { x: hero.gridX, y: hero.gridY };
    faceUnitToward(hero, bestMoveCell);
    hero.gridX = bestMoveCell.x;
    hero.gridY = bestMoveCell.y;
    this.movementSpent += bestMoveCell.cost || 0;
    const moved = bestMoveCell.x !== startCell.x || bestMoveCell.y !== startCell.y;
    if (moved || campaignKind(this)) this.applyStartTileEffect(hero, true, !moved);
    if (this.gameOver) return;
    if (!this.isActiveCombatant(hero)) { this.endActiveTurn(); return; }
    this.playSfx('jump');

    this.actionPhase = 'resolving';

    this.selectedAction = chosenAction;
    this.calculateAttackRange();

    // 4. Find target
    let target = null;
    let attackAnchor = null;
    let targetDist = 999;

    const findTargetIn = (candidates) => candidates.forEach(candidate => {
      if ((candidate.currentHp ?? candidate.hp ?? 0) <= 0) return;
      const profile = this.getAttackProfile(hero, chosenAction);
      const directCell = { gridX: candidate.gridX, gridY: candidate.gridY };
      const directAnchor = this.canAttackCell(hero, candidate, profile)
        && this.getAttackTargets(hero, directCell, chosenAction, 'hero')
          .some(entry => entry.unit === candidate)
        ? directCell
        : null;
      const resolvedAnchor = directAnchor || this.getAttackAnchorForTarget(
        hero,
        candidate,
        chosenAction,
        'hero'
      );
      if (!resolvedAnchor) return;

      const d = Math.abs(candidate.gridX - hero.gridX) + Math.abs(candidate.gridY - hero.gridY);
      if (d < targetDist) {
        targetDist = d;
        target = candidate;
        attackAnchor = resolvedAnchor;
      }
    });
    const preferredEnemies = this.objective === 'commander'
      ? this.enemies.filter(e => e.isBoss)
      : this.scarabEncounter
        ? (this.scarabEncounter.boarded ? this.scarabEncounter.crew : this.enemies.filter(e => !e.scarabHull))
        : this.enemies;
    findTargetIn(preferredEnemies);
    if (!target && preferredEnemies !== this.enemies && !this.scarabEncounter) findTargetIn(this.enemies);

    // Check obstacles if no enemies in range
    if (!target) {
      findTargetIn(
        this.obstacles.filter(obstacle => (
          obstacle.hp > 0
          && (obstacle.type === 'barrel' || obstacle.type === 'objective')
        ))
      );
    }

    // Keep the chosen skill and confirmed lives; live geometry still decides hits.
    const committedAttack = captureTacticsAttackCommitment(this, hero, chosenAction,
      attackAnchor ? this.getAttackTargets(hero, attackAnchor, chosenAction, 'hero') : [], 'hero');
    const status = hero.id === 'leon' ? 'infected' : hero.id === 'neo' ? 'glitched' : null;
    // 5. Execute action after a delay
    this.scheduleTurn(() => {
      if (!this.isTacticsControlled(hero) && target && attackAnchor && committedAttack.canResolve() && committedAttack.accepts(target)
        && this.canAttackCell(hero, attackAnchor, chosenAction)
        && this.getAttackTargets(hero, attackAnchor, chosenAction, 'hero').some(entry => entry.unit === target)) {
        faceUnitToward(hero, attackAnchor);
        hero.state = chosenAction === 'special' ? 'special' : 'attack';
        hero.stateTimer = 25;

        if (chosenAction === 'simple') {
          if (!resolveCanonHeroAttackEffect(hero, hero.simple)) this.playSfx(hero.weaponType === 'gun' || hero.weaponType === 'laser' ? 'shoot' : 'slash');
          this.applyProfiledAttack(hero, attackAnchor, 'simple', this.getActionBaseDamage(hero, 'simple'), status, 'hero', committedAttack);
          hero.specialCharge = Math.min(100, hero.specialCharge + 15);
        } else if (chosenAction === 'secondary') {
          hero.cooldown = (hero.secondary.cd ?? 3) * 60;
          if (!resolveCanonHeroAttackEffect(hero, hero.secondary)) this.playSfx('shoot');
          this.applyProfiledAttack(hero, attackAnchor, 'secondary', this.getActionBaseDamage(hero, 'secondary'), status, 'hero', committedAttack);
          hero.specialCharge = Math.min(100, hero.specialCharge + 25);
        } else if (chosenAction === 'special') {
          hero.specialCharge = 0;
          if (!resolveCanonHeroAttackEffect(hero, hero.special)) this.playSfx('special');
          this.applyProfiledAttack(hero, attackAnchor, 'special', this.getActionBaseDamage(hero, 'special'), status, 'hero', committedAttack);
        }
      }
      this.endActiveTurn();
    }, 500);
  }

  applyEncounterDamage(defender, _amount, context = {}) {
    if (this.rexEncounter && defender === this.rexEncounter.body) {
      defender.currentHp = defender.maxHp;
      defender.statusEffects = { infected: 0, glitched: 0, radiated: 0 };
      if (defender.state === 'hit') { defender.state = 'idle'; defender.stateTimer = 0; }
      const point = this.getUnitScreenPosition(defender.gridX, defender.gridY);
      if (!context.silent) this.particles.add(point.x, point.y - 28, 0, -1, '#b5a4dc', 10, 42, 'text', 'VISER AU STINGER');
      return true;
    }
    if (this.scarabEncounter && defender === this.scarabEncounter.hull) {
      const point = this.getUnitScreenPosition(defender.gridX, defender.gridY);
      if (!context.silent) this.particles.add(point.x, point.y - 28, 0, -1, '#b5a4dc', 10, 42, 'text', 'COQUE IMMUNE');
      if (defender.state === 'hit') { defender.state = 'idle'; defender.stateTimer = 0; }
      return true;
    }
    return false;
  }

  getSourceSceneState() { return getSourceSceneState(this); }

  triggerSourceSceneAction(id, turnToken) { return executeSourceSceneCommand(this, id, turnToken); }

  aimSourceSceneMask(x, y, turnToken) { return aimSourceSceneMask(this, x, y, turnToken); }

  getRexEncounterState() {
    const encounter = this.rexEncounter;
    if (!encounter) return null;
    const hero = this.activeUnitType === 'hero' ? this.activeUnit : null;
    const available = Boolean(hero && this.heroes.includes(hero) && hero.currentHp > 0 && !this.paused && !this.gameOver && !this.disposed
      && ['move', 'action'].includes(this.actionPhase) && hero.state !== 'attack' && hero.state !== 'special'
      && !(hero.state === 'hit' && hero.stateTimer > 0));
    const profile = this.getAttackProfile(hero, 'rex_stinger');
    const inRange = Boolean(hero && this.getAttackDistance(hero, encounter.body, profile) >= profile.minRange
      && this.getAttackDistance(hero, encounter.body, profile) <= profile.range);
    const lineOfSight = Boolean(hero && this.hasLineOfSight(hero, encounter.body, 'rex_stinger'));
    return { ...getRexEncounterSummary(encounter), activeHeroId: hero?.battleId || hero?.runtimeId || hero?.id || null,
      selectedAction: this.selectedAction, stingerProfile: { range: 6, minRange: 2 },
      inRange, lineOfSight, targetLegal: inRange && lineOfSight,
      commands: { selectStinger: available && !encounter.complete,
        chaff: available && encounter.phase === 'radome' && encounter.chaffRemaining > 0 && encounter.chaffAttacksRemaining === 0 } };
  }

  triggerRexChaff() {
    if (!this.getRexEncounterState()?.commands.chaff || this.activeUnitType !== 'hero') return false;
    if (!activateRexChaff(this.rexEncounter)) return false;
    const hero = this.activeUnit;
    hero.state = 'attack'; hero.stateTimer = 20;
    this.playSfx('shield');
    const point = this.getUnitScreenPosition(hero.gridX, hero.gridY);
    this.particles.add(point.x, point.y - 30, 0, -1, '#bed6df', 10, 45, 'text', 'CHAFF');
    this.endActiveTurn();
    return true;
  }

  runRexEnemyAI() {
    const encounter = this.rexEncounter;
    if (!encounter || encounter.complete || this.disposed || this.gameOver || this.paused
      || this.activeUnitType !== 'enemy' || this.activeUnit !== encounter.body || encounter.body.currentHp <= 0 || this.actionPhase === 'end'
      || encounter.attackResolving) return false;
    encounter.attackResolving = true;
    const body = encounter.body;
    const pending = getRexAttackIntent(encounter);
    if (pending) faceUnitToward(body, pending.lockCell);
    this.scheduleTurn(() => {
      encounter.attackResolving = false;
      if (encounter.complete || this.activeUnit !== body || this.activeUnitType !== 'enemy' || this.actionPhase === 'end') return;
      const intent = getRexAttackIntent(encounter);
      let hitCount = 0;
      let damage = 0;
      if (intent) {
        const multiplier = { machine_guns: 0.75, missiles: 1, belly_laser: 1, stomp: 1.15 }[intent.kind];
        body.state = 'attack'; body.stateTimer = 20;
        this.playSfx(intent.kind === 'stomp' ? 'hit' : 'shoot');
        intent.cells.forEach(cell => {
          const point = this.getUnitScreenPosition(cell.x, cell.y);
          this.particles.add(point.x, point.y - 10, 0, -1, intent.kind === 'belly_laser' ? '#ff4136' : '#ffbd69', 5, 24, 'spark');
        });
        this.heroes.filter(hero => hero.currentHp > 0 && intent.cells.some(cell => cell.x === hero.gridX && cell.y === hero.gridY))
          .forEach(hero => {
            const before = hero.currentHp;
            this.applyDamage(body, hero, body.atk * multiplier * intent.damageMultiplier, null,
              { ignoreCover: intent.kind === 'stomp' || intent.kind === 'belly_laser', actionType: 'enemy' });
            damage += Math.max(0, before - hero.currentHp);
            hitCount++;
          });
        encounter.lastAttack = { kind: intent.kind, tracking: intent.tracking, radarDispersed: intent.radarDispersed, hitCount, damage };
      }
      finishRexAttack(encounter);
      encounter.attackIntent = prepareRexAttack(encounter, this.heroes, this.cols, this.rows);
      this.endActiveTurn();
    }, 400);
    return true;
  }

  selectRexStingerTarget() {
    if (!this.getRexEncounterState()?.commands.selectStinger) return false;
    if (this.actionPhase === 'action' && this.selectedAction === 'rex_stinger' && this.selectedActionExplicit) {
      return this.cancelSelectedAction();
    }
    this.selectedAction = 'rex_stinger';
    this.selectedActionExplicit = true;
    this.actionPhase = 'action';
    this.movementRange = [];
    this.calculateAttackRange();
    return true;
  }

  fireRexStingerAtCell(c, r) {
    const encounter = this.rexEncounter;
    const hero = this.activeUnit;
    if (!encounter || !this.getRexEncounterState()?.commands.selectStinger || this.activeUnitType !== 'hero'
      || this.actionPhase !== 'action' || this.selectedAction !== 'rex_stinger') return { handled: false, reason: 'inactive' };
    const body = encounter.body;
    if (c !== body.gridX || r !== body.gridY) return { handled: false, reason: 'rex-target-required' };
    const profile = this.getAttackProfile(hero, 'rex_stinger');
    if (!this.canAttackCell(hero, body, profile)) return { handled: false, reason: 'out-of-range-or-blocked' };
    const target = this.getAttackTargets(hero, { gridX: c, gridY: r }, 'rex_stinger', 'hero')
      .find(entry => entry.unit === body);
    if (!target) return { handled: false, reason: 'blocked' };

    faceUnitToward(hero, body);
    const phase = encounter.phase;
    let damage = this.getActionBaseDamage(hero, 'rex_stinger') * getCombatEventDamageMultiplier(hero);
    damage *= 1 - this.getCoverReduction(hero, body, 'rex_stinger');
    damage *= 1 - Math.min(0.3, getEffectiveCombatDefense(body, hero) / 100);
    damage = absorbBattleItemDamage(body, Math.round(damage * (0.9 + Math.random() * 0.2)));
    const result = damage > 0 ? applyRexStingerDamage(encounter, damage) : null;
    // A shielded missile still spends its turn. HP loss and lifedrain use actual target loss.
    if (!result) encounter.missileShots++;
    const applied = result?.damage || 0;
    this.damageDealt += applied;
    if (hero.talent === 'lifedrain' && applied > 0) {
      applyCombatHealing(hero, Math.round(applied * 0.1));
    }
    hero.state = 'attack'; hero.stateTimer = 25;
    hero.specialCharge = Math.min(100, (hero.specialCharge || 0) + 15);
    this.playSfx('shoot');
    const point = this.getUnitScreenPosition(c, r);
    this.particles.add(point.x, point.y - 28, 0, -1, '#ffeb3b', 12, 48, 'text', `${phase === 'radome' ? 'RADOME' : 'COCKPIT'} -${applied}`);
    if (result?.transition) {
      this.objectiveEvents++;
      this.particles.add(point.x, point.y - 48, 0, -1, '#d0e7f4', 10, 65, 'text', 'GRAY FOX : COCKPIT OUVERT');
    }
    if (result?.complete) {
      this.objectiveEvents++;
      body.rexDisabled = true; body.state = 'disabled'; body.stateTimer = 0;
      this.particles.add(point.x, point.y - 48, 0, -1, '#39c5bb', 10, 65, 'text', 'REX DESACTIVE ; LIQUID SURVIT');
    }
    this.updateTacticsObjective();
    this.endActiveTurn();
    return { handled: true, type: 'action', action: 'rex_stinger', target, targets: [target], damage: applied, phase };
  }

  runRexHeroAI() {
    const hero = this.activeUnit;
    const body = this.rexEncounter.body;
    const profile = this.getAttackProfile(hero, 'rex_stinger');
    const intent = getRexAttackIntent(this.rexEncounter);
    const reachable = this.getReachableCells(hero, Math.max(0, this.movementBudget - this.movementSpent));
    const scored = reachable.map(cell => {
      const probe = { ...hero, gridX: cell.x, gridY: cell.y, _tacticsSourceUnit: hero };
      const shot = this.canAttackCell(probe, body, this.getAttackProfile(probe, 'rex_stinger'))
        && this.getAttackTargets(probe, body, 'rex_stinger', 'hero').some(entry => entry.unit === body);
      const distance = this.getAttackDistance(probe, body, profile);
      const rangeError = Math.max(0, profile.minRange - distance, distance - profile.range);
      const threatened = intent?.cells.some(target => target.x === cell.x && target.y === cell.y);
      return { cell, shot, score: (shot ? 1000 : 0) - (threatened ? 250 : 0) - rangeError * 100 - (cell.cost || 0) };
    }).sort((a, b) => b.score - a.score);
    const best = scored[0];
    if (best) {
      hero.gridX = best.cell.x; hero.gridY = best.cell.y;
      this.movementSpent += best.cell.cost || 0;
      this.applyStartTileEffect(hero);
      this.playSfx('jump');
    }
    this.actionPhase = 'action'; this.selectedAction = 'rex_stinger'; this.selectedActionExplicit = false;
    if (intent?.kind === 'missiles' && intent.tracking === 'radar'
      && intent.cells.some(cell => cell.x === hero.gridX && cell.y === hero.gridY)
      && this.getRexEncounterState()?.commands.chaff) {
      this.triggerRexChaff(); return;
    }
    this.calculateAttackRange();
    this.scheduleTurn(() => {
      if (!this.fireRexStingerAtCell(body.gridX, body.gridY).handled) this.endActiveTurn();
    }, 500);
  }

  applyDamage(attacker, defender, baseDmg, statusEffect = null, options = {}) {
    if (defender?.combatEventBuffs?.iris_invuln > 0) return 0;
    if (!defender || !Number.isFinite(baseDmg) || baseDmg < 0 || this.disposed || this.paused || this.gameOver) return 0;
    const hp = this.protectedArtifacts.includes(defender) || ['barrier', 'barrel', 'objective'].includes(defender.type) ? defender.hp : defender.currentHp;
    if (!Number.isFinite(hp) || hp <= 0) return 0;
    if(isSourceKittenWave17(attacker))return 0;
    if(isMelodyWave17(attacker)&&!options.sourceGoldenLuteContactWave17)return 0;
    if(hasStockUberProtectionWave17(defender,[...this.heroes,...this.enemies],(a,b)=>this.heroes.includes(a)===this.heroes.includes(b)))return 0;
    const sourceHitWave16 = !!defender?.sourceProtectionWave16?.active || this.sourceTacticsWave16.owns(attacker, options.actionType || 'simple');
    if (sourceHitWave16 && !(baseDmg > 0)) return 0;
    if (baseDmg > 0) this.medicSupport?.release(attacker);
    if (this.medicSupport?.blockHit(attacker, defender, baseDmg)) return 0;
    if (this.applyEncounterDamage(defender, baseDmg, { kind: 'attack', attacker })) {
      const remaining = Number.isFinite(defender.currentHp) ? defender.currentHp : hp;
      return Math.max(0, Math.min(hp, hp - remaining));
    }
    const modifiers = this.getDamageModifiers(attacker, defender, options.actionType || 'simple', options.ignoreCover);
    baseDmg *= modifiers.multiplier;
    if (this.protectedArtifacts.includes(defender)) {
      const wasAlive = defender.hp > 0;
      defender.hp = Math.max(0, defender.hp - Math.round(baseDmg));
      const { x: targetPxX, y: targetPxY } = this.getUnitScreenPosition(defender.gridX, defender.gridY, defender.surfaceId);
      this.particles.add(targetPxX, targetPxY - 24, 0, -1, '#ffeb3b', 12, 42, 'text', `ARTEFACT -${Math.round(baseDmg)}`);
      if (wasAlive && defender.hp <= 0) {
        this.invalidateActorActions(defender);
        this.updateTacticsObjective();
      }
      return hp - defender.hp;
    }

    if (defender.type === 'barrier' || defender.type === 'barrel' || defender.type === 'objective') {
      // Destructible obstacle damage
      const wasAlive = defender.hp > 0;
      defender.hp = Math.max(0, defender.hp - Math.round(baseDmg));
      this.playSfx('hit');

      const { x: targetPxX, y: targetPxY } = this.gridToScreen(defender.gridX, defender.gridY, true, defender.surfaceId);
      this.particles.add(targetPxX, targetPxY - 20, 0, -1.5, '#7f8c8d', 12, 35, 'text', `${Math.round(baseDmg)}`);

      if (wasAlive && defender.hp <= 0) {
        this.invalidateActorActions(defender);
        this.playSfx('defeat');
        this.updateTacticsObjective();
        // Trigger Naquadah barrel explosion
        if (defender.type === 'barrel') {
          this.triggerBarrelExplosion(defender.gridX, defender.gridY, defender.surfaceId);
        }
      }
      return hp - defender.hp;
    }

    const { cover: coverReduction, facing, terrain } = modifiers;
    if (coverReduction > 0) {
      const point = this.getUnitScreenPosition(defender.gridX, defender.gridY, defender.surfaceId);
      this.particles.add(point.x, point.y - 48, 0, -1, '#4fc3f7', 10, 42, 'text', `COVER -${Math.round(coverReduction * 100)}%`);
    }
    if (facing.bonus > 0) {
      const point = this.getUnitScreenPosition(defender.gridX, defender.gridY, defender.surfaceId);
      this.particles.add(point.x, point.y - 58, 0, -1, '#ffeb3b', 10, 42, 'text', facing.label);
    }
    if (terrain.multiplier !== 1) {
      const point = this.getUnitScreenPosition(attacker.gridX, attacker.gridY);
      this.particles.add(point.x, point.y - 44, 0, -1, terrain.multiplier > 1 ? '#8fb3ff' : '#ff8a50', 9, 40, 'text', terrain.labels.join('+'));
    }

    // Old talents keep their ordering; typed source contacts defer mutation until protection and item preview accept positive HP damage.
    let sourceDeferredSuppressionWave16 = false;
    if (attacker && attacker.talent) {
      if (attacker.talent === 'reality_warp' && Math.random() < 0.20) {
        statusEffect = 'glitched';
      }
      if (attacker.talent === 'incendiary' && Math.random() < 0.25) {
        statusEffect = 'radiated';
      }
      if (attacker.talent === 'suppressing_fire' && defender.stats && sourceHitWave16) sourceDeferredSuppressionWave16 = true;
      if (attacker.talent === 'suppressing_fire' && defender.stats && !sourceHitWave16) {
        defender.stats.def = Math.round(defender.stats.def * 0.8);
        const { x: defPxX, y: defPxY } = this.getUnitScreenPosition(defender.gridX, defender.gridY, defender.surfaceId);
        this.particles.add(defPxX, defPxY - 45, 0, -1.2, '#3498db', 11, 50, 'text', 'DEF DOWN');
      }
    }

    const variance = (Math.random() * 0.2) + 0.9;
    const sequence = options.sourceSequenceWave16;
    const potential = baseDmg * variance;
    const budget = sequence ? allocateSourceSequenceDamageWave16(sequence.action, defender.battleId || defender.runtimeId || defender.id,
      potential, potential * sequence.fraction, 1) : Math.round(potential);
    if (sourceHitWave16 && !(budget > 0)) return 0;
    const protectionPotential = defender?.sourceProtectionWave16?.kind === 'mugman-super-art-ii' ? budget : previewBattleItemDamage(defender, budget);
    if (defender?.currentHp > 0 && protectionPotential > 0 && this.sourceTacticsWave16.intercept(defender, attacker, protectionPotential, options)) return 0;
    const finalDmg = absorbBattleItemDamage(defender, budget);
    if (sourceHitWave16 && !(finalDmg > 0)) return 0;
    if (sourceDeferredSuppressionWave16) {
      defender.stats.def = Math.round(defender.stats.def * .8);
      const position = this.getUnitScreenPosition(defender.gridX, defender.gridY, defender.surfaceId);
      this.particles.add(position.x, position.y - 45, 0, -1.2, '#3498db', 11, 50, 'text', 'DEF DOWN');
    }

    const defenderWasAlive = defender.currentHp > 0;
    const dealtDamage = Math.min(Math.max(0, defender.currentHp), finalDmg);
    defender.currentHp = Math.max(0, defender.currentHp - finalDmg);
    if (finalDmg > 0) noteSourceDamageWave16(defender);
    if(finalDmg>0&&defender.tacticsGyrodiskActionWave17){defender.tacticsGyrodiskActionWave17.cancelled=true;defender.tacticsGyrodiskActionWave17=null;}
    if (this.heroes.includes(attacker) && this.enemies.includes(defender)) this.damageDealt += dealtDamage;
    if (this.enemies.includes(attacker) && this.heroes.includes(defender)) this.damageTaken += dealtDamage;

    // Nanite lifesteal
    if (attacker && attacker.talent === 'lifedrain' && attacker.currentHp > 0 && attacker.gridX !== undefined) {
      const heal = applyCombatHealing(attacker, Math.round(dealtDamage * 0.10));
      const { x: atkPxX, y: atkPxY } = this.getUnitScreenPosition(attacker.gridX, attacker.gridY, attacker.surfaceId);
      if (heal > 0) this.particles.add(atkPxX, atkPxY - 20, 0, -1, '#2ecc71', 11, 40, 'text', `+${heal} HP`);
    }

    if (defender.state !== 'defense') {
      const hitDuration = defender.state === 'hit' ? defender.stateTimer : 0;
      defender.state = 'hit';
      defender.stateTimer = Math.max(hitDuration || 0, 15);
    }

    // Apply status effect
    if (statusEffect && defender.currentHp > 0 && defender.statusEffects) {
      defender.statusEffects[statusEffect] = Math.max(Number(defender.statusEffects[statusEffect]) || 0, 300);
      const label = statusEffect === 'infected' ? 'INFECTED' : statusEffect === 'glitched' ? 'GLITCHED' : 'RADIATED';
      const color = statusEffect === 'infected' ? '#2ecc71' : statusEffect === 'glitched' ? '#00ff00' : '#e67e22';
      
      const { x: targetPxX, y: targetPxY } = this.getUnitScreenPosition(defender.gridX, defender.gridY, defender.surfaceId);
      this.particles.add(targetPxX, targetPxY - 35, 0, -1, color, 12, 60, 'text', label);
    }

    const { x: targetPxX, y: targetPxY } = this.getUnitScreenPosition(defender.gridX, defender.gridY, defender.surfaceId);

    this.particles.add(targetPxX, targetPxY - 20, (Math.random()-0.5)*2, -1.5, defender.isBoss ? '#f1c40f' : '#e74c3c', 14, 45, 'text', `${finalDmg}`);
    for (let i = 0; i < 5; i++) {
      this.particles.add(targetPxX, targetPxY - 10, (Math.random()-0.5)*5, (Math.random()-0.5)*5, '#ff4500', 4, 25, 'spark');
    }

    if (defender.currentHp <= 0) {
      delete defender.tacticsControl;
      defender.state = 'dead';
      defender.stateTimer = 999;
      if (defenderWasAlive) {
        this.invalidateActorActions(defender);
        this.playSfx('defeat');
        this.updateTacticsObjective();
      }
    } else {
      this.playSfx('hit');
    }
    return dealtDamage;
  }

  triggerBarrelExplosion(bgX, bgY, surfaceId = null) {
    if (this.disposed || this.gameOver) return;
    if (this.verticalTerrain) return this.verticalTerrain.barrelExplosion(bgX, bgY, surfaceId);
    const { x: centerPxX, y: centerPxY } = this.gridToScreen(bgX, bgY);

    this.particles.add(centerPxX, centerPxY, 0, 0, '#ff4500', 100, 30, 'glitch');
    this.playSfx('special');

    // Apply 100 damage to adjacent units
    const adjacent = [
      ...this.heroes.filter(h => h.currentHp > 0),
      ...this.enemies.filter(e => e.currentHp > 0)
    ];

    adjacent.forEach(unit => {
      const dist = Math.hypot(unit.gridX - bgX, unit.gridY - bgY);
      if (dist <= 1.5) { // orthog and diagonal
        this.applyDamage({ gridX: bgX, gridY: bgY, stats: { atk: 1 }, simple: { dmg: 1 }, primaryColor: '#00ff00' }, unit, 100, null, { ignoreCover: true });
      }
    });

    // Damage other obstacles in range
    this.obstacles.forEach(o => {
      if (o.hp > 0 && (o.gridX !== bgX || o.gridY !== bgY)) {
        const dist = Math.hypot(o.gridX - bgX, o.gridY - bgY);
        if (dist <= 1.5) {
          o.hp = Math.max(0, o.hp - 100);
          if (o.hp <= 0 && o.type === 'barrel') {
            // Chain reaction explosion!
            this.schedule(() => this.triggerBarrelExplosion(o.gridX, o.gridY), 200, { environment: true });
          }
        }
      }
    });
    this.updateTacticsObjective();
  }
  triggerFinalBossRandomEvent() {
    const effects = [
      'hammer_strike', 'warthog_run', 'facehugger_stun', 'self_destruct',
      'heal_squad', 'blind_fog', 'raptor_stampede', 'freeze_matrix',
      'iris_invuln', 'spawn_snarks', 'companion_shield', 'chaff_scrambler',
      'drill_drop', 'concert_buff', 'swords_block', 'fire_wave',
      'azure_drain', 'static_stun', 'jack_box_trap', 'chain_bind',
      'mako_drop', 'fatman_nuke', 'quad_damage', 'redeemer_blast',
      'spell_avada', 'orbital_laser', 'divine_light', 'wassup_high',
      'marker_insanity', 'meeseeks_swarm', 'circus_glitch', 'digivolve_warp',
      'trap_snap', 'vampire_fury', 'magia_erebea', 'tachikoma_strike', 'interceptor_ram'
    ];
    const randomEffect = effects[Math.floor(Math.random() * effects.length)];
    this.triggerCombatEvent(randomEffect);
    this.particles.add(this.width / 2, this.height / 2 - 50, 0, -1, '#ff3333', 180, 45, 'text', `BREACH INSTABILITY: ${randomEffect.toUpperCase()}`);
  }

  // Active Combat Event Item trigger
  triggerCombatEvent(effect, carrier = null) {
    if (this.sourceScene) return false;
    if (this.disposed || this.paused || this.gameOver || typeof effect !== 'string' || !effect.trim()) return false;
    const handled = activateResonanceEvent(this, 'Tactics', effect, carrier);
    if (handled !== null) {
      return handled;
    }
    switch (effect) {
      case 'hammer_strike':
      case 'redeemer_blast':
      case 'fatman_nuke':
      case 'spell_avada':
      case 'orbital_laser':
      case 'digivolve_warp': {
        const dmg = effect === 'redeemer_blast' ? 350 : effect === 'digivolve_warp' ? 280 : (effect === 'fatman_nuke' || effect === 'orbital_laser') ? 250 : effect === 'spell_avada' ? 200 : 150;
        this.enemies.forEach(e => {
          if (e.currentHp > 0) {
            let status = null;
            if (effect === 'orbital_laser') status = 'glitched';
            this.applyDamage({ gridX: e.gridX, gridY: e.gridY, stats: { atk: 1 }, simple: { dmg: 1 }, primaryColor: '#f1c40f' }, e, dmg, status, { ignoreCover: true });
          }
        });
        break;
      }
      case 'warthog_run':
      case 'raptor_stampede':
      case 'mako_drop':
      case 'interceptor_ram': {
        const dmg = (effect === 'mako_drop' || effect === 'interceptor_ram') ? 220 : 120;
        this.enemies.forEach(e => {
          if (e.currentHp > 0) {
            e.state = 'hit';
            e.stateTimer = 180;
            this.pushUnitHorizontally(e, 2);
            this.applyDamage({ gridX: 0, gridY: e.gridY, stats: { atk: 1 }, simple: { dmg: 1 }, primaryColor: '#3498db' }, e, dmg, null, { ignoreCover: true });
          }
        });
        break;
      }
      case 'heal_squad':
      case 'concert_buff':
      case 'divine_light':
      case 'meeseeks_swarm':
      case 'vampire_fury': {
        const heal = effect === 'divine_light' ? 200 : effect === 'heal_squad' ? 150 : effect === 'vampire_fury' ? 100 : 80;
        this.heroes.forEach(h => {
          if (h.currentHp > 0) {
            const gained = applyCombatHealing(h, heal);
            
            const { x: targetPxX, y: targetPxY } = this.getUnitScreenPosition(h.gridX, h.gridY, h.surfaceId);
            if (gained > 0) this.particles.add(targetPxX, targetPxY - 20, 0, -1, '#2ecc71', 12, 45, 'text', `+${gained}`);
          }
        });
        if (effect === 'meeseeks_swarm' || effect === 'vampire_fury') {
          const enemyDmg = effect === 'vampire_fury' ? 200 : 150;
          this.enemies.forEach(e => {
            if (e.currentHp > 0) {
              this.applyDamage({ gridX: e.gridX, gridY: e.gridY, stats: { atk: 1 }, simple: { dmg: 1 }, primaryColor: '#2ecc71' }, e, enemyDmg, null, { ignoreCover: true });
            }
          });
        }
        break;
      }
      case 'freeze_matrix':
      case 'swords_block':
      case 'static_stun':
      case 'wassup_high':
      case 'marker_insanity':
      case 'tachikoma_strike':
      case 'blind_fog': {
        const duration = effect === 'swords_block' || effect === 'wassup_high' ? 360 : 240;
        this.enemies.forEach(e => {
          if (e.currentHp > 0) {
            e.state = 'hit';
            e.stateTimer = duration;
            const { x: targetPxX, y: targetPxY } = this.getUnitScreenPosition(e.gridX, e.gridY, e.surfaceId);
            this.particles.add(targetPxX, targetPxY - 15, 0, 0, '#00ff00', 8, 15, 'spark');
            if (effect === 'marker_insanity') {
              this.applyDamage({ gridX: e.gridX, gridY: e.gridY, stats: { atk: 1 }, simple: { dmg: 1 }, primaryColor: '#8e44ad' }, e, 120, null, { ignoreCover: true });
            }
          }
        });
        break;
      }
      case 'iris_invuln': {
        this.heroes.forEach(hero => grantCombatEventBuff(hero, effect));
        const duration = 240;
        this.heroes.forEach(h => {
          if (h.currentHp > 0) {
            h.state = 'defense';
            h.stateTimer = duration;
          }
        });
        break;
      }
      case 'quad_damage':
      case 'magia_erebea': {
        this.heroes.forEach(hero => grantCombatEventBuff(hero, effect));
        break;
      }
      case 'circus_glitch':
      case 'parody_rule_shift': {
        this.enemies.forEach(e => {
          if (e.currentHp > 0 && e.statusEffects) {
            e.statusEffects.glitched = 360;
            this.applyDamage({ gridX: e.gridX, gridY: e.gridY, stats: { atk: 1 }, simple: { dmg: 1 }, primaryColor: '#00ff00' }, e, 100, null, { ignoreCover: true });
          }
        });
        break;
      }
      case 'facehugger_stun':
      case 'trap_snap': {
        let strongest = null;
        let maxHp = 0;
        this.enemies.forEach(e => {
          if (e.currentHp > maxHp) {
            maxHp = e.currentHp;
            strongest = e;
          }
        });
        if (strongest) {
          strongest.state = 'hit';
          strongest.stateTimer = 300;
          const dmg = effect === 'trap_snap' ? 250 : 50;
          this.applyDamage({ gridX: strongest.gridX - 1, gridY: strongest.gridY, stats: { atk: 1 }, simple: { dmg: 1 }, primaryColor: '#00ff00' }, strongest, dmg, null, { ignoreCover: true });
        }
        break;
      }
      default:
        return false;
    }
    this.playSfx('special');
    this.particles.add(this.width/2, this.height/2, 0, 0, '#ffffff', 300, 30, 'glitch');
    return true;
  }
  update() {
    if (this.disposed || this.paused) return;
    if (this.gameOver) {
      this.victoryTimer++;
      if (this.victoryTimer > 120 && !this.completionReported) {
        this.completionReported = true;
        this.onComplete(this.battleResult || 'defeat', this.getCombatSummary());
      }
      return;
    }

    this.advanceSourceGyrodiskActionsWave17();
    this.sourceTacticsWave16.checkStatuses(0);
    const heroesAlive = this.heroes.some(h => h.currentHp > 0);
    const enemiesAlive = this.enemies.some(e => e.currentHp > 0);

    if (!heroesAlive) {
      this.completeBattle('defeat');
      return;
    }
    this.updateTacticsObjective();
    if (this.gameOver) return;
    if (!enemiesAlive && this.objective === 'rout') {
      this.objectiveProgress = this.objectiveTarget;
      this.completeBattle('victory');
      return;
    }
    advanceEventContacts(this);
    this.medicSupport.advance();
    [...this.heroes, ...this.enemies].forEach(unit => { tickCombatEventBuffs(unit); if (!this.verticalTerrain) tickTacticsSupport(unit); });

    // Process Status Effects & timers for heroes
    this.heroes.forEach(h => {
      const { x: targetX, y: targetY } = this.getUnitScreenPosition(h.gridX, h.gridY, h.surfaceId);
      h.x += (targetX - h.x) * 0.2;
      h.y += (targetY - h.y) * 0.2;

      if (h.currentHp <= 0) return;

      if (h.cooldown > 0) h.cooldown--;
      if (h.stateTimer > 0) {
        h.stateTimer--;
        if (h.stateTimer === 0 && h.state !== 'dead') h.state = 'idle';
      }

      // Infection DoT ticks
      if (h.statusEffects?.infected > 0) {
        h.statusEffects.infected--;
        if (h.statusEffects.infected % 60 === 0) {
          this.applySourceAmbientDamageWave16(h, 3, { floor: 1, kind: 'infection' }); // DoT deals 3 damage per second, caps at 1 HP
          this.particles.add(h.x, h.y - 12, (Math.random()-0.5)*2, -1, '#2ecc71', 4, 20, 'spark');
        }
      }

      if (h.statusEffects?.glitched > 0) {
        h.statusEffects.glitched--;
        if (h.statusEffects.glitched % 10 === 0) {
          this.particles.add(h.x + (Math.random()-0.5)*15, h.y - 10 + (Math.random()-0.5)*15, 0, 0, '#00ff00', 4, 15, 'glitch');
        }
      }

      if (h.statusEffects?.radiated > 0) {
        h.statusEffects.radiated--;
        if (h.statusEffects.radiated % 40 === 0) {
          this.particles.add(h.x + (Math.random()-0.5)*12, h.y - 12 + (Math.random()-0.5)*12, 0, -0.5, '#e67e22', 4, 25, 'spark');
        }
      }
    });

    // Process Status Effects & timers for enemies
    this.enemies.forEach(e => {
      const { x: targetX, y: targetY } = this.getUnitScreenPosition(e.gridX, e.gridY, e.surfaceId);
      e.x += (targetX - e.x) * 0.2;
      e.y += (targetY - e.y) * 0.2;

      if (e.currentHp <= 0) return;

      if (e.cooldown > 0) e.cooldown--;
      if (e.stateTimer > 0) {
        e.stateTimer--;
        if (e.stateTimer === 0 && e.state !== 'dead') e.state = 'idle';
      }

      if (this.scarabEncounter && e.scarabHull) {
        if (e.state === 'hit') { e.state = 'idle'; e.stateTimer = 0; }
        e.statusEffects = { infected: 0, glitched: 0, radiated: 0 };
        return;
      }
      if (this.rexEncounter && e === this.rexEncounter.body) {
        e.currentHp = e.maxHp;
        e.statusEffects = { infected: 0, glitched: 0, radiated: 0 };
        return;
      }

      if (e.statusEffects?.infected > 0) {
        e.statusEffects.infected--;
        if (e.statusEffects.infected % 60 === 0) {
          this.applySourceAmbientDamageWave16(e, 3, { floor: 1, kind: 'infection' });
          this.particles.add(e.x, e.y - 12, (Math.random()-0.5)*2, -1, '#2ecc71', 4, 20, 'spark');
        }
      }

      if (e.statusEffects?.glitched > 0) {
        e.statusEffects.glitched--;
        if (e.statusEffects.glitched % 10 === 0) {
          this.particles.add(e.x + (Math.random()-0.5)*15, e.y - 10 + (Math.random()-0.5)*15, 0, 0, '#00ff00', 4, 15, 'glitch');
        }
      }

      if (e.statusEffects?.radiated > 0) {
        e.statusEffects.radiated--;
      }
    });

    if (this.escortUnit) {
      const { x: targetX, y: targetY } = this.getUnitScreenPosition(
        this.escortUnit.gridX,
        this.escortUnit.gridY,
        this.escortUnit.surfaceId
      );
      this.escortUnit.x += (targetX - this.escortUnit.x) * 0.2;
      this.escortUnit.y += (targetY - this.escortUnit.y) * 0.2;
      if (this.escortUnit.currentHp > 0) {
        if (this.escortUnit.stateTimer > 0) this.escortUnit.stateTimer--;
        if (this.escortUnit.stateTimer <= 0) {
          this.escortUnit.state = Math.abs(targetX - this.escortUnit.x) + Math.abs(targetY - this.escortUnit.y) > 0.5 ? 'run' : 'idle';
        }
      }
    }
    this.verticalTerrain?.updateMotions();
    this.sourceTacticsWave16.tick();
    advanceSourceMechanicsWave17(this,[this.heroes,this.enemies],1/60,{grid:true,applyLute:(actor,target,contact)=>this.applyDamage(actor,target,actor.stats?.atk||actor.atk||8,null,{sourceGoldenLuteContactWave17:contact,actionType:'simple'})});
    if (this.activeUnit && (!this.isActiveCombatant() || this.interruptedTurn === this.turnSerial) && this.actionPhase !== 'end') this.endActiveTurn();
    this.advanceScheduledActions();
  }

  draw(ctx, animTime, lang = 'fr') {
    if (this.verticalTerrain) {const result=this.verticalTerrain.draw(ctx, animTime, lang);
    drawPhotographicEvidenceWave17(ctx,[...this.heroes,...this.enemies]);
    drawBubbleCapturesWave17(ctx,[...this.heroes,...this.enemies]);
    drawMediGunBeamsWave17(ctx,[...this.heroes,...this.enemies],{height:unit=>(this.heroes.includes(unit)?72:68)*this.getUnitRenderScale(unit.terrainRenderPosition?.y??unit.gridY)});
      return result;}
    // Only the standalone Tactics tile companion may texture legacy cells.
    // A perspective-painted scene is never stretched over the playable grid.
    if (!this.sourceScene && !this.generatedTilePattern && !this.stage.forceBaseArena && !this.stage.dlcSuppressedArena) {
      this.generatedTilePattern = getGeneratedStageTexturePattern(ctx, this.stage.universe, 'Tactics', 'tiles');
    }
    // 1. Draw Grid board
    if (campaignKind(this)) drawCampaignPlatform(this, ctx);
    ctx.strokeStyle = colorWithAlpha(this.getBattlefieldAccent(), 0.62);
    ctx.lineWidth = 1;

    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        const tile = this.getTileAt(c, r);
        ctx.fillStyle = this.getTileFill(tile, c, r);
        this.traceCellPath(ctx, c, r);
        ctx.fill();
        this.drawTileTexture(ctx, c, r, tile);
        this.traceCellPath(ctx, c, r);
        ctx.stroke();

        const polygon = this.getCellPolygon(c, r);
        const center = this.gridToScreen(c, r);
        ctx.fillStyle = 'rgba(255,255,255,0.15)';
        ctx.font = '8px monospace';
        ctx.fillText(`${String.fromCharCode(65 + c)}${r + 1}`, polygon[0].x + 5, polygon[0].y + 12);
        if (!this.battlefield.campaignKind && tile?.type && tile.type !== 'normal') {
          ctx.fillStyle = this.getTileLabelColor(tile);
          ctx.font = '7px "Press Start 2P"';
          ctx.fillText(this.getTileLabel(tile), center.x - 18, polygon[3].y - 9);
        }
      }
    }

    if (campaignKind(this)) drawCampaignRoutes(this, ctx);
    else this.drawTacticsObjectiveZones(ctx, animTime);
    drawSourceSceneBoard(ctx, this, animTime, drawPixelEnemy);

    const threatMap = this.getEnemyThreatMap();
    threatMap.forEach(cell => {
      ctx.fillStyle = cell.count > 1 ? 'rgba(255, 92, 47, 0.24)' : 'rgba(255, 92, 47, 0.14)';
      this.traceCellPath(ctx, cell.x, cell.y, 3);
      ctx.fill();
      const bounds = this.getCellBounds(cell.x, cell.y, 3);
      ctx.fillStyle = '#ff8a50';
      ctx.font = '8px "Press Start 2P"';
      ctx.fillText(cell.count > 1 ? `x${cell.count}` : '!', bounds.right - 18, bounds.top + 13);
    });

    // 2. Draw Obstacles
    this.obstacles.forEach(o => {
      if (o.hp <= 0) return;
      const bounds = this.getCellBounds(o.gridX, o.gridY, 6);
      const center = this.gridToScreen(o.gridX, o.gridY);

      ctx.fillStyle = o.color;
      this.traceCellPath(ctx, o.gridX, o.gridY, 6);
      ctx.fill();

      // Draw grid details/lines on obstacles to look like barriers
      ctx.strokeStyle = '#111';
      this.traceCellPath(ctx, o.gridX, o.gridY, 6);
      ctx.stroke();

      if (o.type === 'barrel') {
        // draw a toxic nuclear symbol or band
        ctx.save();
        this.traceCellPath(ctx, o.gridX, o.gridY, 6);
        ctx.clip();
        ctx.fillStyle = '#111';
        ctx.fillRect(bounds.left, center.y - 4, bounds.width, 8);
        ctx.restore();
      } else if (o.type === 'objective') {
        ctx.fillStyle = '#ffeb3b';
        ctx.font = '8px "Press Start 2P"';
        ctx.fillText('LOCK', center.x - 16, center.y + 3);
      } else {
        ctx.fillStyle = '#4fc3f7';
        ctx.font = '8px "Press Start 2P"';
        ctx.fillText('COV', center.x - 12, center.y + 3);
      }

      // Draw obstacle HP bar
      const hpBarWidth = Math.max(12, bounds.width - 20);
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.fillRect(center.x - hpBarWidth / 2, bounds.top + 2, hpBarWidth, 3);
      const hpPct = o.hp / o.maxHp;
      ctx.fillStyle = o.type === 'barrel' ? '#00ff00' : '#7f8c8d';
      ctx.fillRect(center.x - hpBarWidth / 2, bounds.top + 2, hpBarWidth * hpPct, 3);
    });

    const isHumanControlledTurn = this.activeUnitType === 'hero'
      || (this.opponentControl === 'p2' && this.activeUnitType === 'enemy');
    if (this.actionPhase === 'move' && isHumanControlledTurn) {
      ctx.lineWidth = 2;
      this.movementRange.forEach(cell => {
        ctx.fillStyle = cell.haltedBy ? 'rgba(255, 126, 57, 0.35)' : 'rgba(46, 204, 113, 0.2)';
        ctx.strokeStyle = cell.haltedBy ? '#ffb865' : '#2ecc71';
        this.traceCellPath(ctx, cell.x, cell.y, 2);
        ctx.fill();
        this.traceCellPath(ctx, cell.x, cell.y, 2);
        ctx.stroke();
        if (cell.cost > 0) {
          const bounds = this.getCellBounds(cell.x, cell.y, 2);
          const center = this.gridToScreen(cell.x, cell.y);
          ctx.fillStyle = cell.haltedBy ? '#ffe4b0' : '#b8ffd2';
          ctx.font = '9px "Press Start 2P"';
          ctx.fillText(cell.haltedBy ? 'STOP' : `${cell.cost} AP`,
            this.battlefield.campaignKind ? bounds.left + 10 : center.x - 18, bounds.bottom - 9);
        }
      });
    }

    if (this.actionPhase === 'action' && isHumanControlledTurn) {
      ctx.lineWidth = 2;
      this.attackRange.forEach(cell => {
        if (cell.guard) {
          this.traceCellPath(ctx, cell.x, cell.y, 2);
          ctx.fillStyle = 'rgba(61,220,255,0.24)'; ctx.fill();
          ctx.lineWidth = 1.5; ctx.strokeStyle = '#73eefc'; ctx.stroke();
          drawTacticsGuard(ctx, this.gridToScreen(cell.x, cell.y), cell.guard.direction, this.cameraZoom);
          return;
        }
        ctx.fillStyle = cell.support ? 'rgba(46, 204, 113, 0.24)' : 'rgba(231, 76, 60, 0.18)';
        ctx.strokeStyle = cell.support ? '#2ecc71' : '#e74c3c';
        this.traceCellPath(ctx, cell.x, cell.y, 2);
        ctx.fill();
        this.traceCellPath(ctx, cell.x, cell.y, 2);
        ctx.stroke();

        if (cell.support) {
          const entries = resolveTacticsSupport(this, this.activeUnit, this.selectedAction, { gridX: cell.x, gridY: cell.y });
          const entry = entries.find(item => item.cell.x === cell.x && item.cell.y === cell.y) || entries[0];
          if (entry) {
            const center = this.gridToScreen(cell.x, cell.y);
            ctx.fillStyle = '#b8ffd2'; ctx.font = '9px "Press Start 2P"';
            ctx.fillText(entry.amount > 0 ? `+${entry.amount}` : entry.effect.toUpperCase(), center.x - 18, center.y + 15);
          }
          return;
        }
        const target = this.getUnitAtCell(cell.x, cell.y);
        if (target && this.getValidAttackTargetTypes(this.activeUnitType).includes(target.type)) {
          const resolvedTargets = this.getAttackTargets(
            this.activeUnit,
            { gridX: cell.x, gridY: cell.y },
            this.selectedAction,
            this.activeUnitType
          );
          if (!resolvedTargets.some(entry => entry.unit === target.unit)) return;
          const preview = this.getDamagePreview(this.activeUnit, target.unit, this.selectedAction);
          const bounds = this.getCellBounds(cell.x, cell.y, 2);
          const center = this.gridToScreen(cell.x, cell.y);
          ctx.fillStyle = '#ffffff';
          ctx.font = '9px "Press Start 2P"';
          ctx.fillText(preview.invulnerable ? 'IMMUNE' : `-${preview.damage}`, center.x - 18, bounds.bottom - 10);
          if (preview.cover > 0) {
            ctx.fillStyle = '#4fc3f7';
            ctx.font = '7px "Press Start 2P"';
            ctx.fillText('COVER', bounds.left + 8, bounds.top + 24);
          }
          if (preview.facing?.label) {
            ctx.fillStyle = '#ffeb3b';
            ctx.font = '7px "Press Start 2P"';
            ctx.fillText(preview.facing.label, bounds.left + 8, bounds.top + 34);
          }
          if (preview.terrain?.labels?.length) {
            ctx.fillStyle = preview.terrain.multiplier > 1 ? '#8fb3ff' : '#ff8a50';
            ctx.font = '7px "Press Start 2P"';
            ctx.fillText(preview.terrain.labels.join('+'), bounds.left + 8, bounds.top + 43);
          }
        }
      });
    }

    if (campaignKind(this)) drawCampaignMarkers(this, ctx);
    this.getTacticsDrawOrder().forEach(entry => this.drawTacticsUnit(ctx, entry, animTime));

    ctx.fillStyle = 'rgba(0,0,0,0.68)';
    ctx.fillRect(this.width - 245, 10, 235, 55);
    ctx.strokeStyle = '#2980b9';
    ctx.strokeRect(this.width - 245, 10, 235, 55);
    
    ctx.fillStyle = '#fff';
    ctx.font = '8px "Press Start 2P"';
    ctx.fillText('ACTIVE:', this.width - 235, 22);

    const activeLabel = this.activeUnit ? this.activeUnit.name.split(' ')[0] : 'NONE';
    ctx.fillStyle = this.activeUnitType === 'hero' ? '#2ecc71' : '#ff8a50';
    ctx.fillText(activeLabel.toUpperCase().slice(0, 14), this.width - 170, 22);

    ctx.fillStyle = '#fff';
    ctx.fillText('NEXT:', this.width - 235, 40);

    const qStr = this.turnQueue.slice(0, 4).map(q => q.unit.name.split(' ')[0]).join(' > ');
    ctx.fillStyle = '#00ffff';
    ctx.fillText((qStr || 'END').slice(0, 32), this.width - 235, 56);
    this.drawTurnTimeline(ctx);

    ctx.fillStyle = this.getBattlefieldAccent();
    ctx.font = '8px "Press Start 2P"';
    ctx.fillText((this.battlefield.label?.fr || this.battlefield.id).toUpperCase().slice(0, 32), 20, 22);

    drawPhotographicEvidenceWave17(ctx,[...this.heroes,...this.enemies]);
    drawBubbleCapturesWave17(ctx,[...this.heroes,...this.enemies]);
    drawMediGunBeamsWave17(ctx,[...this.heroes,...this.enemies],{height:unit=>(this.heroes.includes(unit)?72:68)*this.getUnitRenderScale(unit.terrainRenderPosition?.y??unit.gridY)});
    this.drawTacticsObjectiveHud(ctx,lang);
    this.medicSupport?.draw(ctx);
  }

  getTacticsDrawOrder() {
    return [
      ...this.enemies.map(unit => ({ unit, type: 'enemy' })),
      ...this.heroes.map(unit => ({ unit, type: 'hero' })),
      ...(this.escortUnit ? [{ unit: this.escortUnit, type: 'escort' }] : [])
    ].sort((a, b) => {
      const depthA = a.unit.gridY * 100 + a.unit.gridX + (a.type === 'hero' ? 0.1 : 0);
      const depthB = b.unit.gridY * 100 + b.unit.gridX + (b.type === 'hero' ? 0.1 : 0);
      return depthA - depthB;
    });
  }

  drawTacticsUnit(ctx, entry, animTime, lang = 'fr') {
    const unit = entry.unit;
    const actorForDraw = this.verticalTerrain ? this.verticalTerrain.drawActor(unit) : this.sourceTacticsWave16.drawActor(unit);
    const renderScale = this.getUnitRenderScale(unit.terrainRenderPosition?.y ?? unit.gridY);
    if (entry.type === 'enemy') {
      if (unit.isBoss) {
        unit.tacticsRenderScale = renderScale;
        drawBoss(ctx, unit.x, unit.y, this.verticalTerrain ? { ...actorForDraw, tacticsRenderScale: renderScale } : unit, animTime, unit.facing);
      } else {
        drawPixelEnemy(ctx, unit.x, unit.y, actorForDraw, animTime, unit.facing, 68 * renderScale);
      }
    } else if (entry.type === 'escort' && unit.identity?.renderKind === 'civilian-rover') {
      drawCivilianRover(ctx, unit, renderScale);
    } else if (entry.type === 'escort' && unit.identity?.renderKind === 'lantern-ship') {
      drawDeadCalmLanternShip(ctx, unit, renderScale);
    } else {
      drawPixelSprite(ctx, unit.x, unit.y, actorForDraw, animTime, unit.facing, 72 * renderScale, 'tactics');
    }
    drawTacticsPhaselock(ctx, unit, (entry.type === 'enemy' ? 68 : 72) * renderScale);
    const sourceAction = unit.sourceTacticsActionWave16;
    if (sourceAction?.slot === 'special') {
      const visualAction = { ...sourceAction, identity: sourceAction.sourceProfile, facing: unit.facing };
      drawCharacterSuperVisuals(ctx, getCharacterSuperVisualState({ actor: actorForDraw, profile: sourceAction.sourceProfile, action: visualAction,
        target: sourceAction.targets[0]?.unit, contactVisual: sourceAction.visualConfirmedContact || { confirmed: false },
        height: (entry.type === 'enemy' ? 68 : 72) * renderScale }));
    }

    if (unit.tacticsStance && unit.currentHp > 0) {
      drawTacticsGuard(ctx, { x: unit.x, y: unit.y - 5 * renderScale }, unit.tacticsStance.direction, renderScale, true);
    }
    if (unit === this.activeUnit && unit.currentHp > 0) {
      ctx.fillStyle = '#f1c40f';
      ctx.beginPath();
      const pt = Math.sin(animTime * 0.1) * 3;
      ctx.moveTo(unit.x, unit.y - 36 * renderScale + pt);
      ctx.lineTo(unit.x - 5, unit.y - 44 * renderScale + pt);
      ctx.lineTo(unit.x + 5, unit.y - 44 * renderScale + pt);
      ctx.fill();
    }

    if (unit.currentHp > 0 && !(this.scarabEncounter && unit.scarabHull)) {
      const barWidth = 30 * renderScale;
      const barHeight = Math.max(2, 3 * renderScale);
      const barY = unit.y - 32 * renderScale;
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.fillRect(unit.x - barWidth / 2, barY, barWidth, barHeight);
      const hpPct = unit.currentHp / unit.maxHp;
      ctx.fillStyle = entry.type === 'escort' ? '#39c5bb' : entry.type === 'hero' ? '#2ecc71' : '#e74c3c';
      ctx.fillRect(unit.x - barWidth / 2, barY, barWidth * hpPct, barHeight);
    }
    if (this.scarabEncounter && unit.scarabHull && unit.currentHp > 0) {
      ctx.fillStyle = '#b5a4dc';
      ctx.font = '7px "Press Start 2P"';
      ctx.fillText('COQUE IMMUNE', unit.x - 38 * renderScale, unit.y - 32 * renderScale);
    }

    if (entry.type === 'escort' && unit.currentHp > 0) {
      ctx.save();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#9ff9eb';
      ctx.font = '7px "Press Start 2P"';
      ctx.fillText(unit.extracted ? 'EXTRACTION OK' : lang === 'en' ? 'ESCORT' : 'ESCORTE', unit.x, unit.y + 12 * renderScale);
      ctx.restore();
    }

    if (entry.type === 'enemy' && unit.currentHp > 0) {
      const threatenedCells = this.enemyThreatCells.get(unit);
      const threatensHero = this.heroes.some(hero => {
        if (hero.currentHp <= 0) return false;
        if (!threatenedCells) return false;
        return Array.from(threatenedCells.values())
          .some(cell => this.unitOccupiesCell(hero, cell.x, cell.y, cell.surfaceId));
      });
      if (threatensHero) {
        ctx.fillStyle = '#ff8a50';
        ctx.font = '12px "Press Start 2P"';
        ctx.fillText('!', unit.x - 4, unit.y - 42 * renderScale);
      }
    }
  }

  drawTacticsObjectiveZones(ctx, animTime) {
    const pulse = 0.18 + Math.sin(animTime * 0.08) * 0.06;
    const drawCellMarker = (cell, color, label) => {
      ctx.fillStyle = color.replace('ALPHA', pulse.toFixed(2));
      this.traceCellPath(ctx, cell.x, cell.y, 3);
      ctx.fill();
      ctx.strokeStyle = color.replace('ALPHA', '0.7');
      this.traceCellPath(ctx, cell.x, cell.y, 5);
      ctx.stroke();
      const center = this.gridToScreen(cell.x, cell.y);
      ctx.fillStyle = '#fff';
      ctx.font = '7px "Press Start 2P"';
      ctx.fillText(label, center.x - 14, center.y + 3);
    };

    if (this.objective === 'extract') {
      (this.battlefield.extractionZone || []).forEach(cell => drawCellMarker(cell, 'rgba(57,197,187,ALPHA)', 'EXT'));
    }
    if (this.objective === 'scarab_boarding' && this.scarabEncounter) {
      if (!this.scarabEncounter.boarded) {
        drawCellMarker(this.scarabEncounter.boardingCell, 'rgba(57,197,187,ALPHA)', 'BOARD');
      } else {
        this.scarabEncounter.crew.filter(enemy => enemy.currentHp > 0)
          .forEach(enemy => drawCellMarker({ x: enemy.gridX, y: enemy.gridY }, 'rgba(255,235,59,ALPHA)', 'CREW'));
      }
    }
    if (this.objective === 'rex_weakpoints' && this.rexEncounter && !this.rexEncounter.complete) {
      const rex = this.rexEncounter.body;
      drawCellMarker({ x: rex.gridX, y: rex.gridY }, 'rgba(255,235,59,ALPHA)', this.rexEncounter.phase === 'radome' ? 'RADOME' : 'COCKPIT');
    }
    if (this.objective === 'escort') {
      (this.battlefield.extractionZone || []).forEach(cell => drawCellMarker(cell, 'rgba(57,197,187,ALPHA)', 'SAFE'));
    }
    if (this.objective === 'control') {
      this.tiles.filter(tile => tile.type === 'objective').forEach(cell => drawCellMarker(cell, 'rgba(255,235,59,ALPHA)', 'HOLD'));
    }
    if (this.objective === 'protect' && this.protectedArtifact) {
      drawCellMarker({ x: this.protectedArtifact.gridX, y: this.protectedArtifact.gridY }, 'rgba(255,235,59,ALPHA)', 'CORE');
    }
    if (this.objective === 'portals') {
      this.tiles
        .filter(tile => tile.type === 'portalSpawn' && !this.sealedPortalKeys.has(`${tile.x},${tile.y}`))
        .forEach(cell => drawCellMarker(cell, 'rgba(181,109,255,ALPHA)', 'PORT'));
    }
    if (this.objective === 'artifact') {
      this.tiles
        .filter(tile => tile.type === 'artifact' && !this.collectedArtifactKeys.has(`${tile.x},${tile.y}`))
        .forEach(cell => drawCellMarker(cell, 'rgba(255,235,59,ALPHA)', 'REL'));
    }
    if (this.objective === 'overload') {
      const remaining = Math.max(0, this.battlefield.objectiveTurnLimit - this.turnsElapsed);
      ctx.fillStyle = remaining <= 2 ? '#ff5b5b' : '#ffeb3b';
      ctx.font = '8px "Press Start 2P"';
      const boardBounds = this.getBoardBounds();
      ctx.fillText(`SURCHARGE T-${remaining}`, boardBounds.right - 136, boardBounds.top - 10);
    }
    if (this.objective === 'protect' && this.protectedArtifact?.hp > 0) {
      const { x: ax, y: ay } = this.getUnitScreenPosition(
        this.protectedArtifact.gridX,
        this.protectedArtifact.gridY
      );
      const renderScale = this.getUnitRenderScale(this.protectedArtifact.gridY);
      ctx.save();
      ctx.translate(ax, ay);
      ctx.scale(renderScale, renderScale);
      ctx.fillStyle = '#ffeb3b';
      ctx.beginPath();
      ctx.moveTo(0, -28);
      ctx.lineTo(13, -10);
      ctx.lineTo(0, 8);
      ctx.lineTo(-13, -10);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.fillRect(-18, -35, 36, 3);
      ctx.fillStyle = '#ffeb3b';
      ctx.fillRect(-18, -35, 36 * Math.max(0, this.protectedArtifact.hp / this.protectedArtifact.maxHp), 3);
      ctx.restore();
    }
  }

  getObjectiveFraction() {
    // Count each vote and each required delegation once. A full tally with
    // only one signature must not display a completed bar or grant full score.
    const quorum = this.assemblyQuorum;
    const agreements = quorum ? Math.min(quorum.required, quorum.signed.size) : 0;
    return Math.min(1, (this.objectiveProgress + agreements) / Math.max(1, this.objectiveTarget + (quorum?.required || 0)));
  }

  getAssemblyTally(lang) {
    const { signed, required } = this.assemblyQuorum;
    const votes = this.objectiveProgress + '/' + this.objectiveTarget;
    const count = Math.min(required, signed.size) + '/' + required;
    return lang === 'en' ? 'Peoples ' + count + ' · Votes ' + votes : 'Peuples ' + count + ' · Voix ' + votes;
  }

  drawTacticsObjectiveHud(ctx, lang = 'fr') {
    if(this.glassMoves)drawGlassMove(this,ctx);
    const pct = this.getObjectiveFraction();
    ctx.fillStyle = 'rgba(0,0,0,0.72)';
    ctx.fillRect(18, 32, 315, this.escortIdentity ? 80 : 62);
    ctx.strokeStyle = this.getBattlefieldAccent();
    ctx.strokeRect(18, 32, 315, this.escortIdentity ? 80 : 62);
    ctx.fillStyle = '#dff';
    const recovering = this.objective === 'artifact' && this.battlefield.recovery;
    const collecting = recovering && !this.isRecoveryReady();
    const quorum = this.assemblyQuorum;
    ctx.font = recovering || quorum || this.sectorObjective ? 'bold 12px monospace' : '8px "Press Start 2P"';
    const sectorHud = this.sectorObjective?.hud(this, lang);
    const directive = sectorHud ? sectorHud[0] : quorum ? this.getAssemblyTally(lang) : collecting
      ? `Collecte ${this.collectedArtifactKeys.size}/${recovering.sites.length} · puis dépôt en ${String.fromCharCode(65 + recovering.destination.x)}${recovering.destination.y + 1}`
      : this.getObjectiveText(lang);
    ctx.fillText(directive.toUpperCase().slice(0, 44), 28, 48, 295);
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    ctx.fillRect(28, 60, 248, 8);
    ctx.fillStyle = this.getBattlefieldAccent();
    ctx.fillRect(28, 60, 248 * pct, 8);
    ctx.fillStyle = '#fff';
    ctx.fillText(quorum ? Math.round(pct * 100) + '%' : `${this.objectiveProgress}/${this.objectiveTarget}`, 284, 68);
    ctx.fillStyle = this.getBattlefieldAccent();
    ctx.font = recovering || quorum || this.sectorObjective ? 'bold 12px monospace' : '7px "Press Start 2P"';
    let hint = sectorHud ? sectorHud[1] : collecting
      ? this.getRecoveryLocations()
      : this.missionProfile.label?.[lang] || this.missionProfile.tier;
    if (quorum) {
      const open = this.tiles.filter(tile => tile.delegation && !quorum.signed.has(tile.delegation))
        .map(tile => String.fromCharCode(65 + tile.x) + (tile.y + 1)).join(' ');
      hint = quorum.signed.size < quorum.required
        ? (lang === 'en' ? 'Seek support at ' : 'Accords possibles en ') + open
        : lang === 'en' ? 'Quorum met · Hold a seat' : 'Quorum atteint · Tenez un siège';
    }
    if(this.glassMoves){
      ctx.font='bold 13px sans-serif';
      ctx.fillStyle=this.glassMoves.path==='dawn'?'#ffcd79':'#e2a4ff';
      hint=moveHint(this,lang);
    }
    ctx.fillText(hint.toUpperCase().slice(0, 38), 28, 86, 295);
    if (this.escortIdentity) {
      ctx.fillStyle = this.escortIdentity.provisional ? '#ffdf8b' : '#9ff9eb';
      const identity = lang === 'en' ? ['PROVISIONAL ART', 'MISSION IDENTITY'] : ['REPRESENTATION PROVISOIRE', 'IDENTITE DEFINIE PAR LA MISSION'];
      ctx.fillText(identity[this.escortIdentity.provisional ? 0 : 1], 28, 104);
    }
  }

  getTurnTimeline(limit = 6) {
    const active = this.activeUnit
      ? [{ unit: this.activeUnit, type: this.activeUnitType || (this.heroes.includes(this.activeUnit) ? 'hero' : 'enemy'), active: true }]
      : [];
    return [
      ...active,
      ...this.turnQueue.slice(0, limit - active.length)
    ].map((entry, index) => ({
      index,
      unit: entry.unit,
      type: entry.type,
      active: !!entry.active,
      name: entry.unit?.name || 'Unknown',
      hp: entry.unit?.currentHp || 0,
      maxHp: entry.unit?.maxHp || entry.unit?.stats?.hp || 1
    }));
  }

  drawTimelineBust(ctx, entry, x, y, width, height) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, width, height);
    ctx.clip();
    ctx.fillStyle = entry.type === 'hero' ? '#12372a' : '#3b1518';
    ctx.fillRect(x, y, width, height);
    const portraitColor = entry.unit?.primaryColor || entry.unit?.color || (entry.type === 'hero' ? '#39c5bb' : '#e74c3c');
    ctx.fillStyle = portraitColor;
    ctx.beginPath();
    ctx.arc(x + width / 2, y + 7, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(x + 7, y + 13, width - 14, height - 11);

    const sourcePortrait = entry.type === 'hero' && entry.unit === this.sourceScene?.actor
      && drawSourceSceneNaruPortrait(ctx, this.sourceScene, x + (width - height) / 2, y, height);
    if (!sourcePortrait) drawCombatantBust(ctx, x, y, width, height, entry.unit, entry.type);
    ctx.restore();
  }

  drawTurnTimeline(ctx) {
    const timeline = this.getTurnTimeline(6);
    const x = this.width - 245;
    // Leave the upper-right 2×2 boss and its health bar visible on sector boards.
    const y = this.sectorObjective ? 25 : 70;
    ctx.fillStyle = 'rgba(0,0,0,0.64)';
    ctx.fillRect(x, y, 235, 72);
    ctx.strokeStyle = '#2980b9';
    ctx.strokeRect(x, y, 235, 72);
    ctx.fillStyle = '#dff';
    ctx.font = '7px "Press Start 2P"';
    ctx.fillText('INITIATIVE', x + 10, y + 13);
    timeline.forEach((entry, index) => {
      const bx = x + 10 + index * 36;
      const by = y + 25;
      this.drawTimelineBust(ctx, entry, bx, by, 28, 24);
      ctx.strokeStyle = entry.active ? '#f1c40f' : entry.type === 'hero' ? '#2ecc71' : '#e74c3c';
      ctx.lineWidth = entry.active ? 2 : 1;
      ctx.strokeRect(bx, by, 28, 24);
      ctx.fillStyle = 'rgba(255,255,255,0.18)';
      ctx.fillRect(bx, by + 27, 28, 3);
      ctx.fillStyle = entry.type === 'hero' ? '#2ecc71' : '#ff8a50';
      ctx.fillRect(bx, by + 27, 28 * Math.max(0, Math.min(1, entry.hp / entry.maxHp)), 3);
    });
    const currentName = timeline[0]?.name || 'NONE';
    ctx.fillStyle = '#fff';
    ctx.font = '7px "Press Start 2P"';
    ctx.fillText(currentName.toUpperCase().slice(0, 25), x + 10, y + 66);
  }

  getRecoveryLocations() {
    return this.battlefield.recovery.sites.flatMap(({ surfaceId }) => {
      if (this.collectedArtifactKeys.has(surfaceId)) return [];
      const tile = this.terrain.byId.get(surfaceId);
      return [`${tile.recoveryIndex}·${String.fromCharCode(65 + tile.x)}${tile.y + 1} Z${tile.z}`];
    }).join('   ');
  }

  getObjectiveText(lang = 'fr') {
    if (this.sectorObjective && this.battlefield.objective === this.objective) {
      return this.battlefield.scenario[lang] || this.battlefield.scenario.fr;
    }
    if (this.assemblyQuorum && this.objective === 'control') {
      return this.getAssemblyTally(lang) + (lang === 'en'
        ? ' · Hold a seat at turn end for one vote. Pledges remain in effect after you leave.'
        : ' · Chaque siège tenu en fin de tour rapporte une voix. Chaque peuple reste allié après votre départ.');
    }
    const instruction = campaignDirective(this, lang);
    if (instruction) return instruction;
    if (this.sourceScene) {
      const s = this.sourceScene;
      return `${lang === 'fr' ? 'Commandes de mission' : 'Mission commands'} ${s.done.size}/${this.objectiveTarget} · ${s.turns}/${s.definition.turnLimit}`;
    }
    if (this.objective === 'rex_weakpoints' && this.rexEncounter) {
      if (this.rexEncounter.complete) return lang === 'en' ? 'Directive: REX disabled; Liquid survives' : 'Directive: REX désactivé ; Liquid survit';
      return this.rexEncounter.phase === 'radome'
        ? (lang === 'en' ? 'Directive: target the radome with a Stinger' : 'Directive: viser le radôme au Stinger')
        : (lang === 'en' ? 'Directive: target the exposed cockpit with a Stinger' : 'Directive: viser le cockpit exposé au Stinger');
    }
    if (this.objective === 'scarab_boarding' && this.scarabEncounter) {
      const remaining = this.scarabEncounter.crew.filter(enemy => enemy.currentHp > 0).length;
      return this.scarabEncounter.boarded
        ? (lang === 'en' ? `Directive: clear Scarab crew (${remaining})` : `Directive: eliminer l equipage (${remaining})`)
        : (lang === 'en' ? 'Directive: board Scarab at BOARD' : 'Directive: aborder le Scarab sur BOARD');
    }
    const scenarioObjective = this.battlefield.objectiveText?.[this.objective]?.[lang];
    if (this.battlefield.recovery && this.isRecoveryReady()) {
      if (this.recoveryDelivered) return lang === 'en' ? 'Delivery confirmed.' : 'Dépôt confirmé.';
      return this.battlefield.recovery.returnText[lang] || this.battlefield.recovery.returnText.fr;
    }
    if (scenarioObjective && this.objective === 'artifact' && this.battlefield.recovery) {
      return `${scenarioObjective} ${this.getRecoveryLocations()}`;
    }
    if (scenarioObjective && this.objective === 'disable' && this.battlefield.objectiveTurnLimit) {
      const remaining = Math.max(0, this.battlefield.objectiveTurnLimit - this.alliedTurnsElapsed);
      const deadline = lang === 'en' ? `Closing in ${remaining} allied turns.` : `Clôture dans ${remaining} tours alliés.`;
      return `${deadline} ${scenarioObjective}`;
    }
    if (scenarioObjective) return scenarioObjective;
    const lines = {
      rout: {
        fr: 'Directive: neutraliser la cellule hostile',
        en: 'Directive: neutralize the hostile cell'
      },
      control: {
        fr: 'Directive: tenir les points d ancrage',
        en: 'Directive: hold the anchor points'
      },
      extract: {
        fr: this.objectiveTarget === 1 ? 'Extraire un agent' : `Extraire ${this.objectiveTarget} agents`,
        en: this.objectiveTarget === 1 ? 'Extract one agent' : `Extract ${this.objectiveTarget} agents`
      },
      disable: {
        fr: 'Directive: desactiver les verrous de faille',
        en: 'Directive: disable the breach locks'
      },
      commander: {
        fr: 'Directive: abattre le commandement local',
        en: 'Directive: break local command'
      },
      survive: {
        fr: 'Directive: survivre a la fenetre de stabilisation',
        en: 'Directive: survive the stabilization window'
      },
      protect: {
        fr: 'Directive: proteger l artefact d origine',
        en: 'Directive: protect the origin artifact'
      },
      portals: {
        fr: 'Directive: sceller les portails de renfort',
        en: 'Directive: seal reinforcement portals'
      },
      artifact: {
        fr: 'Directive: recuperer les reliques Nexus',
        en: 'Directive: recover Nexus relics'
      },
      escort: {
        fr: `Directive: escorter ${this.escortIdentity?.name.fr || this.escortUnit?.name || 'la personne designee'}`,
        en: `Directive: escort ${this.escortIdentity?.name.en || this.escortUnit?.name || 'the designated person'}`
      },
      overload: {
        fr: 'Directive: abattre le boss avant surcharge',
        en: 'Directive: defeat the boss before overload'
      }
    };
    return (lines[this.objective] || lines.rout)[lang] || (lines[this.objective] || lines.rout).fr;
  }

  getCombatSummary() {
    const objectivePct = Math.round(this.getObjectiveFraction() * 100);
    const defeatedEnemies = this.enemies.filter(enemy => enemy.currentHp <= 0).length;
    const survivingHeroes = this.heroes.filter(hero => hero.currentHp > 0).length;
    const score = Math.max(0, Math.round(
      objectivePct * 8
      + defeatedEnemies * 45
      + survivingHeroes * 70
      + this.damageDealt * 0.2
      - this.damageTaken * 0.12
      - this.turnsElapsed * 3
    ));
    const grade = score >= 900 ? 'S' : score >= 700 ? 'A' : score >= 500 ? 'B' : score >= 300 ? 'C' : 'D';
    return {
      mode: 'Tactics',
      ...(this.glassMoves?.count===2?{glassSeal:this.glassMoves.path}:{}),
      battlefieldId: this.battlefield.id,
      battlefieldLabel: this.battlefield.label,
      objective: this.objective,
      objectiveText: {
        fr: this.getObjectiveText('fr'),
        en: this.getObjectiveText('en')
      },
      objectivePct,
      objectiveProgress: this.objectiveProgress,
      objectiveTarget: this.objectiveTarget,
      ...(this.sectorObjective ? {
        sectorRule: this.sectorObjective.rule, completedSites: [...this.sectorObjective.done],
        protectedSites: this.protectedArtifacts.map(a => ({ name: a.name, hp: a.hp, maxHp: a.maxHp }))
      } : {}),
      ...(this.assemblyQuorum ? {
        requiredDelegations: this.assemblyQuorum.required,
        signedDelegations: [...this.assemblyQuorum.signed]
      } : {}),
      sourceEncounter: getSourceSceneSummary(this.sourceScene) || getRexEncounterSummary(this.rexEncounter) || getScarabEncounterSummary(this.scarabEncounter),
      missionProfile: this.missionProfile,
      reinforcementsCalled: this.reinforcementsCalled,
      hazardPulses: this.hazardPulses,
      tacticalItemsUsed: this.tacticalItemsUsed,
      tacticalItemImpact: Math.round(this.tacticalItemImpact),
      sealedPortals: this.sealedPortalKeys.size,
      collectedArtifacts: this.collectedArtifactKeys.size,
      ...(this.battlefield.recovery && this.objective === 'artifact' ? {
        recoveryDelivered: this.recoveryDelivered,
        collectedSites: [...this.collectedArtifactKeys]
      } : {}),
      artifactHp: this.protectedArtifact ? Math.max(0, this.protectedArtifact.hp) : null,
      escortHp: this.escortUnit ? Math.max(0, this.escortUnit.currentHp) : null,
      escortIdentity: this.escortIdentity ? {
        id: this.escortIdentity.id,
        name: this.escortIdentity.name,
        role: this.escortIdentity.role,
        universe: this.escortIdentity.universe,
        provisional: this.escortIdentity.provisional,
        representation: this.escortIdentity.representation,
        sourceHeroId: this.escortIdentity.sourceHeroId,
        extracted: this.escortUnit?.extracted === true
      } : null,
      turnsElapsed: this.turnsElapsed,
      defeatedEnemies,
      survivingHeroes,
      damageDealt: Math.round(this.damageDealt),
      damageTaken: Math.round(this.damageTaken),
      grade,
      score
    };
  }

  drawTileTexture(ctx, col, row, tile) {
    const theme = this.battlefield.tileTheme;
    if (!theme) return;
    const bounds = this.getCellBounds(col, row, 1);
    const cellX = bounds.left;
    const cellY = bounds.top;
    const cellWidth = bounds.width;
    const cellHeight = bounds.height;
    ctx.save();
    this.traceCellPath(ctx, col, row, 1);
    ctx.clip();
    if (this.generatedTilePattern) {
      ctx.globalAlpha = tile ? 0.12 : 0.18;
      ctx.fillStyle = this.generatedTilePattern;
      ctx.fillRect(cellX, cellY, cellWidth, cellHeight);
      ctx.globalAlpha = 1;
    }
    ctx.strokeStyle = colorWithAlpha(theme.detail, tile ? 0.18 : 0.26);
    ctx.fillStyle = colorWithAlpha(theme.mid, tile ? 0.12 : 0.2);
    ctx.lineWidth = 1;

    if (['circuit', 'glass', 'armor', 'alloy', 'hangar', 'steel', 'prison', 'lab'].includes(theme.pattern)) {
      ctx.strokeRect(cellX + 6, cellY + 6, cellWidth - 12, cellHeight - 12);
      ctx.fillRect(cellX + 10, cellY + cellHeight / 2 - 1, cellWidth * 0.34, 2);
      ctx.fillRect(cellX + cellWidth * 0.67, cellY + 10, 2, cellHeight * 0.38);
    } else if (['wood', 'miniature'].includes(theme.pattern)) {
      for (let y = cellY + 7; y < cellY + cellHeight; y += 10) ctx.fillRect(cellX, y, cellWidth, 2);
      const jointX = cellX + ((col + row) % 2 ? cellWidth * 0.32 : cellWidth * 0.68);
      ctx.fillRect(jointX, cellY, 2, cellHeight);
    } else if (['organic', 'roots', 'infernal'].includes(theme.pattern)) {
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cellX - 4, cellY + cellHeight);
      ctx.quadraticCurveTo(cellX + cellWidth * 0.45, cellY + 4, cellX + cellWidth + 5, cellY + cellHeight * 0.35);
      ctx.stroke();
    } else if (['stone', 'alchemy', 'dungeon', 'moss', 'wetStone', 'ninja'].includes(theme.pattern)) {
      ctx.strokeRect(cellX + 4, cellY + 5, cellWidth - 8, cellHeight - 10);
      ctx.fillRect(cellX + cellWidth * 0.48, cellY + 5, 2, cellHeight - 10);
      if (theme.pattern === 'alchemy') {
        ctx.beginPath();
        ctx.arc(cellX + cellWidth / 2, cellY + cellHeight / 2, Math.min(cellWidth, cellHeight) * 0.18, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (theme.pattern === 'studio') {
      ctx.fillRect(cellX, cellY, cellWidth / 2, cellHeight / 2);
      ctx.fillRect(cellX + cellWidth / 2, cellY + cellHeight / 2, cellWidth / 2, cellHeight / 2);
    } else {
      for (let i = 0; i < 4; i++) {
        const x = cellX + 8 + ((i * 17 + col * 7) % Math.max(9, cellWidth - 16));
        const y = cellY + 7 + ((i * 11 + row * 5) % Math.max(9, cellHeight - 14));
        ctx.fillRect(x, y, 3, 2);
      }
    }
    ctx.restore();
  }

  getTileFill(tile, col = 0, row = 0) {
    const theme = this.battlefield.tileTheme;
    const normalFill = theme
      ? colorWithAlpha((col + row) % 2 === 0 ? theme.base : theme.mid, 0.22)
      : 'rgba(10, 20, 40, 0.16)';
    if (!tile) return normalFill;
    if (tile.type === 'blocked') return 'rgba(12, 12, 16, 0.62)';
    if (tile.type === 'high') return 'rgba(74, 144, 226, 0.28)';
    if (tile.type === 'lightCover') return 'rgba(79, 195, 247, 0.16)';
    if (tile.type === 'heavyCover') return 'rgba(79, 195, 247, 0.28)';
    if (tile.type === 'hazard') return 'rgba(255, 91, 91, 0.24)';
    if (tile.type === 'heal') return 'rgba(46, 204, 113, 0.2)';
    if (tile.type === 'objective') return 'rgba(255, 235, 59, 0.20)';
    if (tile.type === 'portalSpawn') return 'rgba(181, 109, 255, 0.22)';
    if (tile.type === 'artifact') return 'rgba(255, 235, 59, 0.28)';
    return normalFill;
  }

  getTileLabel(tile) {
    if (tile.type === 'blocked') return 'BLOC';
    if (tile.type === 'high') return 'HIGH';
    if (tile.type === 'lightCover') return 'COV';
    if (tile.type === 'heavyCover') return 'COV+';
    if (tile.type === 'hazard') return 'RISK';
    if (tile.type === 'heal') return 'MED';
    if (tile.type === 'objective') return 'OBJ';
    if (tile.type === 'portalSpawn') return 'PORT';
    if (tile.type === 'artifact') return 'REL';
    return '';
  }

  getTileLabelColor(tile) {
    if (tile.type === 'hazard') return '#ff8a50';
    if (tile.type === 'heal') return '#2ecc71';
    if (tile.type === 'objective' || tile.type === 'artifact') return '#ffeb3b';
    if (tile.type === 'portalSpawn') return '#b56dff';
    if (tile.type === 'high') return '#8fb3ff';
    return '#4fc3f7';
  }

  getBattlefieldAccent() {
    if (this.battlefield.campaignAccent) return this.battlefield.campaignAccent;
    if (this.battlefield.tileTheme?.edge) return this.battlefield.tileTheme.edge;
    if (this.battlefield.tags?.includes('horror')) return '#d72f2f';
    if (this.battlefield.tags?.includes('cyber')) return '#39c5bb';
    if (this.battlefield.tags?.includes('war')) return '#ff9f43';
    if (this.battlefield.tags?.includes('bossArena')) return '#f1c40f';
    return '#4fc3f7';
  }
}
