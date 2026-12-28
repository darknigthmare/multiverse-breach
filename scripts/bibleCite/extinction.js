import {
  startExtinctionBreach, extinctionBreachBrief, extinctionBreachObjective, DISTRICT_STRIKES
} from '../../src/game/extinctionBreach.js';
import { EXTINCTION_TITANS, startTitanSiege, titanObjective } from '../../src/game/extinctionTitans.js';
import { EXTINCTION_WARDENS, approachExtinctionTarget, extinctionWardBrief } from '../../src/game/extinctionWardens.js';
import { getExtinctionLinkHint, tickExtinctionTerrain } from '../../src/game/extinctionResonance.js';
import { drawExtinctionEnemy } from '../../src/game/extinctionEnemies.js';
import { unpackExtinctionMap } from './extinctionMaps.js';
import {
  getExtinctionArena, advanceExtinctionPlayer, crossExtinctionPassage, projectExtinctionPoint,
  deployExtinctionShield, placeExtinctionEntity,
  openExtinctionShutter, getExtinctionSwitch, getExtinctionPassage
} from '../../src/game/extinctionArena.js';
import {
  createExtinctionAssault, jumpExtinctionAssault, tickExtinctionAssault, extinctionFieldArm, CHAMPION
} from '../../src/game/extinctionAssault.js';
import { drawAssaultHud } from '../../src/game/extinctionAssaultHud.js';
import { createExtinctionProtocolState, tickExtinctionProtocols, drawExtinctionProtocols,
  fireExtinctionPickupWeapon } from '../../src/game/extinctionSignatures.js';
import { drawExtinctionSchematicView } from '../../src/game/extinctionSchematicView.js';
import { printEnamel } from './enamelMaps.js';
import { districtHorizon } from '../../src/game/architecturalHorizons.js';
import { drawExtinctionWorld } from '../../src/game/extinctionWorld.js';
import { ExtinctionWebGL } from '../../src/game/extinctionWebGL.js';
import { createFixedStepClock } from '../../src/game/fixedStepClock.js';

import { openApproaches } from '../../src/game/extinctionWard/paceRoom.js';
import {arenaReader} from './arenaReader.js';
import {routeLink} from './guideRoute.js';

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

const atlas = JSON.parse(el('atlas').textContent);
el('world').add(new Option('Résonance · ' + atlas.sites.length + ' univers', ''));
atlas.sites.forEach((site, i) => el('world').add(new Option(site.universe, i)));
for (const titan of [true, false]) for (const [mode, form] of Object.entries(titan ? EXTINCTION_TITANS : EXTINCTION_WARDENS)) {
  const b = document.createElement('button');
  b.type = 'button';
  b.dataset[titan ? 'titan' : 'warden'] = mode;
  b.style.setProperty('--tone', form.color);
  const c = document.createElement('canvas');
  c.width = titan ? 190 : 96;
  c.height = 195;
  c.setAttribute('aria-hidden', 'true');
  drawExtinctionEnemy(c.getContext('2d'), { warden: mode, titan: titan ? mode : null, kind: CHAMPION, color: form.color },
    { x: c.width / 2, y: 6, w: 76.8, h: 182.4, scale: 2.4 }, 0);
  const title = document.createElement('strong');
  title.textContent = form.fr;
  const detail = document.createElement('span');
  detail.textContent = form.hint.fr;
  const place = document.createElement('b');
  place.textContent = titan ? 'Titan · ' + form.world : getExtinctionArena(mode).name.fr;
  detail.prepend(place);
  b.append(c, title, detail);
  b.onclick = () => {
    el('arena').value = terrains.findIndex(a => a.id === mode && !a.layout);
    el('exercise').value = titan ? 'titan' : 'duel';
    reset();
    scene.scrollIntoView({ block: 'center' });
    scene.focus({ preventScroll: true });
  };
  el('roster').append(b);
}

// All shortcuts pick real local plans. No separate set of practice maps.
const examples = {
  signal: 'Nexus de Convergence', outage: 'Iron Tempest', stealth: 'Neon Requiem',
  surge: 'The Drowned Testament', freight: 'Meridian Clockwork', defense: 'Valedor: The Shattered Crown'
};
for (const [mode, profile] of Object.entries(DISTRICT_STRIKES)) {
  const sites = atlas.sites.filter(site => site.localMode === mode);
  const sample = sites.find(site => site.universe === examples[mode]) || sites[0];
  const b = document.createElement('button');
  b.type = 'button';
  b.dataset.local = mode;
  b.textContent = profile.fr + ' · ' + sites.length;
  b.title = sample.name.fr + ' · ' + profile.cueFr;
  b.onclick = () => {
    el('world').value = atlas.sites.indexOf(sample);
    const base = terrains[Number(el('arena').value)];
    el('arena').value = terrains.findIndex(a => a.id === base.id && !a.layout);
    el('exercise').value = 'duel';
    reset();
    scene.scrollIntoView({ block: 'center' });
    scene.focus({ preventScroll: true });
  };
  el('local').append(b);
}

function targets() {
  if (state.exercise !== 'scout') return;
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
  const base = terrains[Number(el('arena').value)];
  const site = el('world').value === '' ? null : atlas.sites[Number(el('world').value)];
  const arena = site ? unpackExtinctionMap(base, site, atlas) : base;
  el('panelLabel').textContent=site?.universe||'';
  el('returnGuide').href=routeLink('index',{world:site?.universe},'#escale');
  el('returnBestiary').href=routeLink('bestiaire',{world:site?.universe});
  if(el('workshop').open)printEnamel(arena,el('enamel'));
  state = { phase: 'running', lang: 'fr', hp: 100, maxHp: 100, armor: 0, t: 0, arena, runMode: arena.id,
    gateReadyAt: 0, skillCooldown: 0, scan: 0,
    px: 0, py: 0, vx: 0, vy: 0, angle: 0, jumpHeight: 0, jumpVelocity: 0, muzzle: 0,
    clearedPads: [], loot: [{ type: 'beacon', wx: .96, wy: 5.3, label: 'Balise', color: '#77ffce', wave: 1 }],
    glitchZones: [] };
  notice = '';
  until = 0;
  state.exercise = el('exercise').value;
  const titan = state.exercise === 'titan';
  const form = (titan ? EXTINCTION_TITANS : EXTINCTION_WARDENS)[arena.id];
  const combat = state.exercise !== 'scout';
  el('pause').textContent = 'Pause · P';
  el('arm').hidden = el('combat').hidden = !combat;
  el('targets').parentElement.hidden = combat;
  el('pulse').textContent = combat ? 'Tirer · F' : 'Éclair · F';
  if (!combat) targets();
  else {
    const weapon = extinctionFieldArm(el('arm').value);
    const actors = state.exercise === 'cores' ? [] : titan || state.exercise === 'duel'
      ? [[CHAMPION, form.color, titan ? 380 : 300, 0, titan ? 5.8 : 7.8, 1.55, .012]] : [
      ['Sniper', '#ffcc61', 32, -2.35, 7.8, .86, .004],
      ['Traqueur', '#ff805b', 38, 1.12, 4.65, 1, .022],
      ['Essaim', '#4effae', 26, -1.32, 4.5, .72, .03],
      ['Briseur', '#c590ff', 58, 0, 9.5, 1.18, .018]
    ];
    Object.assign(state, { hp: 100, maxHp: 100, wave: 1, heroId: 'practice', runId: 'practice',
      protocols: createExtinctionProtocolState({ heroId: 'practice', actions: {} }, 'practice'),
      assault: createExtinctionAssault(), weapon: { ...weapon, ammo: weapon.maxAmmo },
      ammo: weapon.maxAmmo, reserveAmmo: weapon.maxAmmo * 2, loot: [], kills: 0,
      enemies: actors.map(([kind, color, hp, wx, wy, size, speed], i) => placeExtinctionEntity({
        id: 'target-' + i, kind, color, hp, maxHp: hp, wx, wy, size, speed,
        ...(kind === CHAMPION ? { warden: arena.id, titan: titan ? arena.id : null } : {})
      }, arena)) });
    startExtinctionBreach(state);
    if (titan) startTitanSiege(state);
  }
  dirty = true;
  el('name').textContent = arena.name.fr;
  el('siege').hidden = !titan;
  el('route').textContent = titan || state.exercise === 'duel' ? form.fr + ' · ' + form.hint.fr : arena.route.fr;
  for (const b of el('roster').children) {
    b.setAttribute('aria-pressed', String(titan ? b.dataset.titan === arena.id : state.exercise === 'duel' && b.dataset.warden === arena.id));
  }
  for (const b of el('local').children) b.setAttribute('aria-pressed', String(b.dataset.local === arena.localMode));
  el('breach').hidden = !state.breach;
  el('localTip').hidden = !site;
  el('localTip').textContent = extinctionBreachBrief(arena, 'fr');
  el('links').hidden = !site;
  el('effects').textContent = extinctionWardBrief(arena, 'fr').map(c =>
    c.number + ' · ' + c.label + (combat ? ' · ' + c.effect : '')).join(' / ');
  el('relay').textContent = '';
  if(el('field-kit').open)library.update();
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
    plan.fillStyle = b.prism ? '#73fffa' : b.anchor ? '#ff9446' : !b.kind ? '#75edfa' : b.shutter ? '#ff7853' : b.kind === 'barrier' ? '#ffd07d' : '#9daec0';
    plan.fillRect(x(b.x), y(b.y + b.h), b.w * 10.8, b.h * 10.75);
  }
  for (const n of state.breach?.nodes || []) {
    if (n.hp > 0 || n.taken) continue;
    plan.fillStyle = '#ffc281';
    plan.beginPath();
    plan.arc(x(n.wx), y(n.wy), 4, 0, Math.PI * 2);
    plan.fill();
  }
  for (const [i, c] of (arena.circles || []).entries()) {
    plan.beginPath();
    plan.arc(x(c.wx), y(c.wy), 11, 0, Math.PI * 2);
    plan.fillStyle = '#0a363b';
    plan.fill();
    plan.strokeStyle = plan.fillStyle = arena.accent;
    plan.stroke();
    plan.textAlign = 'center';
    plan.font = 'bold 14px monospace';
    plan.fillText(String(i + 1), x(c.wx), y(c.wy) + 5);
  }
  for (const p of [...arena.gates, ...(arena.controls || []).filter(c => !c.open), ...state.enemies.filter(e => e.hp > 0), ...state.loot]) {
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
  const skyline=districtHorizon(state.arena.universe)||document.documentElement.dataset.gameEffects==='15';
  drawExtinctionWorld(ctx, state, skyline?null:backdrop, null, null, 'fr', null, webgl ? renderer : null);
  if (state.assault) {
    drawExtinctionProtocols(ctx, state, scene.width, scene.height, projectExtinctionPoint);
    drawExtinctionSchematicView(ctx, state, scene.width, scene.height, state.weapon.color);
    drawAssaultHud(ctx, state, scene.width, scene.height, 'fr', null, scene.width / scene.clientWidth);
    const label = state.phase === 'ended' ? state.hp > 0 ? 'Victoire' : 'Défaite' :
      'PV ' + Math.ceil(state.hp) + ' · MUN ' + state.ammo + '+' + state.reserveAmmo;
    if (state.siege) {
      el('siege').textContent = titanObjective(state, 'fr') + ' · ARM ' + state.armor;
      el('siege').dataset.phase = state.siege.phase;
      el('siege').dataset.shattered = state.siege.shattered;
    }
    if (state.breach) {
      el('breach').textContent = extinctionBreachObjective(state, 'fr') + ' · ARM ' + state.armor;
      el('breach').dataset.cores = state.breach.recovered;
      el('breach').dataset.blocks = state.arena.obstacles.filter(b => b.anchor).length;
    }
    el('stock').textContent = label + ' · K.O. ' + state.kills + ' · Esquives ' + state.assault.dodges;
    el('reload').disabled = !!state.reloadPulse || !state.reserveAmmo || state.ammo === state.weapon.maxAmmo;
  }
  const fallback = webgl && renderer.status !== 'ready';
  const status = el('status');
  status.toggleAttribute('data-fallback', fallback);
  status.textContent = fallback ? 'WebGL indisponible · Classique actif' : webgl ? 'WebGL 3D · Éclairage actif' : 'Classique · Canvas';
  radar();
  if (state.arena.link) {
    const rule = state.arena.district?.rule.fr;
    el('relay').textContent = [!state.arena.link.open && rule, getExtinctionLinkHint(state, 'fr')].filter(Boolean).join(' · ');
  }
  const gate = getExtinctionPassage(state), button = getExtinctionSwitch(state);
  el('hint').textContent = state.phase === 'ended' ? '0 · Recommencer' : state.paused ? 'En pause' :
    until > state.t ? notice : button ? 'E · Ouvrir la porte ' + button.number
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
  if (id === 'reset' || (id === 'reload' && !state.assault)) return reset();
  if (state.phase !== 'running') return;
  if (id === 'pause') {
    stop();
    state.paused = !state.paused;
    el('pause').textContent = state.paused ? 'Reprendre · P' : 'Pause · P';
    dirty = true;
  }
  if (state.paused) return;
  if (id === 'use') interact();
  if (id === 'jump') jumpExtinctionAssault(state);
  if (id === 'pulse') {
    if (state.assault) fireExtinctionPickupWeapon(state);
    else state.muzzle = 17;
  }
  if (id === 'reload' && !state.reloadPulse) {
    const count = Math.min(state.weapon.maxAmmo - state.ammo, state.reserveAmmo);
    if (count > 0) {
      state.ammo += count;
      state.weapon.ammo = state.ammo;
      state.reserveAmmo -= count;
      state.reloadPulse = 36;
    }
  }
  dirty = true;
}

function step() {
  if (state.phase !== 'running' || state.paused) return;
  state.t++;
  if(document.documentElement.dataset.gameEffects==='15' && !state.paused &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches)dirty=true;
  if (state.scan > 0) state.scan--;
  const terrain = tickExtinctionTerrain(state);
  if (state.delivery || state.arena.link?.open) dirty = true;
  if (state.assault) {
    if (state.reloadPulse) state.reloadPulse--;
    tickExtinctionProtocols(state);
    deployExtinctionShield(state, state.enemies.find(e => e.kind === CHAMPION));
    state.enemies = state.enemies.map((enemy, index) => {
      if (enemy.hp <= 0 || state.assault.pending?.source === enemy.id) return enemy;
      const near = Math.hypot(enemy.wx - state.px, enemy.wy - state.py);
      return near < 2.45 ? enemy : approachExtinctionTarget(state, enemy, index,
        enemy.speed * (state.scan > 0 ? .55 : 1), 0);
    });
  }
  move(terrain);
  if (state.assault) {
    tickExtinctionAssault(state);
    const cleared = state.exercise === 'cores' ? state.breach.recovered === 2 : !state.enemies.some(e => e.hp > 0);
    if (state.hp <= 0 || cleared) state.phase = 'ended';
    dirty = true;
  }
}

function move(terrain) {
  if (state.muzzle > 0) { state.muzzle--; dirty = true; }
  if (state.t === until || state.t === state.gateReadyAt) dirty = true;
  if (!active.size && !state.jumpVelocity && !state.vx && !state.vy) return;
  const held = new Set(active.values());
  const forward = held.has('up') - held.has('down'), side = held.has('east') - held.has('west');
  state.angle += (held.has('right') - held.has('left')) * .044;
  const dx = Math.sin(state.angle), dy = Math.cos(state.angle);
  const speed = (forward && side ? .103 : .146) * terrain.speed * (state.sprintUntil >= state.t ? 1.35 : 1);
  state.vx = (forward * dx + side * dy) * speed;
  state.vy = (forward * dy - side * dx) * speed;
  if (state.launchPad && state.jumpVelocity && forward > 0) state.vy = Math.max(.32, state.vy);
  advanceExtinctionPlayer(state);
  dirty = true;
}

const keys = { w: 'up', z: 'up', ArrowUp: 'up', s: 'down', ArrowDown: 'down', ArrowLeft: 'left',
  ArrowRight: 'right', a: 'west', q: 'west', d: 'east', j: 'jump', e: 'use', f: 'pulse', r: 'reload', p: 'pause', '0': 'reset' };
window.addEventListener('keydown', e => {
  if (e.altKey || e.ctrlKey || e.metaKey || e.target.matches('select, input')) return;
  const id = keys[e.key.length === 1 ? e.key.toLowerCase() : e.key];
  if (!id) return;
  e.preventDefault();
  if (e.repeat) return;
  if (['jump','use','pulse','reset','reload','pause'].includes(id)) action(id);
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
  if (state.paused || state.phase === 'ended') return;
  scene.setPointerCapture(e.pointerId);
  drag = { id: e.pointerId, x: e.clientX, start: e.clientX, moved: false };
};
scene.onpointermove = e => {
  if (drag?.id !== e.pointerId) return;
  if (Math.abs(e.clientX - drag.start) > 4) drag.moved = true;
  state.angle += (e.clientX - drag.x) * 2 / scene.clientWidth;
  drag.x = e.clientX;
  dirty = true;
};
scene.onpointerup = e => {
  if (drag?.id === e.pointerId && !drag.moved && state.assault) action('pulse');
};
scene.onlostpointercapture = e => { if (drag?.id === e.pointerId) drag = null; };
for (const id of ['jump','use','pulse','reset','reload','pause']) el(id).onclick = () => action(id);
el('targets').onchange = targets;
el('exercise').onchange = el('arm').onchange = el('arena').onchange = el('world').onchange = e => {
  const base = terrains[Number(el('arena').value)];
  if (el('exercise').value === 'cores' && el('world').value === '') {
    if (e.target === el('exercise')) el('world').value = atlas.sites.findIndex(s => s.universe === examples.signal);
    else el('exercise').value = 'scout';
  }
  if (base.layout && el('world').value !== '') {
    if (e.target === el('world') || el('exercise').value === 'cores' && e.target === el('exercise')) el('arena').value = terrains.findIndex(a => a.id === base.id && !a.layout);
    else {
      el('world').value = '';
      if (el('exercise').value === 'cores') el('exercise').value = 'scout';
    }
  }
  reset();
  scene.focus({ preventScroll: true });
};
el('classic').onclick = () => select(false);
el('webgl').onclick = () => select(true);
function resize() {
  const portrait = matchMedia('(max-width:560px)').matches;
  scene.width = portrait ? 540 : 900;
  scene.height = portrait ? 348 : 450;
  dirty = true;
}
window.addEventListener('resize', resize);
function frame(timestamp) {
  const steps = clock.advance(timestamp, { paused: document.hidden });
  for (let i = 0; i < steps; i++) step();
  if (dirty) render();
  requestAnimationFrame(frame);
}
function lighting(){
  const flags=document.documentElement.dataset;
  const sky=el('sky').value;
  Object.assign(flags,{gameEffects:sky?'15':'0',gameSky:sky||'cycle',gameQuality:el('quality').value,
    gameEdges:el('edges').checked?'1':'0',gameWeather:el('weather').checked?'1':'0',
    gameFpsQuarters:el('quarters').checked?'1':'0'});
  for(const key of ['edges','weather'])el(key).disabled=!sky;
  if(el('field-kit').open)library.update();
  dirty=true;
}
for(const key of ['sky','edges','quality','weather','quarters'])el(key).onchange=lighting;
el('workshop').ontoggle=()=>{
  if(el('workshop').open)printEnamel(state.arena,el('enamel'));
};
const query=new URLSearchParams(location.search);
const library=arenaReader({el,initial:Number(query.get('lot')),
  snapshot(pause){
    if(pause){
      if(state.phase==='running'&&!state.paused)action('pause');
      render();
    }
    return {state,canvas:scene};
  }
});
const first=atlas.sites.findIndex(s=>s.universe===query.get('world'));
if(first>=0)el('world').value=String(first);
const mission=terrains.findIndex(a=>a.id===query.get('mission')&&!a.layout);
if(mission>=0)el('arena').value=String(mission);
if(query.has('sky'))el('sky').value=query.get('sky');
if(query.has('maps'))el('workshop').open=true;
el('quarters').checked=query.get('quarters')!=='0';
if(query.get('engine')==='cpu')select(false);
lighting();
reset();
resize();
function school(number=1){
  stop();
  if(state.phase==='running'&&!state.paused)action('pause');
  openApproaches({bible:true,home:state.arena.universe||examples.signal,base:state.arena.id,
    field:(base,world)=>unpackExtinctionMap(base,atlas.sites.find(s=>s.universe===world),atlas),
    number,lang:query.get('lang'),engine:webgl,quit(){
      stop();dirty=true;el('approaches').focus({preventScroll:true});
    }});
}
el('approaches').onclick=()=>school();
if(/^[1-4]$/.test(query.get('walk')))school(Number(query.get('walk')));
else if(query.has('lot'))library.open();
requestAnimationFrame(frame);
