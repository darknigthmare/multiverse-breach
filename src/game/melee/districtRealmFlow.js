import { isMeleeHitLocked } from './meleeCombatRuntime.js';
import { projectDistrictMarks } from './districtRealm.js';

const eligible = a => a.currentHp > 0 && !a.ledge && !isMeleeHitLocked(a) && a.state !== 'dead';
const present = (engine, actor, mark) => Math.abs(actor.x - mark.x) <= mark.half &&
  engine.isOnGround(actor) === engine.platforms[mark.deck] && actor.vy === 0;
const fresh = () => ({ steps: 0, next: null, held: 0, armed: false });

// Progress belongs to the individual actor. Neither a bench swap nor another
// member of the same squad can complete a runner's route on their behalf.
export class DistrictRealmFlow {
  constructor(engine) {
    const r = engine.arena.realm;
    this.realm = r;
    this.rule = r.rule;
    this.period = r.periodMs;
    this.enabled = !engine.hazardsDisabled;
    this.scale = engine.stageTopologyProfile.eventIntensity === 'light' ? .5 : 1;
    this.marks = r.marks;
    this.pulses = 0;
    this.cycle = this.phase = 0;
    this.hits = new Set();
    this.attempts = new WeakMap();
  }

  get lit() { return this.realm.count > 1 ? null : (this.realm.first + this.cycle) % 2; }
  get active() { return this.period - this.phase <= this.realm.window; }
  get remaining() { return this.period - this.phase; }

  rebind(e) {
    this.marks = projectDistrictMarks(this.realm.places, e.platforms, e.width);
    this.attempts = new WeakMap();
  }

  update(e, dt) {
    if (!this.enabled || dt <= 0) return;
    const time = e.mobilePlatformElapsedMs;
    const cycle = Math.floor(time / this.period);
    this.phase = time % this.period;
    if (this.cycle !== cycle) {
      this.cycle = cycle;
      this.hits.clear();
      this.attempts = new WeakMap();
    }
    const actors = [...e.heroes, ...e.enemies];
    for (const actor of actors) {
      if (this.hits.has(actor)) continue;
      if (!eligible(actor)) {
        this.attempts.delete(actor);
        continue;
      }
      const state = this.attempts.get(actor) || fresh();
      this.attempts.set(actor, state);
      if (this.advance(e, actor, state, dt)) this.reward(e, actor);
    }
  }

  advance(e, actor, state, dt) {
    const { mode, count, hold } = this.realm;
    if (count > 1) {
      const index = this.marks.findIndex(mark => present(e, actor, mark));
      if (index < 0 || (state.next !== null && index !== state.next)) return false;
      if (mode === 'freight' && !state.steps && !actor.guarding) return false;
      if (mode === 'surge' && Math.abs(actor.vx) < 2) return false;
      state.next = 1 - index;
      state.steps++;
      if (state.steps === count) return true;
      e.particles.add(actor.x, actor.y - 45, 0, -.45, this.realm.accent, 11, 42, 'text', '→ ' + 'AB'[state.next]);
      return false;
    }

    const mark = this.marks[this.lit], onPad = present(e, actor, mark);
    if (hold) {
      const rivals = e.heroes.includes(actor) ? e.enemies : e.heroes;
      const ready = onPad && (mode === 'stealth' ? actor.crouching : mode === 'defense' ? actor.guarding :
        !rivals.some(a => a.currentHp > 0 && !a.ledge && present(e, a, mark)));
      state.held = ready ? state.held + dt : 0;
      return state.held + 1e-6 >= hold;
    }
    if (mode === 'outage') return this.active && onPad;
    if (mode === 'ascent') {
      if (onPad) state.armed = true;
      else if (e.isOnGround(actor) || actor.vy >= 0) state.armed = false;
      return state.armed && actor.y < mark.y - 24;
    }
    if (mode === 'glide') {
      if (actor.y < mark.y - 24 && actor.vy > 0 && !e.isOnGround(actor)) state.armed = true;
      if (onPad && state.armed) return true;
      if (actor.vy === 0 && e.isOnGround(actor)) state.armed = false;
    }
    return false;
  }

  reward(e, actor) {
    const gain = this.realm.charge * this.scale;
    actor.specialCharge = Math.min(100, (actor.specialCharge || 0) + gain);
    switch (this.realm.reward) {
      case 'guard':
        actor.guardMeter = Math.min(actor.guardMeterMax, actor.guardMeter + 28 * this.scale);
        break;
      case 'speed':
        actor.stageSpeedBoostMs = Math.max(actor.stageSpeedBoostMs || 0, 2500 * this.scale);
        break;
      case 'recovery':
        actor.cooldown = Math.max(0, (actor.cooldown || 0) - 90 * this.scale);
        break;
    }
    this.pulses++;
    this.hits.add(actor);
    e.playSfx('special');
    e.particles.add(actor.x, actor.y - 48, 0, -.6, '#ffdc89', 12, 55, 'text', '+' + gain);
  }
}
