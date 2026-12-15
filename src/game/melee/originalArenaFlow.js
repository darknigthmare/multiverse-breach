import { rebindMeleeLedge, performMeleeLedgeAction, isMeleeHitLocked, isMeleeMovementLocked } from './meleeCombatRuntime.js';
import { interceptSourceEnvironmentalHitWave16, noteSourceDamageWave16 } from '../combat/sourceCombatRuntimeWave16.js';

const center = p => (p.x1 + p.x2) / 2;
const charge = (actor, amount) => { actor.specialCharge = Math.min(100, (actor.specialCharge || 0) + amount); };
const routes = {
  sun: [1, 3, 2, 4], bells: [1, 2], bargain: [1, 2], lantern: [1, 2],
  midnight: [1, 3, 2, 3], reactor: [3], relay: [1, 3, 2], pages: [1, 2], pendulum: [2, 1],
  torii: [3, 4], bifrost: [3, 4], song: [1, 4, 2, 3], sand: [3], breath: [4]
};
const unstable = new Set(['bifrost', 'sand', 'torii', 'song', 'breath']);
const live = a => a.currentHp > 0;

function hazard(e, actor, damage, impulse, strength) {
  if (interceptSourceEnvironmentalHitWave16(actor, damage * strength, { kind: 'arena-hazard', contact: true })) return;
  actor.currentHp = Math.max(1, actor.currentHp - damage * strength);
  noteSourceDamageWave16(actor);
  if (e.heroes.includes(actor)) e.hazardHits++;
  if (impulse) actor.vy = Math.min(actor.vy, -impulse * strength);
}

// Keep a stable reference to each ledge even while a bridge is absent.
// Nothing is written back to the shared layout or the combat preset.
export class OriginalArenaFlow {
  constructor(engine) {
    const realm = engine.arena.realm;
    this.rule = realm.rule;
    this.period = realm.periodMs;
    this.enabled = !engine.hazardsDisabled;
    this.scale = engine.stageTopologyProfile.eventIntensity === 'light' ? .5 : 1;
    this.decks = engine.platforms;
    this.cycle = 0;
    this.phase = 0;
    this.hits = new Set();
    this.hidden = null;
    this.pulses = 0;
  }

  get focus() {
    const route = routes[this.rule];
    return route ? this.decks[route[this.cycle % route.length]] : null;
  }

  get lane() {
    if (this.rule === 'lighthouse') return .16 + .68 * this.phase / this.period;
    if (this.rule === 'gaze') return this.cycle % 2 ? .92 : .08;
    if (this.rule === 'janus') return this.cycle % 2 ? .73 : .27;
    return [.50, .27, .73][this.cycle % 3];
  }

  setHidden(e, hidden) {
    if (hidden === this.hidden) return;
    this.hidden = hidden;
    e.platforms = hidden ? this.decks.filter(p => p !== hidden) : this.decks;
    e.arena.platforms = e.platforms;
    for (const actor of [...e.heroes, ...e.enemies]) rebindMeleeLedge(actor, e.platforms);
  }

  shiftEra(e, actors) {
    const heights = [[.60, .60], [.49, .63], [.58, .45], [.63, .53]][this.cycle % 4];
    heights.forEach((fraction, index) => {
      const deck = this.decks[index + 1], y = Math.round(e.height * fraction);
      const riders = actors.filter(actor => e.isOnGround(actor) === deck);
      deck.y = y;
      riders.forEach(actor => { actor.y = y; });
    });
  }

  update(e) {
    if (!this.enabled || e.paused || e.gameOver || e.disposed) return;
    const time = e.mobilePlatformElapsedMs + 1e-6;
    const cycle = Math.floor(time / this.period);
    this.phase = time % this.period;
    this.warning = this.phase >= this.period - 2300 && this.phase < this.period - 1050;
    this.active = this.phase >= this.period - 1050;
    const actors = [...e.heroes, ...e.enemies].filter(live);
    if (this.cycle !== cycle) {
      this.cycle = cycle;
      this.hits.clear();
      if (this.rule === 'midnight') this.shiftEra(e, actors);
    }
    const focus = this.focus;
    if (this.rule === 'lantern') this.setHidden(e, this.decks[this.cycle % 2 ? 1 : 2]);
    if (unstable.has(this.rule)) {
      if (this.active && !this.hidden && this.rule === 'song') {
        for (const actor of actors) {
          if (e.isOnGround(actor) !== focus) continue;
          // The shared event seed selects the memory, so both local sides
          // and a deterministic replay receive the same outcome.
          if ((e.stageEventRuntime.seedHash + cycle) % 2) charge(actor, 15 * this.scale);
          else actor.stageSpeedBoostMs = 2200 * this.scale;
        }
      }
      this.setHidden(e, this.active ? focus : null);
    }
    if (!this.active && !['lantern', 'sun', 'bells', 'bargain', 'midnight', 'lighthouse'].includes(this.rule)) return;
    const high = group => group.filter(a => live(a) && e.isOnGround(a)?.kind === 'soft').length;
    const ballot = this.rule === 'consensus' ? high(e.heroes) - high(e.enemies) : 0;
    for (const a of actors) {
      if (this.hits.has(a) || a.ledge || isMeleeHitLocked(a)) continue;
      const support = e.isOnGround(a);
      const inLane = Math.abs(a.x / e.width - this.lane) < .105;
      const onFocus = support && support === focus;
      const below = e.groundY - a.y < 22;
      switch (this.rule) {
        case 'acid':
          if (this.decks.some(p => p.kind !== 'main' && a.y > p.y + 8 && a.x >= p.x1 && a.x <= p.x2)) continue;
          hazard(e, a, 6, 0, this.scale);
          break;
        case 'steam':
          if (!below || !inLane) continue;
          hazard(e, a, 3, 9, this.scale);
          break;
        case 'siren':
          if (!inLane) continue;
          hazard(e, a, 10, 4, this.scale);
          break;
        case 'gaze':
          if (a.crouching || (this.lane * e.width - a.x) * a.facing <= 0) continue;
          a.stageSlowMs = 2800 * this.scale;
          break;
        case 'janus':
          if (Math.abs(a.x / e.width - this.lane) > .23) continue;
          a.stageSpeedBoostMs = 2600 * this.scale;
          break;
        case 'consensus':
          if (ballot === 0 || (ballot > 0) !== e.heroes.includes(a)) continue;
          charge(a, 15 * this.scale);
          break;
        case 'lighthouse':
          if (this.active && below) a.stageSlowMs = 1500 * this.scale;
          else if (!inLane || below) continue;
          else hazard(e, a, 5, 3, this.scale);
          break;
        case 'bargain':
          if (!onFocus) continue;
          if (focus === this.decks[1]) { charge(a, 24 * this.scale); a.stageSlowMs = 1700 * this.scale; }
          else a.stageSpeedBoostMs = 2500 * this.scale;
          break;
        case 'pages':
        case 'pendulum':
          if (!onFocus || isMeleeMovementLocked(a)) continue;
          a.vy = e.jumpVelocity * (this.rule === 'pages' ? .94 : .82);
          break;
        case 'bells':
        case 'lantern':
          if (!onFocus) continue;
          a.stageSpeedBoostMs = (this.rule === 'bells' ? 3000 : 1800) * this.scale;
          break;
        case 'midnight':
          if (!onFocus) continue;
          if (cycle % 2) a.stageSpeedBoostMs = 3200 * this.scale;
          else charge(a, (cycle % 4 === 0 ? 12 : 24) * this.scale);
          break;
        case 'relay':
        case 'reactor':
        case 'sun':
          if (!onFocus) continue;
          charge(a, (this.rule === 'reactor' ? 22 : this.rule === 'sun' ? 8 : 14) * this.scale);
          break;
        default: continue;
      }
      this.hits.add(a);
      this.pulses++;
    }
  }

  // The capture zone is always bound to its real, potentially moving deck.
  zone() {
    const p = this.focus;
    return { x1: p.x1, x2: p.x2, y1: p.y - 8, y2: p.y + 6 };
  }

  target(e, actor) {
    if (e.isFixedCustomRoster) return null;
    if (e.arena.objective === 'capture') return this.focus;
    const node = e.objectiveNodes.filter(n => !n.collected && !n.sealed)
      .sort((a, b) => Math.abs(actor.x - a.x) - Math.abs(actor.x - b.x))[0];
    return node ? this.decks[e.objectiveNodes.indexOf(node) + 1] : null;
  }

  inputs(e, actor, keys) {
    if (!e.autoBattle || e.isFixedCustomRoster || Object.values(keys).some(Boolean)) return keys;
    const target = this.target(e, actor);
    const rival = e.getNearestEnemy(actor);
    if (rival && !actor.action && !actor.ledge && !isMeleeMovementLocked(actor) && actor.stateTimer <= 0
      && Math.abs(actor.x - rival.x) <= 52 && Math.abs(actor.y - rival.y) <= 29) {
      actor.facing = rival.x >= actor.x ? 1 : -1;
      e.triggerAbility(actor, actor.specialCharge >= 100 && e.objectiveTick % 2 === 0 ? 'special' : 'simple');
    }
    if (actor.ledge && actor.state === 'ledgeHang' && actor.stateElapsed > .2) {
      performMeleeLedgeAction(actor, 'climb');
      return keys;
    }
    if (!target) {
      if (!rival) return keys;
      const dx = rival.x - actor.x;
      const support = e.isOnGround(actor);
      const drop = support?.passThrough && rival.y > actor.y + 40;
      return { left: dx < -36, right: dx > 36, jump: Boolean(drop || (support && rival.y < actor.y - 40)), crouch: Boolean(drop) };
    }
    const support = e.isOnGround(actor), dx = center(target) - actor.x;
    const drop = support && support !== target && support.y < target.y && Math.abs(dx) < 60;
    const jump = support && support.y > target.y + 8 && Math.abs(dx) < 100;
    const second = !support && actor.vy >= -1 && actor.y > target.y - 6 && actor.airJumps > 0;
    return { left: dx < -8, right: dx > 8, jump: Boolean(drop || jump || second), crouch: Boolean(drop) };
  }

  routeBot(e, actor, target, support) {
    if (!support || actor.ledge || isMeleeMovementLocked(actor)) return false;
    const enemy = e.enemies.includes(actor);
    const goal = enemy && e.arena.objective === 'capture' && !e.isFixedCustomRoster ? this.focus : null;
    if (this.warning && this.rule === 'siren' && Math.abs(actor.x / e.width - this.lane) < .12) {
      actor.vx = actor.x < this.lane * e.width ? -3 : 3;
      return true;
    }
    const destination = goal || e.isOnGround(target);
    if (!destination || destination === support) return false;
    const dy = support.y - destination.y;
    if (dy < -18 && support.passThrough) return e.descendPlatform(actor, support);
    if (dy < 18) return false;
    // If the target is above one jump, first route to the nearer shelf.
    const apex = e.jumpVelocity ** 2 / (2 * e.gravity) - 6;
    const via = dy > apex ? e.platforms.filter(p => p.y < support.y - 15 && support.y - p.y < apex)
      .sort((a, b) => Math.abs(center(a) - actor.x) - Math.abs(center(b) - actor.x))[0] : destination;
    if (!via) return false;
    const dx = center(via) - actor.x;
    actor.vx = Math.abs(dx) > 8 ? Math.sign(dx) * 2.7 : 0;
    if (Math.abs(dx) < 68) actor.vy = e.jumpVelocity;
    return true;
  }
}
