import premieresCores from './mosaicPremieresCores.js';
import passerellesCores from './mosaicPasserellesCores.js';
import lanternesCores from './mosaicLanternesCores.js';
import civicCores from './mosaicCivicCores.js';
import reefCore from './mosaicReefCore.js';
import leafCores from './mosaicLeafCores.js';
import midnightCores from './mosaicMidnightCores.js';
import originsCores from './mosaicOriginsCores.js';
import reactorsCores from './mosaicReactorsCores.js';
import sunsCores from './mosaicSunsCores.js';
import towersCores from './mosaicTowersCores.js';
import docksCores from './mosaicDocksCores.js';
import foundriesCores from './mosaicFoundriesCores.js';
import ruinsCores from './mosaicRuinsCores.js';
import streetlifeCores from './mosaicStreetlifeCores.js';
import vaultsCores from './mosaicVaultsCores.js';
import cliffsCores from './mosaicCliffsCores.js';
import springsCores from './mosaicSpringsCores.js';
import crossroadsCores from './mosaicCrossroadsCores.js';
import mythsCores from './mosaicMythsCores.js';
import empiresCores from './mosaicEmpiresCores.js';
import skylinesCores from './mosaicSkylinesCores.js';
import frontiersCores from './mosaicFrontiersCores.js';
import summitsCores from './mosaicSummitsCores.js';
import portsCores from './mosaicPortsCores.js';
import outpostsCores from './mosaicOutpostsCores.js';
import avenuesCores from './mosaicAvenuesCores.js';
import voyagersCores from './mosaicVoyagersCores.js';
import citadelsCores from './mosaicCitadelsCores.js';
import complexesCores from './mosaicComplexesCores.js';
import wildsCores from './mosaicWildsCores.js';
import fablesCores from './mosaicFablesCores.js';
import xenoCores from './mosaicXenoCores.js';
import rooftopsCores from './mosaicRooftopsCores.js';
import strongholdsCores from './mosaicStrongholdsCores.js';
import highlandsCores from './mosaicHighlandsCores.js';
import waterwaysCores from './mosaicWaterwaysCores.js';
import battlementsCores from './mosaicBattlementsCores.js';
import hollowsCores from './mosaicHollowsCores.js';
import legendsCores from './mosaicLegendsCores.js';
import enginesCores from './mosaicEnginesCores.js';
import incidentsCores from './mosaicIncidentsCores.js';
import metropolisCores from './mosaicMetropolisCores.js';
import paradoxesCores from './mosaicParadoxesCores.js';
import suburbsCores from './mosaicSuburbsCores.js';
import visionsCores from './mosaicVisionsCores.js';
import dragonsCores from './mosaicDragonsCores.js';
import dunesCores from './mosaicDunesCores.js';
import gargoylesCores from './mosaicGargoylesCores.js';
import keepsakesCores from './mosaicKeepsakesCores.js';
import dioramasCores from './mosaicDioramasCores.js';
import puppetsCores from './mosaicPuppetsCores.js';
import refugesCores from './mosaicRefugesCores.js';
import concertsCores from './mosaicConcertsCores.js';
import gladesCores from './mosaicGladesCores.js';
import outlandsCores from './mosaicOutlandsCores.js';
import studiosCores from './mosaicStudiosCores.js';
import passagesCores from './mosaicPassagesCores.js';
import signalsCores from './mosaicSignalsCores.js';
import revelsCores from './mosaicRevelsCores.js';
import nocturnesCores from './mosaicNocturnesCores.js';
import stormsCores from './mosaicStormsCores.js';
import axlesCores from './mosaicAxlesCores.js';
import stagesCores from './mosaicStagesCores.js';
import mirrorsCores from './mosaicMirrorsCores.js';
import prismsCores from './mosaicPrismsCores.js';
import aftershockCores from './mosaicAftershockCores.js';
import orbitsCores from './mosaicOrbitsCores.js';
import airlocksCores from './mosaicAirlocksCores.js';
import backstageCores from './mosaicBackstageCores.js';
import boulevardsCores from './mosaicBoulevardsCores.js';
import wildlandsCores from './mosaicWildlandsCores.js';
import sanctuariesCores from './mosaicSanctuariesCores.js';
import { flightDeck, policeQuarter } from './mosaicStreetPlans.js';
import { leafPlan } from './mosaicLeafPlan.js';
import { drawLeafGround, drawLeafAir } from './mosaicLeafGround.js';
import { drawLeafLandmark } from './mosaicLeafArchitecture.js';
import { drawRingGround, drawRingLandmark, drawRingAir } from './mosaicRingArt.js';
import { drawRainGround, drawRainLandmark, drawRainAir } from './mosaicRainArt.js';

export const MOSAIC_DISTRICT_SIZE = Object.freeze({ worldW: 2880, worldH: 1800 });

// The streets, architecture and studio always refer to the same district.
export const CUSTOM_CITY_CORES = Object.freeze({
  ...civicCores,
  ...reefCore,
  ...leafCores,
  ...midnightCores,
  ...originsCores,
  ...reactorsCores,
  ...sunsCores,
  ...towersCores,
  ...docksCores,
  ...foundriesCores,
  ...ruinsCores,
  ...streetlifeCores,
  ...vaultsCores,
  ...cliffsCores,
  ...springsCores,
  ...crossroadsCores,
  ...mythsCores,
  ...empiresCores,
  ...skylinesCores,
  ...frontiersCores,
  ...summitsCores,
  ...portsCores,
  ...outpostsCores,
  ...avenuesCores,
  ...voyagersCores,
  ...citadelsCores,
  ...complexesCores,
  ...wildsCores,
  ...fablesCores,
  ...xenoCores,
  ...rooftopsCores,
  ...strongholdsCores,
  ...highlandsCores,
  ...waterwaysCores,
  ...battlementsCores,
  ...hollowsCores,
  ...legendsCores,
  ...enginesCores,
  ...incidentsCores,
  ...metropolisCores,
  ...paradoxesCores,
  ...suburbsCores,
  ...visionsCores,
  ...dragonsCores,
  ...dunesCores,
  ...gargoylesCores,
  ...keepsakesCores,
  ...dioramasCores,
  ...puppetsCores,
  ...refugesCores,
  ...concertsCores,
  ...gladesCores,
  ...outlandsCores,
  ...studiosCores,
  ...passagesCores,
  ...signalsCores,
  ...revelsCores,
  ...nocturnesCores,
  ...stormsCores,
  ...axlesCores,
  ...stagesCores,
  ...mirrorsCores,
  ...prismsCores,
  ...aftershockCores,
  ...orbitsCores,
  ...airlocksCores,
  ...backstageCores,
  ...boulevardsCores,
  ...wildlandsCores,
  ...sanctuariesCores,
  ...premieresCores,
  ...passerellesCores,
  ...lanternesCores,
  Naruto: { plan: leafPlan, ground: drawLeafGround, prop: drawLeafLandmark, air: drawLeafAir },
  Halo: { plan: flightDeck, ground: drawRingGround, prop: drawRingLandmark, air: drawRingAir },
  'Resident Evil': { plan: policeQuarter, ground: drawRainGround, prop: drawRainLandmark, air: drawRainAir }
});

export function getCustomCityCore({ universe, worldW, worldH }) {
  // The two original compact plans also fit the smaller campaign previews.
  if (universe === 'Halo') return CUSTOM_CITY_CORES.Halo;
  if (universe === 'Resident Evil' || universe === 'Resident Evil 2') return CUSTOM_CITY_CORES['Resident Evil'];
  if (worldW >= MOSAIC_DISTRICT_SIZE.worldW && worldH >= MOSAIC_DISTRICT_SIZE.worldH
    && Object.hasOwn(CUSTOM_CITY_CORES, universe)) return CUSTOM_CITY_CORES[universe];
  return null;
}
