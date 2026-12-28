import { titanMotion } from './extinctionTitans.js';
import { advanceExtinctionPursuit, hasExtinctionSight } from './extinctionArena.js';

import { activeExtinctionAnchor, DISTRICT_STRIKES } from './extinctionBreach.js';

// All guises share the stable Champion de Trame target ID for directives,
// telemetry and shields. Their telegraphs and silhouettes remain distinct.
export const EXTINCTION_WARDENS = Object.freeze({
  extraction: {
    fr: 'Le Cartographe', en: 'Cartographer', color: '#71ffde',
    first: ['crown', 'lance'], rupture: ['nova', 'crown', 'cross'],
    hint: {
      fr: 'Couronne · Sors de l’anneau ou rejoins son centre creux. Les trois balises restent prioritaires.',
      en: 'Crown · Leave the ring or slip into its hollow centre. Secure all three beacons first.'
    }
  },
  last_signal: {
    fr: 'Le Diapason', en: 'Tuning Fork', color: '#ffc16b',
    first: ['chord', 'cross'], rupture: ['chord', 'nova', 'lance'],
    hint: {
      fr: 'Accord · Trois rayons parallèles traversent la galerie. Un pas de côté te place entre deux rayons.',
      en: 'Chord · Three parallel rays sweep the gallery. Sidestep into a gap between rays.'
    }
  },
  hunt: {
    fr: 'Le Limier', en: 'Hound', color: '#ff829e',
    first: ['pincer', 'lance'], rupture: ['nova', 'pincer', 'cross'],
    hint: {
      fr: 'Pince · Les deux mâchoires convergent sur ta position. Décroche avant leur fermeture.',
      en: 'Pincer · The jaws converge on your position. Back away before they close.'
    }
  },
  infestation: {
    fr: 'La Matriarche', en: 'Brood Mother', color: '#b2ff78',
    first: ['spores', 'quake'], rupture: ['spores', 'nova', 'cross'],
    hint: {
      fr: 'Spores · À 36 s, trois foyers se propagent en travers. Avance ou recule. Survivre 60 s suffit.',
      en: 'Spores · At 36s three patches spread sideways. Step forward or back. Surviving 60s is enough.'
    }
  }
});

export const BROOD_TICK = 36 * 60;

export function spawnExtinctionBrood(state, buildEnemies) {
  const a = state.assault;
  if (!a || a.brood || state.runMode !== 'infestation' || state.phase !== 'running' ||
      state.hp <= 0 || state.paused || state.t < BROOD_TICK) return false;
  // Fixed rank, independent of how fast earlier swarms were cleared.
  const [queen] = buildEnemies(3, true, state.arena);
  if (!queen) return false;
  state.enemies.push(queen);
  a.brood = true;
  return true;
}

export function approachExtinctionTarget(state, enemy, index, speed, orbit) {
  const d = Math.hypot(enemy.wx - state.px, enemy.wy - state.py);
  const side = index % 2 ? 1 : -1;
  const clear = hasExtinctionSight(state, enemy);
  let forward = speed, lateral = orbit;
  if (enemy.warden) {
    // Champions seek a clear lane before committing to their local pattern.
    if (clear) {
      switch (enemy.warden) {
        case 'last_signal':
          forward = d > 7 ? speed : 0;
          lateral = .021 * Math.cos(state.t * .026);
          break;
        case 'extraction':
          forward = d > 4 ? speed : speed * .42;
          lateral = .017 * Math.cos(state.t * .035);
          break;
        case 'hunt':
          forward = speed * (d < 5 ? 1.5 : 1.2);
          lateral = .019 * Math.sin(state.t * .043);
          break;
        case 'infestation':
          forward = d > 4.5 ? speed * .85 : 0;
          lateral = .014 * Math.cos(state.t * .03);
          break;
      }
      if (enemy.titan) [forward, lateral] = titanMotion(state, enemy, d, speed);
      const node = activeExtinctionAnchor(state);
      if (node) {
        const profile = DISTRICT_STRIKES[state.breach.mode];
        // Reposition along the feeding flank until the player cuts its link.
        forward *= profile.forward;
        if (d > 2.8) lateral = lateral * .45 + Math.sign(node.wx - enemy.wx) * profile.sidestep;
      }
    }
  } else if (enemy.kind === 'Sniper') {
    forward = !clear ? speed * 4 : d > 6 ? speed : 0;
  } else if (enemy.kind === 'Traqueur' && clear) {
    forward = d < 2.8 ? speed * 1.28 : speed;
    lateral = d < 2.8 ? 0 : side * speed * .6;
  } else if (enemy.kind === 'Essaim' && clear) {
    lateral = side * Math.cos(state.t * .052) * speed;
  } else if (enemy.kind === 'Drone Protecteur' && clear && d < 2.5) {
    forward = 0;
    lateral = side * Math.sin(state.t * .029) * speed;
  }
  return advanceExtinctionPursuit(state, enemy, forward, lateral);
}

// The renderer consumes the same frozen centres, axes and lengths that the
// impact resolver tests. No camera movement can rotate a pending attack.
export function wardenZones(p, spec) {
  const rightX = p.dy, rightY = -p.dx;
  const lane = (x, y, dx, dy) => ({ kind: 'lane', x, y, dx, dy, length: spec.range, r: spec.size });
  if (spec.shape === 'crown') {
    return [{ kind: 'disc', x: p.x - p.dx * 2.35, y: p.y - p.dy * 2.35, r: spec.size, inner: 1.35 }];
  }
  if (spec.shape === 'spores') {
    return [-2.45, 0, 2.45].map(i => ({ kind: 'disc', x: p.x + rightX * i, y: p.y + rightY * i, r: spec.size }));
  }
  if (spec.shape === 'chord') {
    return [-2.4, 0, 2.4].map(i => lane(p.wx + rightX * i, p.wy + rightY * i, p.dx, p.dy));
  }
  if (spec.shape === 'pincer') {
    // Two diagonal slashes centred on the last known target. Retreating
    // along the forward axis opens a safe gap at just over one metre.
    return [-1, 1].map(side => {
      const dx = p.dx * .8 + rightX * side * .6, dy = p.dy * .8 + rightY * side * .6;
      return lane(p.x - dx * 6, p.y - dy * 6, dx, dy);
    });
  }
  return null;
}

export function insideWardenZone(zone, px, py) {
  const x = px - zone.x, y = py - zone.y;
  if (zone.kind === 'disc') {
    const d = Math.hypot(x, y);
    return d >= (zone.inner || 0) && d <= zone.r;
  }
  const along = x * zone.dx + y * zone.dy;
  return along >= 0 && along <= zone.length && Math.abs(x * zone.dy - y * zone.dx) <= zone.r;
}

// These are additional assault benefits. They follow the two actual local
// floor effects, including reverse routes, even after a seal has opened.
const benefits = {
  current: { fr: 'Impulsion rechargée en 1 s si tu sautes ici', en: 'Jump here for a 1s boost recharge' },
  chorus: { fr: 'Annonce ennemie prolongée de 0,5 s', en: 'Enemy warning lasts 0.5s longer' },
  haven: { fr: 'Dégâts de riposte réduits de moitié', en: 'Half counterfire damage' },
  gate: { fr: 'Entrer interrompt une riposte toutes les 5 s', en: 'Enter to interrupt counterfire once every 5s' }
};
export function extinctionWardBrief(arena, lang) {
  return (arena?.circles || []).map((c, i) => ({
    number: c.number || i + 1, color: arena.accent,
    label: c.call ? c.call[lang] + ' · ' + c.label[lang] : c.label[lang],
    effect: benefits[c.effect][lang]
  }));
}
