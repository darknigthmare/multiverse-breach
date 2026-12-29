import { developerToolsEnabled } from '../game/developerWorkspace.js';
import { festivalBook } from '../game/windowFestivals.js';
import { lightStage } from '../game/stageLighting.js';
import { WindowPortal } from './WindowLine.jsx';
import { posts as windowPosts } from '../game/swallowLetters.js';
import { roofJournal } from '../game/windowRoutes.js';
import { lightDistrict } from '../game/windowArt.js';
import PostOffice from './PostOffice.jsx';
import { circleHint,glassAward } from '../game/glassChallenges.js';
import MosaicGlass from './MosaicGlass.jsx';
import GlassBrief from './GlassBrief.jsx';
import { finishGlass,glassIndex,glassFps,visitGlassCircle,restorePane } from '../game/stainedGlass.js';
import {WalkerJournal} from './WalkerRoom.jsx';
import {WalkerScope} from './useWalker.js';
import {cityWalkPose} from '../game/crossingWalker.js';
import {walkingCrew,walkerWardrobe} from '../game/walkingCrew.js';
import {paintScout} from '../game/mosaicInteriorPieces.js';
import MosaicInterior from './MosaicInterior.jsx';
import MosaicCounter from './MosaicCounter.jsx';
import MosaicDescent from './MosaicDescent.jsx';
import MosaicWorksite from './MosaicWorksite.jsx';
import MosaicArcades from './MosaicArcades.jsx';
import { visitArcade, visitDepths, visitWorksite } from '../game/mosaicDistrictTrials.js';
import { counterOutfit } from '../game/mosaicCounter.js';
import MosaicWorkshop from './MosaicWorkshop.jsx';
import { paletteSpriteImage, SPRITE_PALETTES } from '../game/spritePalette.js';
import { combatEventPreview } from '../game/combatEventPreview.js';
import { createLegacyStageCatalog } from '../game/legacyStageCatalog.js';
import { recordCustomBattleResult } from '../game/customBattleHistory.js';
import { createUniverseModifiers } from '../game/universeModifiers.js';
import { NEXUS_EDITIONS } from '../game/nexusEditions.js';
import { GAME_DESTINATIONS, destinationNavigation } from '../game/gameDestinations.js';
import { ModeSelector } from './NexusPanels.jsx';
import { DISCIPLINE_SPRITE_REGISTRY } from '../game/disciplineSprites.js';
import CloudMeadowGallery from './CloudMeadowGallery.jsx';
import { getMosaicExhibits, getMosaicExhibitView, getMosaicExhibitZones, drawMosaicService } from '../game/mosaicExhibits.js';
import { buildMosaicReconnaissanceDossier, normalizeMosaicReconnaissance, startMosaicReconnaissance, advanceMosaicReconnaissance, getMosaicReconnaissanceObjective } from '../game/mosaicReconnaissance.js';
import { normalizeMosaicCharacterMissions, getMosaicCharacterMissionCatalog, getMosaicCharacterMissionObjective, getMosaicCharacterMissionZones, getMosaicCharacterMissionWorldObjects, getMosaicCharacterMissionPropZones, getMosaicCharacterMissionCargo, startMosaicCharacterMission, restartMosaicCharacterMission, acceptMosaicCharacterMissionRequest, advanceMosaicCharacterMission, advanceMosaicCharacterMissionWalk, resolveMosaicCharacterMission, localizeCityMission } from '../game/mosaicCharacterMissions.js';
import { drawMosaicMissionObjectProp, drawMosaicMissionObjectLabel, selectMosaicMissionObjectLabel, getMosaicMissionOperation } from '../game/mosaicMissionOperations.js';
import {
  drawMosaicCityTerrain, drawMosaicCityLandmark, drawMosaicCitySignage, drawMosaicCityBuilding, drawMosaicUniverseScenery, drawMosaicNameplate
} from '../game/mosaicCityTerrain.js';
import { drawMosaicMissionCargo } from '../game/mosaicMissionCargo.js';
import { getMosaicMissionWalkApproach } from '../game/mosaicMissionWalks.js';
import MosaicCharacterMissions from './MosaicCharacterMissions.jsx';
import MosaicLanternJournal from './MosaicLanternJournal.jsx';
import { chooseLanternRoute, getLanternBook, getLanternZones, isLanternBench, operateLantern,
  nextCityLantern, pauseLantern, trackLantern, visitLanternStop } from '../game/mosaicLanterns.js';
import { drawLanternCompanion, drawLanternMap, drawLanternTrail, getLanternDisplays } from '../game/mosaicLanternArt.js';
import MosaicCityJourneys from './MosaicCityJourneys.jsx';
import { getMosaicStoryDestinations, getDistrictStories, canOpenCityEntry, getMosaicJourneyLeg, getMosaicAtlasLeg, getMosaicJourneyPage, drawMosaicJourney,
  startMirelleJourney, advanceMirelleJourney, getMirelleJourney, getMirelleJourneyZones } from '../game/mosaicCityJourneys.js';
import OcDlcLibrary from './OcDlcLibrary.jsx';
import MissionDirectory from './MissionDirectory.jsx';
import { getRouteGuidance } from '../game/missionRouteGuidance.js';
import SutureDirectory from './SutureDirectory.jsx';
import HuntBoard from './HuntBoard.jsx';
import { huntPlan, huntBrief, huntCompanion } from '../game/districtHunts.js';
import { companionBearing, drawScoutCompanion } from '../game/huntArt.js';
import { suturePlan, sutureBrief } from '../game/districtRpgMissions.js';
import WatchCampaign from './WatchCampaign.jsx';
import MissionIndex, { MissionRouteHelp } from './MissionIndex.jsx';
import MosaicCompass from './MosaicCompass.jsx';
import { getUniverseHubId, discoverCityView, discoverPromenade, getCityAtlas, getCityAtlasIndex, getCityBearing } from '../game/mosaicCityAtlas.js';
import { drawCityBearings, drawCityMiniStreets } from '../game/mosaicCityWayfinding.js';
import MosaicDistrictMap from './MosaicDistrictMap.jsx';
import { storeWatch } from '../game/watch/round.js';
import { cityClock, waitForShift } from '../game/mosaicCityClimate.js';
import { districtShuttle, boardCityShuttle, stepCityShuttle, leaveCityShuttle } from '../game/mosaicCityShuttle.js';
import { paintCityCar, paintCityStops, paintShuttlePath } from '../game/mosaicCityShuttleArt.js';
import { streetLight, shadeFacade } from '../game/mosaicStreetLight.js';
import { drawCitySky } from '../game/mosaicWeatherArt.js';
import { residentStep } from '../game/mosaicResidentSchedule.js';
import { weatherPatrol } from '../game/mosaicWeatherPatrol.js';
import { pulseLabel, streetTrial } from '../game/mosaicStreetEvents.js';
import { calibratedStations, commandCounter, visitCounter, inDoorway, districtTrial, districtTrialStride, interactDistrictTrial, openArch, revisitInterior, startDistrictTrial,
  stepDistrictTrial, trialInReach, trialPoint, trialText, trialTime } from '../game/mosaicDistrictTrials.js';
import { drawDistrictTrial, drawTrialMini } from '../game/mosaicDistrictTrialArt.js';
import { takeDistrictPhoto } from '../game/mosaicPhotoRally.js';
import { scenicStops } from '../game/mosaicLocalMap.js';
import { MOSAIC_DISTRICT_SIZE, getMosaicCityLayout, getMosaicLayoutObstacles, getMosaicRelayZones } from '../game/mosaicCityLayout.js';
import { startCityFlow, advanceCityFlow, cityFlowMessage, cityFlowPoint, cityFlowSpeed } from '../game/mosaicCityFlow.js';
import { drawCityFlow, drawFlowMap } from '../game/mosaicCityFlowArt.js';
import { activateMosaicRelay, advanceMosaicRelay, drawRelayMap, drawRelayPrompt } from '../game/mosaicCityRelays.js';
import MosaicPocketTerminal from './MosaicPocketTerminal.jsx';
import { createExtinctionRelayOperation, tickExtinctionRelayOperation, interactExtinctionRelayOperation, getExtinctionRelayStatus } from '../game/extinctionRelayOperation.js';
import { createExtinctionProtocolState, activateExtinctionProtocol, tickExtinctionProtocols, mitigateExtinctionProtocolDamage, damageExtinctionEnemy, drawExtinctionProtocols, getExtinctionProtocolBrief, clearExtinctionProtocolEffects, getExtinctionProtocolSpeedFactor, fireExtinctionPickupWeapon, getExtinctionPickupBrief } from '../game/extinctionSignatures.js';
import { getExtinctionFighterProfile } from '../game/extinctionFighterProfiles.js';
import { equipExtinctionFieldPickup, holsterExtinctionFieldWeapon, restoreExtinctionFieldWeapon, getExtinctionFieldWeaponReadout, clearExtinctionFieldEquipment } from '../game/extinctionFieldEquipment.js';
import { getExtinctionAimReadout, drawExtinctionAimReticle } from '../game/extinctionAimReadout.js';
import { drawExtinctionWorld } from '../game/extinctionWorld.js';
import { ExtinctionWebGL } from '../game/extinctionWebGL.js';
import { extinctionVanguard } from '../game/extinctionRoster.js';
import { deployExtinctionShield } from '../game/extinctionArena.js';
import { createExtinctionAssault, tickExtinctionAssault, jumpExtinctionAssault, assaultReadout,
  FIELD_LOADOUTS, extinctionFieldArm } from '../game/extinctionAssault.js';
import { EXTINCTION_WARDENS, approachExtinctionTarget, spawnExtinctionBrood, extinctionWardBrief } from '../game/extinctionWardens.js';
import { EXTINCTION_TITANS, startTitanSiege, titanObjective } from '../game/extinctionTitans.js';
import { drawTitan } from '../game/extinctionTitanArt.js';
import { startExtinctionBreach, extinctionBreachBrief, extinctionBreachObjective } from '../game/extinctionBreach.js';
import { drawAssaultHud } from '../game/extinctionAssaultHud.js';
import { getExtinctionGuidance, drawExtinctionRouteRadar, selectExtinctionGuidance } from '../game/extinctionGuidance.js';
import { drawExtinctionHazardRadar, getExtinctionHazardAlert, drawExtinctionHazardAlert } from '../game/extinctionHazards.js';
import { getExtinctionArena, getExtinctionPassage, crossExtinctionPassage, getExtinctionSwitch, openExtinctionShutter, projectExtinctionPoint, hasExtinctionSight, advanceExtinctionPlayer, advanceExtinctionPursuit, placeExtinctionEntity, jumpExtinction } from '../game/extinctionArena.js';
import { EXTINCTION_CONTACT_PERIOD, getExtinctionRole, getExtinctionRoleReadout, getExtinctionMissionMeter, describeExtinctionRole, getExtinctionContactCue, extinctionContactPressure, absorbExtinctionContact, tickExtinctionRole, activateExtinctionRole, drawExtinctionContactRing } from '../game/extinctionRoles.js';
import { ExtinctionRoleButton, ExtinctionMissionMeter, ExtinctionContactReadout, ExtinctionMarkButton } from './ExtinctionRoleHud.jsx';
import ExtinctionArenaPlan from './ExtinctionArenaPlan.jsx';
import { createExtinctionResonance, getExtinctionCircle, getExtinctionLinkHint, tickExtinctionTerrain } from '../game/extinctionResonance.js';
import ExtinctionPrimaryAction from './ExtinctionPrimaryAction.jsx';
import { EXTINCTION_FIELD_DIRECTIVES, createExtinctionFieldDirective, getExtinctionDirectiveTarget, interactExtinctionFieldDirective, tickExtinctionFieldDirective, getExtinctionHuntLock, markExtinctionHuntTarget, canAdvanceExtinctionDirectiveWave, canCompleteExtinctionFieldDirective, getExtinctionDirectiveSpeedFactor, getExtinctionFieldDirectiveStatus, getExtinctionMargin, getExtinctionRadarPoint, drawExtinctionDirectiveMarkers } from '../game/extinctionFieldDirectives.js';
import { DrillDoor } from './ExtinctionDrill.jsx';
import ExtinctionFighterBriefing from './ExtinctionFighterBriefing.jsx';
import { mosaicResidentArrivals } from '../game/mosaicStreetResidents.js';
import { getMosaicResidentCatalog, getMosaicResidentView, getMosaicStreetResidents, MOSAIC_RESIDENT_GROUP_SIZE } from '../game/mosaicResidents.js';
import { beginMosaicResidentDialogue, getMosaicResidentDialogue, getMosaicReconnaissanceLedger } from '../game/mosaicResidentDialogue.js';
import { getPortalBoosterArt } from '../game/portalBoosterCatalog.js';
import { drawStreetService } from '../game/mosaicStreetServices.js';
import { drawStreetCodex } from '../game/mosaicStreetCodex.js';
import { getUniverseHubPlace } from '../game/mosaicUniversePlaces.js';
import { drawCrossingBracer } from '../game/crossingBracers.js';
import { wornCrossingSuit } from '../game/crossingSuits.js';
import { getExtinctionDestinations, getExtinctionRoster, getExtinctionHandFrame, getExtinctionHandSourceRect, getExtinctionHandPlacement, getExtinctionProjectilePlacement, drawExtinctionSchematic } from '../game/extinctionContent.js';
import CharacterWardrobe from './CharacterWardrobe.jsx';
import PaletteWardrobe from './PaletteWardrobe.jsx';
import { applyActorAppearance, applyPlayerAppearance } from '../game/wardrobe.js';
import React, { lazy, Suspense, useCallback, useEffect, useEffectEvent, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { HEROES_DB as BASE_HEROES_DB, EQUIP_ITEMS_DB, EVENT_ITEMS_DB, SYNERGIES_DB } from '../game/heroes';
import { getTranslation } from '../game/translation';
import { drawPixelSprite, getGeneratedSpriteBounds, getOpenAiBackdropSrc } from '../game/renderer';
import sound from '../game/soundEngine';
import { getProgressKeys, rollProgressCalendar } from '../game/progressCalendar.js';
import { CORE_CODEX_ENTRIES, LORE_DB } from '../game/lore';
import { ENEMIES_DB, getFinalGameBoss } from '../game/enemies';
import { SOURCE_SCENE_STAGES } from '../game/sourceSceneStages.js';
import { CANON_PRIORITY_STAGES } from '../game/canonPriorityStages.js';
import { isUniverseCombatMission } from '../game/missions/universeMissionCategory.js';
import { getCanonicalEncounterBriefing } from '../game/canonEncounterBriefing.js';
import { resolveStageArchiveBoss } from '../game/canonicalArchiveLore.js';
import { EXPANDED_EVENT_SHOP_ITEMS, EXPANDED_FACTION_UNIVERSES, EXPANDED_STAGE_ID_BY_UNIVERSE, getExpandedStages, getResolvedLoreWorldBossPolicy } from '../game/expandedUniverses';
import { inferNonCombatTrial } from '../game/nonCombatTrial';
import { getCharacterPlaque } from '../game/characterPlaques';
import { createPlayerHero } from '../game/playerHero';
import { sceneJournalPreview } from '../game/scenePresentation.js';
import { ARC_CAMPAIGN_DETAILS, CHARACTER_NARRATIVE_ARCS, FUSION_MISSIONS, META_NEXUS_RECOMMENDATIONS, REPUTATION_TRACKS, SKIN_CATALOG, SPECIAL_EVENTS, TRIO_NARRATIVE_ARCS, UNIVERSE_NARRATIVE_ARCS } from '../game/narrativeSystems';
import {
  FACTION_RULES,
  applyFactionBonuses,
  getReputationRank,
  resolveMissionFactionIds,
  resolveUniverseFactionIds
} from '../game/factionProgression';
import { getSpecialEventRewardById } from '../game/specialEvents';
import {
  OC_CAMPAIGN,
  OC_CAMPAIGN_CHAPTERS,
  OC_CAMPAIGN_ENDINGS,
  OC_CAMPAIGN_EPILOGUE,
  OC_CAMPAIGN_MISSIONS,
  OC_ORIGIN_LOCKS,
  getNextOcCampaignMission,
  getOcCampaignEnding,
  getOcCampaignMission
} from '../game/ocCampaign';
import { CORRECTED_CANON_HERO_SPRITES, getEnemySpriteSheetSrc, getHeroCompleteSpritePack, getHeroSpriteSheetSrc, getItemSpriteSrc, getSpritePreviewPosition, getSpriteSheetLayout, MIRELLE_COMPLETE_SPRITES } from '../game/spriteAssets';
import { getBattleItemsForUniverse } from '../game/battleItems';
import { getQuarantinedCanonSprite } from '../game/runtimeSpriteQuarantine.js';
import { getReviewedDcP0Bust } from '../game/historicalDcP0SpriteQuarantine.js';
import ReviewedActorPortrait from './ReviewedActorPortrait.jsx';
import { activeAnchorVisual } from '../game/anchorWorkshop.js';
import { OPENAI_COSMETIC_VISUALS, resolveActiveHudTheme } from '../game/cosmeticVisualAssets';
import { getEventLoreDescription, getGearLoreDescription, getStageLoreDescription, getUniverseLoreDescription } from '../game/loreDescriptions';
import spriteAvailability from '../../public/sprites/generated/sprite-availability.json';
import { getDlcUniverseKeys, isBaseGameUniverse, isOriginalCampaignUniverse } from '../game/dlcConfig';
import { getDlcManifest } from '../../DLC/index.js';
import { getStableContentIndex } from '../game/dlcContentIdentity.js';
import { getDlcInstallationSummary, getInstalledDlcUniverseKeys, isUniverseInstalled } from '../game/dlcInstallation.js';
import { getRuntimeHiddenUniverses, updateInstalledUniverseVisibility } from '../game/dlcPlayerState.js';
import { FEATURED_UNIVERSE_ICONS } from '../game/featuredUniversePacks';
import { OC_DLC_PACKS, getOcDlcPackByUniverse, isOcDlcMissionUnlocked } from '../game/ocDlcPacks';
const RaceMode = lazy(() => import('./RaceMode'));
const FighterMode = lazy(() => import('./FighterMode'));
const CustomBattleMode = lazy(() => import('./CustomBattleMode'));
import RegulationImagePreview from './RegulationImagePreview';
import UniverseArchiveReader from './UniverseArchiveReader.jsx';
import { getOcCampaignResumeTarget, getOcCampaignUiProgress } from '../game/ocCampaignUiProgress';
import { getCityEndingEchoes } from '../game/ocCampaignEchoes.js';
import { OC_DLC_UNIVERSE_KEYS } from '../game/ocDlcPacks';
import { buildArchiveThreatCatalog, canInspectUniverseArchive, normalizeArchiveLivingWorld } from '../game/universeArchiveView';
import GameHudThemeLayer from './GameHudThemeLayer';
import CgGallery from './cg/CgGallery';
import { autoComposeMissionTeam, evaluateMissionAccess } from '../game/missions/missionAccessRules';
import { isArcReplayProgressionBypassed } from '../game/missions/missionReplayPolicy';
import { projectUniverseArcDeploymentPhases } from '../game/missions/missionStageProjection';
import { resolveRiftDossierAssetSrc } from '../game/riftDossierAssets';
import CatalogPagination from './CatalogPagination';
import HubCodexRecords from './HubCodexRecords.jsx';
import { HubLogisticsHero, HubEquipmentSlot, HubLogisticsItem, HubRelicFusionCard, HubLogisticsEmpty, HubShopCard } from './HubLogisticsWorkspace.jsx';
import { catalogSearchText, paginateCatalog, updateCatalogView } from '../game/catalogPagination';
import { getNarrativePage, getPersonalStoryTimeline } from '../game/narrativeArcIndex.js';
import { calculateSquadReadiness, proposeRelicAssignment, proposeSquad } from '../game/squadPreparation';
import SquadProposalPanel from './SquadProposalPanel';
import AnchorCustomizationPanel from './AnchorCustomizationPanel';
import { HeroRosterList, HeroTrainingControls, SquadMemberCard, SquadReserveCard, AnchorIdentityPanel } from './HubCommandDeck';
import { advanceMosaicGuide, advanceMosaicPlayer, clampMosaicPosition, createMosaicGuide, findMosaicWalkablePosition, getMosaicDestinationView, getMosaicDrawDepth, getMosaicGuideStep, getMosaicInteractionTargets, getMosaicScenery, getMosaicSceneObstacles, getMosaicUniverseCatalog, getMosaicZoneAnchor, isMosaicPositionBlocked, isMosaicSegmentClear, MOSAIC_CITY_ART, MOSAIC_WELCOME, resolveMosaicInteraction, transitionMosaicGuide } from '../game/mosaicCityRuntime';
import { createFixedStepClock } from '../game/fixedStepClock';
import {
  ARC_UNLOCK_RULES,
  projectCharacterArcStage,
  resolveMissionHeroLevelRequirement
} from '../game/characterArcStage';
import './MosaicCityHub.css';
import './HubImmersion.css';
import HubWorkspaceFrame from './HubWorkspaceFrame.jsx';
import ImmersiveDrawer from './ImmersiveDrawer.jsx';
import MosaicGuidePanel from './MosaicGuidePanel.jsx';
import { MosaicEvidenceLedger } from './MosaicResidentDialogue.jsx';
import MosaicResidentConversation from './MosaicResidentConversation.jsx';
import NexusFieldBriefing from './NexusFieldBriefing.jsx';
import ExtinctionDuo from './ExtinctionDuo.jsx';
import { callOperator, createOperator, duoBrief, duoSupport, operate, operatorKeys, operatorReport, operatorView, tickOperator } from '../game/extinctionDuo.js';
import { NEXUS_FIELD_OPERATION_ID, getNexusFieldAccess, getNexusFieldCompletion, createNexusFieldOperation, getNexusFieldReturnMarker, getExtinctionLootTarget, openNexusFieldReturn, getNexusFieldObjective, drawNexusFieldRadarMarker, interactNexusFieldReturn, getNexusFieldRunProof, clearNexusFieldOperation } from '../game/nexusFieldOperation.js';
import GameDisplaySettings from './GameDisplaySettings.jsx';
import AudioControl from './AudioControl.jsx';
import NetworkStatusBadge from './NetworkStatusBadge.jsx';
import useSceneViewport from './useSceneViewport.js';
import useExtinctionViewLayout from './useExtinctionViewLayout.js';
import SceneHoldButton from './SceneHoldButton.jsx';
import useModalDialog from './collection/useModalDialog.js';
import { createSceneInputs, emptySceneAim, advanceSceneAim } from '../game/sceneInputs.js';
import { applyExtinctionReport, compareGearBoosts, EXTINCTION_VARIANTS, extinctionVariantWins, getMosaicCameraPosition, normalizeExtinctionReport, normalizeHubNavigation, restoreMosaicLocation, snapshotMosaicLocation } from '../game/immersiveHubState.js';

const TAU = Math.PI * 2;
const getFeaturedUniverseIconSrc = (universe) => FEATURED_UNIVERSE_ICONS[universe] || null;

const getLocalizedText = (entry, lang, fallback = '') => {
  if (!entry) return fallback;
  if (typeof entry === 'string') return entry;
  return entry[lang] || entry.fr || entry.en || fallback;
};

const getNonCombatStageDetails = (stage, lang) => {
  const isNonCombat = stage?.nonCombat === true
    || stage?.nC === true
    || Boolean(stage?.nonCombatTrial)
    || stage?.finalePolicy?.nonCombat === true
    || stage?.finalePolicy?.policy === 'nonCombatFinal';
  if (!isNonCombat) return null;

  const trial = stage.nonCombatTrial || inferNonCombatTrial(stage.finalePolicy, {
    stage,
    universe: stage.universe,
    sourceId: stage.encounterId || `stage-${stage.id}`,
    sourceName: stage.name
  });
  const fallbackTitle = getLocalizedText(stage.displayName, lang, stage.name || stage.universe);
  const title = getLocalizedText(trial?.title, lang, getLocalizedText(stage.finalePolicy?.name, lang, fallbackTitle));
  const objective = getLocalizedText(
    trial?.objective,
    lang,
    getLocalizedText(
      stage.finalePolicy?.objective,
      lang,
      stage.loreDescription || (lang === 'fr' ? `Reussir l epreuve ${title}.` : `Complete the ${title} trial.`)
    )
  );
  return { title, objective };
};

// Les dossiers privilégient toujours l'illustration propre à la mission. Les
// profils dynamiques et le décor univers/mode restent des replis OpenAI sûrs.
const getRiftDossierArtSrc = (stage, fallback = null) => {
  const profileKey = stage?.stageAssetPlan?.profileKey;
  return stage?.dossierArt
    || stage?.stageArt
    || stage?.image
    || resolveRiftDossierAssetSrc(stage)
    || (profileKey ? getOpenAiBackdropSrc(profileKey, stage?.mode) : null)
    || getOpenAiBackdropSrc(stage?.universe, stage?.mode)
    || fallback;
};

// Gear Shop visuals try the OpenAI item asset first. The compact glyph is only
// exposed after a missing source or a real loading error, including to readers.
function GearShopItemVisual({ item, lang, accent, fallbackGlyph }) {
  const spriteSrc = getItemSpriteSrc(item);
  const [spriteFailed, setSpriteFailed] = useState(!spriteSrc);
  const itemName = getLocalizedText(item.name, lang, item.id);

  useEffect(() => {
    setSpriteFailed(!spriteSrc);
  }, [spriteSrc]);

  if (spriteFailed) {
    return (
      <span
        role="img"
        aria-label={lang === 'fr'
          ? `Illustration indisponible pour ${itemName}`
          : `Illustration unavailable for ${itemName}`}
        style={{
          transform: 'rotate(-45deg)',
          color: '#fff',
          fontSize: fallbackGlyph.length > 5 ? '10px' : '14px',
          fontWeight: 'bold',
          textAlign: 'center',
          textShadow: `0 0 8px ${accent}`,
          maxWidth: '68px',
          lineHeight: 1.05
        }}
      >
        {fallbackGlyph}
      </span>
    );
  }

  return (
    <img
      src={spriteSrc}
      alt={lang === 'fr' ? `Illustration OpenAI de ${itemName}` : `OpenAI artwork of ${itemName}`}
      loading="lazy"
      decoding="async"
      onError={() => setSpriteFailed(true)}
      style={{
        width: '82%',
        height: '82%',
        maxWidth: '74px',
        maxHeight: '74px',
        objectFit: 'contain',
        imageRendering: 'pixelated',
        transform: 'rotate(-45deg)',
        filter: `drop-shadow(0 0 7px ${accent}aa)`
      }}
    />
  );
}

const getProfileBannerBackground = (banner) => {
  if (!banner) return undefined;
  const color = banner.color || '#39c5bb';
  const base = `linear-gradient(135deg, ${color}24, rgba(2,4,10,.78) 58%)`;
  const patterns = {
    'linear-grid': `linear-gradient(${color}18 1px, transparent 1px), linear-gradient(90deg, ${color}18 1px, transparent 1px), ${base}`,
    'concentric-rings': `repeating-radial-gradient(circle at 12% 0%, ${color}28 0 2px, transparent 3px 22px), ${base}`,
    'diagonal-shards': `repeating-linear-gradient(132deg, transparent 0 24px, ${color}20 25px 27px, transparent 28px 48px), ${base}`,
    'signal-bars': `repeating-linear-gradient(90deg, ${color}20 0 8px, transparent 9px 22px), ${base}`
  };
  const pattern = patterns[banner.visual?.pattern]
    || `radial-gradient(circle at 12% 0%, ${color}44, transparent 38%), ${base}`;
  const frame = banner.visual?.image || OPENAI_COSMETIC_VISUALS.profileBanner.image;
  const backdrop = getOpenAiBackdropSrc(banner.universe, 'Combat')
    || '/images/missions/fusion-rifts.webp';
  return `url(${frame}) center / 100% 100% no-repeat, ${pattern}, linear-gradient(180deg, rgba(0,0,0,.08), rgba(0,0,0,.56)), url(${backdrop}) center / cover no-repeat`;
};

function OperationsSectionTabs({ lang, items, activeId, onChange, label }) {
  return (
    <div
      className="operations-section-tabs"
      role="tablist"
      aria-label={label || (lang === 'fr' ? 'Sections du dossier' : 'Dossier sections')}
    >
      {items.map(item => (
        <button
          key={item.id}
          type="button"
          role="tab"
          aria-selected={activeId === item.id}
          onClick={() => onChange(item.id)}
          title={getLocalizedText(item.tooltip, lang, getLocalizedText(item.label, lang))}
        >
          <span>{getLocalizedText(item.label, lang)}</span>
          {item.count !== undefined && <b>{item.count}</b>}
        </button>
      ))}
    </div>
  );
}

const DEDICATED_GAME_MODES = {
  custom: {
    fr: 'COMBAT CUSTOM',
    en: 'CUSTOM BATTLE'
  },
  fighter: {
    fr: 'COMBAT A.R.C.A.',
    en: 'A.R.C.A. FIGHTER'
  },
  nexus: {
    fr: 'CITE-MOSAIQUE',
    en: 'MOSAIC CITY'
  },
  race: {
    fr: 'COURSE A.R.C.A.',
    en: 'A.R.C.A. RACE'
  },
  extinction: {
    fr: 'ZONE D EXTINCTION',
    en: 'EXTINCTION ZONE'
  }
};

function DedicatedGameSessionChrome({
  lang,
  mode,
  paused,
  audioSettings = { musicVolume: 0.7, sfxVolume: 0.8, muted: false },
  onChangeAudioSetting,
  onToggleMute,
  isOnline = true,
  onOpenPause,
  onResume,
  onConfirmExit
}) {
  const [pauseSection, setPauseSection] = useState('session');
  useEffect(() => { if (!paused) setPauseSection('session'); }, [paused]);
  const pauseButtonRef = useRef(null);
  const dialogRef = useRef(null);
  const previousFocusRef = useRef(null);

  // La pause garde le focus dans la modale puis le rend au controle precedent.
  useEffect(() => {
    if (!paused || typeof document === 'undefined') return undefined;
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    const pauseButton = pauseButtonRef.current;
    previousFocusRef.current = document.activeElement === document.body
      ? pauseButton
      : document.activeElement;
    const getFocusableControls = () => Array.from(dialog.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    ));
    getFocusableControls()[0]?.focus();

    const trapPauseFocus = event => {
      if (event.key !== 'Tab' || event.defaultPrevented || dialog.closest('[inert]')) return;
      const controls = getFocusableControls();
      if (!controls.length) {
        event.preventDefault();
        dialog.focus();
        return;
      }
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      } else if (!dialog.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', trapPauseFocus);
    return () => {
      document.removeEventListener('keydown', trapPauseFocus);
      const previousFocus = previousFocusRef.current;
      window.requestAnimationFrame(() => {
        if (previousFocus?.isConnected && !previousFocus.closest('[inert]')) previousFocus.focus();
        else if (!pauseButton?.closest('[inert]')) pauseButton?.focus();
      });
    };
  }, [paused]);

  if (!mode) return null;
  const modeLabel = DEDICATED_GAME_MODES[mode]?.[lang] || DEDICATED_GAME_MODES[mode]?.fr || mode;
  const isPersistentNexus = mode === 'nexus';
  return (
    <>
      <div
        className="dedicated-game-toolbar"
        aria-label={lang === 'fr' ? 'Session de jeu active' : 'Active game session'}
        aria-hidden={paused ? 'true' : undefined}
      >
        <div>
          <span>{lang === 'fr' ? 'SESSION IMMERSIVE' : 'IMMERSIVE SESSION'}</span>
          <strong>{modeLabel}</strong>
        </div>
        <button
          ref={pauseButtonRef}
          type="button"
          className="btn-retro dedicated-game-pause-button"
          onClick={onOpenPause}
          aria-haspopup="dialog"
          aria-expanded={paused}
          disabled={paused}
        >
          {lang === 'fr' ? 'PAUSE' : 'PAUSE'}
        </button>
      </div>
      {paused && (
        <div className="dedicated-game-pause-overlay">
          <section
            ref={dialogRef}
            className="dedicated-game-pause-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="dedicated-pause-title"
            aria-describedby="dedicated-pause-description"
            tabIndex="-1"
          >
            <span>{modeLabel}</span>
            <h2 id="dedicated-pause-title">{lang === 'fr' ? 'Partie en pause' : 'Game paused'}</h2>
            <p id="dedicated-pause-description">
              {isPersistentNexus
                ? (lang === 'fr'
                  ? 'La Cite-Mosaique est gelee. Reprends l exploration ou quitte le Nexus pour revenir au controle des breches.'
                  : 'Mosaic City is frozen. Resume exploration or leave the Nexus to return to rift control.')
                : (lang === 'fr'
                  ? 'La simulation est gelee. Reprends la partie ou confirme son abandon pour revenir a la configuration du mode.'
                  : 'The simulation is frozen. Resume play or confirm abandonment to return to this mode setup.')}
            </p>
            <nav className="dedicated-pause-sections" aria-label={lang === 'fr' ? 'Menu de pause' : 'Pause menu'}>
              {[['session', lang === 'fr' ? 'PARTIE' : 'SESSION'], ['options', 'OPTIONS'], ['help', lang === 'fr' ? 'COMMANDES' : 'CONTROLS']].map(([id, label]) => <button type="button" key={id} className="btn-retro" aria-pressed={pauseSection === id} onClick={() => setPauseSection(id)}>{label}</button>)}
            </nav>
            {pauseSection === 'options' && <section className="dedicated-pause-options">
              <GameDisplaySettings lang={lang} />
              <section className="game-system-controls">
                <AudioControl lang={lang} muted={audioSettings.muted} onToggleMute={onToggleMute} />
                <NetworkStatusBadge lang={lang} isOnline={isOnline} />
                {['musicVolume', 'sfxVolume'].map(setting => <label className="game-range-setting" key={setting}>
                  <span>{setting === 'musicVolume' ? (lang === 'fr' ? 'Volume musique' : 'Music volume') : (lang === 'fr' ? 'Effets sonores' : 'Sound effects')}</span>
                  <input type="range" min="0" max="1" step="0.05" value={audioSettings[setting] ?? 0.7} onChange={event => onChangeAudioSetting?.(setting, Number(event.target.value))} />
                  <output>{Math.round((audioSettings[setting] ?? 0.7) * 100)} %</output>
                </label>)}
              </section>
            </section>}
            {pauseSection === 'help' && <section className="dedicated-pause-help">
              <h3>{lang === 'fr' ? 'Repères de jeu' : 'Game controls'}</h3>
              <p>{mode === 'nexus'
                ? (lang === 'fr' ? 'ZQSD / WASD ou flèches : marcher. E : interagir. Un toucher au sol déplace ton Ancre. Le terminal de poche conserve destinations, journal et guide.' : 'WASD or arrows: walk. E: interact. Tap the ground to move. The pocket terminal holds destinations, journal and guide.')
                : mode === 'race' ? (lang === 'fr' ? 'Z/W : accélérer. Q/A et D : tourner. S : freiner. Espace : drift. E : objet. R : réancrer. Le garage est accessible avant la grille et dans le menu de course.' : 'W: accelerate. A/D: steer. S: brake. Space: drift. E: item. R: recover. The garage is available before the grid and in the race menu.')
                : mode === 'extinction' ? (lang === 'fr' ? 'Z/W : avancer. S : reculer. Q/A et D : pas latéraux. Flèches : viser. Glisser sur la vue : viser, toucher : tirer. Toutes les actions sont aussi accessibles dans le HUD.' : 'W: move forward. S: back. A/D: strafe. Arrows: aim. Drag the view to aim, tap to shoot. HUD buttons provide every action.')
                : (lang === 'fr' ? 'Les commandes et les actions disponibles restent indiquées sur le HUD de combat. Reprends pour choisir une cible, une compétence ou consulter le panneau des commandes.' : 'Available actions and controls are shown on the combat HUD. Resume to choose a target, ability or open the controls panel.')}</p>
            </section>}
            <div className="dedicated-pause-actions">
              <button type="button" className="btn-retro" onClick={onResume}>
                {lang === 'fr' ? 'REPRENDRE' : 'RESUME'}
              </button>
              <button type="button" className="btn-retro dedicated-game-abandon-button" onClick={onConfirmExit}>
                {isPersistentNexus
                  ? (lang === 'fr' ? 'QUITTER LE NEXUS' : 'LEAVE NEXUS')
                  : (lang === 'fr' ? 'CONFIRMER L ABANDON' : 'CONFIRM ABANDON')}
              </button>
            </div>
          </section>
        </div>
      )}
    </>
  );
}

export function OcCampaignChronicle({
  lang,
  completedStages,
  currentChapter,
  isStageUnlocked,
  campaignProgress = null,
  onReplayEnding,
  onOpenBriefing
}) {
  const endingId = campaignProgress?.endingId || null;
  const campaignUi = getOcCampaignUiProgress(completedStages, endingId);
  const canonicalProgress = campaignUi.progress;
  const resumeTarget = getOcCampaignResumeTarget({ completedStages, endingId, isStageAvailable: isStageUnlocked });
  const completedMissionIdSet = new Set(canonicalProgress.completedMissionIds);
  const currentChapterMissions = OC_CAMPAIGN_MISSIONS.filter(mission => mission.chapterId === (currentChapter?.id || OC_CAMPAIGN_CHAPTERS[0]?.id));
  const nextMission = canonicalProgress.nextMission || getNextOcCampaignMission(completedStages);
  const completedCampaignMission = canonicalProgress.missionsComplete
    ? OC_CAMPAIGN_MISSIONS[OC_CAMPAIGN_MISSIONS.length - 1]
    : null;
  const [selectedMissionId, setSelectedMissionId] = useState(
    nextMission?.id
    || completedCampaignMission?.id
    || currentChapterMissions[0]?.id
    || OC_CAMPAIGN_MISSIONS[0]?.id
    || null
  );
  const [cinematicMissionId, setCinematicMissionId] = useState(null);
  const [chronicleSection, setChronicleSection] = useState('acts');
  const [sceneIndex, setSceneIndex] = useState(0);
  const selectedMission = getOcCampaignMission(selectedMissionId) || currentChapterMissions[0] || OC_CAMPAIGN_MISSIONS[0];
  const selectedChapter = OC_CAMPAIGN_CHAPTERS.find(chapter => chapter.id === selectedMission.chapterId) || currentChapter || OC_CAMPAIGN_CHAPTERS[0];
  const selectedChapterMissions = OC_CAMPAIGN_MISSIONS.filter(mission => mission.chapterId === selectedChapter.id);
  const selectedChapterClears = selectedChapterMissions.filter(mission => completedMissionIdSet.has(mission.id)).length;
  const selectedChapterComplete = selectedChapterClears === selectedChapterMissions.length;
  const stabilizedOriginLocks = canonicalProgress.lockIds.length;
  const selectedOriginLock = OC_ORIGIN_LOCKS.find(lock => lock.id === selectedMission.originLockId);
  const selectedEnding = getOcCampaignEnding(canonicalProgress.endingId);
  const cinematicMission = getOcCampaignMission(cinematicMissionId);
  const cinematicScene = cinematicMission?.scenes?.[sceneIndex];

  useEffect(() => {
    if (!getOcCampaignMission(selectedMissionId)) {
      setSelectedMissionId(nextMission?.id || currentChapterMissions[0]?.id || OC_CAMPAIGN_MISSIONS[0]?.id || null);
    }
  }, [currentChapterMissions, nextMission?.id, selectedMissionId]);

  useEffect(() => {
    if (!cinematicMissionId) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setCinematicMissionId(null);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [cinematicMissionId]);

  const openCinematic = (mission) => {
    setCinematicMissionId(mission.id);
    setSceneIndex(0);
    sound.playSfx('click');
  };

  const closeCinematic = () => {
    setCinematicMissionId(null);
    setSceneIndex(0);
    sound.playSfx('click');
  };

  return (
    <section className="oc-campaign-chronicle" aria-labelledby="oc-campaign-title">
      <div className="oc-campaign-hero">
        <img src={selectedMission.image} alt="" />
        <div className="oc-campaign-hero-shade" />
        <div className="oc-campaign-hero-copy">
          <span>{getLocalizedText(OC_CAMPAIGN.subtitle, lang)}</span>
          <h2 id="oc-campaign-title">{getLocalizedText(OC_CAMPAIGN.title, lang)}</h2>
          <p>{getLocalizedText(OC_CAMPAIGN.premise, lang)}</p>
          <div className="oc-campaign-hero-meta">
            <b>{canonicalProgress.completedCount}/{canonicalProgress.totalCount} {lang === 'fr' ? 'operations stabilisees' : 'stabilized operations'} ({canonicalProgress.percent}%)</b>
            <b>{stabilizedOriginLocks}/{OC_ORIGIN_LOCKS.length} {lang === 'fr' ? 'Verrous d Origine recuperes' : 'Origin Locks recovered'}</b>
            <b>{campaignUi.completedChapterCount}/{campaignUi.totalChapterCount} {lang === 'fr' ? 'chapitres stabilises' : 'stabilized chapters'}</b>
            <b>{canonicalProgress.complete ? (lang === 'fr' ? 'Conclusion inscrite' : 'Conclusion recorded') : canonicalProgress.missionsComplete ? (lang === 'fr' ? 'Conclusion a choisir' : 'Conclusion to choose') : (lang === 'fr' ? 'Conclusion non atteinte' : 'Conclusion not reached')}</b>
            <em>{lang === 'fr' ? 'Menace' : 'Threat'}: {getLocalizedText(OC_CAMPAIGN.threat, lang)}</em>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gap: 8, marginTop: 12 }}>
        <button type="button" className="btn-retro oc-primary-action" data-campaign-resume-stage={resumeTarget.stage?.id} disabled={!resumeTarget.stage || (canonicalProgress.missionsComplete ? typeof onReplayEnding !== 'function' : typeof onOpenBriefing !== 'function')} onClick={() => {
          if (!resumeTarget.stage) return;
          if (canonicalProgress.missionsComplete) onReplayEnding?.(canonicalProgress.endingId);
          else onOpenBriefing?.(resumeTarget.stage);
        }}>
          {resumeTarget.kind === 'ending-replay' ? (lang === 'fr' ? 'REJOUER LA CONCLUSION' : 'REPLAY CONCLUSION') : resumeTarget.kind === 'ending-choice' ? (lang === 'fr' ? 'CHOISIR UNE CONCLUSION' : 'CHOOSE A CONCLUSION') : (lang === 'fr' ? 'CONTINUER LA CAMPAGNE' : 'CONTINUE CAMPAIGN')}
        </button>
        <small style={{ color: '#a9bac5' }}>{lang === 'fr' ? 'Consulter une transmission ne termine pas une operation. Les six Verrous ouvrent l Acte V ; seule une conclusion choisie termine la campagne.' : 'Viewing a transmission does not complete an operation. The six Locks open Act V; only a chosen conclusion completes the campaign.'}</small>
      </div>

      <nav aria-label={lang === 'fr' ? 'Sections de la chronique OC' : 'OC chronicle sections'} style={{ display: 'flex', gap: 10, flexWrap: 'wrap', margin: '16px 0' }}>
        {[
          { id: 'acts', fr: 'ACTES', en: 'ACTS' },
          { id: 'locks', fr: 'VERROUS D’ORIGINE', en: 'ORIGIN LOCKS' },
          { id: 'dossier', fr: 'CHAPITRE ET DOSSIER', en: 'CHAPTER AND DOSSIER' }
        ].map(section => <button key={section.id} type="button" className="btn-retro" aria-pressed={chronicleSection === section.id} onClick={() => setChronicleSection(section.id)}>{section[lang] || section.fr}</button>)}
      </nav>

      {chronicleSection === 'acts' && (
      <div className="oc-origin-locks" data-chronicle-section="acts" aria-label={lang === 'fr' ? 'Progression des actes de la campagne' : 'Campaign act progress'}>
        <div className="oc-origin-locks-head">
          <div>
            <span>{lang === 'fr' ? 'CHRONIQUE DES ACTES' : 'ACT CHRONICLE'}</span>
            <strong>{lang === 'fr' ? 'Une seule route causale, du premier nom au choix primordial' : 'One causal route, from the first name to the primordial choice'}</strong>
          </div>
          <b>{canonicalProgress.percent}%</b>
        </div>
        <div className="oc-origin-locks-track" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))' }}>
          {campaignUi.acts.map(({ act, missions: actMissions, completedCount: actCompletedCount, complete: actComplete, unlocked: actUnlocked, awaitingEnding }) => {
            const firstActMission = actMissions[0];
            const targetMission = actMissions.find(mission => !completedMissionIdSet.has(mission.id) && isStageUnlocked(mission))
              || [...actMissions].reverse().find(mission => completedMissionIdSet.has(mission.id))
              || firstActMission;
            const active = selectedMission.actId === act.id;
            return (
              <button
                key={act.id}
                type="button"
                className={`${active ? 'active' : ''} ${actComplete ? 'completed' : ''} ${!actUnlocked ? 'locked' : ''}`}
                disabled={!actUnlocked || !targetMission}
                onClick={() => {
                  setSelectedMissionId(targetMission.id);
                  setChronicleSection('dossier');
                  sound.playSfx('click');
                }}
                title={getLocalizedText(act.summary, lang)}
              >
                <span>{String(act.number).padStart(2, '0')}</span>
                <strong>{getLocalizedText(act.title, lang)}</strong>
                <em>{actComplete
                  ? (lang === 'fr' ? 'ACTE STABILISE' : 'ACT STABILIZED')
                  : awaitingEnding
                    ? (lang === 'fr' ? 'CONCLUSION A CHOISIR' : 'CONCLUSION TO CHOOSE')
                  : actUnlocked
                    ? `${actCompletedCount}/${actMissions.length}`
                    : (lang === 'fr' ? 'HORS CAUSALITE' : 'OUT OF CAUSALITY')}</em>
              </button>
            );
          })}
        </div>
      </div>

      )}

      {chronicleSection === 'locks' && (
      <div className="oc-origin-locks" data-chronicle-section="locks" aria-label={lang === 'fr' ? 'Progression des six Verrous d Origine' : 'Six Origin Locks progress'}>
        <div className="oc-origin-locks-head">
          <div>
            <span>{lang === 'fr' ? 'ARCHITECTURE DU PALIMPSESTE' : 'PALIMPSEST ARCHITECTURE'}</span>
            <strong>{lang === 'fr' ? 'Six preuves qu une histoire ne peut pas etre remplacee' : 'Six proofs that a story cannot be replaced'}</strong>
          </div>
          <b>{stabilizedOriginLocks}/{OC_ORIGIN_LOCKS.length}</b>
        </div>
        <div className="oc-origin-locks-track">
          {OC_ORIGIN_LOCKS.map((lock) => {
            const mission = getOcCampaignMission(lock.missionId);
            const completed = completedMissionIdSet.has(lock.missionId);
            const unlocked = mission ? isStageUnlocked(mission) : false;
            const active = selectedMission.originLockId === lock.id;
            return (
              <button
                key={lock.id}
                type="button"
                className={`${active ? 'active' : ''} ${completed ? 'completed' : ''} ${!unlocked ? 'locked' : ''}`}
                disabled={!unlocked}
                onClick={() => {
                  setSelectedMissionId(lock.missionId);
                  setChronicleSection('dossier');
                  sound.playSfx('click');
                }}
                title={unlocked
                  ? `${getLocalizedText(lock.name, lang)}: ${getLocalizedText(lock.principle, lang)}`
                  : (lang === 'fr' ? 'Stabilise les operations precedentes pour identifier ce Verrou.' : 'Stabilize previous operations to identify this Lock.')}
              >
                <span>{String(lock.number).padStart(2, '0')}</span>
                <strong>{getLocalizedText(lock.name, lang)}</strong>
                <em>{completed ? (lang === 'fr' ? 'ANCRE' : 'ANCHORED') : unlocked ? (lang === 'fr' ? 'LOCALISE' : 'LOCATED') : (lang === 'fr' ? 'INCONNU' : 'UNKNOWN')}</em>
              </button>
            );
          })}
        </div>
      </div>

      )}

      {chronicleSection === 'dossier' && (
      <div data-chronicle-section="dossier">
      <div className="oc-chapter-record">
        <div className="oc-chapter-record-head">
          <div>
            <span>{lang === 'fr' ? `DOSSIER DE CHAPITRE ${selectedChapter.number}` : `CHAPTER ${selectedChapter.number} RECORD`}</span>
            <h3>{getLocalizedText(selectedChapter.name, lang)}</h3>
            <p>{getLocalizedText(selectedChapter.desc, lang)}</p>
          </div>
          <div className="oc-chapter-progress" aria-label={lang === 'fr' ? 'Progression du chapitre' : 'Chapter progress'}>
            <strong>{selectedChapterClears}/{selectedChapterMissions.length}</strong>
            <span><i style={{ width: `${(selectedChapterClears / Math.max(1, selectedChapterMissions.length)) * 100}%` }} /></span>
          </div>
        </div>
        <div className="oc-chapter-record-grid">
          <div>
            <small>{lang === 'fr' ? 'REGLE DE TERRAIN' : 'FIELD RULE'}</small>
            <p>{getLocalizedText(selectedChapter.gameplayRule, lang)}</p>
          </div>
          <div className={!selectedChapterComplete ? 'encrypted' : ''}>
            <small>{lang === 'fr' ? 'REVELATION' : 'REVELATION'}</small>
            <p>{selectedChapterComplete
              ? getLocalizedText(selectedChapter.revelation, lang)
              : (lang === 'fr' ? 'Donnee chiffree. Stabilise toutes les operations de ce chapitre.' : 'Encrypted data. Stabilize every operation in this chapter.')}</p>
          </div>
          <div>
            <small>{lang === 'fr' ? 'RECOMPENSE DE CHAPITRE' : 'CHAPTER REWARD'}</small>
            <p>{getLocalizedText(selectedChapter.chapterReward, lang)}</p>
          </div>
        </div>
      </div>

      <div className="oc-campaign-layout">
        <div className="oc-campaign-timeline" aria-label={lang === 'fr' ? 'Operations de la campagne OC' : 'OC campaign operations'}>
          {OC_CAMPAIGN_MISSIONS.map((mission) => {
            const chapter = OC_CAMPAIGN_CHAPTERS.find(entry => entry.id === mission.chapterId);
            const completed = completedMissionIdSet.has(mission.id);
            const unlocked = isStageUnlocked(mission);
            const active = selectedMission.id === mission.id;
            return (
              <button
                key={mission.id}
                type="button"
                className={`oc-campaign-node ${active ? 'active' : ''} ${completed ? 'completed' : ''} ${!unlocked ? 'locked' : ''}`}
                disabled={!unlocked}
                onClick={() => {
                  setSelectedMissionId(mission.id);
                  sound.playSfx('click');
                }}
                title={lang === 'fr' ? `Affiche le dossier narratif de ${getLocalizedText(mission.displayName, lang)}.` : `Show the narrative record for ${getLocalizedText(mission.displayName, lang)}.`}
              >
                <span>{String(mission.sequence).padStart(2, '0')}</span>
                <div>
                  <small>{lang === 'fr' ? `CHAPITRE ${chapter?.number || '?'}` : `CHAPTER ${chapter?.number || '?'}`} / {mission.mode}</small>
                  <strong>{getLocalizedText(mission.displayName, lang)}</strong>
                  <em>{completed ? (lang === 'fr' ? 'STABILISEE' : 'STABILIZED') : unlocked ? (lang === 'fr' ? 'DISPONIBLE' : 'AVAILABLE') : (lang === 'fr' ? 'HORS PORTEE' : 'OUT OF RANGE')}</em>
                </div>
              </button>
            );
          })}
        </div>

        <article className="oc-mission-dossier">
          <div className="oc-mission-dossier-head">
            <div>
              <span>{getLocalizedText(selectedMission.codename, lang)}</span>
              <h3>{getLocalizedText(selectedMission.displayName, lang)}</h3>
              <p>{getLocalizedText(selectedMission.storyBeat.intro, lang)}</p>
            </div>
            <b>{selectedMission.mode}</b>
          </div>
          <div className="oc-mission-brief-grid">
            <div className="oc-mission-lock">
              <small>{lang === 'fr' ? 'Verrou d Origine' : 'Origin Lock'}</small>
              <strong>{selectedOriginLock ? getLocalizedText(selectedOriginLock.name, lang) : (lang === 'fr' ? 'Non identifie' : 'Unidentified')}</strong>
              {selectedOriginLock && <span>{getLocalizedText(selectedOriginLock.principle, lang)}</span>}
            </div>
            <div><small>{lang === 'fr' ? 'Lieu' : 'Location'}</small><strong>{getLocalizedText(selectedMission.location, lang)}</strong></div>
            <div><small>{lang === 'fr' ? 'Objectif' : 'Objective'}</small><strong>{getLocalizedText(selectedMission.objective, lang)}</strong></div>
            <div><small>{lang === 'fr' ? 'Risque narratif' : 'Narrative risk'}</small><strong>{getLocalizedText(selectedMission.stakes, lang)}</strong></div>
            <div><small>{lang === 'fr' ? 'Trace obtenue' : 'Recovered trace'}</small><strong>{getLocalizedText(selectedMission.rewardLore, lang)}</strong></div>
            <div><small>{lang === 'fr' ? 'Signatures hostiles' : 'Hostile signatures'}</small><strong>{selectedMission.enemyRoster?.join(' / ') || (lang === 'fr' ? 'Pool Nexus standard' : 'Standard Nexus pool')}</strong></div>
            <div className="oc-mission-rule"><small>{lang === 'fr' ? 'Regle de mission' : 'Mission rule'}</small><strong>{getLocalizedText(selectedMission.missionRule, lang)}</strong></div>
          </div>
          {selectedMission.rewardHeroId && (
            <div className="oc-mission-consequence">
              <small>{lang === 'fr' ? 'Recrue de campagne' : 'Campaign recruit'}</small>
              <p>
                <strong>{getLocalizedText(selectedMission.rewardHeroName, lang, selectedMission.rewardHeroId)}</strong>
                {' — '}
                {getLocalizedText(selectedMission.recruitLore, lang)}
              </p>
            </div>
          )}
          <blockquote>{getLocalizedText(OC_CAMPAIGN.doctrine, lang)}</blockquote>
          <div className="oc-mission-actions">
            <button
              type="button"
              className="btn-retro"
              disabled={!isStageUnlocked(selectedMission)}
              onClick={() => openCinematic(selectedMission)}
              title={isStageUnlocked(selectedMission)
                ? (lang === 'fr' ? 'Joue la transmission narrative qui precede cette mission.' : 'Play the narrative transmission before this mission.')
                : (lang === 'fr' ? 'Termine les operations precedentes pour dechiffrer cette transmission.' : 'Complete previous operations to decrypt this transmission.')}
            >
              {lang === 'fr' ? 'VOIR LA TRANSMISSION' : 'VIEW TRANSMISSION'}
            </button>
            <button
              type="button"
              className="btn-retro oc-primary-action"
              disabled={!isStageUnlocked(selectedMission)}
              onClick={() => onOpenBriefing(selectedMission)}
              title={isStageUnlocked(selectedMission)
                ? (lang === 'fr' ? 'Ouvre le briefing tactique avant de lancer la mission.' : 'Open the tactical briefing before launching the mission.')
                : (lang === 'fr' ? 'Termine les operations precedentes pour ouvrir ce briefing.' : 'Complete previous operations to open this briefing.')}
            >
              {isStageUnlocked(selectedMission) ? (lang === 'fr' ? 'OUVRIR LE BRIEFING' : 'OPEN BRIEFING') : (lang === 'fr' ? 'DOSSIER VERROUILLE' : 'RECORD LOCKED')}
            </button>
          </div>
          {completedMissionIdSet.has(selectedMission.id) && (
            <div className="oc-mission-consequence">
              <small>{lang === 'fr' ? 'Consequence canonique' : 'Canonical consequence'}</small>
              <p>{getLocalizedText(selectedMission.consequence, lang)}</p>
            </div>
          )}
        </article>
      </div>

      {canonicalProgress.missionsComplete && (
        <div
          className="oc-chapter-record"
          style={{
            borderColor: selectedEnding?.colors?.primary || '#39c5bb',
            boxShadow: selectedEnding ? `0 0 24px ${selectedEnding.colors.primary}22` : undefined
          }}
        >
          <div className="oc-chapter-record-head">
            <div>
              <span>{lang === 'fr' ? 'REGISTRE PRIMORDIAL' : 'PRIMORDIAL LEDGER'}</span>
              <h3>{selectedEnding
                ? getLocalizedText(selectedEnding.title, lang)
                : (lang === 'fr' ? 'Conclusion de l Ancre en attente' : 'Anchor conclusion pending')}</h3>
              <p>{selectedEnding
                ? getLocalizedText(selectedEnding.summary, lang)
                : (lang === 'fr'
                  ? `Les ${canonicalProgress.totalCount} operations tiennent. La campagne ne sera complete qu apres un choix explicite entre les quatre protocoles.`
                  : `All ${canonicalProgress.totalCount} operations hold. The campaign becomes complete only after an explicit choice between the four protocols.`)}</p>
            </div>
            <div className="oc-chapter-progress">
              <strong>{selectedEnding ? (lang === 'fr' ? 'FIN INSCRITE' : 'ENDING RECORDED') : (lang === 'fr' ? 'CHOIX REQUIS' : 'CHOICE REQUIRED')}</strong>
              <span><i style={{ width: selectedEnding ? '100%' : '92%' }} /></span>
            </div>
          </div>
          <div className="oc-chapter-record-grid">
            <div>
              <small>{lang === 'fr' ? 'EPILOGUE' : 'EPILOGUE'}</small>
              <p>{getLocalizedText(OC_CAMPAIGN_EPILOGUE.intro, lang)}</p>
            </div>
            <div className={!selectedEnding ? 'encrypted' : ''}>
              <small>{lang === 'fr' ? 'CONSEQUENCE CONSERVEE' : 'PRESERVED CONSEQUENCE'}</small>
              <p>{selectedEnding
                ? getLocalizedText(selectedEnding.consequence, lang)
                : (lang === 'fr' ? 'Le cout restera chiffre tant que la fin n est pas choisie.' : 'The cost remains encrypted until an ending is chosen.')}</p>
            </div>
            <div>
              <small>{lang === 'fr' ? 'TITRE DE PROFIL' : 'PROFILE TITLE'}</small>
              <p>{selectedEnding
                ? getLocalizedText(selectedEnding.profileTitle, lang)
                : (lang === 'fr' ? 'Aucun titre primordial attribue.' : 'No primordial title granted.')}</p>
            </div>
          </div>
          {selectedEnding && typeof onReplayEnding === 'function' && (
            <div className="oc-mission-actions" style={{ marginTop: '12px' }}>
              <button
                type="button"
                className="btn-retro oc-primary-action"
                onClick={() => {
                  onReplayEnding(selectedEnding.id);
                  sound.playSfx('click');
                }}
                title={lang === 'fr' ? 'Rejoue la scene de la fin inscrite sans effacer la progression.' : 'Replay the recorded ending scene without erasing progress.'}
              >
                {lang === 'fr' ? `REJOUER ${getLocalizedText(selectedEnding.shortLabel, lang)}` : `REPLAY ${getLocalizedText(selectedEnding.shortLabel, lang)}`}
              </button>
            </div>
          )}
        </div>
      )}

      </div>
      )}

      {cinematicMission && cinematicScene && (
        <div className="oc-cinematic" role="dialog" aria-modal="true" aria-label={getLocalizedText(cinematicMission.displayName, lang)}>
          <button type="button" className="oc-cinematic-close" onClick={closeCinematic} title={lang === 'fr' ? 'Ferme la transmission.' : 'Close the transmission.'}>X</button>
          <img src={cinematicMission.image} alt="" />
          <div className="oc-cinematic-vignette" />
          <div className="oc-cinematic-copy" key={`${cinematicMission.id}-${sceneIndex}`}>
            <span>{getLocalizedText(cinematicMission.codename, lang)} / {sceneIndex + 1}-{cinematicMission.scenes.length}</span>
            <strong>{getLocalizedText(cinematicScene.speaker, lang)}</strong>
            <p>{getLocalizedText(cinematicScene.text, lang)}</p>
            <div>
              <button
                type="button"
                className="btn-retro"
                disabled={sceneIndex === 0}
                onClick={() => setSceneIndex(index => Math.max(0, index - 1))}
                title={lang === 'fr' ? 'Revient a la replique precedente.' : 'Return to the previous line.'}
              >
                {lang === 'fr' ? 'PRECEDENT' : 'PREVIOUS'}
              </button>
              {sceneIndex < cinematicMission.scenes.length - 1 ? (
                <button
                  type="button"
                  className="btn-retro oc-primary-action"
                  onClick={() => setSceneIndex(index => Math.min(cinematicMission.scenes.length - 1, index + 1))}
                  title={lang === 'fr' ? 'Affiche la replique suivante.' : 'Show the next line.'}
                >
                  {lang === 'fr' ? 'SUIVANT' : 'NEXT'}
                </button>
              ) : (
                <button
                  type="button"
                  className="btn-retro oc-primary-action"
                  disabled={!isStageUnlocked(cinematicMission)}
                  onClick={() => {
                    closeCinematic();
                    onOpenBriefing(cinematicMission);
                  }}
                  title={lang === 'fr' ? 'Ferme la scene et ouvre le briefing de mission.' : 'Close the scene and open the mission briefing.'}
                >
                  {lang === 'fr' ? 'PASSER AU BRIEFING' : 'OPEN BRIEFING'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

const HUB_NAV_GROUPS = [
  {
    id: 'operations',
    label: { fr: 'OPERATIONS', en: 'OPERATIONS' },
    title: { fr: 'Missions, arcs et modes de survie', en: 'Missions, arcs, and survival modes' },
    tabs: [
      { id: 'missions', label: { fr: 'CARTE DES FAILLES', en: 'RIFT MAP' }, title: { fr: 'Ouvre les campagnes, arcs narratifs et missions disponibles.', en: 'Open available campaigns, narrative arcs, and missions.' } },
      { id: 'battleRoyale', label: { fr: 'ZONE D EXTINCTION', en: 'EXTINCTION ZONE' }, title: { fr: 'Ouvre le mode FPS de survie et d extraction.', en: 'Open the FPS survival and extraction mode.' } },
      { id: 'customBattle', label: { fr: 'COMBAT CUSTOM', en: 'CUSTOM BATTLE' }, title: { fr: 'Compose un combat RPG, tactique, melee ou duel contre CPU ou P2 local.', en: 'Build an RPG, tactics, melee, or fighter match versus CPU or local P2.' } },
      { id: 'fighter', label: { fr: 'COMBAT A.R.C.A.', en: 'A.R.C.A. FIGHTER' }, title: { fr: 'Ouvre le duel 1 contre 1 avec changements de signatures.', en: 'Open the 1v1 tag-team fighting mode.' } },
      { id: 'race', label: { fr: 'COURSE A.R.C.A.', en: 'A.R.C.A. RACE' }, title: { fr: 'Ouvre le championnat karting et sa progression de garage.', en: 'Open the kart championship and its garage progression.' } }
    ]
  },
  {
    id: 'nexus',
    label: { fr: 'NEXUS', en: 'NEXUS' },
    title: { fr: 'Exploration de la Cite-Mosaique et dossiers des heros', en: 'Mosaic City exploration and hero records' },
    tabs: [
      { id: 'mosaicHub', label: { fr: 'CITE-MOSAIQUE', en: 'MOSAIC CITY' }, title: { fr: 'Explore le hub RPG et ses quartiers d univers.', en: 'Explore the RPG hub and its universe districts.' } },
      { id: 'anchorProfile', label: { fr: 'DOSSIER D ANCRE', en: 'ANCHOR RECORD' }, title: { fr: 'Consulte ton identite de commandement, ton code ami et ta progression publique.', en: 'View your commander identity, friend code, and public progression.' } }
    ]
  },
  {
    id: 'portal',
    portal: true,
    label: { fr: 'PORTAIL DE BRECHE', en: 'BREACH PORTAL' },
    title: { fr: 'Ouvre directement le recrutement de nouvelles signatures.', en: 'Open new signature recruitment directly.' },
    tabs: []
  },
  {
    id: 'arsenal',
    label: { fr: 'ARSENAL', en: 'ARSENAL' },
    title: { fr: 'Gestion de l equipe, equipement des heros et ressources', en: 'Team management, hero equipment, and resources' },
    tabs: [
      { id: 'party', label: { fr: 'CELLULE D ANCRE', en: 'ANCHOR CELL' }, title: { fr: 'Compose et gere l equipe active utilisee en mission.', en: 'Build and manage the active team used in missions.' } },
      { id: 'roster', label: { fr: 'RESONANCE HEROIQUE', en: 'HERO RESONANCE' }, title: { fr: 'Developpe les niveaux, talents, apparences et dossiers de chaque heros.', en: 'Develop each hero level, talents, appearances, and records.' } },
      { id: 'inventory', label: { fr: 'EQUIPEMENT DES HEROS', en: 'HERO EQUIPMENT' }, title: { fr: 'Equipe les reliques et objets evenementiels de chaque heros.', en: 'Equip each hero with relics and event items.' } },
      { id: 'shop', label: { fr: 'ECHANGE DE SIGNAUX', en: 'SIGNAL EXCHANGE' }, title: { fr: 'Depense les ressources dans la boutique et les evenements.', en: 'Spend resources in the shop and event exchange.' } }
    ]
  },
  {
    id: 'archives',
    label: { fr: 'ARCHIVES', en: 'ARCHIVES' },
    title: { fr: 'Lore, chronologie et regulation', en: 'Lore, chronology, and regulation' },
    tabs: [
      { id: 'collection', label: { fr: 'COLLECTION', en: 'COLLECTION' }, title: { fr: 'Inspecte les univers, ennemis, stages et objets archives.', en: 'Inspect archived universes, enemies, stages, and items.' } },
      { id: 'cgGallery', label: { fr: 'GALERIE CG', en: 'CG GALLERY' }, title: { fr: 'Inspecte les illustrations CG debloquees et leurs references.', en: 'Inspect unlocked CG illustrations and their references.' } },
      { id: 'codex', label: { fr: 'CODEX & LORE', en: 'CODEX & LORE' }, title: { fr: 'Lis le lore du Nexus, des univers et des arcs.', en: 'Read Nexus, universe, and arc lore.' } },
      { id: 'admin', label: { fr: 'REGULATION A.R.C.A.', en: 'A.R.C.A. REGULATION' }, title: { fr: 'Masque ou reactive les univers, stages et assets affiches.', en: 'Hide or restore displayed universes, stages, and assets.' } }
    ]
  }
];


const getUniverseHubColor = universe => {
  const hue = [...String(universe || 'Nexus')].reduce((sum, char) => sum + char.charCodeAt(0), 0) % 360;
  return `hsl(${hue} 70% 52%)`;
};

const getArcUniverses = (arc, allHeroes = []) => {
  if (Array.isArray(arc?.universes) && arc.universes.length) return arc.universes;
  const hero = allHeroes.find(item => item.id === arc?.heroId);
  return hero?.universe ? [hero.universe] : ['Nexus de Convergence'];
};

const getLinkedStagesForArc = (arc, allStages = [], allHeroes = []) => {
  const arcStages = allStages
    .filter(stage => stage.id === arc?.stageId || stage.universeArc?.id === arc?.id || stage.characterArc?.id === arc?.id || stage.trioArc?.id === arc?.id)
    .sort((left, right) => (left.arcPhaseIndex || 0) - (right.arcPhaseIndex || 0));
  const finalArcStage = arcStages.find(stage => stage.isArcFinalPhase) || arcStages.at(-1);
  const preludeArcStages = arcStages.filter(stage => stage !== finalArcStage);
  const universes = new Set(getArcUniverses(arc, allHeroes));
  const worldStages = allStages
    .filter(stage => !stage.finalGameBoss)
    .filter(stage => !stage.universeArc && !stage.characterArc && !stage.trioArc && !stage.fusionMission)
    .filter(stage => universes.has(stage.universe) || stage.sourceUniverses?.some(source => universes.has(source)))
    .sort((a, b) => a.id - b.id);
  const ordered = [
    ...preludeArcStages,
    ...worldStages
  ].slice(0, Math.max(3, arc?.missions?.length || 3));
  if (finalArcStage && !ordered.some(stage => stage.id === finalArcStage.id)) ordered.push(finalArcStage);
  return ordered;
};

const buildArcTimeline = (arc, linkedStages = [], completedStages = [], lang = 'fr') => {
  if (arc?.personalObjective) return getPersonalStoryTimeline(arc, linkedStages, completedStages, lang);
  const missions = Array.isArray(arc?.missions) && arc.missions.length ? arc.missions : [];
  const bossStage = linkedStages.find(stage => stage.id === arc?.stageId) || linkedStages[linkedStages.length - 1];
  const bossName = arc?.bossName || bossStage?.bossName;
  const bossCompleted = bossStage ? completedStages.includes(bossStage.id) : false;
  const nodes = [
    {
      type: 'intro',
      label: lang === 'fr' ? 'INTRO' : 'INTRO',
      text: getLocalizedText(arc?.intro, lang),
      status: completedStages.some(stageId => linkedStages.some(stage => stage.id === stageId)) ? 'done' : 'active'
    }
  ];

  missions.forEach((mission, index) => {
    const stage = linkedStages[index] || bossStage;
    const missionDone = stage ? completedStages.includes(stage.id) : false;
    nodes.push({
      type: 'mission',
      label: `${lang === 'fr' ? 'MISSION' : 'MISSION'} ${index + 1}`,
      text: getLocalizedText(mission, lang),
      stage,
      status: missionDone ? 'done' : 'active'
    });
    if (index < missions.length - 1) {
      nodes.push({
        type: 'interlude',
        label: lang === 'fr' ? 'INTERLUDE' : 'INTERLUDE',
        text: lang === 'fr'
          ? `A.R.C.A. recale les coordonnees de ${stage?.universe || getArcUniverses(arc)[0]} avant l ouverture suivante.`
          : `A.R.C.A. recalibrates ${stage?.universe || getArcUniverses(arc)[0]} coordinates before the next opening.`,
        status: missionDone ? 'done' : 'locked'
      });
    }
  });

  if (bossName) {
    nodes.push({
      type: 'bossIntro',
      label: lang === 'fr' ? 'INTRO BOSS' : 'BOSS INTRO',
      text: lang === 'fr'
        ? `Le noyau de l arc se manifeste: ${bossName}. La Trame cesse de fuir et choisit un champion.`
        : `The arc core manifests: ${bossName}. The Thread stops leaking and chooses a champion.`,
      stage: bossStage,
      status: missions.every((_, index) => {
        const stage = linkedStages[index];
        return !stage || completedStages.includes(stage.id);
      }) ? 'active' : 'locked'
    });
    nodes.push({
      type: 'boss',
      label: lang === 'fr' ? 'BOSS' : 'BOSS',
      text: lang === 'fr'
        ? `Affronter ${bossName} pour sceller la consequence majeure de l arc.`
        : `Face ${bossName} to seal the arc major consequence.`,
      stage: bossStage,
      status: bossCompleted ? 'done' : 'active'
    });
  }

  nodes.push({
    type: 'outro',
    label: lang === 'fr' ? 'OUTRO' : 'OUTRO',
    text: getLocalizedText(arc?.outro, lang, getLocalizedText(arc?.reward, lang)),
    status: bossName ? (bossCompleted ? 'done' : 'locked') : (nodes.some(node => node.type === 'mission' && node.status !== 'done') ? 'locked' : 'done')
  });

  return nodes;
};

function NarrativeArcGroupBrowser({
  lang,
  groups,
  selectedGroupId,
  onSelectGroup,
  onBackToGroups,
  onOpenArc,
  stages,
  completedStages,
  groupView = 'chapters',
  onGroupViewChange,
  categoryColor = '#ffb15c',
  getStageUnlockRequirementText,
  emptyBackdrop,
  groupQuery = '',
  onGroupQueryChange
}) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(24);
  const results = getNarrativePage(groups, { page, pageSize, query: groupQuery });
  const visibleGroups = results.items;
  const selectedGroup = groups.find(group => group.id === selectedGroupId) || null;
  const getPrimaryArcStage = (arc) => (
    stages.find(stage => stage.universeArc?.id === arc?.id || stage.characterArc?.id === arc?.id || stage.trioArc?.id === arc?.id)
    || getLinkedStagesForArc(arc, stages, BASE_HEROES_DB)[0]
  );

  if (!selectedGroup) {
    return (
      <div className="arc-browser-shell" style={{ '--arc-browser-color': categoryColor }}>
        <div className="arc-browser-head">
          <div>
            <div className="portal-focus-kicker">
              {lang === 'fr' ? 'CARTE DE LECTURE A.R.C.A.' : 'A.R.C.A. READING MAP'}
            </div>
            <h4>{lang === 'fr' ? 'Choisir une vue narrative' : 'Choose a narrative view'}</h4>
          </div>
          <span>{results.total}/{groups.length} {lang === 'fr' ? 'cartes' : 'cards'}</span>
        </div>
        <CatalogPagination catalogId="narrative-groups" lang={lang} page={results} query={groupQuery}
          title={lang === 'fr' ? 'Héros, univers, titre ou mode' : 'Hero, universe, title or mode'}
          onPageChange={setPage} onPageSizeChange={size => { setPageSize(size); setPage(1); }}
          onQueryChange={query => { onGroupQueryChange(query); setPage(1); }} />
        <div className="arc-group-grid">
          {!results.total && groups.length > 0 && (
            <div className="arc-empty-state">
              <strong>{lang === 'fr' ? 'Aucun récit ne correspond à ta recherche.' : 'No stories match your search.'}</strong>
              <button className="btn-retro" type="button" onClick={() => { onGroupQueryChange(''); setPage(1); }}>
                {lang === 'fr' ? 'Effacer la recherche' : 'Clear search'}
              </button>
            </div>
          )}
          {groups.length === 0 && (
            <div
              className="arc-empty-state"
              style={{
                backgroundImage: `linear-gradient(90deg, rgba(4,3,10,0.98), rgba(4,3,10,0.76), rgba(4,3,10,0.38)), url("${emptyBackdrop || '/images/missions/universe-arcs.webp'}")`
              }}
            >
              <span className="portal-focus-kicker">{lang === 'fr' ? 'SIGNAL NON STABILISE' : 'UNSTABLE SIGNAL'}</span>
              <strong>{lang === 'fr' ? 'Aucune route accessible pour ce profil' : 'No route available for this profile'}</strong>
              <p>
                {lang === 'fr'
                  ? 'Les dossiers existent, mais A.R.C.A. ne peut pas encore ouvrir leurs coordonnees.'
                  : 'The dossiers exist, but A.R.C.A. cannot open their coordinates yet.'}
              </p>
              <div>
                <span><b>01</b>{lang === 'fr' ? 'Recruter les signatures requises' : 'Recruit required signatures'}</span>
                <span><b>02</b>{lang === 'fr' ? 'Monter leurs niveaux' : 'Raise their levels'}</span>
                <span><b>03</b>{lang === 'fr' ? 'Stabiliser plus de breches' : 'Stabilize more breaches'}</span>
              </div>
            </div>
          )}
          {visibleGroups.map(group => {
            const firstArcStage = group.arcs
              .map(getPrimaryArcStage)
              .find(Boolean);
            const requirementText = firstArcStage && getStageUnlockRequirementText
              ? getStageUnlockRequirementText(firstArcStage)
              : '';
            const doneCount = group.arcs.reduce((sum, arc) => {
              const timeline = buildArcTimeline(arc, getLinkedStagesForArc(arc, stages, BASE_HEROES_DB), completedStages, lang);
              return sum + timeline.filter(node => node.status === 'done').length;
            }, 0);
            const totalCount = group.arcs.reduce((sum, arc) => {
              const timeline = buildArcTimeline(arc, getLinkedStagesForArc(arc, stages, BASE_HEROES_DB), completedStages, lang);
              return sum + timeline.length;
            }, 0);
            const ratio = totalCount ? Math.min(1, doneCount / totalCount) : 0;
            const backdrop = group.backdrop || getOpenAiBackdropSrc(group.primaryUniverse || group.label, 'RPG');
            return (
              <button
                key={group.id}
                type="button"
                className="arc-group-card"
                onClick={() => onSelectGroup(group.id)}
                title={lang === 'fr' ? `Ouvre la vue narrative ${group.label}.` : `Open ${group.label} narrative view.`}
                style={{
                  '--arc-group-color': group.color || categoryColor,
                  backgroundImage: backdrop
                    ? `linear-gradient(90deg, rgba(5,4,12,0.96), rgba(5,4,12,0.72), rgba(5,4,12,0.38)), url(${backdrop})`
                    : `linear-gradient(90deg, rgba(5,4,12,0.98), ${group.color || categoryColor}22)`
                }}
              >
                <span className="arc-group-kicker">{group.kicker}</span>
                <strong>{group.label}</strong>
                <span className="arc-group-desc">{group.desc}</span>
                {requirementText && (
                  <span className="arc-chapter-requirement">{requirementText}</span>
                )}
                <span className="arc-group-progress">
                  <span>{group.arcs.length} {lang === 'fr' ? 'arc(s)' : 'arc(s)'}</span>
                  <b>{doneCount}/{totalCount}</b>
                </span>
                <span className="arc-group-bar">
                  <i style={{ width: `${Math.round(ratio * 100)}%` }} />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="arc-browser-shell" style={{ '--arc-browser-color': selectedGroup.color || categoryColor }}>
      <div className="arc-browser-head">
        <button type="button" className="btn-retro" onClick={onBackToGroups}>
          {lang === 'fr' ? 'RETOUR AUX CARTES' : 'BACK TO CARDS'}
        </button>
        <div>
          <div className="portal-focus-kicker">{selectedGroup.kicker}</div>
          <h4>{selectedGroup.label}</h4>
          <p>{selectedGroup.desc}</p>
        </div>
        <span>{selectedGroup.arcs.length} {lang === 'fr' ? 'arc(s)' : 'arc(s)'}</span>
      </div>
      <OperationsSectionTabs
        lang={lang}
        items={[
          {
            id: 'chapters',
            label: { fr: 'CHAPITRES', en: 'CHAPTERS' },
            count: selectedGroup.arcs.length,
            tooltip: {
              fr: 'Affiche les arcs narratifs de cette vue.',
              en: 'Show narrative arcs in this view.'
            }
          },
          {
            id: 'map',
            label: { fr: 'CARTE DES FAILLES', en: 'RIFT MAP' },
            count: stages.filter(stage => selectedGroup.arcs.some(arc => (
              stage.universeArc?.id === arc.id
              || stage.characterArc?.id === arc.id
              || stage.trioArc?.id === arc.id
            ))).length,
            tooltip: {
              fr: 'Affiche uniquement les coordonnees liees a cette vue.',
              en: 'Show only coordinates linked to this view.'
            }
          }
        ]}
        activeId={groupView}
        onChange={onGroupViewChange}
        label={lang === 'fr' ? 'Vue du dossier narratif' : 'Narrative dossier view'}
      />
      {groupView === 'chapters' && <div className="arc-chapter-grid">
        {selectedGroup.arcs.map(arc => {
          const linkedStages = getLinkedStagesForArc(arc, stages, BASE_HEROES_DB);
          const primaryStage = getPrimaryArcStage(arc);
          const requirementText = primaryStage && getStageUnlockRequirementText
            ? getStageUnlockRequirementText(primaryStage)
            : '';
          const timeline = buildArcTimeline(arc, linkedStages, completedStages, lang);
          const doneCount = timeline.filter(node => node.status === 'done').length;
          const ratio = timeline.length ? Math.min(1, doneCount / timeline.length) : 0;
          return (
            <button
              key={arc.id}
              type="button"
              className="arc-chapter-card"
              onClick={() => onOpenArc(arc)}
              title={lang === 'fr' ? 'Ouvre le chapitre complet de cet arc.' : 'Open this arc full chapter.'}
              style={{ '--arc-chapter-color': selectedGroup.color || categoryColor }}
            >
              <span className="arc-chapter-topline">
                <b>{doneCount}/{timeline.length}</b>
                <i>{lang === 'fr' ? 'OUVRIR CHAPITRE' : 'OPEN CHAPTER'}</i>
              </span>
              <strong>{getLocalizedText(arc.title, lang, arc.id)}</strong>
              <span className="arc-chapter-intro">{getLocalizedText(arc.intro, lang)}</span>
              {requirementText && (
                <span className="arc-chapter-requirement">{requirementText}</span>
              )}
              <span className="arc-group-bar">
                <i style={{ width: `${Math.round(ratio * 100)}%` }} />
              </span>
              <span className="arc-chapter-nodes">
                {timeline.map((node, index) => (
                  <em key={`${arc.id}-node-${index}`} className={node.status === 'done' ? 'done' : node.type.includes('boss') ? 'boss' : ''}>
                    {node.label}{node.stage ? ` #${node.stage.id}` : ''}
                  </em>
                ))}
              </span>
              <span className="arc-chapter-reward">
                {lang === 'fr' ? 'Recompense' : 'Reward'}: {getLocalizedText(arc.reward, lang)}
              </span>
            </button>
            );
          })}
      </div>}
    </div>
  );
}

function NarrativeArcDetailPage({ lang, arc, stages, completedStages, introDone, onCompleteIntro, onSelectStage, onBack, isStageUnlocked }) {
  const [activeSection, setActiveSection] = useState('briefing');

  useEffect(() => {
    setActiveSection('briefing');
  }, [arc?.id]);

  if (!arc) return null;
  const linkedStages = getLinkedStagesForArc(arc, stages, BASE_HEROES_DB);
  const timeline = buildArcTimeline(arc, linkedStages, completedStages, lang);
  const universes = getArcUniverses(arc, BASE_HEROES_DB);
  const cinematicFrames = universes.slice(0, 3).map((universe, index) => ({
    universe,
    src: getOpenAiBackdropSrc(universe, ['RPG', 'Tactics', 'Smash'][index % 3]) || '/images/missions/universe-arcs.webp',
    color: getUniverseHubColor(universe)
  }));
  while (cinematicFrames.length < 3) {
    const universe = universes[0] || 'Nexus de Convergence';
    cinematicFrames.push({
      universe,
      src: getOpenAiBackdropSrc(universe, 'RPG') || '/images/missions/universe-arcs.webp',
      color: getUniverseHubColor(universe)
    });
  }

  let previousPlayableDone = introDone;
  const detailedTimeline = timeline.map(node => {
    const isPlayable = Boolean(node.stage) && ['mission', 'boss'].includes(node.type);
    const hardLocked = node.type !== 'intro' && !introDone;
    const sequenceLocked = isPlayable && !previousPlayableDone;
    const stageLocked = node.stage && isStageUnlocked && !isStageUnlocked(node.stage);
    const unlocked = node.type === 'intro' || (!hardLocked && !sequenceLocked && !stageLocked);
    const done = node.type === 'intro' ? introDone : node.stage ? completedStages.includes(node.stage.id) : node.status === 'done';
    if (isPlayable) previousPlayableDone = done;
    return { ...node, unlocked, done, stageLocked };
  });

  const doneCount = detailedTimeline.filter(node => node.done).length;
  const ratio = detailedTimeline.length ? Math.round((doneCount / detailedTimeline.length) * 100) : 0;
  const rewardText = getLocalizedText(arc.reward, lang, getLocalizedText(arc.rewardItemName, lang, 'Trace Nexus'));
  const resolutionText = getLocalizedText(arc.outro || arc.finale, lang);
  const sectionItems = [
    {
      id: 'briefing',
      label: { fr: 'BRIEFING', en: 'BRIEFING' },
      tooltip: { fr: 'Contexte initial et transmission d ouverture.', en: 'Opening context and transmission.' }
    },
    {
      id: 'missions',
      label: { fr: 'MISSIONS', en: 'MISSIONS' },
      count: detailedTimeline.length,
      tooltip: { fr: 'Etapes jouables et ordre de progression.', en: 'Playable steps and progression order.' }
    },
    {
      id: 'rewards',
      label: { fr: 'RECOMPENSES', en: 'REWARDS' },
      tooltip: { fr: 'Cache finale et resolution de l arc.', en: 'Final cache and arc resolution.' }
    }
  ];

  return (
    <div className="arc-detail-page">
      <div className="arc-detail-header">
        <button type="button" className="btn-retro" onClick={onBack} title={lang === 'fr' ? 'Retourne a la carte des arcs.' : 'Return to the arc map.'}>
          {lang === 'fr' ? 'RETOUR CARTE' : 'BACK TO MAP'}
        </button>
        <div>
          <div className="portal-focus-kicker">{lang === 'fr' ? 'ROUTE NARRATIVE / ARC DEDIE' : 'NARRATIVE ROUTE / DEDICATED ARC'}</div>
          <h3>{getLocalizedText(arc.title, lang, arc.id)}</h3>
          <p>{universes.join(' / ') || (lang === 'fr' ? 'Nexus de Convergence' : 'Convergence Nexus')}</p>
        </div>
        <div className="arc-progress-badge">
          <strong>{ratio}%</strong>
          <span>{doneCount}/{detailedTimeline.length}</span>
        </div>
      </div>

      <OperationsSectionTabs
        lang={lang}
        items={sectionItems}
        activeId={activeSection}
        onChange={(sectionId) => {
          setActiveSection(sectionId);
          sound.playSfx('click');
        }}
        label={lang === 'fr' ? 'Sections de l arc narratif' : 'Narrative arc sections'}
      />

      {activeSection === 'briefing' && (
        <div className="arc-cinematic-card" role="tabpanel">
          <div className="arc-cinematic-strip">
            {cinematicFrames.map((frame, index) => (
              <div
                key={`${arc.id}-frame-${index}`}
                className="arc-cinematic-frame"
                style={{
                  '--arc-color': frame.color,
                  backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.04), rgba(0,0,0,0.82)), url(${frame.src})`,
                  animationDelay: `${index * 0.18}s`
                }}
              >
                <span>{frame.universe}</span>
              </div>
            ))}
          </div>
          <div className="arc-cinematic-copy">
            <strong>{lang === 'fr' ? 'Situation initiale' : 'Opening situation'}</strong>
            <p>{getLocalizedText(arc.intro, lang)}</p>
            <div className={`arc-intro-status ${introDone ? 'is-complete' : ''}`}>
              <span>{introDone
                ? (lang === 'fr' ? 'Transmission lue, première coordonnée ouverte.' : 'Transmission read, first coordinate open.')
                : (lang === 'fr' ? 'Transmission requise avant la première mission.' : 'Transmission required before the first mission.')}</span>
              <button
                type="button"
                className="btn-retro"
                onClick={() => { if (!introDone) onCompleteIntro(); setActiveSection('missions'); }}
              >
                {introDone ? (lang === 'fr' ? 'VOIR LES MISSIONS' : 'VIEW MISSIONS') : (lang === 'fr' ? 'VALIDER ET CONTINUER' : 'CONFIRM AND CONTINUE')}
              </button>
            </div>
          </div>
        </div>
      )}

      {activeSection === 'missions' && (
        <div className="arc-detail-timeline" role="tabpanel">
          {detailedTimeline.map((node, index) => {
            const color = node.done ? '#2ecc71' : !node.unlocked ? '#666' : node.type.includes('boss') ? '#e74c3c' : node.type === 'interlude' ? '#ffb15c' : '#39c5bb';
            const canLaunch = node.stage && node.unlocked && !node.done;
            return (
              <div key={`${arc.id}-detail-${node.type}-${index}`} className="arc-detail-node" style={{ '--arc-color': color }}>
                <div className="arc-detail-node-head">
                  <span>{String(index + 1).padStart(2, '0')} / {node.label}</span>
                  <b>{node.done ? (lang === 'fr' ? 'STABLE' : 'STABLE') : node.unlocked ? (lang === 'fr' ? 'OUVERT' : 'OPEN') : (lang === 'fr' ? 'VERROUILLE' : 'LOCKED')}</b>
                </div>
                <p>{node.text}</p>
                {node.stage && (
                  <div className="arc-detail-stage">
                    <span>
                      #{node.stage.id} / {node.stage.mode} / {getNonCombatStageDetails(node.stage, lang)
                        ? `${lang === 'fr' ? 'Epreuve' : 'Trial'}: ${getNonCombatStageDetails(node.stage, lang).title}`
                        : node.stage.bossName}
                    </span>
                    <button
                      type="button"
                      className="btn-retro"
                      disabled={!canLaunch}
                      onClick={() => onSelectStage(node.stage)}
                      title={canLaunch
                        ? (lang === 'fr' ? 'Lance cette mission de l arc.' : 'Start this arc mission.')
                        : node.done
                          ? (lang === 'fr' ? 'Mission deja terminee.' : 'Mission already completed.')
                          : node.stageLocked
                            ? (lang === 'fr' ? 'Mission verrouillee par la progression globale.' : 'Mission locked by global progress.')
                            : (lang === 'fr' ? 'Termine l etape precedente pour ouvrir cette mission.' : 'Complete the previous step to open this mission.')}
                      style={{ borderColor: color, color }}
                    >
                      {node.done ? (lang === 'fr' ? 'TERMINEE' : 'DONE') : canLaunch ? (lang === 'fr' ? 'LANCER' : 'START') : (lang === 'fr' ? 'SCELLEE' : 'SEALED')}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {activeSection === 'rewards' && (
        <div className="arc-reward-dossier" role="tabpanel">
          <section>
            <span>{lang === 'fr' ? 'CACHE FINALE' : 'FINAL CACHE'}</span>
            <strong>{rewardText}</strong>
            <p>{ratio >= 100
              ? (lang === 'fr' ? 'Toutes les etapes sont stabilisees. La cache est rattachee a cette route.' : 'Every step is stabilized. The cache is attached to this route.')
              : (lang === 'fr' ? `${detailedTimeline.length - doneCount} etape(s) restent a stabiliser.` : `${detailedTimeline.length - doneCount} step(s) remain to stabilize.`)}</p>
          </section>
          {resolutionText && (
            <section>
              <span>{lang === 'fr' ? 'RESOLUTION' : 'RESOLUTION'}</span>
              <strong>{lang === 'fr' ? 'Sortie de Trame' : 'Thread outcome'}</strong>
              <p>{resolutionText}</p>
            </section>
          )}
        </div>
      )}
    </div>
  );
}

function FactionArcBrowser({ lang, arcProgress, onClaimArcReward }) {
  const [selectedArcId, setSelectedArcId] = useState(arcProgress[0]?.id || null);
  const [activeSection, setActiveSection] = useState('briefing');
  const [arcQuery, setArcQuery] = useState('');
  const normalizedQuery = arcQuery.trim().toLowerCase();
  const filteredArcs = normalizedQuery
    ? arcProgress.filter(arc => [
      getLocalizedText(arc.title, lang),
      getLocalizedText(arc.faction, lang),
      getLocalizedText(arc.premise, lang),
      ...(arc.universes || [])
    ].some(value => String(value || '').toLowerCase().includes(normalizedQuery)))
    : arcProgress;
  const selectedArc = filteredArcs.find(arc => arc.id === selectedArcId) || filteredArcs[0] || null;

  useEffect(() => {
    if (!arcProgress.some(arc => arc.id === selectedArcId)) {
      setSelectedArcId(arcProgress[0]?.id || null);
    }
  }, [arcProgress, selectedArcId]);

  const getArcRatio = (arc) => (arc?.total ? Math.min(1, arc.completed / arc.total) : 0);
  const getArcPhase = (arc) => {
    const ratio = getArcRatio(arc);
    if (ratio === 1) return lang === 'fr' ? 'Arc stabilise' : 'Arc stabilized';
    if (ratio >= 0.66) return lang === 'fr' ? 'Finale approche' : 'Finale incoming';
    if (ratio >= 0.33) return lang === 'fr' ? 'Conflit ouvert' : 'Open conflict';
    return lang === 'fr' ? 'Signal faible' : 'Weak signal';
  };
  const getArcBackdrop = (arc, mode = 'RPG') => (
    getOpenAiBackdropSrc(arc?.universes?.[0], mode)
    || getOpenAiBackdropSrc(arc?.universes?.[1], mode)
    || '/images/missions/faction-arcs.webp'
  );
  const selectArc = (arc) => {
    setSelectedArcId(arc.id);
    setActiveSection('briefing');
    sound.playSfx('click');
  };
  const changeSection = (sectionId) => {
    setActiveSection(sectionId);
    sound.playSfx('click');
  };

  const selectedRatio = getArcRatio(selectedArc);
  const selectedBackdrop = getArcBackdrop(selectedArc);
  const missionRows = selectedArc?.missions?.length ? [
    selectedArc.intro && {
      id: 'intro',
      label: lang === 'fr' ? 'Ouverture' : 'Opening',
      text: getLocalizedText(selectedArc.intro, lang)
    },
    ...(selectedArc.missions || []).map((mission, index) => ({
      id: `mission-${index}`,
      label: `${lang === 'fr' ? 'Mission' : 'Mission'} ${index + 1}`,
      text: getLocalizedText(mission, lang)
    })),
    (selectedArc.outro || selectedArc.finale) && {
      id: 'finale',
      label: lang === 'fr' ? 'Resolution' : 'Resolution',
      text: getLocalizedText(selectedArc.outro || selectedArc.finale, lang)
    }
  ].filter(Boolean) : [];
  const sections = [
    {
      id: 'briefing',
      label: { fr: 'BRIEFING', en: 'BRIEFING' },
      tooltip: { fr: 'Incident, enjeu de Trame et directive A.R.C.A.', en: 'Incident, Thread stakes, and A.R.C.A. directive.' }
    },
    {
      id: 'missions',
      label: { fr: 'MISSIONS', en: 'MISSIONS' },
      count: missionRows.length || selectedArc?.universes?.length || 0,
      tooltip: { fr: 'Route ordonnee de ce conflit.', en: 'Ordered route for this conflict.' }
    },
    {
      id: 'rewards',
      label: { fr: 'RECOMPENSES', en: 'REWARDS' },
      count: selectedArc?.rewards?.length || 1,
      tooltip: { fr: 'Cache finale et conditions de recuperation.', en: 'Final cache and claim requirements.' }
    }
  ];

  return (
    <section
      className="faction-browser"
      style={{ '--faction-color': selectedArc?.color || '#ffeb3b' }}
      aria-label={lang === 'fr' ? 'Navigateur des arcs narratifs de faction' : 'Faction narrative arc browser'}
    >
      <header
        className="faction-browser-hero"
        style={{
          backgroundImage: 'linear-gradient(90deg, rgba(4,3,10,0.96) 0%, rgba(4,3,10,0.72) 58%, rgba(4,3,10,0.24) 100%), url("/images/missions/faction-arcs.webp")'
        }}
      >
        <div>
          <span className="portal-focus-kicker">{lang === 'fr' ? 'THEATRE DES FACTIONS' : 'FACTION THEATER'}</span>
          <h4>{lang === 'fr' ? 'Conflits transversaux du Nexus' : 'Cross-Nexus conflicts'}</h4>
          <p>
            {lang === 'fr'
              ? 'Choisis un conflit, puis consulte uniquement le briefing, la route de missions ou les recompenses dont tu as besoin.'
              : 'Choose a conflict, then open only the briefing, mission route, or rewards you need.'}
          </p>
        </div>
        <div className="faction-browser-summary">
          <strong>{arcProgress.length}</strong>
          <span>{lang === 'fr' ? 'arcs indexes' : 'indexed arcs'}</span>
        </div>
      </header>

      <div className="faction-browser-tools">
        <label>
          <span>{lang === 'fr' ? 'RECHERCHE DE SIGNAL' : 'SIGNAL SEARCH'}</span>
          <input
            value={arcQuery}
            onChange={(event) => setArcQuery(event.target.value)}
            placeholder={lang === 'fr' ? 'Faction, univers ou conflit...' : 'Faction, universe, or conflict...'}
          />
        </label>
        <span>{filteredArcs.length}/{arcProgress.length} {lang === 'fr' ? 'signaux visibles' : 'visible signals'}</span>
      </div>

      <div className="faction-browser-layout">
        <nav className="faction-arc-selector" aria-label={lang === 'fr' ? 'Liste des arcs de faction' : 'Faction arc list'}>
          {filteredArcs.map(arc => {
            const ratio = getArcRatio(arc);
            const isSelected = selectedArc?.id === arc.id;
            const backdrop = getArcBackdrop(arc, 'Tactics');
            return (
              <button
                key={arc.id}
                type="button"
                className={`faction-arc-option ${isSelected ? 'is-selected' : ''}`}
                onClick={() => selectArc(arc)}
                aria-pressed={isSelected}
                title={lang === 'fr' ? `Ouvre le dossier ${getLocalizedText(arc.title, lang)}.` : `Open ${getLocalizedText(arc.title, lang)} dossier.`}
                style={{
                  '--arc-color': arc.color,
                  backgroundImage: `linear-gradient(90deg, rgba(4,3,10,0.98) 0%, rgba(4,3,10,0.9) 58%, rgba(4,3,10,0.36) 100%), url("${backdrop}")`
                }}
              >
                <span className="faction-arc-option-top">
                  <b>{getLocalizedText(arc.title, lang, arc.id)}</b>
                  <em>{arc.completed}/{arc.total}</em>
                </span>
                <span className="faction-arc-option-meta">
                  {getLocalizedText(arc.faction, lang, lang === 'fr' ? 'Faction non classee' : 'Unclassified faction')}
                </span>
                <span className="faction-arc-option-progress">
                  <i style={{ width: `${Math.round(ratio * 100)}%` }} />
                </span>
                <span className="faction-arc-option-phase">{getArcPhase(arc)}</span>
              </button>
            );
          })}
          {filteredArcs.length === 0 && (
            <div className="faction-arc-no-result">
              <strong>{lang === 'fr' ? 'Aucun signal correspondant' : 'No matching signal'}</strong>
              <span>{lang === 'fr' ? 'Modifie le filtre pour reafficher les dossiers.' : 'Change the filter to show dossiers again.'}</span>
            </div>
          )}
        </nav>

        <article className="faction-arc-dossier">
          {selectedArc ? (
            <>
              <div
                className="faction-arc-dossier-visual"
                style={{
                  backgroundImage: `linear-gradient(180deg, rgba(3,2,8,0.08) 0%, rgba(3,2,8,0.88) 100%), url("${selectedBackdrop}")`
                }}
              >
                <div className="faction-arc-dossier-status">
                  <span>{getArcPhase(selectedArc)}</span>
                  <b>{Math.round(selectedRatio * 100)}%</b>
                </div>
                <div>
                  <span>{getLocalizedText(selectedArc.faction, lang)}</span>
                  <h4>{getLocalizedText(selectedArc.title, lang, selectedArc.id)}</h4>
                  <div className="faction-arc-universe-tags">
                    {(selectedArc.universes || []).slice(0, 4).map(universe => <em key={universe}>{universe}</em>)}
                    {(selectedArc.universes || []).length > 4 && <em>+{selectedArc.universes.length - 4}</em>}
                  </div>
                </div>
              </div>

              <OperationsSectionTabs
                lang={lang}
                items={sections}
                activeId={activeSection}
                onChange={changeSection}
                label={lang === 'fr' ? 'Sections du dossier de faction' : 'Faction dossier sections'}
              />

              <div
                id={`faction-panel-${selectedArc.id}`}
                className="faction-arc-panel"
                role="tabpanel"
              >
                {activeSection === 'briefing' && (
                  <div className="faction-briefing-grid">
                    <section className="faction-copy-block faction-copy-block-primary">
                      <span>{lang === 'fr' ? 'INCIDENT' : 'INCIDENT'}</span>
                      <p>{getLocalizedText(selectedArc.premise, lang)}</p>
                    </section>
                    <section className="faction-copy-block">
                      <span>{lang === 'fr' ? 'ENJEU DE TRAME' : 'THREAD STAKES'}</span>
                      <p>{getLocalizedText(selectedArc.stakes, lang, getLocalizedText(selectedArc.finale, lang))}</p>
                    </section>
                    <section className="faction-copy-block">
                      <span>{lang === 'fr' ? 'DIRECTIVE A.R.C.A.' : 'A.R.C.A. DIRECTIVE'}</span>
                      <p>{getLocalizedText(selectedArc.gameplay, lang)}</p>
                    </section>
                  </div>
                )}

                {activeSection === 'missions' && (
                  <div className="faction-mission-route">
                    {missionRows.length > 0 ? (
                      <ol>
                        {missionRows.map((mission, index) => (
                          <li key={mission.id}>
                            <span>{String(index + 1).padStart(2, '0')}</span>
                            <div>
                              <strong>{mission.label}</strong>
                              <p>{mission.text}</p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    ) : (
                      <>
                        <div className="faction-route-progress">
                          <strong>{lang === 'fr' ? 'THEATRES IMPLIQUES' : 'INVOLVED THEATERS'}</strong>
                          <span>{selectedArc.completed}/{selectedArc.total} {lang === 'fr' ? 'stabilises' : 'stabilized'}</span>
                        </div>
                        <div className="faction-theater-grid">
                          {(selectedArc.universes || []).slice(0, 8).map(universe => {
                            const universeBackdrop = getOpenAiBackdropSrc(universe, 'RPG') || '/images/missions/faction-arcs.webp';
                            return (
                              <div
                                key={universe}
                                style={{
                                  backgroundImage: `linear-gradient(180deg, rgba(3,2,8,0.08), rgba(3,2,8,0.9)), url("${universeBackdrop}")`
                                }}
                              >
                                <strong>{universe}</strong>
                              </div>
                            );
                          })}
                        </div>
                        {(selectedArc.universes || []).length > 8 && (
                          <span className="faction-theater-more">
                            +{selectedArc.universes.length - 8} {lang === 'fr' ? 'theatres indexes dans cette route' : 'theaters indexed in this route'}
                          </span>
                        )}
                      </>
                    )}
                  </div>
                )}

                {activeSection === 'rewards' && (
                  <div className="faction-reward-panel">
                    <section>
                      <span>{lang === 'fr' ? 'CACHE FINALE' : 'FINAL CACHE'}</span>
                      <strong>{getLocalizedText(selectedArc.reward, lang)}</strong>
                      <p>{getLocalizedText(selectedArc.finale || selectedArc.outro, lang)}</p>
                    </section>
                    {selectedArc.rewards?.length > 0 && (
                      <div className="faction-reward-grid">
                        {selectedArc.rewards.map(reward => (
                          <div key={reward.id || getLocalizedText(reward.name, lang)}>
                            <span>{reward.type === 'skin' ? (lang === 'fr' ? 'APPARENCE' : 'APPEARANCE') : (lang === 'fr' ? 'OBJET' : 'ITEM')}</span>
                            <strong>{getLocalizedText(reward.name, lang)}</strong>
                          </div>
                        ))}
                      </div>
                    )}
                    {selectedArc.claimReward && (
                      <div className="faction-claim-row">
                        <span>
                          {selectedArc.claimReward.gold || 0} OR / {selectedArc.claimReward.shards || 0} FRAGMENTS / {selectedArc.claimReward.tokens || 0} JETONS
                        </span>
                        <button
                          type="button"
                          onClick={() => onClaimArcReward?.(selectedArc)}
                          disabled={!selectedArc.complete || selectedArc.claimed}
                          className="btn-retro"
                          title={lang === 'fr' ? 'Recupere la recompense finale une fois tous les secteurs stabilises.' : 'Claim the final reward after every sector is stabilized.'}
                        >
                          {selectedArc.claimed
                            ? (lang === 'fr' ? 'ARC SCELLE' : 'ARC SEALED')
                            : selectedArc.complete
                              ? (lang === 'fr' ? 'SCELLER ARC' : 'SEAL ARC')
                              : (lang === 'fr' ? 'RECOMPENSE VERROUILLEE' : 'REWARD LOCKED')}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="faction-dossier-empty">
              <strong>{lang === 'fr' ? 'Aucun dossier ouvert' : 'No dossier open'}</strong>
              <span>{lang === 'fr' ? 'Choisis un signal dans la liste ou efface le filtre.' : 'Choose a signal from the list or clear the filter.'}</span>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}

export function CityEndingJournal({ echoes, lang }) {
  const [current, ...previous] = echoes;
  if (!current) return null;
  return <section className="mosaic-terminal-intro" data-city-ending={current.id}
    style={{ padding: '1rem', marginBottom: '1rem', borderLeft: '3px solid ' + current.color, background: '#0d202b' }}>
    <h3>{current.heading}</h3>
    <p>{current.text}</p>
    {previous.map(echo => (
      <details className="mosaic-other-districts" key={echo.id} data-city-ending-history={echo.id}>
        <summary>{lang === 'fr' ? 'Écho antérieur' : 'Earlier echo'} · {echo.heading}</summary>
        <p>{echo.text}</p>
      </details>
    ))}
  </section>;
}

function CityCounter({depths,site,arcade,...props}){
  if(arcade)return <MosaicArcades {...props} wing={site.wing}/>;
  if(site)return <MosaicWorksite {...props} site={site}/>;
  return depths?<MosaicDescent {...props}/>:<MosaicCounter {...props}/>;
}

function MosaicCityHub({
  postalProgress, onPostalProgress,
  lang,
  campaignProgress,
  initialObjective,
  heroes,
  unlockedHeroes,
  completedStages,
  stages = [],
  playerProfile,
  inventory = [],
  disabledGearIds = [],
  tutorialProgress = null,
  onTutorialProgress,
  reconnaissanceProgress = null,
  onReconnaissanceProgress,
  scoutCompanion = null,
  characterMissionProgress = null,
  onCharacterMissionProgress,
  extinctionCareer = {},
  onOpenMissions,
  onOpenCodex,
  onOpenService,
  savedLocation = null,
  onLocationChange,
  onSessionEnd,
  hudTheme = null,
  sessionPaused = false,
  sessionExitRequest = 0
}) {
  const canvasRef = useRef(null);
  const cityLocationRef = useRef(null);
  const compassRef = useRef(null);
  const atlasButtonRef = useRef(null);
  const focusAtlas = useRef(false);
  const [discoveryMessage, setDiscoveryMessage] = useState('');
  const cityBackdropRef = useRef(null);
  useEffect(() => { const image = new Image(); image.src = MOSAIC_CITY_ART; cityBackdropRef.current = image; return () => { cityBackdropRef.current = null; }; }, []);
  const [cityMenuOpen, setCityMenuOpen] = useState(false);
  const [conversationHeroId, setConversationHeroId] = useState(null);
  const [missionConversation, setMissionConversation] = useState(null);
  const [terminalSection, setTerminalSection] = useState('journal');
  const [journalMissionId, setJournalMissionId] = useState(null);
  const [journalLanternId, setJournalLanternId] = useState(null);
  const cityTerminalButtonRef = useRef(null);
  const expeditionJournalRef = useRef(null);
  const journalRef = useRef(null);
  const journalFocusRequestedRef = useRef(false);
  const transmissionFocusRequestedRef = useRef(false);
  const guideDetailsRef = useRef(null);
  const guideFocusRequestedRef = useRef(false);
  const openJournal = missionId => {
    setTerminalSection('journal');
    setJournalMissionId(typeof missionId === 'string' ? missionId : null);
    transmissionFocusRequestedRef.current = false;
    guideFocusRequestedRef.current = false; journalFocusRequestedRef.current = true;
    setConversationHeroId(null); setMissionConversation(null); setCityMenuOpen(true);
  };
  const openTransmission = () => {
    setTerminalSection('transmissions');
    journalFocusRequestedRef.current = false; guideFocusRequestedRef.current = false;
    transmissionFocusRequestedRef.current = true;
    setConversationHeroId(null); setMissionConversation(null); setCityMenuOpen(true);
  };
  const openGuideDetails = () => {
    // The guide card can disappear when paused in the terminal. Its persistent
    // terminal button remains a valid return target for the modal lifecycle.
    cityTerminalButtonRef.current?.focus({ preventScroll: true });
    setTerminalSection('guide');
    transmissionFocusRequestedRef.current = false;
    journalFocusRequestedRef.current = false; guideFocusRequestedRef.current = true; setCityMenuOpen(true);
  };
  useEffect(() => {
    if (!cityMenuOpen || (!journalFocusRequestedRef.current && !guideFocusRequestedRef.current && !transmissionFocusRequestedRef.current)) return undefined;
    const frame = requestAnimationFrame(() => {
      // A tab change or close can cancel the request before the effect cleanup.
      if (!journalFocusRequestedRef.current && !guideFocusRequestedRef.current && !transmissionFocusRequestedRef.current) return;
      const selector = journalFocusRequestedRef.current === 'letter' ? '[data-letter-visit]'
        : journalFocusRequestedRef.current === 'resident' ? '[data-lantern-resident]'
        : journalFocusRequestedRef.current === 'lantern' ? '.mosaic-lantern-body h4' : '.mosaic-contract-reader h4';
      const target = guideFocusRequestedRef.current ? guideDetailsRef.current : transmissionFocusRequestedRef.current ? journalRef.current
        : expeditionJournalRef.current?.querySelector(selector) || expeditionJournalRef.current;
      const fold = target?.closest?.('details');
      if (fold) fold.open = true;
      target?.scrollIntoView({ block: 'nearest' });
      target?.focus({ preventScroll: true });
      journalFocusRequestedRef.current = false;
      guideFocusRequestedRef.current = false;
      transmissionFocusRequestedRef.current = false;
    });
    return () => cancelAnimationFrame(frame);
  }, [cityMenuOpen, conversationHeroId, terminalSection]);
  const closeCityMenu = useCallback(() => {
    journalFocusRequestedRef.current = false;
    transmissionFocusRequestedRef.current = false;
    guideFocusRequestedRef.current = false;
    setCityMenuOpen(false);
  }, []);
  useEffect(() => {
    if (!cityMenuOpen) {
      setConversationHeroId(null); setMissionConversation(null);
      setJournalLanternId(null);
      journalFocusRequestedRef.current = false;
      transmissionFocusRequestedRef.current = false;
      guideFocusRequestedRef.current = false;
    }
  }, [cityMenuOpen]);
  const cityMenuRef = useRef(false);
  const [runtimeError, setRuntimeError] = useState(null);
  const [renderAttempt, setRenderAttempt] = useState(0);
  const [workshopRun, setWorkshopRun] = useState(null);
  const [roofOpen,setRoofOpen] = useState(false);
  cityMenuRef.current = cityMenuOpen || Boolean(runtimeError) || Boolean(workshopRun) || roofOpen;
  const sceneInputsRef = useRef(createSceneInputs(['arrowup','arrowdown','arrowleft','arrowright','w','a','s','d','z','q']));
  const npcLayoutRef = useRef('');
  useEffect(() => () => { sceneInputsRef.current.clear(); }, []);
  const locationCallbackRef = useRef(onLocationChange);
  locationCallbackRef.current = onLocationChange;
  const restoredLocationRef = useRef(false);
  const cameraViewportRef = useRef(null);
  const sessionPausedRef = useRef(sessionPaused);
  const sessionExitRequestRef = useRef(sessionExitRequest);
  const stateRef = useRef({
    t: 0,
    player: { x: 780, y: 520, speed: 2.35, facing: 1 },
    camera: { x: 0, y: 0 },
    destination: null,
    keys: {},
    npcs: []
  });
  const nearHeroRef = useRef(null);
  const nearPortalRef = useRef(null);
  const nearZoneRef = useRef(null);
  const nearbyInteractionRef = useRef(null);
  const guideRef = useRef(createMosaicGuide(tutorialProgress));
  const [guideState, setGuideState] = useState(() => guideRef.current);
  const guideStep = getMosaicGuideStep(guideState);
  const guideProgressCallbackRef = useRef(onTutorialProgress);
  guideProgressCallbackRef.current = onTutorialProgress;
  const publishedGuideRef = useRef(JSON.stringify(guideRef.current));
  const reconnaissanceRef = useRef(normalizeMosaicReconnaissance(reconnaissanceProgress));
  const [reconnaissance, setReconnaissance] = useState(() => reconnaissanceRef.current);
  const reconnaissanceCallbackRef = useRef(onReconnaissanceProgress);
  reconnaissanceCallbackRef.current = onReconnaissanceProgress;
  const publishedReconnaissanceRef = useRef(JSON.stringify(reconnaissanceRef.current));
  const commitReconnaissance = useCallback(next => {
    const normalized = normalizeMosaicReconnaissance(next);
    const serialized = JSON.stringify(normalized);
    if (serialized === publishedReconnaissanceRef.current) return;
    reconnaissanceRef.current = normalized;
    publishedReconnaissanceRef.current = serialized;
    setReconnaissance(normalized);
    reconnaissanceCallbackRef.current?.(normalized);
  }, []);
  useEffect(() => {
    const imported = normalizeMosaicReconnaissance(reconnaissanceProgress);
    const serialized = JSON.stringify(imported);
    if (serialized === publishedReconnaissanceRef.current) return;
    reconnaissanceRef.current = imported;
    publishedReconnaissanceRef.current = serialized;
    setReconnaissance(imported);
  }, [reconnaissanceProgress]);
  const characterMissionsRef = useRef(normalizeMosaicCharacterMissions(characterMissionProgress));
  const [characterMissions, setCharacterMissions] = useState(() => characterMissionsRef.current);
  const characterMissionCallbackRef = useRef(onCharacterMissionProgress);
  characterMissionCallbackRef.current = onCharacterMissionProgress;
  const publishedCharacterMissionsRef = useRef(JSON.stringify(characterMissionsRef.current));
  const commitCharacterMissions = useCallback(next => {
    const normalized = normalizeMosaicCharacterMissions(next), serialized = JSON.stringify(normalized);
    if (serialized === publishedCharacterMissionsRef.current) return;
    characterMissionsRef.current = normalized;
    publishedCharacterMissionsRef.current = serialized;
    setCharacterMissions(normalized);
    characterMissionCallbackRef.current?.(normalized);
  }, []);
  useEffect(() => {
    const imported = normalizeMosaicCharacterMissions(characterMissionProgress), serialized = JSON.stringify(imported);
    if (serialized === publishedCharacterMissionsRef.current) return;
    characterMissionsRef.current = imported;
    publishedCharacterMissionsRef.current = serialized;
    setCharacterMissions(imported);
    if (imported.activeId) {
      setGuideAutoDeferred(true);
      setWelcomeOpen(false);
    }
  }, [characterMissionProgress]);
  // Resuming an adventure leaves the scene clear. This is local presentation,
  // not a tutorial checkpoint: unread help remains available in the terminal.
  const [guideAutoDeferred, setGuideAutoDeferred] = useState(() => Boolean(characterMissionsRef.current.activeId));
  const [welcomeOpen, setWelcomeOpen] = useState(() => !guideRef.current.welcomeSeen && !characterMissionsRef.current.activeId);
  const [welcomeIndex, setWelcomeIndex] = useState(0);
  const commitGuide = useCallback(next => {
    const snapshot = createMosaicGuide(next);
    guideRef.current = snapshot;
    const serialized = JSON.stringify(snapshot);
    if (serialized === publishedGuideRef.current) return;
    publishedGuideRef.current = serialized;
    setGuideState(snapshot);
    guideProgressCallbackRef.current?.(snapshot);
  }, []);
  useEffect(() => {
    const imported = createMosaicGuide(tutorialProgress);
    if (JSON.stringify(imported) === publishedGuideRef.current) return;
    publishedGuideRef.current = JSON.stringify(imported);
    guideRef.current = imported;
    setGuideState(imported);
    if (characterMissionsRef.current.activeId) setGuideAutoDeferred(true);
    setWelcomeOpen(!imported.welcomeSeen && !characterMissionsRef.current.activeId && !guideAutoDeferred);
    setWelcomeIndex(0);
  }, [tutorialProgress, guideAutoDeferred]);
  const [nearbyLabel, setNearbyLabel] = useState('');
  const recordGuide = useCallback((event, amount = 0) => {
    const before = guideRef.current;
    const next = advanceMosaicGuide(before, event, amount);
    guideRef.current = next;
    // Persist actual checkpoints, not every animation frame or menu click.
    if (getMosaicGuideStep(next) !== getMosaicGuideStep(before)) commitGuide(next);
  }, [commitGuide]);
  const controlGuide = command => commitGuide(transitionMosaicGuide(guideRef.current, command));
  const [destinationQuery, setDestinationQuery] = useState('');
  const [destinationPage, setDestinationPage] = useState(0);
  const [residentQuery, setResidentQuery] = useState('');
  const [exhibitQuery, setExhibitQuery] = useState('');
  const [exhibitPage, setExhibitPage] = useState(0);
  const [selectedExhibitId, setSelectedExhibitId] = useState(null);
  const [reconnaissanceTarget, setReconnaissanceTarget] = useState(null);
  const exhibitFocusRef = useRef(null);
  const exhibitFocusPending = useRef(false);
  const [residentPage, setResidentPage] = useState(0);
  const [residentGroups, setResidentGroups] = useState({});
  const [residentTarget, setResidentTarget] = useState(null);
  const [invited, setInvited] = useState(null);
  const residentCacheRef = useRef({ district: '', entries: new Map() });
  const [nearHeroId, setNearHeroId] = useState(null);
  const [nearZoneId, setNearZoneId] = useState(null);
  const [selectedHeroId, setSelectedHeroId] = useState(null);
  const [currentZone, setCurrentZone] = useState('atrium');
  const [currentDistrict, setCurrentDistrict] = useState(savedLocation?.districtId || 'atrium');
  const [journeyRequest, setJourneyRequest] = useState(null);
  const nearHeroIdRef = useRef(null);
  const currentZoneRef = useRef('atrium');
  const currentDistrictRef = useRef(savedLocation?.districtId || 'atrium');
  const [lastMessage, setHubLog] = useState('');
  const unlockedSet = useMemo(() => new Set(unlockedHeroes), [unlockedHeroes]);
  const safeHeroes = useMemo(() => (heroes || []).filter(Boolean), [heroes]);
  const ownedHeroes = useMemo(() => safeHeroes.filter(hero => hero.id !== 'player_anchor' && unlockedSet.has(hero.id)), [safeHeroes, unlockedSet]);
  const playerAvatar = useMemo(() => createPlayerHero(playerProfile), [playerProfile]);
  const walkers=useMemo(()=>walkerWardrobe(walkingCrew(undefined,[playerAvatar,...ownedHeroes])),[playerAvatar,ownedHeroes]);
  const streetWalker=React.useSyncExternalStore(walkers.subscribe,walkers.snapshot,()=>null);
  const streetKit=useMemo(()=>streetWalker?{...counterOutfit(characterMissions),walker:streetWalker}:null,[streetWalker,characterMissions]);
  const unlockedUniverses = useMemo(() => getMosaicUniverseCatalog(safeHeroes, unlockedHeroes), [safeHeroes, unlockedHeroes]);
  const destinationView = useMemo(() => getMosaicDestinationView(unlockedUniverses, { query: destinationQuery, page: destinationPage }), [unlockedUniverses, destinationQuery, destinationPage]);
  const visibleThreadUniverses = destinationView.items;
  const universeStageStats = useMemo(() => {
    const stats = {};
    stages.forEach(stage => {
      const keys = [stage.universe, ...(stage.sourceUniverses || [])].filter(Boolean);
      keys.forEach(universe => {
        if (!stats[universe]) stats[universe] = { total: 0, cleared: 0 };
        stats[universe].total += 1;
        if (completedStages.includes(stage.id)) stats[universe].cleared += 1;
      });
    });
    return stats;
  }, [completedStages, stages]);
  const districts = useMemo(() => {
    const threadUniversePortals = visibleThreadUniverses.map((universe, index) => {
      const col = index % 3;
      const row = Math.floor(index / 3);
      return {
        id: `to-${getUniverseHubId(universe)}`,
        target: getUniverseHubId(universe),
        universe,
        x: 570 + col * 560,
        y: 250 + row * 255,
        label: universe,
        color: getUniverseHubColor(universe),
        spawn: { x: 820, y: 760 }
      };
    });
    const universeDistricts = Object.fromEntries(unlockedUniverses.map(universe => [
      getUniverseHubId(universe),
      {
        id: getUniverseHubId(universe),
        label: getUniverseHubPlace(universe, lang).name,
        universe,
        place: getUniverseHubPlace(universe, lang),
        role: lang === 'fr' ? `lieu reconstruit depuis ${universe}` : `${universe} reconstructed place`,
        color: getUniverseHubColor(universe),
        ...MOSAIC_DISTRICT_SIZE,
        spawn: { x: 820, y: 760 },
        portals: [
          {
            id: `back-${getUniverseHubId(universe)}`,
            target: 'threads',
            x: 820,
            y: 910,
            label: lang === 'fr' ? 'Retour Galerie' : 'Back to Gallery',
            color: '#9b59b6',
            spawn: { x: 220, y: 700 }
          }
        ]
      }
    ]));
    return {
    atrium: {
      id: 'atrium',
      label: lang === 'fr' ? 'Atrium des Ancres' : 'Anchor Atrium',
      role: lang === 'fr' ? 'carrefour central' : 'central crossroads',
      color: '#39c5bb',
      worldW: 1680,
      worldH: 1080,
      spawn: { x: 780, y: 520 },
      portals: [
        { id: 'to-threads', target: 'threads', x: 1420, y: 520, label: lang === 'fr' ? 'Portails de Trame' : 'Thread Portals', color: '#9b59b6', spawn: { x: 220, y: 700 } },
        { id: 'to-archives', target: 'archives', x: 780, y: 155, label: lang === 'fr' ? 'Archives A.R.C.A.' : 'A.R.C.A. Archives', color: '#ffea00', spawn: { x: 820, y: 760 } },
        { id: 'to-forge', target: 'forge', x: 780, y: 915, label: lang === 'fr' ? 'Atelier d Ancrage' : 'Anchor Workshop', color: '#ff4500', spawn: { x: 820, y: 260 } }
      ]
    },
    threads: {
      id: 'threads',
      label: lang === 'fr' ? 'Galerie des Trames' : 'Thread Gallery',
      role: lang === 'fr' ? 'salles des univers debloques' : 'unlocked universe rooms',
      color: '#9b59b6',
      worldW: 2200,
      worldH: 1260,
      spawn: { x: 220, y: 700 },
      portals: [
        { id: 'to-atrium', target: 'atrium', x: 105, y: 700, label: lang === 'fr' ? 'Retour Atrium' : 'Back to Atrium', color: '#39c5bb', spawn: { x: 1340, y: 520 } },
        ...threadUniversePortals
      ]
    },
    archives: {
      id: 'archives',
      label: lang === 'fr' ? 'Archives A.R.C.A.' : 'A.R.C.A. Archives',
      role: lang === 'fr' ? 'memoire, codex et arcs' : 'memory, codex, and arcs',
      color: '#ffea00',
      worldW: 1640,
      worldH: 980,
      spawn: { x: 820, y: 760 },
      portals: [
        { id: 'to-atrium', target: 'atrium', x: 820, y: 880, label: lang === 'fr' ? 'Retour Atrium' : 'Back to Atrium', color: '#39c5bb', spawn: { x: 780, y: 245 } }
      ]
    },
    forge: {
      id: 'forge',
      label: lang === 'fr' ? 'Atelier d Ancrage' : 'Anchor Workshop',
      role: lang === 'fr' ? 'equipement, soins et preparation' : 'gear, recovery, and prep',
      color: '#ff4500',
      worldW: 1640,
      worldH: 980,
      spawn: { x: 820, y: 260 },
      portals: [
        { id: 'to-atrium', target: 'atrium', x: 820, y: 105, label: lang === 'fr' ? 'Retour Atrium' : 'Back to Atrium', color: '#39c5bb', spawn: { x: 780, y: 820 } }
      ]
    },
    ...universeDistricts
  };
  }, [lang, unlockedUniverses, visibleThreadUniverses]);
  const district = districts[currentDistrict] || districts.atrium;
  const office = windowPosts.find(post => currentDistrict === 'atrium' ? post.id === 'quai_zero' : post.world === district.universe);
  const windows = useMemo(() => office && onPostalProgress ? roofJournal(postalProgress,office) : {},[office,onPostalProgress,postalProgress]);
  const windowsRef = useRef(windows);
  const badge=useMemo(()=>office?festivalBook(postalProgress,office,windows)?.worn:null,[office,postalProgress,windows]);
  windowsRef.current = {post:office,windows,badge};
  const windowLink = Object.keys(windows).length > 0 && !workshopRun && !runtimeError && (
    <button className="wl-city" data-window-city={office.id} data-badge={badge} aria-haspopup="dialog" type="button" onClick={()=>{
      closeCityMenu();
      sceneInputsRef.current.clear();
      stateRef.current.keys = {};
      stateRef.current.destination = null;
      stateRef.current.pendingInteraction = null;
      setRoofOpen(true);
    }}>{lang === 'fr' ? 'Fenêtres de minuit' : 'Midnight windows'} · {Object.values(windows).filter(job=>job.best).length}/2{badge!=null?' ✦':''}</button>
  );
  const hubLog = lastMessage || district.place?.mood || (lang === 'fr'
    ? 'A.R.C.A. maintient la Cité-Mosaïque stable. Déplace ton Ancre et synchronise les signatures proches.'
    : 'A.R.C.A. keeps Mosaic City stable. Move your Anchor and synchronize nearby signatures.');
  const codexCover = useRef(null);
  useEffect(() => {
    const url = district.universe && getPortalBoosterArt(district.universe);
    if (!url) return;
    const image = new Image();
    image.decoding = 'async';
    image.src = url;
    codexCover.current = image;
    return () => { codexCover.current = null; };
  }, [district.universe]);
  const exhibits = useMemo(() => getMosaicExhibits(EQUIP_ITEMS_DB, district.universe, { inventory, disabled: disabledGearIds, lang }), [district.universe, inventory, disabledGearIds, lang]);
  const exhibitView = useMemo(() => getMosaicExhibitView(exhibits, { query: exhibitQuery, page: exhibitPage }), [exhibits, exhibitQuery, exhibitPage]);
  const residentCatalog = useMemo(() => getMosaicResidentCatalog(safeHeroes, unlockedHeroes, district.universe), [safeHeroes, unlockedHeroes, district.universe]);
  const selectedExhibit = exhibits.find(entry => entry.id === selectedExhibitId) || null;
  const baseZones = useMemo(() => {
    const source = visibleThreadUniverses;
    if (district.universe) {
      const universe = district.universe;
      const lore = LORE_DB[universe] || {};
      const place = district.place || getUniverseHubPlace(universe, lang);
      const stats = universeStageStats[universe] || { total: 0, cleared: 0 };
      const progressLabel = stats.total
        ? `${stats.cleared}/${stats.total} ${lang === 'fr' ? 'failles' : 'rifts'}`
        : (lang === 'fr' ? 'aucune faille indexee' : 'no indexed rift');
      return [
        {
          id: `${district.id}-anchor`,
          universe,
          action: 'talk',
          label: lang === 'fr' ? `Place ${place.name}` : `${place.name} Plaza`,
          x: 610,
          y: 280,
          w: 640,
          h: 280,
          color: district.color,
          role: lang === 'fr' ? 'heros compatibles et dialogues' : 'compatible heroes and dialogue'
        },
        {
          id: `${district.id}-memory`,
          universe,
          action: 'codex',
          label: lang === 'fr' ? 'Codex local' : 'Local Codex',
          x: 190,
          y: 710,
          w: 430,
          h: 205,
          color: '#ffea00',
          role: lore.mediaType ? `${lore.mediaType} / ${progressLabel}` : progressLabel
        },
        {
          id: `${district.id}-breach`,
          universe,
          action: 'mission',
          label: lang === 'fr' ? 'Balise mission' : 'Mission Beacon',
          x: 1245,
          y: 710,
          w: 430,
          h: 205,
          color: '#e74c3c',
          role: lang === 'fr' ? `lancer une faille de ${universe}` : `launch a ${universe} rift`
        },
        {
          id: `${district.id}-core`,
          universe,
          action: 'anchor',
          label: lang === 'fr' ? 'Ancre de stabilite' : 'Stability Anchor',
          x: 760,
          y: 875,
          w: 400,
          h: 150,
          color: '#39c5bb',
          role: place.mood
        }
      ];
    }
    if (currentDistrict === 'threads') {
      return source.map((universe, index) => {
        const col = index % 3;
        const row = Math.floor(index / 3);
        return {
          id: `thread-${index}`,
          universe,
          label: universe,
          x: 360 + col * 560,
          y: 165 + row * 255,
          w: 420,
          h: 168,
          color: getUniverseHubColor(universe),
          role: lang === 'fr' ? 'Portail vers salle dediee' : 'Portal to dedicated room'
        };
      });
    }
    if (currentDistrict === 'archives') {
      return [
        { id: 'codex', universe: null, action: 'codex', label: lang === 'fr' ? 'Codex vivant' : 'Living Codex', x: 270, y: 165, w: 460, h: 210, color: '#ffea00', role: lang === 'fr' ? 'archives des mondes' : 'world archives' },
        { id: 'arcs', action: 'arcs', universe: 'A.R.C.A.', label: lang === 'fr' ? 'Chambre des arcs' : 'Arc Chamber', x: 900, y: 165, w: 460, h: 210, color: '#d9b6ff', role: lang === 'fr' ? 'memoire narrative' : 'narrative memory' },
        { id: 'replay', action: 'journal', universe: 'A.R.C.A.', label: lang === 'fr' ? 'Salle des relectures' : 'Signal Replay', x: 585, y: 520, w: 470, h: 170, color: '#39c5bb', role: lang === 'fr' ? 'signaux et briefings' : 'signals and briefings' }
      ];
    }
    if (currentDistrict === 'forge') {
      return [
        { id: 'recovery', action: 'party', universe: 'Nexus', label: lang === 'fr' ? 'Baies de repli' : 'Retreat Bays', x: 245, y: 500, w: 420, h: 190, color: '#2ecc71', role: lang === 'fr' ? 'fatigue et soins' : 'fatigue and recovery' },
        { id: 'gear', action: 'inventory', universe: 'Nexus', label: lang === 'fr' ? 'Etablis reliques' : 'Relic Benches', x: 975, y: 500, w: 420, h: 190, color: '#ff4500', role: lang === 'fr' ? 'equiper les reliques' : 'equip relics' },
        { id: 'training', action: 'customBattle', universe: 'Nexus', label: lang === 'fr' ? 'Simulateur court' : 'Short Simulator', x: 610, y: 230, w: 420, h: 160, color: '#3498db', role: lang === 'fr' ? 'tests de role' : 'role tests' }
      ];
    }
    const threadRooms = source.slice(0, 3).map((universe, index) => {
      return {
        id: `atrium-thread-${index}`,
        universe,
        label: universe,
        x: 190 + index * 470,
        y: 675,
        w: 300,
        h: 138,
        color: getUniverseHubColor(universe),
        role: lang === 'fr' ? 'Apercu de Trame' : 'Thread preview'
      };
    });
    return [
      { id: 'atrium', universe: 'Nexus', label: lang === 'fr' ? 'Atrium central' : 'Central Atrium', x: 550, y: 360, w: 470, h: 260, color: '#39c5bb', role: lang === 'fr' ? 'zone stable' : 'stable zone' },
      { id: 'gate-hall', universe: 'Nexus', label: lang === 'fr' ? 'Hall des portails' : 'Portal Hall', x: 1180, y: 360, w: 330, h: 260, color: '#9b59b6', role: lang === 'fr' ? 'depart vers quartiers' : 'district departures' },
      { id: 'atrium-directive', universe: null, action: 'mission', label: lang === 'fr' ? 'Table des missions' : 'Mission Table', x: 930, y: 230, w: 200, h: 120, color: '#ffea00', role: lang === 'fr' ? 'choisir librement un objectif' : 'freely choose an objective' },
      ...threadRooms
    ];
  }, [currentDistrict, district, lang, universeStageStats, visibleThreadUniverses]);
  const characterMissionCatalog = useMemo(() => getMosaicCharacterMissionCatalog({ district, residents: residentCatalog, exhibits,
    anchor: baseZones.find(zone => zone.action === 'anchor'), unlockedHeroIds: unlockedHeroes
  }), [district, residentCatalog, exhibits, baseZones, unlockedHeroes]);
  const mirelleJourney = useMemo(() => getMirelleJourney(characterMissions, lang), [characterMissions, lang]);
  const followingLetter = Boolean(mirelleJourney?.stop);
  useEffect(() => {
    if (!followingLetter) return;
    setWelcomeOpen(false);
    setGuideAutoDeferred(true);
  }, [followingLetter]);
  const storyDestinations = useMemo(() => cityMenuOpen ? getMosaicStoryDestinations({
    districts, currentDistrict, residents: ownedHeroes, unlockedHeroIds: unlockedHeroes,
    items: EQUIP_ITEMS_DB, disabled: disabledGearIds, progress: characterMissions, lang
  }) : [], [cityMenuOpen, districts, currentDistrict, ownedHeroes, unlockedHeroes, disabledGearIds, characterMissions, lang]);
  const lanternBook = useMemo(() => getLanternBook(characterMissions, ownedHeroes, districts, lang),
    [characterMissions, ownedHeroes, districts, lang]);
  const lantern = lanternBook.active;
  const lanternLead = useMemo(() => nextCityLantern(lanternBook, ownedHeroes, districts, characterMissions),
    [lanternBook, ownedHeroes, districts, characterMissions]);
  stateRef.current.activeLantern = lantern;
  const nextStop = lantern?.destination || mirelleJourney?.stop?.districtId;
  const onward = useMemo(() => nextStop && getMosaicJourneyLeg(districts, currentDistrict, nextStop),
    [districts, currentDistrict, nextStop]);
  const [benchId, setBenchId] = useState(null);
  const [lastLantern, setLastLantern] = useState(null);
  const lanternDisplays = useMemo(() => getLanternDisplays(lanternBook, district), [lanternBook, district]);
  useEffect(() => {
    if (!cityMenuOpen) { setBenchId(null); setLastLantern(null); }
  }, [cityMenuOpen]);
  const atlas = useMemo(() => getCityAtlas(district, characterMissions, lang, residentCatalog[0], exhibits[0]),
    [district, characterMissions, lang, residentCatalog, exhibits]);
  const atlasIndex = useMemo(() => cityMenuOpen && terminalSection === 'district'
    ? getCityAtlasIndex(districts, characterMissions, lang) : null, [cityMenuOpen, terminalSection, districts, characterMissions, lang]);
  useEffect(() => {
    if (!cityMenuOpen) { focusAtlas.current = false; return undefined; }
    if (terminalSection !== 'district' || !focusAtlas.current) return undefined;
    const frame = requestAnimationFrame(() => {
      focusAtlas.current = false;
      atlasButtonRef.current?.focus({ preventScroll: true });
      atlasButtonRef.current?.scrollIntoView({ block: 'center' });
    });
    return () => cancelAnimationFrame(frame);
  }, [cityMenuOpen, terminalSection]);
  const cityLayout = useMemo(() => getMosaicCityLayout(district, characterMissions), [district, characterMissions]);
  const cityLine=useMemo(()=>districtShuttle(district,cityLayout,characterMissions),[district,cityLayout,characterMissions]);
  const calibrated = useMemo(() => calibratedStations(district, characterMissions), [district, characterMissions]);
  const zones = useMemo(() => [...baseZones, ...getMosaicExhibitZones(district, exhibitView.items, lang),
    ...getMirelleJourneyZones(mirelleJourney, district.id, lang),
    ...getMosaicCharacterMissionZones(characterMissions, characterMissionCatalog, lang),
    ...getMosaicRelayZones(cityLayout, lang),
    ...getLanternZones(lantern, district, lang)
  ], [baseZones, district, exhibitView.items, lang, characterMissions, characterMissionCatalog, mirelleJourney, cityLayout, lantern]);
  const serviceZones = useMemo(() => zones.filter(zone => zone.action !== 'lantern'), [zones]);
  const missionWorldObjects = useMemo(() => getMosaicCharacterMissionWorldObjects(characterMissions, characterMissionCatalog, zones, lang),
    [characterMissions, characterMissionCatalog, zones, lang]);
  const missionWorldObjectsRef = useRef(missionWorldObjects);
  missionWorldObjectsRef.current = missionWorldObjects;
  stateRef.current.missionObjects = missionWorldObjects;
  const missionCargo = useMemo(() => getMosaicCharacterMissionCargo(characterMissions, lang), [characterMissions, lang]);
  const missionCargoRef = useRef(missionCargo);
  missionCargoRef.current = missionCargo;
  stateRef.current.missionCargo = missionCargo;
  useEffect(() => {
    if (!cityMenuOpen || terminalSection !== 'district' || !exhibitFocusPending.current) return undefined;
    const frame = requestAnimationFrame(() => { exhibitFocusRef.current?.focus({ preventScroll: true }); exhibitFocusRef.current?.scrollIntoView({ block: 'nearest' }); exhibitFocusPending.current = false; });
    return () => cancelAnimationFrame(frame);
  }, [cityMenuOpen, selectedExhibitId, terminalSection]);
  useEffect(() => {
    if (restoredLocationRef.current) return;
    restoredLocationRef.current = true;
    const restored = restoreMosaicLocation(savedLocation, districts, canvasRef.current);
    // Old saves can be standing inside a newly built landmark. Preserve
    // facing and every already walkable coordinate, including service visits.
    const footprints = getMosaicLayoutObstacles(cityLayout);
    const landing = isMosaicPositionBlocked(restored.player, footprints)
      ? findMosaicWalkablePosition(restored.player, district, stateRef.current.obstacles) : null;
    Object.assign(stateRef.current.player, restored.player, landing);
    stateRef.current.camera = restored.camera;
    currentDistrictRef.current = restored.districtId;
    currentZoneRef.current = restored.zoneId;
    setCurrentDistrict(restored.districtId);
    setCurrentZone(restored.zoneId);
  }, [districts, savedLocation, district, cityLayout]);
  useEffect(() => {
    const publish = () => locationCallbackRef.current?.(snapshotMosaicLocation(stateRef.current, currentDistrictRef.current, currentZoneRef.current));
    const checkpoint = window.setInterval(publish, 5000);
    window.addEventListener('pagehide', publish);
    return () => { window.clearInterval(checkpoint); window.removeEventListener('pagehide', publish); publish(); };
  }, []);
  useEffect(() => {
    if (!cityMenuOpen && !runtimeError) return;
    sceneInputsRef.current.clear();
    stateRef.current.keys = {};
    stateRef.current.destination = null;
    stateRef.current.pendingInteraction = null;
  }, [cityMenuOpen, runtimeError]);
  const scenery = useMemo(() => getMosaicScenery(district), [district]);
  const sceneObstacles = useMemo(() => [
    ...getMosaicSceneObstacles(district, [...zones, ...getMosaicCharacterMissionPropZones(missionWorldObjects, zones)]),
    ...getMosaicLayoutObstacles(cityLayout)
  ], [district, zones, missionWorldObjects, cityLayout]);
  stateRef.current.obstacles = sceneObstacles;

  const reconnaissanceDossier = useMemo(() => buildMosaicReconnaissanceDossier({
    district, residents: residentCatalog, exhibits, anchor: zones.find(zone => zone.action === 'anchor')
  }), [district, residentCatalog, exhibits, zones]);
  const reconnaissanceObjective = getMosaicReconnaissanceObjective(reconnaissance, reconnaissanceDossier, lang);
  const reconnaissanceLedger = useMemo(() => getMosaicReconnaissanceLedger(reconnaissance, {
    heroes: safeHeroes, exhibits: EQUIP_ITEMS_DB, districts, lang
  }), [reconnaissance, safeHeroes, districts, lang]);
  const fieldAccess = getNexusFieldAccess(reconnaissance, getExtinctionRoster(safeHeroes, unlockedHeroes));
  const conversationHero = ownedHeroes.find(hero => hero.id === conversationHeroId);
  const archivedConversation = conversationHero
    ? getMosaicResidentDialogue(conversationHero, getCharacterPlaque(conversationHero), lang) : null;
  const residentConversation = conversationHero && missionConversation?.heroId === conversationHero.id
    ? { ...(archivedConversation || { heroId: conversationHero.id, name: conversationHero.name,
      role: conversationHero.universe, universe: conversationHero.universe, topics: [] }), questExchange: missionConversation }
    : archivedConversation;
  const conversationMission = characterMissionCatalog.find(item => item.id === missionConversation?.missionId);
  const conversationObjective = getMosaicCharacterMissionObjective(characterMissions, conversationMission, lang);
  const residentGuide = currentDistrict === 'atrium' ? (safeHeroes.find(hero => hero.id === 'arca_mirelle') || BASE_HEROES_DB.find(hero => hero.id === 'arca_mirelle')) : null;
  const residentView = useMemo(() => getMosaicResidentView(residentCatalog, {
    group: residentGroups[currentDistrict] || 0, guideId: residentGuide?.id, query: residentQuery, page: residentPage
  }), [residentCatalog, residentGroups, currentDistrict, residentGuide?.id, residentQuery, residentPage]);

  const selectedHero = ownedHeroes.find(hero => hero.id === selectedHeroId) || null;
  const nearHero = ownedHeroes.find(hero => hero.id === nearHeroId) || null;
  const leadHero = selectedHero || nearHero || ownedHeroes[0];
  const playerName = playerProfile?.pseudo || playerProfile?.name || playerProfile?.username || (lang === 'fr' ? 'Ancre Joueur' : 'Player Anchor');
  const currentZoneData = zones.find(zone => zone.id === currentZone) || district;
  const cityEchoes = getCityEndingEchoes(campaignProgress, lang);
  const cityLocationHeading = district.universe || cityEchoes[0]?.heading || (lang === 'fr' ? 'CITÉ-MOSAÏQUE' : 'MOSAIC CITY');
  const cityLocationZoneLabel = currentZoneData.label === district.label ? '' : currentZoneData.label;
  const sceneHudRef = useSceneViewport(canvasRef, district.universe === 'Naruto' ? 764 : district.place?.biome ? 664 : 540, true, cityLocationRef,
    JSON.stringify([cityLocationHeading, district.label, cityLocationZoneLabel]));
  const nearZoneData = zones.find(zone => zone.id === nearZoneId) || null;
  const districtStats = district.universe ? (universeStageStats[district.universe] || { total: 0, cleared: 0 }) : null;
  const districtProgress = districtStats?.total ? districtStats.cleared / districtStats.total : 0;
  const districtStateLabel = !district.universe
    ? (lang === 'fr' ? 'nexus stable' : 'stable nexus')
    : districtProgress >= 0.6
      ? (lang === 'fr' ? 'salle lumineuse' : 'bright room')
      : districtProgress > 0
        ? (lang === 'fr' ? 'salle en stabilisation' : 'stabilizing room')
        : (lang === 'fr' ? 'salle brumeuse' : 'fogged room');

  // Le shell dedie pilote la pause et vide toute entree encore maintenue.
  useEffect(() => {
    sessionPausedRef.current = sessionPaused;
    if (!sessionPaused) return;
    setRoofOpen(false);
    sceneInputsRef.current.clear();
    stateRef.current.keys = {};
    if(!stateRef.current.destination?.ride)stateRef.current.destination = null;
    stateRef.current.pendingInteraction = null;
    commitGuide(guideRef.current);
  }, [commitGuide, sessionPaused]);

  // Une sortie confirmee depuis la pause rend le controle au hub principal.
  useEffect(() => {
    if (sessionExitRequestRef.current === sessionExitRequest) return;
    sessionExitRequestRef.current = sessionExitRequest;
    sceneInputsRef.current.clear();
    stateRef.current.keys = {};
    stateRef.current.destination = null;
    stateRef.current.pendingInteraction = null;
    commitGuide(guideRef.current);
    onSessionEnd?.({ reason: 'abandoned' });
  }, [commitGuide, onSessionEnd, sessionExitRequest]);

  useEffect(() => {
    const districtHeroes = residentCatalog;
    const guideHero = residentGuide;
    const visibleResidents = getMosaicStreetResidents(residentCatalog, residentView, district.universe,
      invited?.district === currentDistrict ? invited.id : null);
    const layoutKey = JSON.stringify([currentDistrict, completedStages.length, zones.map(zone => [zone.id, zone.x, zone.y, zone.w, zone.h]), visibleResidents.map(hero => hero.id), guideHero?.id]);
    const sameResidentDistrict = residentCacheRef.current.district === currentDistrict;
    if (!sameResidentDistrict) residentCacheRef.current = { district: currentDistrict, entries: new Map() };
    const cache = residentCacheRef.current.entries;
    const allowed = new Set(districtHeroes.map(hero => hero.id));
    for (const id of cache.keys()) if (!allowed.has(id)) cache.delete(id);
    if (npcLayoutRef.current === layoutKey && stateRef.current.npcs.length) {
      for (const npc of stateRef.current.npcs) npc.hero = safeHeroes.find(hero => hero.id === npc.hero.id) || npc.hero;
      return;
    }
    npcLayoutRef.current = layoutKey;
    if (sameResidentDistrict) for (const npc of stateRef.current.npcs) if (!npc.isGuide) cache.set(npc.hero.id, npc);
    const arrivals = mosaicResidentArrivals({
      district, layout: cityLayout, residents: visibleResidents, zones, obstacles: sceneObstacles,
      player: stateRef.current.player, cache, guide: guideHero ? { x: 910, y: 520 } : null
    });
    stateRef.current.npcs = visibleResidents.map((hero, index) => {
      const position = arrivals[index];
      if (position === cache.get(hero.id)) return { ...position, hero };
      const compatibleCount = districtHeroes.filter(other => other.id !== hero.id && (other.universe === hero.universe || other.category === hero.category)).length;
      const routine = compatibleCount && index % 4 === 1 ? 'talk' : index % 3 === 0 ? 'walk' : 'idle';
      return {
        hero,
        x: position.x,
        y: position.y,
        baseX: position.x,
        baseY: position.y,
        zoneId: position.zoneId,
        routine,
        reaction: completedStages.length > 0 && index % 5 === 0,
        phase: index * 0.73,
        facing: index % 2 ? -1 : 1
      };
    });
    if (guideHero) stateRef.current.npcs.unshift({ hero: guideHero, x: 910, y: 520, baseX: 910, baseY: 520, zoneId: 'atrium', routine: 'idle', phase: 0, facing: -1, isGuide: true });
  }, [completedStages.length, currentDistrict, district, residentCatalog, residentGuide, residentView, invited, safeHeroes, sceneObstacles, zones, cityLayout]);

  useEffect(() => {
    if (!residentTarget) return;
    if (residentTarget.district !== currentDistrict || sessionPaused || runtimeError) { setResidentTarget(null); return; }
    if (cityMenuOpen) return;
    const npc = stateRef.current.npcs.find(entry => entry.hero.id === residentTarget.id);
    if (npc) {
      stateRef.current.destination = clampMosaicPosition(npc, district);
      stateRef.current.pendingInteraction = { type: 'npc', id: npc.hero.id };
    }
    setResidentTarget(null);
  }, [residentTarget, currentDistrict, sessionPaused, runtimeError, cityMenuOpen, district, residentView.groupItems]);

  useEffect(() => {
    if (!reconnaissanceTarget) return;
    if (reconnaissanceTarget.districtId !== currentDistrict || sessionPaused || runtimeError) {
      setReconnaissanceTarget(null);
      return;
    }
    if (cityMenuOpen) return;
    const zone = zones.find(entry => entry.id === reconnaissanceTarget.id || entry.exhibitId === reconnaissanceTarget.id);
    if (!zone) { setReconnaissanceTarget(null); return; }
    const mission = characterMissionCatalog.find(item => item.id === characterMissionsRef.current.activeId);
    const objective = getMosaicCharacterMissionObjective(characterMissionsRef.current, mission, lang);
    const walking = objective?.status === 'active' && objective.walk && !objective.walk.completed
      && objective.targetId === zone.id;
    // The journal and a direct marker click must both request a real step,
    // including when a restored player already stands at the marker's foot.
    const approach = walking ? getMosaicMissionWalkApproach(stateRef.current, objective.walk.next, district)
      : getMosaicZoneAnchor(zone);
    stateRef.current.destination = approach;
    stateRef.current.destinationRoute = null;
    stateRef.current.pendingInteraction = approach ? { type: 'zone', id: zone.id } : null;
    if (walking && !approach) setHubLog(lang === 'fr'
      ? 'Le passage vers ce repère est bloqué. Rejoins un côté dégagé.'
      : 'The way to this marker is blocked. Approach an open side.');
    setReconnaissanceTarget(null);
  }, [reconnaissanceTarget, currentDistrict, sessionPaused, runtimeError, cityMenuOpen, zones, characterMissionCatalog, district, lang]);

  const openArrivalEntry = useEffectEvent(entry => {
    if (!canOpenCityEntry(entry, { district, missions: characterMissionCatalog,
      progress: characterMissionsRef.current, lantern: lanternLead, lang })) return;
    if (entry.kind === 'crossing') {
      selectCityFlow(entry.id === 'back');
      return;
    }
    openJournal(entry.kind === 'report' ? entry.id : null);
    if (entry.kind === 'lantern' && !lantern) {
      setJournalLanternId(entry.id);
      journalFocusRequestedRef.current = 'resident';
    } else if (entry.kind !== 'report') journalFocusRequestedRef.current = entry.kind;
  });
  // Wait for the selected gallery page and the new room's NPCs to be mounted.
  // Each subsequent leg must come from a real portal interaction in range.
  useEffect(() => {
    if (!journeyRequest) return;
    setJourneyRequest(null);
    if (sessionPaused || cityMenuOpen || runtimeError || document.hidden
      || currentDistrict !== journeyRequest.from || Object.values(stateRef.current.keys).some(Boolean)) return;
    if (journeyRequest.journalEntry && journeyRequest.to === currentDistrict) {
      openArrivalEntry(journeyRequest.journalEntry);
      return;
    }
    const leg = journeyRequest.vistaId
      ? getMosaicAtlasLeg(districts, journeyRequest, stateRef.current, characterMissionsRef.current, lang)
      : getMosaicJourneyLeg(districts, currentDistrict, journeyRequest.to, journeyRequest.journalEntry);
    if (!leg) {
      setHubLog(lang === 'fr' ? 'Aucun passage ouvert vers ce quartier.' : 'There is no open route to this district.');
      return;
    }
    const { label, ...navigation } = leg;
    Object.assign(stateRef.current, navigation);
    if (journeyRequest.to === currentDistrict) {
      setHubLog('Destination · ' + label);
      return;
    }
    setHubLog(lang === 'fr'
      ? `Vers ${districts[journeyRequest.to].label} · prochain portail : ${label}.`
      : `To ${districts[journeyRequest.to].label} · next portal: ${label}.`);
  }, [journeyRequest, sessionPaused, cityMenuOpen, runtimeError, currentDistrict, districts, lang]);

  const switchDistrict = useCallback((portal, journeyTo, vistaId, journalEntry) => {
    if (sessionPausedRef.current) return;
    const target = districts[portal.target] || districts.atrium;
    const spawn = clampMosaicPosition(portal.spawn || target.spawn, target);
    setResidentTarget(null);
    setInvited(null);
    setReconnaissanceTarget(null);
    setResidentQuery(''); setResidentPage(0);
    setExhibitQuery(''); setExhibitPage(0); setSelectedExhibitId(null);
    currentDistrictRef.current = target.id;
    currentZoneRef.current = target.id;
    nearHeroRef.current = null;
    nearHeroIdRef.current = null;
    nearPortalRef.current = null;
    nearZoneRef.current = null;
    stateRef.current.relayRun = null;
    stateRef.current.flowRun = null;
    stateRef.current.trialRun = null;
    setWorkshopRun(null);
    stateRef.current.vistaNotice = null;
    stateRef.current.player.x = spawn.x;
    stateRef.current.player.y = spawn.y;
    stateRef.current.destination = null;
    stateRef.current.destinationRoute = null;
    stateRef.current.pendingInteraction = null;
    sceneInputsRef.current.clear();
    stateRef.current.keys = {};
    nearbyInteractionRef.current = null;
    setNearbyLabel('');
    stateRef.current.camera = getMosaicCameraPosition(spawn, target, canvasRef.current);
    setNearHeroId(null);
    setNearZoneId(null);
    setCurrentDistrict(target.id);
    setCurrentZone(target.id);
    if (journeyTo && (journeyTo !== target.id || vistaId || journalEntry)) {
      setJourneyRequest({ from: target.id, to: journeyTo, vistaId, journalEntry });
    }
    setHubLog(target.place?.mood || (journeyTo === target.id
      ? (lang === 'fr'
        ? `Arrivée · ${target.label}. Ouvre le carnet pour choisir la suite.`
        : `Arrived · ${target.label}. Open the journal to choose your next step.`)
      : (lang === 'fr' ? 'Arrivée · ' : 'Arrival · ') + target.label));
    sound.playSfx('special');
  }, [districts, lang]);

  useEffect(() => {
    if (!districts[currentDistrict]) switchDistrict({ target: 'atrium' });
  }, [currentDistrict, districts, switchDistrict]);

  const openCityService = useCallback((callback, destination, options) => {
    if (typeof callback !== 'function') return;
    const state = stateRef.current;
    state.destination = null;
    state.pendingInteraction = null;
    sceneInputsRef.current.clear();
    state.keys = {};
    // Snapshot before navigation: a parent need not unmount immediately.
    locationCallbackRef.current?.(snapshotMosaicLocation(state, currentDistrictRef.current, currentZoneRef.current));
    setCityMenuOpen(false);
    callback(destination, options);
  }, []);

  const applyDistrictTrial = useCallback(result => {
    const state = stateRef.current;
    const trial = state.trialRun.trial;
    state.trialRun = result.run;
    if (!result.event) return;
    if (result.progress) commitCharacterMissions(result.progress);
    const fr = lang === 'fr';
    const title = result.event==='seal' ? (fr?'Sceau obtenu · ':'Seal earned · ')+trialText(trial.title,lang)
      : result.event==='echo' ? (fr?'Premier signal reçu. Attends le second.':'First signal caught. Wait for the second.')
      : result.event==='room' ? trialText(trial.interior,lang)+' · '+result.turns+(fr?' tours':' turns')
      : result.run ? trialText(trialPoint(result.run), lang)
      : trialText(trial.title, lang) + (fr ? ' · Réussi !' : ' · Cleared!');
    const message = result.ms ? [result.record ? (fr ? 'Record !' : 'Best!') : (fr ? 'Arrivée' : 'Finish'),trialTime(result.ms)].join(' · ') : title;
    if (!result.run) state.vistaNotice = { until: state.t + 240, districtId: currentDistrictRef.current, title:message, id:'trial' };
    setHubLog(message);
    sound.playSfx('confirm');
  }, [lang, commitCharacterMissions]);

  const interactWithNearby = useCallback((requestedTarget = null) => {
    if (sessionPausedRef.current) return;
    const state = stateRef.current;
    const preferred = requestedTarget?.id && requestedTarget?.type ? requestedTarget : null;
    if(!preferred && leaveCityShuttle(state)){
      state.vistaNotice=null;
      setHubLog(lang==='fr'?'Descente de la navette.':'You stepped off the shuttle.');
      return;
    }
    if (!preferred && state.trialRun) {
      if ((state.trialRun.trial.workshop || inDoorway(state.trialRun)) && state.trialRun.districtId === district.id &&
          trialInReach(state.trialRun, state.player, state.obstacles)) {
        sceneInputsRef.current.clear();
        state.keys = {};
        state.destination = null;
        state.destinationRoute = null;
        state.pendingInteraction = null;
        cityMenuRef.current = true;
        setWorkshopRun(state.trialRun);
        return;
      }
      const result = interactDistrictTrial(state.trialRun, characterMissionsRef.current, district.id, state.player, state.obstacles);
      if (result) {
        state.destination = null;
        state.destinationRoute = null;
        state.pendingInteraction = null;
        applyDistrictTrial(result);
        return;
      }
    }
    const interaction = resolveMosaicInteraction(state.player, { portals: district.portals, npcs: state.npcs, zones }, preferred);
    if (!interaction) {
      setHubLog(lang === 'fr' ? 'Approche une personne, un portail ou une borne lumineuse.' : 'Move near a person, portal, or glowing terminal.');
      return;
    }
    state.destination = null;
    state.pendingInteraction = null;
    recordGuide('interact');
    if (interaction.type === 'portal') {
      switchDistrict(interaction.target, preferred?.journeyTo, preferred?.vistaId, preferred?.journalEntry);
      return;
    }
    const trail = state.activeLantern;
    if (interaction.target.action === 'lantern' || (interaction.type === 'npc' && trail?.stage === 'meet'
      && trail.hero.id === interaction.id && trail.destination === currentDistrictRef.current)) {
      const progress = characterMissionsRef.current;
      const next = visitLanternStop(progress, trail, district, interaction);
      const atBench = isLanternBench(trail, district, interaction);
      if (next === progress && !atBench) {
        setHubLog(lang === 'fr' ? `Le verre reste sombre. Cherche d’abord le motif ${trail?.label}.`
          : `This pane stays dark. Find the ${trail?.label} motif first.`);
        return;
      }
      if (atBench) setBenchId(interaction.id);
      if (next !== progress) commitCharacterMissions(next);
      const fragment = trail.stage === 'trail' && trail.order[trail.record.collected.length + 1];
      if (fragment) {
        setHubLog(lang === 'fr' ? `Éclat retrouvé. Prochain motif · ${fragment.fr}.` : `Shard collected. Next motif · ${fragment.en}.`);
      } else {
        setHubLog(lang === 'fr' ? `Lanterne de ${trail.hero.name} · poursuis dans le carnet.`
          : `${trail.hero.name}’s lantern · continue in the journal.`);
        setTerminalSection('journal');
        setCityMenuOpen(true);
      }
      sound.playSfx('confirm');
      return;
    }
    if (interaction.target.action === 'relay') {
      const progress = characterMissionsRef.current;
      const result = activateMosaicRelay(progress, district, interaction, state.relayRun, state.t, lang);
      if (result) {
        state.relayRun = result.run;
        if (result.run) {
          state.flowRun = null;
          state.trialRun = null;
        }
        if (result.progress !== progress) commitCharacterMissions(result.progress);
        setHubLog(result.message);
        sound.playSfx('confirm');
      }
      return;
    }
    if (interaction.target.isGuide || interaction.target.action === 'mirelle-journey') {
      const progress = characterMissionsRef.current;
      const next = advanceMirelleJourney(progress, currentDistrictRef.current, interaction);
      if (next !== progress) {
        commitCharacterMissions(next);
        setHubLog(getMirelleJourney(next, lang).text);
        setTerminalSection('journal');
        setCityMenuOpen(true);
        sound.playSfx('confirm');
        return;
      }
    }
    const reconnaissanceResult = advanceMosaicReconnaissance(reconnaissanceRef.current, reconnaissanceDossier, interaction, lang);
    if (reconnaissanceResult.changed) commitReconnaissance(reconnaissanceResult.progress);
    const contract = characterMissionCatalog.find(item => item.id === characterMissionsRef.current.activeId);
    const contractStep = getMosaicCharacterMissionObjective(characterMissionsRef.current, contract, lang)?.step;
    const contractResult = advanceMosaicCharacterMission(characterMissionsRef.current, contract, interaction, lang);
    if (contractResult.changed) commitCharacterMissions(contractResult.progress);
    const objectiveFeedback = contractResult.changed ? contractResult.feedback : reconnaissanceResult.changed ? reconnaissanceResult.feedback : null;
    const zone = interaction.type === 'zone' ? interaction.target : null;
    if (contractResult.changed && getMosaicMissionOperation(contractStep)) {
      setHubLog(contractResult.feedback);
      sound.playSfx('confirm');
      return;
    }
    if (zone?.action === 'character-mission') {
      setHubLog(contractResult.feedback);
      sound.playSfx('confirm');
      return;
    }
    if (zone?.action === 'exhibit') {
      const entry = exhibits.find(item => item.id === zone.exhibitId);
      if (!entry) return;
      setSelectedExhibitId(entry.id);
      exhibitFocusPending.current = true;
      setTerminalSection('district');
      setCityMenuOpen(true);
      setHubLog(objectiveFeedback || (lang === 'fr' ? `Vitrine consultée : ${entry.name}. Aucun objet attribué.` : `Display inspected: ${entry.name}. No item granted.`));
      return;
    }
    if (zone?.action === 'mission') {
      recordGuide('objective');
      setHubLog(lang === 'fr'
        ? 'Table de missions activee. Choisis ton objectif sur la carte; aucune mission ne demarre automatiquement.'
        : 'Mission board active. Choose your objective on the map; no mission starts automatically.');
      sound.playSfx('special');
      openCityService(onOpenMissions, zone.universe);
      return;
    }
    if (zone?.action === 'codex') {
      setHubLog(lang === 'fr'
        ? (zone.universe ? `Codex local ouvert: ${zone.universe}.` : 'Archives des mondes ouvertes.')
        : (zone.universe ? `Local Codex opened: ${zone.universe}.` : 'World archives opened.'));
      sound.playSfx('confirm');
      openCityService(onOpenCodex, zone.universe);
      return;
    }
    if (['arcs', 'journal', 'party', 'inventory', 'customBattle'].includes(zone?.action)) {
      openCityService(onOpenService, zone.action);
      return;
    }
    if (zone?.action === 'anchor') {
      const stats = universeStageStats[zone.universe] || { total: 0, cleared: 0 };
      setHubLog(objectiveFeedback || (lang === 'fr'
        ? `Ancre locale: ${zone.universe}. Stabilite ${stats.cleared}/${stats.total || '?'}; la salle gagne en lumiere quand ses failles sont scellees.`
        : `Local anchor: ${zone.universe}. Stability ${stats.cleared}/${stats.total || '?'}; the room brightens as its rifts are sealed.`));
      sound.playSfx('click');
      return;
    }
    const target = interaction.type === 'npc' ? interaction.target.hero : null;
    if (!target) {
      setHubLog(lang === 'fr'
        ? 'Aucune signature assez proche. Approche un heros ou une salle de Trame.'
        : 'No signature is close enough. Move near a hero or a Thread room.');
      sound.playSfx('click');
      return;
    }
    setSelectedHeroId(target.id);
    if (Math.abs(state.player.x - interaction.target.x) > 0.01) interaction.target.facing = Math.sign(state.player.x - interaction.target.x);
    const offeredMission = characterMissionCatalog.find(item => item.heroId === target.id && item.request
      && ['available', 'paused'].includes(getMosaicCharacterMissionObjective(characterMissionsRef.current, item, lang).status));
    const spokenMission = contractResult.changed ? contract : offeredMission;
    if (spokenMission?.request) {
      const line = localizeCityMission(contractResult.changed ? contractStep?.dialogue || spokenMission.request : spokenMission.request, lang);
      setMissionConversation({ heroId: target.id, missionId: spokenMission.id,
        title: localizeCityMission(spokenMission.title, lang), line, phase: contractResult.changed ? 'active' : 'offer' });
      canvasRef.current?.focus({ preventScroll: true });
      setConversationHeroId(target.id);
      setCityMenuOpen(true);
      setHubLog(`${target.name} : ${line}`);
      sound.playSfx('confirm');
      return;
    }
    setMissionConversation(null);
    if (interaction.target.isGuide) {
      setGuideAutoDeferred(false);
      setWelcomeIndex(0);
      setWelcomeOpen(true);
      setHubLog(MOSAIC_WELCOME.lines[lang === 'fr' ? 'fr' : 'en'][0]);
      sound.playSfx('confirm');
      return;
    }
    const dialogue = beginMosaicResidentDialogue(interaction, {
      ownedHeroIds: unlockedHeroes, plaque: getCharacterPlaque(target), lang
    });
    if (dialogue) {
      canvasRef.current?.focus({ preventScroll: true });
      setConversationHeroId(dialogue.heroId);
      // The shared menu flag pauses the world; only the conversation shell is
      // mounted until the player explicitly asks for the pocket journal.
      setCityMenuOpen(true);
    }
    const compatible = state.npcs
      .map(npc => npc.hero)
      .filter(hero => hero.id !== target.id && (hero.universe === target.universe || hero.category === target.category))
      .slice(0, 2)
      .map(hero => hero.name);
    const stats = universeStageStats[target.universe] || { total: 0, cleared: 0 };
    setHubLog(objectiveFeedback || (lang === 'fr'
      ? `${target.name} synchronise sa Trame avec ${playerName}. ${compatible.length ? `Discussion compatible avec ${compatible.join(' / ')}. ` : ''}${target.universe}: ${stats.cleared}/${stats.total || '?'} faille(s) stabilisee(s).`
      : `${target.name} synchronizes their Thread with ${playerName}. ${compatible.length ? `Compatible discussion with ${compatible.join(' / ')}. ` : ''}${target.universe}: ${stats.cleared}/${stats.total || '?'} stabilized rift(s).`));
    sound.playSfx('confirm');
  }, [applyDistrictTrial, commitReconnaissance, commitCharacterMissions, characterMissionCatalog, district, exhibits, lang, onOpenCodex, onOpenMissions, onOpenService, openCityService, playerName, reconnaissanceDossier, recordGuide, switchDistrict, universeStageStats, unlockedHeroes, zones]);

  useEffect(() => {
    const onKeyDown = event => {
      if (sessionPausedRef.current || cityMenuRef.current) return;
      if (event.defaultPrevented || ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target?.tagName) || event.target?.isContentEditable || event.target?.closest?.('input, textarea, select, [contenteditable="true"]')) return;
      const key = event.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd', 'z', 'q'].includes(key)) {
        event.preventDefault();
        if (event.repeat) return;
        sceneInputsRef.current.hold(`keyboard:${event.code || key}`, key);
        stateRef.current.keys = sceneInputsRef.current.snapshot();
        stateRef.current.destination = null;
        stateRef.current.pendingInteraction = null;
      }
      if (key === 'm' && !event.repeat && !event.ctrlKey && !event.metaKey && !event.altKey) {
        event.preventDefault();
        setTerminalSection('district');
        setCityMenuOpen(true);
      }
      if (key === 'e' && !event.repeat) {
        event.preventDefault();
        interactWithNearby();
      }
    };
    const onKeyUp = event => {
      sceneInputsRef.current.release(`keyboard:${event.code || event.key.toLowerCase()}`);
      stateRef.current.keys = sceneInputsRef.current.snapshot();
    };
    const clearInput = () => {
      sceneInputsRef.current.clear();
      stateRef.current.keys = {};
      stateRef.current.destination = null;
      stateRef.current.pendingInteraction = null;
      commitGuide(guideRef.current);
    };
    const onVisibilityChange = () => { if (document.hidden) clearInput(); };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', clearInput);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', clearInput);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [commitGuide, interactWithNearby]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let rafId = 0;
    let lastFrame = null;
    let footsteps=null;
    const drawPixelPerson = (x, y, color, accent, facing = 1, label = '', isPlayer = false, hero = null, hint = '') => {
      if (hero?.id) {
        const bob = reducedMotion?.matches ? 0 : Math.sin(stateRef.current.t * 0.12 + x * 0.01) * 1.4;
        const spriteState = hero.state || 'idle';
        const renderedHero = { ...hero, state: spriteState };
        ctx.fillStyle = 'rgba(0,0,0,0.42)';
        ctx.fillRect(x - 18, y + 21, 36, 7);
        if(isPlayer&&streetKit){
          ctx.save();ctx.translate(x,y-7);ctx.scale(1.24,1.24);
          paintScout(ctx,streetKit,footsteps);
          ctx.restore();
        }else drawPixelSprite(ctx, x, y + 24 + bob, renderedHero, stateRef.current.t, facing, isPlayer ? 78 : 68, 'nexus');
        // Keep shop signs and silhouettes legible on a busy street.
        if (district.universe && !isPlayer && Math.hypot(stateRef.current.player.x - x, stateRef.current.player.y - y) > 160) return null;
        const nameplate = drawMosaicNameplate(ctx, x, y, label, { player: isPlayer, cargo: missionCargoRef.current, hint });
        if (!isPlayer) return null;
        return [
          streetKit?{x:x-52,y:y-72,width:104,height:108}:
            getGeneratedSpriteBounds(x, y + 24 + bob, renderedHero, stateRef.current.t, 78, 'nexus')
            || { x: x - 48, y: y - 60, width: 96, height: 124 },
          nameplate,
          { x: x - 18, y: y + 21, width: 36, height: 7 }
        ];
      }
      const bob = reducedMotion?.matches ? 0 : Math.sin(stateRef.current.t * 0.12 + x * 0.01) * 1.6;
      ctx.fillStyle = 'rgba(0,0,0,0.42)';
      ctx.fillRect(x - 13, y + 17, 26, 6);
      ctx.fillStyle = accent || '#ffffff';
      ctx.fillRect(x - 7, y - 21 + bob, 14, 10);
      ctx.fillStyle = color || '#39c5bb';
      ctx.fillRect(x - 9, y - 10 + bob, 18, 24);
      ctx.fillRect(x - 15 * facing, y - 6 + bob, 8, 15);
      ctx.fillStyle = '#151515';
      ctx.fillRect(x - 8, y + 14 + bob, 6, 12);
      ctx.fillRect(x + 2, y + 14 + bob, 6, 12);
      ctx.fillStyle = isPlayer ? '#ffea00' : '#e8ffff';
      ctx.font = '10px "Share Tech Mono"';
      ctx.textAlign = 'center';
      ctx.fillText(label, x, y - 28 + bob);
      ctx.textAlign = 'left';
      return isPlayer ? [{ x: x - 48, y: y - 60, width: 96, height: 124 }] : null;
    };
    const renderFrame = (timestamp = performance.now()) => {
      if (sessionPausedRef.current || cityMenuRef.current || document.hidden) {
        lastFrame = null;
        rafId = window.requestAnimationFrame(loop);
        return;
      }
      const state = stateRef.current;
      const elapsedMs = lastFrame === null ? 0 : Math.max(0, Math.min(50, timestamp - lastFrame));
      lastFrame = timestamp;
      state.t += elapsedMs * 60 / 1000;
      const beforeWalk = { x: state.player.x, y: state.player.y };
      const stride = state.trialRun ? districtTrialStride(state.trialRun, state.player)
        : state.flowRun ? cityFlowSpeed(state.flowRun, state.t) : state.player.speed || 2.35;
      const transit=stepCityShuttle(state,district,cityLine,elapsedMs);
      const ride=state.destination?.ride;
      if(ride && (canvas.dataset.cityShuttle!==ride.code || canvas.dataset.cityStop!==ride.station.code)){
        canvas.dataset.cityShuttle=ride.code;
        canvas.dataset.cityStop=ride.station.code;
        canvas.dataset.cityLeg=String(ride.index+1);
      }else if(!ride && canvas.dataset.cityShuttle){
        delete canvas.dataset.cityShuttle;
        delete canvas.dataset.cityStop;
        delete canvas.dataset.cityLeg;
      }
      if(transit?.arrival || transit?.blocked){
        const title=transit.blocked
          ? (lang==='fr'?'Navette arrêtée · Accès bloqué':'Shuttle stopped · Path blocked')
          : transit.arrival.code+' · '+transit.arrival[lang==='fr'?'fr':'en'];
        state.vistaNotice={until:state.t+(ride?75:165),districtId:currentDistrict,title,id:'shuttle'};
        setDiscoveryMessage(title);
        if(transit.end)setHubLog(title);
        if(transit.arrival)sound.playSfx('confirm');
      }
      // Transport never awards steps, validates a foot mission or collects vistas.
      const moved = transit ? 0 : advanceMosaicPlayer(state, district, elapsedMs, stride);
      if(!transit)recordGuide('move', moved);
      const walkingMission = characterMissionCatalog.find(mission => mission.id === characterMissionsRef.current.activeId);
      const walkingResult = transit?{changed:false}:advanceMosaicCharacterMissionWalk(characterMissionsRef.current, walkingMission,
        { districtId: currentDistrict, from: beforeWalk, to: state.player, distance: moved,
          speed: stride, elapsedMs }, lang);
      const walkingObjective = getMosaicCharacterMissionObjective(
        walkingResult.changed ? walkingResult.progress : characterMissionsRef.current, walkingMission, lang);
      if (walkingResult.changed) {
        commitCharacterMissions(walkingResult.progress);
        // Follow only an approach the player already requested. Manual walking
        // never creates an automatic destination when a marker is reached.
        if (state.pendingInteraction && state.pendingInteraction.id === walkingObjective.targetId) {
          setHubLog(walkingObjective.text);
          state.destination = { x: walkingResult.walk.next.x, y: walkingResult.walk.next.y };
          state.destinationRoute = null;
        }
      }
      const waitingForWalk = walkingObjective?.walk && !walkingObjective.walk.completed
        && state.pendingInteraction?.id === walkingObjective.targetId;
      const cameraTarget = getMosaicCameraPosition(state.player, district, canvas);
      const cameraViewport = cameraViewportRef.current;
      // A fresh or resized canvas must show the saved player on its first frame.
      // Keep this ref across effect restarts so ordinary quest updates retain the smooth follow.
      if (!cameraViewport || cameraViewport.canvas !== canvas || cameraViewport.width !== canvas.width
        || cameraViewport.height !== canvas.height || cameraViewport.districtId !== currentDistrict
        || cameraViewport.worldW !== district.worldW || cameraViewport.worldH !== district.worldH) {
        Object.assign(state.camera, cameraTarget);
        cameraViewportRef.current = { canvas, width: canvas.width, height: canvas.height,
          districtId: currentDistrict, worldW: district.worldW, worldH: district.worldH };
      } else {
        const cameraBlend = 1 - Math.pow(0.88, elapsedMs * 60 / 1000);
        state.camera.x += (cameraTarget.x - state.camera.x) * cameraBlend;
        state.camera.y += (cameraTarget.y - state.camera.y) * cameraBlend;
      }

      let activeZone = district;
      const step = { districtId: currentDistrict, from: beforeWalk, to: state.player, distance: moved,
        obstacles: sceneObstacles, flowRun: state.flowRun, tick: state.t };
      const discovery = discoverCityView(characterMissionsRef.current, atlas, step);
      const walk = !discovery && discoverPromenade(characterMissionsRef.current, cityLayout, step);
      if (walk) {
        commitCharacterMissions(walk.progress);
        const title = lang === 'fr' ? walk.spot.fr : walk.spot.en;
        const count = cityLayout.promenades.filter(p => p.seen).length + 1;
        const label = lang === 'fr' ? 'Promenade' : 'District walk';
        state.vistaNotice = { until: state.t + 190, districtId: currentDistrict, title, id: walk.spot.id };
        setDiscoveryMessage(label + ' · ' + title + ' · ' + count + '/' + cityLayout.promenades.length);
        sound.playSfx('confirm');
      }
      if (discovery) {
        commitCharacterMissions(discovery.progress);
        const mapped = atlas.count + 1 === atlas.views.length;
        state.vistaNotice = { until: state.t + 165, districtId: currentDistrict, title: discovery.view.title, id: discovery.view.id };
        const notice = mapped ? (lang === 'fr' ? 'Quartier relevé à 100 %' : 'District fully mapped')
          : (lang === 'fr' ? 'Panorama découvert' : 'Lookout discovered');
        setDiscoveryMessage(`${notice} · ${discovery.view.title} · ${atlas.count + 1}/${atlas.views.length}`);
        sound.playSfx('confirm');
      }
      if (state.trialRun) {
        const result = stepDistrictTrial(state.trialRun, characterMissionsRef.current, {...step, elapsedMs});
        if (result) applyDistrictTrial(result);
      }
      if (state.flowRun) {
        const crossing = advanceCityFlow(state.flowRun, cityLayout.flow, characterMissionsRef.current,
          { districtId: currentDistrict, tick: state.t, elapsedMs, from: beforeWalk, to: state.player });
        if (crossing) {
          state.flowRun = crossing.run;
          if (crossing.event === 'ready' && !state.pendingInteraction) {
            state.destination = null;
            state.destinationRoute = null;
          }
          if (crossing.event) {
            setHubLog(cityFlowMessage(crossing, lang));
            sound.playSfx('confirm');
          }
          if (crossing.record) commitCharacterMissions(crossing.progress);
        }
      }
      if (state.relayRun) {
        const run = advanceMosaicRelay(state.relayRun, district, cityLayout.gate, state.player, moved);
        if (run?.passed && !state.relayRun.passed) {
          setHubLog(lang === 'fr' ? `Porte franchie ! Active le relais ${run.end}.` : `Gate cleared! Activate relay ${run.end}.`);
          sound.playSfx('confirm');
        }
        state.relayRun = run;
      }
      zones.forEach(zone => {
        if (state.player.x >= zone.x && state.player.x <= zone.x + zone.w && state.player.y >= zone.y && state.player.y <= zone.y + zone.h) {
          activeZone = zone;
        }
      });
      if (activeZone.id !== currentZoneRef.current) {
        currentZoneRef.current = activeZone.id;
        setCurrentZone(activeZone.id);
      }
      const nearestZone = resolveMosaicInteraction(state.player, { zones })?.target || null;
      if ((nearestZone?.id || null) !== (nearZoneRef.current?.id || null)) setNearZoneId(nearestZone?.id || null);
      nearZoneRef.current = nearestZone;

      state.climate=cityClock(state,district);
      state.npcs.forEach(npc => {
        const previousNpcX = npc.x;
        const previousNpcY = npc.y;
        if (state.climate) {
          const point=residentStep(npc,state,cityLayout,district,zones,sceneObstacles,elapsedMs);
          npc.x=point.x;
          npc.y=point.y;
        } else if (npc.routine === 'walk') {
          npc.x = npc.baseX + Math.sin(state.t * 0.014 + npc.phase) * 46;
          npc.y = npc.baseY + Math.cos(state.t * 0.011 + npc.phase) * 22;
        } else {
          npc.x = npc.baseX;
          npc.y = npc.baseY;
        }
        Object.assign(npc, clampMosaicPosition(npc, district));
        if (isMosaicPositionBlocked(npc, sceneObstacles)
          || !isMosaicSegmentClear({ x: previousNpcX, y: previousNpcY }, npc, sceneObstacles)
          || Math.hypot(npc.x - state.player.x, npc.y - state.player.y) < 28
          || state.npcs.some(other => other !== npc && Math.hypot(npc.x - other.x, npc.y - other.y) < 62)) {
          npc.x = previousNpcX;
          npc.y = previousNpcY;
        }
        const horizontalTravel = npc.x - previousNpcX;
        if (Math.abs(horizontalTravel) > 0.01) npc.facing = horizontalTravel > 0 ? 1 : -1;
        npc.sceneState = Math.hypot(horizontalTravel, npc.y - previousNpcY) > 0.01 ? 'run' : 'idle';
      });

      const nearest = state.npcs
        .map(npc => ({ npc, dist: Math.hypot(npc.x - state.player.x, npc.y - state.player.y) }))
        .filter(entry => entry.dist < 58)
        .sort((a, b) => a.dist - b.dist)[0]?.npc || null;
      const nearestId = nearest?.hero?.id || null;
      nearHeroRef.current = nearest?.hero || null;
      if (nearestId !== nearHeroIdRef.current) {
        nearHeroIdRef.current = nearestId;
        setNearHeroId(nearestId);
      }
      const nearestPortal = (district.portals || [])
        .map(portal => ({ portal, dist: Math.hypot(portal.x - state.player.x, portal.y - state.player.y) }))
        .filter(entry => entry.dist < 72)
        .sort((a, b) => a.dist - b.dist)[0]?.portal || null;
      nearPortalRef.current = nearestPortal;
      const interactionScene = { portals: district.portals, npcs: state.npcs, zones };
      const interaction = ride ? null : resolveMosaicInteraction(state.player, interactionScene);
      const action = ride ? (lang==='fr'?'Descendre de la navette':'Leave shuttle') : state.trialRun && trialPoint(state.trialRun).interact &&
        trialInReach(state.trialRun, state.player, state.obstacles)
        ? state.trialRun.trial.id==='street' ? pulseLabel(state.trialRun,lang) : trialText(trialPoint(state.trialRun), lang) : '';
      const interactionKey = action || (interaction ? `${interaction.type}:${interaction.id}` : '');
      if (interactionKey !== nearbyInteractionRef.current?.key) {
        nearbyInteractionRef.current = interactionKey ? { ...interaction, key: interactionKey } : null;
        setNearbyLabel(action || interaction?.target?.label || interaction?.target?.hero?.name || '');
      }
      if (!walkingResult.changed && !waitingForWalk
        && state.pendingInteraction && resolveMosaicInteraction(state.player, interactionScene, state.pendingInteraction)) {
        interactWithNearby(state.pendingInteraction);
      }

      ctx.fillStyle = '#061120';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.translate(-state.camera.x, -state.camera.y);
      const sceneTime = state.t / 60;
      const still = Boolean(reducedMotion?.matches)||document.documentElement?.dataset?.gameMotion==='reduced';
      if(streetKit)footsteps=cityWalkPose(footsteps,beforeWalk,state.player,moved,still);
      drawMosaicCityTerrain(ctx, district, cityLayout, sceneTime, { reducedMotion: still, backdrop: cityBackdropRef.current });
      const light=streetLight(ctx,district,cityLayout,state.climate,{
        view:{x:state.camera.x,y:state.camera.y,w:canvas.width,h:canvas.height},
        time:sceneTime,still,calibrated,budget:3
      });
      if (district.universe) {
        const place = district.place || getUniverseHubPlace(district.universe, lang);
        const mood = place.mood || LORE_DB[district.universe]?.desc?.[lang] || district.role;
        drawMosaicUniverseScenery(ctx, district, place, districtProgress, still ? 0 : sceneTime, mood,
          { layout: cityLayout, player: state.player, reducedMotion: still, climate:state.climate });
        drawCitySky(ctx,state.climate,state.camera,cityLayout,sceneTime,still,document.documentElement?.dataset?.gameWeather!=='0');
      }
      lightStage(ctx,district.worldW,district.worldH,district.color,sceneTime,still,district);
      paintCityStops(ctx,cityLine,ride,still?0:sceneTime);
      const bearing = getCityBearing(state, { district, zones, layout: cityLayout, atlas, lantern,
        letter: mirelleJourney?.stop, objective: walkingObjective, onward, lang });
      if(ride && bearing?.kind==='route'){
        const prefix=ride.stops.length>1 ? (ride.index+1)+'/6 · ' : '';
        bearing.goal.title=prefix+ride.station[lang==='fr'?'fr':'en'];
      }
      const notice = state.vistaNotice?.districtId === currentDistrict && state.vistaNotice.until > state.t
        ? state.vistaNotice.title : null;
      compassRef.current?.update(bearing, state.flowRun || state.trialRun ? null : notice);
      drawCityBearings(ctx, state, atlas, bearing, still ? 0 : sceneTime);
      const lookout=scoutCompanion && !state.trialRun && !state.destination ? companionBearing(state.player,atlas) : null;
      drawCityFlow(ctx, state, cityLayout.flow, still ? 0 : sceneTime);
      if (state.trialRun) drawDistrictTrial(ctx, state.trialRun, still ? 0 : sceneTime);
      drawLanternTrail(ctx, lanternDisplays, zones, lantern, still ? 0 : sceneTime, interaction, lang);
      drawMosaicCitySignage(ctx, district, serviceZones, sceneTime, {
        interaction, player: state.player, missionObjects: missionWorldObjectsRef.current, reducedMotion: still
      });

      lightDistrict(ctx,state.player,district.spawn,windowsRef.current,still ? 0 : sceneTime);
      let playerProtectedRects = [];
      [...scenery, ...cityLayout.landmarks, ...serviceZones.filter(zone => zone.action && !['talk', 'relay'].includes(zone.action)
        && !(zone.action === 'character-mission' && missionWorldObjectsRef.current.some(object => object.targetId === zone.id))).map(zone => ({ type: 'terminal', zone })),
        ...missionWorldObjectsRef.current.map(object => ({ ...object, type: 'mission-object' })), ...state.npcs, { ...state.player, hero: playerAvatar, isPlayer: true }]
        .sort((a, b) => getMosaicDrawDepth(a) - getMosaicDrawDepth(b))
        .forEach(npc => {
          if (npc.type === 'landmark') {
            drawMosaicCityLandmark(ctx, district, npc, state.t / 60, { reducedMotion: still,
              player: state.player, calibrated: calibrated?.has(npc.id) });
            shadeFacade(ctx,light,npc,state.player);
            return;
          }
          if (npc.type === 'building') {
            drawMosaicCityBuilding(ctx, npc, districtProgress, state.player);
            return;
          }
          if (npc.type === 'terminal') {
            const zone = npc.zone;
            const anchor = getMosaicZoneAnchor(zone);
            if (district.place?.biome && zone.action === 'codex') {
              drawStreetCodex(ctx, district, anchor, codexCover.current, state.player);
            } else if (district.place?.biome && ['mission', 'anchor', 'exhibit'].includes(zone.action)) {
              drawStreetService(ctx, district, zone, anchor, { player: state.player, time: sceneTime, reducedMotion: still });
            } else {
              drawMosaicService(ctx, zone, anchor);
            }
            return;
          }
          if (npc.type === 'mission-object') {
            drawMosaicMissionObjectProp(ctx, npc, state.t, Math.hypot(npc.x - state.player.x, npc.y - state.player.y) <= 110, Boolean(reducedMotion?.matches));
            return;
          }
          if (npc.isPlayer) {
            if(ride) {
              playerProtectedRects=paintCityCar(ctx,cityLine,ride,npc,still);
              return;
            }
            playerProtectedRects = drawPixelPerson(npc.x, npc.y, '#39c5bb', '#ffea00', npc.facing, playerName.slice(0, 10), true, { ...playerAvatar, state: npc.state }) || [];
            drawMosaicMissionCargo(ctx, missionCargoRef.current, npc, state.t, Boolean(reducedMotion?.matches));
            if(scoutCompanion)drawScoutCompanion(ctx,scoutCompanion,npc,lookout,lantern,still?0:state.t);
            drawLanternCompanion(ctx, npc, lantern, still ? 0 : sceneTime);
            return;
          }
          const hero = npc.hero;
          const canTalk = nearest?.hero?.id === hero.id;
          let hint = '';
          if (canTalk) hint = lang === 'fr' ? 'E · Parler' : 'E · Talk';
          else if (npc.reaction) hint = lang === 'fr' ? 'Arc scellé ?' : 'Arc sealed?';
          else if (npc.routine === 'talk') hint = lang === 'fr' ? 'Discussion' : 'Talking';
          drawPixelPerson(npc.x, npc.y, hero.primaryColor, hero.secondaryColor, npc.facing,
            String(hero.name || '?').slice(0, district.universe ? 21 : 8), false, { ...hero, state: npc.sceneState }, hint);
          if (canTalk) {
            ctx.strokeStyle = '#ffea00';
            ctx.lineWidth = 2;
            ctx.strokeRect(npc.x - 18, npc.y - 32, 36, 62);
          }
        });

      if (missionCargoRef.current) {
        ctx.save();
        ctx.font = '10px "Share Tech Mono"';
        const cargoLabelWidth = ctx.measureText(missionCargoRef.current.label).width + 14;
        ctx.restore();
        playerProtectedRects.push(
          { x: state.player.x + 11, y: state.player.y - 38, width: 31, height: 38 },
          { x: state.player.x - cargoLabelWidth / 2, y: state.player.y - 78, width: cargoLabelWidth, height: 17 }
        );
      }
      const labelViewport = { x: state.camera.x, y: state.camera.y, width: canvas.width, height: canvas.height };
      const labelledObject = selectMosaicMissionObjectLabel(missionWorldObjectsRef.current, state.player, { viewport: labelViewport });
      const hudOcclusion = sceneHudRef.current?.occlusionRect;
      if (hudOcclusion) playerProtectedRects.push({ ...hudOcclusion,
        x: state.camera.x + hudOcclusion.x, y: state.camera.y + hudOcclusion.y });
      drawMosaicMissionObjectLabel(ctx, labelledObject, { viewport: labelViewport, protectedRects: playerProtectedRects });
      if(!ride)drawRelayPrompt(ctx, state, cityLayout, interaction, lang, sceneHudRef.current?.cityMinimap);

      ctx.restore();

      const minimap = sceneHudRef.current?.cityMinimap;
      const miniW = minimap?.width ?? 154;
      const miniH = minimap?.height ?? 92;
      const miniX = minimap?.x ?? canvas.width - miniW - 14;
      const miniY = minimap?.y ?? canvas.height - miniH - 14;
      const sx = miniW / district.worldW;
      const sy = miniH / district.worldH;
      drawCityMiniStreets(ctx, cityLayout, atlas, serviceZones, { x: miniX, y: miniY, w: miniW, h: miniH, sx, sy, district });
      ctx.strokeStyle = 'rgba(255,255,255,0.35)';
      ctx.strokeRect(miniX + state.camera.x * sx, miniY + state.camera.y * sy, Math.min(canvas.width, district.worldW - state.camera.x) * sx, Math.min(canvas.height, district.worldH - state.camera.y) * sy);
      (district.portals || []).forEach(portal => {
        ctx.fillStyle = portal.color;
        ctx.beginPath();
        ctx.arc(miniX + portal.x * sx, miniY + portal.y * sy, 3, 0, Math.PI * 2);
        ctx.fill();
      });
      drawMosaicJourney(ctx, state, miniX, miniY, sx, sy, bearing?.trail);
      drawRelayMap(ctx, state, cityLayout, miniX, miniY, sx, sy, miniW, lang);
      drawLanternMap(ctx, lantern, district, state, miniX, miniY, sx, sy);
      if(lookout){
        ctx.save();ctx.translate(miniX+lookout.x*sx,miniY+lookout.y*sy);ctx.rotate(Math.PI/4);
        ctx.strokeStyle='#ffde88';ctx.lineWidth=2;ctx.strokeRect(-5,-5,10,10);ctx.restore();
      }
      drawFlowMap(ctx, state, cityLayout.flow, miniX, miniY, sx, sy);
      if(ride)paintShuttlePath(ctx,state,miniX,miniY,sx,sy);
      if (state.trialRun) drawTrialMini(ctx,state.trialRun,miniX,miniY,sx,sy);
      ctx.fillStyle = '#ffea00';
      ctx.strokeStyle = '#061422';
      ctx.beginPath();
      ctx.arc(miniX + state.player.x * sx, miniY + state.player.y * sy, 3, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      rafId = window.requestAnimationFrame(loop);
    };
    const loop = timestamp => {
      try { renderFrame(timestamp); } catch (error) {
        cityMenuRef.current = true;
        sceneInputsRef.current.clear();
        stateRef.current.keys = {};
        stateRef.current.destination = null;
        stateRef.current.pendingInteraction = null;
        setRuntimeError(error instanceof Error ? error.message : String(error));
      }
    };
    loop();
    const onClockVisibilityChange = () => { lastFrame = null; };
    document.addEventListener('visibilitychange', onClockVisibilityChange);
    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onClockVisibilityChange);
    };
  }, [streetKit, cityLine, scoutCompanion, applyDistrictTrial, calibrated, characterMissionCatalog, commitCharacterMissions, completedStages.length, currentDistrict, district, districtProgress, districtStateLabel, interactWithNearby, lang, ownedHeroes.length, playerAvatar, playerName, recordGuide, renderAttempt, sceneHudRef, sceneObstacles, scenery, unlockedUniverses.length, zones, cityLayout, lantern, lanternDisplays, serviceZones, atlas, mirelleJourney, onward]);

  const moveToPointer = event => {
    if (sessionPausedRef.current || cityMenuRef.current || (event.pointerType === 'mouse' && event.button !== 0)) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    event.preventDefault();
    canvas.focus({ preventScroll: true });
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const localX = (event.clientX - rect.left) * scaleX;
    const localY = (event.clientY - rect.top) * scaleY;
    const map = sceneHudRef.current?.cityMinimap ?? { x: canvas.width - 168, y: canvas.height - 106, width: 154, height: 92 };
    if (localX >= map.x && localX <= map.x + map.width && localY >= map.y - 18 && localY <= map.y + map.height) {
      // Opening on touch-down lets the synthesized click hit a destination
      // under the finger in the newly mounted drawer. Consume it here first.
      if (event.type === 'click') {
        setTerminalSection('district');
        setCityMenuOpen(true);
      }
      return;
    }
    if (event.type === 'click') return;
    const x = localX + stateRef.current.camera.x;
    const y = localY + stateRef.current.camera.y;
    const scene = { portals: district.portals, npcs: stateRef.current.npcs, zones };
    const clicked = getMosaicInteractionTargets(scene)
      .map(target => ({ ...target, distance: Math.hypot(target.x - x, target.y - y) }))
      .filter(target => target.distance <= (target.type === 'portal' ? 46 : 34))
      .sort((a, b) => a.distance - b.distance)[0];
    sceneInputsRef.current.clear();
    stateRef.current.keys = {};
    if (clicked) {
      const preferred = { type: clicked.type, id: clicked.id };
      const walkingMission = characterMissionCatalog.find(mission => mission.id === characterMissionsRef.current.activeId);
      const walkingObjective = getMosaicCharacterMissionObjective(characterMissionsRef.current, walkingMission, lang);
      if (clicked.type === 'zone' && walkingObjective?.status === 'active'
        && walkingObjective.walk && !walkingObjective.walk.completed && clicked.id === walkingObjective.targetId) {
        // Even inside interaction range, a route marker asks for a real step.
        // Restoring beside it must not leave its click trapped in walk_pending.
        const approach = getMosaicMissionWalkApproach(stateRef.current, walkingObjective.walk.next, district);
        stateRef.current.destination = approach;
        stateRef.current.destinationRoute = null;
        stateRef.current.pendingInteraction = approach ? preferred : null;
        if (!approach) setHubLog(lang === 'fr'
          ? 'Le passage vers ce repère est bloqué. Rejoins un côté dégagé.'
          : 'The way to this marker is blocked. Approach an open side.');
        return;
      }
      if (resolveMosaicInteraction(stateRef.current.player, scene, preferred)) interactWithNearby(preferred);
      else {
        stateRef.current.pendingInteraction = preferred;
        stateRef.current.destination = clampMosaicPosition(clicked, district);
      }
      return;
    }
    stateRef.current.pendingInteraction = null;
    stateRef.current.destination = clampMosaicPosition({ x, y }, district);
    sound.playSfx('click');
  };

  const setVirtualKey = useCallback((source, key, active) => {
    const input = sceneInputsRef.current;
    if (active && (sessionPausedRef.current || cityMenuRef.current)) return;
    if (active) input.hold(source, key); else input.release(source);
    stateRef.current.keys = input.snapshot();
    if (active) { stateRef.current.destination = null; stateRef.current.pendingInteraction = null; }
  }, []);

  const clearCityDestination = useCallback(() => {
    setReconnaissanceTarget(null);
    stateRef.current.vistaNotice = null;
    sceneInputsRef.current.clear();
    stateRef.current.keys = {};
    stateRef.current.destination = null;
    stateRef.current.pendingInteraction = null;
  }, []);
  const selectCityFlow = reverse => {
    const state = stateRef.current;
    if (sessionPausedRef.current || state.relayRun || state.trialRun) return;
    clearCityDestination();
    setResidentTarget(null);
    setJourneyRequest(null);
    state.destinationRoute = null;
    state.flowRun = reverse == null ? null : startCityFlow(district, reverse);
    if (state.flowRun) {
      const first = cityFlowPoint(cityLayout.flow, state.flowRun);
      if (Math.hypot(state.player.x - first.x, state.player.y - first.y) <= 34) state.flowRun.next = 1;
      else state.destination = { ...first };
      setGuideAutoDeferred(true);
      setHubLog(cityFlowMessage({ event: state.flowRun.next ? 'ready' : 'start' }, lang));
    } else setHubLog(lang === 'fr' ? 'Traversée arrêtée.' : 'Crossing stopped.');
    setCityMenuOpen(false);
  };
  const selectDistrictTrial = (action, id) => {
    const state = stateRef.current;
    if (!cityMenuOpen || sessionPausedRef.current || state.relayRun || state.flowRun || currentDistrictRef.current !== district.id) return;
    const stops=scenicStops(district,cityLayout,sceneObstacles,lang);
    if(state.trialRun && action!=='stop')return;
    if(action==='wait'){
      if(!document.hidden && waitForShift(state,district)){
        clearCityDestination();
        setCityMenuOpen(false);
      }
      return;
    }
    const trial=action==='watch' ? weatherPatrol(district,stops,cityClock(state,district))
      : action==='street' ? streetTrial(district,stops,id.variant,id.assisted) : districtTrial(district,cityLayout,stops);
    if (!trial) return;
    const progress = characterMissionsRef.current;
    const destination = action === 'arch' && openArch(trial,state,district.id,progress,id);
    if (action === 'arch' && !destination) return false;
    const revisit=action==='arcade' || action==='lane'?visitArcade(trial,district,cityLayout,sceneObstacles,id,action==='lane'):
      action==='worksite'?visitWorksite(trial,district,cityLayout,sceneObstacles,id):
      action==='depths'?visitDepths(trial,district.id,progress,cityLayout):
      action==='counter'?visitCounter(trial,district.id,progress):
      action==='room' && revisitInterior(trial,district.id,progress);
    if(['room','counter','depths','worksite','arcade','lane'].includes(action) && !revisit)return false;
    clearCityDestination();
    setResidentTarget(null);
    setJourneyRequest(null);
    state.destinationRoute = null;
    if (destination) {
      Object.assign(state.player, {x:destination.x, y:destination.y});
      cameraViewportRef.current = null;
      sound.playSfx('confirm');
      setHubLog(trialText(destination,lang));
    } else if (action === 'start' || action==='street' || action==='watch' || revisit) {
      state.trialRun = revisit || startDistrictTrial(trial,district.id,progress);
      state.destination = trialPoint(state.trialRun);
      setGuideAutoDeferred(true);
      setHubLog(trialText(state.trialRun.trial.title,lang));
    } else {
      state.trialRun = null;
      setHubLog(lang === 'fr' ? 'Épreuve arrêtée.' : 'Challenge stopped.');
    }
    setCityMenuOpen(false);
  };
  const handleCounterCommand = command => {
    const state=stateRef.current;
    if(document.hidden || sessionPausedRef.current || !workshopRun || state.trialRun!==workshopRun)return false;
    const updated=commandCounter(workshopRun,characterMissionsRef.current,currentDistrictRef.current,
      state.player,state.obstacles,command);
    if(!updated)return false;
    commitCharacterMissions(updated);
    if(workshopRun.arcade && command.type==='crossArcade'){
      const {x,y}=workshopRun.exit;
      Object.assign(state.player,{x,y});
      state.trialRun=null;
      state.destination=null;
      state.destinationRoute=null;
      cameraViewportRef.current=null;
      setHubLog(lang==='fr'?'Arcades traversées · Fanion obtenu':'Arcades crossed · Pennant earned');
      setWorkshopRun(null);
    }
    return true;
  };
  const confirmWorkshop = solution => {
    const state = stateRef.current;
    if (sessionPausedRef.current || !workshopRun || state.trialRun !== workshopRun) return;
    const result = interactDistrictTrial(workshopRun, characterMissionsRef.current, currentDistrictRef.current,
      state.player, state.obstacles, solution);
    if (!result) return;
    setWorkshopRun(null);
    applyDistrictTrial(result);
  };
  const photographScenery = subjectId => {
    if (sessionPausedRef.current || !cityMenuOpen || currentDistrictRef.current !== district.id) return;
    const stops = scenicStops(district, cityLayout, sceneObstacles, lang);
    const next = takeDistrictPhoto(characterMissionsRef.current, district.id, stops,
      stateRef.current.player, sceneObstacles, subjectId);
    if (!next) return;
    commitCharacterMissions(next);
    sound.playSfx('confirm');
  };
  const recordWatch = (plan,before,moves) => {
    const current=characterMissionsRef.current;
    const updated=storeWatch(current,plan.world,before,moves);
    if(updated!==current)commitCharacterMissions(updated);
  };
  const rideFromDistrictMap = code => {
    if(sessionPausedRef.current || !cityLine?.open)return;
    clearCityDestination();
    setResidentTarget(null);
    setJourneyRequest(null);
    const fr=lang==='fr';
    if(boardCityShuttle(stateRef.current,district,cityLine,code)){
      setCityMenuOpen(false);
      setHubLog(cityLine.story.name[fr?0:1]+(fr?' · E ou marche pour descendre.':' · Press E or walk to get off.'));
    }else setHubLog(fr?'Départ impossible. Vérifie le passage.':'Unable to set off. Check the route.');
  };
  const walkFromDistrictMap = point => {
    if (sessionPausedRef.current) return;
    clearCityDestination();
    setResidentTarget(null);
    stateRef.current.destinationRoute = null;
    if (point.type === 'vista') {
      setJourneyRequest({ from: currentDistrict, to: currentDistrict, vistaId: point.id });
      setCityMenuOpen(false);
      return;
    }
    setJourneyRequest(null);
    stateRef.current.destination = clampMosaicPosition(point, district);
    setCityMenuOpen(false);
    const trial = stateRef.current.trialRun;
    if (trial && point === trialPoint(trial)) {
      setHubLog(point.hold ? (lang === 'fr' ? 'Reste immobile dans le cercle.' : 'Stand still inside the ring.')
        : point.interact ? (lang === 'fr' ? 'Sur place, utilise E ou Interagir.' : 'Use E or Interact on arrival.')
          : trialText(point,lang));
    } else setHubLog(lang === 'fr' ? 'Trajet en cours. À proximité, utilise E ou Interagir.' : 'On the way. Use E or Interact when close.');
  };
  const travelToDistrict = useCallback((id, vistaId, journalEntry) => {
    if (sessionPausedRef.current || id === currentDistrict || !Object.hasOwn(districts, id)) return;
    const target = districts[id];
    if (target.universe) {
      const page = getMosaicJourneyPage(unlockedUniverses, target.universe);
      if (page === null) return;
      setDestinationQuery('');
      setDestinationPage(page);
    }
    clearCityDestination();
    setResidentTarget(null);
    setJourneyRequest({ from: currentDistrict, to: id, vistaId, journalEntry });
    setCityMenuOpen(false);
  }, [clearCityDestination, currentDistrict, districts, unlockedUniverses]);
  // The Journal requests one walk after the saved position has been restored.
  // Recheck the live district and the target after a possible cloud merge.
  const pendingWalk = useRef(initialObjective);
  useEffect(() => {
    const request = pendingWalk.current;
    if (!request || currentDistrictRef.current !== currentDistrict || sessionPaused) return;
    pendingWalk.current = null;
    const target = districts[request.districtId];
    if (!target) return;
    const progress = characterMissionsRef.current;
    const pin = ['vista', 'relay', 'trial'].includes(request.kind);
    if (pin) {
      const live = getCityAtlas(target, progress, lang);
      if (request.kind === 'vista' && !live.views.some(view => view.id === request.id && !view.seen)) return;
      if (request.kind === 'relay' && (!['relay-A', 'relay-B'].includes(request.id) || live.relay[request.id.slice(-1)])) return;
      if (request.kind === 'trial' && (request.id !== 'relay-A' || !live.relay.opened || live.relay.bestMs)) return;
    } else {
      const missions = getDistrictStories(target, { residents: ownedHeroes, unlockedHeroIds: unlockedHeroes,
        items: EQUIP_ITEMS_DB, disabled: disabledGearIds, lang });
      if (!canOpenCityEntry(request, { district: target, missions, progress, lantern: lanternLead, lang })) return;
    }
    // A chosen route needs the same clear view as a resumed adventure.
    // The welcome is still unread and remains available from the terminal.
    setGuideAutoDeferred(true);
    setWelcomeOpen(false);
    const vistaId = pin ? request.id : undefined;
    const journalEntry = pin ? undefined : request;
    if (currentDistrict !== target.id) travelToDistrict(target.id, vistaId, journalEntry);
    else setJourneyRequest({ from: currentDistrict, to: currentDistrict, vistaId, journalEntry });
  }, [districts, currentDistrict, lang, sessionPaused, travelToDistrict, ownedHeroes, unlockedHeroes, disabledGearIds, lanternLead]);
  const startLetter = first => {
    if (sessionPausedRef.current || currentDistrict !== 'atrium' || !residentGuide) return;
    const next = startMirelleJourney(characterMissionsRef.current, first);
    if (next === characterMissionsRef.current) return;
    commitCharacterMissions(next);
    setHubLog(getMirelleJourney(next, lang).text);
  };
  const visitCityStop = stop => {
    if (sessionPausedRef.current || currentDistrict !== stop.districtId) return;
    const target = getMosaicInteractionTargets({ zones, npcs: stateRef.current.npcs })
      .find(entry => entry.type === stop.type && entry.id === stop.id);
    if (!target) return;
    clearCityDestination();
    stateRef.current.destinationRoute = null;
    stateRef.current.destination = clampMosaicPosition(target, district);
    stateRef.current.pendingInteraction = { type: stop.type, id: stop.id };
    setCityMenuOpen(false);
  };
  const approachDistrictPortal = universe => {
    if (sessionPausedRef.current || currentDistrict !== 'threads') return;
    const portal = district.portals.find(candidate => candidate.universe === universe);
    if (!portal) return;
    clearCityDestination();
    stateRef.current.destination = clampMosaicPosition(portal, district);
    stateRef.current.pendingInteraction = { type: 'portal', id: portal.id };
    setCityMenuOpen(false);
    setHubLog(lang === 'fr' ? `Approche du portail ${universe}. L entree se fait a proximite.` : `Approaching the ${universe} portal. Entry requires reaching it.`);
  };
  const approachResident = entry => {
    if (sessionPausedRef.current || !residentCatalog.some(hero => hero.id === entry.hero.id)) return;
    clearCityDestination();
    nearHeroRef.current = null; nearHeroIdRef.current = null; setNearHeroId(null);
    nearbyInteractionRef.current = null; setNearbyLabel('');
    setInvited(district.universe && entry.hero.universe !== district.universe
      ? { district: currentDistrict, id: entry.hero.id } : null);
    setResidentGroups(previous => ({ ...previous, [currentDistrict]: entry.group }));
    setResidentTarget({ id: entry.hero.id, district: currentDistrict });
    setCityMenuOpen(false);
    setHubLog(lang === 'fr' ? `En route vers ${entry.hero.name}. Tu pourras lui parler une fois à portée.` : `On your way to ${entry.hero.name}. You can talk once you reach them.`);
  };
  const selectLantern = hero => {
    if (sessionPausedRef.current || !ownedHeroes.includes(hero)) return;
    const next = trackLantern(characterMissionsRef.current, hero, districts[getUniverseHubId(hero.universe)]);
    if (next === characterMissionsRef.current) return;
    setJournalLanternId(null);
    setWelcomeOpen(false);
    setGuideAutoDeferred(true);
    setLastLantern(null);
    commitCharacterMissions(next);
  };
  const guideLantern = () => {
    if (!lantern || sessionPausedRef.current) return;
    if (lantern.destination !== currentDistrict) {
      travelToDistrict(lantern.destination);
    } else if (lantern.stage === 'meet') {
      const index = residentCatalog.findIndex(hero => hero.id === lantern.hero.id);
      if (index >= 0) approachResident({ hero: lantern.hero, group: Math.floor(index / MOSAIC_RESIDENT_GROUP_SIZE) });
    } else if (lantern.marker) {
      const preferred = { id: lantern.targetId, type: 'zone', districtId: lantern.destination };
      if (resolveMosaicInteraction(stateRef.current.player, { zones }, preferred)) interactWithNearby(preferred);
      else visitCityStop(preferred);
    }
  };
  const chooseLantern = route => {
    if (!lantern || sessionPausedRef.current) return;
    const next = chooseLanternRoute(characterMissionsRef.current, lantern, route);
    if (next !== characterMissionsRef.current) commitCharacterMissions(next);
  };
  const workLantern = action => {
    if (!lantern || sessionPausedRef.current || !cityMenuRef.current || !benchId || terminalSection !== 'journal') return;
    const hit = resolveMosaicInteraction(stateRef.current.player, { zones }, { type: 'zone', id: benchId });
    const next = operateLantern(characterMissionsRef.current, lantern, district, hit, action);
    if (next === characterMissionsRef.current) return;
    if (action === 'install') {
      setLastLantern(lantern.hero.name);
      setBenchId(null);
      setHubLog(lang === 'fr' ? `Lanterne de ${lantern.hero.name} installée · ${district.label}.`
        : `${lantern.hero.name}’s lantern installed · ${district.label}.`);
    }
    commitCharacterMissions(next);
    sound.playSfx(action === 'install' ? 'special' : 'click');
  };
  const setLanternAside = () => {
    if (sessionPausedRef.current) return;
    setBenchId(null);
    commitCharacterMissions(pauseLantern(characterMissionsRef.current));
  };
  const visitLanternDisplay = item => {
    if (currentDistrict !== item.destination) travelToDistrict(item.destination);
    else {
      const display = lanternDisplays.find(entry => entry.route === item.record.route);
      if (display) {
        walkFromDistrictMap({ x: display.x, y: display.y + 152 });
        setHubLog(lang === 'fr' ? `Lanterne de ${item.hero.name} · ${item.home.label}` : `${item.hero.name}’s lantern · ${item.home.label}`);
      }
    }
  };
  const acceptReconnaissance = () => {
    if (sessionPausedRef.current || !reconnaissanceDossier) return;
    const result = startMosaicReconnaissance(reconnaissanceRef.current, reconnaissanceDossier, lang);
    if (result.changed) commitReconnaissance(result.progress);
    if (result.feedback) setHubLog(result.feedback);
  };
  const approachReconnaissanceObjective = () => {
    if (sessionPausedRef.current || !reconnaissanceDossier) return;
    const objective = getMosaicReconnaissanceObjective(reconnaissanceRef.current, reconnaissanceDossier, lang);
    const targetId = objective?.targetIds?.[0];
    if (!targetId) return;
    if (objective.targetType === 'npc') {
      const entry = getMosaicResidentView(residentCatalog, { query: targetId, guideId: residentGuide?.id }).items.find(item => item.hero.id === targetId);
      if (entry) approachResident(entry);
      return;
    }
    clearCityDestination();
    const exhibitIndex = exhibits.findIndex(entry => `${currentDistrict}::exhibit::${entry.id}` === targetId);
    if (exhibitIndex >= 0) { setExhibitQuery(''); setExhibitPage(Math.floor(exhibitIndex / 3)); }
    setReconnaissanceTarget({ districtId: currentDistrict, id: targetId });
    setCityMenuOpen(false);
    setHubLog(objective.text);
  };
  const acceptCharacterMission = missionId => {
    if (sessionPausedRef.current) return;
    const mission = characterMissionCatalog.find(item => item.id === missionId);
    const result = startMosaicCharacterMission(characterMissionsRef.current, mission, lang);
    if (result.changed) commitCharacterMissions(result.progress);
    setHubLog(result.feedback);
    return result;
  };
  const acceptResidentRequest = missionId => {
    if (sessionPausedRef.current || missionConversation?.phase !== 'offer' || missionConversation.missionId !== missionId) return null;
    const mission = characterMissionCatalog.find(item => item.id === missionId);
    const interaction = resolveMosaicInteraction(stateRef.current.player, { npcs: stateRef.current.npcs, zones },
      { type: 'npc', id: conversationHeroId });
    const result = acceptMosaicCharacterMissionRequest(characterMissionsRef.current, mission, interaction, lang);
    if (result.changed) {
      commitCharacterMissions(result.progress);
      const greeting = mission.steps.find(step => step.type === 'npc' && step.targetId === conversationHeroId);
      setMissionConversation(current => ({ ...current, phase: 'active', line: localizeCityMission(greeting?.dialogue || mission.request, lang) }));
    }
    setHubLog(result.feedback);
    return result;
  };
  const replayCharacterMission = missionId => {
    if (sessionPausedRef.current) return null;
    const mission = characterMissionCatalog.find(item => item.id === missionId);
    const result = restartMosaicCharacterMission(characterMissionsRef.current, mission, lang);
    if (result.changed) commitCharacterMissions(result.progress);
    setHubLog(result.feedback);
    return result;
  };
  const resolveCharacterMission = (missionId, choiceId) => {
    if (sessionPausedRef.current) return;
    const mission = characterMissionCatalog.find(item => item.id === missionId);
    const result = resolveMosaicCharacterMission(characterMissionsRef.current, mission, choiceId, lang);
    if (result.changed) commitCharacterMissions(result.progress);
    setHubLog(result.feedback);
    return result;
  };
  const approachCharacterMission = missionId => {
    if (sessionPausedRef.current) return;
    const mission = characterMissionCatalog.find(item => item.id === missionId);
    const objective = getMosaicCharacterMissionObjective(characterMissionsRef.current, mission, lang);
    if (objective?.status !== 'active' || !objective.targetId) return;
    if (objective.targetType === 'npc') {
      const entry = getMosaicResidentView(residentCatalog, { query: objective.targetId, guideId: residentGuide?.id }).items.find(item => item.hero.id === objective.targetId);
      if (entry) approachResident(entry);
      return;
    }
    clearCityDestination();
    const exhibitIndex = exhibits.findIndex(entry => `${currentDistrict}::exhibit::${entry.id}` === objective.targetId);
    if (exhibitIndex >= 0) { setExhibitQuery(''); setExhibitPage(Math.floor(exhibitIndex / 3)); }
    setReconnaissanceTarget({ districtId: currentDistrict, id: objective.targetId });
    setCityMenuOpen(false);
    setHubLog(objective.text);
  };
  const recoverCity = () => {
    // Reset any canvas transforms/save stack left by an interrupted draw.
    if (canvasRef.current) canvasRef.current.setAttribute('width', String(canvasRef.current.width));
    setRuntimeError(null); setRenderAttempt(value => value + 1);
  };
  const welcomeLanguage = lang === 'fr' ? 'fr' : 'en';
  const advanceWelcome = () => {
    if (welcomeIndex + 1 < MOSAIC_WELCOME.lines[welcomeLanguage].length) setWelcomeIndex(index => index + 1);
    else {
      controlGuide('welcome-read');
      setWelcomeOpen(false);
    }
  };

  const guideCopy = {
    move: { title: lang === 'fr' ? '1. Fais tes premiers pas' : '1. Take your first steps', body: lang === 'fr' ? 'Marche dans la ville avec ZQSD/WASD, les fleches ou un toucher au sol. Mirelle attend dans l Atrium central.' : 'Walk through the City with WASD, arrows, or a tap on the ground. Mirelle waits in the central Atrium.' },
    interact: { title: lang === 'fr' ? '2. Interagis dans la ville' : '2. Interact in the City', body: lang === 'fr' ? 'Approche Mirelle, une autre personne ou une borne, puis E ou Interagir. Un toucher te fait approcher avant l interaction.' : 'Approach Mirelle, another person or a terminal, then press E or Interact. Tapping walks you closer first.' },
    objective: { title: lang === 'fr' ? '3. Ouvre le choix des missions' : '3. Open mission selection', body: lang === 'fr' ? 'La table ! au nord-est de l Atrium ouvre les missions. Les bornes des quartiers aussi : tu gardes le choix.' : 'The ! table northeast of the Atrium opens missions. District beacons work too: the choice stays yours.' },
    done: { title: lang === 'fr' ? 'Premiers reperes acquis' : 'First bearings acquired', body: lang === 'fr' ? 'Marche, interaction et table des missions explorees. Les combats et la preparation de ton equipe restent a jouer librement.' : 'Walking, interaction and the mission board explored. Battles and team preparation remain yours to play.' }
  }[guideStep];

  return (
    <div className={`glass-panel nexus-play-panel mosaic-rpg-panel ${hudTheme ? 'game-hud-themed-interface' : ''}`}>
      <GameHudThemeLayer theme={hudTheme} mode="nexus" />
      {roofOpen && office && <WindowPortal post={office} lang={lang} progress={postalProgress} update={onPostalProgress} close={()=>setRoofOpen(false)}/>}
      <WalkerScope.Provider value={walkers}>
      {workshopRun?.counter && <CityCounter climate={cityClock(stateRef.current,district)} arcade={workshopRun.arcade} openLane={workshopRun.openLane} site={workshopRun.site} depths={workshopRun.depths} room={workshopRun.trial.interior} id={district.id}
        lang={lang} progress={characterMissions} sessionPaused={sessionPaused}
        onTone={cue=>sound.playSfx(cue)} onCommand={handleCounterCommand} onDismiss={()=>{
          if(stateRef.current.trialRun===workshopRun)stateRef.current.trialRun=null;
          setWorkshopRun(null);
        }}/>}
      {inDoorway(workshopRun) && !workshopRun.counter && <MosaicInterior outfit={counterOutfit(characterMissions)} onTone={cue => sound.playSfx(cue)} room={workshopRun.trial.interior} bonus={Boolean(workshopRun.trial.bonusRoom)}
        lang={lang} sessionPaused={sessionPaused} onDismiss={() => setWorkshopRun(null)} onConfirm={confirmWorkshop} />}
      </WalkerScope.Provider>
      {workshopRun?.trial.workshop && <MosaicWorkshop run={workshopRun} lang={lang} sessionPaused={sessionPaused}
        onDismiss={() => setWorkshopRun(null)} onConfirm={confirmWorkshop} />}
      <ImmersiveDrawer open={Boolean(runtimeError)} onClose={recoverCity} lang={lang} title={lang === 'fr' ? 'Affichage de la Cité interrompu' : 'City display interrupted'}>
        <p>{lang === 'fr' ? 'Ta position est conservée. Relance l’affichage pour reprendre, sans effacer ta progression.' : 'Your position is preserved. Restart the display to resume without erasing progress.'}</p>
        <button type="button" className="btn-retro" onClick={recoverCity}>{lang === 'fr' ? 'REPRENDRE LA CITÉ' : 'RESUME CITY'}</button>
        <details><summary>{lang === 'fr' ? 'Diagnostic technique' : 'Technical details'}</summary><pre>{runtimeError}</pre></details>
      </ImmersiveDrawer>
      <span className="gameplay-live-status" id="mosaic-city-controls-help">{lang === 'fr' ? 'ZQSD / WASD ou flèches : marcher. E : interagir. M ouvre le plan. Terminal : destinations, journal et aide.' : 'WASD or arrows: walk. E: interact. M opens the map. Terminal: destinations, journal and help.'}</span>
      <div className="mosaic-world-hud">
        <div className="mosaic-world-column">
          <div ref={cityLocationRef} className="mosaic-location" style={{ borderLeftColor: cityEchoes[0]?.color }}>
            <span>{cityLocationHeading}</span><strong>{district.label}</strong>
            {cityLocationZoneLabel && <small>{cityLocationZoneLabel}</small>}
            {!cityMenuOpen && windowLink}
            <MosaicCompass ref={compassRef} atlas={atlas} lang={lang} onOpen={() => {
              focusAtlas.current = true;
              setTerminalSection('district');
              setCityMenuOpen(true);
            }} />
          </div>
          {welcomeOpen && (
            <section className="mosaic-city-guide" style={{ gridTemplateColumns: 'minmax(0, 1fr) auto' }} aria-label={MOSAIC_WELCOME.title[welcomeLanguage]}>
              <div aria-live="polite"><strong>{MOSAIC_WELCOME.title[welcomeLanguage]}</strong><p>{MOSAIC_WELCOME.lines[welcomeLanguage][welcomeIndex]}</p></div>
              <div style={{ display: 'grid', gap: 6 }}>
                <button type="button" className="mosaic-city-guide-restore" onClick={advanceWelcome}>{welcomeIndex + 1 === MOSAIC_WELCOME.lines[welcomeLanguage].length ? (lang === 'fr' ? 'Explorer' : 'Explore') : (lang === 'fr' ? 'Suite' : 'Next')}</button>
                <button type="button" className="mosaic-city-guide-restore" onClick={() => { setWelcomeOpen(false); setGuideAutoDeferred(true); }}>{lang === 'fr' ? 'Plus tard' : 'Later'}</button>
              </div>
            </section>
          )}
          {!welcomeOpen && !guideAutoDeferred && guideState.status === 'active' ? (
            <MosaicGuidePanel localDistrict={Boolean(district.universe)} lang={lang} title={guideCopy.title} body={guideCopy.body} step={guideStep} onPause={() => { cityTerminalButtonRef.current?.focus({ preventScroll: true }); controlGuide('pause'); }} onOpenDetails={openGuideDetails} />
          ) : null}
        </div>
        <button ref={cityTerminalButtonRef} type="button" className="btn-retro" onClick={() => { setJournalMissionId(null); setCityMenuOpen(true); }} aria-haspopup="dialog">{lang === 'fr' ? 'TERMINAL · JOURNAL' : 'TERMINAL · JOURNAL'}</button>
      </div>
      <MosaicResidentConversation open={cityMenuOpen && Boolean(residentConversation)} conversation={residentConversation} lang={lang}
        location={conversationMission?.location}
        nextAction={['active', 'paused'].includes(conversationObjective?.status) ? conversationObjective.text : null}
        onClose={closeCityMenu} onAcceptMission={acceptResidentRequest} onOpenJournal={openJournal} />
      <ImmersiveDrawer open={cityMenuOpen && !residentConversation} onClose={closeCityMenu} lang={lang} className="mosaic-terminal-drawer"
        scrollLabel={lang === 'fr' ? 'Journal et services de la Cité' : 'City journal and services'}
        title={lang === 'fr' ? 'Terminal de poche A.R.C.A.' : 'A.R.C.A. pocket terminal'}>
      <div className="nexus-play-copy">
        <MosaicPocketTerminal lang={lang} section={terminalSection} onSectionChange={section => {
          journalFocusRequestedRef.current = false; transmissionFocusRequestedRef.current = false;
          guideFocusRequestedRef.current = false; exhibitFocusPending.current = false;
          setTerminalSection(section);
        }} panels={{
          journal: <div ref={expeditionJournalRef} className="mosaic-expedition-entry" tabIndex={-1}
            role="region" aria-label={lang === 'fr' ? 'Carnet d’expédition' : 'Expedition journal'}>
            {windowLink}
            <WalkerScope.Provider value={walkers}>
              <WalkerJournal world={district.universe} lang={lang}/>
            </WalkerScope.Provider>
            <CityEndingJournal echoes={cityEchoes} lang={lang} />
            {cityMenuOpen && terminalSection === 'journal' && <MosaicLanternJournal book={lanternBook} roster={residentCatalog}
              initialResidentId={journalLanternId}
              lang={lang} district={district} districts={districts} atBench={Boolean(benchId && benchId === lantern?.targetId)}
              onTrack={selectLantern} onRoute={chooseLantern} onGuide={guideLantern} onPause={setLanternAside}
              onOperate={workLantern} onVisit={visitLanternDisplay} completed={lastLantern}
              plaque={lantern ? getCharacterPlaque(lantern.hero) : null} />}
            <MosaicCityJourneys lang={lang} journey={mirelleJourney} currentDistrict={currentDistrict} compact={characterMissionCatalog.length > 0}
              districts={districts} destinations={storyDestinations}
              canStart={Boolean(residentGuide && characterMissions.mirelleJourney == null)}
              onStart={startLetter} onVisit={visitCityStop} onTravel={travelToDistrict} />
            {(characterMissionCatalog.length > 0 || (!mirelleJourney && !residentGuide && !storyDestinations.length)) && (
              <MosaicCharacterMissions missions={characterMissionCatalog} progress={characterMissions} initialMissionId={journalMissionId} heroes={safeHeroes} lang={lang}
                onAccept={acceptCharacterMission} onApproach={approachCharacterMission} onResolve={resolveCharacterMission} onReplay={replayCharacterMission} />
            )}
          </div>,
          district: <>
            <header className="mosaic-terminal-intro">
              <h3>{district.label}</h3>
              <p>{lang === 'fr' ? 'Les habitants, les passages et les lieux que tu peux rejoindre à pied.' : 'People, passages and places you can reach on foot.'}</p>
            </header>
            <MosaicDistrictMap lang={lang} district={district} layout={cityLayout} obstacles={sceneObstacles} zones={zones} player={stateRef.current.player}
              run={stateRef.current.relayRun} progress={characterMissions} onWalk={walkFromDistrictMap}
              line={cityLine} onRide={rideFromDistrictMap} onTakePhoto={photographScenery}
              onWatch={recordWatch} sessionPaused={sessionPaused} onWatchCue={name=>sound.playSfx(name)}
              flowRun={stateRef.current.flowRun} onFlow={selectCityFlow}
              trialRun={stateRef.current.trialRun} onTrial={selectDistrictTrial}
              clock={cityClock(stateRef.current,district)} residents={stateRef.current.npcs}
              onResident={npc=>approachResident({hero:npc.hero,group:residentView.group})}
              atlas={atlas} atlasIndex={atlasIndex} atlasButtonRef={atlasButtonRef} onTravel={travelToDistrict} />
            <div className="nexus-play-stats">
              <span>{ownedHeroes.length} {lang === 'fr' ? 'signatures' : 'signatures'}</span>
              <span>{unlockedUniverses.length} {lang === 'fr' ? 'destinations disponibles' : 'available destinations'}</span>
              <span>{completedStages.length} {lang === 'fr' ? 'breches scellees' : 'sealed breaches'}</span>
              <span>{district.label}</span>
              <span>{currentZoneData?.label || 'Nexus'}</span>
            </div>
            <details className="mosaic-resident-directory">
              <summary>{lang === 'fr' ? 'Habitants disponibles' : 'Available residents'} · {residentView.total}</summary>
              <label><span>{lang === 'fr' ? 'Rechercher un habitant' : 'Find a resident'}</span>
                <input type="search" className="nexus-select" value={residentQuery} onChange={event => { clearCityDestination(); setResidentQuery(event.target.value); setResidentPage(0); }} />
              </label>
              <p role="status">{residentView.matching} / {residentView.total} · {lang === 'fr' ? 'Groupe présent' : 'Present group'} {residentView.group + 1} / {residentView.groupCount}</p>
              <div className="mosaic-resident-results">
                {residentView.items.map(entry => <button key={entry.hero.id} type="button" className="btn-retro" data-resident-id={entry.hero.id} onClick={() => approachResident(entry)}>
                  <strong>{entry.hero.name}</strong><span>{entry.hero.universe}</span>
                  <small>{district.universe && district.universe !== entry.hero.universe
                    ? (lang === 'fr' ? 'Inviter ici' : 'Invite here')
                    : (lang === 'fr' ? 'Rejoindre' : 'Approach') + ' · ' + (lang === 'fr' ? 'groupe ' : 'group ') + (entry.group + 1)}</small>
                </button>)}
              </div>
              {!residentView.matching && <p>{lang === 'fr' ? 'Aucun habitant possédé ne correspond.' : 'No owned resident matches.'}</p>}
              <nav aria-label={lang === 'fr' ? 'Pages des habitants' : 'Resident pages'}>
                <button type="button" className="btn-retro" disabled={!residentView.page} onClick={() => setResidentPage(residentView.page - 1)}>{lang === 'fr' ? 'Précédent' : 'Previous'}</button>
                <span>{residentView.page + 1} / {residentView.pageCount}</span>
                <button type="button" className="btn-retro" disabled={residentView.page + 1 >= residentView.pageCount} onClick={() => setResidentPage(residentView.page + 1)}>{lang === 'fr' ? 'Suivant' : 'Next'}</button>
              </nav>
              <small>{lang === 'fr' ? '17 habitants au plus par groupe, plus Mirelle dans l’Atrium. Rejoindre change le groupe présent et fait marcher l’Ancre ; aucun personnage n’est débloqué.' : 'Up to 17 residents per group, plus Mirelle in the Atrium. Approach changes the present group and walks the Anchor there; no character is unlocked.'}</small>
            </details>
            {currentDistrict === 'threads' ? (
              <section className="nexus-play-intel" aria-label={lang === 'fr' ? 'Catalogue des quartiers disponibles' : 'Available district catalog'}>
                <strong>{lang === 'fr' ? 'Toutes tes destinations disponibles' : 'All your available destinations'}</strong>
                <label style={{ display: 'grid', gap: 6, width: '100%' }}>
                  <span>{lang === 'fr' ? 'Rechercher un quartier' : 'Find a district'}</span>
                  <input type="search" className="nexus-select" value={destinationQuery} onFocus={clearCityDestination} onChange={event => { clearCityDestination(); setDestinationQuery(event.target.value); setDestinationPage(0); }} placeholder={lang === 'fr' ? 'Nom de l univers…' : 'Universe name…'} />
                </label>
                <span role="status">{destinationView.matching} / {destinationView.total} {lang === 'fr' ? 'destinations · signatures possedees' : 'destinations · owned signatures'}</span>
                <div style={{ display: 'grid', gap: 6, width: '100%' }}>
                  {destinationView.items.map(universe => <button key={universe} type="button" className="btn-retro" style={{ minHeight: 44, textAlign: 'left' }} onClick={() => approachDistrictPortal(universe)}>{universe}</button>)}
                  {!destinationView.matching && <span>{lang === 'fr' ? 'Aucun quartier disponible ne correspond a cette recherche.' : 'No available district matches this search.'}</span>}
                </div>
                <div className="mosaic-room-actions">
                  <button type="button" className="btn-retro" disabled={!destinationView.page} onClick={() => { clearCityDestination(); setDestinationPage(destinationView.page - 1); }}>{lang === 'fr' ? 'Precedent' : 'Previous'}</button>
                  <span>{destinationView.page + 1} / {destinationView.pageCount}</span>
                  <button type="button" className="btn-retro" disabled={destinationView.page + 1 >= destinationView.pageCount} onClick={() => { clearCityDestination(); setDestinationPage(destinationView.page + 1); }}>{lang === 'fr' ? 'Suivant' : 'Next'}</button>
                </div>
                <small>{lang === 'fr' ? 'Choisir un nom fait marcher ton Ancre vers le portail affiche. Aucun quartier verrouille n est ouvert.' : 'Selecting a name walks your Anchor to its displayed portal. Locked districts stay locked.'}</small>
              </section>
            ) : <p>{lang === 'fr' ? 'La Galerie des Trames propose la recherche de tous tes quartiers disponibles. Son portail est a l est de l Atrium.' : 'The Thread Gallery lets you search all your available districts. Its portal is east of the Atrium.'}</p>}
            {district.universe && (
              <div className="mosaic-room-intel">
                <strong>{district.label}</strong>
                <span>{district.universe} / {districtStateLabel}</span>
                <small>{district.place?.mood || getUniverseHubPlace(district.universe, lang).mood}</small>
                <em>{districtStats?.cleared || 0}/{districtStats?.total || 0} {lang === 'fr' ? 'failles locales stabilisees' : 'local rifts stabilized'}</em>
              </div>
            )}
            {district.universe && <section ref={exhibitFocusRef} tabIndex={-1} className="mosaic-exhibit-section" aria-label={lang === 'fr' ? 'Vitrines du quartier' : 'District displays'}>
              <h3>{lang === 'fr' ? 'RELIQUES · ARCHIVES' : 'RELICS · ARCHIVES'}</h3>
              <p>{lang === 'fr' ? 'Ces vitrines présentent les objets du catalogue de cet univers. Consulter ne débloque ni ne donne un objet.' : 'These displays present this universe’s catalog items. Inspecting never unlocks or grants an item.'}</p>
              <label>{lang === 'fr' ? 'Rechercher une relique' : 'Find a relic'}<input type="search" className="nexus-select" value={exhibitQuery} onChange={event => { clearCityDestination(); setExhibitQuery(event.target.value); setExhibitPage(0); }} /></label>
              <div className="mosaic-exhibit-results">{exhibitView.items.map(entry => <article key={entry.id} data-exhibit-id={entry.id}>
                <strong>{entry.name}</strong><small>{entry.owned ? (lang === 'fr' ? 'Possédé' : 'Owned') : (lang === 'fr' ? 'Archive · non possédé' : 'Archive · not owned')}</small>
                <button type="button" className="btn-retro" onClick={() => { clearCityDestination(); const zone = zones.find(z => z.exhibitId === entry.id); if (!zone) return; stateRef.current.destination = getMosaicZoneAnchor(zone); stateRef.current.pendingInteraction = { type: 'zone', id: zone.id }; setCityMenuOpen(false); }}>{lang === 'fr' ? 'REJOINDRE LA VITRINE' : 'APPROACH DISPLAY'}</button>
                <button type="button" className="btn-retro" onClick={() => setSelectedExhibitId(entry.id)}>{lang === 'fr' ? 'LIRE LA FICHE' : 'READ RECORD'}</button>
              </article>)}</div>
              {!exhibitView.matching && <p>{lang === 'fr' ? 'Aucune relique visible dans cette recherche.' : 'No visible relic matches this search.'}</p>}
              <nav aria-label={lang === 'fr' ? 'Pages des vitrines' : 'Display pages'}>
                <button type="button" className="btn-retro" disabled={exhibitView.page === 0} onClick={() => setExhibitPage(exhibitView.page - 1)}>{lang === 'fr' ? 'Précédent' : 'Previous'}</button>
                <span>{exhibitView.page + 1}/{exhibitView.pages} · {exhibitView.matching}</span>
                <button type="button" className="btn-retro" disabled={exhibitView.page + 1 >= exhibitView.pages} onClick={() => setExhibitPage(exhibitView.page + 1)}>{lang === 'fr' ? 'Suivant' : 'Next'}</button>
              </nav>
              {selectedExhibit && <div className="mosaic-exhibit-record" role="region" aria-label={lang === 'fr' ? 'Fiche de relique' : 'Relic record'}><strong>{selectedExhibit.name}</strong><p>{selectedExhibit.description || (lang === 'fr' ? 'Description source non renseignée.' : 'No source description supplied.')}</p><small>{lang === 'fr' ? 'Présentation d archive A.R.C.A. ; modèle de monde personnel encore à produire.' : 'A.R.C.A. archive display; personal world model still to be produced.'}</small></div>}
            </section>}
            {leadHero && (
              <div className="nexus-play-intel">
                <strong>{leadHero.name || 'Ancre'}</strong>
                <span>{leadHero.universe} / {leadHero.category}</span>
                <small>{lang === 'fr' ? 'Synchronisation proche disponible dans la Cite.' : 'Nearby synchronization available in the City.'}</small>
              </div>
            )}
            {nearZoneData?.action && (
              <div className="mosaic-room-actions">
                <button className="btn-retro" onClick={() => interactWithNearby({ type: 'zone', id: nearZoneData.id })} title={lang === 'fr' ? 'Execute l action de la zone proche.' : 'Run the nearby zone action.'}>
                  {nearZoneData.action === 'mission'
                    ? (lang === 'fr' ? 'OUVRIR MISSIONS' : 'OPEN MISSIONS')
                    : nearZoneData.action === 'codex'
                      ? (lang === 'fr' ? 'OUVRIR CODEX' : 'OPEN CODEX')
                      : (lang === 'fr' ? 'INTERAGIR' : 'INTERACT')}
                </button>
                <span>{nearZoneData.label}</span>
              </div>
            )}
          </>,
          transmissions: <>
            <div ref={journalRef} className="mosaic-rpg-log" role="region" tabIndex={-1} aria-label={lang === 'fr' ? 'Journal de Trame' : 'Thread Log'}>
              <strong>{lang === 'fr' ? 'Journal de Trame' : 'Thread Log'}</strong>
              <span>{hubLog}</span>
            </div>
            <section className="mosaic-reconnaissance" aria-label={lang === 'fr' ? 'Reconnaissance du quartier' : 'District reconnaissance'}>
              <h3>{lang === 'fr' ? 'RAPPORT DE RECONNAISSANCE' : 'RECONNAISSANCE REPORT'}</h3>
              {reconnaissanceDossier ? <>
                <strong>{district.label}</strong>
                <p>{reconnaissance.dossiers[currentDistrict]?.exhibitGoal === 2
                  ? (lang === 'fr' ? 'Écoute un habitant du quartier, compare deux reliques distinctes dans les vitrines, puis transmets tes observations à l’ancre locale.' : 'Listen to a district resident, compare two distinct relics in the displays, then transmit your observations at the local anchor.')
                  : (lang === 'fr' ? 'Écoute un habitant du quartier, examine une relique dans une vitrine, puis transmets tes observations à l’ancre locale.' : 'Listen to a district resident, examine a relic at a display, then transmit your observations at the local anchor.')}</p>
                <ol>
                  <li data-complete={Boolean(reconnaissance.dossiers[currentDistrict]?.residentId)}>{lang === 'fr' ? 'Rencontrer un habitant' : 'Meet a resident'}{reconnaissance.dossiers[currentDistrict]?.residentId && <span>{lang === 'fr' ? ' (fait)' : ' (done)'}</span>}</li>
                  <li data-complete={Boolean(reconnaissance.dossiers[currentDistrict]?.exhibitId)}>{reconnaissance.dossiers[currentDistrict]?.exhibitGoal === 2
                    ? (lang === 'fr' ? `Examiner deux reliques distinctes sur place (${reconnaissance.dossiers[currentDistrict].evidenceIds.length}/2)` : `Inspect two distinct relics in person (${reconnaissance.dossiers[currentDistrict].evidenceIds.length}/2)`)
                    : (lang === 'fr' ? 'Examiner une relique sur place' : 'Inspect a relic in person')}{reconnaissance.dossiers[currentDistrict]?.exhibitId && <span>{lang === 'fr' ? ' (fait)' : ' (done)'}</span>}</li>
                  <li data-complete={Boolean(reconnaissance.dossiers[currentDistrict]?.completed)}>{lang === 'fr' ? 'Transmettre à l’ancre' : 'Report at the anchor'}{reconnaissance.dossiers[currentDistrict]?.completed && <span>{lang === 'fr' ? ' (fait)' : ' (done)'}</span>}</li>
                </ol>
                <p role="status" data-reconnaissance-objective>{reconnaissanceObjective?.text}</p>
                {!reconnaissance.dossiers[currentDistrict]?.completed && (reconnaissance.activeDistrictId === currentDistrict ?
                  <button type="button" className="btn-retro" data-reconnaissance="approach" onClick={approachReconnaissanceObjective}>{lang === 'fr' ? 'REJOINDRE L’OBJECTIF' : 'APPROACH OBJECTIVE'}</button> :
                  <button type="button" className="btn-retro" data-reconnaissance="start" onClick={acceptReconnaissance}>{reconnaissance.dossiers[currentDistrict] ? (lang === 'fr' ? 'REPRENDRE CE DOSSIER' : 'RESUME THIS REPORT') : (lang === 'fr' ? 'PRENDRE LE DOSSIER' : 'ACCEPT REPORT')}</button>)}
              </> : <p>{lang === 'fr' ? 'Entre dans un quartier disposant d’habitants et de vitrines pour prendre un dossier. La Galerie des Trames présente tes destinations disponibles.' : 'Enter a district with residents and displays to accept a report. The Thread Gallery lists your available destinations.'}</p>}
              {reconnaissance.activeDistrictId && reconnaissance.activeDistrictId !== currentDistrict && <p>{districts[reconnaissance.activeDistrictId]
                ? (lang === 'fr' ? `Dossier en cours : ${districts[reconnaissance.activeDistrictId].label}. Tes étapes restent enregistrées.` : `Current report: ${districts[reconnaissance.activeDistrictId].label}. Your steps are saved.`)
                : (lang === 'fr' ? 'Le quartier du dossier en cours est indisponible. Tes étapes sont conservées pour son retour.' : 'The current report’s district is unavailable. Your steps are preserved for its return.')}</p>}
              <small>{Object.values(reconnaissance.dossiers).filter(entry => entry.completed).length} {lang === 'fr' ? 'rapport(s) transmis · progression enregistrée' : 'report(s) transmitted · progress saved'}</small>
            </section>
            <MosaicEvidenceLedger entries={reconnaissanceLedger} lang={lang} />
            <NexusFieldBriefing access={fieldAccess} completion={getNexusFieldCompletion(extinctionCareer)} heroes={safeHeroes} exhibits={EQUIP_ITEMS_DB} lang={lang} renderAction={statusId => (
              <button type="button" className="btn-retro" data-field-deploy disabled={!fieldAccess.available || typeof onOpenService !== 'function'} aria-describedby={statusId}
                onClick={() => { if (fieldAccess.available) openCityService(onOpenService, 'battleRoyale', { fieldOperation: NEXUS_FIELD_OPERATION_ID }); }}>
                {fieldAccess.available ? (lang === 'fr' ? 'OUVRIR LE BRIEFING FPS' : 'OPEN FPS BRIEFING')
                  : (lang === 'fr' ? 'BRIEFING VERROUILLÉ' : 'BRIEFING LOCKED')}
              </button>
            )} />
          </>,
          guide: <>
            <section ref={guideDetailsRef} tabIndex={-1} className="mosaic-terminal-guide" aria-label={lang === 'fr' ? 'Guide complet de la Cité' : 'Complete City guide'}><strong>{guideCopy.title}</strong><p>{guideCopy.body}</p>
              {['active', 'paused', 'skipped'].includes(guideState.status) && <button type="button" className="btn-retro" onClick={() => {
                if (guideState.status === 'active' && !guideAutoDeferred) controlGuide('pause');
                else { setGuideAutoDeferred(false); setWelcomeOpen(false); controlGuide('resume'); setCityMenuOpen(false); }
              }}>{guideState.status === 'active' && !guideAutoDeferred ? 'PAUSE GUIDE' : (lang === 'fr' ? 'REPRENDRE LE GUIDE' : 'RESUME GUIDE')}</button>}
            </section>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <button className="mosaic-city-guide-restore" type="button" onClick={() => { setGuideAutoDeferred(false); setWelcomeIndex(0); setWelcomeOpen(true); setCityMenuOpen(false); }}>{lang === 'fr' ? 'Revoir l accueil' : 'Replay welcome'}</button>
              <button className="mosaic-city-guide-restore" type="button" onClick={() => { setGuideAutoDeferred(false); setWelcomeOpen(false); controlGuide('restart'); setCityMenuOpen(false); }}>{lang === 'fr' ? 'Rejouer les reperes' : 'Replay first steps'}</button>
              {guideState.status !== 'completed' && guideState.status !== 'skipped' && <button className="mosaic-city-guide-restore" type="button" onClick={() => controlGuide('skip')}>{lang === 'fr' ? 'Ignorer le guide' : 'Skip guide'}</button>}
            </div>
            <div className="mosaic-rpg-controls">
              <span>{lang === 'fr' ? 'ZQSD/WASD ou fleches : marcher. E : interagir. Touche le sol pour avancer; une personne ou une borne pour l approcher.' : 'WASD or arrows: walk. E: interact. Tap the ground to move; tap a person or terminal to approach.'}</span>
              <button className="btn-retro" onClick={interactWithNearby} disabled={!nearbyLabel} title={lang === 'fr' ? 'Interagit avec le heros ou le portail le plus proche.' : 'Interact with the nearest hero or portal.'}>
                {nearbyLabel ? `${lang === 'fr' ? 'INTERAGIR' : 'INTERACT'} - ${nearbyLabel}` : (lang === 'fr' ? 'APPROCHE UNE SIGNATURE' : 'APPROACH A SIGNATURE')}
              </button>
            </div>
          </>
        }} />
      </div>
      </ImmersiveDrawer>
      {missionCargo && <p className="mosaic-carried-item" data-city-cargo={missionCargo.id} role="status">
        <strong>{lang === 'fr' ? 'EN MAIN' : 'CARRYING'}</strong> · {missionCargo.label}
        <span>{lang === 'fr' ? ' — à remettre avant de prendre un autre objet' : ' — deliver before picking up another item'}</span>
      </p>}
      <div className="mosaic-rpg-stage">
        <button type="button" className="mosaic-world-log" onClick={openTransmission} aria-haspopup="dialog" aria-label={lang === 'fr' ? 'Lire la transmission complète' : 'Read full transmission'}>
          <strong>{lang === 'fr' ? 'TRANSMISSION · LIRE' : 'TRANSMISSION · READ'}</strong>
          <span aria-hidden="true">{sceneJournalPreview(hubLog)}</span>
        </button>
        <span className="gameplay-live-status" role="status">{hubLog}</span>
        <span className="gameplay-live-status" role="status">{discoveryMessage}</span>
        <canvas data-city-walker={streetWalker?.id||'scout'} data-hunt-companion={scoutCompanion?.universe} ref={canvasRef} width="960" height="540" tabIndex={0} aria-label={lang === 'fr' ? 'Cite-Mosaique, zone d exploration interactive' : 'Mosaic City, interactive exploration area'} aria-describedby="mosaic-city-controls-help" className="nexus-hub-canvas mosaic-rpg-canvas" onPointerDown={moveToPointer} onClick={moveToPointer} />
        <div className="mosaic-mobile-pad mosaic-world-controls">
          {[['arrowleft', '←'], ['arrowup', '↑'], ['arrowdown', '↓'], ['arrowright', '→']].map(([key, label]) => (
            <SceneHoldButton key={key} action={key} onInput={setVirtualKey} disabled={sessionPaused || cityMenuOpen || Boolean(runtimeError)} aria-label={`${lang === 'fr' ? 'Deplacement' : 'Move'} ${label}`}>{label}</SceneHoldButton>
          ))}
          <button type="button" title={nearbyLabel || (lang === 'fr' ? 'Approche une personne ou une borne.' : 'Approach a person or terminal.')} disabled={!nearbyLabel} onClick={interactWithNearby}>{lang === 'fr' ? 'INTERAGIR' : 'INTERACT'}</button>
        </div>
      </div>
    </div>
  );
}

const EXTINCTION_BEACON_TARGET = 3;
const EXTINCTION_INFESTATION_TARGET_FRAMES = 60 * 60;

function TitanPortrait({ mode }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame;
    function paint(time) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawTitan(ctx, { titan: mode }, { x: 118, y: 16, scale: 2.85 }, time * .06);
      if (!reduced) frame = requestAnimationFrame(paint);
    }
    paint(0);
    return () => cancelAnimationFrame(frame);
  }, [mode]);
  return <canvas aria-hidden="true" width="236" height="250" className="extinction-titan-portrait" ref={ref} />;
}

function ExtinctionRoyale({
  glassBook,
  lang,
  initialVariant,
  heroes,
  unlockedHeroes,
  onSessionStart,
  onSessionEnd,
  career = {},
  reconnaissanceProgress = null,
  initialFieldOperation = null,
  hudTheme = null,
  sessionPaused = false,
  sessionExitRequest = 0
}) {
  const canvasRef = useRef(null);
  const sceneHudRef = useSceneViewport(canvasRef, 430);
  const fpsHandsRef = useRef(null);
  const fpsProjectileRef = useRef(null);
  const fpsBackdropRef = useRef(null);
  const [fpsView, setFpsView] = useState(() => {
    try { return localStorage.getItem('mb.extinction.renderer') === 'webgl' ? 'webgl' : 'classic'; }
    catch { return 'classic'; }
  });
  const [fpsStatus, setFpsStatus] = useState('idle');
  const [assaultLevel, setAssaultLevel] = useState('standard');
  const [titanSelected, setTitanSelected] = useState(false);
  const titanEnabled = titanSelected && assaultLevel !== 'patrol';
  const [startingWeapon, setStartingWeapon] = useState('pistol');
  const fpsRendererRef = useRef(null);
  const fpsUseWebGL = useRef(false);
  // Keep the frame loop, controls and simulation clock mounted across switches.
  useEffect(() => {
    fpsUseWebGL.current = fpsView === 'webgl';
    if (fpsUseWebGL.current && (!fpsRendererRef.current || fpsRendererRef.current.status === 'failed')) {
      fpsRendererRef.current?.dispose();
      fpsRendererRef.current = new ExtinctionWebGL(setFpsStatus);
    }
  }, [fpsView]);
  useEffect(() => () => {
    fpsRendererRef.current?.dispose();
    fpsRendererRef.current = null;
  }, []);
  const simulationClockRef = useRef(null);
  const aimPointerRef = useRef(emptySceneAim());
  const sceneInputsRef = useRef(createSceneInputs(['forward','back','strafeLeft','strafeRight','turnLeft','turnRight']));
  useEffect(() => () => { sceneInputsRef.current.clear(); }, []);
  const [runtimeError, setRuntimeError] = useState(null);
  const [intelOpen, setIntelOpen] = useState(false);
  const intelRef = useRef(false); intelRef.current = intelOpen;
  const [renderAttempt, setRenderAttempt] = useState(0);
  const resultRef = useRef(null);
  const continueRef = useRef(null);
  const sessionPausedRef = useRef(sessionPaused);
  const sessionExitRequestRef = useRef(sessionExitRequest);
  const safeHeroes = useMemo(() => (heroes || []).filter(Boolean), [heroes]);
  const playableHeroes = useMemo(() => getExtinctionRoster(safeHeroes, unlockedHeroes), [safeHeroes, unlockedHeroes]);
  const [selectedHeroId, setSelectedHeroId] = useState(() => playableHeroes[0]?.id || '');
  const wonVariants = useMemo(() => extinctionVariantWins(career), [career]);
  const [runMode, setRunMode] = useState(() => EXTINCTION_VARIANTS.includes(initialVariant)
    && !wonVariants.includes(initialVariant) ? initialVariant : 'extraction');
  const [layout, setLayout] = useState('classic');
  const [duoEnabled, setDuoEnabled] = useState(false);
  const [relayEnabled, setRelayEnabled] = useState(false);
  const [directiveEnabled, setDirectiveEnabled] = useState(false);
  const fieldAccess = getNexusFieldAccess(reconnaissanceProgress, playableHeroes);
  const [fieldEnabled, setFieldEnabled] = useState(() => initialFieldOperation === NEXUS_FIELD_OPERATION_ID && fieldAccess.available);
  const fieldSelected = runMode === 'extraction' && fieldEnabled && fieldAccess.available;
  const fieldToggleRef = useRef(null);
  useEffect(() => {
    if (initialFieldOperation !== NEXUS_FIELD_OPERATION_ID || !fieldAccess.available) return undefined;
    const frame = requestAnimationFrame(() => {
      fieldToggleRef.current?.scrollIntoView({ block: 'center' });
      fieldToggleRef.current?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [initialFieldOperation, fieldAccess.available]);
  const [runSnapshot, setRunSnapshot] = useState({
    phase: 'ready',
    hp: 100,
    maxHp: 100,
    armor: 0,
    ammo: 24,
    reserveAmmo: 72,
    kills: 0,
    wave: 1,
    loot: 0,
    beacons: 0,
    skillCooldown: 0,
    nearbyLoot: null,
    objectiveText: null,
    statusText: null,
    result: null,
    rewards: null
  });
  const selectedHero = playableHeroes.find(hero => hero.id === selectedHeroId) || playableHeroes[0] || null;
  const [destination, setDestination] = useState('');
  const destinations = useMemo(() => getExtinctionDestinations(safeHeroes, unlockedHeroes), [safeHeroes, unlockedHeroes]);
  const guestWorld = destinations.includes(destination) ? destination : '';
  const world = selectedHero && (guestWorld || selectedHero.universe);
  const resonance = useMemo(() => createExtinctionResonance(getExtinctionArena(runMode), world), [runMode, world]);
  const arena = layout === 'resonance' && resonance ? resonance : getExtinctionArena(runMode, layout);
  const fpsViewLayoutRef = useExtinctionViewLayout(canvasRef, sceneHudRef, runSnapshot.phase === 'running' || runSnapshot.phase === 'ended');
  const fighterProfile = useMemo(() => getExtinctionFighterProfile(selectedHero), [selectedHero]);
  const viewmodel = fighterProfile.view;
  const fieldSuit = wornCrossingSuit(selectedHero);
  const signatureProfile = fighterProfile.signature;
  const stateRef = useRef({
    phase: 'ready',
    personalKit: null,
    fieldWeapon: null,
    hp: 100,
    maxHp: 100,
    armor: 0,
    ammo: 24,
    maxAmmo: 24,
    reserveAmmo: 72,
    kills: 0,
    wave: 1,
    enemies: [],
    loot: [],
    t: 0,
    zone: 1,
    muzzle: 0,
    reloadPulse: 0,
    px: 0,
    py: 0,
    angle: 0,
    vx: 0,
    vy: 0,
    turnVel: 0,
    moveKeys: {},
    dash: 0,
    scan: 0,
    turret: 0,
    skillCooldown: 0,
    beaconsStabilized: 0,
    nearbyLoot: null,
    statusText: null,
    fragments: [],
    objective: null,
    result: null,
    rewards: null
  });

  const roleProfile = useMemo(() => ({
    marine: { hp: 1.18, armor: 28, ammo: 1.35, dmg: 1.05 },
    slayer: { hp: 1.03, armor: 8, ammo: 1, dmg: 1.25 },
    hacker: { hp: 0.92, armor: 6, ammo: 1.05, dmg: 0.95 },
    horror: { hp: 1.08, armor: 10, ammo: 0.95, dmg: 1.08 },
    tactical: { hp: 1.04, armor: 18, ammo: 1.12, dmg: 1 }
  }), []);

  const weaponProfile = useMemo(() => {
    const primary = fighterProfile.signature?.actions.simple;
    return { name: getLocalizedText(primary?.fieldName || primary?.name, lang) || (lang === 'fr' ? 'Kit de signature' : 'Signature kit'),
      color: primary?.color || selectedHero?.weaponColor || selectedHero?.primaryColor || '#39c5bb',
      fireRate: 1, spread: 0.12, resource: fighterProfile.resource.kind };
  }, [fighterProfile, lang, selectedHero]);

  const universeFragments = useMemo(() => {
    const pool = Array.from(new Set(safeHeroes.map(hero => hero.universe).filter(Boolean)));
    const seed = selectedHeroId.length + runMode.length;
    return [0, 1, 2].map(index => pool[(seed + index * 7) % Math.max(1, pool.length)] || ['Raccoon City', 'Halo', 'Silent Hill'][index]);
  }, [runMode, safeHeroes, selectedHeroId]);

  const objectives = useMemo(() => ({
    extraction: lang === 'fr' ? 'Stabilise trois balises puis terrasse le Champion de Trame.' : 'Stabilize three beacons, then defeat the Thread Champion.',
    last_signal: lang === 'fr' ? 'Résiste à quatre vagues puis terrasse le Champion de Trame.' : 'Clear four waves, then defeat the Thread Champion.',
    infestation: lang === 'fr' ? 'Survis 60 secondes face aux essaims.' : 'Survive the swarms for 60 seconds.',
    hunt: lang === 'fr' ? 'Affronte le Champion dès la troisième vague.' : 'Face the Champion in the third wave.'
  }), [lang]);

  const getRunObjectiveText = useCallback((state) => {
    if (!state) return objectives[runMode];
    if (state.fieldOperation?.status === 'return') return getNexusFieldObjective(state.fieldOperation, state, lang).text;
    if (runMode !== 'infestation' && state.enemies?.some(enemy => enemy.hp > 0 && enemy.kind === 'Champion de Trame' && enemy.shieldActive)
      && state.enemies.some(enemy => enemy.hp > 0 && enemy.kind === 'Drone Protecteur')) {
      return lang === 'fr' ? 'BOUCLIER · neutralise les drones' : 'SHIELD · clear the drones';
    }
    if (runMode === 'extraction') {
      const secured = Math.min(EXTINCTION_BEACON_TARGET, state.beaconsStabilized || 0);
      return secured < EXTINCTION_BEACON_TARGET
        ? (lang === 'fr'
            ? `BALISES ${secured}/${EXTINCTION_BEACON_TARGET} · sécurise la balise de la vague ${Math.min(state.wave || 1, EXTINCTION_BEACON_TARGET)}`
            : `BEACONS ${secured}/${EXTINCTION_BEACON_TARGET} · secure the wave ${Math.min(state.wave || 1, EXTINCTION_BEACON_TARGET)} beacon`)
        : (lang === 'fr' ? 'BALISES 3/3 · neutralise le Champion de Trame' : 'BEACONS 3/3 · neutralize the Thread Champion');
    }
    if (runMode === 'infestation') {
      const remaining = Math.max(0, Math.ceil((EXTINCTION_INFESTATION_TARGET_FRAMES - (state.t || 0)) / 60));
      if (state.fieldDirective) return lang === 'fr'
        ? `TENIR ${remaining} S · CONFINEMENT ${state.fieldDirective.markers.filter(marker => marker.status === 'secured').length}/3 requis`
        : `HOLD ${remaining}S · CONTAINMENT ${state.fieldDirective.markers.filter(marker => marker.status === 'secured').length}/3 required`;
      return lang === 'fr'
        ? `TENIR ENCORE ${remaining} S · extraction automatique ensuite`
        : `HOLD ${remaining}S · automatic extraction follows`;
    }
    if (runMode === 'hunt') {
      const lock = getExtinctionHuntLock(state);
      if (lock) {
        if (lock.cue !== 'marked') return lang === 'fr' ? 'CHAMPION · marque le noyau à 12 m ou moins' : 'CHAMPION · mark the core within 12 m';
      }
      return state.enemies?.some(enemy => enemy.kind === 'Champion de Trame' && enemy.hp > 0)
        ? (lang === 'fr' ? 'CHAMPION EXPOSE · détruis le noyau local' : 'CHAMPION EXPOSED · destroy the local core')
        : (lang === 'fr' ? `PISTE ${Math.min(2, state.wave || 1)}/2 · élimine les gardiens` : `TRAIL ${Math.min(2, state.wave || 1)}/2 · clear the guards`);
    }
    return lang === 'fr'
      ? `SIGNAL ${Math.min(4, state.wave || 1)}/4 · aucune signature ne doit survivre`
      : `SIGNAL ${Math.min(4, state.wave || 1)}/4 · leave no hostile signature`;
  }, [lang, objectives, runMode]);

  const buildRunSnapshot = useCallback((state) => {
    const maxHp = Math.max(1, state.maxHp || 100);
    const nearbyLoot = getExtinctionLootTarget(state) || getExtinctionDirectiveTarget(state, lang);
    const fieldWeapon = getExtinctionFieldWeaponReadout(state);
    return {
      phase: state.phase,
      operator: state.operator ? operatorView(state) : null,
      assault: state.assault ? assaultReadout(state, lang) : null,
      reloadTicks: state.reloadPulse || 0,
      hp: Math.max(0, Math.min(maxHp, state.hp || 0)),
      maxHp,
      armor: state.armor || 0,
      ammo: state.ammo || 0,
      reserveAmmo: state.reserveAmmo || 0,
      kills: state.kills || 0,
      clearedPads: state.clearedPads?.length || 0,
      circle: getExtinctionCircle(state),
      dodgedRifts: state.dodgedRifts || 0,
      crossings: state.crossings || 0,
      passage: nearbyLoot ? null : getExtinctionPassage(state, getExtinctionMargin(state)),
      nearbySwitch: nearbyLoot || !state.arena?.controls ? null : getExtinctionSwitch(state),
      wave: state.wave || 1,
      loot: state.loot?.filter(item => item.used && !['beacon', 'field-return'].includes(item.type)).length || 0,
      beacons: state.beaconsStabilized || 0,
      skillCooldown: state.skillCooldown || 0,
      role: getExtinctionRoleReadout(state),
      mission: getExtinctionMissionMeter(state),
      signatureCharge: state.protocols?.charge || 0,
      signatureCooldowns: { ...state.protocols?.cooldowns },
      signatureGuard: (state.protocols?.guard || 0) > 0 || (state.protocols?.barricade || 0) > 0,
      signatureReturnTicks: state.protocols?.returnProbe?.life || 0,
      signatureReflectionTicks: state.protocols?.reflection?.life || 0,
      weaponName: state.weapon?.name || '',
      weaponType: state.weapon?.type || 'pistol',
      weaponResource: state.weapon?.resource || 'ammo',
      canRestoreKit: Boolean(state.personalKit && state.weapon?.type !== 'pistol'),
      fieldWeapon,
      primaryAim: getExtinctionAimReadout(state, lang, canvasRef.current),
      canRestoreFieldWeapon: Boolean(fieldWeapon?.canRestore),
      directive: getExtinctionFieldDirectiveStatus(state, lang),
      glassHint:state.glass ? circleHint(state,lang) : '',
      glassReceipt:state.glassReceipt,
      directiveSummary: state.directiveSummary || null,
      relay: getExtinctionRelayStatus(state.relayOperation, `beacon-${Math.min(state.wave || 1, EXTINCTION_BEACON_TARGET)}`, lang),
      relaySummary: state.relaySummary || null,
      fieldObjective: getNexusFieldObjective(state.fieldOperation, state, lang),
      fieldSummary: state.fieldSummary || null,
      nearbyLoot: nearbyLoot?.label || null,
      objectiveText: getRunObjectiveText(state),
      titanText: state.siege ? titanObjective(state, lang) : '',
      breachText: state.breach ? extinctionBreachObjective(state, lang) : '',
      statusText: state.statusText || null,
      result: state.result || null,
      rewards: state.rewards || null
    };
  }, [getRunObjectiveText, lang]);

  useEffect(() => {
    fpsHandsRef.current = null;
    fpsProjectileRef.current = null;
    if (typeof Image === 'undefined' || !viewmodel.src) return undefined;
    const hands = new Image();
    hands.src = viewmodel.src;
    fpsHandsRef.current = hands;
    const projectile = viewmodel.projectile ? new Image() : null;
    if (projectile) { projectile.src = viewmodel.projectile; fpsProjectileRef.current = projectile; }
    return () => {
      if (fpsHandsRef.current === hands) fpsHandsRef.current = null;
      if (fpsProjectileRef.current === projectile) fpsProjectileRef.current = null;
    };
  }, [viewmodel.src, viewmodel.projectile]);

  const backdropUniverse = arena.universe || selectedHero?.universe;
  useEffect(() => {
    if (typeof Image === 'undefined' || !backdropUniverse) {
      fpsBackdropRef.current = null;
      return undefined;
    }
    const src = getOpenAiBackdropSrc(backdropUniverse, 'RPG')
      || getOpenAiBackdropSrc(backdropUniverse, 'Tactics');
    if (!src) {
      fpsBackdropRef.current = null;
      return undefined;
    }
    const backdrop = new Image();
    backdrop.src = src;
    fpsBackdropRef.current = backdrop;
    return () => {
      if (fpsBackdropRef.current === backdrop) fpsBackdropRef.current = null;
    };
  }, [backdropUniverse]);

  // Le menu pause du shell dedie gele la simulation et relache les mouvements.
  useEffect(() => {
    sessionPausedRef.current = sessionPaused;
    simulationClockRef.current?.reset();
    if (sessionPaused) {
      sceneInputsRef.current.clear();
      aimPointerRef.current = emptySceneAim();
      stateRef.current.moveKeys = {};
      stateRef.current.vx = 0;
      stateRef.current.vy = 0;
      stateRef.current.turnVel = 0;
    }
  }, [sessionPaused]);

  useEffect(() => {
    simulationClockRef.current?.reset();
    if (!intelOpen) return;
    sceneInputsRef.current.clear();
    stateRef.current.moveKeys = {};
    stateRef.current.vx = 0; stateRef.current.vy = 0; stateRef.current.turnVel = 0;
    aimPointerRef.current = emptySceneAim();
  }, [intelOpen]);

  // Une sortie du mode n'est acceptee qu'apres la confirmation du menu pause.
  useEffect(() => {
    if (sessionExitRequestRef.current === sessionExitRequest) return;
    sessionExitRequestRef.current = sessionExitRequest;
    sceneInputsRef.current.clear();
    aimPointerRef.current = emptySceneAim();
    setIntelOpen(false);
    stateRef.current = {
      ...stateRef.current,
      phase: 'ready',
      protocols: createExtinctionProtocolState(null, null),
      operator: null,
      assault: null,
      relayOperation: null,
      relaySummary: null,
      fieldOperation: null,
      fieldSummary: null,
      fieldDirective: null,
      directiveSummary: null,
      personalKit: null,
      fieldWeapon: null,
      jumpHeight: 0,
      jumpVelocity: 0,
      onPad: null,
      launchPad: null,
      clearedPads: [],
      dodgedRifts: 0,
      gateReadyAt: 0,
      nearbyGateId: null,
      crossings: 0,
      hp: 100,
      maxHp: 100,
      ammo: 24,
      maxAmmo: 24,
      reserveAmmo: 72,
      kills: 0,
      wave: 1,
      enemies: [],
      loot: [],
      beaconsStabilized: 0,
      skillCooldown: 0,
      roleReadyAt: 0,
      coverUntil: 0,
      sprintUntil: 0,
      regenUntil: 0,
      parryAt: null,
      parryFeedbackUntil: 0,
      parries: 0,
      contactCue: null,
      huntCue: null,
      scan: 0,
      turret: 0,
      statusText: null,
      moveKeys: {},
      vx: 0,
      vy: 0,
      turnVel: 0,
      result: null,
      rewards: null
    };
    setRunSnapshot(buildRunSnapshot(stateRef.current));
    onSessionEnd?.({ reason: 'abandoned' });
  }, [buildRunSnapshot, onSessionEnd, sessionExitRequest]);

  const buildEnemies = useCallback((wave = 1, champion = false, terrain = arena) => {
    const count = champion ? 1 : 6 + wave * 2;
    return Array.from({ length: count }, (_, index) => {
      const base = champion
        ? { kind: 'Champion de Trame', warden: terrain.id,
          ...(titanEnabled ? { titan: terrain.id } : {}),
          color: (titanEnabled ? EXTINCTION_TITANS : EXTINCTION_WARDENS)[terrain.id].color,
          hp: (titanEnabled ? 260 : 180) + wave * 35, speed: 0.0014, dmg: 10, size: 1.55 }
        : extinctionVanguard[(index + wave) % extinctionVanguard.length];
      return placeExtinctionEntity({
        ...base,
        id: `${base.kind}-${wave}-${index}-${Date.now()}`,
        wx: (index - count / 2) * 1.25 + Math.sin(index * 1.7) * 0.65,
        wy: 4.2 + (index % 5) * 2.15 + wave * 0.35,
        maxHp: base.hp + wave * 5,
        hp: base.hp + wave * 5,
        fragment: universeFragments[index % universeFragments.length],
        shotTimer: 0
      }, terrain);
    });
  }, [arena, universeFragments, titanEnabled]);

  const buildLoot = useCallback((wave = 1, terrain = arena) => ([
    { id: `heal-${wave}`, type: 'normal', effect: 'heal', label: lang === 'fr' ? 'Cache soin' : 'Heal cache', wx: -2.8, wy: 3.8 + wave * 0.6, color: '#2ecc71' },
    { id: `ammo-${wave}`, type: 'normal', effect: 'ammo', label: lang === 'fr' ? 'Munitions' : 'Ammo', wx: 2.6, wy: 4.8 + wave * 0.55, color: '#ffea00' },
    { id: `summon-${wave}`, type: 'summon', label: lang === 'fr' ? 'PNJ temporaire' : 'Temporary NPC', wx: -0.9, wy: 6.4 + wave * 0.7, color: '#39c5bb' },
    { id: `ultimate-${wave}`, type: 'ultimate', label: lang === 'fr' ? 'Ultime univers' : 'Universe ultimate', wx: 1.25, wy: 8.1 + wave * 0.8, color: '#e74c3c' },
    ...(runMode === 'extraction' && wave <= EXTINCTION_BEACON_TARGET ? [{
      id: `beacon-${wave}`,
      type: 'beacon',
      wave,
      label: lang === 'fr' ? `Balise ${wave}` : `Beacon ${wave}`,
      wx: wave % 2 === 0 ? 1.7 : -1.7,
      wy: 5.2 + wave * 1.35,
      color: '#7df9ff'
    }] : [])
  ]).map(item => placeExtinctionEntity(item, terrain)), [arena, lang, runMode]);

  const projectWorld = projectExtinctionPoint;

  const startRun = useCallback(() => {
    if (sessionPausedRef.current || !selectedHero || stateRef.current.phase === 'running') return;
    sceneInputsRef.current.clear();
    aimPointerRef.current = emptySceneAim();
    setRuntimeError(null);
    onSessionStart?.();
    const stats = selectedHero.stats || { hp: 120, atk: 12, def: 6, spd: 5 };
    const role = roleProfile[selectedHero.category] || roleProfile.marine;
    const maxAmmo = Math.round(24 * role.ammo);
    const baseWep = {
      type: 'pistol',
      name: weaponProfile.name,
      color: weaponProfile.color,
      fireRate: weaponProfile.fireRate,
      spread: weaponProfile.spread,
      resource: weaponProfile.resource,
      dmgMult: 1.0,
      ammo: maxAmmo,
      maxAmmo: maxAmmo
    };
    const next = {
      phase: 'running',
      runMode,
      lang,
      glass:glassFps(glassBook?.get(arena.universe),arena),
      runId: `extinction-${globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`}`,
      hp: Math.min(260, Math.max(85, Math.round(stats.hp * 0.75 * role.hp))),
      maxHp: Math.min(260, Math.max(85, Math.round(stats.hp * 0.75 * role.hp))),
      armor: role.armor,
      weapon: baseWep,
      personalKit: null,
      fieldWeapon: null,
      ammo: maxAmmo,
      maxAmmo,
      reserveAmmo: maxAmmo * 3,
      kills: 0,
      wave: 1,
      enemies: buildEnemies(1),
      loot: buildLoot(1),
      arena,
      gateReadyAt: 0,
      nearbyGateId: null,
      crossings: 0,
      jumpHeight: 0,
      jumpVelocity: 0,
      onPad: null,
      launchPad: null,
      clearedPads: [],
      dodgedRifts: 0,
      glitchZones: [],
      hitMarkerTimer: 0,
      screenShake: 0,
      t: 0,
      zone: 1,
      muzzle: 0,
      reloadPulse: 0,
      px: 0,
      py: 0,
      angle: 0,
      vx: 0,
      vy: 0,
      turnVel: 0,
      moveKeys: {},
      dash: 0,
      scan: selectedHero.category === 'hacker' ? 240 : 0,
      turret: selectedHero.category === 'tactical' ? 420 : 0,
      skillCooldown: 0,
      beaconsStabilized: 0,
      nearbyLoot: null,
      statusText: lang === 'fr' ? 'Compression lancée. Lis la directive et reste mobile.' : 'Compression started. Read the directive and keep moving.',
      fragments: universeFragments,
      objective: objectives[runMode],
      result: null,
      rewards: null
    };
    if (arena.district) next.routeChoice = 'link';
    next.heroId = selectedHero.id;
    next.heroCategory = selectedHero.category;
    next.protocols = createExtinctionProtocolState(signatureProfile, next.runId);
    next.assault = createExtinctionAssault(assaultLevel);
    startExtinctionBreach(next);
    if (titanEnabled) startTitanSiege(next);
    if (startingWeapon !== 'pistol') equipExtinctionFieldPickup(next, extinctionFieldArm(startingWeapon, lang));
    next.fieldDirective = createExtinctionFieldDirective(next, { enabled: directiveEnabled, mode: runMode });
    next.operator = createOperator(next, duoEnabled);
    next.relayOperation = createExtinctionRelayOperation({ enabled: relayEnabled || fieldSelected, runId: next.runId, mode: runMode });
    next.fieldOperation = createNexusFieldOperation(next, { enabled: fieldSelected, mode: runMode, briefing: fieldAccess.briefing });
    if (next.fieldOperation) {
      next.loot.push(getNexusFieldReturnMarker(next.fieldOperation, lang));
      next.statusText = getNexusFieldObjective(next.fieldOperation, next, lang).detail;
    }
    stateRef.current = next;
    setRunSnapshot(buildRunSnapshot(next));
    sound.playSfx('levelup');
  }, [arena, assaultLevel, titanEnabled, startingWeapon, glassBook, buildEnemies, buildLoot, buildRunSnapshot, lang, objectives, onSessionStart, duoEnabled, relayEnabled, directiveEnabled, roleProfile, runMode, selectedHero, signatureProfile, universeFragments, weaponProfile, fieldSelected, fieldAccess.briefing]);

  const finishRun = useCallback((result) => {
    const state = stateRef.current;
    if (state.phase !== 'running' || !['victory','defeat'].includes(result)) return;
    if (result === 'victory' && state.operator && (state.operator.synced !== EXTINCTION_BEACON_TARGET || state.beaconsStabilized !== EXTINCTION_BEACON_TARGET)) return;
    if (result === 'victory' && state.fieldOperation && state.fieldOperation.status !== 'returned') return;
    if (result === 'victory' && !canCompleteExtinctionFieldDirective(state)) return;
    sceneInputsRef.current.clear();
    state.moveKeys = {};
    aimPointerRef.current = emptySceneAim();
    const victory = result === 'victory';
    const victoryTitle = {
      extraction: lang === 'fr' ? 'Extraction A.R.C.A. réussie' : 'A.R.C.A. extraction successful',
      last_signal: lang === 'fr' ? 'Dernier Signal sécurisé' : 'Last Signal secured',
      infestation: lang === 'fr' ? 'Cordon d infestation tenu' : 'Infestation cordon held',
      hunt: lang === 'fr' ? 'Champion de Trame neutralisé' : 'Thread Champion neutralized'
    }[runMode];
    const rewards = {
      gold: victory ? 70 + state.wave * 22 + state.kills * 3 : 18 + state.kills,
      shards: victory ? 24 + state.wave * 7 : 7 + Math.floor(state.kills / 2),
      modeXp: victory ? 120 + state.wave * 30 : 35 + state.kills * 4,
      title: victory
        ? victoryTitle
        : (lang === 'fr' ? 'Repli d Ancre: donnees conservees' : 'Anchor retreat: contact data preserved')
    };
    if (state.operator) rewards.title = (lang === 'fr' ? 'Binôme · ' : 'Duo · ') + rewards.title;
    state.glassReceipt=state.glass ? finishGlass(state.glass,result,state) : null;
    const fieldProof = victory ? getNexusFieldRunProof(state.fieldOperation) : null;
    state.fieldSummary = state.fieldOperation ? { id: state.fieldOperation.id, returned: Boolean(fieldProof) } : null;
    clearNexusFieldOperation(state);
    state.directiveSummary = getExtinctionFieldDirectiveStatus(state, lang);
    state.fieldDirective = null;
    state.personalKit = null;
    clearExtinctionFieldEquipment(state);
    state.phase = 'ended';
    state.coverUntil = 0;
    state.regenUntil = 0;
    state.sprintUntil = 0;
    state.parryAt = null;
    state.parryFeedbackUntil = 0;
    state.jumpHeight = 0;
    state.jumpVelocity = 0;
    state.launchPad = null;
    state.onPad = null;
    state.nearbyGateId = null;
    state.gateReadyAt = 0;
    state.relaySummary = state.relayOperation ? {
      secured: Object.values(state.relayOperation.beacons).filter(entry => entry.status === 'secured').length
    } : null;
    state.relayOperation = null;
    clearExtinctionProtocolEffects(state);
    state.result = result;
    state.rewards = rewards;
    state.statusText = rewards.title;
    setRunSnapshot(buildRunSnapshot(state));
    sound.playSfx(victory ? 'victory' : 'defeat');
    onSessionEnd?.({ reason: 'completed', runId: state.runId, at: new Date().toISOString(), mode: runMode, kills: state.kills, waves: state.wave, result, rewards,
      ...(state.operator ? { duo: operatorReport(state) } : {}),
      ...(state.glassReceipt?{glassReceipt:state.glassReceipt}:{}),
      ...(fieldProof ? { fieldOperation: fieldProof } : {}) });
  }, [buildRunSnapshot, lang, onSessionEnd, runMode]);

  const triggerEnemyDrop = useCallback((enemy, state) => {
    if (Math.random() < 0.24) {
      const chosen = FIELD_LOADOUTS[Math.floor(Math.random() * FIELD_LOADOUTS.length)];
      const weaponData = extinctionFieldArm(chosen, lang);
      const { name: label, color } = weaponData;
      state.loot.push({
        id: `wep-drop-${Date.now()}-${Math.random()}`,
        type: 'weapon',
        label,
        wx: enemy.wx,
        wy: enemy.wy,
        color,
        weaponData,
        used: false
      });
    }
  }, [lang]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !selectedHero) return undefined;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    // Selecting a layout previews the actual starting floor, even after a
    // previous run ended at a different position with both doors open.
    const preview = { phase: 'ready', arena, px: 0, py: 0, angle: 0, t: 0,
      enemies: [], loot: [], glitchZones: [], clearedPads: [] };
    const clock = createFixedStepClock();
    simulationClockRef.current = clock;
    const renderFrame = (timestamp = performance.now()) => {
      const state = stateRef.current;
      const paused = sessionPausedRef.current || document.hidden || intelRef.current;
      const simulationSteps = clock.advance(timestamp, { paused: paused || state.phase !== 'running' });
      if (paused) {
        rafId = window.requestAnimationFrame(loop);
        return;
      }
      // One display frame can contain zero or several fixed 60 Hz updates.
      for (let step = 0; step < simulationSteps && state.phase === 'running'; step++) {
        state.t += 1;
        state.zone = Math.max(0.22, 1 - state.t / (runMode === 'infestation' ? 9000 : 6200));
        state.muzzle = Math.max(0, state.muzzle - 1);
        state.reloadPulse = Math.max(0, (state.reloadPulse || 0) - 1);
        state.dash = Math.max(0, state.dash - 1);
        state.scan = Math.max(0, state.scan - 1);
        state.turret = Math.max(0, state.turret - 1);
        const armed = state.linkArmed, beforeTerrain = state.arena, returning = state.delivery?.returning;
        const terrain = tickExtinctionTerrain(state);
        if(state.glass)visitGlassCircle(state,getExtinctionCircle(state));
        tickExtinctionRole(state);
        state.hitMarkerTimer = Math.max(0, (state.hitMarkerTimer || 0) - 1);
        state.screenShake = Math.max(0, (state.screenShake || 0) - 0.55);

        tickExtinctionProtocols(state, triggerEnemyDrop);

        if (state.assault && spawnExtinctionBrood(state, buildEnemies)) {
          state.statusText = state.siege
            ? EXTINCTION_TITANS.infestation[lang] + (lang === 'fr' ? ' · tiens jusqu’à 60 s.' : ' · survive until 60s.')
            : lang === 'fr' ? 'La Matriarche émerge · tiens jusqu’à 60 s.' : 'Brood Mother rising · survive until 60s.';
          sound.playSfx('special');
        }
        // Boss Shielding Phase Check
        const boss = state.enemies.find(enemy => enemy.kind === 'Champion de Trame');
        if (deployExtinctionShield(state, boss)) sound.playSfx('special');

        // Glitch Zones Update
        if (state.t % 220 === 0) {
          state.glitchZones = state.glitchZones || [];
          state.glitchZones.push({
            id: `glitch-${Date.now()}-${Math.random()}`,
            wx: state.px + (Math.random() - 0.5) * 6.5,
            wy: state.py + (Math.random() - 0.5) * 6.5,
            r: 2.2,
            timer: 120
          });
        }
        state.glitchZones = (state.glitchZones || [])
          .map(zone => {
            zone.timer -= 1;
            if (zone.timer === 0) {
              const dist = Math.hypot(state.px - zone.wx, state.py - zone.wy);
              if (dist < zone.r && state.jumpHeight > 0.5) {
                state.dodgedRifts = (state.dodgedRifts || 0) + 1;
                state.statusText = lang === 'fr' ? 'Faille esquivée en plein saut' : 'Rift dodged in midair';
              } else if (dist < zone.r && terrain.riftDamage > 0) {
                state.hp = Math.max(0, state.hp - terrain.riftDamage);
                sound.playSfx('hit');
                state.screenShake = 12;
              }
              sound.playSfx('special');
            }
            return zone;
          })
          .filter(zone => zone.timer > 0);

        const keys = state.moveKeys || {};
        const turnInput = (keys.turnRight ? 1 : 0) - (keys.turnLeft ? 1 : 0);
        const forwardInput = (keys.forward ? 1 : 0) - (keys.back ? 1 : 0);
        const strafeInput = (keys.strafeRight ? 1 : 0) - (keys.strafeLeft ? 1 : 0);
        const speedStat = Math.max(4, Math.min(12, selectedHero.stats?.spd || 6));
        const moveSpeed = (0.034 + speedStat * 0.0028 + (selectedHero.category === 'slayer' ? 0.006 : 0))
          * (state.sprintUntil >= state.t ? 1.35 : 1) * terrain.speed;
        state.turnVel = state.turnVel * 0.72 + turnInput * 0.035;
        state.angle += state.turnVel;
        const sin = Math.sin(state.angle);
        const cos = Math.cos(state.angle);
        const inputScale = forwardInput && strafeInput ? 0.72 : 1;
        const ax = (sin * forwardInput + cos * strafeInput) * moveSpeed * inputScale;
        const ay = (cos * forwardInput - sin * strafeInput) * moveSpeed * inputScale;
        state.vx = state.vx * 0.78 + ax;
        state.vy = state.vy * 0.78 + ay;
        advanceExtinctionPlayer(state);
        if (state.operator && tickOperator(state)) setRunSnapshot(buildRunSnapshot(state));
        state.relayOperation = tickExtinctionRelayOperation(state.relayOperation, state);
        tickExtinctionFieldDirective(state);

        state.enemies = state.enemies.map((enemy, index) => {
          if (enemy.hp <= 0 || (state.assault?.pending && state.assault.pending.source === enemy.id)) return enemy;
          const sourceSlow = getExtinctionProtocolSpeedFactor(state, enemy) * getExtinctionDirectiveSpeedFactor(state, enemy);
          const slow = (state.scan > 0 ? 0.55 : 1) * sourceSlow;
          const pressure = enemy.kind === 'Sniper' ? 0.003 * sourceSlow : enemy.speed * 10.5 * slow * (1.05 - state.zone * 0.24);
          const orbit = enemy.kind === 'Sniper' ? Math.sin(state.t * 0.02 + index) * 0.025 : Math.sin(state.t * 0.014 + index) * 0.01;
          return state.assault ? approachExtinctionTarget(state, enemy, index, pressure, orbit)
            : advanceExtinctionPursuit(state, enemy, pressure, orbit);
        });
        const beforePhase = state.assault?.phase;
        if (state.assault) tickExtinctionAssault(state, triggerEnemyDrop);
        if (state.t % EXTINCTION_CONTACT_PERIOD === 0) {
          const pressure = extinctionContactPressure(state);
          if (pressure > 0 && !absorbExtinctionContact(state)) {
            const guarded = mitigateExtinctionProtocolDamage(state, pressure);
            const absorbed = Math.min(state.armor, Math.ceil(guarded * 0.5));
            state.armor -= absorbed;
            state.hp = Math.max(0, state.hp - Math.max(0, guarded - absorbed));
          }
        }
        if (state.t % 110 === 0) {
          const margin = getExtinctionMargin(state);
          if (margin?.damage) state.hp = Math.max(0, state.hp - margin.damage);
        }
        if (state.turret > 0 && state.t % 34 === 0) {
          const target = state.enemies
            .filter(enemy => enemy.hp > 0 && hasExtinctionSight(state, enemy))
            .sort((a, b) => projectWorld(a, state).dist - projectWorld(b, state).dist)[0];
          if (target) {
            damageExtinctionEnemy(state, target, 14, triggerEnemyDrop);
          }
        }
        if (state.hp > 0 && state.enemies.every(enemy => enemy.hp <= 0)) {
          const pendingBeacon = runMode === 'extraction'
            && state.wave <= EXTINCTION_BEACON_TARGET
            && state.loot.some(item => item.type === 'beacon' && item.wave === state.wave && !item.used);
          if (!canAdvanceExtinctionDirectiveWave(state)) {
            state.statusText = getExtinctionFieldDirectiveStatus(state, lang)?.text;
          } else if (pendingBeacon) {
            state.statusText = lang === 'fr'
              ? `Vague ${state.wave} nettoyée: rejoins la balise et utilise LOOT / E.`
              : `Wave ${state.wave} cleared: reach the beacon and use LOOT / E.`;
          } else {
            if (state.protocols) state.protocols.projectiles = [];
            const nextWave = state.wave + 1;
            if (runMode !== 'infestation' && state.enemies.some(enemy => enemy.kind === 'Champion de Trame')) {
              if (state.fieldOperation) {
                const opened = openNexusFieldReturn(state.fieldOperation, state);
                if (opened !== state.fieldOperation) {
                  state.fieldOperation = opened;
                  state.loot = state.loot.map(item => item.id === opened.markerId ? getNexusFieldReturnMarker(opened, lang) : item);
                  state.statusText = getNexusFieldObjective(opened, state, lang).detail;
                  setRunSnapshot(buildRunSnapshot(state));
                }
              } else finishRun('victory');
            } else if ((runMode === 'extraction' && nextWave >= 4) || (runMode === 'hunt' && state.wave >= 2) || (runMode === 'last_signal' && nextWave >= 5)) {
              state.enemies = buildEnemies(nextWave, true, state.arena);
              state.wave = nextWave;
              state.statusText = state.siege ? EXTINCTION_TITANS[runMode][lang]
                : lang === 'fr' ? 'Champion de Trame détecté.' : 'Thread Champion detected.';
            } else {
              state.wave = nextWave;
              state.enemies = buildEnemies(nextWave, runMode === 'hunt' && nextWave >= 3, state.arena);
              state.loot = [...state.loot.filter(item => !item.used), ...buildLoot(nextWave, state.arena)];
              state.statusText = lang === 'fr' ? `Vague ${nextWave} engagée.` : `Wave ${nextWave} engaged.`;
            }
          }
        }
        if (state.hp <= 0) finishRun('defeat');
        else if (runMode === 'infestation' && state.t >= EXTINCTION_INFESTATION_TARGET_FRAMES && canCompleteExtinctionFieldDirective(state)) finishRun('victory');
        // A player can cross a gate or switch between two HUD updates.
        const gateId = getExtinctionPassage(state)?.to.id || getExtinctionSwitch(state)?.id || null;
        const gateChanged = gateId !== (state.nearbyGateId || null);
        if (gateChanged) state.nearbyGateId = gateId;
        const cue = getExtinctionContactCue(state);
        const cueChanged = cue !== (state.contactCue || null);
        if (cueChanged) state.contactCue = cue;
        const huntCue = getExtinctionHuntLock(state)?.cue || null;
        const huntChanged = huntCue !== (state.huntCue || null);
        if (huntChanged) state.huntCue = huntCue;
        const circle = getExtinctionCircle(state);
        const circleChanged = circle !== (state.circle || null);
        if (circleChanged) state.circle = circle;
        const bonusTicks = (state.arena?.link?.expires ?? -1) - state.t;
        if (beforePhase !== state.assault?.phase || state.t % 18 === 0 || (state.assault && state.t % 6 === 0
          && (state.jumpVelocity || state.assault.boost || state.reloadPulse))
          || gateChanged || state.t === state.gateReadyAt || cueChanged || huntChanged || circleChanged
          || (bonusTicks >= 0 && bonusTicks % 60 === 0)
          || armed !== state.linkArmed || beforeTerrain !== state.arena || returning !== state.delivery?.returning
          || state.roleReadyAt === state.t || state.t % EXTINCTION_CONTACT_PERIOD === 0) {
          setRunSnapshot(buildRunSnapshot(state));
        }
      }

      ctx.save();
      if (state.screenShake > 0) {
        const dx = (Math.random() - 0.5) * state.screenShake;
        const dy = (Math.random() - 0.5) * state.screenShake;
        ctx.translate(dx, dy);
      }

      const margin = getExtinctionMargin(state);
      const alert = getExtinctionHazardAlert(state, margin, lang);
      const route = getExtinctionGuidance(state, lang);
      drawExtinctionWorld(ctx, state.phase === 'ready' ? preview : state, fpsBackdropRef.current, margin, alert, lang, route,
        fpsUseWebGL.current ? fpsRendererRef.current : null, selectedHero?.universe);
      if (margin?.damage) {
        ctx.fillStyle = `rgba(255,255,255,${Math.min(0.22, (0.64 - state.zone) * 0.5)})`;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = 'rgba(255,255,255,0.08)';
        for (let y = 0; y < canvas.height; y += 9) ctx.fillRect(0, y, canvas.width, 2);
      }

      drawExtinctionAimReticle(ctx, state, canvas.width, canvas.height, lang);
      drawExtinctionContactRing(ctx, state, canvas.width, canvas.height);

      if (state.hitMarkerTimer > 0) {
        ctx.strokeStyle = '#e74c3c';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(canvas.width / 2 - 8, canvas.height / 2 - 8);
        ctx.lineTo(canvas.width / 2 - 4, canvas.height / 2 - 4);
        ctx.moveTo(canvas.width / 2 + 8, canvas.height / 2 - 8);
        ctx.lineTo(canvas.width / 2 + 4, canvas.height / 2 - 4);
        ctx.moveTo(canvas.width / 2 - 8, canvas.height / 2 + 8);
        ctx.lineTo(canvas.width / 2 - 4, canvas.height / 2 + 4);
        ctx.moveTo(canvas.width / 2 + 8, canvas.height / 2 + 8);
        ctx.lineTo(canvas.width / 2 + 4, canvas.height / 2 + 4);
        ctx.stroke();
      }

      // Circular Scanning Radar Minimap
      const radar = sceneHudRef.current?.fpsRadar;
      const radX = radar?.x ?? canvas.width - 74;
      const radY = radar?.y ?? 104;
      const radR = radar?.radius ?? 42;
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = 'rgba(1, 10, 8, 0.72)';
      ctx.beginPath();
      ctx.arc(radX, radY, radR, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = '#39c5bb';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      const sweepAngle = (state.t * 0.046) % TAU;
      ctx.strokeStyle = 'rgba(57, 197, 187, 0.35)';
      ctx.beginPath();
      ctx.moveTo(radX, radY);
      ctx.lineTo(radX + Math.cos(sweepAngle) * radR, radY + Math.sin(sweepAngle) * radR);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(57, 197, 187, 0.16)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(radX, radY, radR * 0.5, 0, TAU);
      ctx.stroke();

      drawExtinctionHazardRadar(ctx, state, margin, { x: radX, y: radY, radius: radR });
      drawExtinctionRouteRadar(ctx, state, route, { x: radX, y: radY, radius: radR });
      state.enemies.forEach(enemy => {
        if (enemy.hp <= 0) return;
        const marker = getExtinctionRadarPoint(state, enemy, radR);
        if (!marker || marker.clamped) return;
        const plotX = radX + marker.x;
        const plotY = radY + marker.y;
        ctx.fillStyle = '#ff3b3b';
        ctx.beginPath();
        ctx.arc(plotX, plotY, 3, 0, TAU);
        ctx.fill();
      });

      ctx.fillStyle = '#39c5bb';
      ctx.beginPath();
      ctx.arc(radX, radY, 3.5, 0, TAU);
      ctx.fill();
      if (state.fieldOperation?.status === 'return') {
        drawNexusFieldRadarMarker(ctx, state.fieldOperation, state, { x: radX, y: radY, radius: radR });
      }
      drawExtinctionDirectiveMarkers(ctx, state, canvas.width, canvas.height, projectWorld, { x: radX, y: radY, radius: radR });
      ctx.restore();

      drawExtinctionProtocols(ctx, state, canvas.width, canvas.height, projectWorld, { ownerId: viewmodel.id, image: fpsProjectileRef.current });
      const handFrame = getExtinctionHandFrame(viewmodel, state);
      const sheet = fpsHandsRef.current;
      const handSource = sheet?.complete ? getExtinctionHandSourceRect(handFrame, sheet.naturalWidth, sheet.naturalHeight) : null;
      const handPlacement = getExtinctionHandPlacement(handSource, canvas.width, canvas.height, state, fpsViewLayoutRef.current);
      if (handSource && handPlacement) {
        if (fpsViewLayoutRef.current) fpsViewLayoutRef.current.placement = handPlacement;
        // Held views occupy measured HUD-free space. Camera shake still applies
        // to the world and aimed VFX, but cannot slide the view under a button.
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.drawImage(paletteSpriteImage(sheet, selectedHero), handSource.x, handSource.y, handSource.w, handSource.h,
          handPlacement.x, handPlacement.y, handPlacement.w, handPlacement.h);
        ctx.restore();
        if (state.muzzle && fpsProjectileRef.current?.complete && fpsProjectileRef.current.naturalWidth) {
          const projectileSheet = fpsProjectileRef.current;
          const effect = getExtinctionProjectilePlacement(projectileSheet.naturalWidth, projectileSheet.naturalHeight, canvas.width, canvas.height);
          if (effect) {
            ctx.globalAlpha = 0.88;
            ctx.drawImage(projectileSheet, 0, 0, projectileSheet.naturalWidth, projectileSheet.naturalHeight, effect.x, effect.y, effect.w, effect.h);
            ctx.globalAlpha = 1;
          }
        }
      } else {
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
        const heldView = drawCrossingBracer(ctx, selectedHero, state, canvas.width, canvas.height, fpsViewLayoutRef.current)
          || drawExtinctionSchematic(ctx, state, canvas.width, canvas.height, weaponProfile.color, fpsViewLayoutRef.current);
        if (fpsViewLayoutRef.current) fpsViewLayoutRef.current.placement = heldView?.placement || null;
        ctx.restore();
      }
      drawAssaultHud(ctx, state, canvas.width, canvas.height, lang, alert, sceneHudRef.current?.unitsPerCssPixel);
      drawExtinctionHazardAlert(ctx, alert,
        canvas.width, canvas.height, sceneHudRef.current?.unitsPerCssPixel);
      if (state.phase !== 'running') {
        const ended = state.phase === 'ended';
        const width = canvas.width, height = canvas.height;
        const inset = Math.min(32, width * 0.05);
        const lineWidth = width - 2 * inset;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        const shade = ctx.createLinearGradient(0, 0, 0, height);
        shade.addColorStop(0, 'rgba(2,9,19,0.12)');
        shade.addColorStop(0.55, 'rgba(2,9,19,0.16)');
        shade.addColorStop(0.85, 'rgba(2,9,19,0.90)');
        shade.addColorStop(1, '#020913');
        ctx.fillStyle = shade;
        ctx.fillRect(0, 0, width, height);
        ctx.textAlign = 'left';
        ctx.fillStyle = '#ffcf83';
        ctx.font = 'bold 17px "Share Tech Mono", monospace';
        ctx.fillText(ended ? 'A.R.C.A.' : (lang === 'fr' ? 'APERÇU DE LA ZONE' : 'ZONE PREVIEW'), inset, height - 95, lineWidth);
        ctx.fillStyle = '#fff5e5';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.fillText(ended ? (state.rewards?.title || (lang === 'fr' ? 'Fin de partie' : 'Run over')) : arena.name[lang], inset, height - 55, lineWidth);
        ctx.fillStyle = '#c3f6f5';
        ctx.font = '20px "Share Tech Mono", monospace';
        const caption = ended
          ? (lang === 'fr' ? 'Éliminations ' : 'Kills ') + state.kills + (lang === 'fr' ? ' · Vague ' : ' · Wave ')
            + state.wave + ' · ' + (state.rewards?.modeXp || 0) + ' XP'
          : objectives[runMode];
        ctx.fillText(caption, inset, height - 24, lineWidth);
      }
      ctx.restore();
      rafId = window.requestAnimationFrame(loop);
    };
    const loop = timestamp => {
      try { renderFrame(timestamp); } catch (error) {
        const state = stateRef.current;
        sceneInputsRef.current.clear();
        state.moveKeys = {};
        state.vx = 0; state.vy = 0; state.turnVel = 0;
        aimPointerRef.current = emptySceneAim();
        // A renderer failure is not a defeat or a reward-bearing completion.
        if (state.phase !== 'ended') state.phase = 'error';
        clearExtinctionProtocolEffects(state);
        setRuntimeError(error instanceof Error ? error.message : String(error));
        setRunSnapshot(buildRunSnapshot(state));
      }
    };
    loop();
    const onClockVisibilityChange = () => clock.reset();
    document.addEventListener('visibilitychange', onClockVisibilityChange);
    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onClockVisibilityChange);
      if (simulationClockRef.current === clock) simulationClockRef.current = null;
    };
  }, [arena, objectives, buildEnemies, buildLoot, buildRunSnapshot, finishRun, renderAttempt, getRunObjectiveText, lang, projectWorld, runMode, sceneHudRef, fpsViewLayoutRef, selectedHero, triggerEnemyDrop, universeFragments, weaponProfile.color, viewmodel]);


  const activateSignature = (slot) => {
    if (sessionPausedRef.current || intelRef.current) return false;
    const state = stateRef.current;
    const result = activateExtinctionProtocol(state, slot, { onKill: triggerEnemyDrop, lang });
    if (result.activated) {
      sound.playSfx(slot === 'defense' ? 'shield' : slot === 'simple' ? 'confirm' : 'special');
      setRunSnapshot(buildRunSnapshot(state));
    }
    return result.activated;
  };

  const fire = () => {
    if (sessionPausedRef.current || intelRef.current) return;
    const state = stateRef.current;
    if (state.phase !== 'running') return;
    if (state.protocols?.profile?.actions.simple && state.weapon?.type === 'pistol') {
      activateSignature('simple');
      return;
    }
    const role = roleProfile[selectedHero?.category] || roleProfile.marine;
    const outcome = fireExtinctionPickupWeapon(state, { onKill: triggerEnemyDrop, damageMultiplier: role.dmg, lang });
    if (outcome.fired) sound.playSfx(outcome.reason === 'blocked' ? 'shield' : 'confirm');
    if (outcome.fired || outcome.reason === 'ammo') setRunSnapshot(buildRunSnapshot(state));
  };

  const reload = () => {
    if (sessionPausedRef.current || intelRef.current) return;
    const state = stateRef.current;
    if (state.phase !== 'running' || state.reloadPulse > 0) return;
    if (state.weapon?.type === 'pistol' && state.weapon.resource === 'cooldown') return;
    const weapon = state.weapon || { ammo: state.ammo || 0, maxAmmo: state.maxAmmo || 24 };
    const needed = Math.max(0, weapon.maxAmmo - weapon.ammo);
    const loaded = Math.min(needed, state.reserveAmmo || 0);
    if (loaded <= 0) {
      state.statusText = needed <= 0
        ? (lang === 'fr' ? 'Chargeur déjà plein.' : 'Magazine already full.')
        : (lang === 'fr' ? 'Réserve vide: trouve des munitions.' : 'Reserve empty: find ammunition.');
      return;
    }
    weapon.ammo += loaded;
    state.weapon = weapon;
    state.ammo = weapon.ammo;
    state.reserveAmmo -= loaded;
    state.reloadPulse = 36;
    state.statusText = lang === 'fr' ? `Recharge: +${loaded}.` : `Reloaded: +${loaded}.`;
    sound.playSfx('coin');
  };

  const restorePersonalKit = () => {
    if (sessionPausedRef.current || intelRef.current || !holsterExtinctionFieldWeapon(stateRef.current)) return;
    const stored = getExtinctionFieldWeaponReadout(stateRef.current);
    stateRef.current.statusText = lang === 'fr'
      ? `Kit personnel repris. ${stored.name} rangé : ${stored.ammo} + ${stored.reserveAmmo} en réserve. B pour le reprendre.`
      : `Personal kit restored. ${stored.name} stowed: ${stored.ammo} + ${stored.reserveAmmo} reserve. B to retrieve it.`;
    setRunSnapshot(buildRunSnapshot(stateRef.current));
  };

  const restoreFieldWeapon = () => {
    if (sessionPausedRef.current || intelRef.current || !restoreExtinctionFieldWeapon(stateRef.current)) return;
    const state = stateRef.current;
    state.statusText = lang === 'fr'
      ? `${state.weapon.name} repris : ${state.ammo} + ${state.reserveAmmo} en réserve. V pour retrouver le kit personnel.`
      : `${state.weapon.name} retrieved: ${state.ammo} + ${state.reserveAmmo} reserve. V to restore the personal kit.`;
    setRunSnapshot(buildRunSnapshot(stateRef.current));
  };

  const markHuntTarget = () => {
    if (sessionPausedRef.current || intelRef.current) return;
    const state = stateRef.current, outcome = markExtinctionHuntTarget(state, { lang });
    // The live cue changes as the player turns. Don't pin an old direction
    // or an expired mark in the persistent notification line.
    if (outcome.activated) {
      state.statusText = null;
      sound.playSfx('confirm');
    }
    setRunSnapshot(buildRunSnapshot(state));
  };

  const setMoveKey = useCallback((key, active, source = `virtual:${key}`) => {
    const state = stateRef.current;
    if (active && (sessionPausedRef.current || intelRef.current || state.phase !== 'running')) return;
    if (active) sceneInputsRef.current.hold(source, key); else sceneInputsRef.current.release(source);
    state.moveKeys = sceneInputsRef.current.snapshot();
  }, []);
  const setVirtualMove = useCallback((source, key, active) => setMoveKey(key, active, source), [setMoveKey]);

  const jump = () => {
    if (sessionPausedRef.current || intelRef.current || document.hidden) return;
    const state = stateRef.current;
    const jumped = state.assault ? jumpExtinctionAssault(state) : jumpExtinction(state);
    if (jumped) setRunSnapshot(buildRunSnapshot(state));
  };

  const activateRoleSkill = event => {
    if (sessionPausedRef.current || intelRef.current || event?.repeat || document.hidden) return;
    const state = stateRef.current;
    if (state.phase !== 'running') return;
    if (state.skillCooldown > 0) {
      state.statusText = lang === 'fr'
        ? `Capacité disponible dans ${Math.ceil(state.skillCooldown / 60)} s.`
        : `Ability ready in ${Math.ceil(state.skillCooldown / 60)}s.`;
      return;
    }
    if (activateExtinctionRole(state, lang)) {
      state.roleReadyAt = state.t + state.skillCooldown;
      sound.playSfx('special');
    }
    setRunSnapshot(buildRunSnapshot(state));
  };

  const pressConsoleKey = (key, revision) => {
    if (sessionPausedRef.current || intelRef.current || document.hidden) return;
    const state = stateRef.current;
    const action = operate(state, key, revision);
    if (!action) return;
    if (action === 'sync') state.statusText = lang === 'fr' ? 'J1 · confirme avec E ou Loot.' : 'P1 · confirm with E or Loot.';
    if (action !== 'miss') sound.playSfx(action === 'support' ? 'special' : 'confirm');
    setRunSnapshot(buildRunSnapshot(state));
  };

  const collectLoot = (event) => {
    if (sessionPausedRef.current || intelRef.current) return;
    const state = stateRef.current;
    if (state.phase !== 'running') return;
    const item = getExtinctionLootTarget(state);
    if (!item) {
      const passage = getExtinctionPassage(state);
      const control = getExtinctionSwitch(state);
      const objective = getExtinctionDirectiveTarget(state, lang);
      if (control && !objective) {
        if (event?.repeat || !openExtinctionShutter(state)) return;
        state.statusText = lang === 'fr' ? `Porte ${control.number} ouverte pour cette partie.` : `Door ${control.number} open for this run.`;
        sound.playSfx('confirm');
        setRunSnapshot(buildRunSnapshot(state));
        return;
      }
      if (passage && !objective) {
        if (event?.repeat || !crossExtinctionPassage(state)) return;
        state.statusText = lang === 'fr'
          ? `Sortie ${passage.to.id} · face au centre. Retour dans 4 s.`
          : `Exit ${passage.to.id} · facing centre. Return in 4 s.`;
        sound.playSfx('confirm');
        setRunSnapshot(buildRunSnapshot(state));
        return;
      }
      const directive = interactExtinctionFieldDirective(state, { lang });
      state.statusText = directive.feedback || (lang === 'fr' ? 'Aucun objet à portée.' : 'No nearby item.');
      if (directive.activated) sound.playSfx('confirm');
      setRunSnapshot(buildRunSnapshot(state));
      return;
    }
    const fieldReturn = interactNexusFieldReturn(state.fieldOperation, state, item, { lang });
    if (fieldReturn.handled) {
      state.fieldOperation = fieldReturn.operation;
      state.statusText = fieldReturn.feedback;
      if (fieldReturn.completed) {
        item.used = true;
        finishRun('victory');
      } else setRunSnapshot(buildRunSnapshot(state));
      return;
    }
    if (state.operator && item.type === 'beacon') {
      if (event?.repeat) return;
      if (callOperator(state, item)) {
        state.statusText = lang === 'fr' ? 'J1 reste à portée · J2 reproduit le signal.' : 'P1 stay close · P2 match the signal.';
        setRunSnapshot(buildRunSnapshot(state));
        return;
      }
    }
    const relay = interactExtinctionRelayOperation(state.relayOperation, state, item, { lang });
    state.relayOperation = relay.operation;
    if (relay.handled && !relay.allowCollect) {
      state.statusText = relay.feedback;
      setRunSnapshot(buildRunSnapshot(state));
      return;
    }
    const equipment = item.type === 'weapon' ? equipExtinctionFieldPickup(state, item.weaponData) : null;
    if (equipment && !equipment.equipped) {
      state.statusText = lang === 'fr' ? 'Impossible de prendre cette arme maintenant ; elle reste au sol.' : 'This weapon cannot be equipped now; it stays on the ground.';
      setRunSnapshot(buildRunSnapshot(state));
      return;
    }
    item.used = true;
    if (item.type === 'normal') {
      if (item.effect === 'heal') {
        state.hp = Math.min(state.maxHp, state.hp + 24);
      } else {
        const ammoGain = (state.weapon?.maxAmmo || state.maxAmmo || 24) * 2;
        state.reserveAmmo = Math.min((state.weapon?.maxAmmo || 24) * 5, (state.reserveAmmo || 0) + ammoGain);
      }
      state.reloadPulse = Math.max(state.reloadPulse || 0, 10);
    } else if (item.type === 'summon') {
      state.turret = Math.max(state.turret, 500);
    } else if (item.type === 'ultimate') {
      state.enemies.forEach(enemy => {
        damageExtinctionEnemy(state, enemy, 95, triggerEnemyDrop);
      });
    } else if (item.type === 'weapon') {
      sound.playSfx('levelup');
    } else if (item.type === 'beacon') {
      state.beaconsStabilized = Math.min(EXTINCTION_BEACON_TARGET, (state.beaconsStabilized || 0) + 1);
      state.statusText = lang === 'fr'
        ? `Balise ${item.wave} stabilisée (${state.beaconsStabilized}/${EXTINCTION_BEACON_TARGET}).`
        : `Beacon ${item.wave} stabilized (${state.beaconsStabilized}/${EXTINCTION_BEACON_TARGET}).`;
    }
    if (item.type !== 'beacon') {
      state.statusText = equipment?.replacedWeaponName
        ? (lang === 'fr' ? `${equipment.weaponName} récupéré ; remplace ${equipment.replacedWeaponName}. Un seul emplacement de terrain.`
          : `${equipment.weaponName} collected; replaces ${equipment.replacedWeaponName}. One field-weapon slot.`)
        : (lang === 'fr' ? `${item.label} récupéré.` : `${item.label} collected.`);
    }
    sound.playSfx(item.type === 'ultimate' ? 'special' : 'coin');
    setRunSnapshot(buildRunSnapshot(state));
  };

  const beginCanvasAim = (event) => {
    if (sessionPausedRef.current || intelRef.current || stateRef.current.phase !== 'running') return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (aimPointerRef.current.active) return;
    aimPointerRef.current = { ...emptySceneAim(), active: true, pointerId: event.pointerId, x: event.clientX, startX: event.clientX };
    event.currentTarget.focus({ preventScroll: true });
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const moveCanvasAim = event => {
    if (sessionPausedRef.current || intelRef.current || stateRef.current.phase !== 'running') return;
    const deltaX = advanceSceneAim(aimPointerRef.current, event.pointerId, event.clientX);
    stateRef.current.angle += deltaX * 0.008;
  };

  const endCanvasAim = (event) => {
    const pointer = aimPointerRef.current;
    if (pointer.pointerId !== event.pointerId) return;
    pointer.active = false;
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  };

  const cancelCanvasAim = event => {
    if (event && aimPointerRef.current.pointerId !== event.pointerId) return;
    // Lost capture after a deliberate pointerup preserves the drag suppression.
    if (event?.type === 'lostpointercapture' && !aimPointerRef.current.active) return;
    aimPointerRef.current = { ...emptySceneAim(), moved: true };
  };

  const handleCanvasFire = () => {
    if (aimPointerRef.current.moved) {
      aimPointerRef.current.moved = false;
      return;
    }
    fire();
  };

  useEffect(() => {
    const onKeyDown = (event) => {
      if (sessionPausedRef.current || intelRef.current || stateRef.current.phase !== 'running') return;
      if (event.defaultPrevented || ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target?.tagName) || event.target?.isContentEditable || event.target?.closest?.('input, textarea, select, [contenteditable="true"]')) return;
      if ([' ', 'Enter'].includes(event.key) && event.target?.closest?.('button, [role="button"]')) return;
      if (event.key === 'Enter' && event.target?.closest?.('a[href]')) return;
      const key = event.key.toLowerCase();
      if (stateRef.current.operator && !event.altKey && !event.ctrlKey && !event.metaKey) {
        const channel = operatorKeys.indexOf(key.toUpperCase());
        if (channel >= 0) {
          event.preventDefault();
          if (!event.repeat) pressConsoleKey(channel, stateRef.current.operator.revision);
          return;
        }
      }
      // Cleared movement requires a fresh press; keep the existing fire and
      // discrete-action repeat behavior below unchanged.
      if (event.repeat && ['w', 'z', 'arrowup', 's', 'arrowdown', 'a', 'q', 'd', 'arrowleft', 'arrowright'].includes(key)) {
        event.preventDefault();
        return;
      }
      if (key === 'w' || key === 'z' || key === 'arrowup') {
        setMoveKey('forward', true, `keyboard:${event.code || key}`);
        event.preventDefault();
      } else if (key === 's' || key === 'arrowdown') {
        setMoveKey('back', true, `keyboard:${event.code || key}`);
        event.preventDefault();
      } else if (key === 'a' || key === 'q') {
        setMoveKey('strafeLeft', true, `keyboard:${event.code || key}`);
        event.preventDefault();
      } else if (key === 'd') {
        setMoveKey('strafeRight', true, `keyboard:${event.code || key}`);
        event.preventDefault();
      } else if (key === 'arrowleft') {
        setMoveKey('turnLeft', true, `keyboard:${event.code || key}`);
        event.preventDefault();
      } else if (key === 'arrowright') {
        setMoveKey('turnRight', true, `keyboard:${event.code || key}`);
        event.preventDefault();
      } else if (key === ' ' || key === 'enter') {
        fire();
        event.preventDefault();
      } else if (key === 'r') {
        reload();
        event.preventDefault();
      } else if (key === 'e') {
        collectLoot(event);
        event.preventDefault();
      } else if (['f', 'c', 'x'].includes(key)) {
        if (!event.repeat) activateSignature({ f: 'secondary', c: 'defense', x: 'special' }[key]);
        event.preventDefault();
      } else if (key === 'v') {
        if (!event.repeat) restorePersonalKit();
        event.preventDefault();
      } else if (key === 'b') {
        if (!event.repeat) restoreFieldWeapon();
        event.preventDefault();
      } else if (key === 't') {
        if (!event.repeat) markHuntTarget();
        event.preventDefault();
      } else if (key === 'j' && !event.ctrlKey && !event.metaKey && !event.altKey) {
        if (!event.repeat) jump();
        event.preventDefault();
      } else if (key === 'shift') {
        activateRoleSkill(event);
        event.preventDefault();
      }
    };
    const onKeyUp = (event) => {
      // Release the recorded physical owner even if the character or focused
      // element changed after keydown. Other keyboard/touch owners stay held.
      sceneInputsRef.current.release(`keyboard:${event.code || event.key.toLowerCase()}`);
      stateRef.current.moveKeys = sceneInputsRef.current.snapshot();
    };
    const clearMovement = () => {
      const state = stateRef.current;
      sceneInputsRef.current.clear();
      state.moveKeys = {};
      state.vx = 0;
      state.vy = 0;
      state.turnVel = 0;
      aimPointerRef.current = emptySceneAim();
    };
    const onVisibilityChange = () => { if (document.hidden) clearMovement(); };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', clearMovement);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', clearMovement);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  });

  const acknowledgeRun = () => {
    if (stateRef.current.phase !== 'ended') return;
    stateRef.current.phase = 'ready'; stateRef.current.rewards = null; stateRef.current.result = null;
    stateRef.current.operator = null;
    setRunSnapshot(buildRunSnapshot(stateRef.current)); onSessionEnd?.({ reason: 'acknowledged' });
  };
  useModalDialog({ open: runSnapshot.phase === 'ended' && !runtimeError, overlayRef: resultRef, dialogRef: resultRef, initialFocusRef: continueRef, onClose: () => {} });
  const recoverRun = () => {
    if (canvasRef.current) canvasRef.current.setAttribute('width', String(canvasRef.current.width));
    if (stateRef.current.phase === 'ended') { setRuntimeError(null); setRenderAttempt(value => value + 1); return; }
    stateRef.current.phase = 'ready'; stateRef.current.rewards = null; stateRef.current.result = null;
    stateRef.current.operator = null;
    stateRef.current.relayOperation = null; stateRef.current.relaySummary = null;
    stateRef.current.fieldDirective = null; stateRef.current.directiveSummary = null; stateRef.current.personalKit = null;
    clearExtinctionFieldEquipment(stateRef.current);
    clearNexusFieldOperation(stateRef.current); stateRef.current.fieldSummary = null;
    clearExtinctionProtocolEffects(stateRef.current);
    setRuntimeError(null); setRunSnapshot(buildRunSnapshot(stateRef.current));
    setRenderAttempt(value => value + 1); onSessionEnd?.({ reason: 'error' });
  };
  const activeSignature = stateRef.current.phase === 'running' ? stateRef.current.protocols?.profile : signatureProfile;
  const runActive = runSnapshot.phase === 'running';
  const runEnded = runSnapshot.phase === 'ended';
  const primaryAim = runSnapshot.primaryAim;
  const personalKitReadout = (() => {
    const ticks = Math.max(0, Number(runSnapshot.signatureCooldowns?.simple) || 0);
    const seconds = (Math.ceil(ticks / 6) / 10).toFixed(1);
    const remaining = lang === 'fr' ? seconds.replace('.', ',') : seconds;
    const paused = sessionPaused || intelOpen;
    return {
      label: paused ? 'KIT · PAUSE' : ticks > 0 ? `KIT · ${remaining}s` : lang === 'fr' ? 'KIT · PRÊT' : 'KIT · READY',
      description: `${runSnapshot.weaponName || weaponProfile.name}. ${paused
        ? (lang === 'fr' ? 'Action principale en pause.' : 'Primary action paused.')
        : ticks > 0 ? (lang === 'fr' ? `Action principale disponible dans ${remaining} s.` : `Primary action ready in ${remaining} s.`)
          : (lang === 'fr' ? 'Action principale prête.' : 'Primary action ready.')}`
    };
  })();

  const encounter = (titanEnabled ? EXTINCTION_TITANS : EXTINCTION_WARDENS)[runMode];
  const wardenBrief = (
    <div className="extinction-warden-brief" data-fps-warden={runMode}
      style={{ '--warden-color': encounter.color }}>
      <strong>{encounter[lang]}</strong>
      {titanEnabled && <div className="extinction-titan-dossier">
        <TitanPortrait mode={runMode} />
        <span><b>{encounter.world}</b><br />{encounter.hint[lang]}</span>
      </div>}
      <span>{titanEnabled ? (lang === 'fr'
        ? 'Chaque prisme central protège le Titan de 15 % des dégâts. Tire sur les triangles cyan ou frappe le sol. Leur destruction électrise le sol contre les ennemis. Esquive une attaque du Titan pour infliger ×1,5 pendant 2 s.'
        : 'Each centre prism absorbs 15% of Titan damage. Shoot the cyan triangles or slam. Destroying them electrifies the floor against enemies. Dodge a Titan attack for ×1.5 damage for 2s.') : encounter.hint[lang]}</span>
      {arena.localMode && <span className="extinction-breach-brief">{extinctionBreachBrief(arena, lang)}</span>}
      {extinctionWardBrief(arena, lang).map(c => <small key={c.number}>
        <b>{c.number} · {c.label}</b> · {c.effect}
      </small>)}
    </div>
  );
  const fpsRendering = fpsView === 'webgl' && fpsStatus === 'ready' ? 'webgl' : 'classic';
  const renderingOptions = (
    <label className="extinction-destination">
      <strong>{lang === 'fr' ? 'Rendu du terrain' : 'Arena rendering'}</strong>
      <select value={fpsView} data-fps-renderer="" aria-label={lang === 'fr' ? 'Rendu du terrain' : 'Arena rendering'}
        onChange={event => {
          const value = event.target.value;
          setFpsView(value);
          try { localStorage.setItem('mb.extinction.renderer', value); } catch { /* Session only */ }
        }}>
        <option value="classic">{lang === 'fr' ? 'Classique · Canvas' : 'Classic · Canvas'}</option>
        <option value="webgl">{lang === 'fr' ? '3D · WebGL et lumières dynamiques' : '3D · WebGL and dynamic lighting'}</option>
      </select>
      {fpsView === 'webgl' && fpsStatus !== 'ready' && <small role="status">{
        fpsStatus === 'failed'
          ? (lang === 'fr' ? 'WebGL indisponible. Rendu classique actif.' : 'WebGL unavailable. Classic rendering active.')
          : fpsStatus === 'lost'
            ? (lang === 'fr' ? 'Rendu classique actif en attendant la restauration de WebGL.' : 'Classic rendering active until WebGL recovers.')
            : (lang === 'fr' ? 'Activation 3D à la prochaine image.' : 'Enabling 3D on the next frame.')
      }</small>}
    </label>
  );

  return (
    <div data-viewmodel={viewmodel.id} data-fps-bracer={fieldSuit?.id} data-fps-mode={runMode} data-fps-rendering={fpsRendering} data-fps-status={fpsStatus} style={{ '--fps-accent': arena.accent }} className={`glass-panel nexus-play-panel extinction-panel ${runActive || runEnded ? 'extinction-panel-active' : ''} ${hudTheme ? 'game-hud-themed-interface' : ''}`}>
      <GameHudThemeLayer theme={hudTheme} mode="fps" />
      <ImmersiveDrawer open={Boolean(runtimeError)} onClose={recoverRun} lang={lang} title={lang === 'fr' ? 'Affichage Extinction interrompu' : 'Extinction display interrupted'}>
        <p>{lang === 'fr' ? 'La simulation est arrêtée. Cet incident n’attribue aucune récompense supplémentaire. Retourne à la préparation pour relancer une run.' : 'The simulation has stopped. This incident grants no additional rewards. Return to preparation to start a new run.'}</p>
        <button type="button" className="btn-retro" onClick={recoverRun}>{lang === 'fr' ? 'RETOUR À LA PRÉPARATION' : 'BACK TO PREPARATION'}</button>
        <details><summary>{lang === 'fr' ? 'Diagnostic technique' : 'Technical details'}</summary><pre>{runtimeError}</pre></details>
      </ImmersiveDrawer>
      <ImmersiveDrawer open={intelOpen} onClose={() => setIntelOpen(false)} lang={lang} title={lang === 'fr' ? 'Directive et commandes' : 'Directive and controls'}>
        <p>{objectives[runMode]}</p>
        {runActive && renderingOptions}
        {runActive && runSnapshot.assault && <>
          {wardenBrief}
          <p>{lang === 'fr'
            ? 'Ripostes · La flèche désigne la menace. Décale-toi hors du couloir, en diagonale pour la cisaille. Saute à la fin du décompte des ondes. Un pylône bloque aussi une attaque. Éliminer le tireur interrompt la charge.'
            : 'Counterfire · The arrow points to the attacker. Strafe out of lanes, move diagonally out of a shear and jump at the end of a pulse countdown. A pylon blocks attacks. Defeat the attacker to interrupt the charge.'}</p>
          <p>{lang === 'fr'
            ? 'J · Saute, appuie à nouveau pour monter, puis une troisième fois pour frapper le sol. La frappe atteint les cibles visibles à trois mètres. Au-dessus d’un mètre, tu évites les dégâts de contact.'
            : 'J · Jump, press again to boost, then a third time to slam down. The slam hits visible targets within three metres. Above one metre, you evade contact damage.'}</p>
          <p>{lang === 'fr'
            ? 'Champion · À mi-vie, détruis ses trois drones pour briser le bouclier. À la rupture, prépare un saut contre l’onde.'
            : 'Champion · At half health destroy its three drones to break the shield. Prepare to jump over the pulse when it breaks.'}</p>
          <p data-assault-score>{lang === 'fr' ? 'Esquives' : 'Dodges'} {runSnapshot.assault.dodges}
            {' · '}{lang === 'fr' ? 'Interruptions' : 'Interrupts'} {runSnapshot.assault.interrupts}
            {' · '}{lang === 'fr' ? 'Frappes au sol' : 'Slams'} {runSnapshot.assault.slammed}</p>
        </>}
        {runSnapshot.operator && <><p>{duoBrief(lang)}</p><p>{duoSupport(lang)}</p></>}
        {intelOpen && <ExtinctionArenaPlan arena={runActive ? stateRef.current.arena : arena} lang={lang} state={stateRef.current}
          onGuide={choice => selectExtinctionGuidance(stateRef.current, choice)} />}
        <p><strong>{lang === 'fr' ? 'Maj · ' : 'Shift · '}{getExtinctionRole(selectedHero?.category).name[lang]}</strong> · {describeExtinctionRole(selectedHero?.category, lang)}</p>
        <p>{lang === 'fr'
          ? 'Quand PARER apparaît, active ton rôle avec Maj ou le bouton PARER pour bloquer le prochain contact. En recharge, éloigne-toi ou passe derrière un pylône. Les failles restent à esquiver avec J.'
          : 'When PARRY appears, activate your role with Shift or tap PARRY to block the next contact. During cooldown, move away or get behind a pillar. Jump over rifts with J.'}</p>
        {runSnapshot.objectiveText && <p data-extinction-current-objective>{runSnapshot.objectiveText}</p>}
        {runSnapshot.titanText && <p className="extinction-titan-status">{runSnapshot.titanText}</p>}
        {runSnapshot.breachText && <p className="extinction-breach-brief">{runSnapshot.breachText}</p>}
        {runSnapshot.fieldWeapon && <p data-field-weapon-details>{lang === 'fr' ? 'Arme rangée' : 'Stowed weapon'} : {runSnapshot.fieldWeapon.name}
          {' · '}{runSnapshot.fieldWeapon.ammo}/{runSnapshot.fieldWeapon.maxAmmo}{' · '}{lang === 'fr' ? 'réserve' : 'reserve'} {runSnapshot.fieldWeapon.reserveAmmo}
          {' · B · '}{lang === 'fr' ? 'reprendre' : 'retrieve'}</p>}
        {runSnapshot.fieldObjective && <p>{runSnapshot.fieldObjective.title} · {runSnapshot.fieldObjective.detail}</p>}
        {runSnapshot.directive && <div data-directive-details={runSnapshot.directive.id}>
          <p><strong data-directive-title>{runSnapshot.directive.title}</strong> · <span data-directive-count>{runSnapshot.directive.completed}/{runSnapshot.directive.required}</span></p>
          <p data-directive-text>{runSnapshot.directive.text}</p>
          <p>{runSnapshot.directive.rule}</p>
        </div>}
        {runSnapshot.relay?.status !== 'disabled' && runSnapshot.relay && <p>{lang === 'fr' ? 'Relais sous pression : active chaque balise avec E / LOOT, reste dans son périmètre pendant trois secondes actives, puis utilise E / LOOT pour la stabiliser. Sortir du périmètre suspend la synchronisation.' : 'Relays under pressure: activate each beacon with E / LOOT, stay inside its perimeter for three active seconds, then use E / LOOT to secure it. Leaving the perimeter suspends synchronization.'}</p>}
        <p>{lang === 'fr' ? 'La vue suit ton kit et les armes ramassées. Certaines signatures utilisent une vue schématique.' : 'The view follows your kit and pickup weapons. Some signatures use a schematic view.'}</p>
        {primaryAim && <p data-fps-aim-details>{primaryAim.name} · {primaryAim.detail}</p>}
        <p>{lang === 'fr' ? 'Le réticule suit l’action tenue : crochets au contact, anneau pour un projectile, coins pour le contrôle et flèches pour un déplacement. Le bouton principal précise la portée ou l’obstacle. Anticipe les mouvements : une ligne de tir ne garantit pas l’impact d’un projectile.' : 'The reticle follows the held action: brackets for contact, a ring for a projectile, corners for control and arrows for movement. The primary button describes reach or the obstacle. Lead movement: a shot line does not guarantee a projectile impact.'}</p>
        {getExtinctionPickupBrief(runSnapshot.weaponType, lang) && <p data-fps-pickup-brief={runSnapshot.weaponType}>{getExtinctionPickupBrief(runSnapshot.weaponType, lang)}</p>}
        <p>{lang === 'fr'
          ? 'Marge Blanche · Le cercle jaune annonce la compression. Reste dans le cercle bleu ou sur un objectif actif pour éviter les dégâts de la Marge. Les failles orange explosent à la fin du compte à rebours, même à couvert. La flèche indique la direction de sortie par rapport à ton regard.'
          : 'White Margin · The yellow ring warns of compression. Stay in the blue circle or on an active field objective to avoid Margin damage. Orange rifts burst when the timer runs out, even inside shelter. The arrow shows the way out relative to your view.'}</p>
        <p>{lang === 'fr'
          ? 'J · Saute par-dessus les barrières basses ou à l’alerte SAUTE pour esquiver une faille. Les pylônes bloquent le passage et la vue. Pour réussir le circuit aérien, avance sur chaque dalle cyan depuis le départ et franchis sa barrière. Les trois dalles vertes te rapportent 25 points d’armure pour cette partie.'
          : 'J · Jump over low barriers or at the JUMP signal to dodge a rift. Pylons block movement and sight. For the air circuit, approach each cyan pad from the starting side and clear its rail. Turn all three pads green to gain 25 armor for this run.'}</p>
        <p>{runSnapshot.statusText}</p>
        <p>{lang === 'fr' ? 'ZQSD/WASD : déplacement. Flèches gauche/droite : tourner. Glisser sur la vue : viser. Toucher la vue ou Espace : tirer. R : recharger. E : récupérer un objet. Maj : capacité de rôle.' : 'WASD: movement. Left/right arrows: turn. Drag the view: aim. Tap the view or Space: fire. R: reload. E: collect an item. Shift: role ability.'}</p>
        <p>{lang === 'fr' ? 'F : secondaire. C : défense. X : ultime chargé. V : ranger l’arme de terrain et reprendre le kit personnel. B : reprendre l’arme rangée avec son chargeur, sa réserve et la recharge restante. Un nouveau ramassage remplace cette arme ; elle reste dans cette partie. T : marquer le Champion dans la variante de chasse. Les repères jaunes au radar indiquent les objectifs ; le haut du radar suit la direction du regard.' : 'F: secondary. C: defense. X: charged ultimate. V: stow the field weapon and restore the personal kit. B: retrieve the stored weapon with its magazine, reserve and remaining reload. A new pickup replaces that weapon; it stays in this run. T: mark the Champion in the hunt variant. Yellow radar markers identify objectives; radar up follows the viewing direction.'}</p>
        {getExtinctionProtocolBrief(signatureProfile?.actions.secondary, lang) && <p>{getExtinctionProtocolBrief(signatureProfile.actions.secondary, lang)}</p>}
        <p>{lang === 'fr' ? 'Format paysage conseillé. Les boutons de déplacement fonctionnent aussi avec Espace ou Entrée maintenus.' : 'Landscape recommended. Movement buttons also work by holding Space or Enter.'}</p>
        <p>{lang === 'fr' ? 'La simulation est suspendue pendant la consultation. Fermer ce terminal ne relance aucune commande maintenue.' : 'Simulation is paused while you read. Closing this terminal does not resume held commands.'}</p>
      </ImmersiveDrawer>
      <div className="nexus-play-copy">
        <div className="extinction-setup-copy">
          <div className="portal-focus-kicker">{lang === 'fr' ? 'ZONE D’EXTINCTION / FPS ROYALE' : 'EXTINCTION ZONE / FPS ROYALE'}</div>
          <h3>{lang === 'fr' ? 'Zone d’Extinction' : 'Extinction Zone'}</h3>
          <p>
            {lang === 'fr'
              ? 'La Marge Blanche se referme sur les Trames instables. Choisis ta signature et termine chaque simulation de l’A.R.C.A. pour protéger la Cité-Mosaïque.'
              : 'The White Margin is closing in on unstable Threads. Pick a signature and complete each A.R.C.A. simulation to protect Mosaic City.'}
          </p>
          <div className="extinction-variant-score">
            <span>{lang === 'fr' ? 'Variantes remportées' : 'Variants won'}</span>
            <strong>{wonVariants.length} / {EXTINCTION_VARIANTS.length} · {wonVariants.length * 100 / EXTINCTION_VARIANTS.length}{lang === 'fr' ? ' %' : '%'}</strong>
          </div>
          <div className="extinction-mode-options" role="group" aria-label={lang === 'fr' ? 'Variantes de la Zone d’Extinction' : 'Extinction Zone variants'}>
            {[
              ['extraction', duoEnabled ? 'Extraction en binôme' : 'Solo Extraction', duoEnabled ? 'Duo Extraction' : 'Solo Extraction'], ['last_signal', 'Dernier Signal', 'Last Signal'],
              ['infestation', 'Infestation', 'Infestation'], ['hunt', 'Chasse au Champion', 'Champion Hunt']
            ].map(([id, fr, en]) => <button key={id} type="button" aria-pressed={runMode === id}
              data-variant={id} data-won={wonVariants.includes(id)} disabled={runActive || runEnded}
              onClick={() => { setRunMode(id); setDirectiveEnabled(false); if (id !== 'extraction') setFieldEnabled(false); }}>
              <strong>{lang === 'fr' ? fr : en}</strong>
              <small>{objectives[id]}</small>
              <span>{wonVariants.includes(id) ? (lang === 'fr' ? '✓ Victoire' : '✓ Won') : (lang === 'fr' ? 'À valider' : 'To complete')}</span>
            </button>)}
          </div>
          {!runActive && !runEnded && <>
            {renderingOptions}
            <label className="extinction-destination">
              <strong>{lang === 'fr' ? 'Pression tactique' : 'Tactical pressure'}</strong>
              <select data-fps-assault="" value={assaultLevel} onChange={event => setAssaultLevel(event.target.value)}>
                <option value="patrol">{lang === 'fr' ? 'Patrouille · Contact seul' : 'Patrol · Contact only'}</option>
                <option value="standard">{lang === 'fr' ? 'Assaut · Ripostes et double saut' : 'Assault · Counterfire and double jump'}</option>
                <option value="veteran">{lang === 'fr' ? 'Vétéran · Ripostes accélérées' : 'Veteran · Faster counterfire'}</option>
              </select>
              <small>{assaultLevel === 'patrol'
                ? (lang === 'fr' ? 'Règles initiales avec failles et bouclier du Champion.' : 'Original rules with rifts and a shielded Champion.')
                : (lang === 'fr' ? 'Sors des zones de tir. J pour sauter, J pour monter, J pour frapper le sol.' : 'Clear incoming fire. J to jump, J to boost, J to slam.')}
                {assaultLevel === 'veteran' && (lang === 'fr' ? ' Dégâts des ripostes +50 %.' : ' Counterfire damage +50%.')}</small>
            </label>
            {assaultLevel !== 'patrol' && <label className="extinction-destination">
              <strong>{lang === 'fr' ? 'Adversaire' : 'Opponent'}</strong>
              <select data-fps-encounter="" value={titanSelected ? 'titan' : 'warden'}
                onChange={event => setTitanSelected(event.target.value === 'titan')}>
                <option value="warden">{EXTINCTION_WARDENS[runMode][lang]}</option>
                <option value="titan">Titan · {EXTINCTION_TITANS[runMode][lang]}</option>
              </select>
              <small>{lang === 'fr' ? 'Titan · terrain évolutif, quatre prismes destructibles.' : 'Titan · shifting arena, four destructible prisms.'}</small>
            </label>}
            <label className="extinction-destination">
              <strong>{lang === 'fr' ? 'Arme de départ' : 'Starting weapon'}</strong>
              <select data-fps-starting-weapon="" value={startingWeapon} onChange={event => setStartingWeapon(event.target.value)}>
                <option value="pistol">{lang === 'fr' ? 'Kit personnel' : 'Personal kit'} · {weaponProfile.name}</option>
                {FIELD_LOADOUTS.map(type => {
                  const arm = extinctionFieldArm(type, lang);
                  return <option key={type} value={type}>{arm.name} · {arm.maxAmmo} + {arm.maxAmmo * 2}</option>;
                })}
              </select>
              {startingWeapon !== 'pistol' && <small>{getExtinctionPickupBrief(startingWeapon, lang)}
                {lang === 'fr' ? ' V pour le kit, B pour l’arme de terrain.' : ' V for kit, B for field weapon.'}</small>}
            </label>
            <div className="extinction-layout" role="group" aria-label={lang === 'fr' ? 'Choix du terrain' : 'Arena selection'}>
              {['classic', 'switches'].map(id => <button type="button" key={id} data-fps-layout={id}
                aria-pressed={(arena.layout || 'classic') === id} onClick={() => setLayout(id)}>
                <small>{id === 'classic' ? (lang === 'fr' ? 'Classique' : 'Classic') : (lang === 'fr' ? 'Portes mobiles' : 'Moving doors')}</small>
                <strong>{getExtinctionArena(runMode, id).name[lang]}</strong>
              </button>)}
              {resonance && <button type="button" data-fps-layout="resonance"
                aria-pressed={arena.layout === 'resonance'} onClick={() => setLayout('resonance')}>
                <small>{lang === 'fr' ? 'Résonance' : 'Resonance'} · {resonance.universe}</small>
                <strong>{resonance.name[lang]}</strong>
              </button>}
            </div>
            {arena.layout === 'resonance' && destinations.length > 1 && <label className="extinction-destination">
              <strong>{lang === 'fr' ? 'Univers de la simulation' : 'Simulation world'} · {destinations.length}</strong>
              <select value={guestWorld} data-fps-destination="" onChange={event => setDestination(event.target.value)}
                aria-label={lang === 'fr' ? 'Univers de la Résonance' : 'Resonance world'}>
                <option value="">{lang === 'fr' ? 'Suivre la signature' : 'Follow fighter'} · {selectedHero.universe}</option>
                {destinations.map(name => <option key={name} value={name}>{name}</option>)}
              </select>
              <small>{lang === 'fr' ? 'Une signature débloquée, même pacifique, ouvre son terrain. Ton combattant garde son équipement.'
                : 'Any unlocked resident opens their terrain, even a non-combatant. Your fighter keeps their gear.'}</small>
            </label>}
            <GlassBrief run={glassFps(glassBook?.get(arena.universe),arena)} lang={lang}/>
            {assaultLevel !== 'patrol' && wardenBrief}
            <ExtinctionArenaPlan arena={arena} lang={lang} />
          </>}
          {runMode === 'extraction' && <label className="extinction-relay-option">
            <input type="checkbox" data-duo-operation checked={duoEnabled} disabled={runActive || runEnded}
              onChange={event => setDuoEnabled(event.target.checked)} />
            <span><strong>{lang === 'fr' ? 'BINÔME A.R.C.A. · 2 JOUEURS EN LOCAL' : 'A.R.C.A. DUO · 2 LOCAL PLAYERS'}</strong>
              <small>{duoBrief(lang)}</small>
              {duoEnabled && <small>{duoSupport(lang)}</small>}
            </span>
          </label>}
          {runMode === 'extraction' && <label className="extinction-relay-option">
            <input type="checkbox" data-relay-operation checked={relayEnabled || fieldSelected} disabled={runActive || runEnded || fieldSelected} onChange={event => setRelayEnabled(event.target.checked)} />
            <span><strong>{lang === 'fr' ? 'RELAIS SOUS PRESSION' : 'RELAYS UNDER PRESSURE'}</strong><small>{lang === 'fr' ? 'Option de terrain : active chaque balise, défends son périmètre trois secondes, puis stabilise-la. Les récompenses restent celles de l’Extraction.' : 'Field operation: activate each beacon, defend its perimeter for three seconds, then secure it. Extraction rewards apply.'}</small></span>
          </label>}
          {runMode !== 'extraction' && <label className="extinction-relay-option">
            <input type="checkbox" data-field-directive checked={directiveEnabled} disabled={runActive || runEnded} onChange={event => setDirectiveEnabled(event.target.checked)} />
            <span><strong>{getLocalizedText(EXTINCTION_FIELD_DIRECTIVES[runMode].label, lang)}</strong>
              <small>{getLocalizedText(EXTINCTION_FIELD_DIRECTIVES[runMode].rule, lang)}</small>
              <small>{lang === 'fr' ? 'Variante facultative. Récompenses ordinaires du mode ; aucun bonus de monnaie ajouté.' : 'Optional variant. Ordinary mode rewards; no additional currency bonus.'}</small></span>
          </label>}
          {runMode === 'extraction' && <NexusFieldBriefing access={fieldAccess} completion={getNexusFieldCompletion(career)} heroes={safeHeroes} exhibits={EQUIP_ITEMS_DB} lang={lang} renderAction={statusId => (
            <label className="nexus-field-toggle">
              <input ref={fieldToggleRef} type="checkbox" data-field-operation checked={fieldSelected} disabled={!fieldAccess.available || runActive || runEnded} aria-describedby={statusId}
                onChange={event => setFieldEnabled(event.target.checked)} />
              <span>{fieldAccess.available
                ? (lang === 'fr' ? 'JOUER RETOUR DES TÉMOINS' : 'PLAY WITNESS RETURN')
                : (lang === 'fr' ? 'INTERVENTION VERROUILLÉE' : 'OPERATION LOCKED')}</span>
            </label>
          )} />}
          <div className="extinction-pilot-selection">
            <canvas key={selectedHero?.id} width="150" height="150" aria-hidden="true" ref={canvas => { if (!canvas || !selectedHero) return; const ctx = canvas.getContext('2d'); ctx.clearRect(0, 0, 150, 150); drawPixelSprite(ctx, 75, 110, selectedHero, 0, 1, 104, 'nexus'); }} />
            <div><strong>{selectedHero?.name}</strong><span>{selectedHero?.universe}</span><small>{career.runs || 0} {lang === 'fr' ? 'runs archivées' : 'archived runs'} · {career.wins || 0} {lang === 'fr' ? 'victoires' : 'wins'} · {career.xp || 0} XP Extinction</small></div>
          </div>
          <select
            value={selectedHero?.id || ''}
            disabled={runActive || runEnded}
            onChange={event => setSelectedHeroId(event.target.value)}
            className="nexus-select"
            aria-label={lang === 'fr' ? 'Signature jouable pour la Zone d Extinction' : 'Playable Extinction Zone signature'}
          >
            {playableHeroes.map(hero => (
              <option key={hero.id} value={hero.id}>{hero.name} / {hero.universe}</option>
            ))}
          </select>
          {!playableHeroes.length && <p role="status">{lang === 'fr' ? 'Aucune signature combattante débloquée. Les personnages non combattants restent disponibles dans la Cité et leurs épreuves.' : 'No unlocked combat signature. Non-combat characters remain available in the City and their trials.'}</p>}
          {!runActive&&!runEnded&&<DrillDoor lang={lang} home={selectedHero?.universe} suspended={sessionPaused}/>}
          <ExtinctionFighterBriefing profile={fighterProfile} lang={lang} suit={fieldSuit} />
          {signatureProfile && <section className="extinction-signature-brief" aria-label={lang === 'fr' ? 'Actions personnelles disponibles' : 'Available personal actions'}>
            <strong>{lang === 'fr' ? 'PROTOCOLES DE SIGNATURE' : 'SIGNATURE PROTOCOLS'}</strong>
            {Object.entries(signatureProfile.actions).map(([slot, action]) => <span key={slot}>{slot === 'simple' ? (lang === 'fr' ? 'TIR / FRAPPE' : 'FIRE / STRIKE') : {secondary: 'F', defense: 'C', special: 'X'}[slot]} · {getLocalizedText(action.fieldName || action.name, lang)}</span>)}
            {getExtinctionProtocolBrief(signatureProfile.actions.secondary, lang) && <p>{getExtinctionProtocolBrief(signatureProfile.actions.secondary, lang)}</p>}
            <small>{lang === 'fr' ? 'Les secondaires, défenses et ultimes restent disponibles avec une arme ramassée. Maj active le soutien de rôle A.R.C.A.' : 'Secondary, defense and ultimate actions remain available with a pickup weapon. Shift activates A.R.C.A. role support.'}</small>
          </section>}
          <div className="nexus-play-intel">
            <strong>{weaponProfile.name}</strong>
            <span>{lang === 'fr' ? 'Maj · ' : 'Shift · '}{getExtinctionRole(selectedHero?.category).name[lang]} · {describeExtinctionRole(selectedHero?.category, lang)}</span>
            <small>{universeFragments.join(' / ')} - {lang === 'fr' ? 'Z/W avancer, S reculer, A/Q-D strafes, flèches tourner, glisser sur la vue pour viser' : 'W/Z forward, S back, A/Q-D strafe, arrows turn, drag the view to aim'}</small>
          </div>
        </div>

        {runSnapshot.objectiveText && (
          <div className="extinction-objective-strip" data-fps-objective={runMode}>
            <button type="button" className="extinction-intel-button" onClick={() => setIntelOpen(true)} aria-haspopup="dialog" disabled={sessionPaused || runEnded}>{lang === 'fr' ? 'DIRECTIVE · COMMANDES' : 'DIRECTIVE · CONTROLS'}</button>
            <span>{runSnapshot.objectiveText}
              {runActive && runSnapshot.glassHint && <b className="gl-hint" data-glass-circles> · {runSnapshot.glassHint}</b>}
              {runActive && arena.link && <b data-fps-link style={{ color: arena.accent }}>
                {' · '}{getExtinctionLinkHint(stateRef.current, lang)}
              </b>}
              {runActive && runSnapshot.circle && <b data-fps-circle={runSnapshot.circle.effect} style={{ color: arena.accent }}>
                {' · '}{runSnapshot.circle.call && runSnapshot.circle.call[lang] + ' · '}{runSnapshot.circle.label[lang]}
              </b>}
            </span>
            {runActive && runSnapshot.titanText && <small className="extinction-titan-status" data-fps-titan={runMode}>{runSnapshot.titanText}</small>}
            {runActive && runSnapshot.breachText && <small className="extinction-breach-brief" data-fps-breach>{runSnapshot.breachText}</small>}
            {runSnapshot.statusText && <small>{runSnapshot.statusText}</small>}
            {runActive && !intelOpen && fpsView === 'webgl' && ['lost', 'failed'].includes(fpsStatus) &&
              <small role="status">{lang === 'fr' ? 'WebGL indisponible · Rendu classique actif' : 'WebGL unavailable · Classic rendering active'}</small>}
            {runActive && runSnapshot.operator && <ExtinctionDuo view={runSnapshot.operator}
              onKey={pressConsoleKey} paused={sessionPaused || intelOpen} lang={lang}/>}
            {runActive && runSnapshot.relay?.status !== 'disabled' && runSnapshot.relay && <div className="extinction-relay-status" data-relay-status={runSnapshot.relay.status}>
              <strong>{lang === 'fr' ? 'RELAIS' : 'RELAY'} · {Math.round(runSnapshot.relay.progress * 100)}%</strong>
              <progress value={runSnapshot.relay.ticks} max={runSnapshot.relay.requiredTicks} aria-label={lang === 'fr' ? 'Synchronisation de la balise' : 'Beacon synchronization'} />
              <span>{runSnapshot.relay.shortText}</span>
            </div>}
            {runActive && runSnapshot.directive && <div className="extinction-directive-status" data-directive={runSnapshot.directive.id}>
              <strong className="extinction-directive-heading">
                <span className="extinction-directive-title" title={runSnapshot.directive.title}>{runSnapshot.directive.title}</span>{' · '}
                <span className="extinction-directive-count">{runSnapshot.directive.completed}/{runSnapshot.directive.required}</span>
              </strong>
              <progress value={runSnapshot.directive.progress} max="1" aria-label={lang === 'fr' ? 'Progression de la directive' : 'Directive progress'} />
              <span className="extinction-directive-detail">{runSnapshot.directive.text}</span>
            </div>}
          </div>
        )}
        {runSnapshot.rewards && (
          <div ref={resultRef} className="nexus-play-intel extinction-result" role="dialog" aria-modal="true" tabIndex={-1} aria-label={lang === 'fr' ? 'Bilan de la run' : 'Run results'}>
            <strong>{runSnapshot.rewards.title}</strong>
            <span>+{runSnapshot.rewards.gold} {lang === 'fr' ? 'Or' : 'Gold'} / +{runSnapshot.rewards.shards} {lang === 'fr' ? 'Fragments' : 'Shards'} / +{runSnapshot.rewards.modeXp} XP {lang === 'fr' ? 'Extinction' : 'Extinction'}</span>
            {runSnapshot.operator && <small data-duo-result>
              {lang === 'fr' ? 'Binôme · signaux ' : 'Duo · signals '}{runSnapshot.operator.synced}/3
              {lang === 'fr' ? ' · soutiens ' : ' · assists '}{runSnapshot.operator.assists}
              {lang === 'fr' ? ' · erreurs ' : ' · misses '}{runSnapshot.operator.misses}
            </small>}
            {runSnapshot.clearedPads > 0 && <small>{lang === 'fr' ? 'Circuit aérien' : 'Air circuit'} · {runSnapshot.clearedPads}/3</small>}
            {runSnapshot.dodgedRifts > 0 && <small>{lang === 'fr' ? 'Failles esquivées' : 'Rifts dodged'} · {runSnapshot.dodgedRifts}</small>}
            {runSnapshot.role?.parries > 0 && <small>{lang === 'fr' ? 'Parades réussies' : 'Successful parries'} · {runSnapshot.role.parries}</small>}
            {runSnapshot.crossings > 0 && <small>{arena.name[lang]} · {runSnapshot.crossings} {lang === 'fr' ? 'traversée' : 'crossing'}{runSnapshot.crossings > 1 ? 's' : ''}</small>}
            <small>{lang === 'fr' ? 'Récompenses transférées. Ce bilan reste ouvert jusqu’à ta validation.' : 'Rewards transferred. Results stay open until you continue.'}</small>
            {runSnapshot.relaySummary && <small>{lang === 'fr' ? 'Relais sous pression' : 'Relays under pressure'} · {runSnapshot.relaySummary.secured}/{EXTINCTION_BEACON_TARGET} {lang === 'fr' ? 'balises synchronisées' : 'beacons synchronized'}</small>}
            {runSnapshot.glassReceipt && <small>◆ FPS · {glassAward(runSnapshot.glassReceipt,lang)}</small>}
            {runSnapshot.directiveSummary && <small data-directive-result={runSnapshot.directiveSummary.id}>{runSnapshot.directiveSummary.title} · {runSnapshot.directiveSummary.completed}/{runSnapshot.directiveSummary.required}</small>}
            {runSnapshot.fieldSummary && <small data-field-result={runSnapshot.fieldSummary.returned ? 'returned' : 'not-returned'}>{runSnapshot.fieldSummary.returned
              ? (lang === 'fr' ? 'Retour des témoins : relevé transmis au sas.' : 'Witness return: record transmitted at the airlock.')
              : (lang === 'fr' ? 'Retour des témoins : relevé non transmis. Le dossier de la Cité reste disponible.' : 'Witness return: record not transmitted. The City report remains available.')}</small>}
            <button ref={continueRef} type="button" className="btn-retro" onClick={acknowledgeRun}>{lang === 'fr' ? 'CONTINUER' : 'CONTINUE'}</button>
          </div>
        )}

        <div className="extinction-hud-dock" inert={runEnded}>
          <div className="nexus-play-stats" role="group" data-fps-vitals={runActive || undefined} aria-label={lang === 'fr' ? 'État du combattant' : 'Fighter status'}>
            {runActive ? <ExtinctionContactReadout mission={runSnapshot.mission} role={runSnapshot.role} lang={lang} />
              : <span className="extinction-stat-run">{lang === 'fr' ? 'PRÊT' : 'READY'}</span>}
            <span className="extinction-health" data-critical={runSnapshot.hp <= runSnapshot.maxHp * 0.25}>
              {lang === 'fr' ? 'PV' : 'HP'} {Math.round(runSnapshot.hp)} / {Math.round(runSnapshot.maxHp)}
              <progress value={runSnapshot.hp} max={runSnapshot.maxHp} aria-label={lang === 'fr' ? 'Points de vie' : 'Health'} />
            </span>
            <span className="extinction-stat-armor">ARM {Math.round(runSnapshot.armor || 0)}</span>
            <span className="extinction-stat-ammo" role="status" aria-live="off"
              title={runActive && runSnapshot.weaponResource === 'cooldown' ? personalKitReadout.description : runSnapshot.weaponName}
              aria-label={runActive && runSnapshot.weaponResource === 'cooldown' ? personalKitReadout.description : undefined}>
              {runActive && runSnapshot.weaponResource === 'cooldown'
              ? personalKitReadout.label
              : `${lang === 'fr' ? 'MUN' : 'AMMO'} ${runSnapshot.ammo}+${runSnapshot.reserveAmmo}`}</span>
            <span className="extinction-stat-wave">{lang === 'fr' ? 'VAGUE' : 'WAVE'} {runSnapshot.wave}</span>
            <span className="extinction-stat-kills">K.O. {runSnapshot.kills}</span>
            {activeSignature && <span className="extinction-stat-signature" data-ready={runSnapshot.signatureCharge >= 100}
              style={{ '--meter-progress': `${Math.floor(runSnapshot.signatureCharge || 0)}%` }}>{lang === 'fr' ? 'ULTIME' : 'ULTIMATE'} {Math.floor(runSnapshot.signatureCharge || 0)}/100{runSnapshot.signatureGuard ? (lang === 'fr' ? ' · GARDE' : ' · GUARD') : ''}</span>}
            {runActive ? <ExtinctionMissionMeter mission={runSnapshot.mission} lang={lang} />
              : runMode === 'extraction' && <span className="extinction-stat-beacons">{lang === 'fr' ? 'BALISES' : 'BEACONS'} {runSnapshot.beacons}/{EXTINCTION_BEACON_TARGET}</span>}
          {runActive && runSnapshot.fieldWeapon && <span className="extinction-stowed-readout" data-field-weapon-stock>
            <strong>B · {runSnapshot.fieldWeapon.name}</strong>
            <span>{runSnapshot.fieldWeapon.ammo}/{runSnapshot.fieldWeapon.maxAmmo}{' · '}{lang === 'fr' ? 'réserve' : 'reserve'} {runSnapshot.fieldWeapon.reserveAmmo}</span>
          </span>}
          </div>
          <div className="nexus-play-actions">
            {!runActive && !runEnded && (
              <button className="btn-retro" disabled={!selectedHero} onClick={startRun} title={lang === 'fr' ? 'Lance une run Zone d Extinction.' : 'Start an Extinction Zone run.'}>
                {lang === 'fr' ? 'DEMARRER RUN' : 'START RUN'}
              </button>
            )}
            {runActive && (
              <>
                <ExtinctionPrimaryAction readout={primaryAim} paused={sessionPaused || intelOpen} onFire={fire} lang={lang} />
                <button className="btn-retro extinction-primary-action" onClick={reload} disabled={runSnapshot.reserveAmmo <= 0 || runSnapshot.weaponResource === 'cooldown'} title={lang === 'fr' ? 'Transfère les munitions de la réserve vers le chargeur.' : 'Transfer reserve ammunition into the magazine.'}>
                  {runSnapshot.reloadTicks > 0 ? 'R · ' + (Math.ceil(runSnapshot.reloadTicks / 6) / 10).toFixed(1) + ' s'
                    : (lang === 'fr' ? 'RECHARGER' : 'RELOAD')}</button>
                {runSnapshot.canRestoreKit && <button className="btn-retro extinction-primary-action" data-personal-kit onClick={restorePersonalKit}
                  disabled={sessionPaused || intelOpen} aria-label={lang === 'fr' ? 'V · KIT PERSONNEL' : 'V · PERSONAL KIT'}
                  title={lang === 'fr' ? 'Ranger cette arme avec ses munitions et reprendre le kit personnel.' : 'Stow this weapon with its ammunition and restore the personal kit.'}>
                  <span className="extinction-action-label-full" aria-hidden="true">{lang === 'fr' ? 'V · KIT PERSONNEL' : 'V · PERSONAL KIT'}</span>
                  <span className="extinction-action-label-compact" aria-hidden="true">V · KIT</span>
                </button>}
                {runSnapshot.fieldWeapon && <button className="btn-retro extinction-primary-action" data-field-weapon onClick={restoreFieldWeapon}
                  disabled={!runSnapshot.canRestoreFieldWeapon || sessionPaused || intelOpen}
                  aria-label={`B · ${runSnapshot.fieldWeapon.name} · ${runSnapshot.fieldWeapon.ammo} + ${runSnapshot.fieldWeapon.reserveAmmo}`}
                  title={`${runSnapshot.fieldWeapon.name} · ${runSnapshot.fieldWeapon.ammo}/${runSnapshot.fieldWeapon.maxAmmo} · ${lang === 'fr' ? 'réserve' : 'reserve'} ${runSnapshot.fieldWeapon.reserveAmmo}${runSnapshot.fieldWeapon.reloadTicks > 0 ? ` · ${lang === 'fr' ? 'recharge' : 'reload'} ${(Math.ceil(runSnapshot.fieldWeapon.reloadTicks / 6) / 10).toFixed(1)}s` : ''}`}>
                  <span className="extinction-action-label-full" aria-hidden="true">B · {runSnapshot.fieldWeapon.name}</span>
                  <span className="extinction-action-label-compact" aria-hidden="true">B · {lang === 'fr' ? 'ARME' : 'WEAPON'}</span>
                </button>}
                {runSnapshot.directive?.mode === 'hunt' && <ExtinctionMarkButton directive={runSnapshot.directive}
                  lang={lang} onActivate={markHuntTarget} paused={sessionPaused || intelOpen} />}
                <ExtinctionRoleButton category={selectedHero?.category} role={runSnapshot.role} lang={lang}
                  onActivate={activateRoleSkill} paused={sessionPaused || intelOpen} />
                {runSnapshot.nearbySwitch ? <button type="button" className="btn-retro extinction-primary-action"
                  data-fps-switch={runSnapshot.nearbySwitch.number} style={{ '--switch-color': runSnapshot.nearbySwitch.color }}
                  disabled={sessionPaused || intelOpen} onClick={collectLoot}>
                  E · {lang === 'fr' ? 'OUVRIR' : 'OPEN'} {runSnapshot.nearbySwitch.number}
                </button> : runSnapshot.passage ? <button type="button" className="btn-retro extinction-primary-action" data-fps-passage={runSnapshot.passage.to.id}
                  data-exit-risk={runSnapshot.passage.risk || undefined}
                  onClick={collectLoot} disabled={runSnapshot.passage.ticks > 0 || sessionPaused || intelOpen}
                  title={lang === 'fr' ? 'E · Traverse le passage violet pour rejoindre l’autre flanc.' : 'E · Cross the violet gate to the opposite side.'}>
                  {runSnapshot.passage.ticks > 0 ? `${runSnapshot.passage.to.id} · ${Math.ceil(runSnapshot.passage.ticks / 60)}s` : `E · ${lang === 'fr' ? 'PASSAGE' : 'GATE'} ${runSnapshot.passage.to.id}`}
                  {runSnapshot.passage.risk && <small>⚠ {(lang === 'fr'
                    ? { rift: 'FAILLE', margin: 'MARGE', hostile: 'ENNEMI' }
                    : { rift: 'RIFT', margin: 'MARGIN', hostile: 'ENEMY' })[runSnapshot.passage.risk]}</small>}
                </button> : <button className="btn-retro extinction-primary-action" onClick={collectLoot} disabled={!runSnapshot.nearbyLoot}
                  aria-label={runSnapshot.nearbyLoot ? `LOOT: ${runSnapshot.nearbyLoot}` : 'LOOT'}
                  title={runSnapshot.nearbyLoot || (lang === 'fr' ? 'Approche-toi d un objet ou d une balise.' : 'Move near an item or beacon.')}>
                  <span className="extinction-action-label-full" aria-hidden="true">{runSnapshot.nearbyLoot ? `LOOT: ${runSnapshot.nearbyLoot}` : 'LOOT'}</span>
                  <span className="extinction-action-label-compact" aria-hidden="true">LOOT</span>
                </button>}
                {activeSignature && <div className="extinction-protocol-actions" role="group" aria-label={lang === 'fr' ? 'Protocoles personnels' : 'Personal protocols'}>
                  {[['secondary', 'F', 'SECONDAIRE', 'SECONDARY'], ['defense', 'C', 'DÉFENSE', 'DEFENSE'], ['special', 'X', 'ULTIME', 'ULTIMATE']].map(([slot, key, fr, en]) => {
                    const action = activeSignature.actions[slot];
                    if (!action) return null;
                    const cooldown = Math.ceil((runSnapshot.signatureCooldowns?.[slot] || 0) / 60);
                    const returnReady = action.kind === 'return_probe' && runSnapshot.signatureReturnTicks > 0;
                    const supportSeconds = Math.ceil((action.kind === 'reflection' ? runSnapshot.signatureReflectionTicks : 0) / 60);
                    const label = getLocalizedText(action.fieldName || action.name, lang);
                    return <button key={slot} type="button" className="btn-retro" data-protocol={slot}
                      aria-label={`${returnReady ? (lang === 'fr' ? 'Rappel' : 'Recall') : (lang === 'fr' ? fr : en)}: ${label}`} title={label}
                      disabled={sessionPaused || intelOpen || (!returnReady && cooldown > 0) || (slot === 'special' && (runSnapshot.signatureCharge || 0) < 100)}
                      onClick={() => activateSignature(slot)}><strong>{key} {returnReady ? (lang === 'fr' ? 'RETOUR' : 'RETURN') : (lang === 'fr' ? fr : en)}</strong><small>{returnReady ? `${lang === 'fr' ? 'Sonde' : 'Probe'} ${Math.ceil(runSnapshot.signatureReturnTicks / 60)}s` : supportSeconds > 0 ? `${lang === 'fr' ? 'Reflet' : 'Reflection'} ${supportSeconds}s` : cooldown ? `${cooldown}s` : slot === 'special' ? `${Math.floor(runSnapshot.signatureCharge || 0)}/100` : label}</small></button>;
                  })}
                </div>}
                <SceneHoldButton className="btn-retro extinction-move-action" action="forward" onInput={setVirtualMove} disabled={sessionPaused || intelOpen} title={lang === 'fr' ? 'Maintenir pour avancer.' : 'Hold to move forward.'}>{lang === 'fr' ? 'AVANT' : 'FORWARD'}</SceneHoldButton>
                <SceneHoldButton className="btn-retro extinction-move-action" action="back" onInput={setVirtualMove} disabled={sessionPaused || intelOpen} title={lang === 'fr' ? 'Maintenir pour reculer.' : 'Hold to move backward.'}>{lang === 'fr' ? 'RECUL' : 'BACK'}</SceneHoldButton>
                <SceneHoldButton className="btn-retro extinction-move-action" action="strafeLeft" onInput={setVirtualMove} disabled={sessionPaused || intelOpen} title={lang === 'fr' ? 'Maintenir pour se déplacer latéralement à gauche.' : 'Hold to strafe left.'}>{lang === 'fr' ? 'STRAFE G' : 'STRAFE L'}</SceneHoldButton>
                <SceneHoldButton className="btn-retro extinction-move-action" action="strafeRight" onInput={setVirtualMove} disabled={sessionPaused || intelOpen} title={lang === 'fr' ? 'Maintenir pour se déplacer latéralement à droite.' : 'Hold to strafe right.'}>{lang === 'fr' ? 'STRAFE D' : 'STRAFE R'}</SceneHoldButton>
                <SceneHoldButton className="btn-retro extinction-move-action" action="turnLeft" onInput={setVirtualMove} disabled={sessionPaused || intelOpen} title={lang === 'fr' ? 'Maintenir pour tourner la caméra vers la gauche.' : 'Hold to turn the camera left.'}>{lang === 'fr' ? 'TOURNER G' : 'TURN L'}</SceneHoldButton>
                <SceneHoldButton className="btn-retro extinction-move-action" action="turnRight" onInput={setVirtualMove} disabled={sessionPaused || intelOpen} title={lang === 'fr' ? 'Maintenir pour tourner la caméra vers la droite.' : 'Hold to turn the camera right.'}>{lang === 'fr' ? 'TOURNER D' : 'TURN R'}</SceneHoldButton>
                <button type="button" className="btn-retro extinction-jump" data-fps-jump onClick={jump}
                  disabled={sessionPaused || intelOpen}
                  title={lang === 'fr' ? 'J · Saute. Utilise les trois dalles cyan pour franchir les barrières et gagner 25 points d’armure.' : 'J · Jump. Clear three rails from the cyan pads to gain 25 armor.'}>
                  <strong>J · {runSnapshot.assault?.jump || (lang === 'fr' ? 'SAUT' : 'JUMP')}</strong>
                  <span>{runSnapshot.assault?.cooldown ? runSnapshot.assault.cooldown + 's' : (runSnapshot.clearedPads || 0) + '/3'}</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
      <canvas
        ref={canvasRef}
        width="840"
        height="430"
        className="fps-royale-canvas"
        tabIndex={0}
        aria-label={lang === 'fr' ? 'Vue jouable de la Zone d Extinction' : 'Playable Extinction Zone view'}
        onClick={handleCanvasFire}
        onPointerDown={beginCanvasAim}
        onPointerMove={moveCanvasAim}
        onPointerUp={endCanvasAim}
        onPointerCancel={cancelCanvasAim}
        onLostPointerCapture={cancelCanvasAim}
        onContextMenu={event => event.preventDefault()}
      />
    </div>
  );
}

function MultiverseRiftMap({
  lang,
  stages,
  allStages = stages,
  completedStages,
  isStageUnlocked,
  onSelectStage,
  onSelectArc,
  narrativeArcs = [],
  mapKicker,
  mapTitle,
  mapDescription,
  getStageStatus,
  getStageUnlockRequirementText,
  getStageRewardPreview,
  selectedStageId,
  viewType = 'story'
}) {
  const modeMeta = useMemo(() => ({
    RPG: { color: '#3498db', label: 'RPG', ring: 'ATB' },
    Tactics: { color: '#9b59b6', label: lang === 'fr' ? 'TACTIQUE' : 'TACTICS', ring: 'GRID' },
    Smash: { color: '#e74c3c', label: 'SMASH', ring: 'BURST' }
  }), [lang]);

  const portalNodes = useMemo(() => stages.slice(0, 42).map((stage, index) => {
    const modeIndex = ['RPG', 'Tactics', 'Smash'].indexOf(stage.mode);
    const angle = ((index * 137.508) % 360) * Math.PI / 180;
    const ring = 22 + (index % 4) * 9 + modeIndex * 4;
    const x = 50 + Math.cos(angle) * ring;
    const y = 50 + Math.sin(angle) * (ring * 0.64);
    return {
      stage,
      x: Math.max(8, Math.min(92, x)),
      y: Math.max(12, Math.min(88, y)),
      size: stage.difficulty?.includes('Final') ? 78 : stage.difficulty === 'Expert' ? 62 : stage.difficulty === 'Very Hard' ? 56 : 48,
      delay: `${-(index % 9) * 0.24}s`,
      meta: modeMeta[stage.mode] || modeMeta.RPG
    };
  }), [stages, modeMeta]);

  const counts = portalNodes.reduce((acc, node) => {
    acc[node.stage.mode] = (acc[node.stage.mode] || 0) + 1;
    return acc;
  }, {});
  const sealedCount = portalNodes.filter(node => completedStages.includes(node.stage.id)).length;
  const unlockedCount = portalNodes.filter(node => isStageUnlocked(node.stage)).length;
  const lockedCount = Math.max(0, portalNodes.length - unlockedCount);
  const nextOpenNode = portalNodes.find(node => !completedStages.includes(node.stage.id) && isStageUnlocked(node.stage));
  const hiddenNodeCount = Math.max(0, stages.length - portalNodes.length);

  const arcRoutes = narrativeArcs.slice(0, 12).map((arc, index) => {
    const linkedStages = getLinkedStagesForArc(arc, allStages, BASE_HEROES_DB);
    const timeline = buildArcTimeline(arc, linkedStages, completedStages, lang);
    const angle = ((index * 47) % 360) * Math.PI / 180;
    const radius = 31 + (index % 3) * 8;
    return {
      arc,
      timeline,
      linkedStages,
      x: Math.max(10, Math.min(90, 50 + Math.cos(angle) * radius)),
      y: Math.max(16, Math.min(84, 50 + Math.sin(angle) * radius * 0.58)),
      color: index % 3 === 0 ? '#ffb15c' : index % 3 === 1 ? '#9b59b6' : '#39c5bb'
    };
  });

  const viewTone = {
    story: { color: '#39c5bb', label: lang === 'fr' ? 'Campagne' : 'Campaign' },
    universe: { color: '#ffb15c', label: lang === 'fr' ? 'Atlas univers' : 'Universe atlas' },
    personal: { color: '#9b59b6', label: lang === 'fr' ? 'Dossiers heros' : 'Hero files' },
    trio: { color: '#2ecc71', label: lang === 'fr' ? 'Cellules trio' : 'Trio cells' },
    fusion: { color: '#ff5f7e', label: lang === 'fr' ? 'Hybrides' : 'Hybrid rifts' },
    ocDlc: { color: '#7df9ff', label: lang === 'fr' ? 'Actes annexes OC' : 'OC standalone acts' }
  }[viewType] || { color: '#39c5bb', label: 'A.R.C.A.' };

  return (
    <div className="rift-universe-map" style={{ '--rift-view-color': viewTone.color }}>
      <div className="rift-map-copy">
        <div className="portal-focus-kicker">{mapKicker || (lang === 'fr' ? 'CARTE DES FAILLES / CAMPAGNE' : 'RIFT MAP / CAMPAIGN')}</div>
        <h4>{mapTitle || (lang === 'fr' ? 'Portails actifs du multivers' : 'Active multiverse portals')}</h4>
        <p>
          {mapDescription || (lang === 'fr'
            ? 'Les breches ne sont plus seulement une grille: A.R.C.A. les projette comme des portails physiques. En ecran d arc, les routes relient intro, missions, interludes et boss.'
            : 'Breaches are no longer only a grid: A.R.C.A. projects them as physical portals. In arc screens, routes link intro, missions, interludes, and boss.')}
        </p>
        <div className="rift-map-legend">
          <span style={{ '--rift-color': viewTone.color }}>
            {viewTone.label}
          </span>
          {Object.entries(modeMeta).map(([mode, meta]) => (
            <span key={mode} style={{ '--rift-color': meta.color }}>
              {meta.label}: {counts[mode] || 0}
            </span>
          ))}
          {arcRoutes.length > 0 && (
            <span style={{ '--rift-color': '#ffb15c' }}>
              {lang === 'fr' ? 'ROUTES ARC' : 'ARC ROUTES'}: {arcRoutes.length}
            </span>
          )}
        </div>
        <div className="rift-map-status-grid">
          <span>
            <b>{sealedCount}</b>
            {lang === 'fr' ? 'scellees' : 'sealed'}
          </span>
          <span>
            <b>{unlockedCount}</b>
            {lang === 'fr' ? 'ouvertes' : 'open'}
          </span>
          <span>
            <b>{lockedCount}</b>
            {lang === 'fr' ? 'verrouillees' : 'locked'}
          </span>
        </div>
        {nextOpenNode && (
          <button
            type="button"
            className="rift-next-action"
            onClick={() => onSelectStage(nextOpenNode.stage)}
            title={lang === 'fr'
              ? 'Selectionne la prochaine faille jouable non stabilisee.'
              : 'Select the next playable unstabilized rift.'}
          >
            <strong>{lang === 'fr' ? 'Prochaine coordonnee' : 'Next coordinate'}</strong>
            <span>#{nextOpenNode.stage.id} {nextOpenNode.stage.displayName?.[lang] || nextOpenNode.stage.name}</span>
          </button>
        )}
        {hiddenNodeCount > 0 && (
          <div className="rift-map-overflow-note">
            {lang === 'fr'
              ? `${hiddenNodeCount} breche(s) supplementaire(s) archivees pour garder la carte lisible. Affine les filtres pour les inspecter.`
              : `${hiddenNodeCount} additional breach(es) archived to keep the map readable. Refine filters to inspect them.`}
          </div>
        )}
      </div>
      <div className="rift-map-stage" aria-label={lang === 'fr' ? 'Carte visuelle des failles' : 'Visual rift map'}>
        <div className="rift-map-core">
          <strong>NEXUS</strong>
          <span>{lang === 'fr' ? 'Ancre centrale' : 'Central Anchor'}</span>
        </div>
        {portalNodes.length === 0 && arcRoutes.length === 0 && (
          <div className="rift-map-empty-state">
            <strong>{lang === 'fr' ? 'Aucune coordonnee visible' : 'No visible coordinate'}</strong>
            <span>
              {lang === 'fr'
                ? 'Cette vue ne contient aucune faille disponible avec les filtres, les Trames ouvertes et les prerequis actuels.'
                : 'This view has no visible rift with the current filters, open Threads, and requirements.'}
            </span>
          </div>
        )}
        {arcRoutes.map(route => {
          const doneCount = route.timeline.filter(node => node.status === 'done').length;
          const ratio = route.timeline.length ? doneCount / route.timeline.length : 0;
          return (
            <button
              key={`arc-route-${route.arc.id}`}
              type="button"
              className={`rift-arc-route ${ratio >= 1 ? 'sealed' : ''}`}
              style={{
                '--rift-x': `${route.x}%`,
                '--rift-y': `${route.y}%`,
                '--rift-color': route.color
              }}
              onClick={() => onSelectArc ? onSelectArc(route.arc) : undefined}
              title={lang === 'fr'
                ? `Ouvre la page dediee de cet arc: ${getLocalizedText(route.arc.title, lang, route.arc.id)}.`
                : `Open this arc dedicated page: ${getLocalizedText(route.arc.title, lang, route.arc.id)}.`}
            >
              <i />
              <b>{Math.round(ratio * 100)}%</b>
              <span>{route.timeline.find(node => node.status !== 'done')?.label || (lang === 'fr' ? 'OUTRO' : 'OUTRO')}</span>
            </button>
          );
        })}
        {portalNodes.map(node => {
          const completed = completedStages.includes(node.stage.id);
          const locked = !isStageUnlocked(node.stage);
          const status = getStageStatus ? getStageStatus(node.stage) : {
            id: completed ? 'sealed' : locked ? 'locked' : 'available',
            label: completed ? (lang === 'fr' ? 'Scellee' : 'Sealed') : locked ? (lang === 'fr' ? 'Verrouillee' : 'Locked') : (lang === 'fr' ? 'Disponible' : 'Available')
          };
          const rewardPreview = getStageRewardPreview ? getStageRewardPreview(node.stage).join(' / ') : '';
          const requirement = locked && getStageUnlockRequirementText ? getStageUnlockRequirementText(node.stage) : '';
          return (
            <button
              key={node.stage.id}
              type="button"
              className={`rift-portal-node ${completed ? 'sealed' : ''} ${locked ? 'locked' : ''} ${selectedStageId === node.stage.id ? 'selected' : ''}`}
              style={{
                '--rift-x': `${node.x}%`,
                '--rift-y': `${node.y}%`,
                '--rift-size': `${node.size}px`,
                '--rift-color': node.meta.color,
                '--rift-delay': node.delay
              }}
              onClick={() => onSelectStage(node.stage)}
              title={[
                `${node.stage.universe} - ${node.stage.name} - ${node.stage.mode}`,
                status.label,
                requirement,
                rewardPreview
              ].filter(Boolean).join(' | ')}
            >
              <i />
              <b>{node.stage.id}</b>
              <span>{node.meta.ring}</span>
              <em>{status.short || status.label}</em>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function MissionRequirementPortrait({ hero, label }) {
  const quarantine = getQuarantinedCanonSprite(hero);
  const artBlocked = Boolean(quarantine);
  const reviewedPortrait = getReviewedDcP0Bust(hero, quarantine);
  const src = hero && !artBlocked ? getHeroSpriteSheetSrc(hero, 'melee') : '';
  const layout = getSpriteSheetLayout(src);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!src) {
      setLoaded(false);
      return undefined;
    }
    let cancelled = false;
    const image = new Image();
    image.onload = () => { if (!cancelled) setLoaded(true); };
    image.onerror = () => { if (!cancelled) setLoaded(false); };
    image.src = src;
    return () => { cancelled = true; };
  }, [src]);

  const initials = String(label || '?')
    .split(/\s+/)
    .map(part => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  const fallback = <b>{artBlocked ? '!' : initials}</b>;

  return (
    <span
      className="mission-requirement-portrait"
      style={{
        position: reviewedPortrait ? 'relative' : undefined,
        backgroundImage: src && loaded ? `url("${src}")` : 'none',
        backgroundSize: `${layout.columns * 100}% ${layout.rows * 100}%`,
        backgroundPosition: getSpritePreviewPosition(layout),
        color: hero?.secondaryColor || '#39c5bb'
      }}
      aria-hidden="true"
    >
      {reviewedPortrait ? <ReviewedActorPortrait key={reviewedPortrait.sheet} portrait={reviewedPortrait} fallback={fallback} /> : !loaded && fallback}
    </span>
  );
}

function MissionDeploymentPanel({
  lang,
  deployment,
  onAutoCompose,
  onOpenRoster,
  onOpenPortal
}) {
  const titleId = useId();
  if (!deployment?.requiredTeam) return null;

  const message = deployment.message?.[lang]
    || deployment.message?.fr
    || deployment.message?.en;
  const autoComposeLabel = deployment.replayFree
    ? (lang === 'fr' ? 'REJOUER EN CONDITIONS CANON' : 'REPLAY CANON CONDITIONS')
    : (lang === 'fr' ? 'COMPOSER AUTOMATIQUEMENT' : 'AUTO-COMPOSE');

  return (
    <section
      className={`mission-deployment-panel ${deployment.allowed ? 'is-ready' : 'is-blocked'} ${deployment.replayFree ? 'is-free-replay' : ''}`}
      aria-labelledby={titleId}
    >
      <header>
        <div>
          <span>{lang === 'fr' ? 'CELLULE DE DEPLOIEMENT' : 'DEPLOYMENT CELL'}</span>
          <strong id={titleId} aria-live="polite">{message}</strong>
        </div>
        {deployment.replayFree ? (
          <em>{lang === 'fr' ? 'ARC TERMINE — EQUIPE LIBRE' : 'ARC COMPLETE — FREE TEAM'}</em>
        ) : (
          <em>{lang === 'fr' ? 'CONDITIONS PREMIER PARCOURS' : 'FIRST-CLEAR CONDITIONS'}</em>
        )}
      </header>

      {deployment.requiredHeroes.length > 0 ? (
        <div
          className="mission-requirement-list"
          role="list"
          aria-label={lang === 'fr' ? 'Signatures requises' : 'Required signatures'}
        >
          {deployment.requiredHeroes.map(requirement => (
            <div
              key={`${requirement.heroId}-${requirement.sourceUniverse || ''}`}
              className={`mission-requirement-card ${requirement.active ? 'is-active' : ''} ${!requirement.owned ? 'is-missing' : ''}`}
              role="listitem"
            >
              <MissionRequirementPortrait hero={requirement.hero} label={requirement.name} />
              <div>
                <strong>{requirement.name}</strong>
                <span>{requirement.sourceUniverse || requirement.hero?.universe || requirement.heroId}</span>
              </div>
              <ul>
                <li className={requirement.owned ? 'ok' : 'bad'}>
                  {requirement.owned
                    ? (lang === 'fr' ? 'POSSEDE' : 'OWNED')
                    : (lang === 'fr' ? 'NON POSSEDE' : 'NOT OWNED')}
                </li>
                <li className={requirement.levelReady ? 'ok' : 'bad'}>
                  {lang === 'fr' ? 'NIV.' : 'LV.'} {requirement.level}/{requirement.requiredLevel}
                </li>
                <li className={requirement.active ? 'ok' : 'warn'}>
                  {requirement.active
                    ? (lang === 'fr' ? 'ACTIVE' : 'ACTIVE')
                    : (lang === 'fr' ? 'RESERVE' : 'RESERVE')}
                </li>
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <p className="mission-deployment-empty">
          {lang === 'fr'
            ? 'Aucune signature compatible ne peut etre proposee depuis le roster actuel.'
            : 'No compatible signature can be proposed from the current roster.'}
        </p>
      )}

      <div className="mission-deployment-actions">
        <button
          type="button"
          className="btn-retro mission-auto-compose"
          onClick={onAutoCompose}
          disabled={!deployment.baseUnlocked || !deployment.canAutoCompose}
        >
          {autoComposeLabel}
        </button>
        <button type="button" className="btn-retro" onClick={onOpenRoster}>
          {lang === 'fr' ? 'OUVRIR LE ROSTER' : 'OPEN ROSTER'}
        </button>
        {deployment.hasMissingOwnership ? (
          <button type="button" className="btn-retro" onClick={onOpenPortal}>
            {lang === 'fr' ? 'TROUVER LE BOOSTER' : 'FIND BOOSTER'}
          </button>
        ) : null}
      </div>
    </section>
  );
}

export function RiftBriefingPanel({
  lang,
  stage,
  isUnlocked,
  onLaunch,
  onClose,
  returnToLibrary = false,
  focusRequest,
  getStageModifier,
  getStageArc,
  getLootRarity,
  getBossIntel,
  getRichBreachBrief,
  getLockedReason,
  getStageRewardPreview,
  getMissionLaunchBrief,
  getMissionOutcomePreview,
  getMissionDeployment,
  onAutoCompose,
  onOpenRoster,
  onOpenPortal
}) {
  const [activeSection, setActiveSection] = useState('briefing');
  const titleRef = useRef(null);

  useEffect(() => {
    setActiveSection('briefing');
  }, [stage?.id]);
  useLayoutEffect(() => {
    if (stage?.id == null || (!returnToLibrary && focusRequest?.current !== stage.id)) return;
    if (focusRequest) focusRequest.current = null;
    titleRef.current?.focus({ preventScroll: true });
    titleRef.current?.scrollIntoView({ block: 'center', behavior: 'instant' });
  }, [returnToLibrary, stage?.id, focusRequest]);

  if (!stage) {
    return (
      <div className="rift-briefing-panel rift-briefing-empty">
        <div>
          <div className="portal-focus-kicker">{lang === 'fr' ? 'INSPECTEUR A.R.C.A.' : 'A.R.C.A. INSPECTOR'}</div>
          <div className="rift-briefing-title">{lang === 'fr' ? 'Aucune faille selectionnee' : 'No rift selected'}</div>
          <div className="rift-briefing-copy">
            {lang === 'fr'
              ? 'Selectionne un portail sur la carte pour lire son briefing, ses recompenses, ses pre requis et ses consequences de Trame.'
              : 'Select a portal on the map to read its briefing, rewards, requirements, and Thread consequences.'}
          </div>
        </div>
      </div>
    );
  }
  const modifier = getStageModifier(stage);
  const stageArc = getStageArc(stage);
  const rarity = getLootRarity(stage);
  const nonCombatDetails = getNonCombatStageDetails(stage, lang);
  const bossIntel = getBossIntel(stage);
  const ocDlcPack = stage.ocDlc ? getOcDlcPackByUniverse(stage.universe) : null;
  const storyBeatLabel = ocDlcPack
    ? `${lang === 'fr' ? 'Scène OC' : 'OC scene'} · ${getLocalizedText(ocDlcPack.actLabel, lang, stage.universe)}`
    : (lang === 'fr' ? 'Scène OC Nexus' : 'Nexus OC scene');
  const backdrop = getRiftDossierArtSrc(stage, '/images/missions/campaign-oc.webp');
  const rewardPreview = getStageRewardPreview ? getStageRewardPreview(stage) : [];
  const launchBrief = getMissionLaunchBrief ? getMissionLaunchBrief(stage) : [];
  const outcomePreview = getMissionOutcomePreview ? getMissionOutcomePreview(stage) : [];
  const baseUnlocked = isUnlocked(stage);
  const deployment = getMissionDeployment
    ? getMissionDeployment(stage)
    : { allowed: baseUnlocked, baseUnlocked, requiredTeam: null };
  const lockedReason = !deployment.allowed
    ? (deployment.message?.[lang] || deployment.message?.fr || deployment.message?.en || (getLockedReason ? getLockedReason(stage) : ''))
    : '';
  const richBrief = getRichBreachBrief(stage) || '';
  const encounterBriefing = getCanonicalEncounterBriefing(stage, lang);
  const richBriefSentences = richBrief
    .split(/(?<=[.!?])\s+(?=[A-ZÀ-ÖØ-Þ0-9])/u)
    .map((line) => line.trim())
    .filter(Boolean);
  const missionBriefLines = [...launchBrief, ...richBriefSentences];
  const directiveLine = missionBriefLines.find((line) => /objectif lore|directive a\.?r\.?c\.?a\.?/i.test(line));
  const anomalyLine = missionBriefLines.find((line) => /anomalie active|protocole [^:]+:/i.test(line));
  const contextLine = richBriefSentences
    .filter((line) => line !== directiveLine && line !== anomalyLine)
    .slice(0, 2)
    .join(' ');
  const briefingDigest = [
    {
      label: lang === 'fr' ? 'CONTEXTE' : 'CONTEXT',
      value: contextLine || launchBrief[0]
    },
    {
      label: lang === 'fr' ? 'DIRECTIVE' : 'DIRECTIVE',
      value: encounterBriefing?.objective || directiveLine || launchBrief[1]
    },
    ...(encounterBriefing ? [{ label: lang === 'fr' ? 'ADAPTATION DU COMBAT' : 'COMBAT ADAPTATION', value: encounterBriefing.adaptation }] : []),
    {
      label: lang === 'fr' ? 'ANOMALIE' : 'ANOMALY',
      value: anomalyLine || launchBrief[2] || modifier.desc[lang]
    }
  ].filter((entry) => entry.value);
  const sectionItems = [
    {
      id: 'briefing',
      label: { fr: 'BRIEFING', en: 'BRIEFING' },
      tooltip: { fr: 'Situation et transmission avant deploiement.', en: 'Situation and pre-deployment transmission.' }
    },
    {
      id: 'intel',
      label: nonCombatDetails ? { fr: 'OBJECTIF', en: 'OBJECTIVE' } : { fr: 'MENACES', en: 'THREATS' },
      tooltip: nonCombatDetails
        ? { fr: 'Epreuve, objectif et prerequis de la faille.', en: 'Rift trial, objective, and requirements.' }
        : { fr: 'Boss, modificateur et prerequis de la faille.', en: 'Rift boss, modifier, and requirements.' }
    },
    {
      id: 'rewards',
      label: { fr: 'RECOMPENSES', en: 'REWARDS' },
      count: rewardPreview.length,
      tooltip: { fr: 'Cache estimee et consequences A.R.C.A.', en: 'Estimated cache and A.R.C.A. consequences.' }
    }
  ];

  return (
    <div className="rift-briefing-panel">
      <div className="rift-briefing-summary">
        <div
          className="rift-briefing-art"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.04), rgba(0,0,0,0.58)), url(${backdrop})`
          }}
        >
          <span>{baseUnlocked ? (lang === 'fr' ? 'SIGNAL OUVERT' : 'OPEN SIGNAL') : (lang === 'fr' ? 'SIGNAL SCELLE' : 'SEALED SIGNAL')}</span>
        </div>
        <div className="rift-briefing-heading">
          <div className="portal-focus-kicker">
            {lang === 'fr' ? 'DOSSIER DE FAILLE' : 'RIFT DOSSIER'}
          </div>
          <div className="rift-briefing-title" ref={titleRef} role="heading" aria-level={3} tabIndex={-1}>
            #{stage.id} {stage.displayName?.[lang] || stage.name}
          </div>
          <div className="rift-briefing-tags">
            <span>{stage.mode}</span>
            <span>{stage.sourceUniverses?.join(' / ') || stage.universe}</span>
            <span style={{ '--rift-tag-color': rarity.color }}>{rarity.label}</span>
          </div>
        </div>
      </div>

      <OperationsSectionTabs
        lang={lang}
        items={sectionItems}
        activeId={activeSection}
        onChange={(sectionId) => {
          setActiveSection(sectionId);
          sound.playSfx('click');
        }}
        label={lang === 'fr' ? 'Sections du dossier de faille' : 'Rift dossier sections'}
      />

      <div className="rift-briefing-section" role="tabpanel">
        {activeSection === 'briefing' && (
          <>
            <div className="rift-briefing-digest" aria-label={lang === 'fr' ? 'Synthese du briefing' : 'Briefing summary'}>
              {briefingDigest.map((entry) => (
                <section key={entry.label}>
                  <span>{entry.label}</span>
                  <p>{entry.value}</p>
                </section>
              ))}
            </div>
            {stage.storyBeat?.intro && (
              <div className="rift-briefing-block story">
                <strong>{storyBeatLabel}</strong>
                <span>{stage.storyBeat.intro?.[lang]}</span>
              </div>
            )}
            {stageArc && (
              <div className="rift-briefing-block arc">
                <strong>{getLocalizedText(stageArc.title, lang)}</strong>
                <span>{getLocalizedText(stageArc.premise, lang)}</span>
              </div>
            )}
          </>
        )}

        {activeSection === 'intel' && (
          <div className="rift-intel-grid">
            <section>
              <span>{nonCombatDetails
                ? (lang === 'fr' ? 'OBJECTIF' : 'OBJECTIVE')
                : (lang === 'fr' ? 'MENACE PRINCIPALE' : 'PRIMARY THREAT')}</span>
              <strong>{nonCombatDetails?.title || bossIntel?.name || stage.bossName}</strong>
              <p>{nonCombatDetails?.objective || getLocalizedText(bossIntel?.special?.name ?? bossIntel?.special, lang) || (lang === 'fr' ? 'Anomalie non cataloguee.' : 'Uncatalogued anomaly.')}</p>
            </section>
            <section>
              <span>{lang === 'fr' ? 'REGLE DE FAILLE' : 'RIFT RULE'}</span>
              <strong style={{ color: modifier.color }}>{modifier.name[lang]}</strong>
              <p>{modifier.desc[lang]}</p>
            </section>
            <section>
              <span>{lang === 'fr' ? 'SIGNATURE' : 'SIGNATURE'}</span>
              <strong style={{ color: rarity.color }}>{rarity.label}</strong>
              <p>{stage.sourceUniverses?.join(' / ') || stage.universe}</p>
            </section>
            {lockedReason && (
              <section className="is-locked">
                <span>{lang === 'fr' ? 'PREREQUIS' : 'REQUIREMENTS'}</span>
                <strong>{lang === 'fr' ? 'Coordonnee scellee' : 'Sealed coordinate'}</strong>
                <p>{lockedReason}</p>
              </section>
            )}
          </div>
        )}

        {activeSection === 'rewards' && (
          <div className="rift-reward-grid">
            <section>
              <span>{lang === 'fr' ? 'CACHE PREVUE' : 'EXPECTED CACHE'}</span>
              {rewardPreview.length > 0
                ? rewardPreview.map((line, index) => <strong key={index}>{line}</strong>)
                : <strong>{lang === 'fr' ? 'Cache non calibree' : 'Uncalibrated cache'}</strong>}
            </section>
            <section>
              <span>{lang === 'fr' ? 'CONSEQUENCES A.R.C.A.' : 'A.R.C.A. CONSEQUENCES'}</span>
              {outcomePreview.length > 0
                ? outcomePreview.map((line, index) => <p key={index}>{line}</p>)
                : <p>{lang === 'fr' ? 'Les donnees de contact seront archivees apres la mission.' : 'Contact data will be archived after the mission.'}</p>}
            </section>
          </div>
        )}
      </div>

      <MissionDeploymentPanel
        lang={lang}
        deployment={deployment}
        onAutoCompose={() => onAutoCompose(stage)}
        onOpenRoster={onOpenRoster}
        onOpenPortal={onOpenPortal}
      />

      <div className="rift-briefing-actions">
        <button
          data-testid="selected-briefing-deploy"
          onClick={() => onLaunch(stage)}
          disabled={!deployment.allowed}
          className="btn-retro"
          title={deployment.allowed
            ? (lang === 'fr' ? 'Lance la mission affichee avec l escouade active.' : 'Start the displayed mission with the active squad.')
            : lockedReason}
        >
          {deployment.allowed
            ? getTranslation(lang, 'deploySquad')
            : baseUnlocked
              ? (lang === 'fr' ? 'CELLULE REQUISE' : 'SQUAD REQUIRED')
              : (lang === 'fr' ? 'SCELLEE' : 'SEALED')}
        </button>
        <button
          onClick={onClose}
          className="btn-retro"
          title={returnToLibrary ? undefined : (lang === 'fr' ? 'Ferme ce dossier et revient a la selection.' : 'Close this dossier and return to selection.')}
        >
          {returnToLibrary ? (lang === 'fr' ? 'RETOUR AUX ACTES' : 'BACK TO ACTS') : (lang === 'fr' ? 'FERMER' : 'CLOSE')}
        </button>
      </div>
    </div>
  );
}

export default function HubScreen({
  lang,
  initialTab = 'missions',
  hubNavigationRef,
  audioSettings,
  onChangeAudioSetting,
  onToggleMute,
  isOnline = true,
  playerProfile,
  publicProfile,
  setPublicProfile,
  gold, setGold,
  breachShards, setBreachShards,
  eventTokens, setEventTokens,
  unlockedHeroes,
  heroLevels, setHeroLevels,
  activeTeam, setActiveTeam,
  unavailableTeamCount = 0,
  completedStages,
  completedArcIds = [],
  arcReplayUnlockedIds = [],
  campaignProgress = null,
  onReplayEnding,
  inventory, setInventory,
  equippedGear, setEquippedGear,
  equippedEventItems, setEquippedEventItems,
  heroTalents, setHeroTalents,
  heroSkins, setHeroSkins, heroPalettes, setHeroPalettes,
  hiddenUniverses = [],
  setHiddenUniverses,
  disabledAssets = {},
  setDisabledAssets,
  activityProgress = {},
  setActivityProgress,
  portalCollection = {},
  setPortalCollection,
  onLaunchStage,
  onGoToPortal
}) {
  const initialNavigation = useRef(normalizeHubNavigation(hubNavigationRef?.current)).current;
  const [activeTab, setActiveTab] = useState(() => {
    const requestedTab = initialTab === 'missions' && initialNavigation.activeTab !== 'mosaicHub'
      ? initialNavigation.activeTab : initialTab;
    return HUB_NAV_GROUPS.some(group => group.tabs.some(tab => !tab.portal && tab.id === requestedTab)) ? requestedTab : 'missions';
  });
  // Une session active verrouille le hub sans demonter le composant de jeu.
  const gameWorkspaceRef = useRef(null);
  const [modePickerOpen, setModePickerOpen] = useState(false);
  const [activeGameMode, setActiveGameMode] = useState(initialTab === 'mosaicHub' ? 'nexus' : null);
  const [journalGoal, setJournalGoal] = useState(() => hubNavigationRef?.current?.objective);
  useEffect(() => {
    if (journalGoal && activeTab !== initialTab) setJournalGoal(null);
  }, [activeTab, initialTab, journalGoal]);
  const [extinctionFieldRequest, setExtinctionFieldRequest] = useState(null);
  useEffect(() => {
    if (activeTab !== 'battleRoyale') setExtinctionFieldRequest(null);
  }, [activeTab]);
  const [pauseMenuOpen, setPauseMenuOpen] = useState(false);
  const [sessionExitRequests, setSessionExitRequests] = useState({
    custom: 0,
    fighter: 0,
    nexus: 0,
    race: 0,
    extinction: 0
  });
  const startDedicatedGame = useCallback((mode) => {
    setActiveGameMode(mode);
    setPauseMenuOpen(false);
  }, []);
  const finishDedicatedGame = useCallback((mode) => {
    setActiveGameMode(currentMode => (currentMode === mode ? null : currentMode));
    setPauseMenuOpen(false);
  }, []);
  const startFighterSession = useCallback(() => startDedicatedGame('fighter'), [startDedicatedGame]);
  const finishFighterSession = useCallback(() => finishDedicatedGame('fighter'), [finishDedicatedGame]);
  const startCustomSession = useCallback(() => startDedicatedGame('custom'), [startDedicatedGame]);
  const finishCustomSession = useCallback(report => {
    finishDedicatedGame('custom');
    if (report?.reason === 'completed') {
      const pane = report.mode === 'Tactics' && report.result === 'victory' ? report.summary?.glassReceipt : null;
      setActivityProgress(previous => restorePane(recordCustomBattleResult(previous, report), pane, 'tactics'));
    }
  }, [finishDedicatedGame, setActivityProgress]);
  const finishNexusSession = useCallback((report = {}) => {
    finishDedicatedGame('nexus');
    if (report.reason === 'abandoned') setActiveTab('missions');
  }, [finishDedicatedGame]);
  const startRaceSession = useCallback(() => startDedicatedGame('race'), [startDedicatedGame]);
  const finishRaceSession = useCallback((report = {}) => {
    if (report.reason !== 'completed') finishDedicatedGame('race');
    else if (report.report?.glassReceipt) setActivityProgress(previous => restorePane(previous, report.report.glassReceipt, 'race'));
  }, [finishDedicatedGame,setActivityProgress]);
  const startExtinctionSession = useCallback(() => { setExtinctionFieldRequest(null); startDedicatedGame('extinction'); }, [startDedicatedGame]);
  const extinctionReceiptsRef = useRef(new Set(Array.isArray(activityProgress.extinctionCareer?.receipts) ? activityProgress.extinctionCareer.receipts : []));
  const finishExtinctionSession = useCallback((report = {}) => {
    if (report.reason === 'completed') {
      const normalized = normalizeExtinctionReport(report);
      if (!normalized || extinctionReceiptsRef.current.has(normalized.runId) || activityProgress.extinctionCareer?.receipts?.includes?.(normalized.runId)) return;
      extinctionReceiptsRef.current.add(normalized.runId);
      setGold(previous => previous + normalized.rewards.gold);
      setBreachShards(previous => previous + normalized.rewards.shards);
      const pane = normalized.result === 'victory' ? normalized.glassReceipt : null;
      setActivityProgress(previous => restorePane(applyExtinctionReport(previous, normalized), pane, 'fps'));
      return;
    }
    finishDedicatedGame('extinction');
  }, [activityProgress.extinctionCareer?.receipts, finishDedicatedGame, setActivityProgress, setBreachShards, setGold]);
  const confirmDedicatedGameExit = useCallback(() => {
    if (!activeGameMode) return;
    setSessionExitRequests(previous => ({
      ...previous,
      [activeGameMode]: (previous[activeGameMode] || 0) + 1
    }));
    sound.playSfx('click');
  }, [activeGameMode]);
  const activeNavGroup = HUB_NAV_GROUPS.find(group => group.tabs.some(tab => tab.id === activeTab)) || HUB_NAV_GROUPS[0];
  const openNavigationTab = useCallback((tab) => {
    if (activeGameMode) return;
    if (tab.portal) {
      onGoToPortal();
      return;
    }
    setActiveTab(tab.id);
    if (tab.id === 'mosaicHub') {
      startDedicatedGame('nexus');
    }
    sound.playSfx('coin');
  }, [activeGameMode, onGoToPortal, startDedicatedGame]);
  const openNavigationGroup = useCallback((group) => {
    if (activeGameMode) return;
    if (group.portal) {
      onGoToPortal();
      return;
    }
    const currentTab = group.tabs.find(tab => tab.id === activeTab);
    const nexusLandingTab = group.id === 'nexus'
      ? group.tabs.find(tab => tab.id === 'anchorProfile')
      : null;
    openNavigationTab(currentTab || nexusLandingTab || group.tabs.find(tab => !tab.portal) || group.tabs[0]);
  }, [activeGameMode, activeTab, onGoToPortal, openNavigationTab]);
  const [selectedHeroId, setSelectedHeroId] = useState(() => unlockedHeroes.includes(initialNavigation.selectedHeroId) ? initialNavigation.selectedHeroId : unlockedHeroes[0]);
  const [squadProposal, setSquadProposal] = useState(null);
  const wardrobeSection = useRef(null);
  const wardrobeRequest = useRef(hubNavigationRef?.current?.revealWardrobe);
  // Consume the Journal shortcut once. Revisiting the tab should start a fresh gallery.
  const [galleryStart, setGalleryStart] = useState(() => hubNavigationRef?.current?.revealArtwork);
  useEffect(() => {
    if (activeTab !== 'cgGallery' && galleryStart) setGalleryStart(null);
  }, [activeTab, galleryStart]);
  useEffect(() => {
    const section = wardrobeSection.current;
    const wardrobe = section?.querySelector('.character-wardrobe');
    if (!wardrobe || !wardrobeRequest.current || section.dataset.hero !== wardrobeRequest.current) return;
    wardrobeRequest.current = null;
    section.open = true;
    wardrobe.open = true;
    wardrobe.querySelector('summary')?.focus({ preventScroll: true });
    wardrobe.scrollIntoView({ block: 'start' });
  }, []);
  const [squadProposalBusy, setSquadProposalBusy] = useState(false);
  const [squadProposalChecked, setSquadProposalChecked] = useState(0);
  const [squadUniverse, setSquadUniverse] = useState(initialNavigation.squadUniverse);
  const squadProposalRequestRef = useRef(0);
  useEffect(() => () => { squadProposalRequestRef.current++; }, []);
  const [catalogViews, setCatalogViews] = useState(initialNavigation.catalogViews);
  const updateCatalog = useCallback((key, changes) => {
    setCatalogViews(previous => updateCatalogView(previous, key, changes));
  }, []);
  const [mediaFilter, setMediaFilter] = useState(initialNavigation.mediaFilter); // 'all' | 'game' | 'movie' | 'manga' | 'music'
  // Les vues Arsenal partagent le meme heros pour eviter toute re-selection.
  const openHeroArsenal = useCallback((heroId, tabId) => {
    if (activeGameMode) return;
    if (heroId) setSelectedHeroId(heroId);
    if (tabId === 'roster') setMediaFilter('all');
    setActiveTab(tabId);
    sound.playSfx('click');
  }, [activeGameMode]);
  const [missionModeFilter, setMissionModeFilter] = useState(initialNavigation.missionModeFilter); // 'all' | 'RPG' | 'Tactics' | 'Smash'
  const [missionScreen, setMissionScreen] = useState(initialNavigation.missionScreen); // 'index' | 'story' | 'ocDlc' | narrative arc screens
  const [missionWorkspaceView, setMissionWorkspaceView] = useState(initialNavigation.missionWorkspaceView);
  const missionEntryRequestRef = useRef(null);
  const briefingFocusRequest = useRef(null);
  const previousMissionScreenRef = useRef(missionScreen);
  const [narrativeGroupView, setNarrativeGroupView] = useState(initialNavigation.narrativeGroupView);
  const [missionSeed, setMissionSeed] = useState(() => initialNavigation.missionSeed ?? Date.now());
  const [showMissionArchive, setShowMissionArchive] = useState(initialNavigation.showMissionArchive);
  const [briefingStageId, setBriefingStageId] = useState(initialNavigation.briefingStageId);
  const [libraryBriefingId, setLibraryBriefingId] = useState(null);
  const [selectedNarrativeArcId, setSelectedNarrativeArcId] = useState(initialNavigation.selectedNarrativeArcId);
  const [selectedNarrativeGroupId, setSelectedNarrativeGroupId] = useState(initialNavigation.selectedNarrativeGroupId);
  const [directoryQuery, setDirectoryQuery] = useState(initialNavigation.directoryQuery);
  const [directoryStatus, setDirectoryStatus] = useState(initialNavigation.directoryStatus);
  const [narrativeGroupQuery, setNarrativeGroupQuery] = useState(initialNavigation.narrativeGroupQuery);
  const [completedArcIntros, setCompletedArcIntros] = useState(() => activityProgress?.arcIntros || {});
  const [nexusMessage, setNexusMessage] = useState(null);
  const [registryOpen, setRegistryOpen] = useState(false);
  const [registrySection, setRegistrySection] = useState(initialNavigation.registrySection);
  const closeRegistry = useCallback(() => setRegistryOpen(false), []);
  const [codexView, setCodexView] = useState(initialNavigation.codexView);
  const [adminUniverseSearch, setAdminUniverseSearch] = useState(initialNavigation.adminUniverseSearch);
  const [expandedAdminUniverses, setExpandedAdminUniverses] = useState({});
  const [selectedCollectionUniverse, setSelectedCollectionUniverse] = useState(null);
  const [universeArchiveSection, setUniverseArchiveSection] = useState('signatures');
  const closeUniverseArchive = useCallback(() => setSelectedCollectionUniverse(null), []);
  const openUniverseArchive = useCallback(universe => {
    setUniverseArchiveSection('signatures');
    setSelectedCollectionUniverse(universe);
  }, []);
  const hubContentMax = '100%';
  const [spritePreview, setSpritePreview] = useState(null);
  const hiddenUniverseSet = useMemo(() => new Set(hiddenUniverses), [hiddenUniverses]);
  const runtimeHiddenUniverses = useMemo(() => getRuntimeHiddenUniverses(
    hiddenUniverses, getDlcUniverseKeys(), isUniverseInstalled
  ), [hiddenUniverses]);
  const activeHudTheme = resolveActiveHudTheme(portalCollection, runtimeHiddenUniverses);
  const activeProfileBanner = activeAnchorVisual(portalCollection, 'profileBanner', runtimeHiddenUniverses);
  const activeProfileTitle = activeAnchorVisual(portalCollection, 'profileTitle', runtimeHiddenUniverses);
  const disabledAssetSets = useMemo(() => ({
    heroes: new Set(disabledAssets.heroes || []),
    enemies: new Set(disabledAssets.enemies || []),
    gear: new Set(disabledAssets.gear || []),
    stages: new Set(disabledAssets.stages || [])
  }), [disabledAssets]);
  useEffect(() => {
    setCompletedArcIntros(activityProgress?.arcIntros || {});
  }, [activityProgress?.arcIntros]);

  useEffect(() => {
    if (!activeGameMode) return undefined;
    const onKeyDown = (event) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      // The duel owns its moveset pause. Escape still closes the session menu.
      if (activeGameMode === 'fighter' && !pauseMenuOpen
        && gameWorkspaceRef.current?.querySelector('.fighter-mode-active')) return;
      event.preventDefault();
      if (event.repeat) return;
      setPauseMenuOpen(open => !open);
    };
    window.addEventListener('keydown', onKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeGameMode, pauseMenuOpen]);

  // inert bloque aussi le clavier et le pointeur derriere la modale de pause.
  useEffect(() => {
    const workspace = gameWorkspaceRef.current;
    if (!workspace) return undefined;
    workspace.inert = Boolean(activeGameMode && pauseMenuOpen);
    return () => {
      workspace.inert = false;
    };
  }, [activeGameMode, pauseMenuOpen]);
  const isAssetDisabled = useCallback((type, id) => disabledAssetSets[type]?.has(String(id)), [disabledAssetSets]);
  const getEnemyAdminKey = useCallback((universe, enemy) => `${universe}::${enemy?.name || 'unknown'}`, []);
  const getStageAdminKey = useCallback((stage) => String(stage?.id), []);
  const getUniverseFaction = useCallback((universe) => {
    const direct = Object.entries(EXPANDED_FACTION_UNIVERSES)
      .find(([, universes]) => universes.includes(universe));
    if (direct) return direct[0];
    const mediaType = LORE_DB[universe]?.mediaType;
    if (mediaType === 'music') return 'stage';
    if (mediaType === 'manga') return 'arcane';
    if (['Alien', 'Predator', 'Prometheus', 'Stargate', 'Halo', 'Mass Effect', 'Gears of War', 'Star Wars', 'The Fifth Element'].includes(universe)) return 'sciFi';
    if (['Resident Evil', 'Silent Hill', 'Saw', 'Hellraiser', 'Dead Space', 'Chucky', 'Slender Man'].includes(universe)) return 'horror';
    if (['The Matrix', 'Portal', 'Ghost in the Shell', 'Digital Circus', 'Digimon'].includes(universe)) return 'cyber';
    if (['Metal Gear', 'Payday', 'Yu-Gi-Oh', 'Guilty Gear', 'BlazBlue', 'Unreal'].includes(universe)) return 'tactical';
    if (['Mad Max', 'Fallout'].includes(universe)) return 'apocalypse';
    return 'unknown';
  }, []);
  const setAssetDisabled = useCallback((type, id, hidden) => {
    if (!setDisabledAssets) return;
    const key = String(id);
    setDisabledAssets(prev => {
      const next = {
        heroes: Array.isArray(prev?.heroes) ? [...prev.heroes] : [],
        enemies: Array.isArray(prev?.enemies) ? [...prev.enemies] : [],
        gear: Array.isArray(prev?.gear) ? [...prev.gear] : [],
        stages: Array.isArray(prev?.stages) ? [...prev.stages] : []
      };
      const bucket = new Set(next[type] || []);
      if (hidden) bucket.add(key);
      else bucket.delete(key);
      next[type] = Array.from(bucket).sort();
      return next;
    });
    sound.playSfx(hidden ? 'click' : 'coin');
  }, [setDisabledAssets]);
  const spriteOutputMap = useMemo(
    () => {
      const map = new Map(spriteAvailability.groups.flatMap(group => group.outputs.map(output => [output, { output, available: true, source: group.source }])));
      Object.values(MIRELLE_COMPLETE_SPRITES).forEach(output => {
        map.set(output, { output, available: true, source: 'openai-complete-pack' });
      });
      Object.entries(CORRECTED_CANON_HERO_SPRITES).forEach(([heroId, output]) => {
        map.set(output, { output, available: true, source: heroId === 'arca_elyra' ? 'existing-project-frame-packing' : 'openai-reference-correction' });
      });
      [...NEXUS_EDITIONS, ...DISCIPLINE_SPRITE_REGISTRY.entries.filter(entry => entry.available)].forEach(entry => {
        map.set(entry.src, { output: entry.src, available: true, source: 'generated-static-costume' });
      });
      return map;
    },
    []
  );
  const getHeroSpriteInfo = useCallback((hero) => {
    const rejectedSourceArt = getQuarantinedCanonSprite(hero);
    const completePack = getHeroCompleteSpritePack(hero);
    const src = rejectedSourceArt?.asset || completePack?.[0]?.src || getHeroSpriteSheetSrc(hero, 'nexus');
    const entry = spriteOutputMap.get(src);
    return {
      src,
      ready: Boolean(entry) || Boolean(completePack?.length),
      // This is an archival file availability flag, never a visual approval.
      reviewRejected: Boolean(rejectedSourceArt),
      reviewReason: rejectedSourceArt?.reason || null,
      source: entry?.source || (completePack ? 'openai-complete-pack' : null),
      kind: completePack ? 'pack' : 'hero',
      sheets: completePack || null
    };
  }, [spriteOutputMap]);
  const getEnemySpriteInfo = useCallback((enemy, universe) => {
    const src = getEnemySpriteSheetSrc({ ...enemy, universe });
    const entry = spriteOutputMap.get(src);
    return { src, ready: Boolean(entry), source: entry?.source || null };
  }, [spriteOutputMap]);
  const getItemSpriteInfo = useCallback((item) => {
    const src = getItemSpriteSrc(item);
    const entry = spriteOutputMap.get(src);
    const originalUniverseImageV2 = src.startsWith('/images/oc-worlds/v2/') && src.endsWith('.png');
    return {
      src,
      ready: Boolean(entry) || originalUniverseImageV2,
      source: entry?.source || (originalUniverseImageV2 ? 'openai-imagegen-v2' : null),
      kind: 'item'
    };
  }, [spriteOutputMap]);
  const isUniverseVisible = useCallback(
    (universe) => !universe || universe === 'Nexus de Convergence'
      || (isUniverseInstalled(universe) && !hiddenUniverseSet.has(universe)),
    [hiddenUniverseSet]
  );
  const isGearContentPackVisible = useCallback((item) => {
    if (!item?.contentPackId) return true;
    const pack = OC_DLC_PACKS.find(candidate => (
      candidate.contentPackId === item.contentPackId || candidate.id === item.contentPackId
    ));
    return !pack || isUniverseVisible(pack.universe);
  }, [isUniverseVisible]);
  const [inventoryFilter, setInventoryFilter] = useState(initialNavigation.inventoryFilter);
  const navigationSnapshot = useMemo(() => normalizeHubNavigation({
    activeTab, selectedHeroId, squadUniverse, catalogViews, mediaFilter, missionModeFilter,
    missionScreen, missionWorkspaceView, narrativeGroupView, missionSeed, showMissionArchive,
    briefingStageId, selectedNarrativeArcId, selectedNarrativeGroupId, directoryQuery,
    directoryStatus, narrativeGroupQuery, registrySection, codexView, adminUniverseSearch, inventoryFilter
  }), [activeTab, selectedHeroId, squadUniverse, catalogViews, mediaFilter, missionModeFilter,
    missionScreen, missionWorkspaceView, narrativeGroupView, missionSeed, showMissionArchive,
    briefingStageId, selectedNarrativeArcId, selectedNarrativeGroupId, directoryQuery,
    directoryStatus, narrativeGroupQuery, registrySection, codexView, adminUniverseSearch, inventoryFilter]);
  const rememberHubNavigation = useCallback((overrides = {}) => {
    if (hubNavigationRef) hubNavigationRef.current = normalizeHubNavigation({ ...navigationSnapshot, ...overrides });
  }, [hubNavigationRef, navigationSnapshot]);
  useEffect(() => { rememberHubNavigation(); }, [rememberHubNavigation]);
  const collectionBonusCount = inventory.filter(itemId => (
    itemId.startsWith('collection_reward_')
    || itemId.startsWith('arc_reward_')
    || itemId.startsWith('arc_')
    || itemId.startsWith('fusion_')
  )).length;
  const playerHero = useMemo(() => createPlayerHero(playerProfile), [playerProfile]);
  const applySkin = useCallback((hero) => {
    return applyPlayerAppearance(hero, heroSkins?.[hero.id], SKIN_CATALOG, {
      inventory, paletteId: heroPalettes?.[hero.id], level: heroLevels?.[hero.id]
    });
  }, [heroSkins, heroPalettes, heroLevels, inventory]);
  const ALL_HEROES_DB = useMemo(() => [playerHero, ...BASE_HEROES_DB].map(applySkin), [applySkin, playerHero]);
  const HEROES_DB = useMemo(
    () => ALL_HEROES_DB.filter(hero => (
      hero.id === playerHero.id
      || (isUniverseVisible(hero.universe) && !isAssetDisabled('heroes', hero.id))
    )),
    [ALL_HEROES_DB, isUniverseVisible, isAssetDisabled, playerHero.id]
  );
  const missionHeroById = useMemo(
    () => new Map(ALL_HEROES_DB.map(hero => [hero.id, hero])),
    [ALL_HEROES_DB]
  );
  const ownedMissionHeroIds = useMemo(
    () => new Set([playerHero.id, ...unlockedHeroes, ...activeTeam]),
    [activeTeam, playerHero.id, unlockedHeroes]
  );
  const activeMissionHeroIds = useMemo(() => new Set(activeTeam), [activeTeam]);
  const ALL_UNIVERSE_KEYS = Object.keys(LORE_DB);
  const DLC_UNIVERSE_KEYS = getInstalledDlcUniverseKeys();
  const installationSummary = getDlcInstallationSummary();
  const REGULATION_UNIVERSE_KEYS = [...new Set([...ALL_UNIVERSE_KEYS, ...getDlcUniverseKeys()])];

  const BREACH_MODIFIERS = [
    {
      id: 'gravity',
      name: { fr: 'Gravité instable', en: 'Unstable Gravity' },
      desc: { fr: 'Les ennemis frappent plus fort, mais les récompenses montent.', en: 'Enemies hit harder, but rewards are higher.' },
      enemyAtk: 1.12,
      reward: 1.15,
      color: '#f39c12'
    },
    {
      id: 'boss_rage',
      name: { fr: 'Boss enragé', en: 'Enraged Boss' },
      desc: { fr: 'Le boss gagne des PV et charge plus vite ses attaques.', en: 'The boss gains HP and pressures the squad harder.' },
      bossHp: 1.18,
      reward: 1.25,
      color: '#e74c3c'
    },
    {
      id: 'naquadah',
      name: { fr: 'Résonance Naquadah', en: 'Naquadah Resonance' },
      desc: { fr: 'Les héros gagnent un léger bonus défensif.', en: 'Heroes gain a small defensive boost.' },
      heroDef: 1.1,
      reward: 1,
      color: '#39c5bb'
    },
    {
      id: 'thin_rift',
      name: { fr: 'Faille mince', en: 'Thin Rift' },
      desc: { fr: 'Les ennemis sont plus rapides, les Fragments augmentent.', en: 'Enemies move faster, breach Shards increase.' },
      enemySpd: 1.12,
      reward: 1.18,
      color: '#9b59b6'
    }
  ];

  const DAILY_CONTRACTS = [
    { id: 'fighter', mode: 'Fighter', focus: 'TAG', text: { fr: 'Gagner un combat de resonance', en: 'Win one resonance fight' } },
    { id: 'artifacts', mode: 'items', focus: 'ITEMS', text: { fr: 'Activer 3 artefacts de terrain', en: 'Activate 3 field artifacts' } },
    { id: 'rpg', mode: 'RPG', focus: 'ATB', text: { fr: 'Stabiliser une faille RPG', en: 'Stabilize one RPG breach' } },
    { id: 'tactics', mode: 'Tactics', focus: 'GRID', text: { fr: 'Gagner une mission tactique', en: 'Win one tactics mission' } },
    { id: 'smash', mode: 'Smash', focus: 'BURST', text: { fr: 'Fermer une breche Smash', en: 'Close one Smash breach' } },
    { id: 'codex', mode: 'any', focus: 'LORE', text: { fr: 'Decrypter un nouveau boss dans le codex', en: 'Decrypt a new boss codex entry' } }
  ];

  const UNIQUE = (items) => Array.from(new Set(items.filter(Boolean)));
  const MUSIC_ARC_UNIVERSES = UNIQUE(['Vocaloid', 'Rammstein', 'System of a Down', 'Rob Zombie', 'Daft Punk', 'Oliver Tree', 'Linkin Park', 'Michael Jackson', 'Moonwalker', 'Die Antwoord', ...Object.keys(LORE_DB).filter(universe => LORE_DB[universe]?.mediaType === 'music')]);
  const ABSURD_ARC_UNIVERSES = UNIQUE(['Velocipastor', 'Rubber', 'Killer Tomatoes from Outer Space', 'Sharknado', 'Sausage Party', 'Spermageddon', 'Kung Pow', 'Pingu', 'Pee-wee', 'Kazaam', 'Spoof Movie', 'Grrrrrrrrrrrrrrrrr', 'Les Feebles', 'Roger Rabbit', 'Les Tuche', 'Camera Cafe', 'Samantha Oups', 'Les Chevaliers du Fiel', 'Les Inconnus', 'La Cite de la Peur', 'Les Visiteurs']);
  const KAIJU_DISASTER_ARC_UNIVERSES = UNIQUE(['Godzilla The Animated Series', 'Cloverfield', 'Tremors', 'The War of the Worlds', 'War of the Worlds - Steven Spielberg', 'Mars Attacks', 'Skyline', 'Iron Sky', ...EXPANDED_FACTION_UNIVERSES.sciFi.filter(universe => /Godzilla|Cloverfield|Sharknado|Tremor|Mars|War of the World|Skyline|Iron Sky|Starship/.test(universe))]);
  const MANGA_WAR_ARC_UNIVERSES = UNIQUE(['Attack on Titan', 'Tanya the Evil', 'Death Note', 'Dandadan', 'Another', 'Gunnm', 'Battle Royale', 'Overlord', 'Dungeon Meshi', 'Spy x Family', 'Uzumaki', 'Inuyashiki', 'Negima', 'Rosario + Vampire', 'Les Brigades immunitaires', ...Object.keys(LORE_DB).filter(universe => LORE_DB[universe]?.mediaType === 'manga')]);
  const INFECTION_CONTAINMENT_ARC_UNIVERSES = UNIQUE(['Resident Evil', 'Silent Hill', 'The Thing', 'Virus', 'Rec', 'Sinister', 'House of the Dead', 'Evil Dead', 'Puppet Master', 'The Collector', 'Terrifier', 'M3GAN', 'Toxic Avenger', 'SCP', ...EXPANDED_FACTION_UNIVERSES.horror.filter(universe => /Resident|Silent|Thing|Virus|Rec|Dead|Evil|Puppet|Collector|Terrifier|Sinister|SCP|Re-Animator|Cthulhu|Necronomicon/.test(universe))]);
  const SCREEN_ARCHIVE_ARC_UNIVERSES = UNIQUE(['Kaamelott', 'Noob', 'Le Visiteur du Futur', 'Malcolm in the Middle', 'Defiance', 'Starship Troopers', 'Banlieue 13', 'Le Cinquieme Element', 'Ghostbusters', 'The Ring', 'The Grudge', 'From', ...Object.keys(LORE_DB).filter(universe => ['movie', 'series'].includes(LORE_DB[universe]?.mediaType))]);

  const LOOT_RARITIES = [
    { id: 'common', label: 'Commun', color: '#9aa0a6', threshold: 0 },
    { id: 'rare', label: 'Rare', color: '#3498db', threshold: 8 },
    { id: 'epic', label: 'Epique', color: '#9b59b6', threshold: 14 },
    { id: 'legendary', label: 'Legendaire', color: '#f1c40f', threshold: 18 },
    { id: 'anomaly', label: 'Anomalie', color: '#ff4500', threshold: 24 }
  ];

  // The canonical campaign registry is also the playable stage registry. Keeping
  // this projection data-only prevents narrative metadata and combat rewards from
  // drifting apart when a new OC operation is appended.
  const BASE_OC_STAGES = OC_CAMPAIGN_MISSIONS.map(stage => ({
    ...stage,
    baseGameStage: true
  }));

  // Franchise stages are DLC; base OC stages above remain playable with every DLC hidden.
  const LEGACY_STAGES = createLegacyStageCatalog();
  const STAGES = [
    {
      id: 90000,
      name: 'Atrium Anchor Calibration',
      displayName: { fr: 'Premiere directive - Faille de l Atrium', en: 'First Directive - Atrium Rift' },
      universe: 'Nexus de Convergence',
      mode: 'RPG',
      difficulty: 'Tutorial',
      goldPrize: 30,
      shardPrize: 12,
      bossName: 'Echo de la Marge Blanche',
      tutorial: true
    },
    CANON_PRIORITY_STAGES.lightmassTrain,
    CANON_PRIORITY_STAGES.metropolisScarab,
    CANON_PRIORITY_STAGES.hadleysQueen,
    LEGACY_STAGES[4],
    LEGACY_STAGES[5],
    LEGACY_STAGES[6],
    LEGACY_STAGES[7],
    LEGACY_STAGES[8],
    LEGACY_STAGES[9],
    CANON_PRIORITY_STAGES.xenNihilanth,
    LEGACY_STAGES[11],
    CANON_PRIORITY_STAGES.shadowMoses,
    LEGACY_STAGES[13],
    LEGACY_STAGES[14],
    LEGACY_STAGES[15],
    LEGACY_STAGES[16],
    LEGACY_STAGES[17],
    LEGACY_STAGES[18],
    LEGACY_STAGES[19],
    LEGACY_STAGES[20],
    LEGACY_STAGES[21],
    CANON_PRIORITY_STAGES.legatesCamp,
    LEGACY_STAGES[23],
    LEGACY_STAGES[24],

    // --- NEW 13 STAGES ---
    LEGACY_STAGES[25],
    LEGACY_STAGES[26],
    LEGACY_STAGES[27],
    LEGACY_STAGES[30],
    LEGACY_STAGES[28],
    LEGACY_STAGES[29],
    LEGACY_STAGES[31],
    LEGACY_STAGES[32],
    LEGACY_STAGES[33],
    LEGACY_STAGES[34],
    LEGACY_STAGES[35],
    LEGACY_STAGES[36],
    LEGACY_STAGES[37],

    // 38th final stage
    { id: 38, name: 'Final Omniverse Singularity', universe: 'Matrix', mode: 'RPG', difficulty: 'Final World Boss', goldPrize: 500, shardPrize: 150, bossName: 'Breach Singularity Core', metaStage: true, finalGameBoss: true, dlcStage: true }
  ].filter(Boolean).map(stage => {
    const finalePolicy = getResolvedLoreWorldBossPolicy(stage.universe);
    if (!finalePolicy || stage.finalGameBoss || stage.tutorial) return stage;
    const nonCombatTrial = inferNonCombatTrial(finalePolicy, {
      universe: stage.universe,
      sourceId: `legacy-stage-${stage.id}`,
      sourceName: stage.name
    });
    if (!nonCombatTrial) return stage;
    return {
      ...stage,
      originalMode: stage.mode,
      mode: 'Smash',
      bossName: null,
      nonCombat: true,
      finalePolicy,
      nonCombatTrial,
      objectiveType: nonCombatTrial.type,
      enemyRoster: [],
      enemyRosterExclusive: true,
      disableItems: true,
      disableHazards: true,
      loreDescription: finalePolicy.objective?.fr
    };
  });
  const FUSION_STAGES = FUSION_MISSIONS.map(mission => ({
    id: mission.stageId,
    name: mission.title.en,
    displayName: mission.title,
    universe: mission.primaryUniverse,
    sourceUniverses: mission.universes,
    mode: mission.mode,
    difficulty: mission.difficulty,
    goldPrize: mission.goldPrize,
    shardPrize: mission.shardPrize,
    tokenPrize: mission.tokenPrize,
    bossName: mission.bossName,
    unlockClears: mission.unlockClears,
    rewardItemId: mission.itemId,
    rewardItemName: mission.item,
    fusionMission: mission,
    requiredTeam: {
      type: 'sources',
      sourceUniverses: mission.universes,
      arcId: mission.id
    }
  }));
  const CHARACTER_STAGES = CHARACTER_NARRATIVE_ARCS.map(projectCharacterArcStage);
  const UNIVERSE_ARC_STAGES = UNIVERSE_NARRATIVE_ARCS.flatMap((arc, loadedIndex) => {
    const index = getStableContentIndex('universeArcs', arc.id, loadedIndex);
    return projectUniverseArcDeploymentPhases(arc, index).map(phase => {
      const isPrelude = phase.arcPhaseCount > 1 && !phase.isArcFinalPhase;
      const phaseLabel = `${phase.arcPhaseIndex + 1}/${phase.arcPhaseCount}`;
      return {
        id: phase.runtimeStageId,
        name: isPrelude ? `${arc.title.en} - Deployment ${phaseLabel}` : arc.title.en,
        displayName: isPrelude
          ? {
              fr: `${arc.title.fr} - Deploiement ${phaseLabel}`,
              en: `${arc.title.en} - Deployment ${phaseLabel}`
            }
          : arc.title,
        universe: phase.sourceUniverses[0],
        sourceUniverses: phase.sourceUniverses,
        allSourceUniverses: phase.allSourceUniverses,
        mode: ['RPG', 'Tactics', 'Smash'][index % 3],
        difficulty: phase.arcPhaseCount > 1 ? `Universe Arc ${phaseLabel}` : 'Universe Arc',
        goldPrize: isPrelude ? Math.max(60, Math.round((180 + index * 20) * 0.25)) : 180 + index * 20,
        shardPrize: isPrelude ? Math.max(25, Math.round((75 + index * 10) * 0.25)) : 75 + index * 10,
        tokenPrize: isPrelude ? 1 : 3,
        bossName: isPrelude ? `${arc.title.en} Phase Gate` : (arc.bossName || `${arc.title.fr} Core`),
        ...(phase.isArcFinalPhase
          ? {
              rewardItemId: `universe_arc_${arc.id}`,
              rewardItemName: arc.reward
            }
          : {}),
        universeArc: phase.universeArc,
        requiredTeam: phase.requiredTeam,
        arcId: phase.arcId,
        arcPhaseIndex: phase.arcPhaseIndex,
        arcPhaseCount: phase.arcPhaseCount,
        isArcFinalPhase: phase.isArcFinalPhase,
        previousArcStageId: phase.previousArcStageId,
        unlockClears: 4 + index * 2
      };
    });
  });
  const TRIO_STAGES = TRIO_NARRATIVE_ARCS.map(arc => ({
    id: arc.stageId,
    name: arc.title.en,
    displayName: arc.title,
    universe: arc.universes[0],
    sourceUniverses: arc.universes,
    mode: arc.mode,
    difficulty: arc.difficulty,
    goldPrize: 220,
    shardPrize: 95,
    tokenPrize: 4,
    bossName: arc.bossName,
    rewardItemId: arc.rewardItemId,
    rewardItemName: arc.reward,
    trioArc: arc,
    requiredTeam: {
      type: 'exact',
      heroIds: arc.heroIds,
      arcId: arc.id
    }
  }));
  const insertBeforeMetaStage = (entries) => {
    const index = STAGES.findIndex(stage => stage.finalGameBoss);
    STAGES.splice(index >= 0 ? index : STAGES.length, 0, ...entries);
  };
  insertBeforeMetaStage(BASE_OC_STAGES);
  insertBeforeMetaStage(getExpandedStages());
insertBeforeMetaStage(SOURCE_SCENE_STAGES);
  insertBeforeMetaStage(FUSION_STAGES);
  insertBeforeMetaStage(UNIVERSE_ARC_STAGES);
  insertBeforeMetaStage(CHARACTER_STAGES);
  insertBeforeMetaStage(TRIO_STAGES);
  const isStageVisibleByAdmin = (stage) => {
    const sourceUniverses = stage.allSourceUniverses || stage.sourceUniverses;
    if (sourceUniverses) return sourceUniverses.every(isUniverseVisible);
    return isUniverseVisible(stage.universe);
  };
  const ADMIN_VISIBLE_STAGES = STAGES.filter(stage => isStageVisibleByAdmin(stage) && !isAssetDisabled('stages', getStageAdminKey(stage)));
  const selectedBriefingStage = briefingStageId
    ? ADMIN_VISIBLE_STAGES.find(stage => stage.id === briefingStageId)
    : null;
  const isLibraryBriefing = missionScreen === 'ocDlc' && libraryBriefingId != null && selectedBriefingStage?.id === libraryBriefingId;
  const NORMAL_STAGE_COUNT = ADMIN_VISIBLE_STAGES.filter(stage => !stage.districtSuture && !stage.finalGameBoss && !stage.characterArc).length;
  const OC_STORY_STAGE_COUNT = BASE_OC_STAGES.length;
  const FINAL_STAGE_REQUIRED_CLEARS = Math.max(0, OC_STORY_STAGE_COUNT - 1);
  const META_RANK_THRESHOLDS = {
    strike: Math.max(8, Math.ceil(NORMAL_STAGE_COUNT * 0.15)),
    veteran: Math.max(16, Math.ceil(NORMAL_STAGE_COUNT * 0.4)),
    omega: Math.max(24, Math.ceil(NORMAL_STAGE_COUNT * 0.65))
  };

  const STORY_CHAPTERS = OC_CAMPAIGN_CHAPTERS;
  const completedStageIdSet = useMemo(
    () => new Set((completedStages || []).map(stageId => String(stageId))),
    [completedStages]
  );
  const isStageCompletedById = (stageId) => completedStageIdSet.has(String(stageId));
  const getOcMissionForStage = (stage) => getOcCampaignMission(stage?.id);
  const getPreviousOcMissions = (mission) => {
    const missionIndex = OC_CAMPAIGN_MISSIONS.findIndex(entry => entry.id === mission?.id);
    return missionIndex > 0 ? OC_CAMPAIGN_MISSIONS.slice(0, missionIndex) : [];
  };
  const getMissingPreviousOcMissions = (mission) => (
    getPreviousOcMissions(mission).filter(entry => !isStageCompletedById(entry.id))
  );

  const NARRATIVE_ARCS = [
    {
      id: 'xeno_yautja_war',
      color: '#7ee8dc',
      title: { fr: 'Guerre Xeno-Yautja', en: 'Xeno-Yautja War' },
      premise: {
        fr: 'Weyland-Yutani, les ruches xenomorphes et les clans Yautja contaminent les memes coordonnees de chasse.',
        en: 'Weyland-Yutani, xenomorph hives, and Yautja clans contaminate the same hunting coordinates.'
      },
      universes: ['Alien', 'Aliens', 'Alien 3', 'Alien Resurrection', 'Prometheus', 'Alien: Covenant', 'Alien: Romulus', 'Predator', 'Predator 2', 'Predators', 'The Predator', 'Prey', 'Predator: Killer of Killers', 'Predator: Badlands', 'Alien vs Predator', 'Aliens vs Predator: Requiem'],
      reward: { fr: 'Cache acide/plasma', en: 'Acid/plasma cache' }
    },
    {
      id: 'dark_gotham',
      color: '#d63b3b',
      title: { fr: 'Noeud Gotham noir', en: 'Dark Gotham Node' },
      premise: {
        fr: 'Les variantes Joker et Batman contaminent la logique morale des failles avec du metal noir et des toxines.',
        en: 'Joker and Batman variants corrupt breach morality with dark metal and toxins.'
      },
      universes: ['Joker New 52', 'The Batman Who Laughs'],
      reward: { fr: 'Intel peur/critique', en: 'Fear/crit intel' }
    },
    {
      id: 'stage_resonance',
      color: '#f1c40f',
      title: { fr: 'Resonance de scene', en: 'Stage Resonance' },
      premise: {
        fr: 'Les groupes et univers musicaux transforment les failles en arene rythmique et amplifient les anomalies.',
        en: 'Bands and music worlds turn breaches into rhythm arenas and amplify anomalies.'
      },
      universes: MUSIC_ARC_UNIVERSES,
      reward: { fr: 'Bonus tempo et vitesse', en: 'Tempo and speed bonus' }
    },
    {
      id: 'arcane_paradox',
      color: '#d9b86b',
      title: { fr: 'Paradoxe arcane', en: 'Arcane Paradox' },
      premise: {
        fr: 'Magie absurde, quete du Graal, donjons et MMORPG francais se branchent sur les memes runes de stabilisation.',
        en: 'Absurd magic, Grail quests, dungeons, and French MMORPG codes connect to the same stabilization runes.'
      },
      universes: UNIQUE(['Discworld', 'Kaamelott', 'Dungeon Meshi', 'Noob', 'Harry Potter', 'Negima', 'Rosario + Vampire', ...EXPANDED_FACTION_UNIVERSES.arcane]),
      reward: { fr: 'Cache rune et defense', en: 'Rune and defense cache' }
    },
    {
      id: 'hell_circus',
      color: '#ff5b6e',
      title: { fr: 'Cabaret infernal', en: 'Infernal Cabaret' },
      premise: {
        fr: 'Hazbin Hotel, Digital Circus et les univers d horreur transforment la redemption en spectacle de breche.',
        en: 'Hazbin Hotel, Digital Circus, and horror worlds turn redemption into breach theater.'
      },
      universes: UNIQUE(['Hazbin Hotel', 'Digital Circus', 'Hellraiser', 'Saw', 'Chucky', 'Silent Hill', 'Scary Movie', ...EXPANDED_FACTION_UNIVERSES.horror.filter(universe => /Hotel|Circus|Hell|Saw|Chucky|Silent|Scary|Rocky|Elvira|Rob Zombie|House of 1000/.test(universe))]),
      reward: { fr: 'Cache controle et peur', en: 'Control and fear cache' }
    },
    {
      id: 'frontline_sci_fi',
      color: '#63d7ff',
      title: { fr: 'Front militaire sci-fi', en: 'Sci-Fi Military Front' },
      premise: {
        fr: 'Les soldats, pilotes, commandants et explorateurs spatiaux forment la ligne de defense principale contre le noyau.',
        en: 'Soldiers, pilots, commanders, and space explorers form the main defensive line against the core.'
      },
      universes: UNIQUE(['Gears of War', 'Halo', 'Stargate', 'Mass Effect', 'Star Wars', 'Le Cinquième Element', ...EXPANDED_FACTION_UNIVERSES.sciFi]),
      reward: { fr: 'Cache tactique et blindage', en: 'Tactical and armor cache' }
    },
    {
      id: 'containment_labs',
      color: '#65d7de',
      title: { fr: 'Protocoles de confinement', en: 'Containment Protocols' },
      premise: {
        fr: 'Laboratoires, stations et incidents biologiques imposent une logique de survie, d isolement et de purge.',
        en: 'Labs, stations, and biological incidents force survival, isolation, and purge logic.'
      },
      universes: UNIQUE(['Resident Evil', 'Dino Crisis', 'Dead Space', 'Half-Life', 'Portal', ...INFECTION_CONTAINMENT_ARC_UNIVERSES]),
      reward: { fr: 'Cache laboratoire et purge', en: 'Laboratory and purge cache' }
    },
    {
      id: 'cyber_reality',
      color: '#41ffac',
      title: { fr: 'Realites codees', en: 'Coded Realities' },
      premise: {
        fr: 'IA, realites virtuelles, cybercerveaux et mondes digitaux prouvent que la breche peut aussi corrompre le code.',
        en: 'AI, virtual realities, cyberbrains, and digital worlds prove the breach can also corrupt code.'
      },
      universes: UNIQUE(['The Matrix', 'Ghost in the Shell', 'Rick & Morty', 'Digimon', ...EXPANDED_FACTION_UNIVERSES.cyber]),
      reward: { fr: 'Cache cyber et vitesse', en: 'Cyber and speed cache' }
    },
    {
      id: 'duel_and_arena',
      color: '#e67e22',
      title: { fr: 'Duel, tournoi et braquage', en: 'Duel, Tournament, and Heist' },
      premise: {
        fr: 'Infiltration, cartes, arènes et braquages transforment les breches en defis de precision.',
        en: 'Infiltration, cards, arenas, and heists turn breaches into precision challenges.'
      },
      universes: ['Metal Gear', 'Payday', 'Yu-Gi-Oh', 'Guilty Gear', 'BlazBlue', 'Unreal'],
      reward: { fr: 'Cache technique et critique', en: 'Technique and critical cache' }
    },
    {
      id: 'wasteland_hellfront',
      color: '#ff4f2b',
      title: { fr: 'Front enfer et wasteland', en: 'Hell and Wasteland Front' },
      premise: {
        fr: 'Les mondes ruines, infernaux et motorises testent la capacite du reseau a survivre sans structure.',
        en: 'Ruined, hellish, and motorized worlds test whether the network can survive without structure.'
      },
      universes: ['Fallout', 'Doom', 'Mad Max'],
      reward: { fr: 'Cache apocalypse', en: 'Apocalypse cache' }
    },
    {
      id: 'urban_legends',
      color: '#cbd8c8',
      title: { fr: 'Legendes et icones d horreur', en: 'Horror Icons and Legends' },
      premise: {
        fr: 'Entites, tueurs, jeux pieges et cauchemars donnent au Multivers ses signatures de peur les plus lisibles.',
        en: 'Entities, killers, traps, and nightmares give the Multiverse its clearest fear signatures.'
      },
      universes: UNIQUE(['Slender Man', 'Resident Evil', 'Silent Hill', 'Chucky', 'Hellraiser', 'Saw', 'Scary Movie', ...EXPANDED_FACTION_UNIVERSES.horror]),
      reward: { fr: 'Cache peur et controle', en: 'Fear and control cache' }
    },
    {
      id: 'absurd_b_movie_front',
      color: '#ff9f43',
      title: { fr: 'Front B-movie et absurdites', en: 'B-Movie and Absurdity Front' },
      premise: {
        fr: 'Les univers volontairement idiots, parodiques ou impossibles prouvent que le Sans-Auteur peut aussi attaquer par le non-sens.',
        en: 'Deliberately silly, parodic, or impossible worlds prove the Authorless can also attack through nonsense.'
      },
      universes: ABSURD_ARC_UNIVERSES,
      reward: { fr: 'Cache parodie et chaos controle', en: 'Parody and controlled chaos cache' }
    },
    {
      id: 'kaiju_disaster_protocol',
      color: '#4fd7ff',
      title: { fr: 'Protocole kaiju et catastrophe', en: 'Kaiju and Disaster Protocol' },
      premise: {
        fr: 'Monstres geants, invasions et catastrophes de masse forcent A.R.C.A. a penser en evacuation plutot qu en duel.',
        en: 'Giant monsters, invasions, and mass disasters force A.R.C.A. to think in evacuations rather than duels.'
      },
      universes: KAIJU_DISASTER_ARC_UNIVERSES,
      reward: { fr: 'Cache evacuation et frappe lourde', en: 'Evacuation and heavy strike cache' }
    },
    {
      id: 'manga_war_council',
      color: '#b56dff',
      title: { fr: 'Conseil manga des guerres de destin', en: 'Manga Council of Fate Wars' },
      premise: {
        fr: 'Les mondes manga et anime imposent des lois d arc: rivalites, fronts militaires, maledictions, carnets et transformations.',
        en: 'Manga and anime worlds impose arc laws: rivalries, war fronts, curses, notebooks, and transformations.'
      },
      universes: MANGA_WAR_ARC_UNIVERSES,
      reward: { fr: 'Cache transformation et rivalite', en: 'Transformation and rivalry cache' }
    },
    {
      id: 'screen_archive_fracture',
      color: '#ff5b6e',
      title: { fr: 'Fracture des archives ecran', en: 'Screen Archive Fracture' },
      premise: {
        fr: 'Films, series, sitcoms et comedies francaises deviennent des archives instables ou le ton change plus vite que les regles.',
        en: 'Films, series, sitcoms, and French comedies become unstable archives where tone shifts faster than rules.'
      },
      universes: SCREEN_ARCHIVE_ARC_UNIVERSES,
      reward: { fr: 'Cache archive ecran', en: 'Screen archive cache' }
    },
    {
      id: 'infection_mutation_cordon',
      color: '#61ff59',
      title: { fr: 'Cordon infection et mutation', en: 'Infection and Mutation Cordon' },
      premise: {
        fr: 'Virus, parasites, morts releves, jouets hostiles et toxines imposent un cordon sanitaire autour de la Cite-Mosaique.',
        en: 'Viruses, parasites, raised dead, hostile toys, and toxins impose a quarantine cordon around Mosaic City.'
      },
      universes: INFECTION_CONTAINMENT_ARC_UNIVERSES,
      reward: { fr: 'Cache vaccin et purge', en: 'Vaccine and purge cache' }
    }
  ];

  const ARC_DETAIL_BY_ID = {
    xeno_yautja_war: {
      faction: { fr: 'Alliance du Nexus vs Libres-Fractures de chasse', en: 'Nexus Alliance vs Hunting Free-Fractures' },
      stakes: {
        fr: 'Si cette ligne tombe, les ruches apprennent a utiliser le Voile comme nid et les Yautja transforment le Nexus en reserve de chasse infinie.',
        en: 'If this line falls, hives learn to use the Veil as a nest and Yautja clans turn the Nexus into an endless hunting preserve.'
      },
      gameplay: {
        fr: 'Directive A.R.C.A.: tenir la ligne blindee, isoler le noyau dominant, employer les traces acide/plasma et contenir les essaims rapides.',
        en: 'A.R.C.A. directive: hold the armored line, isolate the dominant core, use acid/plasma traces, and contain fast swarms.'
      },
      finale: { fr: 'Sceller le Nid-Trophee avant qu il ne ponde dans plusieurs Trames a la fois.', en: 'Seal the Trophy-Hive before it breeds across several Threads at once.' }
    },
    dark_gotham: {
      faction: { fr: 'Effaces et Trone Brise', en: 'Erased and Broken Throne' },
      stakes: {
        fr: 'Gotham devient une experience morale: chaque victoire nourrit soit l ordre brutal, soit le chaos contagieux.',
        en: 'Gotham becomes a moral experiment: every victory feeds either brutal order or contagious chaos.'
      },
      gameplay: {
        fr: 'Directive A.R.C.A.: frapper vite, verrouiller la peur et finir la scene avant que le rire noir ne gagne en masse.',
        en: 'A.R.C.A. directive: strike fast, lock fear, and finish the scene before the black laugh gains mass.'
      },
      finale: { fr: 'Briser le rire noir sans donner au Sans-Auteur une preuve que toute histoire finit en nihilisme.', en: 'Break the black laugh without proving to the Authorless that every story ends in nihilism.' }
    },
    stage_resonance: {
      faction: { fr: 'Personas de Resonance et Archivistes', en: 'Resonance Personas and Archivists' },
      stakes: {
        fr: 'La musique maintient des Trames entieres en vie; si le rythme se corrompt, les souvenirs collectifs deviennent des armes.',
        en: 'Music keeps entire Threads alive; if rhythm corrupts, collective memory becomes a weapon.'
      },
      gameplay: {
        fr: 'Directive A.R.C.A.: synchroniser le tempo, armer les artefacts de scene et relancer les signatures avant extinction du rythme.',
        en: 'A.R.C.A. directive: synchronize tempo, arm stage artifacts, and cycle signatures before rhythm collapse.'
      },
      finale: { fr: 'Transformer la Scene Fantome en balise qui repousse le silence du Sans-Auteur.', en: 'Turn the Ghost Stage into a beacon that pushes back the Authorless silence.' }
    },
    arcane_paradox: {
      faction: { fr: 'Archivistes, Mages et Occulte', en: 'Archivists, Mages, and Occult' },
      stakes: {
        fr: 'Les runes de plusieurs mondes se contredisent et menacent de redefinir les lois internes du Nexus.',
        en: 'Runes from several worlds contradict each other and threaten to redefine the Nexus internal laws.'
      },
      gameplay: {
        fr: 'Directive A.R.C.A.: privilegier les sceaux defensifs, le controle et les reliques qui reforment la loi locale au lieu de simplement blesser.',
        en: 'A.R.C.A. directive: favor defensive seals, control, and relics that rebuild local law instead of merely wounding.'
      },
      finale: { fr: 'Recomposer un Grimoire d Equilibre sans laisser Veyr reecrire la carte des ruptures.', en: 'Rebuild a Grimoire of Balance without letting Veyr rewrite the rupture map.' }
    },
    hell_circus: {
      faction: { fr: 'Citadelle Blanche vs Cabaret infernal', en: 'White Citadel vs Infernal Cabaret' },
      stakes: {
        fr: 'Redemption, punition et spectacle fusionnent; les heros risquent de devenir des roles joues pour toujours.',
        en: 'Redemption, punishment, and spectacle fuse; heroes risk becoming roles performed forever.'
      },
      gameplay: {
        fr: 'Directive A.R.C.A.: garder le controle, purifier les roles imposes et amortir les mutations de phase.',
        en: 'A.R.C.A. directive: keep control, cleanse imposed roles, and blunt phase mutations.'
      },
      finale: { fr: 'Fermer le rideau sans effacer ceux qui cherchent encore une sortie.', en: 'Close the curtain without erasing those still looking for an exit.' }
    },
    frontline_sci_fi: {
      faction: { fr: 'Alliance du Nexus', en: 'Nexus Alliance' },
      stakes: {
        fr: 'C est la ligne militaire officielle du Nexus: si elle casse, aucune zone stable ne protege les civils de la Cite-Mosaique.',
        en: 'This is the official military line of the Nexus: if it breaks, no stable zone protects Mosaic City civilians.'
      },
      gameplay: {
        fr: 'Directive A.R.C.A.: renforcer les lignes de vie, croiser deux signatures sci-fi ou plus et confier les reliques de blindage aux porteurs de front.',
        en: 'A.R.C.A. directive: reinforce lifelines, cross two or more sci-fi signatures, and assign armor relics to front holders.'
      },
      finale: { fr: 'Construire le Rempart Atrium, premiere vraie defense contre le Noyau final.', en: 'Build the Atrium Bulwark, the first real defense against the final Core.' }
    },
    containment_labs: {
      faction: { fr: 'Protocoles de confinement A.R.C.A.', en: 'A.R.C.A. Containment Protocols' },
      stakes: {
        fr: 'Les incidents scientifiques prouvent que la Premiere Breche peut contaminer la biologie, le temps, la matiere et les IA.',
        en: 'Scientific incidents prove the First Breach can contaminate biology, time, matter, and AI.'
      },
      gameplay: {
        fr: 'Directive A.R.C.A.: survivre aux contaminations, affaiblir les mutations et alterner Resonance/Grille pour tenir les engagements longs.',
        en: 'A.R.C.A. directive: survive contamination, weaken mutations, and alternate Resonance/Grid protocols for long engagements.'
      },
      finale: { fr: 'Isoler le Laboratoire Zero avant qu il ne fabrique des copies infectees d autres heros.', en: 'Isolate Laboratory Zero before it manufactures infected copies of other heroes.' }
    },
    cyber_reality: {
      faction: { fr: 'IA & Cyber', en: 'AI & Cyber' },
      stakes: {
        fr: 'La Zone 404 revele que certaines breches ne sont pas des lieux, mais des permissions systeme volees.',
        en: 'Zone 404 reveals that some breaches are not places, but stolen system permissions.'
      },
      gameplay: {
        fr: 'Directive A.R.C.A.: gagner l initiative, interrompre les permissions volees et croiser deux signatures cyber ou plus pour accelerer le reseau.',
        en: 'A.R.C.A. directive: seize initiative, interrupt stolen permissions, and cross two or more cyber signatures to accelerate the network.'
      },
      finale: { fr: 'Installer un pare-feu narratif pour empecher le Sans-Auteur d effacer les traces memoire.', en: 'Install a narrative firewall to stop the Authorless from erasing memory traces.' }
    },
    duel_and_arena: {
      faction: { fr: 'Libres-Fractures', en: 'Free-Fractures' },
      stakes: {
        fr: 'Ces mondes refusent la guerre frontale: ils imposent contrat, duel, tournoi, braquage et regles locales.',
        en: 'These worlds reject frontal war: they impose contracts, duels, tournaments, heists, and local rules.'
      },
      gameplay: {
        fr: 'Directive A.R.C.A.: respecter les regles locales, viser les failles de contrat et adapter la cellule au protocole de rupture.',
        en: 'A.R.C.A. directive: respect local rules, target contract faults, and adapt the cell to the rupture protocol.'
      },
      finale: { fr: 'Gagner le Tournoi des Regles et forcer le Nexus a respecter les lois de chaque Trame.', en: 'Win the Tournament of Rules and force the Nexus to respect each Thread law.' }
    },
    wasteland_hellfront: {
      faction: { fr: 'Trone Brise', en: 'Broken Throne' },
      stakes: {
        fr: 'La fin du monde attire les mondes qui connaissent deja la ruine; ils veulent survivre, pas etre sauves.',
        en: 'The end of the world attracts worlds that already know ruin; they want to survive, not be saved.'
      },
      gameplay: {
        fr: 'Directive A.R.C.A.: encaisser la ruine, employer les reliques apocalypse et renverser les noyaux lourds avant epuisement.',
        en: 'A.R.C.A. directive: endure ruin, use apocalypse relics, and overturn heavy cores before exhaustion.'
      },
      finale: { fr: 'Transformer le Wasteland en avant-poste au lieu de le laisser devenir le futur par defaut.', en: 'Turn the Wasteland into an outpost instead of letting it become the default future.' }
    },
    urban_legends: {
      faction: { fr: 'Effaces', en: 'Erased' },
      stakes: {
        fr: 'La peur est la nourriture la plus facile du Sans-Auteur: elle efface les details et laisse seulement une silhouette.',
        en: 'Fear is the Authorless easiest food: it erases detail and leaves only a silhouette.'
      },
      gameplay: {
        fr: 'Directive A.R.C.A.: refuser la peur, purifier les pieges et frapper les silhouettes avant qu elles ne deviennent des blancs d archive.',
        en: 'A.R.C.A. directive: refuse fear, cleanse traps, and strike silhouettes before they become archive blanks.'
      },
      finale: { fr: 'Nommer les monstres pour les empecher de devenir des blancs dans les archives.', en: 'Name the monsters to stop them from becoming blanks in the archives.' }
    },
    absurd_b_movie_front: {
      faction: { fr: 'Libres-Fractures absurdes', en: 'Absurd Free-Fractures' },
      intro: { fr: 'A.R.C.A. confirme que le non-sens peut stabiliser une Trame aussi fort qu une prophetie.', en: 'A.R.C.A. confirms nonsense can stabilize a Thread as strongly as prophecy.' },
      stakes: {
        fr: 'Les mondes loufoques cassent les protocoles: si A.R.C.A. les ignore, ils deviennent des failles imprevisibles impossibles a classer.',
        en: 'Absurd worlds break protocols: if A.R.C.A. ignores them, they become unpredictable rifts impossible to classify.'
      },
      gameplay: {
        fr: 'Directive A.R.C.A.: utiliser les modes courts, accepter les modificateurs absurdes et convertir le chaos en bonus de relance.',
        en: 'A.R.C.A. directive: use short modes, accept absurd modifiers, and convert chaos into reroll bonuses.'
      },
      missions: [
        { fr: 'Classer trois anomalies parodiques sans les forcer dans une faction serieuse.', en: 'Classify three parody anomalies without forcing them into a serious faction.' },
        { fr: 'Transformer une breche gag en zone de diversion pour proteger les civils.', en: 'Turn a gag breach into a diversion zone to protect civilians.' },
        { fr: 'Sceller le Tribunal du Non-Sens avant qu il ne reecrive les recompenses.', en: 'Seal the Nonsense Tribunal before it rewrites rewards.' }
      ],
      outro: { fr: 'Le rire reste dangereux, mais il appartient maintenant a une archive lisible.', en: 'Laughter remains dangerous, but it now belongs to a readable archive.' },
      finale: { fr: 'Faire du ridicule une arme controlee contre le Sans-Auteur.', en: 'Turn ridicule into a controlled weapon against the Authorless.' },
      rewards: [
        { id: 'arc_absurd_skin_glitch_jester', type: 'skin', name: { fr: 'Apparence Bouffon Glitch', en: 'Glitch Jester Appearance' } },
        { id: 'arc_absurd_item_parody_stamp', type: 'item', name: { fr: 'Tampon de Parodie A.R.C.A.', en: 'A.R.C.A. Parody Stamp' } }
      ],
      claimReward: { gold: 360, shards: 75, tokens: 5 }
    },
    kaiju_disaster_protocol: {
      faction: { fr: 'Alliance du Nexus - Cellule evacuation', en: 'Nexus Alliance - Evacuation Cell' },
      intro: { fr: 'Les capteurs ne parlent plus de boss: ils parlent de masse, de panique et de villes entieres a deplacer.', en: 'Sensors no longer speak of bosses: they speak of mass, panic, and entire cities to move.' },
      stakes: {
        fr: 'Quand un kaiju ou une invasion franchit le Voile, gagner le duel ne suffit pas: il faut sauver la carte autour du combat.',
        en: 'When a kaiju or invasion crosses the Veil, winning the duel is not enough: the map around the fight must survive.'
      },
      gameplay: {
        fr: 'Directive A.R.C.A.: prioriser les tanks, les soutiens tactiques et les reliques de zone pour tenir les combats longs.',
        en: 'A.R.C.A. directive: prioritize tanks, tactical supports, and zone relics to hold long fights.'
      },
      missions: [
        { fr: 'Baliser une route d evacuation pendant qu un monstre geant traverse la breche.', en: 'Mark an evacuation route while a giant monster crosses the breach.' },
        { fr: 'Detourner une invasion martienne vers une zone sans civils.', en: 'Redirect a Martian invasion toward a civilian-free zone.' },
        { fr: 'Stabiliser une carcasse de kaiju avant contamination de la Cite-Mosaique.', en: 'Stabilize a kaiju carcass before Mosaic City contamination.' }
      ],
      outro: { fr: 'Les grosses menaces ne disparaissent pas; elles ont maintenant des couloirs de crise.', en: 'Huge threats do not vanish; they now have crisis corridors.' },
      finale: { fr: 'Transformer la catastrophe en protocole d evacuation reproductible.', en: 'Turn disaster into a repeatable evacuation protocol.' },
      rewards: [
        { id: 'arc_kaiju_skin_response_armor', type: 'skin', name: { fr: 'Apparence Cellule H.E.A.T.', en: 'H.E.A.T. Cell Appearance' } },
        { id: 'arc_kaiju_item_evac_beacon', type: 'item', name: { fr: 'Balise Evacuation Kaiju', en: 'Kaiju Evac Beacon' } }
      ],
      claimReward: { gold: 520, shards: 95, tokens: 4 }
    },
    manga_war_council: {
      faction: { fr: 'Archivistes des arcs de destin', en: 'Fate Arc Archivists' },
      intro: { fr: 'Les Trames manga n ouvrent pas seulement des mondes: elles imposent des arcs, des rivalites et des transformations.', en: 'Manga Threads do not only open worlds: they impose arcs, rivalries, and transformations.' },
      stakes: {
        fr: 'Si ces lois d arc se melangent sans cadre, chaque mission peut devenir une guerre finale avant que le joueur soit pret.',
        en: 'If these arc laws mix without structure, every mission can become a final war before the player is ready.'
      },
      gameplay: {
        fr: 'Directive A.R.C.A.: monter les niveaux, respecter les prerequis de personnages et reserver les trios aux conflits de synergie.',
        en: 'A.R.C.A. directive: raise levels, respect character prerequisites, and reserve trios for synergy conflicts.'
      },
      missions: [
        { fr: 'Isoler un carnet, une malediction ou un front militaire avant contamination d un autre arc.', en: 'Isolate a notebook, curse, or military front before it contaminates another arc.' },
        { fr: 'Forcer une transformation a rester un choix tactique et pas une reecriture permanente.', en: 'Force a transformation to remain a tactical choice, not a permanent rewrite.' },
        { fr: 'Sceller le Conseil des Rivaux sans effacer leurs histoires d origine.', en: 'Seal the Council of Rivals without erasing their origin stories.' }
      ],
      outro: { fr: 'Les arcs manga restent intenses, mais ils ne sautent plus les etapes de progression.', en: 'Manga arcs remain intense, but no longer skip progression steps.' },
      finale: { fr: 'Transformer les tropes de destin en routes jouables et coherentes.', en: 'Turn fate tropes into playable, coherent routes.' },
      rewards: [
        { id: 'arc_manga_skin_rival_mark', type: 'skin', name: { fr: 'Marque de Rivalite', en: 'Rival Mark' } },
        { id: 'arc_manga_item_arc_seal', type: 'item', name: { fr: 'Sceau de Chapitre Manga', en: 'Manga Chapter Seal' } }
      ],
      claimReward: { gold: 500, shards: 105, tokens: 5 }
    },
    screen_archive_fracture: {
      faction: { fr: 'Archivistes ecran et Cite-Mosaique', en: 'Screen Archivists and Mosaic City' },
      intro: { fr: 'Les archives ecran changent de ton brutalement: sitcom, comedie, SF, drame et horreur partagent parfois la meme adresse.', en: 'Screen archives shift tone brutally: sitcom, comedy, sci-fi, drama, and horror sometimes share the same address.' },
      stakes: {
        fr: 'Sans tri, les portails de films et series deviennent un bruit de fond qui casse l immersion et dilue le lore central.',
        en: 'Without sorting, film and series portals become background noise that breaks immersion and dilutes core lore.'
      },
      gameplay: {
        fr: 'Directive A.R.C.A.: classer par ton, placer les Trames inactives en reserve et ouvrir seulement les archives utiles au chapitre courant.',
        en: 'A.R.C.A. directive: classify by tone, reserve inactive Threads, and open only archives useful to the current chapter.'
      },
      missions: [
        { fr: 'Recoller une archive comique sans lui retirer son absurdité.', en: 'Repair a comedy archive without removing its absurdity.' },
        { fr: 'Separer une menace de serie d un portail de campagne principale.', en: 'Separate a series threat from a main campaign portal.' },
        { fr: 'Graver un index ecran pour empecher les doublons de Trame.', en: 'Engrave a screen index to prevent Thread duplicates.' }
      ],
      outro: { fr: 'Chaque archive ecran garde son ton sans envahir les autres pages.', en: 'Every screen archive keeps its tone without invading other pages.' },
      finale: { fr: 'Faire des films et series une bibliotheque, pas un tas de portails.', en: 'Make films and series a library, not a pile of portals.' },
      rewards: [
        { id: 'arc_screen_skin_archive_projectionist', type: 'skin', name: { fr: 'Apparence Projectionniste', en: 'Projectionist Appearance' } },
        { id: 'arc_screen_item_tone_index', type: 'item', name: { fr: 'Index de Tonalite', en: 'Tone Index' } }
      ],
      claimReward: { gold: 430, shards: 90, tokens: 4 }
    },
    infection_mutation_cordon: {
      faction: { fr: 'Confinement A.R.C.A. - Biohazard', en: 'A.R.C.A. Containment - Biohazard' },
      intro: { fr: 'Certaines menaces ne veulent pas gagner: elles veulent se propager.', en: 'Some threats do not want to win: they want to spread.' },
      stakes: {
        fr: 'Infections, parasites et mutations peuvent transformer les heros debloques en vecteurs narratifs si le cordon tombe.',
        en: 'Infections, parasites, and mutations can turn unlocked heroes into narrative vectors if the cordon falls.'
      },
      gameplay: {
        fr: 'Directive A.R.C.A.: nettoyer les vagues, reduire les duplications hostiles et favoriser les artefacts de purge.',
        en: 'A.R.C.A. directive: clean waves, reduce hostile duplications, and favor purge artifacts.'
      },
      missions: [
        { fr: 'Fermer une zone infectee avant que ses ennemis entrent dans le pool commun.', en: 'Close an infected zone before its enemies enter the shared pool.' },
        { fr: 'Extraire un vaccin de Trame sous pression de boss evolutif.', en: 'Extract a Thread vaccine under evolving boss pressure.' },
        { fr: 'Sceller le Cordon Vert autour de la Cite-Mosaique.', en: 'Seal the Green Cordon around Mosaic City.' }
      ],
      outro: { fr: 'Le Nexus sait maintenant distinguer menace, porteur et remede.', en: 'The Nexus now knows how to distinguish threat, carrier, and cure.' },
      finale: { fr: 'Garder les infections jouables sans les laisser devenir le jeu entier.', en: 'Keep infections playable without letting them become the whole game.' },
      rewards: [
        { id: 'arc_infection_skin_green_cordon', type: 'skin', name: { fr: 'Apparence Cordon Vert', en: 'Green Cordon Appearance' } },
        { id: 'arc_infection_item_thread_vaccine', type: 'item', name: { fr: 'Vaccin de Trame', en: 'Thread Vaccine' } }
      ],
      claimReward: { gold: 470, shards: 100, tokens: 5 }
    }
  };

  const COLLECTION_REWARDS = [
    {
      id: 'alien_saga',
      title: { fr: 'Saga Alien complete', en: 'Complete Alien Saga' },
      universes: ['Alien', 'Aliens', 'Alien 3', 'Alien Resurrection', 'Prometheus', 'Alien: Covenant', 'Alien: Romulus'],
      reward: { gold: 650, shards: 120, tokens: 4 },
      bonus: { fr: 'Cache Weyland-Yutani: ressources, Fragments et Jetons.', en: 'Weyland-Yutani cache: resources, Shards, and Tokens.' }
    },
    {
      id: 'predator_hunts',
      title: { fr: 'Chasses Predator completees', en: 'Completed Predator Hunts' },
      universes: ['Predator', 'Predator 2', 'Predators', 'The Predator', 'Prey', 'Predator: Killer of Killers', 'Predator: Badlands'],
      reward: { gold: 620, shards: 105, tokens: 4 },
      bonus: { fr: 'Cache Yautja: prime de chasse et trophees.', en: 'Yautja cache: hunt bounty and trophies.' }
    },
    {
      id: 'avp_crossfire',
      title: { fr: 'Croisement AVP verrouille', en: 'AVP Crossfire Locked' },
      universes: ['Alien vs Predator', 'Aliens vs Predator: Requiem'],
      reward: { gold: 280, shards: 60, tokens: 3 },
      bonus: { fr: 'Cache pyramide: bonus court mais intense.', en: 'Pyramid cache: short but intense bonus.' }
    },
    {
      id: 'music_wave',
      title: { fr: 'Onde musicale stabilisee', en: 'Stabilized Music Wave' },
      universes: ['Rammstein', 'System of a Down', 'Rob Zombie', 'Daft Punk', 'Oliver Tree', 'Vocaloid'],
      reward: { gold: 520, shards: 90, tokens: 3 },
      bonus: { fr: 'Cache backstage: tempo, Fragments et Jetons.', en: 'Backstage cache: tempo, Shards, and Tokens.' }
    },
    {
      id: 'arcane_table',
      title: { fr: 'Table arcane reunie', en: 'Arcane Table Reunited' },
      universes: ['Discworld', 'Kaamelott', 'Dungeon Meshi', 'Noob', 'Harry Potter', 'Negima', 'Rosario + Vampire'],
      reward: { gold: 420, shards: 85, tokens: 3 },
      bonus: { fr: 'Cache grimoire: stabilisation magique durable.', en: 'Grimoire cache: durable magical stabilization.' }
    },
    {
      id: 'dark_stage',
      title: { fr: 'Scene sombre controlee', en: 'Dark Stage Controlled' },
      universes: ['Joker New 52', 'The Batman Who Laughs', 'Hazbin Hotel', 'Digital Circus'],
      reward: { gold: 430, shards: 80, tokens: 3 },
      bonus: { fr: 'Cache theatre noir: controle, peur et anomalie.', en: 'Dark theater cache: control, fear, and anomaly.' }
    },
    {
      id: 'sci_fi_command',
      title: { fr: 'Commandement sci-fi', en: 'Sci-Fi Command' },
      universes: ['Gears of War', 'Halo', 'Stargate', 'Mass Effect', 'Star Wars', 'Le Cinquième Element'],
      reward: { gold: 600, shards: 110, tokens: 4 },
      bonus: { fr: 'Cache commandement: ressources lourdes et fragments.', en: 'Command cache: heavy resources and fragments.' }
    },
    {
      id: 'containment_protocol',
      title: { fr: 'Confinement biologique', en: 'Biological Containment' },
      universes: ['Resident Evil', 'Dino Crisis', 'Dead Space', 'Half-Life', 'Portal'],
      reward: { gold: 520, shards: 95, tokens: 3 },
      bonus: { fr: 'Cache confinement: bonus de survie et purge.', en: 'Containment cache: survival and purge bonus.' }
    },
    {
      id: 'coded_realities',
      title: { fr: 'Realites codees', en: 'Coded Realities' },
      universes: ['The Matrix', 'Ghost in the Shell', 'Rick & Morty', 'Digimon'],
      reward: { gold: 460, shards: 85, tokens: 3 },
      bonus: { fr: 'Cache code: vitesse, hack et stabilisation digitale.', en: 'Code cache: speed, hacking, and digital stabilization.' }
    },
    {
      id: 'arena_specialists',
      title: { fr: 'Specialistes d arene', en: 'Arena Specialists' },
      universes: ['Metal Gear', 'Payday', 'Yu-Gi-Oh', 'Guilty Gear', 'BlazBlue', 'Unreal'],
      reward: { gold: 560, shards: 95, tokens: 4 },
      bonus: { fr: 'Cache precision: critique, duel et tactique.', en: 'Precision cache: critical, duel, and tactics.' }
    },
    {
      id: 'apocalypse_front',
      title: { fr: 'Front apocalypse', en: 'Apocalypse Front' },
      universes: ['Fallout', 'Doom', 'Mad Max'],
      reward: { gold: 380, shards: 75, tokens: 3 },
      bonus: { fr: 'Cache apocalypse: violence brute et endurance.', en: 'Apocalypse cache: raw violence and endurance.' }
    },
    {
      id: 'horror_roster',
      title: { fr: 'Registre des icones horrifiques', en: 'Horror Icon Registry' },
      universes: ['Slender Man', 'Silent Hill', 'Chucky', 'Hellraiser', 'Saw', 'Scary Movie'],
      reward: { gold: 500, shards: 90, tokens: 3 },
      bonus: { fr: 'Cache horreur: peur, controle et anomalies classees.', en: 'Horror cache: fear, control, and classified anomalies.' }
    }
  ];

  const BREACH_TIMELINE = [
    {
      id: 't0',
      unlockClears: 0,
      title: { fr: 'T0 - Detection initiale', en: 'T0 - Initial Detection' },
      text: {
        fr: 'Les premiers mondes servent de balises. Chaque victoire transforme une faille sauvage en coordonnee stable.',
        en: 'The first worlds act as beacons. Each win turns a wild breach into a stable coordinate.'
      }
    },
    {
      id: 't1',
      unlockClears: 6,
      title: { fr: 'T1 - Regroupement par signatures', en: 'T1 - Signature Grouping' },
      text: {
        fr: 'Les univers commencent a se regrouper: science-fiction militaire, horreur, cyber-realite et magie.',
        en: 'Universes begin clustering: military sci-fi, horror, cyber-reality, and magic.'
      }
    },
    {
      id: 't2',
      unlockClears: 12,
      title: { fr: 'T2 - Multiplication des variantes', en: 'T2 - Variant Multiplication' },
      text: {
        fr: 'Les films d une meme franchise forment des timelines independantes, chacune avec son noyau et son boss.',
        en: 'Films from the same franchise form independent timelines, each with its own core and boss.'
      }
    },
    {
      id: 't3',
      unlockClears: 20,
      title: { fr: 'T3 - Resonance culturelle', en: 'T3 - Cultural Resonance' },
      text: {
        fr: 'Les mondes musicaux et comiques prouvent que la Singularity absorbe aussi les codes de scene, de ton et de mythe.',
        en: 'Music and comedy worlds prove the Singularity also absorbs stage, tone, and myth codes.'
      }
    },
    {
      id: 't4',
      unlockClears: FINAL_STAGE_REQUIRED_CLEARS,
      title: { fr: 'T4 - Ouverture du noyau', en: 'T4 - Core Opening' },
      text: {
        fr: 'Assez de coordonnees sont stabilisees pour attaquer le Breach Singularity Core sans perdre le reseau.',
        en: 'Enough coordinates are stabilized to strike the Breach Singularity Core without losing the network.'
      }
    }
  ];

  const UNIVERSE_MODIFIERS = createUniverseModifiers();

  const SHOP_ITEM_UNIVERSE_HINTS = {
    millennium_puzzle: 'Yu-Gi-Oh',
    bandana_infinite: 'Metal Gear',
    crucible_guard: 'Doom',
    udamage_power: 'Unreal'
  };
  const getShopItemUniverse = (item) => item.universe || SHOP_ITEM_UNIVERSE_HINTS[item.id] || null;

  // Resolve combat entries against the runtime DB so late lore/OpenAI metadata
  // remains available to the shop instead of being lost in its price projection.
  const resolveShopItem = (item) => {
    const universe = getShopItemUniverse(item);
    const eventDetails = item.isCombatEvent ? EVENT_ITEMS_DB[universe] : null;
    const runtimeDetails = eventDetails?.id === item.id ? eventDetails : {};
    return {
      ...item,
      ...runtimeDetails,
      universe,
      isCombatEvent: Boolean(item.isCombatEvent),
      tokenCost: item.tokenCost
    };
  };

  // List of high-tier items in the Event Shop
  const EVENT_SHOP_ITEMS = [
    { id: 'millennium_puzzle', name: { en: 'Millennium Puzzle', fr: 'Puzzle du Millénium' }, boost: { hp: 100, atk: 10, def: 5 }, tokenCost: 3 },
    { id: 'bandana_infinite', name: { en: 'Infinite Bandana', fr: 'Bandana Infini' }, boost: { atk: 12 }, tokenCost: 3 },
    { id: 'crucible_guard', name: { en: 'Crucible Hilt', fr: 'Creuset de Chasse' }, boost: { atk: 18 }, tokenCost: 4 },
    { id: 'udamage_power', name: { en: 'Amplificateur U-Damage', fr: 'Double Dégâts U-Damage' }, boost: { atk: 15 }, tokenCost: 4 },
    // Event Items (usable in combat)
    { id: 'evt_fo_nuke', name: { en: 'Fat Man Nuke Launcher', fr: 'Fat Man Lance-Nuke' }, isCombatEvent: true, universe: 'Fallout', tokenCost: 5 },
    { id: 'evt_doom_quad', name: { en: 'Quad Damage Powerup', fr: 'Multiplicateur Quad Damage' }, isCombatEvent: true, universe: 'Doom', tokenCost: 6 },
    { id: 'evt_ut_redeemer', name: { en: 'Redeemer Missile Targeter', fr: 'Viseur de Missile Rédempteur' }, isCombatEvent: true, universe: 'Unreal', tokenCost: 8 },
    ...EXPANDED_EVENT_SHOP_ITEMS
  ].map(resolveShopItem);
  const visibleEventShopItems = EVENT_SHOP_ITEMS.filter(item => (
    (!item.universe || isUniverseVisible(item.universe))
    && !isAssetDisabled('gear', item.id)
  ));
  const getShopItemAccent = (item) => {
    const universe = getShopItemUniverse(item);
    return UNIVERSE_MODIFIERS[universe]?.color
      || LORE_DB[universe]?.accent
      || (item.isCombatEvent ? '#ff4500' : '#39c5bb');
  };
  const getShopItemGlyph = (item) => {
    if (item.id.includes('nuke')) return 'NUKE';
    if (item.id.includes('quad') || item.id.includes('udamage')) return 'X4';
    if (item.id.includes('redeemer')) return 'MISSILE';
    if (item.id.includes('puzzle')) return 'SIGIL';
    if (item.id.includes('bandana')) return 'INF';
    if (item.id.includes('crucible')) return 'BLADE';
    return item.isCombatEvent ? 'TRIGGER' : 'RELIC';
  };
  const getShopItemSummary = (item) => {
    if (item.isCombatEvent) {
      const eventDetails = EVENT_ITEMS_DB[item.universe];
      return eventDetails
        ? getEventLore(eventDetails)
        : (lang === 'fr'
          ? `Declencheur de combat synchronise ${item.universe}.`
          : `${item.universe} synchronized combat trigger.`);
    }
    return lang === 'fr'
      ? getGearLoreDescription({
        item: {
          ...item,
          universe: getShopItemUniverse(item) || 'Nexus de Convergence',
          name: item.name,
          boost: item.boost || {}
        },
        lang,
        lore: LORE_DB[getShopItemUniverse(item)]
      })
      : getGearLoreDescription({
        item: {
          ...item,
          universe: getShopItemUniverse(item) || 'Nexus de Convergence',
          name: item.name,
          boost: item.boost || {}
        },
        lang,
        lore: LORE_DB[getShopItemUniverse(item)]
      });
  };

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

  const getHeroStats = (hero, gearMap = equippedGear, teamIds = activeTeam) => {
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
    const squadCats = teamIds.map(id => HEROES_DB.find(h => h.id === id)?.category || '');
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

    const teamUniverses = teamIds
      .map(id => HEROES_DB.find(h => h.id === id)?.universe)
      .filter(Boolean);
    stats = applyFactionBonuses(stats, {
      heroUniverse: hero.universe,
      teamUniverses,
      stage: selectedBriefingStage,
      reputationProgress: activityProgress.reputationProgress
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
    const gearId = gearMap[hero.id];
    if (gearId) {
      const isUpgraded = gearId.endsWith('_plus');
      const baseGearId = isUpgraded ? gearId.replace('_plus', '') : gearId;
      const gear = EQUIP_ITEMS_DB.find(it => it.id === baseGearId) || getSpecialEventRewardById(baseGearId);
      if (gear && isGearContentPackVisible(gear) && !isAssetDisabled('gear', baseGearId) && gear.boost) {
        const factor = isUpgraded ? 2 : 1;
        if (gear.boost.hp) stats.hp += gear.boost.hp * factor;
        if (gear.boost.atk) stats.atk += gear.boost.atk * factor;
        if (gear.boost.def) stats.def += gear.boost.def * factor;
        if (gear.boost.spd) stats.spd += gear.boost.spd * factor;
      }
    }
    // Match the battle preparation order: collection bonuses include equipped
    // relics. Mission-only modifiers remain on the actual deployment screen.
    if (collectionBonusCount > 0) {
      const collectionFactor = 1 + Math.min(0.3, collectionBonusCount * 0.02);
      stats.hp = Math.round(stats.hp * collectionFactor);
      stats.atk = Math.round(stats.atk * collectionFactor);
      stats.def = Math.round(stats.def * collectionFactor);
      stats.spd = Math.round(stats.spd * collectionFactor);
    }
    return stats;
  };

  const getUpgradeCost = (heroId) => {
    const currentLvl = heroLevels[heroId] || 1;
    return currentLvl * 60;
  };

  const notifyNexus = (message, tone = 'info') => {
    setNexusMessage({ message, tone, stamp: Date.now() });
    window.clearTimeout(notifyNexus.timeoutId);
    notifyNexus.timeoutId = window.setTimeout(() => setNexusMessage(null), 3200);
  };

  const getLockedReason = (stage) => {
    const ocDlcPack = stage?.ocDlc ? getOcDlcPackByUniverse(stage.universe) : null;
    if (ocDlcPack) {
      const missionIndex = ocDlcPack.missions.findIndex(mission => mission.id === stage.id);
      const mission = missionIndex >= 0 ? ocDlcPack.missions[missionIndex] : stage;
      const missionName = getLocalizedText(mission.displayName || mission.name, lang, stage.name);
      if (!isUniverseVisible(ocDlcPack.universe)) {
        return lang === 'fr'
          ? `Acte annexe en réserve : active ${getLocalizedText(ocDlcPack.title, lang)} dans la bibliothèque OC pour ouvrir ${missionName}.`
          : `Standalone act in reserve: activate ${getLocalizedText(ocDlcPack.title, lang)} in the OC library to open ${missionName}.`;
      }
      if (isStageCompletedById(mission.id)) {
        return lang === 'fr'
          ? `Mission stabilisée dans cet acte annexe : ${missionName} peut être rejouée.`
          : `Mission stabilized in this standalone act: ${missionName} can be replayed.`;
      }
      if (isOcDlcMissionUnlocked(mission, completedStages)) {
        return lang === 'fr'
          ? `Mission disponible dans cet acte annexe : ${missionName}.`
          : `Mission available in this standalone act: ${missionName}.`;
      }
      const previousMission = ocDlcPack.missions.find(entry => entry.id === mission.previousStageId);
      const previousName = getLocalizedText(previousMission?.displayName || previousMission?.name, lang, previousMission?.name);
      return lang === 'fr'
        ? `Mission scellée : termine d’abord ${previousName || 'la mission précédente de cet acte'}. Aucune progression de campagne principale n’est requise.`
        : `Mission sealed: complete ${previousName || 'the previous mission in this act'} first. No main campaign progress is required.`;
    }

    const ocMission = getOcMissionForStage(stage);
    if (ocMission) {
      const missionIndex = OC_CAMPAIGN_MISSIONS.findIndex(entry => entry.id === ocMission.id);
      const previousMissions = getPreviousOcMissions(ocMission);
      const missingPreviousMissions = getMissingPreviousOcMissions(ocMission);
      const missionName = getLocalizedText(ocMission.displayName, lang, ocMission.name);
      if (isStageCompletedById(ocMission.id)) {
        return lang === 'fr'
          ? `Operation ${missionIndex + 1}/${OC_CAMPAIGN_MISSIONS.length} deja stabilisee: ${missionName} peut etre rejouee.`
          : `Operation ${missionIndex + 1}/${OC_CAMPAIGN_MISSIONS.length} already stabilized: ${missionName} can be replayed.`;
      }
      if (missingPreviousMissions.length === 0) {
        return lang === 'fr'
          ? `Operation ${missionIndex + 1}/${OC_CAMPAIGN_MISSIONS.length} disponible: ${missionName}.`
          : `Operation ${missionIndex + 1}/${OC_CAMPAIGN_MISSIONS.length} available: ${missionName}.`;
      }
      const requiredMission = missingPreviousMissions[0];
      const requiredMissionName = getLocalizedText(requiredMission.displayName, lang, requiredMission.name);
      const stabilizedPrevious = previousMissions.length - missingPreviousMissions.length;
      const lockLabel = ocMission.campaignFinale
        ? (lang === 'fr' ? 'Finale OC scellee' : 'OC finale sealed')
        : (lang === 'fr' ? `Operation ${missionIndex + 1} verrouillee` : `Operation ${missionIndex + 1} locked`);
      return lang === 'fr'
        ? `${lockLabel}: termine d abord ${requiredMissionName} (${stabilizedPrevious}/${previousMissions.length} operations precedentes stabilisees).`
        : `${lockLabel}: complete ${requiredMissionName} first (${stabilizedPrevious}/${previousMissions.length} previous operations stabilized).`;
    }

    if (stage.requiredLeadInStageId && !completedStages.includes(stage.requiredLeadInStageId)) {
      return lang === 'fr'
        ? `Épreuve hybride scellée : termine d abord la phase hostile #${stage.requiredLeadInStageId}.`
        : `Hybrid trial sealed: complete hostile phase #${stage.requiredLeadInStageId} first.`;
    }

    const required = getStageRequiredClears(stage);
    const missing = Math.max(0, required - completedStages.length);
    const baseText = required > 0
      ? (lang === 'fr'
        ? `Progression Nexus: ${Math.min(completedStages.length, required)}/${required} breches stabilisees.`
        : `Nexus progress: ${Math.min(completedStages.length, required)}/${required} breaches stabilized.`)
      : null;
    if (stage.characterArc || stage.universeArc || stage.trioArc) {
      return getArcUnlockRequirementText(stage);
    }
    if (stage.fusionMission) {
      const sourceNeed = Math.min(2, stage.sourceUniverses?.length || 1);
      const sourceText = lang === 'fr'
        ? `Sources de fusion: ${getFusionSourceClears(stage)}/${sourceNeed} Trames sources deja stabilisees.`
        : `Fusion sources: ${getFusionSourceClears(stage)}/${sourceNeed} source Threads already stabilized.`;
      return [sourceText, baseText].filter(Boolean).join(' ');
    }
    if (stage.finalGameBoss) {
      return [baseText, lang === 'fr'
        ? 'Final A.R.C.A.: le noyau Sans-Auteur reste masque tant que le reseau de failles principales n est pas assez stabilise.'
        : 'A.R.C.A. finale: the Authorless core stays masked until the main breach network is stabilized enough.'
      ].filter(Boolean).join(' ');
    }
    if (missing <= 0) {
      return lang === 'fr'
        ? `${stage.universe} est disponible: selectionne une equipe puis lance la mission.`
        : `${stage.universe} is available: select a team and launch the mission.`;
    }
    return lang === 'fr'
      ? `Coordonnees verrouillees: stabilise encore ${missing} breche${missing > 1 ? 's' : ''} pour ouvrir ${stage.universe}.`
      : `Coordinates locked: stabilize ${missing} more breach${missing > 1 ? 'es' : ''} to open ${stage.universe}.`;
  };

  const announceLevel = heroId => {
    const next = (heroLevels[heroId] || 1) + 1;
    const colour = SPRITE_PALETTES.find(p => p.level === next);
    const message = lang === 'fr' ? 'Niveau ' + next + ' atteint.' : 'Level ' + next + ' reached.';
    notifyNexus(colour ? message + (lang === 'fr'
      ? ' Palette ' + colour.name.fr + ' débloquée dans le vestiaire.'
      : ' ' + colour.name.en + ' palette unlocked in the wardrobe.') : message, 'success');
  };

  const handleLevelUp = (heroId) => {
    const cost = getUpgradeCost(heroId);
    if (gold < cost) {
      notifyNexus(lang === 'fr' ? `Or insuffisant: ${cost} requis pour renforcer cette signature.` : `Not enough Gold: ${cost} required to reinforce this signature.`, 'warn');
      return;
    }

    setGold(prev => prev - cost);
    setHeroLevels(prev => ({
      ...prev,
      [heroId]: (prev[heroId] || 1) + 1
    }));
    announceLevel(heroId);
    sound.playSfx('levelup');
  };

  const handleLevelUpPotion = (heroId) => {
    const cost = 20;
    if (breachShards < cost) {
      notifyNexus(lang === 'fr' ? 'Fragments insuffisants pour condenser une potion EXP.' : 'Not enough Shards to condense an EXP potion.', 'warn');
      return;
    }

    setBreachShards(prev => prev - cost);
    setHeroLevels(prev => ({
      ...prev,
      [heroId]: (prev[heroId] || 1) + 1
    }));
    announceLevel(heroId);
    sound.playSfx('levelup');
  };

  const previewRelicAssignment = () => {
    if (squadProposalBusy) return;
    const proposal = proposeRelicAssignment({
      team: activeTeam, equippedGear, inventoryIds: inventory,
      items: [...new Set([...inventory, ...Object.values(equippedGear).filter(Boolean)])].map(getGearDisplay).filter(Boolean)
    });
    setSquadProposal({
      ...proposal,
      sourceKey: squadProposalSourceKey,
      changed: proposal.changes.length > 0,
      beforeReadiness: getReadinessForTeam(activeTeam),
      afterReadiness: getReadinessForTeam(activeTeam, proposal.after),
      beforeStats: getSquadStats(activeTeam),
      afterStats: getSquadStats(activeTeam, proposal.after)
    });
    sound.playSfx('click');
  };

  const toggleActiveHero = (heroId) => {
    if (activeTeam.includes(heroId)) {
      if (activeTeam.length > 1) {
        setActiveTeam(prev => prev.filter(id => id !== heroId));
        sound.playSfx('click');
      } else {
        notifyNexus(lang === 'fr' ? 'Impossible: le Nexus exige au moins une unite active.' : 'Impossible: Nexus requires at least one active unit.', 'warn');
        sound.playSfx('click');
      }
    } else {
      if (activeTeam.length < 3) {
        setActiveTeam(prev => [...prev, heroId]);
        sound.playSfx('click');
      } else {
        notifyNexus(lang === 'fr' ? 'Escouade complete: retire une unite avant d en deployer une autre.' : 'Squad full: bench one unit before deploying another.', 'warn');
        sound.playSfx('click');
      }
    }
  };

  // Equip regular gear
  const equipItem = (heroId, itemId) => {
    setEquippedGear(prev => ({
      ...prev,
      [heroId]: itemId
    }));
    notifyNexus(lang === 'fr' ? 'Relique synchronisee avec la signature du heros.' : 'Relic synchronized with the hero signature.', 'success');
    sound.playSfx('levelup');
  };

  const unequipItem = (heroId) => {
    setEquippedGear(prev => ({
      ...prev,
      [heroId]: null
    }));
    sound.playSfx('click');
  };

  // Equip combat Event Item
  const equipEventItem = (heroId, itemId) => {
    const hero = HEROES_DB.find(h => h.id === heroId);
    const expectedEvent = hero ? EVENT_ITEMS_DB[hero.universe]?.id : null;
    if (expectedEvent !== itemId) {
      notifyNexus(lang === 'fr' ? 'Objet refuse: cette anomalie ne correspond pas au lore du heros.' : 'Item rejected: this anomaly does not match the hero lore.', 'warn');
      sound.playSfx('click');
      return;
    }
    setEquippedEventItems(prev => ({
      ...prev,
      [heroId]: itemId
    }));
    notifyNexus(lang === 'fr' ? 'Objet evenementiel arme pour la prochaine breche.' : 'Event item armed for the next breach.', 'success');
    sound.playSfx('levelup');
  };

  const unequipEventItem = (heroId) => {
    setEquippedEventItems(prev => ({
      ...prev,
      [heroId]: null
    }));
    sound.playSfx('click');
  };

  // Event shop purchase
  const buyShopItem = (item) => {
    if (isAssetDisabled('gear', item.id)) {
      notifyNexus(lang === 'fr' ? 'Prototype desactive par le panneau admin.' : 'Prototype disabled by the admin panel.', 'warn');
      return;
    }
    if (inventory.includes(item.id)) {
      notifyNexus(lang === 'fr' ? 'Prototype deja indexe dans l inventaire.' : 'Prototype already indexed in inventory.', 'warn');
      return;
    }
    if (eventTokens < item.tokenCost) {
      notifyNexus(lang === 'fr' ? `Jetons insuffisants: ${item.tokenCost} requis pour ce prototype.` : `Not enough Event Tokens: ${item.tokenCost} required for this prototype.`, 'warn');
      return;
    }

    setEventTokens(prev => prev - item.tokenCost);
    setInventory(prev => [...prev, item.id]);
    notifyNexus(lang === 'fr' ? 'Prototype transfere dans l inventaire Nexus.' : 'Prototype transferred into Nexus inventory.', 'success');
    sound.playSfx('levelup');
  };

  const getCompletedUniversesCount = (universes) => {
    return universes.filter(universe => {
      const stageId = UNIVERSE_TO_STAGE_ID[universe];
      return stageId && completedStages.includes(stageId);
    }).length;
  };

  const isCollectionComplete = (collection) => {
    if (Object.prototype.hasOwnProperty.call(collection, 'complete')) return Boolean(collection.complete);
    return getCompletedUniversesCount(collection.universes) === collection.universes.length;
  };
  const getCollectionMarkerId = (collection) => `collection_reward_${collection.id}`;
  const getArcMarkerId = (arc) => `arc_reward_${arc.id}`;

  const claimCollectionReward = (collection) => {
    const markerId = getCollectionMarkerId(collection);
    if (inventory.includes(markerId)) {
      notifyNexus(lang === 'fr' ? 'Cache deja reclamee: le bonus passif reste actif.' : 'Cache already claimed: passive bonus remains active.', 'warn');
      return;
    }
    if (!isCollectionComplete(collection)) {
      notifyNexus(lang === 'fr' ? 'Collection incomplete: stabilise tous les mondes lies a cette franchise.' : 'Collection incomplete: stabilize every linked franchise world.', 'warn');
      return;
    }

    setGold(prev => prev + collection.reward.gold);
    setBreachShards(prev => prev + collection.reward.shards);
    setEventTokens(prev => prev + collection.reward.tokens);
    setInventory(prev => [...prev, markerId]);
    notifyNexus(lang === 'fr' ? 'Cache de franchise ouverte: bonus passif permanent ajoute.' : 'Franchise cache opened: permanent passive bonus added.', 'success');
    sound.playSfx('levelup');
  };

  const claimArcReward = (arc) => {
    const markerId = getArcMarkerId(arc);
    const complete = arc.total > 0 && arc.completed >= arc.total;
    if (inventory.includes(markerId)) {
      notifyNexus(lang === 'fr' ? 'Arc deja recompense: les bonus restent actifs.' : 'Arc already rewarded: bonuses remain active.', 'warn');
      return;
    }
    if (!complete) {
      notifyNexus(lang === 'fr' ? 'Arc incomplet: stabilise toutes ses Trames avant de reclamer la cache.' : 'Arc incomplete: stabilize every Thread before claiming the cache.', 'warn');
      return;
    }

    const reward = arc.claimReward || { gold: 300, shards: 60, tokens: 2 };
    const rewardIds = (arc.rewards || []).map(item => item.id).filter(Boolean);
    setGold(prev => prev + reward.gold);
    setBreachShards(prev => prev + reward.shards);
    setEventTokens(prev => prev + reward.tokens);
    setInventory(prev => {
      const next = [...prev, markerId];
      rewardIds.forEach(itemId => {
        if (!next.includes(itemId)) next.push(itemId);
      });
      return next;
    });
    notifyNexus(lang === 'fr' ? 'Cache d arc ouverte: apparences, trace speciale et passif Nexus graves.' : 'Arc cache opened: appearances, special trace, and Nexus passive engraved.', 'success');
    sound.playSfx('levelup');
  };

  const handleFuseRelic = (baseItemId) => {
    if (gold < 150) {
      notifyNexus(lang === 'fr' ? 'Fusion refusee: 150 Or requis pour stabiliser la relique +.' : 'Fusion refused: 150 Gold required to stabilize the relic +.', 'warn');
      return;
    }

    const instancesIndices = [];
    inventory.forEach((invId, idx) => {
      if (invId === baseItemId) {
        instancesIndices.push(idx);
      }
    });

    if (instancesIndices.length < 3) {
      notifyNexus(lang === 'fr' ? 'Fusion impossible: trois exemplaires identiques sont requis.' : 'Fusion impossible: three matching copies required.', 'warn');
      return;
    }

    setGold(prev => prev - 150);

    const indicesToRemove = instancesIndices.slice(0, 3);
    setInventory(prev => {
      const copy = [...prev];
      indicesToRemove.sort((a, b) => b - a).forEach(idx => {
        copy.splice(idx, 1);
      });
      copy.push(`${baseItemId}_plus`);
      return copy;
    });

    sound.playSfx('levelup');
    notifyNexus(lang === 'fr' ? 'Relique fusionnee: version + ajoutee a l inventaire.' : 'Relic fused: + version added to inventory.', 'success');
  };

  const selectedHero = HEROES_DB.find(h => h.id === selectedHeroId) || HEROES_DB[0];
  const selectedHeroStats = getHeroStats(selectedHero);
  const selectedPlaque = getCharacterPlaque(selectedHero);
  const selectedLore = LORE_DB[selectedHero.universe];
  const selectedOriginBase = getUniverseLoreDescription({
    universe: selectedHero.universe,
    lang,
    lore: selectedLore,
    faction: getUniverseFaction(selectedHero.universe),
    cleared: completedStages.includes(UNIVERSE_TO_STAGE_ID[selectedHero.universe]),
    heroCount: HEROES_DB.filter(hero => hero.universe === selectedHero.universe).length,
    enemyCount: ENEMIES_DB[selectedHero.universe]
      ? [
        ...(ENEMIES_DB[selectedHero.universe].monsters || []),
        ...(ENEMIES_DB[selectedHero.universe].bosses || []),
        ENEMIES_DB[selectedHero.universe].worldBoss
      ].filter(Boolean).length
      : 0,
    relicCount: EQUIP_ITEMS_DB.filter(item => item.universe === selectedHero.universe).length,
    stageCount: 1,
    arcCount: CHARACTER_NARRATIVE_ARCS.filter(arc => arc.heroId === selectedHero.id).length
  });
  const selectedOriginCharacterLore = selectedPlaque.dossier?.[lang] || '';
  const selectedOriginLore = lang === 'fr'
    ? `Trame d origine: ${selectedHero.universe}. ${selectedOriginCharacterLore ? `${selectedOriginCharacterLore} ` : ''}${selectedOriginBase} A.R.C.A. conserve cette memoire pour que le heros ne devienne pas une copie vide pendant la Compression de Resonance.`
    : `Origin Thread: ${selectedHero.universe}. ${selectedOriginCharacterLore ? `${selectedOriginCharacterLore} ` : ''}${selectedOriginBase} A.R.C.A. preserves this memory so the hero does not become an empty copy during Resonance Compression.`;
  const breachRoleLore = {
    marine: {
      fr: 'Le Nexus l emploie comme point d ancrage: encaisser le premier choc, tenir la ligne et permettre aux signatures plus fragiles de charger leurs pouvoirs.',
      en: 'The Nexus uses this hero as an anchor: absorb the first impact, hold the line, and let more fragile signatures charge their powers.'
    },
    slayer: {
      fr: 'Son recodage favorise les ruptures courtes et violentes: entrer dans la breche, casser le champion local, puis repartir avant que le decor ne se referme.',
      en: 'The recode favors short violent ruptures: enter the breach, break the local champion, then leave before the scenery closes back in.'
    },
    horror: {
      fr: 'Sa valeur vient de la survie narrative: quand une breche tente d imposer peur, infection ou fatalite, cette signature sait rester debout assez longtemps pour inverser la scene.',
      en: 'The value comes from narrative survival: when a breach tries to impose fear, infection, or fate, this signature stays standing long enough to invert the scene.'
    },
    hacker: {
      fr: 'Le Nexus le branche aux couches instables du code-realite: analyser les regles locales, ralentir les anomalies et transformer une incoherence de lore en avantage tactique.',
      en: 'The Nexus plugs this hero into unstable code-reality layers: read local rules, slow anomalies, and turn lore inconsistency into tactical advantage.'
    },
    tactical: {
      fr: 'Son profil sert de chef de coupe: lire le terrain, prioriser les cibles et faire fonctionner ensemble des heros qui ne devraient jamais partager le meme champ de bataille.',
      en: 'The profile works as field command: read terrain, prioritize targets, and make heroes cooperate when they should never share the same battlefield.'
    }
  };
  const mediaPersonaLore = selectedLore?.mediaType === 'music'
    ? (lang === 'fr'
      ? ' Comme Persona de Resonance, sa presence vient de l impact culturel collectif: le Nexus stabilise un symbole vivant plutot qu un civil tire au hasard.'
      : ' As a Resonance Persona, the presence comes from collective cultural impact: the Nexus stabilizes a living symbol rather than a civilian pulled at random.')
    : '';
  const selectedBreachLore = selectedPlaque.breachLore?.[lang] || (lang === 'fr'
    ? `${selectedHero.name} n a pas ete arrache a sa Trame par hasard. Sa signature a resiste a la Premiere Breche assez longtemps pour qu A.R.C.A. la classe comme operateur ${selectedHero.category}. Dans notre lore, "${selectedHero.special?.name || selectedPlaque.role.fr}" n est pas seulement une competence: c est la maniere dont ce heros impose les lois de son monde d origine dans une breche que le Sans-Auteur tente de rendre muette. ${breachRoleLore[selectedHero.category]?.fr || breachRoleLore.tactical.fr}${mediaPersonaLore}`
    : `${selectedHero.name} was not pulled from the origin Thread by chance. The signature resisted the First Breach long enough for A.R.C.A. to classify it as a ${selectedHero.category} operator. In our lore, "${selectedHero.special?.name || selectedPlaque.role.en}" is not just a skill: it is how this hero forces origin-world laws into a breach the Authorless wants to silence. ${breachRoleLore[selectedHero.category]?.en || breachRoleLore.tactical.en}${mediaPersonaLore}`);
  const selectedHeroSkins = useMemo(() => {
    const choices = [SKIN_CATALOG.default];
    for (const id of new Set(inventory)) {
      if (id === 'default' || !Object.hasOwn(SKIN_CATALOG, id)) continue;
      const skin = SKIN_CATALOG[id];
      if ((!skin.heroId || skin.heroId === selectedHero.id)
        && (!skin.universe || skin.universe === selectedHero.universe)) choices.push(skin);
    }
    return choices;
  }, [inventory, selectedHero.id, selectedHero.universe]);
  const oldAppearance = heroSkins?.[selectedHero.id];
  const oldPalette = oldAppearance && oldAppearance !== 'default' && Object.hasOwn(SKIN_CATALOG, oldAppearance);
  const clothingId = oldPalette ? null : oldAppearance;
  const originalActor = selectedHero.id === playerHero.id ? playerHero : BASE_HEROES_DB.find(hero => hero.id === selectedHero.id);
  const setDossierPalette = id => {
    // Older saves used the costume slot for both kinds of appearance.
    if (oldPalette) setHeroSkins(prev => ({ ...prev, [selectedHero.id]: null }));
    setHeroPalettes(prev => ({ ...prev, [selectedHero.id]: id }));
  };
  const setDossierOutfit = id => {
    if (oldPalette && selectedHero.spritePalette) {
      setHeroPalettes(prev => ({ ...prev, [selectedHero.id]: selectedHero.spritePalette.id }));
    }
    setHeroSkins(prev => ({ ...prev, [selectedHero.id]: id }));
  };

  const formatBoostText = (boost) => Object.keys(boost || {})
    .map(key => `+${boost[key]} ${key.toUpperCase()}`)
    .join(' / ');

  const getGearDisplay = (gearId) => {
    if (!gearId) return null;
    const isUpgraded = gearId.endsWith('_plus');
    const baseId = isUpgraded ? gearId.replace('_plus', '') : gearId;
    if (isAssetDisabled('gear', baseId)) return null;
    const item = EQUIP_ITEMS_DB.find(it => it.id === baseId)
      || getSpecialEventRewardById(baseId);
    if (!item || !isGearContentPackVisible(item)) return null;
    const factor = isUpgraded ? 2 : 1;
    const boost = Object.fromEntries(Object.entries(item.boost || {}).map(([key, value]) => [key, value * factor]));
    return {
      ...item,
      id: gearId,
      isUpgraded,
      boost,
      name: isUpgraded ? { en: `${item.name.en} +`, fr: `${item.name.fr} +` } : item.name
    };
  };

  const getGearLore = (item) => {
    if (!item) return '';
    return getGearLoreDescription({ item, lang, lore: LORE_DB[item.universe] });
  };

  const getEventLore = (item) => {
    if (!item) return '';
    const sourceUniverse = item.universe
      || Object.entries(EVENT_ITEMS_DB).find(([, eventItem]) => eventItem.id === item.id)?.[0]
      || selectedHero.universe;
    return getEventLoreDescription({ item, lang, universe: sourceUniverse, lore: LORE_DB[sourceUniverse] });
  };
  const getEventItemDisplay = (eventItemId) => {
    if (!eventItemId) return null;
    const item = Object.values(EVENT_ITEMS_DB).find(candidate => candidate.id === eventItemId);
    if (!item || !isGearContentPackVisible(item) || isAssetDisabled('gear', item.id)) return null;
    return item;
  };

  const selectedEquippedGear = getGearDisplay(equippedGear[selectedHero.id]);
  const selectedEquippedEvent = getEventItemDisplay(equippedEventItems[selectedHero.id]);

  // Filter items in inventory
  const getGearInInventory = () => {
    const list = [];
    inventory.forEach(invId => {
      const isUpgraded = invId.endsWith('_plus');
      const baseId = isUpgraded ? invId.replace('_plus', '') : invId;
      if (isAssetDisabled('gear', baseId)) return;
      const baseItem = EQUIP_ITEMS_DB.find(it => it.id === baseId)
        || getSpecialEventRewardById(baseId);
      if (baseItem && isGearContentPackVisible(baseItem)) {
        list.push({
          ...baseItem,
          id: invId,
          isUpgraded: isUpgraded,
          name: isUpgraded ? {
            en: `${baseItem.name.en} +`,
            fr: `${baseItem.name.fr} +`
          } : baseItem.name
        });
      }
    });
    return list;
  };

  const getEquippedGearName = (gearId) => {
    const item = getGearDisplay(gearId);
    return item ? item.name[lang] : '';
  };

  const getEventItemsInInventory = () => {
    const previewEventIds = new Set(['evt_hl_snarks', 'evt_halo_warthog', 'evt_re_cure']);
    // Keep preview event items bound to active universes only; hidden DLC must not leak into base OC inventory.
    return Object.keys(EVENT_ITEMS_DB)
      .filter(key => isUniverseVisible(key))
      .map(key => ({ ...EVENT_ITEMS_DB[key], universe: key }))
      .filter(isGearContentPackVisible)
      .filter(it => !isAssetDisabled('gear', it.id))
      .filter(it => inventory.includes(it.id) || previewEventIds.has(it.id));
  };
  const SPECIAL_NEXUS_ITEMS = Object.fromEntries([
    ...OC_CAMPAIGN_MISSIONS.filter(mission => mission.rewardItemId).map(mission => [
      mission.rewardItemId,
      {
        id: mission.rewardItemId,
        name: mission.rewardItemName,
        desc: {
          fr: `${mission.rewardItemName.fr} conserve la preuve de l operation ${mission.displayName.fr}. Cette trace OC atteste le verrou recupere et reste independante de toute archive DLC.`,
          en: `${mission.rewardItemName.en} preserves proof of operation ${mission.displayName.en}. This OC trace records the recovered lock and remains independent from every DLC archive.`
        }
      }
    ]),
    ...OC_CAMPAIGN_ENDINGS.map(ending => [
      ending.rewardItemId,
      {
        id: ending.rewardItemId,
        name: ending.rewardItemName,
        desc: ending.consequence
      }
    ]),
    [
      SKIN_CATALOG.char_player_anchor_palimpsest.id,
      {
        id: SKIN_CATALOG.char_player_anchor_palimpsest.id,
        name: SKIN_CATALOG.char_player_anchor_palimpsest.name,
        desc: {
          fr: 'Apparence finale de l Ancre, debloquee apres l inscription d une fin complete dans le Registre primordial.',
          en: 'The Anchor final appearance, unlocked after recording a complete ending in the Primordial Ledger.'
        }
      }
    ],
    ...FUSION_MISSIONS.map(mission => [
      mission.itemId,
      {
        id: mission.itemId,
        name: mission.item,
        desc: {
          fr: `${mission.item.fr} est une preuve de fusion extraite de ${mission.title.fr}. Elle garde la memoire croisee de ${mission.universes?.join(' / ') || 'plusieurs Trames'} et sert de matrice pour apparences, passifs de faction, arcs scelles et futures missions hybrides.`,
          en: `${mission.item.en} is fusion proof extracted from ${mission.title.en}. It preserves crossed memory from ${mission.universes?.join(' / ') || 'multiple Threads'} and acts as a matrix for appearances, faction passives, sealed arcs, and future hybrid missions.`
        }
      }
    ]),
    ...Object.entries(ARC_CAMPAIGN_DETAILS).flatMap(([arcId, arc]) => (arc.rewards || []).map(reward => [
      reward.id,
      {
        id: reward.id,
        name: reward.name,
        desc: {
          fr: `${reward.name.fr} est une trace de l arc ${arc.title?.fr || arcId}. Ce n est pas un trophee neutre: c est un marqueur de faction qui prouve que l Ancre a stabilise une portion durable du conflit Nexus.`,
          en: `${reward.name.en} is a trace from the ${arc.title?.en || arcId} arc. It is not a neutral trophy: it is a faction marker proving the Anchor stabilized a lasting part of the Nexus conflict.`
        }
      }
    ])),
    ...CHARACTER_NARRATIVE_ARCS.map(arc => [
      arc.rewardItemId,
      {
        id: arc.rewardItemId,
        name: arc.reward,
        desc: {
          fr: `${arc.reward.fr} vient de ${arc.title.fr}. Cette trace personnelle garde le dilemme propre au personnage et autorise le Nexus a debloquer une apparence, un titre ou un futur passif sans casser son lore.`,
          en: `${arc.reward.en} comes from ${arc.title.en}. This personal trace preserves the character-specific dilemma and lets the Nexus unlock an appearance, title, or future passive without breaking their lore.`
        }
      }
    ])
  ]);
  const getSpecialNexusItemsInInventory = () => inventory
    .map(itemId => SPECIAL_NEXUS_ITEMS[itemId])
    .filter(Boolean);
  const visibleUnlockedHeroes = HEROES_DB.filter(hero => unlockedHeroes.includes(hero.id));
  const watchWorlds = useMemo(() => getMosaicUniverseCatalog(HEROES_DB,unlockedHeroes),[HEROES_DB,unlockedHeroes]);
  const glassBook=useMemo(()=>glassIndex(activityProgress,watchWorlds),[activityProgress,watchWorlds]);
  const inventoryGroups = [
    { id: 'all', label: { fr: 'Tout', en: 'All' }, count: getGearInInventory().length + getEventItemsInInventory().length + getSpecialNexusItemsInInventory().length },
    { id: 'gear', label: { fr: 'Reliques', en: 'Relics' }, count: getGearInInventory().length },
    { id: 'event', label: { fr: 'Evenements', en: 'Events' }, count: getEventItemsInInventory().length },
    { id: 'nexus', label: { fr: 'Nexus/apparences', en: 'Nexus/appearances' }, count: getSpecialNexusItemsInInventory().length }
  ];
  const visibleGearItems = inventoryFilter === 'all' || inventoryFilter === 'gear' ? getGearInInventory() : [];
  const visibleEventItems = inventoryFilter === 'all' || inventoryFilter === 'event' ? getEventItemsInInventory() : [];
  const visibleNexusItems = inventoryFilter === 'all' || inventoryFilter === 'nexus' ? getSpecialNexusItemsInInventory() : [];
  const generateShareCode = () => {
    const seed = `${playerProfile?.name || 'ANCHOR'}-${unlockedHeroes.length}-${completedStages.length}-${Date.now()}`
      .toUpperCase()
      .replace(/[^A-Z0-9]+/g, '')
      .slice(0, 8);
    return `MB-${seed.padEnd(8, 'X')}-${String(unlockedHeroes.length).padStart(3, '0')}`;
  };
  const collectionSummary = {
    heroes: visibleUnlockedHeroes.length,
    totalHeroes: HEROES_DB.length,
    worlds: new Set(visibleUnlockedHeroes.map(hero => hero.universe)).size,
    arcs: CHARACTER_NARRATIVE_ARCS.filter(arc => {
      const hero = ALL_HEROES_DB.find(item => item.id === arc.heroId);
      return hero && isUniverseVisible(hero.universe) && inventory.includes(arc.rewardItemId);
    }).length,
    skins: [...new Set([...Object.keys(heroSkins || {}), ...Object.keys(heroPalettes || {})])]
      .filter(id => heroSkins?.[id] || heroPalettes?.[id]).length
  };

  const getStageRequiredClears = (stage) => {
    if (stage?.ocDlc) return 0;
    const ocMission = getOcMissionForStage(stage);
    if (ocMission) {
      return Math.max(0, OC_CAMPAIGN_MISSIONS.findIndex(entry => entry.id === ocMission.id));
    }
    if (stage.characterArc) return stage.characterArc.unlock?.type === 'clears' ? stage.characterArc.unlock.value : 0;
    if (stage.trioArc) return stage.trioArc.unlock?.type === 'clears' ? stage.trioArc.unlock.value : 0;
    if (stage.universeArc) return stage.unlockClears || 4;
    if (stage.fusionMission) return stage.unlockClears || 8;
    if (stage.finalGameBoss) return FINAL_STAGE_REQUIRED_CLEARS;
    if (typeof stage.unlockClears === 'number') return stage.unlockClears;
    if (stage.difficulty === 'Medium') return 2;
    if (stage.difficulty === 'Hard') return 6;
    if (stage.difficulty === 'Very Hard') return 12;
    if (stage.difficulty === 'Expert') return 16;
    return 0;
  };
  const getFusionSourceClears = (stage) => (stage.sourceUniverses || [])
    .map(universe => UNIVERSE_TO_STAGE_ID[universe])
      .filter(Boolean)
      .filter(stageId => completedStages.includes(stageId)).length;
  const getHeroLevelValue = (heroId) => heroLevels[heroId] || 1;
  const getPersonalArcLevelRequirement = (arc) => Math.max(
    ARC_UNLOCK_RULES.personalMinLevel,
    arc?.unlock?.type === 'level' ? arc.unlock.value : 0
  );
  const getUniverseArcRosterStatus = (stage) => {
    const universes = stage.sourceUniverses?.length ? stage.sourceUniverses : [stage.universe];
    const usesSourceRepresentatives = universes.length > 1 || stage.requiredTeam?.type === 'sources';
    const candidates = universes.map(universe => {
      const universeHeroes = HEROES_DB.filter(hero => hero.universe === universe);
      const requiredCount = usesSourceRepresentatives
        ? 1
        : Math.min(ARC_UNLOCK_RULES.universeMinHeroes, Math.max(1, universeHeroes.length));
      const readyHeroes = universeHeroes.filter(hero => unlockedHeroes.includes(hero.id) && getHeroLevelValue(hero.id) >= ARC_UNLOCK_RULES.universeMinLevel);
      return {
        universe,
        requiredCount,
        readyCount: readyHeroes.length,
        totalCount: universeHeroes.length,
        ready: readyHeroes.length >= requiredCount
      };
    });
    if (usesSourceRepresentatives) {
      return {
        universe: universes.join(' / '),
        requiredCount: candidates.length,
        readyCount: candidates.filter(candidate => candidate.ready).length,
        totalCount: candidates.reduce((total, candidate) => total + candidate.totalCount, 0),
        ready: candidates.length > 0 && candidates.every(candidate => candidate.ready),
        candidates
      };
    }
    const readyCandidate = candidates.find(candidate => candidate.ready);
    return readyCandidate || candidates.sort((a, b) => b.readyCount - a.readyCount)[0] || {
      universe: stage.universe,
      requiredCount: ARC_UNLOCK_RULES.universeMinHeroes,
      readyCount: 0,
      totalCount: 0,
      ready: false
    };
  };
  const getTrioArcRosterStatus = (stage) => {
    const heroIds = stage.trioArc?.heroIds || [];
    const readyHeroIds = heroIds.filter(heroId => unlockedHeroes.includes(heroId) && getHeroLevelValue(heroId) >= ARC_UNLOCK_RULES.trioMinLevel);
    return {
      requiredCount: heroIds.length,
      readyCount: readyHeroIds.length,
      ready: heroIds.length > 0 && readyHeroIds.length === heroIds.length
    };
  };
  const getStageForNarrativeArc = (arc) => {
    const matchingStages = ADMIN_VISIBLE_STAGES
      .filter(stage => stage.universeArc?.id === arc?.id || stage.characterArc?.id === arc?.id || stage.trioArc?.id === arc?.id)
      .sort((left, right) => (left.arcPhaseIndex || 0) - (right.arcPhaseIndex || 0));
    return matchingStages.find(stage => !completedStages.includes(stage.id)) || matchingStages.at(-1);
  };
  const getArcUnlockRequirementText = (stage) => {
    const clearRequirement = getStageRequiredClears(stage);
    const clearText = clearRequirement > 0
      ? (lang === 'fr'
        ? `Progression du Nexus · ${Math.min(completedStages.length, clearRequirement)}/${clearRequirement} brèches stabilisées.`
        : `Nexus progress: ${Math.min(completedStages.length, clearRequirement)}/${clearRequirement} breaches stabilized.`)
      : null;

    if (stage.characterArc) {
      const hero = HEROES_DB.find(item => item.id === stage.characterArc.heroId);
      const requiredLevel = getPersonalArcLevelRequirement(stage.characterArc);
      const owned = hero ? unlockedHeroes.includes(hero.id) : false;
      const currentLevel = hero ? getHeroLevelValue(hero.id) : 0;
      const rosterText = lang === 'fr'
        ? `${hero?.name || stage.characterArc.heroId} ${owned ? 'recruté' : 'à recruter'}, niveau ${currentLevel}/${requiredLevel}.`
        : `Personal condition: ${hero?.name || stage.characterArc.heroId} ${owned ? 'owned' : 'missing'}, level ${currentLevel}/${requiredLevel}.`;
      return [rosterText, clearText].filter(Boolean).join(' ');
    }

    if (stage.universeArc) {
      const roster = getUniverseArcRosterStatus(stage);
      const sourceNeed = Math.min(2, stage.sourceUniverses?.length || 1);
      const sourceText = lang === 'fr'
        ? `Sources stabilisées · ${getFusionSourceClears(stage)}/${sourceNeed}.`
        : `Stabilized sources: ${getFusionSourceClears(stage)}/${sourceNeed}.`;
      const rosterText = lang === 'fr'
        ? `${roster.universe} · ${roster.readyCount}/${roster.requiredCount} héros de niveau ${ARC_UNLOCK_RULES.universeMinLevel} ou plus.`
        : `Universe condition: ${roster.readyCount}/${roster.requiredCount} ${roster.universe} heroes level ${ARC_UNLOCK_RULES.universeMinLevel}+ owned.`;
      const bypassesProjectedArcPhase = isArcReplayProgressionBypassed(stage, {
        completedArcIds,
        arcReplayUnlockedIds
      });
      const previousPhaseText = stage.previousArcStageId
        && !completedStages.includes(stage.previousArcStageId)
        && !bypassesProjectedArcPhase
        ? (lang === 'fr'
          ? `Termine la mission n° ${stage.previousArcStageId}.`
          : `Previous phase required: mission #${stage.previousArcStageId}.`)
        : null;
      return [previousPhaseText, rosterText, sourceText, clearText].filter(Boolean).join(' ');
    }

    if (stage.trioArc) {
      const roster = getTrioArcRosterStatus(stage);
      const rosterText = lang === 'fr'
        ? `Trio · ${roster.readyCount}/${roster.requiredCount} membres de niveau ${ARC_UNLOCK_RULES.trioMinLevel} ou plus.`
        : `Trio condition: ${roster.readyCount}/${roster.requiredCount} members owned at level ${ARC_UNLOCK_RULES.trioMinLevel}+.`;
      return [rosterText, clearText].filter(Boolean).join(' ');
    }

    return clearText || '';
  };
  const isStageUnlocked = (stage) => {
    const ocDlcPack = stage?.ocDlc ? getOcDlcPackByUniverse(stage.universe) : null;
    if (ocDlcPack) {
      return isUniverseVisible(ocDlcPack.universe)
        && isOcDlcMissionUnlocked(stage, completedStages);
    }

    const ocMission = getOcMissionForStage(stage);
    if (ocMission) {
      // OC operations never borrow global/DLC clear counts: every preceding
      // canonical mission must be stabilized before this one can open.
      return getMissingPreviousOcMissions(ocMission).length === 0;
    }
    if (stage.campaignDependency === 'originalCampaign') {
      const requiredStages = Array.isArray(stage.requiredCampaignStageIds)
        ? stage.requiredCampaignStageIds
        : [];
      return requiredStages.every(stageId => completedStages.includes(stageId));
    }
    if (stage.requiredLeadInStageId && !completedStages.includes(stage.requiredLeadInStageId)) {
      return false;
    }
    const bypassesProjectedArcPhase = isArcReplayProgressionBypassed(stage, {
      completedArcIds,
      arcReplayUnlockedIds
    });
    // Une sauvegarde legacy peut ne contenir que l'ancien final de l'arc.
    // On saute uniquement la nouvelle dependance de phase : les conditions
    // de clears, possession et niveau restent l'autorite de base du replay.
    if (
      stage.previousArcStageId
      && !completedStages.includes(stage.previousArcStageId)
      && !bypassesProjectedArcPhase
    ) return false;
    const baseUnlocked = completedStages.length >= getStageRequiredClears(stage);
    if (!baseUnlocked) return false;
    if (stage.characterArc) {
      const arc = stage.characterArc;
      const hero = HEROES_DB.find(item => item.id === arc.heroId);
      if (!hero || !unlockedHeroes.includes(hero.id)) return false;
      return getHeroLevelValue(hero.id) >= getPersonalArcLevelRequirement(arc);
    }
    if (stage.trioArc) {
      return getTrioArcRosterStatus(stage).ready;
    }
    if (stage.universeArc) {
      return getFusionSourceClears(stage) >= Math.min(2, stage.sourceUniverses?.length || 1) && getUniverseArcRosterStatus(stage).ready;
    }
    if (stage.fusionMission) return getFusionSourceClears(stage) >= Math.min(2, stage.sourceUniverses?.length || 1);
    return true;
  };
  const getMissionHeroLevelRequirement = resolveMissionHeroLevelRequirement;
  const getMissionDeployment = (stage) => {
    const baseUnlocked = isStageUnlocked(stage);
    const baseMessage = baseUnlocked ? '' : getLockedReason(stage);
    const requiredHeroLevel = getMissionHeroLevelRequirement(stage);
    const eligibleHeroIds = [...ownedMissionHeroIds].filter(heroId => (
      requiredHeroLevel <= 1 || getHeroLevelValue(heroId) >= requiredHeroLevel
    ));
    const deployment = evaluateMissionAccess(stage, {
      heroDb: HEROES_DB,
      activeTeam,
      ownedHeroIds: ownedMissionHeroIds,
      eligibleHeroIds,
      completedArcIds,
      arcReplayUnlockedIds,
      maxTeamSize: 3,
      baseAccess: baseUnlocked
        ? true
        : {
            allowed: false,
            message: { fr: baseMessage, en: baseMessage }
          }
    });
    const rule = deployment.requiredTeam;
    if (!rule) return { ...deployment, baseUnlocked, requiredHeroes: [], hasMissingOwnership: false };

    const rankCandidates = (universe) => HEROES_DB
      .filter(hero => hero.playable !== false && hero.id !== playerHero.id && (!universe || hero.universe === universe))
      .filter(hero => !rule.excludedHeroIds?.includes(hero.id))
      .sort((left, right) => {
        const levelDelta = Number(getHeroLevelValue(right.id) >= requiredHeroLevel)
          - Number(getHeroLevelValue(left.id) >= requiredHeroLevel);
        if (levelDelta) return levelDelta;
        const activeDelta = Number(activeMissionHeroIds.has(right.id)) - Number(activeMissionHeroIds.has(left.id));
        if (activeDelta) return activeDelta;
        const ownedDelta = Number(ownedMissionHeroIds.has(right.id)) - Number(ownedMissionHeroIds.has(left.id));
        return ownedDelta || left.id.localeCompare(right.id, 'en');
      });
    const requirements = [];
    const addRequirement = (heroId, sourceUniverse = '') => {
      const hero = missionHeroById.get(heroId) || null;
      requirements.push({ heroId, hero, sourceUniverse });
    };

    if (rule.type === 'character') {
      addRequirement(rule.heroId);
    } else if (rule.type === 'exact') {
      rule.heroIds.forEach(heroId => addRequirement(heroId));
    } else if (rule.type === 'universe') {
      const candidates = rankCandidates(rule.universe);
      const requiredCount = Number.isInteger(rule.minCount)
        ? rule.minCount
        : Math.min(3, candidates.length);
      candidates.slice(0, requiredCount).forEach(hero => addRequirement(hero.id, rule.universe));
    } else if (rule.type === 'sources') {
      rule.sourceUniverses.forEach(sourceUniverse => {
        const candidate = rankCandidates(sourceUniverse)[0];
        addRequirement(candidate?.id || `source:${sourceUniverse}`, sourceUniverse);
      });
    }

    const requiredLevel = requiredHeroLevel;
    const requiredHeroes = requirements.map(requirement => {
      const owned = Boolean(requirement.hero && ownedMissionHeroIds.has(requirement.heroId));
      const level = owned ? getHeroLevelValue(requirement.heroId) : 0;
      return {
        ...requirement,
        name: getLocalizedText(
          requirement.hero?.name,
          lang,
          requirement.sourceUniverse || requirement.heroId
        ),
        owned,
        active: activeMissionHeroIds.has(requirement.heroId),
        level,
        requiredLevel,
        levelReady: owned && level >= requiredLevel
      };
    });

    return {
      ...deployment,
      baseUnlocked,
      requiredHeroes,
      hasMissingOwnership: requiredHeroes.some(requirement => !requirement.owned)
    };
  };
  const autoComposeStageTeam = (stage) => {
    const deployment = getMissionDeployment(stage);
    if (!deployment.baseUnlocked || !deployment.canAutoCompose) {
      notifyNexus(
        deployment.message?.[lang] || deployment.message?.fr || deployment.message?.en,
        'warn'
      );
      sound.playSfx('click');
      return;
    }
    const composition = autoComposeMissionTeam(stage, {
      heroDb: HEROES_DB,
      activeTeam,
      ownedHeroIds: ownedMissionHeroIds,
      eligibleHeroIds: [...ownedMissionHeroIds].filter(heroId => (
        getMissionHeroLevelRequirement(stage) <= 1
        || getHeroLevelValue(heroId) >= getMissionHeroLevelRequirement(stage)
      )),
      maxTeamSize: 3
    });
    if (!composition.composed || composition.team.length === 0) {
      notifyNexus(
        lang === 'fr'
          ? 'Composition impossible avec les signatures possedees.'
          : 'Cannot compose a team from owned signatures.',
        'warn'
      );
      sound.playSfx('click');
      return;
    }
    setActiveTeam(composition.team);
    notifyNexus(
      deployment.replayFree
        ? (lang === 'fr' ? 'Conditions canon restaurees.' : 'Canonical conditions restored.')
        : (lang === 'fr' ? 'Cellule canon composee automatiquement.' : 'Canonical cell auto-composed.'),
      'success'
    );
    sound.playSfx('confirm');
  };
  const openMissionRoster = () => {
    setBriefingStageId(null);
    setActiveTab('roster');
    setMediaFilter('all');
    sound.playSfx('click');
  };
  const openMissionBooster = () => {
    setBriefingStageId(null);
    sound.playSfx('click');
    onGoToPortal();
  };
  const isNarrativeArcAvailable = (arc) => {
    const stage = getStageForNarrativeArc(arc);
    return Boolean(stage && isStageUnlocked(stage));
  };
  const isUniverseArchiveAvailable = (universe) => {
    if (!isUniverseVisible(universe) || !matchesMediaFilter(LORE_DB[universe]?.mediaType)) return false;
    const stageId = UNIVERSE_TO_STAGE_ID[universe];
    if (!stageId) return true;
    const stage = ADMIN_VISIBLE_STAGES.find(entry => entry.id === stageId);
    return Boolean(stage && isStageUnlocked(stage));
  };
  const getUniverseArchiveDiagnostic = (universe) => {
    const lore = LORE_DB[universe];
    const stageId = UNIVERSE_TO_STAGE_ID[universe];
    const stage = stageId ? ADMIN_VISIBLE_STAGES.find(entry => entry.id === stageId) : null;
    const heroes = ALL_HEROES_DB.filter(hero => hero.universe === universe);
    const enabledHeroes = heroes.filter(hero => !isAssetDisabled('heroes', hero.id));
    const enemyRows = ENEMIES_DB[universe]
      ? [
        ...(ENEMIES_DB[universe].monsters || []),
        ...(ENEMIES_DB[universe].bosses || []),
        ENEMIES_DB[universe].worldBoss
      ].filter(Boolean)
      : [];
    const enabledEnemies = enemyRows.filter(enemy => !isAssetDisabled('enemies', getEnemyAdminKey(universe, enemy)));
    const stageRows = ADMIN_VISIBLE_STAGES.filter(entry => entry.universe === universe || entry.sourceUniverses?.includes(universe));
    const enabledStages = stageRows.filter(entry => !isAssetDisabled('stages', getStageAdminKey(entry)));

    const monstersCount = ENEMIES_DB[universe]?.monsters?.filter(enemy => !isAssetDisabled('enemies', getEnemyAdminKey(universe, enemy))).length || 0;
    const bossesCount = ENEMIES_DB[universe]?.bosses?.filter(enemy => !isAssetDisabled('enemies', getEnemyAdminKey(universe, enemy))).length || 0;
    const worldBossCount = (ENEMIES_DB[universe]?.worldBoss && !isAssetDisabled('enemies', getEnemyAdminKey(universe, ENEMIES_DB[universe].worldBoss))) ? 1 : 0;
    const itemsCount = getBattleItemsForUniverse(universe).filter(item => !isAssetDisabled('gear', item.id)).length +
      EQUIP_ITEMS_DB.filter(item => item.universe === universe && !isAssetDisabled('gear', item.id)).length;
    const eventCount = (EVENT_ITEMS_DB[universe] && !isAssetDisabled('gear', EVENT_ITEMS_DB[universe].id)) ? 1 : 0;

    const reasons = [];
    const adminHidden = hiddenUniverseSet.has(universe);
    if (!lore) reasons.push(lang === 'fr' ? 'Lore absent de LORE_DB' : 'Missing LORE_DB entry');
    if (adminHidden) reasons.push(lang === 'fr' ? 'Trame placee en reserve par la Regulation A.R.C.A.' : 'Thread placed in reserve by A.R.C.A. Regulation');
    if (lore && !matchesMediaFilter(lore.mediaType)) reasons.push(lang === 'fr' ? `Filtre media actif: ${getMediaTypeLabel(mediaFilter)}` : `Active media filter: ${getMediaTypeLabel(mediaFilter)}`);
    if (!adminHidden && stageId && !stage) reasons.push(lang === 'fr' ? `Stage principal #${stageId} introuvable` : `Main stage #${stageId} missing`);
    if (!adminHidden && stage && !isStageUnlocked(stage)) reasons.push(getLockedReason(stage) || (lang === 'fr' ? 'Prerequis de progression non atteints' : 'Progression prerequisites not met'));
    if (!adminHidden && heroes.length > 0 && enabledHeroes.length === 0) reasons.push(lang === 'fr' ? 'Tous les heros de cet univers sont masques' : 'Every hero in this universe is disabled');
    if (!adminHidden && enemyRows.length > 0 && enabledEnemies.length === 0) reasons.push(lang === 'fr' ? 'Toutes les menaces de cet univers sont masquees' : 'Every threat in this universe is disabled');
    if (!adminHidden && stageRows.length > 0 && enabledStages.length === 0) reasons.push(lang === 'fr' ? 'Toutes les missions de cet univers sont masquees' : 'Every mission in this universe is disabled');
    const available = reasons.length === 0;
    return {
      universe,
      lore,
      stage,
      available,
      reasons: available ? [lang === 'fr' ? 'Visible et jouable selon la progression actuelle' : 'Visible and playable for current progression'] : reasons,
      counts: {
        heroes: enabledHeroes.length,
        enemies: enabledEnemies.length,
        stages: enabledStages.length,
        monsters: monstersCount,
        bosses: bossesCount,
        worldBoss: worldBossCount,
        items: itemsCount,
        event: eventCount
      }
    };
  };
  const getBreachBrief = (stage) => {
    const nonCombatDetails = getNonCombatStageDetails(stage, lang);
    if (nonCombatDetails) {
      return lang === 'fr'
        ? `Epreuve ${nonCombatDetails.title}. Objectif: ${nonCombatDetails.objective}`
        : `${nonCombatDetails.title} trial. Objective: ${nonCombatDetails.objective}`;
    }
    if (stage.storyBeat) {
      const title = stage.displayName?.[lang] || stage.name;
      return lang === 'fr'
        ? `${title}: ${stage.storyBeat.intro.fr} Objectif OC: neutraliser ${stage.bossName} et garder la campagne separee des DLC.`
        : `${title}: ${stage.storyBeat.intro.en} OC objective: neutralize ${stage.bossName} and keep the campaign separate from DLC.`;
    }
    if (stage.trioArc) {
      const requirementText = getArcUnlockRequirementText(stage);
      return lang === 'fr'
        ? `${stage.displayName.fr}: ${stage.trioArc.intro.fr} Cellule requise: ${stage.trioArc.heroIds.join(' / ')}. ${requirementText} Trace trio: ${stage.rewardItemName.fr}.`
        : `${stage.displayName.en}: ${stage.trioArc.intro.en} Required cell: ${stage.trioArc.heroIds.join(' / ')}. ${requirementText} Trio trace: ${stage.rewardItemName.en}.`;
    }
    if (stage.universeArc) {
      const requirementText = getArcUnlockRequirementText(stage);
      return lang === 'fr'
        ? `${stage.displayName.fr}: ${stage.universeArc.intro.fr} ${requirementText} Recompense: ${stage.rewardItemName.fr}.`
        : `${stage.displayName.en}: ${stage.universeArc.intro.en} ${requirementText} Reward: ${stage.rewardItemName.en}.`;
    }
    if (stage.characterArc) {
      const requirementText = getArcUnlockRequirementText(stage);
      return lang === 'fr'
        ? `${stage.displayName.fr}: ${stage.characterArc.intro.fr} ${requirementText} Trace personnelle: ${stage.rewardItemName.fr}.`
        : `${stage.displayName.en}: ${stage.characterArc.intro.en} ${requirementText} Personal trace: ${stage.rewardItemName.en}.`;
    }
    if (stage.fusionMission) {
      return lang === 'fr'
        ? `${stage.displayName.fr}: ${stage.fusionMission.decor.fr} Sources stabilisees ${getFusionSourceClears(stage)}/${stage.sourceUniverses.length}. Trace speciale: ${stage.rewardItemName.fr}.`
        : `${stage.displayName.en}: ${stage.fusionMission.decor.en} Stabilized sources ${getFusionSourceClears(stage)}/${stage.sourceUniverses.length}. Special trace: ${stage.rewardItemName.en}.`;
    }
    const modeText = stage.mode === 'RPG'
      ? (lang === 'fr' ? 'assaut en profondeur' : 'deep strike')
      : stage.mode === 'Tactics'
        ? (lang === 'fr' ? 'contrôle tactique du terrain' : 'tactical field control')
        : (lang === 'fr' ? 'combat de plateforme rapide' : 'fast platform combat');
    return lang === 'fr'
      ? `Faille ${stage.universe}: ${modeText}. Neutralise ${stage.bossName} et stabilise les coordonnées.`
      : `${stage.universe} breach: ${modeText}. Neutralize ${stage.bossName} and stabilize the coordinates.`;
  };

  const getStageModifier = (stage) => {
    const hunt=huntPlan(stage);
    if(hunt)return {id:'district-hunt',color:hunt.site.color,reward:1,
      name:stage.displayName,desc:{fr:hunt.creature[2],en:hunt.creature[3]}};
    const fault=suturePlan(stage);
    if(fault) return {
      id:'district-suture',color:fault.site.color,reward:1,
      name:{fr:fault.event[2],en:fault.event[3]},desc:{fr:fault.event[4],en:fault.event[5]}
    };
    const nonCombatDetails = getNonCombatStageDetails(stage, lang);
    if (nonCombatDetails) {
      return {
        id: 'trial_contract',
        name: { fr: 'Règle d épreuve', en: 'Trial rule' },
        desc: {
          fr: `Aucun adversaire ni barre de vie : accomplir « ${nonCombatDetails.objective} »`,
          en: `No opponent or health bar: complete “${nonCombatDetails.objective}”`
        },
        reward: 1,
        color: '#39c5bb'
      };
    }
    if (UNIVERSE_MODIFIERS[stage.universe]) return UNIVERSE_MODIFIERS[stage.universe];
    const index = Math.abs(Math.floor((stage.id * 17 + missionSeed) % BREACH_MODIFIERS.length));
    return BREACH_MODIFIERS[index];
  };

  const getRichBreachBrief = (stage) => {
    if (getNonCombatStageDetails(stage, lang) || stage.trioArc || stage.universeArc) return getBreachBrief(stage);
    return getStageLoreDescription({
      stage,
      lang,
      lore: LORE_DB[stage.universe],
      modifier: getStageModifier(stage),
      sourceClears: getFusionSourceClears(stage),
      sourceTotal: stage.sourceUniverses?.length || 0,
      bossIntel: getBossIntel(stage)
    });
  };

  const getStageArc = (stage) => NARRATIVE_ARCS.find(arc => arc.universes.includes(stage.universe));

  const getLootRarity = (stage) => {
    const score = completedStages.length + getStageRequiredClears(stage) + (stage.finalGameBoss ? 12 : 0);
    return [...LOOT_RARITIES].reverse().find(rarity => score >= rarity.threshold) || LOOT_RARITIES[0];
  };

  const getStageTokenPrize = (stage) => {
    if (Number.isFinite(stage?.tokenPrize)) return stage.tokenPrize;
    if (getNonCombatStageDetails(stage, lang)) return 0;
    if (stage.finalGameBoss) return 20;
    if (stage.isSurvival) return 3;
    return stage.id % 2 === 0 ? 5 : 0;
  };

  const getStageRewardPreview = (stage) => {
    const modifier = getStageModifier(stage);
    const rarity = getLootRarity(stage);
    const rewardFactor = modifier.reward || 1;
    const goldPrize = Math.round(stage.goldPrize * rewardFactor);
    const shardPrize = Math.round(stage.shardPrize * rewardFactor);
    const tokenPrize = getStageTokenPrize(stage);
    return [
      lang === 'fr' ? `+${goldPrize} Or` : `+${goldPrize} Gold`,
      lang === 'fr' ? `+${shardPrize} Fragments` : `+${shardPrize} Shards`,
      tokenPrize > 0 ? (lang === 'fr' ? `+${tokenPrize} Jetons` : `+${tokenPrize} Tokens`) : null,
      stage.rewardItemName ? (lang === 'fr'
        ? `Trace speciale: ${stage.rewardItemName.fr || stage.rewardItemName.en}`
        : `Special trace: ${stage.rewardItemName.en || stage.rewardItemName.fr}`) : null,
      stage.rewardHeroId ? (lang === 'fr'
        ? `Recrue ZERO: ${getLocalizedText(stage.rewardHeroName, lang, stage.rewardHeroId)}`
        : `ZERO recruit: ${getLocalizedText(stage.rewardHeroName, lang, stage.rewardHeroId)}`) : null,
      lang === 'fr' ? `Signature ${rarity.label}` : `${rarity.label} signature`
    ].filter(Boolean);
  };

  const getStageStatus = (stage) => {
    if (completedStages.includes(stage.id)) {
      return {
        id: 'sealed',
        label: lang === 'fr' ? 'Scellee' : 'Sealed',
        short: lang === 'fr' ? 'SCELLEE' : 'SEALED'
      };
    }
    if (!isStageUnlocked(stage)) {
      return {
        id: 'locked',
        label: lang === 'fr' ? 'Verrouillee' : 'Locked',
        short: lang === 'fr' ? 'BLOQUEE' : 'LOCKED'
      };
    }
    if (!getMissionDeployment(stage).allowed) {
      return {
        id: 'composition',
        label: lang === 'fr' ? 'Cellule requise' : 'Squad required',
        short: lang === 'fr' ? 'COMPOSER' : 'COMPOSE'
      };
    }
    const required = getStageRequiredClears(stage);
    return {
      id: required > 0 ? 'available' : 'new',
      label: required > 0
        ? (lang === 'fr' ? 'Disponible' : 'Available')
        : (lang === 'fr' ? 'Nouveau signal' : 'New signal'),
      short: required > 0
        ? (lang === 'fr' ? 'OUVERTE' : 'OPEN')
        : (lang === 'fr' ? 'SIGNAL' : 'SIGNAL')
    };
  };

  const getMissionLaunchBrief = (stage) => {
    const hunt=huntPlan(stage);
    if(hunt)return huntBrief(hunt,lang);
    const fault=suturePlan(stage);
    if(fault)return sutureBrief(fault,lang);
    const modifier = getStageModifier(stage);
    const source = stage.sourceUniverses?.join(' / ') || stage.universe;
    const nonCombatDetails = getNonCombatStageDetails(stage, lang);
    const modeText = nonCombatDetails
      ? (lang === 'fr' ? 'résolution interactive sans adversaire' : 'interactive objective with no opponent')
      : stage.mode === 'RPG'
      ? (lang === 'fr' ? 'progression RPG en profondeur' : 'deep RPG progression')
      : stage.mode === 'Tactics'
        ? (lang === 'fr' ? 'lecture tactique du terrain' : 'tactical field reading')
        : (lang === 'fr' ? 'duel d impact rapide' : 'fast impact duel');
    return [
      lang === 'fr'
        ? `A.R.C.A. ouvre une fenetre ${stage.mode} sur ${source}: ${modeText}.`
        : `A.R.C.A. opens a ${stage.mode} window on ${source}: ${modeText}.`,
      lang === 'fr'
        ? (nonCombatDetails
          ? `Objectif lore - ${nonCombatDetails.title}: ${nonCombatDetails.objective}`
          : `Objectif lore: neutraliser ${stage.bossName} sans laisser le Sans-Auteur effacer la scene d origine.`)
        : (nonCombatDetails
          ? `Lore objective - ${nonCombatDetails.title}: ${nonCombatDetails.objective}`
          : `Lore objective: neutralize ${stage.bossName} before the Authorless erases the origin scene.`),
      lang === 'fr'
        ? (nonCombatDetails
          ? `Règle active: ${modifier.desc.fr}`
          : `Anomalie active: ${modifier.name[lang]} modifie les regles de terrain.`)
        : (nonCombatDetails
          ? `Active rule: ${modifier.desc.en}`
          : `Active anomaly: ${modifier.name[lang]} alters the field rules.`)
    ];
  };

  const getMissionOutcomePreview = (stage) => {
    const traceName = stage.rewardItemName?.[lang] || stage.rewardItemName?.en || null;
    const nonCombatDetails = getNonCombatStageDetails(stage, lang);
    const recruitName = stage.rewardHeroId
      ? getLocalizedText(stage.rewardHeroName, lang, stage.rewardHeroId)
      : null;
    return [
      lang === 'fr'
        ? (nonCombatDetails
          ? `Victoire: epreuve ${nonCombatDetails.title} reussie, objectif valide et coordonnee scellee dans le journal A.R.C.A.`
          : 'Victoire: la coordonnee est scellee, le journal A.R.C.A. archive la consequence et la progression long terme avance.')
        : (nonCombatDetails
          ? `Victory: ${nonCombatDetails.title} trial completed, objective validated, and coordinate sealed in the A.R.C.A. journal.`
          : 'Victory: the coordinate is sealed, the A.R.C.A. journal records the consequence, and long-term progression advances.'),
      traceName
        ? (lang === 'fr' ? `Trace possible: ${traceName}.` : `Possible trace: ${traceName}.`)
        : (lang === 'fr' ? 'Trace possible: relique de terrain liee a l univers actif.' : 'Possible trace: field relic tied to the active universe.'),
      recruitName
        ? (lang === 'fr'
          ? `Premiere victoire: ${recruitName} rejoint la cellule ZERO.`
          : `First victory: ${recruitName} joins Cell ZERO.`)
        : null,
      lang === 'fr'
        ? (nonCombatDetails
          ? `Defaite: epreuve ${nonCombatDetails.title} inachevee, objectif conserve pour la prochaine tentative.`
          : 'Defaite: donnees de contact conservees, adaptation defensive sur la prochaine tentative et instabilite douce de l equipe.')
        : (nonCombatDetails
          ? `Defeat: ${nonCombatDetails.title} trial incomplete; its objective is kept for the next attempt.`
          : 'Defeat: contact data is kept, defensive adaptation applies to the next attempt, and the team suffers soft instability.')
    ].filter(Boolean);
  };

  const getStageRewardScore = (stage) => {
    const modifier = getStageModifier(stage);
    const rewardFactor = modifier.reward || 1;
    return Math.round(stage.goldPrize * rewardFactor)
      + (Math.round(stage.shardPrize * rewardFactor) * 2)
      + (getStageTokenPrize(stage) * 55)
      + (stage.rewardItemId ? 120 : 0)
      + (completedStages.includes(stage.id) ? -80 : 0);
  };

  const prepareStage = (stage, missionDeployment = null) => {
    const modifier = getStageModifier(stage);
    const rarity = getLootRarity(stage);
    const rewardFactor = modifier.reward || 1;
    const arcaAdaptation = activityProgress.defeatIntel?.[stage.id] || null;
    return {
      ...stage,
      modifier,
      lootRarity: rarity,
      arcaAdaptation,
      heroInstability: activityProgress.heroInstability || {},
      goldPrize: Math.round(stage.goldPrize * rewardFactor),
      shardPrize: Math.round(stage.shardPrize * rewardFactor),
      tokenPrize: getStageTokenPrize(stage),
      launchBrief: getMissionLaunchBrief(stage),
      outcomePreview: getMissionOutcomePreview(stage),
      missionDeployment: missionDeployment
        ? {
            allowed: missionDeployment.allowed,
            replayFree: missionDeployment.replayFree,
            arcId: missionDeployment.arcId,
            canonicalTeamRequired: missionDeployment.canonicalTeamRequired
          }
        : null
    };
  };

  const launchStage = (stage) => {
    const deployment = getMissionDeployment(stage);
    if (!deployment.allowed) {
      notifyNexus(
        deployment.message?.[lang] || deployment.message?.fr || deployment.message?.en || getLockedReason(stage),
        'warn'
      );
      sound.playSfx('click');
      return;
    }
    // Direct launch buttons must remember the selected mission before App unmounts this hub.
    rememberHubNavigation({ activeTab: 'missions', briefingStageId: stage.id });
    onLaunchStage(prepareStage(stage, deployment));
  };

  const _launchSurvival = () => {
    const base = missionDeck.find(stage => isStageUnlocked(stage)) || nextUnclearedStage || STAGES[0];
    const preparedBase = prepareStage(base);
    onLaunchStage({
      ...preparedBase,
      id: 9000 + base.id,
      name: lang === 'fr' ? `Survie de brèche: ${base.universe}` : `Breach Survival: ${base.universe}`,
      difficulty: 'Survival',
      isSurvival: true,
      goldPrize: Math.round(preparedBase.goldPrize * 1.4),
      shardPrize: Math.round(preparedBase.shardPrize * 1.35),
      tokenPrize: 3
    });
  };

  const todayIndex = Math.floor(Date.now() / 86400000);
  const { dayKey: todayKey, weekKey: currentWeekKey } = getProgressKeys();
  const claimedDaily = activityProgress.dayKey === todayKey ? (activityProgress.claimedDaily || []) : [];
  const claimedWeekly = activityProgress.weekKey === currentWeekKey ? (activityProgress.claimedWeekly || []) : [];
  const claimedMilestones = activityProgress.claimedMilestones || [];
  const _dailyContracts = DAILY_CONTRACTS
    .map((contract, idx) => DAILY_CONTRACTS[(todayIndex + idx) % DAILY_CONTRACTS.length])
    .slice(0, 3);
  const todayItemActivations = activityProgress.dayKey === todayKey ? (activityProgress.itemActivations || 0) : 0;
  const dailyModeWins = activityProgress.dayKey === todayKey ? (activityProgress.dailyModeWins || {}) : {};
  const weeklyWins = activityProgress.weekKey === currentWeekKey ? (activityProgress.weeklyWins || 0) : 0;
  const weeklyItemActivations = activityProgress.weekKey === currentWeekKey ? (activityProgress.weeklyItemActivations || 0) : 0;
  const isDailyContractDone = (contract) => {
    if (contract.mode === 'items') return todayItemActivations >= 3;
    if (contract.mode === 'any') return (dailyModeWins.any || 0) > 0;
    return (dailyModeWins[contract.mode] || 0) > 0;
  };
  const _claimDailyContract = (contract) => {
    if (getProgressKeys().dayKey !== todayKey) return;
    if (!setActivityProgress || !isDailyContractDone(contract) || claimedDaily.includes(contract.id)) return;
    setGold(prev => prev + 35);
    setBreachShards(prev => prev + 12);
    setActivityProgress(prev => ({
      ...rollProgressCalendar(prev, { dayKey: todayKey, weekKey: currentWeekKey }),
      dayKey: todayKey,
      claimedDaily: [...(prev.dayKey === todayKey ? (prev.claimedDaily || []) : []), contract.id]
    }));
    notifyNexus(lang === 'fr' ? 'Contrat quotidien reclame: cache de terrain ajoutee.' : 'Daily contract claimed: field cache added.', 'success');
    sound.playSfx('levelup');
  };

  const recordFighterMatch = (report) => {
    if (!report || !setActivityProgress) return;
    // Read at completion, not from the render that started a long match.
    const { dayKey: todayKey, weekKey: currentWeekKey } = getProgressKeys();
    const victory = report.result === 'victory';
    const rewards = report.rewards || { gold: 0, shards: 0, seasonXp: 0 };
    if (victory) {
      setGold(prev => prev + (rewards.gold || 0));
      setBreachShards(prev => prev + (rewards.shards || 0));
    }
    setActivityProgress(prev => {
      const sameDay = prev.dayKey === todayKey;
      const sameWeek = prev.weekKey === currentWeekKey;
      const previousCareer = prev.fighterCareer || {};
      return {
        ...rollProgressCalendar(prev, { dayKey: todayKey, weekKey: currentWeekKey }),
        dayKey: todayKey,
        weekKey: currentWeekKey,
        dailyWins: (sameDay ? (prev.dailyWins || 0) : 0) + (victory ? 1 : 0),
        weeklyWins: (sameWeek ? (prev.weeklyWins || 0) : 0) + (victory ? 1 : 0),
        dailyModeWins: {
          ...(sameDay ? (prev.dailyModeWins || {}) : {}),
          Fighter: ((sameDay ? prev.dailyModeWins?.Fighter : 0) || 0) + (victory ? 1 : 0),
          any: ((sameDay ? prev.dailyModeWins?.any : 0) || 0) + (victory ? 1 : 0)
        },
        weeklyModeWins: {
          ...(sameWeek ? (prev.weeklyModeWins || {}) : {}),
          Fighter: ((sameWeek ? prev.weeklyModeWins?.Fighter : 0) || 0) + (victory ? 1 : 0),
          any: ((sameWeek ? prev.weeklyModeWins?.any : 0) || 0) + (victory ? 1 : 0)
        },
        modeWins: {
          ...(prev.modeWins || {}),
          Fighter: (prev.modeWins?.Fighter || 0) + (victory ? 1 : 0),
          any: (prev.modeWins?.any || 0) + (victory ? 1 : 0)
        },
        lifetimeWins: (prev.lifetimeWins || 0) + (victory ? 1 : 0),
        lifetimeAttempts: (prev.lifetimeAttempts || 0) + 1,
        seasonXp: (prev.seasonXp || 0) + (rewards.seasonXp || 0),
        fighterCareer: {
          wins: (previousCareer.wins || 0) + (victory ? 1 : 0),
          losses: (previousCareer.losses || 0) + (victory ? 0 : 1),
          bestCombo: Math.max(previousCareer.bestCombo || 0, report.maxCombo || 0),
          bestScore: Math.max(previousCareer.bestScore || 0, report.score || 0),
          totalTags: (previousCareer.totalTags || 0) + (report.tags || 0),
          lastGrade: report.grade || previousCareer.lastGrade || 'C'
        },
        riftJournal: [
          {
            id: `fighter-${Date.now()}-${report.result}`,
            at: new Date().toISOString(),
            result: report.result,
            universe: 'Nexus de Convergence',
            source: 'Arene d impact A.R.C.A.',
            title: lang === 'fr' ? 'Combat de resonance' : 'Resonance Fighter',
            text: victory
              ? (lang === 'fr' ? `Cellule victorieuse, rang ${report.grade}, ${report.knockouts} K.-O. et combo maximal ${report.maxCombo}.` : `Cell victory, grade ${report.grade}, ${report.knockouts} K.O.s and max combo ${report.maxCombo}.`)
              : (lang === 'fr' ? `Repli de l arene apres ${report.duration}s; donnees de duel archivees.` : `Arena retreat after ${report.duration}s; fight data archived.`),
            battleSummary: report,
            rewards: victory ? rewards : { gold: 0, shards: 0, seasonXp: rewards.seasonXp || 0 }
          },
          ...(prev.riftJournal || [])
        ].slice(0, 12)
      };
    });
    notifyNexus(victory
      ? (lang === 'fr' ? `Combat archive: rang ${report.grade}, recompenses transferees.` : `Fight archived: grade ${report.grade}, rewards transferred.`)
      : (lang === 'fr' ? 'Combat archive: donnees conservees pour la revanche.' : 'Fight archived: data kept for the rematch.'), victory ? 'success' : 'warn');
  };

  const activeTeamUniverses = activeTeam
    .map(id => HEROES_DB.find(hero => hero.id === id))
    .filter(hero => hero && !isAssetDisabled('heroes', hero.id))
    .map(hero => hero.universe);
  const selectedMissionFactionIds = new Set(resolveMissionFactionIds(selectedBriefingStage));
  const activeFactionSynergies = FACTION_RULES.map(rule => {
    const count = rule.base
      ? activeTeamUniverses.filter(universe => resolveUniverseFactionIds(universe).includes(rule.id)).length
      : (selectedMissionFactionIds.has(rule.id) ? activeTeamUniverses.length : 0);
    return {
      ...rule,
      label: rule.label?.[lang] || rule.label?.fr || rule.id,
      bonusLabel: `+${Math.round(rule.bonus * 100)}% ${rule.stat.toUpperCase()}`,
      count,
      active: count >= rule.minMembers
    };
  });

  const deployedHeroes = activeTeam
    .map(id => HEROES_DB.find(hero => hero.id === id))
    .filter(Boolean);
  const deployedStats = deployedHeroes.reduce((acc, hero) => {
    const stats = getHeroStats(hero);
    acc.hp += stats.hp;
    acc.atk += stats.atk;
    acc.def += stats.def;
    acc.spd += stats.spd;
    return acc;
  }, { hp: 0, atk: 0, def: 0, spd: 0 });
  const deployedCategories = deployedHeroes.reduce((acc, hero) => {
    acc[hero.category] = (acc[hero.category] || 0) + 1;
    return acc;
  }, {});
  const deployedSynergies = SYNERGIES_DB.filter(syn => (deployedCategories[syn.category] || 0) >= 2);
  const deployedFactionSynergies = activeFactionSynergies.filter(rule => rule.active);
  const equippedRelicCount = deployedHeroes.filter(hero => getGearDisplay(equippedGear[hero.id])).length;
  const equippedEventCount = deployedHeroes.filter(hero => getEventItemDisplay(equippedEventItems[hero.id])).length;
  const preparationContext = { synergies: SYNERGIES_DB, factionRules: FACTION_RULES, missionFactionIds: [...selectedMissionFactionIds] };
  const getPreparationById = (gearMap = equippedGear) => {
    const validRelics = new Set(Object.values(gearMap).filter(gearId => getGearDisplay(gearId)));
    const validEvents = new Set(Object.values(equippedEventItems).filter(eventId => getEventItemDisplay(eventId)));
    return new Map(HEROES_DB.map(hero => [hero.id, {
      id: hero.id, category: hero.category, level: heroLevels[hero.id] || 1,
      factionIds: resolveUniverseFactionIds(hero.universe),
      factionEligible: !isAssetDisabled('heroes', hero.id),
      hasRelic: validRelics.has(gearMap[hero.id]), hasEvent: validEvents.has(equippedEventItems[hero.id])
    }]));
  };
  const preparationById = getPreparationById();
  const getReadinessForTeam = (teamIds, gearMap = equippedGear) => {
    const entries = gearMap === equippedGear ? preparationById : getPreparationById(gearMap);
    return calculateSquadReadiness(teamIds.map(heroId => entries.get(heroId)).filter(Boolean), preparationContext);
  };
  const getSquadStats = (teamIds, gearMap = equippedGear) => teamIds.reduce((sum, heroId) => {
    const hero = HEROES_DB.find(candidate => candidate.id === heroId);
    if (!hero) return sum;
    const stats = getHeroStats(hero, gearMap, teamIds);
    for (const stat of ['hp', 'atk', 'def', 'spd']) sum[stat] += stats[stat];
    return sum;
  }, { hp: 0, atk: 0, def: 0, spd: 0 });
  const squadReadinessReport = getReadinessForTeam(activeTeam);
  const squadReadiness = squadReadinessReport.score;
  const squadGrade = squadReadinessReport.grade;
  const squadProposalSourceKey = JSON.stringify([activeTeam, equippedGear, equippedEventItems, inventory, unlockedHeroes, heroLevels, heroTalents, hiddenUniverses, disabledAssets, selectedBriefingStage?.id, completedArcIds, arcReplayUnlockedIds, completedStages, activityProgress.reputationProgress]);
  const squadProposalValid = squadProposal?.sourceKey === squadProposalSourceKey;
  const cancelSquadProposal = () => {
    squadProposalRequestRef.current++;
    setSquadProposal(null);
    setSquadProposalBusy(false);
  };
  const confirmSquadProposal = () => {
    if (!squadProposalValid || !squadProposal?.changed) return;
    if (squadProposal.kind === 'gear') setEquippedGear({ ...squadProposal.after });
    else setActiveTeam([...squadProposal.team]);
    setSquadProposal(null);
    sound.playSfx('confirm');
    notifyNexus(lang === 'fr' ? 'Proposition confirmée. Aucun objet vendu ou consommé.' : 'Proposal confirmed. No item sold or consumed.', 'success');
  };
  const previewSquad = async (mode, universe = null) => {
    if (squadProposalBusy) return;
    if (selectedBriefingStage && !isStageUnlocked(selectedBriefingStage)) {
      notifyNexus(getLockedReason(selectedBriefingStage), 'warn');
      return;
    }
    const request = ++squadProposalRequestRef.current;
    setSquadProposal(null);
    setSquadProposalBusy(true);
    setSquadProposalChecked(0);
    const level = selectedBriefingStage ? getMissionHeroLevelRequirement(selectedBriefingStage) : 1;
    try {
      const proposal = await proposeSquad({
        heroes: HEROES_DB, ownedHeroIds: [playerHero.id, ...unlockedHeroes],
        eligibleHeroIds: HEROES_DB.filter(hero => (heroLevels[hero.id] || 1) >= level).map(hero => hero.id),
        currentTeam: activeTeam, stage: selectedBriefingStage, completedArcIds, arcReplayUnlockedIds,
        mode, universe, preparationById, preparationContext, anchorId: playerHero.id,
        yieldControl: () => new Promise(resolve => setTimeout(resolve, 0)),
        onProgress: checked => { if (request === squadProposalRequestRef.current) setSquadProposalChecked(checked); },
        isCancelled: () => request !== squadProposalRequestRef.current
      });
      if (request !== squadProposalRequestRef.current) return;
      if (!proposal.valid) {
        const reason = proposal.reason === 'universe-incomplete'
          ? (lang === 'fr' ? `${proposal.count}/${proposal.required} héros éligibles possédés pour ${universe}. Recrute les partenaires manquants ; l’Ancre est conservée si la mission le permet.` : `${proposal.count}/${proposal.required} eligible heroes owned for ${universe}. Recruit the missing partners; the Anchor is kept when the mission allows it.`)
          : (lang === 'fr' ? 'Aucune équipe légale avec les héros possédés, leurs niveaux et la mission sélectionnée.' : 'No legal team with the owned heroes, their levels and the selected mission.');
        notifyNexus(getLocalizedText(proposal.message, lang, reason), 'warn');
        return;
      }
      setSquadProposal({
        ...proposal, sourceKey: squadProposalSourceKey, beforeTeam: [...activeTeam],
        changed: JSON.stringify(proposal.team) !== JSON.stringify(activeTeam),
        beforeReadiness: squadReadinessReport, afterReadiness: proposal.readiness,
        beforeStats: getSquadStats(activeTeam), afterStats: getSquadStats(proposal.team)
      });
    } catch {
      if (request === squadProposalRequestRef.current) notifyNexus(lang === 'fr' ? 'Calcul indisponible. L’équipe et les objets restent inchangés.' : 'Calculation unavailable. Team and items remain unchanged.', 'warn');
    } finally {
      if (request === squadProposalRequestRef.current) setSquadProposalBusy(false);
    }
  };
  const squadFocus = deployedStats.atk >= deployedStats.def && deployedStats.atk >= deployedStats.spd
    ? (lang === 'fr' ? 'Assaut direct' : 'Direct assault')
    : deployedStats.def >= deployedStats.spd
      ? (lang === 'fr' ? 'Ligne defensive' : 'Defensive line')
      : (lang === 'fr' ? 'Tempo rapide' : 'Fast tempo');
  const squadWarnings = [
    deployedHeroes.length < 3 && (lang === 'fr' ? 'Slot libre: ajoute un troisieme heros pour securiser les modes longs.' : 'Open slot: add a third hero to secure longer modes.'),
    deployedSynergies.length === 0 && (lang === 'fr' ? 'Aucune synergie archetype: double une categorie pour activer un bonus fort.' : 'No archetype synergy: double a category to activate a strong bonus.'),
    equippedRelicCount < deployedHeroes.length && (lang === 'fr' ? 'Relique manquante: prévisualise une proposition de reliques puis confirme les changements utiles.' : 'Missing relic: preview a relic proposal and confirm useful changes.'),
    equippedEventCount === 0 && (lang === 'fr' ? 'Aucun objet evenementiel arme: les combats boss seront moins explosifs.' : 'No event item armed: boss fights will be less explosive.')
  ].filter(Boolean);
  const categoryLabels = {
    marine: { fr: 'Tank / front', en: 'Tank / front' },
    slayer: { fr: 'Burst degats', en: 'Burst damage' },
    horror: { fr: 'Survie / esquive', en: 'Survival / dodge' },
    hacker: { fr: 'Controle ATB', en: 'ATB control' },
    tactical: { fr: 'Defense / soutien', en: 'Defense / support' }
  };

  const isOcStoryStage = (stage) => Boolean(getOcMissionForStage(stage));
  const ocCampaignUi = getOcCampaignUiProgress(completedStages, campaignProgress?.endingId);
  const completedOcStoryClears = ocCampaignUi.progress.completedCount;
  const getStoryChapterForStage = (stage) => {
    const mission = getOcMissionForStage(stage);
    if (!mission?.chapterId) return null;
    return STORY_CHAPTERS.find(chapter => chapter.id === mission.chapterId) || null;
  };
  const getFirstStoryStageForChapter = (chapter) => (
    BASE_OC_STAGES.find(stage => stage.chapterId === chapter?.id) || null
  );
  const isStoryChapterUnlocked = (chapter) => {
    const firstChapterStage = getFirstStoryStageForChapter(chapter);
    return Boolean(
      firstChapterStage
      && (isStageUnlocked(firstChapterStage) || isStageCompletedById(firstChapterStage.id))
    );
  };
  const nextOcStoryStage = BASE_OC_STAGES.find(stage => stage.id === ocCampaignUi.progress.nextMission?.id) || null;
  const campaignResumeTarget = getOcCampaignResumeTarget({ completedStages, endingId: campaignProgress?.endingId, stages: BASE_OC_STAGES, isStageAvailable: isStageUnlocked });
  const lastCompletedOcStoryStage = [...BASE_OC_STAGES]
    .reverse()
    .find(stage => isStageCompletedById(stage.id)) || null;
  const chapterReferenceStage = nextOcStoryStage || lastCompletedOcStoryStage || BASE_OC_STAGES[0];
  const currentChapter = getStoryChapterForStage(chapterReferenceStage) || STORY_CHAPTERS[0];
  const currentChapterIndex = STORY_CHAPTERS.findIndex(chapter => chapter.id === currentChapter?.id);
  const nextChapter = nextOcStoryStage && currentChapterIndex >= 0
    ? STORY_CHAPTERS[currentChapterIndex + 1] || null
    : null;
  const isMainStoryStage = isOcStoryStage;
  const isCurrentStoryChapterStage = (stage) => (
    isMainStoryStage(stage)
    && getStoryChapterForStage(stage)?.id === currentChapter.id
  );
  const getChapterStageCount = (chapter) => visibleStages.filter(stage => (
    isMainStoryStage(stage)
    && getStoryChapterForStage(stage)?.id === chapter.id
  )).length;
  const matchesMediaFilter = (mediaType) => (
    mediaFilter === 'all'
    || mediaType === mediaFilter
    || (mediaFilter === 'movie' && mediaType === 'series')
  );
  const arcProgress = NARRATIVE_ARCS.map(arc => ({
    ...arc,
    ...(ARC_DETAIL_BY_ID[arc.id] || {}),
    ...(ARC_CAMPAIGN_DETAILS[arc.id] || {}),
    completed: getCompletedUniversesCount(arc.universes),
    total: arc.universes.length
  })).map(arc => ({
    ...arc,
    complete: arc.total > 0 && arc.completed >= arc.total,
    claimed: inventory.includes(getArcMarkerId(arc))
  }));
  const collectionProgress = COLLECTION_REWARDS.map(collection => {
    const activeUniverses = collection.universes.filter(universe => (
      LORE_DB[universe]
      && isUniverseVisible(universe)
      && matchesMediaFilter(LORE_DB[universe]?.mediaType)
    ));
    const enabledUniverses = collection.universes.filter(universe => LORE_DB[universe] && isUniverseVisible(universe));
    const activeCompleted = getCompletedUniversesCount(activeUniverses);
    const enabledCompleted = getCompletedUniversesCount(enabledUniverses);
    const hiddenCount = collection.universes.length - enabledUniverses.length;
    const missingLore = collection.universes.filter(universe => !LORE_DB[universe]);
    const allCollectionUniversesVisible = hiddenCount === 0 && missingLore.length === 0;
    const complete = allCollectionUniversesVisible
      && enabledUniverses.length > 0
      && enabledCompleted >= enabledUniverses.length;
    return {
      ...collection,
      activeUniverses,
      enabledUniverses,
      hiddenCount,
      missingLore,
      completed: activeCompleted,
      total: activeUniverses.length,
      fullCompleted: enabledCompleted,
      fullTotal: enabledUniverses.length,
      complete,
      claimed: inventory.includes(getCollectionMarkerId(collection))
    };
  });
  const visibleCollectionProgress = collectionProgress.filter(collection => collection.total > 0);
  const codexUniverseKeys = ALL_UNIVERSE_KEYS.filter(universe => isUniverseVisible(universe) && matchesMediaFilter(LORE_DB[universe]?.mediaType));
  const selectedUniverseArchive = canInspectUniverseArchive(selectedCollectionUniverse, LORE_DB, isUniverseVisible) ? (() => {
    const universe = selectedCollectionUniverse;
    const lore = LORE_DB[universe];
    const stageId = UNIVERSE_TO_STAGE_ID[universe];
    const indexedStages = ADMIN_VISIBLE_STAGES
      .filter(stage => stage && (stage.universe === universe || stage.sourceUniverses?.includes(universe)))
      .filter(stage => !stage.characterArc && !stage.trioArc && !stage.universeArc && !stage.fusionMission);
    const stages = lore?.isOriginal
      ? indexedStages
      : indexedStages.filter(isStageUnlocked);
    const heroes = HEROES_DB.filter(hero => hero.universe === universe);
    const threats = buildArchiveThreatCatalog(ENEMIES_DB[universe], enemy => !isAssetDisabled('enemies', getEnemyAdminKey(universe, enemy)));
    const relics = EQUIP_ITEMS_DB.filter(item => (
      item.universe === universe
      && isGearContentPackVisible(item)
      && !isAssetDisabled('gear', item.id)
    ));
    const eventItem = EVENT_ITEMS_DB[universe] && !isAssetDisabled('gear', EVENT_ITEMS_DB[universe].id)
      ? EVENT_ITEMS_DB[universe]
      : null;
    const battleItems = getBattleItemsForUniverse(universe).filter(item => !isAssetDisabled('gear', item.id));
    const universeArcs = UNIVERSE_NARRATIVE_ARCS
      .filter(arc => arc?.universes?.includes(universe))
      .filter(isNarrativeArcAvailable);
    const characterArcs = CHARACTER_NARRATIVE_ARCS.filter(arc => {
      const hero = ALL_HEROES_DB.find(item => item.id === arc.heroId);
      return hero?.universe === universe && isNarrativeArcAvailable(arc);
    });
    const franchiseCollections = visibleCollectionProgress.filter(collection => collection.enabledUniverses.includes(universe));
    const faction = getUniverseFaction(universe);
    const arcCount = universeArcs.length + characterArcs.length + franchiseCollections.length;
    return {
      universe,
      lore,
      faction,
      loreBrief: getUniverseLoreDescription({
        universe,
        lang,
        lore,
        faction,
        cleared: !stageId || completedStages.includes(stageId),
        heroCount: heroes.length,
        enemyCount: threats.allEnemies.length,
        relicCount: relics.length + (eventItem ? 1 : 0) + battleItems.length,
        stageCount: stages.length,
        arcCount
      }),
      stageId,
      cleared: !stageId || completedStages.includes(stageId),
      hidden: hiddenUniverseSet.has(universe),
      heroes,
      ...threats,
      relics,
      eventItem,
      battleItems,
      stages,
      universeArcs,
      characterArcs,
      franchiseCollections,
      livingWorld: normalizeArchiveLivingWorld(lore?.livingWorld),
      worldItems: Array.isArray(lore?.worldItems) ? lore.worldItems.filter(Boolean) : [],
      audiovisual: lore?.audiovisual || null
    };
  })() : null;
  const timelineProgress = BREACH_TIMELINE.map(entry => ({
    ...entry,
    active: completedStages.length >= entry.unlockClears
  }));

  const totalHeroLevels = unlockedHeroes.reduce((sum, heroId) => sum + (heroLevels[heroId] || 1), 0);
  const metaRank = completedStages.length >= META_RANK_THRESHOLDS.omega
    ? 'Omega'
    : completedStages.length >= META_RANK_THRESHOLDS.veteran
      ? 'Veteran'
      : completedStages.length >= META_RANK_THRESHOLDS.strike
        ? 'Strike'
        : 'Initiate';
  const nextProgressGoal = nextOcStoryStage
    ? [
      nextOcStoryStage.campaignFinale
        ? (lang === 'fr' ? 'Finale OC' : 'OC finale')
        : (lang === 'fr' ? `Operation ${nextOcStoryStage.sequence || completedOcStoryClears + 1}/${OC_CAMPAIGN_MISSIONS.length}` : `Operation ${nextOcStoryStage.sequence || completedOcStoryClears + 1}/${OC_CAMPAIGN_MISSIONS.length}`),
      getLocalizedText(nextOcStoryStage.displayName, lang, nextOcStoryStage.name),
      getLocalizedText(nextOcStoryStage.objective, lang)
    ].filter(Boolean).join(' - ')
    : (ocCampaignUi.progress.complete
      ? (lang === 'fr' ? 'Campagne OC terminee: la fin choisie peut etre rejouee depuis la chronique.' : 'OC campaign complete: the chosen ending can be replayed from the chronicle.')
      : (lang === 'fr' ? 'Toutes les operations OC sont stabilisees: choisis la conclusion de l Ancre.' : 'Every OC operation is stabilized: choose the Anchor conclusion.'));

  const weeklyOperations = [
    {
      id: 'stabilize_5',
      title: { fr: 'Cycle hebdomadaire: 5 breches', en: 'Weekly cycle: 5 breaches' },
      done: weeklyWins >= 5,
      progress: weeklyWins,
      target: 5,
      reward: { gold: 180, shards: 70, tokens: 4 }
    },
    {
      id: 'collection_1',
      title: { fr: 'Cycle hebdomadaire: cache de collection', en: 'Weekly cycle: collection cache' },
      done: visibleCollectionProgress.some(collection => collection.claimed),
      progress: visibleCollectionProgress.filter(collection => collection.claimed).length,
      target: 1,
      reward: { gold: 120, shards: 45, tokens: 3 }
    },
    {
      id: 'squad_grade_a',
      title: { fr: 'Cycle hebdomadaire: cellule rang A', en: 'Weekly cycle: A-rank cell' },
      done: squadReadiness >= 70,
      progress: squadReadiness,
      target: 70,
      reward: { gold: 150, shards: 55, tokens: 3 }
    },
    {
      id: 'artifact_mastery',
      title: { fr: 'Cycle hebdomadaire: maitrise des artefacts', en: 'Weekly cycle: artifact mastery' },
      done: weeklyItemActivations >= 12,
      progress: weeklyItemActivations,
      target: 12,
      reward: { gold: 120, shards: 50, tokens: 4 }
    }
  ];
  const claimWeeklyOperation = (operation) => {
    if (!setActivityProgress || !operation.done || claimedWeekly.includes(operation.id)) return;
    setGold(prev => prev + operation.reward.gold);
    setBreachShards(prev => prev + operation.reward.shards);
    setEventTokens(prev => prev + operation.reward.tokens);
    setActivityProgress(prev => ({
      ...prev,
      weekKey: currentWeekKey,
      claimedWeekly: [...(prev.weekKey === currentWeekKey ? (prev.claimedWeekly || []) : []), operation.id]
    }));
    notifyNexus(lang === 'fr' ? 'Cycle hebdomadaire synchronise dans les archives.' : 'Weekly cycle synchronized into the archives.', 'success');
    sound.playSfx('levelup');
  };
  const seasonXp = activityProgress.seasonXp || 0;
  const seasonLevel = Math.max(1, Math.floor(seasonXp / 250) + 1);
  const seasonXpIntoLevel = seasonXp % 250;
  const seasonRewardBonus = Math.min(18, Math.floor(seasonXp / 500) * 2);
  const longTermMilestones = [
    {
      id: 'anchor_5_wins',
      title: { fr: 'Jalon: Ancre operationnelle', en: 'Milestone: Operational Anchor' },
      progress: activityProgress.lifetimeWins || 0,
      target: 5,
      reward: { gold: 120, shards: 35, tokens: 1 },
      lore: { fr: 'A.R.C.A. confirme que ton profil peut tenir une boucle de combat reguliere.', en: 'A.R.C.A. confirms your profile can hold a regular combat loop.' }
    },
    {
      id: 'anchor_20_wins',
      title: { fr: 'Jalon: Stabilisateur veteran', en: 'Milestone: Veteran Stabilizer' },
      progress: activityProgress.lifetimeWins || 0,
      target: 20,
      reward: { gold: 260, shards: 85, tokens: 3 },
      lore: { fr: 'Les archives cessent de te traiter comme un survivant et commencent a te traiter comme un commandant.', en: 'The archives stop treating you as a survivor and start treating you as a commander.' }
    },
    {
      id: 'anchor_50_wins',
      title: { fr: 'Jalon: Gardien du Voile', en: 'Milestone: Veil Guardian' },
      progress: activityProgress.lifetimeWins || 0,
      target: 50,
      reward: { gold: 600, shards: 180, tokens: 6 },
      lore: { fr: 'La defense du Nexus devient une campagne longue, pas une suite de failles isolees.', en: 'Nexus defense becomes a long campaign, not a chain of isolated rifts.' }
    },
    {
      id: 'anchor_12_week_items',
      title: { fr: 'Jalon: Logisticien de terrain', en: 'Milestone: Field Logistician' },
      progress: weeklyItemActivations,
      target: 12,
      reward: { gold: 160, shards: 60, tokens: 3 },
      lore: { fr: 'Les artefacts ramasses deviennent une vraie economie de combat.', en: 'Field artifacts become a real combat economy.' }
    },
    {
      id: 'anchor_7_streak',
      title: { fr: 'Jalon: Signal continu 7 jours', en: 'Milestone: 7-day Continuous Signal' },
      progress: activityProgress.loginStreak || 0,
      target: 7,
      reward: { gold: 300, shards: 120, tokens: 5 },
      lore: { fr: 'Le Nexus reconnait ta presence comme une ancre stable sur la duree.', en: 'The Nexus recognizes your presence as a stable long-term anchor.' }
    }
  ];
  const claimLongTermMilestone = (milestone) => {
    if (!setActivityProgress || milestone.progress < milestone.target || claimedMilestones.includes(milestone.id)) return;
    setGold(prev => prev + milestone.reward.gold);
    setBreachShards(prev => prev + milestone.reward.shards);
    setEventTokens(prev => prev + milestone.reward.tokens);
    setActivityProgress(prev => ({
      ...prev,
      claimedMilestones: [...(prev.claimedMilestones || []), milestone.id]
    }));
    notifyNexus(lang === 'fr' ? 'Jalon de Trame archive: caches transferees.' : 'Thread milestone archived: caches transferred.', 'success');
    sound.playSfx('levelup');
  };

  const getBossIntel = (stage) => {
    if (getNonCombatStageDetails(stage, lang)) return null;
    if (stage.finalGameBoss) return getFinalGameBoss();
    const universeEnemies = ENEMIES_DB[stage.universe] || {};
    return resolveStageArchiveBoss(stage, universeEnemies);
  };
  const visibleCollectionUniverses = Object.keys(LORE_DB)
    .filter(isUniverseArchiveAvailable);
  const collectionUniverseDiagnostics = Object.keys(LORE_DB)
    .map(getUniverseArchiveDiagnostic)
    .sort((a, b) => {
      if (a.available !== b.available) return a.available ? -1 : 1;
      return a.universe.localeCompare(b.universe);
    });
  const blockedCollectionUniverses = collectionUniverseDiagnostics.filter(entry => !entry.available);
  const incompleteCollectionUniverses = collectionUniverseDiagnostics.filter(entry => (
    entry.available
    && (entry.counts.heroes < 3 ||
        entry.counts.monsters < 3 ||
        entry.counts.bosses < 3 ||
        entry.counts.worldBoss < 1 ||
        entry.counts.stages < 3 ||
        entry.counts.items < 3 ||
        entry.counts.event < 1)
  ));
  // Used while building collection diagnostics above: a function declaration is
  // hoisted, unlike a const arrow function, so filtered archives cannot hit TDZ.
  function getMediaTypeLabel(mediaType) {
    if (mediaType === 'game') return 'Game';
    if (mediaType === 'movie') return 'Movie';
    if (mediaType === 'series') return lang === 'fr' ? 'Serie' : 'Series';
    if (mediaType === 'music') return lang === 'fr' ? 'Musique' : 'Music';
    return 'Web / Manga';
  }

  const finalOcStoryStage = BASE_OC_STAGES.find(stage => stage.campaignFinale)
    || BASE_OC_STAGES[BASE_OC_STAGES.length - 1]
    || null;
  const finalOcStoryStageUnlocked = finalOcStoryStage ? isStageUnlocked(finalOcStoryStage) : false;
  const finalOcStoryMissingMissions = finalOcStoryStage
    ? getMissingPreviousOcMissions(finalOcStoryStage)
    : [];
  const finalOcStoryChapter = finalOcStoryStage
    ? getStoryChapterForStage(finalOcStoryStage)
    : null;
  const visibleStages = ADMIN_VISIBLE_STAGES.filter(stage => {
    if (stage.fusionMission && mediaFilter === 'all') return true;
    return matchesMediaFilter(LORE_DB[stage.universe]?.mediaType);
  });
  const unlockedVisibleStages = visibleStages.filter(stage => !stage.finalGameBoss && isStageUnlocked(stage));
  const adminDiagnostics = {
    ocHeroes: HEROES_DB.filter(hero => hero.universe === 'Nexus de Convergence').length,
    ocEnemies: [
      ...(ENEMIES_DB['Nexus de Convergence']?.monsters || []),
      ...(ENEMIES_DB['Nexus de Convergence']?.bosses || []),
      ENEMIES_DB['Nexus de Convergence']?.worldBoss
    ].filter(Boolean).filter(enemy => !isAssetDisabled('enemies', getEnemyAdminKey('Nexus de Convergence', enemy))).length,
    ocItems: getBattleItemsForUniverse('Nexus de Convergence').filter(item => !isAssetDisabled('gear', item.id)).length,
    visibleStages: visibleStages.filter(stage => !stage.finalGameBoss).length,
    storyOcStages: ADMIN_VISIBLE_STAGES.filter(stage => isOcStoryStage(stage)).length,
    visibleDlcStages: ADMIN_VISIBLE_STAGES.filter(stage => !isOcStoryStage(stage) && !stage.finalGameBoss).length,
    unlockedStages: unlockedVisibleStages.length,
    lockedStages: visibleStages.filter(stage => !stage.finalGameBoss && !isStageUnlocked(stage)).length,
    disabledAssets: (disabledAssets.heroes?.length || 0) + (disabledAssets.enemies?.length || 0) + (disabledAssets.gear?.length || 0) + (disabledAssets.stages?.length || 0),
    modes: ['RPG', 'Tactics', 'Smash'].map(mode => ({
      mode,
      visible: visibleStages.filter(stage => stage.mode === mode && !stage.finalGameBoss).length,
      unlocked: unlockedVisibleStages.filter(stage => stage.mode === mode).length
    })),
    dlcVisible: DLC_UNIVERSE_KEYS.filter(universe => !hiddenUniverseSet.has(universe)).length,
    dlcHidden: DLC_UNIVERSE_KEYS.filter(universe => hiddenUniverseSet.has(universe)).length
  };
  useEffect(() => {
    if (selectedCollectionUniverse && !canInspectUniverseArchive(selectedCollectionUniverse, LORE_DB, isUniverseVisible)) {
      setSelectedCollectionUniverse(null);
    }
  }, [selectedCollectionUniverse, isUniverseVisible]);
  const adminUniverseRows = REGULATION_UNIVERSE_KEYS
    .map(universe => {
      const lore = LORE_DB[universe];
      const installed = isUniverseInstalled(universe);
      if (!installed) return {
        universe, lore, installed, hidden: hiddenUniverseSet.has(universe),
        baseGame: false, originalCampaign: false,
        heroes: [], enemies: [], gear: [], stages: [], disabledCount: 0,
        stageCount: 0, enemyCount: 0, gearCount: 0, spriteTotalCount: 0, spriteReadyCount: 0
      };
      const heroes = ALL_HEROES_DB.filter(hero => hero.universe === universe);
      const enemies = [
        ...(ENEMIES_DB[universe]?.monsters || []).map(enemy => ({ ...enemy, adminType: lang === 'fr' ? 'Monstre' : 'Monster' })),
        ...(ENEMIES_DB[universe]?.bosses || []).map(enemy => ({ ...enemy, adminType: 'Boss' })),
        ...(ENEMIES_DB[universe]?.worldBoss ? [{ ...ENEMIES_DB[universe].worldBoss, adminType: 'World Boss' }] : [])
      ];
      const gear = [
        ...EQUIP_ITEMS_DB.filter(item => item.universe === universe),
        ...(EVENT_ITEMS_DB[universe] ? [{ ...EVENT_ITEMS_DB[universe], universe, isCombatEvent: true }] : []),
        ...EVENT_SHOP_ITEMS.filter(item => item.universe === universe),
        ...getBattleItemsForUniverse(universe).map(item => ({ ...item, isBattleItem: true }))
      ].filter((item, index, list) => list.findIndex(candidate => candidate.id === item.id) === index);
      const stages = STAGES.filter(stage => stage.universe === universe || stage.sourceUniverses?.includes(universe));
      const disabledCount = (
        heroes.filter(hero => isAssetDisabled('heroes', hero.id)).length
        + enemies.filter(enemy => isAssetDisabled('enemies', getEnemyAdminKey(universe, enemy))).length
        + gear.filter(item => isAssetDisabled('gear', item.id)).length
        + stages.filter(stage => isAssetDisabled('stages', getStageAdminKey(stage))).length
      );
      const totalHeroSprites = heroes.length;
      const readyHeroSprites = heroes.filter(hero => getHeroSpriteInfo(hero).ready).length;
      const totalEnemySprites = enemies.length;
      const readyEnemySprites = enemies.filter(enemy => getEnemySpriteInfo(enemy, universe).ready).length;
      const totalGearSprites = gear.length;
      const readyGearSprites = gear.filter(item => getItemSpriteInfo(item).ready).length;
      const spriteTotalCount = totalHeroSprites + totalEnemySprites + totalGearSprites;
      const spriteReadyCount = readyHeroSprites + readyEnemySprites + readyGearSprites;

      return {
        universe,
        lore,
        baseGame: isBaseGameUniverse(universe),
        originalCampaign: isOriginalCampaignUniverse(universe),
        installed,
        hidden: hiddenUniverseSet.has(universe),
        heroes,
        enemies,
        gear,
        stages,
        disabledCount,
        stageCount: stages.length,
        enemyCount: enemies.length,
        gearCount: gear.length,
        spriteTotalCount,
        spriteReadyCount
      };
    })
    .filter(row => {
      const query = adminUniverseSearch.trim().toLowerCase();
      if (!query) return true;
      return [
        row.universe,
        row.lore?.title?.fr,
        row.lore?.title?.en,
        row.lore?.mediaType
      ].filter(Boolean).some(value => String(value).toLowerCase().includes(query));
    })
    .sort((a, b) => {
      if (a.baseGame !== b.baseGame) return a.baseGame ? -1 : 1;
      return a.universe.localeCompare(b.universe);
    });
  const hiddenUniverseCount = DLC_UNIVERSE_KEYS.filter(universe => hiddenUniverseSet.has(universe)).length;
  const visibleUniverseCount = DLC_UNIVERSE_KEYS.length - hiddenUniverseCount;
  const setUniverseHidden = (universe, hidden) => {
    if (!setHiddenUniverses || isBaseGameUniverse(universe) || !isUniverseInstalled(universe)) return;
    setHiddenUniverses(prev => {
      const next = new Set(prev);
      if (hidden) next.add(universe);
      else next.delete(universe);
      return Array.from(next).sort();
    });
    sound.playSfx(hidden ? 'click' : 'coin');
  };
  const showAllUniverses = () => {
    setHiddenUniverses?.(prev => updateInstalledUniverseVisibility(prev, ALL_UNIVERSE_KEYS, false, isUniverseInstalled));
    notifyNexus(lang === 'fr' ? 'Tous les univers inclus sont visibles.' : 'All included universes are visible.', 'success');
    sound.playSfx('levelup');
  };
  const hideAllDlcUniverses = () => {
    if (!setHiddenUniverses) return;
    setHiddenUniverses(prev => updateInstalledUniverseVisibility(prev, DLC_UNIVERSE_KEYS, true, isUniverseInstalled));
    notifyNexus(
      lang === 'fr'
        ? 'Les DLC inclus sont en reserve. Le jeu de base et la campagne restent disponibles.'
        : 'Included DLC is in reserve. The base game and campaign remain available.',
      'success'
    );
    sound.playSfx('click');
  };
  const showAllDlcUniverses = () => {
    if (!setHiddenUniverses) return;
    setHiddenUniverses(prev => updateInstalledUniverseVisibility(prev, DLC_UNIVERSE_KEYS, false, isUniverseInstalled));
    notifyNexus(lang === 'fr' ? 'Tous les DLC inclus sont actifs.' : 'All included DLC universes are active.', 'success');
    sound.playSfx('levelup');
  };
  const hideUniversesByMediaType = (mediaType) => {
    if (!setHiddenUniverses) return;
    const targets = DLC_UNIVERSE_KEYS.filter(universe => LORE_DB[universe]?.mediaType === mediaType);
    setHiddenUniverses(prev => Array.from(new Set([...prev, ...targets])).sort());
    notifyNexus(
      lang === 'fr'
        ? `Univers ${getMediaTypeLabel(mediaType).toLowerCase()} masques.`
        : `${getMediaTypeLabel(mediaType)} universes hidden.`,
      'warn'
    );
    sound.playSfx('click');
  };
  const showUniversesByMediaType = (mediaType) => {
    if (!setHiddenUniverses) return;
    const targets = new Set(DLC_UNIVERSE_KEYS.filter(universe => LORE_DB[universe]?.mediaType === mediaType));
    setHiddenUniverses(prev => prev.filter(universe => !targets.has(universe)));
    notifyNexus(
      lang === 'fr'
        ? `Univers ${getMediaTypeLabel(mediaType).toLowerCase()} reaffiches.`
        : `${getMediaTypeLabel(mediaType)} universes restored.`,
      'success'
    );
    sound.playSfx('coin');
  };
  const getMediaTypeTargets = (mediaType) => DLC_UNIVERSE_KEYS.filter(universe => LORE_DB[universe]?.mediaType === mediaType);
  const getMediaTypeHiddenCount = (mediaType) => getMediaTypeTargets(mediaType).filter(universe => hiddenUniverseSet.has(universe)).length;
  const toggleAdminUniverseOpen = (universe) => {
    setExpandedAdminUniverses(prev => ({ ...prev, [universe]: !prev[universe] }));
    sound.playSfx('click');
  };
  const finalStage = finalOcStoryStage;
  const isPersonalArcVisibleForRoster = (stage) => {
    return Boolean(stage.characterArc && isStageUnlocked(stage));
  };
  const isUniverseArcVisibleForRoster = (stage) => {
    return Boolean(stage.universeArc && isStageUnlocked(stage));
  };
  const isTrioArcVisibleForRoster = (stage) => {
    return Boolean(stage.trioArc && isStageUnlocked(stage));
  };
  const browsingMode = missionScreen === 'modeMissions';
  const missionCategoryFilter = (stage) => {
    if (browsingMode) {
      if (isOcStoryStage(stage)) return isCurrentStoryChapterStage(stage);
      return isUniverseCombatMission(stage) || stage.campaignDependency === 'originalCampaign';
    }
    if (missionScreen === 'universeMissions') return isUniverseCombatMission(stage, { isMainCampaign: isOcStoryStage(stage) });
    if (missionScreen === 'ocDlc') return Boolean(stage.ocDlc);
    if (missionScreen === 'trials') return Boolean(stage.nonCombatTrial || stage.nonCombat || stage.nC);
    if (missionScreen === 'originalWorlds') {
      return stage.campaignDependency === 'originalCampaign';
    }
    if (missionScreen === 'universeArcs') return isUniverseArcVisibleForRoster(stage);
    if (missionScreen === 'personalArcs') return Boolean(stage.characterArc) && isPersonalArcVisibleForRoster(stage);
    if (missionScreen === 'trioArcs') return isTrioArcVisibleForRoster(stage);
    if (missionScreen === 'fusionMissions') return Boolean(stage.fusionMission);
    if (missionScreen === 'factionArcs') return false;
    return isCurrentStoryChapterStage(stage);
  };
  const storyChapterStages = visibleStages.filter(isCurrentStoryChapterStage);
  const storyMissionCount = storyChapterStages.length;
  const universeArcMissionCount = visibleStages.filter(isUniverseArcVisibleForRoster).length;
  const personalArcMissionCount = visibleStages.filter(stage => stage.characterArc && isPersonalArcVisibleForRoster(stage)).length;
  const trioArcMissionCount = visibleStages.filter(isTrioArcVisibleForRoster).length;
  const fusionMissionCount = visibleStages.filter(stage => stage.fusionMission).length;
  const trialMissionCount = visibleStages.filter(stage => stage.nonCombatTrial || stage.nonCombat || stage.nC).length;
  const ocDlcMissionCount = OC_DLC_PACKS.reduce((total, pack) => total + pack.missions.length, 0);
  const originalWorldMissionCount = visibleStages.filter(
    stage => stage.campaignDependency === 'originalCampaign'
  ).length;
  const factionArcCount = arcProgress.length;
  const missionScreenMeta = {
    universeMissions: {
      label: { fr: 'Missions des univers', en: 'Universe missions' },
      desc: { fr: 'Confrontations indépendantes dans les lieux de chaque univers. Consulte le briefing et prépare ton équipe avant de partir.', en: 'Independent encounters in each universe. Read the briefing and prepare your squad before deploying.' },
      count: visibleStages.filter(stage => isUniverseCombatMission(stage, { isMainCampaign: isOcStoryStage(stage) })).length,
      color: '#d9b86b',
      image: '/images/missions/universe-arcs.webp'
    },
    story: {
      label: { fr: 'Campagne OC', en: 'OC campaign' },
      desc: { fr: 'Suis la Cellule Zéro du premier Verrou au seuil du Sans-Auteur. Consulte ton chapitre et les transmissions du Nexus.', en: 'Follow Cell Zero from the first Lock to the Authorless threshold. Review your chapter and Nexus transmissions.' },
      count: storyMissionCount,
      color: '#39c5bb',
      image: '/images/missions/campaign-oc.webp'
    },
    ocDlc: {
      label: { fr: 'ACTES ANNEXES OC', en: 'OC STANDALONE ACTS' },
      desc: {
        fr: 'Trois récits originaux autonomes, activables séparément et sans prérequis de campagne principale.',
        en: 'Three original standalone stories, activated separately with no main campaign prerequisite.'
      },
      count: ocDlcMissionCount,
      color: '#7df9ff',
      image: getOpenAiBackdropSrc(OC_DLC_PACKS[0]?.universe, 'RPG') || '/images/missions/campaign-oc.webp'
    },
    originalWorlds: {
      label: { fr: 'UNIVERS OC', en: 'OC UNIVERSES' },
      desc: {
        fr: 'Vingt Trames originales autonomes, chacune avec trois opérations liées, ses héros, ses ennemis et son world boss.',
        en: 'Twenty autonomous original Threads, each with three linked operations, heroes, enemies, and a world boss.'
      },
      count: originalWorldMissionCount,
      color: '#ff8c42',
      image: '/images/oc-worlds/v2/neon_requiem/backdrop.png'
    },
    factionArcs: {
      label: { fr: 'Arcs narratifs de faction', en: 'Faction narrative arcs' },
      desc: { fr: 'Conflits entre factions du Nexus, avec progression, Traces et récompenses dédiées.', en: 'Cross-faction Nexus conflicts with dedicated progress, Traces, and rewards.' },
      count: factionArcCount,
      color: '#ffeb3b',
      image: '/images/missions/faction-arcs.webp'
    },
    universeArcs: {
      label: { fr: 'Arcs narratifs par univers', en: 'Universe narrative arcs' },
      desc: { fr: 'Explore des univers liés par un thème ou par les conséquences d’une rupture de Trame.', en: 'Explore worlds linked by a theme or by the consequences of a broken Thread.' },
      count: universeArcMissionCount,
      color: '#ffb15c',
      image: '/images/missions/universe-arcs.webp'
    },
    personalArcs: {
      label: { fr: 'Arcs narratifs personnels', en: 'Personal narrative arcs' },
      desc: { fr: 'Aide chaque héros recruté à résoudre son propre dilemme.', en: 'Help each recruited hero resolve a personal dilemma.' },
      count: personalArcMissionCount,
      color: '#9b59b6',
      image: '/images/missions/personal-arcs.webp'
    },
    trioArcs: {
      label: { fr: 'Arcs narratifs trio', en: 'Trio narrative arcs' },
      desc: { fr: 'Forme une cellule de trois personnages unis par une histoire commune.', en: 'Form a three-hero cell with a shared history.' },
      count: trioArcMissionCount,
      color: '#2ecc71',
      image: '/images/missions/trio-arcs.webp'
    },
    fusionMissions: {
      label: { fr: 'Failles fusionnées', en: 'Fused rifts' },
      desc: { fr: 'Affronte les ennemis de plusieurs univers dans une même brèche, avec leurs décors et leurs objets.', en: 'Face enemies from several worlds in one breach, with their own locations and items.' },
      count: fusionMissionCount,
      color: '#ff5f7e',
      image: '/images/missions/fusion-rifts.webp'
    },
    trials: {
      label: { fr: 'Épreuves sans combat', en: 'Non-combat trials' },
      desc: {
        fr: 'Objectifs de précision, observation, collecte, sauvetage, survie ou destruction de décor, sans faux ennemi ni barre de vie.',
        en: 'Precision, observation, collection, rescue, survival or prop-breaking objectives, without a fake enemy or health bar.'
      },
      count: trialMissionCount,
      color: '#39c5bb',
      image: '/images/missions/universe-arcs.webp'
    }
  };
  const selectedMode = browsingMode && GAME_DESTINATIONS.find(mode => mode.missionMode === missionModeFilter);
  const selectedMissionMeta = browsingMode ? {
    ...missionScreenMeta.universeMissions,
    image: selectedMode?.art || missionScreenMeta.universeMissions.image,
    label: selectedMode?.title || { fr: 'Missions par mode', en: 'Missions by mode' },
    desc: { fr: 'Retrouve le chapitre actif et les missions des mondes installés. Le combat libre permet de créer une rencontre avec tes alliés.', en: 'Explore your current chapter and missions in installed worlds. Create an encounter with your allies in Custom Battle.' }
  } : missionScreenMeta[missionScreen] || missionScreenMeta.story;
  const missionPool = visibleStages.filter(stage => !stage.finalGameBoss && missionCategoryFilter(stage) && (missionModeFilter === 'all' || stage.mode === missionModeFilter));
  // The tabs share a scrolling viewport. A link near the bottom of the route
  // list must land on the destination's heading, not the same scroll offset.
  const resetRouteViewport = () => {
    gameWorkspaceRef.current?.focus({ preventScroll: true });
    gameWorkspaceRef.current?.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };
  const getMissionRouteGuide = key => {
    const arcKey = { personalArcs: 'characterArc', universeArcs: 'universeArc', trioArcs: 'trioArc' }[key];
    const example = arcKey && visibleStages.find(stage => stage[arcKey]);
    return getRouteGuidance({
      lang,
      route: key,
      filtered: mediaFilter !== 'all' || (missionScreen !== 'index' && missionModeFilter !== 'all'),
      requirement: example && getArcUnlockRequirementText(example),
      onReset: () => {
        resetRouteViewport();
        setMissionModeFilter('all');
        setMediaFilter('all');
        setDirectoryQuery('');
        setDirectoryStatus('all');
        sound.playSfx('click');
      },
      onRoster: () => { resetRouteViewport(); openMissionRoster(); },
      onRegulation: () => { resetRouteViewport(); openNavigationTab({ id: 'admin' }); }
    });
  };
  const isFactionArcScreen = missionScreen === 'factionArcs';
  const activeNarrativeArcs = missionScreen === 'universeArcs'
    ? UNIVERSE_NARRATIVE_ARCS.filter(arc => missionPool.some(stage => stage.universeArc?.id === arc.id) && isNarrativeArcAvailable(arc))
    : missionScreen === 'personalArcs'
      ? CHARACTER_NARRATIVE_ARCS.filter(arc => missionPool.some(stage => stage.characterArc?.id === arc.id) && isNarrativeArcAvailable(arc))
      : missionScreen === 'trioArcs'
        ? TRIO_NARRATIVE_ARCS.filter(arc => missionPool.some(stage => stage.trioArc?.id === arc.id) && isNarrativeArcAvailable(arc))
        : [];
  const narrativeArcScreenType = missionScreen === 'universeArcs'
    ? 'universe'
    : missionScreen === 'personalArcs'
      ? 'personal'
      : missionScreen === 'trioArcs'
        ? 'trio'
        : null;
  const narrativeArcGroups = (() => {
    const groupMap = new Map();
    const addToGroup = (id, seed, arc) => {
      const existing = groupMap.get(id) || { ...seed, arcs: [] };
      existing.arcs.push(arc);
      groupMap.set(id, existing);
    };

    if (narrativeArcScreenType === 'universe') {
      activeNarrativeArcs.forEach(arc => {
        getArcUniverses(arc, BASE_HEROES_DB).forEach(universe => {
          const color = getUniverseHubColor(universe);
          const place = getUniverseHubPlace(universe, lang);
          addToGroup(`universe-${universe}`, {
            id: `universe-${universe}`,
            label: universe,
            kicker: lang === 'fr' ? 'VUE UNIVERS' : 'UNIVERSE VIEW',
            desc: `${place.name} - ${place.mood}`,
            primaryUniverse: universe,
            color,
            backdrop: getOpenAiBackdropSrc(universe, 'RPG')
          }, arc);
        });
      });
    }

    if (narrativeArcScreenType === 'personal') {
      activeNarrativeArcs.forEach(arc => {
        const hero = BASE_HEROES_DB.find(item => item.id === arc.heroId);
        const label = arc.personalObjective ? getLocalizedText(arc.title, lang, hero?.name)
          : hero?.name || getLocalizedText(arc.title, lang, arc.id);
        const universe = hero?.universe || getArcUniverses(arc, BASE_HEROES_DB)[0];
        addToGroup(`hero-${arc.heroId || arc.id}`, {
          id: `hero-${arc.heroId || arc.id}`,
          label,
          kicker: lang === 'fr' ? 'VUE PERSONNAGE' : 'CHARACTER VIEW',
          desc: hero
            ? `${hero.universe} - ${getLocalizedText(hero.role, lang, hero.category)}`
            : getLocalizedText(arc.intro, lang),
          primaryUniverse: universe,
          color: getUniverseHubColor(universe),
          backdrop: getOpenAiBackdropSrc(universe, 'RPG')
        }, arc);
      });
    }

    if (narrativeArcScreenType === 'trio') {
      activeNarrativeArcs.forEach(arc => {
        const heroes = (arc.heroIds || [])
          .map(heroId => BASE_HEROES_DB.find(item => item.id === heroId)?.name || heroId)
          .join(' / ');
        const universe = getArcUniverses(arc, BASE_HEROES_DB)[0];
        addToGroup(`trio-${arc.id}`, {
          id: `trio-${arc.id}`,
          label: heroes || getLocalizedText(arc.title, lang, arc.id),
          kicker: lang === 'fr' ? 'VUE TRIO' : 'TRIO VIEW',
          desc: getLocalizedText(arc.intro, lang),
          primaryUniverse: universe,
          color: getUniverseHubColor(universe),
          backdrop: getOpenAiBackdropSrc(universe, 'Tactics')
        }, arc);
      });
    }

    return Array.from(groupMap.values()).sort((a, b) => a.label.localeCompare(b.label));
  })();
  const selectedNarrativeArc = activeNarrativeArcs.find(arc => arc.id === selectedNarrativeArcId) || null;
  const selectedNarrativeGroup = narrativeArcGroups.find(group => group.id === selectedNarrativeGroupId) || null;
  const focusedNarrativeArcIds = selectedNarrativeGroup
    ? new Set(selectedNarrativeGroup.arcs.map(arc => arc.id))
    : null;
  const focusedNarrativeArcs = focusedNarrativeArcIds
    ? activeNarrativeArcs.filter(arc => focusedNarrativeArcIds.has(arc.id))
    : activeNarrativeArcs;
  const focusedMissionPool = focusedNarrativeArcIds
    ? missionPool.filter(stage => {
      const arcId = stage.universeArc?.id || stage.characterArc?.id || stage.trioArc?.id;
      return focusedNarrativeArcIds.has(arcId);
    })
    : missionPool;
  const openMode = id => {
    const destination = destinationNavigation(id);
    if (!destination || activeGameMode) return;
    setModePickerOpen(false);
    if (destination.missionModeFilter) {
      if (missionScreen !== destination.missionScreen) {
        missionEntryRequestRef.current = { view: destination.missionWorkspaceView, modeFilter: destination.missionModeFilter };
      }
      setMissionScreen(destination.missionScreen);
      setMissionWorkspaceView(destination.missionWorkspaceView);
      setMissionModeFilter(destination.missionModeFilter);
      setDirectoryQuery('');
      setDirectoryStatus('all');
      setMediaFilter('all');
      setBriefingStageId(null);
      setSelectedNarrativeArcId(null);
      setSelectedNarrativeGroupId(null);
      setShowMissionArchive(false);
    }
    openNavigationTab({ id: destination.activeTab });
  };

  useEffect(() => {
    const entryRequest = missionEntryRequestRef.current;
    if (previousMissionScreenRef.current === missionScreen && !entryRequest) return;
    previousMissionScreenRef.current = missionScreen;
    missionEntryRequestRef.current = null;
    setSelectedNarrativeArcId(entryRequest?.arcId || null);
    setSelectedNarrativeGroupId(entryRequest?.groupId || null);
    setNarrativeGroupView('chapters');
    setMissionWorkspaceView(entryRequest?.view || (
      missionScreen === 'story'
        ? 'campaign'
        : missionScreen === 'ocDlc'
          ? 'library'
          : ['universeMissions', 'modeMissions'].includes(missionScreen)
            ? 'missions'
          : 'map'
    ));
    setMissionModeFilter(entryRequest?.modeFilter || 'all');
    setDirectoryQuery('');
    setDirectoryStatus('all');
    setNarrativeGroupQuery('');
    setLibraryBriefingId(null);
    if (missionScreen === 'ocDlc' || missionScreen === 'originalWorlds') {
      setMediaFilter('all');
    }
    setBriefingStageId(entryRequest?.briefingStageId ?? null);
  }, [missionScreen]);
  useEffect(() => {
    if (selectedNarrativeGroupId && !narrativeArcGroups.some(group => group.id === selectedNarrativeGroupId)) {
      setSelectedNarrativeGroupId(null);
    }
  }, [narrativeArcGroups, selectedNarrativeGroupId]);
  const getNarrativeGroupIdForArc = (arc) => {
    if (narrativeArcScreenType === 'universe') {
      const universe = getArcUniverses(arc, BASE_HEROES_DB)
        .find(candidate => narrativeArcGroups.some(group => group.id === `universe-${candidate}`));
      return universe ? `universe-${universe}` : null;
    }
    if (narrativeArcScreenType === 'personal') return `hero-${arc.heroId || arc.id}`;
    if (narrativeArcScreenType === 'trio') return `trio-${arc.id}`;
    return null;
  };
  const openNarrativeArc = (arc) => {
    const groupId = getNarrativeGroupIdForArc(arc);
    if (groupId && narrativeArcGroups.some(group => group.id === groupId)) {
      setSelectedNarrativeGroupId(groupId);
    }
    setSelectedNarrativeArcId(arc.id);
    setBriefingStageId(null);
    setShowMissionArchive(false);
    sound.playSfx('coin');
  };
  const closeNarrativeArc = () => {
    setSelectedNarrativeArcId(null);
    sound.playSfx('click');
  };
  const completeNarrativeIntro = (arc) => {
    setCompletedArcIntros(prev => ({ ...prev, [arc.id]: true }));
    setActivityProgress(prev => ({
      ...prev,
      arcIntros: {
        ...(prev?.arcIntros || {}),
        [arc.id]: true
      }
    }));
    notifyNexus(lang === 'fr'
      ? `Intro d arc stabilisee: ${getLocalizedText(arc.title, lang, arc.id)}. Premiere mission debloquee.`
      : `Arc intro stabilized: ${getLocalizedText(arc.title, lang, arc.id)}. First mission unlocked.`,
      'success'
    );
    sound.playSfx('levelup');
  };
  const unlockedMissionPool = missionPool.filter(isStageUnlocked);
  const scanPool = unlockedMissionPool.length > 0 ? unlockedMissionPool : missionPool.slice(0, 1);
  const canonicalStoryPriorityStage = ['index', 'story'].includes(missionScreen)
    ? campaignResumeTarget.stage
    : null;
  const nextUnclearedStage = canonicalStoryPriorityStage && isStageUnlocked(canonicalStoryPriorityStage)
    ? canonicalStoryPriorityStage
    : scanPool.find(stage => !completedStages.includes(stage.id)) || scanPool[0];
  const recommendedMissionScreen = nextUnclearedStage?.nonCombatTrial
    ? 'trials'
    : nextUnclearedStage?.ocDlc
    ? 'ocDlc'
    : nextUnclearedStage?.campaignDependency === 'originalCampaign'
    ? 'originalWorlds'
    : nextUnclearedStage?.universeArc
      ? 'universeArcs'
      : nextUnclearedStage?.characterArc
      ? 'personalArcs'
      : nextUnclearedStage?.trioArc
        ? 'trioArcs'
        : nextUnclearedStage?.fusionMission
          ? 'fusionMissions'
          : !nextUnclearedStage || isOcStoryStage(nextUnclearedStage) ? 'story' : 'universeMissions';
  const openMissionDirective = () => {
    const arc = nextUnclearedStage?.universeArc || nextUnclearedStage?.characterArc || nextUnclearedStage?.trioArc;
    const entry = { view: 'map', briefingStageId: nextUnclearedStage?.id ?? null, arcId: arc?.id || null };
    if (missionScreen !== recommendedMissionScreen) missionEntryRequestRef.current = entry;
    setActiveTab('missions');
    setMissionScreen(recommendedMissionScreen);
    setMissionWorkspaceView(entry.view);
    setBriefingStageId(entry.briefingStageId);
    setSelectedNarrativeArcId(entry.arcId);
    setSelectedNarrativeGroupId(null);
    sound.playSfx('coin');
  };
  const seededMissionScore = (stage) => {
    const raw = Math.sin(stage.id * 9301 + missionSeed * 49297) * 10000;
    return raw - Math.floor(raw);
  };
  const randomMissionDeck = scanPool
    .filter(stage => stage.id !== nextUnclearedStage?.id)
    .sort((a, b) => seededMissionScore(a) - seededMissionScore(b))
    .slice(0, 4);
  const missionDeck = [nextUnclearedStage, ...randomMissionDeck].filter(Boolean).slice(0, 5);
  const arcaRouteCandidates = [
    nextUnclearedStage && {
      id: 'priority',
      stage: nextUnclearedStage,
      label: lang === 'fr' ? 'Priorite A.R.C.A.' : 'A.R.C.A. priority',
      reason: lang === 'fr'
        ? 'Prochaine faille non scellee la plus coherente pour avancer sans casser la progression.'
        : 'Next unsealed rift that advances progression cleanly.'
    },
    randomMissionDeck.find(stage => !completedStages.includes(stage.id)) && {
      id: 'field',
      stage: randomMissionDeck.find(stage => !completedStages.includes(stage.id)),
      label: lang === 'fr' ? 'Signal terrain' : 'Field signal',
      reason: lang === 'fr'
        ? 'Cible courte pour varier le mode et eviter la repetition de la campagne principale.'
        : 'Short target to vary the mode and avoid repeating the main campaign.'
    },
    unlockedMissionPool.length > 0 && {
      id: 'reward',
      stage: [...unlockedMissionPool].sort((a, b) => getStageRewardScore(b) - getStageRewardScore(a))[0],
      label: lang === 'fr' ? 'Cache rentable' : 'Best cache',
      reason: lang === 'fr'
        ? 'Meilleure estimation de recompense actuelle avec les modificateurs de faille.'
        : 'Best current reward estimate with active rift modifiers.'
    }
  ].filter(Boolean);
  const arcaRoute = arcaRouteCandidates.filter((route, index, list) => (
    route.stage && list.findIndex(candidate => candidate.stage?.id === route.stage.id) === index
  ));
  const riftJournal = (activityProgress.riftJournal || []).slice(0, 5);
  const clearedVisibleCount = missionPool.filter(stage => completedStages.includes(stage.id)).length;
  const clearedOcDlcMissionCount = OC_DLC_PACKS
    .flatMap(pack => pack.missions)
    .filter(mission => completedStageIdSet.has(String(mission.id)))
    .length;
  const isArcMissionScreen = Boolean(narrativeArcScreenType);
  const showModeFilters = ['story', 'ocDlc', 'universeMissions', 'modeMissions', 'fusionMissions', 'trials'].includes(missionScreen)
    && ['map', 'missions'].includes(missionWorkspaceView);
  const missionWorkspaceItems = missionScreen === 'story'
    ? [
      {
        id: 'campaign',
        label: { fr: 'CHAPITRES', en: 'CHAPTERS' },
        count: OC_CAMPAIGN_CHAPTERS.length,
        tooltip: { fr: 'Affiche la campagne OC et ses transmissions.', en: 'Show the OC campaign and its transmissions.' }
      },
      {
        id: 'map',
        label: { fr: 'CARTE DES FAILLES', en: 'RIFT MAP' },
        count: missionPool.length,
        tooltip: { fr: 'Localise les portails de la campagne active.', en: 'Locate portals in the active campaign.' }
      },
      {
        id: 'missions',
        label: { fr: 'MISSIONS', en: 'MISSIONS' },
        count: missionPool.length,
        tooltip: { fr: 'Affiche le repertoire complet de cette campagne.', en: 'Show this campaign full directory.' }
      },
      ...(riftJournal.length > 0 ? [{
        id: 'journal',
        label: { fr: 'JOURNAL', en: 'JOURNAL' },
        count: riftJournal.length,
        tooltip: { fr: 'Relit les derniers contacts de cette route.', en: 'Review recent contacts on this route.' }
      }] : [])
    ]
    : missionScreen === 'ocDlc'
      ? [
        {
          id: 'library',
          label: { fr: 'BIBLIOTHÈQUE OC', en: 'OC LIBRARY' },
          count: OC_DLC_PACKS.length,
          tooltip: { fr: 'Parcours et active les trois actes annexes autonomes.', en: 'Browse and activate the three standalone side acts.' }
        },
        {
          id: 'map',
          label: { fr: 'CARTE DES FAILLES', en: 'RIFT MAP' },
          count: missionPool.length,
          tooltip: { fr: 'Localise uniquement les missions des actes OC actifs.', en: 'Locate only missions from active OC acts.' }
        },
        {
          id: 'missions',
          label: { fr: 'MISSIONS', en: 'MISSIONS' },
          count: missionPool.length,
          tooltip: { fr: 'Affiche les missions des actes annexes actuellement actifs.', en: 'Show missions from currently active standalone acts.' }
        }
      ]
      : browsingMode || missionScreen === 'universeMissions'
        ? [
          { id: 'map', label: { fr: 'CARTE DES FAILLES', en: 'RIFT MAP' }, count: missionPool.length,
            tooltip: { fr: 'Localise les confrontations des univers.', en: 'Locate universe encounters.' } },
          { id: 'missions', label: { fr: 'MISSIONS', en: 'MISSIONS' }, count: missionPool.length,
            tooltip: { fr: 'Recherche une mission et consulte ses conditions de départ.', en: 'Find a mission and review its deployment conditions.' } }
        ]
      : missionScreen === 'trials'
        ? [
          {
            id: 'map',
            label: { fr: 'CARTE DES ÉPREUVES', en: 'TRIAL MAP' },
            count: missionPool.length,
            tooltip: { fr: 'Localise les épreuves disponibles.', en: 'Locate available trials.' }
          },
          {
            id: 'missions',
            label: { fr: 'ÉPREUVES', en: 'TRIALS' },
            count: missionPool.length,
            tooltip: { fr: 'Affiche le répertoire complet des épreuves.', en: 'Show the complete trial directory.' }
          },
          ...(riftJournal.length > 0 ? [{
            id: 'journal',
            label: { fr: 'JOURNAL', en: 'JOURNAL' },
            count: riftJournal.length,
            tooltip: { fr: 'Relit les dernières épreuves.', en: 'Review recent trials.' }
          }] : [])
        ]
      : [
      {
        id: 'map',
        label: { fr: 'CARTE DES FAILLES', en: 'RIFT MAP' },
        count: missionPool.length,
        tooltip: { fr: 'Localise les coordonnees fusionnees disponibles.', en: 'Locate available fused coordinates.' }
      },
      {
        id: 'missions',
        label: { fr: 'MISSIONS', en: 'MISSIONS' },
        count: missionPool.length,
        tooltip: { fr: 'Affiche le repertoire des failles fusionnees.', en: 'Show the fused rift directory.' }
      },
      {
        id: 'protocols',
        label: { fr: 'PROTOCOLES', en: 'PROTOCOLS' },
        count: FUSION_MISSIONS.length,
        tooltip: { fr: 'Consulte les signatures hybrides cataloguees.', en: 'Review catalogued hybrid signatures.' }
      },
      ...(riftJournal.length > 0 ? [{
        id: 'journal',
        label: { fr: 'JOURNAL', en: 'JOURNAL' },
        count: riftJournal.length,
        tooltip: { fr: 'Relit les derniers contacts de cette route.', en: 'Review recent contacts on this route.' }
      }] : [])
    ];
  const riftMapCopy = narrativeArcScreenType === 'universe'
    ? {
      kicker: lang === 'fr' ? 'CARTE DES FAILLES / ATLAS DES UNIVERS' : 'RIFT MAP / UNIVERSE ATLAS',
      title: lang === 'fr' ? 'Univers instables detectes' : 'Unstable universes detected',
      desc: lang === 'fr'
        ? 'Clique une faille ou une route pour ouvrir l arc narratif lie a cet univers. Les chapitres restent dans cette vue, sans seconde carte concurrente.'
        : 'Select a rift or route to open the narrative arc tied to that universe. Chapters stay in this view without a competing second map.'
    }
    : narrativeArcScreenType === 'personal'
      ? {
        kicker: lang === 'fr' ? 'CARTE DES FAILLES / ARCS PERSONNELS' : 'RIFT MAP / PERSONAL ARCS',
        title: lang === 'fr' ? 'Trajectoires de personnages' : 'Character trajectories',
        desc: lang === 'fr'
          ? 'A.R.C.A. regroupe les failles par heros pour eviter l archive brute. Choisis un personnage, puis ouvre ses chapitres personnels.'
          : 'A.R.C.A. groups rifts by hero to avoid a raw archive. Choose a character, then open personal chapters.'
      }
      : narrativeArcScreenType === 'trio'
        ? {
          kicker: lang === 'fr' ? 'CARTE DES FAILLES / ARCS TRIO' : 'RIFT MAP / TRIO ARCS',
          title: lang === 'fr' ? 'Synergies de trio' : 'Trio synergies',
          desc: lang === 'fr'
            ? 'Les routes marquent les cellules ou trois signatures doivent agir ensemble. Chaque arc ouvre ses chapitres de synergie.'
            : 'Routes mark cells where three signatures must act together. Each arc opens its synergy chapters.'
        }
        : browsingMode || missionScreen === 'universeMissions'
          ? {
            kicker: lang === 'fr' ? 'CARTE DES FAILLES / UNIVERS' : 'RIFT MAP / UNIVERSES',
            title: lang === 'fr' ? 'Confrontations des univers' : 'Universe encounters',
            desc: lang === 'fr' ? 'Ouvre une faille pour consulter son lieu, ses adversaires et les conditions de départ.' : 'Open a rift to review its location, opponents and deployment conditions.'
          }
        : missionScreen === 'ocDlc'
          ? {
            kicker: lang === 'fr' ? 'CARTE DES FAILLES / ACTES ANNEXES OC' : 'RIFT MAP / OC STANDALONE ACTS',
            title: lang === 'fr' ? 'Portails des actes actifs' : 'Active act portals',
            desc: lang === 'fr'
              ? 'La carte montre uniquement les actes annexes activés dans la bibliothèque. Chaque récit suit sa propre chaîne de trois missions et ne modifie pas la campagne principale.'
              : 'The map shows only standalone acts activated in the library. Each story follows its own three-mission chain and never alters the main campaign.'
          }
          : missionScreen === 'trials'
            ? {
              kicker: lang === 'fr' ? 'CARTE DES FAILLES / ÉPREUVES' : 'RIFT MAP / TRIALS',
              title: lang === 'fr' ? 'Objectifs sans adversaire' : 'Objectives without opponents',
              desc: lang === 'fr'
                ? 'Chaque faille remplace un faux ennemi par une règle jouable et vérifiable, sans PV ni attaque inventés.'
                : 'Each rift replaces a fake enemy with a playable, verifiable rule, without invented health or attack stats.'
            }
          : {
            kicker: lang === 'fr' ? 'CARTE DES FAILLES / CAMPAGNE' : 'RIFT MAP / CAMPAIGN',
            title: lang === 'fr' ? 'Portails actifs du multivers' : 'Active multiverse portals',
            desc: lang === 'fr'
              ? 'Clique une faille OC pour afficher son briefing. Les DLC restent dans leurs vues annexes et ne debloquent pas la campagne.'
              : 'Select an OC rift to show its briefing. DLC stay in side views and do not unlock the campaign.'
          };
  const assetToggleStyle = (hidden) => ({
    fontSize: '9px',
    padding: '4px 7px',
    borderColor: hidden ? '#2ecc71' : '#e74c3c',
    color: hidden ? '#2ecc71' : '#e74c3c',
    minWidth: '76px'
  });
  const spriteButtonStyle = (ready) => ({
    border: `1px solid ${ready ? '#39c5bb' : '#444'}`,
    color: ready ? '#39c5bb' : '#666',
    background: ready ? 'rgba(57,197,187,0.08)' : 'rgba(255,255,255,0.02)',
    borderRadius: '3px',
    padding: '2px 5px',
    fontSize: '10px',
    cursor: ready ? 'pointer' : 'default',
    lineHeight: 1
  });
  const openSpritePreview = (info, title, subtitle) => {
    if (!info?.ready) return;
    setSpritePreview({ ...info, title, subtitle });
    sound.playSfx('coin');
  };

  const matchesHeroCatalog = (hero, view, includeMedia = false) => (
    (!includeMedia || matchesMediaFilter(LORE_DB[hero.universe]?.mediaType))
    && (view.category === 'all' || hero.category === view.category)
    && (view.status === 'all' || (view.status === 'active' ? activeTeam.includes(hero.id) : !activeTeam.includes(hero.id)))
  );
  const heroCatalogSearch = hero => catalogSearchText(hero) + ' ' + getLocalizedText(categoryLabels[hero.category], lang);
  const rosterPage = paginateCatalog(visibleUnlockedHeroes, { ...catalogViews.roster, predicate: hero => matchesHeroCatalog(hero, catalogViews.roster, true), getSearchText: heroCatalogSearch });
  const reservePage = paginateCatalog(visibleUnlockedHeroes, { ...catalogViews.reserve, predicate: hero => matchesHeroCatalog(hero, catalogViews.reserve), getSearchText: heroCatalogSearch });
  const arsenalHeroesPage = paginateCatalog(visibleUnlockedHeroes, { ...catalogViews.arsenalHeroes, predicate: hero => matchesHeroCatalog(hero, catalogViews.arsenalHeroes), getSearchText: heroCatalogSearch });
  const inventoryCatalog = [
    ...visibleGearItems.map(item => ({ ...item, catalogKind: 'gear' })),
    ...visibleEventItems.map(item => ({ ...item, catalogKind: 'event' })),
    ...visibleNexusItems.map(item => ({ ...item, catalogKind: 'nexus' }))
  ];
  const isInventoryCatalogCompatible = item => item.catalogKind === 'gear'
    || (item.catalogKind === 'event' && item.id === EVENT_ITEMS_DB[selectedHero.universe]?.id);
  const isInventoryCatalogEquipped = item => Object.values(item.catalogKind === 'event' ? equippedEventItems : equippedGear).includes(item.id);
  const inventoryPage = paginateCatalog(inventoryCatalog, {
    ...catalogViews.inventory,
    predicate: item => catalogViews.inventory.status === 'all'
      || (catalogViews.inventory.status === 'compatible' && isInventoryCatalogCompatible(item))
      || (catalogViews.inventory.status === 'equipped' && isInventoryCatalogEquipped(item))
      || (catalogViews.inventory.status === 'available' && isInventoryCatalogCompatible(item) && !isInventoryCatalogEquipped(item))
  });
  const shopPage = paginateCatalog(visibleEventShopItems, {
    ...catalogViews.shop,
    predicate: item => (catalogViews.shop.category === 'all' || (item.isCombatEvent ? 'event' : 'gear') === catalogViews.shop.category)
      && (catalogViews.shop.status === 'all'
        || (catalogViews.shop.status === 'owned' && inventory.includes(item.id))
        || (catalogViews.shop.status === 'unowned' && !inventory.includes(item.id))
        || (catalogViews.shop.status === 'affordable' && !inventory.includes(item.id) && eventTokens >= item.tokenCost))
  });
  const catalogPages = { roster: rosterPage, reserve: reservePage, arsenalHeroes: arsenalHeroesPage, inventory: inventoryPage, shop: shopPage };
  const rosterPageIndex = rosterPage.page;
  const reservePageIndex = reservePage.page;
  const arsenalHeroPageIndex = arsenalHeroesPage.page;
  const inventoryPageIndex = inventoryPage.page;
  const shopPageIndex = shopPage.page;
  useEffect(() => {
    // Clamp only page cursors affected by a shrinking source. Detail selection
    // and other catalogs' queries/filters are deliberately untouched.
    const bounded = { roster: rosterPageIndex, reserve: reservePageIndex, arsenalHeroes: arsenalHeroPageIndex, inventory: inventoryPageIndex, shop: shopPageIndex };
    setCatalogViews(previous => {
      const changed = Object.keys(bounded).filter(key => previous[key].page !== bounded[key]);
      if (!changed.length) return previous;
      const next = { ...previous };
      changed.forEach(key => { next[key] = { ...previous[key], page: bounded[key] }; });
      return next;
    });
  }, [rosterPageIndex, reservePageIndex, arsenalHeroPageIndex, inventoryPageIndex, shopPageIndex]);
  const getCatalogControlsProps = (key, title, filters = []) => ({
    catalogId: key, title, lang, collapsibleFilters: true, page: catalogPages[key], query: catalogViews[key].query,
    onQueryChange: query => updateCatalog(key, { query }),
    onPageChange: page => updateCatalog(key, { page }),
    onPageSizeChange: pageSize => updateCatalog(key, { pageSize }), filters
  });
  const getHeroCatalogFilters = key => [
    {
      id: 'category', label: lang === 'fr' ? 'Rôle' : 'Role', value: catalogViews[key].category,
      onChange: category => updateCatalog(key, { category }),
      options: [{ value: 'all', label: lang === 'fr' ? 'Tous les rôles' : 'All roles' }, ...[...new Set(visibleUnlockedHeroes.map(hero => hero.category))].sort().map(category => ({ value: category, label: getLocalizedText(categoryLabels[category], lang, category) }))]
    },
    {
      id: 'status', label: lang === 'fr' ? 'Déploiement' : 'Deployment', value: catalogViews[key].status,
      onChange: status => updateCatalog(key, { status }),
      options: [{ value: 'all', label: lang === 'fr' ? 'Tous' : 'All' }, { value: 'active', label: lang === 'fr' ? 'Équipe active' : 'Active team' }, { value: 'reserve', label: lang === 'fr' ? 'En réserve' : 'In reserve' }]
    }
  ];

  return (
    <div
      className={`hub-screen ${activeGameMode ? 'is-dedicated-game' : ''}`}
      data-game-mode={activeGameMode || 'hub'}
      data-hub-tab={activeTab}
      style={{
      minHeight: '100vh',
      background: 'radial-gradient(circle, #0e0722 0%, #03010b 100%)',
      '--hud-theme-color': '#39c5bb',
      color: '#fff',
      padding: '20px 40px',
      fontFamily: '"Share Tech Mono", monospace',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      boxSizing: 'border-box',
      width: '100%'
    }}
    >
      <DedicatedGameSessionChrome
        lang={lang}
        mode={activeGameMode}
        paused={pauseMenuOpen}
        audioSettings={audioSettings}
        onChangeAudioSetting={onChangeAudioSetting}
        onToggleMute={onToggleMute}
        isOnline={isOnline}
        onOpenPause={() => setPauseMenuOpen(true)}
        onResume={() => setPauseMenuOpen(false)}
        onConfirmExit={confirmDedicatedGameExit}
      />
      <ImmersiveDrawer open={registryOpen} onClose={closeRegistry} lang={lang} title={lang === 'fr' ? 'Registre de progression A.R.C.A.' : 'A.R.C.A. progression register'} className="nexus-registry-drawer">
        <nav className="nexus-registry-tabs" aria-label={lang === 'fr' ? 'Dossiers de progression' : 'Progress records'}>
          {[['milestones', 'JALONS', 'MILESTONES'], ['strategy', 'RÉPUTATIONS', 'REPUTATIONS'], ['campaign', 'CAMPAGNE', 'CAMPAIGN'], ['cycles', 'CYCLES & COLLECTIONS', 'CYCLES & COLLECTIONS']].map(([id, fr, en]) => <button type="button" className="btn-retro" key={id} aria-pressed={registrySection === id} onClick={() => setRegistrySection(id)}>{lang === 'fr' ? fr : en}</button>)}
        </nav>
        {registrySection === 'milestones' && (<div style={{
              padding: '14px',
              marginBottom: '14px',
              background: 'rgba(57,197,187,0.05)',
              border: '1px solid rgba(57,197,187,0.22)',
              borderRadius: '5px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '10px' }}>
                <div>
                  <div style={{ fontSize: '11px', color: '#39c5bb', fontWeight: 'bold', textTransform: 'uppercase' }}>
                    {lang === 'fr' ? 'Campagne de Trame A.R.C.A.' : 'A.R.C.A. Thread Campaign'}
                  </div>
                  <div style={{ fontSize: '10px', color: '#9fb6bb', marginTop: '3px' }}>
                    {lang === 'fr'
                      ? 'Memoire durable: presence, stabilisations, cycle actif, artefacts et jalons d Ancre.'
                      : 'Durable memory: presence, stabilizations, active cycle, artifacts, and Anchor milestones.'}
                  </div>
                </div>
                <div style={{ fontSize: '10px', color: '#ffeb3b' }}>
                  {lang === 'fr'
                    ? `Prime de cycle: +${seasonRewardBonus}% ressources`
                    : `Cycle prime: +${seasonRewardBonus}% resources`}
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '8px', marginBottom: '10px' }}>
                {[
                  { label: lang === 'fr' ? 'Grade de cycle' : 'Cycle grade', value: seasonLevel, color: '#ffeb3b', sub: `${seasonXpIntoLevel}/250 resonance` },
                  { label: lang === 'fr' ? 'Signal continu' : 'Continuous signal', value: `${activityProgress.loginStreak || 0}j`, color: '#39c5bb', sub: activityProgress.lastSeenDay || todayKey },
                  { label: lang === 'fr' ? 'Cycle actif' : 'Active cycle', value: `${weeklyWins}/5`, color: '#2ecc71', sub: lang === 'fr' ? 'stabilisations' : 'stabilizations' },
                  { label: lang === 'fr' ? 'Artefacts semaine' : 'Weekly artifacts', value: `${weeklyItemActivations}/12`, color: '#ff8c00', sub: lang === 'fr' ? 'economie terrain' : 'field economy' },
                  { label: lang === 'fr' ? 'Trames stabilisees' : 'Threads stabilized', value: activityProgress.lifetimeWins || 0, color: '#d9b6ff', sub: `${activityProgress.lifetimeAttempts || 0} ${lang === 'fr' ? 'contacts' : 'contacts'}` }
                ].map(metric => (
                  <div key={metric.label} style={{ padding: '9px', border: `1px solid ${metric.color}44`, background: 'rgba(0,0,0,0.2)', borderRadius: '4px' }}>
                    <div style={{ color: metric.color, fontSize: '9px', textTransform: 'uppercase' }}>{metric.label}</div>
                    <div style={{ color: '#fff', fontSize: '16px', fontWeight: 'bold', marginTop: '3px' }}>{metric.value}</div>
                    <div style={{ color: '#8fa5aa', fontSize: '9px', marginTop: '2px' }}>{metric.sub}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '8px' }}>
                {longTermMilestones.map(milestone => {
                  const ready = milestone.progress >= milestone.target;
                  const claimed = claimedMilestones.includes(milestone.id);
                  const ratio = Math.min(1, milestone.progress / milestone.target);
                  return (
                    <div key={milestone.id} style={{
                      padding: '10px',
                      border: claimed ? '1px solid #2ecc71' : ready ? '1px solid #ffeb3b' : '1px solid rgba(255,255,255,0.1)',
                      background: claimed ? 'rgba(46,204,113,0.06)' : ready ? 'rgba(255,235,59,0.06)' : 'rgba(0,0,0,0.18)',
                      borderRadius: '4px'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', alignItems: 'center' }}>
                        <strong style={{ color: ready ? '#ffeb3b' : '#ddd', fontSize: '10px' }}>{milestone.title[lang]}</strong>
                        <span style={{ color: claimed ? '#2ecc71' : '#aaa', fontSize: '9px' }}>{claimed ? (lang === 'fr' ? 'SCELLE' : 'SEALED') : `${Math.min(milestone.progress, milestone.target)}/${milestone.target}`}</span>
                      </div>
                      <div style={{ height: '5px', background: '#111', border: '1px solid rgba(255,255,255,0.08)', margin: '7px 0', borderRadius: '3px', overflow: 'hidden' }}>
                        <div style={{ width: `${ratio * 100}%`, height: '100%', background: claimed ? '#2ecc71' : '#ffeb3b' }} />
                      </div>
                      <div style={{ color: '#aaa', fontSize: '9px', lineHeight: 1.35 }}>{milestone.lore[lang]}</div>
                      <div style={{ color: '#d9d9d9', fontSize: '9px', marginTop: '6px' }}>
                        +{milestone.reward.gold} Or | +{milestone.reward.shards} Fragments | +{milestone.reward.tokens} Jetons
                      </div>
                      <button
                        type="button"
                        onClick={() => claimLongTermMilestone(milestone)}
                        disabled={!ready || claimed}
                        className="btn-retro"
                        title={lang === 'fr' ? 'Recupere la recompense de ce jalon si l objectif est atteint.' : 'Claim this milestone reward if the objective is complete.'}
                        style={{
                          marginTop: '7px',
                          padding: '5px 8px',
                          fontSize: '9px',
                          borderColor: claimed ? '#2ecc71' : ready ? '#ffeb3b' : '#444',
                          color: claimed ? '#2ecc71' : ready ? '#ffeb3b' : '#666'
                        }}
                      >
                        {claimed ? (lang === 'fr' ? 'ARCHIVE' : 'ARCHIVED') : ready ? (lang === 'fr' ? 'SCELLER' : 'SEAL') : (lang === 'fr' ? 'INSTABLE' : 'UNSTABLE')}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>)}
        {registrySection === 'strategy' && (<div style={{
              padding: '14px',
              marginBottom: '14px',
              background: 'rgba(0,0,0,0.28)',
              border: '1px solid rgba(255,235,59,0.18)',
              borderRadius: '5px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '10px' }}>
                <div>
                  <div style={{ fontSize: '11px', color: '#ffeb3b', fontWeight: 'bold', textTransform: 'uppercase' }}>
                    {lang === 'fr' ? 'Lecture strategique Nexus' : 'Nexus Strategic Reading'}
                  </div>
                  <div style={{ fontSize: '10px', color: '#9fb6bb', marginTop: '3px' }}>
                    {lang === 'fr' ? 'Directives d Ancre, reputations, signaux actifs et failles fusionnees.' : 'Anchor directives, reputations, active signals, and fused rifts.'}
                  </div>
                </div>
                <div style={{ fontSize: '10px', color: '#39c5bb' }}>
                  {lang === 'fr'
                    ? `${completedStages.length} breches stabilisees / statut ${metaRank} / ${collectionBonusCount} traces Nexus`
                    : `${completedStages.length} breaches stabilized / ${metaRank} status / ${collectionBonusCount} Nexus traces`}
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px' }}>
                <div style={{ padding: '10px', border: '1px solid rgba(57,197,187,0.18)', background: 'rgba(57,197,187,0.05)', borderRadius: '4px' }}>
                  <strong style={{ color: '#39c5bb', fontSize: '10px', textTransform: 'uppercase' }}>
                    {lang === 'fr' ? 'Prochaines decisions' : 'Next decisions'}
                  </strong>
                  <div style={{ display: 'grid', gap: '5px', marginTop: '7px' }}>
                    {META_NEXUS_RECOMMENDATIONS.map(entry => (
                      <span key={entry.id} style={{ color: '#dceff0', fontSize: '10px', lineHeight: 1.35 }}>{entry.text[lang]}</span>
                    ))}
                  </div>
                </div>
                <div style={{ padding: '10px', border: '1px solid rgba(155,89,182,0.22)', background: 'rgba(155,89,182,0.05)', borderRadius: '4px' }}>
                  <strong style={{ color: '#d9b6ff', fontSize: '10px', textTransform: 'uppercase' }}>
                    {lang === 'fr' ? 'Reputations actives' : 'Active reputations'}
                  </strong>
                  <div style={{ display: 'grid', gap: '5px', marginTop: '7px' }}>
                    {REPUTATION_TRACKS.slice(0, 5).map(track => {
                      const reputationEntry = activityProgress.reputationProgress?.[track.id] || { xp: 0 };
                      const rank = getReputationRank(track.id, activityProgress.reputationProgress);
                      const nextThreshold = track.thresholds[rank + 1];
                      return (
                        <span key={track.id} style={{ color: '#ddd', fontSize: '9px', lineHeight: 1.3 }}>
                          <b>{track.label[lang]} / {lang === 'fr' ? 'RANG' : 'RANK'} {rank}</b>
                          {` - ${reputationEntry.xp || 0}/${nextThreshold || 'MAX'} XP: ${track.gameplay[lang]}`}
                        </span>
                      );
                    })}
                  </div>
                </div>
                <div style={{ padding: '10px', border: '1px solid rgba(255,140,0,0.22)', background: 'rgba(255,140,0,0.05)', borderRadius: '4px' }}>
                  <strong style={{ color: '#ffb15c', fontSize: '10px', textTransform: 'uppercase' }}>
                    {lang === 'fr' ? 'Missions fusionnees' : 'Fused missions'}
                  </strong>
                  <div style={{ display: 'grid', gap: '6px', marginTop: '7px' }}>
                    {FUSION_MISSIONS.map(mission => (
                      <span key={mission.id} style={{ color: '#ddd', fontSize: '9px', lineHeight: 1.3 }}>
                        <b>{mission.title[lang]}</b>: {mission.decor[lang]} {lang === 'fr' ? 'Item' : 'Item'}: {mission.item[lang]}.
                      </span>
                    ))}
                  </div>
                </div>
                <div style={{ padding: '10px', border: '1px solid rgba(46,204,113,0.22)', background: 'rgba(46,204,113,0.05)', borderRadius: '4px' }}>
                  <strong style={{ color: '#8dffb1', fontSize: '10px', textTransform: 'uppercase' }}>
                    {lang === 'fr' ? 'Evenements saisonniers' : 'Seasonal events'}
                  </strong>
                  <div style={{ display: 'grid', gap: '5px', marginTop: '7px' }}>
                    {SPECIAL_EVENTS.map(event => (
                      <span key={event.id} style={{ color: '#ddd', fontSize: '9px', lineHeight: 1.3 }}>
                        <b>{event.title[lang]}</b>: {event.reward[lang]}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>)}
        {registrySection === 'campaign' && (<div style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: '12px',
              marginBottom: '14px'
            }}>
              <div style={{
                padding: '14px',
                background: 'rgba(57,197,187,0.06)',
                border: '1px solid rgba(57,197,187,0.22)',
                borderRadius: '5px'
              }}>
                <div style={{ fontSize: '10px', color: '#39c5bb', textTransform: 'uppercase', marginBottom: '5px' }}>
                  {lang === 'fr' ? 'Chapitre actif' : 'Active chapter'}
                </div>
                <div style={{ fontSize: '15px', fontWeight: 'bold', color: '#fff', marginBottom: '6px' }}>
                  {currentChapter.name[lang]}
                </div>
                <div style={{ fontSize: '11px', color: '#c8d6d6', lineHeight: 1.45, marginBottom: '8px' }}>
                  {currentChapter.desc[lang]}
                </div>
                <div style={{ fontSize: '10px', color: '#ffeb3b' }}>
                  {currentChapter.focus[lang]}
                </div>
                {nextChapter && (
                  <div style={{ marginTop: '8px', fontSize: '10px', color: '#8fa5aa' }}>
                    {lang === 'fr'
                      ? `Termine les operations du chapitre actif pour ouvrir ${getLocalizedText(nextChapter.name, lang)}.`
                      : `Complete the active chapter operations to open ${getLocalizedText(nextChapter.name, lang)}.`}
                  </div>
                )}
                <div className="story-chapter-rail">
                  {STORY_CHAPTERS.map((chapter, index) => {
                    const active = chapter.id === currentChapter.id;
                    const open = isStoryChapterUnlocked(chapter);
                    const chapterStageCount = getChapterStageCount(chapter);
                    const firstChapterStage = getFirstStoryStageForChapter(chapter);
                    return (
                      <div
                        key={chapter.id}
                        className={`story-chapter-node ${active ? 'active' : ''} ${open ? 'open' : 'locked'}`}
                      >
                        <span>{index + 1}</span>
                        <strong>{chapter.name[lang]}</strong>
                        <em>
                          {open
                            ? (active
                              ? (lang === 'fr' ? 'Chapitre projete dans les portails' : 'Chapter projected in portals')
                              : (lang === 'fr' ? 'Archive scellee' : 'Sealed archive'))
                            : (firstChapterStage
                              ? getLockedReason(firstChapterStage)
                              : (lang === 'fr' ? 'Aucune operation canonique associee.' : 'No canonical operation assigned.'))}
                        </em>
                        <b>{chapterStageCount} {lang === 'fr' ? 'failles' : 'rifts'}</b>
                      </div>
                    );
                  })}
                </div>
                <div className="story-chapter-rule">
                  {lang === 'fr'
                    ? 'Regle A.R.C.A.: les portails de campagne ne projettent que le chapitre actif. Les chapitres futurs restent hors champ pour eviter les spoilers de Trame et les sauts de progression.'
                    : 'A.R.C.A. rule: campaign portals only project the active chapter. Future chapters stay out of range to avoid Thread spoilers and progression skips.'}
                </div>
              </div>

              <div style={{
                padding: '14px',
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '5px'
              }}>
                <div style={{ fontSize: '10px', color: '#ffeb3b', textTransform: 'uppercase', marginBottom: '8px' }}>
                  {lang === 'fr' ? 'Arcs narratifs de faction' : 'Faction narrative arcs'}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '8px' }}>
                  {arcProgress.map(arc => {
                    const ratio = arc.total ? arc.completed / arc.total : 0;
                    const phase = ratio === 1
                      ? (lang === 'fr' ? 'Arc stabilise' : 'Arc stabilized')
                      : ratio >= 0.66
                        ? (lang === 'fr' ? 'Finale approche' : 'Finale incoming')
                        : ratio >= 0.33
                          ? (lang === 'fr' ? 'Conflit ouvert' : 'Open conflict')
                          : (lang === 'fr' ? 'Signal faible' : 'Weak signal');
                    return (
                      <div key={arc.id} style={{
                        padding: '9px',
                        border: `1px solid ${ratio === 1 ? arc.color : 'rgba(255,255,255,0.08)'}`,
                        background: ratio === 1 ? `${arc.color}18` : 'rgba(0,0,0,0.16)',
                        borderRadius: '4px'
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', marginBottom: '4px' }}>
                          <strong style={{ fontSize: '11px', color: arc.color }}>{arc.title[lang]}</strong>
                          <span style={{ fontSize: '10px', color: '#ddd' }}>{arc.completed}/{arc.total}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', marginBottom: '6px', alignItems: 'center' }}>
                          <span style={{ fontSize: '9px', color: '#cfd8dc' }}>{arc.faction?.[lang]}</span>
                          <span style={{ fontSize: '8px', color: arc.color, border: `1px solid ${arc.color}66`, padding: '1px 5px', borderRadius: '3px', textTransform: 'uppercase' }}>{phase}</span>
                        </div>
                        <div style={{ height: '4px', background: '#111', borderRadius: '4px', overflow: 'hidden', marginBottom: '6px' }}>
                          <div style={{ width: `${Math.round(ratio * 100)}%`, height: '100%', background: arc.color }} />
                        </div>
                        <div style={{ fontSize: '10px', color: '#aaa', lineHeight: 1.35 }}>{arc.premise[lang]}</div>
                        {arc.intro && (
                          <div style={{ fontSize: '9px', color: '#ffeb3b', lineHeight: 1.35, marginTop: '6px' }}>
                            {lang === 'fr' ? 'Intro: ' : 'Intro: '}{arc.intro[lang]}
                          </div>
                        )}
                        <div style={{ fontSize: '10px', color: '#d0d0d0', lineHeight: 1.35, marginTop: '7px' }}>{arc.stakes?.[lang]}</div>
                        <div style={{ fontSize: '9px', color: '#9adbd6', lineHeight: 1.35, marginTop: '6px' }}>{arc.gameplay?.[lang]}</div>
                        {arc.missions && (
                          <div style={{ display: 'grid', gap: '3px', marginTop: '7px' }}>
                            {arc.missions.slice(0, 3).map((mission, idx) => (
                              <span key={`${arc.id}-mission-${idx}`} style={{ fontSize: '9px', color: '#cfcfcf', lineHeight: 1.25 }}>
                                {idx + 1}. {mission[lang]}
                              </span>
                            ))}
                          </div>
                        )}
                        <div style={{ fontSize: '9px', color: '#888', marginTop: '5px' }}>{arc.reward[lang]} - {arc.finale?.[lang]}</div>
                        {arc.rewards && (
                          <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginTop: '6px' }}>
                            {arc.rewards.map(reward => (
                              <span key={reward.name[lang]} style={{ fontSize: '8px', color: '#fff', border: `1px solid ${arc.color}66`, padding: '1px 5px', borderRadius: '3px' }}>
                                {reward.name[lang]}
                              </span>
                            ))}
                          </div>
                        )}
                        {arc.claimReward && (
                          <button
                            onClick={() => claimArcReward(arc)}
                            disabled={!arc.complete || arc.claimed}
                            className="btn-retro"
                            title={lang === 'fr' ? 'Recupere la recompense finale de cet arc si toutes ses missions sont terminees.' : 'Claim this arc final reward if all its missions are complete.'}
                            style={{
                              marginTop: '7px',
                              padding: '4px 7px',
                              fontSize: '9px',
                              borderColor: arc.claimed ? '#2ecc71' : arc.complete ? arc.color : '#444',
                              color: arc.claimed ? '#2ecc71' : arc.complete ? arc.color : '#666'
                            }}
                          >
                            {arc.claimed
                              ? (lang === 'fr' ? 'ARC SCELLE' : 'ARC SEALED')
                              : arc.complete
                                ? (lang === 'fr' ? 'SCELLER ARC' : 'SEAL ARC')
                                : (lang === 'fr' ? 'ARC INSTABLE' : 'ARC UNSTABLE')}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>)}
        {registrySection === 'cycles' && (<>
            <div style={{
              padding: '12px',
              marginBottom: '14px',
              background: 'rgba(155,89,182,0.07)',
              border: '1px solid rgba(155,89,182,0.28)',
              borderRadius: '5px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap' }}>
                <strong style={{ color: '#d7b5ff', fontSize: '11px', textTransform: 'uppercase' }}>
                  {lang === 'fr' ? 'Cycles hebdomadaires' : 'Weekly cycles'}
                </strong>
                <span style={{ color: '#aaa', fontSize: '10px' }}>{currentWeekKey} · UTC / ISO</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '8px' }}>
                {weeklyOperations.map(operation => {
                  const claimed = claimedWeekly.includes(operation.id);
                  const ratio = Math.min(1, (operation.progress || 0) / operation.target);
                  return (
                    <div key={operation.id} style={{ padding: '9px', border: operation.done ? '1px solid rgba(46,204,113,0.45)' : '1px solid rgba(255,255,255,0.08)', background: operation.done ? 'rgba(46,204,113,0.06)' : 'rgba(0,0,0,0.16)', borderRadius: '4px' }}>
                      <div style={{ fontSize: '10px', color: operation.done ? '#8dffb1' : '#ddd', fontWeight: 'bold', marginBottom: '5px' }}>{operation.title[lang]}</div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', color: '#8fa5aa', fontSize: '9px', marginBottom: '5px' }}>
                        <span>{lang === 'fr' ? 'Ancrage' : 'Anchoring'}</span>
                        <span>{Math.min(operation.progress || 0, operation.target)}/{operation.target}</span>
                      </div>
                      <div style={{ height: '5px', background: '#111', border: '1px solid rgba(255,255,255,0.08)', marginBottom: '7px', borderRadius: '3px', overflow: 'hidden' }}>
                        <div style={{ width: `${ratio * 100}%`, height: '100%', background: operation.done ? '#2ecc71' : '#9b59b6' }} />
                      </div>
                      <div style={{ fontSize: '9px', color: '#aaa', marginBottom: '7px' }}>
                        +{operation.reward.gold} Or | +{operation.reward.shards} Fragments | +{operation.reward.tokens} Jetons
                      </div>
                      <button
                        type="button"
                        onClick={() => claimWeeklyOperation(operation)}
                        disabled={!operation.done || claimed}
                        className="btn-retro"
                        title={lang === 'fr' ? 'Recupere la recompense hebdomadaire si l objectif est termine.' : 'Claim the weekly reward if the objective is complete.'}
                        style={{ fontSize: '9px', padding: '5px 8px', borderColor: claimed ? '#2ecc71' : operation.done ? '#ffeb3b' : '#444', color: claimed ? '#2ecc71' : operation.done ? '#ffeb3b' : '#666' }}
                      >
                        {claimed
                          ? (lang === 'fr' ? 'SCELLE' : 'SEALED')
                          : operation.done
                            ? (lang === 'fr' ? 'SCELLER' : 'SEAL')
                            : (lang === 'fr' ? 'INSTABLE' : 'UNSTABLE')}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={{
              padding: '14px',
              marginBottom: '14px',
              background: 'rgba(0,0,0,0.22)',
              border: '1px solid rgba(255,235,59,0.16)',
              borderRadius: '5px'
            }}>
              <div style={{ fontSize: '10px', color: '#ffeb3b', textTransform: 'uppercase', marginBottom: '8px' }}>
                {lang === 'fr' ? 'Collections de franchise' : 'Franchise collections'}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '8px' }}>
                {visibleCollectionProgress.length === 0 && (
                  <div style={{ padding: '10px', border: '1px solid rgba(57,197,187,0.18)', background: 'rgba(57,197,187,0.05)', borderRadius: '4px', color: '#9fc', fontSize: '11px', lineHeight: 1.35 }}>
                    {lang === 'fr'
                      ? 'Aucune collection de Trame externe ouverte. Le Socle Nexus conserve seulement les archives OC tant que la Regulation maintient les autres mondes en reserve.'
                      : 'No external Thread collection is open. The Nexus Core keeps only OC archives while Regulation holds other worlds in reserve.'}
                  </div>
                )}
                {visibleCollectionProgress.map(collection => {
                  const ratio = collection.total ? collection.completed / collection.total : 0;
                  const partialText = collection.hiddenCount > 0
                    ? (lang === 'fr' ? `${collection.hiddenCount} Trame(s) en reserve` : `${collection.hiddenCount} reserve Thread(s)`)
                    : mediaFilter !== 'all'
                      ? (lang === 'fr' ? `${collection.fullCompleted}/${collection.fullTotal} actifs hors filtre` : `${collection.fullCompleted}/${collection.fullTotal} active outside filter`)
                      : '';
                  return (
                    <div key={collection.id} style={{
                      padding: '10px',
                      border: collection.complete ? '1px solid #2ecc71' : '1px solid rgba(255,255,255,0.08)',
                      background: collection.complete ? 'rgba(46,204,113,0.07)' : 'rgba(255,255,255,0.02)',
                      borderRadius: '4px'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', alignItems: 'center' }}>
                        <strong style={{ fontSize: '11px', color: collection.complete ? '#2ecc71' : '#ddd' }}>{collection.title[lang]}</strong>
                        <span style={{ fontSize: '10px', color: '#ffeb3b' }}>{collection.completed}/{collection.total}</span>
                      </div>
                      {partialText && (
                        <div style={{ fontSize: '9px', color: '#ff8c00', marginTop: '4px' }}>
                          {partialText}
                        </div>
                      )}
                      <div style={{ height: '4px', background: '#111', borderRadius: '4px', overflow: 'hidden', margin: '7px 0' }}>
                        <div style={{ width: `${Math.round(ratio * 100)}%`, height: '100%', background: collection.complete ? '#2ecc71' : '#ffeb3b' }} />
                      </div>
                      <div style={{ fontSize: '10px', color: '#aaa', lineHeight: 1.35 }}>{collection.bonus[lang]}</div>
                      <div style={{ fontSize: '10px', color: '#d9d9d9', marginTop: '6px' }}>
                        +{collection.reward.gold} Or | +{collection.reward.shards} Fragments | +{collection.reward.tokens} Jetons
                      </div>
                      <div style={{ fontSize: '9px', color: '#2ecc71', marginTop: '4px' }}>
                        {lang === 'fr' ? 'Passif permanent: +2% toutes stats.' : 'Permanent passive: +2% all stats.'}
                      </div>
                      <button
                        onClick={() => claimCollectionReward(collection)}
                        disabled={!collection.complete || collection.claimed}
                        className="btn-retro"
                        title={collection.complete
                          ? (lang === 'fr' ? 'Recupere la cache de collection si tous les elements requis sont obtenus.' : 'Claim the collection cache if every required element is obtained.')
                          : (lang === 'fr' ? 'Cache verrouillee: tous les univers de cette collection doivent etre actifs et stabilises.' : 'Cache locked: every universe in this collection must be active and stabilized.')}
                        style={{
                          marginTop: '8px',
                          padding: '5px 9px',
                          fontSize: '10px',
                          borderColor: collection.claimed ? '#2ecc71' : collection.complete ? '#ffeb3b' : '#444',
                          color: collection.claimed ? '#2ecc71' : collection.complete ? '#ffeb3b' : '#666'
                        }}
                      >
                        {collection.claimed
                          ? (lang === 'fr' ? 'SCELLE' : 'SEALED')
                          : collection.complete
                            ? (lang === 'fr' ? 'OUVRIR CACHE' : 'OPEN CACHE')
                            : (lang === 'fr' ? 'INSTABLE' : 'UNSTABLE')}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '8px', marginBottom: '14px' }}>
              {activeFactionSynergies.map(rule => (
                <div key={rule.id} style={{
                  padding: '8px 10px',
                  border: rule.active ? '1px solid #2ecc71' : '1px solid rgba(255,255,255,0.08)',
                  background: rule.active ? 'rgba(46,204,113,0.08)' : 'rgba(255,255,255,0.02)',
                  borderRadius: '4px',
                  fontSize: '10px',
                  color: rule.active ? '#d9ffe5' : '#888'
                }}>
                  <strong>{rule.label}</strong> {rule.count}/{rule.minMembers} - {rule.bonusLabel}
                </div>
              ))}
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
              gap: '8px',
              marginBottom: '14px',
              padding: '10px',
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '5px'
            }}>
              <div style={{ fontSize: '10px', color: '#aaa' }}>
                <strong style={{ color: '#39c5bb' }}>{lang === 'fr' ? 'Statut d Ancre' : 'Anchor status'}:</strong> {metaRank}
              </div>
              <div style={{ fontSize: '10px', color: '#aaa' }}>
                <strong style={{ color: '#ffeb3b' }}>{lang === 'fr' ? 'Trames scellees' : 'Sealed Threads'}:</strong> {completedStages.length}/{STAGES.length}
              </div>
              <div style={{ fontSize: '10px', color: '#aaa' }}>
                <strong style={{ color: '#9b59b6' }}>{lang === 'fr' ? 'Niveaux équipe' : 'Roster levels'}:</strong> {totalHeroLevels}
              </div>
              <div style={{ fontSize: '10px', color: '#ccc' }}>
                {nextProgressGoal}
              </div>
            </div>
            </>)}
      </ImmersiveDrawer>
      <header className="hub-header" style={{
        width: '100%',
        maxWidth: hubContentMax,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingBottom: '20px',
        borderBottom: '2px solid color-mix(in srgb, var(--hud-theme-color) 42%, transparent)',
        marginBottom: '20px'
      }}>
        <div className="hub-header-copy">
          <h1 className="cyber-title" style={{ fontSize: '24px', margin: 0, letterSpacing: '2px', textShadow: '0 0 10px var(--hud-theme-color)' }}>
            {getTranslation(lang, 'hubTitle')}
          </h1>
          <span style={{ fontSize: '11px', color: '#ff4500' }}>{getTranslation(lang, 'sysStatus')}</span>
        </div>

        <div className="hub-resource-strip" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
          <div className="hub-resource hub-resource-gold" style={{ padding: '6px 12px', background: 'rgba(241, 196, 15, 0.1)', border: '1px solid #f1c40f', borderRadius: '4px', fontSize: '12px' }}>
            <span>{getTranslation(lang, 'gold')}</span> <span style={{ color: '#f1c40f', fontWeight: 'bold' }}>{gold}</span>
          </div>
          <div className="hub-resource hub-resource-shards" style={{ padding: '6px 12px', background: 'rgba(155, 89, 182, 0.1)', border: '1px solid #9b59b6', borderRadius: '4px', fontSize: '12px' }}>
            <span className="hub-resource-label">{getTranslation(lang, 'shards')}</span>
            <span aria-hidden="true" className="hub-resource-short">{lang === 'fr' ? 'FRAG.' : 'SHARDS'}</span> <span style={{ color: '#d7b8ff', fontWeight: 'bold' }}>{breachShards}</span>
          </div>
          <div className="hub-resource hub-resource-tokens" style={{ padding: '6px 12px', background: 'rgba(231, 76, 60, 0.1)', border: '1px solid #e74c3c', borderRadius: '4px', fontSize: '12px' }}>
            <span className="hub-resource-label">{getTranslation(lang, 'tokens')}</span>
            <span aria-hidden="true" className="hub-resource-short">{lang === 'fr' ? 'JETONS' : 'TOKENS'}</span> <span style={{ color: '#ff8a7e', fontWeight: 'bold' }}>{eventTokens}</span>
          </div>
        </div>
      </header>

      <details className="hub-progress-console"><summary>{lang === 'fr' ? 'Directive et cycle' : 'Directive and cycle'}</summary>
      <section className="hub-command-strip" aria-label={lang === 'fr' ? 'Resume de progression et prochaine mission' : 'Progress summary and next mission'}>
        <div className="hub-next-directive">
          <span>{lang === 'fr' ? 'DIRECTIVE ACTIVE' : 'ACTIVE DIRECTIVE'}</span>
          <h2>{nextUnclearedStage?.displayName?.[lang] || nextUnclearedStage?.name || (lang === 'fr' ? 'Scanner une nouvelle Breche' : 'Scan a new Breach')}</h2>
          <p>
            {nextUnclearedStage
              ? `${nextUnclearedStage.universe} / ${nextUnclearedStage.mode} / ${getNonCombatStageDetails(nextUnclearedStage, lang)
                ? `${lang === 'fr' ? 'Epreuve' : 'Trial'}: ${getNonCombatStageDetails(nextUnclearedStage, lang).title}`
                : nextUnclearedStage.bossName}`
              : (lang === 'fr' ? 'A.R.C.A. attend une coordonnee stable.' : 'A.R.C.A. is waiting for stable coordinates.')}
          </p>
          <button
            type="button"
            className="btn-retro"
            onClick={event => {
              openMissionDirective();
              event.currentTarget.closest('details')?.removeAttribute('open');
            }}
            title={lang === 'fr' ? 'Ouvre l ecran de mission correspondant et selectionne la prochaine faille disponible.' : 'Open the matching mission screen and select the next available rift.'}
          >
            {lang === 'fr' ? 'VOIR LA DIRECTIVE' : 'VIEW DIRECTIVE'}
          </button>
        </div>
        <button type="button" className="btn-retro" onClick={() => setRegistryOpen(true)} aria-haspopup="dialog">{lang === 'fr' ? 'REGISTRE · JALONS · RÉCOMPENSES' : 'REGISTER · MILESTONES · REWARDS'}</button>
        <div className="hub-cycle-metrics">
          <div><span>{lang === 'fr' ? 'GRADE DE CYCLE' : 'CYCLE GRADE'}</span><strong>{seasonLevel}</strong><small>{seasonXpIntoLevel}/250</small></div>
          <div><span>{lang === 'fr' ? 'SIGNAL CONTINU' : 'CONTINUOUS SIGNAL'}</span><strong>{activityProgress.loginStreak || 0}j</strong><small>{lang === 'fr' ? 'presence' : 'presence'}</small></div>
          <div><span>{lang === 'fr' ? 'CYCLE ACTIF' : 'ACTIVE CYCLE'}</span><strong>{weeklyWins}/5</strong><small>{lang === 'fr' ? 'stabilisations' : 'stabilizations'}</small></div>
          <div><span>{lang === 'fr' ? 'TRAMES STABLES' : 'STABLE THREADS'}</span><strong>{completedStages.length}</strong><small>{activeTeam.length} {lang === 'fr' ? 'signatures actives' : 'active signatures'}</small></div>
        </div>
      </section>
      </details>

      {nexusMessage && (
        <div className="hub-nexus-message" style={{
          width: '100%',
          maxWidth: hubContentMax,
          marginBottom: '14px',
          padding: '10px 12px',
          border: `1px solid ${nexusMessage.tone === 'success' ? '#2ecc71' : nexusMessage.tone === 'warn' ? '#f1c40f' : '#39c5bb'}`,
          background: nexusMessage.tone === 'success' ? 'rgba(46,204,113,0.08)' : nexusMessage.tone === 'warn' ? 'rgba(241,196,15,0.08)' : 'rgba(57,197,187,0.08)',
          color: nexusMessage.tone === 'success' ? '#d8ffe4' : nexusMessage.tone === 'warn' ? '#fff3b0' : '#c8f7f4',
          borderRadius: '4px',
          fontSize: '12px',
          lineHeight: 1.4
        }}>
          <strong>{lang === 'fr' ? 'Journal Nexus' : 'Nexus Log'}:</strong> {nexusMessage.message}
        </div>
      )}

      <nav className="hub-navigation" aria-label={lang === 'fr' ? 'Navigation du Nexus' : 'Nexus navigation'}>
        {modePickerOpen && !activeGameMode && <ModeSelector lang={lang} onClose={() => setModePickerOpen(false)} onSelect={openMode} />}
        <div className="hub-navigation-primary">
          {!activeGameMode && <button className="hub-modes-launcher" type="button" aria-haspopup="dialog" onClick={() => setModePickerOpen(true)}>
            <span aria-hidden="true">◇</span> {lang === 'fr' ? 'MODES DE JEU' : 'GAME MODES'}
          </button>}
          <select className="hub-nav-compact" aria-label={lang === 'fr' ? 'Sections du Nexus' : 'Nexus sections'}
            value={activeTab} onChange={event => {
              const key = event.target.value;
              const target = HUB_NAV_GROUPS.flatMap(group => group.portal ? [group] : group.tabs).find(tab => tab.id === key);
              if (target) openNavigationTab(target);
            }}>
            {HUB_NAV_GROUPS.map(group => group.portal
              ? <option key={group.id} value={group.id}>{getLocalizedText(group.label, lang)}</option>
              : <optgroup key={group.id} label={getLocalizedText(group.label, lang)}>
                  {group.tabs.map(tab => <option key={tab.id} value={tab.id}>{getLocalizedText(tab.label, lang)}</option>)}
                </optgroup>)}
          </select>
          {HUB_NAV_GROUPS.map(group => (
            <button
              key={group.id}
              type="button"
              className={`${activeNavGroup.id === group.id ? 'is-active' : ''} ${group.portal ? 'is-portal' : ''}`}
              onClick={() => openNavigationGroup(group)}
              aria-current={activeNavGroup.id === group.id ? 'page' : undefined}
              title={getLocalizedText(group.title, lang)}
            >
              {getLocalizedText(group.label, lang)}
            </button>
          ))}
        </div>
        <div className={`hub-navigation-secondary ${activeNavGroup.id === 'nexus' ? 'is-mosaic-navigation' : ''}`}>
          <span className="hub-navigation-context">{getLocalizedText(activeNavGroup.title, lang)}</span>
          {activeNavGroup.id === 'nexus' && (
            <button type="button" className="mosaic-city-entry" onClick={() => openNavigationTab(activeNavGroup.tabs.find(tab => tab.id === 'mosaicHub'))}>
              <img src={MOSAIC_CITY_ART} alt="" loading="lazy" />
              <span><small>NEXUS / A.R.C.A.</small><strong>{lang === 'fr' ? 'Entre dans la Cite-Mosaique' : 'Enter Mosaic City'}</strong><span>{lang === 'fr' ? 'Retrouve Mirelle, rencontre les signatures et choisis ta prochaine aventure.' : 'Meet Mirelle, encounter the signatures, and choose your next adventure.'}</span><em>{lang === 'fr' ? 'EXPLORER LA CITE →' : 'EXPLORE THE CITY →'}</em></span>
            </button>
          )}
          <div>
            {activeNavGroup.tabs.filter(tab => tab.id !== 'mosaicHub').map(tab => (
              <button
                key={tab.id}
                type="button"
                onClick={() => openNavigationTab(tab)}
                className={`btn-tab ${activeTab === tab.id ? 'active-tab' : ''} ${tab.portal ? 'is-portal' : ''}`}
                aria-current={activeTab === tab.id ? 'page' : undefined}
                title={getLocalizedText(tab.title, lang)}
              >
                {getLocalizedText(tab.label, lang)}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Media Category Filter Bar */}
      {['missions', 'roster', 'codex', 'collection'].includes(activeTab) && (
        <div role="group" aria-label={lang === 'fr' ? 'Type d’univers' : 'Universe type'} className="hub-media-filter" style={{ display: 'flex', gap: '8px', marginBottom: '15px', width: '100%', maxWidth: hubContentMax, boxSizing: 'border-box', alignItems: 'center', background: 'rgba(255,255,255,0.01)', padding: '10px', borderRadius: '4px', border: '1px solid #222', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '11px', color: '#888', textTransform: 'uppercase', marginRight: '5px' }}>
            {activeTab === 'missions'
              ? (lang === 'fr' ? 'Filtre des missions :' : 'Mission filter:')
              : activeTab === 'roster'
                ? (lang === 'fr' ? 'Filtre des heros :' : 'Hero filter:')
                : (lang === 'fr' ? 'Filtre des archives :' : 'Archive filter:')}
          </span>
          <button type="button" aria-pressed={mediaFilter === 'all'}
            onClick={() => { setMediaFilter('all'); sound.playSfx('click'); }}
            className={`btn-retro ${mediaFilter === 'all' ? 'active-tab' : ''}`}
            title={lang === 'fr' ? 'Affiche tous les types d univers.' : 'Show every universe type.'}
            style={{ fontSize: '11px', padding: '5px 12px', borderColor: mediaFilter === 'all' ? '#ffea00' : '#444' }}
          >
            {lang === 'fr' ? 'TOUT' : 'ALL'}
          </button>
          <button type="button" aria-pressed={mediaFilter === 'game'}
            onClick={() => { setMediaFilter('game'); sound.playSfx('click'); }}
            className={`btn-retro ${mediaFilter === 'game' ? 'active-tab' : ''}`}
            title={lang === 'fr' ? 'Filtre sur les univers de jeux video.' : 'Filter to video game universes.'}
            style={{ fontSize: '11px', padding: '5px 12px', borderColor: mediaFilter === 'game' ? '#3498db' : '#444' }}
          >
            {lang === 'fr' ? 'JEUX VIDEO' : 'VIDEO GAMES'}
          </button>
          <button type="button" aria-pressed={mediaFilter === 'movie'}
            onClick={() => { setMediaFilter('movie'); sound.playSfx('click'); }}
            className={`btn-retro ${mediaFilter === 'movie' ? 'active-tab' : ''}`}
            title={lang === 'fr' ? 'Filtre sur les univers films et series.' : 'Filter to movie and TV universes.'}
            style={{ fontSize: '11px', padding: '5px 12px', borderColor: mediaFilter === 'movie' ? '#e74c3c' : '#444' }}
          >
            {lang === 'fr' ? 'FILMS & SERIES' : 'MOVIES & TV'}
          </button>
          <button type="button" aria-pressed={mediaFilter === 'manga'}
            onClick={() => { setMediaFilter('manga'); sound.playSfx('click'); }}
            className={`btn-retro ${mediaFilter === 'manga' ? 'active-tab' : ''}`}
            title={lang === 'fr' ? 'Filtre sur les univers manga, anime et web.' : 'Filter to manga, anime, and web universes.'}
            style={{ fontSize: '11px', padding: '5px 12px', borderColor: mediaFilter === 'manga' ? '#9b59b6' : '#444' }}
          >
            {lang === 'fr' ? 'MANGA & WEB' : 'MANGA & WEB'}
          </button>
          <button type="button" aria-pressed={mediaFilter === 'music'}
            onClick={() => { setMediaFilter('music'); sound.playSfx('click'); }}
            className={`btn-retro ${mediaFilter === 'music' ? 'active-tab' : ''}`}
            title={lang === 'fr' ? 'Filtre sur les personas et univers musicaux.' : 'Filter to music personas and music universes.'}
            style={{ fontSize: '11px', padding: '5px 12px', borderColor: mediaFilter === 'music' ? '#f1c40f' : '#444' }}
          >
            {lang === 'fr' ? 'MUSIQUE' : 'MUSIC'}
          </button>
        </div>
      )}

      {!activeGameMode && activityProgress.mosaicLocation && <button type="button" className="hub-return-city btn-retro" onClick={() => openNavigationTab({ id: 'mosaicHub' })}>{lang === 'fr' ? '↩ REPRENDRE LA CITÉ' : '↩ RESUME CITY'}</button>}
      {/* Tab bodies */}
      <div
        ref={gameWorkspaceRef}
        className="hub-tab-workspace"
        tabIndex={-1}
        aria-hidden={activeGameMode && pauseMenuOpen ? 'true' : undefined}
        style={{ width: '100%', maxWidth: hubContentMax, flex: 1 }}
      >

        {activeTab === 'mosaicHub' && (
          <MosaicCityHub
            postalProgress={activityProgress} onPostalProgress={setActivityProgress}
            initialObjective={journalGoal}
            campaignProgress={campaignProgress}
            lang={lang}
            heroes={HEROES_DB}
            unlockedHeroes={unlockedHeroes}
            completedStages={completedStages}
            stages={visibleStages}
            playerProfile={playerProfile}
            inventory={inventory}
            disabledGearIds={disabledAssets.gear || []}
            savedLocation={activityProgress.mosaicLocation}
            onLocationChange={next => setActivityProgress(previous => JSON.stringify(previous.mosaicLocation) === JSON.stringify(next) ? previous : { ...previous, mosaicLocation: next })}
            reconnaissanceProgress={activityProgress.mosaicReconnaissance}
            onReconnaissanceProgress={next => setActivityProgress(previous => ({ ...previous, mosaicReconnaissance: next }))}
            scoutCompanion={huntCompanion(activityProgress,watchWorlds)}
            characterMissionProgress={activityProgress.mosaicCharacterMissions}
            onCharacterMissionProgress={next => setActivityProgress(previous => ({ ...previous, mosaicCharacterMissions: next }))}
            extinctionCareer={activityProgress.extinctionCareer}
            onOpenService={(service, options = {}) => {
              const fieldRequested = service === 'battleRoyale' && options.fieldOperation === NEXUS_FIELD_OPERATION_ID;
              if (fieldRequested && !getNexusFieldAccess(activityProgress.mosaicReconnaissance, getExtinctionRoster(HEROES_DB, unlockedHeroes)).available) return;
              setExtinctionFieldRequest(fieldRequested ? NEXUS_FIELD_OPERATION_ID : null);
              finishNexusSession({ reason: 'transition' });
              if (service === 'arcs' || service === 'journal') {
                setActiveTab('missions');
                const nextScreen = service === 'arcs' ? 'universeArcs' : 'story';
                if (missionScreen !== nextScreen) missionEntryRequestRef.current = { view: service === 'journal' ? 'journal' : 'map' };
                setMissionScreen(nextScreen);
                if (service === 'journal') setMissionWorkspaceView('journal');
                setSelectedNarrativeGroupId(null);
                setSelectedNarrativeArcId(null);
              } else setActiveTab(service);
            }}
            tutorialProgress={activityProgress.mosaicTutorial}
            onTutorialProgress={next => setActivityProgress?.(previous => {
              const mosaicTutorial = createMosaicGuide(next);
              return JSON.stringify(previous?.mosaicTutorial) === JSON.stringify(mosaicTutorial) ? previous : { ...previous, mosaicTutorial };
            })}
            onOpenMissions={universe => {
              finishNexusSession({ reason: 'transition' });
              setActiveTab('missions');
              if (missionScreen !== 'universeArcs') missionEntryRequestRef.current = { groupId: universe ? `universe-${universe}` : null };
              setMissionScreen('universeArcs');
              setMediaFilter('all');
              setMissionModeFilter('all');
              setSelectedNarrativeGroupId(universe ? `universe-${universe}` : null);
              setNarrativeGroupView('chapters');
              setSelectedNarrativeArcId(null);
              sound.playSfx('coin');
            }}
            onOpenCodex={universe => {
              finishNexusSession({ reason: 'transition' });
              setActiveTab('codex');
              setCodexView('universes');
              if (universe && LORE_DB[universe] && isUniverseVisible(universe)) openUniverseArchive(universe);
              sound.playSfx('coin');
            }}
            onSessionEnd={finishNexusSession}
            hudTheme={activeHudTheme}
            sessionPaused={activeGameMode === 'nexus' && pauseMenuOpen}
            sessionExitRequest={sessionExitRequests.nexus}
          />
        )}

        {activeTab === 'battleRoyale' && (
          <ExtinctionRoyale
            glassBook={glassBook}
            initialVariant={journalGoal?.kind === 'fps' ? journalGoal.id : undefined}
            lang={lang}
            heroes={HEROES_DB}
            unlockedHeroes={unlockedHeroes}
            onSessionStart={startExtinctionSession}
            onSessionEnd={finishExtinctionSession}
            career={activityProgress.extinctionCareer || {}}
            reconnaissanceProgress={activityProgress.mosaicReconnaissance}
            initialFieldOperation={extinctionFieldRequest}
            hudTheme={activeHudTheme}
            sessionPaused={activeGameMode === 'extinction' && pauseMenuOpen}
            sessionExitRequest={sessionExitRequests.extinction}
          />
        )}

        {activeTab === 'fighter' && (
          <Suspense fallback={<p role="status">{lang === 'fr' ? 'Chargement du mode...' : 'Loading mode...'}</p>}>
          <FighterMode
            lang={lang}
            heroes={HEROES_DB.filter(hero => isUniverseVisible(hero.universe) && !isAssetDisabled('heroes', hero.id))}
            unlockedHeroes={unlockedHeroes}
            activeTeam={activeTeam}
            heroLevels={heroLevels}
            fighterCareer={activityProgress.fighterCareer || {}}
            portalCollection={portalCollection}
            setPortalCollection={setPortalCollection}
            hiddenUniverses={runtimeHiddenUniverses}
            onMatchComplete={recordFighterMatch}
            onSessionStart={startFighterSession}
            onSessionEnd={finishFighterSession}
            onPauseRequest={() => setPauseMenuOpen(true)}
            sessionPaused={activeGameMode === 'fighter' && pauseMenuOpen}
            sessionExitRequest={sessionExitRequests.fighter}
            dedicatedSession={activeGameMode === 'fighter'}
          />
          </Suspense>
        )}

        {activeTab === 'customBattle' && (
          <Suspense fallback={<p role="status">{lang === 'fr' ? 'Chargement du mode...' : 'Loading mode...'}</p>}>
          <CustomBattleMode
            glassBook={glassBook}
            initialFormat={journalGoal?.kind === 'custom' ? journalGoal.id : undefined}
            lang={lang}
            activityProgress={activityProgress}
            playerProfile={playerProfile}
            heroes={HEROES_DB}
            unlockedHeroes={unlockedHeroes}
            activeTeam={activeTeam}
            heroLevels={heroLevels}
            equippedGear={equippedGear}
            equippedEventItems={equippedEventItems}
            heroTalents={heroTalents}
            heroSkins={heroSkins}
            heroPalettes={heroPalettes}
            inventory={inventory}
            completedStages={completedStages}
            portalCollection={portalCollection}
            setPortalCollection={setPortalCollection}
            hiddenUniverses={runtimeHiddenUniverses}
            disabledAssets={disabledAssets}
            onSessionStart={startCustomSession}
            onSessionEnd={finishCustomSession}
            onPauseRequest={() => setPauseMenuOpen(true)}
            sessionPaused={activeGameMode === 'custom' && pauseMenuOpen}
            sessionExitRequest={sessionExitRequests.custom}
            dedicatedSession={activeGameMode === 'custom'}
          />
          </Suspense>
        )}

        {activeTab === 'race' && (
          <Suspense fallback={<p role="status">{lang === 'fr' ? 'Chargement du mode...' : 'Loading mode...'}</p>}>
          <RaceMode
            glassBook={glassBook}
            heroes={HEROES_DB}
            initialObjectiveId={journalGoal?.kind === 'kart' ? journalGoal.id : undefined}
            lang={lang}
            playerProfile={playerProfile}
            unlockedHeroes={unlockedHeroes}
            portalCollection={portalCollection}
            setPortalCollection={setPortalCollection}
            hiddenUniverses={runtimeHiddenUniverses}
            onSessionStart={startRaceSession}
            onSessionEnd={finishRaceSession}
            onPauseRequest={() => setPauseMenuOpen(true)}
            sessionPaused={activeGameMode === 'race' && pauseMenuOpen}
            sessionExitRequest={sessionExitRequests.race}
            dedicatedSession={activeGameMode === 'race'}
          />
          </Suspense>
        )}

        {/* Tab 1: Missions */}
        {activeTab === 'missions' && (
          <div className={browsingMode ? 'glass-panel mode-missions' : 'glass-panel'} style={{ padding: '20px', borderRadius: '8px' }}>
            {missionScreen === 'index' && <PostOffice lang={lang} hidden={runtimeHiddenUniverses}
              progress={activityProgress} update={setActivityProgress}/>}
            {missionScreen === 'index' && <HuntBoard lang={lang} worlds={watchWorlds} progress={activityProgress}
              update={setActivityProgress} launch={launchStage} deployment={getMissionDeployment}/>}
            {missionScreen === 'index' && <MosaicGlass lang={lang} worlds={watchWorlds} book={glassBook}
              progress={activityProgress} update={setActivityProgress}/>}
            {missionScreen === 'index' && <SutureDirectory lang={lang} stages={ADMIN_VISIBLE_STAGES}
              cleared={isStageCompletedById} launch={launchStage} deployment={getMissionDeployment}/>}
            {missionScreen === 'index' && <WatchCampaign lang={lang} worlds={watchWorlds}
              progress={activityProgress} update={setActivityProgress}/>}
            {missionScreen === 'index' ? (
              <MissionIndex
                lang={lang}
                entries={missionScreenMeta}
                nextMission={campaignResumeTarget.kind === 'mission'
                  && storyChapterStages.find(stage => stage.id === campaignResumeTarget.stage.id)}
                getGuidance={getMissionRouteGuide}
                onBriefing={() => {
                  briefingFocusRequest.current = campaignResumeTarget.stage.id;
                  setShowMissionArchive(false);
                  openMissionDirective();
                }}
                onOpen={key => {
                  resetRouteViewport();
                  setMissionScreen(key);
                  setMissionSeed(Date.now());
                  setShowMissionArchive(false);
                  sound.playSfx('coin');
                }}
              />
            ) : (
              <>
            <section
              className="mission-view-hero"
              style={{
                '--mission-view-color': selectedMissionMeta.color,
                backgroundImage: `linear-gradient(90deg, rgba(4,3,10,0.97) 0%, rgba(4,3,10,0.78) 56%, rgba(4,3,10,0.24) 100%), url("${selectedMissionMeta.image}")`
              }}
            >
              <div className="mission-view-hero-content">
                <button
                  type="button"
                  onClick={() => { resetRouteViewport(); setMissionScreen('index'); setBriefingStageId(null); setSelectedNarrativeArcId(null); setSelectedNarrativeGroupId(null); sound.playSfx('click'); }}
                  className="btn-retro"
                  title={lang === 'fr' ? 'Retourne au choix des categories de missions.' : 'Return to mission category selection.'}
                >
                  {lang === 'fr' ? 'TOUTES LES OPÉRATIONS' : 'ALL OPERATIONS'}
                </button>
                <div className="mission-view-hero-copy">
                  <span className="portal-focus-kicker">{lang === 'fr' ? 'OPERATIONS / ROUTE ACTIVE' : 'OPERATIONS / ACTIVE ROUTE'}</span>
                  <h3>{selectedMissionMeta.label[lang]}</h3>
                  <p>{selectedMissionMeta.desc[lang]}</p>
                </div>
                <div className="mission-view-hero-stat">
                  <strong>
                    {isFactionArcScreen
                      ? arcProgress.length
                      : missionScreen === 'ocDlc'
                        ? `${clearedOcDlcMissionCount}/${ocDlcMissionCount}`
                        : `${clearedVisibleCount}/${missionPool.length}`}
                  </strong>
                  <span>
                    {isFactionArcScreen
                      ? (lang === 'fr' ? 'ARCS INDEXES' : 'INDEXED ARCS')
                      : missionScreen === 'ocDlc'
                        ? (lang === 'fr' ? 'MISSIONS STABLES' : 'STABLE MISSIONS')
                        : (lang === 'fr' ? 'BRECHES STABLES' : 'STABLE BREACHES')}
                  </span>
                </div>
              </div>
            </section>
            {(!browsingMode || missionWorkspaceView === 'map') && <div className="mission-view-toolbar">
              <span>
                {isFactionArcScreen
                  ? (lang === 'fr'
                    ? 'Selectionne un dossier de faction, puis ouvre uniquement la section utile.'
                    : 'Select a faction dossier, then open only the section you need.')
                  : isArcMissionScreen
                    ? (lang === 'fr'
                      ? 'Choisis une vue narrative avant d ouvrir son chapitre et ses coordonnees.'
                      : 'Choose a narrative view before opening its chapter and coordinates.')
                    : (lang === 'fr'
                      ? `${missionPool.length} signal(s) rattache(s) a cette operation. Une seule vue est affichee a la fois.`
                      : `${missionPool.length} signal(s) linked to this operation. One view is displayed at a time.`)}
              </span>
              {!isArcMissionScreen && !isFactionArcScreen && missionWorkspaceView === 'map' && (
                <button
                  onClick={() => { setMissionSeed(prev => prev + 1); sound.playSfx('click'); }}
                  className="btn-retro"
                  title={lang === 'fr' ? 'Recalcule la route courte recommandee sans changer de categorie.' : 'Recalculate the recommended short route without changing category.'}
                >
                  {lang === 'fr' ? 'RECALCULER LA ROUTE' : 'RECALCULATE ROUTE'}
                </button>
              )}
            </div>}
            {selectedNarrativeArc ? (
              <NarrativeArcDetailPage
                lang={lang}
                arc={selectedNarrativeArc}
                stages={visibleStages}
                completedStages={completedStages}
                introDone={Boolean(completedArcIntros[selectedNarrativeArc.id])}
                onCompleteIntro={() => completeNarrativeIntro(selectedNarrativeArc)}
                onSelectStage={(stage) => launchStage(stage)}
                onBack={closeNarrativeArc}
                isStageUnlocked={isStageUnlocked}
              />
            ) : (
            <>
            {isFactionArcScreen ? (
              <FactionArcBrowser
                lang={lang}
                arcProgress={arcProgress}
                onClaimArcReward={claimArcReward}
              />
            ) : narrativeArcScreenType ? (
              <>
                <NarrativeArcGroupBrowser
                  lang={lang}
                  groups={narrativeArcGroups}
                  selectedGroupId={selectedNarrativeGroupId}
                  onSelectGroup={(groupId) => { setSelectedNarrativeGroupId(groupId); setNarrativeGroupView('chapters'); setBriefingStageId(null); sound.playSfx('coin'); }}
                  onBackToGroups={() => { setSelectedNarrativeGroupId(null); setNarrativeGroupView('chapters'); setBriefingStageId(null); sound.playSfx('click'); }}
                  onOpenArc={openNarrativeArc}
                  stages={visibleStages}
                  completedStages={completedStages}
                  groupView={narrativeGroupView}
                  groupQuery={narrativeGroupQuery}
                  onGroupQueryChange={setNarrativeGroupQuery}
                  onGroupViewChange={(viewId) => { setNarrativeGroupView(viewId); setBriefingStageId(null); sound.playSfx('click'); }}
                  categoryColor={selectedMissionMeta.color}
                  getStageUnlockRequirementText={getArcUnlockRequirementText}
                  emptyBackdrop={selectedMissionMeta.image}
                />
                {selectedNarrativeGroup && narrativeGroupView === 'map' && (
                  <div className="rift-command-layout">
                    <MultiverseRiftMap
                      lang={lang}
                      stages={focusedMissionPool}
                      allStages={visibleStages}
                      completedStages={completedStages}
                      isStageUnlocked={isStageUnlocked}
                      onSelectStage={(stage) => { setBriefingStageId(stage.id); sound.playSfx('click'); }}
                      onSelectArc={openNarrativeArc}
                      narrativeArcs={focusedNarrativeArcs}
                      mapKicker={riftMapCopy.kicker}
                      mapTitle={riftMapCopy.title}
                      mapDescription={riftMapCopy.desc}
                      getStageStatus={getStageStatus}
                      getStageUnlockRequirementText={getArcUnlockRequirementText}
                      getStageRewardPreview={getStageRewardPreview}
                      selectedStageId={briefingStageId}
                      viewType={narrativeArcScreenType}
                    />
                    <RiftBriefingPanel
                      lang={lang}
                      stage={selectedBriefingStage}
                      isUnlocked={isStageUnlocked}
                      onLaunch={launchStage}
                      onClose={() => setBriefingStageId(null)}
                      getStageModifier={getStageModifier}
                      getStageArc={getStageArc}
                      getLootRarity={getLootRarity}
                      getBossIntel={getBossIntel}
                      getRichBreachBrief={getRichBreachBrief}
                      getLockedReason={getLockedReason}
                      getStageRewardPreview={getStageRewardPreview}
                      getMissionLaunchBrief={getMissionLaunchBrief}
                      getMissionOutcomePreview={getMissionOutcomePreview}
                      getMissionDeployment={getMissionDeployment}
                      onAutoCompose={autoComposeStageTeam}
                      onOpenRoster={openMissionRoster}
                      onOpenPortal={openMissionBooster}
                    />
                  </div>
                )}
              </>
            ) : (
              <>
                <OperationsSectionTabs
                  lang={lang}
                  items={missionWorkspaceItems}
                  activeId={missionWorkspaceView}
                  onChange={(viewId) => {
                    setMissionWorkspaceView(viewId);
                    setBriefingStageId(null);
                    setLibraryBriefingId(null);
                    sound.playSfx('click');
                  }}
                  label={lang === 'fr' ? 'Vues de cette operation' : 'Operation views'}
                />

                {showModeFilters && (
                  <div className="mission-mode-filter" role="group" aria-label={lang === 'fr' ? 'Filtrer par mode de jeu' : 'Filter by game mode'}>
                    {['all', 'RPG', 'Tactics', 'Smash'].map(mode => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => { setMissionModeFilter(mode); setMissionSeed(Date.now()); sound.playSfx('click'); }}
                        className={`btn-retro ${missionModeFilter === mode ? 'active-tab' : ''}`}
                        aria-pressed={missionModeFilter === mode}
                        title={mode === 'all'
                          ? (lang === 'fr' ? 'Affiche tous les modes de jeu.' : 'Show every game mode.')
                          : (lang === 'fr'
                            ? `Affiche seulement les missions ${mode === 'Tactics' ? 'Tactique' : mode}.`
                            : `Show only ${mode} missions.`)}
                      >
                        {mode === 'all'
                          ? (lang === 'fr' ? 'TOUS LES MODES' : 'ALL MODES')
                          : mode === 'Smash' && browsingMode ? (lang === 'fr' ? 'MÊLÉE' : 'MELEE')
                          : (lang === 'fr' && mode === 'Tactics' ? 'TACTIQUE' : mode.toUpperCase())}
                      </button>
                    ))}
                    {browsingMode && <button type="button" className="btn-retro mode-free-battle" onClick={() => {
                      if (['Tactics', 'RPG', 'Smash'].includes(missionModeFilter)) {
                        setPortalCollection(previous => ({
                          ...previous, customBattlePreset: { ...previous.customBattlePreset, mode: missionModeFilter }
                        }));
                      }
                      openNavigationTab({ id: 'customBattle' });
                    }}>{lang === 'fr' ? 'COMBAT LIBRE' : 'CUSTOM BATTLE'} ›</button>}
                  </div>
                )}

                {missionScreen === 'story' && missionWorkspaceView === 'campaign' && (
                  <OcCampaignChronicle
                    lang={lang}
                    completedStages={completedStages}
                    currentChapter={currentChapter}
                    isStageUnlocked={isStageUnlocked}
                    campaignProgress={campaignProgress}
                    onReplayEnding={onReplayEnding}
                    onOpenBriefing={(stage) => {
                      setBriefingStageId(stage.id);
                      setMissionWorkspaceView('map');
                      sound.playSfx('click');
                    }}
                  />
                )}

                {missionScreen === 'ocDlc' && (
                  <OcDlcLibrary
                    lang={lang}
                    isOpen={missionWorkspaceView === 'library'}
                    completedStages={completedStages}
                    hiddenUniverses={hiddenUniverses}
                    getStageByMissionId={(missionId) => STAGES.find(stage => stage.id === missionId)}
                    onSetPackActive={(universe, active) => setUniverseHidden(universe, !active)}
                    onOpenBriefing={(stage) => {
                      setBriefingStageId(stage.id);
                      setLibraryBriefingId(stage.id);
                      setMissionWorkspaceView('map');
                      sound.playSfx('click');
                    }}
                  />
                )}

                {missionWorkspaceView === 'map' && (
                  <>
                    {arcaRoute.length > 0 && (
                      <div className="arca-route-panel">
                        <div>
                          <div className="portal-focus-kicker">{lang === 'fr' ? 'ROUTE A.R.C.A.' : 'A.R.C.A. ROUTE'}</div>
                          <h4>{lang === 'fr' ? 'Parcours recommande court' : 'Short recommended path'}</h4>
                        </div>
                        <div className="arca-route-list">
                          {arcaRoute.map(route => (
                            <button
                              key={route.id}
                              type="button"
                              className={`arca-route-card ${briefingStageId === route.stage.id ? 'selected' : ''}`}
                              onClick={() => { setBriefingStageId(route.stage.id); setLibraryBriefingId(null); sound.playSfx('click'); }}
                              title={lang === 'fr' ? `Inspecte ${route.stage.displayName?.fr || route.stage.name}.` : `Inspect ${route.stage.displayName?.en || route.stage.name}.`}
                            >
                              <strong>{route.label}</strong>
                              <span>#{route.stage.id} {route.stage.displayName?.[lang] || route.stage.name}</span>
                              <em>{route.reason}</em>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="rift-command-layout">
                      <MultiverseRiftMap
                        lang={lang}
                        stages={missionPool}
                        allStages={visibleStages}
                        completedStages={completedStages}
                        isStageUnlocked={isStageUnlocked}
                        onSelectStage={(stage) => { setBriefingStageId(stage.id); setLibraryBriefingId(null); sound.playSfx('click'); }}
                        onSelectArc={openNarrativeArc}
                        narrativeArcs={activeNarrativeArcs}
                        mapKicker={riftMapCopy.kicker}
                        mapTitle={riftMapCopy.title}
                        mapDescription={riftMapCopy.desc}
                        getStageStatus={getStageStatus}
                        getStageUnlockRequirementText={getLockedReason}
                        getStageRewardPreview={getStageRewardPreview}
                        selectedStageId={briefingStageId}
                        viewType={missionScreen === 'fusionMissions'
                          ? 'fusion'
                          : browsingMode || missionScreen === 'universeMissions'
                            ? 'universe'
                          : missionScreen === 'ocDlc'
                            ? 'ocDlc'
                            : 'story'}
                      />
                      <RiftBriefingPanel
                        lang={lang}
                        stage={selectedBriefingStage}
                        isUnlocked={isStageUnlocked}
                        onLaunch={launchStage}
                        returnToLibrary={isLibraryBriefing}
                        focusRequest={briefingFocusRequest}
                        onClose={() => {
                          setBriefingStageId(null);
                          setLibraryBriefingId(null);
                          if (isLibraryBriefing) setMissionWorkspaceView('library');
                        }}
                        getStageModifier={getStageModifier}
                        getStageArc={getStageArc}
                        getLootRarity={getLootRarity}
                        getBossIntel={getBossIntel}
                        getRichBreachBrief={getRichBreachBrief}
                        getLockedReason={getLockedReason}
                        getStageRewardPreview={getStageRewardPreview}
                        getMissionLaunchBrief={getMissionLaunchBrief}
                        getMissionOutcomePreview={getMissionOutcomePreview}
                        getMissionDeployment={getMissionDeployment}
                        onAutoCompose={autoComposeStageTeam}
                        onOpenRoster={openMissionRoster}
                        onOpenPortal={openMissionBooster}
                      />
                    </div>
                  </>
                )}

                {missionWorkspaceView === 'missions' && !missionPool.length && (
                  <MissionRouteHelp guide={getMissionRouteGuide(missionScreen)} />
                )}
                {missionWorkspaceView === 'missions' && missionPool.length > 0 && (
                  <MissionDirectory
                    getNonCombatStageDetails={getNonCombatStageDetails}
                    getRiftDossierArtSrc={getRiftDossierArtSrc}
                    lang={lang}
                    query={directoryQuery}
                    onQueryChange={setDirectoryQuery}
                    statusFilter={directoryStatus}
                    onStatusFilterChange={setDirectoryStatus}
                    stages={missionPool}
                    completedStages={completedStages}
                    isStageUnlocked={isStageUnlocked}
                    getMissionDeployment={getMissionDeployment}
                    onOpenBriefing={(stage) => {
                      setBriefingStageId(stage.id);
                      setMissionWorkspaceView('map');
                      sound.playSfx('click');
                    }}
                    onLaunch={launchStage}
                    getStageModifier={getStageModifier}
                    getStageArc={getStageArc}
                    getLootRarity={getLootRarity}
                    getRichBreachBrief={getRichBreachBrief}
                    getStageRewardPreview={getStageRewardPreview}
                    accent={selectedMissionMeta.color}
                    emptyBackdrop={selectedMissionMeta.image}
                  />
                )}

                {missionWorkspaceView === 'journal' && (
                  <div className="rift-journal-panel">
                    <div className="portal-focus-kicker">{lang === 'fr' ? 'JOURNAL A.R.C.A.' : 'A.R.C.A. JOURNAL'}</div>
                    {riftJournal.length > 0 ? (
                      <div className="rift-journal-list">
                        {riftJournal.map(entry => (
                          <div key={entry.id} className={`rift-journal-entry ${entry.result}`}>
                            <strong>{entry.title}</strong>
                            <span>{entry.text}</span>
                            <em>{new Date(entry.at).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-US')} - {entry.result === 'victory' ? (lang === 'fr' ? 'stabilisation' : 'stabilization') : (lang === 'fr' ? 'repli' : 'retreat')}</em>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="operations-empty-copy">
                        {lang === 'fr' ? 'Aucun contact de faille archive pour cette route.' : 'No rift contact archived for this route.'}
                      </div>
                    )}
                  </div>
                )}
              </>
            )}

            {missionScreen === 'fusionMissions' && missionWorkspaceView === 'protocols' && (
              <section className="fusion-protocols">
                <header>
                  <div>
                    <span className="portal-focus-kicker">{lang === 'fr' ? 'INDEX HYBRIDE' : 'HYBRID INDEX'}</span>
                    <h4>{lang === 'fr' ? 'Protocoles de failles fusionnees' : 'Fused rift protocols'}</h4>
                    <p>
                      {lang === 'fr'
                        ? 'Chaque dossier isole le decor hybride, l objet de contact et les univers qui alimentent la meme anomalie.'
                        : 'Each dossier isolates the hybrid stage, contact item, and universes feeding the same anomaly.'}
                    </p>
                  </div>
                  <strong>{FUSION_MISSIONS.length}</strong>
                </header>
                <div className="fusion-protocol-grid">
                  {FUSION_MISSIONS.map(mission => {
                    const backdrop = getOpenAiBackdropSrc(mission.universes?.[0], 'RPG') || selectedMissionMeta.image;
                    return (
                      <article key={mission.id} className="fusion-protocol-card">
                        <div
                          className="fusion-protocol-art"
                          style={{ backgroundImage: `linear-gradient(180deg, rgba(3,2,8,0.08), rgba(3,2,8,0.88)), url("${backdrop}")` }}
                        >
                          <span>{mission.universes?.length || 0} {lang === 'fr' ? 'TRAMES' : 'THREADS'}</span>
                          <strong>{mission.title[lang]}</strong>
                        </div>
                        <div className="fusion-protocol-copy">
                          <p>{mission.decor[lang]}</p>
                          <div>
                            <span>{lang === 'fr' ? 'OBJET DE CONTACT' : 'CONTACT ITEM'}</span>
                            <strong>{mission.item[lang]}</strong>
                          </div>
                          <div className="fusion-protocol-tags">
                            {mission.universes.map(universe => (
                              <span key={`${mission.id}-${universe}`}>{universe}</span>
                            ))}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            )}

            {!isArcMissionScreen && !isFactionArcScreen && missionWorkspaceView === 'legacy' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {missionDeck.map((stage) => {
                const isCompleted = completedStages.includes(stage.id);
                const requiredClears = getStageRequiredClears(stage);
                const isLocked = !isStageUnlocked(stage);
                const isPriority = stage.id === nextUnclearedStage?.id;
                const backdropSrc = getRiftDossierArtSrc(stage);
                const preparedStage = prepareStage(stage);
                const modifier = preparedStage.modifier;
                const rarity = preparedStage.lootRarity;
                const stageArc = getStageArc(stage);
                const nonCombatDetails = getNonCombatStageDetails(stage, lang);

                return (
                  <div key={stage.id} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '14px 18px',
                    background: isLocked ? 'rgba(0,0,0,0.4)' : isCompleted ? 'rgba(46, 204, 113, 0.08)' : isPriority ? 'rgba(57,197,187,0.08)' : 'rgba(255, 255, 255, 0.02)',
                    border: isLocked ? '1px solid #444' : isCompleted ? '1px solid #2ecc71' : isPriority ? '1px solid rgba(57,197,187,0.55)' : '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '5px',
                    opacity: isLocked ? 0.45 : 1
                  }}>
                    {backdropSrc && (
                      <div style={{
                        width: '145px',
                        alignSelf: 'stretch',
                        minHeight: '94px',
                        flexShrink: 0,
                        borderRadius: '4px',
                        border: '1px solid rgba(255,255,255,0.12)',
                        backgroundImage: `linear-gradient(rgba(0,0,0,0.08), rgba(0,0,0,0.32)), url(${backdropSrc})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        imageRendering: 'pixelated'
                      }} />
                    )}
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                        <span style={{ fontSize: '16px', fontWeight: 'bold' }}>
                          #{stage.id} {stage.displayName?.[lang] || stage.name}
                        </span>
                        <span style={{
                          fontSize: '9px',
                          padding: '1px 5px',
                          background: stage.mode === 'Smash' ? '#e74c3c' : stage.mode === 'RPG' ? '#3498db' : '#9b59b6',
                          borderRadius: '2px'
                        }}>
                          {stage.mode === 'Smash' ? getTranslation(lang, 'modeSmash') : stage.mode === 'RPG' ? getTranslation(lang, 'modeRpg') : getTranslation(lang, 'modeTactics')}
                        </span>
                        <span style={{ color: modifier.color, border: `1px solid ${modifier.color}`, padding: '1px 5px', fontSize: '9px', borderRadius: '2px' }}>
                          {modifier.name[lang]}
                        </span>
                        <span style={{ color: rarity.color, border: `1px solid ${rarity.color}`, padding: '1px 5px', fontSize: '9px', borderRadius: '2px' }}>
                          Signature {rarity.label}
                        </span>
                        {stageArc && (
                          <span style={{ color: stageArc.color, border: `1px solid ${stageArc.color}`, padding: '1px 5px', fontSize: '9px', borderRadius: '2px' }}>
                            {stageArc.title[lang]}
                          </span>
                        )}
                        {isCompleted && <span style={{ color: '#2ecc71', fontSize: '11px', fontWeight: 'bold' }}>✓ STABILISE</span>}
                      </div>

                      <div style={{ fontSize: '12px', color: '#bbb', marginTop: '4px' }}>
                        Univers: <strong style={{ color: '#fff' }}>{stage.sourceUniverses?.join(' / ') || stage.universe}</strong> | {nonCombatDetails
                          ? (lang === 'fr' ? 'Epreuve' : 'Trial')
                          : 'Boss'}: <strong style={{ color: nonCombatDetails ? '#39c5bb' : '#e74c3c' }}>{nonCombatDetails?.title || stage.bossName}</strong>
                      </div>
                      <div style={{ fontSize: '11px', color: '#8fa5aa', marginTop: '4px', maxWidth: '560px', lineHeight: 1.35 }}>
                        {getRichBreachBrief(stage)}
                      </div>
                      <div style={{ fontSize: '10px', color: '#aaa', marginTop: '4px', maxWidth: '560px', lineHeight: 1.35 }}>
                        {modifier.desc[lang]}
                      </div>
                      <div style={{ fontSize: '11px', color: '#ffeb3b', marginTop: '4px' }}>
                        Cache prevue: {preparedStage.goldPrize} Or | {preparedStage.shardPrize} Fragments {preparedStage.tokenPrize ? `| +${preparedStage.tokenPrize} Jetons` : ''}
                        {stage.rewardItemName ? ` | ${stage.rewardItemName[lang]}` : ''}
                      </div>
                    </div>

                    <div>
                      {isLocked ? (
                        <span style={{ fontSize: '11px', color: '#e74c3c' }}>
                          {lang === 'fr' ? `SCELLE (${requiredClears} breches)` : `SEALED (${requiredClears} breaches)`}
                        </span>
                      ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          <button
                            onClick={() => { setBriefingStageId(stage.id); sound.playSfx('click'); }}
                            className="btn-retro"
                            title={lang === 'fr' ? 'Ouvre les details de cette mission sans la lancer.' : 'Open this mission details without starting it.'}
                            style={{ padding: '6px 12px', borderColor: '#ffeb3b', color: '#ffeb3b', fontSize: '11px' }}
                          >
                            BRIEFING
                          </button>
                          <button
                            onClick={() => launchStage(stage)}
                            className="btn-retro"
                            title={lang === 'fr' ? 'Lance cette mission avec ton equipe active.' : 'Start this mission with your active team.'}
                            style={{
                              padding: '8px 16px',
                              background: '#39c5bb',
                              color: '#111',
                              fontSize: '12px'
                            }}
                          >
                            {getTranslation(lang, 'deploySquad')}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            )}
            {missionScreen === 'story' && missionWorkspaceView === 'campaign' && finalStage && currentChapter.id === finalOcStoryChapter?.id && (
              <div style={{
                marginTop: '14px',
                padding: '14px 18px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px',
                flexWrap: 'wrap',
                background: finalOcStoryStageUnlocked ? 'rgba(57, 197, 187, 0.08)' : 'rgba(0,0,0,0.28)',
                border: finalOcStoryStageUnlocked ? '1px solid rgba(57,197,187,0.45)' : '1px solid #333',
                borderRadius: '5px'
              }}>
                <div>
                  <div style={{ fontSize: '11px', color: finalOcStoryStageUnlocked ? '#39c5bb' : '#888', marginBottom: '4px' }}>
                    {lang === 'fr' ? 'SEUIL FINAL OC' : 'FINAL OC THRESHOLD'}
                  </div>
                  <div style={{ fontSize: '15px', fontWeight: 'bold' }}>#{finalStage.id} {finalStage.displayName?.[lang] || finalStage.name}</div>
                  <div style={{ fontSize: '11px', color: '#bbb', marginTop: '4px' }}>
                    {finalOcStoryStageUnlocked
                      ? (lang === 'fr' ? 'Le Sans-Auteur est expose sans utiliser de stage DLC.' : 'The Authorless is exposed without using any DLC stage.')
                      : (lang === 'fr'
                        ? `${finalOcStoryMissingMissions.length} operation${finalOcStoryMissingMissions.length > 1 ? 's' : ''} OC precedente${finalOcStoryMissingMissions.length > 1 ? 's' : ''} a stabiliser. Prochaine: ${getLocalizedText(finalOcStoryMissingMissions[0]?.displayName, lang, finalOcStoryMissingMissions[0]?.name)}.`
                        : `${finalOcStoryMissingMissions.length} previous OC operation${finalOcStoryMissingMissions.length > 1 ? 's' : ''} to stabilize. Next: ${getLocalizedText(finalOcStoryMissingMissions[0]?.displayName, lang, finalOcStoryMissingMissions[0]?.name)}.`)}
                  </div>
                </div>
                <button
                  onClick={() => finalOcStoryStageUnlocked && launchStage(finalStage)}
                  className="btn-retro"
                  disabled={!finalOcStoryStageUnlocked}
                  title={finalOcStoryStageUnlocked
                    ? (lang === 'fr' ? 'Lance le seuil final de la campagne OC.' : 'Start the final OC campaign threshold.')
                    : getLockedReason(finalStage)}
                  style={{
                    padding: '8px 16px',
                    background: finalOcStoryStageUnlocked ? '#39c5bb' : 'rgba(255,255,255,0.04)',
                    color: finalOcStoryStageUnlocked ? '#031312' : '#777',
                    fontSize: '12px',
                    cursor: finalOcStoryStageUnlocked ? 'pointer' : 'not-allowed'
                  }}
                >
                  {finalOcStoryStageUnlocked ? getTranslation(lang, 'deploySquad') : (lang === 'fr' ? 'SCELLE' : 'SEALED')}
                </button>
              </div>
            )}
            {!isArcMissionScreen && !isFactionArcScreen && missionWorkspaceView === 'legacy' && (
            <div style={{ marginTop: '14px' }}>
              <button
                onClick={() => { setShowMissionArchive(prev => !prev); sound.playSfx('click'); }}
                className="btn-retro"
                title={lang === 'fr' ? 'Affiche ou masque la liste complete des missions filtrees.' : 'Show or hide the complete filtered mission list.'}
                style={{ padding: '7px 11px', fontSize: '10px', borderColor: '#555' }}
              >
                {showMissionArchive
                  ? (lang === 'fr' ? 'REFERMER LES ARCHIVES' : 'CLOSE ARCHIVES')
                  : (lang === 'fr' ? `OUVRIR LES ARCHIVES (${missionPool.length})` : `OPEN ARCHIVES (${missionPool.length})`)}
              </button>

              {showMissionArchive && (
                <div style={{ marginTop: '10px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '8px', maxHeight: '34vh', overflowY: 'auto', paddingRight: '4px' }}>
                  {missionPool.map(stage => {
                    const isCompleted = completedStages.includes(stage.id);
                    return (
                      <button
                        key={stage.id}
                        onClick={() => isStageUnlocked(stage) ? launchStage(stage) : setBriefingStageId(stage.id)}
                        className="btn-retro"
                        title={isStageUnlocked(stage)
                          ? (lang === 'fr' ? 'Lance cette mission archivee.' : 'Start this archived mission.')
                          : (lang === 'fr' ? 'Mission verrouillee: ouvre le briefing pour voir les conditions.' : 'Mission locked: open the briefing to see requirements.')}
                        style={{
                          textAlign: 'left',
                          padding: '9px',
                          fontSize: '10px',
                          borderColor: isCompleted ? '#2ecc71' : 'rgba(255,255,255,0.12)',
                          color: isCompleted ? '#2ecc71' : '#ddd',
                          background: 'rgba(255,255,255,0.02)'
                        }}
                      >
                        #{stage.id} {stage.universe}<br />
                        <span style={{ color: '#888' }}>{stage.mode} · {stage.difficulty}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
            )}
            </>)}
              </>
            )}
          </div>
        )}

        {/* Tab 2: Roster */}
        {activeTab === 'roster' && (
          <HubWorkspaceFrame section="roster" lang={lang} metrics={[{ label: lang === 'fr' ? 'Alliés recrutés' : 'Recruited allies', value: visibleUnlockedHeroes.length }, { label: lang === 'fr' ? 'Équipe active' : 'Active team', value: activeTeam.length + ' / 3' }]}>
          <div className="hub-catalog-layout hub-command-workspace" style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '20px' }}>
            {/* List */}
            <div className="glass-panel hub-command-roster-catalog">
              <h3>{getTranslation(lang, 'recountedHeroes')}</h3>
              <CatalogPagination {...getCatalogControlsProps('roster', lang === 'fr' ? 'Résonance héroïque' : 'Hero resonance', getHeroCatalogFilters('roster'))} />
              <HeroRosterList lang={lang} heroes={rosterPage.items} selectedId={selectedHeroId} activeIds={activeTeam} levels={heroLevels} getPlaque={getCharacterPlaque} onSelect={heroId => { setSelectedHeroId(heroId); sound.playSfx('click'); }} />
            </div>

            {/* Details */}
            {selectedHero && (
              <div className="glass-panel hub-command-roster-detail" style={{ padding: '20px', border: `2px solid ${selectedHero.primaryColor}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontSize: '.75rem', color: selectedHero.primaryColor, fontWeight: 'bold', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
                      {selectedPlaque.clearance} / {selectedPlaque.rank[lang]}
                    </div>
                    <h2 style={{ margin: '2px 0 0 0', fontSize: '22px' }}>{selectedHero.name}</h2>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '6px' }}>
                      <span style={{ fontSize: '.8125rem', padding: '2px 8px', background: selectedHero.primaryColor, borderRadius: '3px', display: 'inline-block' }}>
                        {selectedHero.universe}
                      </span>
                      <span style={{ fontSize: '.8125rem', padding: '2px 8px', border: '1px solid rgba(255,255,255,0.16)', borderRadius: '3px', color: '#bbb' }}>
                        {selectedPlaque.role[lang]}
                      </span>
                    </div>
                  </div>
                  <div className="hero-resonance-actions">
                    <div style={{ fontSize: '18px', color: '#39c5bb', fontWeight: 'bold' }}>
                      {getTranslation(lang, 'levelLabel')} {heroLevels[selectedHero.id] || 1}
                    </div>
                    <div>
                      <button
                        type="button"
                        className="btn-retro"
                        onClick={() => openHeroArsenal(selectedHero.id, 'inventory')}
                      >
                        {lang === 'fr' ? 'GERER EQUIPEMENT' : 'MANAGE GEAR'}
                      </button>
                      <button
                        type="button"
                        className="btn-retro"
                        onClick={() => openHeroArsenal(selectedHero.id, 'party')}
                      >
                        {lang === 'fr' ? 'RETOUR CELLULE' : 'BACK TO CELL'}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="hero-resonance-visual" style={{ display: 'grid', gridTemplateColumns: '1.1fr 1.1fr', gap: '20px', marginTop: '15px' }}>
                  <div style={{
                    background: '#04020a',
                    minHeight: '260px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    border: `1px solid ${selectedHero.primaryColor}33`,
                    overflow: 'hidden'
                  }}>
                    <canvas id="detailCanvas" key={selectedHero.id + '-' + (clothingId || 'default') + '-' + (selectedHero.spritePalette?.id || '')} width="300" height="250" style={{ width: '100%', maxWidth: '340px', height: '250px' }} ref={(el) => {
                      if (!el) return;
                      const ctx = el.getContext('2d');
                      ctx.clearRect(0, 0, 300, 250);
                      drawPixelSprite(ctx, 150, 182, selectedHero, 0, 1, 178, 'nexus');
                    }} />
                  </div>

                  <div>
                    <div style={{ marginBottom: '10px', padding: '10px', border: `1px solid ${selectedHero.primaryColor}55`, background: `${selectedHero.primaryColor}10`, borderRadius: '4px' }}>
                      <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '4px 10px', fontSize: '.8125rem', lineHeight: 1.35 }}>
                        <span style={{ color: '#777', textTransform: 'uppercase' }}>{lang === 'fr' ? 'Indicatif' : 'Callsign'}</span>
                        <strong style={{ color: '#fff' }}>{selectedPlaque.callSign}</strong>
                        <span style={{ color: '#777', textTransform: 'uppercase' }}>{lang === 'fr' ? 'Origine' : 'Origin'}</span>
                        <span style={{ color: '#bbb' }}>{selectedPlaque.origin[lang]}</span>
                      </div>
                    </div>
                    <h4 style={{ margin: '0 0 8px 0', borderBottom: '1px solid #333', paddingBottom: '3px' }}>{getTranslation(lang, 'attributes')}</h4>
                    <div style={{ fontSize: '.875rem', lineHeight: '22px' }}>
                      <div>MAX HP: <strong style={{ color: '#2ecc71', float: 'right' }}>{selectedHeroStats.hp}</strong></div>
                      <div>ATTACK: <strong style={{ color: '#e74c3c', float: 'right' }}>{selectedHeroStats.atk}</strong></div>
                      <div>DEFENSE: <strong style={{ color: '#3498db', float: 'right' }}>{selectedHeroStats.def}</strong></div>
                      <div>SPEED: <strong style={{ color: '#f1c40f', float: 'right' }}>{selectedHeroStats.spd}</strong></div>
                    </div>
                    <HeroTrainingControls
                      lang={lang} heroName={selectedHero.name} gold={gold} fragments={breachShards} cost={getUpgradeCost(selectedHero.id)}
                      goldLabel={getTranslation(lang, 'levelUpBtn')} fragmentLabel={getTranslation(lang, 'btnUsePotion')}
                      onGold={() => handleLevelUp(selectedHero.id)} onFragments={() => handleLevelUpPotion(selectedHero.id)}
                    />
                  </div>
                </div>

                <details className="hub-dossier-section"><summary>{lang === 'fr' ? 'ORIGINES, DOCTRINE & DOSSIER' : 'ORIGIN, DOCTRINE & DOSSIER'}</summary>
                <div style={{ marginTop: '15px', display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '12px' }}>
                  <div style={{ padding: '12px', border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(0,0,0,0.24)', borderRadius: '4px' }}>
                    <div style={{ fontSize: '.75rem', color: selectedHero.primaryColor, fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '6px' }}>
                      {lang === 'fr' ? 'Lore Breach Multiverse' : 'Breach Multiverse lore'}
                    </div>
                    <div style={{ fontSize: '.8125rem', color: '#d8d8d8', lineHeight: 1.45 }}>
                      {selectedBreachLore}
                    </div>
                  </div>
                  <div style={{ padding: '12px', border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(0,0,0,0.24)', borderRadius: '4px' }}>
                    <div style={{ fontSize: '.75rem', color: '#39c5bb', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '6px' }}>
                      {lang === 'fr' ? 'Doctrine BP' : 'BP Doctrine'}
                    </div>
                    <div style={{ fontSize: '.8125rem', color: '#bbb', lineHeight: 1.4, marginBottom: '8px' }}>
                      {selectedPlaque.doctrine[lang]}
                    </div>
                    {selectedPlaque.protocol && (
                      <div style={{ fontSize: '.75rem', color: '#9fd8ff', lineHeight: 1.35, marginBottom: '8px', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '7px' }}>
                        <strong style={{ color: '#39c5bb' }}>{lang === 'fr' ? 'Protocole' : 'Protocol'}:</strong> {selectedPlaque.protocol[lang]}
                      </div>
                    )}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                      {selectedPlaque.tags.map(tag => (
                        <span key={tag} style={{ fontSize: '.75rem', padding: '2px 6px', border: `1px solid ${selectedHero.primaryColor}66`, color: '#ddd', borderRadius: '3px', background: `${selectedHero.primaryColor}12` }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: '12px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div style={{ padding: '12px', border: `1px solid ${selectedHero.primaryColor}44`, background: `${selectedHero.primaryColor}0f`, borderRadius: '4px' }}>
                    <div style={{ fontSize: '.75rem', color: selectedHero.primaryColor, fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '6px' }}>
                      {lang === 'fr' ? 'Monde d origine' : 'Origin world'}
                    </div>
                    <div style={{ fontSize: '.8125rem', color: '#d8d8d8', lineHeight: 1.45 }}>
                      {selectedOriginLore}
                    </div>
                  </div>
                  <div style={{ padding: '12px', border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(0,0,0,0.24)', borderRadius: '4px' }}>
                    <div style={{ fontSize: '.75rem', color: '#ff8c00', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '6px' }}>
                      {lang === 'fr' ? 'Dossier personnage' : 'Character dossier'}
                    </div>
                    <div style={{ fontSize: '.8125rem', color: '#d8d8d8', lineHeight: 1.45 }}>
                      {selectedPlaque.dossier[lang]}
                    </div>
                    {selectedPlaque.resonance && (
                      <div style={{ marginTop: '9px', fontSize: '.8125rem', color: '#cfc3ff', lineHeight: 1.4 }}>
                        <strong style={{ color: '#9b59b6' }}>{lang === 'fr' ? 'Resonance' : 'Resonance'}:</strong> {selectedPlaque.resonance[lang]}
                      </div>
                    )}
                    {selectedPlaque.threat && (
                      <div style={{ marginTop: '8px', fontSize: '.8125rem', color: '#ffb3aa', lineHeight: 1.4 }}>
                        <strong style={{ color: '#e74c3c' }}>{lang === 'fr' ? 'Risque' : 'Risk'}:</strong> {selectedPlaque.threat[lang]}
                      </div>
                    )}
                  </div>
                </div>

                </details>
                <div style={{ marginTop: '12px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div className="equip-lore-card">
                    <div className="equip-lore-label">{getTranslation(lang, 'weaponRelic')}</div>
                    {selectedEquippedGear ? (
                      <>
                        <strong>{selectedEquippedGear.name[lang]}</strong>
                        <span>{formatBoostText(selectedEquippedGear.boost)}</span>
                        <p>{getGearLore(selectedEquippedGear)}</p>
                      </>
                    ) : (
                      <p>{lang === 'fr' ? 'Aucune relique armee: le heros combat avec sa signature de base.' : 'No armed relic: the hero fights with the base signature.'}</p>
                    )}
                  </div>
                  <div className="equip-lore-card event">
                    <div className="equip-lore-label">{getTranslation(lang, 'eventItem')}</div>
                    {selectedEquippedEvent ? (
                      <>
                        <strong>{selectedEquippedEvent.name[lang]}</strong>
                        <span>{selectedHero.universe}</span>
                        <p>{getEventLore(selectedEquippedEvent)}</p>
                      </>
                    ) : (
                      <p>{lang === 'fr' ? 'Aucun objet evenementiel synchronise pour cette fiche.' : 'No event item synchronized for this profile.'}</p>
                    )}
                  </div>
                </div>

                <details className="hub-dossier-section" ref={wardrobeSection} data-hero={selectedHero.id}><summary>{lang === 'fr' ? 'APPARENCES & GARDE-ROBE' : 'APPEARANCES & WARDROBE'}</summary>
                <PaletteWardrobe
                  key={selectedHero.id + '/' + (clothingId || '')}
                  actor={applyActorAppearance(originalActor, clothingId, SKIN_CATALOG, { inventory })}
                  level={heroLevels[selectedHero.id] || 1} palettes={selectedHeroSkins}
                  selectedId={selectedHero.spritePalette?.id} lang={lang} onSelect={setDossierPalette} />

                <CharacterWardrobe actor={selectedHero} lang={lang} inventory={inventory} selectedId={clothingId}
                  onSelect={setDossierOutfit} />

                </details>

                {/* Talent Mods Panel */}
                <div style={{ marginTop: '20px', padding: '15px', background: 'rgba(255, 235, 59, 0.02)', border: '1px solid rgba(255, 235, 59, 0.15)', borderRadius: '4px' }}>
                  <h4 style={{ margin: '0 0 10px 0', fontSize: '.875rem', color: '#ffea00', textTransform: 'uppercase', textShadow: '0 0 3px #ffea00' }}>
                    {lang === 'fr' ? 'MODS CYBERNETIQUES (TALENTS)' : 'CYBERNETIC MODS (TALENTS)'}
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    {(() => {
                      let options = [];
                      if (selectedHero.category === 'marine') {
                        options = [
                          { id: 'incendiary', name: { en: 'Incendiary Ammo', fr: 'Balles Incendiaires' }, desc: { en: '+10% ATK & Burn', fr: '+10% ATQ & Brûlure' } },
                          { id: 'vanguard', name: { en: 'Vanguard Shielding', fr: 'Bouclier d\'Avant-Garde' }, desc: { en: '+15% DEF & Shield', fr: '+15% DÉF & Bouclier' } }
                        ];
                      } else if (selectedHero.category === 'horror') {
                        options = [
                          { id: 'lifedrain', name: { en: 'Nanite Lifesteal', fr: 'Vol de Vie Nanite' }, desc: { en: '+10% Lifesteal', fr: '+10% Vol de vie' } },
                          { id: 'survival_instinct', name: { en: 'Survival Instinct', fr: 'Instinct de Survie' }, desc: { en: '+20% Max HP boost', fr: '+20% PV Max' } }
                        ];
                      } else if (selectedHero.category === 'slayer') {
                        options = [
                          { id: 'critical_edge', name: { en: 'Critical Edge', fr: 'Lame Critique' }, desc: { en: '+20% ATK; direct attacks ignore 20% DEF (RPG/Tactics/Melee). Guard, cover and shields unchanged; separate Fighter mode excluded.', fr: '+20% ATQ ; attaques directes : ignore 20% de DEF (RPG/Tactics/Mêlée). Garde, couvert et boucliers inchangés ; mode Fighter séparé exclu.' } },
                          { id: 'hyper_velocity', name: { en: 'Hyper Velocity', fr: 'Hyper Vélocité' }, desc: { en: '+15% Action Speed', fr: '+15% Vitesse' } }
                        ];
                      } else if (selectedHero.category === 'hacker') {
                        options = [
                          { id: 'atb_overdrive', name: { en: 'ATB Overdrive', fr: 'Surrégime ATB' }, desc: { en: '+20% ATB speed rate', fr: '+20% Vitesse ATB' } },
                          { id: 'reality_warp', name: { en: 'Reality Warp', fr: 'Altération Réalité' }, desc: { en: 'Stun/Glitch chance', fr: 'Chance d\'étourdir' } }
                        ];
                      } else if (selectedHero.category === 'tactical') {
                        options = [
                          { id: 'suppressing_fire', name: { en: 'Suppressing Fire', fr: 'Tir de Suppression' }, desc: { en: 'Attacks reduce target DEF', fr: 'Attaques réduisent la DEF cible' } },
                          { id: 'guardian_plates', name: { en: 'Guardian Plates', fr: 'Blindage Gardien' }, desc: { en: '+20% HP stats boost', fr: '+20% PV Max' } }
                        ];
                      }

                      const activeTalent = heroTalents[selectedHero.id];

                      return options.map(opt => {
                        const isActive = activeTalent === opt.id;
                        return (
                          <button
                            type="button"
                            aria-pressed={isActive}
                            key={opt.id}
                            onClick={() => {
                              sound.playSfx('confirm');
                              setHeroTalents(prev => ({
                                ...prev,
                                [selectedHero.id]: isActive ? null : opt.id
                              }));
                            }}
                            style={{
                              padding: '10px',
                              background: isActive ? 'rgba(255, 235, 59, 0.15)' : 'rgba(0,0,0,0.3)',
                              border: isActive ? '2px solid #ffea00' : '1px solid #333',
                              borderRadius: '4px',
                              cursor: 'pointer',
                              textAlign: 'center',
                              transition: 'all 0.2s ease'
                            }}
                          >
                            <div style={{ fontWeight: 'bold', fontSize: '.8125rem', color: isActive ? '#fff' : '#d3e0e5' }}>{opt.name[lang]}</div>
                            <div style={{ fontSize: '.75rem', color: '#b9cbd2', marginTop: '4px' }}>{opt.desc[lang]}</div>
                          </button>
                        );
                      });
                    })()}
                  </div>
                </div>

              </div>
            )}
          </div>
          </HubWorkspaceFrame>
        )}

        {activeTab === 'anchorProfile' && (
          <HubWorkspaceFrame section="anchorProfile" lang={lang}>
          <div
            className="glass-panel squad-panel hub-command-workspace"
            data-profile-banner={activeProfileBanner?.style || 'nexus'}
            style={{
              borderColor: activeProfileBanner?.color || undefined,
              background: getProfileBannerBackground(activeProfileBanner),
              boxShadow: activeProfileBanner ? `inset 0 0 50px ${activeProfileBanner.color}18` : undefined
            }}
          >
            <div className="squad-header">
              <div>
                <h3>{lang === 'fr' ? 'Dossier d Ancre' : 'Anchor record'}</h3>
                <p>
                  {lang === 'fr'
                    ? 'Identite de commandement, progression publique et futur point de contact multijoueur.'
                    : 'Commander identity, public progression, and future multiplayer contact point.'}
                </p>
              </div>
              <button
                type="button"
                aria-pressed={publicProfile?.visibility === 'public'}
                className="btn-retro"
                onClick={() => setPublicProfile(prev => ({ ...prev, shareCode: prev?.shareCode || generateShareCode(), visibility: prev?.visibility === 'public' ? 'private' : 'public' }))}
                title={lang === 'fr' ? 'Active ou desactive la visibilite publique du profil et genere un code ami si besoin.' : 'Toggle public profile visibility and generate a friend code if needed.'}
                style={{ fontSize: '.8125rem', borderColor: publicProfile?.visibility === 'public' ? '#2ecc71' : '#ffea00', color: publicProfile?.visibility === 'public' ? '#2ecc71' : '#ffea00' }}
              >
                {publicProfile?.visibility === 'public'
                  ? (lang === 'fr' ? 'Profil public' : 'Public profile')
                  : (lang === 'fr' ? 'Activer partage' : 'Enable share')}
              </button>
            </div>
            <AnchorIdentityPanel
              lang={lang} name={playerProfile?.name} profile={publicProfile} collection={collectionSummary}
              title={activeProfileTitle ? getLocalizedText(activeProfileTitle.name, lang) : publicProfile?.title}
              titleImage={activeProfileTitle ? activeProfileTitle.visual?.image || OPENAI_COSMETIC_VISUALS.profileTitle.image : undefined}
              titleColor={activeProfileTitle?.color}
            />
            <AnchorCustomizationPanel lang={lang} portalCollection={portalCollection} setPortalCollection={setPortalCollection}
              hiddenUniverses={runtimeHiddenUniverses} anchorName={playerProfile?.name} defaultTitle={publicProfile?.title} />
          </div>
          </HubWorkspaceFrame>
        )}

        {/* Tab 3: Party Setup */}
        {activeTab === 'party' && (
          <HubWorkspaceFrame section="party" lang={lang} metrics={[{ label: lang === 'fr' ? 'Équipe active' : 'Active team', value: activeTeam.length + ' / 3' }, { label: lang === 'fr' ? 'Alliés recrutés' : 'Recruited allies', value: visibleUnlockedHeroes.length }]}>
          <>
          <div className="glass-panel squad-panel hub-command-workspace">
            <div className="squad-header">
              <div>
                <h3>{getTranslation(lang, 'teamDeployTitle')}</h3>
                <p>{getTranslation(lang, 'teamDeploySub')}</p>
              </div>
              <button
                onClick={previewRelicAssignment}
                disabled={squadProposalBusy}
                className="btn-retro"
                title={lang === 'fr' ? 'Prévisualise les reliques avant confirmation, sans toucher à la réserve.' : 'Preview relics before confirmation without touching the reserve.'}
                style={{ fontSize: '11px', padding: '7px 12px', background: 'rgba(57, 197, 187, 0.1)', borderColor: '#39c5bb', color: '#39c5bb' }}
              >
                {lang === 'fr' ? 'PROPOSER LES RELIQUES' : 'PREVIEW RELIC LOADOUT'}
              </button>
            </div>
            <nav className="hub-command-section-nav" aria-label={lang === 'fr' ? 'Sections de la cellule' : 'Cell sections'}>
              <a href="#hub-command-active">{lang === 'fr' ? 'Équipe active' : 'Active team'} · {deployedHeroes.length}/3</a>
              <a href="#hub-command-tactics">{lang === 'fr' ? 'Synthèse tactique' : 'Tactical summary'}</a>
              <a href="#hub-command-reserve">{lang === 'fr' ? 'Réserve et déploiement' : 'Reserve and deployment'}</a>
            </nav>

            {unavailableTeamCount > 0 && (
              <p role="status" style={{ padding: '12px', border: '1px solid #697b85', color: '#cfd8dc', fontSize: '12px', lineHeight: 1.5 }}>
                {lang === 'fr'
                  ? `${unavailableTeamCount} membre(s) de ta sélection sont indisponibles dans cette version ou en réserve. Leur sélection et leurs possessions restent sauvegardées. Seule une nouvelle composition remplace ce choix.`
                  : `${unavailableTeamCount} member(s) of your selection are unavailable in this version or in reserve. Their selection and possessions remain saved. Choosing a new squad replaces that selection.`}
              </p>
            )}
            <div className="squad-zone-title" id="hub-command-active">
              <span>{lang === 'fr' ? 'Equipe active' : 'Active team'}</span>
              <small>{lang === 'fr' ? 'Jusqu’à trois signatures déployées. Au moins un héros reste actif.' : 'Deploy up to three signatures. At least one hero stays active.'}</small>
            </div>
            <div className="squad-slot-grid">
              {[0, 1, 2].map(slot => {
                const hero = HEROES_DB.find(candidate => candidate.id === activeTeam[slot]);
                return <SquadMemberCard key={slot} lang={lang} slot={slot} hero={hero} stats={hero ? getHeroStats(hero) : null}
                  gear={hero ? getGearDisplay(equippedGear[hero.id]) : null} eventItem={hero ? getEventItemDisplay(equippedEventItems[hero.id]) : null}
                  categoryLabel={hero ? categoryLabels[hero.category]?.[lang] || hero.category : ''} memberCount={activeTeam.length}
                  onToggle={toggleActiveHero} onOpen={openHeroArsenal} drawSprite={drawPixelSprite} />;
              })}
            </div>

            <div className="squad-composition-controls" aria-label={lang === 'fr' ? 'Propositions d’équipe' : 'Team proposals'}>
              <button type="button" className="btn-retro" disabled={squadProposalBusy} onClick={() => previewSquad('random')}>{lang === 'fr' ? 'PROPOSER UNE ÉQUIPE ALÉATOIRE' : 'PROPOSE RANDOM TEAM'}</button>
              <button type="button" className="btn-retro" disabled={squadProposalBusy} onClick={() => previewSquad('optimize')}>{lang === 'fr' ? 'MAXIMISER LA PRÉPARATION A.R.C.A.' : 'MAXIMIZE A.R.C.A. READINESS'}</button>
              <label>
                {lang === 'fr' ? 'Univers de l’équipe' : 'Team universe'}
                <select value={squadUniverse} onChange={event => setSquadUniverse(event.target.value)} disabled={squadProposalBusy}>
                  <option value="">{lang === 'fr' ? 'Choisir un univers' : 'Choose a universe'}</option>
                  {[...new Set(visibleUnlockedHeroes.map(hero => hero.universe))].sort().map(universe => <option key={universe} value={universe}>{universe} ({visibleUnlockedHeroes.filter(hero => hero.universe === universe).length})</option>)}
                </select>
              </label>
              <button type="button" className="btn-retro" disabled={!squadUniverse || squadProposalBusy} onClick={() => previewSquad('random', squadUniverse)}>{lang === 'fr' ? 'PROPOSER PAR UNIVERS' : 'PROPOSE UNIVERSE TEAM'}</button>
            </div>
            {squadProposalBusy && <div role="status">{lang === 'fr' ? 'Calcul des équipes légales' : 'Checking legal teams'} — {squadProposalChecked} <button type="button" className="btn-retro" onClick={cancelSquadProposal}>{lang === 'fr' ? 'ANNULER LE CALCUL' : 'CANCEL CALCULATION'}</button></div>}
            <SquadProposalPanel proposal={squadProposal} lang={lang} heroes={HEROES_DB} getGearDisplay={getGearDisplay} valid={squadProposalValid} onConfirm={confirmSquadProposal} onCancel={cancelSquadProposal} />

            <div className="squad-zone-title" id="hub-command-tactics">
              <span>{lang === 'fr' ? 'Synthese tactique' : 'Tactical summary'}</span>
              <small>{lang === 'fr' ? 'Lecture A.R.C.A., resonances et failles tactiques.' : 'A.R.C.A. reading, resonances, and tactical faults.'}</small>
            </div>
            <div className="squad-command-grid">
              <div className="squad-readiness-card">
                <div className="squad-kicker">{lang === 'fr' ? 'Lecture A.R.C.A.' : 'A.R.C.A. read'}</div>
                <div className="squad-grade-row">
                  <span className="squad-grade">{squadGrade}</span>
                  <div>
                    <strong>{squadReadiness}%</strong>
                    <small>{lang === 'fr' ? 'Preparation escouade' : 'Squad readiness'}</small>
                  </div>
                </div>
                <div className="squad-meter"><span style={{ width: `${squadReadiness}%` }} /></div>
                <p>{squadFocus}</p>
                <p>{lang === 'fr' ? 'Indice de préparation, pas une probabilité de victoire.' : 'Readiness index, not a probability of victory.'}</p>
              </div>

              <div className="squad-stat-grid">
                <div><span>HP</span><strong>{deployedStats.hp}</strong></div>
                <div><span>ATK</span><strong>{deployedStats.atk}</strong></div>
                <div><span>DEF</span><strong>{deployedStats.def}</strong></div>
                <div><span>SPD</span><strong>{deployedStats.spd}</strong></div>
              </div>

              <div className="squad-plan-card">
                <div className="squad-kicker">{lang === 'fr' ? 'Plan Nexus' : 'Nexus plan'}</div>
                <p>
                  {lang === 'fr'
                    ? `${deployedHeroes.length}/3 heros deployes, ${deployedSynergies.length + deployedFactionSynergies.length} bonus actifs, ${equippedRelicCount}/${deployedHeroes.length || 3} reliques armees.`
                    : `${deployedHeroes.length}/3 heroes deployed, ${deployedSynergies.length + deployedFactionSynergies.length} active bonuses, ${equippedRelicCount}/${deployedHeroes.length || 3} relics armed.`}
                </p>
                <span>{nextProgressGoal}</span>
              </div>
            </div>

            <div className="squad-slot-grid squad-legacy-hidden">
              {[0, 1, 2].map((idx) => {
                const id = activeTeam[idx];
                const hero = HEROES_DB.find(h => h.id === id);
                const stats = hero ? getHeroStats(hero) : null;
                const gear = hero ? getGearDisplay(equippedGear[hero.id]) : null;
                const eventItem = hero ? getEventItemDisplay(equippedEventItems[hero.id]) : null;
                return (
                  <div key={idx} className={`squad-slot ${hero ? 'filled' : 'empty'}`} style={{ '--slot-color': hero?.primaryColor || '#444' }}>
                    {hero ? (
                      <>
                        <div className="squad-slot-top">
                          <span>Slot {idx + 1}</span>
                          <button onClick={() => toggleActiveHero(hero.id)} title={lang === 'fr' ? 'Retirer' : 'Remove'}>X</button>
                        </div>
                        <strong>{hero.name}</strong>
                        <small>{hero.universe} - {categoryLabels[hero.category]?.[lang] || hero.category}</small>
                        <div className="squad-mini-stats">
                          <span>HP {stats.hp}</span>
                          <span>ATK {stats.atk}</span>
                          <span>DEF {stats.def}</span>
                          <span>SPD {stats.spd}</span>
                        </div>
                        <div className="squad-loadout-line">
                          <span>{gear ? gear.name[lang] : (lang === 'fr' ? 'Relique vide' : 'No relic')}</span>
                          <span>{eventItem ? eventItem.name[lang] : (lang === 'fr' ? 'Event vide' : 'No event')}</span>
                        </div>
                        <button
                          onClick={() => { setSelectedHeroId(hero.id); setActiveTab('inventory'); sound.playSfx('click'); }}
                          className="btn-retro"
                          style={{ fontSize: '10px', padding: '4px 8px', width: '100%', marginTop: '8px' }}
                        >
                          {lang === 'fr' ? 'GERER EQUIPEMENT' : 'MANAGE GEAR'}
                        </button>
                      </>
                    ) : (
                      <>
                        <span>{getTranslation(lang, 'emptySlot')}</span>
                        <small>{lang === 'fr' ? 'Choisis une reserve ci-dessous.' : 'Pick a reserve below.'}</small>
                      </>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="squad-meta-grid">
              <div className="squad-section-card">
                <div className="squad-section-title">{getTranslation(lang, 'synergiesTitle')}</div>
                {deployedSynergies.length === 0 && deployedFactionSynergies.length === 0 ? (
                  <p className="squad-muted">{getTranslation(lang, 'noSynergies')}</p>
                ) : (
                  <div className="squad-bonus-list">
                    {deployedSynergies.map(syn => (
                      <div key={syn.id}>
                        <strong>{getTranslation(lang, syn.key)}</strong>
                        <span>{getTranslation(lang, syn.descKey)}</span>
                      </div>
                    ))}
                    {deployedFactionSynergies.map(rule => (
                      <div key={rule.id}>
                        <strong>{rule.label}</strong>
                        <span>{rule.bonus}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="squad-section-card warning">
                <div className="squad-section-title">{lang === 'fr' ? 'Directives A.R.C.A.' : 'A.R.C.A. directives'}</div>
                <div className="squad-warning-list">
                  {(squadWarnings.length ? squadWarnings : [lang === 'fr' ? 'Escouade stable: pousse les niveaux et vise les caches de collection.' : 'Stable squad: push levels and chase collection caches.']).map(item => (
                    <p key={item}>{item}</p>
                  ))}
                </div>
              </div>
            </div>

            <div className="squad-reserve-title" id="hub-command-reserve">
              <h4>{lang === 'fr' ? 'Réserve et déploiement' : 'Reserve and deployment'}</h4>
              <span>{lang === 'fr' ? 'Déploie ou retire une signature avec son bouton. Les valeurs incluent les bonus actuels.' : 'Use each signature’s button to deploy or bench it. Values include current bonuses.'}</span>
            </div>
            <CatalogPagination {...getCatalogControlsProps('reserve', lang === 'fr' ? 'Réserve' : 'Reserve', getHeroCatalogFilters('reserve'))} />
            <div className="squad-reserve-grid">
              {reservePage.items.map(hero => <SquadReserveCard key={hero.id} lang={lang} hero={hero} stats={getHeroStats(hero)}
                gear={getGearDisplay(equippedGear[hero.id])} categoryLabel={categoryLabels[hero.category]?.[lang] || hero.category}
                level={heroLevels[hero.id] || 1} active={activeTeam.includes(hero.id)} memberCount={activeTeam.length}
                wouldPair={!activeTeam.includes(hero.id) && deployedCategories[hero.category] === 1}
                onToggle={toggleActiveHero} onOpen={openHeroArsenal} drawSprite={drawPixelSprite} />)}
            </div>
          </div>
          <div className="glass-panel" style={{ display: 'none' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <h3 style={{ margin: '0 0 4px 0', fontSize: '16px', color: '#39c5bb' }}>{getTranslation(lang, 'teamDeployTitle')}</h3>
                <p style={{ color: '#aaa', fontSize: '12px', margin: 0 }}>{getTranslation(lang, 'teamDeploySub')}</p>
              </div>
              <button
                onClick={previewRelicAssignment}
                disabled={squadProposalBusy}
                className="btn-retro"
                title={lang === 'fr' ? 'Prévisualise les reliques avant confirmation, sans toucher à la réserve.' : 'Preview relics before confirmation without touching the reserve.'}
                style={{ fontSize: '11px', padding: '6px 12px', background: 'rgba(57, 197, 187, 0.1)', borderColor: '#39c5bb', color: '#39c5bb' }}
              >
                {lang === 'fr' ? 'PROPOSER LES RELIQUES' : 'PREVIEW RELIC LOADOUT'}
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px', marginBottom: '30px' }}>
              {[0, 1, 2].map((idx) => {
                const id = activeTeam[idx];
                const hero = HEROES_DB.find(h => h.id === id);
                return (
                  <div key={idx} style={{
                    height: '80px',
                    border: hero ? `2px solid ${hero.primaryColor}` : '2px dashed #444',
                    background: hero ? 'rgba(0,0,0,0.3)' : 'transparent',
                    borderRadius: '4px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    position: 'relative'
                  }}>
                    {hero ? (
                      <>
                        <div style={{ fontWeight: 'bold', fontSize: '14px' }}>{hero.name}</div>
                        <span style={{ fontSize: '10px', color: '#888' }}>{hero.universe}</span>
                        <button
                          onClick={() => toggleActiveHero(hero.id)}
                          style={{ position: 'absolute', top: '5px', right: '5px', background: 'transparent', border: 'none', color: '#e74c3c', cursor: 'pointer' }}
                        >
                          X
                        </button>
                      </>
                    ) : (
                      <span style={{ color: '#555', fontSize: '12px' }}>{getTranslation(lang, 'emptySlot')}</span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Active Synergies */}
            <div style={{
              margin: '15px 0 25px 0',
              padding: '12px 16px',
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid #333',
              borderRadius: '4px'
            }}>
              <div style={{ fontSize: '12px', color: '#ffea00', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '8px' }}>
                {getTranslation(lang, 'synergiesTitle')}
              </div>
              {(() => {
                const deployedHeroObjects = HEROES_DB.filter(h => activeTeam.includes(h.id));
                const activeCategoriesCount = deployedHeroObjects.reduce((acc, h) => {
                  acc[h.category] = (acc[h.category] || 0) + 1;
                  return acc;
                }, {});
                const activeTeamSynergies = SYNERGIES_DB.filter(syn => (activeCategoriesCount[syn.category] || 0) >= 2);

                if (activeTeamSynergies.length === 0) {
                  return <div style={{ fontSize: '11px', color: '#666' }}>{getTranslation(lang, 'noSynergies')}</div>;
                }
                return (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {activeTeamSynergies.map(syn => (
                      <div key={syn.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '13px', fontWeight: 'bold', color: '#2ecc71' }}>{getTranslation(lang, syn.key)}</span>
                        <span style={{ fontSize: '11px', color: '#aaa' }}>{getTranslation(lang, syn.descKey)}</span>
                      </div>
                    ))}
                  </div>
                );
              })()}
            </div>

            <h4 style={{ margin: '0 0 10px 0', fontSize: '13px' }}>{getTranslation(lang, 'reserves')}</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '10px' }}>
              {reservePage.items.map((hero) => {
                const isActive = activeTeam.includes(hero.id);
                return (
                  <div
                    key={hero.id}
                    onClick={() => toggleActiveHero(hero.id)}
                    style={{
                      padding: '10px',
                      background: isActive ? 'rgba(46, 204, 113, 0.1)' : 'rgba(255,255,255,0.01)',
                      border: isActive ? '2px solid #2ecc71' : '1px solid #333',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      textAlign: 'center'
                    }}
                  >
                    <div style={{ fontWeight: 'bold', fontSize: '13px' }}>{hero.name}</div>
                    <div style={{ fontSize: '10px', color: '#888', marginBottom: '6px' }}>{hero.universe}</div>
                    <span style={{ fontSize: '9px', padding: '1px 4px', background: isActive ? '#2ecc71' : '#555', color: '#fff', borderRadius: '2px' }}>
                      {isActive ? getTranslation(lang, 'deployed') : getTranslation(lang, 'standby')}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
          </>
          </HubWorkspaceFrame>
        )}

        {activeTab === 'collection' && (
          <div className="glass-panel" style={{ padding: '20px', borderRadius: '8px' }}>
            {isUniverseVisible('Cloud Meadow') && matchesMediaFilter('game') && <CloudMeadowGallery lang={lang} />}
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap' }}>
              <div>
                <h3 style={{ margin: '0 0 4px 0', fontSize: '18px', color: '#ffeb3b' }}>
                  {lang === 'fr' ? 'COLLECTION / ENCYCLOPEDIE' : 'COLLECTION / ENCYCLOPEDIA'}
                </h3>
                <div style={{ fontSize: '11px', color: '#aaa' }}>
                  {lang === 'fr' ? 'Vue claire de ce qui est debloque, stabilise et exploitable en combat.' : 'Clear view of what is unlocked, stabilized, and usable in battle.'}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {[
                  { label: lang === 'fr' ? 'Heros' : 'Heroes', value: `${collectionSummary.heroes}/${collectionSummary.totalHeroes}`, color: '#39c5bb' },
                  { label: lang === 'fr' ? 'Mondes' : 'Worlds', value: completedStages.length, color: '#2ecc71' },
                  { label: 'Passifs', value: collectionBonusCount, color: '#ffeb3b' },
                  { label: 'Rang', value: metaRank, color: '#ff8c00' }
                ].map(card => (
                  <div key={card.label} style={{ minWidth: '92px', padding: '8px 10px', background: `${card.color}12`, border: `1px solid ${card.color}55`, borderRadius: '4px' }}>
                    <div style={{ fontSize: '9px', color: '#aaa', textTransform: 'uppercase' }}>{card.label}</div>
                    <strong style={{ color: card.color, fontSize: '14px' }}>{card.value}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
              <div style={{ padding: '14px', border: '1px solid rgba(255,235,59,0.18)', background: 'rgba(255,235,59,0.04)', borderRadius: '5px' }}>
                <strong style={{ color: '#ffeb3b', fontSize: '11px', textTransform: 'uppercase' }}>
                  {lang === 'fr' ? 'Collections de franchise' : 'Franchise collections'}
                </strong>
                <div style={{ display: 'grid', gap: '8px', marginTop: '10px' }}>
                  {visibleCollectionProgress.length === 0 && (
                    <div style={{ padding: '9px', background: 'rgba(57,197,187,0.08)', border: '1px solid rgba(57,197,187,0.25)', borderRadius: '4px', color: '#9fc', fontSize: '10px', lineHeight: 1.35 }}>
                      {lang === 'fr'
                        ? 'Collections de Trames en reserve sous le protocole Socle Nexus.'
                        : 'Thread collections are held in reserve under the Nexus Core protocol.'}
                    </div>
                  )}
                  {visibleCollectionProgress.map(collection => {
                    const ratio = collection.total ? collection.completed / collection.total : 0;
                    const partialText = collection.hiddenCount > 0
                      ? (lang === 'fr' ? `${collection.hiddenCount} Trame(s) en reserve` : `${collection.hiddenCount} reserve Thread(s)`)
                      : mediaFilter !== 'all'
                        ? (lang === 'fr' ? `${collection.fullCompleted}/${collection.fullTotal} actifs hors filtre` : `${collection.fullCompleted}/${collection.fullTotal} active outside filter`)
                        : '';
                    return (
                      <div key={collection.id} style={{ padding: '9px', border: collection.complete ? '1px solid #2ecc71' : '1px solid rgba(255,255,255,0.08)', background: collection.complete ? 'rgba(46,204,113,0.06)' : 'rgba(0,0,0,0.16)', borderRadius: '4px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                          <span style={{ color: collection.complete ? '#2ecc71' : '#ddd', fontSize: '11px', fontWeight: 'bold' }}>{collection.title[lang]}</span>
                          <span style={{ color: '#ffeb3b', fontSize: '10px' }}>{collection.completed}/{collection.total}</span>
                        </div>
                        {partialText && (
                          <div style={{ fontSize: '9px', color: '#ff8c00', marginTop: '4px' }}>
                            {partialText}
                          </div>
                        )}
                        <div style={{ height: '4px', background: '#111', borderRadius: '4px', overflow: 'hidden', margin: '6px 0' }}>
                          <div style={{ width: `${Math.round(ratio * 100)}%`, height: '100%', background: collection.complete ? '#2ecc71' : '#ffeb3b' }} />
                        </div>
                        <div style={{ fontSize: '9px', color: '#aaa', lineHeight: 1.35 }}>{collection.bonus[lang]}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div style={{ padding: '14px', border: '1px solid rgba(57,197,187,0.2)', background: 'rgba(57,197,187,0.04)', borderRadius: '5px' }}>
                <strong style={{ color: '#39c5bb', fontSize: '11px', textTransform: 'uppercase' }}>
                  {lang === 'fr' ? 'Memoire unifiee' : 'Unified memory'}
                </strong>
                <div style={{ display: 'grid', gap: '8px', marginTop: '10px' }}>
                  {[
                    { label: lang === 'fr' ? 'Objectif suivant' : 'Next goal', value: nextProgressGoal, color: '#ffeb3b' },
                    { label: lang === 'fr' ? 'Niveaux heros total' : 'Total hero levels', value: totalHeroLevels, color: '#9b59b6' },
                    { label: lang === 'fr' ? 'Ancrage escouade' : 'Squad anchor', value: `${squadReadiness}% / ${squadGrade}`, color: '#2ecc71' },
                    { label: lang === 'fr' ? 'Resonance escouade' : 'Squad resonance', value: squadFocus, color: '#39c5bb' }
                  ].map(entry => (
                    <div key={entry.label} style={{ padding: '9px', background: `${entry.color}10`, border: `1px solid ${entry.color}44`, borderRadius: '4px' }}>
                      <div style={{ fontSize: '9px', color: '#aaa', textTransform: 'uppercase' }}>{entry.label}</div>
                      <div style={{ fontSize: '11px', color: '#fff', lineHeight: 1.35 }}>{entry.value}</div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '10px', maxHeight: '520px', overflowY: 'auto', paddingRight: '4px' }}>
              {visibleCollectionUniverses.length === 0 && (
                <div style={{ gridColumn: '1 / -1', padding: '18px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.18)', borderRadius: '5px', color: '#aaa', fontSize: '11px', lineHeight: 1.45 }}>
                  {lang === 'fr'
                    ? 'Aucun univers visible avec ce filtre. Change le filtre media ou consulte la Regulation A.R.C.A.'
                    : 'No universe is visible with this filter. Change the media filter or review A.R.C.A. Regulation.'}
                </div>
              )}
              {visibleCollectionUniverses.map(universe => {
                const lore = LORE_DB[universe];
                const stageId = UNIVERSE_TO_STAGE_ID[universe];
                const cleared = !stageId || completedStages.includes(stageId);
                const heroes = HEROES_DB.filter(hero => hero.universe === universe);
                const activeBosses = [
                  ...(ENEMIES_DB[universe]?.bosses || []),
                  ENEMIES_DB[universe]?.worldBoss
                ].filter(Boolean).filter(enemy => !isAssetDisabled('enemies', getEnemyAdminKey(universe, enemy)));
                const boss = activeBosses[activeBosses.length - 1] || activeBosses[0];
                const battleItems = getBattleItemsForUniverse(universe).filter(item => !isAssetDisabled('gear', item.id));
                return (
                  <button
                    key={universe}
                    type="button"
                    onClick={() => { openUniverseArchive(universe); sound.playSfx('coin'); }}
                    title={lang === 'fr' ? `Ouvre le dossier detaille de l univers ${universe}.` : `Open the detailed file for ${universe}.`}
                    style={{
                      padding: '12px',
                      border: cleared ? '1px solid rgba(46,204,113,0.35)' : '1px solid rgba(255,255,255,0.08)',
                      background: cleared ? 'rgba(46,204,113,0.05)' : 'rgba(0,0,0,0.18)',
                      borderRadius: '5px',
                      color: 'inherit',
                      textAlign: 'left',
                      fontFamily: 'inherit',
                      cursor: 'pointer'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', alignItems: 'center', marginBottom: '7px' }}>
                      <strong style={{ color: cleared ? '#2ecc71' : '#ddd', fontSize: '12px' }}>{lore.title[lang]}</strong>
                      <span style={{ fontSize: '8px', color: '#aaa', border: '1px solid #333', padding: '1px 5px', borderRadius: '3px' }}>{getMediaTypeLabel(lore.mediaType)}</span>
                    </div>
                    <div style={{ fontSize: '9px', color: cleared ? '#9dffba' : '#777', marginBottom: '8px' }}>
                      {cleared ? (lang === 'fr' ? 'STABILISE' : 'STABILIZED') : (lang === 'fr' ? 'A STABILISER' : 'TO STABILIZE')}
                    </div>
                    <div style={{ fontSize: '10px', color: '#aaa', lineHeight: 1.35, marginBottom: '8px' }}>
                      {heroes.length} {lang === 'fr' ? 'heros indexes' : 'indexed heroes'} | {boss ? boss.name : 'Boss ?'}
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '8px' }}>
                      {heroes.slice(0, 4).map(hero => (
                        <span key={hero.id} style={{ fontSize: '8px', color: '#fff', border: `1px solid ${hero.primaryColor}66`, background: `${hero.primaryColor}1a`, padding: '1px 5px', borderRadius: '3px' }}>{hero.name}</span>
                      ))}
                    </div>
                    <div style={{ display: 'grid', gap: '3px' }}>
                      {battleItems.map(item => (
                        <div key={item.id} style={{ fontSize: '8px', color: '#cfcfcf', lineHeight: 1.25, display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <img
                            src={getItemSpriteSrc(item)}
                            alt=""
                            onError={(event) => { event.currentTarget.style.display = 'none'; }}
                            style={{ width: '16px', height: '16px', objectFit: 'contain', imageRendering: 'pixelated' }}
                          />
                          <span style={{ color: item.color, fontWeight: 'bold' }}>{item.tier === 'ultimate' ? 'ULT' : item.tier === 'summon' ? 'PNJ' : 'ITEM'}</span> {item.name[lang]}
                        </div>
                      ))}
                    </div>
                    <div style={{ marginTop: '8px', fontSize: '8px', color: '#39c5bb', textTransform: 'uppercase' }}>
                      {lang === 'fr' ? 'Ouvrir dossier univers' : 'Open universe file'}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'cgGallery' && (
          <CgGallery
            lang={lang}
            initialArtworkId={galleryStart}
            unlockedHeroes={unlockedHeroes}
            hiddenUniverses={runtimeHiddenUniverses}
            disabledHeroIds={disabledAssets.heroes || []}
          />
        )}

        {/* Tab 4: Inventory & Equipment */}
        {activeTab === 'inventory' && (
          <HubWorkspaceFrame section="inventory" lang={lang} metrics={[{ label: lang === 'fr' ? 'Alliés recrutés' : 'Recruited allies', value: visibleUnlockedHeroes.length }, { label: lang === 'fr' ? 'Objets possédés' : 'Owned items', value: inventory.length }]}>
          <div className="hub-catalog-layout hub-logistics-layout" style={{ display: 'grid', gridTemplateColumns: '1.2fr 2.2fr', gap: '20px' }}>
            <div className="glass-panel hub-logistics-heroes-panel" style={{ padding: '15px' }}>
              <h3 className="hub-logistics-heading hub-logistics-choose-hero">{lang === 'fr' ? 'Choisir un héros' : 'Choose a hero'}</h3>
              <CatalogPagination {...getCatalogControlsProps('arsenalHeroes', lang === 'fr' ? 'Personnages à équiper' : 'Heroes to equip', getHeroCatalogFilters('arsenalHeroes'))} />
              <div className="hub-logistics-heroes">
                {arsenalHeroesPage.items.map(hero => (
                  <HubLogisticsHero key={hero.id} hero={hero} lang={lang} selected={hero.id === selectedHeroId} onSelect={() => setSelectedHeroId(hero.id)} />
                ))}
              </div>
            </div>
            <div className="glass-panel hub-logistics-equipment-panel" style={{ padding: '20px' }}>
              {selectedHero && (
                <>
                  <h3 className="hub-logistics-heading">{selectedHero.name} · {lang === 'fr' ? 'Équipement' : 'Equipment'}</h3>
                  <p className="hub-logistics-hint">{lang === 'fr' ? 'Sélectionnez un objet compatible pour équiper ce héros ou remplacer son équipement actuel.' : 'Select a compatible item to equip this hero or replace their current equipment.'}</p>
                  <div className="hub-logistics-nav">
                    <button type="button" className="hub-logistics-action" onClick={() => openHeroArsenal(selectedHero.id, 'roster')}>{lang === 'fr' ? 'Voir la résonance' : 'View resonance'}</button>
                    <button type="button" className="hub-logistics-action" onClick={() => openHeroArsenal(selectedHero.id, 'party')}>{lang === 'fr' ? 'Retour à la cellule' : 'Back to squad'}</button>
                  </div>
                  <div className="hub-logistics-slots">
                    <HubEquipmentSlot kind="gear" label={getTranslation(lang, 'weaponRelic')} lang={lang}
                      name={equippedGear[selectedHero.id] ? getEquippedGearName(equippedGear[selectedHero.id]) : null}
                      summary={selectedEquippedGear ? formatBoostText(selectedEquippedGear.boost) : null}
                      lore={selectedEquippedGear ? getGearLore(selectedEquippedGear) : null}
                      onUnequip={() => unequipItem(selectedHero.id)} />
                    <HubEquipmentSlot kind="event" label={getTranslation(lang, 'eventItem')} lang={lang}
                      name={selectedEquippedEvent?.name[lang]}
                      summary={selectedEquippedEvent?.desc?.[lang]}
                      lore={selectedEquippedEvent ? getEventLore(selectedEquippedEvent) : null}
                      onUnequip={() => unequipEventItem(selectedHero.id)} />
                  </div>

                  <h4 className="hub-logistics-section-title">{getTranslation(lang, 'inventoryTitle')}</h4>
                  <div className="hub-logistics-filters" role="group" aria-label={lang === 'fr' ? 'Famille d’objets' : 'Item category'}>
                    {inventoryGroups.map(group => (
                      <button key={group.id} type="button" aria-pressed={inventoryFilter === group.id}
                        onClick={() => { setInventoryFilter(group.id); updateCatalog('inventory', { page: 1 }); }}>
                        {group.label[lang]} ({group.count})
                      </button>
                    ))}
                  </div>
                  <CatalogPagination {...getCatalogControlsProps('inventory', lang === 'fr' ? 'Armurerie' : 'Armory', [{
                    id: 'status', label: lang === 'fr' ? 'Disponibilité' : 'Availability', value: catalogViews.inventory.status,
                    onChange: status => updateCatalog('inventory', { status }),
                    options: [{ value: 'all', label: lang === 'fr' ? 'Tout' : 'All' }, { value: 'compatible', label: lang === 'fr' ? 'Compatible avec ce héros' : 'Compatible with this hero' }, { value: 'available', label: lang === 'fr' ? 'Compatible et libre' : 'Compatible and free' }, { value: 'equipped', label: lang === 'fr' ? 'Déjà équipé' : 'Already equipped' }]
                  }])} />
                  {inventoryPage.total === 0 ? (
                    <HubLogisticsEmpty title={lang === 'fr' ? 'Aucun objet dans cette sélection' : 'No items in this selection'}
                      actionLabel={lang === 'fr' ? 'Afficher tout l’inventaire' : 'Show all inventory'}
                      onAction={() => { setInventoryFilter('all'); updateCatalog('inventory', { query: '', status: 'all', page: 1 }); }}>
                      {lang === 'fr' ? 'Retirez les filtres pour retrouver vos objets. Les reliques et objets événementiels acquis apparaîtront ici.' : 'Clear filters to find your items. Acquired relics and event items will appear here.'}
                    </HubLogisticsEmpty>
                  ) : (
                    <div className="hub-logistics-items">
                      {inventoryPage.items.filter(item => item.catalogKind === 'gear').map(item => {
                        const isEquippedElsewhere = Object.keys(equippedGear).some(id => equippedGear[id] === item.id);
                        const isEquippedOnSelf = equippedGear[selectedHero.id] === item.id;
                        return (
                          <HubLogisticsItem key={item.id} kind="gear" name={item.name[lang]} lang={lang}
                            meta={item.universe} effect={formatBoostText(item.boost)}
                            status={isEquippedOnSelf ? 'equipped' : isEquippedElsewhere ? 'assigned' : 'available'}
                            statusLabel={isEquippedOnSelf ? (lang === 'fr' ? 'Équipé sur ce héros' : 'Equipped on this hero') : isEquippedElsewhere ? (lang === 'fr' ? 'Équipé par un autre héros' : 'Equipped by another hero') : (lang === 'fr' ? 'Disponible' : 'Available')}
                            action={!isEquippedOnSelf && <button type="button" className="hub-logistics-action" onClick={() => equipItem(selectedHero.id, item.id)} disabled={isEquippedElsewhere}
                              aria-label={lang === 'fr' ? `${isEquippedElsewhere ? 'Déjà assigné' : 'Équiper'} : ${item.name[lang]}` : `${isEquippedElsewhere ? 'Already assigned' : 'Equip'}: ${item.name[lang]}`}>
                              {isEquippedElsewhere ? (lang === 'fr' ? 'Déjà assigné' : 'Already assigned') : equippedGear[selectedHero.id] ? (lang === 'fr' ? 'Remplacer la relique' : 'Replace relic') : getTranslation(lang, 'equipBtn')}
                            </button>}>
                            {!isEquippedOnSelf && <div className="gear-comparison" aria-label={lang === 'fr' ? 'Différence de bonus de relique' : 'Relic boost difference'}>
                              <small>{lang === 'fr' ? 'Par rapport à la relique équipée : ' : 'Compared with equipped relic: '}</small>
                              {compareGearBoosts(item, selectedEquippedGear).map(({ stat, delta }) => <span key={stat} data-change={delta > 0 ? 'gain' : delta < 0 ? 'loss' : 'same'}>{stat.toUpperCase()} {delta > 0 ? '+' : ''}{delta}</span>)}
                            </div>}
                            <details className="hub-logistics-lore"><summary>{lang === 'fr' ? 'Histoire de la relique' : 'Relic lore'}</summary><p>{getGearLore(item)}</p></details>
                          </HubLogisticsItem>
                        );
                      })}
                      {inventoryPage.items.filter(item => item.catalogKind === 'event').map(item => {
                        const matchesUniverse = item.id === EVENT_ITEMS_DB[selectedHero.universe]?.id;
                        const isEquippedOnSelf = equippedEventItems[selectedHero.id] === item.id;
                        return (
                          <HubLogisticsItem key={item.id} kind="event" name={item.name[lang]} lang={lang} effect={combatEventPreview(item, selectedHero, lang)}
                            status={isEquippedOnSelf ? 'equipped' : matchesUniverse ? 'available' : 'blocked'}
                            statusLabel={isEquippedOnSelf ? (lang === 'fr' ? 'Équipé sur ce héros' : 'Equipped on this hero') : matchesUniverse ? (lang === 'fr' ? 'Univers compatible' : 'Matching universe') : (lang === 'fr' ? 'Univers incompatible avec ce héros' : 'Universe does not match this hero')}
                            action={!isEquippedOnSelf && <button type="button" className="hub-logistics-action" onClick={() => equipEventItem(selectedHero.id, item.id)} disabled={!matchesUniverse}
                              aria-label={lang === 'fr' ? `${matchesUniverse ? 'Équiper' : 'Objet incompatible'} : ${item.name[lang]}` : `${matchesUniverse ? 'Equip' : 'Incompatible item'}: ${item.name[lang]}`}>
                              {!matchesUniverse ? (lang === 'fr' ? 'Univers incompatible' : 'Incompatible universe') : selectedEquippedEvent ? (lang === 'fr' ? 'Remplacer l’objet' : 'Replace item') : getTranslation(lang, 'equipBtn')}
                            </button>}>
                            <details className="hub-logistics-lore"><summary>{lang === 'fr' ? 'Histoire de l’objet' : 'Item lore'}</summary><p>{getEventLore(item)}</p></details>
                          </HubLogisticsItem>
                        );
                      })}
                      {inventoryPage.items.filter(item => item.catalogKind === 'nexus').map(item => (
                        <HubLogisticsItem key={item.id} kind="nexus" name={item.name[lang]} lang={lang} status="equipped" statusLabel="Nexus">
                          <p className="hub-logistics-effect">{item.desc[lang]}</p>
                        </HubLogisticsItem>
                      ))}
                    </div>
                  )}

                  <h4 className="hub-logistics-section-title" data-tone="fusion">{lang === 'fr' ? 'Noyau de fusion de reliques' : 'Relic fusion core'}</h4>
                  {(() => {
                    const counts = {};
                    inventory.forEach(invId => {
                      if (!invId.endsWith('_plus')) counts[invId] = (counts[invId] || 0) + 1;
                    });
                    const fusables = EQUIP_ITEMS_DB.filter(it => (
                      isGearContentPackVisible(it) && !isAssetDisabled('gear', it.id) && (counts[it.id] || 0) >= 3
                    ));
                    if (fusables.length === 0) return (
                      <HubLogisticsEmpty title={lang === 'fr' ? '3 exemplaires pour une fusion' : '3 copies for a fusion'}>
                        {lang === 'fr' ? 'Réunissez 3 exemplaires identiques d’une relique standard et 150 Or. La fusion consomme ces ressources et crée une relique + aux bonus doublés.' : 'Gather 3 identical copies of a standard relic and 150 Gold. Fusion consumes these resources and creates a + relic with doubled boosts.'}
                      </HubLogisticsEmpty>
                    );
                    return <div className="hub-logistics-fusions">{fusables.map(item => (
                      <HubRelicFusionCard key={item.id} name={item.name[lang]} copies={counts[item.id]} lang={lang}
                        canAfford={gold >= 150} balance={gold} cost={150} onFuse={() => handleFuseRelic(item.id)} />
                    ))}</div>;
                  })()}
                </>
              )}
            </div>
          </div>
          </HubWorkspaceFrame>
        )}

        {/* Tab 5: Event Shop */}
        {activeTab === 'shop' && (
          <HubWorkspaceFrame section="shop" lang={lang} metrics={[{ label: lang === 'fr' ? 'Or disponible' : 'Available gold', value: gold }, { label: lang === 'fr' ? 'Jetons événement' : 'Event tokens', value: eventTokens }]}>
          <div className="glass-panel hub-logistics-shop" style={{ padding: '20px' }}>
            <h3 className="hub-logistics-heading">{getTranslation(lang, 'tabShop')}</h3>
            <p className="hub-logistics-shop-intro">{lang === 'fr' ? 'Échangez vos jetons événement contre des reliques et des déclencheurs de combat liés à leur univers. Chaque achat rejoint votre inventaire.' : 'Exchange Event Tokens for relics and combat triggers tied to their universe. Each purchase is added to your inventory.'}</p>
            <CatalogPagination {...getCatalogControlsProps('shop', lang === 'fr' ? 'Boutique' : 'Shop', [
              {
                id: 'category', label: lang === 'fr' ? 'Type' : 'Type', value: catalogViews.shop.category,
                onChange: category => updateCatalog('shop', { category }),
                options: [{ value: 'all', label: lang === 'fr' ? 'Tout' : 'All' }, { value: 'gear', label: lang === 'fr' ? 'Reliques' : 'Relics' }, { value: 'event', label: lang === 'fr' ? 'Événements' : 'Events' }]
              },
              {
                id: 'status', label: lang === 'fr' ? 'Acquisition' : 'Ownership', value: catalogViews.shop.status,
                onChange: status => updateCatalog('shop', { status }),
                options: [{ value: 'all', label: lang === 'fr' ? 'Tout' : 'All' }, { value: 'unowned', label: lang === 'fr' ? 'Non possédé' : 'Not owned' }, { value: 'owned', label: lang === 'fr' ? 'Possédé' : 'Owned' }, { value: 'affordable', label: lang === 'fr' ? 'Achetable maintenant' : 'Affordable now' }]
              }
            ])} />
            <div className="hub-logistics-shop-grid">
              {shopPage.total === 0 && <HubLogisticsEmpty title={lang === 'fr' ? 'Aucun prototype disponible' : 'No prototypes available'}
                actionLabel={visibleEventShopItems.length ? (lang === 'fr' ? 'Réinitialiser les filtres' : 'Reset filters') : (lang === 'fr' ? 'Ouvrir la régulation' : 'Open regulation')}
                onAction={() => visibleEventShopItems.length ? updateCatalog('shop', { query: '', category: 'all', status: 'all', page: 1 }) : setActiveTab('admin')}>
                {lang === 'fr' ? (visibleEventShopItems.length ? 'Aucun résultat pour cette recherche. Réinitialisez les filtres pour retrouver la rotation disponible.' : 'Cette rotation ne contient aucun prototype. Consultez la régulation A.R.C.A. pour rouvrir des Trames et leur stock.') : (visibleEventShopItems.length ? 'No results for this search. Reset filters to see the available rotation.' : 'This rotation contains no prototypes. Review A.R.C.A. Regulation to reopen Threads and their stock.')}
              </HubLogisticsEmpty>}
              {shopPage.items.map(item => {
                const owned = inventory.includes(item.id);
                const visualUniverse = getShopItemUniverse(item);
                const accent = getShopItemAccent(item);
                const backdropSrc = visualUniverse ? getOpenAiBackdropSrc(visualUniverse, 'Smash') || getOpenAiBackdropSrc(visualUniverse, 'RPG') || getOpenAiBackdropSrc(visualUniverse, 'Tactics') : null;
                const canBuy = eventTokens >= item.tokenCost && !owned;
                return <HubShopCard key={item.id} item={item} lang={lang} owned={owned} canBuy={canBuy} balance={eventTokens}
                  accent={accent} universe={visualUniverse} mediaType={visualUniverse ? getMediaTypeLabel(LORE_DB[visualUniverse]?.mediaType) : 'Nexus'}
                  summary={getShopItemSummary(item)}
                  boost={item.isCombatEvent ? (EVENT_ITEMS_DB[item.universe]?.desc?.[lang] || (lang === 'fr' ? 'Déclencheur de combat' : 'Combat trigger')) : formatBoostText(item.boost || {})}
                  backdropSrc={backdropSrc} onBuy={() => buyShopItem(item)}
                  visual={<GearShopItemVisual item={item} lang={lang} accent={accent} fallbackGlyph={getShopItemGlyph(item)} />} />;
              })}
            </div>
          </div>
          </HubWorkspaceFrame>
        )}

        {/* Admin: Universe visibility controls */}
        {activeTab === 'admin' && (
          <HubWorkspaceFrame section="admin" lang={lang} metrics={[{ label: lang === 'fr' ? 'Trames actives' : 'Active Threads', value: visibleUniverseCount, tone: 'positive' }, { label: lang === 'fr' ? 'En réserve' : 'In reserve', value: hiddenUniverseCount }]}>
          <div className="glass-panel hub-archive-body hub-regulation-body" style={{ padding: '20px' }}>


            {developerToolsEnabled(import.meta.env.DEV, globalThis.location?.search) && <details className="hub-regulation-diagnostics">
              <summary>{lang === 'fr' ? 'Installation, progression et diagnostics' : 'Installation, progress and diagnostics'}</summary>
            <div
              data-dlc-installation-mode={installationSummary.mode}
              style={{ padding: '12px', marginBottom: '16px', border: '1px solid #697b85', borderRadius: '5px', color: '#cfd8dc', fontSize: '12px', lineHeight: 1.5 }}
            >
              <strong style={{ color: '#fff' }}>
                {lang === 'fr' ? 'DLC inclus dans cette version' : 'DLC included in this version'} : {installationSummary.installedCount}/{installationSummary.availableCount}
              </strong>
              <p style={{ margin: '5px 0 0' }}>
                {lang === 'fr'
                  ? 'Le jeu de base et sa campagne restent disponibles. Les packs absents conservent leur progression, leurs possessions et leur préférence de réserve ; utilise une version qui les inclut pour y jouer.'
                  : 'The base game and its campaign remain available. Absent packs retain their progress, possessions and reserve preference; use a version that includes them to play them.'}
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '10px', marginBottom: '16px' }}>
              <div style={{ padding: '10px', border: '1px solid #333', borderRadius: '4px', background: 'rgba(255,255,255,0.02)' }}>
                <div style={{ fontSize: '10px', color: '#888', textTransform: 'uppercase' }}>{lang === 'fr' ? 'Trames actives' : 'Active Threads'}</div>
                <strong style={{ color: '#2ecc71', fontSize: '20px' }}>{visibleUniverseCount}</strong>
              </div>
              <div style={{ padding: '10px', border: '1px solid #333', borderRadius: '4px', background: 'rgba(255,255,255,0.02)' }}>
                <div style={{ fontSize: '10px', color: '#888', textTransform: 'uppercase' }}>{lang === 'fr' ? 'Trames en reserve' : 'Reserve Threads'}</div>
                <strong style={{ color: '#e74c3c', fontSize: '20px' }}>{hiddenUniverseCount}</strong>
              </div>
              <div style={{ padding: '10px', border: '1px solid #333', borderRadius: '4px', background: 'rgba(255,255,255,0.02)' }}>
                <div style={{ fontSize: '10px', color: '#888', textTransform: 'uppercase' }}>{lang === 'fr' ? 'Campagne OC' : 'OC campaign'}</div>
                <strong style={{ color: '#39c5bb', fontSize: '20px' }}>{adminDiagnostics.storyOcStages}</strong>
              </div>
              <div style={{ padding: '10px', border: '1px solid #333', borderRadius: '4px', background: 'rgba(255,255,255,0.02)' }}>
                <div style={{ fontSize: '10px', color: '#888', textTransform: 'uppercase' }}>{lang === 'fr' ? 'Failles externes actives' : 'Active external rifts'}</div>
                <strong style={{ color: '#ffb15c', fontSize: '20px' }}>{adminDiagnostics.visibleDlcStages}</strong>
              </div>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
              gap: '12px',
              marginBottom: '16px'
            }}>
              <div style={{ padding: '12px', border: '1px solid rgba(57,197,187,0.24)', background: 'rgba(57,197,187,0.055)', borderRadius: '5px' }}>
                <div style={{ color: '#39c5bb', fontSize: '11px', textTransform: 'uppercase', fontWeight: 'bold', marginBottom: '8px' }}>
                  {lang === 'fr' ? 'Diagnostic acces jeu' : 'Game Access Diagnostic'}
                </div>
                <div style={{ display: 'grid', gap: '6px', fontSize: '10px', color: '#d8fffb', lineHeight: 1.35 }}>
                  <span>{lang === 'fr' ? 'Base OC' : 'OC base'}: {adminDiagnostics.ocHeroes} {lang === 'fr' ? 'heros' : 'heroes'} / {adminDiagnostics.ocEnemies} {lang === 'fr' ? 'menaces' : 'threats'} / {adminDiagnostics.ocItems} items.</span>
                  <span>{lang === 'fr' ? 'Missions visibles' : 'Visible missions'}: {adminDiagnostics.unlockedStages}/{adminDiagnostics.visibleStages} {lang === 'fr' ? 'jouables maintenant' : 'playable now'}.</span>
                  <span>{lang === 'fr' ? 'Separation histoire' : 'Story separation'}: {adminDiagnostics.storyOcStages} OC / {adminDiagnostics.visibleDlcStages} DLC {lang === 'fr' ? 'hors campagne' : 'outside campaign'}.</span>
                  <span>{lang === 'fr' ? 'Verrous actifs' : 'Active locks'}: {adminDiagnostics.lockedStages} {lang === 'fr' ? 'missions demandent progression/roster' : 'missions need progress/roster'}.</span>
                  <span>{lang === 'fr' ? 'Assets desactives' : 'Disabled assets'}: {adminDiagnostics.disabledAssets}.</span>
                </div>
              </div>
              <div style={{ padding: '12px', border: '1px solid rgba(255,235,59,0.2)', background: 'rgba(255,235,59,0.04)', borderRadius: '5px' }}>
                <div style={{ color: '#ffeb3b', fontSize: '11px', textTransform: 'uppercase', fontWeight: 'bold', marginBottom: '8px' }}>
                  {lang === 'fr' ? 'Modes et Trames' : 'Modes and Threads'}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '6px', marginBottom: '8px' }}>
                  {adminDiagnostics.modes.map(entry => (
                    <div key={entry.mode} style={{ padding: '7px', border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(0,0,0,0.18)', borderRadius: '4px' }}>
                      <div style={{ color: '#fff', fontSize: '10px', fontWeight: 'bold' }}>{entry.mode}</div>
                      <div style={{ color: entry.unlocked > 0 ? '#2ecc71' : '#ff8c00', fontSize: '9px' }}>{entry.unlocked}/{entry.visible} {lang === 'fr' ? 'jouables' : 'playable'}</div>
                    </div>
                  ))}
                </div>
                <div style={{ color: '#aaa', fontSize: '10px', lineHeight: 1.35 }}>
                  {lang === 'fr'
                    ? `Trames actives ${adminDiagnostics.dlcVisible}, Trames en reserve ${adminDiagnostics.dlcHidden}. Les collections et arcs ne montrent que les mondes ouverts et debloques.`
                    : `Active Threads ${adminDiagnostics.dlcVisible}, reserve Threads ${adminDiagnostics.dlcHidden}. Collections and arcs only show open, unlocked worlds.`}
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px', marginBottom: '16px' }}>
              <div style={{ padding: '12px', border: '1px solid rgba(255,177,92,0.24)', background: 'rgba(255,177,92,0.04)', borderRadius: '5px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', marginBottom: '8px', alignItems: 'center' }}>
                  <strong style={{ color: '#ffb15c', fontSize: '11px', textTransform: 'uppercase' }}>
                    {lang === 'fr' ? 'Trames en reserve ou verrouillees' : 'Reserve or locked Threads'}
                  </strong>
                  <span style={{ color: '#ffeb3b', fontSize: '10px' }}>{blockedCollectionUniverses.length}</span>
                </div>
                <div style={{ display: 'grid', gap: '6px', maxHeight: '170px', overflowY: 'auto', paddingRight: '4px' }}>
                  {blockedCollectionUniverses.slice(0, 18).map(entry => (
                    <div key={entry.universe} style={{ padding: '7px', border: '1px solid rgba(255,255,255,0.07)', background: 'rgba(0,0,0,0.18)', borderRadius: '4px' }}>
                      <b style={{ color: '#ddd', fontSize: '10px' }}>{entry.lore?.title?.[lang] || entry.universe}</b>
                      <div style={{ color: '#ffb15c', fontSize: '9px', lineHeight: 1.35, marginTop: '3px' }}>{entry.reasons.slice(0, 2).join(' / ')}</div>
                    </div>
                  ))}
                  {blockedCollectionUniverses.length === 0 && <span style={{ color: '#8dffb1', fontSize: '10px' }}>{lang === 'fr' ? 'Toutes les Trames autorisees sont ouvertes.' : 'All authorized Threads are open.'}</span>}
                </div>
              </div>
              <div style={{ padding: '12px', border: '1px solid rgba(57,197,187,0.22)', background: 'rgba(57,197,187,0.045)', borderRadius: '5px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', marginBottom: '8px', alignItems: 'center' }}>
                  <strong style={{ color: '#39c5bb', fontSize: '11px', textTransform: 'uppercase' }}>
                    {lang === 'fr' ? 'Trames a completer' : 'Threads requiring completion'}
                  </strong>
                  <span style={{ color: '#ffeb3b', fontSize: '10px' }}>{incompleteCollectionUniverses.length}</span>
                </div>
                <div style={{ display: 'grid', gap: '6px', maxHeight: '170px', overflowY: 'auto', paddingRight: '4px' }}>
                  {incompleteCollectionUniverses.slice(0, 18).map(entry => (
                    <div key={entry.universe} style={{ padding: '7px', border: '1px solid rgba(255,255,255,0.07)', background: 'rgba(0,0,0,0.18)', borderRadius: '4px' }}>
                      <b style={{ color: '#ddd', fontSize: '10px' }}>{entry.lore?.title?.[lang] || entry.universe}</b>
                      <div style={{ color: '#9fb6bb', fontSize: '9px', lineHeight: 1.35, marginTop: '3px' }}>
                        {entry.counts.heroes}H / {entry.counts.monsters}M / {entry.counts.bosses}B / {entry.counts.worldBoss}WB / {entry.counts.stages}S / {entry.counts.items}I / {entry.counts.event}E
                      </div>
                    </div>
                  ))}
                  {incompleteCollectionUniverses.length === 0 && <span style={{ color: '#8dffb1', fontSize: '10px' }}>{lang === 'fr' ? 'Toutes les Trames ouvertes respectent le standard A.R.C.A.' : 'All open Threads meet the A.R.C.A. standard.'}</span>}
                </div>
              </div>
            </div>

            </details>}

            <label className="hub-regulation-search" htmlFor="hub-regulation-search">{lang === 'fr' ? 'Rechercher une Trame' : 'Find a Thread'}</label>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '16px' }}>
              <input id="hub-regulation-search" type="search"
                value={adminUniverseSearch}
                onChange={(event) => setAdminUniverseSearch(event.target.value)}
                placeholder={lang === 'fr' ? 'Rechercher un univers...' : 'Search universe...'}
                style={{
                  flex: '1 1 220px',
                  minWidth: 0,
                  background: 'rgba(0,0,0,0.35)',
                  border: '1px solid #444',
                  color: '#fff',
                  padding: '9px 10px',
                  borderRadius: '4px',
                  fontFamily: '"Share Tech Mono", monospace'
                }}
              />
              <button onClick={hideAllDlcUniverses} className="btn-retro" title={lang === 'fr' ? 'Met les DLC inclus en reserve et conserve le jeu de base et sa campagne.' : 'Reserve included DLC and keep the base game and its campaign.'} style={{ fontSize: '11px', padding: '8px 12px', borderColor: '#39c5bb', color: '#39c5bb' }}>
                {lang === 'fr' ? 'SOCLE NEXUS' : 'NEXUS CORE'}
              </button>
              <button onClick={showAllDlcUniverses} className="btn-retro" title={lang === 'fr' ? 'Reactive les DLC inclus dans cette version.' : 'Reactivate DLC included in this version.'} style={{ fontSize: '11px', padding: '8px 12px', borderColor: '#2ecc71', color: '#2ecc71' }}>
                {lang === 'fr' ? 'OUVRIR LES TRAMES' : 'OPEN THREADS'}
              </button>
              <button onClick={showAllUniverses} className="btn-retro" title={lang === 'fr' ? 'Reactive les univers inclus ; conserve les preferences des packs absents.' : 'Reactivate included universes; keep preferences for absent packs.'} style={{ fontSize: '11px', padding: '8px 12px', borderColor: '#777', color: '#ddd' }}>
                {lang === 'fr' ? 'TOUT AFFICHER' : 'SHOW ALL'}
              </button>
              {['game', 'movie', 'series', 'manga', 'music'].map(mediaType => {
                const targets = getMediaTypeTargets(mediaType);
                const hiddenCount = getMediaTypeHiddenCount(mediaType);
                const allHidden = targets.length > 0 && hiddenCount === targets.length;
                return (
                  <button
                    key={mediaType}
                    onClick={() => allHidden ? showUniversesByMediaType(mediaType) : hideUniversesByMediaType(mediaType)}
                    className="btn-retro"
                    title={allHidden
                      ? (lang === 'fr' ? `Reactive tous les univers ${getMediaTypeLabel(mediaType)}.` : `Reactivate all ${getMediaTypeLabel(mediaType)} universes.`)
                      : (lang === 'fr' ? `Masque tous les univers ${getMediaTypeLabel(mediaType)}.` : `Hide all ${getMediaTypeLabel(mediaType)} universes.`)}
                    style={{
                      fontSize: '10px',
                      padding: '8px 10px',
                      borderColor: allHidden ? '#2ecc71' : '#555',
                      color: allHidden ? '#2ecc71' : '#bbb'
                    }}
                  >
                    {allHidden ? (lang === 'fr' ? 'AFFICHER ' : 'SHOW ') : (lang === 'fr' ? 'MASQUER ' : 'HIDE ')}
                    {getMediaTypeLabel(mediaType).toUpperCase()} ({hiddenCount}/{targets.length})
                  </button>
                );
              })}
            </div>

            <div className="arca-regulation-list" style={{ maxHeight: '58vh', overflowY: 'auto', paddingRight: '4px' }}>
              {adminUniverseRows.map(row => {
                const isOpen = Boolean(expandedAdminUniverses[row.universe]);
                const renderAssetRow = ({ key, title, subtitle, hidden, onToggle, spriteInfo }) => (
                  <div key={key} className="arca-regulation-asset-row" style={{
                    padding: '7px 8px',
                    border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius: '4px',
                    background: hidden ? 'rgba(231,76,60,0.08)' : 'rgba(255,255,255,0.025)'
                  }}>
                    <div className="arca-regulation-asset-copy">
                      <div className="arca-regulation-asset-title" style={{ fontSize: '11px', color: hidden ? '#ffb3aa' : '#ddd' }}>{title}</div>
                      <div className="arca-regulation-asset-subtitle" style={{ fontSize: '9px', color: '#777' }}>{subtitle}</div>
                    </div>
                    <button onClick={onToggle} className="btn-retro" title={hidden ? (lang === 'fr' ? 'Reactive cet element dans l application.' : 'Reactivate this element in the app.') : (lang === 'fr' ? 'Masque cet element sans supprimer ses donnees.' : 'Hide this element without deleting its data.')} style={assetToggleStyle(hidden)}>
                      {hidden ? (lang === 'fr' ? 'ACTIVER' : 'ENABLE') : (lang === 'fr' ? 'MASQUER' : 'DISABLE')}
                    </button>
                    {developerToolsEnabled(import.meta.env.DEV, globalThis.location?.search) && spriteInfo ? (
                      <button
                        type="button"
                        title={spriteInfo.reviewRejected ? (lang === 'fr' ? 'Archive de sprite non conforme — revue administrateur uniquement' : 'Rejected sprite archive — administrator review only') : spriteInfo.ready ? (lang === 'fr' ? 'Sprite OpenAI disponible' : 'OpenAI sprite available') : (lang === 'fr' ? 'Pas encore de sprite OpenAI' : 'No OpenAI sprite yet')}
                        aria-haspopup="dialog"
                        aria-label={`${lang === 'fr' ? 'Afficher l image IA de' : 'Show AI image for'} ${title}`}
                        onClick={() => openSpritePreview(spriteInfo, title, subtitle)}
                        disabled={!spriteInfo.ready}
                        style={spriteButtonStyle(spriteInfo.ready)}
                      >
                        {spriteInfo.reviewRejected ? 'OLD' : 'IA'}
                      </button>
                    ) : <span style={{ width: '24px' }} />}
                  </div>
                );
                const sectionStyle = {
                  marginTop: '8px'
                };
                return (
                  <div
                    key={row.universe}
                    className="arca-regulation-universe"
                    data-dlc-pack={getDlcManifest(row.universe)?.id}
                    data-pack-installed={row.installed ? 'true' : 'false'}
                    style={{
                      padding: '10px 12px',
                      borderRadius: '4px',
                      border: `1px solid ${row.hidden ? 'rgba(231,76,60,0.45)' : 'rgba(57,197,187,0.28)'}`,
                      background: row.hidden ? 'rgba(231,76,60,0.07)' : 'rgba(57,197,187,0.04)'
                    }}
                  >
                    <div className="arca-regulation-universe-header">
                      <button
                        onClick={() => toggleAdminUniverseOpen(row.universe)}
                        disabled={!row.installed}
                        className="btn-retro"
                        title={isOpen ? (lang === 'fr' ? 'Referme les details de cet univers.' : 'Collapse this universe details.') : (lang === 'fr' ? 'Ouvre les details admin de cet univers.' : 'Expand this universe admin details.')}
                        style={{ fontSize: '11px', padding: '5px 8px', minWidth: '34px', borderColor: isOpen ? '#39c5bb' : '#444', color: isOpen ? '#39c5bb' : '#aaa' }}
                      >
                        {isOpen ? 'v' : '>'}
                      </button>
                      <div className="arca-regulation-universe-title">
                        <div style={{ fontSize: '13px', fontWeight: 'bold', color: row.hidden ? '#ffb3aa' : '#d8fffb' }}>{row.lore?.title?.[lang] || row.universe}</div>
                        <div style={{ fontSize: '10px', color: '#888', textTransform: 'uppercase' }}>
                          {row.universe} - {row.baseGame
                            ? (lang === 'fr' ? 'SOCLE NEXUS' : 'NEXUS CORE')
                            : row.originalCampaign
                              ? (lang === 'fr' ? 'CAMPAGNE PRINCIPALE' : 'MAIN CAMPAIGN')
                              : `${lang === 'fr' ? 'TRAME EXTERNE' : 'EXTERNAL THREAD'}${row.installed ? ` - ${getMediaTypeLabel(row.lore?.mediaType)}` : ''}`}
                        </div>
                      </div>
                      {row.installed ? <div className="arca-regulation-universe-stats" style={{ fontSize: '10px', color: '#aaa' }}>
                        <span>{row.heroes.length} {lang === 'fr' ? 'heros' : 'heroes'}</span>
                        <span>{row.enemyCount} {lang === 'fr' ? 'ennemis' : 'enemies'}</span>
                        <span>{row.gearCount} gear</span>
                        <span>{row.stageCount} stages</span>
                        {row.disabledCount > 0 && <span style={{ color: '#e74c3c' }}>{row.disabledCount} off</span>}
                        <span style={{ color: '#39c5bb', fontWeight: 'bold' }}>IA {row.spriteReadyCount}/{row.spriteTotalCount}</span>
                      </div> : <span style={{ color: '#aeb8bd', fontSize: '10px' }}>
                        {row.hidden
                          ? (lang === 'fr' ? 'Preference conservee : en reserve' : 'Saved preference: in reserve')
                          : (lang === 'fr' ? 'Preference conservee : actif au retour' : 'Saved preference: active when restored')}
                      </span>}
                      {!row.installed ? (
                        <span style={{ fontSize: '10px', padding: '7px 10px', color: '#aeb8bd', border: '1px solid #697b85', borderRadius: '4px' }}>
                          {lang === 'fr' ? 'NON INCLUS' : 'NOT INCLUDED'}
                        </span>
                      ) : row.baseGame ? (
                        <span
                          title={lang === 'fr' ? 'Le Nexus est le contenu OC de base: il reste actif, seuls ses assets peuvent etre controles.' : 'The Nexus is base OC content: it remains active, only its assets can be controlled.'}
                          style={{ fontSize: '10px', padding: '7px 10px', minWidth: '110px', textAlign: 'center', border: '1px solid #39c5bb', color: '#39c5bb', borderRadius: '4px' }}
                        >
                          {lang === 'fr' ? 'SOCLE OC' : 'OC CORE'}
                        </span>
                      ) : (
                        <button
                          onClick={() => setUniverseHidden(row.universe, !row.hidden)}
                          className="btn-retro"
                          title={row.hidden
                            ? (lang === 'fr' ? 'Reactive ce DLC dans les missions, collections, portails et boutiques.' : 'Reactivate this DLC in missions, collections, portals, and shops.')
                            : (lang === 'fr' ? 'Masque ce DLC dans les missions, collections, portails et boutiques.' : 'Hide this DLC from missions, collections, portals, and shops.')}
                          style={{
                            fontSize: '10px',
                            padding: '7px 10px',
                            minWidth: '110px',
                            borderColor: row.hidden ? '#2ecc71' : '#e74c3c',
                            color: row.hidden ? '#2ecc71' : '#e74c3c'
                          }}
                        >
                          {row.hidden
                            ? (lang === 'fr' ? 'OUVRIR TRAME' : 'OPEN THREAD')
                            : (lang === 'fr' ? 'METTRE EN RESERVE' : 'MOVE TO RESERVE')}
                        </button>
                      )}
                    </div>

                    {isOpen && row.installed && (
                      <div className="arca-regulation-universe-details" style={{ marginTop: '10px', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '10px' }}>
                        <details open>
                          <summary style={{ color: '#39c5bb', fontSize: '11px', cursor: 'pointer' }}>{lang === 'fr' ? 'Heros' : 'Heroes'} ({row.heroes.length})</summary>
                          <div className="arca-regulation-asset-grid" style={sectionStyle}>
                            {row.heroes.map(hero => {
                              const spriteInfo = getHeroSpriteInfo(hero);
                              return renderAssetRow({
                                key: hero.id,
                                title: hero.name,
                                subtitle: `${hero.id} - ${hero.category}`,
                                hidden: isAssetDisabled('heroes', hero.id),
                                onToggle: () => setAssetDisabled('heroes', hero.id, !isAssetDisabled('heroes', hero.id)),
                                spriteInfo
                              });
                            })}
                          </div>
                        </details>
                        <details>
                          <summary style={{ color: '#e74c3c', fontSize: '11px', cursor: 'pointer', marginTop: '10px' }}>{lang === 'fr' ? 'Ennemis et boss' : 'Enemies and bosses'} ({row.enemies.length})</summary>
                          <div className="arca-regulation-asset-grid" style={sectionStyle}>
                            {row.enemies.map(enemy => {
                              const key = getEnemyAdminKey(row.universe, enemy);
                              const spriteInfo = getEnemySpriteInfo(enemy, row.universe);
                              return renderAssetRow({
                                key,
                                title: enemy.name,
                                subtitle: `${enemy.adminType} - HP ${enemy.hp || '?'}`,
                                hidden: isAssetDisabled('enemies', key),
                                onToggle: () => setAssetDisabled('enemies', key, !isAssetDisabled('enemies', key)),
                                spriteInfo
                              });
                            })}
                          </div>
                        </details>
                        <details>
                          <summary style={{ color: '#ffeb3b', fontSize: '11px', cursor: 'pointer', marginTop: '10px' }}>Gear / shop ({row.gear.length})</summary>
                          <div className="arca-regulation-asset-grid" style={sectionStyle}>
                            {row.gear.map(item => renderAssetRow({
                              key: item.id,
                              title: item.name?.[lang] || item.id,
                              subtitle: item.isBattleItem ? `${item.tier} - ${item.role}` : item.isCombatEvent ? 'event item' : formatBoostText(item.boost || {}),
                              hidden: isAssetDisabled('gear', item.id),
                              onToggle: () => setAssetDisabled('gear', item.id, !isAssetDisabled('gear', item.id)),
                              spriteInfo: getItemSpriteInfo(item)
                            }))}
                          </div>
                        </details>
                        <details>
                          <summary style={{ color: '#9b59b6', fontSize: '11px', cursor: 'pointer', marginTop: '10px' }}>Stages ({row.stages.length})</summary>
                          <div className="arca-regulation-asset-grid" style={sectionStyle}>
                            {row.stages.map(stage => {
                              const key = getStageAdminKey(stage);
                              const nonCombatDetails = getNonCombatStageDetails(stage, lang);
                              return renderAssetRow({
                                key,
                                title: stage.displayName?.[lang] || stage.name,
                                subtitle: nonCombatDetails
                                  ? `#${stage.id} - ${lang === 'fr' ? 'Epreuve' : 'Trial'}: ${nonCombatDetails.title} - ${lang === 'fr' ? 'Objectif' : 'Objective'}: ${nonCombatDetails.objective}`
                                  : `#${stage.id} - ${stage.mode} - ${stage.bossName}`,
                                hidden: isAssetDisabled('stages', key),
                                onToggle: () => setAssetDisabled('stages', key, !isAssetDisabled('stages', key)),
                                spriteInfo: { ready: false, src: '' }
                              });
                            })}
                          </div>
                        </details>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          </HubWorkspaceFrame>
        )}

        {selectedUniverseArchive && (
          <UniverseArchiveReader
            archive={selectedUniverseArchive}
            lang={lang}
            section={universeArchiveSection}
            onSectionChange={setUniverseArchiveSection}
            onClose={closeUniverseArchive}
            universes={codexUniverseKeys}
            onUniverseChange={setSelectedCollectionUniverse}
            unlockedHeroes={unlockedHeroes}
            heroLevels={heroLevels}
            completedStages={completedStages}
            inventory={inventory}
            presentation={{
              getHeroStats, getEnemySpriteInfo, formatBoostText, getGearLore, getEventLore,
              getNonCombatStageDetails, getRiftDossierArtSrc, getRichBreachBrief,
              iconSrc: getFeaturedUniverseIconSrc(selectedUniverseArchive.universe),
              mediaLabel: getMediaTypeLabel(selectedUniverseArchive.lore?.mediaType),
              isOriginal: selectedUniverseArchive.lore?.isOriginal || OC_DLC_UNIVERSE_KEYS.includes(selectedUniverseArchive.universe) || selectedUniverseArchive.universe === 'Nexus de Convergence'
            }}
          />
        )}

        <RegulationImagePreview
          preview={spritePreview}
          onClose={() => setSpritePreview(null)}
          lang={lang}
        />

        {/* Tab 6: Codex & Lore */}
        {activeTab === 'codex' && (
          <HubWorkspaceFrame section="codex" lang={lang} metrics={[{ label: lang === 'fr' ? 'Univers consultables' : 'Available universes', value: codexUniverseKeys.length }]}>
          <div className="glass-panel hub-archive-body" style={{ padding: '20px' }}>


            <nav className="hub-codex-navigation" aria-label={lang === 'fr' ? 'Rubriques des Archives' : 'Archive sections'}>
              {[
                { id: 'canon', label: { fr: 'Canon', en: 'Canon' } },
                { id: 'universes', label: { fr: 'Univers', en: 'Universes' } },
                { id: 'groups', label: { fr: 'Groupes', en: 'Groups' } },
                { id: 'characters', label: { fr: 'Personnages', en: 'Characters' } },
                { id: 'fusions', label: { fr: 'Fusions', en: 'Fusions' } }
              ].map(view => (
                <button
                  key={view.id}
                  type="button"
                  aria-pressed={codexView === view.id}
                  onClick={() => { setCodexView(view.id); sound.playSfx('click'); }}
                  className={`btn-retro ${codexView === view.id ? 'active-tab' : ''}`}
                  title={lang === 'fr' ? `Affiche la section Codex: ${view.label.fr}.` : `Show Codex section: ${view.label.en}.`}
                  style={{
                    fontSize: '10px',
                    padding: '6px 10px',
                    borderColor: codexView === view.id ? '#ffeb3b' : '#444',
                    color: codexView === view.id ? '#ffeb3b' : '#aaa'
                  }}
                >
                  {view.label[lang]}
                </button>
              ))}
            </nav>

            <div style={{ display: codexView === 'canon' ? 'block' : 'none', marginBottom: '16px' }}>
              <div style={{ fontSize: '11px', color: '#39c5bb', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '8px' }}>
                {lang === 'fr' ? 'Canon du Nexus' : 'Nexus canon'}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '10px' }}>
                {CORE_CODEX_ENTRIES.map(entry => (
                  <details className="codex-record" key={entry.id} style={{
                    padding: '12px',
                    border: '1px solid rgba(57,197,187,0.25)',
                    background: 'linear-gradient(135deg, rgba(57,197,187,0.08), rgba(155,89,182,0.05))',
                    borderRadius: '6px',
                    minHeight: '118px'
                  }}>
                    <summary style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', alignItems: 'flex-start', marginBottom: '6px' }}>
                      <strong style={{ color: '#ffeb3b', fontSize: '12px' }}>{entry.title[lang]}</strong>
                      <span style={{ color: '#39c5bb', fontSize: '8px', textTransform: 'uppercase', border: '1px solid rgba(57,197,187,0.35)', padding: '2px 5px', borderRadius: '3px' }}>
                        {entry.category[lang]}
                      </span>
                    </summary>
                    <div style={{ color: '#d8d8d8', fontSize: '10px', lineHeight: 1.45 }}>
                      {entry.desc[lang]}
                    </div>
                  </details>
                ))}
              </div>
            </div>

            <div style={{ display: codexView === 'canon' ? 'block' : 'none', marginBottom: '16px' }}>
              <div style={{ fontSize: '11px', color: '#ff8c00', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '8px' }}>
                {lang === 'fr' ? 'Arc narratif principal' : 'Main story arc'}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '8px' }}>
                {ocCampaignUi.acts.map(({ act, unlocked: visible, complete, awaitingEnding, completedCount, totalCount }) => {
                  return (
                    <div className="hub-codex-card" key={act.id} data-codex-act={act.id} data-act-status={complete ? 'complete' : awaitingEnding ? 'ending-choice' : visible ? 'available' : 'locked'} style={{
                      padding: '10px',
                      border: visible ? '1px solid rgba(255,140,0,0.35)' : '1px dashed #333',
                      background: visible ? 'rgba(255,140,0,0.05)' : 'rgba(0,0,0,0.2)',
                      borderRadius: '4px',
                      opacity: visible ? 1 : 0.45
                    }}>
                      <div style={{ color: visible ? '#ff8c00' : '#666', fontSize: '10px', fontWeight: 'bold', marginBottom: '5px' }}>
                        {visible ? act.title[lang] : (lang === 'fr' ? 'Archive verrouillee' : 'Locked archive')}
                      </div>
                      <div style={{ color: visible ? '#ccc' : '#555', fontSize: '10px', lineHeight: 1.35 }}>
                        {visible ? getLocalizedText(act.summary, lang) : (lang === 'fr' ? 'Termine les operations OC precedentes pour restaurer cette memoire. Les failles annexes ne la debloquent pas.' : 'Complete the preceding OC operations to restore this memory. Side rifts do not unlock it.')}
                      </div>
                      {visible && <div style={{ color: complete ? '#2ecc71' : '#ffcf70', fontSize: '9px', marginTop: '7px' }}>{completedCount}/{totalCount} {lang === 'fr' ? 'operations' : 'operations'} / {complete ? (lang === 'fr' ? 'ACTE STABILISE' : 'ACT STABILIZED') : awaitingEnding ? (lang === 'fr' ? 'CONCLUSION A CHOISIR' : 'CONCLUSION TO CHOOSE') : (lang === 'fr' ? 'EN COURS' : 'IN PROGRESS')}</div>}
                      {complete && <p style={{ color: '#a6c7b1', fontSize: '10px' }}>{getLocalizedText(act.conclusion, lang)}</p>}
                    </div>
                  );
                })}
              </div>
            </div>

            <details style={{ display: codexView === 'canon' ? 'block' : 'none', marginBottom: '16px' }}>
              <summary style={{ color: '#8fb4c5', cursor: 'pointer', fontSize: '11px' }}>{lang === 'fr' ? 'Chronologie annexe du reseau — hors progression OC' : 'Side network timeline — outside OC progression'}</summary>
              <p style={{ color: '#aaa', fontSize: '10px' }}>{lang === 'fr' ? 'Archives historiques de l exploration multiverselle : ces jalons utilisent le total des failles stabilisees. Ils ne debloquent aucun acte OC et ne constituent pas la fin de la campagne.' : 'Historical multiverse exploration archives: these milestones use total stabilized rifts. They unlock no OC act and do not mark campaign completion.'}</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '8px' }}>
              {timelineProgress.map(entry => (
                <div className="hub-codex-card" key={entry.id} style={{
                  padding: '10px',
                  border: entry.active ? '1px solid rgba(57,197,187,0.45)' : '1px dashed #333',
                  background: entry.active ? 'rgba(57,197,187,0.06)' : 'rgba(0,0,0,0.2)',
                  borderRadius: '4px',
                  opacity: 1
                }}>
                  <div style={{ fontSize: '10px', color: entry.active ? '#39c5bb' : '#777', fontWeight: 'bold', marginBottom: '5px' }}>
                    {entry.title[lang]} {entry.active ? '' : `(${entry.unlockClears})`}
                  </div>
                  <div style={{ fontSize: '10px', color: entry.active ? '#ccc' : '#b9c7d2', lineHeight: 1.35 }}>
                    {entry.text[lang]}
                  </div>
                </div>
              ))}
              </div>
            </details>

            {codexView === 'groups' && (
              <HubCodexRecords id="codex-groups" title={lang === 'fr' ? 'Arcs de groupe' : 'Group arcs'} lang={lang} records={arcProgress}>
                {arc => (
                  <div className="hub-codex-card" key={arc.id} style={{ padding: '13px', border: `1px solid ${arc.color}55`, background: `${arc.color}10`, borderRadius: '5px' }}>
                    <strong style={{ color: arc.color, fontSize: '12px' }}>{arc.title[lang]}</strong>
                    <p style={{ color: '#ccc', fontSize: '10px', lineHeight: 1.4 }}>{arc.intro?.[lang] || arc.premise[lang]}</p>
                    <div style={{ display: 'grid', gap: '4px' }}>
                      {(arc.missions || []).slice(0, 3).map((mission, idx) => (
                        <span key={`${arc.id}-codex-${idx}`} style={{ color: '#d8d8d8', fontSize: '9px' }}>{idx + 1}. {mission[lang]}</span>
                      ))}
                    </div>
                    <div style={{ color: '#ffeb3b', fontSize: '9px', marginTop: '7px' }}>{arc.outro?.[lang]}</div>
                  </div>
                )}
              </HubCodexRecords>
            )}

            {codexView === 'characters' && (
              <HubCodexRecords id="codex-characters" title={lang === 'fr' ? 'Arcs personnels' : 'Personal arcs'} lang={lang} records={CHARACTER_NARRATIVE_ARCS.filter(isNarrativeArcAvailable)}>
                {arc => {
                  const hero = HEROES_DB.find(item => item.id === arc.heroId);
                  const heroUnlocked = Boolean(hero && unlockedHeroes.includes(hero.id));
                  const heroLevel = hero ? (heroLevels[hero.id] || 1) : 0;
                  const requiredLevel = getPersonalArcLevelRequirement(arc);
                  const requiredClears = arc.unlock?.type === 'clears' ? arc.unlock.value : 0;
                  const characterArcReady = heroUnlocked && heroLevel >= requiredLevel && completedStages.length >= requiredClears;
                  return (
                    <div className="hub-codex-card" key={arc.id} style={{ padding: '13px', border: characterArcReady ? '1px solid #2ecc71' : '1px solid rgba(57,197,187,0.28)', background: characterArcReady ? 'rgba(46,204,113,0.06)' : 'rgba(57,197,187,0.06)', borderRadius: '5px' }}>
                      <strong style={{ color: '#39c5bb', fontSize: '12px' }}>{arc.title[lang]}{hero ? ` / ${hero.name}` : ''}</strong>
                      <div style={{ color: characterArcReady ? '#2ecc71' : '#888', fontSize: '9px', marginTop: '5px' }}>
                        {characterArcReady
                          ? (lang === 'fr' ? 'Arc pret pour une mission personnelle.' : 'Arc ready for a personal mission.')
                          : heroUnlocked
                            ? (lang === 'fr'
                              ? `Resonance requise: niveau ${heroLevel}/${requiredLevel}${requiredClears ? `, ${Math.min(completedStages.length, requiredClears)}/${requiredClears} breches` : ''}.`
                              : `Required resonance: level ${heroLevel}/${requiredLevel}${requiredClears ? `, ${Math.min(completedStages.length, requiredClears)}/${requiredClears} breaches` : ''}.`)
                            : (lang === 'fr' ? 'Heros non recrute.' : 'Hero not recruited.')}
                      </div>
                      <p style={{ color: '#ccc', fontSize: '10px', lineHeight: 1.4 }}>{arc.intro[lang]}</p>
                      <div style={{ display: 'grid', gap: '4px' }}>
                        {arc.missions.map((mission, idx) => (
                          <span key={`${arc.id}-mission-${idx}`} style={{ color: '#d8d8d8', fontSize: '9px' }}>{idx + 1}. {mission[lang]}</span>
                        ))}
                      </div>
                      <div style={{ color: '#ffeb3b', fontSize: '9px', marginTop: '7px' }}>{arc.reward[lang]}</div>
                    </div>
                  );
                }}
              </HubCodexRecords>
            )}

            {codexView === 'fusions' && (
              <HubCodexRecords id="codex-fusions" title={lang === 'fr' ? 'Fusions et arcs univers' : 'Fusions and universe arcs'} lang={lang} records={[
                  ...FUSION_MISSIONS.filter(entry => {
                    const stage = ADMIN_VISIBLE_STAGES.find(item => item.fusionMission?.id === entry.id);
                    return stage ? isStageUnlocked(stage) : false;
                  }),
                  ...UNIVERSE_NARRATIVE_ARCS.filter(isNarrativeArcAvailable)
                ]}>
                {entry => {
                  const rewardId = entry.itemId;
                  const rewardOwned = rewardId ? inventory.includes(rewardId) : false;
                  const unlockClears = entry.unlockClears || 0;
                  const unlocked = completedStages.length >= unlockClears;
                  return (
                    <div className="hub-codex-card" key={entry.id} style={{ padding: '13px', border: '1px solid rgba(255,140,0,0.3)', background: 'rgba(255,140,0,0.06)', borderRadius: '5px' }}>
                      <strong style={{ color: '#ff8c00', fontSize: '12px' }}>{entry.title[lang]}</strong>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', margin: '6px 0' }}>
                        <span style={{ color: '#fff', fontSize: '9px', border: '1px solid rgba(255,255,255,0.12)', padding: '2px 5px' }}>{entry.mode || (lang === 'fr' ? 'Arc univers' : 'Universe arc')}</span>
                        <span style={{ color: unlocked ? '#2ecc71' : '#ffea00', fontSize: '9px', border: '1px solid rgba(255,255,255,0.12)', padding: '2px 5px' }}>
                          {unlocked ? (lang === 'fr' ? 'Disponible' : 'Available') : `${completedStages.length}/${unlockClears}`}
                        </span>
                        {rewardId && (
                          <span style={{ color: rewardOwned ? '#2ecc71' : '#aaa', fontSize: '9px', border: '1px solid rgba(255,255,255,0.12)', padding: '2px 5px' }}>
                            {rewardOwned ? (lang === 'fr' ? 'Trace obtenue' : 'Trace sealed') : (lang === 'fr' ? 'Trace a sceller' : 'Trace unsealed')}
                          </span>
                        )}
                      </div>
                      <div style={{ color: '#aaa', fontSize: '9px', margin: '5px 0' }}>{entry.universes.join(' / ')}</div>
                      <p style={{ color: '#ccc', fontSize: '10px', lineHeight: 1.4 }}>{entry.intro?.[lang] || entry.decor?.[lang]}</p>
                      {entry.missions && entry.missions.map((mission, idx) => (
                        <div key={`${entry.id}-mission-${idx}`} style={{ color: '#d8d8d8', fontSize: '9px', marginTop: '3px' }}>{idx + 1}. {mission[lang]}</div>
                      ))}
                      {entry.enemies && <div style={{ color: '#ffb15c', fontSize: '9px', marginTop: '6px' }}>{entry.enemies[lang]}</div>}
                      <div style={{ color: '#ffeb3b', fontSize: '9px', marginTop: '7px' }}>{entry.reward?.[lang] || entry.item?.[lang]}</div>
                    </div>
                  );
                }}
              </HubCodexRecords>
            )}

            {codexView === 'universes' && (
              <section aria-label={lang === 'fr' ? 'Dossiers des univers' : 'Universe dossiers'}>
                <div style={{ color: '#a9c8d5', fontSize: '.875rem', marginBottom: '10px' }}>
                  {lang === 'fr'
                    ? `${codexUniverseKeys.length} univers consultables. Recherche un titre ou un mot du récit en français ou en anglais.`
                    : `${codexUniverseKeys.length} available universes. Search by title or a word from the story in English or French.`}
                </div>
                <HubCodexRecords id="codex-universes" title={lang === 'fr' ? 'Univers accessibles' : 'Available universes'} lang={lang}
                  records={codexUniverseKeys.map(universe => ({ universe, title: LORE_DB[universe].title, desc: LORE_DB[universe].desc }))}>
                  {({ universe, title, desc }) => {
                    const otherLang = lang === 'fr' ? 'en' : 'fr';
                    const otherTitle = title?.[otherLang];
                    const lore = LORE_DB[universe];
                    const stageId = UNIVERSE_TO_STAGE_ID[universe];
                    const cleared = !stageId || completedStages.includes(stageId);
                    return (
                      <button key={universe} type="button" data-universe-open={universe} aria-haspopup="dialog" onClick={() => openUniverseArchive(universe)} style={{ minWidth: 0, overflowWrap: 'anywhere', padding: '12px', color: '#ddd', textAlign: 'left', cursor: 'pointer', background: 'rgba(57,197,187,0.04)', border: `1px solid ${cleared ? '#39c5bb77' : '#666'}`, borderRadius: '6px', display: 'grid', gap: '8px' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                          {getFeaturedUniverseIconSrc(universe) && <img src={getFeaturedUniverseIconSrc(universe)} alt="" loading="lazy" onError={event => { event.currentTarget.style.display = 'none'; }} style={{ width: '42px', height: '42px', objectFit: 'cover', borderRadius: '4px' }} />}
                          <span style={{ minWidth: 0, overflowWrap: 'anywhere', lineHeight: 1.4 }}>
                            <strong style={{ color: '#62e3d9', fontSize: '1rem' }}>{getLocalizedText(title, lang, universe)}</strong>
                            {otherTitle && otherTitle !== title?.[lang] && <span lang={otherLang} style={{ display: 'block', color: '#b9d5df', fontSize: '.85rem' }}>{otherTitle}</span>}
                          </span>
                        </span>
                        <span style={{ color: '#d0e3ea', fontSize: '.875rem', lineHeight: 1.55, overflowWrap: 'anywhere' }}>{getLocalizedText(desc, lang)}</span>
                        <span style={{ fontSize: '.8rem', color: '#aaa' }}>{getMediaTypeLabel(lore.mediaType)} / {(lore.isOriginal || OC_DLC_UNIVERSE_KEYS.includes(universe) || universe === 'Nexus de Convergence') ? (lang === 'fr' ? 'Création originale' : 'Original creation') : (lang === 'fr' ? 'Franchise — adaptation Breach' : 'Franchise — Breach adaptation')}</span>
                        <span style={{ fontSize: '.8rem', color: cleared ? '#2ecc71' : '#ffcf70' }}>{cleared ? (lang === 'fr' ? 'Coordonnées stabilisées' : 'Coordinates stabilized') : (lang === 'fr' ? 'Dossier consultable — coordonnées instables' : 'Dossier available — unstable coordinates')}</span>
                        <span style={{ fontSize: '.8rem', color: '#fff' }}>{lang === 'fr' ? 'OUVRIR LE DOSSIER →' : 'OPEN DOSSIER →'}</span>
                      </button>
                    );
                  }}
                </HubCodexRecords>
              </section>
            )}
          </div>
          </HubWorkspaceFrame>
        )}

      </div>
    </div>
  );
}

// Named scene exports also support isolated regression tests without real saves.
export { MosaicCityHub, ExtinctionRoyale };
