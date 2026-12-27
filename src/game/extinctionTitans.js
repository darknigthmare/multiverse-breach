// Alternate encounters for the same four missions. No save mutation and no
// new reward path. All times are ticks on the active 60 Hz simulation.
const tr = (fr, en) => ({ fr, en });
export const EXTINCTION_TITANS = Object.freeze({
  extraction: {
    ...tr('La Raie de verre', 'Glass Ray'), world: 'Thalassa Mnémique', color: '#62f0ff',
    first: ['undertow', 'shards'], rupture: ['shards', 'undertow', 'nova'],
    hint: tr('Elle plane en arc. Saute par-dessus le double reflux et avance entre les éclats.',
      'It banks across the arena. Jump the twin undertow and move forward through the shards.')
  },
  last_signal: {
    ...tr('Le Carillonneur', 'Bell Keeper'), world: 'Meridian Clockwork', color: '#ffcb68',
    first: ['pendulum', 'chime'], rupture: ['chime', 'pendulum', 'cross'],
    hint: tr('Il oscille entre les galeries. Recule sous le balancier et vise le centre creux du bourdon.',
      'It swings between galleries. Back away from the pendulum and reach the hollow centre of the toll.')
  },
  hunt: {
    ...tr('Le Cerf de braise', 'Ember Stag'), world: 'Iron Tempest', color: '#ff8963',
    first: ['antlers', 'stampede'], rupture: ['stampede', 'antlers', 'lance'],
    hint: tr('Il charge après sa ruade. Décale-toi entre les ramures puis saute au passage des sabots.',
      'It rushes after its kick. Step between the antlers and jump the hoofbeats.')
  },
  infestation: {
    ...tr('L’Orchidée de suie', 'Soot Orchid'), world: 'Viridienne Ultime', color: '#ed99ff',
    first: ['pollen', 'thorns'], rupture: ['thorns', 'pollen', 'quake'],
    hint: tr('Elle fleurit à 36 s. Fuis les cinq poches de pollen en diagonale puis recule devant les épines.',
      'It blooms at 36s. Dodge diagonally through five pollen pockets, then back away from the thorns.')
  }
});

const attack = (fr, en, cueFr, cueEn, size, charge, damage, color) =>
  ({ fr, en, cueFr, cueEn, size, charge, damage, color, shape: 'titan', range: 24 });

export const TITAN_ATTACKS = Object.freeze({
  undertow: attack('Reflux', 'Undertow', 'SAUTE', 'JUMP', .76, 84, 11, '#7df5ff'),
  shards: attack('Éclats', 'Shards', 'AVANCE', 'ADVANCE', 1.15, 79, 10, '#c6eaff'),
  pendulum: attack('Balancier', 'Pendulum', 'RECULE', 'BACK UP', .68, 87, 13, '#ffe597'),
  chime: attack('Bourdon', 'Toll', 'AU CENTRE', 'CENTRE', 4.5, 116, 14, '#ffc46e'),
  antlers: attack('Ramures', 'Antlers', 'DÉCALE', 'STRAFE', .64, 77, 12, '#ffc589'),
  stampede: attack('Ruade', 'Kick', 'SAUTE', 'JUMP', 1.1, 72, 13, '#ff815d'),
  pollen: attack('Pollen', 'Pollen', 'DIAGONALE', 'DIAGONAL', 1.31, 99, 11, '#ecadff'),
  thorns: attack('Épines', 'Thorns', 'RECULE', 'BACK UP', .82, 88, 12, '#f586bd')
});

// Use the player's locked position in the incoming attack's coordinate
// frame. Every subzone is consumed by both the damage resolver and decal.
export function titanZones(p, spec) {
  const pos = (right, ahead) => ({
    x: p.x + p.dy * right - p.dx * ahead, y: p.y - p.dx * right - p.dy * ahead
  });
  const disc = (x, y, inner = 0) => ({ kind: 'disc', ...pos(x, y), r: spec.size, inner });
  const line = (x, y, angle, length) => {
    const dx = p.dx * Math.cos(angle) + p.dy * Math.sin(angle);
    const dy = p.dy * Math.cos(angle) - p.dx * Math.sin(angle);
    const centre = pos(x, y);
    return { kind: 'lane', x: centre.x - dx * length / 2, y: centre.y - dy * length / 2, dx, dy, length, r: spec.size };
  };
  switch (p.key) {
    case 'undertow':
      p.jumpable = true;
      return [line(0, 0, Math.PI / 2, 18), line(0, -2.35, Math.PI / 2, 18)];
    case 'shards': return [-2, -1, 0, 1, 2].map(i => disc(1.76 * i, -.62 * Math.abs(i)));
    case 'pendulum': return [-1, 0, 1].map(i => line(0, 0, Math.PI / 2 + i * .42, 14));
    case 'chime': return [disc(0, 2.45, 1.52)];
    case 'antlers': return [line(0, 0, 0, 17), line(-3.1, 0, -.38, 9), line(3.1, 0, .38, 9)];
    case 'stampede':
      p.jumpable = true;
      return [-1, 0, 1].map(i => line(i * 2.15, 0, 0, 18));
    case 'pollen': return [disc(0, 0), disc(2.4, 0), disc(-2.4, 0), disc(0, 2.4), disc(0, -2.4)];
    case 'thorns': return [line(0, 0, Math.PI / 2, 13), line(-2.1, 2, -.48, 5), line(2.1, 2, .48, 5)];
    default: return null;
  }
}

export function titanMotion(state, enemy, distance, speed) {
  const t = state.t;
  const exposed = state.siege?.exposedUntil > t;
  const charged = state.assault?.pending?.source === enemy.id;
  const enraged = enemy.bossShieldTriggered && !enemy.shieldActive;
  const pace = speed * (exposed ? .38 : enraged ? 1.26 : 1);
  switch (enemy.titan) {
    case 'extraction': return [distance > 4 ? pace : pace * .25, Math.sin(t * .038) * .043];
    case 'last_signal': return [distance > 7 ? pace * .75 : 0, Math.cos(t * .055) * (charged ? .008 : .049)];
    case 'hunt': return [pace * (charged ? .15 : distance > 2.5 ? 2 : 1), Math.sin(t * .05) * .008];
    default: return [distance > 5 ? pace * .85 : 0, .027 * Math.sin(t * .017)];
  }
}

const node = (box, battery) => ({
  id: box.id, box, battery, prism: true, height: box.height,
  hp: battery ? 60 : 90, maxHp: battery ? 60 : 90, side: Math.sign(box.x + box.w / 2),
  wx: box.x + box.w / 2, wy: box.y + box.h / 2
});

// The two original lateral structures differ by mission and door layout.
// Never choose a console, rail, resonance seal, quay or optional anchor.
const flanks = {
  extraction: [['west-gallery', 'east-gallery'], ['west-bank', 'east-bank']],
  last_signal: [['west-receiver', 'east-receiver'], ['east-spine', 'west-spine']],
  hunt: [['left-stand', 'right-stand'], ['south-west', 'south-east']],
  infestation: [['west-root', 'east-root'], ['hedge', 'east-root']]
};

export function startTitanSiege(state) {
  if (!state.assault || state.siege || !EXTINCTION_TITANS[state.arena?.id]) return false;
  const arena = state.arena;
  const nodes = [-1, 1].map(side => node({
    id: 'prism-' + (side < 0 ? 'west' : 'east'), kind: 'barrier',
    x: side * 1.94 - .4, y: 3.08, h: .69, w: .8, height: .45
  }, true));
  for (const id of flanks[arena.id][Number(arena.layout === 'switches')]) {
    const box = arena.obstacles.find(b => b.id === id);
    if (!box) return false;
    nodes.push(node(box, false));
  }
  state.siege = { nodes, phase: 0, last: -1, shattered: 0, exposedUntil: 0, fissures: [] };
  state.arena = titanTerrain(arena, state.siege);
  return true;
}

// Reapply to the CURRENT geometry, even when a door opened after collapse.
// New arena identity rebuilds walking paths, sight, albedo and shadow maps.
export function titanTerrain(arena, siege) {
  if (!siege) return arena;
  const obstacles = arena.obstacles.filter(b => !siege.nodes.some(n => n.id === b.id));
  for (const n of siege.nodes) if (n.hp > 0) {
    obstacles.push({ ...n.box, prism: true, height: n.height, kind: n.height < 1 ? 'barrier' : 'pylon' });
  }
  return { ...arena, obstacles };
}

const remaining = siege => siege.nodes.filter(n => n.battery && n.hp > 0).length;
export function titanDamage(state, enemy, amount) {
  if (!enemy.titan || !state.siege || !(amount > 0)) return amount;
  const multiplier = state.siege.exposedUntil > state.t ? 1.5 : 1 - remaining(state.siege) * .15;
  return amount * multiplier;
}

function fracture(state, n, byPlayer) {
  const s = state.siege;
  n.hp = 0;
  n.brokenAt = state.t;
  // Input can arrive immediately after the current tick. Start the pulse
  // train at the next simulation step so the first shock is never skipped.
  const start = byPlayer && s.last === state.t ? state.t + 1 : state.t;
  s.fissures.push({ wx: n.wx, wy: n.wy, start, radius: n.battery ? 2.25 : 3.2 });
  if (byPlayer) {
    s.shattered++;
    state.armor = (state.armor || 0) + (n.battery ? 5 : 8);
    state.statusText = state.lang === 'en' ? 'Prism shattered · lure enemies into the arc.' : 'Prisme brisé · attire les ennemis dans l’arc.';
  }
}

export function damageTitanStructure(state, target, amount) {
  if (state.phase !== 'running' || state.paused || !(state.hp > 0) || !state.siege?.nodes.includes(target)
      || !Number.isFinite(amount) || amount <= 0 || target.hp <= 0) return 0;
  const dealt = Math.min(target.hp, Math.max(1, Math.round(amount)));
  target.hp -= dealt;
  target.hit = state.t;
  state.hitMarkerTimer = 5;
  if (!target.hp) {
    fracture(state, target, true);
    state.arena = titanTerrain(state.arena, state.siege);
  }
  return dealt;
}

function canRaise(state, n) {
  const box = n.box;
  const inside = (x, y) => x >= box.x - .38 && x <= box.x + box.w + .38 && y >= box.y - .38 && y <= box.y + box.h + .38;
  return !inside(state.px, state.py) && !state.enemies.some(e => e.hp > 0 && inside(e.wx, e.wy))
    && !state.loot?.some(e => !e.used && inside(e.wx, e.wy));
}

export function tickTitanSiege(state, phase, hit) {
  const s = state.siege;
  if (!s || state.paused || state.phase !== 'running' || state.hp <= 0 || state.t <= s.last) return;
  s.last = state.t;
  let changed = false;
  if (phase > s.phase) {
    s.phase = phase;
    s.exposedUntil = 0;
    for (const n of s.nodes) if (n.hp > 0) {
      if (phase === 2 && !n.battery) {
        // The shield pulls the tops off the original side pylons. Low
        // foundations remain solid but no longer block a shot or a jump.
        n.height = .45;
        n.hp = Math.min(n.hp, 36);
        changed = true;
      }
      if (phase === 3 && n.battery) {
        fracture(state, n, false);
        changed = true;
      }
    }
  }
  if (s.phase === 1 || s.phase === 2) {
    for (const n of s.nodes) if (n.hp > 0 && n.battery && n.height < 1 && canRaise(state, n)) {
      n.height = 2.75;
      changed = true;
    }
  }
  if (changed) state.arena = titanTerrain(state.arena, s);
  s.fissures = s.fissures.filter(f => state.t - f.start < 300);
  for (const f of s.fissures) if ((state.t - f.start) % 30 === 0) hit(f);
}

export function titanObjective(state, lang) {
  const s = state.siege;
  if (!s) return '';
  const fr = lang === 'fr';
  if (s.exposedUntil > state.t) {
    return (fr ? 'Faille · dégâts ×1,5 · ' : 'Opening · damage ×1.5 · ') + Math.ceil((s.exposedUntil - state.t) / 60) + ' s';
  }
  const cover = remaining(s);
  const title = s.phase === 3 ? 'Rupture' : s.phase === 2 ? (fr ? 'Flancs ouverts' : 'Flanks open') :
    cover ? (fr ? 'Protection ' : 'Guard ') + cover * 15 + '%' : (fr ? 'Sans protection' : 'Unprotected');
  return title + ' · ' + (fr ? 'Prismes ' : 'Prisms ') + s.shattered + '/4';
}
