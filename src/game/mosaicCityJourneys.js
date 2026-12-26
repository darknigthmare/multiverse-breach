import { MOSAIC_CHARACTER_MISSIONS, createMissionReader, getMosaicCharacterMissionObjective } from './mosaicCharacterMissions.js';
import { MOSAIC_INTERACTION_RANGE, clampMosaicPosition, getMosaicDestinationView } from './mosaicCityRuntime.js';
import { getMosaicExhibits } from './mosaicExhibits.js';
import { getCityAtlas, getCityVistaDestination } from './mosaicCityAtlas.js';
import { cityFlowBest } from './mosaicCityFlow.js';
import { getMosaicCityLayout } from './mosaicCityLayout.js';

const storyWorlds = new Set(MOSAIC_CHARACTER_MISSIONS.map(mission => mission.universe));

// The title and the remote terminal must honour the local journal's requirements,
// including witnesses and exhibits that can disappear when changing editions.
function localStories(district, read, items, { disabled, lang }) {
  if (!storyWorlds.has(district.universe)) return [];
  const { id, universe } = district;
  return read({
    district, exhibits: getMosaicExhibits(items, universe, { disabled, lang }),
    anchor: { id: `${id}-core`, action: 'anchor', universe }
  });
}

export function getDistrictStories(district, options) {
  return localStories(district, createMissionReader(options), options.items, options);
}

// Batch reads partition the archive once. Each universe keeps the same
// exhibit ordering, disabled items and NPC checks as a single terminal.
export function createCityStoryReader(options) {
  const read = createMissionReader(options);
  const items = new Map();
  for (const item of options.items || []) {
    if (!item?.id) continue;
    if (!items.has(item.universe)) items.set(item.universe, []);
    items.get(item.universe).push(item);
  }
  return district => localStories(district, read, items.get(district.universe), options);
}

// A route carries identifiers, never a cached mission object or a reward.
// Check the current page again on arrival in case the save changed mid-walk.
export function canOpenCityEntry(request, { district, missions, progress, lantern, lang }) {
  if (!request?.id || request.districtId !== district?.id) return false;
  if (request.kind === 'crossing') {
    return ['out', 'back'].includes(request.id) && !cityFlowBest(progress, district.id, request.id === 'back');
  }
  if (request.kind === 'letter') {
    const stop = getMirelleJourney(progress, lang)?.stop;
    return stop?.districtId === district.id && stop.id === request.id;
  }
  if (request.kind === 'lantern') {
    return lantern?.destination === district.id && lantern.hero.id === request.id;
  }
  if (request.kind !== 'report') return false;
  const mission = missions.find(item => item.id === request.id && item.districtId === district.id);
  const objective = getMosaicCharacterMissionObjective(progress, mission, lang);
  return ['active', 'paused', 'available'].includes(objective?.status);
}

export function getMosaicStoryDestinations(options) {
  const { districts, currentDistrict, progress, lang } = options;
  const destinations = [];
  const read = createCityStoryReader(options);
  for (const district of Object.values(districts)) {
    const { id, universe } = district;
    if (id === currentDistrict) continue;
    const missions = read(district);
    const objectives = missions.map(mission => getMosaicCharacterMissionObjective(progress, mission, lang))
      .filter(objective => ['active', 'paused', 'available'].includes(objective.status));
    if (!objectives.length) continue;
    destinations.push({ id, universe, label: district.label, count: objectives.length,
      tracked: objectives.find(objective => objective.status === 'active')?.storyTitle });
  }
  return destinations.sort((a, b) => Number(Boolean(b.tracked)) - Number(Boolean(a.tracked)));
}

// Select the real gallery page before looking for an itinerary. Searching for
// a substring could otherwise show several similarly named universes.
export function getMosaicJourneyPage(universes, universe) {
  const index = universes.indexOf(universe);
  return index < 0 ? null : Math.floor(index / getMosaicDestinationView(universes).items.length);
}

// The graph contains only rendered portals. Recheck each leg after the room
// changes. Store the final destination on the existing cancellable input.
export function getMosaicJourneyLeg(districts, from, to, journalEntry) {
  if (!Object.hasOwn(districts, from) || !Object.hasOwn(districts, to) || from === to) return null;
  const visited = new Set([from]);
  const queue = [{ id: from }];
  for (const room of queue) {
    for (const portal of districts[room.id].portals) {
      if (visited.has(portal.target) || !Object.hasOwn(districts, portal.target)) continue;
      const first = room.first || portal;
      if (portal.target === to) return {
        destination: clampMosaicPosition(first, districts[from]),
        pendingInteraction: { type: 'portal', id: first.id, journeyTo: to,
          ...(journalEntry?.districtId === to && { journalEntry }) },
        destinationRoute: null,
        label: first.label
      };
      visited.add(portal.target);
      queue.push({ id: portal.target, first });
    }
  }
  return null;
}

// Carry only the map pin ID through the same cancellable portal interactions
// as a normal journey. Resolve its location anew after each room change.
export function getMosaicAtlasLeg(districts, { from, to, vistaId }, state, progress, lang) {
  if (!Object.hasOwn(districts, to)) return null;
  const view = getCityAtlas(districts[to], progress, lang).views.find(item => item.id === vistaId);
  const relay = !view && getMosaicCityLayout(districts[to], progress).sites.find(item => item.id === vistaId);
  if (!view && !relay) return null;
  if (from === to) {
    // Arriving never lights a relay or starts a run. Keep E / Interact in charge.
    if (relay) return { destination: { x: relay.x, y: relay.y }, pendingInteraction: null, destinationRoute: null,
      label: (lang === 'fr' ? 'Relais ' : 'Relay ') + relay.label + ' · ' + relay[lang === 'fr' ? 'fr' : 'en'] };
    const destination = getCityVistaDestination(state, view);
    return destination && { destination, pendingInteraction: null, destinationRoute: null, label: view.title };
  }
  const leg = getMosaicJourneyLeg(districts, from, to);
  if (!leg) return null;
  return { ...leg, pendingInteraction: { ...leg.pendingInteraction, vistaId } };
}

export function drawMosaicJourney(ctx, state, miniX, miniY, sx, sy, trail) {
  const points = trail || (state.destination && state.destinationRoute?.points);
  if (!points?.length) return;
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(miniX + state.player.x * sx, miniY + state.player.y * sy);
  for (const point of points) ctx.lineTo(miniX + point.x * sx, miniY + point.y * sy);
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#03141e';
  ctx.stroke();
  ctx.lineWidth = 2;
  ctx.strokeStyle = trail && !state.relayRun?.passed ? '#ffdb86' : '#88ffe1';
  ctx.stroke();
  const end = points.at(-1);
  ctx.beginPath();
  ctx.arc(miniX + end.x * sx, miniY + end.y * sy, 5, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

// A city errand between the shared rooms. The journal records the chosen order
// and exact stops separately from local contracts, their cargo and DLC records.
const stops = {
  greeting: { districtId: 'atrium', type: 'npc', id: 'arca_mirelle' },
  archives: { districtId: 'archives', type: 'zone', id: 'mirelle-imprint', x: 230, y: 625,
    fr: 'Presse des Archives', en: 'Archive press' },
  forge: { districtId: 'forge', type: 'zone', id: 'mirelle-seal', x: 820, y: 660,
    fr: 'Établi des sceaux', en: 'Seal maker’s bench' },
  delivery: { districtId: 'atrium', type: 'npc', id: 'arca_mirelle' }
};
const orders = {
  archives: ['greeting', 'archives', 'forge', 'delivery'],
  forge: ['greeting', 'forge', 'archives', 'delivery']
};

export function startMirelleJourney(progress, first) {
  if (progress.mirelleJourney != null || !Object.hasOwn(orders, first)) return progress;
  return { ...progress, mirelleJourney: { first, visits: [] } };
}

export function getMirelleJourney(progress, lang = 'fr') {
  const saved = progress?.mirelleJourney;
  if (!saved || !Object.hasOwn(orders, saved.first) || !Array.isArray(saved.visits)) return null;
  const order = orders[saved.first], index = saved.visits.length;
  if (index > order.length || saved.visits.some((id, i) => id !== order[i])) return null;
  const archivesFirst = saved.first === 'archives';
  const fr = lang === 'fr';
  const lines = [
    fr ? 'Retrouve Mirelle dans l’Atrium. Elle garde une lettre dont la signature a disparu.' : 'Meet Mirelle in the Atrium. She is holding a letter whose signature has vanished.',
    archivesFirst
      ? (fr ? '« Prends la lettre. La presse des Archives peut révéler le relief de l’encre. »' : '“Take the letter. The Archive press can reveal the impression left by the ink.”')
      : (fr ? '« Prends la lettre. À l’Atelier, moule son sceau avant de déplier le papier. »' : '“Take the letter. At the Workshop, cast the seal before unfolding the paper.”'),
    archivesFirst
      ? (fr ? 'Sous l’encre, deux écritures se croisent. Porte leur empreinte à l’établi des sceaux.' : 'Two hands overlap beneath the ink. Take their imprint to the seal maker’s bench.')
      : (fr ? 'Le moule révèle deux demi-sceaux. Compare-les à la presse des Archives.' : 'The cast reveals two half-seals. Compare them at the Archive press.'),
    archivesFirst
      ? (fr ? 'Tu as tiré deux épreuves distinctes. Rapporte-les à Mirelle dans l’Atrium.' : 'You pulled two separate proofs. Bring them back to Mirelle in the Atrium.')
      : (fr ? 'Chaque sceau correspond à une écriture. Rapporte le diptyque à Mirelle dans l’Atrium.' : 'Each seal matches one hand. Return the diptych to Mirelle in the Atrium.'),
    archivesFirst
      ? (fr ? 'Mirelle a classé les deux épreuves séparément. Chaque voix garde sa place dans les Archives.' : 'Mirelle filed the two proofs separately. Each voice retains its place in the Archives.')
      : (fr ? 'Mirelle a suspendu le diptyque à l’accueil. Deux signatures partagent une lettre sans se confondre.' : 'Mirelle hung the diptych in the entrance hall. Two signatures share one letter and remain distinct.')
  ];
  return { index, total: order.length, text: lines[index], stop: stops[order[index]] || null };
}

export function getMirelleJourneyZones(journey, districtId, lang) {
  const stop = journey?.stop;
  if (stop?.type !== 'zone' || stop.districtId !== districtId) return [];
  return [{ id: stop.id, action: 'mirelle-journey', x: stop.x - 110, y: stop.y - 65, w: 220, h: 130,
    label: lang === 'fr' ? stop.fr : stop.en, role: lang === 'fr' ? 'Lettre de Mirelle' : 'Mirelle’s letter', color: '#ffdf92' }];
}

export function advanceMirelleJourney(progress, districtId, interaction) {
  const stop = getMirelleJourney(progress)?.stop;
  if (!stop || districtId !== stop.districtId || interaction?.type !== stop.type || interaction.id !== stop.id
    || !Number.isFinite(interaction.distance) || interaction.distance < 0
    || interaction.distance > MOSAIC_INTERACTION_RANGE[stop.type]) return progress;
  const target = interaction.target;
  if (stop.type === 'npc' ? !target?.isGuide || target.hero?.id !== stop.id
    : target?.action !== 'mirelle-journey' || target.id !== stop.id) return progress;
  const saved = progress.mirelleJourney;
  return { ...progress, mirelleJourney: { ...saved, visits: [...saved.visits, orders[saved.first][saved.visits.length]] } };
}
