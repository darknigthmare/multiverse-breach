import { arenaQuarter } from './extinctionWard/geometry.js';
import { drawQuarter, prepareClassicSky, tintClassic } from './extinctionWard/software.js';
import { paintClassicWeather } from './extinctionWard/weather.js';
import { extinctionFace } from './extinctionGeometry.js';
import { prepareFieldSky, drawFieldSky } from './extinctionSky.js';
import { EXTINCTION_TITANS } from './extinctionTitans.js';
import { EXTINCTION_ARENA, EXTINCTION_PASSAGE_RADIUS, EXTINCTION_PASSAGE_TICKS, EXTINCTION_SWITCH_RADIUS, hasExtinctionSight, projectExtinctionPoint } from './extinctionArena.js';
import { extinctionFocalLength, extinctionScreenY, intersectExtinctionBox } from './extinctionPerspective.js';
import { createExtinctionMaterials } from './extinctionMaterials.js';
import { drawExtinctionHazardGround } from './extinctionHazards.js';
import { drawExtinctionGroundTrail } from './extinctionGuidance.js';
import { getExtinctionEnemyFrame, drawExtinctionEnemy, drawExtinctionPickup } from './extinctionEnemies.js';
import { EXTINCTION_WARDENS } from './extinctionWardens.js';
import { drawExtinctionBreach } from './extinctionBreachView.js';
import { drawAssaultGround } from './extinctionAssaultHud.js';
import { extinctionEnemyLabel } from './scenePresentation.js';

const TAU = Math.PI * 2;
const worlds = new WeakMap();

// The low parapet and distant lamps are outside the playable bounds.
// All cover inside them comes from the simulation, including its exact height.
export function extinctionRamparts({ minX, maxX, minY, maxY }, street=false) {
  const boxes = [];
  for (const x of [minX - 0.45, maxX + 0.1]) {
    boxes.push({ x, y: minY - 1, w: 0.35, h: maxY - minY + 2, height: 1.05, kind: 'wall' });
    if (!street) for (let y = minY; y < maxY; y += 4.8) {
      boxes.push({ x: x < 0 ? x - 0.85 : x + 0.35, y, w: 0.85, h: 1.05, height: 4.8, kind: 'pylon' });
    }
  }
  for (const y of [minY - 0.6, maxY + 0.1]) {
    boxes.push({ x: minX, y, w: maxX - minX, h: 0.5, height: 1.05, kind: 'wall' });
    if (!street) for (const x of [-6, -2.6, 2.6, 6]) {
      boxes.push({ x: x - 0.6, y: y < 0 ? y - 1.2 : y + 0.5, w: 1.2, h: 1.2, height: Math.abs(x) > 4 ? 5 : 7, kind: 'pylon' });
    }
  }
  return boxes;
}

function buffer(width, height) {
  const surface = document.createElement('canvas');
  surface.width = width;
  surface.height = height;
  const ctx = surface.getContext('2d');
  const image = ctx.createImageData(width, height);
  return { surface, ctx, image, pixels: new Uint32Array(image.data.buffer) };
}

function getWorld(canvas, arena) {
  let world = worlds.get(canvas);
  if (world?.arena !== arena) {
    world = { arena, materials: createExtinctionMaterials(arena), boxes: [...arena.obstacles, ...extinctionRamparts(arena)] };
    worlds.set(canvas, world);
  }
  const { width, height } = canvas;
  if (world.width !== width || world.height !== height) {
    world.width = width; world.height = height;
    world.ground = world.walls = world.depth = world.nearest = world.pose = null;
  }
  return world;
}

function prepareClassic(world, state) {
  const {width,height}=world;
  if (!world.ground) {
    world.ground = buffer(width, height);
    world.walls = buffer(width, height);
    world.depth = new Float32Array(width * height);
    world.nearest = new Float32Array(width);
  }
  const { px, py, angle, jumpHeight = 0 } = state;
  const pose = world.pose, hour = world.air?.hour;
  if (!pose || hour !== pose.hour || px !== pose.px || py !== pose.py || angle !== pose.angle || jumpHeight !== pose.jumpHeight) {
    const sin = Math.sin(angle), cos = Math.cos(angle), focal = extinctionFocalLength(width);
    const eye = world.arena.eyeHeight + jumpHeight;
    projectFloor(world, state, sin, cos, focal, eye);
    projectSolids(world, state, sin, cos, focal, eye);
    tintClassic(world.ground,world.air);
    tintClassic(world.walls,world.air);
    world.pose = { px, py, angle, jumpHeight, hour };
  }
}

// Inverse perspective on the horizontal plane. One division per scanline,
// then advance a constant world-space increment for each pixel.
function projectFloor(world, state, sin, cos, focal, eye) {
  const { width, height, ground, arena, materials: { floor } } = world;
  ground.pixels.fill(0);
  for (let y = Math.floor(height / 2); y < height; y++) {
    const z = eye * focal / (y + 0.5 - height / 2);
    if (!Number.isFinite(z)) continue;
    const step = z * floor.density / focal;
    const du = cos * step, dv = -sin * step;
    let u = (state.px - arena.minX + sin * z) * floor.density - du * (width - 1) / 2;
    let v = (state.py - arena.minY + cos * z) * floor.density - dv * (width - 1) / 2;
    for (let x = 0, i = y * width; x < width; x++, i++, u += du, v += dv) {
      if (u >= 0 && v >= 0 && u < floor.width && v < floor.height) {
        ground.pixels[i] = floor.pixels[(v | 0) * floor.width + (u | 0)];
      }
    }
  }
  ground.ctx.putImageData(ground.image, 0, 0);
}

function projectSolids(world, state, sin, cos, focal, eye) {
  const { width, height, walls, depth, nearest, materials, boxes } = world;
  const hit = {};
  const horizon = height / 2;
  walls.pixels.fill(0);
  depth.fill(Infinity);
  nearest.fill(Infinity);
  for (let x = 0; x < width; x++) {
    const slope = (x + 0.5 - width / 2) / focal;
    const dx = sin + cos * slope, dy = cos - sin * slope;
    for (const box of boxes) {
      if (!intersectExtinctionBox(box, state.px, state.py, dx, dy, hit)) continue;
      const z = Math.max(hit.entry, 0.01);
      nearest[x] = Math.min(nearest[x], z);
      const top = horizon + (eye - box.height) * focal / z;
      const bottom = horizon + eye * focal / z;
      const face = box.shutter ? materials.shutters[box.shutter] : materials[extinctionFace(box)][Number(hit.side)];
      const repeats = box.shutter ? 1 : Math.max(1, Math.round((hit.side ? box.h : box.w) / 1.4));
      const tx = Math.floor(Math.max(0, hit.u) * repeats * face.width) % face.width;
      for (let y = Math.max(0, Math.round(top)); y < height && y + 0.5 < bottom; y++) {
        const i = y * width + x;
        if (z >= depth[i]) continue;
        const ty = Math.floor((y + 0.5 - top) * face.height / (bottom - top));
        depth[i] = z;
        walls.pixels[i] = face.pixels[ty * face.width + tx];
      }
      // A low barrier can be seen from above, even while standing on it.
      if (eye <= box.height) continue;
      const back = horizon + (eye - box.height) * focal / hit.exit;
      for (let y = Math.max(0, Math.round(back)); y < height && y + 0.5 < top; y++) {
        const i = y * width + x;
        const capZ = (eye - box.height) * focal / (y + 0.5 - horizon);
        if (capZ >= depth[i]) continue;
        depth[i] = capZ;
        const u = (state.px + dx * capZ - box.x) / box.w;
        const v = (state.py + dy * capZ - box.y) / box.h;
        const edge = Math.min(u, v, 1 - u, 1 - v);
        const cap = materials[box.prism ? 'prism' : box.anchor ? 'anchor' : box.kind][0];
        const col = Math.floor(Math.abs(u * box.w + v * box.h) * 110) % cap.width;
        const row = edge < 0.08 ? 3 : edge < 0.15 ? 7 : 20;
        walls.pixels[i] = cap.pixels[row * cap.width + col];
      }
    }
  }
  walls.ctx.putImageData(walls.image, 0, 0);
}

function drawSky(ctx, state, backdrop, width, height) {
  const sky = ctx.createLinearGradient(0, 0, 0, height * 0.62);
  sky.addColorStop(0, '#15112e');
  sky.addColorStop(0.7, '#495376');
  sky.addColorStop(1, '#96c5d6');
  ctx.fillStyle = sky;
  ctx.fillRect(-12, -12, width + 24, height + 24);
  if (!backdrop?.complete || !backdrop.naturalWidth || !backdrop.naturalHeight) return;
  // Alternating mirrors join at the same source edge, also across 0/360°.
  const span = Math.max(width * 1.13, (height + 24) * backdrop.naturalWidth / backdrop.naturalHeight);
  const h = span * backdrop.naturalHeight / backdrop.naturalWidth;
  const center = width / 2 - (state.angle % TAU) * span / Math.PI;
  ctx.save();
  ctx.globalAlpha = 0.8;
  for (let i = -3; i <= 3; i++) {
    const left = center + (i - 0.5) * span;
    if (left > width + 12 || left + span < -12) continue;
    ctx.save();
    ctx.translate(left + (i % 2 ? span : 0), height / 2 - h * 0.52);
    if (i % 2) ctx.scale(-1, 1);
    ctx.drawImage(backdrop, 0, 0, span + 1, h);
    ctx.restore();
  }
  ctx.restore();
  const veil = ctx.createLinearGradient(0, 0, 0, height * 0.62);
  veil.addColorStop(0, '#0c123240');
  veil.addColorStop(0.48, '#101c3c0c');
  veil.addColorStop(1, '#19344ccc');
  ctx.fillStyle = veil;
  ctx.fillRect(-12, -12, width + 24, height + 24);
}

function drawPads(ctx, state, world) {
  const { width, height, arena } = world;
  for (const pad of arena.boostPads) {
    const project = (u, v) => projectExtinctionPoint({ wx: pad.x + u * pad.w, wy: pad.y + v * pad.h }, state);
    const path = points => {
      ctx.beginPath();
      for (const [u, v] of points) {
        const p = project(u, v);
        if (p.camZ <= 0.01) return false;
        ctx.lineTo(width / 2 + p.aim * extinctionFocalLength(width),
          extinctionScreenY(p.camZ, 0, width, height, state.jumpHeight));
      }
      ctx.closePath();
      return true;
    };
    if (!path([[0, 0], [0, 1], [1, 1], [1, 0]])) continue;
    const color = state.clearedPads?.includes(pad.id) ? '#55ff97' : '#44ebff';
    ctx.fillStyle = '#112439'; ctx.fill();
    ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = color;
    for (const v of [0.05, 0.36, 0.67]) {
      path([[0.12, v], [0.5, v + 0.18], [0.88, v], [0.88, v + 0.11], [0.5, v + 0.29], [0.12, v + 0.11]]);
      ctx.fill();
    }
  }
}

// Clip billboard columns against the actual solid depth, including the top
// of a low barrier. A sprite standing in front of cover remains intact.
function clipSprite(ctx, world, x, halfWidth, z) {
  const { width, height, depth, nearest } = world;
  const start = Math.max(0, Math.floor(x - halfWidth));
  const end = Math.min(width, Math.ceil(x + halfWidth));
  let run = start, bottom = height;
  for (let col = start; col < end; col++) {
    let y;
    if (world.clipTop) y = world.clipTop(col,z);
    else {
      y = nearest[col] < z ? 0 : height;
      while (y < height && depth[y * width + col] >= z) y++;
    }
    if (y === bottom) continue;
    if (run === start && bottom === height) ctx.beginPath();
    if (bottom && col > run) ctx.rect(run, 0, col - run, bottom);
    run = col;
    bottom = y;
  }
  if (run === start && bottom === height) return;
  if (bottom) ctx.rect(run, 0, end - run, bottom);
  ctx.clip();
}

// The last metres of the trail fall below the near edge of a wide camera.
// Lift the next corner above the ground but keep its foot in world space.
function drawWaypoint(ctx, state, route, world) {
  if (!route || route.reached) return;
  const { width, height } = world;
  const point = route.points[0];
  const p = projectExtinctionPoint(point, state);
  if (p.camZ <= .5 || Math.abs(p.aim) > .67 || !hasExtinctionSight(state, point)) return;
  const x = width / 2 + p.aim * extinctionFocalLength(width);
  const y = extinctionScreenY(p.camZ, 1.07, width, height, state.jumpHeight);
  const foot = extinctionScreenY(p.camZ, .02, width, height, state.jumpHeight);
  const size = Math.max(8, Math.min(20, 85 / p.camZ));
  if (y > height || (Math.abs(x - width / 2) < size + 22 && Math.abs(y - height / 2) < size + 22)) return;
  ctx.save();
  clipSprite(ctx, world, x, size + 2, p.camZ);
  ctx.strokeStyle = route.color;
  ctx.lineWidth = 1.6;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y + size);
  ctx.lineTo(x, foot);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x, y + size);
  ctx.lineTo(x - size, y);
  ctx.lineTo(x - size * .72, y - size * .72);
  ctx.lineTo(x + size * .72, y - size * .72);
  ctx.lineTo(x + size, y);
  ctx.closePath();
  ctx.fillStyle = '#071523ef';
  ctx.fill();
  ctx.stroke();
  ctx.lineWidth = Math.max(2, size * .2);
  ctx.beginPath();
  ctx.moveTo(x - size * .45, y - size * .18);
  ctx.lineTo(x, y + size * .26);
  ctx.lineTo(x + size * .45, y - size * .18);
  ctx.stroke();
  ctx.restore();
}

function drawPassage(ctx, state, world, gate, p, x) {
  if (p.dist <= EXTINCTION_PASSAGE_RADIUS) return;
  const { width, height } = world;
  const unit = extinctionFocalLength(width) / p.camZ;
  const center = extinctionScreenY(p.camZ, 1.25, width, height, state.jumpHeight);
  const remaining = Math.max(0, (state.gateReadyAt || 0) - state.t);
  ctx.save();
  clipSprite(ctx, world, x, unit * 0.9 + 2, p.camZ);
  ctx.translate(x, center);
  ctx.scale(unit * 0.78, unit * 1.14);
  ctx.fillStyle = remaining ? '#49396326' : '#8f40f138';
  ctx.strokeStyle = remaining ? '#997faa' : '#db93ff';
  ctx.lineWidth = 0.07;
  ctx.beginPath(); ctx.arc(0, 0, 1, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.lineWidth = 0.05; ctx.strokeStyle = '#ffedff';
  if (remaining) {
    ctx.beginPath(); ctx.arc(0, 0, 0.87, -TAU / 4, TAU * (0.75 - remaining / EXTINCTION_PASSAGE_TICKS)); ctx.stroke();
  } else {
    for (let i = 0; i < 3; i++) {
      const start = state.t * 0.027 + TAU * i / 3;
      ctx.beginPath(); ctx.arc(0, 0, 0.86, start, start + 1.34); ctx.stroke();
    }
  }
  ctx.scale(1, 0.78 / 1.14);
  ctx.fillStyle = '#1f0c38ee'; ctx.beginPath(); ctx.arc(0, 0, 0.37, 0, TAU); ctx.fill();
  ctx.fillStyle = '#faeaff'; ctx.font = 'bold 0.48px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(gate.id, 0, 0);
  ctx.restore();
}

function drawSwitch(ctx, state, world, control, p, x) {
  if (p.dist <= EXTINCTION_SWITCH_RADIUS) return;
  const unit = extinctionFocalLength(world.width) / p.camZ;
  const ground = extinctionScreenY(p.camZ, 0, world.width, world.height, state.jumpHeight);
  ctx.save();
  clipSprite(ctx, world, x, unit * .36 + 2, p.camZ);
  ctx.translate(x, ground);
  ctx.scale(unit, unit);
  ctx.fillStyle = ctx.strokeStyle = control.color;
  ctx.fillRect(-.018, -.65, .036, .65);
  ctx.fillStyle = '#081321';
  ctx.lineWidth = .035;
  ctx.fillRect(-.24, -1.13, .48, .48);
  ctx.strokeRect(-.24, -1.13, .48, .48);
  ctx.fillStyle = control.color;
  ctx.font = 'bold .36px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(control.number), 0, -.89);
  ctx.restore();
}

function drawEntities(ctx, state, world, lang, alert) {
  const { width, height } = world;
  const sprites = [];
  const still=globalThis.document?.documentElement?.dataset?.gameMotion==='reduced'||
    !!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const animation={assault:state.assault,still,night:world.air?.night};
  for (const enemy of state.enemies) if (enemy.hp > 0) sprites.push({ enemy, p: projectExtinctionPoint(enemy, state) });
  for (const item of state.loot) if (!item.used) sprites.push({ item, p: projectExtinctionPoint(item, state) });
  for (const gate of state.arena?.gates || []) sprites.push({ gate, p: projectExtinctionPoint(gate, state) });
  for (const control of state.arena?.controls || []) if (!control.open) sprites.push({ control, p: projectExtinctionPoint(control, state) });
  let nameplate;
  for (const { enemy, item, gate, control, p } of sprites.sort((a, b) => b.p.camZ - a.p.camZ)) {
    if (p.camZ <= 0.24 || Math.abs(p.aim) > 1.45 || !hasExtinctionSight(state, enemy || item || gate || control)) continue;
    const x = width / 2 + p.aim * extinctionFocalLength(width);
    if (control) {
      drawSwitch(ctx, state, world, control, p, x);
      continue;
    }
    if (gate) {
      drawPassage(ctx, state, world, gate, p, x);
      continue;
    }
    const ground = extinctionScreenY(p.camZ, 0, width, height, state.jumpHeight);
    const frame = enemy && getExtinctionEnemyFrame(p, enemy, width, height, state.jumpHeight);
    if (enemy && !frame) continue;
    ctx.save();
    clipSprite(ctx, world, x, frame ? frame.w * 0.9 + 4 : 80, p.camZ);
    if (item) {
      drawExtinctionPickup(ctx, item, p, width, height, state.jumpHeight, still?0:state.t);
      ctx.restore();
      continue;
    }
    const { y, w, h } = frame;
    ctx.fillStyle = '#04081595';
    ctx.beginPath(); ctx.ellipse(x, ground, w * 0.64, w * 0.15, 0, 0, TAU); ctx.fill();
    if (enemy.kind === 'Champion de Trame' && enemy.shieldActive) {
      ctx.strokeStyle = '#5fddff'; ctx.lineWidth = 2;
      ctx.fillStyle = 'rgba(52, 152, 219, 0.16)';
      ctx.beginPath(); ctx.ellipse(x, y + h * 0.5, w * 0.75, h * 0.6, 0, 0, TAU);
      ctx.fill(); ctx.stroke();
    }
    drawExtinctionEnemy(ctx, enemy, frame, state.t,animation);
    const bar = Math.max(12, Math.min(58, w));
    ctx.fillStyle = '#0a0a16'; ctx.fillRect(x - bar / 2 - 1, y - 8, bar + 2, 5);
    ctx.fillStyle = enemy.kind === 'Champion de Trame' ? '#ffea00' : '#ef5950';
    ctx.fillRect(x - bar / 2, y - 7, bar * Math.max(0, enemy.hp / enemy.maxHp), 3);
    if (!alert && Math.abs(x - width / 2) <= w / 2 + 5) {
      nameplate = { text: (EXTINCTION_TITANS[enemy.titan]?.[lang] || EXTINCTION_WARDENS[enemy.warden]?.[lang] || extinctionEnemyLabel(enemy.kind, lang)).toUpperCase(), y: y - 12 };
    }
    ctx.restore();
  }
  if (nameplate && nameplate.y > 20) {
    ctx.font = 'bold 11px monospace'; ctx.textAlign = 'center';
    const w = Math.min(ctx.measureText(nameplate.text).width + 10, width * 0.85);
    ctx.fillStyle = '#090f20de'; ctx.fillRect((width - w) / 2, nameplate.y - 11, w, 14);
    ctx.fillStyle = '#fff'; ctx.fillText(nameplate.text, width / 2, nameplate.y, w - 6);
  }
}

export function drawExtinctionWorld(ctx, state, backdrop, margin, alert, lang, route, renderer = null, home = null) {
  const world = getWorld(ctx.canvas, state.arena || EXTINCTION_ARENA);
  const { width, height } = world;
  world.clipTop = null;
  world.air=null;
  prepareFieldSky(world,home,ctx.canvas.ownerDocument);
  const quarter=arenaQuarter(ctx.canvas,world.arena,world.field);
  if(Boolean(world.quarter)!==Boolean(quarter)){
    world.boxes=[...world.arena.obstacles,...extinctionRamparts(world.arena,Boolean(quarter))];
    world.pose=null;
  }
  world.quarter=quarter;
  const drawMarks = target => {
    drawPads(target, state, world);
    drawAssaultGround(target, state, width, height);
    drawExtinctionGroundTrail(target, state, route, width, height);
    drawExtinctionHazardGround(target, state, margin, width, height, projectExtinctionPoint);
  };
  const scene = renderer?.render(world,state,drawMarks);
  ctx.save();
  drawSky(ctx, state, backdrop, width, height);
  if (!scene) prepareClassicSky(world,state);
  drawFieldSky(ctx,world,state,Boolean(backdrop?.complete&&backdrop.naturalWidth&&backdrop.naturalHeight));
  if (scene) ctx.drawImage(scene,0,0,width,height);
  else {
    prepareClassic(world,state);
    drawQuarter(ctx,world,state);
    ctx.drawImage(world.ground.surface, 0, 0);
    drawMarks(ctx);
    ctx.drawImage(world.walls.surface, 0, 0);
    const fog = ctx.createLinearGradient(0, height * 0.27, 0, height * 0.77);
    fog.addColorStop(0, '#6388a500');
    fog.addColorStop(0.46, '#8cc3cf3b');
    fog.addColorStop(1, '#6388a500');
    ctx.fillStyle = fog;
    ctx.fillRect(0, 0, width, height);
    paintClassicWeather(ctx,world,state);
  }
  drawWaypoint(ctx, state, route, world);
  drawExtinctionBreach(ctx, state, width, height, lang);
  drawEntities(ctx, state, world, lang, alert);
  ctx.restore();
}
