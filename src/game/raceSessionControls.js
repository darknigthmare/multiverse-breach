import { createSceneInputs } from './sceneInputs.js';

// Use the standard mapping only. After suspension or a device change, a
// held trigger must return to neutral before this controller can drive again.
export function createRaceGamepadState() {
  let device = null;
  let armed = false;
  let held = {};
  return {
    reset() { device = null; armed = false; held = {}; },
    get drifting() { return Boolean(held.drift); },
    read(pads) {
      const pad = Array.from(pads || []).find(p => p && p.connected !== false && p.mapping === 'standard');
      const next = pad ? `${pad.index}:${pad.id}` : null;
      const interrupted = next !== device && Boolean(held.drift);
      if (device !== next) {
        device = next;
        armed = false;
        held = {};
      }
      if (!pad) return { interrupted };
      const pressed = i => Boolean(pad.buttons?.[i]?.pressed);
      const trigger = i => Math.max(0, Math.min(1, Number(pad.buttons?.[i]?.value) || 0));
      const stick = Math.max(-1, Math.min(1, Number(pad.axes?.[0]) || 0));
      const steer = Number(pressed(15)) - Number(pressed(14))
        || Math.sign(stick) * Math.max(0, (Math.abs(stick) - 0.16) / 0.84);
      const gas = trigger(7);
      const throttle = pressed(0) ? 1 : gas > 0.08 ? gas : 0;
      const brake = pressed(1) || trigger(6) > 0.12;
      const drift = pressed(5), item = pressed(2), recover = pressed(3);
      if (!(steer || throttle || brake || drift || item || recover)) armed = true;
      if (!armed) return { interrupted };
      const result = { steer, throttle, brake, drift, item: item && !held.item, recover: recover && !held.recover, interrupted };
      held = { drift, item, recover };
      return result;
    }
  };
}

/** A receipt belongs to one mounted race, never to a later restart. */
export function createRaceRunGuard() {
  let active = true;
  let reported = false;
  return {
    claim() {
      if (!active || reported) return false;
      reported = true;
      return true;
    },
    dispose() { active = false; },
    isActive() { return active; }
  };
}

/** Pointer ownership is separate from keyboard input. Releasing one thumb must
 * not release another pointer (or a keyboard key) using the same control. */
export function createRaceTouchState() {
  const owners = new Map();
  const controls = new Set(['up', 'down', 'left', 'right', 'space']);
  return {
    hold(pointerId, key) {
      if (!Number.isInteger(pointerId) || !controls.has(key)) return false;
      owners.set(pointerId, key);
      return true;
    },
    release(pointerId) { owners.delete(pointerId); },
    clear() { owners.clear(); },
    snapshot() { return Object.fromEntries([...owners.values()].map(key => [key, true])); }
  };
}

/** Remember the action selected at keydown, and release by physical key even
 * when focus or the key's displayed character changes before keyup. */
export function createRaceKeyboardState() {
  const inputs = createSceneInputs(['up', 'down', 'left', 'right', 'space', 'w', 'a', 's', 'd']);
  const source = event => {
    if (typeof event?.code === 'string' && event.code && event.code !== 'Unidentified') return `code:${event.code}`;
    if (typeof event?.key !== 'string' || !event.key) return '';
    return `key:${event.key.toLowerCase()}:${Number.isInteger(event.location) ? event.location : 0}`;
  };
  return {
    hold(event, action) { return inputs.hold(source(event), action); },
    release(event) { inputs.release(source(event)); },
    clear() { inputs.clear(); },
    snapshot() { return inputs.snapshot(); }
  };
}

