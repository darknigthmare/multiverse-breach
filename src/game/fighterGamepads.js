// The browser's two standard slots stay assigned even when the first pad is
// unplugged. A missing slot never hands the opponent's controls to P1.
const held = ['left', 'right', 'down', 'guard'];
const commands = ['previous', 'next', 'jump', 'light', 'heavy', 'special', 'super', 'field', 'assist'];

function sample(pad) {
  const button = i => pad.buttons?.[i]?.pressed === true || pad.buttons?.[i]?.value > .5;
  const [x, y] = pad.axes || [];
  return {
    left: button(14) || x < -.45,
    right: button(15) || x > .45,
    down: button(13) || y > .45,
    up: button(12) || y < -.45, confirm: button(0),
    guard: button(6),
    jump: button(0) || button(12),
    light: button(2), heavy: button(3), special: button(1),
    super: button(7), field: button(11), assist: button(10),
    previous: button(4), next: button(5), menu: button(9)
  };
}

function dispatch(engine, side, command) {
  if (command === 'field') return engine.triggerFieldSuper(side);
  if (command === 'assist') return engine.triggerAssist(side);
  if (command !== 'previous' && command !== 'next') return engine.triggerSideAction(side, command);
  const { activeIndex, fighters } = engine.getTeam(side);
  const step = command === 'next' ? 1 : -1;
  for (let i = 1; i < fighters.length; i++) {
    const index = (activeIndex + step * i + fighters.length) % fighters.length;
    if (engine.canTag(side, index)) return engine.triggerSideAction(side, 'tag', index);
  }
  return false;
}

// Player input is combined only for the current frame. The keyboard and touch
// ownership registry remains independent, including across disconnected pads.
export function createFighterGamepads() {
  const seats = new Map();
  return {
    reset(index) {
      if (index == null) seats.clear();
      else seats.delete(index);
    },
    read(engine, pads, paused = false) {
      const result = { menu: false, player: null, cpu: null };
      if (engine.disposed || engine.finished) {
        seats.clear();
        return result;
      }
      const locked = paused || engine.paused || engine.countdown > 0 || engine.roundTransition || engine.presentation;
      for (const [index, side] of ['player', 'cpu'].entries()) {
        const pad = pads?.[index];
        if (!pad || pad.mapping !== 'standard' || pad.connected === false ||
            (index === 1 && engine.opponentControl !== 'p2')) {
          seats.delete(index);
          continue;
        }
        const actor = engine.getActive(side);
        const current = sample(pad);
        const seat = seats.get(index);
        const attached = !seat || seat.id !== pad.id;
        // Buttons held at attach, at a swap or throughout the pause must be
        // released before they can belong to the incoming fighter.
        const blocked = attached || seat.actor !== actor || locked || seat.locked
          ? { ...current } : seat.blocked;
        const pressed = key => current[key] && !blocked[key] && !seat?.previous[key];
        for (const key of Object.keys(blocked)) if (!current[key]) delete blocked[key];
        const menu = !attached && current.menu && !seat.previous.menu;
        const command = !locked && commands.find(pressed);
        const movement = {};
        for (const key of held) if (current[key] && !blocked[key]) movement[key] = true;
        result[side] = { movement, command, used: !!(command || menu || held.some(pressed)) };
        result.menu ||= menu;
        if (paused && !attached && !result.navigation) {
          const fresh = key => current[key] && !seat.previous[key];
          if (fresh('previous')) result.navigation = 'previous';
          else if (fresh('next')) result.navigation = 'next';
          else if (fresh('guard')) result.navigation = 'pageUp';
          else if (fresh('super')) result.navigation = 'pageDown';
          else if (fresh('special')) result.navigation = 'back';
          else if (fresh('left') || fresh('right')) result.navigation = fresh('left') ? 'left' : 'right';
          else if (fresh('down')) result.navigation = 'down';
          else if (fresh('up')) result.navigation = 'up';
          else if (fresh('confirm')) result.navigation = 'select';
        }
        seats.set(index, { id: pad.id, previous: current, blocked, actor, locked: !!locked });
      }
      // A simultaneous pause owns the whole frame, including the other pad.
      for (const side of ['player', 'cpu']) {
        const state = result[side];
        if (!state) continue;
        if (result.menu) state.movement = {};
        else if (state.command) {
          const owner = engine.getActive(side);
          dispatch(engine, side, state.command);
          if (owner !== engine.getActive(side)) state.movement = {};
        }
      }
      return result;
    }
  };
}

export function navigateFighterPause(shell, command) {
  const dialog = shell?.querySelector('dialog.fighter-pause[open]');
  if (!dialog || !command) return;
  if (command === 'back') return dialog.querySelector('[data-drawer-close]')?.click();
  if (command === 'pageUp' || command === 'pageDown') {
    const panel = dialog.querySelector('.fighter-pause-body');
    if (panel) panel.scrollBy(0, Math.max(40, panel.clientHeight - 24) * (command === 'pageDown' ? 1 : -1));
    return;
  }
  const selected = dialog.ownerDocument.activeElement;
  const actions = Array.from(dialog.querySelectorAll('button:enabled, input:enabled, select:enabled, summary'))
    .filter(el => el.getClientRects().length);
  if (command === 'select') {
    if (actions.includes(selected)) selected.click();
    return;
  }
  const across = ['previous', 'next', 'left', 'right'].includes(command);
  const targets = across ? actions.filter(el => el.dataset.page) : actions;
  if (!targets.length) return;
  const pos = across ? targets.findIndex(el => el.getAttribute('aria-pressed') === 'true') : targets.indexOf(selected);
  const step = ['previous', 'left', 'up'].includes(command) ? -1 : 1;
  const next = targets[(pos + step + targets.length) % targets.length];
  next?.focus();
  if (across) next?.click();
}
