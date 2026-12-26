import { districtRoute } from './districtRpgSites.js';
import { interiorFor } from './mosaicInterior.js';
import { getUniverseHubId } from './mosaicHubId.js';

const text = (fr, en) => ({ fr, en });
const rules = {
  signal: {
    rule: text('Écho', 'Echo'),
    instruction: text('Repars de la même plaque.', 'Take off from the same plate.'),
    pad: 'same'
  },
  defense: {
    rule: text('Couverture', 'Cover'),
    instruction: text('Freine le second saut.', 'Brake on the second jump.'),
    arc: 'short'
  },
  outage: {
    rule: text('Délestage', 'Load shedding'),
    instruction: text('Fais un saut long au deuxième passage.', 'Use a long jump on the second pass.'),
    arc: 'long'
  },
  freight: {
    rule: text('Transbordement', 'Transfer'),
    instruction: text('Change de plaque de départ.', 'Switch launch plates.'),
    pad: 'different'
  },
  stealth: {
    rule: text('Pas feutrés', 'Soft steps'),
    instruction: text('Repars de la même plaque et freine.', 'Take off from the same plate and brake.'),
    pad: 'same', arc: 'short'
  },
  glide: {
    rule: text('Revers', 'Reversal'),
    instruction: text('Inverse le sens du saut.', 'Reverse your jump direction.'),
    direction: -1
  },
  surge: {
    rule: text('Sillage', 'Slipstream'),
    instruction: text('Garde le même sens de saut.', 'Jump in the same direction.'),
    direction: 1
  },
  duel: {
    rule: text('Réplique', 'Reprise'),
    instruction: text('Répète le même saut, court ou long.', 'Repeat the first arc, short or long.'),
    arc: 'repeat'
  },
  ascent: {
    rule: text('Contretemps', 'Offbeat'),
    instruction: text('Alterne saut court et saut long.', 'Alternate short and long jumps.'),
    arc: 'alternate'
  }
};
const cache = new Map();

// The room's seven playable rows, cropped to its central seven columns.
// A one represents an actual wall, including the floor beneath a catwalk.
function inlay(room) {
  return room.tiles.slice(1, 8).map(row => parseInt(row.slice(3, 10).replaceAll('#', '1').replaceAll('.', '0'), 2));
}
const reward = (resource, amount) => ({ resource, amount });
const shortFinish = new Set(['defense', 'stealth']);
const withRelay = new Set(['ascent', 'signal', 'freight', 'duel', 'outage']);

export function districtVenue(universe) {
  if (cache.has(universe)) return cache.get(universe);
  const route = districtRoute(universe);
  if (!route) return undefined;
  const [name, biome, palette, [first, plaza, last], points] = route;
  const room = interiorFor(universe);
  const mode = room.mode;
  const [a, b, c, d, e] = points;
  const span = Math.abs(e[0] - a[0]);
  const climb = Math.abs(b[1] - a[1]) + Math.abs(c[1] - b[1]);
  const descent = Math.abs(d[1] - c[1]) + Math.abs(e[1] - d[1]);

  // A long survey spreads launch pads apart. Steeper approaches lift the
  // fighter, longer first legs impart speed. Mirror even asymmetric streets
  // for fair starting positions, keeping both projected landings in bounds.
  const inward = mode !== 'surge' && mode !== 'glide';
  const spread = Math.max(0, Math.min(1, (span - 400) / 1250));
  const offset = inward ? .354 - .132 * spread : .405 - .052 * spread;
  const lift = 516 + Math.round(115 * climb / (climb + 240));
  const speed = inward
    ? 287 + Math.round(Math.min(135, Math.abs(b[0] - a[0]) * .25))
    : 220 + Math.round(53 * descent / (descent + 180));
  const radius = 27 + Math.round(16 * descent / (descent + 200));
  const recharge = radius < 34 ? 6 : 5;
  const meter = reward('meter', 9 + Math.round((43 - radius) / 3));
  const guard = reward('guard', 16 + Math.round((43 - radius) / 2));
  // Guard regenerates during cooldown. Never *require* a depleted guard
  // on the follow-up. A valid relay can pay out even if guard is full.
  const shortMeter = shortFinish.has(mode) || (mode !== 'outage' && a[0] > e[0]);
  const id = 'district-' + getUniverseHubId(universe);
  const relay = withRelay.has(mode) ? {
    lift: 548 + Math.round(104 * descent / (descent + 250)),
    speed: 219 + Math.round(124 * span / 1650)
  } : null;
  const layout = {
    id, ...text(...name), color: palette[3], offset, inward, lift, speed, relay,
    field: {
      id, tile: inlay(room), radius, recharge, place: text(plaza[0], plaza[1]),
      short: shortMeter ? meter : guard, long: shortMeter ? guard : meter,
      district: {
        ...rules[mode], mode, biome, colors: palette, points,
        relay: [text(first[0], first[1]), text(last[0], last[1])],
        window: 7, reward: reward('meter', recharge + Number(mode === 'stealth'))
      }
    }
  };
  cache.set(universe, layout);
  return layout;
}

// Store a concrete contract for the second takeoff. The HUD, CPU, inlays
// and landing validator all use this exact target. No unit IDs survive a tag.
export function districtFollowUp(rule, leap, arc, recharge) {
  const follow = { remaining: recharge + rule.window };
  if (rule.direction) follow.direction = rule.direction * leap.direction;
  if (rule.pad) {
    follow.pad = leap.pad;
    follow.same = rule.pad === 'same';
  }
  if (rule.arc) {
    follow.arc = rule.arc === 'repeat' ? arc : rule.arc === 'alternate'
      ? (arc === 'long' ? 'short' : 'long') : rule.arc;
  }
  return follow;
}

export function acceptsPad(follow, pad, direction) {
  return (!follow.direction || !direction || follow.direction === direction)
    && (follow.pad == null || (pad === follow.pad) === follow.same);
}

export function followsRoute(follow, leap, arc) {
  return !!follow && acceptsPad(follow, leap.pad, leap.direction) && (!follow.arc || follow.arc === arc);
}

export function followUpText(follow, lang) {
  const fr = lang === 'fr';
  const parts = [];
  if (follow.direction) parts.push(follow.direction < 0 ? (fr ? 'Gauche' : 'Left') : (fr ? 'Droite' : 'Right'));
  if (follow.pad != null) {
    const letter = String.fromCharCode(65 + follow.pad);
    parts.push(follow.same ? letter : (fr ? 'Sauf ' : 'Except ') + letter);
  }
  if (follow.arc) parts.push(follow.arc === 'short' ? (fr ? 'Frein' : 'Brake') : 'Long');
  return parts.join(' · ');
}
