// Catalogue complet, avatar joueur débloqué dans la Cité. Les métriques portent
// sur les affectations déclarées par les moteurs et non sur une revue visuelle.
import { HEROES_DB, EQUIP_ITEMS_DB } from '../../src/game/heroes.js';
import { createPlayerHero } from '../../src/game/playerHero.js';
import { getUniverseHubId } from '../../src/game/mosaicCityAtlas.js';
import { getUniverseHubPlace, UNIVERSE_HUB_PLACES } from '../../src/game/mosaicUniversePlaces.js';
import { getMosaicCityLayout } from '../../src/game/mosaicCityLayout.js';
import { getMosaicExhibits } from '../../src/game/mosaicExhibits.js';
import { getDistrictStories } from '../../src/game/mosaicCityJourneys.js';
import { getMosaicResidentCatalog } from '../../src/game/mosaicResidents.js';
import { MOSAIC_DIALOGUE_RESIDENT_IDS } from '../../src/game/mosaicResidentDialogue.js';
import { getKartUniverseTracks, KART_CURATED_TRACK_DESIGNS } from '../../src/game/kart/kartTracks.js';
import { getKartForHero } from '../../src/game/kart/kartRoster.js';
import { getExtinctionArena } from '../../src/game/extinctionArena.js';
import { createExtinctionResonance } from '../../src/game/extinctionResonance.js';
import { getExtinctionFighterProfile } from '../../src/game/extinctionFighterProfiles.js';

import { createKartRally, rallyBriefing, RALLY_TERRAIN } from '../../src/game/kart/kartRally.js';
import { EngineRace, RACE_TRACKS } from '../../src/game/engineRace.js';
const characters = Object.groupBy(HEROES_DB, (hero) => hero.universe);
const unlockedHeroIds = [createPlayerHero().id, ...HEROES_DB.map((h) => h.id)];
const courses = new Map(Object.values(getKartUniverseTracks()).map((course) => [course.universe, course]));

export function auditTerrain() {
  return Object.fromEntries(
    Object.entries(characters).map(([universe, roster]) => {
      const place = getUniverseHubPlace(universe, 'fr');
      const district = { id: getUniverseHubId(universe), place, universe, worldW: 1920, worldH: 1180 };
      const residents = getMosaicResidentCatalog(roster, unlockedHeroIds, universe);
      const stories = getDistrictStories(district, {
        residents,
        unlockedHeroIds,
        items: EQUIP_ITEMS_DB,
        lang: 'fr',
      });
      const course = courses.get(universe);
      const track = RACE_TRACKS[course.id];
      const forks = createKartRally(EngineRace.prototype.normalizeTrackObjects(track)).forks;
      const drivers = roster.map((hero) => getKartForHero(hero.id)).filter(Boolean);
      const resonances = ['extraction', 'last_signal', 'infestation', 'hunt']
        .map((mode) => createExtinctionResonance(getExtinctionArena(mode), universe))
        .filter(Boolean);
      const fighters = roster.map(getExtinctionFighterProfile).filter((profile) => profile.eligible);
      const flagged = fighters.filter((profile) =>
        Object.values(profile.signature?.actions || {}).some(
          (action) => action.adaptationStatus === 'GENERIC_SOURCE_REVIEW_REQUIRED',
        ),
      );
      return [
        universe,
        {
          cityPlace: Object.hasOwn(UNIVERSE_HUB_PLACES, universe)
            ? 'direct'
            : place.type === 'generic'
              ? 'generic'
              : 'shared',
          cityName: place.name,
          cityFlow: getMosaicCityLayout(district).flow.fr,
          cityStories: stories.length,
          cityGivers: new Set(stories.map((story) => story.heroId)).size,
          cityDialogueNexus: residents.filter(
            (hero) =>
              hero.universe === 'Nexus de Convergence' && MOSAIC_DIALOGUE_RESIDENT_IDS.includes(hero.id),
          ).length,
          cityExhibits: getMosaicExhibits(EQUIP_ITEMS_DB, universe).length,
          kartAuthored: Object.hasOwn(KART_CURATED_TRACK_DESIGNS, universe),
          kartStatus: course?.fidelityStatus ?? null,
          kartReviewed: Boolean(course?.fidelityReviewed),
          kartTheme: course?.environment?.theme ?? null,
          kartLayout: course.layoutKey,
          kartSurfaces: forks.map((f) => f.surface).join(' / '),
          kartTerrainNames: forks.map((f) => RALLY_TERRAIN[f.surface]?.fr || f.surface).join(' / '),
          kartBriefing: rallyBriefing(track, 'fr') || '',
          kartGoal: course?.objective.type ?? null,
          kartPlace: course?.sourceLocation ?? null,
          kartScenic: Boolean(course?.raceRules.sourceNonCombat),
          kartDrivers: drivers.length,
          kartPersonal: drivers.filter((spec) => spec.vehicleIdentity.designScope === 'character-specific')
            .length,
          kartIdle: drivers.filter((spec) => spec.driverSprite.directionalStatus.includes('idle-billboard'))
            .length,
          fpsTerrain: resonances[0]?.name.fr || '',
          fpsLayouts: resonances.length,
          fpsEligible: fighters.length,
          fpsFullKit: fighters.filter((profile) => Object.keys(profile.signature?.actions || {}).length === 4)
            .length,
          fpsHands: fighters.filter((profile) => profile.view.src).length,
          fpsAuthored: fighters.filter((profile) => profile.resource.status === 'EXISTING_AUTHORED_RUNTIME')
            .length,
          fpsGenericReview: flagged.length,
          fpsReviewNames: flagged.map((profile) => profile.name).join(' · '),
        },
      ];
    }),
  );
}
