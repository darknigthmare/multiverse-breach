import { collectCampaignMark, finalePlatforms, launchVelocity } from './melee/campaignPlatforms.js';
import { drawCampaignField, drawCampaignLandmark } from './melee/campaignPlatformArt.js';
import { clearSourceMechanicsWave17 } from './combat/sourceMechanicsWave17.js';
import { projectJadeGyrodiskOriginWave17 } from './combat/jadeGyrodiskActionWave17.js';
import { isJadeStaffActionWave17, projectJadeStaffContactWave17, intersectsJadeStaffHurtboxWave17 } from './combat/jadeStaffContactWave17.js';
import { isSourceKittenWave17 } from './combat/sourceMechanicsWave17.js';
import { isJadeInformationProfileWave17, revealPhotographicEvidenceWave17, drawPhotographicEvidenceWave17, beginForcedLuteStepWave17 } from './combat/sourceMechanicsWave17.js';
import { canUseOkarunAllOutWave17, consumeOkarunAllOutWave17 } from './combat/sourceMechanicsWave17.js';
import { isSourceBubbleCaptureProfileWave17, isSourceBubbleCaptureTargetEligibleWave17 } from './combat/sourceBubbleCaptureWave17.js';
import { armBubbleCaptureWave17, isBubbleActorImmobilizedWave17, drawBubbleCapturesWave17 } from './combat/sourceMechanicsWave17.js';
import { isMelodyWave17, isMediGunProfileWave17, startMediGunBeamWave17, hasStockUberProtectionWave17, advanceSourceMechanicsWave17, drawMediGunBeamsWave17 } from './combat/sourceMechanicsWave17.js';
import { projectSourceBladeContactWave16, intersectsSourceBladeHurtboxWave16 } from './combat/combatBladeContactWave16.js';
import { canBeginSourceProtectionWave16, hasSourceProtectionProfileWave16, armSourceProtectionWave16, interceptSourceProtectionHitWave16, interceptSourceEnvironmentalHitWave16, advanceSourceCombatStatusesWave16, clearSourceCombatStatusesWave16, noteSourceDamageWave16, isSourceImmobilizedWave16 as legacyisSourceImmobilizedWave16, getPossessedBodyWave16, releaseSourcePossessionWave16, sourceEffectiveSideWave16, beginSourceControlWave16 as legacybeginSourceControlWave16, getPossessedSligActionWave16, canSourceControlTargetWave16 as legacycanSourceControlTargetWave16, projectSourceSligMuzzleWave16, drawSourceCombatStatusWave16 } from './combat/sourceCombatRuntimeWave16.js';
import { isSourceControlProfileWave16 as legacyisSourceControlProfileWave16 } from './combat/combatControlWave16.js';
import { isPhaselockProfile, canPhaselockTarget, applyPhaselockControl, isCombatControlled, holdCombatControl, drawCombatControl } from './combat/combatControlWave15.js';
import { getSourceHitSequenceWave16, allocateSourceSequenceDamageWave16, sequenceTargetStillAcceptedWave16 } from './combat/combatHitSequenceWave16.js';
// Super Smash Bros Mêlée Mode Engine with Synergies & Status Effects
import { drawPixelSprite, drawPixelEnemy, drawBoss } from './renderer';
import { combatBuffSource } from './combat/characterFormState';
import { absorbBattleItemDamage, previewBattleItemDamage } from './battleItemShield';
import { drawCharacterSuperVisuals, getCharacterSuperVisualState } from './combat/characterSuperVisuals';
import { supportsConfirmedCharacterSuperContact } from './combat/characterSuperVisuals.js';
import { SYNERGIES_DB, getHeroById } from './heroes';
import { PLAYER_HERO_ID } from './playerHero.js';
import { getNexusActorDesign } from './nexusActorDesigns.js';
import { getEffectiveCombatDefense, resolveArchetypeCombatStats } from './combatStatPreparation';
import { resolveCombatAbility, resolveCombatHeroSpriteActor, resolveCombatPresentation, resolveSmashSuper as resolveMeleeSuper } from './combatIdentity';
import { samplePresentationScript } from './combat/presentationCatalog.js';
import { hasSelectedCombatSource } from './combat/sourceKitPriority.js';
import { applyCombatHealing } from './combatHealing.js';
import { activateResonanceEvent, advanceEventContacts } from './resonanceEvents.js';
import { grantCombatEventBuff, tickCombatEventBuffs, getCombatEventDamageMultiplier, getCombatEventSpeedMultiplier } from './combatEventBuffs.js';
import { getSmashAbilityProfile, getSmashAbilityTargets } from './smashAbilityProfiles.js';
import { emitCanonHeroAttackEffect, resolveCanonHeroAttackEffect } from './canonHeroAttackEffects.js';
import { getBlackPearlSourceAmmunition } from './canonBlackPearlSourceKits.js';
import { DistrictRealmFlow } from './melee/districtRealmFlow.js';
import { drawDistrictCue, drawDistrictHud } from './melee/districtRealmPresentation.js';
import { OriginalArenaFlow } from './melee/originalArenaFlow.js';
import { drawOriginalArenaCue, drawOriginalArenaHud } from './melee/originalArenaPresentation.js';
import { createSmashArena, getSmashObjectiveLabel, getSmashObjectiveText } from './smashArenas';
import { getGeneratedStageTexturePattern } from './generatedStageAssets';
import { getRecentUniverseTexturePattern } from './recentUniverseTextureAssets';
import {
  attachNihilanthBoss,
  createNihilanthEncounter,
  getNihilanthEncounterSummary,
  getNihilanthObjectiveText,
  getNihilanthTargets,
  resolveNihilanthDamage,
  tickNihilanthEncounter
} from './canonNihilanthEncounter.js';
import { drawNihilanthEncounter } from './canonNihilanthEncounterPresentation.js';
import {
  aliensRescueHeroId,
  attachAliensRescueQueen,
  createAliensRescueEncounter,
  getAliensHiveHeroLoadout,
  getAliensRescueEncounterSummary,
  getAliensRescueObjectiveText,
  isAtAliensRescuePoint
} from './canonAliensRescueEncounter.js';
import { drawAliensRescueEncounter, emitAliensHiveAttackEffect } from './canonAliensRescueEncounterPresentation.js';
import {
  absorbMeleeGuardHit,
  applyMeleeHitStun,
  beginMeleeAction,
  beginMeleeCharge,
  beginMeleeLightCombo,
  beginMeleeShield,
  beginMeleeSuper,
  cancelMeleeCharge,
  cancelMeleeHeldInputs,
  getMeleeHurtbox,
  initializeMeleeActorRuntime,
  isMeleeHitLocked,
  isMeleeMovementLocked,
  performMeleeLedgeAction,
  rebindMeleeLedge,
  syncMeleeLedgePosition,
  releaseMeleeCharge,
  releaseMeleeShield,
  setMeleeCrouch,
  tickMeleeCombatActor,
  tryCatchMeleeLedge
} from './melee/meleeCombatRuntime';
import { MELEE_TRANSITION_DATA, transitionMeleeState } from './melee/meleeStateMachine';
import { getMeleeAnimationManifest } from './melee/meleeAnimationManifest';
import { MELEE_ACTIONS } from './melee/meleeInputMap';
import { createCanonicalTopologyPlatforms, STAGE_EVENT_INTENSITIES, STAGE_TOPOLOGY_IDS } from './melee/stageTopologyCatalog';
import { applyAuthoritativeStageEventSnapshot, createPreMatchLock, createStageEventRuntime, getPreMatchSnapshot, getStageEventSnapshot, PRE_MATCH_STATES, serializeStageEventRuntime, skipPreMatchLock, tickPreMatchLock, tickStageEventRuntime } from './melee/stageEventEngine';

const beginSourceControlWave16 = (actor,target,profile,options) => isSourceBubbleCaptureProfileWave17(profile) ? armBubbleCaptureWave17(actor,target,profile,options) : legacybeginSourceControlWave16(actor,target,profile,options);
const canSourceControlTargetWave16 = (actor,target,profile,options) => isSourceBubbleCaptureProfileWave17(profile) ? actor?.currentHp>0 && actor!==target && isSourceBubbleCaptureTargetEligibleWave17(profile,target) && Math.hypot(target.x-actor.x,target.y-actor.y)<=profile.range : legacycanSourceControlTargetWave16(actor,target,profile,options);
const isSourceControlProfileWave16 = profile => isSourceBubbleCaptureProfileWave17(profile) || legacyisSourceControlProfileWave16(profile);
const isSourceImmobilizedWave16 = actor => isSourceKittenWave17(actor) || isBubbleActorImmobilizedWave17(actor) || legacyisSourceImmobilizedWave16(actor);

// Current reviewed Smash profiles and explicit mode geometry own their local
// targeting. Four selected source revisions retain their reviewed controls over
// a broader raw canon adapter; other native actions keep the source runtime.
const selectedCanonSourcePriority = new Set(['liquid_snake', 'true_ogre_tekken', 'raven_tt', 'starfire_tt']);
const getPreferredSmashAbilityProfile = (actor, slot) => {
  const id = actor?.sourceHeroId || actor?.sourceId || actor?.id;
  if (actor?.canonCombatPresentation === true && selectedCanonSourcePriority.has(id)
    && hasSelectedCombatSource(actor, slot)) return null;
  return getSmashAbilityProfile(actor, slot);
};
const usesTimedPersonalSuper = (actor, profile = resolveMeleeSuper(actor)) => {
  if (!profile) return false;
  const id = actor?.sourceHeroId || actor?.sourceId || actor?.id;
  const source = getHeroById(id);
  const knownSource = source && source.universe === (actor?.sourceUniverse || actor?.universe)
    && (!actor?.universe || actor.universe === source.universe);
  // The player-owned Anchor is created from the save profile, outside HEROES_DB.
  const playerAnchor = id === PLAYER_HERO_ID && actor.isPlayer === true && actor.universe === 'Nexus de Convergence'
    && (!actor.sourceUniverse || actor.sourceUniverse === actor.universe);
  return profile.provenance?.identityAuthored === true || Boolean(knownSource) || playerAnchor
    || profile.effect !== 'damage'
    || Number.isFinite(actor?.special?.animationDuration) || Number.isFinite(actor?.special?.hitAt);
};

const platformTextureCanvasCache = new Map();
const LOCAL_P2_CONTROL = 'p2';

// Keep a ledge exit's authored poses while ordinary airborne locomotion runs.
// This is a visual interval, not a movement, collision or invulnerability lock:
// landing, regrabbing, attacks and deliberate player inputs may still interrupt.
const isMeleeLedgeExitPlaying = actor => {
  if (!['ledgeDrop', 'ledgeJump'].includes(actor.state)) return false;
  const manifest = getMeleeAnimationManifest(actor.sourceHeroId || actor.sourceId || actor.id);
  if (manifest?.universe && manifest.universe !== actor.universe) return false;
  const animation = manifest?.animations?.[actor.state];
  const duration = animation?.frameCount > 0 && animation?.fps > 0 ? animation.frameCount / animation.fps : 0;
  return actor.stateElapsed < duration;
};

const isInputPressed = (keys = {}, names = []) => names.some(name => Boolean(keys[name]));

// The reserved film shot is restored only when a new game battle creates the
// actor. Cooldown, waves, switches and sword actions never reload this reserve.
const createSourceAmmunitionRuntime = actor => {
  const policy = getBlackPearlSourceAmmunition(actor);
  return policy ? { sourceAmmoRemaining: policy.maxShots } : {};
};

const getVersusRoster = (enemiesData = {}) => {
  if (Array.isArray(enemiesData.customRoster)) {
    return enemiesData.customRoster.map(template => ({
      template,
      isBoss: Boolean(template?.isBoss || template?.customKind === 'boss' || template?.customKind === 'worldBoss')
    }));
  }

  if (Array.isArray(enemiesData.roster)) {
    return enemiesData.roster.map(entry => ({
      template: entry?.enemy || entry?.data || entry,
      isBoss: Boolean(entry?.isBoss || entry?.kind === 'boss' || entry?.kind === 'worldBoss')
    }));
  }

  return [
    ...(Array.isArray(enemiesData.monsters)
      ? enemiesData.monsters.map(template => ({ template, isBoss: false }))
      : []),
    ...(Array.isArray(enemiesData.bosses)
      ? enemiesData.bosses.map(template => ({ template, isBoss: true }))
      : []),
    ...(enemiesData.worldBoss
      ? [{ template: enemiesData.worldBoss, isBoss: true }]
      : [])
  ];
};

const makeTextureCanvas = (theme, kind) => {
  const surface = theme.surface;
  if (!surface || (typeof document === 'undefined' && typeof OffscreenCanvas === 'undefined')) return null;
  const cacheKey = `${surface.id}:${kind}`;
  if (platformTextureCanvasCache.has(cacheKey)) return platformTextureCanvasCache.get(cacheKey);
  const canvas = typeof OffscreenCanvas !== 'undefined'
    ? new OffscreenCanvas(32, 16)
    : document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 16;
  const texture = canvas.getContext('2d');
  if (!texture) return null;
  texture.imageSmoothingEnabled = false;
  texture.fillStyle = surface.base;
  texture.fillRect(0, 0, 32, 16);
  texture.fillStyle = surface.mid;
  texture.globalAlpha = kind === 'main' ? 0.72 : 0.52;

  if (['circuit', 'glass', 'armor', 'alloy', 'hangar', 'steel', 'prison', 'lab'].includes(surface.pattern)) {
    texture.fillRect(0, 0, 32, 2);
    texture.fillRect(0, 14, 32, 2);
    texture.fillRect(1, 3, 2, 9);
    texture.fillRect(17, 3, 2, 9);
    texture.fillStyle = surface.detail;
    texture.fillRect(5, 7, 10, 2);
    texture.fillRect(21, 5, 7, 2);
    texture.fillRect(26, 7, 2, 5);
  } else if (['wood', 'miniature'].includes(surface.pattern)) {
    texture.fillRect(0, 0, 32, 3);
    texture.fillRect(0, 8, 32, 2);
    texture.fillRect(7, 0, 2, 8);
    texture.fillRect(23, 8, 2, 8);
    texture.fillStyle = surface.detail;
    texture.fillRect(4, 4, 2, 2);
    texture.fillRect(27, 12, 2, 2);
  } else if (['stone', 'alchemy', 'dungeon', 'moss', 'wetStone', 'ninja'].includes(surface.pattern)) {
    texture.fillRect(0, 0, 32, 2);
    texture.fillRect(0, 8, 32, 2);
    texture.fillRect(15, 1, 2, 7);
    texture.fillRect(7, 9, 2, 7);
    texture.fillRect(25, 9, 2, 7);
    texture.fillStyle = surface.detail;
    texture.fillRect(3, 4, 6, 1);
    texture.fillRect(20, 12, 5, 1);
  } else if (['organic', 'roots', 'infernal'].includes(surface.pattern)) {
    texture.fillRect(0, 2, 10, 3);
    texture.fillRect(8, 5, 3, 8);
    texture.fillRect(10, 11, 12, 3);
    texture.fillRect(21, 4, 3, 8);
    texture.fillRect(23, 3, 9, 3);
    texture.fillStyle = surface.detail;
    texture.fillRect(5, 5, 3, 3);
    texture.fillRect(25, 10, 3, 3);
  } else if (surface.pattern === 'studio') {
    texture.fillRect(0, 0, 16, 8);
    texture.fillRect(16, 8, 16, 8);
    texture.fillStyle = surface.detail;
    texture.fillRect(0, 7, 32, 2);
  } else {
    texture.fillRect(2, 3, 3, 3);
    texture.fillRect(13, 10, 4, 2);
    texture.fillRect(25, 5, 2, 4);
    texture.fillStyle = surface.detail;
    texture.fillRect(8, 6, 7, 1);
    texture.fillRect(20, 13, 8, 1);
  }

  texture.globalAlpha = 1;
  platformTextureCanvasCache.set(cacheKey, canvas);
  return canvas;
};

export class EngineSmash {
  constructor(width, height, heroes, enemiesData, particles, playSfx, onComplete, stage = {}) {
    this.width = width;
    this.height = height;
    this.particles = particles;
    this.playSfx = playSfx;
    this.onComplete = onComplete;
    this.stage = stage;
    this.hazardsDisabled = Boolean(stage.disableHazards);
    this.opponentControl = stage.customBattle?.opponentControl === LOCAL_P2_CONTROL
      ? LOCAL_P2_CONTROL
      : 'cpu';
    this.isLocalP2 = this.opponentControl === LOCAL_P2_CONTROL;
    this.singleRoster = Boolean(stage.customBattle?.singleRoster);
    this.isFixedCustomRoster = this.isLocalP2 || this.singleRoster;
    this.arena = createSmashArena(stage, width, height);
    this.nihilanthEncounter = createNihilanthEncounter(stage, this.arena);
    this.aliensRescueEncounter = createAliensRescueEncounter(stage, this.arena, width, height);
    if (this.aliensRescueEncounter) {
      this.arena.objective = 'rescue_escape';
      this.arena.objectiveTarget = 2;
    }
    this.paused = false;
    this.stageTopologyProfile = this.arena.topologyProfile;
    this.hazardsDisabled = this.hazardsDisabled
      || this.stageTopologyProfile.eventIntensity === STAGE_EVENT_INTENSITIES.off;
    this.preMatchLock = createPreMatchLock({
      stage,
      serverElapsedMs: stage.multiplayer?.preMatchElapsedMs
    });
    this.stageEventRuntime = createStageEventRuntime({
      stage,
      arena: this.arena,
      profile: this.stageTopologyProfile
    });
    this.stageEventSnapshot = getStageEventSnapshot(this.stageEventRuntime);
    this.mobilePlatformElapsedMs = 0;
    this.stageEventWeatherMs = 0;
    this.layoutTransitionMs = 0;
    this.preMatchReleaseCueMs = 0;
    this.generatedPlatformPattern = null;
    this.recentPlatformPattern = null;
    this.gravity = this.arena.gravity || 0.25;
    this.jumpVelocity = this.arena.jump || -7.8;
    this.hazardTick = 0;
    this.objectiveTick = 0;
    this.objectiveProgress = 0;
    this.objectiveTarget = this.arena.objectiveTarget || 1;
    this.objectivePulse = '';
    this.defeatedEnemies = 0;
    this.damageDealt = 0;
    this.damageTaken = 0;
    this.hazardHits = 0;
    this.itemTriggers = 0;
    this.objectiveNodes = (this.arena.objectiveNodes || []).map(node => ({ ...node }));
    this.artifactHp = this.arena.objective === 'protect' ? 100 : null;
    this.portalSpawnTick = 0;
    
    // Map base heroes
    this.heroes = heroes.map((h, index) => initializeMeleeActorRuntime({
      ...getAliensHiveHeroLoadout(this.aliensRescueEncounter, h),
      ...createSourceAmmunitionRuntime(h),
      x: this.arena.spawns.heroes[index]?.x || (100 + index * 30),
      y: this.arena.spawns.heroes[index]?.y || this.arena.groundY,
      vx: 0,
      vy: 0,
      state: 'intro',
      stateTimer: 0,
      cooldown: 0,
      specialCharge: 0,
      maxHp: h.stats.hp,
      currentHp: h.stats.hp,
      airJumps: 1,
      jumpHeld: false,
      recoveryLock: 0,
      stuckTimer: 0,
      lastX: 100 + index * 30,
      isLeader: index === 0,
      facing: 1,
      targetY: 200,
      statusEffects: { infected: 0, glitched: 0, radiated: 0 }
    }));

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

    // Setup wave of enemies
    this.enemiesData = enemiesData;
    this.finalePolicy = enemiesData.finalePolicy || null;
    this.enemies = [];
    this.wave = 1;
    const configuredMaxWaves = this.arena.maxWaves || (stage.isSurvival ? 5 : 4);
    this.maxWaves = this.finalePolicy ? Math.min(configuredMaxWaves, 3) : configuredMaxWaves;
    this.objectiveTarget = this.arena.objectiveTarget || this.maxWaves;
    this.gameOver = false;
    this.completionReported = false;
    this.victoryTimer = 0;
    this.meleeOutcomeResult = null;
    this.activeHeroId = this.heroes[0].id;
    this.activeOpponentId = null;
    this.groundY = this.arena.groundY;
    this.platforms = this.arena.platforms;
    const district = this.arena.realm?.district;
    this.realmFlow = district ? new DistrictRealmFlow(this)
      : this.arena.realm ? new OriginalArenaFlow(this) : null;
    this.realmMission = !!this.realmFlow && !district && !stage.isCustomBattle && !this.isFixedCustomRoster
      && stage.universe === this.arena.source.universe
      && (stage.stageKey || stage.contentStageId) === this.arena.source.stageKey;

    if (this.isLocalP2) {
      this.maxWaves = 1;
      this.objectiveTarget = 1;
      this.enemies = this.createCustomRosterOpponents(true);
      this.activeOpponentId = this.enemies[0]?.id || null;
      this.fixedRosterOpponentCount = this.enemies.length;
    } else if (this.singleRoster) {
      this.maxWaves = 1;
      this.objectiveTarget = 1;
      this.enemies = this.createCustomRosterOpponents(false);
      this.fixedRosterOpponentCount = this.enemies.length;
    } else {
      this.spawnEnemy();
    }
    [...this.heroes, ...this.enemies].forEach(actor => {
      if (actor.state === 'intro') actor.meleePresentation = resolveCombatPresentation(resolveCombatHeroSpriteActor(actor) || actor, 'intro');
    });
    if (!this.isPreMatchLocked()) this.completeMeleeIntros();
  }

  getActiveHero() {
    return this.heroes.find(h => h.id === this.activeHeroId) || this.heroes[0];
  }

  setActiveHero(id) {
    if (this.isMatchInputLocked?.()) return false;
    const next = this.heroes.find(h => h.id === id);
    if (next && next.currentHp > 0) {
      this.heroes.forEach(h => h.isLeader = false);
      next.isLeader = true;
      this.activeHeroId = id;
      this.playSfx('jump');
      return true;
    }
    return false;
  }

  /**
   * Local P2 API
   * ------------
   * Enable with `stage.customBattle.opponentControl = 'p2'`.
   * `stage.customBattle.singleRoster = true` also enables a fixed CPU match:
   * exactly the first three entries of `enemiesData.customRoster` are spawned
   * once, with the regular campaign enemy AI but without waves or respawns.
   * P2 reads the same custom roster and disables enemy AI. For compatibility,
   * roster/monsters/bosses/worldBoss remain fallback sources when
   * customRoster is absent.
   *
   * Runtime controls:
   * - `getActiveOpponent()` returns P2's current fighter.
   * - `setActiveOpponent(id)` swaps P2's controlled fighter.
   * - `triggerOpponentAbility(type)` accepts simple, secondary, defense,
   *   or special.
   * - `update(keysP1, keysP2)` accepts two independent pressed-key maps.
   *   Each map may use semantic left/right/jump keys or the usual keyboard
   *   names. Existing campaign calls to `update(keysP1)` remain unchanged.
   */
  createCustomRosterOpponents(localP2 = this.isLocalP2) {
    const roster = getVersusRoster(this.enemiesData)
      .filter(entry => entry.template)
      .slice(0, 3);
    const spawnList = this.arena.spawns.enemies || [];

    return roster.map(({ template, isBoss }, index) => {
      const stats = template.stats || {};
      const hp = Math.max(1, Number(stats.hp ?? template.hp) || (isBoss ? 420 : 100));
      const atk = Math.max(1, Number(stats.atk ?? template.atk) || (isBoss ? 22 : 12));
      const def = Math.max(0, Number(stats.def ?? template.def) || (isBoss ? 10 : 5));
      const spd = Math.max(1, Number(stats.spd ?? template.spd) || 8);
      const spawn = spawnList[index]
        || (isBoss ? this.arena.spawns.boss : null)
        || { x: this.width - 100 - index * 36, y: this.arena.groundY };
      const sourceId = template.id
        || `${template.universe || this.stage.universe || 'nexus'}:${template.name || index}`;
      const specialName = typeof template.special === 'string'
        ? template.special
        : template.special?.name || 'Versus Rupture';
      const nexusDesign = typeof template.special === 'string' && getNexusActorDesign(template);
      const behavior = this.getEnemyBehavior(template, isBoss);

      return initializeMeleeActorRuntime({
        ...template,
        ...createSourceAmmunitionRuntime(template),
        id: `${localP2 ? 'p2' : 'cpu-custom'}:${sourceId}:${index}`,
        sourceId,
        x: spawn.x,
        y: spawn.y,
        vx: 0,
        vy: 0,
        state: this.isPreMatchLocked() ? 'intro' : 'idle',
        stateTimer: 0,
        cooldown: localP2 ? 0 : behavior.cooldown,
        maxHp: hp,
        currentHp: hp,
        hp,
        atk,
        def,
        spd,
        stats: { hp, atk, def, spd },
        defense: {
          ...template.defense,
          reduce: Number(template.defense?.reduce) || 0.45,
          dur: Number(template.defense?.dur) || 0.6
        },
        versusSpecialName: specialName,
        nexusNamedSpecial: nexusDesign && nexusDesign.kind !== 'hero' ? template.special : null,
        primaryColor: template.primaryColor || template.color || '#e74c3c',
        secondaryColor: template.secondaryColor || template.color || '#ffb347',
        weaponType: template.weaponType || template.weapon || 'melee',
        behavior,
        isBoss: Boolean(isBoss || template.isBoss),
        isWorldBoss: Boolean(template.isWorldBoss),
        isLeader: index === 0,
        isLocalOpponent: localP2,
        airJumps: isBoss ? 0 : 1,
        jumpHeld: false,
        recoveryLock: 0,
        stuckTimer: 0,
        lastX: spawn.x,
        facing: -1,
        specialCharge: 0,
        statusEffects: { infected: 0, glitched: 0, radiated: 0 }
      });
    });
  }

  getActiveOpponent() {
    return this.enemies.find(enemy => enemy.id === this.activeOpponentId)
      || this.enemies.find(enemy => enemy.currentHp > 0)
      || this.enemies[0];
  }

  setActiveOpponent(id) {
    if (!this.isLocalP2 || this.isMatchInputLocked()) return false;
    const next = this.enemies.find(enemy => enemy.id === id);
    if (!next || next.currentHp <= 0) return false;
    this.enemies.forEach(enemy => { enemy.isLeader = false; });
    next.isLeader = true;
    this.activeOpponentId = next.id;
    this.playSfx('jump');
    return true;
  }

  getMeleeActor(side = 'player') {
    return ['cpu', 'opponent', 'p2'].includes(side)
      ? this.getActiveOpponent()
      : this.getActiveHero();
  }

  isPreMatchLocked() {
    return this.preMatchLock?.state === PRE_MATCH_STATES.locked;
  }

  isMatchInputLocked() {
    return this.isPreMatchLocked() || this.isMeleeIntroActive();
  }

  getPreMatchState(lang = 'fr') {
    return getPreMatchSnapshot(this.preMatchLock, this.stage, lang);
  }

  syncPreMatchFromServer(serverElapsedMs) {
    if (!Number.isFinite(serverElapsedMs)) return false;
    tickPreMatchLock(this.preMatchLock, 0, serverElapsedMs);
    if (this.isPreMatchLocked()) {
      this.preMatchReleaseCueMs = 0;
    } else if (this.preMatchLock.justUnlocked) {
      this.completeMeleeIntros();
      this.preMatchReleaseCueMs = 600;
    }
    return true;
  }

  getStageEventNetworkSnapshot(serverTick = null, revision = null) {
    return serializeStageEventRuntime(this.stageEventRuntime, { serverTick, revision });
  }

  syncStageEventsFromServer(snapshot) {
    const previousLayoutIndex = this.stageEventRuntime.layoutIndex;
    if (!applyAuthoritativeStageEventSnapshot(this.stageEventRuntime, snapshot)) return false;
    if (this.stageTopologyProfile.topologyId === STAGE_TOPOLOGY_IDS.transformingEvent
      && this.stageEventRuntime.layoutIndex !== previousLayoutIndex) {
      this.applyTelegraphedLayout(this.stageEventRuntime.layoutIndex);
    }
    this.stageEventSnapshot = getStageEventSnapshot(this.stageEventRuntime);
    return true;
  }

  skipPreMatch() {
    const skipped = skipPreMatchLock(this.preMatchLock);
    if (skipped) {
      this.completeMeleeIntros();
      this.preMatchReleaseCueMs = 600;
    }
    return skipped;
  }

  completeMeleeIntros() {
    [...this.heroes, ...this.enemies].forEach(actor => {
      if (actor.state !== 'intro') return;
      transitionMeleeState(actor, 'idle', { force: true, restart: true });
    });
  }

  advancePreMatchLock(deltaMs = 1000 / 60) {
    if (!this.isPreMatchLocked()) return false;
    [...this.heroes, ...this.enemies]
      .filter(actor => actor.state === 'intro')
      .forEach(actor => tickMeleeCombatActor(actor, 1 / 60));
    tickPreMatchLock(this.preMatchLock, deltaMs);
    if (!this.isPreMatchLocked()) {
      this.completeMeleeIntros();
      this.preMatchReleaseCueMs = 600;
    }
    return true;
  }

  /**
   * Semantic melee action entry point. Keyboard, gamepad and touch controls
   * all call this API so the combat rules never depend on physical key names.
   */
  triggerMeleeAction(side, actionName) {
    if (this.disposed || this.paused || this.gameOver || this.isMatchInputLocked()) return false;
    const source = this.getMeleeActor(side), actors = [...this.heroes, ...this.enemies];
    const possessed = getPossessedBodyWave16(source, actors);
    if (possessed && actionName === MELEE_ACTIONS.special) return releaseSourcePossessionWave16(source, actors);
    const actor = possessed || source;
    if (!actor || actor.currentHp <= 0 || isMeleeHitLocked(actor) || isSourceImmobilizedWave16(actor)
      || actor.sourceControlWave16?.inputProxy && this.sourceSideWave16(actor) !== (['cpu', 'opponent', 'p2'].includes(side) ? 'enemy' : 'player')) return false;
    if (possessed) {
      if (actionName !== MELEE_ACTIONS.attackLight || actor.action) return false;
      const rifle = getPossessedSligActionWave16(actor);
      if (!rifle || !beginMeleeAction(actor, 'light1')) return false;
      actor.action = { ...actor.action, sourceSligRifle: true, duration: .55, hitAt: .24,
        abilityProfile: { sourceHeroId: 'oddworld_slig', universe: 'Oddworld', name: rifle.name,
          effect: 'damage', delivery: 'projectile', targetSide: 'enemy', shape: 'single', range: 480,
          multiplier: 1, sourceAbility: rifle }, facing: actor.facing };
      return true;
    }

    if (actor.ledge) {
      if (actionName === MELEE_ACTIONS.climb) return performMeleeLedgeAction(actor, 'climb');
      if (actionName === MELEE_ACTIONS.drop) return performMeleeLedgeAction(actor, 'drop');
      if (actionName === MELEE_ACTIONS.ledgeAttack || actionName === MELEE_ACTIONS.attackLight) {
        return performMeleeLedgeAction(actor, 'attack');
      }
      if (actionName === MELEE_ACTIONS.jump) {
        const jumped = performMeleeLedgeAction(actor, 'jump');
        // The held-input snapshot follows this same press in the next step.
        // Only a release and fresh press should spend the airborne jump.
        if (jumped) actor.jumpHeld = true;
        return jumped;
      }
    }

    if (actionName === MELEE_ACTIONS.attackLight) {
      if (actor.crouching && this.isOnGround(actor)) return beginMeleeAction(actor, 'crouchLight');
      if (!this.isOnGround(actor)) return beginMeleeAction(actor, 'aerialNeutral');
      return beginMeleeLightCombo(actor);
    }
    if (actionName === MELEE_ACTIONS.chargedAttack) return beginMeleeCharge(actor);
    if (actionName === MELEE_ACTIONS.special) {
      if (getPreferredSmashAbilityProfile(actor, 'special')) {
        if (actor.specialCharge < 30) return false;
        const started = beginMeleeAction(actor, 'special');
        if (started) actor.specialCharge = Math.max(0, actor.specialCharge - 30);
        return started;
      }
      const superProfile = resolveMeleeSuper(actor);
      if (!superProfile) {
        // Named Nexus threats already have a local-versus command. Keep the
        // legacy action and its full meter cost on the normal input path too.
        return this.isLocalP2 && actor.isLocalOpponent === true && Boolean(actor.nexusNamedSpecial)
          && actor.special === actor.nexusNamedSpecial && this.triggerOpponentAbility('special');
      }
      if (usesTimedPersonalSuper(actor, superProfile) && actor.specialCharge >= superProfile.meterCost) return this.triggerMeleeSuper(actor, superProfile);
      if (actor.specialCharge < 30) return false;
      const started = beginMeleeAction(actor, 'special');
      if (started) actor.specialCharge = Math.max(0, actor.specialCharge - 30);
      return started;
    }
    if (actionName === MELEE_ACTIONS.shield) return beginMeleeShield(actor);
    if (actionName === MELEE_ACTIONS.taunt) return beginMeleeAction(actor, 'taunt');
    return false;
  }

  beginChargedMeleeAttack(side = 'player') {
    if (this.disposed || this.paused || this.gameOver || this.isMatchInputLocked()) return false;
    const actor = this.getMeleeActor(side);
    if (actor?.sourceControlWave16?.inputProxy) return false;
    return beginMeleeCharge(actor);
  }

  releaseChargedMeleeAttack(side = 'player') {
    if (this.disposed || this.paused || this.gameOver || this.isMatchInputLocked()) return false;
    return releaseMeleeCharge(this.getMeleeActor(side));
  }

  cancelChargedMeleeAttack(side = 'player') {
    return cancelMeleeCharge(this.getMeleeActor(side));
  }

  setMeleeShield(side = 'player', held = false) {
    if (this.disposed || this.paused || this.gameOver || this.isMatchInputLocked()) return false;
    const actor = this.getMeleeActor(side);
    return held ? beginMeleeShield(actor) : releaseMeleeShield(actor);
  }

  clearMeleeInputState(side = 'player') {
    return cancelMeleeHeldInputs(this.getMeleeActor(side));
  }

  resolveMeleeActionHit(attacker, action) {
    if (this.gameOver || attacker.currentHp <= 0) return 0;
    if (action.sourceSligRifle) return this.spawnSourceRifleProjectileWave16(attacker, action);
    if (action.id === 'super') return this.resolveMeleeSuperHit(attacker, action);
    const abilityType = action.id === 'special' ? 'special' : 'simple';
    const profile = getPreferredSmashAbilityProfile(attacker, abilityType);
    if (action.abilityProfile && !profile) {
      const hits = this.resolveMeleeSuperHit(attacker, action);
      if (hits > 0) attacker.specialCharge = Math.min(100, (attacker.specialCharge || 0) + (action.id === 'charged' ? 16 : 8));
      return hits;
    }
    const attackerIsHero = this.heroes.includes(attacker);
    const candidates = (attackerIsHero ? this.getEncounterTargets() : this.heroes)
      .filter(target => target.currentHp > 0);
    const targets = profile ? getSmashAbilityTargets(attacker, candidates, profile) : candidates;
    const canonImpact = profile && resolveCanonHeroAttackEffect(attacker, abilityType)?.confirmedImpact;
    const attackStat = Math.max(1, Number(attacker.stats?.atk ?? attacker.atk) || 1);
    const powerScale = Math.max(0.1, Number(action.powerScale) || 1);
    let hitCount = 0;

    targets.forEach(target => {
      const dx = target.x - attacker.x;
      const inFront = Boolean(profile) || action.range === Infinity || Math.sign(dx || attacker.facing) === attacker.facing;
      const inRange = Boolean(profile) || action.range === Infinity || Math.abs(dx) <= action.range;
      const hurtbox = getMeleeHurtbox(target);
      const attackTop = action.id === 'aerialDown' ? attacker.y - 16 : attacker.y - (action.id === 'crouchLight' ? 28 : 62);
      const attackBottom = action.id === 'aerialDown' ? attacker.y + 82 : attacker.y + 4;
      const verticalOverlap = attackBottom >= hurtbox.top && attackTop <= hurtbox.bottom;
      if (!inFront || !inRange || (!profile && !verticalOverlap)) return;
      const damage = attackStat * (action.base / 10) * powerScale;
      const dealt = this.applyDamage(
        attacker,
        target,
        damage,
        (profile?.knockback ?? Math.max(4, action.knockback / 10)) * powerScale,
        null,
        action.guardDamage * powerScale
      );
      if (profile && (!canonImpact || dealt > 0) && !emitAliensHiveAttackEffect(this.particles, attacker, target, abilityType)) {
        emitCanonHeroAttackEffect(this.particles, attacker, target, abilityType);
      }
      hitCount += 1;
    });

    if (hitCount > 0) {
      attacker.specialCharge = Math.min(100, (attacker.specialCharge || 0) + (action.id === 'charged' ? 16 : 8));
    }
    return hitCount;
  }

  getMeleeSuper(actor = this.getActiveHero()) {
    return resolveMeleeSuper(actor);
  }

  advanceSourceBladeApproachWave16(actor, action, dt) {
    const approach = action.sourceBladeApproachWave16;
    if (!approach || action.elapsed >= action.hitAt || approach.cancelled) { if (approach) actor.vx = 0; return; }
    const target = [...this.heroes, ...this.getEncounterTargets()].find(unit => (unit.battleId || unit.runtimeId || unit.id) === approach.targetId);
    if (!target || target.currentHp <= 0 || Math.hypot(target.x - approach.startX, target.y - approach.startY) > 190) {
      approach.cancelled = true; actor.vx = 0; return;
    }
    const distance = Math.min(200 * dt, Math.max(0, approach.maxDistance - approach.attempted));
    const dx = approach.facing * distance, body = getMeleeHurtbox(actor);
    const sweep = { left: Math.min(body.left, body.left + dx), right: Math.max(body.right, body.right + dx), top: body.top, bottom: body.bottom };
    const blocked = this.platforms.some(platform => !platform.oneWay && !platform.passThrough
      && sweep.right > platform.x1 && sweep.left < platform.x2
      && sweep.bottom > platform.y + .001 && sweep.top < platform.y + (platform.thickness || 12));
    if (blocked) { approach.cancelled = true; approach.blockedByPlatform = true; actor.vx = 0; return; }
    actor.vx = dx; // Production applyPhysics owns the actual motion and landing.
    approach.attempted += distance;
  }

  sourceSideWave16(actor) {
    return sourceEffectiveSideWave16(actor, [...this.heroes, ...this.enemies], unit => this.heroes.includes(unit) ? 'player' : 'enemy');
  }
  getSourceControlTargetsWave16(actor, profile, lockedId = null) {
    return [...this.heroes, ...this.getEncounterTargets()].filter(target => this.sourceSideWave16(target) !== this.sourceSideWave16(actor)
      && (!lockedId || (target.battleId || target.runtimeId || target.id) === lockedId)
      && canSourceControlTargetWave16(actor, target, profile, { platforms: this.platforms, height: 72 }))
      .sort((a, b) => Math.hypot(a.x - actor.x, a.y - actor.y) - Math.hypot(b.x - actor.x, b.y - actor.y)).slice(0, 1);
  }
  triggerMeleeSuper(actor, profile = resolveMeleeSuper(actor)) {
    if(isSourceKittenWave17(actor))return false;
    if (this.disposed || this.paused) return false;
    if (releaseSourcePossessionWave16(actor, [...this.heroes, ...this.enemies])) return true;
    if (!canBeginSourceProtectionWave16(actor, profile)) return false;
    if(isMediGunProfileWave17(profile)&&!this.getMeleeSuperTargets(actor,profile,actor.facing).some(target=>target!==actor&&Math.hypot(target.x-actor.x,target.y-actor.y)<=220))return false;
    const sourceControlTarget = isSourceControlProfileWave16(profile) ? this.getSourceControlTargetsWave16(actor, profile)[0] : null;
    if (isSourceControlProfileWave16(profile) && !sourceControlTarget) return false;
    const controlTarget = isPhaselockProfile(profile) ? this.getMeleePhaselockTargets(actor, profile)[0] : null;
    if (isPhaselockProfile(profile) && !controlTarget) return false;
    if(!canUseOkarunAllOutWave17(actor,profile))return false;
    if (this.gameOver || this.isMatchInputLocked() || !beginMeleeSuper(actor, profile)) return false;
    consumeOkarunAllOutWave17(actor,profile);
    beginForcedLuteStepWave17(actor,profile,actor.action.facing);
    if (sourceControlTarget) actor.action.controlTargetId = sourceControlTarget.battleId || sourceControlTarget.runtimeId || sourceControlTarget.id;
    if (controlTarget) actor.action.controlTargetId = controlTarget.battleId || controlTarget.runtimeId || controlTarget.id;
    if (getSourceHitSequenceWave16(profile)) actor.action.sequenceTargetIds = this.getMeleeSuperTargets(actor, profile, actor.action.facing)
      .map(target => target.battleId || target.runtimeId || target.id);
    if (profile.sourceHeroId === 'kirito_sao') {
      const target = [...this.heroes, ...this.getEncounterTargets()].find(unit => actor.action.sequenceTargetIds?.includes(unit.battleId || unit.runtimeId || unit.id));
      if (target) actor.action.sourceBladeApproachWave16 = { startX: actor.x, startY: actor.y,
        targetId: target.battleId || target.runtimeId || target.id, facing: actor.action.facing, attempted: 0,
        maxDistance: Math.min(80, Math.max(0, Math.abs(target.x - actor.x) - 30)) };
    }
    this.playSfx('special');
    this.particles.add(actor.x, actor.y - 72, 0, -0.35, profile.color, 12, 70, 'text', profile.name);
    return true;
  }

  beginMeleeSourceCounterWave16(actor, target, counter) {
    if (!this.heroes.includes(target) && !this.getEncounterTargets().includes(target)) return false;
    const profile = { ...resolveMeleeSuper(actor), counterTriggered: true, effect: 'damage', delivery: 'melee',
      targetSide: 'enemy', multiplier: counter.multiplier, range: 190, shape: 'single' };
    actor.facing = Math.sign(target.x - actor.x) || actor.facing;
    actor.action = { id: 'super', superProfile: profile, sourceCounterWave16: true,
      counterTargetId: target.battleId || target.runtimeId || target.id,
      counterDashRemaining: Math.min(140, Math.max(0, Math.abs(target.x - actor.x) - 40)),
      facing: actor.facing, elapsed: 0, duration: .8, hitAt: .35, hitApplied: false,
      knockback: 100, guardDamage: 24, recoveryState: 'idle', recoveryDuration: .1 };
    transitionMeleeState(actor, 'attack', { force: true, restart: true });
    return true;
  }

  spawnSourceRifleProjectileWave16(actor, action) {
    const origin = projectSourceSligMuzzleWave16(actor, 72, 2);
    if (!origin?.emits) return 0;
    const target = [...this.heroes, ...this.enemies].filter(unit => unit.currentHp > 0
      && this.sourceSideWave16(unit) !== this.sourceSideWave16(actor))
      .sort((a, b) => Math.abs(a.x - actor.x) - Math.abs(b.x - actor.x))[0];
    const dx = target ? target.x - origin.x : action.facing * 480;
    const dy = target ? target.y - 30 - origin.y : 0, length = Math.max(1, Math.hypot(dx, dy));
    (this.sourceRifleProjectilesWave16 ||= []).push({ owner: actor, side: this.sourceSideWave16(actor), x: origin.x, y: origin.y,
      vx: dx / length * 8, vy: dy / length * 8, life: 60, origin: { ...origin }, rangeOrigin: { x: actor.x, y: actor.y }, range: 480 });
    return 1;
  }
  updateSourceRifleProjectilesWave16() {
    this.sourceRifleProjectilesWave16 = (this.sourceRifleProjectilesWave16 || []).filter(projectile => {
      projectile.x += projectile.vx; projectile.y += projectile.vy; projectile.life--;
      const target = [...this.heroes, ...this.enemies].find(unit => unit.currentHp > 0
        && unit !== projectile.owner && this.sourceSideWave16(unit) !== projectile.side
        && Math.hypot(unit.x - projectile.rangeOrigin.x, unit.y - projectile.rangeOrigin.y) <= projectile.range + .001
        && Math.abs(unit.x - projectile.x) <= 20 && Math.abs(unit.y - 30 - projectile.y) <= 32);
      if (target) { this.applyDamage(projectile.owner, target,
        projectile.owner.stats?.atk || projectile.owner.atk || 13, 10, null, 8, { delivery: 'projectile', sourceAttackSideWave16: projectile.side }); return false; }
      return projectile.life > 0 && Math.hypot(projectile.x - projectile.rangeOrigin.x, projectile.y - projectile.rangeOrigin.y) <= projectile.range;
    });
  }

  getMeleePhaselockTargets(attacker, profile, lockedId = null) {
    const opponents = this.heroes.includes(attacker) ? this.getEncounterTargets() : this.heroes;
    return opponents.filter(target => (!lockedId || (target.battleId || target.runtimeId || target.id) === lockedId)
      && canPhaselockTarget(attacker, target, profile, { platforms: this.platforms, renderHeight: 72 }))
      .sort((a, b) => Math.hypot(a.x - attacker.x, a.y - attacker.y) - Math.hypot(b.x - attacker.x, b.y - attacker.y)).slice(0, 1);
  }

  getMeleeSuperTargets(attacker, profile, facing = attacker.facing) {
    if (isSourceControlProfileWave16(profile)) return this.getSourceControlTargetsWave16(attacker, profile);
    if (isPhaselockProfile(profile)) return this.getMeleePhaselockTargets(attacker, profile);
    const allActors = [...this.heroes, ...this.getEncounterTargets()];
    const allies = allActors.filter(unit => this.sourceSideWave16(unit) === this.sourceSideWave16(attacker));
    const opponents = allActors.filter(unit => this.sourceSideWave16(unit) !== this.sourceSideWave16(attacker));
    const candidates = profile.targetSide === 'self' ? [attacker]
      : profile.targetSide === 'enemy' || (!profile.targetSide && profile.effect === 'damage') ? opponents : allies;
    const eligible = candidates.filter(target => {
      if (profile.excludeSelf && target === attacker) return false;
      if (profile.effect === 'revive') return target.currentHp <= 0;
      if (target.currentHp <= 0) return false;
      if (profile.effect === 'heal') {
        const maxHp = Number(target.maxHp ?? target.stats?.hp ?? target.hp) || 1;
        return target.currentHp < (target.statusEffects?.radiated > 0 ? maxHp * 0.5 : maxHp);
      }
      if (profile.originalMelee && profile.effect === 'cleanse') return target.statusEffects?.[profile.cleanses] > 0;
      return true;
    });
    const distanceFrom = (source, target) => Math.hypot(target.x - source.x, target.y - source.y);
    let targets = eligible.filter(target => {
      if (profile.effect === 'revive' ? target.currentHp > 0 : target.currentHp <= 0) return false;
      const dx = target.x - attacker.x;
      const dy = target.y - attacker.y;
      if (profile.shape === 'cone') {
        return distanceFrom(attacker, target) <= profile.range
          && Math.abs(Math.atan2(dy, dx * facing)) <= (profile.coneAngle || 55) * Math.PI / 360;
      }
      if (profile.delivery === 'radial' || profile.delivery === 'area' || profile.delivery === 'support' || profile.effect !== 'damage'
        || (profile.delivery === 'melee' && profile.shape === 'area')) {
        const radius = profile.delivery === 'radial' || (profile.delivery === 'melee' && profile.shape === 'area')
          ? Math.min(profile.range, profile.areaRadius || profile.range) : profile.range;
        return Math.hypot(dx, dy) <= radius;
      }
      if (dx * facing < 0 || Math.abs(dx) > profile.range) return false;
      const hurtbox = getMeleeHurtbox(target);
      const centerY = attacker.y - 30;
      const halfHeight = profile.delivery === 'melee' ? 32 : profile.delivery === 'beam' ? 14 : 20;
      return centerY + halfHeight >= hurtbox.top && centerY - halfHeight <= hurtbox.bottom;
    });
    targets.sort((left, right) => profile.effect === 'heal'
      ? left.currentHp / left.maxHp - right.currentHp / right.maxHp
      : Math.abs(left.x - attacker.x) - Math.abs(right.x - attacker.x));
    if (profile.effect === 'damage' && profile.shape === 'area' && ['projectile', 'beam', 'area'].includes(profile.delivery)) {
      const impactTarget = targets[0];
      targets = impactTarget ? eligible.filter(target => distanceFrom(impactTarget, target) <= (profile.areaRadius || 135)
        && distanceFrom(attacker, target) <= profile.range) : [];
      if (impactTarget) targets.sort((left, right) => distanceFrom(impactTarget, left) - distanceFrom(impactTarget, right));
    }
    const targetLimit = profile.shape === 'single' ? 1 : Math.max(1, Number(profile.maxTargets) || candidates.length);
    return targets.slice(0, targetLimit);
  }

  // The director has already spent the windup and confirmed this contact.
  // Keep the selected super's damage, effects and remaining recovery while
  // preventing its normal clock from firing a second hit or changing targets.
  commitSignatureContact(actor, target) {
    const action = actor.action;
    if (!action?.superProfile || action.hitApplied || action.impactResolved) return false;
    action.elapsed = action.hitAt;
    action.hitApplied = true;
    const spatial = getSmashAbilityProfile(actor, 'special');
    const confirmed = getSmashAbilityTargets(actor, [target], spatial);
    return this.resolveMeleeSuperHit(actor, action, confirmed);
  }

  resolveMeleeSuperHit(attacker, action, confirmedTargets = null) {
    const profile = action.superProfile || action.abilityProfile;
    const gyroReleaseWave17=projectJadeGyrodiskOriginWave17(attacker,action,72);if(gyroReleaseWave17)attacker.sourceGyrodiskLastReleaseWave17=gyroReleaseWave17;
    const sourceSequence = getSourceHitSequenceWave16(profile), sequenceHit = action.sourceSequenceImpact;
    if (!profile || action.impactResolved || this.gameOver || attacker.currentHp <= 0 || attacker.action !== action) return 0;
    if (sourceSequence) {
      if (!sequenceHit || action.lastSequenceImpactIndex === sequenceHit.index) return 0;
      action.lastSequenceImpactIndex = sequenceHit.index;
      action.impactResolved = sequenceHit.final;
    } else action.impactResolved = true;
    const currentTargets = confirmedTargets ?? (isSourceControlProfileWave16(profile)
      ? this.getSourceControlTargetsWave16(attacker, profile, action.controlTargetId || '__no-accepted-target__')
      : isPhaselockProfile(profile)
      ? this.getMeleePhaselockTargets(attacker, profile, action.controlTargetId || '__no-accepted-target__')
      : this.getMeleeSuperTargets(attacker, profile, action.facing));
    const physicallyAccepted = profile.sourceHeroId === 'kirito_sao' && sourceSequence ? currentTargets.filter(target => {
      const approach = action.sourceBladeApproachWave16;
      const blade = projectSourceBladeContactWave16(attacker, profile, sequenceHit.time, 72), box = getMeleeHurtbox(target);
      const overlap = !!approach && !approach.cancelled && Math.hypot(target.x - approach.startX, target.y - approach.startY) <= 190
        && intersectsSourceBladeHurtboxWave16(blade, box);
      (action.sourceBladeContactsWave16 ||= []).push({ index: sequenceHit.index, blade, hurtbox: box,
        physicalOverlap: overlap, acceptedDamage: false });
      return overlap;
    }) : currentTargets;
    const jadeAccepted=isJadeStaffActionWave17(attacker,action)?physicallyAccepted.filter(target=>{const capsule=projectJadeStaffContactWave17(attacker,action,72),hurtbox=getMeleeHurtbox(target),overlap=intersectsJadeStaffHurtboxWave17(capsule,hurtbox);(action.sourceJadeStaffContactsWave17||=[]).push({capsule,hurtbox,targetId:target.battleId||target.runtimeId||target.id,physicalOverlap:overlap,acceptedDamage:false});return overlap;}):physicallyAccepted;
    const boundTargets = action.sourceCounterWave16 ? jadeAccepted.filter(target => (target.battleId || target.runtimeId || target.id) === action.counterTargetId) : jadeAccepted;
    const targets = sourceSequence ? sequenceTargetStillAcceptedWave16(action, boundTargets,
      target => target.battleId || target.runtimeId || target.id) : boundTargets;
    if (targets[0]) action.impactPoint = { x: targets[0].x, y: targets[0].y - 30 };
    const attack = Math.max(1, Number(attacker.stats?.atk ?? attacker.atk) || 1);
    const confirmNativeContact = profile.originalMelee || supportsConfirmedCharacterSuperContact(profile);
    targets.forEach(target => {
      const sourceJadeHpBeforeWave17=target.currentHp;
      if (isSourceControlProfileWave16(profile)) {
        if (beginSourceControlWave16(attacker, target, profile, { hostile: true, channelCompleted: true }))
          action.visualConfirmedContact = { confirmed: true, control: profile.controlKind, x: target.x, y: target.y,
            targetId: target.battleId || target.runtimeId || target.id };
      } else if (isPhaselockProfile(profile)) {
        if (applyPhaselockControl(target, profile, attacker, { lift: 44 })) {
          action.visualConfirmedContact = { confirmed: true, control: 'phaselock', x: target.x, y: target.y,
            targetId: target.battleId || target.runtimeId || target.id };
        }
      } else if (profile.effect === 'damage') {
        const comboScale = action.abilityProfile && /^light[123]$/.test(action.id) ? action.base / 9.5 : 1;
        const powerScale = action.abilityProfile ? Math.max(0.1, Number(action.powerScale) || 1) : 1;
        const contact = confirmNativeContact ? { hp: target.currentHp, x: target.x, y: target.y } : null;
        this.applyDamage(attacker, target, attack * profile.multiplier * comboScale * powerScale,
          sourceSequence && !sequenceHit.final ? 0 : action.knockback / 10, profile.statusEffect || null,
          action.guardDamage * (sourceSequence ? sequenceHit.fraction : 1), {
            delivery: profile.delivery,
            ...(sourceSequence ? { sequenceParent: action, sequenceFraction: sequenceHit.fraction, sequenceFinal: sequenceHit.final } : {})
          });
        const jadeContact=action.sourceJadeStaffContactsWave17?.findLast(entry=>entry.targetId===(target.battleId||target.runtimeId||target.id)&&entry.physicalOverlap);if(jadeContact){jadeContact.acceptedDamage=target.currentHp<sourceJadeHpBeforeWave17;jadeContact.damage=sourceJadeHpBeforeWave17-target.currentHp;}
        if (profile.sourceHeroId === 'kirito_sao') {
          const bladeContact = action.sourceBladeContactsWave16?.findLast(entry => entry.index === sequenceHit.index);
          if (bladeContact) { bladeContact.acceptedDamage = contact && target.currentHp < contact.hp; bladeContact.damage = contact ? contact.hp - target.currentHp : 0; }
        }
        if (contact && target.currentHp < contact.hp && !action.visualConfirmedContact) {
          action.visualConfirmedContact = { confirmed: true, x: contact.x, y: contact.y,
            ...(profile.delivery === 'radial' ? { origin: { x: attacker.x, y: attacker.y } } : {}) };
        }
      } else if(isMediGunProfileWave17(profile)){startMediGunBeamWave17(attacker,target,{allied:this.sourceSideWave16(attacker)===this.sourceSideWave16(target),range:220});
      } else if (profile.effect === 'heal') {
        const maxHp = Math.max(1, Number(target.maxHp ?? target.stats?.hp ?? target.hp) || 1);
        const cap = target.statusEffects?.radiated > 0 ? maxHp * 0.5 : maxHp;
        const requested = maxHp * Math.max(0, Math.min(1, profile.healRatio || profile.multiplier * 0.1));
        const restored = Math.max(0, Math.min(cap - target.currentHp, requested));
        target.currentHp += restored;
        this.particles.add(target.x, target.y - 42, 0, -1, profile.color, 12, 50, 'text', `+${Math.round(restored)}`);
      } else if (profile.effect === 'revive') {
        if (target.combatControl) target.combatControl = null;
        const maxHp = Math.max(1, Number(target.maxHp ?? target.stats?.hp ?? target.hp) || 1);
        target.currentHp = Math.max(1, Math.round(maxHp * Math.max(0.01, Math.min(1, profile.reviveRatio || 0.3))));
        target.action = null;
        target.queuedMeleeAction = null;
        target.stateTimer = 0;
        target.vx = 0;
        target.vy = 0;
        target.x = attacker.x - action.facing * 28;
        target.y = attacker.y;
        target.recoveryLock = 18;
        target.wasCountedDefeated = false;
        transitionMeleeState(target, 'idle', { force: true, restart: true });
      } else if (profile.effect === 'cleanse') {
        const statuses = Array.isArray(profile.cleanses) ? profile.cleanses
          : typeof profile.cleanses === 'string' ? [profile.cleanses] : Object.keys(target.statusEffects || {});
        statuses.forEach(status => {
          if (target.statusEffects && status in target.statusEffects) target.statusEffects[status] = 0;
        });
      } else if (profile.effect === 'guard' && hasSourceProtectionProfileWave16(profile)) {
        armSourceProtectionWave16(attacker, profile, target);
      } else if(isJadeInformationProfileWave17(profile)){revealPhotographicEvidenceWave17(attacker,target,profile,{hostile:this.sourceSideWave16(attacker)!==this.sourceSideWave16(target)});
      } else if (profile.effect === 'guard' || profile.effect === 'buff') {
        target.meleeSuperSupport = {
          source: combatBuffSource(attacker, profile),
          effect: profile.effect,
          color: profile.color,
          remaining: Math.max(0.2, Math.min(30, Number(profile.effectDuration ?? profile.sourceAbility?.dur ?? profile.sourceAbility?.duration) || 5)),
          guardReduce: Math.max(0, Math.min(1, Number.isFinite(Number(profile.guardReduce)) ? Number(profile.guardReduce) : 0.4)),
          buffMultiplier: Math.max(1, Math.min(5, Number(profile.buffMultiplier) || 1.2))
        };
        if (profile.effect === 'guard') target.guardMeter = target.guardMeterMax;
      }
      this.particles.add(target.x, target.y - 24, 0, -0.5, profile.color, profile.delivery === 'area' ? 18 : 8, 30, profile.effect === 'damage' ? 'spark' : 'portal');
    });
    return targets.length;
  }

  tryCpuMeleeSuper(actor) {
    const profile = resolveMeleeSuper(actor);
    if (!profile || !usesTimedPersonalSuper(actor, profile) || actor.specialCharge < profile.meterCost) return false;
    const targets = this.getMeleeSuperTargets(actor, profile);
    const usefulTargets = targets.filter(target => {
      if (profile.effect === 'heal') {
        const cap = target.maxHp * (target.statusEffects?.radiated > 0 ? 0.5 : 1);
        return target.currentHp < cap * 0.75;
      }
      if (profile.effect === 'cleanse') return Object.values(target.statusEffects || {}).some(value => value > 0);
      if (profile.effect === 'buff' || profile.effect === 'guard') return !target.meleeSuperSupport;
      return true;
    });
    return usefulTargets.length > 0 && this.triggerMeleeSuper(actor, profile);
  }

  triggerOpponentAbility(abilityType) {
    if (isCombatControlled(this.getActiveOpponent()) || this.getActiveOpponent()?.sourceControlWave16?.inputProxy) return false;
    if (this.disposed || this.paused || !this.isLocalP2 || this.gameOver || this.isMatchInputLocked()) return false;
    const opponent = this.getActiveOpponent();
    if (
      !opponent
      || opponent.currentHp <= 0
      || opponent.state === 'dead'
      || opponent.state === 'hit'
      || isMeleeHitLocked(opponent)
    ) return false;

    if (getPreferredSmashAbilityProfile(opponent, abilityType)) {
      return this.triggerProfiledAbility(opponent, abilityType, this.heroes.filter(hero => hero.currentHp > 0));
    }
    if (['simple', 'secondary', 'defense'].includes(abilityType) && resolveCombatAbility(opponent, abilityType)?.provenance.identityAuthored) {
      return this.triggerAuthoredMeleeAbility(opponent, abilityType);
    }

    const attack = opponent.stats?.atk || opponent.atk || 1;
    const targets = this.heroes.filter(hero => hero.currentHp > 0);
    if (!targets.length) return false;
    if (abilityType === 'special' && hasSelectedCombatSource(opponent)) return this.triggerMeleeSuper(opponent);

    if (abilityType === 'simple') {
      opponent.state = 'attack';
      opponent.stateTimer = 15;
      this.playSfx(['gun', 'laser'].includes(opponent.weaponType) ? 'shoot' : 'slash');
      const reachX = opponent.x + opponent.facing * 70;
      targets.forEach(target => {
        const inFront = opponent.facing === 1
          ? target.x > opponent.x && target.x < reachX
          : target.x < opponent.x && target.x > reachX;
        if (Math.abs(target.y - opponent.y) < 30 && inFront) {
          this.applyDamage(opponent, target, attack, 10);
        }
      });
      opponent.specialCharge = Math.min(100, opponent.specialCharge + 10);
      return true;
    }

    if (abilityType === 'secondary') {
      if (opponent.cooldown > 0) return false;
      opponent.state = 'attack';
      opponent.stateTimer = 20;
      opponent.cooldown = 240;
      this.playSfx('shoot');
      this.particles.add(
        opponent.x + opponent.facing * 15,
        opponent.y - 4,
        opponent.facing * 8,
        0,
        opponent.secondaryColor,
        6,
        60,
        'laser_line'
      );
      const target = targets
        .filter(candidate => (
          Math.abs(candidate.y - opponent.y) < 35
          && (opponent.facing === 1 ? candidate.x > opponent.x : candidate.x < opponent.x)
          && Math.abs(candidate.x - opponent.x) < 300
        ))
        .sort((left, right) => Math.abs(left.x - opponent.x) - Math.abs(right.x - opponent.x))[0];
      if (target) this.applyDamage(opponent, target, attack * 1.35, 20);
      opponent.specialCharge = Math.min(100, opponent.specialCharge + 15);
      return true;
    }

    if (abilityType === 'defense') {
      opponent.state = 'defense';
      opponent.stateTimer = opponent.defense.dur * 60;
      opponent.vx = 0;
      this.playSfx('shield');
      this.particles.add(
        opponent.x,
        opponent.y - 6,
        0,
        0,
        opponent.secondaryColor,
        4,
        15,
        'spark'
      );
      return true;
    }

    if (abilityType === 'special') {
      if (usesTimedPersonalSuper(opponent)) return this.triggerMeleeSuper(opponent);
      if (!opponent.special || opponent.specialCharge < 100) return false;
      if (opponent.nexusNamedSpecial && (isMeleeMovementLocked(opponent)
        || ['attack', 'defense'].includes(opponent.state))) return false;
      opponent.specialCharge = 0;
      opponent.state = 'attack';
      opponent.stateTimer = 40;
      this.playSfx('special');
      this.particles.add(this.width / 2, this.height / 2, 0, 0, opponent.primaryColor, 300, 30, 'glitch');
      this.particles.add(opponent.x - 30, opponent.y - 50, 0, -0.5, '#f1c40f', 16, 80, 'text',
        `!!! ${String(opponent.versusSpecialName).toUpperCase()} !!!`);
      targets.forEach(target => this.applyDamage(opponent, target, attack * 2.5, 45));
      return true;
    }

    return false;
  }

  getEnemyBehavior(template = {}, isBoss = false) {
    const name = `${template.name || ''} ${template.universe || this.stage.universe || ''}`.toLowerCase();
    const base = {
      role: isBoss ? 'boss' : 'bruiser',
      speed: isBoss ? 1.45 : 2,
      attackRange: isBoss ? 84 : 64,
      verticalAggro: isBoss ? 120 : 86,
      cooldown: isBoss ? 105 : 78 + Math.random() * 34,
      jumpBias: 1
    };
    if (/xenomorph|alien|predalien|skibidi|zombie|licker|nurse|hound|dog|beast|raptor/i.test(name)) {
      return { ...base, role: 'pursuer', speed: base.speed + 0.35, attackRange: base.attackRange - 6, cooldown: base.cooldown - 10, jumpBias: 1.18 };
    }
    if (/agent|sniper|turret|sentinel|covenant|grunt|smith|laser|gun|martian/i.test(name)) {
      return { ...base, role: 'ranged', speed: base.speed - 0.25, attackRange: base.attackRange + 46, verticalAggro: base.verticalAggro + 22, cooldown: base.cooldown + 8, jumpBias: 0.85 };
    }
    if (/boss|queen|nemesis|tyrant|god|kaiju|titan|scarab|tripod|colossus|behemoth|demon/i.test(name)) {
      return { ...base, role: 'anchor', speed: base.speed - 0.15, attackRange: base.attackRange + 18, verticalAggro: base.verticalAggro + 18, cooldown: base.cooldown + 14, jumpBias: 0.72 };
    }
    return base;
  }

  spawnEnemy() {
    if (this.gameOver) return;
    const waveType = this.wave;

    let template;
    let isBoss = false;

    if (waveType >= this.maxWaves) {
      isBoss = true;
      const chapterBoss = this.realmMission && [this.enemiesData.worldBoss, ...(this.enemiesData.bosses || [])]
        .find(b => b && ((this.stage.bossId && this.stage.bossId === b.id) || this.stage.bossName === b.name));
      template = chapterBoss || this.enemiesData.worldBoss || this.enemiesData.bosses[0];
    } else if (waveType === 1) {
      template = this.enemiesData.monsters[0];
    } else if (waveType === 2) {
      template = this.enemiesData.monsters[1] || this.enemiesData.monsters[0];
    } else if (waveType === 3) {
      template = this.enemiesData.monsters[2] || this.enemiesData.monsters[0];
    } else {
      isBoss = true;
      template = this.enemiesData.worldBoss || this.enemiesData.bosses[0];
    }

    if (!template) return false;
    const spawnList = this.arena.spawns.enemies || [];
    const activePortals = this.objectiveNodes.filter(node => node.type === 'portal' && !node.sealed);
    const spawn = isBoss
      ? this.arena.spawns.boss
      : activePortals.length
        ? activePortals[(this.wave + this.enemies.length) % activePortals.length]
        : spawnList[(this.wave + this.enemies.length) % Math.max(1, spawnList.length)];
    const spawnX = spawn?.x || (this.width - 70 - Math.random() * 50);
    const spawnY = spawn?.y || 100;

    const behavior = this.getEnemyBehavior(template, isBoss);

    this.enemies.push(initializeMeleeActorRuntime({
      ...template,
      x: spawnX,
      y: spawnY,
      vx: 0, vy: 0,
      state: this.isPreMatchLocked() ? 'intro' : 'idle',
      stateTimer: 0,
      maxHp: template.hp || 90,
      currentHp: template.hp || 90,
      isBoss: isBoss,
      airJumps: isBoss ? 0 : 1,
      jumpHeld: false,
      recoveryLock: 0,
      stuckTimer: 0,
      lastX: spawnX,
      behavior,
      facing: -1,
      cooldown: behavior.cooldown,
      statusEffects: { infected: 0, glitched: 0, radiated: 0 }
    }));
    attachNihilanthBoss(this.nihilanthEncounter, this.enemies.at(-1), this.width, this.height);
    attachAliensRescueQueen(this.aliensRescueEncounter, this.enemies.at(-1));

    this.playSfx('portal');
    this.particles.add(spawnX, spawnY - 10, 0, 0, '#9b59b6', 15, 45, 'portal');
    return true;
  }

  triggerAbility(hero, abilityType) {
    if (this.disposed || this.paused || this.gameOver) return false;
    if (isCombatControlled(hero) || isSourceImmobilizedWave16(hero) || hero?.sourceControlWave16?.inputProxy || hero?.sourcePossessionBodyWave16) return false;
    if (hero.currentHp <= 0 || hero.state === 'dead' || isMeleeHitLocked(hero) || this.gameOver || this.isMatchInputLocked()) return;
    if (getPreferredSmashAbilityProfile(hero, abilityType)) {
      return this.triggerProfiledAbility(hero, abilityType, this.getEncounterTargets());
    }
    if (['simple', 'secondary', 'defense'].includes(abilityType) && resolveCombatAbility(hero, abilityType)?.provenance.identityAuthored) {
      return this.triggerAuthoredMeleeAbility(hero, abilityType);
    }
    if (abilityType === 'special' && hasSelectedCombatSource(hero)) return this.triggerMeleeSuper(hero);

    if (abilityType === 'simple') {
      hero.state = 'attack';
      hero.stateTimer = 15;
      this.playSfx(hero.weaponType === 'gun' || hero.weaponType === 'chainsaw' ? 'shoot' : 'slash');
      
      const range = 70;
      const reachX = hero.x + hero.facing * range;
      
      this.getEncounterTargets().forEach(e => {
        if (e.currentHp > 0 && Math.abs(e.y - hero.y) < 30 && ((hero.facing === 1 && e.x > hero.x && e.x < reachX) || (hero.facing === -1 && e.x < hero.x && e.x > reachX))) {
          this.applyDamage(hero, e, hero.stats.atk * hero.simple.dmg, 10, null);
        }
      });
      hero.specialCharge = Math.min(100, hero.specialCharge + 10);

    } else if (abilityType === 'secondary') {
      if (hero.cooldown > 0) return;
      hero.state = 'attack';
      hero.stateTimer = 20;
      hero.cooldown = hero.secondary.cd * 60;
      this.playSfx('shoot');

      const projX = hero.x + hero.facing * 15;
      const projY = hero.y - 4;
      const projVx = hero.facing * 8;
      
      this.particles.add(projX, projY, projVx, 0, hero.secondaryColor || '#fff', 6, 60, 'laser_line');

      let hitSomething = false;
      this.getEncounterTargets().forEach(e => {
        if (e.currentHp > 0 && Math.abs(e.y - hero.y) < 35 && ((hero.facing === 1 && e.x > hero.x) || (hero.facing === -1 && e.x < hero.x))) {
          const dist = Math.abs(e.x - hero.x);
          if (dist < 300 && !hitSomething) {
            this.applyDamage(hero, e, hero.stats.atk * hero.secondary.dmg, 20);
            hitSomething = true;
          }
        }
      });
      hero.specialCharge = Math.min(100, hero.specialCharge + 15);

    } else if (abilityType === 'defense') {
      hero.state = 'defense';
      hero.stateTimer = hero.defense.dur * 60;
      this.playSfx('shield');
      this.particles.add(hero.x, hero.y - 6, 0, 0, hero.secondaryColor || '#00ffff', 4, 15, 'spark');

    } else if (abilityType === 'special') {
      if (usesTimedPersonalSuper(hero)) return this.triggerMeleeSuper(hero);
      if (!hero.special || hero.specialCharge < 100) return false;
      hero.specialCharge = 0;
      hero.state = 'attack';
      hero.stateTimer = 40;
      this.playSfx('special');
      this.particles.add(this.width / 2, this.height / 2, 0, 0, hero.primaryColor, 300, 30, 'glitch');
      this.particles.add(hero.x - 30, hero.y - 50, 0, -0.5, '#f1c40f', 16, 80, 'text',
        `!!! ${String(hero.special.name).toUpperCase()} !!!`);
      for (const target of this.getEncounterTargets()) {
        if (target.currentHp > 0) this.applyDamage(hero, target, hero.stats.atk * hero.special.dmg, 45, hero.id === 'neo' ? 'glitched' : null);
      }
      return true;
    }
  }

  triggerAuthoredMeleeAbility(actor, slot) {
    if (isCombatControlled(actor) || isSourceImmobilizedWave16(actor) || actor?.sourceControlWave16?.inputProxy || actor?.sourcePossessionBodyWave16) return false;
    const profile = resolveCombatAbility(actor, slot);
    const controlTarget = isPhaselockProfile(profile) ? this.getMeleePhaselockTargets(actor, profile)[0] : null;
    if (isPhaselockProfile(profile) && !controlTarget) return false;
    if (!profile?.provenance.identityAuthored || actor.action || actor.meleeRecoveryTimer > 0 || actor.shieldBreakTimer > 0) return false;
    if (slot === 'secondary' && actor.cooldown > 0) return false;
    if (slot === 'defense') {
      if (actor.guarding || actor.ledge || actor.charging) return false;
      actor.state = 'defense';
      actor.stateTimer = Math.max(1, Math.round((Number(profile.sourceAbility.dur) || profile.effectDuration) * 60));
      actor.vx = 0;
      this.playSfx('shield');
      return true;
    }
    const started = slot === 'simple' ? beginMeleeLightCombo(actor) : beginMeleeAction(actor, 'special');
    if (started) {
      if (controlTarget) actor.action.controlTargetId = controlTarget.battleId || controlTarget.runtimeId || controlTarget.id;
      if (slot === 'secondary') actor.cooldown = Math.round((Number(profile.sourceAbility.cd) || 4) * 60);
      this.playSfx(profile.effect !== 'damage' ? 'shield' : profile.delivery === 'melee' ? 'slash' : 'shoot');
    }
    return started;
  }

  triggerProfiledAbility(actor, abilityType, candidates) {
    const profile = getPreferredSmashAbilityProfile(actor, abilityType);
    const action = actor[abilityType];
    if (!profile || !['simple', 'secondary', 'special'].includes(abilityType)) return false;
    if (abilityType === 'secondary' && actor.cooldown > 0) return false;
    if (abilityType === 'special' && actor.specialCharge < 100) return false;

    const ammunition = getBlackPearlSourceAmmunition(actor, abilityType);
    const targets = getSmashAbilityTargets(actor, candidates, profile);
    if (ammunition) {
      const isBattleActor = this.heroes.includes(actor)
        || (this.isLocalP2 && this.enemies.includes(actor));
      if (!isBattleActor || actor.currentHp <= 0 || actor.state === 'dead'
        || isMeleeMovementLocked(actor)
        || this.gameOver || this.paused || this.isMatchInputLocked()
        || !(actor.sourceAmmoRemaining > 0) || !targets.length) return false;
      actor.sourceAmmoRemaining -= 1;
    }

    actor.state = 'attack';
    actor.stateTimer = abilityType === 'special' ? 40 : abilityType === 'secondary' ? 20 : 15;
    if (abilityType === 'secondary') actor.cooldown = (Number(action.cd) || 4) * 60;
    if (abilityType === 'special') actor.specialCharge = 0;
    else actor.specialCharge = Math.min(100, actor.specialCharge + (abilityType === 'secondary' ? 15 : 10));

    const effect = resolveCanonHeroAttackEffect(actor, action);
    this.playSfx(effect?.sfx || (profile.delivery === 'melee' ? 'slash' : 'shoot'));
    if (!targets.length && !emitAliensHiveAttackEffect(this.particles, actor, null, action)) {
      emitCanonHeroAttackEffect(this.particles, actor, null, action);
    }
    if (abilityType === 'special') {
      this.particles.add(actor.x - 30, actor.y - 50, 0, -0.5, '#f1c40f', 16, 80, 'text', `!!! ${String(action.name || abilityType).toUpperCase()} !!!`);
    }
    const attack = Math.max(1, Number(actor.stats?.atk ?? actor.atk) || 1);
    const multiplier = Number.isFinite(Number(action.dmg)) ? Number(action.dmg) : 1;
    const knockback = profile.knockback ?? (abilityType === 'special' ? 45 : abilityType === 'secondary' ? 20 : 10);
    targets.forEach(target => {
      if (!effect?.confirmedImpact && !emitAliensHiveAttackEffect(this.particles, actor, target, action)) {
        emitCanonHeroAttackEffect(this.particles, actor, target, action);
      }
      const sourceId = actor.sourceId || actor.id;
      const status = sourceId === 'neo' && abilityType === 'special' ? 'glitched'
        : sourceId === 'leon' && abilityType === 'simple' ? 'infected' : null;
      const dealt = this.applyDamage(actor, target, attack * multiplier, knockback, status);
      if (effect?.confirmedImpact && dealt > 0) emitCanonHeroAttackEffect(this.particles, actor, target, action);
    });
    return true;
  }

  triggerCombatEvent(effect, carrier = null) {
    if (this.disposed || this.paused || this.gameOver || typeof effect !== 'string' || !effect.trim() || this.isMatchInputLocked()) return false;
    const handled = activateResonanceEvent(this, 'Smash', effect, carrier);
    if (handled !== null) {
      if (handled) this.itemTriggers++;
      return handled;
    }
    switch (effect) {
      case 'hammer_strike':
      case 'redeemer_blast':
      case 'fatman_nuke':
      case 'spell_avada':
      case 'orbital_laser':
      case 'digivolve_warp': {
        const dmg = effect === 'redeemer_blast' ? 350 : effect === 'digivolve_warp' ? 280 : (effect === 'fatman_nuke' || effect === 'orbital_laser') ? 250 : effect === 'spell_avada' ? 200 : 160;
        this.enemies.forEach(e => {
          if (e.currentHp > 0) {
            let status = null;
            if (effect === 'orbital_laser') status = 'glitched';
            this.applyDamage({ x: e.x - 40, y: e.y, stats: { atk: 1 }, simple: { dmg: 1 }, primaryColor: '#f1c40f' }, e, dmg, 25, status);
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
            e.vx = 22;
            e.vy = -5;
            this.applyDamage({ x: 0, y: e.y, stats: { atk: 1 }, simple: { dmg: 1 }, primaryColor: '#3498db' }, e, dmg, 20);
            applyMeleeHitStun(e, 180);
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
            if (gained > 0) this.particles.add(h.x, h.y - 20, 0, -1, '#2ecc71', 12, 45, 'text', `+${gained}`);
          }
        });
        if (effect === 'meeseeks_swarm' || effect === 'vampire_fury') {
          const enemyDmg = effect === 'vampire_fury' ? 200 : 150;
          this.enemies.forEach(e => {
            if (e.currentHp > 0) {
              this.applyDamage({ x: e.x - 40, y: e.y, stats: { atk: 1 }, simple: { dmg: 1 }, primaryColor: '#2ecc71' }, e, enemyDmg, 15);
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
            e.vx = 0;
            applyMeleeHitStun(e, duration);
            this.particles.add(e.x, e.y - 15, 0, 0, '#00ff00', 8, 15, 'spark');
            if (effect === 'marker_insanity') {
              this.applyDamage({ x: e.x - 40, y: e.y, stats: { atk: 1 }, simple: { dmg: 1 }, primaryColor: '#8e44ad' }, e, 120, 0);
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
            this.particles.add(h.x, h.y - 10, 0, 0, '#ffeb3b', 8, 15, 'spark');
          }
        });
        break;
      }
      case 'quad_damage':
      case 'magia_erebea': {
        this.heroes.forEach(hero => {
          if (grantCombatEventBuff(hero, effect)) this.particles.add(hero.x, hero.y - 10, 0, 0, '#ffeb3b', 8, 15, 'spark');
        });
        break;
      }
      case 'circus_glitch':
      case 'parody_rule_shift': {
        this.enemies.forEach(e => {
          if (e.currentHp > 0 && e.statusEffects) {
            e.statusEffects.glitched = 360;
            this.applyDamage({ x: e.x - 30, y: e.y, stats: { atk: 1 }, simple: { dmg: 1 }, primaryColor: '#00ff00' }, e, 100, 0);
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
          const dmg = effect === 'trap_snap' ? 250 : 50;
          this.applyDamage({ x: strongest.x - 30, y: strongest.y, stats: { atk: 1 }, simple: { dmg: 1 }, primaryColor: '#00ff00' }, strongest, dmg, 0);
          applyMeleeHitStun(strongest, 300);
        }
        break;
      }
      default:
        return false;
    }
    this.itemTriggers++;
    this.playSfx('special');
    this.particles.add(this.width/2, this.height/2, 0, 0, '#ffffff', 300, 35, 'glitch');
    return true;
  }


  applyDamage(attacker, defender, baseDmg, knockbackForce = 10, statusEffect = null, guardDamage = 8, sourceOptions = {}) {
    if (defender?.combatEventBuffs?.iris_invuln > 0) return 0;
    if (this.disposed || this.paused || this.gameOver || !attacker || !defender || !Number.isFinite(defender.currentHp) || defender.currentHp <= 0 || !Number.isFinite(baseDmg) || baseDmg <= 0) return 0;
    if(isSourceKittenWave17(attacker))return 0;
    if(isMelodyWave17(attacker)&&!sourceOptions.sourceGoldenLuteContactWave17)return 0;
    if(hasStockUberProtectionWave17(defender,[...this.heroes,...this.enemies],(a,b)=>this.heroes.includes(a)===this.heroes.includes(b)))return 0;
    if ([...this.heroes, ...this.enemies].includes(attacker)
      && (sourceOptions.sourceAttackSideWave16 || this.sourceSideWave16(attacker)) === this.sourceSideWave16(defender)) return 0;
    if (defender.sourceProtectionWave16?.kind === 'mugman-super-art-ii' && interceptSourceProtectionHitWave16(defender, attacker, baseDmg, {
      delivery: sourceOptions.delivery || 'melee', attackKind: sourceOptions.attackKind || '',
      onCounter: counter => this.beginMeleeSourceCounterWave16(defender, attacker, counter)
    })) return 0;
    if (attacker.meleeSuperSupport?.effect === 'buff') baseDmg *= attacker.meleeSuperSupport.buffMultiplier;
    if (defender.meleeSuperSupport?.effect === 'guard') baseDmg *= 1 - defender.meleeSuperSupport.guardReduce;
    baseDmg *= getCombatEventDamageMultiplier(attacker);
    // Crystals resolve inside the encounter gate before ordinary armor/guard.
    // Keep each source sequence's total budget when it hits that special target.
    if (sourceOptions.sequenceParent && this.nihilanthEncounter?.crystals.includes(defender)) {
      baseDmg = allocateSourceSequenceDamageWave16(sourceOptions.sequenceParent, defender.battleId || defender.runtimeId || defender.id,
        baseDmg, baseDmg * sourceOptions.sequenceFraction);
    }
    const encounterDamage = resolveNihilanthDamage(this.nihilanthEncounter, defender, baseDmg);
    if (encounterDamage?.kind === 'blocked') return 0;
    if (encounterDamage?.kind === 'crystal') {
      this.damageDealt += encounterDamage.damage;
      this.playSfx(encounterDamage.target.currentHp <= 0 ? 'defeat' : 'hit');
      this.particles.add(defender.x, defender.y - 20, 0, -1, '#d8bcff', 12, 40,
        'text', `${encounterDamage.damage}`);
      if (encounterDamage.target.currentHp <= 0) this.objectivePulse = 'CRISTAL DE SOIN DETRUIT';
      return encounterDamage.damage;
    }
    if (encounterDamage?.defender) defender = encounterDamage.defender;
    const guardResult = absorbMeleeGuardHit(defender, {
      damage: baseDmg,
      guardDamage
    });
    if (guardResult.guarded) {
      baseDmg *= guardResult.damageScale;
      knockbackForce *= guardResult.knockbackScale;
      this.playSfx('shield');
      this.particles.add(
        defender.x,
        defender.y - 18,
        0,
        -0.6,
        guardResult.perfect ? '#ffffff' : (defender.secondaryColor || '#00ffff'),
        guardResult.perfect ? 10 : 5,
        24,
        'spark'
      );
      if (guardResult.perfect) {
        this.particles.add(defender.x, defender.y - 38, 0, -1, '#7ffcff', 9, 32, 'text', 'PERFECT');
        return 0;
      }
    }
    if (defender.state === 'defense') {
      const defense = resolveCombatAbility(defender, 'defense');
      baseDmg *= 1 - (defense?.provenance.identityAuthored ? defense.guardReduce : defender.defense.reduce);
    }
    const variance = (Math.random() * 0.2) + 0.9;
    const defenseFactor = Math.max(0.72, 1 - getEffectiveCombatDefense(defender, attacker) * 0.01);
    const potentialDmg = Math.round(baseDmg * variance * defenseFactor);
    const splitDmg = sourceOptions.sequenceParent
      ? allocateSourceSequenceDamageWave16(sourceOptions.sequenceParent, defender.battleId || defender.runtimeId || defender.id,
        potentialDmg, potentialDmg * sourceOptions.sequenceFraction) : potentialDmg;
    const afterItemPreview = previewBattleItemDamage(defender, splitDmg);
    if (defender.sourceProtectionWave16?.kind !== 'mugman-super-art-ii'
      && interceptSourceProtectionHitWave16(defender, attacker, afterItemPreview, {
        delivery: sourceOptions.delivery || 'melee', attackKind: sourceOptions.attackKind || '',
        onCounter: counter => this.beginMeleeSourceCounterWave16(defender, attacker, counter)
      })) return 0;
    let finalDmg = absorbBattleItemDamage(defender, splitDmg);
    if (encounterDamage) {
      finalDmg = Math.min(finalDmg, Math.max(0, defender.currentHp - (encounterDamage.allowLethal ? 0 : 1)));
    }
    if (this.aliensRescueEncounter?.queen === defender) {
      finalDmg = Math.min(finalDmg, Math.max(0, defender.currentHp - 1));
    }
    // Never award score for damage beyond the target's remaining life.
    finalDmg = Math.min(finalDmg, defender.currentHp);
    if (this.heroes.includes(attacker) && this.enemies.includes(defender)) {
      this.damageDealt += finalDmg;
    } else if (this.enemies.includes(attacker) && this.heroes.includes(defender)) {
      this.damageTaken += finalDmg;
    }
    
    defender.currentHp = Math.max(0, defender.currentHp - finalDmg);
    if (finalDmg > 0) noteSourceDamageWave16(defender);
    
    const dir = attacker.x < defender.x ? 1 : -1;
    const bossWeight = defender.isBoss ? 0.55 : 1;
    const terrainWeight = this.arena.tags?.includes('wide') ? 1.12 : this.arena.tags?.includes('pit') ? 0.88 : 1;
    const knockback = knockbackForce * bossWeight * terrainWeight;
    defender.vx = dir * knockback;
    defender.vy = sourceOptions.sequenceParent && !sourceOptions.sequenceFinal ? 0
      : Math.min(defender.vy, -2.5 - Math.min(5, knockbackForce * 0.08));
    defender.recoveryLock = defender.isBoss ? 28 : 18;
    
    if (defender.state !== 'defense' && !guardResult.guarded) {
      applyMeleeHitStun(defender, Math.max(12, Math.min(34, Math.round(10 + knockbackForce * 0.55))));
    }

    if (statusEffect && defender.currentHp > 0 && defender.statusEffects) {
      defender.statusEffects[statusEffect] = 300;
      const label = statusEffect === 'infected' ? 'INFECTED' : statusEffect === 'glitched' ? 'GLITCHED' : 'RADIATED';
      const color = statusEffect === 'infected' ? '#2ecc71' : statusEffect === 'glitched' ? '#00ff00' : '#e67e22';
      this.particles.add(defender.x, defender.y - 35, 0, -1, color, 12, 60, 'text', label);
    }

    this.particles.add(defender.x, defender.y - 20, (Math.random()-0.5)*2, -2, defender.isBoss ? '#f1c40f' : '#e74c3c', 14, 45, 'text', `${finalDmg}`);
    for (let i = 0; i < 5; i++) {
      this.particles.add(defender.x, defender.y - 10, (Math.random()-0.5)*6, (Math.random()-0.5)*6, '#ff9900', 4, 30, 'spark');
    }

    if (defender.currentHp <= 0) {
      clearSourceMechanicsWave17([defender], 'knockout');
      if (defender.combatControl) defender.combatControl = null;
      transitionMeleeState(defender, 'dead', { force: true, restart: true });
      defender.stateTimer = 60;
      if (this.enemies.includes(defender) && !defender.wasCountedDefeated) {
        defender.wasCountedDefeated = true;
        this.defeatedEnemies++;
      }
      this.playSfx('defeat');
    } else {
      this.playSfx('hit');
    }
    if (encounterDamage) getNihilanthTargets(this.nihilanthEncounter);
    return finalDmg;
  }

  // External battle items and custom super attacks must use the same head
  // requirement as ordinary attacks. Other encounters retain their own path.
  applyEncounterDamage(target, amount, context = {}) {
    if (this.aliensRescueEncounter?.queen === target) {
      if (this.disposed || this.gameOver || this.paused || this.isMatchInputLocked() || target.currentHp <= 0) return true;
      if (context.directDamage === true) {
        const requested = Number(amount);
        if (!Number.isFinite(requested) || requested <= 0) return true;
        const shielded = context.absorbBattleItemShield === true
          ? absorbBattleItemDamage(target, requested) : requested;
        const dealt = Math.min(shielded, Math.max(0, target.currentHp - 1));
        target.currentHp -= dealt;
        this.damageDealt += dealt;
        if (!context.silent && dealt > 0) {
          this.playSfx('hit');
          this.particles.add(target.x, target.y - 20, 0, -1, '#e6a551', 12, 40, 'text', `${dealt}`);
        }
      } else {
        const attacker = context.attacker || this.getActiveHero() || { x: target.x - 1 };
        this.applyDamage(attacker, target, amount, 0);
      }
      return true;
    }
    const encounter = this.nihilanthEncounter;
    if (!encounter?.boss || (target !== encounter.boss && target !== encounter.brain
      && !encounter.crystals.includes(target))) return false;
    if (encounter.boss.currentHp <= 0 || this.disposed || this.gameOver || this.paused || this.isMatchInputLocked()) return true;
    if (target === encounter.brain && !encounter.headOpen) return true;
    if (target.currentHp <= 0) return true;
    if (context.directDamage === true) {
      const requested = Number(amount);
      if (!Number.isFinite(requested) || requested <= 0) return true;
      const defender = target === encounter.brain ? encounter.boss : target;
      const floor = context.nonlethal || target === encounter.boss ? 1 : 0;
      // Immunity/head gating precedes absorption. External effects already
      // provide fixed HP loss, so do not apply combat variance, armor or buffs.
      const shielded = context.absorbBattleItemShield === true
        ? absorbBattleItemDamage(defender, requested) : requested;
      const fixedDamage = Math.min(shielded, Math.max(0, defender.currentHp - floor));
      const hit = resolveNihilanthDamage(encounter, target, fixedDamage);
      if (hit?.kind === 'blocked') return true;
      if (hit?.kind !== 'crystal') defender.currentHp -= fixedDamage;
      const dealt = hit?.kind === 'crystal' ? hit.damage : fixedDamage;
      this.damageDealt += dealt;
      if (defender.currentHp <= 0 && hit?.kind !== 'crystal') {
        clearSourceMechanicsWave17([defender], 'knockout');
        transitionMeleeState(defender, 'dead', { force: true, restart: true });
        defender.stateTimer = 60;
        if (!defender.wasCountedDefeated) {
          defender.wasCountedDefeated = true;
          this.defeatedEnemies++;
        }
      }
      if (!context.silent && dealt > 0) {
        this.playSfx(defender.currentHp <= 0 ? 'defeat' : 'hit');
        this.particles.add(target.x, target.y - 20, 0, -1,
          hit?.kind === 'crystal' ? '#d8bcff' : '#e6a551', 12, 40, 'text', `${dealt}`);
      }
      if (hit?.kind === 'crystal' && defender.currentHp <= 0) this.objectivePulse = 'CRISTAL DE SOIN DETRUIT';
      getNihilanthTargets(encounter);
      return true;
    }
    const attacker = context.attacker || this.getActiveHero() || { x: target.x - 1 };
    this.applyDamage(attacker, target, amount, 0);
    return true;
  }

  getEncounterTargets() {
    return [...this.enemies, ...getNihilanthTargets(this.nihilanthEncounter)];
  }

  getAliensRescueEncounterState() {
    const hero = this.getActiveHero();
    const summary = getAliensRescueEncounterSummary(this.aliensRescueEncounter, this.heroes, hero);
    if (summary && !this.canUseAliensRescueInteraction(hero)) {
      summary.commands.rescueNewt = false;
      summary.commands.evacuate = false;
    }
    return summary;
  }

  canUseAliensRescueInteraction(hero) {
    return Boolean(this.aliensRescueEncounter && this.heroes.includes(hero) && hero.currentHp > 0
      && !this.gameOver && !this.paused && !this.isMatchInputLocked()
      && !isMeleeHitLocked(hero) && !isMeleeMovementLocked(hero)
      && !['attack', 'defense', 'dead', 'intro'].includes(hero.state));
  }

  triggerAliensRescueAction(command, heroOrId = this.getActiveHero()) {
    const runtime = this.aliensRescueEncounter;
    const hero = typeof heroOrId === 'string'
      ? this.heroes.find(candidate => aliensRescueHeroId(candidate) === heroOrId)
      : heroOrId;
    if (!runtime || !this.canUseAliensRescueInteraction(hero)) return false;
    if (command === 'rescue-newt' && runtime.phase === 'rescue'
      && isAtAliensRescuePoint(hero, runtime.rescuePoint)) {
      runtime.rescued = true;
      runtime.carrierId = aliensRescueHeroId(hero);
      runtime.phase = 'escape';
      this.objectiveProgress = 1;
      this.objectivePulse = 'NEWT LIBEREE : REJOIGNEZ LA SORTIE';
      this.playSfx('confirm');
      return true;
    }
    if (command === 'evacuate' && runtime.phase === 'escape'
      && aliensRescueHeroId(hero) === runtime.carrierId
      && isAtAliensRescuePoint(hero, runtime.exitPoint)) {
      runtime.complete = true;
      runtime.phase = 'complete';
      this.objectiveProgress = 2;
      this.objectivePulse = 'NEWT SAUVEE : EVACUATION REUSSIE';
      this.updateObjectiveBattleState();
      return true;
    }
    return false;
  }

  updateAliensRescueAutoBattle(hero, keysPressed) {
    const runtime = this.aliensRescueEncounter;
    if (!runtime || !this.autoBattle || !hero || hero.currentHp <= 0) return keysPressed;
    const point = runtime.phase === 'escape' ? runtime.exitPoint
      : runtime.phase === 'rescue' ? runtime.rescuePoint : this.getNearestEnemy(hero);
    if (!point) return keysPressed;
    const command = runtime.phase === 'escape' ? 'evacuate' : 'rescue-newt';
    if (runtime.queen && this.triggerAliensRescueAction(command, hero)) return {};
    const deltaX = point.x - hero.x;
    const deltaY = point.y - hero.y;
    // The authored rescue route shares the continuous main platform. Combat
    // waves can still need jumps to reach their existing upper-platform spawn.
    const movement = { left: deltaX < -18, right: deltaX > 18,
      jump: runtime.phase === 'search' && deltaY < -30 && Boolean(this.isOnGround(hero)) };
    if (runtime.phase === 'search' && Math.abs(deltaX) < 115 && Math.abs(deltaY) < 38) {
      hero.facing = deltaX >= 0 ? 1 : -1;
      this.triggerAbility(hero, 'simple');
    }
    return movement;
  }

  ensureLocalVersusLeaders() {
    const activeHero = this.getActiveHero();
    if (!activeHero || activeHero.currentHp <= 0) {
      const nextHero = this.heroes.find(hero => hero.currentHp > 0);
      this.heroes.forEach(hero => { hero.isLeader = false; });
      if (nextHero) {
        nextHero.isLeader = true;
        this.activeHeroId = nextHero.id;
      }
    }

    const activeOpponent = this.getActiveOpponent();
    if (!activeOpponent || activeOpponent.currentHp <= 0) {
      const nextOpponent = this.enemies.find(enemy => enemy.currentHp > 0);
      this.enemies.forEach(enemy => { enemy.isLeader = false; });
      if (nextOpponent) {
        nextOpponent.isLeader = true;
        this.activeOpponentId = nextOpponent.id;
      }
    }
    return true;
  }

  followVerticalRoute(actor, target, support) {
    if (!support) return false;
    if (this.realmFlow?.routeBot?.(this, actor, target, support)) return true;
    const dy = target.y - actor.y;
    if (dy > 48 && Math.abs(target.x - actor.x) < 130 && this.platforms.some(p =>
      p.y > actor.y + 8 && actor.x >= p.x1 + 4 && actor.x <= p.x2 - 4)) {
      return this.descendPlatform(actor, support);
    }
    if (!this.arena.field || support.kind !== 'main' || dy >= -(this.jumpVelocity ** 2 / (2 * this.gravity) - 6)) return false;
    // Close the horizontal gap to the right launch strip first. Stopping at
    // ordinary melee range leaves the fighter jumping underneath a high perch.
    const launch = this.arena.field.pads.map(at => this.width * at)
      .sort((a, b) => Math.abs(a - target.x) - Math.abs(b - target.x))[0];
    const dx = launch - actor.x;
    if (Math.abs(dx) > this.width * .032) {
      actor.facing = Math.sign(dx);
      actor.vx = actor.facing * (actor.behavior?.speed || 2.5) * getCombatEventSpeedMultiplier(actor);
      if (!isMeleeLedgeExitPlaying(actor)) actor.state = 'run';
    } else {
      actor.vy = launchVelocity(this, actor, support);
      actor.vx = 0;
    }
    return true;
  }

  descendPlatform(actor, platform) {
    if (!platform?.passThrough || actor.ledge || actor.currentHp <= 0) return false;
    // Clear the five-pixel support tolerance without disabling collisions on
    // the next floor. A drop never costs an air jump or re-grabs the same lip.
    actor.y = platform.y + 6;
    actor.vy = 2.5;
    actor.ledgeRegrabTimer = Math.max(actor.ledgeRegrabTimer || 0, .25);
    actor.crouching = false;
    actor.fastFallHeld = true;
    transitionMeleeState(actor, 'fastFall', { force: true, restart: true });
    return true;
  }

  updateLocalVersusMovement(actor, target, keys = {}, side = 'p1') {
    const source = actor, possessed = getPossessedBodyWave16(source, [...this.heroes, ...this.enemies]);
    if (possessed) { actor = possessed; target = [...this.heroes, ...this.enemies].find(unit => unit.currentHp > 0
      && this.sourceSideWave16(unit) !== this.sourceSideWave16(actor)); }
    else if (actor?.sourceControlWave16?.inputProxy) return;
    if (!actor || actor.currentHp <= 0 || isSourceImmobilizedWave16(actor)) return;
    initializeMeleeActorRuntime(actor);
    if (isMeleeHitLocked(actor)) {
      actor.vx *= 0.82;
      actor.jumpHeld = false;
      actor.fastFallHeld = false;
      return;
    }
    const guardPressed = !possessed && isInputPressed(keys, ['guard', 'Shield']);
    if (guardPressed) beginMeleeShield(actor);
    else if (actor.guarding) releaseMeleeShield(actor);

    const crouchPressed = isInputPressed(keys, ['down', 'crouch', 'Crouch']);
    const groundedNow = Boolean(this.isOnGround(actor));
    // The platform tolerance also covers the last descending frame. Preserve
    // that air state until applyPhysics emits the actual landing transition.
    const groundedForLocomotion = groundedNow && !['jumpStart', 'jumpRise', 'jumpApex', 'fall', 'fastFall', 'ledgeJump', 'ledgeDrop'].includes(actor.state);
    actor.fastFallHeld = crouchPressed && !groundedForLocomotion;
    setMeleeCrouch(actor, crouchPressed && groundedForLocomotion);

    const blocked = ['attack', 'defense', 'hit', 'hitStun', 'dead'].includes(actor.state)
      || isMeleeMovementLocked(actor);
    if (blocked) {
      actor.vx *= 0.82;
      actor.jumpHeld = false;
      return;
    }

    const isP2 = side === 'p2';
    const leftPressed = isInputPressed(keys, isP2
      ? ['left', 'ArrowLeft', 'Numpad4']
      : ['left', 'ArrowLeft', 'a', 'A', 'q', 'Q']);
    const rightPressed = isInputPressed(keys, isP2
      ? ['right', 'ArrowRight', 'Numpad6']
      : ['right', 'ArrowRight', 'd', 'D']);
    const jumpPressed = isInputPressed(keys, isP2
      ? ['jump', 'ArrowUp', 'Numpad8']
      : ['jump', 'ArrowUp', 'Space', ' ', 'w', 'W', 'z', 'Z']);
    const speedBase = actor.isBoss ? 3.2 : 4;
    const stageSpeedScale = actor.stageSpeedBoostMs > 0 ? 1.15 : actor.stageSlowMs > 0 ? 0.72 : 1;
    const speed = (actor.statusEffects?.glitched > 0 ? speedBase * 0.5 : speedBase) * stageSpeedScale * getCombatEventSpeedMultiplier(actor);
    const direction = (rightPressed ? 1 : 0) - (leftPressed ? 1 : 0);
    const activeGroundTransition = groundedForLocomotion && ['land', 'turn', 'crouchExit'].includes(actor.state)
      && actor.stateElapsed < (MELEE_TRANSITION_DATA[actor.state]?.duration || 0);

    // Neutral steering must not erase the authored inward launch before
    // physics sees it. A directional input can override it immediately.
    const ledgeLaunch = actor.state === 'ledgeJump' && actor.stateElapsed === 0;
    if (direction && !actor.crouching) {
      actor.vx = direction * speed;
      const changedDirection = actor.facing !== direction;
      actor.facing = direction;
      if (groundedForLocomotion && !activeGroundTransition) {
        transitionMeleeState(actor, changedDirection ? 'turn' : Math.abs(direction) > 0.8 ? 'run' : 'walk', { force: true, restart: changedDirection });
      }
    } else {
      if (!ledgeLaunch) actor.vx = 0;
      if (actor.crouching) {
        if (actor.state === 'idle') transitionMeleeState(actor, 'crouchEnter', { force: true });
      } else if (['run', 'walk', 'turn', 'crouchExit'].includes(actor.state) && !activeGroundTransition) {
        transitionMeleeState(actor, 'idle', { force: true });
      }
      if (target && ['idle', 'crouchIdle'].includes(actor.state)) actor.facing = target.x >= actor.x ? 1 : -1;
    }

    if (!possessed && jumpPressed && !actor.jumpHeld) {
      const grounded = this.isOnGround(actor);
      if (groundedForLocomotion && crouchPressed && this.descendPlatform(actor, grounded)) {
        actor.jumpHeld = true;
        return;
      }
      if (grounded || actor.airJumps > 0) {
        actor.vy = grounded ? launchVelocity(this, actor, grounded) : this.jumpVelocity * 0.82;
        if (!grounded) actor.airJumps--;
        actor.recoveryLock = 12;
        actor.crouching = false;
        transitionMeleeState(actor, 'jumpStart', { force: true, restart: true });
        this.playSfx('jump');
      }
    }
    actor.jumpHeld = jumpPressed;
  }

  updateLocalVersusActor(actor) {
    if (actor.currentHp <= 0) {
      clearSourceMechanicsWave17([actor], 'knockout');
      actor.state = 'dead';
      actor.vx = 0;
      actor.vy += this.gravity;
      this.applyPhysics(actor);
      return;
    }

    tickMeleeCombatActor(actor, 1 / 60, {
      resolveActionHit: (source, action) => this.resolveMeleeActionHit(source, action),
        advanceSourceApproach: (source, action, dt) => this.advanceSourceBladeApproachWave16(source, action, dt)
    });

    if (actor.cooldown > 0) actor.cooldown--;
    if (actor.recoveryLock > 0) actor.recoveryLock--;
    if (actor.stateTimer > 0) {
      actor.stateTimer--;
      if (actor.stateTimer === 0 && !actor.action && !actor.guarding && actor.shieldBreakTimer <= 0) {
        transitionMeleeState(actor, 'idle', { force: true });
      }
    }

    if (actor.statusEffects?.infected > 0) {
      actor.statusEffects.infected--;
      if (actor.statusEffects.infected % 60 === 0) {
        if (!interceptSourceEnvironmentalHitWave16(actor, 3, { kind: 'infection', contact: false })) { actor.currentHp = Math.max(1, actor.currentHp - 3); noteSourceDamageWave16(actor); }
        this.particles.add(actor.x, actor.y - 12, (Math.random() - 0.5) * 2, -1, '#2ecc71', 4, 20, 'spark');
      }
    }
    if (actor.statusEffects?.glitched > 0) {
      actor.statusEffects.glitched--;
      if (actor.statusEffects.glitched % 12 === 0) {
        this.particles.add(
          actor.x + (Math.random() - 0.5) * 15,
          actor.y - 10 + (Math.random() - 0.5) * 15,
          0,
          0,
          '#00ff00',
          4,
          15,
          'glitch'
        );
      }
    }
    if (actor.statusEffects?.radiated > 0) {
      actor.statusEffects.radiated--;
      if (actor.statusEffects.radiated % 40 === 0) {
        this.particles.add(
          actor.x + (Math.random() - 0.5) * 12,
          actor.y - 12 + (Math.random() - 0.5) * 12,
          0,
          -0.5,
          '#e67e22',
          4,
          25,
          'spark'
        );
      }
    }

    if (!actor.isLeader && !['hit', 'hitStun', 'attack', 'defense'].includes(actor.state) && !isMeleeMovementLocked(actor)) {
      actor.vx = 0;
      if (!isMeleeLedgeExitPlaying(actor)) actor.state = 'idle';
      actor.jumpHeld = false;
    }
    actor.vy += this.gravity * (actor.fastFallHeld ? 1.75 : 1);
    this.applyPhysics(actor);
  }

  /**
   * While any fighter enters, the whole match waits so neither side can take
   * a free first hit. Every fighter retains its own presentation identity.
   */
  advanceMeleeIntro() {
    const introActors = [...this.heroes, ...this.enemies].filter(actor => actor.state === 'intro');
    if (!introActors.length) return false;
    introActors.forEach(actor => tickMeleeCombatActor(actor, 1 / 60));
    return true;
  }

  updateStageFlow(deltaMs = 1000 / 60) {
    const stepMs = Math.max(0, Math.min(100, Number(deltaMs) || 0));
    advanceEventContacts(this);
    this.mobilePlatformElapsedMs += stepMs;
    this.stageEventWeatherMs = Math.max(0, this.stageEventWeatherMs - stepMs);
    this.layoutTransitionMs = Math.max(0, this.layoutTransitionMs - stepMs);
    this.preMatchReleaseCueMs = Math.max(0, this.preMatchReleaseCueMs - stepMs);
    [...this.heroes, ...this.enemies].forEach(actor => {
      tickCombatEventBuffs(actor);
      actor.stageSpeedBoostMs = Math.max(0, (actor.stageSpeedBoostMs || 0) - stepMs);
      actor.stageSlowMs = Math.max(0, (actor.stageSlowMs || 0) - stepMs);
    });
    this.updateDynamicPlatforms();
    this.realmFlow?.update(this, stepMs);
    const emissions = tickStageEventRuntime(this.stageEventRuntime, stepMs);
    emissions.forEach(emission => this.applyStageEventEmission(emission));
    this.stageEventSnapshot = getStageEventSnapshot(this.stageEventRuntime);
  }

  updateDynamicPlatforms() {
    const actors = [...this.heroes, ...this.enemies].filter(actor => actor.currentHp > 0);
    this.platforms.forEach(platformData => {
      if (!platformData.motion) return;
      const oldX1 = platformData.x1;
      const oldX2 = platformData.x2;
      const oldY = platformData.y;
      const periodMs = Math.max(2800, Number(platformData.motion.periodMs) || 4600);
      const phase = Number(platformData.motion.phase) || 0;
      const wave = Math.sin((this.mobilePlatformElapsedMs / periodMs) * Math.PI * 2 + phase);
      const range = Math.max(8, Number(platformData.motion.range) || 24);
      if (platformData.motion.axis === 'y') {
        platformData.y = platformData.baseY + wave * range;
      } else {
        platformData.x1 = platformData.baseX1 + wave * range;
        platformData.x2 = platformData.baseX2 + wave * range;
      }
      const dx = platformData.x1 - oldX1;
      const dy = platformData.y - oldY;
      actors.forEach(actor => {
        if (actor.ledge) {
          if (actor.ledge.platform === platformData) syncMeleeLedgePosition(actor);
          return;
        }
        const wasStanding = actor.x >= oldX1 && actor.x <= oldX2
          && Math.abs(actor.y - oldY) <= 5
          && actor.vy >= -0.2;
        if (!wasStanding) return;
        actor.x = Math.max(20, Math.min(this.width - 20, actor.x + dx));
        actor.y += dy;
      });
    });
  }

  applyStageEventEmission(emission) {
    const { type, definition, snapshot } = emission;
    if (type === 'telegraph') {
      this.playSfx(definition.warningSfx);
      const targetX = snapshot.targetZone
        ? ((snapshot.targetZone.x1 + snapshot.targetZone.x2) / 2) * this.width
        : this.width / 2;
      this.particles.add(
        targetX,
        this.height * 0.3,
        0,
        -0.2,
        this.arena.theme.danger,
        12,
        Math.max(60, Math.round(definition.telegraphMs / (1000 / 60))),
        'text',
        'ALERTE TRAME'
      );
      return;
    }
    if (type !== 'activate') return;

    const intensityScale = this.stageTopologyProfile.eventIntensity === STAGE_EVENT_INTENSITIES.light ? 0.55 : 1;
    if (definition.effect === 'damage') {
      const zone = snapshot.targetZone || { x1: 0, x2: 1 };
      const actors = [...this.heroes, ...this.enemies].filter(actor => (
        actor.currentHp > 0
        && actor.x >= zone.x1 * this.width
        && actor.x <= zone.x2 * this.width
      ));
      actors.forEach(actor => {
        const damage = Math.max(1, Math.round(actor.maxHp * definition.damageRatio * intensityScale));
        if (interceptSourceEnvironmentalHitWave16(actor, damage, { kind: 'stage-event', contact: true })) return;
        actor.currentHp = Math.max(1, actor.currentHp - damage); noteSourceDamageWave16(actor);
        actor.vx += actor.x < this.width / 2 ? -definition.knockback * intensityScale : definition.knockback * intensityScale;
        actor.vy = Math.min(actor.vy, -2.5 * intensityScale);
        if (this.heroes.includes(actor)) this.hazardHits += 1;
      });
    } else if (definition.effect === 'assist' && definition.assistKind === 'office-tempo') {
      this.enemies.filter(enemy => enemy.currentHp > 0).forEach(enemy => {
        enemy.stageSlowMs = definition.activeMs;
      });
      this.heroes.filter(hero => hero.currentHp > 0).forEach(hero => {
        hero.specialCharge = Math.min(100, (hero.specialCharge || 0) + definition.heroCharge * intensityScale);
      });
    } else if (definition.effect === 'assist') {
      this.enemies.filter(enemy => enemy.currentHp > 0).forEach(enemy => {
        const damage = Math.max(1, Math.round(enemy.maxHp * definition.damageRatio * intensityScale));
        if (interceptSourceEnvironmentalHitWave16(enemy, damage, { kind: 'stage-assist', contact: true })) return;
        enemy.currentHp = Math.max(1, enemy.currentHp - damage); noteSourceDamageWave16(enemy);
      });
      this.heroes.filter(hero => hero.currentHp > 0).forEach(hero => {
        hero.stageSpeedBoostMs = definition.heroSpeedMs;
      });
    } else if (definition.effect === 'layout') {
      this.applyTelegraphedLayout(snapshot.layoutIndex);
    } else if (definition.effect === 'weather') {
      this.stageEventWeatherMs = definition.activeMs;
    }
    this.playSfx('special');
  }

  applyTelegraphedLayout(layoutIndex) {
    if (this.stageTopologyProfile.topologyId !== STAGE_TOPOLOGY_IDS.transformingEvent) return false;
    const oldPlatforms = this.platforms;
    const actors = [...this.heroes, ...this.enemies].filter(actor => actor.currentHp > 0);
    actors.forEach(actor => {
      if (actor.ledge || actor.state === 'ledgeClimb') return;
      const support = oldPlatforms.find(platformData => (
        actor.x >= platformData.x1
        && actor.x <= platformData.x2
        && Math.abs(actor.y - platformData.y) <= 5
      ));
      if (support && support.kind !== 'main') actor.vy = Math.min(actor.vy, -2.2);
    });
    const surface = oldPlatforms[0]?.surface || this.arena.theme.surface || null;
    const textureId = oldPlatforms[0]?.textureId || null;
    const layout = this.arena.field?.type === 'lock'
      ? finalePlatforms(this.width, this.height, layoutIndex)
      : createCanonicalTopologyPlatforms(STAGE_TOPOLOGY_IDS.transformingEvent, this.width, this.height, layoutIndex);
    this.platforms = layout.map(platformData => ({ ...platformData, surface, textureId }));
    actors.forEach(actor => rebindMeleeLedge(actor, this.platforms));
    this.arena.platforms = this.platforms;
    this.realmFlow?.rebind?.(this);
    this.arena.groundY = this.platforms[0].y;
    this.groundY = this.platforms[0].y;
    this.layoutTransitionMs = 520;
    return true;
  }

  isMeleeIntroActive() {
    return [...this.heroes, ...this.enemies].some(actor => actor.state === 'intro');
  }

  tickMeleeOutcomeStates() {
    [...this.heroes, ...this.enemies]
      .filter(hero => ['victory', 'defeat'].includes(hero.state))
      .forEach(hero => tickMeleeCombatActor(hero, 1 / 60));
  }

  /** Keep the authored result pose stable after the combat simulation stops. */
  setMeleeOutcomeStates(result) {
    clearSourceMechanicsWave17([...this.heroes, ...this.enemies], 'battle-complete');
    clearSourceCombatStatusesWave16([...this.heroes, ...this.enemies], 'battle-complete');
    this.sourceRifleProjectilesWave16 = [];
    this.meleeOutcomeResult = result;
    [...this.heroes, ...this.enemies].forEach(hero => {
      cancelMeleeHeldInputs(hero);
      hero.action = null;
      hero.queuedMeleeAction = null;
      hero.charging = false;
      hero.guarding = false;
      hero.crouching = false;
      hero.fastFallHeld = false;
      hero.meleeRecoveryTimer = 0;
      hero.shieldBreakTimer = 0;
      hero.stateTimer = 0;
      hero.ledge = null;
      hero.vx = 0;
      hero.vy = 0;
      const sideWon = this.heroes.includes(hero) ? result === 'victory' : result === 'defeat';
      const nextState = sideWon && hero.currentHp > 0 ? 'victory' : 'defeat';
      hero.meleePresentation = resolveCombatPresentation(resolveCombatHeroSpriteActor(hero) || hero, nextState);
      transitionMeleeState(hero, nextState, { force: true, restart: true });
    });
  }

  finishLocalVersus(result) {
    if (this.gameOver) return;
    this.setMeleeOutcomeStates(result);
    this.gameOver = true;
    this.localVersusResult = result;
    this.victoryTimer = 0;
    this.playSfx(result === 'victory' ? 'victory' : 'defeat');
  }

  updateLocalVersus(keysP1 = {}, keysP2 = {}, timing = {}) {
    if (this.gameOver) {
      this.tickMeleeOutcomeStates();
      this.victoryTimer++;
      if (this.victoryTimer > 120 && !this.completionReported) {
        this.completionReported = true;
        const result = this.localVersusResult
          || (this.heroes.some(hero => hero.currentHp > 0) ? 'victory' : 'defeat');
        this.onComplete(result, this.getCombatSummary(result));
      }
      return;
    }

    if (this.advancePreMatchLock(timing.preMatchDeltaMs)) return;
    if (this.advanceMeleeIntro()) return;

    advanceSourceMechanicsWave17(this,[this.heroes,this.enemies],1/60,{grounded:actor=>this.isOnGround(actor),applyLute:(actor,target,contact)=>this.applyDamage(actor,target,actor.stats?.atk||actor.atk||8,0,null,0,{sourceGoldenLuteContactWave17:contact})});
    advanceSourceCombatStatusesWave16([...this.heroes, ...this.enemies], 1 / 60);
    this.updateSourceRifleProjectilesWave16();
    this.updateStageFlow(timing.stageDeltaMs);

    this.ensureLocalVersusLeaders();
    const activeHero = this.getActiveHero();
    const activeOpponent = this.getActiveOpponent();
    this.updateLocalVersusMovement(activeHero, activeOpponent, keysP1, 'p1');
    this.updateLocalVersusMovement(activeOpponent, activeHero, keysP2, 'p2');

    this.heroes.forEach(hero => this.updateLocalVersusActor(hero));
    this.enemies.forEach(enemy => this.updateLocalVersusActor(enemy));
    this.applyArenaHazards();

    const heroesAlive = this.heroes.some(hero => hero.currentHp > 0);
    const opponentsAlive = this.enemies.some(enemy => enemy.currentHp > 0);
    if (!heroesAlive) this.finishLocalVersus('defeat');
    else if (!opponentsAlive) this.finishLocalVersus('victory');
  }

  update(keysPressed = {}, keysP2 = {}, timing = {}) {
    if (this.paused || this.disposed) return;
    if (this.isLocalP2) {
      this.updateLocalVersus(keysPressed, keysP2, timing);
      return;
    }

    if (this.gameOver) {
      this.tickMeleeOutcomeStates();
      this.victoryTimer++;
      if (this.victoryTimer > 120 && !this.completionReported) {
        this.completionReported = true;
        const alive = this.heroes.some(h => h.currentHp > 0);
        const result = this.meleeOutcomeResult || (alive ? 'victory' : 'defeat');
        this.onComplete(result, this.getCombatSummary(result));
      }
      return;
    }

    if (this.advancePreMatchLock(timing.preMatchDeltaMs)) return;
    if (this.advanceMeleeIntro()) return;

    advanceSourceMechanicsWave17(this,[this.heroes,this.enemies],1/60,{grounded:actor=>this.isOnGround(actor),applyLute:(actor,target,contact)=>this.applyDamage(actor,target,actor.stats?.atk||actor.atk||8,0,null,0,{sourceGoldenLuteContactWave17:contact})});
    advanceSourceCombatStatusesWave16([...this.heroes, ...this.enemies], 1 / 60);
    this.updateSourceRifleProjectilesWave16();
    this.updateStageFlow(timing.stageDeltaMs);

    const heroesAlive = this.heroes.some(h => h.currentHp > 0);
    const enemiesAlive = this.enemies.some(e => e.currentHp > 0 || e.stateTimer > 0);
    // A party wipe is terminal before any objective can award a same-frame
    // victory from previously accumulated progress.
    if (!heroesAlive) {
      this.setMeleeOutcomeStates('defeat');
      this.gameOver = true;
      this.victoryTimer = 0;
      this.playSfx('defeat');
      return;
    }
    if (!this.isFixedCustomRoster) {
      this.updateArenaObjective();
      this.updateObjectiveBattleState();
      if (this.gameOver) return;
    }

    // Clearing a guard is not a substitute for holding a beacon, sealing
    // portals or lasting until the last pulse. Leave the arena navigable.
    const needsField = this.realmMission && ['survival', 'capture', 'collect', 'portals'].includes(this.arena.objective);
    if (!enemiesAlive && !this.gameOver && !this.aliensRescueEncounter?.queen && (!needsField || this.wave < this.maxWaves)) {
      if (this.wave < this.maxWaves) {
        this.wave++;
        this.enemies = [];
        if (this.wave < this.maxWaves) {
          this.spawnEnemy();
          this.spawnEnemy();
        } else {
          this.spawnEnemy();
        }
      } else {
        this.setMeleeOutcomeStates('victory');
        this.gameOver = true;
        this.victoryTimer = 0;
        this.playSfx('victory');
        return;
      }
    }
    tickNihilanthEncounter(this.nihilanthEncounter, this);

    if (this.autoBattle && this.aliensRescueEncounter?.phase === 'escape') {
      const carrier = this.heroes.find(hero => aliensRescueHeroId(hero) === this.aliensRescueEncounter.carrierId);
      if (carrier && carrier.id !== this.activeHeroId) this.setActiveHero(carrier.id);
    }
    let activeHero = this.getActiveHero();
    if (activeHero && activeHero.currentHp <= 0 && !this.gameOver) {
      const nextAlive = this.heroes.find(h => h.currentHp > 0);
      if (nextAlive) {
        this.activeHeroId = nextAlive.id;
        this.heroes.forEach(h => h.isLeader = false);
        nextAlive.isLeader = true;
        activeHero = nextAlive;
      }
    }

    if (activeHero && activeHero.currentHp > 0 && !this.gameOver) {
      const movementKeys = this.realmFlow?.inputs
        ? this.realmFlow.inputs(this, activeHero, keysPressed)
        : this.updateAliensRescueAutoBattle(activeHero, keysPressed);
      if (this.gameOver) return;
      this.updateLocalVersusMovement(activeHero, this.getNearestEnemy(activeHero), movementKeys, 'p1');
    }

    this.heroes.forEach(h => {
      if (h.currentHp <= 0) {
        clearSourceMechanicsWave17([h], 'knockout');
        h.state = 'dead';
        h.vx = 0;
        h.vy += this.gravity;
        this.applyPhysics(h);
        return;
      }

      tickMeleeCombatActor(h, 1 / 60, {
        resolveActionHit: (source, action) => this.resolveMeleeActionHit(source, action),
        advanceSourceApproach: (source, action, dt) => this.advanceSourceBladeApproachWave16(source, action, dt)
      });

      if (h.cooldown > 0) h.cooldown--;
      if (h.recoveryLock > 0) h.recoveryLock--;
      if (h.stateTimer > 0) {
        h.stateTimer--;
        if (h.stateTimer === 0 && !h.action && !h.guarding && h.shieldBreakTimer <= 0) {
          transitionMeleeState(h, 'idle', { force: true });
        }
      }

      // Infection DoT
      if (h.statusEffects?.infected > 0) {
        h.statusEffects.infected--;
        if (h.statusEffects.infected % 60 === 0) {
          if (!interceptSourceEnvironmentalHitWave16(h, 3, { kind: 'infection', contact: false })) { h.currentHp = Math.max(1, h.currentHp - 3); noteSourceDamageWave16(h); }
          this.particles.add(h.x, h.y - 12, (Math.random()-0.5)*2, -1, '#2ecc71', 4, 20, 'spark');
        }
      }

      // Glitched particles
      if (h.statusEffects?.glitched > 0) {
        h.statusEffects.glitched--;
        if (h.statusEffects.glitched % 12 === 0) {
          this.particles.add(h.x + (Math.random()-0.5)*15, h.y - 10 + (Math.random()-0.5)*15, 0, 0, '#00ff00', 4, 15, 'glitch');
        }
      }

      // Radiated particles
      if (h.statusEffects?.radiated > 0) {
        h.statusEffects.radiated--;
        if (h.statusEffects.radiated % 40 === 0) {
          this.particles.add(h.x + (Math.random()-0.5)*12, h.y - 12 + (Math.random()-0.5)*12, 0, -0.5, '#e67e22', 4, 25, 'spark');
        }
      }

      if (h.ledge && !h.isLeader && h.state === 'ledgeHang' && h.stateElapsed > 0.22) {
        performMeleeLedgeAction(h, 'climb');
      }

      if (!h.isLeader && !['hit', 'hitStun', 'defense', 'attack'].includes(h.state) && !isMeleeMovementLocked(h) && !this.gameOver) {
        if (this.tryCpuMeleeSuper(h)) {
          h.vy += this.gravity;
          this.applyPhysics(h);
          return;
        }
        const distToLeader = activeHero.x - h.x;
        if (Math.abs(distToLeader) > 80) {
          h.vx = Math.sign(distToLeader) * 2.5 * getCombatEventSpeedMultiplier(h);
          h.facing = Math.sign(distToLeader);
          if (!isMeleeLedgeExitPlaying(h)) h.state = 'run';
        } else {
          h.vx = 0;
          if (!isMeleeLedgeExitPlaying(h)) h.state = 'idle';
        }

        const leaderDeltaY = activeHero.y - h.y;
        const support = this.isOnGround(h);
        if (support && !this.followVerticalRoute(h, activeHero, support) && Math.abs(distToLeader) > 50
          && (leaderDeltaY < -28 || Math.random() < 0.02)) {
          h.vy = this.jumpVelocity * 0.85;
        }

        const nearestEnemy = this.getNearestEnemy(h);
        if (nearestEnemy && Math.abs(nearestEnemy.x - h.x) < 80 && Math.abs(nearestEnemy.y - h.y) < 30) {
          h.facing = nearestEnemy.x > h.x ? 1 : -1;
          this.triggerAbility(h, 'simple');
        }
      }

      h.vy += this.gravity * (h.fastFallHeld ? 1.75 : 1);
      this.applyPhysics(h);
    });

    this.enemies.forEach(e => {
      if (e.currentHp <= 0) {
        clearSourceMechanicsWave17([e], 'knockout');
        if (e.stateTimer > 0) e.stateTimer--;
        e.vx = 0;
        e.vy += this.gravity;
        this.applyPhysics(e);
        return;
      }

      // Nihilanth levitates and uses energy projectiles, not the generic
      // ground chase / melee loop. Dead animation and wave flow stay shared.
      if (this.nihilanthEncounter?.boss === e) {
        if (e.stateTimer > 0) e.stateTimer--;
        if (e.stateTimer === 0) transitionMeleeState(e, 'idle', { force: true });
        return;
      }

      tickMeleeCombatActor(e, 1 / 60, {
        resolveActionHit: (source, action) => this.resolveMeleeActionHit(source, action),
        advanceSourceApproach: (source, action, dt) => this.advanceSourceBladeApproachWave16(source, action, dt)
      });

      if (e.stateTimer > 0) {
        e.stateTimer--;
        if (e.stateTimer === 0 && !e.action && !e.guarding && e.shieldBreakTimer <= 0) {
          transitionMeleeState(e, 'idle', { force: true });
        }
      }
      if (e.recoveryLock > 0) e.recoveryLock--;

      // Infection DoT
      if (e.statusEffects?.infected > 0) {
        e.statusEffects.infected--;
        if (e.statusEffects.infected % 60 === 0) {
          if (!interceptSourceEnvironmentalHitWave16(e, 3, { kind: 'infection', contact: false })) { e.currentHp = Math.max(1, e.currentHp - 3); noteSourceDamageWave16(e); }
          this.particles.add(e.x, e.y - 12, (Math.random()-0.5)*2, -1, '#2ecc71', 4, 20, 'spark');
        }
      }

      // Glitched particles
      if (e.statusEffects?.glitched > 0) {
        e.statusEffects.glitched--;
        if (e.statusEffects.glitched % 12 === 0) {
          this.particles.add(e.x + (Math.random()-0.5)*15, e.y - 10 + (Math.random()-0.5)*15, 0, 0, '#00ff00', 4, 15, 'glitch');
        }
      }

      if (e.ledge && e.state === 'ledgeHang' && e.stateElapsed > 0.22) performMeleeLedgeAction(e, 'climb');

      const target = this.getClosestHero(e);
      // Legacy enemy strikes use stateTimer, not an action object. Respect
      // their recovery so AI cannot cancel the pose and turn on the next frame.
      if (!e.sourceControlWave16?.inputProxy && !e.sourcePossessionBodyWave16 && !isSourceImmobilizedWave16(e) && target && !['attack', 'defense', 'hit', 'hitStun', 'shieldBreak'].includes(e.state) && !isMeleeMovementLocked(e) && !this.gameOver) {
        const dx = target.x - e.x;
        const dy = target.y - e.y;
        if (dx !== 0) e.facing = Math.sign(dx);

        if (this.tryCpuMeleeSuper(e)) {
          e.vy += this.gravity;
          this.applyPhysics(e);
          return;
        }

        const ground = this.isOnGround(e);
        const behavior = e.behavior || this.getEnemyBehavior(e, e.isBoss);
        if (this.followVerticalRoute(e, target, ground)) {
          e.vy += this.gravity;
          this.applyPhysics(e);
          return;
        }
        if (ground && dy < -34 && Math.abs(dx) < behavior.verticalAggro) {
          e.vy = this.arena.field ? launchVelocity(this, e, ground) : this.jumpVelocity * 0.78 * behavior.jumpBias;
        }

        if (Math.abs(dx) > Math.max(48, behavior.attackRange - 18)) {
          let speed = behavior.speed * (e.stageSlowMs > 0 ? 0.72 : e.stageSpeedBoostMs > 0 ? 1.15 : 1) * getCombatEventSpeedMultiplier(e);
          if (e.statusEffects?.glitched > 0) speed *= 0.5; // slow down if glitched

          e.vx = Math.sign(dx) * speed;
          if (!isMeleeLedgeExitPlaying(e)) e.state = 'run';
        } else {
          e.vx = 0;
          if (!isMeleeLedgeExitPlaying(e)) e.state = 'idle';
          
          e.cooldown--;
          if (e.cooldown <= 0) {
            const authoredSimple = this.isFixedCustomRoster ? resolveCombatAbility(e, 'simple') : null;
            if (authoredSimple?.provenance.identityAuthored && authoredSimple.effect !== 'damage') {
              // A custom support actor commits its real timed ally action. If
              // startup is blocked, it must never fall through to a damage hit.
              if (this.triggerAuthoredMeleeAbility(e, 'simple')) e.cooldown = behavior.cooldown;
            } else {
              e.state = 'attack';
              e.stateTimer = 20;
              e.cooldown = behavior.cooldown;

              this.playSfx((e.weaponType || e.weapon) === 'gun' || (e.weaponType || e.weapon) === 'laser' ? 'shoot' : 'slash');

              if (Math.abs(target.x - e.x) < behavior.attackRange && Math.abs(target.y - e.y) < 36) {
                // Boss special status effects
                let status = null;
                if (e.name.includes('Nemesis')) status = 'infected';
                if (e.name.includes('Smith')) status = 'glitched';
                if (e.name.includes('Deathclaw') || e.name.includes('Cyberdemon')) status = 'radiated';

                this.applyDamage(e, target, e.atk, 12, status);
                e.specialCharge = Math.min(100, (e.specialCharge || 0) + 10);
              }
            }
          }
        }
      } else {
        e.vx = 0;
      }

      e.vy += this.gravity;
      this.applyPhysics(e);
    });

    this.applyArenaHazards();
  }

  updateObjectiveBattleState() {
    if (this.gameOver) return;
    if (this.aliensRescueEncounter) {
      const runtime = this.aliensRescueEncounter;
      const carrier = this.heroes.find(hero => aliensRescueHeroId(hero) === runtime.carrierId);
      const alive = this.heroes.some(hero => hero.currentHp > 0);
      const result = !alive || (runtime.rescued && (!carrier || carrier.currentHp <= 0))
        ? 'defeat' : runtime.complete ? 'victory' : null;
      if (result) {
        this.setMeleeOutcomeStates(result);
        this.gameOver = true;
        this.victoryTimer = 0;
        this.playSfx(result);
      }
      return;
    }
    const objective = this.arena.objective || 'waves';
    // A destroyed protected artifact is an immediate loss, including on the
    // exact frame where the survival timer reaches its target.
    if (objective === 'protect' && this.artifactHp <= 0) {
      this.setMeleeOutcomeStates('defeat');
      this.gameOver = true;
      this.victoryTimer = 0;
      this.playSfx('defeat');
      return;
    }
    const objectiveComplete = this.objectiveProgress >= this.objectiveTarget;
    const fieldGoal = this.realmMission && ['capture', 'survival'].includes(objective);
    if ((fieldGoal || ['collect', 'portals', 'protect'].includes(objective)) && objectiveComplete) {
      this.setMeleeOutcomeStates('victory');
      this.gameOver = true;
      this.victoryTimer = 0;
      this.playSfx('victory');
      return;
    }
    if (objective === 'overload' && this.objectiveProgress >= this.objectiveTarget && this.enemies.some(enemy => enemy.isBoss && enemy.currentHp > 0)) {
      this.setMeleeOutcomeStates('defeat');
      this.gameOver = true;
      this.victoryTimer = 0;
      this.playSfx('defeat');
    }
  }

  isOnGround(char) {
    for (let p of this.platforms) {
      if (char.x >= p.x1 && char.x <= p.x2) {
        if (char.y >= p.y - 3 && char.y <= p.y + 5 && char.vy >= -0.2) return p;
      }
    }
    return null;
  }

  getLandingPlatform(char, previousY) {
    if (char.vy < 0) return null;
    for (let p of this.platforms) {
      if (char.x < p.x1 || char.x > p.x2) continue;
      const crossedTop = previousY <= p.y + 3 && char.y >= p.y - 2;
      const alreadyStanding = previousY >= p.y - 3 && previousY <= p.y + 5 && char.y >= p.y - 2;
      if (crossedTop || alreadyStanding) return p;
    }
    return null;
  }

  applyPhysics(char) {
    if (holdCombatControl(char)) return;
    if (this.nihilanthEncounter?.boss === char && char.currentHp > 0) {
      char.x = this.nihilanthEncounter.anchor.x;
      char.y = this.nihilanthEncounter.anchor.y;
      char.vx = 0;
      char.vy = 0;
      return;
    }
    if (char.ledge) {
      char.vx = 0;
      char.vy = 0;
      return;
    }
    const previousY = char.y;
    const previousX = char.x;
    char.x += char.vx;
    char.y += char.vy;

    if (['hit', 'hitStun'].includes(char.state)) char.vx *= 0.85;

    if (tryCatchMeleeLedge(char, this.platforms)) return;

    const plat = this.getLandingPlatform(char, previousY);
    if (plat) {
      const landedFromAir = ['jumpStart', 'jumpRise', 'jumpApex', 'fall', 'fastFall', 'ledgeJump', 'ledgeDrop'].includes(char.state);
      char.y = plat.y;
      char.vy = 0;
      char.airJumps = char.isBoss ? 0 : 1;
      char.fastFallHeld = false;
      if (landedFromAir && !char.action) transitionMeleeState(char, 'land', { force: true, restart: true });
    } else if (!isMeleeMovementLocked(char) && !isMeleeLedgeExitPlaying(char)) {
      if (char.fastFallHeld && char.vy > 0.5) {
        transitionMeleeState(char, 'fastFall', { force: true });
      } else if (char.vy < -0.45 && !(char.state === 'jumpStart' && char.stateElapsed < 0.06)) {
        transitionMeleeState(char, 'jumpRise', { force: true });
      } else if (Math.abs(char.vy) <= 0.45) {
        transitionMeleeState(char, 'jumpApex', { force: true });
      } else if (char.vy > 0.45) {
        transitionMeleeState(char, 'fall', { force: true });
      }
    }

    if (char.x < 20) {
      char.x = 20;
      char.vx = Math.abs(char.vx) * 0.35;
    }
    if (char.x > this.width - 20) {
      char.x = this.width - 20;
      char.vx = -Math.abs(char.vx) * 0.35;
    }

    if (this.isLocalP2) {
      char.lastX = char.x;
    } else {
      this.recoverFromArenaFall(char, previousY);
      this.updateStuckTracker(char, previousX);
    }
    
    if (char.y > this.height + 72) {
      if (this.aliensRescueEncounter?.queen === char) {
        // A Smash ringout is not the film's later Sulaco airlock finale.
        char.x = this.aliensRescueEncounter.queenAnchor.x;
        char.y = this.aliensRescueEncounter.queenAnchor.y;
        char.vx = 0;
        char.vy = 0;
        char.ledge = null;
        transitionMeleeState(char, 'idle', { force: true, restart: true });
        return;
      }
      char.currentHp = 0;
      clearSourceMechanicsWave17([char], 'knockout');
      char.state = 'dead';
      char.stateTimer = 0;
      this.playSfx('defeat');
    }
  }

  recoverFromArenaFall(char, previousY) {
    if (char.currentHp <= 0 || isMeleeHitLocked(char) || char.recoveryLock > 0 || char.airJumps <= 0) return;
    const fallingNearBottom = char.y > this.height - 58 && previousY <= char.y;
    const insideHorizontalBounds = char.x > 32 && char.x < this.width - 32;
    if (!fallingNearBottom || !insideHorizontalBounds) return;

    const nearestPlatform = this.getNearestPlatform(char.x, char.y);
    if (!nearestPlatform) return;
    const platformCenter = (nearestPlatform.x1 + nearestPlatform.x2) / 2;
    char.vx += Math.sign(platformCenter - char.x) * 2.2;
    char.vy = this.jumpVelocity * 0.92;
    char.airJumps--;
    char.recoveryLock = 48;
    this.particles.add(char.x, char.y - 18, 0, -1, this.arena.theme.accent, 4, 32, 'spark');
  }

  updateStuckTracker(char, previousX) {
    if (char.currentHp <= 0 || isMeleeHitLocked(char)) return;
    const movingIntent = Math.abs(char.vx) > 0.4;
    const moved = Math.abs(char.x - previousX) > 0.25;
    if (movingIntent && !moved && this.isOnGround(char)) {
      char.stuckTimer = (char.stuckTimer || 0) + 1;
    } else {
      char.stuckTimer = Math.max(0, (char.stuckTimer || 0) - 1);
    }
    if (char.stuckTimer > 38) {
      char.vy = this.jumpVelocity * 0.72;
      char.vx += char.facing * 2.4;
      char.stuckTimer = 0;
      char.recoveryLock = 20;
    }
    char.lastX = char.x;
  }

  getNearestPlatform(x, y) {
    let best = null;
    let bestScore = Infinity;
    this.platforms.forEach(platformData => {
      const centerX = (platformData.x1 + platformData.x2) / 2;
      const dx = Math.abs(centerX - x);
      const dy = Math.abs(platformData.y - y);
      const score = dx + dy * 0.75;
      if (score < bestScore) {
        bestScore = score;
        best = platformData;
      }
    });
    return best;
  }

  applyArenaHazards() {
    if (this.hazardsDisabled || !this.arena.hazards?.length || this.gameOver) return;
    this.hazardTick++;
    const actors = [...this.heroes, ...this.enemies].filter(actor => actor.currentHp > 0);
    this.arena.hazards.forEach(hazard => {
      const active = this.hazardTick >= 60 && this.hazardTick % (hazard.cadence || 120) < 48;
      if (!active) return;
      actors.forEach(actor => {
        const onHazard = actor.x >= hazard.x1 && actor.x <= hazard.x2 && Math.abs(actor.y - hazard.y) < 20;
        if (!onHazard || this.hazardTick % 30 !== 0) return;
        const intensityScale = this.stageTopologyProfile.eventIntensity === STAGE_EVENT_INTENSITIES.light ? 0.5 : 1;
        if (interceptSourceEnvironmentalHitWave16(actor, hazard.damage * intensityScale, { kind: 'arena-hazard', contact: true })) return;
        actor.currentHp = Math.max(1, actor.currentHp - hazard.damage * intensityScale); noteSourceDamageWave16(actor);
        if (this.heroes.includes(actor)) this.hazardHits++;
        actor.vx += hazard.knockX ? (actor.x < (hazard.x1 + hazard.x2) / 2 ? -hazard.knockX : hazard.knockX) : 0;
        actor.vy = hazard.knockY || Math.min(actor.vy, -3);
        if (hazard.status && actor.statusEffects) actor.statusEffects[hazard.status] = Math.max(actor.statusEffects[hazard.status] || 0, 180);
        this.particles.add(actor.x, actor.y - 16, 0, -1, this.arena.theme.danger, 4, 28, 'spark');
      });
    });
  }

  updateArenaObjective() {
    if (this.gameOver) return;
    this.objectiveTick++;
    if (this.arena.field) collectCampaignMark(this);
    const objective = this.arena.objective || 'waves';
    const aliveHeroes = this.heroes.filter(hero => hero.currentHp > 0);
    const aliveEnemies = this.enemies.filter(enemy => enemy.currentHp > 0);

    if (this.aliensRescueEncounter) {
      this.objectiveProgress = this.aliensRescueEncounter.complete ? 2
        : this.aliensRescueEncounter.rescued ? 1 : 0;
      return;
    }

    if (objective === 'waves') {
      const remaining = this.realmMission && aliveEnemies.length ? 1 : 0;
      this.objectiveProgress = Math.min(this.objectiveTarget, this.wave - remaining);
      return;
    }

    if (objective === 'survival') {
      this.objectiveProgress = Math.min(this.objectiveTarget, this.objectiveTick);
      if (this.objectiveTick % 180 === 0) {
        aliveHeroes.forEach(hero => {
          hero.specialCharge = Math.min(100, (hero.specialCharge || 0) + 8);
        });
        this.objectivePulse = 'SURVIE +';
      }
      return;
    }

    if (objective === 'capture') {
      const zone = this.getObjectiveZone();
      const heroesInZone = aliveHeroes.filter(hero => this.isInZone(hero, zone)).length;
      const enemiesInZone = aliveEnemies.filter(enemy => this.isInZone(enemy, zone)).length;
      // The beacon changes hands once per side, independent of party size.
      // Three stacked allies must not finish before the first bell or era.
      const delta = this.realmMission
        ? Math.min(1, heroesInZone) * .18 - Math.min(1, enemiesInZone) * .12
        : heroesInZone * 0.18 - enemiesInZone * 0.12;
      this.objectiveProgress = Math.max(0, Math.min(this.objectiveTarget, this.objectiveProgress + delta));
      if (this.objectiveProgress >= this.objectiveTarget && this.objectiveTick % 90 === 0) {
        aliveHeroes.forEach(hero => {
          hero.specialCharge = Math.min(100, (hero.specialCharge || 0) + 12);
        });
        this.objectivePulse = 'CONTROLE +';
      }
      return;
    }

    if (objective === 'protect') {
      const artifact = this.objectiveNodes.find(node => node.type === 'artifact');
      if (!artifact) return;
      const enemiesOnArtifact = aliveEnemies.filter(enemy => Math.hypot(enemy.x - artifact.x, enemy.y - artifact.y) < artifact.radius + 12).length;
      const heroesOnArtifact = aliveHeroes.filter(hero => Math.hypot(hero.x - artifact.x, hero.y - artifact.y) < artifact.radius + 18).length;
      if (enemiesOnArtifact && this.objectiveTick % 28 === 0) {
        const blocked = Math.min(enemiesOnArtifact, this.arena.field?.shields || 0);
        if (blocked) this.arena.field.shields -= blocked;
        this.artifactHp = Math.max(0, this.artifactHp - (enemiesOnArtifact - blocked) * 5);
        this.objectivePulse = blocked === enemiesOnArtifact ? '◇' : 'ARTEFACT -';
      } else if (heroesOnArtifact && this.objectiveTick % 90 === 0) {
        this.artifactHp = Math.min(100, this.artifactHp + heroesOnArtifact * 3);
        this.objectivePulse = 'ANCRAGE +';
      }
      this.objectiveProgress = Math.min(this.objectiveTarget, this.objectiveTick);
      return;
    }

    if (objective === 'collect') {
      this.objectiveNodes.forEach(node => {
        if (node.collected) return;
        const collector = aliveHeroes.find(hero => Math.hypot(hero.x - node.x, hero.y - node.y) < node.radius);
        if (!collector) return;
        node.collected = true;
        collector.specialCharge = Math.min(100, (collector.specialCharge || 0) + 20);
        this.objectivePulse = 'FRAGMENT +';
        this.particles.add(node.x, node.y - 18, 0, -1, this.arena.theme.secondary, 8, 55, 'text', 'TRACE');
      });
      this.objectiveProgress = this.objectiveNodes.filter(node => node.collected).length;
      return;
    }

    if (objective === 'portals') {
      this.objectiveNodes.forEach(node => {
        if (node.sealed) return;
        const heroesOnPortal = aliveHeroes.filter(hero => Math.hypot(hero.x - node.x, hero.y - node.y) < node.radius).length;
        const enemiesOnPortal = aliveEnemies.filter(enemy => Math.hypot(enemy.x - node.x, enemy.y - node.y) < node.radius + 8).length;
        node.progress = Math.max(0, Math.min(100, (node.progress || 0) + heroesOnPortal * 0.7 - enemiesOnPortal * 0.35));
        if (node.progress >= 100) {
          node.sealed = true;
          this.objectivePulse = 'PORTAIL SCELLE';
          this.particles.add(node.x, node.y - 20, 0, -1, this.arena.theme.secondary, 10, 60, 'text', 'SCELLE');
        }
      });
      this.portalSpawnTick++;
      if ((!this.realmMission || this.wave < this.maxWaves) && this.portalSpawnTick > 240 && this.enemies.filter(enemy => enemy.currentHp > 0).length < 4 && this.objectiveNodes.some(node => !node.sealed)) {
        this.portalSpawnTick = 0;
        this.spawnEnemy();
      }
      this.objectiveProgress = this.objectiveNodes.filter(node => node.sealed).length;
      return;
    }

    if (objective === 'tempo') {
      const noHeroInHazard = !aliveHeroes.some(hero => this.isTouchingActiveHazard(hero));
      this.objectiveProgress = Math.max(0, Math.min(this.objectiveTarget, this.objectiveProgress + (noHeroInHazard ? 0.09 : -0.22)));
      if (this.objectiveProgress >= this.objectiveTarget && this.objectiveTick % 75 === 0) {
        aliveHeroes.forEach(hero => {
          hero.specialCharge = Math.min(100, (hero.specialCharge || 0) + 18);
        });
        this.objectivePulse = 'TEMPO +';
      }
      return;
    }

    if (objective === 'cleanse') {
      const hazardPressure = aliveHeroes.filter(hero => this.isTouchingActiveHazard(hero)).length;
      this.objectiveProgress = Math.max(0, Math.min(this.objectiveTarget, (this.defeatedEnemies * 18) - hazardPressure * 0.4));
      if (this.objectiveProgress >= this.objectiveTarget && this.objectiveTick % 90 === 0) {
        aliveEnemies.forEach(enemy => {
          enemy.statusEffects.infected = Math.max(enemy.statusEffects.infected || 0, 90);
        });
        this.objectivePulse = 'PURGE +';
      }
      return;
    }

    if (objective === 'hunt') {
      const marked = aliveEnemies.find(enemy => enemy.isBoss) || aliveEnemies.reduce((best, enemy) => (!best || enemy.currentHp > best.currentHp ? enemy : best), null);
      this.objectiveProgress = Math.min(this.objectiveTarget, this.defeatedEnemies);
      if (marked && this.objectiveTick % 180 === 0) {
        marked.state = 'hit';
        marked.stateTimer = Math.max(marked.stateTimer || 0, 40);
        marked.vx *= 0.2;
        this.particles.add(marked.x, marked.y - 44, 0, -1, this.arena.theme.accent, 5, 44, 'text', 'MARQUE');
        this.objectivePulse = 'TRAQUE';
      }
      return;
    }

    if (objective === 'boss') {
      const boss = aliveEnemies.find(enemy => enemy.isBoss);
      if (this.arena.id === 'oc_authorless_finale') {
        const remainingRatio = boss
          ? Math.max(0, boss.currentHp / Math.max(1, boss.maxHp))
          : (this.wave >= this.maxWaves ? 0 : 1);
        const damageRatio = 1 - remainingRatio;
        this.objectiveNodes.forEach((node, index) => {
          if (node.sealed) return;
          const threshold = (index + 1) * 0.25;
          node.progress = Math.max(0, Math.min(100, (damageRatio / threshold) * 100));
          if (damageRatio >= threshold) {
            node.sealed = true;
            this.objectivePulse = `PROPOSITION ${index + 1} CONTREDITE`;
            this.particles.add(node.x, node.y - 20, 0, -1, this.arena.theme.secondary, 10, 60, 'text', 'ANCRE');
          }
        });
        this.objectiveProgress = this.objectiveNodes.filter(node => node.sealed).length;
        if (boss && this.objectiveTick % 210 === 0) {
          boss.vx *= 0.5;
          this.objectivePulse = 'SOUVENIR RESTAURE';
        }
        return;
      }
      this.objectiveProgress = boss
        ? Math.max(0, this.objectiveTarget - Math.ceil((boss.currentHp / Math.max(1, boss.maxHp)) * this.objectiveTarget))
        : this.realmMission ? this.objectiveTarget : this.wave;
      if (boss && this.objectiveTick % 210 === 0) {
        boss.vx *= 0.5;
        this.objectivePulse = 'FENETRE BOSS';
      }
    }

    if (objective === 'overload') {
      const boss = aliveEnemies.find(enemy => enemy.isBoss);
      this.objectiveProgress = this.realmMission && !boss ? this.objectiveTarget : Math.min(this.objectiveTarget, this.objectiveTick);
      if (boss && this.objectiveTick % 180 === 0) {
        boss.vx *= 0.45;
        boss.statusEffects.glitched = Math.max(boss.statusEffects.glitched || 0, 90);
        this.objectivePulse = 'SURCHARGE';
      }
    }
  }

  getObjectiveZone() {
    if (this.realmFlow?.focus && this.arena.objective === 'capture') return this.realmFlow.zone();
    return {
      x1: this.width * 0.39,
      x2: this.width * 0.61,
      y1: this.height * 0.32,
      y2: this.height * 0.58
    };
  }

  isInZone(actor, zone) {
    return actor.x >= zone.x1 && actor.x <= zone.x2 && actor.y >= zone.y1 && actor.y <= zone.y2;
  }

  isTouchingActiveHazard(actor) {
    if (this.hazardsDisabled) return false;
    return (this.arena.hazards || []).some(hazard => {
      const active = this.hazardTick % (hazard.cadence || 120) < 48;
      return active && actor.x >= hazard.x1 && actor.x <= hazard.x2 && Math.abs(actor.y - hazard.y) < 20;
    });
  }

  getClosestHero(enemy) {
    let closest = null;
    let minDist = 99999;
    this.heroes.forEach(h => {
      if (h.currentHp > 0) {
        const dist = Math.abs(h.x - enemy.x) + Math.abs(h.y - enemy.y) * 0.55;
        if (dist < minDist) {
          minDist = dist;
          closest = h;
        }
      }
    });
    return closest;
  }

  getNearestEnemy(hero) {
    let closest = null;
    let minDist = 99999;
    this.getEncounterTargets().forEach(e => {
      if (e.currentHp > 0) {
        const dist = Math.abs(e.x - hero.x) + Math.abs(e.y - hero.y) * 0.55 - (e.isBoss ? 18 : 0);
        if (dist < minDist) {
          minDist = dist;
          closest = e;
        }
      }
    });
    return closest;
  }

  getMeleeVisualActor(actor) {
    const script = actor.meleePresentation?.presentationScript;
    if (script?.provenance.kind === 'reviewed-base16-presentation' && script.phase === actor.state
      && ['intro', 'victory'].includes(actor.state)) {
      const sample = samplePresentationScript(script, actor.stateElapsed || 0);
      if (sample?.asset.kind === 'reviewed-character-base16') return {
        ...actor, state: sample.poseState,
        x: actor.x + sample.x * actor.facing, y: actor.y + sample.y,
        presentationPhase: script.phase, presentationProgress: sample.progress,
        presentationFrame: { row: sample.asset.row, col: sample.asset.col },
        animationClockSource: actor
      };
    }
    const action = actor.action;
    const profile = action?.superProfile;
    if (profile?.sourceHeroId !== 'barret_ff7' || profile.name !== 'Catastrophe') return actor;
    const riseEnd = Math.max(0.01, action.hitAt * 0.7);
    const returnStart = Math.max(action.hitAt, action.duration * 0.8);
    const rise = Math.min(1, action.elapsed / riseEnd);
    const landing = action.elapsed <= returnStart ? 1 : Math.max(0, (action.duration - action.elapsed) / Math.max(0.01, action.duration - returnStart));
    return { ...actor, y: actor.y - Math.sin(rise * Math.PI / 2) * landing * 64, facing: action.facing };
  }

  draw(ctx, animTime, lang = 'fr') {
    this.drawArena(ctx, animTime);
    if (this.arena.field) drawCampaignLandmark(ctx, this);

    this.platforms.forEach(p => {
      this.drawPlatformRail(ctx, p);
      this.drawPlatform(ctx, p, animTime);
    });

    if (this.arena.field) drawCampaignField(ctx, this, lang);
    if (this.arena.realm?.district) drawDistrictCue(ctx, this.realmFlow);
    else if (this.realmFlow) drawOriginalArenaCue(ctx, this);
    this.drawHazards(ctx, animTime);
    this.drawStageEvent(ctx, animTime, lang);
    if (!this.isFixedCustomRoster) this.drawObjectiveNodes(ctx, animTime);

    this.enemies.forEach(e => {
      const heroSpriteActor = resolveCombatHeroSpriteActor(e);
      // Living foes already update their own state clock. A knockout still
      // uses the existing display clock as the body leaves the arena.
      const spriteContext = e.state === 'dead' ? 'auto' : 'melee';
      if (heroSpriteActor) {
        const visualActor = this.getMeleeVisualActor(heroSpriteActor);
        drawPixelSprite(ctx, visualActor.x, visualActor.y, visualActor, animTime, visualActor.facing, 72, 'melee');
      } else if (e.isBoss) {
        drawBoss(ctx, e.x, e.y, e, animTime, e.facing, spriteContext);
      } else {
        drawPixelEnemy(ctx, e.x, e.y, e, animTime, e.facing, e.sourceEnemyId === 'oddworld_slig' && e.universe === 'Oddworld' ? 72 : 68, spriteContext);
      }

      drawCombatControl(ctx, e, 72);
      drawSourceCombatStatusWave16(ctx, e, 72);
      if (e.currentHp > 0) {
        const barWidth = e.isBoss ? 80 : 30;
        const barHeight = e.isBoss ? 6 : 4;
        const xOffset = e.isBoss ? -40 : -15;
        const yOffset = Math.max(20 - e.y, e.isBoss ? -106 : -72);

        ctx.fillStyle = 'rgba(0,0,0,0.5)';
        ctx.fillRect(e.x + xOffset, e.y + yOffset, barWidth, barHeight);

        const pct = e.currentHp / e.maxHp;
        ctx.fillStyle = e.isBoss ? '#f1c40f' : '#e74c3c';
        ctx.fillRect(e.x + xOffset, e.y + yOffset, barWidth * pct, barHeight);

        if (this.isLocalP2 && e.id === this.activeOpponentId) {
          ctx.fillStyle = '#ff5a36';
          ctx.beginPath();
          const pulse = Math.sin(animTime * 0.1) * 3;
          ctx.moveTo(e.x, e.y + yOffset - 8 + pulse);
          ctx.lineTo(e.x - 5, e.y + yOffset - 16 + pulse);
          ctx.lineTo(e.x + 5, e.y + yOffset - 16 + pulse);
          ctx.fill();
        }
      }
    });
    drawNihilanthEncounter(ctx, this.nihilanthEncounter, animTime, this.width, this.height, lang);
    drawAliensRescueEncounter(ctx, this.aliensRescueEncounter, this.heroes, animTime, this.width, this.height, lang, drawPixelSprite);

    this.heroes.forEach(h => {
      const visualActor = this.getMeleeVisualActor(h);
      drawPixelSprite(ctx, visualActor.x, visualActor.y, visualActor, animTime, visualActor.facing, 72, 'melee');
      drawCombatControl(ctx, h, 72);
      drawSourceCombatStatusWave16(ctx, h, 72);

      const barY = Math.max(20, h.y - 74);
      if (h.id === this.activeHeroId && h.currentHp > 0) {
        ctx.fillStyle = '#39c5bb';
        ctx.beginPath();
        const pt = Math.sin(animTime * 0.1) * 3;
        ctx.moveTo(h.x, barY - 5 + pt);
        ctx.lineTo(h.x - 5, barY - 13 + pt);
        ctx.lineTo(h.x + 5, barY - 13 + pt);
        ctx.fill();
      }

      if (h.currentHp > 0) {
        ctx.fillStyle = 'rgba(0,0,0,0.5)';
        ctx.fillRect(h.x - 15, barY, 30, 4);

        const pct = h.currentHp / h.maxHp;
        ctx.fillStyle = '#2ecc71';
        ctx.fillRect(h.x - 15, barY, 30 * pct, 4);
      }
    });

    drawPhotographicEvidenceWave17(ctx,[...this.heroes,...this.enemies]);
    drawBubbleCapturesWave17(ctx,[...this.heroes,...this.enemies]);
    drawMediGunBeamsWave17(ctx,[...this.heroes,...this.enemies]);

    for (const projectile of this.sourceRifleProjectilesWave16 || []) {
      ctx.save(); ctx.strokeStyle = '#ffe0a1'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(projectile.x - projectile.vx, projectile.y - projectile.vy);
      ctx.lineTo(projectile.x, projectile.y); ctx.stroke(); ctx.restore();
    }
    [...this.heroes, ...this.enemies].forEach(actor => {
      this.drawMeleeSuper(ctx, actor);
      this.drawMeleePresentation(ctx, actor);
    });

    ctx.fillStyle = '#ffffff';
    ctx.font = '12px "Press Start 2P"';
    if (this.isLocalP2) {
      const p1Alive = this.heroes.filter(hero => hero.currentHp > 0).length;
      const p2Alive = this.enemies.filter(enemy => enemy.currentHp > 0).length;
      ctx.fillText(`${lang === 'fr' ? 'LOCAL  J1' : 'LOCAL  P1'} ${p1Alive} / ${lang === 'fr' ? 'J2' : 'P2'} ${p2Alive}`, 20, 30);
    } else if (this.singleRoster) {
      const cpuAlive = this.enemies.filter(enemy => enemy.currentHp > 0).length;
      ctx.fillText(`${lang === 'fr' ? 'ADVERSAIRES' : 'CUSTOM CPU'}  ${cpuAlive}/${this.fixedRosterOpponentCount}`, 20, 30);
    } else {
      ctx.fillText(`${lang === 'fr' ? 'VAGUE' : 'WAVE'} · ${this.wave}/${this.maxWaves}`, 20, 30);
    }
    ctx.fillStyle = this.arena.theme.accent;
    ctx.font = '9px "Share Tech Mono", monospace';
    ctx.fillText(this.arena.label[lang] || this.arena.label.fr || this.arena.id, 20, 48);
    if (!this.isFixedCustomRoster) this.drawObjectiveHud(ctx, lang);
    if (this.arena.realm?.district) drawDistrictHud(ctx, this, lang);
    else if (this.realmFlow) drawOriginalArenaHud(ctx, this, lang);
    this.drawPreMatchOverlay(ctx, lang);
  }

  drawMeleeSuper(ctx, actor) {
    const action = actor.action?.superProfile || actor.action?.abilityProfile ? actor.action : null;
    const profile = action?.superProfile || action?.abilityProfile;
    if(isJadeStaffActionWave17(actor,action))return;
    if (actor.currentHp <= 0 || (!profile && !actor.meleeSuperSupport)) return;
    const x = actor.x;
    const y = actor.y - 30;
    ctx.save();
    ctx.strokeStyle = profile?.color || actor.meleeSuperSupport.color;
    ctx.fillStyle = ctx.strokeStyle;
    ctx.shadowColor = ctx.strokeStyle;
    ctx.shadowBlur = 12;
    ctx.lineWidth = 3;

    if (!profile) {
      ctx.globalAlpha = 0.5;
      ctx.beginPath();
      ctx.ellipse(x, y, 25, 36, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      return;
    }

    const windup = Math.min(1, action.elapsed / action.hitAt);
    const release = action.elapsed >= action.hitAt;
    const fade = release ? Math.max(0, (action.duration - action.elapsed) / Math.max(0.01, action.duration - action.hitAt)) : 0.35 + windup * 0.55;
    const facing = action.facing;
    const range = profile.range;
    ctx.globalAlpha = fade;
    const characterTarget = action.impactPoint ? { x: action.impactPoint.x, y: action.impactPoint.y + 30 }
      : this.getMeleeSuperTargets(actor, profile, facing)[0];
    const contactVisual = supportsConfirmedCharacterSuperContact(profile) ? action.visualConfirmedContact || { confirmed: false } : null;
    if (drawCharacterSuperVisuals(ctx, getCharacterSuperVisualState({ actor, profile, action, target: characterTarget, contactVisual }))) {
      ctx.restore();
      return;
    }
    if (profile.delivery === 'support' || profile.effect !== 'damage') {
      const radius = Math.min(range, 30 + windup * 48);
      ctx.beginPath();
      ctx.ellipse(x, actor.y - 3, radius, radius * 0.3, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y, 24 + Math.sin(windup * Math.PI) * 10, -Math.PI / 2, Math.PI * 2 * windup - Math.PI / 2);
      ctx.stroke();
      if (profile.effect === 'heal' || profile.effect === 'revive') {
        ctx.fillRect(x - 3, y - 12, 6, 24);
        ctx.fillRect(x - 12, y - 3, 24, 6);
      } else if (profile.effect === 'guard') {
        ctx.beginPath();
        ctx.moveTo(x - 16, y - 18);
        ctx.lineTo(x + 16, y - 18);
        ctx.lineTo(x + 14, y + 8);
        ctx.lineTo(x, y + 22);
        ctx.lineTo(x - 14, y + 8);
        ctx.closePath();
        ctx.stroke();
      } else {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(action.elapsed * (profile.effect === 'cleanse' ? -5 : 5));
        ctx.strokeRect(-13, -13, 26, 26);
        ctx.restore();
      }
    } else if (profile.delivery === 'radial') {
      // Local augmentation feedback stays on the caster and never becomes a tracer.
      if (release && action.visualConfirmedContact) {
        const origin = action.visualConfirmedContact.origin || actor;
        const radius = Math.min(range, profile.areaRadius || range);
        ctx.beginPath(); ctx.ellipse(origin.x, origin.y - 30, Math.max(4, radius * windup), Math.max(4, radius * windup), 0, 0, Math.PI * 2); ctx.stroke();
      }
    } else if (profile.delivery === 'area') {
      if (profile.originalMelee && release && !action.visualConfirmedContact) {
        ctx.restore();
        return;
      }
      const target = action.impactPoint || this.getMeleeSuperTargets(actor, profile, facing)[0];
      const areaX = profile.shape === 'area' && target ? target.x : x;
      const areaY = profile.shape === 'area' && target ? (action.impactPoint ? target.y : target.y - 30) : y;
      const radius = profile.shape === 'area' ? Math.min(range, profile.areaRadius || 135) : range;
      ctx.lineWidth = release ? 7 : 2;
      ctx.beginPath();
      ctx.ellipse(areaX, areaY, Math.max(4, radius * windup), Math.max(4, radius * windup * 0.6), 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha *= 0.12;
      ctx.fill();
    } else if (profile.delivery === 'melee') {
      ctx.lineWidth = release ? 12 : 4;
      const angle = facing === -1 ? Math.PI : 0;
      ctx.beginPath();
      ctx.arc(x, y, Math.max(14, range * 0.7), angle - 1.1 + windup * 0.35, angle + 0.4 + windup * 0.7);
      ctx.stroke();
    } else if (profile.delivery === 'beam') {
      const catastrophe = profile.sourceHeroId === 'barret_ff7' && profile.name === 'Catastrophe';
      const visualActor = catastrophe ? this.getMeleeVisualActor(actor) : actor;
      const originX = catastrophe ? visualActor.x + facing * 12 : x;
      const originY = catastrophe ? visualActor.y - 30 : y;
      const impact = catastrophe ? action.impactPoint || this.getMeleeSuperTargets(actor, profile, facing)[0] : null;
      const endX = catastrophe ? impact?.x ?? x + facing * Math.min(range, 180) : x + facing * range;
      const endY = catastrophe ? action.impactPoint ? impact.y : impact ? impact.y - 20 : actor.y - 12 : y;
      const beamVisible = release && (!catastrophe || action.elapsed < Math.max(action.hitAt, action.duration * 0.8));
      if (beamVisible) {
        ctx.lineWidth = 20;
        ctx.beginPath();
        ctx.moveTo(originX, originY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 5;
        ctx.stroke();
      } else if (!release) {
        ctx.beginPath();
        ctx.arc(originX + facing * 22, originY, 4 + windup * 16, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (profile.delivery === 'projectile') {
      const gyroOrigin=projectJadeGyrodiskOriginWave17(actor,action,72);
      const originX=gyroOrigin?.x??x,originY=gyroOrigin?.y??y;
      const target = this.getMeleeSuperTargets(actor, profile, facing)[0];
      const distance = target ? Math.abs(target.x - originX) : range;
      const projectileX = originX + facing * distance * windup;
      if(gyroOrigin){
        // The glove launches a small flat Gyrodisk; the native sixteen-pose
        // action already contains preparation and release anatomy.
        if(release){ctx.shadowBlur=0;ctx.fillStyle='#dce7c5';ctx.beginPath();ctx.ellipse(projectileX,originY,6,2,0,0,Math.PI*2);ctx.fill();}
        ctx.restore();return;
      }
      ctx.beginPath();
      ctx.arc(projectileX, originY, release ? 16 : 5 + windup * 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(projectileX - facing * 26, originY);
      ctx.lineTo(projectileX, originY);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawMeleePresentation(ctx, actor) {
    const presentation = actor.meleePresentation;
    if (!presentation || !['intro', 'victory', 'defeat'].includes(actor.state)
      || actor.stateElapsed > presentation.duration) return;
    ctx.save();
    ctx.textAlign = 'center';
    ctx.font = '10px "Share Tech Mono", monospace';
    ctx.fillStyle = 'rgba(0,0,0,0.78)';
    ctx.fillRect(actor.x - 104, actor.y - 112, 208, 36);
    ctx.fillStyle = presentation.color;
    ctx.fillText(presentation.name, actor.x, actor.y - 98, 196);
    ctx.font = '8px "Share Tech Mono", monospace';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(presentation.description, actor.x, actor.y - 84, 196);
    ctx.restore();
  }

  drawObjectiveHud(ctx, lang = 'fr') {
    const target = Math.max(1, this.objectiveTarget || this.maxWaves);
    const pct = Math.max(0, Math.min(1, this.objectiveProgress / target));
    const x = this.width - 214;
    const y = 20;
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.62)';
    ctx.strokeStyle = this.arena.theme.accent;
    ctx.lineWidth = 1.5;
    ctx.fillRect(x, y, 190, 34);
    ctx.strokeRect(x, y, 190, 34);
    ctx.fillStyle = this.arena.theme.accent;
    ctx.font = '8px "Press Start 2P"';
    const objectiveLabel = this.aliensRescueEncounter
      ? (lang === 'fr' ? 'Sauver Newt et fuir' : 'Rescue Newt and escape')
      : getSmashObjectiveLabel(this.arena, lang);
    ctx.fillText(objectiveLabel.toUpperCase(), x + 8, y + 13);
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    ctx.fillRect(x + 8, y + 20, 174, 6);
    ctx.fillStyle = this.arena.theme.secondary;
    ctx.fillRect(x + 8, y + 20, 174 * pct, 6);
    if (this.objectivePulse && this.objectiveTick % 120 < 50) {
      ctx.fillStyle = this.arena.theme.secondary;
      ctx.font = '8px "Share Tech Mono", monospace';
      ctx.fillText(this.objectivePulse, x + 112, y + 13);
    }
    ctx.restore();
  }

  drawArena(ctx, animTime) {
    const theme = this.arena.theme;
    ctx.save();
    ctx.globalAlpha = 0.16;
    ctx.fillStyle = theme.accent;
    const pulse = Math.sin(animTime * 0.05) * 4;
    if (this.arena.objective === 'capture' && !this.realmFlow?.focus) {
      ctx.strokeStyle = theme.accent;
      ctx.lineWidth = 2;
      ctx.strokeRect(this.width * 0.39, this.height * 0.34 + pulse, this.width * 0.22, this.height * 0.2);
    } else if (this.arena.objective === 'boss') {
      ctx.beginPath();
      ctx.arc(this.width * 0.5, this.height * 0.56, 92 + pulse, 0, Math.PI * 2);
      ctx.fill();
    } else if (this.arena.objective === 'tempo') {
      for (let x = 80; x < this.width; x += 120) {
        ctx.fillRect(x, this.height * 0.16, 34, this.height * 0.58);
      }
    } else if (this.arena.objective === 'cleanse') {
      ctx.strokeStyle = theme.danger;
      ctx.lineWidth = 3;
      ctx.strokeRect(this.width * 0.43, this.height * 0.55, this.width * 0.14, this.height * 0.22);
    } else if (this.arena.objective === 'protect') {
      ctx.beginPath();
      ctx.arc(this.width * 0.5, this.height * 0.42, 48 + pulse, 0, Math.PI * 2);
      ctx.fill();
    } else if (this.arena.objective === 'portals') {
      this.objectiveNodes.forEach(node => {
        if (node.sealed) return;
        ctx.beginPath();
        ctx.arc(node.x, node.y - 12, node.radius + pulse, 0, Math.PI * 2);
        ctx.stroke();
      });
    } else if (this.arena.objective === 'overload') {
      ctx.fillStyle = theme.danger;
      ctx.fillRect(this.width * 0.08, this.height * 0.15, this.width * 0.84, 5 + Math.max(0, pulse));
    }
    ctx.restore();
  }

  drawObjectiveNodes(ctx, animTime) {
    if (!this.objectiveNodes.length) return;
    const theme = this.arena.theme;
    ctx.save();
    this.objectiveNodes.forEach(node => {
      if (node.collected || node.sealed) return;
      const pulse = Math.sin(animTime * 0.1 + node.x) * 3;
      ctx.globalAlpha = 0.9;
      ctx.strokeStyle = node.type === 'portal' ? theme.danger : theme.accent;
      ctx.fillStyle = node.type === 'portal' ? 'rgba(255,69,0,0.2)' : 'rgba(57,197,187,0.22)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(node.x, node.y - 14, node.radius * 0.45 + pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = node.type === 'portal' ? theme.danger : theme.secondary;
      ctx.font = '8px "Press Start 2P"';
      const label = this.arena.id === 'oc_authorless_finale'
        ? 'PROPOSITION'
        : node.type === 'portal'
          ? 'PORTAIL'
          : node.type === 'artifact'
            ? `ANCRE ${Math.max(0, Math.round(this.artifactHp || 0))}%`
            : 'TRACE';
      ctx.fillText(label, node.x - 34, node.y - 30);
      if (node.type === 'portal') {
        ctx.fillStyle = 'rgba(255,255,255,0.14)';
        ctx.fillRect(node.x - 28, node.y + 6, 56, 4);
        ctx.fillStyle = theme.secondary;
        ctx.fillRect(node.x - 28, node.y + 6, 56 * Math.max(0, Math.min(1, (node.progress || 0) / 100)), 4);
      }
    });
    ctx.restore();
  }

  drawPlatformRail(ctx, platformData) {
    if (!platformData.motion) return;
    const centerX = (platformData.baseX1 + platformData.baseX2) / 2;
    const centerY = platformData.baseY;
    const range = platformData.motion.range || 24;
    ctx.save();
    ctx.globalAlpha = 0.46;
    ctx.strokeStyle = this.arena.theme.secondary;
    ctx.fillStyle = this.arena.theme.secondary;
    ctx.setLineDash([5, 6]);
    ctx.beginPath();
    if (platformData.motion.axis === 'y') {
      ctx.moveTo(centerX, centerY - range);
      ctx.lineTo(centerX, centerY + range);
      ctx.stroke();
      ctx.fillRect(centerX - 3, centerY - range - 3, 6, 6);
      ctx.fillRect(centerX - 3, centerY + range - 3, 6, 6);
    } else {
      ctx.moveTo(centerX - range, centerY);
      ctx.lineTo(centerX + range, centerY);
      ctx.stroke();
      ctx.fillRect(centerX - range - 3, centerY - 3, 6, 6);
      ctx.fillRect(centerX + range - 3, centerY - 3, 6, 6);
    }
    ctx.restore();
  }

  drawStageEvent(ctx, animTime, lang = 'fr') {
    const snapshot = this.stageEventSnapshot;
    if (this.stageEventWeatherMs > 0) {
      ctx.save();
      ctx.globalAlpha = 0.08 + Math.sin(animTime * 0.04) * 0.025;
      ctx.fillStyle = this.arena.theme.secondary;
      ctx.fillRect(0, 0, this.width, this.height);
      ctx.restore();
    }
    if (!snapshot || !['telegraph', 'active'].includes(snapshot.phase)) return;

    ctx.save();
    const active = snapshot.phase === 'active';
    if (snapshot.targetZone) {
      const x = snapshot.targetZone.x1 * this.width;
      const width = (snapshot.targetZone.x2 - snapshot.targetZone.x1) * this.width;
      ctx.globalAlpha = active ? 0.3 : 0.12 + Math.sin(animTime * 0.18) * 0.06;
      ctx.fillStyle = this.arena.theme.danger;
      ctx.fillRect(x, 58, width, this.height - 82);
      ctx.globalAlpha = 0.8;
      ctx.strokeStyle = this.arena.theme.danger;
      ctx.lineWidth = active ? 4 : 2;
      ctx.strokeRect(x + 3, 61, width - 6, this.height - 88);
    }
    ctx.globalAlpha = 0.9;
    ctx.fillStyle = 'rgba(0,0,0,0.72)';
    ctx.fillRect(this.width * 0.2, 62, this.width * 0.6, 42);
    ctx.strokeStyle = active ? this.arena.theme.danger : this.arena.theme.secondary;
    ctx.strokeRect(this.width * 0.2, 62, this.width * 0.6, 42);
    ctx.fillStyle = active ? this.arena.theme.danger : this.arena.theme.secondary;
    ctx.font = '8px "Press Start 2P"';
    ctx.textAlign = 'center';
    ctx.fillText(active ? 'ANOMALIE ACTIVE' : 'TELEGRAPHE A.R.C.A.', this.width / 2, 78);
    ctx.fillStyle = '#ffffff';
    ctx.font = '9px "Share Tech Mono", monospace';
    const counterplay = snapshot.counterplay?.[lang] || snapshot.counterplay?.fr || snapshot.eventId;
    ctx.fillText(counterplay, this.width / 2, 94, this.width * 0.55);
    ctx.restore();
  }

  drawPreMatchOverlay(ctx, lang = 'fr') {
    if (!this.isPreMatchLocked() && this.preMatchReleaseCueMs <= 0) return;
    const snapshot = this.getPreMatchState(lang);
    ctx.save();
    ctx.fillStyle = 'rgba(1,4,10,0.76)';
    ctx.fillRect(this.width * 0.14, this.height * 0.28, this.width * 0.72, this.height * 0.38);
    ctx.strokeStyle = this.arena.theme.accent;
    ctx.lineWidth = 2;
    ctx.strokeRect(this.width * 0.14, this.height * 0.28, this.width * 0.72, this.height * 0.38);
    ctx.textAlign = 'center';
    ctx.fillStyle = this.arena.theme.secondary;
    ctx.font = '9px "Share Tech Mono", monospace';
    ctx.fillText(`A.R.C.A. / ${snapshot.source}`, this.width / 2, this.height * 0.36, this.width * 0.64);
    ctx.fillStyle = '#ffffff';
    ctx.font = snapshot.cue.length <= 2 ? '28px "Press Start 2P"' : '12px "Press Start 2P"';
    ctx.fillText(snapshot.cue, this.width / 2, this.height * 0.48, this.width * 0.62);
    ctx.fillStyle = this.arena.theme.accent;
    ctx.font = '11px "Share Tech Mono", monospace';
    ctx.fillText(snapshot.message, this.width / 2, this.height * 0.58, this.width * 0.62);
    ctx.restore();
  }

  drawPlatform(ctx, platformData, animTime) {
    const theme = this.arena.theme;
    const surface = platformData.surface || theme.surface;
    const width = platformData.x2 - platformData.x1;
    const height = platformData.kind === 'main' ? 18 : 12;
    const y = platformData.y;
    ctx.save();
    ctx.shadowColor = theme.accent;
    ctx.shadowBlur = platformData.kind === 'main' ? 10 : 6;
    ctx.fillStyle = surface?.shadow || (platformData.kind === 'main' ? 'rgba(0,0,0,0.84)' : 'rgba(0,0,0,0.68)');
    if (surface) ctx.fillRect(platformData.x1 + 3, y + height / 2, width - 6, platformData.kind === 'main' ? 12 : 7);
    if (!this.generatedPlatformPattern && !this.stage.forceBaseArena && !this.stage.dlcSuppressedArena) {
      this.generatedPlatformPattern = getGeneratedStageTexturePattern(ctx, this.stage.universe, 'Melee', 'platforms');
    }
    if (!this.generatedPlatformPattern && !this.recentPlatformPattern && !this.stage.forceBaseArena && !this.stage.dlcSuppressedArena) {
      this.recentPlatformPattern = getRecentUniverseTexturePattern(ctx, this.stage.universe, 'Melee');
    }
    const textureCanvas = makeTextureCanvas(theme, platformData.kind);
    const fallbackTexturePattern = textureCanvas ? ctx.createPattern(textureCanvas, 'repeat') : null;
    const texturePattern = this.generatedPlatformPattern || this.recentPlatformPattern || fallbackTexturePattern;
    ctx.fillStyle = texturePattern || surface?.base || (platformData.kind === 'main' ? 'rgba(0,0,0,0.84)' : 'rgba(0,0,0,0.68)');
    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = platformData.kind === 'main' ? 3 : 2;
    ctx.fillRect(platformData.x1, y - height / 2, width, height);
    ctx.strokeRect(platformData.x1, y - height / 2, width, height);

    ctx.shadowBlur = 0;
    if (surface) {
      ctx.fillStyle = surface.detail;
      ctx.globalAlpha = 0.78;
      ctx.fillRect(platformData.x1 + 3, y - height / 2 + 2, width - 6, 2);
      ctx.fillStyle = surface.edge;
      ctx.globalAlpha = 0.52;
      for (let x = platformData.x1 + 20; x < platformData.x2 - 8; x += 48) {
        ctx.fillRect(x, y + height / 2 - 3, 3, 3);
      }
      ctx.globalAlpha = 1;
      ctx.restore();
      return;
    }

    ctx.fillStyle = theme.secondary;
    if (theme.material === 'concert' || platformData.kind === 'speaker') {
      for (let x = platformData.x1 + 10; x < platformData.x2 - 6; x += 22) {
        ctx.fillRect(x, y - 3, 10, 2 + Math.sin(animTime * 0.08 + x) * 1);
      }
    } else if (theme.material === 'lab') {
      for (let x = platformData.x1 + 8; x < platformData.x2 - 8; x += 34) ctx.fillRect(x, y - 4, 18, 2);
    } else if (theme.material === 'jungle' || theme.material === 'hive') {
      for (let x = platformData.x1 + 6; x < platformData.x2; x += 26) {
        ctx.fillRect(x, y - 9, 5, 5);
      }
    } else if (theme.material === 'horror') {
      for (let x = platformData.x1 + 12; x < platformData.x2 - 12; x += 42) {
        ctx.fillRect(x, y + 3, 26, 2);
      }
    } else if (theme.material === 'city') {
      for (let x = platformData.x1 + 10; x < platformData.x2 - 10; x += 30) {
        ctx.fillRect(x, y - 4, 9, 3);
        ctx.fillRect(x + 13, y + 2, 9, 3);
      }
    } else if (theme.material === 'absurd') {
      for (let x = platformData.x1 + 8; x < platformData.x2 - 6; x += 24) {
        const wobble = Math.sin(animTime * 0.11 + x) * 2;
        ctx.fillRect(x, y - 3 + wobble, 12, 3);
      }
    } else if (theme.material === 'arcane') {
      for (let x = platformData.x1 + 14; x < platformData.x2 - 10; x += 36) {
        ctx.strokeStyle = theme.secondary;
        ctx.strokeRect(x, y - 5, 9, 9);
        ctx.fillRect(x + 13, y - 1, 14, 2);
      }
    } else if (theme.material === 'war') {
      for (let x = platformData.x1 + 8; x < platformData.x2 - 8; x += 26) {
        ctx.fillRect(x, y - 5, 3, 3);
        ctx.fillRect(x + 10, y + 2, 14, 2);
      }
    } else {
      for (let x = platformData.x1 + 6; x < platformData.x2 - 4; x += 28) ctx.fillRect(x, y - 2, 14, 2);
    }
    ctx.restore();
  }

  drawHazards(ctx, animTime) {
    if (this.hazardsDisabled || !this.arena.hazards?.length) return;
    ctx.save();
    this.arena.hazards.forEach(hazard => {
      const warning = this.hazardTick % (hazard.cadence || 120);
      const active = this.hazardTick >= 60 && warning < 48;
      ctx.globalAlpha = active ? 0.82 : 0.26 + Math.sin(animTime * 0.12) * 0.1;
      ctx.fillStyle = this.arena.theme.danger;
      ctx.strokeStyle = this.arena.theme.danger;
      const h = active ? 18 : 8;
      ctx.fillRect(hazard.x1, hazard.y - h, hazard.x2 - hazard.x1, h);
      ctx.strokeRect(hazard.x1, hazard.y - 20, hazard.x2 - hazard.x1, 20);
    });
    ctx.restore();
  }

  getObjectiveText(lang = 'fr') {
    if (this.realmFlow) {
      const win = this.isFixedCustomRoster
        ? lang === 'en' ? 'Eliminate the opposing team.' : 'Élimine l’équipe adverse.'
        : getSmashObjectiveText(this.arena, lang);
      return this.realmFlow.enabled ? win + ' ' + this.arena.realm.hint[lang === 'en' ? 'en' : 'fr'] : win;
    }
    if (this.arena.field) {
      return getSmashObjectiveText(this.arena, lang) + ' ' + this.arena.field.hint[lang === 'fr' ? 0 : 1];
    }
    return getAliensRescueObjectiveText(this.aliensRescueEncounter, lang)
      || getNihilanthObjectiveText(this.nihilanthEncounter, lang) || getSmashObjectiveText(this.arena, lang);
  }

  setPaused(paused) {
    if (this.disposed) return false;
    this.paused = Boolean(paused);
    for (const actor of [...this.heroes, ...this.enemies]) cancelMeleeHeldInputs(actor);
    return true;
  }

  dispose() {
    clearSourceMechanicsWave17([...this.heroes,...this.enemies],'dispose');
    this.disposed = true;
    this.eventContacts = [];
    this.realmFlow?.hits.clear();
    clearSourceCombatStatusesWave16([...this.heroes, ...this.enemies], 'scene-exit');
    this.sourceRifleProjectilesWave16 = [];
    for (const actor of [...this.heroes, ...this.enemies]) { cancelMeleeHeldInputs(actor); actor.action = null; actor.queuedMeleeAction = null; }
    this.onComplete = () => {};
  }

  getCombatSummary(result = null) {
    const versusOpponentsDefeated = this.isFixedCustomRoster
      ? this.enemies.filter(enemy => enemy.currentHp <= 0).length
      : 0;
    const objectivePct = this.isFixedCustomRoster
      ? Math.round(versusOpponentsDefeated / Math.max(1, this.fixedRosterOpponentCount) * 100)
      : Math.round(Math.max(0, Math.min(1, this.objectiveProgress / Math.max(1, this.objectiveTarget))) * 100);
    const aliveHeroes = this.heroes.filter(hero => hero.currentHp > 0);
    const meleeMetrics = [...this.heroes, ...this.enemies].reduce((totals, actor) => {
      const metrics = actor.meleeMetrics || {};
      totals.perfectShields += Number(metrics.perfectShields) || 0;
      totals.guardBreaks += Number(metrics.guardBreaks) || 0;
      totals.chargedHits += Number(metrics.chargedHits) || 0;
      totals.ledgeRecoveries += Number(metrics.ledgeRecoveries) || 0;
      totals.taunts += Number(metrics.taunts) || 0;
      return totals;
    }, { perfectShields: 0, guardBreaks: 0, chargedHits: 0, ledgeRecoveries: 0, taunts: 0 });
    const hpPct = aliveHeroes.length
      ? Math.round(aliveHeroes.reduce((total, hero) => total + (hero.currentHp / Math.max(1, hero.maxHp)), 0) / aliveHeroes.length * 100)
      : 0;
    const score = Math.max(0,
      this.defeatedEnemies * 140
      + objectivePct * 9
      + hpPct * 5
      + this.itemTriggers * 55
      - this.hazardHits * 35
      - Math.round(this.damageTaken * 0.35)
    );
    const grade = score >= 1500 ? 'S' : score >= 1150 ? 'A' : score >= 820 ? 'B' : score >= 520 ? 'C' : 'D';
    return {
      mode: 'Smash',
      result,
      arenaId: this.arena.id,
      arenaLabel: this.arena.label,
      topologyId: this.arena.topologyId,
      stageVariant: this.arena.stageVariant,
      eventIntensity: this.arena.eventIntensity,
      ...(this.realmFlow ? { arenaRule: this.realmFlow.rule, arenaPulses: this.realmFlow.pulses } : {}),
      stageEventSeed: this.stageEventRuntime.seed,
      stageEventOccurrences: { ...this.stageEventRuntime.occurrences },
      objective: this.isFixedCustomRoster ? 'elimination' : this.arena.objective,
      objectivePct,
      score,
      grade,
      defeatedEnemies: this.defeatedEnemies,
      damageDealt: this.damageDealt,
      damageTaken: this.damageTaken,
      hazardHits: this.hazardHits,
      itemTriggers: this.itemTriggers,
      ...meleeMetrics,
      meleeMetrics,
      artifactHp: this.artifactHp,
      objectiveNodes: this.objectiveNodes.map(node => ({ id: node.id, type: node.type, progress: node.progress || 0, collected: !!node.collected, sealed: !!node.sealed })),
      aliveHeroes: aliveHeroes.length,
      averageHpPct: hpPct,
      ...(this.nihilanthEncounter?.boss
        ? { canonicalEncounter: { id: 'nihilanth-1998', ...getNihilanthEncounterSummary(this.nihilanthEncounter) } }
        : {}),
      ...(this.aliensRescueEncounter
        ? { canonicalEncounter: getAliensRescueEncounterSummary(this.aliensRescueEncounter, this.heroes, this.getActiveHero()) }
        : {}),
      ...(this.isLocalP2
        ? {
            opponentControl: LOCAL_P2_CONTROL,
            aliveOpponents: this.enemies.filter(enemy => enemy.currentHp > 0).length,
            localVersus: true
          }
        : this.singleRoster
          ? {
              opponentControl: 'cpu',
              aliveOpponents: this.enemies.filter(enemy => enemy.currentHp > 0).length,
              singleRoster: true
            }
        : {})
    };
  }
}
