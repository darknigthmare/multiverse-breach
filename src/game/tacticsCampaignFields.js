// Each route is authored on the flat grid. Letters are objective pads, lower
// case letters are their shutters. + is the one safe portal, * a false exit.
// A numbered relay may be reached on either bank of the memorial bridge.
const maps = {
  8802: {
    chapter: 'first_lock', field: 'artifact_bastion', kind: 'proof', objective: 'control', objectiveTarget: 3,
    accent: '#ffce71',
    rows: [
      '..-..^..',
      '..A#.=..',
      '.-..B...',
      '..#..#..',
      '..C.-...',
      '.+..^...'
    ],
    heroes: [[0,1],[0,2],[0,4]], monsters: [[6,1],[6,3],[6,5]],
    bosses: [[7,2],[7,4]], command: [7,3]
  },
  8805: {
    chapter: 'singularity_wake', field: 'portal_lockdown', kind: 'gates', objective: 'portals', objectiveTarget: 3,
    accent: '#d4a6ff',
    rows: [
      '...-..^..',
      '..*.#.*..',
      '.-..!..-.',
      '..#.+.#..',
      '.-...*...',
      '...=...-.'
    ],
    heroes: [[0,1],[0,2],[0,4]], monsters: [[7,1],[7,3],[7,5]],
    bosses: [[8,1],[8,4]], command: [8,3]
  },
  8808: {
    chapter: 'route_x', field: 'nexus_escort_route', kind: 'relay', objective: 'escort', objectiveTarget: 3,
    accent: '#76efce',
    rows: [
      '..-..-...',
      '...1..2.>',
      '....#....',
      '..-1..2.>',
      '....#..=.',
      '..^...+..'
    ],
    heroes: [[0,1],[0,3],[1,4]], monsters: [[6,0],[6,4],[7,2]],
    bosses: [[8,0],[8,4]], command: [8,5]
  },
  8811: {
    chapter: 'primordial_breach', field: 'boss_command_zone', kind: 'locks', objective: 'control', objectiveTarget: 4,
    accent: '#8cbfff',
    rows: [
      '..^....-..',
      '...A.a.C..',
      '.-..#..c..',
      '...!..!...',
      '.-..#..d..',
      '...B.b.D..',
      '..+....-..'
    ],
    heroes: [[0,2],[0,3],[0,4]], monsters: [[8,1],[7,3],[8,5]],
    bosses: [[9,2],[9,4]], command: [9,3]
  }
};
const terrain = { '#':'blocked', '-':'lightCover', '=':'heavyCover', '^':'high', '!':'hazard', '+':'heal',
  '*':'portalSpawn', '1':'lightCover', '2':'lightCover', '>':'lightCover',
  A:'objective', B:'objective', C:'objective', D:'objective', a:'blocked', b:'blocked', c:'hazard', d:'hazard' };
const position = ([x, y]) => ({ x, y });
const code = cell => String.fromCharCode(65 + cell.x) + (cell.y + 1);
const here = (actor, cell) => actor.gridX === cell.x && actor.gridY === cell.y;
const living = actor => actor.currentHp > 0;

export function campaignField(stage, base) {
  const map = maps[stage.id];
  if (!map?.chapter || stage.chapterId !== map.chapter || base.id !== map.field || stage.mode !== 'Tactics'
    || stage.isCustomBattle || stage.tacticsBattlefieldId !== base.id || stage.forceBaseArena || stage.dlcSuppressedArena) return base;
  // Mutable terrain belongs to this encounter. No changes reach the generic
  // battlefields used for replay, custom fights and unrelated universes.
  const tiles = map.rows.flatMap((line, y) => [...line].flatMap((mark, x) => {
    if (mark === '.') return [];
    return [{ x, y, mark, type: terrain[mark] }];
  }));
  return {
    ...base, campaignKind: map.kind, campaignAccent: map.accent, label: stage.location || base.label,
    objective: map.objective, objectiveTarget: map.objectiveTarget,
    cols: map.rows[0].length, rows: map.rows.length, tiles, obstacles: [],
    heroSpawns: map.heroes.map(position), monsterSpawns: map.monsters.map(position),
    bossSpawns: map.bosses.map(position), worldBossSpawn: position(map.command),
    extractionZone: tiles.filter(t => t.mark === '>')
  };
}

export function campaignKind(e) {
  return e.objective === e.battlefield?.objective ? e.battlefield?.campaignKind : null;
}

const evidence = e => e.tiles.filter(t => t.type === 'objective');
const gates = e => e.tiles.filter(t => t.mark === '*' || t.mark === '+');
const occupiedBy = (units, tile) => units.some(u => living(u) && here(u, tile));
const unoccupied = (e, tile) => !occupiedBy(e.enemies, tile) && !occupiedBy(e.heroes, tile);

// A smaller squad leaves one recorded echo per missing agent. A hostile pawn
// occupying that pad silences the echo. A full squad must hold all three pads.
export function proofStatus(e, livingHeroes) {
  const pads = evidence(e);
  const held = pads.filter(t => occupiedBy(livingHeroes, t));
  const echoes = pads.filter(t => t.recorded && unoccupied(e, t)).slice(0, Math.max(0, 3 - livingHeroes.length));
  return { pads, held, echoes };
}

export function campaignProgress(e, livingHeroes) {
  switch (campaignKind(e)) {
    case 'proof': {
      const { held, echoes } = proofStatus(e, livingHeroes);
      return held.length + echoes.length;
    }
    case 'locks': return e.tiles.filter(t => t.activated).length;
    default: return null;
  }
}

function openConsole(tiles, tile) {
  tile.activated = true;
  tile.type = 'lightCover';
  const link = tiles.find(t => t.mark === tile.mark.toLowerCase());
  link.type = link.type === 'blocked' ? 'lightCover' : 'heal';
}

// Use a temporary grid for the same line-of-sight checks as a real attack.
// Apertures open on arrival, before the follow-up action is selected.
export function projectedCampaignGrid(e, destination) {
  if (campaignKind(e) !== 'locks' || destination.type !== 'objective') return e;
  const projected = Object.create(e);
  projected.tiles = e.tiles.map(t => ({ ...t }));
  openConsole(projected.tiles, projected.getTileAt(destination.x, destination.y));
  return projected;
}

export function activateCampaignTile(e, tile, actor) {
  if (!e.heroes.includes(actor)) return false;
  const kind = campaignKind(e);
  if (kind === 'proof' && tile.type === 'objective') {
    if (!tile.recorded) e.objectiveEvents++;
    tile.recorded = true;
  } else if (kind === 'locks' && tile.type === 'objective') {
    e.objectiveEvents++;
    openConsole(e.tiles, tile);
  } else if (kind === 'gates' && tile.type === 'portalSpawn') {
    e.sealedPortalKeys.add(tile.x + ',' + tile.y);
    e.objectiveEvents++;
    tile.type = 'lightCover';
    const open = gates(e).filter(t => t.type !== 'lightCover');
    if (open.length > 1) {
      const safe = open.findIndex(t => t.type === 'heal');
      open[safe].type = 'portalSpawn';
      open[(safe + 1) % open.length].type = 'heal';
    }
  } else return false;
  const p = e.gridToScreen(tile.x, tile.y);
  e.particles.add(p.x, p.y - 18, 0, -1, e.battlefield.campaignAccent, 10, 45, 'text', code(tile) + ' ✓');
  e.updateTacticsObjective();
  return true;
}

export function campaignGoals(e, side, actor) {
  const kind = campaignKind(e);
  if (kind === 'proof' && side === 'hero') {
    const alive = e.heroes.filter(living);
    const { pads, held, echoes } = proofStatus(e, alive);
    if (alive.length >= 3 && actor && held.some(t => here(actor, t))) return held.filter(t => here(actor, t));
    return pads.filter(t => !held.includes(t) && !echoes.includes(t));
  }
  if (kind === 'locks') return evidence(e);
  if (kind === 'gates') return e.tiles.filter(t => t.type === 'portalSpawn');
  return null;
}

// The witness and an adjacent agent validate the relay together. A blocked
// north approach leaves the lower branch open, and vice versa.
export function convoyGoals(e) {
  if (campaignKind(e) !== 'relay' || e.objectiveProgress >= 2) return e.battlefield.extractionZone || [];
  return e.tiles.filter(t => t.mark === String(e.objectiveProgress + 1));
}
export function syncConvoy(e) {
  if (campaignKind(e) !== 'relay' || e.objectiveProgress >= 2) return;
  const relay = convoyGoals(e).find(t => here(e.escortUnit, t));
  if (!relay || !e.heroes.some(h => living(h)
    && Math.abs(h.gridX - relay.x) + Math.abs(h.gridY - relay.y) === 1)) return;
  e.objectiveProgress++;
  e.objectiveEvents++;
  const p = e.gridToScreen(relay.x, relay.y);
  e.particles.add(p.x, p.y - 18, 0, -1, e.battlefield.campaignAccent, 10, 45, 'text', 'R' + relay.mark + ' ✓');
}

export function campaignDirective(e, lang) {
  const fr = lang === 'fr';
  const progress = e.objectiveProgress + '/' + e.objectiveTarget;
  switch (campaignKind(e)) {
    case 'proof': return e.heroes.filter(living).length < 3
      ? (fr ? 'Visite les 3 preuves · échos ' : 'Visit all 3 pads · echoes ') + progress
      : (fr ? 'Occupe A, B et C ensemble · ' : 'Hold A, B and C together · ') + progress;
    case 'gates': {
      const safe = gates(e).find(t => t.type === 'heal');
      return (fr ? 'Scelle les fausses portes ' : 'Seal false gates ') + progress
        + (safe ? (fr ? ' · Soin ' : ' · Heal ') + code(safe) : '');
    }
    case 'relay': return (fr ? 'Reste près du témoin · ' : 'Stay by the witness · ')
      + (e.objectiveProgress >= 2 ? (fr ? 'Sortie' : 'Exit') : 'R' + (e.objectiveProgress + 1))
      + ' ' + convoyGoals(e).map(code).join('/');
    case 'locks': return (fr ? 'Active les consoles ' : 'Activate consoles ') + progress + ' · '
      + evidence(e).map(t => t.mark).sort().join(' ');
    default: return null;
  }
}

export function campaignTileHint(e, tile, lang) {
  if (!tile?.mark) return '';
  const fr = lang === 'fr';
  if (tile.type === 'portalSpawn') return fr ? 'Sceller' : 'Seal';
  if (tile.type === 'objective') {
    if (campaignKind(e) === 'proof') return (fr ? 'Preuve ' : 'Evidence ') + tile.mark;
    const link = e.tiles.find(t => t.mark === tile.mark.toLowerCase());
    return tile.mark + (link.type === 'blocked' ? (fr ? ' · Ouvre ' : ' · Opens ')
      : (fr ? ' · Soin ' : ' · Heal ')) + code(link);
  }
  if (tile.mark === '1' || tile.mark === '2') return 'R' + tile.mark;
  if (tile.mark === '>') return fr ? 'Sortie' : 'Exit';
  if (tile.type === 'lightCover' || tile.type === 'heavyCover') return fr ? 'Abri' : 'Cover';
  if (tile.type === 'heal') return fr ? 'Soin' : 'Heal';
  if (tile.type === 'hazard') return fr ? 'Faille' : 'Rift';
  if (tile.type === 'high') return fr ? 'Hauteur' : 'Height';
  return '';
}
