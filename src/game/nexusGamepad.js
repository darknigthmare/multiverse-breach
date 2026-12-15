// The Nexus has one menu owner. Prefer the first available standard controller,
// even if it is not in slot 0. Ignore input held across a change of owner.
const bindings = [
  [1, 'back'], [2, 'journal'], [4, 'previous'], [5, 'next'], [0, 'accept'],
  [12, 'up'], [13, 'down'], [14, 'left'], [15, 'right']
];
const repeating = new Set(['up', 'down', 'left', 'right', 'scrollUp', 'scrollDown']);

function sample(pad, previous) {
  for (const [index, action] of bindings) {
    const button = pad.buttons?.[index];
    if (button?.pressed || button?.value > 0.5) return action;
  }
  const [x = 0, y = 0, , scroll = 0] = pad.axes || [];
  // Hysteresis prevents small variations near the threshold from double-stepping.
  const threshold = repeating.has(previous) ? 0.35 : 0.6;
  if (Math.hypot(x, y) >= threshold) {
    if (Math.abs(x) > Math.abs(y)) return x > 0 ? 'right' : 'left';
    return y > 0 ? 'down' : 'up';
  }
  return Math.abs(scroll) >= threshold ? (scroll > 0 ? 'scrollDown' : 'scrollUp') : null;
}

export function createNexusGamepad() {
  let owner = null;
  let previous = null;
  let armed = false;
  let repeatAt = 0;
  return {
    reset() { owner = null; previous = null; armed = false; },
    read(pads, now) {
      const slot = Array.prototype.findIndex.call(pads || [], pad => pad?.mapping === 'standard' && pad.connected !== false);
      if (slot === -1) {
        this.reset();
        return { connected: false, action: null };
      }
      const pad = pads[slot];
      if (owner?.slot !== slot || owner.id !== pad.id) {
        this.reset();
        owner = { slot, id: pad.id };
      }
      const held = sample(pad, previous);
      let action = null;
      if (!held) {
        armed = true;
      } else if (armed && held !== previous) {
        // A chord must not turn into a second action when its first button lifts.
        if (!previous || (repeating.has(held) && repeating.has(previous))) {
          action = held;
          repeatAt = now + 420;
        } else armed = false;
      } else if (armed && repeating.has(held) && now >= repeatAt) {
        action = held;
        repeatAt = now + 135;
      }
      previous = held;
      return { connected: true, action };
    }
  };
}

// In a grid, move vertically within the same column. At the edge, return to
// linear navigation so the rest of the panel is reachable without a pointer.
export function nexusFocusIndex(index, length, direction, columns = 1, first = 0, count = length) {
  if (!length) return -1;
  if (index < 0) return 0;
  const sign = direction === 'up' || direction === 'left' ? -1 : 1;
  if (columns > 1 && (direction === 'up' || direction === 'down')) {
    const next = index + columns * sign;
    if (next >= first && next < first + count) return next;
    return sign < 0 ? (first + length - 1) % length : (first + count) % length;
  }
  return (index + length + sign) % length;
}
