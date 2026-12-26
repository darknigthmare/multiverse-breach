import { paintDistrictBackdrop } from './districtSkyline.js';
import { districtRpgSite } from './districtRpgSites.js';
import { nexusSite } from './rpgNexusTerrain.js';

// The RPG simulation places feet in screen coordinates. Both the staging
// lanes and the painted back edge use this horizon, even on a short canvas.
export const rpgFloorHorizon = profile => Math.min(.68, Math.max(.42, profile?.rpg?.horizon ?? .52));

const material = (surface, light, base, shade, metal, accent) =>
  ({ surface, light, base, shade, metal, accent });

// These are the keys of the original-world packs. Stage cards and character
// sprites are deliberately absent from the terrain layer.
const surfaces = {
  meridian_clockwork: material('clock', '#827361', '#41404a', '#171c2b', '#d9a654', '#85daf4'),
  yomi_no_kage: material('seals', '#675069', '#383045', '#170f26', '#c35955', '#7bf1df'),
  aevum_fracture: material('compass', '#73667e', '#34364d', '#10172c', '#d89f64', '#72e6ef'),
  neon_requiem: material('alloy', '#495773', '#273452', '#090e20', '#ed70ac', '#6dfaf0'),
  aether_crown: material('deck', '#946f56', '#4f3932', '#191925', '#d3ab66', '#98deff'),
  iron_tempest: material('alloy', '#756550', '#343b40', '#141d25', '#c37649', '#ffcb76'),
  helios_56: material('alloy', '#75686b', '#384153', '#1a1b2c', '#e79648', '#ffe592'),
  kemet_devoured_sun: material('temple', '#a28456', '#615047', '#211c29', '#edb361', '#47dad8'),
  imperium_aeternum: material('temple', '#a27768', '#514249', '#2e1b29', '#d99854', '#ffdaa3'),
  aegea_moirai: material('temple', '#8a8490', '#484b63', '#22293d', '#d9b473', '#c0ceff'),
  nine_realms_last_twilight: material('deck', '#586478', '#333540', '#192237', '#97baca', '#70e4ff'),
  tawantinsuyu_split_sun: material('temple', '#967852', '#494543', '#1e2b36', '#fdc155', '#7dedd1'),
  mandate_nine_heavens: material('temple', '#788379', '#354345', '#101c2a', '#e5a957', '#9dffe1'),
  mythos_primordia: material('seals', '#725a82', '#363755', '#18162d', '#b399d3', '#ffdb84'),
  crownless_sea: material('deck', '#946c4e', '#46312c', '#211824', '#b79564', '#63d6d8'),
  aetherion_seven_laws: material('seals', '#806996', '#373350', '#161932', '#ba9ae0', '#f3cffe'),
  infernum_nine_pits: material('temple', '#7b403c', '#49242a', '#190d1e', '#ca6135', '#ff9d3f'),
  ilyr_concordat: material('alloy', '#627986', '#3c4359', '#1c1630', '#9993dd', '#7bf6ed'),
  drowned_testament: material('seals', '#466363', '#283644', '#0c1a29', '#72af94', '#a6f5bf'),
  valedor_shattered_crown: material('compass', '#827474', '#45414b', '#171727', '#bba269', '#a6bffc')
};

const nexusSurfaces = {
  first_lock: material('alloy', '#47899c', '#244257', '#09172a', '#e8b965', '#54efdd'),
  deep_archive: material('temple', '#937168', '#483744', '#130e21', '#e09159', '#e87cab'),
  route_x: material('deck', '#8b7553', '#4c403b', '#151729', '#dbac66', '#a1eed4'),
  veyr_observatory: material('compass', '#757fa5', '#353b5c', '#130b29', '#af95e7', '#99eaff')
};

export function campaignFloorMaterial(stage) {
  if (nexusSite(stage)) return nexusSurfaces[stage.chapterId];
  const district = districtRpgSite(stage);
  if (district) return district.material;
  if (!stage?.originalContent || stage.mode !== 'RPG' || stage.contentOrigin !== 'oc'
    || stage.dlcSuppressedArena || stage.forceBaseArena || stage.customBattle) return null;
  const world = /^original-world:([a-z0-9_]+)$/.exec(stage.contentPackId)?.[1];
  return Object.hasOwn(surfaces, world) ? surfaces[world] : null;
}

// Ground coordinates: z=-1 is the distant lip, z=0 the centre of the inlay,
// z=1 the nearest visible edge. Project every detail, including the inlay,
// through one vanishing point so grout and metal bands share perspective.
export function floorProjection(width, height, horizon) {
  const depth = height * (1 - horizon);
  const center = horizon * height + depth * .36;
  return (x, z) => {
    const scale = 1 / (1 - .28 * z);
    return [width * (.5 + x * .5 * scale), center + depth * .4608 * z * scale];
  };
}

const TAU = Math.PI * 2;
const ink = '#080e19';

function path(ctx, points, color, weight = 0) {
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(...points[i]);
  if (weight) {
    ctx.strokeStyle = color;
    ctx.lineWidth = weight;
    ctx.stroke();
  } else {
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }
}

function paving(ctx, p, palette) {
  const { base, light, shade, metal, surface } = palette;
  const wood = surface === 'deck', steel = surface === 'alloy';
  const rows = wood ? 15 : steel ? 6 : 9;
  const span = wood ? .62 : steel ? .32 : .22;
  let seed = 7619;
  const random = () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) >>> 8) / 16777216;
  for (let row = 0; row < rows; row++) {
    const back = -1 + 2 * row / rows, front = -1 + 2 * (row + 1) / rows;
    for (let i = -Math.ceil(1.3 / span); i < Math.ceil(1.3 / span); i++) {
      const x = (i + (steel ? 0 : (row % 2) * .5)) * span;
      const a = p(x, back), b = p(x + span, back), c = p(x + span, front), d = p(x, front);
      path(ctx, [a, b, c, d], base);
      path(ctx, [a, b, c, d], random() > .5 ? light + '36' : shade + '53');
      // Recess and the narrow bevel catching light from the skyline.
      path(ctx, [d, a, b], shade, wood ? 1.7 : 2.5);
      path(ctx, [[a[0]+2, a[1]+2], [b[0]-1, b[1]+2]], light + 'c2', 1);
      path(ctx, [b, c, d], ink + 'aa', 1);
      if (steel) {
        for (const u of [.07, .93]) for (const v of [.15, .85]) {
          const [px, py] = p(x + u*span, back + v*(front-back));
          ctx.fillStyle = shade;
          ctx.fillRect(px-2, py-1, 4, 3);
          ctx.fillStyle = metal;
          ctx.fillRect(px-1, py-1, 2, 1);
        }
        path(ctx, [p(x+.06, back+.07), p(x+span-.06, back+.07)], metal + '80', 1.6);
      }
      // Stable, sparse texture flecks. Never use the simulation RNG for art.
      for (let s = 0; s < (wood ? 33 : 19); s++) {
        const [px, py] = p(x + (.04 + .83*random()) * span, back + (.1 + .82*random()) * (front-back));
        ctx.fillStyle = random() > .54 ? shade+'65' : light+'78';
        ctx.fillRect(Math.round(px), Math.round(py), 1 + Math.floor(random() * (wood ? 26 : 8)), 1);
      }
    }
  }
  for (const sign of [-1, 1]) {
    for (const x of [.59, .95]) {
      const edges = [p(sign*x, -1), p(sign*x, 1)];
      path(ctx, edges, shade, 8);
      path(ctx, edges, metal + 'a0', 4);
      path(ctx, edges, shade, 1.5);
    }
  }
}

function inlayPoint(p, a, r) {
  return p(Math.sin(a) * .4 * r, -Math.cos(a) * .75 * r);
}

function inlay(ctx, p, palette) {
  const { surface, metal, shade, base, accent } = palette;
  const point = (a, r) => inlayPoint(p, a, r);
  const band = (r, fill, segments = 96, offset = 0) =>
    path(ctx, Array.from({ length: segments }, (_, i) => point(offset + TAU*i/segments, r)), fill);
  const clock = surface === 'clock', seal = surface === 'seals';
  const faceted = surface === 'alloy' ? 8 : surface === 'temple' ? 12 : 96;
  band(1.055, shade, faceted);
  band(1.035, metal, faceted);
  band(1.018, shade, faceted);
  band(.978, metal + 'a0', faceted);
  band(.967, base, faceted);
  band(.912, ink + 'bb', faceted);
  band(.71, metal + 'bf', faceted);
  band(.691, shade, faceted);
  band(.657, base, faceted);
  const count = clock ? 60 : 48;
  for (let i = 0; i < count; i++) {
    const a = TAU * i / count;
    const major = i % (count/12) === 0;
    path(ctx, [point(a, .94), point(a, major ? .77 : .866)], major ? metal : metal+'8c', major ? 2.3 : 1);
  }
  if (seal) {
    for (let i = 0; i < 3; i++) {
      const a = TAU * i/3;
      path(ctx, [point(a,.62),point(a+.67,.32),point(a+1.04,.16), point(a-.57,.27)], metal+'ba');
      path(ctx, [point(a,.54),point(a+.5,.31),point(a+.9,.18), point(a-.46,.27)], shade);
    }
  } else {
    const rays = clock ? 12 : 8;
    for (let i = 0; i < rays; i++) {
      const a = TAU*i/rays;
      const length = i % 2 === 0 || clock ? .66 : .46;
      path(ctx, [point(a, length),point(a-.23,.24),point(a,.085),point(a+.23,.24)], metal+'a3');
      path(ctx, [point(a,length),point(a,.085),point(a+.23,.24)], shade);
    }
  }
  if (clock) {
    for (let i = 0; i < 24; i++) {
      const a = i * TAU / 24;
      path(ctx, [point(a-.07,.28), point(a-.07,.35), point(a+.07,.35), point(a+.07,.28)], metal);
    }
  }
  band(.303, metal);
  band(.279, shade);
  band(.231, metal);
  band(.219, ink);
  band(.14, metal, 8);
  band(.119, accent+'a9', 8);
  band(.077, accent, 8);
}

// The railing is behind all playable lanes. Keep its middle open to the
// skyline and put the fixtures outside the combatants' starting positions.
function parapet(ctx, width, y, height, palette) {
  const { light, shade, metal, accent, surface } = palette;
  function block(x, top, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(top), Math.ceil(w), Math.ceil(h));
  }
  block(0, y-6, width, 9, shade);
  block(0, y-5, width, 2, light);
  block(0, y+1, width, 1, metal);
  for (const side of [-1, 1]) {
    const start = side < 0 ? 0 : .682 * width;
    const end = start + .318 * width;
    for (let i = 0; i <= 14; i++) {
      const x = start + i*(end-start)/14;
      block(x-2, y-20, 5, 18, shade);
      block(x-1, y-19, 1, 17, metal+'88');
    }
    block(start, y-23, end-start, 6, shade);
    block(start, y-23, end-start, 1, metal);
    for (const fraction of [.054,.318]) {
      const x = width * (side < 0 ? fraction : 1 - fraction);
      const top = y - Math.min(58, height*(fraction > .1 ? .092 : .122));
      const w = surface === 'alloy' ? 12 : 9;
      block(x-w, top+6, w*2, y-top-6, ink);
      block(x-w+2, top+7, w-2, y-top-9, light);
      block(x-w+4, top+10, w*2-8, y-top-15, shade);
      block(x-w-3, y-10, 2*w+6, 7, ink);
      block(x-w-2, y-10, 2*w+4, 2, metal);
      block(x-w-2, top+3, w*2+4, 6, metal);
      block(x-w, top-10, w*2, 14, shade);
      block(x-w+3, top-9, w*2-6, 11, accent);
      block(x-1, top-9, 2, 11, '#fff5ca');
      block(x-w-1, top-12, w*2+2, 3, metal);
      if (surface === 'seals') path(ctx, [[x-15,top-12],[x,top-21],[x+15,top-12]], shade);
      const glow = ctx.createRadialGradient(x, top, 0, x, top, 36);
      glow.addColorStop(0, accent+'75');
      glow.addColorStop(1, accent+'00');
      block(x-36, top-36, 72, 72, glow);
    }
  }
}

function paintFloor(ctx, width, height, horizon, palette) {
  const p = floorProjection(width, height, horizon);
  const y = Math.floor(height * horizon);
  ctx.save();
  ctx.fillStyle = palette.shade;
  ctx.fillRect(0, y, width, height-y);
  paving(ctx, p, palette);
  // Reflections of each lantern are anchored to the same rail posts.
  for (const sign of [-1, 1]) for (const fraction of [.054, .318]) {
    const edge = sign * (1 - 2 * fraction) * 1.28;
    for (let i = 0; i < 11; i++) {
      const z = -1 + i * .074;
      const spread = .006 + (i % 4) * .004;
      const opacity = (70 - i * 6).toString(16).padStart(2, '0');
      path(ctx, [p(edge-spread, z), p(edge+spread, z)], palette.accent + opacity, 2);
    }
  }
  inlay(ctx, p, palette);
  const falloff = ctx.createLinearGradient(0, y, 0, height);
  falloff.addColorStop(0, palette.light + '64');
  falloff.addColorStop(.4, palette.shade + '15');
  falloff.addColorStop(1, ink + 'b9');
  ctx.fillStyle = falloff;
  ctx.fillRect(0, y, width, height-y);
  parapet(ctx, width, y, height, palette);
  // A lip at the near edge closes the plane above the command bar, including
  // when the canvas is letterboxed. The nearest HP bars end above it.
  const lip = height - 10;
  ctx.fillStyle = ink;
  ctx.fillRect(0, lip, width, 10);
  ctx.fillStyle = palette.metal + '99';
  ctx.fillRect(0, lip + 1, width, 1);
  ctx.fillStyle = palette.base;
  ctx.fillRect(0, lip + 3, width, 3);
  for (let x = width / 2; x < width; x += 72) for (const center of [x, width-x]) {
    ctx.fillStyle = palette.shade;
    ctx.fillRect(center - 6, lip, 12, 8);
    ctx.fillStyle = palette.metal;
    ctx.fillRect(center - 2, lip + 2, 4, 2);
  }
  // The skyline meets the dimmed mission art behind the HUD.
  const shade = ctx.createLinearGradient(0, 0, 0, height * .15);
  shade.addColorStop(0, '#050916ef');
  shade.addColorStop(1, '#05091600');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, width, height * .15);
  ctx.restore();
}

// Keep one terrain layer per live canvas. It is replaced when the view
// resizes or changes worlds, never shared with sprites, HUD or panorama.
const layers = new WeakMap();
export function drawCampaignFloor(ctx, stage, width, height, horizon) {
  const palette = campaignFloorMaterial(stage);
  if (!palette || !(width > 0 && height > 0)) return false;
  const document = ctx.canvas?.ownerDocument;
  if (!document?.createElement) {
    paintFloor(ctx, width, height, horizon, palette);
    return true;
  }
  const skyline = stage.districtSuture || stage.districtHunt || stage.isCustomBattle ? districtRpgSite(stage) : null;
  let layer = layers.get(ctx);
  if (!layer || layer.skyline !== skyline || layer.palette !== palette || layer.horizon !== horizon || layer.width !== width || layer.height !== height) {
    const bitmap = document.createElement('canvas');
    bitmap.width = width;
    bitmap.height = height;
    const surface = bitmap.getContext('2d');
    if (!surface) {
      paintFloor(ctx, width, height, horizon, palette);
      return true;
    }
    if(skyline && surface.canvas?.ownerDocument)paintDistrictBackdrop(surface,skyline,width,Math.ceil(height*horizon));
    paintFloor(surface, width, height, horizon, palette);
    layer = { bitmap, skyline, palette, width, height, horizon };
    layers.set(ctx, layer);
  }
  ctx.drawImage(layer.bitmap, 0, 0);
  return true;
}

// The live state is drawn after the cached masonry. A seal never becomes
// another walkable object, and a paused clock cannot advance by rendering.
export function drawFloorObjective(ctx, stage, width, height, horizon, encounter) {
  const palette = campaignFloorMaterial(stage);
  if (!palette || !encounter) return;
  const p = floorProjection(width, height, horizon);
  const count = encounter.options.length;
  const clock = encounter.seconds != null;
  ctx.save();
  for (let i = 0; i < count; i++) {
    const angle = TAU * (clock ? i + 1 : i) / count;
    const [x, y] = inlayPoint(p, angle, .80);
    const size = Math.max(3, width * .006) * (1 - Math.cos(angle) * .14);
    const resolved = encounter.spirits != null ? i < encounter.step : encounter.fixed.includes(i);
    const color = resolved ? palette.shade : encounter.locked ? palette.accent : palette.metal;
    path(ctx, [[x, y-size*.72], [x+size*1.65, y], [x, y+size*.72], [x-size*1.65, y]], ink);
    path(ctx, [[x,y-size*.48],[x+size,y],[x,y+size*.48],[x-size,y]], color);
  }
  if (clock) {
    const hand = (TAU * encounter.seconds) / 60;
    const point = (a, r) => inlayPoint(p, a, r);
    path(ctx, [point(hand,.71), point(hand-.4,.2),point(hand,.12),point(hand+.4,.2)], palette.shade);
    path(ctx, [point(hand,.17), point(hand,.71)], encounter.seconds <= 20 ? '#ff8565' : '#ffdf96', 2);
  }
  ctx.restore();
}

export function drawFloorShadow(ctx, unit, stature, width, active) {
  if (!(unit.currentHp > 0)) return;
  const lifted = unit.rpgControlTicks > 0;
  const r = stature * (unit.isBoss ? .39 : .32);
  const x = unit.x, y = unit.y + stature * .025;
  const drift = (x / width - .5) * r;
  ctx.save();
  ctx.fillStyle = '#04061260';
  ctx.beginPath();
  ctx.ellipse(x + drift, y + r * .18, r * 1.4, r * .31, drift * .28 / r, 0, TAU);
  ctx.fill();
  if (!lifted) {
    ctx.fillStyle = '#05050abc';
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * .24, 0, 0, TAU);
    ctx.fill();
  }
  if (active) {
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = '#75ffeb';
    ctx.beginPath();
    ctx.ellipse(x, y, r * 1.21, r * .36, 0, 0, TAU);
    ctx.stroke();
  }
  ctx.restore();
}
