// Universe definitions live in DLC/<Universe>/data; this module preserves the public runtime API.
import { ORIGINAL_CITY_PLACES } from './mosaicOriginalPlaces.js';
import * as dlcResidentEvil from '../../DLC/ResidentEvil/data/mosaicUniversePlaces.js';
import * as dlcHalo from '../../DLC/Halo/data/mosaicUniversePlaces.js';
import * as dlcHalfLife from '../../DLC/HalfLife/data/mosaicUniversePlaces.js';
import * as dlcStargate from '../../DLC/Stargate/data/mosaicUniversePlaces.js';
import * as dlcSilentHill from '../../DLC/SilentHill/data/mosaicUniversePlaces.js';
import * as dlcDoom from '../../DLC/Doom/data/mosaicUniversePlaces.js';
import * as dlcMetalGear from '../../DLC/MetalGear/data/mosaicUniversePlaces.js';
import * as dlcFinalFantasyVII from '../../DLC/FinalFantasyVII/data/mosaicUniversePlaces.js';
import * as dlcTombRaider from '../../DLC/TombRaider/data/mosaicUniversePlaces.js';
import * as dlcSpiderTheVideoGame from '../../DLC/SpiderTheVideoGame/data/mosaicUniversePlaces.js';
import * as dlcTheSimpsons from '../../DLC/TheSimpsons/data/mosaicUniversePlaces.js';
import * as dlcFuturama from '../../DLC/Futurama/data/mosaicUniversePlaces.js';

import * as dlcAlien from '../../DLC/Alien/data/mosaicUniversePlaces.js';
import * as dlcTheMatrix from '../../DLC/TheMatrix/data/mosaicUniversePlaces.js';
import * as dlcPortal from '../../DLC/Portal/data/mosaicUniversePlaces.js';
import * as dlcMassEffect from '../../DLC/MassEffect/data/mosaicUniversePlaces.js';
import * as dlcAliens from '../../DLC/Aliens/data/mosaicUniversePlaces.js';
import * as dlcStargateAtlantis from '../../DLC/StargateAtlantis/data/mosaicUniversePlaces.js';
import * as dlcStargateUniverse from '../../DLC/StargateUniverse/data/mosaicUniversePlaces.js';
import * as dlcStargateInfinity from '../../DLC/StargateInfinity/data/mosaicUniversePlaces.js';
import * as dlcFinalFantasyVIII from '../../DLC/FinalFantasyVIII/data/mosaicUniversePlaces.js';
import * as dlcFinalFantasyXIII from '../../DLC/FinalFantasyXIII/data/mosaicUniversePlaces.js';
import * as dlcFinalFantasyXV from '../../DLC/FinalFantasyXV/data/mosaicUniversePlaces.js';

/** Each installed district owns its translated ambience and atlas coordinates. */
export const UNIVERSE_HUB_PLACES = {
  ...ORIGINAL_CITY_PLACES,
  "Alien": dlcAlien.createUniverseHubPlaces(),
  "The Matrix": dlcTheMatrix.createUniverseHubPlaces(),
  "Portal": dlcPortal.createUniverseHubPlaces(),
  "Mass Effect": dlcMassEffect.createUniverseHubPlaces(),
  "Aliens": dlcAliens.createUniverseHubPlaces(),
  "Stargate Atlantis": dlcStargateAtlantis.createUniverseHubPlaces(),
  "Stargate Universe": dlcStargateUniverse.createUniverseHubPlaces(),
  "Stargate Infinity": dlcStargateInfinity.createUniverseHubPlaces(),
  "Final Fantasy VIII": dlcFinalFantasyVIII.createUniverseHubPlaces(),
  "Final Fantasy XIII": dlcFinalFantasyXIII.createUniverseHubPlaces(),
  "Final Fantasy XV": dlcFinalFantasyXV.createUniverseHubPlaces(),
  'Nexus de Convergence': {
    fr: 'Parvis des Trames', en: 'Thread Plaza', type: 'gate',
    lookout: ['Balcon de la Route X', 'Route X balcony'],
    views: [960, 212, 280, 765, 1530, 1020],
    mood: 'Sous le balcon, Mirelle a laissé une ligne vide dans le registre pour chaque nom perdu sur la Route X.',
    englishMood: 'Below the balcony, Mirelle left a blank line in the register for each name lost on Route X.'
  },
  'Resident Evil': dlcResidentEvil.createUniverseHubPlaces(),
  Halo: dlcHalo.createUniverseHubPlaces(),
  'Half-Life': dlcHalfLife.createUniverseHubPlaces(),
  Stargate: dlcStargate.createUniverseHubPlaces(),
  'Silent Hill': dlcSilentHill.createUniverseHubPlaces(),
  Doom: dlcDoom.createUniverseHubPlaces(),
  'Metal Gear': dlcMetalGear.createUniverseHubPlaces(),
  'Final Fantasy VII': dlcFinalFantasyVII.createUniverseHubPlaces(),
  'Tomb Raider': dlcTombRaider.createUniverseHubPlaces(),
  'Spider: The Video Game': dlcSpiderTheVideoGame.createUniverseHubPlaces(),
  'The Simpsons': dlcTheSimpsons.createUniverseHubPlaces(),
  Futurama: dlcFuturama.createUniverseHubPlaces()
};

const localizedPlace = (key, lang) => {
  const place = UNIVERSE_HUB_PLACES[key];
  return { ...place, mood: lang === 'en' ? place.englishMood || place.mood : place.mood };
};

export const getUniverseHubPlace = (universe, lang = 'fr') => {
  const direct = Object.hasOwn(UNIVERSE_HUB_PLACES, universe) ? localizedPlace(universe, lang) : null;
  if (direct) return { ...direct, name: direct[lang] || direct.fr || direct.en };
  const lower = String(universe || '').toLowerCase();
  if (lower.includes('resident') && Object.hasOwn(UNIVERSE_HUB_PLACES, 'Resident Evil')) return { ...localizedPlace('Resident Evil', lang), name: 'Raccoon City' };
  return {
    name: lang === 'fr' ? `Quartier ${universe || 'Nexus'}` : `${universe || 'Nexus'} District`,
    mood: lang === 'fr' ? 'decor reconstruit par la Trame, balises A.R.C.A. et fragments locaux' : 'Thread-built scenery, A.R.C.A. beacons, and local fragments',
    type: 'generic'
  };
};

