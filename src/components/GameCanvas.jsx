import { lightStage } from '../game/stageLighting.js';
import { glassAward } from '../game/glassChallenges.js';
import { finishGlass } from '../game/stainedGlass.js';
import HuntOrders from './HuntOrders.jsx';
import { huntPlan, huntEnemy, huntGrade, huntLevels } from '../game/districtHunts.js';
import { suturePlan, sutureOpponents } from '../game/districtRpgMissions.js';
import { battleItemReceipt } from '../game/battleItemReceipt.js';
import { isEventAccent } from '../game/combatEventBuffs.js';
import { combatEventPreview } from '../game/combatEventPreview.js';
import { isFullGaugeEvent } from '../game/resonanceEventRules.js';
import OriginalRpgFinale from './OriginalRpgFinale';
import { applyPlayerAppearance } from '../game/wardrobe.js';
import { resolveSourceScene } from '../game/sourceSceneStages.js';
import { getSourceSceneEnemyPreloadOverride } from '../game/sourceSceneThreatAssets.js';
import { getSourceSceneBackdropArt } from '../game/sourceSceneArtAssets.js';
import SourceScenePanel from './SourceScenePanel.jsx';
import { drawSourceSceneBackdrop } from '../game/sourceScenePresentation.js';
import { drawSignatureCinematic } from '../game/signaturePresentation.js';
import { installSignatureDirector } from '../game/signatureDirector.js';
import SignatureSequencePanel from './SignatureSequencePanel.jsx';
import TacticsSupportPanel from './TacticsSupportPanel.jsx';
import { resolveEquippedCombatEvent } from '../game/combatEventItem.js';
import { applyCombatHealing } from '../game/combatHealing.js';
import { drawCosmeticAtlasFrame } from '../game/renderer';
import {
  getGameCanvasCosmeticAtlas,
  getGameCanvasCosmeticDurationMs,
  getGameCanvasCosmeticFacing,
  getGameCanvasCosmeticFrame,
  supportsGameCanvasCosmeticPresentation
} from '../game/gameCanvasCosmeticPresentation';
import { isCombatGameplayAdvancing } from '../game/combatActivity.js';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import useCombatTerrainMenuBounds from './useCombatTerrainMenuBounds.js';
import { EngineSmash } from '../game/engineSmash';
import { EngineRpg } from '../game/engineRpg';
import { campaignFloorMaterial } from '../game/rpgArenaFloor.js';
import { resolveCharacterAnimationAsset } from '../game/combat/characterAnimationCatalog';
import { preloadCharacterSuperAssets } from '../game/combat/characterSuperVisuals';
import { COMBAT_STEP_MS, createFixedStepClock } from '../game/fixedStepClock';
import { createReducedMotionReader } from '../game/reducedMotion.js';
import { getRpgCombatantAbility, rpgUnitId } from '../game/rpgTargeting';
import { drawRpgTargeting, pickRpgTarget } from '../game/rpgTargetingPresentation';
import { isSourceBubbleCaptureProfileWave17 } from '../game/combat/sourceBubbleCaptureWave17.js';
import { grantBattleItemShield } from '../game/battleItemShield';
import { applyEncounterOrDirectDamage } from '../game/encounterDamage';
import { EngineTactics } from '../game/engineTactics';
import { usesLocalTacticsRoster } from '../game/tacticsOriginalObjectives.js';
import { getTacticsEscortBriefing } from '../game/tacticsEscort';
import { EngineNonCombatTrial } from '../game/nonCombatTrial';
import { ParticleSystem, getOpenAiBackdropSrc, drawItemIcon, drawPixelSprite, drawUniverseBackground, drawSynergyOverlay, preloadMeleeSpriteSheetSrcs, preloadSpriteSheetSrcs } from '../game/renderer';
import sound from '../game/soundEngine';
import { HEROES_DB as BASE_HEROES_DB, EVENT_ITEMS_DB, EQUIP_ITEMS_DB } from '../game/heroes';
import {
  getBossesForUniverse,
  getFinalePolicyForUniverse,
  getFinalGameBoss,
  getMonstersForUniverse,
  getWorldBossForUniverse
} from '../game/enemies';
import { getTranslation } from '../game/translation';
import { EXPANDED_STAGE_ID_BY_UNIVERSE } from '../game/expandedUniverses';
import { FACTION_RULES, applyFactionBonuses } from '../game/factionProgression';
import { createPlayerHero } from '../game/playerHero';
import { SKIN_CATALOG } from '../game/narrativeSystems';
import { getBattleItemPoolForStage } from '../game/battleItems';
import { getEnemySpriteSheetSrc, getHeroSpriteSheetSrc, getItemSpriteSrc, getFieldItemSpriteSrc } from '../game/spriteAssets';
import { preserveEnemySpriteIdentity } from '../game/enemySpriteIdentity.js';
import { getSmashPickupPositions } from '../game/smashArenas';
import { getTacticsBattlefield, getTacticsPickupPositions } from '../game/tacticsBattlefields';
import { drawTacticsEnvironment } from '../game/tacticsEnvironmentRenderer';
import { isTacticsPickupAtSurface } from '../game/tacticsPickupSurface';
import { getTacticsCursorDestination } from '../game/tacticsTerrainControls';
import { resolveStageEnemyData } from '../game/stageEnemyResolver';
import { getSpecialEventRewardById } from '../game/specialEvents';
import GameHudThemeLayer from './GameHudThemeLayer';
import CombatDrawer from './CombatDrawer.jsx';
import CombatResultDialog from './CombatResultDialog.jsx';
import GameDisplaySettings from './GameDisplaySettings.jsx';
import { clientToCombatPoint, clientToCombatDelta, createCombatCompletionGate } from '../game/combatViewport.js';
import './combat-immersion.css';
import MeleeControlsPanel from './MeleeControlsPanel';
import RpgTargetingPanel from './RpgTargetingPanel';
import { RpgEnemyIntent } from './RpgAtbAssist.jsx';
import { campaignVisuals } from '../game/anchorWorkshop.js';
import { drawRpgCoverLink } from '../game/rpgCoverPresentation.js';
import TacticsTerrainPanel from './TacticsTerrainPanel';
import { TacticsCampaignPlan } from './TacticsForecast.jsx';
import RaamEncounterPanel from './RaamEncounterPanel';
import AliensRescuePanel from './AliensRescuePanel';
import PiratesCursePanel from './PiratesCursePanel';
import RexEncounterPanel from './RexEncounterPanel';
import BlackPearlAmmoPanel from './BlackPearlAmmoPanel';
import { getSmashAbilityProfile, getSmashAbilityTargets } from '../game/smashAbilityProfiles.js';
import { isMeleeMovementLocked } from '../game/melee/meleeCombatRuntime';
import { getBlackPearlSourceAmmunition } from '../game/canonBlackPearlSourceKits.js';
import { createSceneInputs } from '../game/sceneInputs.js';
import { readBrowserGamepads } from '../game/browserGamepads.js';
import { createMeleeGamepadInput } from '../game/melee/meleeGamepadInput.js';
import {
  MELEE_ACTIONS,
  MELEE_REMAPPABLE_SLOTS,
  createDefaultMeleeInputMaps,
  diffMeleeActionEdges,
  getMeleeActionsForCode,
  loadMeleeInputMaps,
  mergeMeleeInputSnapshots,
  readKeyboardMeleeInput,
  replaceMeleeBinding,
  saveMeleeInputMaps,
  toEngineHeldInput
} from '../game/melee/meleeInputMap';

const MELEE_TOUCH_SLOTS = MELEE_REMAPPABLE_SLOTS.map(slot => slot.id);

const getTouchMeleeSnapshot = heldSlots => {
  const held = heldSlots instanceof Set ? heldSlots : new Set();
  const horizontal = (held.has('moveRight') ? 1 : 0) - (held.has('moveLeft') ? 1 : 0);
  const vertical = held.has('crouch') ? 1 : 0;
  const actions = Object.fromEntries(Object.values(MELEE_ACTIONS).map(action => [action, false]));
  actions[MELEE_ACTIONS.moveHorizontal] = horizontal !== 0;
  actions[MELEE_ACTIONS.moveVertical] = vertical !== 0;
  actions[MELEE_ACTIONS.jump] = held.has('jump');
  actions[MELEE_ACTIONS.crouch] = held.has('crouch');
  actions[MELEE_ACTIONS.attackLight] = held.has('attackLight');
  actions[MELEE_ACTIONS.chargedAttack] = held.has('chargedAttack');
  actions[MELEE_ACTIONS.special] = held.has('special');
  actions[MELEE_ACTIONS.shield] = held.has('shield');
  actions[MELEE_ACTIONS.taunt] = held.has('taunt');
  actions[MELEE_ACTIONS.climb] = held.has('climb');
  actions[MELEE_ACTIONS.drop] = held.has('drop');
  actions[MELEE_ACTIONS.ledgeAttack] = held.has('ledgeAttack');
  return { horizontal, vertical, actions };
};

const getStableNumericSeed = (value) => {
  let numericValue = Number.NaN;
  try {
    numericValue = Number(value);
  } catch {
    numericValue = Number.NaN;
  }
  const rawSeed = Number.isFinite(numericValue)
    ? Math.trunc(Math.abs(numericValue))
    : String(value || '').split('').reduce(
        (total, char) => ((total * 31) + char.charCodeAt(0)) >>> 0,
        17
      );
  return (rawSeed >>> 0) || 1;
};

function CosmeticAtlasPresentation({ mode, type, side = 'player', cosmetic }) {
  const canvasRef = useRef(null);
  const atlas = getGameCanvasCosmeticAtlas(type, cosmetic);
  const durationMs = getGameCanvasCosmeticDurationMs(type, cosmetic);
  const supported = supportsGameCanvasCosmeticPresentation(mode);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!supported || !atlas || !canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotion = createReducedMotionReader();
    let animationFrameId = 0;
    let startedAt = null;
    const draw = timestamp => {
      if (startedAt === null) startedAt = timestamp;
      const elapsedMs = Math.min(durationMs, Math.max(0, timestamp - startedAt));
      // A static representative frame keeps the cosmetic readable. Lifetime
      // still uses real elapsed time, so reducing motion cannot prolong it.
      const frame = getGameCanvasCosmeticFrame(atlas, reducedMotion() ? durationMs / 2 : elapsedMs, durationMs);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawCosmeticAtlasFrame(
        ctx,
        atlas,
        frame,
        canvas.width / 2,
        canvas.height / 2,
        canvas.width - 20,
        canvas.height - 20,
        {
          facing: getGameCanvasCosmeticFacing(type, side),
          glowColor: cosmetic?.color || (type === 'ko' ? '#ffea00' : '#39c5bb'),
          glowBlur: type === 'ko' ? 30 : 24
        }
      );
      if (elapsedMs < durationMs) animationFrameId = requestAnimationFrame(draw);
    };
    animationFrameId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animationFrameId);
  }, [atlas, cosmetic?.color, durationMs, side, supported, type]);

  if (!supported || !atlas) return null;
  return (
    <canvas
      ref={canvasRef}
      className="game-canvas-cosmetic-atlas"
      data-cosmetic-atlas-type={type}
      data-cosmetic-atlas-source={atlas.sheet}
      width="256"
      height="256"
      aria-label={`${cosmetic?.name?.en || cosmetic?.name?.fr || cosmetic?.universe || type} animation`}
      role="img"
    />
  );
}

export default function GameCanvas({ lang, playerProfile, activeTeam, stage, heroLevels, equippedGear, equippedEventItems, heroTalents, heroSkins, heroPalettes, inventory, completedStages, reputationProgress = {}, collectionBonusCount = 0, hiddenUniverses = [], disabledAssets = {}, customBattle = null, hudTheme = null, anchorCollection = null, onBattleEnd, onSessionComplete, onPauseRequest, sessionPaused: externalSessionPaused = false, dedicatedSession = false }) {
  const [activeDrawer, setActiveDrawer] = useState(null);
  const [showTouchControls, setShowTouchControls] = useState(() => typeof window !== 'undefined' && (window.matchMedia?.('(any-pointer: coarse)')?.matches || window.innerWidth < 760));
  const [hudExpanded, setHudExpanded] = useState(() => !globalThis.matchMedia?.('(orientation: landscape) and (max-height: 600px)')?.matches);
  const sessionPaused = externalSessionPaused || ['briefing', 'controls', 'leave'].includes(activeDrawer);
  const completionGateRef = useRef(createCombatCompletionGate());
  const canvasRef = useRef(null);
  const escortBriefing = useMemo(() => {
    if (stage.mode !== 'Tactics') return '';
    const battlefield = getTacticsBattlefield(stage);
    return battlefield.objective === 'escort' ? getTacticsEscortBriefing(stage, lang, battlefield.escort) : '';
  }, [stage, lang]);
  const engineRef = useRef(null);
  const sessionPausedRef = useRef(sessionPaused);
  const simulationClockRef = useRef(null);
  const battlePickupsRef = useRef([]);
  const battleItemPoolRef = useRef([]);
  const nextBattleItemDropRef = useRef(520);
  const keysPressed = useRef({});
  const meleePressedCodesRef = useRef(new Set());
  const meleePreviousInputRef = useRef({ player: null, cpu: null });
  const meleeTouchHeldRef = useRef({
    pendingPresses: new Map(),
    player: createSceneInputs(MELEE_TOUCH_SLOTS),
    cpu: createSceneInputs(MELEE_TOUCH_SLOTS)
  });
  const meleeTouchCancelVersionRef = useRef({ player: 0, cpu: 0 });
  const meleeGamepadInputRef = useRef({
    player: createMeleeGamepadInput(),
    cpu: createMeleeGamepadInput()
  });
  const tacticsCameraPointerRef = useRef({
    active: false,
    pointerId: null,
    lastClientX: 0,
    lastClientY: 0,
    travel: 0,
    moved: false
  });
  const suppressTacticsClickRef = useRef(false);
  const lastAnomalyWaveRef = useRef(-1);
  const bootClearedRef = useRef(false);
  const battleCompletionHandledRef = useRef(false);
  const battleCompletedRef = useRef(false);
  const battleItemLogTimerRef = useRef(null);
  const battleAnomalyTimerRef = useRef(null);
  const customPresentationTimerRef = useRef(null);
  const knockoutActorStateRef = useRef({
    heroes: new Map(),
    enemies: new Map()
  });
  const customFieldSuperRef = useRef({
    player: { charge: 0, used: false },
    opponent: { charge: 0, used: false }
  });
  const customAssistRef = useRef({
    player: { used: false },
    opponent: { used: false }
  });
  
  const [activeHeroId, setActiveHeroId] = useState(activeTeam[0]);
  const [teamState, setTeamState] = useState([]);
  const [opponentState, setOpponentState] = useState([]);
  const [activeOpponentId, setActiveOpponentId] = useState('');
  const [bossState, setBossState] = useState(null);
  const [selectedAction, setSelectedAction] = useState(null); // tactics
  const [tacticsTerrainState, setTacticsTerrainState] = useState(null);
  const [campaignPlanTurn, setCampaignPlanTurn] = useState(null);
  const [rpgTargeting, setRpgTargeting] = useState(null);
  const [rpgSummonCaption, setRpgSummonCaption] = useState(null);
  const [rpgTargetingWait, setRpgTargetingWait] = useState(true);
  const rpgTargetingWaitRef = useRef(true);
  const rpgCoverRef = useRef(null);
  const rpgSummonGamepadHeldRef = useRef({ player: true, enemy: true });
  const [autoBattle, setAutoBattle] = useState(false);
  const [speedMultiplier, setSpeedMultiplier] = useState(1); // 1 | 2
  const [battleCompleted, setBattleCompleted] = useState(false);
  const canPlanCampaign = stage.mode === 'Tactics' && !!stage.chapterId && tacticsTerrainState?.vertical === false
    && engineRef.current?.activeUnitType === 'hero' && !autoBattle && !battleCompleted;
  const campaignPlanOpen = canPlanCampaign && campaignPlanTurn === engineRef.current?.turnSerial;
  useCombatTerrainMenuBounds(canvasRef,
    stage.mode === 'Tactics' && (tacticsTerrainState?.vertical || campaignPlanOpen) && !battleCompleted,
    bossState?.currentHp > 0);
  const [battleResult, setBattleResult] = useState(null);
  const [battleSummary, setBattleSummary] = useState(null);
  const [battleAnomaly, setBattleAnomaly] = useState(null);
  const [battlePickups, setBattlePickups] = useState([]);
  const [battleItemLog, setBattleItemLog] = useState(null);
  const [combatBooting, setCombatBooting] = useState(true);
  const [combatRuntimeError, setCombatRuntimeError] = useState(null);
  const [spriteBootStatus, setSpriteBootStatus] = useState(null);
  const [customFieldSuperState, setCustomFieldSuperState] = useState(customFieldSuperRef.current);
  const [customAssistState, setCustomAssistState] = useState(customAssistRef.current);
  const [customPresentation, setCustomPresentation] = useState(null);
  const [preMatchAnnouncement, setPreMatchAnnouncement] = useState(null);
  const preMatchCueRef = useRef(null);
  const [meleeInputMaps, setMeleeInputMaps] = useState(() => loadMeleeInputMaps());
  const meleeInputMapsRef = useRef(meleeInputMaps);
  meleeInputMapsRef.current = meleeInputMaps;
  
  const [activeSynergies, setActiveSynergies] = useState([]);
  // HUD updates must not rebuild the entire multi-universe roster each frame.
  const HEROES_DB = useMemo(() => [createPlayerHero(playerProfile), ...BASE_HEROES_DB].map(hero => {
    return applyPlayerAppearance(hero, heroSkins?.[hero.id], SKIN_CATALOG, {
      inventory, paletteId: heroPalettes?.[hero.id], level: heroLevels?.[hero.id],
      sourceLocked: Boolean(stage.sourceSceneId || (stage.incarnation && stage.enemyRosterExclusive))
    });
  }), [playerProfile, heroSkins, heroPalettes, heroLevels, inventory, stage.sourceSceneId, stage.incarnation, stage.enemyRosterExclusive]);
  const disabledHeroSet = new Set(disabledAssets.heroes || []);
  const disabledEnemySet = new Set(disabledAssets.enemies || []);
  const disabledGearSet = new Set(disabledAssets.gear || []);
  const hiddenUniverseSet = new Set(hiddenUniverses || []);
  const battleConfig = customBattle || stage.customBattle || null;
  // Campaign owns only visuals. A custom battle keeps its own rules and support.
  const presentation = useMemo(() => {
    if (battleConfig) return battleConfig.cosmetics;
    if (!anchorCollection || stage.nonCombatTrial || !supportsGameCanvasCosmeticPresentation(stage.mode)) return null;
    return campaignVisuals(anchorCollection, hiddenUniverses);
  }, [battleConfig, anchorCollection, stage.mode, stage.nonCombatTrial, hiddenUniverses]);
  battleCompletedRef.current = battleCompleted;

  useEffect(() => {
    if (externalSessionPaused) setActiveDrawer(null);
  }, [externalSessionPaused]);

  const submitBattleExit = (result, report = {}) => (
    completionGateRef.current.submit(result, report, onBattleEnd)
  );
  const requestPause = () => {
    if (battleCompletedRef.current) return;
    setActiveDrawer(onPauseRequest ? null : 'controls');
    onPauseRequest?.();
  };

  const handleMeleeRemap = (side, slot, code) => {
    setMeleeInputMaps(previous => saveMeleeInputMaps(
      replaceMeleeBinding(previous, side, slot, code)
    ));
  };

  const handleResetMeleeInputs = () => {
    setMeleeInputMaps(saveMeleeInputMaps(createDefaultMeleeInputMaps()));
  };

  const handleMeleeTouchAction = (slot, phase, source) => {
    const held = meleeTouchHeldRef.current.player;
    const pending = meleeTouchHeldRef.current.pendingPresses;
    // Keep legacy action-only callers while separating every physical owner.
    const owner = `${slot}:${typeof source === 'string' && source ? source : 'legacy'}`;
    if (phase === 'down') {
      // A tap can begin and end between simulation steps. Preserve a single
      // press for one-shot actions without latching movement, guard or charge.
      if (held.hold(owner, slot) && ['jump', 'attackLight', 'special', 'taunt', 'climb', 'drop', 'ledgeAttack'].includes(slot)) {
        pending.set(owner, slot);
      }
    } else if (held.release(owner) && phase === 'cancel') {
      pending.delete(owner);
      // Only cancelling the final touch owner terminates its charge source.
      // A stale lost-capture callback must not cancel a later independent hold.
      if (slot === 'chargedAttack' && !held.snapshot().chargedAttack) meleeTouchCancelVersionRef.current.player++;
    }
  };

  const clearMeleeControls = () => {
    engineRef.current?.clearMeleeInputState?.('player');
    engineRef.current?.clearMeleeInputState?.('cpu');
    keysPressed.current = {};
    meleePressedCodesRef.current.clear();
    meleePreviousInputRef.current = { player: null, cpu: null };
    meleeTouchHeldRef.current.player.clear();
    meleeTouchHeldRef.current.cpu.clear();
    meleeTouchHeldRef.current.pendingPresses.clear();
    meleeTouchCancelVersionRef.current = { player: 0, cpu: 0 };
    meleeGamepadInputRef.current.player.reset();
    meleeGamepadInputRef.current.cpu.reset();
    // Require a fresh shoulder-button press after a pause or focus change.
    rpgSummonGamepadHeldRef.current = { player: true, enemy: true };
  };

  // Une pause pilotee par le shell vide les controles sans reconstruire le moteur.
  useEffect(() => {
    sessionPausedRef.current = sessionPaused;
    simulationClockRef.current?.reset();
    engineRef.current?.setPaused?.(sessionPaused || document.hidden);
    if (!sessionPaused) return;
    clearMeleeControls();
    tacticsCameraPointerRef.current = {
      active: false,
      pointerId: null,
      lastClientX: 0,
      lastClientY: 0,
      travel: 0,
      moved: false
    };
    suppressTacticsClickRef.current = false;
  }, [sessionPaused]);
  const rpgTargetingPaused = Boolean(rpgTargeting && rpgTargetingWait);
  useEffect(() => {
    simulationClockRef.current?.reset();
  }, [rpgTargetingPaused]);
  const arenaStage = ['Smash', 'Tactics'].includes(stage.mode) && hiddenUniverseSet.has(stage.universe)
    ? { ...stage, forceBaseArena: true, dlcSuppressedArena: true }
    : stage;
  const getEnemyAdminKey = (universe, enemy) => `${universe}::${enemy?.name || 'unknown'}`;

  const syncBattlePickups = (nextPickups) => {
    battlePickupsRef.current = nextPickups;
    setBattlePickups(nextPickups);
  };

  const clearManagedTimer = (timerRef) => {
    if (timerRef.current === null) return;
    window.clearTimeout(timerRef.current);
    timerRef.current = null;
  };

  const scheduleBattleItemLogClear = (durationMs) => {
    clearManagedTimer(battleItemLogTimerRef);
    const timerId = window.setTimeout(() => {
      if (battleItemLogTimerRef.current !== timerId) return;
      battleItemLogTimerRef.current = null;
      setBattleItemLog(null);
    }, durationMs);
    battleItemLogTimerRef.current = timerId;
  };

  const scheduleBattleAnomalyClear = (durationMs) => {
    clearManagedTimer(battleAnomalyTimerRef);
    const timerId = window.setTimeout(() => {
      if (battleAnomalyTimerRef.current !== timerId) return;
      battleAnomalyTimerRef.current = null;
      setBattleAnomaly(null);
    }, durationMs);
    battleAnomalyTimerRef.current = timerId;
  };

  const countNewKnockouts = (camp, actors) => {
    const actorStates = knockoutActorStateRef.current[camp];
    let knockouts = 0;
    actors.forEach(actor => {
      const alive = actor.currentHp > 0;
      const wasAlive = actorStates.has(actor) ? actorStates.get(actor) : alive;
      if (wasAlive && !alive) knockouts++;
      actorStates.set(actor, alive);
    });
    return knockouts;
  };

  const createStagePickups = (currentStage) => {
    if (currentStage.disableItems || currentStage.customBattle?.items === false) return [];
    const pool = getBattleItemPoolForStage(currentStage);
    const tiers = ['pickup', 'pickup', 'pickup', 'summon', 'ultimate'];
    const smashPositions = currentStage.mode === 'Smash'
      ? getSmashPickupPositions(arenaStage, canvasRef.current?.width || 760, canvasRef.current?.height || 360)
      : null;
    const tacticsPositions = currentStage.mode === 'Tactics'
      ? getTacticsPickupPositions(arenaStage)
      : null;
    const positions = currentStage.mode === 'Tactics'
      ? tacticsPositions
      : smashPositions || [
        { x: 170, y: 218 },
        { x: 305, y: 146 },
        { x: 442, y: 218 },
        { x: 640, y: 178 },
        { x: 520, y: 300 }
      ];
    const resolvedPositions = currentStage.mode === 'Tactics' && engineRef.current
      ? positions.map(pos => ({
        ...pos,
        ...engineRef.current.gridToScreen(pos.gridX, pos.gridY, true, pos.surfaceId)
      }))
      : positions;

    return tiers.map((tier, index) => {
      const tierPool = pool.filter(item => item.tier === tier);
      const stageSeed = getStableNumericSeed(currentStage.id);
      const item = tierPool[(stageSeed + index) % Math.max(1, tierPool.length)] || pool[index % Math.max(1, pool.length)];
      const fallbackPosition = resolvedPositions[index]
        || resolvedPositions[resolvedPositions.length - 1]
        || { x: 170 + index * 70, y: currentStage.mode === 'Tactics' ? 250 : 218 };
      return item ? { ...item, ...fallbackPosition, pickupId: `${item.id}_${index}`, used: false } : null;
    }).filter(Boolean);
  };

  const spawnBattleItemDrop = (engine, animTime) => {
    if (stage.disableItems || !engine || battlePickupsRef.current.filter(item => !item.used).length >= 8) return;
    const pool = battleItemPoolRef.current.length ? battleItemPoolRef.current : getBattleItemPoolForStage(stage);
    const tierRoll = animTime % 10;
    const tier = tierRoll === 0 ? 'ultimate' : tierRoll <= 2 ? 'summon' : 'pickup';
    const tierPool = pool.filter(item => item.tier === tier);
    const stageSeed = getStableNumericSeed(stage.id);
    const item = tierPool[(animTime + stageSeed) % Math.max(1, tierPool.length)] || pool[(animTime + stageSeed) % Math.max(1, pool.length)];
    if (!item) return;
    const arenaPickups = stage.mode === 'Smash' && engine.arena?.pickups?.length ? engine.arena.pickups : null;
    const tacticsPickups = stage.mode === 'Tactics'
      ? getTacticsPickupPositions(arenaStage).map(pos => ({
        ...pos,
        ...engine.gridToScreen(pos.gridX, pos.gridY, true, pos.surfaceId)
      }))
      : null;
    const dropPos = arenaPickups
      ? arenaPickups[(animTime + battlePickupsRef.current.length) % arenaPickups.length]
      : tacticsPickups?.[(animTime + battlePickupsRef.current.length) % tacticsPickups.length] || null;
    const drop = {
      ...item,
      pickupId: `${item.id}_drop_${animTime}`,
      x: dropPos?.x || 90 + ((animTime * 37) % Math.max(180, engine.width - 180)),
      y: dropPos?.y || (stage.mode === 'RPG' ? 150 + ((animTime * 17) % 120) : 130 + ((animTime * 19) % 190)),
      used: false,
      drop: true
    };
    syncBattlePickups([...battlePickupsRef.current, drop]);
    engine.particles?.add(drop.x, drop.y, 0, -1, drop.color, 5, 36, 'text', 'DROP');
  };
  
  const autoBattleRef = useRef(autoBattle);
  autoBattleRef.current = autoBattle;
  const speedMultiplierRef = useRef(speedMultiplier);
  speedMultiplierRef.current = speedMultiplier;
  
  // Track if active Event Item has been activated this fight
  const [eventItemUsed, setEventItemUsed] = useState(false);
  const eventItemUsedRef = useRef(false);

  const BATTLE_ANOMALIES = [
    {
      id: 'cache',
      text: { fr: 'Cache instable: charge spéciale bonus.', en: 'Unstable cache: bonus special charge.' },
      color: '#ffeb3b'
    },
    {
      id: 'rift_burn',
      text: { fr: 'Surtension de faille: le boss subit des dégâts.', en: 'Rift surge: boss takes damage.' },
      color: '#ff4500'
    },
    {
      id: 'signal',
      text: { fr: 'Signal allié: boucliers renforcés.', en: 'Allied signal: shields reinforced.' },
      color: '#39c5bb'
    }
  ];

  const UNIVERSE_TO_STAGE_ID = {
    'Gears of War': 1, 'Halo': 2, 'Alien': 3, 'Predator': 4, 'Resident Evil': 5,
    'Silent Hill': 6, 'Dino Crisis': 7, 'The Matrix': 8, 'Stargate': 9, 'Half-Life': 10,
    'Portal': 11, 'Metal Gear': 12, 'Payday': 13, 'Vocaloid': 14, 'Yu-Gi-Oh': 15,
    'Guilty Gear': 16, 'BlazBlue': 17, 'Slender Man': 18, 'Chucky': 19, 'Hellraiser': 20,
    'Mass Effect': 21, 'Fallout': 22, 'Doom': 23, 'Unreal': 24, 'Harry Potter': 25,
    'Star Wars': 26, 'Le Cinquième Element': 27, 'Scary Movie': 28, 'Dead Space': 29,
    'Rick & Morty': 30, 'Digital Circus': 31, 'Digimon': 32, 'Saw': 33, 'Rosario + Vampire': 34,
    'Negima': 35, 'Ghost in the Shell': 36, 'Mad Max': 37
  };

  Object.assign(UNIVERSE_TO_STAGE_ID, EXPANDED_STAGE_ID_BY_UNIVERSE);

  // Map hero stats
  const getHeroStats = (hero) => {
    const lvl = heroLevels[hero.id] || 1;
    const multiplier = 1 + (lvl - 1) * 0.1;
    let stats = {
      hp: Math.round(hero.stats.hp * multiplier),
      atk: Math.round(hero.stats.atk * multiplier),
      def: Math.round(hero.stats.def * multiplier),
      spd: Math.round(hero.stats.spd * (1 + (lvl - 1) * 0.03))
    };

    // 1. Universe completion passive stat bonus (+5% all stats)
    const ustageId = UNIVERSE_TO_STAGE_ID[hero.universe];
    if (ustageId && completedStages && completedStages.includes(ustageId)) {
      stats.hp = Math.round(stats.hp * 1.05);
      stats.atk = Math.round(stats.atk * 1.05);
      stats.def = Math.round(stats.def * 1.05);
      stats.spd = Math.round(stats.spd * 1.05);
    }

    // 2. Deployed Synergy multipliers
    const squadCats = activeTeam
      .map(id => HEROES_DB.find(h => h.id === id))
      .filter(h => h && !disabledHeroSet.has(h.id) && !hiddenUniverseSet.has(h.universe))
      .map(h => h.category || '');
    const activeCatsCount = squadCats.reduce((acc, c) => {
      acc[c] = (acc[c] || 0) + 1;
      return acc;
    }, {});
    const synergyActive = activeCatsCount[hero.category] >= 2;
    if (synergyActive) {
      if (hero.category === 'marine') stats.hp = Math.round(stats.hp * 1.25);
      if (hero.category === 'slayer') stats.atk = Math.round(stats.atk * 1.20);
      if (hero.category === 'horror') stats.spd = Math.round(stats.spd * 1.15);
      if (hero.category === 'hacker') stats.spd = Math.round(stats.spd * 1.20);
      if (hero.category === 'tactical') stats.def = Math.round(stats.def * 1.20);
    }

    const factionTeamUniverses = activeTeam
      .map(id => HEROES_DB.find(h => h.id === id))
      .filter(h => h && !disabledHeroSet.has(h.id) && !hiddenUniverseSet.has(h.universe))
      .map(h => h.universe);
    stats = applyFactionBonuses(stats, {
      teamUniverses: factionTeamUniverses,
      heroUniverse: hero.universe,
      stage,
      reputationProgress
    }).stats;

    // 3. Talent Mod boosts
    if (heroTalents && heroTalents[hero.id]) {
      const talent = heroTalents[hero.id];
      if (talent === 'incendiary') stats.atk = Math.round(stats.atk * 1.10);
      if (talent === 'vanguard') stats.def = Math.round(stats.def * 1.15);
      if (talent === 'survival_instinct') stats.hp = Math.round(stats.hp * 1.20);
      if (talent === 'critical_edge') stats.atk = Math.round(stats.atk * 1.20);
      if (talent === 'hyper_velocity') stats.spd = Math.round(stats.spd * 1.15);
      if (talent === 'atb_overdrive') stats.spd = Math.round(stats.spd * 1.20);
      if (talent === 'guardian_plates') stats.hp = Math.round(stats.hp * 1.20);
    }

    // 4. Add equipped gear boosts
    const gearId = equippedGear[hero.id];
    if (gearId) {
      const isUpgraded = gearId.endsWith('_plus');
      const baseGearId = isUpgraded ? gearId.replace('_plus', '') : gearId;
      const gear = EQUIP_ITEMS_DB.find(it => it.id === baseGearId)
        || getSpecialEventRewardById(baseGearId);
      if (gear && gear.boost && !disabledGearSet.has(baseGearId) && !hiddenUniverseSet.has(gear.universe)) {
        const factor = isUpgraded ? 2 : 1;
        if (gear.boost.hp) stats.hp += gear.boost.hp * factor;
        if (gear.boost.atk) stats.atk += gear.boost.atk * factor;
        if (gear.boost.def) stats.def += gear.boost.def * factor;
        if (gear.boost.spd) stats.spd += gear.boost.spd * factor;
      }
    }

    if (stage.modifier?.heroDef) {
      stats.def = Math.round(stats.def * stage.modifier.heroDef);
    }
    if (stage.modifier?.heroAtk) {
      stats.atk = Math.round(stats.atk * stage.modifier.heroAtk);
    }
    if (collectionBonusCount > 0) {
      const collectionFactor = 1 + Math.min(0.3, collectionBonusCount * 0.02);
      stats.hp = Math.round(stats.hp * collectionFactor);
      stats.atk = Math.round(stats.atk * collectionFactor);
      stats.def = Math.round(stats.def * collectionFactor);
      stats.spd = Math.round(stats.spd * collectionFactor);
    }
    if (stage.arcaAdaptation) {
      stats.hp = Math.round(stats.hp * 1.05);
    }
    if ((stage.heroInstability?.[hero.id] || 0) > 0) {
      stats.hp = Math.max(1, Math.round(stats.hp * 0.95));
      stats.atk = Math.max(1, Math.round(stats.atk * 0.95));
      stats.def = Math.max(1, Math.round(stats.def * 0.95));
      stats.spd = Math.max(1, Math.round(stats.spd * 0.95));
    }
    return stats;
  };

  const getEnemiesData = () => {
    const hunt=huntPlan(arenaStage);
    if(hunt)return huntEnemy(hunt,1,lang);
    const fault=suturePlan(arenaStage);
    if (fault) return sutureOpponents(fault,lang);
    if (stage.nonCombatTrial) {
      return {
        monsters: [],
        bosses: [],
        worldBoss: null,
        customRoster: [],
        finalePolicy: stage.finalePolicy || stage.nonCombatTrial.policy || null,
        nonCombatTrial: stage.nonCombatTrial
      };
    }
    if (battleConfig?.enemyData) {
      const cloneList = list => (Array.isArray(list) ? list.map(enemy => ({ ...enemy })) : []);
      const monsters = cloneList(battleConfig.enemyData.monsters);
      const bosses = cloneList(battleConfig.enemyData.bosses);
      const customRoster = cloneList(battleConfig.enemyData.customRoster);
      return {
        ...battleConfig.enemyData,
        monsters: monsters.length ? monsters : customRoster,
        bosses: bosses.length ? bosses : customRoster.map(enemy => ({ ...enemy, isBoss: true })),
        customRoster,
        worldBoss: battleConfig.enemyData.worldBoss ? { ...battleConfig.enemyData.worldBoss } : null
      };
    }
    const sourceUniverse = stage.finalGameBoss ? 'Matrix' : stage.universe;
    const filterEnemyList = (universe, list) => list.filter(enemy => !disabledEnemySet.has(getEnemyAdminKey(universe, enemy)));
    const scaleEnemy = (enemy, isBoss = false) => {
      const modifier = stage.modifier || {};
      return {
        ...preserveEnemySpriteIdentity(enemy, sourceUniverse),
        universe: sourceUniverse,
        hp: Math.round(enemy.hp * (isBoss ? (modifier.bossHp || 1) : 1)),
        atk: Math.round(enemy.atk * (modifier.enemyAtk || 1)),
        spd: Math.round(enemy.spd * (modifier.enemySpd || 1))
      };
    };
    const fallbackEnemy = (universe, isBoss = false) => ({
      name: isBoss ? 'Nexus Residue Sentinel' : 'Nexus Residue',
      universe,
      hp: isBoss ? 420 : 80,
      atk: isBoss ? 22 : 10,
      def: isBoss ? 12 : 5,
      spd: isBoss ? 6 : 8,
      color: '#39c5bb'
    });
    const ensureList = (universe, list, isBoss = false) => (
      list.length ? list : [fallbackEnemy(universe, isBoss)]
    );

    // A native sector needs its full pool to select the named commander.
    // Fused encounters still contribute one boss per source universe.
    const localSector = stage.mode === 'Tactics' && stage.sourceUniverses?.length === 1
      && usesLocalTacticsRoster(stage, getTacticsBattlefield(arenaStage));
    if (stage.sourceUniverses?.length && !localSector) {
      const fusedMonsters = stage.sourceUniverses.flatMap(universe =>
        filterEnemyList(universe, getMonstersForUniverse(universe)).slice(0, 2).map(enemy => scaleEnemy({ ...enemy, universe }))
      );
      const fusedBosses = stage.sourceUniverses.flatMap(universe =>
        filterEnemyList(universe, getBossesForUniverse(universe)).slice(0, 1).map(enemy => scaleEnemy({ ...enemy, universe }, true))
      );
      const primaryBoss = getWorldBossForUniverse(stage.universe);
      const finalePolicy = stage.finalePolicy || getFinalePolicyForUniverse(stage.universe);
      const baseMonsters = ensureList(stage.universe, filterEnemyList(stage.universe, getMonstersForUniverse(stage.universe)));
      const baseBosses = ensureList(stage.universe, filterEnemyList(stage.universe, getBossesForUniverse(stage.universe)), true);
      return {
        monsters: fusedMonsters.length ? fusedMonsters : baseMonsters.map(enemy => scaleEnemy(enemy)),
        bosses: fusedBosses.length ? fusedBosses : baseBosses.map(enemy => scaleEnemy(enemy, true)),
        finalePolicy,
        worldBoss: primaryBoss
          ? (disabledEnemySet.has(getEnemyAdminKey(stage.universe, primaryBoss))
              ? scaleEnemy(fallbackEnemy(stage.universe, true), true)
              : scaleEnemy({
                  ...preserveEnemySpriteIdentity(primaryBoss, stage.universe),
                  name: stage.bossName || primaryBoss.name,
                  hp: Math.round((primaryBoss.hp || 1000) * 1.18),
                  atk: Math.round((primaryBoss.atk || 20) * 1.12)
                }, true))
          : null
      };
    }

    if (stage.finalGameBoss) {
      // Final Boss Stage
      return {
        monsters: ensureList('Matrix', filterEnemyList('Matrix', getMonstersForUniverse('Matrix'))).map(enemy => scaleEnemy(enemy)),
        bosses: ensureList('Matrix', filterEnemyList('Matrix', getBossesForUniverse('Matrix')), true).map(enemy => scaleEnemy(enemy, true)),
        worldBoss: scaleEnemy(getFinalGameBoss(), true)
      };
    }
    const monsters = ensureList(stage.universe, filterEnemyList(stage.universe, getMonstersForUniverse(stage.universe)));
    const bosses = ensureList(stage.universe, filterEnemyList(stage.universe, getBossesForUniverse(stage.universe)), true);
    const universeWorldBoss = getWorldBossForUniverse(stage.universe);
    const worldBoss = universeWorldBoss
      ? (disabledEnemySet.has(getEnemyAdminKey(stage.universe, universeWorldBoss))
          ? fallbackEnemy(stage.universe, true)
          : universeWorldBoss)
      : null;
    const finalePolicy = stage.finalePolicy || getFinalePolicyForUniverse(stage.universe);
    const resolvedEnemyData = resolveStageEnemyData({
      stage,
      monsters,
      bosses,
      worldBoss,
      fallbackMonster: fallbackEnemy(stage.universe),
      fallbackBoss: fallbackEnemy(stage.universe, true)
    });
    return {
      monsters: resolvedEnemyData.monsters.map(enemy => scaleEnemy(enemy)),
      bosses: resolvedEnemyData.bosses.map(enemy => scaleEnemy(enemy, true)),
      finalePolicy,
      worldBoss: resolvedEnemyData.worldBoss
        ? scaleEnemy(resolvedEnemyData.worldBoss, true)
        : null
    };
  };

  const flattenEnemiesData = (enemyData) => {
    if (Array.isArray(enemyData)) return enemyData;
    if (!enemyData || typeof enemyData !== 'object') return [];
    return [
      ...(Array.isArray(enemyData.monsters) ? enemyData.monsters : []),
      ...(Array.isArray(enemyData.bosses) ? enemyData.bosses : []).map(enemy => ({ ...enemy, isBoss: true })),
      ...(enemyData.worldBoss ? [{ ...enemyData.worldBoss, isBoss: true, isWorldBoss: true }] : [])
    ];
  };

  const drawBattleItemPickup = (ctx, item, animTime) => {
    if (item.used) return;
    const pulse = 1 + Math.sin(animTime * 0.08 + item.x) * 0.12;
    const size = item.tier === 'ultimate' ? 18 : item.tier === 'summon' ? 15 : 12;
    const label = item.tier === 'ultimate' ? 'ULT' : item.tier === 'summon' ? 'PNJ' : item.role.slice(0, 3).toUpperCase();

    ctx.save();
    ctx.translate(item.x, item.y);
    ctx.rotate(animTime * 0.025);
    ctx.fillStyle = 'rgba(0,0,0,0.72)';
    ctx.strokeStyle = item.color;
    ctx.lineWidth = 2;
    ctx.shadowColor = item.color;
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.moveTo(0, -size * pulse);
    ctx.lineTo(size * pulse, 0);
    ctx.lineTo(0, size * pulse);
    ctx.lineTo(-size * pulse, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.restore();

    const iconDrawn = drawItemIcon(ctx, item.x, item.y, item, animTime, size * 1.72);
    if (!iconDrawn) {
      ctx.save();
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 8px Share Tech Mono, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(label, item.x, item.y + 3);
      ctx.restore();
    }
  };

  const hasSymmetricBattleItemEffect = effect => (
    ['damage', 'summonDamage', 'ultimateDamage', 'heal', 'shield', 'charge']
      .some(key => Number(effect?.[key]) > 0)
  );

  const resolveBattleItemSides = (engine, requestedSide = 'player') => {
    const opponentTriggered = requestedSide === 'opponent'
      && battleConfig?.opponentControl === 'p2';
    const allies = opponentTriggered ? engine?.enemies || [] : engine?.heroes || [];
    const targets = opponentTriggered ? engine?.heroes || [] : engine?.enemies || [];
    const activeAlly = opponentTriggered
      ? stage.mode === 'Smash'
        ? engine.getActiveOpponent?.()
        : stage.mode === 'RPG'
          ? engine.getSelectedEnemy?.()
          : engine.activeUnitType === 'enemy'
            ? engine.activeUnit
            : allies.find(actor => actor.currentHp > 0)
      : stage.mode === 'Smash'
        ? engine.getActiveHero?.()
        : stage.mode === 'RPG'
          ? engine.getSelectedHero?.()
          : engine.activeUnitType === 'hero'
            ? engine.activeUnit
            : allies.find(actor => actor.currentHp > 0);

    return {
      allies,
      targets,
      activeAlly,
      opponentTriggered,
      resolvedSide: opponentTriggered ? 'opponent' : 'player'
    };
  };

  const damageActorsByBattleItem = (engine, actors, amount, color, label) => {
    if (!Array.isArray(actors) || Number(amount) <= 0) return;
    actors.forEach(actor => {
      if (actor.currentHp > 0) {
        const bossFactor = actor.isBoss ? 1.25 : 1;
        applyEncounterOrDirectDamage(engine, actor, Math.round(Number(amount) * bossFactor), { kind: 'battle-item', absorbBattleItemShield: true });
        engine.particles?.add(actor.x || 360, (actor.y || 160) - 14, 0, -1, color, 6, 32, 'spark');
      }
    });
    engine.particles?.add(engine.width * 0.5, engine.height * 0.28, 0, -1, color, 4, 52, 'text', label);
  };

  const supportActorsByBattleItem = (engine, actors, activeActor, effect, color) => {
    if (!Array.isArray(actors)) return;
    actors.forEach(actor => {
      if (actor.currentHp <= 0) return;
      if (effect.heal) applyCombatHealing(actor, Number(effect.heal));
      if (effect.shield) grantBattleItemShield(actor, effect.shield);
      if (effect.charge && typeof actor.specialCharge === 'number') {
        const charge = actor === activeActor ? Number(effect.charge) : Math.ceil(Number(effect.charge) * 0.45);
        actor.specialCharge = Math.min(100, actor.specialCharge + charge);
      }
      engine.particles?.add(actor.x || 120, (actor.y || 180) - 18, 0, -1, color, 4, 26, 'spark');
    });
  };

  const activateBattleItem = (pickup, source = 'manual', requestedSide = 'player') => {
    if (engineRef.current?.getTargetingState?.() || engineRef.current?.isSummonSceneActive?.()) return false;
    if (sessionPausedRef.current) return;
    if (!pickup || pickup.used || !engineRef.current || battleCompletedRef.current) return;
    const engine = engineRef.current;
    if (stage.mode === 'Smash' && engine.isMatchInputLocked?.()) return;
    const effect = pickup.effect || {};
    const color = pickup.color || '#39c5bb';
    const {
      allies,
      targets,
      activeAlly,
      opponentTriggered,
      resolvedSide
    } = resolveBattleItemSides(engine, requestedSide);
    const symmetricEffect = hasSymmetricBattleItemEffect(effect);
    // Unknown/neutral catalogue entries cannot consume a turn or a pickup.
    if (!symmetricEffect) return false;
    const receipt = battleItemReceipt(allies, targets);

    if (stage.mode === 'RPG') {
      if (!activeAlly || activeAlly.currentHp <= 0 || activeAlly.atb < 100) {
        setBattleItemLog({
          id: pickup.pickupId,
          color,
          text: lang === 'fr'
            ? 'Commande RPG indisponible: attends que le combattant actif ait son ATB pleine.'
            : 'RPG command unavailable: wait until the active fighter has full ATB.'
        });
        scheduleBattleItemLogClear(2600);
        sound.playSfx('click');
        return;
      }
      activeAlly.atb = 0;
      activeAlly.state = pickup.tier === 'ultimate' ? 'attack' : 'defense';
      activeAlly.stateTimer = pickup.tier === 'ultimate' ? 34 : 22;
    }
    if (
      stage.mode === 'Tactics'
      && !engine.applyTacticalBattleItem?.(
        pickup,
        source,
        resolvedSide === 'opponent' ? 'enemy' : 'hero'
      )
    ) return;

    const nextPickups = battlePickupsRef.current.map(item =>
      item.pickupId === pickup.pickupId
        ? { ...item, used: true, source, triggerSide: resolvedSide }
        : item
    );
    syncBattlePickups(nextPickups);

    if (stage.mode !== 'Tactics') {
      if (effect.damage) damageActorsByBattleItem(engine, targets, effect.damage, color, 'ITEM HIT');
      if (effect.summonDamage) damageActorsByBattleItem(engine, targets, effect.summonDamage, color, 'ASSIST');
      if (effect.ultimateDamage) damageActorsByBattleItem(engine, targets, effect.ultimateDamage, color, 'ULTIMATE');
      supportActorsByBattleItem(engine, allies, activeAlly, effect, color);
    }
    if (stage.mode === 'Smash' && typeof engine.itemTriggers === 'number') {
      engine.itemTriggers++;
    }

    const side = battleConfig?.opponentControl === 'p2' ? (opponentTriggered ? 2 : 1) : null;
    setBattleItemLog({ id: pickup.pickupId, color, text: receipt(pickup, lang, side) });
    scheduleBattleItemLogClear(4200);
    sound.playSfx(pickup.tier === 'ultimate' ? 'levelup' : pickup.tier === 'summon' ? 'portal' : 'confirm');
  };

  const activateFirstBattleItem = () => {
    const next = battlePickupsRef.current.find(item => !item.used);
    activateBattleItem(next, 'shortcut');
  };

  const activateTacticalPickupAtCell = (gridX, gridY, surfaceId = null, side = engineRef.current?.activeUnitType) => {
    const pickup = battlePickupsRef.current.find(item => isTacticsPickupAtSurface(item, gridX, gridY, surfaceId));
    if (!pickup) return false;
    const triggerSide = battleConfig?.opponentControl === 'p2'
      && side === 'enemy'
      ? 'opponent'
      : 'player';
    activateBattleItem(pickup, 'tactics-step', triggerSide);
    return true;
  };

  const checkBattleItemPickupCollision = (engine) => {
    if (stage.mode !== 'Smash' || !engine?.getActiveHero) return;
    const activeHero = engine.getActiveHero();
    const candidates = activeHero?.currentHp > 0
      ? [{ actor: activeHero, side: 'player' }]
      : [];
    if (battleConfig?.opponentControl === 'p2') {
      const activeOpponent = engine.getActiveOpponent?.();
      if (activeOpponent?.currentHp > 0) {
        candidates.push({ actor: activeOpponent, side: 'opponent' });
      }
    }
    if (!candidates.length) return;

    battlePickupsRef.current.forEach(item => {
      if (item.used) return;
      const collision = candidates
        .map(candidate => ({
          ...candidate,
          distance: Math.hypot(
            (candidate.actor.x || 0) - item.x,
            (candidate.actor.y || 0) - item.y
          )
        }))
        .filter(candidate => candidate.distance < 34)
        .sort((a, b) => a.distance - b.distance)[0];
      if (collision) activateBattleItem(item, 'pickup', collision.side);
    });
  };

  const showCustomPresentation = (type, cosmetic, side = 'player', durationMs = 1200) => {
    if (!cosmetic) return;
    clearManagedTimer(customPresentationTimerRef);
    setCustomPresentation({
      id: `${type}-${side}-${Date.now()}`,
      type,
      side,
      cosmetic
    });
    const timerId = window.setTimeout(() => {
      if (customPresentationTimerRef.current !== timerId) return;
      setCustomPresentation(null);
      customPresentationTimerRef.current = null;
    }, Math.max(500, durationMs));
    customPresentationTimerRef.current = timerId;
  };

  const activateCustomAssist = (side = 'player') => {
    if (engineRef.current?.getTargetingState?.() || engineRef.current?.isSummonSceneActive?.()) return false;
    if (sessionPausedRef.current) return false;
    const assist = battleConfig?.cosmetics?.npcAssist;
    const engine = engineRef.current;
    if (stage.mode === 'Smash' && engine?.isMatchInputLocked?.()) return false;
    if (side === 'opponent' && battleConfig?.opponentControl !== 'p2') return false;
    const {
      allies: alliedActors,
      targets: targetActors,
      activeAlly,
      resolvedSide
    } = resolveBattleItemSides(engine, side);
    const sideState = customAssistRef.current[resolvedSide];
    if (!assist || !engine || battleCompletedRef.current || sideState.used) return false;
    const attacker = activeAlly || alliedActors.find(actor => actor.currentHp > 0);
    if (!attacker || attacker.currentHp <= 0) return false;
    const effect = assist.effect || {};
    const color = assist.color || '#39c5bb';
    const damage = Math.max(0, Math.round(Number(effect.damage) || 0));
    sideState.used = true;

    alliedActors?.forEach(actor => {
      if (actor.currentHp <= 0) return;
      const maxHp = actor.maxHp || actor.stats?.hp || actor.hp || actor.currentHp;
      applyCombatHealing(actor, Math.max(0, Math.round(maxHp * (effect.healRatio || 0))));
      engine.particles?.add(actor.x || engine.width * 0.24, (actor.y || engine.height / 2) - 16, 0, -1, color, 5, 28, 'spark');
    });
    targetActors?.forEach(actor => {
      if (actor.currentHp <= 0 || damage <= 0) return;
      if (stage.mode === 'RPG') {
        engine.applyDamage(attacker, actor, damage);
      } else if (stage.mode === 'Tactics') {
        engine.applyDamage(attacker, actor, damage, null, { actionType: 'simple' });
      } else if (stage.mode === 'Smash') {
        engine.applyDamage(attacker, actor, damage, 10);
      }
    });

    customAssistRef.current = {
      ...customAssistRef.current,
      [resolvedSide]: { ...sideState }
    };
    setCustomAssistState({
      player: { ...customAssistRef.current.player },
      opponent: { ...customAssistRef.current.opponent }
    });
    showCustomPresentation(
      'assist',
      assist,
      resolvedSide,
      assist.visual?.durationMs || 1300
    );
    setBattleItemLog({
      id: `custom-assist-${resolvedSide}`,
      color,
      text: `${resolvedSide === 'opponent' ? 'P2 — ' : 'P1 — '}${assist.name?.[lang] || assist.name?.fr || 'NPC Assist'}`
    });
    scheduleBattleItemLogClear(3600);
    sound.playSfx('portal');
    sound.playSfx('confirm');
    return true;
  };

  const activateCustomFieldSuper = (side = 'player') => {
    if (engineRef.current?.getTargetingState?.() || engineRef.current?.isSummonSceneActive?.()) return false;
    if (sessionPausedRef.current) return false;
    const fieldSuper = battleConfig?.fieldSuper;
    const engine = engineRef.current;
    if (stage.mode === 'Smash' && engine?.isMatchInputLocked?.()) return false;
    const resolvedSide = side === 'opponent' ? 'opponent' : 'player';
    const sideState = customFieldSuperRef.current[resolvedSide];
    if (!fieldSuper || !engine || battleCompletedRef.current || sideState.used || sideState.charge < 100) return false;
    const alliedActors = resolvedSide === 'player' ? engine.heroes : engine.enemies;
    const targetActors = resolvedSide === 'player' ? engine.enemies : engine.heroes;
    const effect = fieldSuper.effect || {};
    const color = fieldSuper.color || '#ffeb3b';
    sideState.used = true;
    sideState.charge = 0;
    alliedActors?.forEach(actor => {
      if (actor.currentHp <= 0) return;
      const maxHp = actor.maxHp || actor.stats?.hp || actor.hp || actor.currentHp;
      applyCombatHealing(actor, Math.round(maxHp * (effect.healRatio || 0)));
    });
    targetActors?.forEach(actor => {
      if (actor.currentHp <= 0) return;
      applyEncounterOrDirectDamage(engine, actor, Math.round(effect.damage || 36), { kind: 'field-super' });
      engine.particles?.add(actor.x || engine.width / 2, (actor.y || engine.height / 2) - 18, 0, -1, color, 8, 36, 'spark');
    });
    engine.particles?.add(
      engine.width / 2,
      engine.height * 0.24,
      0,
      -1,
      color,
      5,
      72,
      'text',
      fieldSuper.name?.[lang] || fieldSuper.name?.fr || 'FIELD SUPER'
    );
    customFieldSuperRef.current = {
      ...customFieldSuperRef.current,
      [resolvedSide]: { ...sideState }
    };
    setCustomFieldSuperState({
      player: { ...customFieldSuperRef.current.player },
      opponent: { ...customFieldSuperRef.current.opponent }
    });
    setBattleItemLog({
      id: `field-super-${resolvedSide}`,
      color,
      text: `${resolvedSide === 'opponent' ? 'P2 — ' : ''}${fieldSuper.name?.[lang] || fieldSuper.name?.fr || 'Field Super'}`
    });
    scheduleBattleItemLogClear(3600);
    sound.playSfx('portal');
    sound.playSfx('special');
    return true;
  };

  useEffect(() => {
    clearManagedTimer(battleItemLogTimerRef);
    clearManagedTimer(battleAnomalyTimerRef);
    clearManagedTimer(customPresentationTimerRef);
    setCombatBooting(true);
    setCombatRuntimeError(null);
    setSpriteBootStatus(null);
    setBattleCompleted(false);
    setActiveDrawer(null);
    completionGateRef.current = createCombatCompletionGate();
    battleCompletedRef.current = false;
    setBattleResult(null);
    setBattleSummary(null);
    setBattleAnomaly(null);
    setBattleItemLog(null);
    setBossState(null);
    setTeamState([]);
    setOpponentState([]);
    setActiveOpponentId('');
    eventItemUsedRef.current = false;
    setEventItemUsed(false);
    keysPressed.current = {};
    lastAnomalyWaveRef.current = -1;
    bootClearedRef.current = false;
    battleCompletionHandledRef.current = false;
    knockoutActorStateRef.current = {
      heroes: new Map(),
      enemies: new Map()
    };
    customAssistRef.current = {
      player: { used: false },
      opponent: { used: false }
    };
    setCustomAssistState({
      player: { ...customAssistRef.current.player },
      opponent: { ...customAssistRef.current.opponent }
    });
    setCustomPresentation(null);
    setPreMatchAnnouncement(null);
    preMatchCueRef.current = null;
    customFieldSuperRef.current = {
      player: { charge: battleConfig?.fieldSuper ? 20 : 0, used: false },
      opponent: {
        charge: battleConfig?.fieldSuper && battleConfig?.opponentControl === 'p2' ? 20 : 0,
        used: false
      }
    };
    setCustomFieldSuperState({
      player: { ...customFieldSuperRef.current.player },
      opponent: { ...customFieldSuperRef.current.opponent }
    });
    const configuredBattleMusic = battleConfig?.battleMusic?.musicStage
      ? battleConfig.battleMusic
      : null;
    const configuredStageMusic = battleConfig?.stageMusic?.musicStage
      ? battleConfig.stageMusic
      : null;
    const configuredCombatMusic = configuredBattleMusic || configuredStageMusic;
    const battleMusicStage = configuredCombatMusic?.musicStage
      ? {
          ...configuredCombatMusic.musicStage,
          name: configuredCombatMusic.name?.[lang]
            || configuredCombatMusic.name?.fr
            || configuredCombatMusic.musicStage.name
        }
      : arenaStage;
    sound.playStageBgm(battleMusicStage, configuredCombatMusic?.state || 'battle');

    const enemyData = getEnemiesData();
    const enemyList = flattenEnemiesData(enemyData);
    let squadHeroes = activeTeam.map(id => {
      const base = HEROES_DB.find(h => h.id === id);
      if (!base || disabledHeroSet.has(base.id) || hiddenUniverseSet.has(base.universe)) return null;
      const scaledStats = getHeroStats(base);
      return {
        ...base,
        stats: scaledStats,
        archetypeSynergiesPrepared: true,
        talent: heroTalents[id] || null
      };
    }).filter(Boolean);
    if (squadHeroes.length === 0) {
      const anchor = HEROES_DB[0];
      squadHeroes = [{ ...anchor, stats: getHeroStats(anchor), archetypeSynergiesPrepared: true, talent: null }];
    }
    if (enemyList.length === 0 && !stage.nonCombatTrial && !resolveSourceScene(arenaStage)) {
      setCombatRuntimeError(lang === 'fr'
        ? 'Cette brèche ne peut pas être ouverte avec les adversaires disponibles. Retourne au Nexus pour choisir une autre mission.'
        : 'This breach cannot open with the available opponents. Return to the Nexus to choose another mission.');
      setCombatBooting(false);
      sound.stopBgm();
      return undefined;
    }
    const battleItemPool = stage.disableItems ? [] : getBattleItemPoolForStage(stage);
    const heroSpriteContext = stage.mode === 'Tactics' ? 'tactics' : stage.mode === 'Smash' ? 'melee' : 'rpg';
    const spriteSources = [
      ...squadHeroes.map(hero => getHeroSpriteSheetSrc(hero, heroSpriteContext)),
      ...enemyList.map(enemy => getSourceSceneEnemyPreloadOverride(arenaStage, squadHeroes, enemy)
        || getEnemySpriteSheetSrc(enemy)),
      ...[...squadHeroes, ...enemyList].map(hero => resolveCharacterAnimationAsset(hero)?.sheet),
      ...battleItemPool.flatMap(item => [getItemSpriteSrc(item), getFieldItemSpriteSrc(item)])
    ].filter(Boolean);
    setSpriteBootStatus(lang === 'fr'
      ? `Synchronisation de ${spriteSources.length} signatures visuelles…`
      : `Synchronizing ${spriteSources.length} visual signatures…`);
    preloadSpriteSheetSrcs(spriteSources);
    preloadCharacterSuperAssets([...squadHeroes, ...enemyList]);
    if (stage.mode === 'Smash') {
      squadHeroes.forEach(hero => preloadMeleeSpriteSheetSrcs(hero));
    }
    const activeCategoriesCount = squadHeroes.reduce((acc, h) => {
      acc[h.category] = (acc[h.category] || 0) + 1;
      return acc;
    }, {});
    const deployedUniverses = squadHeroes.map(hero => hero.universe);
    const activeFactionRuleIds = new Set(squadHeroes.flatMap(hero => (
      applyFactionBonuses({}, {
        teamUniverses: deployedUniverses,
        heroUniverse: hero.universe,
        stage,
        reputationProgress
      }).activeRules.map(rule => rule.id)
    )));
    const activeFactionSyns = FACTION_RULES
      .filter(rule => activeFactionRuleIds.has(rule.id))
      .map(rule => rule.id);
    const activeSyns = [...new Set([
      ...['marine', 'slayer', 'horror', 'hacker', 'tactical'].filter(cat => (activeCategoriesCount[cat] || 0) >= 2),
      ...activeFactionSyns
    ])];
    setActiveSynergies(activeSyns);
    if (activeSyns.length > 0) {
      sound.playSfx('levelup');
    }
    const particles = new ParticleSystem();
    const canvas = canvasRef.current;
    if (!canvas) {
      setCombatRuntimeError(lang === 'fr'
        ? 'Canvas de combat indisponible. Retourne au hub puis relance la breche.'
        : 'Combat canvas unavailable. Return to the hub and launch the breach again.');
      return undefined;
    }
    const width = canvas.width;
    const height = canvas.height;

    const handleBattleComplete = (result, summary = null) => {
      if (battleCompletionHandledRef.current || !completionGateRef.current.complete(result)) return;
      battleCompletionHandledRef.current = true;
      setActiveDrawer(null);
      battleCompletedRef.current = true;
      setBattleCompleted(true);
      setBattleResult(result);
      if(stage.glass?.mode==='tactics' && summary?.mode==='Tactics'){
        const glassReceipt=finishGlass({...stage.glass,party:engineRef.current.heroes.length},result,summary);
        if(glassReceipt)summary={...summary,glassReceipt};
      }
      setBattleSummary(summary);
      sound.stopBgm();
      onSessionComplete?.(result, summary);
    };

    // Non-combat trials deliberately bypass every combat engine: their
    // objective objects never become actors with health or attack values.
    if (stage.nonCombatTrial) {
      const trialStage = {
        ...stage,
        drawTrialHero: (ctx, hero, animTime) => drawPixelSprite(
          ctx,
          hero.x,
          hero.y,
          hero,
          animTime,
          hero.facing,
          72,
          'melee'
        )
      };
      engineRef.current = new EngineNonCombatTrial(width, height, squadHeroes, stage.finalePolicy || stage.nonCombatTrial, particles, (type) => sound.playSfx(type), handleBattleComplete, trialStage);
    } else if (stage.mode === 'Smash') {
      engineRef.current = new EngineSmash(width, height, squadHeroes, enemyData, particles, (type) => sound.playSfx(type), handleBattleComplete, arenaStage);
    } else if (stage.mode === 'RPG') {
      engineRef.current = new EngineRpg(width, height, squadHeroes, enemyData, particles, (type) => sound.playSfx(type), handleBattleComplete, arenaStage);
      engineRef.current.isFinalBoss = Boolean(stage.finalGameBoss);
    } else if (stage.mode === 'Tactics') {
      engineRef.current = new EngineTactics(width, height, squadHeroes, enemyData, particles,
        (type) => sound.playSfx(type), handleBattleComplete, arenaStage,
        ({ x, y, surfaceId, side }) => activateTacticalPickupAtCell(x, y, surfaceId, side));
      setTacticsTerrainState(engineRef.current.getTerrainViewState?.() || null);
      engineRef.current.isFinalBoss = Boolean(stage.finalGameBoss);
    }
    if (!engineRef.current) {
      setCombatRuntimeError(lang === 'fr'
        ? `Mode de combat non reconnu: ${stage.mode}.`
        : `Unknown combat mode: ${stage.mode}.`);
      sound.stopBgm();
      return undefined;
    }
    installSignatureDirector(engineRef.current, { mode: stage.mode, disabled: !!stage.nonCombatTrial });
    engineRef.current.setPaused?.(sessionPausedRef.current || document.hidden);
    engineRef.current.setTargetingWait?.(rpgTargetingWaitRef.current);
    setRpgTargeting(null);
    setRpgSummonCaption(null);
    if (stage.mode === 'Smash') {
      const initialPreMatch = engineRef.current.getPreMatchState?.(lang) || null;
      preMatchCueRef.current = initialPreMatch
        ? `${initialPreMatch.state}:${initialPreMatch.cueId}`
        : null;
      setPreMatchAnnouncement(initialPreMatch);
    }

    knockoutActorStateRef.current = {
      heroes: new Map((engineRef.current.heroes || []).map(actor => [
        actor,
        actor.currentHp > 0
      ])),
      enemies: new Map((engineRef.current.enemies || []).map(actor => [
        actor,
        actor.currentHp > 0
      ]))
    };
    battleItemPoolRef.current = battleItemPool;
    nextBattleItemDropRef.current = stage.mode === 'Tactics' ? 999999 : 520;
    syncBattlePickups(createStagePickups(stage));
    setBattleItemLog(null);
    sound.playSfx('portal');

    const handleKeyDown = (e) => {
      if (sessionPausedRef.current || document.hidden || e.defaultPrevented) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target?.tagName) || e.target?.isContentEditable || e.target?.closest?.('[data-combat-drawer].is-paused')) return;
      if ([' ', 'Enter'].includes(e.key) && e.target?.closest?.('button')) return;
      // A blur or pause clears ownership even if the physical key stays
      // down. Its auto-repeat must not recreate a command on return.
      if (stage.mode === 'Smash' && e.repeat && !meleePressedCodesRef.current.has(e.code)) {
        const maps = meleeInputMapsRef.current;
        const isBound = getMeleeActionsForCode(e.code, maps.player).length
          || (battleConfig?.opponentControl === 'p2' && getMeleeActionsForCode(e.code, maps.cpu).length);
        if (isBound) e.preventDefault();
        return;
      }
      const hunting=engineRef.current;
      if(hunting?.hunt && !hunting.targeting && !battleCompletedRef.current &&
        !e.altKey && !e.metaKey && !e.ctrlKey && !e.target?.closest?.('summary, a, [role="slider"]')){
        const pad=/^(?:Digit|Numpad)([1-3])$/.exec(e.code);
        if(pad){
          e.preventDefault();
          if(!e.repeat && hunting.hunt.pick(hunting,Number(pad[1])-1))setTeamState([...hunting.heroes]);
          return;
        }
      }
      if (stage.mode === 'RPG' && engineRef.current?.targeting && !battleCompletedRef.current
        && !e.altKey && !e.metaKey && !e.ctrlKey && !e.target?.closest?.('summary, a, [role="slider"]')) {
        const engine = engineRef.current;
        const digit = /^Digit([1-9])$/.exec(e.code)?.[1];
        const step = { ArrowLeft: -1, ArrowRight: 1 }[e.code];
        if (digit || step || e.code === 'Backspace' || e.code === 'Enter') {
          e.preventDefault();
          if (e.repeat) return;
          if (digit) {
            const target = engine.getTargetingState()?.eligibleTargets.find(unit => unit.shortcut === Number(digit));
            if (target) engine.selectTarget(target.id);
          } else if (step) engine.cycleTargeting(step);
          else if (e.code === 'Backspace') engine.cancelTargeting();
          else engine.confirmTargeting();
          setRpgTargeting(engine.getTargetingState());
          return;
        }
      }
      if (stage.mode === 'Tactics' && e.target === canvasRef.current && !e.repeat && !battleCompletedRef.current) {
        const engine = engineRef.current;
        const view = engine?.getTerrainViewState?.();
        if (view?.vertical) {
          if (e.code === 'Backspace' && (view.forecast?.arrivalGuard || view.forecast?.arrivalAim)) {
            e.preventDefault();
            engine.selectArrivalOrder('', view.selectedSurfaceId, view.turnSerial);
            setTacticsTerrainState(engine.getTerrainViewState());
            return;
          }
          const cursorStep = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.code];
          if (cursorStep) {
            e.preventDefault();
            const destination = getTacticsCursorDestination(
              engine.terrain, view.selectedSurface,
              ...cursorStep, id => engine.isTerrainSurfaceVisible(id)
            );
            if (destination) engine.selectTerrainSurface(destination.id);
            setTacticsTerrainState(engine.getTerrainViewState());
            return;
          }
          if (e.code === 'PageUp' || e.code === 'PageDown') {
            e.preventDefault();
            engine.cycleTerrainLevel?.(e.code === 'PageUp' ? 1 : -1);
            setTacticsTerrainState(engine.getTerrainViewState());
            return;
          }
          if (e.code === 'BracketLeft' || e.code === 'BracketRight') {
            e.preventDefault();
            engine.cycleSelectedSurface?.(e.code === 'BracketRight' ? 1 : -1);
            setTacticsTerrainState(engine.getTerrainViewState());
            return;
          }
          if (e.code === 'Enter') {
            e.preventDefault();
            const selectedSurface = view.selectedSurface;
            if (selectedSurface) {
              engine.handleSurfaceClick?.(selectedSurface.id);
              setSelectedAction(engine.selectedAction);
              setTacticsTerrainState(engine.getTerrainViewState());
            }
            return;
          }
        }
      }
      keysPressed.current[e.key] = true;
      keysPressed.current[e.code] = true;
      meleePressedCodesRef.current.add(e.code);
      const isCustomP2 = battleConfig?.opponentControl === 'p2';
      if (battleConfig?.fieldSuper && e.code === 'KeyT') activateCustomFieldSuper('player');
      if (battleConfig?.fieldSuper && isCustomP2 && e.code === 'KeyO') activateCustomFieldSuper('opponent');
      if (battleConfig?.cosmetics?.npcAssist && e.code === 'KeyY') activateCustomAssist('player');
      if (battleConfig?.cosmetics?.npcAssist && isCustomP2 && e.code === 'KeyP') activateCustomAssist('opponent');
      if ((e.key === 'o' || e.key === 'O') && stage.mode !== 'Tactics' && !isCustomP2) activateFirstBattleItem();
      if (stage.mode === 'Smash' && engineRef.current) {
        const maps = meleeInputMapsRef.current;
        const boundActions = [
          ...getMeleeActionsForCode(e.code, maps.player),
          ...(isCustomP2 ? getMeleeActionsForCode(e.code, maps.cpu) : [])
        ];
        const editableTarget = ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target?.tagName);
        if (boundActions.length && !editableTarget) e.preventDefault();
        if (isCustomP2 && ['Digit7', 'Digit8', 'Digit9'].includes(e.code)) {
          const opponent = engineRef.current.enemies?.[Number(e.code.slice(-1)) - 7];
          if (opponent) engineRef.current.setActiveOpponent?.(opponent.runtimeId || opponent.id || opponent.name);
        }

        if (e.code === 'Digit1') engineRef.current.setActiveHero(activeTeam[0]);
        if (e.code === 'Digit2' && activeTeam[1]) engineRef.current.setActiveHero(activeTeam[1]);
        if (e.code === 'Digit3' && activeTeam[2]) engineRef.current.setActiveHero(activeTeam[2]);
      }
      if (stage.mode === 'RPG' && isCustomP2 && engineRef.current) {
        const engine = engineRef.current;
        const ability = { KeyJ: 'simple', KeyK: 'secondary', KeyL: 'defense', KeyI: 'special' }[e.code];
        if (ability && !e.repeat && !engine.getTargetingState?.()) {
          engine.beginTargeting?.(engine.getSelectedEnemy?.(), ability, 'enemy');
          setRpgTargeting(engine.getTargetingState?.());
        }
        if (['Digit7', 'Digit8', 'Digit9'].includes(e.code)) {
          const enemy = engine.enemies?.[Number(e.code.slice(-1)) - 7];
          if (enemy && !engine.targeting) engine.selectEnemy?.(rpgUnitId(enemy));
        }
      }
      if (stage.mode === 'RPG' && !e.repeat && engineRef.current
        && (e.code === 'KeyU' || (isCustomP2 && e.code === 'Numpad5'))) {
        e.preventDefault();
        const engine = engineRef.current;
        const side = e.code === 'Numpad5' ? 'enemy' : 'player';
        const actor = side === 'enemy' ? engine.getSelectedEnemy?.() : engine.getSelectedHero?.();
        if (!engine.getTargetingState?.()) engine.summon?.(actor, side);
        setRpgTargeting(engine.getTargetingState?.() || null);
      }
    };

    const handleKeyUp = (e) => {
      keysPressed.current[e.key] = false;
      keysPressed.current[e.code] = false;
      meleePressedCodesRef.current.delete(e.code);
    };

    const clearMeleeInput = () => {
      clearMeleeControls();
    };

    const handleVisibilityChange = () => {
      // Hidden tabs may not receive any RAF; reset on both transitions so the
      // first visible frame cannot replay time spent behind another tab.
      simulationClockRef.current?.reset();
      engineRef.current?.setPaused?.(sessionPausedRef.current || document.hidden);
      if (document.hidden) clearMeleeInput();
    };

    const handleGamepadDisconnected = (event) => {
      const index = event.gamepad?.index;
      if (index === 0 || index === 1) {
        meleeGamepadInputRef.current[index === 0 ? 'player' : 'cpu'].disconnect();
        rpgSummonGamepadHeldRef.current[index === 0 ? 'player' : 'enemy'] = true;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', clearMeleeInput);
    window.addEventListener('gamepaddisconnected', handleGamepadDisconnected);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const readMeleeInput = (side) => {
      const maps = meleeInputMapsRef.current;
      const map = side === 'cpu' ? maps.cpu : maps.player;
      const keyboard = readKeyboardMeleeInput(meleePressedCodesRef.current, map);
      const gamepads = readBrowserGamepads();
      const gamepad = meleeGamepadInputRef.current[side].read(gamepads?.[side === 'cpu' ? 1 : 0]);
      const slots = new Set(Object.keys(meleeTouchHeldRef.current[side].snapshot()));
      const pending = side === 'player' && meleeTouchHeldRef.current.pendingPresses;
      if (pending?.size) {
        for (const slot of pending.values()) slots.add(slot);
        pending.clear();
      }
      const touch = getTouchMeleeSnapshot(slots);
      return {
        ...mergeMeleeInputSnapshots(keyboard, gamepad.snapshot, touch),
        gamepad,
        touchChargeCancellation: meleeTouchCancelVersionRef.current[side]
      };
    };

    const dispatchMeleeInputEdges = (engine, side, current) => {
      const previous = meleePreviousInputRef.current[side];
      const edges = diffMeleeActionEdges(previous, current);
      const padChargeLost = previous?.gamepad?.snapshot?.actions?.[MELEE_ACTIONS.chargedAttack]
        && (!current.gamepad?.connected || previous.gamepad.generation !== current.gamepad.generation);
      const touchChargeCancelled = previous
        && previous.touchChargeCancellation !== current.touchChargeCancellation;
      meleePreviousInputRef.current[side] = current;

      edges.pressed.forEach(action => {
        if (action === MELEE_ACTIONS.chargedAttack) {
          engine.beginChargedMeleeAttack?.(side);
        } else if (action === MELEE_ACTIONS.shield) {
          engine.setMeleeShield?.(side, true);
        } else if (action === MELEE_ACTIONS.pause) {
          // The shell owns the pause menu. A custom binding is bridged to its
          // existing Escape contract while physical Escape remains untouched.
          if (!meleePressedCodesRef.current.has('Escape')) {
            window.dispatchEvent(new KeyboardEvent('keydown', {
              key: 'Escape',
              code: 'Escape',
              bubbles: true
            }));
          }
        } else if ([
          MELEE_ACTIONS.attackLight,
          MELEE_ACTIONS.special,
          MELEE_ACTIONS.taunt,
          MELEE_ACTIONS.jump,
          MELEE_ACTIONS.climb,
          MELEE_ACTIONS.drop,
          MELEE_ACTIONS.ledgeAttack
        ].includes(action)) {
          engine.triggerMeleeAction?.(side, action);
        }
      });

      edges.released.forEach(action => {
        if (action === MELEE_ACTIONS.chargedAttack) {
          if (padChargeLost || touchChargeCancelled) engine.cancelChargedMeleeAttack?.(side);
          else engine.releaseChargedMeleeAttack?.(side);
        }
        if (action === MELEE_ACTIONS.shield) engine.setMeleeShield?.(side, false);
      });
    };

    let animTime = 0;
    let combatTime = 0;
    const simulationClock = createFixedStepClock();
    simulationClockRef.current = simulationClock;
    const reducedMotion = createReducedMotionReader();
    let lastHudSyncTimestamp = -Infinity;
    let lastSummonCaption = null;
    let frameId;

    const tick = (frameTimestamp = performance.now()) => {
      try {
        const simulationPaused = sessionPausedRef.current || document.hidden || !!engineRef.current?.isTargetingPaused?.();
        const updateLoops = simulationClock.advance(frameTimestamp, {
          paused: simulationPaused,
          speed: stage.mode === 'Smash' && engineRef.current?.isPreMatchLocked?.() ? 1 : speedMultiplierRef.current
        });
        if (sessionPausedRef.current || document.hidden) {
          frameId = requestAnimationFrame(tick);
          return;
        }
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          throw new Error('2D context unavailable');
        }
        const renderUniverse = arenaStage.forceBaseArena || arenaStage.dlcSuppressedArena
          ? 'Nexus de Convergence'
          : stage.universe;
        const motionReduced = reducedMotion();
        const usingOpenAiBackdrop = drawSourceSceneBackdrop(ctx, arenaStage, width, height)
          || (stage.mode === 'Tactics'
            ? engineRef.current?.drawDedicatedEnvironment?.(ctx, animTime, motionReduced)
              || drawTacticsEnvironment(ctx, {
                battlefield: getTacticsBattlefield(arenaStage), universe: renderUniverse,
                forceBaseArena: arenaStage.forceBaseArena, dlcSuppressedArena: arenaStage.dlcSuppressedArena,
                width, height, animTime, reducedMotion: motionReduced
              })
            : drawUniverseBackground(ctx, renderUniverse, width, height, stage.mode, {
              stage: { ...arenaStage, universe: renderUniverse },
              elapsedSeconds: animTime / 60,
              reducedMotion: motionReduced
            }));
        lightStage(ctx,width,height,arenaStage.accent||arenaStage.color,animTime/60,motionReduced);
        if (!bootClearedRef.current) {
          bootClearedRef.current = true;
          setCombatBooting(false);
          if (presentation?.introPose) {
            showCustomPresentation('intro', presentation.introPose, 'player',
              presentation.introPose.animation?.durationMs || 1500);
          }
        }

        // Cyber grid lines
        if (!usingOpenAiBackdrop) {
          ctx.strokeStyle = 'rgba(57, 197, 187, 0.05)';
          ctx.lineWidth = 1;
          for (let x = 0; x < width; x += 40) {
            ctx.beginPath();
            ctx.moveTo(x, 0); ctx.lineTo(x, height);
            ctx.stroke();
          }
          for (let y = 0; y < height; y += 40) {
            ctx.beginPath();
            ctx.moveTo(0, y); ctx.lineTo(width, y);
            ctx.stroke();
          }
        }

        const engine = engineRef.current;
        if (engine) {
          engine.autoBattle = autoBattleRef.current;
          if (stage.mode === 'RPG') {
            const pads = readBrowserGamepads();
            for (const [padIndex, side] of [[0, 'player'], [1, 'enemy']]) {
              const pad = pads?.[padIndex];
              if (!pad || pad.connected === false) {
                rpgSummonGamepadHeldRef.current[side] = true;
                continue;
              }
              const pressed = Boolean(pad.buttons?.[5]?.pressed);
              const wasHeld = rpgSummonGamepadHeldRef.current[side];
              rpgSummonGamepadHeldRef.current[side] = pressed;
              if (pressed && !wasHeld && (side === 'player' || battleConfig?.opponentControl === 'p2')
                && !engine.getTargetingState?.() && !engine.isSummonSceneActive?.()) {
                const actor = side === 'enemy' ? engine.getSelectedEnemy?.() : engine.getSelectedHero?.();
                engine.summon?.(actor, side);
                setRpgTargeting(engine.getTargetingState?.() || null);
              }
            }
          }
          let meleeHeldP1 = keysPressed.current;
          let meleeHeldP2 = {};
          if (stage.mode === 'Smash') {
            const playerInput = readMeleeInput('player');
            dispatchMeleeInputEdges(engine, 'player', playerInput);
            meleeHeldP1 = toEngineHeldInput(playerInput);
            if (battleConfig?.opponentControl === 'p2') {
              const opponentInput = readMeleeInput('cpu');
              dispatchMeleeInputEdges(engine, 'cpu', opponentInput);
              meleeHeldP2 = toEngineHeldInput(opponentInput);
            }
          }
          const actorsObservedDuringUpdate = {
            heroes: new Set(engine.heroes || []),
            enemies: new Set(engine.enemies || [])
          };
          let activeCombatSteps = 0;
          for (let l = 0; l < updateLoops; l++) {
            const advancing = !simulationPaused && isCombatGameplayAdvancing(engine) && !engine.isSummonSceneActive?.();
            engine.update(meleeHeldP1, meleeHeldP2, {
              preMatchDeltaMs: COMBAT_STEP_MS,
              stageDeltaMs: COMBAT_STEP_MS
            });
            if (advancing) activeCombatSteps++;
            particles.update();
            (engine.heroes || []).forEach(actor => actorsObservedDuringUpdate.heroes.add(actor));
            (engine.enemies || []).forEach(actor => actorsObservedDuringUpdate.enemies.add(actor));
          }
          const gameplayAdvancing = activeCombatSteps > 0 && !simulationPaused && isCombatGameplayAdvancing(engine) && !engine.isSummonSceneActive?.();
          combatTime += activeCombatSteps;
          if (stage.mode === 'Smash') {
            const nextPreMatch = engine.getPreMatchState?.(lang) || null;
            const cueKey = nextPreMatch ? `${nextPreMatch.state}:${nextPreMatch.cueId}` : null;
            if (cueKey && cueKey !== preMatchCueRef.current) {
              preMatchCueRef.current = cueKey;
              setPreMatchAnnouncement(nextPreMatch);
              if (nextPreMatch.cueId === '3') {
                clearManagedTimer(customPresentationTimerRef);
                setCustomPresentation(current => current?.type === 'intro' ? null : current);
              }
            }
          }
          if (battleConfig?.fieldSuper && gameplayAdvancing) {
            const chargeSides = battleConfig.opponentControl === 'p2'
              ? ['player', 'opponent']
              : ['player'];
            chargeSides.forEach(side => {
              const fieldState = customFieldSuperRef.current[side];
              if (!fieldState.used) fieldState.charge = Math.min(100, fieldState.charge + 0.055 * activeCombatSteps);
            });
            if (animTime % 12 === 0) {
              setCustomFieldSuperState({
                player: { ...customFieldSuperRef.current.player },
                opponent: { ...customFieldSuperRef.current.opponent }
              });
            }
          }
          if (presentation?.koEffect) {
            const knockedOutHeroes = countNewKnockouts(
              'heroes',
              [...actorsObservedDuringUpdate.heroes]
            );
            const knockedOutEnemies = countNewKnockouts(
              'enemies',
              [...actorsObservedDuringUpdate.enemies]
            );
            if (knockedOutHeroes > 0 || knockedOutEnemies > 0) {
              const presentationSide = knockedOutHeroes > 0 && knockedOutEnemies > 0
                ? 'both'
                : knockedOutEnemies > 0
                  ? 'player'
                  : 'opponent';
              showCustomPresentation(
                'ko',
                presentation.koEffect,
                presentationSide,
                presentation.koEffect.visual?.durationMs || 900
              );
            }
          }
          if (stage.mode === 'RPG') {
            const summonCaption = engine.getSummonCaption?.() ?? null;
            if (summonCaption !== lastSummonCaption) {
              lastSummonCaption = summonCaption;
              setRpgSummonCaption(summonCaption);
            }
            engine.draw(ctx, animTime, lang, { showSummonCaption: false });
          } else engine.draw(ctx, animTime, lang);
          if (stage.mode !== 'RPG' && !(stage.mode === 'Smash' && engine.isMatchInputLocked?.())) {
            battlePickupsRef.current.forEach(item => {
              const tacticalScreen = stage.mode === 'Tactics'
                && Number.isFinite(item.gridX)
                && Number.isFinite(item.gridY)
                ? engine.gridToScreen?.(item.gridX, item.gridY, true, item.surfaceId)
                : null;
              if (stage.mode === 'Tactics' && item.surfaceId && engine.isTerrainSurfaceVisible?.(item.surfaceId) === false) return;
              drawBattleItemPickup(
                ctx,
                tacticalScreen ? { ...item, ...tacticalScreen } : item,
                animTime
              );
            });
          }
          if (gameplayAdvancing) checkBattleItemPickupCollision(engine);
          if (gameplayAdvancing && stage.mode !== 'Tactics' && combatTime > nextBattleItemDropRef.current) {
            spawnBattleItemDrop(engine, combatTime);
            nextBattleItemDropRef.current = combatTime + (stage.mode === 'Smash' ? 540 : 780);
          }
          if (stage.mode === 'RPG') drawRpgCoverLink(ctx, engine, rpgCoverRef.current);
          particles.draw(ctx);
          const signature = engine.signatureDirector?.snapshot(lang);
          if (signature) {
            const actor = [...engine.heroes, ...engine.enemies].find(unit => rpgUnitId(unit) === signature.actorId);
            drawSignatureCinematic(ctx, signature, actor, drawPixelSprite, {
              reducedMotion: reducedMotion()
            });
          }
          if (stage.mode === 'RPG') drawRpgTargeting(ctx, engine.getTargetingState?.(), [...engine.heroes, ...engine.enemies], lang);
          drawSynergyOverlay(ctx, activeSynergies, width, height, animTime);

          const anomalyRate = stage.isSurvival ? 420 : 720;
          const anomalyWave = Math.floor(combatTime / anomalyRate);
          if (gameplayAdvancing && !stage.disableHazards && !resolveSourceScene(arenaStage)
            && anomalyWave > 0 && anomalyWave !== lastAnomalyWaveRef.current) {
            lastAnomalyWaveRef.current = anomalyWave;
            const anomaly = BATTLE_ANOMALIES[
              (getStableNumericSeed(stage.id) + anomalyWave) % BATTLE_ANOMALIES.length
            ];
            setBattleAnomaly(anomaly);
            scheduleBattleAnomalyClear(3600);

            if (anomaly.id === 'cache') {
              engine.heroes.forEach(hero => {
                if (hero.currentHp > 0 && typeof hero.specialCharge === 'number') {
                  hero.specialCharge = Math.min(100, hero.specialCharge + 25);
                }
              });
            } else if (anomaly.id === 'rift_burn') {
              const boss = engine.enemies.find(enemy => enemy.isBoss && enemy.currentHp > 0) || engine.enemies.find(enemy => enemy.currentHp > 0);
              if (boss) {
                applyEncounterOrDirectDamage(engine, boss, Math.max(20, Math.round((boss.maxHp || boss.currentHp) * 0.04)), { kind: 'anomaly', nonlethal: true });
                particles.add(width * 0.5, height * 0.26, 0, -1, '#ff4500', 3, 55, 'text', 'RIFT BURN');
              }
            } else if (anomaly.id === 'signal') {
              engine.heroes.forEach(hero => {
                if (hero.currentHp > 0) {
                  const maxHp = hero.maxHp || hero.stats.hp;
                  applyCombatHealing(hero, Math.max(8, Math.round(maxHp * 0.05)));
                }
              });
            }
          }

          // Canvas animation stays smooth; large React control panels only need
          // a ten-Hz snapshot. Commands refresh targeting immediately themselves.
          if (frameTimestamp - lastHudSyncTimestamp >= 100) {
            lastHudSyncTimestamp = frameTimestamp;
            setTeamState([...engine.heroes]);
            setOpponentState([...(engine.enemies || [])]);
            const selectedOpponent = stage.mode === 'RPG'
              ? engine.getSelectedEnemy?.()
              : stage.mode === 'Tactics' && engine.activeUnitType === 'enemy'
                ? engine.activeUnit
                : stage.mode === 'Smash'
                  ? engine.getActiveOpponent?.()
                  : null;
            setActiveOpponentId(selectedOpponent?.runtimeId || selectedOpponent?.id || selectedOpponent?.name || '');
            const boss = engine.enemies.find(e => e.isBoss && e.currentHp > 0);
            setBossState(boss ? { ...boss } : null);

            if (stage.mode === 'Smash') {
              setActiveHeroId(engine.activeHeroId);
            } else if (stage.mode === 'RPG') {
              setActiveHeroId(engine.selectedHeroId);
              setRpgTargeting(engine.getTargetingState?.() || null);
            } else if (stage.mode === 'Tactics') {
              setActiveHeroId(engine.activeUnit?.id || '');
              setSelectedAction(engine.selectedAction);
              setTacticsTerrainState(engine.getTerrainViewState?.() || null);
            }
          }
        }

        animTime += updateLoops;
        frameId = requestAnimationFrame(tick);
      } catch (error) {
        console.error('Combat render loop failed', error);
        setRpgSummonCaption(null);
        setCombatBooting(false);
        setCombatRuntimeError(lang === 'fr'
          ? 'La simulation de breche a ete interrompue. Retourne au hub puis relance le combat.'
          : 'The breach simulation was interrupted. Return to the hub and launch combat again.');
        sound.stopBgm();
      }
    };

    tick();

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', clearMeleeInput);
      window.removeEventListener('gamepaddisconnected', handleGamepadDisconnected);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      cancelAnimationFrame(frameId);
      if (simulationClockRef.current === simulationClock) simulationClockRef.current = null;
      clearManagedTimer(battleItemLogTimerRef);
      clearManagedTimer(battleAnomalyTimerRef);
      clearManagedTimer(customPresentationTimerRef);
      knockoutActorStateRef.current = {
        heroes: new Map(),
        enemies: new Map()
      };
      clearMeleeControls();
      engineRef.current?.dispose?.();
      engineRef.current = null;
      sound.stopBgm();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, activeTeam]);

  const activateTacticsCell = (c, r, surfaceId) => {
    if (sessionPausedRef.current || battleCompleted || stage.mode !== 'Tactics') return;
    const engine = engineRef.current;
    if (!engine?.canCommandActiveUnit?.()) return;
    const result = engine.handleCellClick(c, r, surfaceId);
    if (!engine.verticalTerrain && result?.type === 'move' && engine.isActiveCombatant?.() && !engine.gameOver) {
      activateTacticalPickupAtCell(c, r, surfaceId);
    }
    setSelectedAction(engine.selectedAction);
    setTacticsTerrainState(engine.getTerrainViewState?.() || null);
    return result;
  };

  const handleCanvasClick = (e) => {
    if (sessionPausedRef.current) return;
    if (!['Tactics', 'RPG'].includes(stage.mode) || !engineRef.current) return;
    if (suppressTacticsClickRef.current) {
      suppressTacticsClickRef.current = false;
      return;
    }

    const rect = canvasRef.current.getBoundingClientRect();
    const point = clientToCombatPoint(e.clientX, e.clientY, rect, canvasRef.current.width, canvasRef.current.height);
    if (!point) return;
    const { x: clickX, y: clickY } = point;

    const engine = engineRef.current;
    if (stage.mode === 'RPG') {
      const targetId = pickRpgTarget(engine.getTargetingState?.(), clickX, clickY);
      if (targetId) engine.selectTarget(targetId);
      setRpgTargeting(engine.getTargetingState?.() || null);
      return;
    }
    const grid = engine.screenToGrid?.(clickX, clickY) || {
      x: Math.floor((clickX - engine.gridStartX) / engine.cellW),
      y: Math.floor((clickY - engine.gridStartY) / engine.cellH)
    };
    const gridC = grid.x ?? grid.col;
    const gridR = grid.y ?? grid.row;

    if (gridC >= 0 && gridC < engine.cols && gridR >= 0 && gridR < engine.rows) {
      if (grid.surfaceId && engine.getTerrainViewState?.()?.vertical) {
        engine.selectTerrainSurface?.(grid.surfaceId);
        setTacticsTerrainState(engine.getTerrainViewState());
        return;
      }
      if (activateTacticsCell(gridC, gridR, grid.surfaceId)?.handled) setCampaignPlanTurn(null);
    }
  };

  const handleTacticsPointerDown = (e) => {
    if (sessionPausedRef.current) return;
    if (stage.mode !== 'Tactics' || e.button !== 0 || !engineRef.current) return;
    const canvas = canvasRef.current;
    if (!clientToCombatPoint(e.clientX, e.clientY, canvas.getBoundingClientRect(), canvas.width, canvas.height)) return;
    e.currentTarget.focus({ preventScroll: true });
    suppressTacticsClickRef.current = false;
    tacticsCameraPointerRef.current = {
      active: true,
      pointerId: e.pointerId,
      lastClientX: e.clientX,
      lastClientY: e.clientY,
      travel: 0,
      moved: false
    };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handleTacticsPointerMove = (e) => {
    if (sessionPausedRef.current) return;
    const pointer = tacticsCameraPointerRef.current;
    if (
      stage.mode !== 'Tactics'
      || !pointer.active
      || pointer.pointerId !== e.pointerId
      || !engineRef.current
    ) return;
    if ((e.buttons & 1) === 0) {
      finishTacticsPointer(e, false);
      return;
    }

    const deltaClientX = e.clientX - pointer.lastClientX;
    const deltaClientY = e.clientY - pointer.lastClientY;
    pointer.lastClientX = e.clientX;
    pointer.lastClientY = e.clientY;
    pointer.travel += Math.hypot(deltaClientX, deltaClientY);
    if (pointer.travel <= 4) return;

    pointer.moved = true;
    const rect = canvasRef.current.getBoundingClientRect();
    const delta = clientToCombatDelta(deltaClientX, deltaClientY, rect, canvasRef.current.width, canvasRef.current.height);
    if (delta) engineRef.current.panCameraBy?.(delta.x, delta.y);
    e.preventDefault();
  };

  const finishTacticsPointer = (e, suppressClick = true) => {
    const pointer = tacticsCameraPointerRef.current;
    if (!pointer.active || pointer.pointerId !== e.pointerId) return;
    suppressTacticsClickRef.current = suppressClick && pointer.moved;
    tacticsCameraPointerRef.current = {
      active: false,
      pointerId: null,
      lastClientX: 0,
      lastClientY: 0,
      travel: 0,
      moved: false
    };
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const cancelTacticsPointer = (e) => {
    finishTacticsPointer(e, false);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (stage.mode !== 'Tactics' || !canvas) return undefined;
    const handleWheel = (event) => {
      if (sessionPausedRef.current) return;
      if (!engineRef.current) return;
      const rect = canvas.getBoundingClientRect();
      const anchor = clientToCombatPoint(event.clientX, event.clientY, rect, canvas.width, canvas.height);
      if (!anchor) return;
      const { x: anchorX, y: anchorY } = anchor;
      engineRef.current.zoomCameraAt?.(
        event.deltaY < 0 ? 1.12 : 1 / 1.12,
        anchorX,
        anchorY
      );
      event.preventDefault();
    };
    // Native non-passive input prevents the page from scrolling while the
    // pointer is zooming the tactical battlefield.
    canvas.addEventListener('wheel', handleWheel, { passive: false });
    return () => canvas.removeEventListener('wheel', handleWheel);
  }, [stage.mode]);

  const handleActiveHeroAbility = (type) => {
    if (sessionPausedRef.current) return;
    if (!engineRef.current || battleCompleted) return;
    const engine = engineRef.current;

    if (stage.mode === 'Smash') {
      const activeH = engine.getActiveHero();
      engine.triggerAbility(activeH, type);
    } else if (stage.mode === 'RPG') {
      if (engine.getTargetingState?.() || engine.isSummonSceneActive?.()) return;
      const activeEnemy = engine.getSelectedEnemy?.();
      if (battleConfig?.opponentControl === 'p2' && activeEnemy?.atb >= 100) {
        engine.beginTargeting(activeEnemy, type, 'enemy');
      } else {
        const activeH = engine.getSelectedHero();
        engine.beginTargeting(activeH, type, 'player');
      }
      setRpgTargeting(engine.getTargetingState?.() || null);
    } else if (stage.mode === 'Tactics') {
      const canControlEnemy = battleConfig?.opponentControl === 'p2' && engine.activeUnitType === 'enemy';
      if ((!canControlEnemy && engine.activeUnitType !== 'hero') || engine.actionPhase === 'enemy_ai' || engine.actionPhase === 'end') return;
      if (engine.selectAction?.(type)) setCampaignPlanTurn(null);
      setSelectedAction(engine.selectedAction);
      setTacticsTerrainState(engine.getTerrainViewState?.() || null);
    }
  };

  const handleCancelTacticsAction = () => {
    if (sessionPausedRef.current) return;
    if (stage.mode !== 'Tactics' || !engineRef.current || battleCompleted) return;
    if (engineRef.current.cancelSelectedAction?.()) {
      setCampaignPlanTurn(null);
      setSelectedAction(engineRef.current.selectedAction);
      setTacticsTerrainState(engineRef.current.getTerrainViewState?.() || null);
      sound.playSfx('click');
    }
  };

  // Trigger Combat Event Item
  const handleActivateEventItem = () => {
    if (engineRef.current?.getTargetingState?.() || engineRef.current?.isSummonSceneActive?.()) return;
    if (sessionPausedRef.current) return;
    if (!engineRef.current || eventItemUsedRef.current || eventItemUsed || battleCompleted || stage.disableItems) return;
    if (stage.mode === 'Smash' && engineRef.current.isMatchInputLocked?.()) return;

    const activeHero = HEROES_DB.find(h => h.id === activeHeroId);
    if (!activeHero || hiddenUniverseSet.has(activeHero.universe)) return;

    const eventId = equippedEventItems[activeHero.id];
    if (!eventId) return;

    const actor = engineRef.current.heroes.find(hero => hero.id === activeHero.id);
    if (!actor || actor.currentHp <= 0) return;
    const eventDetails = resolveEquippedCombatEvent(eventId, EVENT_ITEMS_DB, hiddenUniverseSet, disabledGearSet);
    if (!eventDetails) return;

    // The synchronous latch also rejects a second click before React commits.
    eventItemUsedRef.current = true;
    const signature = engineRef.current.signatureDirector?.eventReadiness(eventDetails, actor);
    const activated = signature?.supported
      ? engineRef.current.signatureDirector.triggerInvocation(eventDetails, actor)
      : engineRef.current.triggerCombatEvent(eventDetails.effect, actor);
    if (activated === true) {
      setEventItemUsed(true);
    } else {
      eventItemUsedRef.current = false;
    }
  };

  const swapActiveHero = (id) => {
    if (sessionPausedRef.current) return;
    if (!engineRef.current) return;
    if (stage.mode === 'RPG' && engineRef.current.isSummonSceneActive?.()) return;
    if (stage.mode === 'Smash') {
      engineRef.current.setActiveHero(id);
    } else if (stage.mode === 'RPG') {
      if (engineRef.current.getTargetingState?.()) {
        const target = [...teamState, ...opponentState].find(unit => [rpgUnitId(unit), unit.id].includes(id));
        if (target) engineRef.current.selectTarget(rpgUnitId(target));
        setRpgTargeting(engineRef.current.getTargetingState());
        return;
      }
      if (battleConfig?.opponentControl === 'p2' && opponentState.some(enemy => (
        (enemy.runtimeId || enemy.id || enemy.name) === id
      ))) {
        engineRef.current.selectEnemy?.(id);
      } else {
        engineRef.current.selectHero(id);
        setActiveHeroId(engineRef.current.getSelectedHero()?.id || id);
      }
    }
  };

  const activeOpponentObj = opponentState.find(enemy => (
    (enemy.runtimeId || enemy.id || enemy.name) === activeOpponentId
  )) || opponentState.find(enemy => enemy.currentHp > 0);
  const opponentHasCommand = battleConfig?.opponentControl === 'p2' && (
    (stage.mode === 'RPG' && (rpgTargeting ? rpgTargeting.side === 'enemy' : activeOpponentObj?.atb >= 100))
    || (stage.mode === 'Tactics' && engineRef.current?.activeUnitType === 'enemy')
  );
  const activeHeroObj = rpgTargeting
    ? [...teamState, ...opponentState].find(unit => rpgUnitId(unit) === rpgTargeting.actorId)
    : opponentHasCommand ? activeOpponentObj : teamState.find(h => h.id === activeHeroId) || teamState[0];
  const rpgSummon = stage.mode === 'RPG' && activeHeroObj
    ? engineRef.current?.getSummonState?.(activeHeroObj, rpgTargeting?.side || (opponentHasCommand ? 'enemy' : 'player'))
    : null;
  const summonCaption = stage.mode === 'RPG' ? rpgSummonCaption : null;
  const rpgSceneActive = stage.mode === 'RPG' && Boolean(engineRef.current?.isSummonSceneActive?.());
  const rpgEnemyIntent = stage.mode === 'RPG' && !battleCompleted && !summonCaption
    ? engineRef.current?.getEnemyIntent?.() : null;
  useEffect(() => {
    rpgCoverRef.current = rpgEnemyIntent?.cover || null;
  }, [rpgEnemyIntent]);
  const rpgSourceInputLocked = stage.mode === 'RPG' && Boolean(activeHeroObj?.sourceControlWave16?.active
    || activeHeroObj?.sourcePossessionBodyWave16
    || activeHeroObj?.sourceProtectionWave16?.active && activeHeroObj.sourceProtectionWave16.kind === 'yukikaze');
  const raamEncounter = stage.mode === 'RPG' ? engineRef.current?.getRaamEncounterState?.() : null;
  const aliensRescueEncounter = stage.mode === 'Smash' ? engineRef.current?.getAliensRescueEncounterState?.() : null;
  const originalFinale = stage.mode === 'RPG' ? engineRef.current?.getOriginalFinaleState?.() : null;
  const piratesCurseEncounter = stage.mode === 'RPG' ? engineRef.current?.getPiratesCurseEncounterState?.() : null;
  const sourceScene = stage.mode === 'Tactics' ? engineRef.current?.getSourceSceneState?.() : null;
  const handleSourceSceneCommand = (id, token) => {
    if (sessionPausedRef.current || battleCompleted || preMatchLocked || opponentHasCommand) return;
    const engine = engineRef.current;
    if (engine?.triggerSourceSceneAction?.(id, token)) { setSelectedAction(null); setTeamState([...engine.heroes]); }
  };
  const handleSourceSceneMaskAim = (x, y, token) => {
    if (sessionPausedRef.current || battleCompleted || preMatchLocked || opponentHasCommand) return;
    const engine = engineRef.current;
    if (engine?.aimSourceSceneMask?.(x, y, token)) {
      setSelectedAction(null);
      setTeamState([...engine.heroes]);
    }
  };
  const rexEncounter = stage.mode === 'Tactics' ? engineRef.current?.getRexEncounterState?.() : null;
  const sourceAmmoHero = stage.mode === 'Smash' ? engineRef.current?.getActiveHero?.() || activeHeroObj : activeHeroObj;
  const sourceAmmunition = getBlackPearlSourceAmmunition(sourceAmmoHero);
  const sourceShotHasTarget = stage.mode === 'Smash' && sourceAmmunition
    ? getSmashAbilityTargets(sourceAmmoHero, engineRef.current?.getEncounterTargets?.() || [], getSmashAbilityProfile(sourceAmmoHero, 'secondary')).length > 0 : false;
  const sourceAmmoOpponent = stage.mode === 'Smash' && engineRef.current?.isLocalP2
    ? engineRef.current.getActiveOpponent?.() : null;
  const opponentShotHasTarget = getBlackPearlSourceAmmunition(sourceAmmoOpponent)
    ? getSmashAbilityTargets(sourceAmmoOpponent, engineRef.current?.heroes || [], getSmashAbilityProfile(sourceAmmoOpponent, 'secondary')).length > 0 : false;
  const handleOpponentSourceShot = () => {
    if (sessionPausedRef.current || battleCompleted || preMatchLocked) return;
    const engine = engineRef.current;
    if (engine?.isLocalP2 && engine.triggerOpponentAbility?.('secondary')) {
      setOpponentState([...engine.enemies]);
      setTeamState([...engine.heroes]);
    }
  };
  const handleRexStingerSelection = () => {
    if (sessionPausedRef.current || battleCompleted || preMatchLocked || opponentHasCommand) return;
    const engine = engineRef.current;
    if (engine?.selectRexStingerTarget?.()) {
      setSelectedAction(engine.selectedAction);
      setTeamState([...engine.heroes]);
      sound.playSfx('click');
    }
  };
  const handleRexChaff = () => {
    if (sessionPausedRef.current || battleCompleted || preMatchLocked || opponentHasCommand) return;
    const engine = engineRef.current;
    if (engine?.triggerRexChaff?.()) {
      setSelectedAction(engine.selectedAction);
      setTeamState([...engine.heroes]);
    }
  };
  const handleAliensRescueCommand = command => {
    if (sessionPausedRef.current || battleCompleted || preMatchLocked) return;
    const engine = engineRef.current;
    if (engine?.triggerAliensRescueAction?.(command, engine.getActiveHero())) {
      setTeamState([...engine.heroes]);
      sound.playSfx('shield');
    }
  };
  const handlePiratesCurseCommand = command => {
    if (sessionPausedRef.current || battleCompleted || opponentHasCommand || rpgTargeting || engineRef.current?.isSummonSceneActive?.()) return;
    const engine = engineRef.current;
    if (engine?.triggerPiratesCurseAction?.(command, engine.getSelectedHero())) {
      setTeamState([...engine.heroes]);
      setRpgTargeting(engine.getTargetingState?.() || null);
      sound.playSfx('shield');
    }
  };
  const handleRaamCommand = command => {
    if (sessionPausedRef.current || battleCompleted || opponentHasCommand || rpgTargeting || engineRef.current?.isSummonSceneActive?.()) return;
    const engine = engineRef.current;
    if (engine?.triggerRaamEncounterAction?.(command, engine.getSelectedHero())) {
      setTeamState([...engine.heroes]);
      setRpgTargeting(engine.getTargetingState?.() || null);
      sound.playSfx(command === 'frag' ? 'special' : 'shield');
    }
  };
  const getCombatantMoveName = (combatant, type) => {
    const tacticsAction = stage.mode === 'Tactics' && engineRef.current?.verticalTerrain
      ? engineRef.current.getActionDefinition(combatant, type) : null;
    const rpgAction = stage.mode === 'RPG' ? getRpgCombatantAbility(combatant, type) : null;
    const action = tacticsAction || rpgAction || combatant?.[type];
    const label = action?.name ?? action;
    if (typeof label === 'string' && label) return label;
    const localized = label?.[lang] || label?.fr || label?.en;
    if (typeof localized === 'string' && localized) return localized;

    if (type === 'secondary') return lang === 'fr' ? 'Frappe lourde' : 'Strong attack';
    if (type === 'defense') return lang === 'fr' ? 'Garde' : 'Guard';
    if (type === 'special') return lang === 'fr' ? 'Rupture ennemie' : 'Enemy rupture';
    return typeof combatant?.weapon === 'string' ? combatant.weapon : lang === 'fr' ? 'Attaque' : 'Attack';
  };

  const activeSimpleIsCapture = stage.mode === 'Tactics' && activeHeroObj
    && isSourceBubbleCaptureProfileWave17(engineRef.current?.getAttackProfile?.(activeHeroObj, 'simple'));

  const toggleAuto = () => {
    if (sessionPausedRef.current) return;
    const nextVal = !autoBattle;
    setCampaignPlanTurn(null);
    setAutoBattle(nextVal);
    if (engineRef.current) {
      engineRef.current.autoBattle = nextVal;
      if (nextVal && stage.mode === 'RPG') {
        engineRef.current.cancelTargeting?.();
        setRpgTargeting(null);
      }
      if (nextVal && stage.mode === 'Tactics' && engineRef.current.activeUnitType === 'hero' && engineRef.current.actionPhase === 'move') {
        engineRef.current.runHeroAI();
      }
    }
  };

  const tacticsInputLocked = stage.mode === 'Tactics' && (sessionPaused || battleCompleted || !engineRef.current?.canCommandActiveUnit?.());
  const tacticsSupportState = stage.mode === 'Tactics' ? engineRef.current?.getSupportState?.() : null;

  const signatureState = engineRef.current?.signatureDirector?.snapshot(lang) || null;
  const playerSuper = engineRef.current?.signatureDirector?.superReadiness(engineRef.current?.getActiveHero?.());
  const opponentSuper = engineRef.current?.isLocalP2
    ? engineRef.current?.signatureDirector?.superReadiness(engineRef.current?.getActiveOpponent?.()) : null;

  // Check if active hero has an event item equipped
  const activeHeroStatic = HEROES_DB.find(h => h.id === activeHeroId);
  const activeHeroUniverseEnabled = activeHeroStatic && !hiddenUniverseSet.has(activeHeroStatic.universe);
  const equippedEventId = activeHeroUniverseEnabled ? equippedEventItems[activeHeroStatic.id] : null;
  const equippedEvent = activeHeroUniverseEnabled && !stage.disableItems
    ? resolveEquippedCombatEvent(equippedEventId, EVENT_ITEMS_DB, hiddenUniverseSet, disabledGearSet) : null;
  const invocationReadiness = equippedEvent && engineRef.current?.signatureDirector?.eventReadiness(
    equippedEvent, engineRef.current?.heroes?.find(hero => hero.id === activeHeroId));
  const eventPreview = combatEventPreview(equippedEvent, activeHeroStatic, lang, stage.mode);
  const requiresGauge = stage.mode === 'RPG' && isFullGaugeEvent(equippedEvent?.effect);
  const awaitingGauge = requiresGauge && (!(activeHeroObj?.atb >= 100) || activeHeroObj?.actionPending);
  const preMatchLocked = stage.mode === 'Smash'
    && !stage.nonCombatTrial
    && preMatchAnnouncement?.locked !== false;
  const victoryRewardText = huntPlan(stage) && battleSummary?.mode==='Hunt'
    ? (battleSummary.tier?huntLevels[battleSummary.tier][lang==='fr'?0:1]:(lang==='fr'?'Compagnon de la Cité':'City companion'))+' · '+stage.displayName[lang]+' · '+(lang==='fr'?'Rang ':'Rank ')+huntGrade(battleSummary)
    : stage.isCustomBattle
    ? (lang === 'fr'
        ? 'Simulation terminee. Aucun Or, Fragment, Jeton ou progression de campagne n est attribue.'
        : 'Simulation complete. No Gold, Shards, Tokens, or campaign progression is awarded.')
    : stage.nonCombatTrial
      ? (lang === 'fr'
          ? `Épreuve réussie ! Obtenu +${stage.goldPrize} Or & +${stage.shardPrize} Fragments${stage.tokenPrize ? ` & +${stage.tokenPrize} Jetons` : ''}.`
          : `Trial complete! Earned +${stage.goldPrize} Gold & +${stage.shardPrize} Shards${stage.tokenPrize ? ` & +${stage.tokenPrize} Tokens` : ''}.`)
      : lang === 'fr'
      ? `Brèche fermée ! Obtenu +${stage.goldPrize} Or & +${stage.shardPrize} Fragments${stage.tokenPrize ? ` & +${stage.tokenPrize} Jetons` : ''}.`
      : `Rift closed! Earned +${stage.goldPrize} Gold & +${stage.shardPrize} Shards${stage.tokenPrize ? ` & +${stage.tokenPrize} Tokens` : ''}.`;

  const usedBattleItems = battlePickups.filter(item => item.used).length;
  const smashResultLines = battleSummary?.mode === 'Smash'
    ? [
      `${lang === 'fr' ? 'Arene' : 'Arena'}: ${battleSummary.arenaLabel?.[lang] || battleSummary.arenaId}`,
      `${lang === 'fr' ? 'Rang' : 'Grade'} ${battleSummary.grade} | Score ${battleSummary.score} | Objectif ${battleSummary.objectivePct}%`,
      `${lang === 'fr' ? 'Menaces neutralisees' : 'Threats neutralized'}: ${battleSummary.defeatedEnemies} | ${lang === 'fr' ? 'Artefacts' : 'Artifacts'}: ${battleSummary.itemTriggers} | ${lang === 'fr' ? 'Risques terrain' : 'Terrain hits'}: ${battleSummary.hazardHits}`
    ]
    : [];
  const tacticsResultLines = battleSummary?.mode === 'Tactics'
    ? [
      ...(battleSummary.glassReceipt?[(lang==='fr'?'◆ Tactique · ':'◆ Tactics · ')+glassAward(battleSummary.glassReceipt,lang)]:[]),
      `${lang === 'fr' ? 'Terrain' : 'Battlefield'}: ${battleSummary.battlefieldLabel?.[lang] || battleSummary.battlefieldId}`,
      `${lang === 'fr' ? 'Rang' : 'Grade'} ${battleSummary.grade} | Score ${battleSummary.score} | Objectif ${battleSummary.objectivePct}%`,
      `${battleSummary.objectiveText?.[lang] || battleSummary.objective} | ${lang === 'fr' ? 'Tours' : 'Turns'}: ${battleSummary.turnsElapsed}`,
      `${lang === 'fr' ? 'Menaces neutralisees' : 'Threats neutralized'}: ${battleSummary.defeatedEnemies} | ${lang === 'fr' ? 'Agents debout' : 'Standing agents'}: ${battleSummary.survivingHeroes}`,
      `${battleSummary.missionProfile?.label?.[lang] || battleSummary.missionProfile?.tier || 'Profile'} | ${lang === 'fr' ? 'Renforts' : 'Reinforcements'}: ${battleSummary.reinforcementsCalled || 0} | ${lang === 'fr' ? 'Surtensions' : 'Surges'}: ${battleSummary.hazardPulses || 0}`,
      `${lang === 'fr' ? 'Artefacts tactiques' : 'Tactical artifacts'}: ${battleSummary.tacticalItemsUsed || 0} | ${lang === 'fr' ? 'Impact' : 'Impact'}: ${battleSummary.tacticalItemImpact || 0}`
    ]
    : [];
  const trialResultLines = battleSummary?.mode === 'Trial'
    ? [
      `${lang === 'fr' ? 'Épreuve' : 'Trial'}: ${battleSummary.trialType}`,
      `${lang === 'fr' ? 'Rang' : 'Grade'} ${battleSummary.grade} | Score ${battleSummary.score} | ${lang === 'fr' ? 'Objectif' : 'Objective'} ${battleSummary.progressPct}%`,
      battleSummary.objective?.[lang] || battleSummary.objective?.fr || battleSummary.objective?.en,
      `${lang === 'fr' ? 'Interactions réussies' : 'Successful interactions'}: ${battleSummary.successfulInteractions}/${battleSummary.interactions} | ${lang === 'fr' ? 'Erreurs' : 'Mistakes'}: ${battleSummary.mistakes}`
    ].filter(Boolean)
    : [];
  const totalBattleItems = battlePickups.length;
  const unstableTeamCount = activeTeam.filter(heroId => (stage.heroInstability?.[heroId] || 0) > 0).length;
  const smashObjective = stage.mode === 'Smash'
    ? engineRef.current?.getObjectiveText?.(lang)
    : null;
  const stageTitle = stage.displayName?.[lang] || stage.name;
  const hunt = engineRef.current?.hunt;
  const huntResultLines=battleSummary?.mode==='Hunt' ? [
    (lang==='fr'?'Parades':'Parries')+' · '+battleSummary.blocks+' · '+(lang==='fr'?'Erreurs':'Misses')+' · '+battleSummary.misses,
    (lang==='fr'?'Phases parées':'Phases parried')+' · '+battleSummary.stars+'/3',
    ...(battleSummary.escorted!==undefined?[(lang==='fr'?'Escorte des archives':'Archive escort')+' · '+battleSummary.escorted+'/3']:[]),
    ...(battleSummary.tier?[
      (lang==='fr'?'Sceaux brisés':'Seals broken')+' · '+battleSummary.seals+'/'+battleSummary.tier*3+' · '+(battleSummary.time/60).toFixed(1)+' s',
      (lang==='fr'?'Secours':'Rallies')+' · '+battleSummary.rallies+' · '+(lang==='fr'?'Échos':'Echoes')+' · '+battleSummary.risks
    ]:[]),
    ...(battleSummary.assisted?[lang==='fr'?'Parade automatique · rang A maximum':'Auto-parry · maximum rank A']:[])
  ] : [];
  const suture = engineRef.current?.suture;
  const battleObjective = suture ? suture.plan.event[lang==='fr'?4:5] : stage.nonCombatTrial
    ? `${lang === 'fr' ? 'Directive A.R.C.A. épreuve' : 'A.R.C.A. trial directive'}: ${smashObjective || stage.nonCombatTrial.objective?.[lang] || stage.nonCombatTrial.objective?.fr || stage.nonCombatTrial.objective?.en}`
    : stage.mode === 'Tactics'
    ? `${lang === 'fr' ? 'Directive A.R.C.A. tactique' : 'A.R.C.A. tactics directive'}: ${engineRef.current?.getObjectiveText?.(lang) || (lang === 'fr' ? 'sécuriser la grille et protéger l’escouade.' : 'secure the grid and keep the squad readable.')}`
    : stage.mode === 'Smash'
      ? `${lang === 'fr' ? 'Directive A.R.C.A. de mêlée' : 'A.R.C.A. melee directive'}: ${smashObjective || (lang === 'fr' ? 'tenir les vagues, récupérer les artefacts et briser le champion.' : 'hold the waves, recover artifacts, and break the champion.')}`
      : (lang === 'fr' ? 'Directive A.R.C.A.: synchroniser l’ATB, déclencher les reliques et fermer la brèche.' : 'A.R.C.A. directive: sync ATB, trigger relics, and close the breach.');
  const itemNotice = battleItemLog && !battleCompleted && (
    <div className="combat-item-toast" role="status" aria-atomic="true" style={{
      position: 'absolute',
      bottom: '12px',
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 6,
      maxWidth: '86%',
      padding: '7px 12px',
      background: 'rgba(0,0,0,0.78)',
      border: `1px solid ${battleItemLog.color}`,
      color: '#fff',
      borderRadius: '4px',
      fontSize: '12px',
      lineHeight: 1.35,
      textAlign: 'center',
      boxShadow: `0 0 14px ${battleItemLog.color}44`
    }}>
      {battleItemLog.text}
    </div>
  );

  const modeSignal = stage.nonCombatTrial
    ? (lang === 'fr'
        ? 'Épreuve: aucun adversaire ni barre de vie; accomplis uniquement l’objectif du stage.'
        : 'Trial: no opponent or health bar; complete only the stage objective.')
    : stage.mode === 'Tactics'
    ? (lang === 'fr' ? 'Tactique: les items deviennent des ressources de carte.' : 'Tactics: items behave as map resources.')
    : stage.mode === 'Smash'
      ? (lang === 'fr' ? 'Mêlée · Ramasse les objets dans l’arène ou utilise le panneau.' : 'Melee: drops can be collected in-arena or from the panel.')
      : (lang === 'fr' ? 'RPG: les reliques soutiennent le tempo ATB.' : 'RPG: relics support ATB tempo.');

  const backdropSrc = getSourceSceneBackdropArt(resolveSourceScene(arenaStage))?.path
    || getOpenAiBackdropSrc(arenaStage.forceBaseArena || arenaStage.dlcSuppressedArena ? 'Nexus de Convergence' : arenaStage.universe, stage.mode, arenaStage);
  // Choose a logical arena once. A change of orientation must never reset a
  // live ATB battle, a pending target or the coordinate system of its actors.
  const [portraitAtEntry] = useState(()=>typeof window!=='undefined' && window.innerHeight>window.innerWidth);
  const compactDistrict = portraitAtEntry && stage.mode==='RPG' && (stage.districtSuture || stage.rpgDistrict || stage.districtHunt);
  const campaignArena = Boolean(campaignFloorMaterial(arenaStage));
  const missionCommandsAvailable = Boolean(sourceScene || raamEncounter || rexEncounter || piratesCurseEncounter || originalFinale || aliensRescueEncounter || sourceAmmunition || sourceAmmoOpponent || tacticsSupportState);
  const targetingPanel = stage.mode === 'RPG' && (
    <RpgTargetingPanel targeting={rpgTargeting} lang={lang} paused={sessionPaused}
            intent={rpgEnemyIntent}
            onCycle={step => {
              if (sessionPausedRef.current || battleCompleted) return;
              const engine = engineRef.current;
              if (engine?.cycleTargeting(step)) setRpgTargeting(engine.getTargetingState());
            }}
            onTerrain={index => {
              if (sessionPausedRef.current || battleCompleted) return;
              const engine = engineRef.current;
              if (engine?.selectTerrain(index)) setRpgTargeting(engine.getTargetingState());
            }}
            onAssist={id => {
              if (sessionPausedRef.current || battleCompleted) return;
              engineRef.current?.selectAtbAssist(id);
              setRpgTargeting(engineRef.current?.getTargetingState() || null);
            }}
            sourceStatusActors={[...teamState, ...opponentState]}
            possessionCommands={['player', ...(battleConfig?.opponentControl === 'p2' ? ['enemy'] : [])].map(side => engineRef.current?.getRpgPossessionCommandState?.(side)).filter(Boolean)}
            onPossessedTargeting={(controllerId, side) => { if (sessionPausedRef.current) return; engineRef.current?.beginPossessedTargeting?.(controllerId, side); setRpgTargeting(engineRef.current?.getTargetingState() || null); }}
            onReleasePossession={(controllerId, side) => { if (sessionPausedRef.current) return; engineRef.current?.releaseRpgPossession?.(controllerId, side); setRpgTargeting(engineRef.current?.getTargetingState() || null); }}
            wait={rpgTargetingWait}
            onWaitChange={value => { rpgTargetingWaitRef.current = value; setRpgTargetingWait(value); engineRef.current?.setTargetingWait?.(value); }}
            onSelect={id => { engineRef.current?.selectTarget(id); setRpgTargeting(engineRef.current?.getTargetingState() || null); }}
            onConfirm={() => { if (sessionPausedRef.current) return; engineRef.current?.confirmTargeting(); setRpgTargeting(engineRef.current?.getTargetingState() || null); }}
            onCancel={() => { if (sessionPausedRef.current) return; engineRef.current?.cancelTargeting(); setRpgTargeting(null); }}
          />
  );
  const standardActions = activeHeroObj && stage.mode !== 'Smash' && (
<div className="combat-primary-actions">
                <button
                  onClick={() => handleActiveHeroAbility('simple')}
                  disabled={sessionPaused || !!sourceScene || tacticsInputLocked || !!rpgTargeting || rpgSceneActive || rpgSourceInputLocked || preMatchLocked || activeHeroObj.currentHp <= 0 || (stage.mode === 'RPG' && activeHeroObj.atb < 100)}
                  className={`btn-action ${selectedAction === 'simple' && stage.mode === 'Tactics' ? 'selected' : ''}`}
                  title={activeSimpleIsCapture
                    ? (lang === 'fr' ? 'Capture une cible admissible sans lui infliger de dégâts.' : 'Capture an eligible target without damage.')
                    : (lang === 'fr' ? 'Utilise l attaque de base du heros actif.' : 'Use the active hero basic attack.')}
                >
                  {activeSimpleIsCapture ? '🫧' : '⚔️'} {getCombatantMoveName(activeHeroObj, 'simple')}
                  <div style={{ fontSize: '8px', color: '#ccc', marginTop: '2px' }}>
                    {activeSimpleIsCapture
                      ? (lang === 'fr' ? 'Capture non létale' : 'Nonlethal capture')
                      : (lang === 'fr' ? 'Action simple' : 'Basic Action')}
                  </div>
                </button>

                <button
                  onClick={() => handleActiveHeroAbility('secondary')}
                  disabled={sessionPaused || !!sourceScene || tacticsInputLocked || !!rpgTargeting || rpgSceneActive || rpgSourceInputLocked || preMatchLocked || activeHeroObj.currentHp <= 0 || activeHeroObj.cooldown > 0 || (sourceAmmunition && (activeHeroObj.sourceAmmoRemaining <= 0 || piratesCurseEncounter?.curseActive)) || (stage.mode === 'RPG' && activeHeroObj.atb < 100)}
                  className={`btn-action ${selectedAction === 'secondary' && stage.mode === 'Tactics' ? 'selected' : ''}`}
                  title={lang === 'fr' ? 'Utilise la competence secondaire si elle n est pas en recharge.' : 'Use the secondary skill if it is not on cooldown.'}
                >
                  ⚡ {getCombatantMoveName(activeHeroObj, 'secondary')}
                  <div style={{ fontSize: '8px', color: '#ccc', marginTop: '2px' }}>
                    {activeHeroObj.cooldown > 0 ? `${lang === 'fr' ? 'Recharge' : 'Cooldown'} (${Math.ceil(activeHeroObj.cooldown/60)}s)`
                      : lang === 'fr' ? 'Compétence' : 'Skill Action'}
                  </div>
                </button>

                <button
                  onClick={() => handleActiveHeroAbility('defense')}
                  disabled={sessionPaused || tacticsInputLocked || !!rpgTargeting || rpgSceneActive || rpgSourceInputLocked || preMatchLocked || activeHeroObj.currentHp <= 0 || (stage.mode === 'RPG' && activeHeroObj.atb < 100)}
                  className={`btn-action ${selectedAction === 'defense' && stage.mode === 'Tactics' ? 'selected' : ''}`}
                  title={lang === 'fr' ? 'Utilise une action defensive: reduction de degats, protection ou posture tactique.' : 'Use a defensive action: damage reduction, protection, or tactical stance.'}
                >
                  🛡️ {getCombatantMoveName(activeHeroObj, 'defense')}
                  <div style={{ fontSize: '8px', color: '#ccc', marginTop: '2px' }}>{lang === 'fr' ? 'Défense' : 'Shield Defense'}</div>
                </button>

                <button
                  onClick={() => handleActiveHeroAbility('special')}
                  disabled={sessionPaused || !!sourceScene || tacticsInputLocked || !!rpgTargeting || rpgSceneActive || rpgSourceInputLocked || preMatchLocked || activeHeroObj.currentHp <= 0 || activeHeroObj.specialCharge < 100 || (stage.mode === 'RPG' && activeHeroObj.atb < 100)}
                  className="btn-special"
                  title={lang === 'fr' ? 'Utilise l attaque speciale quand la jauge speciale est a 100%.' : 'Use the special attack when the special gauge reaches 100%.'}
                  style={{
                    boxShadow: activeHeroObj.specialCharge >= 100 ? `0 0 15px ${activeHeroObj.primaryColor || activeHeroObj.color || '#ff8a50'}` : 'none',
                    borderColor: activeHeroObj.specialCharge >= 100 ? '#fff' : '#444',
                    background: activeHeroObj.specialCharge >= 100 ? (activeHeroObj.primaryColor || activeHeroObj.color || '#ff8a50') : 'rgba(0,0,0,0.4)',
                    color: '#fff'
                  }}
                >
                  🔥 {getCombatantMoveName(activeHeroObj, 'special').toUpperCase()}
                  <div style={{ fontSize: '8px', color: '#fff', marginTop: '2px' }}>
                    {activeHeroObj.specialCharge < 100 ? `${lang === 'fr' ? 'Charge spéciale' : 'Special charge'} ${Math.round(activeHeroObj.specialCharge)}%`
                      : lang === 'fr' ? 'Prêt !' : 'Ready!'}
                  </div>
                </button>

                {stage.mode === 'RPG' && rpgSummon?.available && (
                  <button
                    type="button"
                    className="btn-special combat-summon"
                    onClick={() => handleActiveHeroAbility('summon')}
                    disabled={sessionPaused || battleCompleted || !!rpgTargeting || rpgSceneActive || !rpgSummon.ready}
                    style={{ gridColumn: 'span 2', borderColor: rpgSummon.ready ? '#b3a0ff' : '#53636b', padding: '12px 10px' }}
                    title={lang === 'fr'
                      ? '100 ATB et 100 % de charge spéciale. Une utilisation par combattant et par combat ; choisis puis confirme les cibles.'
                      : '100 ATB and 100% special charge. Once per fighter per battle; choose and confirm targets.'}
                  >
                    <span className="combat-summon-kind">{rpgSummon.kind === 'summon' ? (lang === 'fr' ? 'INVOCATION' : 'SUMMON') : (lang === 'fr' ? 'RENFORT' : 'REINFORCEMENT')}
                    {' · '}</span>{rpgSummon.entityName || rpgSummon.name}
                    <span style={{ display: 'block', marginTop: 6, fontSize: 10, lineHeight: 1.5 }}>
                      {rpgSummon.used
                        ? (lang === 'fr' ? 'Déjà utilisé dans ce combat' : 'Already used this battle')
                        : (lang === 'fr' ? '100 ATB + charge 100 % · 1 fois par combat' : '100 ATB + 100% charge · Once per battle')}
                      {' · '}{opponentHasCommand ? (lang === 'fr' ? 'PavNum 5' : 'Numpad 5') : 'U'} / R1 · RB
                    </span>
                  </button>
                )}

                {stage.mode === 'Tactics' && selectedAction && (
                  <button
                    type="button"
                    onClick={handleCancelTacticsAction}
                    className="btn-retro"
                    title={lang === 'fr'
                      ? 'Annule la visee non confirmee et revient au deplacement avec les AP restants.'
                      : 'Cancel unconfirmed targeting and return to movement with remaining AP.'}
                    style={{
                      gridColumn: 'span 2',
                      padding: '8px 12px',
                      background: 'rgba(41, 128, 185, 0.34)',
                      borderColor: '#4fc3f7',
                      color: '#dff6ff',
                      fontSize: '10px',
                      fontWeight: 'bold'
                    }}
                  >
                    {lang === 'fr' ? 'ANNULER LA VISEE / DEPLACEMENT' : 'CANCEL TARGETING / MOVE'}
                  </button>
                )}

                {stage.mode === 'Tactics' && (
                  <button
                    onClick={() => {
                      if (!sessionPausedRef.current && engineRef.current?.skipActiveTurn?.()) {
                        sound.playSfx('confirm');
                      }
                    }}
                    className="btn-retro"
                    disabled={tacticsInputLocked}
                    title={lang === 'fr' ? 'Termine le tour du heros actif sans autre action.' : 'End the active hero turn without another action.'}
                    style={{
                      gridColumn: 'span 2',
                      padding: '8px 12px',
                      background: '#c0392b',
                      borderColor: '#ff4d4d',
                      color: '#fff',
                      fontSize: '11px',
                      fontWeight: 'bold',
                      textShadow: '0 0 5px #ff4d4d',
                      marginTop: '4px'
                    }}
                  >
                    ⏭️ {lang === 'fr' ? 'FINIR LE TOUR' : 'END TURN'}
                  </button>
                )}
              </div>
  );

  return (
    <div className={`battle-screen combat-immersive-surface combat-mode-${stage.mode.toLowerCase()} ${hudTheme ? 'game-hud-themed-interface' : ''}`}
      data-campaign-arena={campaignArena}
      data-hud-expanded={hudExpanded} data-battle-completed={battleCompleted} data-touch-controls={showTouchControls} data-targeting={Boolean(rpgTargeting)}
      style={{ '--combat-backdrop': backdropSrc ? `url("${backdropSrc}")` : 'none' }}>
      <GameHudThemeLayer theme={hudTheme} mode={stage.mode} />
      <div className="combat-scene-fill" aria-hidden="true" />
      <header className="combat-hud-header">
        <div className="combat-mission-heading">
          <span>{!!hunt?.plan.tier && <b className="hunt-seals">{huntLevels[hunt.plan.tier][lang==='fr'?0:1]} · {lang==='fr'?'Sceaux':'Seals'} {hunt.armor}/{hunt.plan.tier} · </b>}{stage.mode === 'Smash' ? (lang === 'fr' ? 'MÊLÉE' : 'MELEE') : stage.mode.toUpperCase()} / {stage.universe}
            {suture && <b data-suture-alert> · {suture.status(engineRef.current,lang)}</b>}
            {campaignArena && !hunt && engineRef.current?.maxWaves > 0 && <> · {lang === 'fr' ? 'Vague' : 'Wave'} {engineRef.current.wave}/{engineRef.current.maxWaves}</>}
          </span>
          <h1 hidden={Boolean(summonCaption || (hunt && bossState))}>{(stage.isCustomBattle && stage.mode === 'Tactics' && tacticsTerrainState?.battlefieldInfo?.label?.[lang]) || stageTitle}</h1>
          {(suture || hunt) && bossState && bossState.currentHp > 0 && <div className="suture-core-health">
            <strong>{hunt?'Phase '+hunt.phase+'/3':lang==='fr'?'Cœur':'Core'} · {bossState.name}</strong>
            <progress value={bossState.currentHp} max={bossState.maxHp} aria-label={hunt?(lang==='fr'?'PV de la cible':'Target HP'):lang==='fr'?'PV du cœur':'Core HP'}/>
            <b>{Math.ceil(bossState.currentHp)}/{bossState.maxHp} {lang==='fr'?'PV':'HP'}</b>
          </div>}
          {hunt && !battleCompleted && <HuntOrders engine={engineRef.current} lang={lang}
            locked={sessionPaused || !!rpgTargeting || preMatchLocked || !!activeDrawer || combatBooting || !!summonCaption}
            refresh={()=>setTeamState([...engineRef.current.heroes])}/>}
          <p hidden={Boolean(hunt || summonCaption || rpgEnemyIntent)}>{battleObjective}</p>
          {rpgEnemyIntent && <RpgEnemyIntent intent={rpgEnemyIntent} lang={lang} speed={speedMultiplier}
            locked={sessionPaused || !!rpgTargeting || preMatchLocked || !!activeDrawer || combatBooting}
            onCycleCover={cover => {
              const engine = engineRef.current;
              if (engine?.cover && !sessionPausedRef.current && engine.cover.cycle(engine, cover)) setTeamState([...engine.heroes]);
            }}
            onCover={cover => {
              const engine = engineRef.current;
              if (engine?.cover && !sessionPausedRef.current && engine.cover.protect(engine, cover)) setTeamState([...engine.heroes]);
            }} />}
          {stage.mode === 'RPG' && <div className="combat-rpg-caption" role="status" aria-atomic="true" lang={lang}>
            {summonCaption && <>
              <strong>{summonCaption.kind === 'reinforcement'
                ? (lang === 'fr' ? 'Renfort' : 'Reinforcement') : (lang === 'fr' ? 'Invocation' : 'Summon')}
                {' · '}{summonCaption.entityName}</strong>
              {summonCaption.actionName !== summonCaption.entityName && <span>{summonCaption.actionName}</span>}
            </>}
          </div>}
        </div>
        <nav className="combat-hud-tools" aria-label={lang === 'fr' ? 'Menu du combat' : 'Combat menu'}>
          {canPlanCampaign && <button type="button" data-campaign-plan aria-expanded={campaignPlanOpen}
            disabled={tacticsInputLocked || (!campaignPlanOpen && engineRef.current.actionPhase !== 'move')}
            onClick={() => setCampaignPlanTurn(campaignPlanOpen ? null : engineRef.current.turnSerial)}>
            {lang === 'fr' ? 'PLANIFIER' : 'PLAN'}
          </button>}
          {(stage.mode === 'RPG' || stage.mode === 'Tactics') && <button type="button" onClick={toggleAuto}
            aria-pressed={autoBattle} disabled={sessionPaused || battleCompleted}>
            AUTO <b>{autoBattle ? 'ON' : 'OFF'}</b>
          </button>}
          <button type="button" onClick={() => { sound.playSfx('click'); setSpeedMultiplier(prev => prev === 1 ? 2 : 1); }}
            disabled={sessionPaused || battleCompleted} aria-label={lang === 'fr' ? 'Changer la vitesse du combat' : 'Change combat speed'}>×{speedMultiplier}</button>
          <button type="button" onClick={() => setActiveDrawer(activeDrawer === 'briefing' ? null : 'briefing')}
            disabled={battleCompleted} aria-expanded={activeDrawer === 'briefing'}>{lang === 'fr' ? 'MISSION' : 'BRIEFING'}</button>
          <button type="button" onClick={() => setActiveDrawer(activeDrawer === 'arsenal' ? null : 'arsenal')}
            disabled={sessionPaused || battleCompleted} aria-expanded={activeDrawer === 'arsenal'}>{lang === 'fr' ? 'ARSENAL' : 'ARSENAL'} <b>{usedBattleItems}/{totalBattleItems}</b></button>
          <button type="button" onClick={() => setActiveDrawer(activeDrawer === 'controls' ? null : 'controls')}
            disabled={battleCompleted} aria-expanded={activeDrawer === 'controls'}>{lang === 'fr' ? 'COMMANDES' : 'CONTROLS'}</button>
          <button type="button" className="combat-hud-toggle" onClick={() => setHudExpanded(value => !value)} aria-pressed={hudExpanded}
            aria-label={lang === 'fr' ? 'Afficher les détails du HUD' : 'Show HUD details'}>HUD</button>
          {!dedicatedSession && <button type="button" onClick={requestPause} disabled={battleCompleted}
            aria-label={lang === 'fr' ? 'Mettre le combat en pause' : 'Pause combat'}>Ⅱ</button>}
        </nav>
      </header>
      {/* Boss Health Bar Display */}
      {!hunt && !suture && bossState && bossState.currentHp > 0 && (
        <div className="combat-boss-hud">
          <div style={{ fontSize: '11px', fontWeight: 'bold', color: '#e74c3c', marginBottom: '4px', textTransform: 'uppercase' }}>
            {getTranslation(lang, 'bossWarning', { name: bossState.name })}
          </div>
          <div style={{ height: '12px', background: 'rgba(0,0,0,0.6)', border: '1px solid #e74c3c', borderRadius: '4px', position: 'relative' }}>
            <div style={{
              height: '100%',
              width: `${(bossState.currentHp / bossState.maxHp) * 100}%`,
              background: 'linear-gradient(to right, #e74c3c, #ff3333)',
              boxShadow: '0 0 10px #e74c3c',
              transition: 'width 0.15s ease-out'
            }} />
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '9px', fontWeight: 'bold' }}>
              {bossState.currentHp} / {bossState.maxHp} HP
            </div>
          </div>
        </div>
      )}

      {/* Canvas */}
      <div className="combat-arena-frame">
        <div className="crt-overlay" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none', zIndex: 5 }} />

        <div
          role="status"
          aria-live="polite"
          aria-atomic="true"
          style={{
            position: 'absolute',
            width: 1,
            height: 1,
            padding: 0,
            margin: -1,
            overflow: 'hidden',
            clip: 'rect(0, 0, 0, 0)',
            whiteSpace: 'nowrap',
            border: 0
          }}
        >
          {preMatchAnnouncement
            ? preMatchAnnouncement.cueId === 'coordinates'
              ? `${preMatchAnnouncement.cue}. ${preMatchAnnouncement.message}`
              : preMatchAnnouncement.cue
            : ''}
        </div>

        {preMatchAnnouncement?.canSkip && (
          <button
            type="button"
            className="btn-retro melee-pre-match-skip"
            onClick={() => {
              if (!engineRef.current?.skipPreMatch?.()) return;
              clearMeleeControls();
              sound.playSfx('confirm');
            }}
            title={lang === 'fr'
              ? 'Ignore le compte a rebours uniquement pour cette session d entrainement.'
              : 'Skip the countdown for this training session only.'}
          >
            {lang === 'fr' ? 'PASSER EN ENTRAINEMENT' : 'SKIP IN TRAINING'}
          </button>
        )}



        <canvas
          ref={canvasRef}
          className="combat-stage-canvas"
          width={compactDistrict?548:1040}
          height={compactDistrict?568:460}
          tabIndex={stage.mode === 'Tactics' ? 0 : undefined}
          aria-label={stage.mode === 'Tactics'
            ? (lang === 'fr' ? 'Plateau tactique : cliquer ou utiliser les flèches pour sélectionner, Entrée pour confirmer sur les terrains à plusieurs hauteurs' : 'Tactical board: click or use arrow keys to select, Enter to confirm on multi-height terrain')
            : (lang === 'fr' ? `Terrain de ${stageTitle}` : `${stageTitle} battlefield`)}
          onClick={handleCanvasClick}
          onPointerDown={handleTacticsPointerDown}
          onPointerMove={handleTacticsPointerMove}
          onPointerUp={finishTacticsPointer}
          onPointerCancel={cancelTacticsPointer}
          onLostPointerCapture={cancelTacticsPointer}
          style={{
            display: 'block',
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            cursor: stage.mode === 'Tactics'
              ? selectedAction
                ? 'crosshair'
                : 'grab'
              : rpgTargeting ? 'crosshair' : 'default',
            touchAction: stage.mode === 'Tactics' ? 'none' : 'auto'
          }}
        />

        {customPresentation && (
          <div
            className="custom-battle-presentation"
            data-campaign={battleConfig ? undefined : 'true'}
            data-presentation-type={customPresentation.type}
            data-presentation-style={customPresentation.cosmetic.style || 'standard'}
            style={{
              '--presentation-color': customPresentation.cosmetic.color || '#39c5bb',
              '--presentation-duration': `${customPresentation.cosmetic.animation?.durationMs || customPresentation.cosmetic.visual?.durationMs || 1200}ms`
            }}
          >
            <div>
              <CosmeticAtlasPresentation
                mode={stage.mode}
                type={customPresentation.type}
                side={customPresentation.side}
                cosmetic={customPresentation.cosmetic}
              />
              <small>
                {customPresentation.side === 'both'
                  ? `P1 + ${battleConfig?.opponentControl === 'p2' ? 'P2' : 'CPU'}`
                  : customPresentation.side === 'opponent'
                    ? (battleConfig?.opponentControl === 'p2' ? 'P2' : 'CPU')
                    : 'P1'} // {
                  customPresentation.type === 'ko'
                    ? 'K.-O.'
                    : customPresentation.type === 'assist'
                      ? 'ASSIST'
                      : (lang === 'fr' ? 'ENTRÉE' : 'INTRODUCTION POSE')
                }
              </small>
              <strong>
                {customPresentation.cosmetic.name?.[lang]
                  || customPresentation.cosmetic.name?.fr
                  || customPresentation.cosmetic.universe}
              </strong>
            </div>
          </div>
        )}

        {(combatBooting || combatRuntimeError) && !battleCompleted && (
          <div style={{
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 0,
            zIndex: 9,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: combatRuntimeError ? 'rgba(2,0,5,0.92)' : 'rgba(2,0,5,0.62)',
            padding: '18px',
            textAlign: 'center'
          }}>
            <div style={{
              maxWidth: '520px',
              padding: '14px 18px',
              border: `1px solid ${combatRuntimeError ? '#e74c3c' : '#39c5bb'}`,
              background: 'rgba(0,0,0,0.72)',
              borderRadius: '6px',
              boxShadow: combatRuntimeError ? '0 0 18px rgba(231,76,60,0.25)' : '0 0 18px rgba(57,197,187,0.25)'
            }}>
              <div style={{ color: combatRuntimeError ? '#e74c3c' : '#39c5bb', fontWeight: 'bold', fontSize: '13px', marginBottom: '8px' }}>
                {combatRuntimeError
                  ? (lang === 'fr' ? 'SIGNAL DE BRECHE INSTABLE' : 'UNSTABLE BREACH SIGNAL')
                  : (lang === 'fr' ? 'SYNCHRONISATION DU COMBAT' : 'SYNCING COMBAT')}
              </div>
              <div style={{ color: '#ddd', fontSize: '11px', lineHeight: 1.45 }}>
                {combatRuntimeError ? (lang === 'fr' ? 'La mission a été interrompue. Retourne au Nexus pour relancer la connexion.' : 'The mission was interrupted. Return to the Nexus to reconnect.') : (lang === 'fr'
                  ? 'A.R.C.A. charge le decor, les signatures d escouade et les artefacts de terrain.'
                  : 'A.R.C.A. is loading the scene, squad signatures, and field artifacts.')}
              </div>
              {combatRuntimeError && <details style={{ marginTop: 12, fontSize: 12 }}>
                <summary>{lang === 'fr' ? 'Détails du signal' : 'Signal details'}</summary><p>{combatRuntimeError}</p>
              </details>}
              {!combatRuntimeError && spriteBootStatus && (
                <div style={{ color: '#ffeb3b', fontSize: '10px', lineHeight: 1.35, marginTop: '7px' }}>
                  {spriteBootStatus}
                </div>
              )}
              {combatRuntimeError && (
                <button
                  onClick={() => submitBattleExit('quit')}
                  className="btn-retro"
                  title={lang === 'fr' ? 'Retourne au hub apres une erreur de chargement du combat.' : 'Return to the hub after a combat loading error.'}
                  style={{ marginTop: '12px', borderColor: '#e74c3c', color: '#e74c3c', fontSize: '11px', padding: '7px 14px' }}
                >
                  {lang === 'fr' ? 'RETOUR HUB' : 'RETURN HUB'}
                </button>
              )}
            </div>
          </div>
        )}

        {battleAnomaly && !battleCompleted && (
          <div className="combat-anomaly-toast" style={{
            position: 'absolute',
            top: '12px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 6,
            padding: '7px 14px',
            background: 'rgba(0,0,0,0.72)',
            border: `1px solid ${battleAnomaly.color}`,
            color: battleAnomaly.color,
            borderRadius: '4px',
            fontSize: '11px',
            fontWeight: 'bold',
            textAlign: 'center',
            boxShadow: `0 0 12px ${battleAnomaly.color}55`
          }}>
            {battleAnomaly.text[lang]}
          </div>
        )}

        {stage.mode !== 'Smash' && itemNotice}

        {/* Victory/Defeat Overlay */}
        {battleCompleted && (
          <CombatResultDialog label={lang === 'fr' ? 'RAPPORT DE MISSION' : 'MISSION REPORT'}>
            <h1 className="cyber-title" style={{
              fontSize: '44px',
              color: battleResult === 'victory' ? '#2ecc71' : '#e74c3c',
              textShadow: battleResult === 'victory' ? '0 0 20px #2ecc71' : '0 0 20px #e74c3c',
              marginBottom: '20px'
            }}>
              {battleResult === 'victory' ? getTranslation(lang, 'victory') : getTranslation(lang, 'defeat')}
            </h1>
            <p style={{ fontSize: '15px', color: '#ccc', marginBottom: '30px' }}>
              {battleResult === 'victory'
                ? victoryRewardText
                : getTranslation(lang, 'defeatMsg')}
            </p>
            {battleResult === 'victory' && presentation?.victoryPose && (
              <div
                className="custom-battle-victory-pose"
                data-pose-style={presentation.victoryPose.style || 'standard'}
                style={{
                  '--presentation-color': presentation.victoryPose.color || '#2ecc71',
                  '--presentation-duration': `${presentation.victoryPose.animation?.durationMs || 1800}ms`
                }}
              >
                <CosmeticAtlasPresentation
                  mode={stage.mode}
                  type="victory"
                  side="player"
                  cosmetic={presentation.victoryPose}
                />
                <small>{lang === 'fr' ? 'POSE DE VICTOIRE ÉQUIPÉE' : 'EQUIPPED VICTORY POSE'}</small>
                <strong>
                  {presentation.victoryPose.name?.[lang]
                    || presentation.victoryPose.name?.fr
                    || presentation.victoryPose.universe}
                </strong>
              </div>
            )}
            {[...huntResultLines, ...trialResultLines, ...smashResultLines, ...tacticsResultLines].length > 0 && (
              <div style={{
                width: 'min(520px, 92%)',
                margin: '0 0 24px 0',
                padding: '12px 14px',
                border: '1px solid rgba(57,197,187,0.45)',
                background: 'rgba(4,18,28,0.72)',
                textAlign: 'left',
                color: '#dff',
                fontSize: '11px',
                lineHeight: 1.7
              }}>
                {[...huntResultLines, ...trialResultLines, ...smashResultLines, ...tacticsResultLines].map(line => <div key={line}>{line}</div>)}
              </div>
            )}
            <button
              onClick={() => submitBattleExit(battleResult, {
                battleItemsUsed: battlePickupsRef.current.filter(item => item.used).length,
                battleItemsTotal: battlePickupsRef.current.length,
                battleSummary
              })}
              className="btn-retro"
              title={stage.isCustomBattle
                ? (lang === 'fr' ? 'Ferme le resultat et retourne a la configuration du combat custom.' : 'Close the result and return to custom battle setup.')
                : (lang === 'fr' ? 'Valide le resultat du combat, applique les recompenses ou la defaite, puis retourne au hub.' : 'Confirm the combat result, apply rewards or defeat, then return to the hub.')}
              style={{
                fontSize: '16px',
                padding: '10px 26px',
                background: battleResult === 'victory' ? '#2ecc71' : '#e74c3c',
                color: '#fff',
                borderColor: '#fff'
              }}
            >
              {stage.isCustomBattle
                ? (lang === 'fr' ? 'RETOUR CONFIGURATION' : 'BACK TO SETUP')
                : getTranslation(lang, 'returnToHub')}
            </button>
          </CombatResultDialog>
        )}
      </div>


      {!battleCompleted && <div className="combat-hud-dock">
        {stage.mode === 'Smash' && itemNotice}
        {campaignPlanOpen && <div className="combat-terrain-overlay tactics-terrain-dock">
          <TacticsCampaignPlan key={campaignPlanTurn} engine={engineRef.current} lang={lang}
            disabled={tacticsInputLocked} onCell={activateTacticsCell} onClose={() => setCampaignPlanTurn(null)} />
        </div>}
        {stage.mode === 'Tactics' && tacticsTerrainState?.vertical && (
          <div className="combat-terrain-overlay tactics-terrain-dock">
            {tacticsTerrainState.glass&&<button type="button" className="gl-inspect" data-glass-cell={tacticsTerrainState.glass.count}
              disabled={tacticsInputLocked||!tacticsTerrainState.glass.cell}
              onClick={()=>{
                if(sessionPausedRef.current || battleCompleted)return;
                const engine=engineRef.current;
                if(engine?.inspectGlassMove(tacticsTerrainState.glass.cell,tacticsTerrainState.turnSerial)){
                  setTacticsTerrainState(engine.getTerrainViewState());
                }
              }}>
              ◇ {lang==='fr'?'Sceau':'Seal'} {tacticsTerrainState.glass.count}/2
              {tacticsTerrainState.glass.cell&&' · '+(lang==='fr'?'Examiner ':'Inspect ')+tacticsTerrainState.glass.coordinate}
            </button>}
            <TacticsTerrainPanel
              terrain={tacticsTerrainState}
              lang={lang}
              disabled={sessionPaused || battleCompleted || combatBooting}
              zoom={engineRef.current?.getCameraState?.()?.zoom || 1}
              onZoom={factor => {
                if (sessionPausedRef.current) return;
                engineRef.current?.zoomCameraAt?.(factor);
                setTacticsTerrainState(engineRef.current?.getTerrainViewState?.() || null);
              }}
              onResetCamera={() => {
                if (sessionPausedRef.current) return;
                engineRef.current?.resetCamera?.();
                setTacticsTerrainState(engineRef.current?.getTerrainViewState?.() || null);
              }}
              onLevelChange={level => {
                if (sessionPausedRef.current) return;
                engineRef.current?.setTerrainLevel?.(level);
                setTacticsTerrainState(engineRef.current?.getTerrainViewState?.() || null);
              }}
              onLevelCycle={direction => {
                if (sessionPausedRef.current) return;
                engineRef.current?.cycleTerrainLevel?.(direction);
                setTacticsTerrainState(engineRef.current?.getTerrainViewState?.() || null);
              }}
              onSurfaceSelect={id => {
                if (sessionPausedRef.current) return;
                engineRef.current?.selectTerrainSurface?.(id);
                setTacticsTerrainState(engineRef.current?.getTerrainViewState?.() || null);
              }}
              onSurfaceCycle={direction => {
                if (sessionPausedRef.current) return;
                engineRef.current?.cycleSelectedSurface?.(direction);
                setTacticsTerrainState(engineRef.current?.getTerrainViewState?.() || null);
              }}
              onArrivalOrder={(id, destination, turn) => {
                if (sessionPausedRef.current || battleCompleted) return;
                const engine = engineRef.current;
                engine?.selectArrivalOrder(id, destination, turn);
                setTacticsTerrainState(engine?.getTerrainViewState() || null);
              }}
              onConfirm={id => {
                if (sessionPausedRef.current || battleCompleted) return;
                const engine = engineRef.current;
                if (!engine || engine.turnSerial !== tacticsTerrainState.turnSerial) return;
                engine.handleSurfaceClick(id);
                setSelectedAction(engine.selectedAction);
                setTacticsTerrainState(engine.getTerrainViewState());
              }}
            />
          </div>
        )}
        <div className="combat-squad-strip" role="group" aria-label={lang === 'fr' ? 'Escouade active' : 'Active squad'}>
          {teamState.map((hero, index) => {
            const dead = !stage.nonCombatTrial && hero.currentHp <= 0;
            const selected = hero.id === activeHeroId;
            const maximum = hero.maxHp || hero.stats.hp;
            const underThreat = rpgEnemyIntent?.effect === 'damage' && rpgEnemyIntent.targets.some(target => target.id === rpgUnitId(hero));
            return <button type="button" key={hero.id} className={selected ? 'is-selected' : ''}
              data-threat={underThreat ? (rpgEnemyIntent.cover?.active ? 'guarded' : 'target') : undefined}
              data-ready={stage.mode === 'RPG' && !dead && hero.atb >= 100 && !hero.actionPending ? 'true' : undefined}
              aria-pressed={selected} onClick={() => swapActiveHero(hero.id)}
              disabled={sessionPaused || rpgSceneActive || preMatchLocked || (rpgTargeting ? !rpgTargeting.eligibleTargets.some(target => target.id === rpgUnitId(hero)) : dead)}
              title={`${hero.name}${typeof hero.atb === 'number' ? ` / ATB ${Math.round(hero.atb)}%` : ''}`}>
              <kbd>{stage.mode === 'Smash' ? index + 1 : underThreat ? (rpgEnemyIntent.cover?.active ? '◇' : '!') : selected ? '◆' : '◇'}</kbd><span><strong>{hero.name}</strong>
                <small>{stage.nonCombatTrial ? (lang === 'fr' ? 'ACTIF' : 'ACTIVE') : dead ? 'KO' : `${Math.max(0, Math.round(hero.currentHp))}/${maximum} HP`}
                  {hero.battleItemShield > 0 ? ` +${hero.battleItemShield} PROT` : ''}</small>
                {!dead && hero.combatEventBuffs?.resonance_rhythm > 0 &&
                  <span className="combat-rhythm" data-accent={isEventAccent(hero)}
                    title={lang === 'fr' ? 'Rythme de la Trame' : 'Thread rhythm'}>
                    {isEventAccent(hero) ? (lang === 'fr' ? '♫ ×1,5' : '♫ ×1.5') : '♫ ×1'}
                    <b>{Math.ceil(hero.combatEventBuffs.resonance_rhythm / 60)} s</b>
                  </span>}
                {!dead && hero.combatEventBuffs?.iris_invuln > 0 &&
                  <span className="combat-ward">{lang === 'fr' ? 'Abri' : 'Ward'}
                    <b>{Math.ceil(hero.combatEventBuffs.iris_invuln / 60)} s</b>
                  </span>}
                {stage.mode === 'RPG' && !dead && <span className="rpg-turn-meter">
                  {underThreat ? (rpgEnemyIntent.cover?.active ? (lang === 'fr' ? 'Garde' : 'Guard') : (lang === 'fr' ? 'Cible' : 'Target'))
                    : hero.atb >= 100 && !hero.actionPending ? (lang === 'fr' ? 'Prêt' : 'Ready') : 'ATB'}
                  <b>{Math.floor(hero.atb || 0)}%</b></span>}
                {!stage.nonCombatTrial && <i className="combat-hp-track"><b style={{ width: `${Math.max(0, Math.min(100, hero.currentHp / maximum * 100))}%` }} /></i>}
                {typeof hero.atb === 'number' && <i className="combat-atb-track" aria-label={`ATB ${Math.round(hero.atb)}%`}><b style={{ width: `${Math.max(0, Math.min(100, hero.atb))}%` }} /></i>}
              </span>
            </button>;
          })}
        </div>
        {stage.mode !== 'Smash' && <div className="combat-action-dock">
          <div className="combat-action-context"><strong>{opponentHasCommand ? 'P2 · ' : ''}{stage.mode === 'Tactics' ? engineRef.current?.activeUnit?.name : activeHeroObj?.name}</strong>
            <span>{stage.mode === 'Tactics' ? <>{selectedAction === 'defense' && engineRef.current?.attackRange?.[0]?.guard
              ? (lang === 'fr' ? 'GARDE · CHOISIS UNE FLÈCHE' : 'GUARD · CHOOSE AN ARROW')
              : selectedAction ? (lang === 'fr' ? 'CIBLE À CONFIRMER' : 'CHOOSE A TARGET') : (lang === 'fr' ? 'DÉPLACEMENT' : 'MOVEMENT')} · {Math.max(0, (engineRef.current?.movementBudget || 0) - (engineRef.current?.movementSpent || 0))} {lang === 'fr' ? 'PA' : 'AP'}</> : `ATB ${Math.round(activeHeroObj?.atb || 0)}%`}</span>
          </div>
          {standardActions}
          {missionCommandsAvailable && <button type="button" className="combat-mission-command" onClick={() => setActiveDrawer('arsenal')}
            disabled={sessionPaused}>{originalFinale?.seconds != null && `${originalFinale.seconds} s · `}{originalFinale?.locked ? originalFinale.verb[lang === 'fr' ? 0 : 1]
              : lang === 'fr' ? 'ACTIONS DE MISSION / SOUTIEN' : 'MISSION ACTIONS / SUPPORT'} ↗</button>}
        </div>}
        {stage.mode === 'Smash' && <div className="combat-melee-status">
          <MeleeControlsPanel lang={lang} presentation="hud" trial={Boolean(stage.nonCombatTrial)} maps={meleeInputMaps}
            team={teamState} touchMode={showTouchControls}
            runtimeActor={teamState.find(hero => hero.id === activeHeroId) || teamState[0]}
            superProfile={engineRef.current?.getMeleeSuper?.(teamState.find(hero => hero.id === activeHeroId) || teamState[0])} />
          <div className="combat-quick-specials">
            {playerSuper?.supported && <button type="button" disabled={sessionPaused || preMatchLocked || !playerSuper.ready}
              onClick={() => handleActiveHeroAbility('special')}>{playerSuper.name} <b>{playerSuper.ready ? (lang === 'fr' ? 'PRÊT' : 'READY') : `${Math.round(activeHeroObj?.specialCharge || 0)}%`}</b></button>}
            <button type="button" onClick={() => setActiveDrawer('arsenal')} disabled={sessionPaused}>
              {missionCommandsAvailable ? (lang === 'fr' ? 'MISSION / SOUTIEN' : 'MISSION / SUPPORT') : (lang === 'fr' ? 'RELIQUES / RENFORTS' : 'RELICS / ASSISTS')} ↗
            </button>
          </div>
        </div>}
      </div>}
      {!battleCompleted && rpgTargeting && <div className="combat-targeting-overlay">{targetingPanel}</div>}
      {stage.mode === 'Smash' && !battleCompleted && <MeleeControlsPanel lang={lang} presentation="touch"
        runtimeActor={teamState.find(hero => hero.id === activeHeroId) || teamState[0]}
        trial={Boolean(stage.nonCombatTrial)} maps={meleeInputMaps} onTouchAction={handleMeleeTouchAction}
        disabled={sessionPaused || preMatchLocked} />}

      <CombatDrawer open={activeDrawer === 'arsenal' && !battleCompleted} onClose={() => setActiveDrawer(null)}
        title={lang === 'fr' ? 'Arsenal & commandes de mission' : 'Arsenal & mission commands'} lang={lang}>
      {originalFinale && <OriginalRpgFinale key={originalFinale.step} encounter={originalFinale} lang={lang}
        disabled={sessionPaused || battleCompleted || preMatchLocked || rpgSceneActive || !!rpgTargeting}
        onResolve={(step, input) => {
          const engine = engineRef.current;
          if (sessionPausedRef.current || !engine?.resolveOriginalFinale(step, input)) return false;
          setTeamState([...engine.heroes]);
          setActiveDrawer(null);
          return true;
        }} />}
      {battleConfig?.fieldSuper && (
        <div style={{
          width: '100%',
          maxWidth: '1120px',
          display: 'grid',
          gridTemplateColumns: battleConfig.opponentControl === 'p2' ? '1fr 1fr' : '1fr',
          gap: 8,
          marginBottom: 10
        }}>
          {[
            { side: 'player', label: 'P1', key: 'T' },
            ...(battleConfig.opponentControl === 'p2' ? [{ side: 'opponent', label: 'P2', key: 'O' }] : [])
          ].map(entry => {
            const state = customFieldSuperState[entry.side] || { charge: 0, used: false };
            const ready = !state.used && state.charge >= 100 && !battleCompleted && !preMatchLocked;
            return (
              <button
                type="button"
                key={entry.side}
                className="btn-retro"
                onClick={() => activateCustomFieldSuper(entry.side)}
                disabled={!ready}
                style={{
                  padding: '8px 10px',
                  borderColor: ready ? (battleConfig.fieldSuper.color || '#ffeb3b') : '#34454b',
                  color: ready ? '#fff' : '#789096',
                  background: ready ? `${battleConfig.fieldSuper.color || '#ffeb3b'}22` : 'rgba(0,0,0,0.28)'
                }}
              >
                {entry.label} / {battleConfig.fieldSuper.name?.[lang] || battleConfig.fieldSuper.name?.fr || 'FIELD SUPER'}
                {' — '}
                {preMatchLocked
                  ? 'PRE-MATCH'
                  : state.used
                    ? (lang === 'fr' ? 'UTILISE' : 'USED')
                    : `${Math.round(state.charge)}% [${entry.key}]`}
              </button>
            );
          })}
        </div>
      )}

      {battleConfig?.cosmetics?.npcAssist && (
        <div style={{
          width: '100%',
          maxWidth: '1120px',
          display: 'grid',
          gridTemplateColumns: battleConfig.opponentControl === 'p2' ? '1fr 1fr' : '1fr',
          gap: 8,
          marginBottom: 10
        }}>
          {[
            { side: 'player', label: 'P1', key: 'Y' },
            ...(battleConfig.opponentControl === 'p2' ? [{ side: 'opponent', label: 'P2', key: 'P' }] : [])
          ].map(entry => {
            const used = customAssistState[entry.side]?.used;
            return (
              <button
                type="button"
                key={entry.side}
                className="btn-retro"
                onClick={() => activateCustomAssist(entry.side)}
                disabled={used || battleCompleted || preMatchLocked}
                style={{
                  padding: '8px 10px',
                  borderColor: used ? '#34454b' : (battleConfig.cosmetics.npcAssist.color || '#39c5bb'),
                  color: used ? '#789096' : '#fff',
                  background: used ? 'rgba(0,0,0,0.28)' : `${battleConfig.cosmetics.npcAssist.color || '#39c5bb'}22`
                }}
              >
                {entry.label} / {battleConfig.cosmetics.npcAssist.name?.[lang] || battleConfig.cosmetics.npcAssist.name?.fr || 'NPC ASSIST'}
                {' — '}
                {preMatchLocked
                  ? 'PRE-MATCH'
                  : used
                    ? (lang === 'fr' ? 'UTILISE' : 'USED')
                    : `[${entry.key}]`}
              </button>
            );
          })}
        </div>
      )}

      {/* Control Panel / Actions Dashboard */}
      <div className="combat-command-dashboard" style={{
        width: '100%',
        maxWidth: '1120px',
        display: 'grid',
        gridTemplateColumns: '1.2fr 2fr',
        gap: '20px',
        background: 'rgba(20, 15, 30, 0.75)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '6px',
        padding: '16px',
        boxSizing: 'border-box'
      }}>
        {/* Squad List */}
        <div style={{ borderRight: '1px solid #333', paddingRight: '15px' }}>
          <div style={{ fontSize: '12px', color: '#aaa', marginBottom: '8px' }}>{getTranslation(lang, 'teamSquad')}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {teamState.map((h) => {
              const isSelected = h.id === activeHeroId;
              const isDead = !stage.nonCombatTrial && h.currentHp <= 0;
              return (
                <button
                  type="button"
                  key={h.id}
                  onClick={() => swapActiveHero(h.id)}
                  disabled={preMatchLocked || (rpgTargeting ? !rpgTargeting.eligibleTargets.some(target => target.id === rpgUnitId(h)) : isDead)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '8px 12px',
                    background: isSelected ? 'rgba(57, 197, 187, 0.15)' : 'rgba(0,0,0,0.3)',
                    border: isSelected ? '1px solid #39c5bb' : '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '4px',
                    cursor: isDead || preMatchLocked ? 'default' : 'pointer',
                    opacity: isDead ? 0.4 : 1,
                    color: '#fff',
                    font: 'inherit',
                    textAlign: 'left'
                  }}
                >
                  <span style={{ fontWeight: 'bold', fontSize: '13px' }}>
                    {h.name.split(' ')[0]} {isSelected && '◀'}
                  </span>
                  <span style={{ fontSize: '11px', color: isDead ? '#e74c3c' : '#2ecc71' }}>
                    {stage.nonCombatTrial
                      ? (lang === 'fr' ? 'ACTIF' : 'ACTIVE')
                      : isDead ? 'KO' : `${Math.round(h.currentHp)}/${h.maxHp || h.stats.hp} HP${h.battleItemShield > 0 ? ` +${h.battleItemShield} PROT` : ''}`}
                  </span>
                </button>
              );
            })}
          </div>

          {battleConfig?.opponentControl === 'p2' && opponentState.length > 0 && (
            <div style={{ marginTop: 12, paddingTop: 10, borderTop: '1px solid rgba(255,138,80,0.25)' }}>
              <div style={{ fontSize: 10, color: '#ff8a50', marginBottom: 7 }}>P2 / {lang === 'fr' ? 'MENACES' : 'THREATS'}</div>
              <div style={{ display: 'grid', gap: 6 }}>
                {opponentState.map((enemy, index) => {
                  const runtimeId = enemy.runtimeId || enemy.id || enemy.name;
                  const selected = runtimeId === activeOpponentId;
                  return (
                    <button
                      type="button"
                      key={`${runtimeId}-${index}`}
                      onClick={() => stage.mode === 'RPG' && enemy.currentHp > 0 && swapActiveHero(runtimeId)}
                      className="btn-retro"
                      disabled={enemy.currentHp <= 0 || stage.mode === 'Tactics'}
                      style={{
                        padding: '6px 8px',
                        borderColor: selected ? '#ff8a50' : '#493b37',
                        color: enemy.currentHp > 0 ? '#ffd4bd' : '#6b4e46',
                        textAlign: 'left',
                        fontSize: 9
                      }}
                    >
                      {index + 7}. {enemy.name} — {Math.max(0, Math.round(enemy.currentHp || 0))}/{Math.round(enemy.maxHp || enemy.hp || 1)} HP
                      {typeof enemy.atb === 'number' ? ` / ATB ${Math.round(enemy.atb)}%` : ''}
                      {enemy.battleItemShield > 0 ? ` / ${enemy.battleItemShield} PROT` : ''}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <SignatureSequencePanel state={signatureState} lang={lang} />
          {stage.mode === 'Smash' && !stage.nonCombatTrial && playerSuper?.supported && <button type="button" className="btn-special" data-signature-super="player"
            disabled={sessionPaused || battleCompleted || preMatchLocked || !playerSuper.ready}
            onClick={() => handleActiveHeroAbility('special')} style={{ marginTop: 10, width: '100%' }}>
            {lang === 'fr' ? 'SUPER PERSONNEL — 100 %' : 'PERSONAL SUPER — 100%'}<br />{playerSuper.name}
          </button>}
          {stage.mode === 'Smash' && opponentSuper?.supported && <button type="button" className="btn-special" data-signature-super="opponent"
            disabled={sessionPaused || battleCompleted || preMatchLocked || !opponentSuper.ready}
            onClick={() => engineRef.current?.triggerOpponentAbility('special')} style={{ marginTop: 10, width: '100%' }}>
            P2 SUPER — 100 %<br />{opponentSuper.name}
          </button>}
          {/* Active Event Item triggering button */}
          {equippedEventId && equippedEvent && (
            <button
              onClick={handleActivateEventItem}
              data-signature-invocation={equippedEventId}
              disabled={eventItemUsed || awaitingGauge || sessionPaused || battleCompleted || preMatchLocked || !!signatureState || (invocationReadiness?.supported && !invocationReadiness.ready) || !activeHeroObj || activeHeroObj.currentHp <= 0}
              className="btn-retro"
              title={preMatchLocked
                ? (lang === 'fr' ? 'Indisponible pendant le pre-match.' : 'Unavailable during pre-match.')
                : eventItemUsed
                ? (lang === 'fr' ? 'Objet événementiel déjà utilisé pendant ce combat.' : 'Event item already used in this combat.')
                : (lang === 'fr' ? 'Une utilisation par combat. ' : 'Once per battle. ') + eventPreview}
              style={{
                marginTop: '10px',
                width: '100%',
                fontSize: '10px',
                padding: '8px',
                borderColor: eventItemUsed || preMatchLocked ? '#444' : '#ff4500',
                background: eventItemUsed || preMatchLocked ? 'transparent' : 'rgba(255, 69, 0, 0.12)',
                color: eventItemUsed || preMatchLocked ? '#777' : '#ff8c00',
                boxShadow: eventItemUsed || preMatchLocked ? 'none' : '0 0 10px rgba(255, 69, 0, 0.25)',
                fontWeight: 'bold',
                cursor: eventItemUsed || preMatchLocked ? 'not-allowed' : 'pointer'
              }}
            >
              {!preMatchLocked && !eventItemUsed &&
                <span style={{ display: 'block', marginBottom: 4, fontSize: '0.75rem' }}>
                  {lang === 'fr' ? 'Artefact équipé · 1 fois par combat' : 'Equipped artifact · Once per battle'}
                </span>}
              🌟 {preMatchLocked
                ? (lang === 'fr' ? 'PRÉ-MATCH VERROUILLÉ' : 'PRE-MATCH LOCKED')
                : eventItemUsed
                  ? getTranslation(lang, 'eventUsed')
                  : equippedEvent.name[lang].toUpperCase()}
              {(invocationReadiness?.supported || requiresGauge) && stage.mode === 'RPG' && !eventItemUsed &&
                <span style={{ display: 'block' }}>ATB {awaitingGauge ? Math.floor(activeHeroObj?.atb || 0) + ' / ' : ''}100 %</span>}
              {eventPreview && !preMatchLocked && !eventItemUsed && eventPreview !== equippedEvent.desc?.[lang] &&
                <span style={{ display: 'block', marginTop: 4, fontSize: '0.75rem', lineHeight: 1.3, textTransform: 'none', whiteSpace: 'normal' }}>{eventPreview}</span>}
            </button>
          )}

          {battlePickups.length > 0 && (
            <div style={{
              marginTop: '12px',
              padding: '10px',
              border: '1px solid rgba(57,197,187,0.28)',
              background: 'rgba(57,197,187,0.05)',
              borderRadius: '4px'
            }}>
              <div style={{ fontSize: '10px', color: '#39c5bb', fontWeight: 'bold', marginBottom: '7px', textTransform: 'uppercase' }}>
                {stage.mode === 'RPG'
                  ? (lang === 'fr' ? 'Commandes de relique' : 'Relic commands')
                  : (lang === 'fr' ? 'Artefacts de terrain' : 'Field artifacts')}
              </div>
              <div style={{ display: 'grid', gap: '6px' }}>
                {battlePickups.map(item => (
                  <button
                    key={item.pickupId}
                    onClick={() => stage.mode !== 'Tactics' && activateBattleItem(
                      item,
                      'panel',
                      opponentHasCommand ? 'opponent' : 'player'
                    )}
                    disabled={item.used || battleCompleted || preMatchLocked || stage.mode === 'Tactics' || (stage.mode === 'RPG' && (!activeHeroObj || activeHeroObj.atb < 100))}
                    className="btn-retro"
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      fontSize: '9px',
                      padding: '6px',
                      borderColor: item.used ? '#333' : item.color,
                      color: item.used ? '#555' : '#fff',
                      background: item.used ? 'rgba(0,0,0,0.18)' : `${item.color}14`,
                      opacity: item.used ? 0.55 : stage.mode === 'Tactics' ? 0.78 : stage.mode === 'RPG' && (!activeHeroObj || activeHeroObj.atb < 100) ? 0.52 : 1,
                      cursor: stage.mode === 'Tactics' ? 'default' : undefined
                    }}
                    title={stage.mode === 'Tactics'
                      ? (lang === 'fr'
                        ? 'En tactique, deplace une unite sur la case de cet artefact pour le declencher.'
                        : 'In tactics, move a unit onto this artifact tile to trigger it.')
                      : stage.mode === 'RPG'
                        ? item.rpg?.[lang]
                        : item.melee?.[lang]}
                  >
                    <img
                      src={getItemSpriteSrc(item)}
                      alt=""
                      onError={(event) => { event.currentTarget.style.display = 'none'; }}
                      style={{
                        width: '24px',
                        height: '24px',
                        objectFit: 'contain',
                        imageRendering: 'pixelated',
                        verticalAlign: 'middle',
                        marginRight: '6px'
                      }}
                    />
                    <span style={{ color: item.color, fontWeight: 'bold' }}>
                      {item.tier === 'ultimate' ? 'ULT' : item.tier === 'summon' ? 'PNJ' : item.role.toUpperCase()}
                    </span>
                    {' - '}
                    {item.name[lang]}
                  </button>
                ))}
              </div>
              {stage.mode === 'Tactics' && (
                <div style={{ fontSize: '8px', color: '#aaa', marginTop: '7px', lineHeight: 1.4 }}>
                  {lang === 'fr'
                    ? 'Declenchement par entree sur case uniquement.'
                    : 'Triggered only by stepping onto the tile.'}
                </div>
              )}
              {stage.mode === 'RPG' && (
                <div style={{ fontSize: '8px', color: '#aaa', marginTop: '7px', lineHeight: 1.4 }}>
                  {lang === 'fr'
                    ? 'Chaque relique de mission utilise la jauge ATB pleine du personnage actif.'
                    : 'Each mission relic spends the active fighter’s full ATB gauge.'}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Action Panel */}
        <div>
          {!rpgTargeting && targetingPanel}
          {stage.mode === 'RPG' && !opponentHasCommand && <RaamEncounterPanel
            encounter={raamEncounter} hero={activeHeroObj} lang={lang}
            paused={sessionPaused || battleCompleted || rpgSceneActive} targeting={Boolean(rpgTargeting)}
            onCommand={handleRaamCommand}
          />}
          {stage.mode === 'Tactics' && <SourceScenePanel scene={sourceScene} lang={lang}
            locked={sessionPaused || battleCompleted || preMatchLocked} onCommand={handleSourceSceneCommand}
            onAim={handleSourceSceneMaskAim} />}
          {stage.mode === 'Tactics' && !opponentHasCommand && <RexEncounterPanel
            encounter={rexEncounter} hero={engineRef.current?.activeUnit || activeHeroObj} lang={lang}
            paused={sessionPaused || battleCompleted || preMatchLocked} selectedAction={selectedAction}
            onSelectStinger={handleRexStingerSelection}
            onChaff={handleRexChaff}
          />}
          {stage.mode === 'RPG' && !opponentHasCommand && <PiratesCursePanel
            stage={stage} encounter={piratesCurseEncounter} hero={activeHeroObj} lang={lang}
            paused={sessionPaused || battleCompleted || rpgSceneActive} targeting={Boolean(rpgTargeting)}
            onCommand={handlePiratesCurseCommand}
          />}
          {stage.mode === 'Smash' && <AliensRescuePanel
            encounter={aliensRescueEncounter} hero={engineRef.current?.getActiveHero?.() || activeHeroObj} lang={lang}
            paused={sessionPaused || battleCompleted} inputLocked={preMatchLocked}
            onCommand={handleAliensRescueCommand}
          />}
          {stage.mode === 'Smash' && <BlackPearlAmmoPanel hero={sourceAmmoOpponent} mode={stage.mode} lang={lang} side="P2"
            paused={sessionPaused || battleCompleted} inputLocked={preMatchLocked}
            busy={sourceAmmoOpponent ? isMeleeMovementLocked(sourceAmmoOpponent) : true}
            hasTarget={opponentShotHasTarget} onShoot={handleOpponentSourceShot}
          />}
          {activeHeroObj ? (
            <>
              <BlackPearlAmmoPanel hero={sourceAmmoHero} mode={stage.mode} lang={lang}
                paused={sessionPaused || battleCompleted} inputLocked={preMatchLocked}
                busy={stage.mode === 'Smash' && isMeleeMovementLocked(sourceAmmoHero)}
                hasTarget={sourceShotHasTarget} curseActive={piratesCurseEncounter?.curseActive === true}
                onShoot={() => handleActiveHeroAbility('secondary')}
              />
              <div style={{ display: stage.mode === 'Smash' ? 'none' : 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <span style={{ fontWeight: 'bold', color: activeHeroObj.primaryColor || activeHeroObj.color || '#ff8a50' }}>
                  {opponentHasCommand ? 'P2 / ' : ''}{activeHeroObj.name.toUpperCase()} ACTIONS
                </span>
                {stage.mode === 'Tactics' && (
                  <span style={{ fontSize: '9px', color: '#ffb300' }}>
                    {selectedAction
                      ? `${lang === 'fr' ? 'VISEE' : 'TARGETING'}: ${selectedAction === 'rex_stinger' ? (lang === 'fr' ? 'Stinger de mission' : 'Mission Stinger') : getCombatantMoveName(activeHeroObj, selectedAction)}`
                      : (lang === 'fr' ? 'MODE DEPLACEMENT' : 'MOVEMENT MODE')}
                  </span>
                )}
              </div>

              <TacticsSupportPanel state={tacticsSupportState} lang={lang} locked={tacticsInputLocked} onTarget={activateTacticsCell} />
              {stage.mode === 'Tactics' && (
                <div style={{ fontSize: '9px', color: '#aaa', marginTop: '12px', textAlign: 'center' }}>
                  {lang === 'fr'
                    ? <>{tacticsTerrainState?.vertical ? <>Choisis une surface, puis confirme avec <strong>ALLER / CIBLER CETTE CASE</strong> ou Entrée. La coupe et la liste des surfaces permettent de choisir sous un pont. </> : <>Bouge sur une case <span style={{ color: '#2ecc71' }}>verte</span> ou choisis une attaque pour rester en place. </>}Reclique l attaque ou utilise <strong>ANNULER LA VISEE</strong> avant confirmation. Maintiens le clic et glisse pour la camera; molette pour zoomer. <span style={{ color: '#4fc3f7' }}>COVER</span> reduit les tirs.</>
                    : <>{tacticsTerrainState?.vertical ? <>Select a surface, then use <strong>MOVE / TARGET THIS CELL</strong> or Enter. The cut and surface list let you select beneath a bridge. </> : <>Move on a <span style={{ color: '#2ecc71' }}>green</span> cell or pick an attack to hold position. </>}Click it again or use <strong>CANCEL TARGETING</strong> before confirming. Hold and drag to pan; use the wheel to zoom. <span style={{ color: '#4fc3f7' }}>COVER</span> reduces shots.</>}
                </div>
              )}
            </>
          ) : (
            <div role="status" style={{ textAlign: 'center', color: '#bbc9d2', padding: '30px' }}>{lang === 'fr' ? 'Aucune signature disponible pour le moment.' : 'No signature is available right now.'}</div>
          )}
        </div>
      </div>

      </CombatDrawer>
      <CombatDrawer open={activeDrawer === 'briefing' && !battleCompleted} onClose={() => setActiveDrawer(null)} modal
        title={lang === 'fr' ? 'Briefing de mission' : 'Mission briefing'} lang={lang}>
        <div>
          <h2 style={{ margin: 0, fontSize: '18px', color: '#ff4500' }}>
            {lang === 'fr' ? 'ZONE DE BRÈCHE' : 'BREACH ZONE'} · {stageTitle}
          </h2>
          <span style={{ fontSize: '11px', color: '#aaa' }}>
            {lang === 'fr' ? 'Univers' : 'Universe'}: {stage.sourceUniverses?.join(' / ') || stage.universe} ({stage.mode.toUpperCase()})
          </span>
          {stage.modifier && (
            <div style={{ fontSize: '10px', color: stage.modifier.color || '#ffeb3b', marginTop: '4px' }}>
              {stage.modifier.name?.[lang] || stage.modifier.id}: {stage.modifier.desc?.[lang] || ''}
            </div>
          )}
          {stage.isSurvival && (
            <div style={{ fontSize: '10px', color: '#ff8c00', marginTop: '3px' }}>
              {lang === 'fr' ? 'Mode survie: récompenses augmentées, anomalies plus fréquentes.' : 'Survival mode: higher rewards, more unstable anomalies.'}
            </div>
          )}
          {stage.arcaAdaptation && (
            <div style={{ fontSize: '10px', color: '#2ecc71', marginTop: '3px' }}>
              {stage.nonCombatTrial
                ? (lang === 'fr'
                  ? 'A.R.C.A. conserve les données de la tentative précédente pour relire l objectif.'
                  : 'A.R.C.A. retains the previous attempt data to clarify the objective.')
                : (lang === 'fr'
                  ? `Adaptation A.R.C.A.: ${stage.bossName} scanne, +5% HP equipe.`
                  : `A.R.C.A. adaptation: ${stage.bossName} scanned, +5% team HP.`)}
            </div>
          )}
          {stage.mode === 'Tactics' && engineRef.current?.escortUnit && <p style={{ maxWidth: 700, fontSize: 11, color: '#a0e9ec' }}>{escortBriefing}</p>}
          {unstableTeamCount > 0 && !stage.nonCombatTrial && (
            <div style={{ fontSize: '10px', color: '#ffeb3b', marginTop: '3px' }}>
              {lang === 'fr'
                ? `Instabilite de repli: ${unstableTeamCount} heros a -5% stats pendant cette mission.`
                : `Retreat instability: ${unstableTeamCount} hero(es) at -5% stats for this mission.`}
            </div>
          )}
          {collectionBonusCount > 0 && (
            <div style={{ fontSize: '10px', color: '#2ecc71', marginTop: '3px' }}>
              {lang === 'fr'
                ? `Matrice Nexus: +${Math.min(30, collectionBonusCount * 2)}% toutes stats.`
                : `Nexus matrix: +${Math.min(30, collectionBonusCount * 2)}% all stats.`}
            </div>
          )}
        </div>
      <div style={{
        width: '100%',
        maxWidth: '1120px',
        display: 'grid',
        gridTemplateColumns: '1fr auto auto',
        gap: '10px',
        alignItems: 'center',
        marginBottom: '10px',
        padding: '10px 12px',
        background: 'rgba(0,0,0,0.28)',
        border: '1px solid rgba(57,197,187,0.22)',
        borderRadius: '5px',
        boxSizing: 'border-box'
      }}>
        <div style={{ fontSize: '11px', color: '#d9f7f5', lineHeight: 1.35 }}>
          <strong style={{ color: '#39c5bb' }}>{stage.bossName || stage.universe}</strong>
          {' - '}
          {battleObjective}
          <div style={{ marginTop: '3px', color: '#9fb9bd', fontSize: '10px' }}>{modeSignal}</div>
        </div>
        <div style={{ fontSize: '10px', color: '#ffeb3b', textAlign: 'center' }}>
          {lang === 'fr' ? 'Artefacts' : 'Artifacts'} {usedBattleItems}/{totalBattleItems}
        </div>
        <div style={{ fontSize: '10px', color: '#39c5bb', textAlign: 'center' }}>
          SFX {sound.muted ? 'OFF' : 'ON'} / {stage.mode}
        </div>
      </div>


      </CombatDrawer>
      <CombatDrawer open={activeDrawer === 'controls' && !battleCompleted} onClose={() => setActiveDrawer(null)} modal
        title={lang === 'fr' ? 'Commandes & affichage' : 'Controls & display'} lang={lang}>
        {stage.mode === 'Smash' ? <MeleeControlsPanel lang={lang} presentation="settings" trial={Boolean(stage.nonCombatTrial)}
          maps={meleeInputMaps} localP2={battleConfig?.opponentControl === 'p2'} onRemap={handleMeleeRemap} onReset={handleResetMeleeInputs} /> :
          <section className="combat-controls-reference">
            <h3>{lang === 'fr' ? 'Pilotage de l’escouade' : 'Squad controls'}</h3>
            <p>{lang === 'fr' ? 'Sélectionne une signature dans le HUD. Les capacités principales restent au bord du terrain; les reliques, invocations et actions propres à la mission sont dans l’arsenal.' : 'Select a signature in the HUD. Primary abilities remain at the battlefield edge; relics, invocations and mission-specific commands are in the arsenal.'}</p>
            {stage.mode === 'Tactics' ? <p>{lang === 'fr' ? 'Sélectionne une case verte pour te déplacer. Choisis une capacité puis une cible. Glisse sur le terrain pour déplacer la caméra, utilise la molette pour zoomer. Annuler la visée conserve les PA restants. Finir le tour attend que ton unité puisse agir.' : 'Select a green cell to move. Choose an ability, then a target. Drag the battlefield to pan and use the wheel to zoom. Cancel targeting keeps remaining AP. End turn is available when your unit can act.'}</p> :
              <p>{lang === 'fr' ? 'Une ATB pleine permet de choisir une action. Vérifie les cibles et confirme ou annule sans dépenser de ressource. L’option d’attente du ciblage se règle dans l’arsenal.' : 'A full ATB lets you choose an action. Review targets and confirm or cancel without spending resources. Targeting wait mode is available in the arsenal.'}</p>}
          </section>}
        {stage.mode === 'Smash' && <>
        <label className="game-toggle-setting"><input type="checkbox" checked={showTouchControls} onChange={event => setShowTouchControls(event.target.checked)} />
          <span>{lang === 'fr' ? 'Afficher les commandes tactiles à l’écran' : 'Show touch controls on screen'}</span></label>
        </>}
        <GameDisplaySettings lang={lang} />
        <div className="combat-pause-actions">
          <button type="button" className="btn-retro" onClick={() => setActiveDrawer(null)}>{lang === 'fr' ? 'REPRENDRE' : 'RESUME'}</button>
          {!onPauseRequest && <button type="button" className="btn-retro" onClick={() => setActiveDrawer('leave')}>{stage.isCustomBattle ? (lang === 'fr' ? 'RETOUR CONFIGURATION' : 'BACK TO SETUP') : getTranslation(lang, 'retreat')}</button>}
          {onPauseRequest && <button type="button" className="btn-retro" onClick={requestPause}>{lang === 'fr' ? 'MENU PAUSE' : 'PAUSE MENU'}</button>}
        </div>
      </CombatDrawer>
      <CombatDrawer open={activeDrawer === 'leave' && !battleCompleted} onClose={() => setActiveDrawer(null)} modal
        title={lang === 'fr' ? 'Quitter la mission ?' : 'Leave the mission?'} lang={lang}>
        <p>{stage.isCustomBattle ? (lang === 'fr' ? 'Tu retrouveras la configuration de la simulation.' : 'You will return to simulation setup.') :
          (lang === 'fr' ? 'Cette tentative restera inachevée. La progression déjà acquise est conservée.' : 'This attempt will remain incomplete. Your existing progress is preserved.')}</p>
        <div className="combat-pause-actions"><button type="button" className="btn-retro" onClick={() => setActiveDrawer(null)}>{lang === 'fr' ? 'CONTINUER LE COMBAT' : 'CONTINUE FIGHTING'}</button>
          <button type="button" className="btn-retro" onClick={() => submitBattleExit('quit')}>{lang === 'fr' ? 'CONFIRMER LE REPLI' : 'CONFIRM RETREAT'}</button></div>
      </CombatDrawer>
    </div>
  );
}
