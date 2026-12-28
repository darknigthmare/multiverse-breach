import { createExtinctionDistrict, getExtinctionDeliveryHint, tickExtinctionDelivery } from './extinctionDistricts.js';
import { interiorPlans } from './mosaicInteriorPlans.js';
import { EXTINCTION_OPTIONAL_TERRAINS } from './extinctionOptionalTerrains.js';

/** Optional world layout. Keep the route, passages, mission coordinates and
 * launch rails of the selected classic arena. Distances are in world units.
 * The two cover pieces frame a clear central lane for relay operations.
 */
const text = (fr, en) => ({ fr, en });

// The floor and the plan draw the same north-up symbols. Effects are passive,
// local to the grounded player and never require an extra input.
const effects = {
  current: {
    label: text('Vitesse +25 %', 'Speed +25%'),
    glyph: [[-.55, -.45], [0, -.07], [.55, -.45], [0, .57]]
  },
  chorus: {
    label: text('Récupération du rôle ×2', 'Role recharge ×2'),
    glyph: [[-.47, .5], [.47, .5], [.08, 0], [.47, -.5], [-.47, -.5], [-.08, 0]]
  },
  haven: {
    label: text('Dégâts des failles ÷2', 'Rift damage halved'),
    glyph: [[0, .56], [.5, .35], [.4, -.23], [0, -.6], [-.4, -.23], [-.5, .35]]
  },
  gate: {
    label: text('Recharge A/B ×4', 'A/B recharge ×4'),
    glyph: [[-.5, -.55], [-.5, .5], [.5, .5], [.5, -.55], [.2, -.55], [.2, .2], [-.2, .2], [-.2, -.55]]
  }
};

// Place the circle on the approach side of its landmark, outside the jump
// lanes. Broad cover blocks a cross-lane path, deep cover splits the flank.
function flank(effect, x, y, deep = false, call = null) {
  const w = deep ? .66 : 1.23, h = deep ? 1.75 : .68;
  // Clear the opening rails and the side stands in Champion Pit with
  // enough room for the full player radius, even at the edge of the ring.
  const wy = Math.max(5.25, y - 1.58);
  const wx = wy > 6.7 ? Math.sign(x) * 2.7 : x;
  return {
    circle: { wx, wy, radius: 1.14, effect, call, ...effects[effect] },
    cover: { id: x < 0 ? 'echo-west' : 'echo-east', kind: 'pylon', x: x - w / 2, y, w, h, height: 2.8 }
  };
}

function terrain(fr, en, accent, west, east) {
  return { name: text(fr, en), accent, circles: [west.circle, east.circle], cover: [west.cover, east.cover] };
}

// World keys, places and palette from originalUniversesManifest.json. Keep
// this small index independent of the full campaign and roster modules.
const terrains = new Map([
  ['Nexus de Convergence', terrain('Parvis d’A.R.C.A.', 'A.R.C.A. Forecourt', '#77edff',
    flank('current', -2.92, 7.1, false, text('Rampe du relais', 'Relay ramp')),
    flank('haven', 2.92, 7.1, false, text('Abri de l’Ancre', 'Anchor shelter')))],
  ['Neon Requiem', terrain('Bazar de la Ligne-Pluie', 'Rainline Bazaar', '#2fffe0',
    flank('current', -2.9, 6.8, true, text('Rigole des enseignes', 'Neon runnel')),
    flank('chorus', 2.87, 9.1, false, text('Écho de la Ligne-Pluie', 'Rainline echo')))],
  ['The Aether Crown', terrain('Pont du Marché de Cuivre', 'Coppermarket Skybridge', '#e7b85a',
    flank('chorus', -3.07, 7, true, text('Soufflet des dinandiers', 'Coppersmiths’ bellows')),
    flank('current', 3.07, 7, true, text('Ascenseur à vapeur', 'Steam lift')))],
  ['Meridian Clockwork', terrain('Place aux Mille Cadrans', 'Piazza of a Thousand Dials', '#f6d68a',
    flank('chorus', -2.85, 8.8, false, text('Volant du carillon', 'Chime flywheel')),
    flank('current', 3.16, 6.8, true, text('Course de l’aiguille', 'Sweep of the hand')))],
  ['Iron Tempest', terrain('Tranchées de la Ligne-Cendre', 'Ashline Trenches', '#ffa95f',
    flank('haven', -3.1, 8.95, true, text('Abri des gueules noires', 'Coalface dugout')),
    flank('current', 3.02, 6.8, true, text('Voie des estafettes', 'Runner trench')))],
  ['Helios 56', terrain('Exposition Tomorrowville', 'Tomorrowville Expo', '#64e2ea',
    flank('current', -3.17, 8.6, true, text('Ruban des aérocars', 'Skycar strip')),
    flank('chorus', 2.87, 6.8, false, text('Pavillon des dynamos', 'Dynamo pavilion')))],
  ['Kemet: The Devoured Sun', terrain('Salle des Deux Vérités', 'Hall of Two Truths', '#f4d35e',
    flank('haven', -2.85, 8.6, false, text('Aile de Maât', 'Wing of Ma’at')),
    flank('chorus', 2.85, 8.6, false, text('Plateau du cœur', 'Heart pan')))],
  ['Imperium Aeternum', terrain('Forum des Quatre Époques', 'Forum of Four Eras', '#ebcc66',
    flank('haven', -3.02, 7.3, true, text('Tortue du Forum', 'Forum testudo')),
    flank('chorus', 2.89, 9.7, false, text('Écho des tribuns', 'Tribunes’ echo')))],
  ['Aegea: War of the Moirai', terrain('Labyrinthe Vivant', 'Living Labyrinth', '#82bcff',
    flank('chorus', -2.84, 6.8, false, text('Fuseau des Moires', 'Spindle of the Moirai')),
    flank('current', 3.17, 9.5, true, text('Fil du retour', 'Homeward thread')))],
  ['Nine Realms: Last Twilight', terrain('Ruines du Bifröst', 'Bifrost Ruins', '#8ecae6',
    flank('current', -2.87, 9.6, false, text('Éclat du Bifröst', 'Bifrost shard')),
    flank('haven', 3.17, 7.25, true, text('Mur des boucliers', 'Shield wall')))],
  ['Tawantinsuyu: The Split Sun', terrain('Qhapaq Ñan des Falaises', 'Cliff Qhapaq Ñan', '#e9c46a',
    flank('current', -3.1, 6.8, true, text('Relais des chasquis', 'Chasqui relay')),
    flank('haven', 3.1, 9.55, true, text('Tambo des falaises', 'Cliff tambo')))],
  ['Yomi no Kage', terrain('Forêt des Torii inversés', 'Forest of Inverted Torii', '#ff94a4',
    flank('chorus', -2.88, 9.6, false, text('Cloche à rebours', 'Backwards bell')),
    flank('haven', 2.88, 6.8, false, text('Refuge des rubans', 'Ribbon sanctuary')))],
  ['Mandate of Nine Heavens', terrain('Cité des Lanternes sans Ombre', 'City of Shadowless Lanterns', '#f4d35e',
    flank('chorus', -3.16, 8.9, true, text('Tambour de la veille', 'Watch drum')),
    flank('haven', 3.16, 8.9, true, text('Toit des lanternes', 'Lantern roof')))],
  ['Mythos Primordia', terrain('Temple avant les Dieux', 'Temple Before Gods', '#ff97bc',
    flank('haven', -2.88, 6.8, false, text('Seuil sans nom', 'Nameless threshold')),
    flank('chorus', 3.07, 9.15, true, text('Premier souffle', 'First breath')))],
  ['The Crownless Sea', terrain('Port Sans Pavillon', 'Port Without a Flag', '#5adeff',
    flank('current', -2.89, 8.1, false, text('Sillage des contrebandiers', 'Smugglers’ wake')),
    flank('haven', 2.9, 9.95, false, text('Abri sous la jetée', 'Pier shelter')))],
  ['Aetherion: Seven Laws of Magic', terrain('Bibliothèque des Sorts Vivants', 'Library of Living Spells', '#7df9ff',
    flank('chorus', -3.01, 9.5, true, text('Encrier des sept lois', 'Seven Laws inkwell')),
    flank('current', 3.01, 7.95, true, text('Galerie des feuillets', 'Gallery of leaves')))],
  ['Infernum: Nine Pits', terrain('Marché des Contrats Brûlants', 'Market of Burning Contracts', '#ff9b4a',
    flank('haven', -2.89, 9.4, false, text('Sceau de sursis', 'Seal of reprieve')),
    flank('current', 2.89, 6.8, false, text('Allée des créanciers', 'Creditors’ alley')))],
  ['Ilyr Concordat', terrain('Lune vivante Nym', 'Nym Living Moon', '#77f2ff',
    flank('chorus', -2.84, 6.8, false, text('Chœur Nym', 'Nym choir')),
    flank('haven', 3.12, 9.6, true, text('Voix tardive', 'Late voice')))],
  ['The Drowned Testament', terrain('Port de Greywake à marée basse', 'Greywake Harbor at Low Tide', '#70d6ff',
    flank('haven', -3.15, 7.1, true, text('Coque à sec', 'Beached hull')),
    flank('current', 2.86, 8.95, false, text('Courant de jusant', 'Ebb current')))],
  ['Valedor: The Shattered Crown', terrain('Carrefour de la Cité Libre', 'Free City Crossroads', '#8fefb5',
    flank('haven', -2.87, 7.7, false, text('Écu des affranchis', 'Freefolk shield')),
    flank('chorus', 2.87, 7.7, false, text('Cloche du carrefour', 'Crossroads bell')))],
  ['Aevum Fracture', terrain('Capitale aux Quatre Minuits', 'Capital of Four Midnights', '#4cc9f0',
    flank('chorus', -2.9, 9.95, false, text('Minuit en boucle', 'Midnight loop')),
    flank('current', 3.01, 7.1, true, text('Seconde volée', 'Stolen second')))]
]);

const benefits = {
  scan: text('Ennemis ralentis 5 s', 'Enemies slowed for 5s'),
  armor: text('+15 armure', '+15 armor'),
  heal: text('+24 PV · surplus converti en armure à 50 %', '+24 HP · half of excess becomes armor'),
  cleanse: text('Protection contre les failles 6 s', 'Rift shield for 6s'),
  refresh: text('Rôle et passages A/B prêts', 'Role and gates A/B ready'),
  sprint: text('Sprint 4 s', 'Sprint for 4s')
};
const bonusTicks = { cleanse: 360, sprint: 240, scan: 300 };
// Each gate sits clear of the mandatory beacons, launch rails and landing
// lanes. The narrow gates split the central path, broad ones shelter a turn.
const sealDepth = { extraction: 7.75, last_signal: 8.1, infestation: 6.65, hunt: 12.25 };
function linkedTerrain(base, universe, site) {
  const { name, accent, landmarks, seal, reward, reverseReward } = site;
  const calls = landmarks.map(c => text(c.fr, c.en));
  const link = { reward, benefit: benefits[reward], open: false,
    ...(reverseReward ? { reverseReward, reverseBenefit: benefits[reverseReward] } : {}) };
  if (site.district) {
    return {
      ...base, layout: 'resonance', universe, name, accent, district: site.district,
      circles: landmarks.map(({ effect, wx, wy, radius }, i) => ({
        wx, wy, radius, effect, number: i + 1, call: calls[i], ...effects[effect]
      })),
      link: { ...link, wall: site.wall },
      obstacles: [...base.obstacles, ...site.covers, site.wall]
    };
  }
  const pair = landmarks.map((c, i) => flank(c.effect, c.x, c.y, c.deep, calls[i]));
  const fin = seal === 'finWest' || seal === 'finEast';
  const column = seal === 'spine' || fin;
  const w = column ? .86 : seal === 'bar' ? 2.4 : 1.58;
  const h = column ? 2.05 : .72;
  const offset = { finWest: -.54, finEast: .54, west: -.4, east: .4 }[seal] || 0;
  const wall = { id: 'resonance-seal', kind: 'pylon', height: 2.8, shutter: 'link',
    x: offset - w / 2, y: sealDepth[base.id] - h / 2, w, h, color: accent };
  return {
    ...base, layout: 'resonance', universe, name, accent,
    circles: pair.map(({ circle }, i) => ({ ...circle, number: i + 1 })),
    link: { ...link, wall },
    obstacles: [...base.obstacles, ...pair.map(p => p.cover), wall]
  };
}

export function createExtinctionResonance(base, universe) {
  if (!base || base.layout || !Object.hasOwn(sealDepth, base.id)) return null;
  const localMode = interiorPlans[universe]?.[1];
  const site = EXTINCTION_OPTIONAL_TERRAINS.get(universe);
  if (site) return { ...linkedTerrain(base, universe, site), localMode };
  const terrain = terrains.get(universe);
  if (!terrain) {
    const district = createExtinctionDistrict(base, universe, sealDepth[base.id]);
    return district ? { ...linkedTerrain(base, universe, district), localMode } : null;
  }
  return {
    ...base, layout: 'resonance', universe, localMode, name: terrain.name, accent: terrain.accent,
    circles: terrain.circles, obstacles: [...base.obstacles, ...terrain.cover]
  };
}

// A map pin suggests a direction. Only a grounded visit commits the route,
// so the player can still change their mind on the way to the first circle.
export function getExtinctionLinkTarget(state) {
  const reverse = state.linkArmed ? state.linkReverse : state.routeChoice === 'link-reverse';
  const index = state.linkArmed && !state.delivery?.returning ? (reverse ? 0 : 1) : (reverse ? 1 : 0);
  return state.arena.circles[index];
}

function applyLinkReward(state, reward, expires) {
  if (reward === 'armor') state.armor = (state.armor || 0) + 15;
  if (reward === 'sprint') state.sprintUntil = Math.max(state.sprintUntil || 0, expires);
  if (reward === 'scan') state.scan = Math.max(state.scan || 0, bonusTicks.scan);
  if (reward === 'cleanse') state.riftGuardUntil = expires;
  if (reward === 'refresh') {
    state.skillCooldown = 0;
    state.roleReadyAt = state.gateReadyAt = state.t;
  }
  if (reward === 'heal') {
    const gained = Math.min(24, Math.max(0, state.maxHp - state.hp));
    state.hp += gained;
    state.armor = (state.armor || 0) + Math.floor((24 - gained) / 2);
  }
}

// Swapping arena identity invalidates both the visibility graph and baked
// materials. Neither the preview nor the next run inherits an open shortcut.
function touchLink(state, circle) {
  const { arena, lang = 'fr' } = state;
  const { link } = arena;
  if (link.open || (!circle && !state.linkArmed)) return;
  const guiding = state.routeChoice === 'link' || state.routeChoice === 'link-reverse';
  if (!state.linkArmed) {
    if (circle.number === 2 && !link.reverseReward) return;
    state.linkArmed = true;
    state.linkReverse = circle.number === 2;
    if (arena.district) state.delivery = {
      start: state.t, lastTick: state.t, held: 0, crossings: state.crossings || 0, returning: false, jumped: false
    };
    if (guiding) {
      state.routeChoice = 'link';
      state.guideGateId = null;
    }
    const count = arena.district?.mode === 'signal' ? '1/3' : '1/2';
    state.statusText = (lang === 'fr' ? 'Relais ' : 'Relay ') + count
      + (lang === 'fr' ? ' · Rejoins ' : ' · Reach ') + getExtinctionLinkTarget(state).call[lang];
    return;
  }
  const arrived = circle === getExtinctionLinkTarget(state);
  if (arena.district ? !tickExtinctionDelivery(state, arrived) : !arrived) return;
  const reward = state.linkReverse ? link.reverseReward : link.reward;
  const expires = state.t + (bonusTicks[reward] || 0);
  state.arena = { ...arena, link: { ...link, reward, benefit: benefits[reward], open: true, expires },
    obstacles: arena.obstacles.filter(box => box.id !== link.wall.id) };
  if (guiding) {
    state.routeChoice = 'mission';
    state.guideGateId = null;
  }
  applyLinkReward(state, reward, expires);
  state.statusText = (lang === 'fr' ? 'Raccourci ouvert · ' : 'Shortcut open · ') + benefits[reward][lang];
}

export function getExtinctionLinkHint(state, lang) {
  const arena = state.arena;
  if (!arena?.link || state.phase !== 'running') return null;
  const { link } = arena;
  const fr = lang === 'fr';
  if (link.open) {
    const ticks = link.expires - state.t;
    if (ticks > 0) {
      const label = link.reward === 'cleanse' ? (fr ? 'Bouclier de faille' : 'Rift shield')
        : link.reward === 'scan' ? (fr ? 'Ralentissement' : 'Slow') : 'Sprint';
      return '↔ ' + label + ' · ' + Math.ceil(ticks / 60) + ' s';
    }
    return fr ? 'Raccourci ouvert' : 'Shortcut open';
  }
  if (link.reverseReward && !state.linkArmed && !['link', 'link-reverse'].includes(state.routeChoice)) {
    return fr ? '↔ Départ au choix · 1 ou 2' : '↔ Start at 1 or 2';
  }
  const target = getExtinctionLinkTarget(state);
  if (state.delivery) return '↔ ' + target.number + ' · ' + getExtinctionDeliveryHint(state, lang);
  const side = target.wx < 0 ? (fr ? 'Ouest' : 'West') : (fr ? 'Est' : 'East');
  return (link.reverseReward ? '↔ ' + target.number : target.number + '/2') + ' · ' + target.call[lang] + ' · ' + side;
}

export function getExtinctionCircle(state) {
  if (!state.arena?.circles || state.phase !== 'running' || state.hp <= 0
      || state.jumpHeight || state.jumpVelocity) return null;
  return state.arena.circles.find(c => Math.hypot(c.wx - state.px, c.wy - state.py) <= c.radius) || null;
}

const normal = { speed: 1, riftDamage: 22 };
const current = { speed: 1.25, riftDamage: 22 };
const haven = { speed: 1, riftDamage: 11 };
const shield = { speed: 1, riftDamage: 0 };
const shieldCurrent = { speed: 1.25, riftDamage: 0 };

// Called only on active simulation ticks. Keep the ready cue synchronized
// with the real cooldown, including the tick that reaches zero.
export function tickExtinctionTerrain(state) {
  if (state.phase !== 'running' || state.paused || state.hp <= 0) return normal;
  const circle = getExtinctionCircle(state);
  if (state.arena?.link) touchLink(state, circle);
  const effect = circle?.effect;
  if (effect === 'gate' && state.gateReadyAt > state.t) state.gateReadyAt = Math.max(state.t, state.gateReadyAt - 3);
  if (state.skillCooldown > 0) {
    state.skillCooldown = Math.max(0, state.skillCooldown - (effect === 'chorus' ? 2 : 1));
    if (effect === 'chorus') state.roleReadyAt = state.t + state.skillCooldown;
  }
  if (state.riftGuardUntil > state.t) return effect === 'current' ? shieldCurrent : shield;
  return effect === 'current' ? current : effect === 'haven' ? haven : normal;
}
