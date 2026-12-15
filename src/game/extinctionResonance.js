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
    flank('current', -2.92, 7.1), flank('haven', 2.92, 7.1))],
  ['Neon Requiem', terrain('Bazar de la Ligne-Pluie', 'Rainline Bazaar', '#2fffe0',
    flank('current', -2.9, 6.8, true), flank('chorus', 2.87, 9.1))],
  ['The Aether Crown', terrain('Pont du Marché de Cuivre', 'Coppermarket Skybridge', '#e7b85a',
    flank('chorus', -3.07, 7, true), flank('current', 3.07, 7, true))],
  ['Meridian Clockwork', terrain('Place aux Mille Cadrans', 'Piazza of a Thousand Dials', '#f6d68a',
    flank('chorus', -2.85, 8.8), flank('current', 3.16, 6.8, true))],
  ['Iron Tempest', terrain('Tranchées de la Ligne-Cendre', 'Ashline Trenches', '#ffa95f',
    flank('haven', -3.1, 8.95, true), flank('current', 3.02, 6.8, true))],
  ['Helios 56', terrain('Exposition Tomorrowville', 'Tomorrowville Expo', '#64e2ea',
    flank('current', -3.17, 8.6, true), flank('chorus', 2.87, 6.8))],
  ['Kemet: The Devoured Sun', terrain('Salle des Deux Vérités', 'Hall of Two Truths', '#f4d35e',
    flank('haven', -2.85, 8.6), flank('chorus', 2.85, 8.6))],
  ['Imperium Aeternum', terrain('Forum des Quatre Époques', 'Forum of Four Eras', '#ebcc66',
    flank('haven', -3.02, 7.3, true), flank('chorus', 2.89, 9.7))],
  ['Aegea: War of the Moirai', terrain('Labyrinthe Vivant', 'Living Labyrinth', '#82bcff',
    flank('chorus', -2.84, 6.8), flank('current', 3.17, 9.5, true))],
  ['Nine Realms: Last Twilight', terrain('Ruines du Bifröst', 'Bifrost Ruins', '#8ecae6',
    flank('current', -2.87, 9.6), flank('haven', 3.17, 7.25, true))],
  ['Tawantinsuyu: The Split Sun', terrain('Qhapaq Ñan des Falaises', 'Cliff Qhapaq Ñan', '#e9c46a',
    flank('current', -3.1, 6.8, true), flank('haven', 3.1, 9.55, true))],
  ['Yomi no Kage', terrain('Forêt des Torii inversés', 'Forest of Inverted Torii', '#ff94a4',
    flank('chorus', -2.88, 9.6), flank('haven', 2.88, 6.8))],
  ['Mandate of Nine Heavens', terrain('Cité des Lanternes sans Ombre', 'City of Shadowless Lanterns', '#f4d35e',
    flank('chorus', -3.16, 8.9, true), flank('haven', 3.16, 8.9, true))],
  ['Mythos Primordia', terrain('Temple avant les Dieux', 'Temple Before Gods', '#ff97bc',
    flank('haven', -2.88, 6.8), flank('chorus', 3.07, 9.15, true))],
  ['The Crownless Sea', terrain('Port Sans Pavillon', 'Port Without a Flag', '#5adeff',
    flank('current', -2.89, 8.1), flank('haven', 2.9, 9.95))],
  ['Aetherion: Seven Laws of Magic', terrain('Bibliothèque des Sorts Vivants', 'Library of Living Spells', '#7df9ff',
    flank('chorus', -3.01, 9.5, true), flank('current', 3.01, 7.95, true))],
  ['Infernum: Nine Pits', terrain('Marché des Contrats Brûlants', 'Market of Burning Contracts', '#ff9b4a',
    flank('haven', -2.89, 9.4), flank('current', 2.89, 6.8))],
  ['Ilyr Concordat', terrain('Lune vivante Nym', 'Nym Living Moon', '#77f2ff',
    flank('chorus', -2.84, 6.8, false, text('Chœur Nym', 'Nym choir')),
    flank('haven', 3.12, 9.6, true, text('Voix tardive', 'Late voice')))],
  ['The Drowned Testament', terrain('Port de Greywake à marée basse', 'Greywake Harbor at Low Tide', '#70d6ff',
    flank('haven', -3.15, 7.1, true), flank('current', 2.86, 8.95))],
  ['Valedor: The Shattered Crown', terrain('Carrefour de la Cité Libre', 'Free City Crossroads', '#8fefb5',
    flank('haven', -2.87, 7.7), flank('chorus', 2.87, 7.7))],
  ['Aevum Fracture', terrain('Capitale aux Quatre Minuits', 'Capital of Four Midnights', '#4cc9f0',
    flank('chorus', -2.9, 9.95), flank('current', 3.01, 7.1, true))]
]);

export function createExtinctionResonance(base, universe) {
  const terrain = terrains.get(universe);
  if (!terrain || !base || base.layout) return null;
  return {
    ...base, layout: 'resonance', universe, name: terrain.name, accent: terrain.accent,
    circles: terrain.circles, obstacles: [...base.obstacles, ...terrain.cover]
  };
}

export function getExtinctionCircle(state) {
  if (!state.arena?.circles || state.phase !== 'running' || state.hp <= 0
      || state.jumpHeight || state.jumpVelocity) return null;
  return state.arena.circles.find(c => Math.hypot(c.wx - state.px, c.wy - state.py) <= c.radius) || null;
}

const normal = { speed: 1, riftDamage: 22 };
const current = { speed: 1.25, riftDamage: 22 };
const haven = { speed: 1, riftDamage: 11 };

// Called only on active simulation ticks. Keep the ready cue synchronized
// with the real cooldown, including the tick that reaches zero.
export function tickExtinctionTerrain(state) {
  if (state.phase !== 'running' || state.paused || state.hp <= 0) return normal;
  const effect = getExtinctionCircle(state)?.effect;
  if (state.skillCooldown > 0) {
    state.skillCooldown = Math.max(0, state.skillCooldown - (effect === 'chorus' ? 2 : 1));
    if (effect === 'chorus') state.roleReadyAt = state.t + state.skillCooldown;
  }
  return effect === 'current' ? current : effect === 'haven' ? haven : normal;
}
