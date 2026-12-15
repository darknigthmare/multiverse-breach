// Palette rewards use the existing hero, world and personal-arc colours. The
// pairing is stable even if an optional universe disappears or the roster moves.
function channels(hex) {
  return [1, 3, 5].map(start => Number.parseInt(hex.slice(start, start + 2), 16));
}
function hex(rgb) {
  return '#' + rgb.map(value => Math.round(value).toString(16).padStart(2, '0')).join('');
}
function distance(a, b) {
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
}
function mix(a, b, t) {
  return a.map((value, i) => value * (1 - t) + b[i] * t);
}

export function nexusPaletteColors(hero, worldAccent, arcColor) {
  const base = channels(hero.primaryColor);
  const trim = channels(hero.secondaryColor);
  const stage = channels(worldAccent || hero.weaponColor || arcColor);
  const role = channels(arcColor);
  // Some worlds use the same flat swatch for the entire cast. Vary how
  // strongly each hero reflects the stage and class colours in the two facets.
  let key = 0;
  for (const letter of hero.universe + '/' + hero.id) key = (Math.imul(key, 31) + letter.charCodeAt(0)) >>> 0;
  const enamel = mix(base, stage, 0.25 + (key % 31) / 100);
  const edge = mix(trim, role, 0.3 + ((key >>> 8) % 41) / 100);
  const light = mix(edge, [255, 252, 238], 0.56);
  const dark = mix(enamel, [8, 15, 38], 0.61 + ((key >>> 16) % 16) / 100);
  // A pale-on-dark original may already match this composition. In that case
  // pick the more contrasting of the Nexus beacon colours, keeping the enamel.
  if (distance(base, light) < 100 && distance(trim, dark) < 100) {
    const ice = [40, 240, 255];
    const amber = [255, 187, 40];
    const beacon = distance(base, ice) > distance(base, amber) ? ice : amber;
    return { primaryColor: hex(mix(light, beacon, 0.85)), secondaryColor: hex(dark) };
  }
  return { primaryColor: hex(light), secondaryColor: hex(dark) };
}
