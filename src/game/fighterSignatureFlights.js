// Explicit Fighter adaptations. The source registry owns identities, colors,
// contact counts and ranges. Flight and dodge windows are Nexus balancing.
import { resolveSourceSignature } from './signatureSourceKits.js';
import { DISC_RULES, discContactTime } from './signatureReturningDisc.js';
import { SPIRIT_RULES } from './signatureSpiritSwarm.js';

const deliveries = new Map();
function register(delivery, keys) {
  for (const key of keys) deliveries.set(key, delivery);
}
register('disc', ['city_hunter', 'city_hunter_p2', 'Predator::City Hunter Predator']);
register('spirits', ['hexen_parias', 'Hexen::Traductus']);
register('summon', ['lightning_ff13', 'fang_ff13', 'vanille_ff13', 'snow_ff13', 'sazh_ff13', 'hope_ff13']);
register('pulse', ['Half-Life::Houndeye Pack', 'Final Fantasy VII::Midgar Zolom']);
register('arc', ['Half-Life::Gonarch Brood Mother', 'Quake::Ogre', 'Team Fortress 2::Giant Demoman Robot']);
register('seeking', ['hexen_daedolon', 'Hexen::Menelkir', 'Doom::Revenant Jetpack']);
register('flight', [
  'redxiii_ff7', 'rinoa_ff8', 'Dragon Ball Z::Frieza Final Form', 'Dragon Ball Z::Kid Buu',
  'Half-Life::Acid-Spitting Bullsquid', 'Half-Life::Combine Hunter',
  'Doom::Imp Fireball Thrower', 'Doom::Imp Fireballer', 'Doom::Imp Fireball Pack',
  'Doom::Cacodemon Orb', 'Doom::Cacodemon Floater', 'Doom::Mancubus Flame Tank',
  'Doom::Mancubus Heavy Demon', 'Doom::Cyberdemon Lord',
  'hexen_baratus', 'Hexen::Zedek', 'Hexen::Dark Bishop', 'quake_franchise_bitterman',
  'team_fortress_2_soldier', 'Team Fortress 2::Robot Soldier', 'Team Fortress 2::Sergeant Crits'
]);

export const fighterFlightDelivery = key => deliveries.get(key) || null;
export function getFighterFlightDefinition(actor) {
  if (actor?.fighterAttacks?.super || actor?.special?.fighterProfile) return null;
  const d = resolveSourceSignature(actor);
  return d && deliveries.has(d.key) && d.effect === 'damage' && !d.protection
    && Number.isFinite(d.range) && d.range > 0 && Number.isInteger(d.hits)
    && d.hits > 0 && d.hits <= 6 && Number.isFinite(d.hitGapTicks) && d.hitGapTicks > 0 ? d : null;
}

const center = actor => ({ x: actor.x, y: actor.y - (actor.crouching ? 30 : 64) });
const origin = { x: 0, y: 0 };
const relative = (p, q) => ({ x: p.x - q.x, y: p.y - q.y });
const turn = (heading, aim, limit) => {
  const delta = Math.atan2(Math.sin(aim - heading), Math.cos(aim - heading));
  return heading + Math.max(-limit, Math.min(limit, delta));
};
const TAU = Math.PI * 2;
const circle = (ctx, x, y, radius) => {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, TAU);
};

function drawFlight(ctx, f, reducedMotion) {
  const { mode, x, y, definition: d } = f;
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = ctx.fillStyle = ctx.shadowColor = d.color;
  ctx.shadowBlur = reducedMotion ? 0 : 9;
  ctx.lineWidth = 2.5;
  if (mode === 'summon') {
    // The ring stays at the committed location. Its shrinking inner ring
    // tells both players how long they have left to move out of the strike.
    const remaining = Math.max(0, 1 - f.age / d.revealTicks);
    ctx.translate(0, 62);
    ctx.scale(1, 0.32);
    circle(ctx, 0, 0, 48); ctx.stroke();
    circle(ctx, 0, 0, 46 * remaining); ctx.stroke();
    if (!reducedMotion) ctx.rotate(f.age * 0.045);
    for (let i = 0; i < 8; i++) {
      ctx.rotate(TAU / 8);
      ctx.fillRect(42, -3, 10, 6);
    }
  } else if (mode === 'pulse') {
    ctx.globalAlpha = 0.8;
    for (const r of [f.travelled, f.travelled - 14]) {
      if (r > 0) { circle(ctx, 0, 0, r); ctx.stroke(); }
    }
  } else {
    ctx.rotate(f.heading);
    if (mode === 'disc') {
      ctx.scale(1, 0.56);
      if (!reducedMotion) ctx.rotate(f.age * 0.26);
      circle(ctx, 0, 0, 14); ctx.stroke();
      circle(ctx, 0, 0, 5); ctx.fill();
      for (let i = 0; i < 3; i++) { ctx.rotate(TAU / 3); ctx.fillRect(7, -1, 11, 2); }
    } else {
      const radius = mode === 'spirits' ? 6 : d.hits === 1 ? 14 : 9;
      ctx.globalAlpha = 0.5;
      ctx.beginPath(); ctx.moveTo(-radius * 3.4, 0);
      ctx.lineTo(0, -radius); ctx.lineTo(0, radius); ctx.fill();
      ctx.globalAlpha = 0.95;
      circle(ctx, 0, 0, radius); ctx.fill();
      ctx.fillStyle = '#fff';
      circle(ctx, 2, -1, radius * 0.5); ctx.fill();
    }
  }
  ctx.restore();
}

// Flights keep the scheduler's original life/identity checks after the
// caster recovers. Neither an opponent swap nor a new stock is a new target.
export function createFighterSignatureFlights(engine) {
  const active = new Set();
  const has = actor => [...active].some(f => f.owner === actor);
  const launch = (owner, target, definition, action, valid) => {
    const mode = fighterFlightDelivery(definition.key);
    const start = center(owner), aim = center(target);
    const heading = Math.atan2(aim.y - start.y, aim.x - start.x);
    const offset = action.meleeContact.index - (definition.hits - 1) / 2;
    const span = Math.hypot(aim.x - start.x, aim.y - start.y);
    active.add({
      mode, owner, target, definition, action, valid, start, aim, previous: aim,
      ...(mode === 'summon' ? aim : start), age: 0, travelled: 0, span,
      heading: heading + (mode === 'spirits' ? offset * 0.35 : 0),
      returning: false
    });
  };
  const contact = f => {
    // Remove first. Damage may trigger a KO and invalidate the whole volley.
    if (f.mode === 'disc') f.returning = true;
    else active.delete(f);
    engine.applyHit(f.owner, f.target, f.action, true, f.action.facing);
  };
  const tick = f => {
    const { mode, definition: d, start, aim } = f;
    const spirit = mode === 'spirits', disc = mode === 'disc';
    if (!f.valid() || ++f.age > (spirit ? SPIRIT_RULES.lifetime : DISC_RULES.lifetime)) {
      active.delete(f);
      return;
    }
    if (f.returning) {
      const home = center(f.owner), distance = Math.hypot(home.x - f.x, home.y - f.y);
      if (distance <= DISC_RULES.catchRadius + DISC_RULES.returnSpeed) { active.delete(f); return; }
      f.heading = Math.atan2(home.y - f.y, home.x - f.x);
      f.x += DISC_RULES.returnSpeed * Math.cos(f.heading);
      f.y += DISC_RULES.returnSpeed * Math.sin(f.heading);
      return;
    }
    const target = center(f.target);
    if (mode === 'summon') {
      if (f.age < d.revealTicks) return;
      active.delete(f);
      engine.spawnBurst(aim.x, aim.y, d.color, 24);
      if (Math.abs(target.x - aim.x) <= 48 && Math.abs(target.y - aim.y) < 92) contact(f);
      return;
    }
    if (mode === 'pulse') {
      const distance = Math.hypot(target.x - start.x, target.y - start.y);
      const before = f.travelled;
      f.travelled = Math.min(d.range, before + 12);
      if (distance <= f.travelled && distance >= before - 20) contact(f);
      else if (f.travelled >= d.range) active.delete(f);
      return;
    }
    if (spirit && f.age <= SPIRIT_RULES.emergence) { f.previous = target; return; }
    const from = relative(f, f.previous);
    const limit = disc ? Math.min(d.range, f.span + 25) : mode === 'arc' ? f.span : d.range;
    let speed = disc ? DISC_RULES.speed : spirit ? SPIRIT_RULES.speed : 10;
    if (mode === 'seeking' || spirit) {
      const desired = Math.atan2(target.y - f.y, target.x - f.x);
      f.heading = turn(f.heading, desired, spirit ? SPIRIT_RULES.turn : 0.065);
      if (spirit) speed = Math.min(speed, Math.max(2, Math.hypot(from.x, from.y) * 0.11));
    }
    if (!spirit) speed = Math.min(speed, limit - f.travelled);
    f.travelled += speed;
    if (mode === 'arc') {
      const t = f.travelled / Math.max(1, f.span);
      const height = Math.min(90, f.span * 0.24);
      f.x = start.x + (aim.x - start.x) * t;
      f.y = start.y + (aim.y - start.y) * t - 4 * height * t * (1 - t);
    } else {
      f.x += speed * Math.cos(f.heading);
      f.y += speed * Math.sin(f.heading);
    }
    const radius = spirit ? SPIRIT_RULES.radius : disc ? DISC_RULES.hitRadius : 24;
    const hit = discContactTime(from, relative(f, target), origin, radius);
    f.previous = target;
    if (hit !== null) contact(f);
    else if (!spirit && f.travelled >= limit) {
      if (disc) f.returning = true;
      else active.delete(f);
    }
  };
  let ticks = 0;
  const advance = dt => {
    if (!active.size) { ticks = 0; return; }
    ticks += dt * 60;
    while (ticks + 1e-9 >= 1) {
      ticks -= 1;
      for (const f of [...active]) if (active.has(f)) tick(f);
    }
  };
  const remove = actor => {
    for (const f of active) if (f.owner === actor || f.target === actor) active.delete(f);
  };
  return { launch, advance, has, remove, draw(ctx, reducedMotion) { active.forEach(f => drawFlight(ctx, f, reducedMotion)); },
    dispose() { active.clear(); ticks = 0; } };
}
