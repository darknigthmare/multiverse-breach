// Optional routes on the four original campaign maps. The same platforms drive
// collisions, the markers, and AI navigation. No pickup enters the save file.
const fields = {
  8803: {
    arena: 'artifact_bastion', name: ['Fonderie des Origines', 'Origin Foundry'],
    type: 'crystal', color: '#ffbd69', count: 2, pads: [.5],
    goal: ['Cristaux · protège l’ancre', 'Crystals · guard the anchor'],
    hint: ['Chaque cristal bloque trois impacts sur l’ancre.', 'Each crystal blocks three hits on the anchor.']
  },
  8806: {
    arena: 'boss_coliseum', name: ['Seuil blanc', 'White Threshold'],
    type: 'memory', color: '#f4eac9', count: 2, pads: [.5],
    goal: ['Souvenirs · charge spéciale', 'Memories · special charge'],
    hint: ['Après chaque vague, rejoins un souvenir pour charger les spéciaux de l’équipe.', 'After each wave, reach a memory to charge team specials.']
  },
  8810: {
    arena: 'vertical_tower', name: ['Observatoire Veyr', 'Veyr Observatory'],
    type: 'line', color: '#73e9ff', count: 2, pads: [.30, .70],
    goal: ['Témoignage · contrôle', 'Testimony · control'],
    hint: ['Récupère les deux lignes sur les balcons pour renforcer le contrôle.', 'Recover both lines on the balconies to gain control.']
  },
  8812: {
    arena: 'oc_authorless_finale', name: ['Brèche Primordiale', 'Primordial Breach'],
    type: 'lock', color: '#ffb2e1', count: 6, pads: [.5],
    goal: ['Verrous · charge spéciale', 'Locks · special charge'],
    hint: ['Active les six verrous pour charger ton spécial. Terrasse le Sans-Auteur.', 'Use the six locks to charge your special. Defeat the Authorless.']
  }
};

export function campaignField(stage, arena, profile) {
  const field = fields[stage.id];
  if (!field || field.arena !== arena || stage.customBattle || profile.explicitTopology ||
    profile.variant !== 'lore' || stage.universe !== 'Nexus de Convergence') return null;
  return { ...field, taken: new Set(), shields: 0 };
}

function balcony(left, right, y, width, height, extra = {}) {
  return { x1: Math.round(left * width), x2: Math.round(right * width), y: Math.round(y * height),
    kind: 'soft', passThrough: true, ...extra };
}

export function finalePlatforms(width, height, layout = 0) {
  // Keep the portal on the dais supported through all three transformations.
  const [left, right, radius] = [[.57, .57, .22], [.47, .64, .26], [.64, .47, .26]][Math.abs(layout) % 3];
  return [
    balcony(.04, .96, .80, width, height, { kind: 'main', passThrough: false, marks: [[0, .06], [5, .94]] }),
    balcony(radius - .10, radius + .10, left, width, height, { marks: [[1, .5]] }),
    balcony(.375, .625, .40, width, height, { kind: 'anchor', marks: [[2, .17], [3, .83]] }),
    balcony(.90 - radius, 1.10 - radius, right, width, height, { marks: [[4, .5]] })
  ].map((p, index) => ({ ...p, topologyPlatformId: 'transforming_event-' + index, baseX1: p.x1, baseX2: p.x2, baseY: p.y }));
}

export function campaignPlatforms(field, platforms, width, height) {
  if (!field) return platforms;
  if (field.type === 'lock') return finalePlatforms(width, height);
  const observatory = field.type === 'line';
  const lift = field.type === 'crystal';
  if (field.type === 'memory') {
    // A high route over the middle leaves a continuous floor for the boss.
    platforms.push(balcony(.39, .61, .38, width, height));
  }
  for (let side = 0; side < 2; side++) {
    const p = platforms[(observatory ? 4 : 1) + side];
    p.marks = [[side, .5]];
    // Displace opposing flanks out of phase, starting at the real spawn height.
    p.motion = {
      axis: lift ? 'y' : 'x', periodMs: lift ? 5300 : 6800, phase: side * Math.PI,
      range: Math.round(lift ? height * .075 : width * (observatory ? .044 : .057))
    };
  }
  return platforms;
}

export function launchVelocity(engine, actor, support) {
  const field = engine.arena.field;
  if (!field || support?.kind !== 'main') return engine.jumpVelocity;
  const pad = field.pads.find(x => Math.abs(actor.x - engine.width * x) <= engine.width * .04);
  if (pad === undefined) return engine.jumpVelocity;
  // In the semi-implicit integrator gravity is applied before movement.
  const height = support.y - engine.height * (field.type === 'line' ? .22 : .33);
  return -Math.sqrt(2 * engine.gravity * height) - engine.gravity * .5;
}

export const markX = (platform, fraction) => platform.x1 + (platform.x2 - platform.x1) * fraction;
export const markReady = (engine, index) => engine.arena.field.type !== 'memory' || engine.wave >= index + 2;

export function collectCampaignMark(engine) {
  const field = engine.arena.field;
  const hero = engine.getActiveHero();
  if (!hero || hero.currentHp <= 0 || hero.ledge || hero.vy !== 0) return;
  const p = engine.isOnGround(hero);
  if (!p?.marks || Math.abs(hero.y - p.y) > 1) return;
  for (const [index, fraction] of p.marks) {
    const x = markX(p, fraction);
    if (field.taken.has(index) || !markReady(engine, index) || Math.abs(hero.x - x) > engine.width * .032) continue;
    field.taken.add(index);
    if (field.type === 'crystal') field.shields += 3;
    if (field.type === 'line') engine.objectiveProgress = Math.min(engine.objectiveTarget, engine.objectiveProgress + 20);
    const party = field.type === 'memory' ? engine.heroes : [hero];
    for (const ally of party) {
      if (ally.currentHp > 0) ally.specialCharge = Math.min(100, (ally.specialCharge || 0) + (field.type === 'memory' ? 25 : 15));
    }
    engine.playSfx('special');
    engine.particles.add(x, p.y - 44, 0, -1, field.color, 8, 50, 'text',
      field.type === 'crystal' ? '+3' : field.type === 'line' ? '+20%' : field.type === 'memory' ? '+25' : '+15');
  }
}
