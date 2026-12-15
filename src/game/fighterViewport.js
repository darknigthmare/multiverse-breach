// Keep collision, attack reach and the fixed-step simulation in arena units.
// A single uniform camera transform includes the actors and an extra margin
// around each foot. Space outside the arena is more scenery, never a copy.
export const DUEL_WIDTH = 960;
export const DUEL_HEIGHT = 540;
const clamp = (n, lo, hi) => Math.max(lo, Math.min(n, hi));

export function fighterViewport({ width, height, insetX = 0, insetBottom = 0 }, engine, previous, dt, reducedMotion) {
  const availableWidth = Math.max(width * .4, width - 2 * insetX);
  const availableHeight = Math.max(height * .42, height - insetBottom);
  const a = engine.getActive('player'), b = engine.getActive('cpu');
  const staged = Boolean(engine.presentation || engine.finished || engine.roundTransition);
  const left = staged ? 0 : Math.min(a.x, b.x);
  const right = staged ? engine.width : Math.max(a.x, b.x);
  const margin = staged ? 0 : 66;
  const span = right - left + margin * 2;
  // Preserve a full view on wide screens. A phone can track the duel more
  // closely. Zoom out immediately to protect the silhouette after a tag.
  const focusWidth = reducedMotion || staged ? engine.width
    : clamp(760 * availableWidth / availableHeight, 430, engine.width);
  const target = Math.min(availableWidth / Math.max(focusWidth, span),
    availableHeight / (staged ? engine.height : 480));
  const ease = !previous || reducedMotion || staged ? 1 : 1 - Math.exp(-6 * dt);
  const scale = previous && ease < 1 ? Math.min(target, previous.scale + (target - previous.scale) * ease) : target;
  const half = availableWidth / (2 * scale);
  const center = half >= engine.width / 2 ? engine.width / 2
    : clamp((left + right) / 2, half, engine.width - half);
  const focus = ease === 1 ? center : clamp(previous.focus + (center - previous.focus) * ease,
    right + margin - half, left - margin + half);
  const ground = availableHeight - Math.max(50 * scale + 6, availableHeight * .165);
  const x = width / 2 - focus * scale;
  const y = staged ? (availableHeight - engine.height * scale) / 2 : ground - engine.groundY * scale;
  return { scale, focus, x, y, width, height,
    floor: { left: Math.min(0, -x / scale), right: Math.max(engine.width, (width - x) / scale),
      bottom: Math.max(engine.height, (height - y) / scale) } };
}

export function observeFighterViewport(canvas) {
  const shell = canvas.closest('.fighter-mode-shell');
  const pad = shell.querySelector('.fighter-touch-controls');
  const size = {};
  const measure = () => {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const controls = pad?.getBoundingClientRect();
    // The compact landscape layout docks both sets of buttons on the sides.
    const docked = controls?.height && matchMedia('(max-height: 600px) and (orientation: landscape)').matches;
    const density = Math.min(window.devicePixelRatio || 1, 2, 2048 / Math.max(rect.width, rect.height));
    const width = Math.round(rect.width * density), height = Math.round(rect.height * density);
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;
    Object.assign(size, { width, height,
      insetX: docked ? (controls.left - rect.left + 150) * density : 0,
      insetBottom: !docked && controls?.height ? (rect.bottom - controls.top) * density : 0 });
  };
  measure();
  const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
  observer?.observe(canvas);
  if (pad) observer?.observe(pad);
  window.addEventListener('resize', measure);
  return { size, dispose() { observer?.disconnect(); window.removeEventListener('resize', measure); } };
}
