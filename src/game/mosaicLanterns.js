import { MOSAIC_INTERACTION_RANGE, getMosaicZoneAnchor } from './mosaicCityRuntime.js';

// A voluntary City activity, separate from the current contract and its cargo.
// Persist identities and moves only. The itinerary, circuit and light reaching
// the socket are reconstructed from the same immutable design after reload.
const sites = [
  { id: 'west', x: 395, y: 160, symbol: '◇', fr: 'Losange · terrasse nord-ouest', en: 'Diamond · northwest terrace' },
  { id: 'east', x: 1480, y: 165, symbol: '△', fr: 'Triangle · terrasse nord-est', en: 'Triangle · northeast terrace' },
  { id: 'south', x: 1240, y: 1040, symbol: '○', fr: 'Cercle · quai sud', en: 'Circle · south quay' }
];
const benches = {
  archives: { id: 'rose', x: 1435, y: 560, symbol: '✧', fr: 'Rosace des Archives', en: 'Archive rose window' },
  forge: { id: 'beacon', x: 315, y: 785, symbol: '✦', fr: 'Phare de l’Atelier', en: 'Workshop beacon' }
};

// Indices in a four-column glass panel. Paths are only used to manufacture
// joinable pieces. Any connected path that actually reaches the exit works.
const paths = {
  archives: [[0, 4, 8, 9, 5, 1, 2, 6, 10, 11], [0, 1, 5, 4, 8, 9, 10, 6, 2, 3, 7, 11]],
  forge: [[0, 1, 2, 3, 7, 6, 5, 4, 8, 9, 10, 11], [0, 4, 5, 1, 2, 3, 7, 6, 10, 11]]
};
const rotate = ([a, b], count) => [(a + count) % 4, (b + count) % 4];
const steps = [-4, 1, 4, -1]; // north, east, south, west
const isRoute = value => value === 'archives' || value === 'forge';
const emptyMoves = () => Array(12).fill(0);
const own = (obj, key) => obj && Object.hasOwn(obj, key) ? obj[key] : null;
const seedFor = id => [...id].reduce((n, c) => Math.imul(n ^ c.codePointAt(0), 16777619) >>> 0, 2166136261);

function itinerary({ heroId, route }) {
  const first = seedFor(heroId) % sites.length;
  const direction = route === 'archives' ? 1 : -1;
  return sites.map((_, i) => sites[(first + direction * i + sites.length) % sites.length]);
}

export function getLanternCircuit({ heroId, route, turns }) {
  const seed = seedFor(heroId);
  const path = paths[route][seed % 2];
  const tiles = turns.map((count, i) => {
    const at = path.indexOf(i);
    const entry = at > 0 ? steps.indexOf(path[at - 1] - i) : 3;
    const exit = at >= 0 && at < path.length - 1 ? steps.indexOf(path[at + 1] - i) : 1;
    const offset = i === 0 ? 1 : (seed >>> (i * 2)) % 4;
    return rotate([entry, exit], count + offset);
  });
  const lit = [];
  let index = 0, incoming = 3;
  while (index >= 0 && index < 12 && !lit.includes(index) && tiles[index].includes(incoming)) {
    lit.push(index);
    const outgoing = tiles[index].find(edge => edge !== incoming);
    if (index === 11 && outgoing === 1) return { tiles, lit, solved: true };
    if ((outgoing === 1 && index % 4 === 3) || (outgoing === 3 && index % 4 === 0)) break;
    index += steps[outgoing];
    incoming = (outgoing + 2) % 4;
  }
  return { tiles, lit, solved: false };
}

// Reject unknown versions and non-prefix trails without deleting those saves.
function validRecord(record, hero, home) {
  if (!record || !hero || !home || record.version !== 1 || record.heroId !== hero.id || record.homeId !== home.id
    || record.universe !== hero.universe || home.universe !== hero.universe
    || typeof record.met !== 'boolean' || typeof record.installed !== 'boolean'
    || !Array.isArray(record.collected) || record.collected.length > 3
    || !Array.isArray(record.turns) || record.turns.length !== 12
    || !Array.from(record.turns).every(n => Number.isInteger(n) && n >= 0 && n < 4)) return false;
  if (record.route === null) return !record.installed && !record.collected.length && !record.turns.some(Boolean);
  if (!isRoute(record.route) || !record.met) return false;
  const order = itinerary(record);
  if (!Array.from(record.collected).every((id, i) => id === order[i].id)) return false;
  if (record.collected.length < 3) return !record.installed && !record.turns.some(Boolean);
  return !record.installed || getLanternCircuit(record).solved;
}

export function trackLantern(progress, hero, home) {
  if (!hero?.id || !hero.universe || hero.id === 'player_anchor' || !home?.id || hero.universe !== home.universe) return progress;
  const previous = progress.lanterns;
  const records = previous?.records;
  const old = own(records, hero.id);
  if (old !== null && (!validRecord(old, hero, home) || old.installed)) return progress;
  const record = old || { version: 1, heroId: hero.id, universe: hero.universe, homeId: home.id,
    met: false, route: null, collected: [], turns: emptyMoves(), installed: false };
  return { ...progress, lanterns: { ...previous, activeId: hero.id, records: { ...records, [hero.id]: record } } };
}

export function pauseLantern(progress) {
  if (!progress.lanterns?.activeId) return progress;
  return { ...progress, lanterns: { ...progress.lanterns, activeId: null } };
}

function readQuest(record, hero, home, lang) {
  const route = record.route;
  const collected = record.collected.length;
  const order = route ? itinerary(record) : [];
  const stage = record.installed ? 'done' : !record.met ? 'meet' : !route ? 'choose' : collected < 3 ? 'trail' : 'assemble';
  const destination = stage === 'assemble' || stage === 'done' ? route : home.id;
  const marker = stage === 'trail' ? order[collected] : stage === 'assemble' ? benches[route] : null;
  const color = /^#[0-9a-f]{6}$/i.test(hero.secondaryColor) ? hero.secondaryColor : '#ffca7e';
  const label = marker ? marker[lang === 'fr' ? 'fr' : 'en'] : hero.name;
  const targetId = marker ? 'lantern::' + hero.id + '::' + marker.id : hero.id;
  return { hero, home, record, stage, order, marker, color, label, targetId, destination };
}

export function getLanternBook(progress, owned, districts, lang) {
  const saved = progress?.lanterns;
  const installed = [], byId = new Map();
  let active = null;
  if (saved?.records && typeof saved.records === 'object') {
    const roster = new Map(owned.map(hero => [hero.id, hero]));
    for (const [id, record] of Object.entries(saved.records)) {
      const hero = roster.get(id), home = own(districts, record?.homeId);
      if (!validRecord(record, hero, home)) continue;
      const quest = readQuest(record, hero, home, lang);
      byId.set(id, quest);
      if (record.installed) installed.push(quest);
      else if (id === saved.activeId) active = quest;
    }
  }
  return { active, installed, byId, unavailable: Boolean(saved?.activeId && !active) };
}

// Keep a followed trail first. Otherwise prefer the most advanced paused
// resident, then a missing light in a collection that has already begun.
export function nextCityLantern(book, residents, districts, progress) {
  if (book.unavailable) return null;
  const steps = record => Number(record.met) + Number(Boolean(record.route)) + record.collected.length;
  let candidate = book.active;
  if (!candidate) {
    for (const quest of book.byId.values()) {
      if (!quest.record.installed && (!candidate || steps(quest.record) > steps(candidate.record))) candidate = quest;
    }
  }
  if (candidate) return { hero: candidate.hero, destination: candidate.destination, steps: steps(candidate.record) };
  if (!book.installed.length) return null;
  const hero = residents.find(item => !own(progress.lanterns?.records, item.id));
  const home = hero && Object.values(districts).find(item => item.universe === hero.universe);
  return home ? { hero, destination: home.id, steps: 0 } : null;
}

function write(progress, quest, changes) {
  const saved = progress.lanterns;
  if (saved?.activeId !== quest?.hero.id || !quest || own(saved.records, saved.activeId) !== quest.record) return progress;
  const record = { ...quest.record, ...changes };
  if (!validRecord(record, quest.hero, quest.home)) return progress;
  return { ...progress, lanterns: { ...saved, activeId: record.installed ? null : saved.activeId,
    records: { ...saved.records, [record.heroId]: record } } };
}

export function chooseLanternRoute(progress, quest, route) {
  if (quest?.stage !== 'choose' || !isRoute(route)) return progress;
  return write(progress, quest, { route });
}

export function getLanternZones(quest, district, lang) {
  if (!quest?.marker || quest.destination !== district.id) return [];
  const markers = quest.stage === 'trail'
    ? quest.order.filter(item => !quest.record.collected.includes(item.id)) : [quest.marker];
  return markers.map(marker => ({
    id: 'lantern::' + quest.hero.id + '::' + marker.id, action: 'lantern', heroId: quest.hero.id,
    districtId: district.id, symbol: marker.symbol, color: quest.color, isBench: quest.stage === 'assemble',
    label: marker[lang === 'fr' ? 'fr' : 'en'], x: marker.x - 25, y: marker.y - 25, w: 50, h: 50
  }));
}

function matches(quest, district, hit) {
  if (!quest || quest.destination !== district.id || hit?.id !== quest.targetId
    || !Number.isFinite(hit.distance) || hit.distance < 0) return false;
  if (quest.stage === 'meet') {
    const hero = hit.target?.hero;
    return hit.type === 'npc' && hit.distance <= MOSAIC_INTERACTION_RANGE.npc && hero?.id === quest.hero.id
      && hero.universe === quest.home.universe && district.universe === hero.universe;
  }
  const zone = hit.target;
  if (hit.type !== 'zone' || hit.distance > MOSAIC_INTERACTION_RANGE.zone || !quest.marker
    || zone?.action !== 'lantern' || zone.id !== hit.id || zone.heroId !== quest.hero.id || zone.districtId !== district.id) return false;
  const center = getMosaicZoneAnchor(zone);
  return center.x === quest.marker.x && center.y === quest.marker.y && hit.x === center.x && hit.y === center.y;
}

export function visitLanternStop(progress, quest, district, hit) {
  if (!matches(quest, district, hit)) return progress;
  if (quest.stage === 'meet') return write(progress, quest, { met: true });
  if (quest.stage === 'trail') return write(progress, quest,
    { collected: [...quest.record.collected, quest.marker.id] });
  return progress;
}

// A journal preview has no authority to operate the workbench. Re-resolve
// its identity and range on every turn and again when hanging the light.
export function operateLantern(progress, quest, district, hit, action) {
  if (quest?.stage !== 'assemble' || !matches(quest, district, hit)) return progress;
  if (action === 'install') {
    if (!getLanternCircuit(quest.record).solved) return progress;
    return write(progress, quest, { installed: true });
  }
  if (action === 'reset') return write(progress, quest, { turns: emptyMoves() });
  if (!Number.isInteger(action) || action < 0 || action >= 12) return progress;
  const turns = quest.record.turns.map((turn, index) => index === action ? (turn + 1) % 4 : turn);
  return write(progress, quest, { turns });
}

export function isLanternBench(quest, district, hit) {
  return quest?.stage === 'assemble' && matches(quest, district, hit);
}

// Point out a single useful turn on a known valid route without applying it.
export function getLanternHint(record) {
  const { tiles, solved } = getLanternCircuit(record);
  if (solved) return null;
  const path = paths[record.route][seedFor(record.heroId) % 2];
  for (let i = 0; i < path.length; i++) {
    const index = path[i];
    const entry = i ? steps.indexOf(path[i - 1] - index) : 3;
    const exit = i + 1 < path.length ? steps.indexOf(path[i + 1] - index) : 1;
    if (!tiles[index].includes(entry) || !tiles[index].includes(exit)) return { index, entry, exit };
  }
  return null;
}
