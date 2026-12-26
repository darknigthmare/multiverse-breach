import { displayedInlay, embroiderSheet } from './wardrobeInlays.js';
// Colour the source sheet once, before cropping any animation frame. A single
// selection therefore keeps the original alpha, timing, pivots and silhouettes.
const swatch = (key, level, fr, en, primaryColor, secondaryColor) => Object.freeze({
  id: 'enamel-v1:' + key, level, name: { fr, en }, colors: { primaryColor, secondaryColor }
});
export const SPRITE_PALETTES = Object.freeze([
  swatch('cobalt', 1, 'Cobalt', 'Cobalt', '#478fff', '#141b51'),
  swatch('ember', 2, 'Braise', 'Ember', '#ff5547', '#4b142a'),
  swatch('jade', 4, 'Jade', 'Jade', '#15dfaa', '#073642'),
  swatch('amethyst', 6, 'Améthyste', 'Amethyst', '#bc82ff', '#381355'),
  swatch('solar', 8, 'Solaire', 'Solar', '#ffc149', '#663316'),
  swatch('polar', 10, 'Givre', 'Frost', '#eaffff', '#607493')
]);

// Keep the neutral waypoint recognisable and opaque with corrupt save data.
export const BEACON_ORIGIN = Object.freeze({ primaryColor: '#82d5d9', secondaryColor: '#31617a' });
export function beaconColors(actor, origin = BEACON_ORIGIN) {
  const colors = actor?.spritePalette?.colors;
  const opaque = value => /^#[0-9a-f]{6}$/i.test(value);
  return !actor?.sourceLocked && !actor?.sourceSceneId && opaque(colors?.primaryColor)
    && opaque(colors?.secondaryColor) ? colors : origin;
}

const byId = new Map(SPRITE_PALETTES.map(p => [p.id, p]));
export function unlockedSpritePalette(id, level = 1) {
  const palette = byId.get(id);
  return palette && level >= palette.level ? palette : null;
}

// A material is a hue family, not a single RGB triplet. Use the same family
// on every cell. Stable warm skin colours and ink contours should not shift.
function hue(r, g, b, hi, range) {
  if (!range) return 0;
  if (hi === r) return ((g - b) * 60 / range + 360) % 360;
  return hi === g ? 120 + (b - r) * 60 / range : 240 + (r - g) * 60 / range;
}
function warmSkin(r, g, b, angle) {
  return r > g && g > b && angle >= 7 && angle <= 43 && r - g < 95 && b > r * .26;
}
function material(data, world) {
  // The olive and blue-grey armour plates share a palette. Amber visors,
  // undersuit and edge lights keep their own value and hue.
  if (world === 'Halo') return 'armour';
  const bins = new Float64Array(24);
  let usable = 0, coloured = 0;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 48) continue;
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const hi = Math.max(r,g,b), lo = Math.min(r,g,b), range = hi - lo;
    if (hi < 28 || lo > 220) continue;
    const angle = hue(r,g,b,hi,range);
    if (warmSkin(r,g,b,angle)) continue;
    usable++;
    if (range < 14 || range < hi * .15) continue;
    coloured++;
    const bin = Math.round(angle / 15) % 24;
    bins[bin] += 2;
    bins[(bin + 23) % 24]++;
    bins[(bin + 1) % 24]++;
  }
  if (!coloured || coloured < usable * .16) return 'neutral';
  return bins.indexOf(Math.max(...bins)) * 15;
}

const clamp = x => Math.max(0, Math.min(1, x));
const rgb = value => [1,3,5].map(i => parseInt(value.slice(i,i+2),16));
function pigmentRamp(colors) {
  const a = rgb(colors.primaryColor), b = rgb(colors.secondaryColor);
  const weight = v => v[0] * .26 + v[1] * .63 + v[2] * .11;
  const [light, dark] = weight(a) > weight(b) ? [a,b] : [b,a];
  const ramp = new Uint8ClampedArray(768);
  for (let i = 0; i < 256; i++) {
    for (let c = 0; c < 3; c++) {
      const low = dark[c] * .75;
      const mid = light[c] * .92 + dark[c] * .08;
      ramp[3*i+c] = i < 42 ? low * i/42
        : i < 155 ? low + (mid-low) * (i-42)/113
        : mid + (255-mid) * (i-155)/100;
    }
  }
  return ramp;
}

// Mutates the private ImageData copy only. Returns the visible pixel count
// changed so an atlas with no usable material can be diagnosed.
export function tintSpritePixels(data, colors, world) {
  if (![colors?.primaryColor, colors?.secondaryColor].every(s => /^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(s))) return 0;
  const family = material(data, world);
  const ramp = pigmentRamp(colors);
  let changed = 0;
  for (let i = 0; i < data.length; i += 4) {
    if (!data[i+3]) continue;
    const r = data[i], g = data[i+1], b = data[i+2];
    const hi = Math.max(r,g,b), lo = Math.min(r,g,b), range = hi - lo;
    if (hi < 22 || lo > 230) continue;
    const angle = hue(r,g,b,hi,range);
    if (warmSkin(r,g,b,angle)) continue;
    let amount;
    if (family === 'armour') {
      if (range > 13 && (angle < 50 || angle > 260)) continue;
      amount = range < 13 ? .40 : .94;
    } else if (family === 'neutral') {
      amount = clamp(1 - range / 56) * .90;
    } else {
      const gap = Math.abs(angle - family);
      amount = .94 * clamp((54 - Math.min(gap, 360-gap)) / 28) * clamp(range/24);
    }
    if (!amount) continue;
    const v = Math.round(.24*r + .57*g + .09*b + .1*hi);
    amount *= clamp((hi-22)/26) * clamp((244-lo)/32);
    for (let c = 0; c < 3; c++) data[i+c] += amount * (ramp[3*v+c] - data[i+c]);
    if (r !== data[i] || g !== data[i+1] || b !== data[i+2]) changed++;
  }
  return changed;
}

const sheets = new Map();
const imageIds = new WeakMap();
let nextId = 0, area = 0;
const maxArea = 12 * 1024 * 1024;
export function paletteSpriteImage(image, actor, layout) {
  const palette = actor?.spritePalette;
  const inlay = layout && displayedInlay(actor);
  if ((!palette?.colors && !inlay) || actor.sourceLocked || actor.sourceSceneId || !image) return image;
  const width = image.naturalWidth || image.width, height = image.naturalHeight || image.height;
  const doc = image.ownerDocument || globalThis.document;
  if (!doc?.createElement || !width || !height || width * height > maxArea) return image;
  if (!imageIds.has(image)) imageIds.set(image, ++nextId);
  const key = [imageIds.get(image), image.currentSrc || image.src, actor.universe, palette?.id,
    palette?.colors?.primaryColor, palette?.colors?.secondaryColor, inlay?.id,
    inlay && layout.columns, inlay && layout.rows].join('|');
  const existing = sheets.get(key);
  if (existing) {
    sheets.delete(key);
    sheets.set(key, existing);
    return existing.canvas || image;
  }
  const pixels = width * height;
  while (sheets.size && (area + pixels > maxArea || sheets.size >= 64)) {
    const oldest = sheets.keys().next().value;
    area -= sheets.get(oldest).pixels;
    sheets.delete(oldest);
  }
  try {
    const canvas = doc.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(image,0,0);
    const buffer = ctx.getImageData(0,0,width,height);
    if (palette?.colors) tintSpritePixels(buffer.data, palette.colors, actor.universe);
    if (inlay) embroiderSheet(buffer.data, width, height, layout, inlay);
    ctx.putImageData(buffer,0,0);
    area += pixels;
    sheets.set(key, { canvas, pixels });
    return canvas;
  } catch {
    // Cross-origin sources without read access must still render normally.
    sheets.set(key, { canvas: null, pixels: 0 });
    return image;
  }
}
