import {
  getExtinctionArena, advanceExtinctionPlayer, jumpExtinction, crossExtinctionPassage,
  openExtinctionShutter, getExtinctionSwitch, getExtinctionPassage
} from '../../src/game/extinctionArena.js';
import { drawExtinctionWorld } from '../../src/game/extinctionWorld.js';
import { ExtinctionWebGL } from '../../src/game/extinctionWebGL.js';
import { createFixedStepClock } from '../../src/game/fixedStepClock.js';

const el = id => document.getElementById(id);
const scene = el('scene'), ctx = scene.getContext('2d'), map = el('map'), plan = map.getContext('2d');
const terrains = [], active = new Map(), clock = createFixedStepClock();
const renderer = new ExtinctionWebGL(() => { dirty = true; });
let state, webgl = true, dirty = true, drag, notice = '', until = 0;
const backdrop = new Image();
backdrop.onload = () => { dirty = true; };
// Independent panorama, mirrored by the same camera as the running game.
const skyline = Array.from({ length: 60 }, (_, i) => {
  const x = i * 18, y = 110 + Math.round(100 * Math.abs(Math.cos(i * 3.78)));
  return '<path d="M' + x + ' ' + y + 'l8 -16 8 16v200h-16Z" fill="#19283f" stroke="#68859d"/>' +
    '<path d="M' + (x + 8) + ' ' + y + 'v52" stroke="#eec080" stroke-dasharray="3 7"/>';
}).join('');
backdrop.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="540">' +
  '<defs><radialGradient id="sun"><stop stop-color="#f8c499"/><stop offset="1" stop-color="#1b2649"/></radialGradient></defs>' +
  '<rect width="1080" height="540" fill="url(#sun)"/>' +
  '<circle cx="540" cy="158" r="115" fill="#ffdeb4" stroke="#94dbe6" stroke-width="4"/>' +
  '<ellipse cx="540" cy="158" rx="260" ry="33" fill="none" stroke="#ffc384" stroke-width="6" transform="rotate(-16 540 158)"/>' +
  skyline + '</svg>');

for (const mode of ['extraction', 'last_signal', 'infestation', 'hunt']) {
  for (const layout of ['classic', 'switches']) {
    const arena = getExtinctionArena(mode, layout);
    el('arena').add(new Option(arena.name.fr + (layout === 'switches' ? ' · Portes' : ''), terrains.length));
    terrains.push(arena);
  }
}

function targets() {
  state.enemies = el('targets').checked ? [
    { kind: 'Traqueur', color: '#ff805b', wx: -.96, wy: 5.2 },
    { kind: 'Essaim', color: '#4effae', wx: 2, wy: 6 },
    { kind: 'Briseur', color: '#c590ff', wx: 0, wy: 10 }
  ].map(e => ({ ...e, hp: 1, maxHp: 1 })) : [];
  dirty = true;
}

function stop() {
  active.clear();
  document.querySelectorAll('.held').forEach(button => button.classList.remove('held'));
  drag = null;
  clock.reset();
}

function reset() {
  stop();
  const arena = terrains[Number(el('arena').value)];
  state = { phase: 'running', lang: 'fr', hp: 1, armor: 0, t: 0, arena,
    px: 0, py: 0, vx: 0, vy: 0, angle: 0, jumpHeight: 0, jumpVelocity: 0, muzzle: 0,
    clearedPads: [], loot: [{ type: 'beacon', wx: .96, wy: 5.3, label: 'Balise', color: '#77ffce', wave: 1 }],
    glitchZones: [] };
  notice = '';
  until = 0;
  targets();
  el('name').textContent = arena.name.fr;
  el('route').textContent = arena.route.fr;
}

function radar() {
  const { arena, px, py, angle } = state;
  const x = x => 9 + (x - arena.minX) * 10.8;
  const y = y => 324 - (y - arena.minY) * 10.75;
  plan.clearRect(0, 0, map.width, map.height);
  plan.strokeStyle = '#224757';
  for (let i = 0; i < 16; i++) {
    plan.strokeRect(9, 8 + i * 19.75, 162, 19.75);
    if (i < 8) plan.strokeRect(9 + i * 20.25, 8, 20.25, 316);
  }
  for (const b of [...arena.boostPads, ...arena.obstacles]) {
    plan.fillStyle = !b.kind ? '#75edfa' : b.shutter ? '#ff7853' : b.kind === 'barrier' ? '#ffd07d' : '#9daec0';
    plan.fillRect(x(b.x), y(b.y + b.h), b.w * 10.8, b.h * 10.75);
  }
  for (const p of [...arena.gates, ...(arena.controls || []).filter(c => !c.open), ...state.enemies, ...state.loot]) {
    plan.fillStyle = p.color || '#c3a2ff';
    plan.beginPath();
    plan.arc(x(p.wx), y(p.wy), p.kind || p.type ? 3.2 : 9, 0, Math.PI * 2);
    plan.fill();
    if (!p.kind && !p.type) {
      plan.fillStyle = '#071021';
      plan.font = 'bold 13px monospace';
      plan.textAlign = 'center';
      plan.fillText(String(p.number || p.id), x(p.wx), y(p.wy) + 4);
    }
  }
  plan.save();
  plan.translate(x(px), y(py));
  plan.rotate(angle);
  plan.beginPath();
  plan.moveTo(0, 0);
  plan.arc(0, 0, 52, -2.14, -1.0);
  plan.fillStyle = '#82ffda4a';
  plan.fill();
  plan.beginPath();
  plan.moveTo(0, -11);
  plan.lineTo(8, 7);
  plan.lineTo(0, 4);
  plan.lineTo(-8, 7);
  plan.closePath();
  plan.fillStyle = 'white';
  plan.fill();
  plan.restore();
  el('pose').textContent = 'X ' + px.toFixed(1) + ' · Y ' + py.toFixed(1);
  el('pads').textContent = 'Circuit aérien · ' + state.clearedPads.length + '/3';
}

function select(enabled) {
  webgl = enabled;
  el('classic').setAttribute('aria-pressed', String(!webgl));
  el('webgl').setAttribute('aria-pressed', String(webgl));
  dirty = true;
}

function render() {
  drawExtinctionWorld(ctx, state, backdrop, null, null, 'fr', null, webgl ? renderer : null);
  const fallback = webgl && renderer.status !== 'ready';
  const status = el('status');
  status.toggleAttribute('data-fallback', fallback);
  status.textContent = fallback ? 'WebGL indisponible · Classique actif' : webgl ? 'WebGL 3D · Éclairage actif' : 'Classique · Canvas';
  radar();
  const gate = getExtinctionPassage(state), button = getExtinctionSwitch(state);
  el('hint').textContent = until > state.t ? notice : button ? 'E · Ouvrir la porte ' + button.number
    : gate ? gate.ticks ? 'Passage en recharge' : 'E · Traverser vers ' + gate.to.id
    : 'Altitude ' + state.jumpHeight.toFixed(2) + ' m';
  dirty = false;
}

function interact() {
  notice = openExtinctionShutter(state) ? 'Porte ouverte' : crossExtinctionPassage(state)
    ? 'Passage traversé' : getExtinctionPassage(state)?.ticks ? 'Passage en recharge' : 'Approchez une console ou un passage';
  until = state.t + 90;
  dirty = true;
}

function action(id) {
  if (id === 'use') interact();
  if (id === 'jump') jumpExtinction(state);
  if (id === 'pulse') state.muzzle = 17;
  if (id === 'reset') reset();
  dirty = true;
}

function step() {
  state.t++;
  if (state.muzzle > 0) { state.muzzle--; dirty = true; }
  if (state.t === until || state.t === state.gateReadyAt) dirty = true;
  if (!active.size && !state.jumpVelocity && !state.vx && !state.vy) return;
  const held = new Set(active.values());
  const forward = held.has('up') - held.has('down'), side = held.has('east') - held.has('west');
  state.angle += (held.has('right') - held.has('left')) * .044;
  const dx = Math.sin(state.angle), dy = Math.cos(state.angle);
  const speed = forward && side ? .076 : .108;
  state.vx = (forward * dx + side * dy) * speed;
  state.vy = (forward * dy - side * dx) * speed;
  if (state.launchPad && state.jumpVelocity && forward > 0) state.vy = Math.max(.32, state.vy);
  advanceExtinctionPlayer(state);
  dirty = true;
}

const keys = { w: 'up', z: 'up', ArrowUp: 'up', s: 'down', ArrowDown: 'down', ArrowLeft: 'left',
  ArrowRight: 'right', a: 'west', q: 'west', d: 'east', j: 'jump', e: 'use', f: 'pulse', r: 'reset' };
window.addEventListener('keydown', e => {
  if (e.altKey || e.ctrlKey || e.metaKey || (e.target.matches('select') && e.key.startsWith('Arrow'))) return;
  const id = keys[e.key.length === 1 ? e.key.toLowerCase() : e.key];
  if (!id) return;
  e.preventDefault();
  if (e.repeat) return;
  if (['jump','use','pulse','reset'].includes(id)) action(id);
  else active.set(e.code, id);
});
window.addEventListener('keyup', e => active.delete(e.code));
window.addEventListener('blur', stop);
document.addEventListener('visibilitychange', stop);
for (const b of document.querySelectorAll('[data-key]')) {
  b.addEventListener('pointerdown', e => {
    b.setPointerCapture(e.pointerId);
    b.classList.add('held');
    active.set(e.pointerId, b.dataset.key);
  });
  const end = e => { active.delete(e.pointerId); b.classList.remove('held'); };
  for (const name of ['pointerup','lostpointercapture','pointercancel']) b.addEventListener(name, end);
  b.addEventListener('click', e => {
    if (e.detail !== 0) return;
    active.set('accessible', b.dataset.key);
    setTimeout(() => active.delete('accessible'), 150);
  });
}
scene.onpointerdown = e => {
  scene.setPointerCapture(e.pointerId);
  drag = { id: e.pointerId, x: e.clientX };
};
scene.onpointermove = e => {
  if (drag?.id !== e.pointerId) return;
  state.angle += (e.clientX - drag.x) * 2 / scene.clientWidth;
  drag.x = e.clientX;
  dirty = true;
};
scene.onlostpointercapture = e => { if (drag?.id === e.pointerId) drag = null; };
for (const id of ['jump','use','pulse','reset']) el(id).onclick = () => action(id);
el('targets').onchange = targets;
el('arena').onchange = () => { reset(); scene.focus({ preventScroll: true }); };
el('classic').onclick = () => select(false);
el('webgl').onclick = () => select(true);
function resize() {
  const portrait = matchMedia('(max-width:560px)').matches;
  scene.width = portrait ? 540 : 900;
  scene.height = portrait ? 400 : 450;
  dirty = true;
}
window.addEventListener('resize', resize);
function frame(timestamp) {
  const steps = clock.advance(timestamp, { paused: document.hidden });
  for (let i = 0; i < steps; i++) step();
  if (dirty) render();
  requestAnimationFrame(frame);
}
reset();
resize();
requestAnimationFrame(frame);
