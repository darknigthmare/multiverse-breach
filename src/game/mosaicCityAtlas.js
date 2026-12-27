import { trialReading, trialSummary } from './mosaicDistrictTrials.js';
import { districtPhotoCount } from './mosaicPhotoRally.js';
import { getCityStory } from './mosaicCityStories.js';
import { originalWalk } from './mosaicOriginalWalks.js';
import { getCustomCityCore } from './mosaicCustomCores.js';
import { cityFlowReading, cityFlowSpeed } from './mosaicCityFlow.js';
import { getMosaicZoneAnchor, getMosaicNavigationObstacles, isMosaicPositionBlocked, isMosaicSegmentClear, planMosaicPath } from './mosaicCityRuntime.js';
import { getCityRelayState, summarizeCityRelays } from './mosaicCityRelays.js';

import { getUniverseHubId } from './mosaicHubId.js';
export { getUniverseHubId };

// Centres are in walking coordinates, like the relay pads. Their sights are
// attached to scenery; none of the inlaid compass roses is a solid terminal.
const view = (key, x, y, fr, en, detailFr, detailEn) => ({ key, x, y, fr, en, detailFr, detailEn });
const central = {
  atrium: [
    view('water', 355, 515, 'Miroir des sources', 'Mirror pool',
      'Dans la fontaine, le cristal se reflète deux fois. La seconde lueur vient de la ville sous les dalles.',
      'The fountain reflects the crystal twice. The second glow comes from the city below the paving.'),
    view('watch', 1290, 392, 'Pied de la vigie', 'Watchtower steps',
      'Le socle de la vigie domine le carrefour. À l’est, les portails de la Galerie changent de destination au fil des Trames.',
      'The watchtower overlooks the crossroads. To the east, the Gallery portals shift with the Threads.'),
    view('awnings', 1070, 845, 'Allée des auvents', 'Awning walk',
      'Derrière les étals, une allée longe le marché et rejoint le relais B. Le passage du sud mène à l’Atelier.',
      'Behind the stalls, a lane skirts the market and reaches relay B. The southern passage leads to the Workshop.')
  ],
  archives: [
    view('shelves', 350, 270, 'Galerie des reliures', 'Binding gallery',
      'Les tranches portent des couleurs plutôt que des dates. Les Archives reçoivent parfois deux éditions du même lendemain.',
      'The spines carry colours in place of dates. The Archives sometimes receive two editions of the same tomorrow.'),
    view('reading', 1005, 605, 'Balcon de lecture', 'Reading balcony',
      'Un couloir traverse les rayonnages jusqu’à la salle des relectures. On y retrouve les transmissions déjà reçues.',
      'A passage between the stacks leads to the replay room, where past transmissions can be heard again.'),
    view('ink', 1270, 760, 'Cour de l’encrier', 'Inkwell court',
      'Les copistes rincent leurs plumes au bord du bassin. Un reflet doré indique la direction du relais de la cour.',
      'Copyists rinse their pens at the pool. A golden reflection points towards the courtyard relay.')
  ],
  forge: [
    view('copper', 455, 310, 'Pont de cuivre', 'Copper bridge',
      'La vibration des presses remonte jusque dans le cuivre des rambardes. Les baies de repli sont juste au sud.',
      'The rails carry the vibration of the presses through the copper. The retreat bays lie just south.'),
    view('drive', 1195, 310, 'Salle des turbines', 'Turbine hall',
      'Les turbines tournent par paires pour maintenir la porte en équilibre. Les deux relais en libèrent le passage.',
      'Paired turbines keep the gate balanced. The two relays release its lock.'),
    view('alloy', 820, 795, 'Quai des alliages', 'Alloy wharf',
      'Les établis encadrent une grande voie de livraison. D’ici, la perspective remonte jusqu’au simulateur.',
      'Workbenches frame a broad delivery lane. From here you can look all the way up to the simulator.')
  ],
  threads: [
    view('north', 850, 250, 'Coursive haute', 'Upper walkway',
      'Les bornes de cette rangée se réaccordent quand tu changes de page dans le catalogue des destinations.',
      'The terminals along this row retune as you turn the pages of the destination directory.'),
    view('axis', 1410, 505, 'Croisée des orbites', 'Orbital crossing',
      'Sous les arches, chaque reflet correspond à une destination disponible. La galerie centrale coupe entre les rangées.',
      'Each reflection beneath the arches leads to an available destination. The central gallery cuts between the rows.'),
    view('south', 1690, 1040, 'Ligne de départ', 'Departure line',
      'Sur le quai, le bassin reflète les passages ouverts. Suis les dalles vers l’ouest pour retrouver l’Atrium.',
      'The pool beside the quay reflects the open passages. Follow the paving west to return to the Atrium.')
  ]
};

const localLookouts = {
  city: ['Toits de la ville', 'City rooftops'],
  hangar: ['Passerelle du hangar', 'Hangar catwalk'],
  lab: ['Baie du laboratoire', 'Lab observation deck'],
  gate: ['Seuil de la Porte', 'Gate threshold'],
  fog: ['Terrasse des brumes', 'Mist terrace'],
  industrial: ['Coursive des conduites', 'Pipe gallery'],
  military: ['Poste d’observation', 'Observation post'],
  reactor: ['Balcon du réacteur', 'Reactor balcony'],
  ruins: ['Parvis des vestiges', 'Ruins forecourt'],
  suburb: ['Place des maisons', 'Neighbourhood square'],
  futureCity: ['Corniche des néons', 'Neon overlook']
};

function localViews(district, resident, exhibit) {
  const place = district.place;
  const [fr, en] = place?.lookout || localLookouts[place?.type] || ['Belvédère de la Trame', 'Thread lookout'];
  const industrial = ['city', 'reactor', 'industrial', 'military', 'hangar', 'lab'].includes(place?.type);
  const laneX = industrial ? 1650 : 270;
  const [hx, hy, rx, ry, ex, ey] = place?.views || [960, 212, laneX, 740, 1920 - laneX, 1010];
  const artifact = exhibit?.name;
  const story = getCityStory(district.universe);
  const mood = district.label + ' · ' + (place?.mood || district.universe);
  return [
    view('horizon', hx, hy, fr, en,
      story?.fr ?? mood, story?.en ?? mood),
    view('residents', rx, ry, story?.laneFr ?? 'Ruelle des habitants', story?.laneEn ?? 'Residents’ lane',
      resident ? `${resident.name} compte parmi les habitants de ${district.universe}. Le répertoire du quartier permet de retrouver sa trace.`
        : `La place de ${district.universe} accueille les voyageurs venus de la Galerie.`,
      resident ? `${resident.name} is a resident of ${district.universe}. Find them in the district directory.`
        : `Travellers from the Gallery gather in the plaza of ${district.universe}.`),
    view('showcase', ex, ey, story?.collectionFr ?? 'Promenade des vitrines', story?.collectionEn ?? 'Exhibit walk',
      artifact ? `Depuis le quai, rejoins la galerie centrale. La collection locale comprend « ${artifact} ».`
        : `Le Codex local conserve les traces de ${district.universe}. Sa borne se trouve à l’ouest du portail de retour.`,
      artifact ? `From the promenade, head to the central gallery. The local collection includes “${artifact}”.`
        : `The local Codex keeps the records of ${district.universe}. Its terminal is west of the return portal.`)
  ];
}

function sceneViews(district, resident, exhibit) {
  if (Object.hasOwn(central, district?.id)) return central[district.id];
  return district?.universe ? localViews(district, resident, exhibit) : [];
}

export function getCityAtlas(district, progress, lang = 'fr', resident, exhibit) {
  const saved = progress?.cityAtlas?.[district.id];
  const seen = Array.isArray(saved) ? saved : [];
  const views = sceneViews(district, resident?.universe === district.universe ? resident : null, exhibit)
    .map((item, i) => ({
      id: item.key, type: 'vista', number: i + 1, x: item.x, y: item.y,
      title: lang === 'fr' ? item.fr : item.en,
      note: lang === 'fr' ? item.detailFr : item.detailEn,
      seen: seen.includes(item.key)
    }));
  const count = views.filter(item => item.seen).length;
  return { districtId: district.id, views, count, complete: views.length > 0 && count === views.length,
    relay: getCityRelayState(progress, district.id) };
}

export function getCityAtlasIndex(districts, progress, lang = 'fr') {
  let total = 0, seen = 0;
  const entries = [];
  for (const district of Object.values(districts)) {
    const atlas = getCityAtlas(district, progress, lang);
    if (!atlas.views.length) continue;
    total += atlas.views.length;
    seen += atlas.count;
    entries.push({ district, count: atlas.count, size: atlas.views.length, complete: atlas.complete, relay: atlas.relay,
      photos: districtPhotoCount(district, progress), challenge: trialSummary(district, progress, lang),
      // Keep undiscovered stories private. The live room owns the notes and coordinates.
      views: atlas.views.map(({ id, number, title, seen }) => ({ id, number, title, seen })) });
  }
  return { total, seen, entries, complete: entries.filter(item => item.complete).length };
}

export function filterCityRelays(entries, { currentId, filter = 'locked', query = '' } = {}) {
  const term = searchable(query.trim());
  return entries.filter(({ district, relay }) => {
    if (filter === 'locked' && relay.opened) return false;
    if (filter === 'trial' && (!relay.opened || relay.bestMs)) return false;
    if (filter === 'timed' && !relay.bestMs) return false;
    return !term || [district.label, district.universe].some(name => name && searchable(name).includes(term));
  }).sort((a, b) => Number(a.relay.opened) - Number(b.relay.opened)
    || b.relay.count - a.relay.count
    || Number(Boolean(a.relay.bestMs)) - Number(Boolean(b.relay.bestMs))
    || Number(b.district.id === currentId) - Number(a.district.id === currentId));
}

const searchable = text => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

export function worksiteFilter(filter){
  if(filter==='arcades')return site=>!site.passage;
  if(filter==='gilding')return site=>site.passage && !site.passage.gold;
  if(filter==='pennants')return site=>site.passage;
  if(filter==='beacons')return site=>!site.passage?.beacon;
  if(filter==='litBeacons')return site=>site.passage?.beacon;
  if(filter==='orders')return site=>!site.passage?.favor;
  if(filter==='filledOrders')return site=>site.passage?.favor;
  if(filter==='courts')return site=>!site.passage?.overture;
  if(filter==='openedCourts')return site=>site.passage?.overture;
  if(filter==='scenic')return site=>!site.passage?.scenic;
  if(filter==='driven')return site=>site.passage?.scenic;
  if(filter==='stations')return site=>!site.passage?.station;
  if(filter==='restoredStations')return site=>site.passage?.station;
  if(filter==='services')return site=>!site.normal;
  if(filter==='masterWings')return site=>site.normal && !site.master;
  if(filter==='pins')return site=>site.master;
  return null;
}

// Filters narrow the visible list only. The denominator is shared with the Trace.
export function filterCityAtlas(index, { currentId, filter = 'missing', query = '' } = {}) {
  const matchWing=worksiteFilter(filter);
  const words = searchable(query.trim()).split(/\s+/).filter(Boolean);
  return index.entries.filter(({ district, complete, count, views, photos, challenge }) => {
    const wings=challenge?.wings || [];
    if(matchWing && !wings.some(matchWing))return false;
    const lane=challenge?.lane;
    if(filter==='lanes' && (!lane || lane.count===2))return false;
    if(filter==='parkedLanes' && !lane?.parked)return false;
    if(filter==='builtLanes' && lane?.count!==2)return false;
    if(filter==='lookouts' && lane?.observed==null)return false;
    if(filter==='openLines' && !(lane?.count===2 && !lane.service))return false;
    if(filter==='shorterLines' && !(lane?.service && !lane.optimal))return false;
    if(filter==='bestLines' && !lane?.optimal)return false;
    if(filter==='openPosts'&&!(lane?.post&&!lane.traverse))return false;
    if(filter==='fasterPosts'&&!(lane?.traverse&&!lane.perfectLanding))return false;
    if(filter==='starPosts'&&!lane?.perfectLanding)return false;
    if(filter==='openReturns'&&!(lane?.post&&!lane.back))return false;
    if(filter==='bothPosts'&&!(lane?.traverse&&lane.back))return false;
    if(filter==='sixStars'&&!(lane?.perfectLanding&&lane.perfectReturn))return false;
    if(filter==='openHikes' && !(lane?.count===2&&!lane.hiking&&!lane.hike))return false;
    if(filter==='resumeHikes' && !lane?.hiking)return false;
    if(filter==='shorterHikes' && !(lane?.hike&&!lane.shortest))return false;
    if(filter==='bestHikes' && !lane?.shortest)return false;
    if(filter==='openLookouts' && !(lane?.count===2 && lane.observed<3))return false;
    if(filter==='depths' && (!challenge?.interior || challenge.descent))return false;
    const sanctum=challenge?.sanctum;
    if(filter==='sanctums' && (!sanctum || sanctum.best))return false;
    if(filter==='camps' && !sanctum?.turn)return false;
    if(filter==='crests' && !sanctum?.best)return false;
    if(filter==='counters' && !challenge?.counter)return false;
    if(filter==='guardians' && (!challenge || challenge.wins===2))return false;
    if (filter === 'seals' && (!challenge || challenge.seals===3)) return false;
    if (filter === 'interiors' && !challenge?.interior) return false;
    if (filter === 'unvisitedRooms' && (!challenge?.interior || challenge.best)) return false;
    if (filter === 'workshops' && !challenge?.workshop) return false;
    if (filter === 'challenges' && !challenge) return false;
    if (filter === 'unfinishedTrials' && (!challenge || challenge.count === challenge.size)) return false;
    if (filter === 'hunts' && (photos == null || photos === 3)) return false;
    if (filter === 'triptychs' && photos !== 3) return false;
    if (filter === 'missing' && complete) return false;
    if (filter === 'started' && (!count || complete)) return false;
    if (filter === 'complete' && !complete) return false;
    if (filter === 'new' && count) return false;
    if (filter === 'original' && !originalWalk(district.universe)) return false;
    if (filter === 'custom' && !getCustomCityCore(district)) return false;
    if (filter === 'stories' && !getCityStory(district.universe)) return false;
    if (filter === 'adapted' && (originalWalk(district.universe) || !getCustomCityCore(district))) return false;
    if (!words.length) return true;
    const text = searchable([district.label, district.universe, district.place?.name, district.place?.landmark, challenge?.label, challenge?.interior, lane?.title, challenge?.mode, challenge?.guardian, sanctum?.name, challenge?.workshop, challenge?.next,
      ...(matchWing?wings.filter(matchWing):wings).flatMap(w=>[w.label,w.location]),
      ...views.map(view => view.title)].join(' '));
    return words.every(word => text.includes(word));
  }).sort((a, b) => (filter==='sanctums' ? Number(!!b.challenge.sanctum.turn)-Number(!!a.challenge.sanctum.turn) : 0)
    || (filter === 'hunts' ? b.photos - a.photos : 0)
    || Number(a.complete) - Number(b.complete)
    || b.count * a.size - a.count * b.size
    || Number(b.district.id === currentId) - Number(a.district.id === currentId));
}

// A restored position on top of a rose is not a recorded walking step. Select
// a clear nearby point in that case, and leave all movement to the street solver.
export function getCityVistaDestination(state, view) {
  if (Math.hypot(view.x - state.player.x, view.y - state.player.y) > 1 || view.seen) {
    return { x: view.x, y: view.y, vistaId: view.id };
  }
  const obstacles = getMosaicNavigationObstacles(state);
  for (const [dx, dy] of [[0, 12], [12, 0], [0, -12], [-12, 0]]) {
    const target = { x: view.x + dx, y: view.y + dy, vistaId: view.id };
    if (!isMosaicPositionBlocked(target, obstacles) && isMosaicSegmentClear(view, target, obstacles)) return target;
  }
  return null;
}

// Derive the visible districts from the same unlocked universes as the city.
// Counting uses landmark keys only, independently of scenery and translation.
export function accessibleDistricts(universes, lang) {
  const names = lang === 'fr'
    ? { atrium: 'Atrium des Ancres', threads: 'Galerie des Trames', forge: 'Atelier d’Ancrage', archives: 'Archives A.R.C.A.' }
    : { atrium: 'Anchor Atrium', threads: 'Thread Gallery', forge: 'Anchor Workshop', archives: 'A.R.C.A. Archives' };
  const districts = Object.fromEntries(Object.keys(central).map(id => [id, { id, label: names[id] }]));
  for (const universe of universes) {
    const id = getUniverseHubId(universe);
    districts[id] = { id, universe, label: universe, worldW: 1920 };
  }
  return districts;
}

export function cityRelayProgress(universes, progress, lang = 'fr') {
  return summarizeCityRelays(Object.values(accessibleDistricts(universes, lang))
    .map(district => ({ district, relay: getCityRelayState(progress, district.id) })));
}

export function cityAtlasProgress(universes, progress) {
  const districts = accessibleDistricts(universes, 'fr');
  const { seen, total, complete } = getCityAtlasIndex(districts, progress);
  return { seen, total, complete, districts: Object.keys(districts).length };
}

// The same physical step bounds apply to manual control and guidance. Restoring
// a save, switching portals and inspecting the map cannot award a discovery.
export function discoverCityView(progress, atlas, { districtId, from, to, distance, obstacles, flowRun, tick }) {
  if (atlas.districtId !== districtId || atlas.complete || !Number.isFinite(distance) || distance <= 0
    || distance > cityFlowSpeed(flowRun, tick) * 60 * .05 + .001) return null;
  const displacement = Math.hypot(to.x - from.x, to.y - from.y);
  if (!Number.isFinite(displacement) || displacement <= 0 || displacement > distance + .001) return null;
  const saved = progress.cityAtlas?.[districtId];
  if (saved != null && !Array.isArray(saved)) return null;
  const view = atlas.views.find(item => !item.seen && !saved?.includes(item.id)
    && Math.hypot(to.x - item.x, to.y - item.y) <= 45 && isMosaicSegmentClear(to, item, obstacles));
  if (!view) return null;
  return { view, progress: { ...progress, cityAtlas: { ...progress.cityAtlas, [districtId]: [...(saved || []), view.id] } } };
}

const nearest = (items, player) => {
  let target = null, closest = Infinity;
  for (const item of items) {
    const distance = Math.hypot(item.x - player.x, item.y - player.y);
    if (distance < closest) { target = item; closest = distance; }
  }
  return target;
};

function resolveTarget(state, district, zones, type, id) {
  if (type === 'npc') {
    const npc = state.npcs.find(n => n.hero.id === id);
    return npc && { x: npc.x, y: npc.y, title: npc.hero.name };
  }
  if (type === 'portal') {
    const portal = district.portals.find(p => p.id === id);
    return portal && { x: portal.x, y: portal.y, title: portal.label };
  }
  const zone = zones.find(z => z.id === id);
  return zone && { ...getMosaicZoneAnchor(zone), title: zone.label };
}

// A timed run never sets a walking order. Reuse its visible bends until the
// player leaves the path, the scenery changes or the gate has been crossed.
// Residents can move across this line and still have to be avoided in play.
const trialRoutes = new WeakMap();
function trialPath(state, district, goal) {
  const { player, obstacles } = state;
  const last = trialRoutes.get(state);
  if (last?.district === district && last.obstacles === obstacles
    && goal.x === last.x && goal.y === last.y && last.points.length) {
    // A player steering manually may bypass several corners at once.
    const { points } = last;
    for (let i = points.length - 1; i >= 0; i--) {
      if (!isMosaicSegmentClear(player, points[i], obstacles)) continue;
      if (i) last.points = points.slice(i);
      return last.points;
    }
  }
  const points = planMosaicPath(player, goal, district, obstacles);
  trialRoutes.set(state, { district, obstacles, x: goal.x, y: goal.y, points });
  return points;
}

// Active walking orders are authoritative, ahead of optional activities.
// The direction follows the next visible corner, not a line through a wall.
export function getCityBearing(state, { district, zones, layout, atlas, lantern, letter, objective, onward, lang }) {
  const fr = lang === 'fr';
  const run = state.relayRun;
  const request = state.pendingInteraction;
  let goal, kind, relayId;
  if (state.trialRun?.districtId === district.id && !request) {
    kind = 'trial';
    goal = trialReading(state.trialRun,state.player,state.obstacles,lang);
  } else if (state.flowRun?.districtId === district.id && !request) {
    kind = 'flow';
    goal = cityFlowReading(layout.flow, state.flowRun, state.t, lang);
  } else if (state.destination) {
    kind = 'route';
    goal = request && resolveTarget(state, district, zones, request.type, request.id);
    if (!goal) {
      const point = state.destination;
      const site = layout.sites.find(p => Math.hypot(point.x - p.x, point.y - p.y) < 5);
      relayId = site?.id;
      const view = atlas.views.find(p => p.id === point.vistaId || Math.hypot(point.x - p.x, point.y - p.y) < 5);
      goal = { ...point, title: site ? site.label + ' · ' + site[fr ? 'fr' : 'en']
        : view?.title || (fr ? 'Trajet en cours' : 'On the way') };
    }
  }
  if (!goal && run) {
    kind = 'race';
    const target = run.passed ? layout.sites.find(s => s.label === run.end) : layout.gate;
    if (target) goal = { x: target.x, y: target.y, title: run.passed ? (fr ? 'Relais ' : 'Relay ') + run.end : (fr ? 'Franchis la porte' : 'Cross the gate') };
  }
  if (!goal && lantern?.destination === district.id) {
    kind = 'lantern';
    if (lantern.marker) goal = { ...lantern.marker, title: lantern.label };
    else if (lantern.stage === 'meet') goal = resolveTarget(state, district, zones, 'npc', lantern.hero.id);
  }
  if (!goal && objective?.status === 'active' && objective.targetId) {
    kind = 'mission';
    goal = resolveTarget(state, district, zones, objective.targetType, objective.targetId);
  }
  if (!goal && letter?.districtId === district.id) {
    kind = 'letter';
    goal = resolveTarget(state, district, zones, letter.type, letter.id);
  }
  if (!goal && onward) {
    kind = lantern?.destination === onward.pendingInteraction.journeyTo ? 'lantern' : 'letter';
    goal = { ...onward.destination, title: onward.label };
  }
  // After the first switch the other one is the next exploration objective.
  // Active contracts, explicit destinations and timed runs still take priority.
  if (!goal) {
    const local = layout.sites.find(site => Math.hypot(site.x - state.player.x, site.y - state.player.y) < 43);
    const other = layout.sites.some(site => site.active) && layout.sites.find(site => !site.active);
    const target = other || local;
    if (target) {
      kind = 'relay';
      goal = { ...target, title: target.label + ' · ' + target[fr ? 'fr' : 'en'] };
    }
  }
  if (!goal) {
    kind = 'vista';
    goal = nearest(atlas.views.filter(item => !item.seen), state.player);
  }
  if (!goal) {
    kind = 'relay';
    const site = nearest(layout.sites.filter(item => !item.active), state.player);
    if (site) goal = { ...site, title: site.label + ' · ' + site[fr ? 'fr' : 'en'] };
  }
  if (!goal) return null;
  const trail = kind === 'trial' || kind === 'flow' || (kind === 'race' && layout.gate.opened) ? trialPath(state, district, goal) : null;
  const turn = kind === 'route' ? state.destinationRoute?.points?.[0] || goal : trail?.[0] || goal;
  const angle = Math.atan2(turn.y - state.player.y, turn.x - state.player.x);
  const sector = (8 + Math.round(angle * 4 / Math.PI)) % 8;
  const vistaId = kind === 'route' ? request?.vistaId || state.destination.vistaId : null;
  return { goal, kind, turn, angle, sector, vistaId, relayId, trail, crossing: Boolean(request?.journeyTo),
    nearby: Math.hypot(goal.x - state.player.x, goal.y - state.player.y) < 43 };
}

// Keep the optional walk independent of the three historical vistas. A
// completed atlas, its achievements and the Trace keep their original meaning.
export function discoverPromenade(progress, layout, step) {
  if (!step.distance || !layout.promenades?.length) return null;
  const { districtId } = step;
  const walk = { districtId, views: layout.promenades };
  const entry = discoverCityView({ cityAtlas: progress.cityPromenades }, walk, step);
  return entry && { spot: entry.view, progress: { ...progress, cityPromenades: entry.progress.cityAtlas } };
}
