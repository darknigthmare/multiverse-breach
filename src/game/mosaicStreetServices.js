// Street furniture in actor space. Only the bottom ten units are solid.
// Displays are miniature archive glyphs. Labels and ownership belong to the UI.
const ink = '#0c1625';
const pearl = '#fff6db';
// Material, shadow, lit edge, inlay. Coordinates are integral for native scaling.
const finishes = {
  precinct: ['locker', '#2b3c58', '#7b98ae', '#e3b562'],
  deck: ['array', '#33453d', '#a8bd87', '#87ebff'],
  orbital: ['array', '#1d3654', '#7c9fb7', '#8ee5fa'],
  foundry: ['grille', '#4b2c37', '#b26b4a', '#ffbc68'],
  lab: ['array', '#23515e', '#d2e8de', '#94ffe3'],
  metro: ['locker', '#304357', '#909dac', '#f9aa62'],
  noir: ['locker', '#382b43', '#92697e', '#ffc780'],
  neon: ['array', '#362454', '#85519b', '#fc77e7'],
  harbor: ['timber', '#3e3134', '#a8714a', '#e4d399'],
  island: ['timber', '#603f33', '#d0924d', '#80f2ca'],
  forest: ['vine', '#254238', '#77964d', '#cef98d'],
  garden: ['vine', '#27504a', '#ac906d', '#ffbdcf'],
  ruins: ['stone', '#353a37', '#888a74', '#daec98'],
  citadel: ['stone', '#202c46', '#778496', '#edbf79'],
  shrine: ['timber', '#572133', '#d24d35', '#ffdc87'],
  desert: ['stone', '#682a2d', '#cc8151', '#6ce6d0'],
  frost: ['crystal', '#21456f', '#63a6bc', '#dbfcff'],
  volcanic: ['grille', '#352131', '#805055', '#ff722d'],
  cavern: ['crystal', '#3e2956', '#805b9b', '#cb8dff'],
  meadow: ['vine', '#433533', '#c18745', '#ffed91'],
  village: ['timber', '#4e332b', '#b0815a', '#fbd284'],
  dream: ['crystal', '#3c2862', '#9c81de', '#ffbce8'],
  stage: ['marquee', '#442345', '#b95580', '#ffe582'],
  manor: ['marquee', '#4e2f42', '#8c4c48', '#ebbc7b'],
  arena: ['grille', '#223653', '#8398a4', '#64bafa'],
  highland: ['stone', '#303b49', '#738d89', '#e1c684']
};

function pixel(c, color, x, y, w, h) {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
}

function shape(c, color, points) {
  c.beginPath();
  points.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
  c.closePath();
  c.fillStyle = color;
  c.fill();
}

function diamond(c, color, x, y, r) {
  shape(c, color, [[x, y-r], [x+r,y], [x,y+r], [x-r,y]]);
}

function furniture(c, finish, index, lamp) {
  const [kind, shade, edge, trim] = finish;
  const half = [16, 12, 19][index];
  pixel(c, ink, -22, 8, 44, 10);
  pixel(c, shade, -20, 10, 40, 6);
  pixel(c, edge, -21, 8, 42, 2);
  pixel(c, ink, -half, -2, half*2, 14);
  pixel(c, shade, 2-half, 0, half*2-4, 10);
  pixel(c, edge, 2-half, 0, half*2-4, 2);
  for (const side of [-1, 1]) {
    const x = side * half;
    if (kind === 'array') {
      shape(c, ink, [[x,12],[side*21,8],[side*23,-17],[side*17,-12]]);
      shape(c, edge, [[x,10],[side*19,6],[side*21,-12],[side*18,-9]]);
      pixel(c, trim, side*19-1, -7, 2, 8);
    } else if (kind === 'locker') {
      pixel(c, ink, x-4, -5, 8, 19);
      pixel(c, edge, x-2, -3, 5, 14);
      pixel(c, trim, x-2, 4, 5, 4);
      pixel(c, '#def2ff', x-1, -3, 2, 6);
    } else if (kind === 'vine') {
      const stem = side*13;
      pixel(c, '#5d7744', stem-2, -9, 4, 18);
      for (let i = 0; i < 3; i++) {
        const y = 6 - i*6;
        pixel(c, i%2 ? '#749c49' : '#43834e', stem + (side < 0 ? -8 : 0), y-3, 8, 5);
        pixel(c, '#b7df71', stem + (side < 0 ? -8 : 4), y-5, 4, 3);
      }
      diamond(c, trim, stem, -10, 4);
    } else if (kind === 'timber') {
      pixel(c, ink, x-3, -9, 7, 24);
      pixel(c, edge, x-1, -7, 3, 18);
      pixel(c, trim, x-3, -3, 7, 2);
      pixel(c, trim, x-3, 1, 7, 2);
    } else if (kind === 'stone') {
      pixel(c, edge, x-2, -3, 5, 14);
      pixel(c, pearl, x-4, -3, 9, 2);
      pixel(c, edge, x-5, 10, 10, 4);
      diamond(c, trim, x, 4, 3);
    } else if (kind === 'crystal') {
      shape(c, edge, [[x,10],[side*23,-2],[side*18,-15],[side*11,-2]]);
      shape(c, trim, [[x,7],[side*18,-13],[side*12,-2]]);
    } else if (kind === 'marquee') {
      pixel(c, trim, x-1, -9, 3, 20);
      for (let i = 0; i < 4; i++) pixel(c, pearl, x-2, -9+i*6, 5, 3);
    } else {
      pixel(c, edge, x-4, -6, 8, 19);
      for (let i = 0; i < 3; i++) pixel(c, shade, x-4, -3+i*5, 8, 3);
      pixel(c, trim, x-4, 7, 8, 2);
    }
  }
  pixel(c, ink, -10, 3, 20, 6);
  pixel(c, lamp, -7, 5, 14, 2);
  for (const x of [-18, 15]) pixel(c, trim, x, 12, 3, 2);
}

// Readable silhouettes put the service glyph above the controls. Both
// services inherit the local materials, but each has a different profile.
function housing(c, kind, finish, mission, tint) {
  const [family, shade, edge, trim] = finish;
  if (kind === 'precinct') {
    // A dispatch radio and a call box. The knobs and damp metal are lit
    // by their nearby awning, separate from the emergency lights.
    pixel(c, ink, -15, -20, 30, 21);
    pixel(c, edge, -13, -18, 26, 17);
    pixel(c, shade, -12, -16, 24, 15);
    if (mission) {
      pixel(c, ink, 10, -37, 4, 17);
      pixel(c, '#dae0d6', 11, -36, 1, 16);
      pixel(c, tint, 9, -38, 6, 3);
      for (let x = -10; x < 3; x += 3) pixel(c, ink, x, -12, 2, 8);
      diamond(c, trim, 7, -9, 4);
      pixel(c, pearl, 5, -12, 2, 3);
    } else {
      pixel(c, '#a2f6e5', -3, -13, 13, 4);
      pixel(c, ink, -11, -15, 6, 12);
      for (let y = -15; y < -4; y += 9) pixel(c, '#bec9ce', -11, y, 7, 4);
      for (let x = -2; x <= 8; x += 4) pixel(c, edge, x, -6, 2, 3);
    }
  } else if (family === 'array') {
    const span = kind === 'deck' ? 22 : 17;
    for (const sign of [-1, 1]) {
      shape(c, ink, [[sign*span,-32],[sign*span,-6],[sign*8,2],[sign*9,-13]]);
      shape(c, edge, [[sign*(span-2),-25],[sign*(span-2),-8],[sign*11,-2],[sign*12,-12]]);
      pixel(c, trim, sign*(span-3)-1, -18, 2, 9);
    }
    shape(c, trim + '77', [[-10,-24],[10,-24],[5,0],[-5,0]]);
    for (let i = 0; i < 3; i++) pixel(c, trim, -8+i, -11+i*4, 16-2*i, 1);
    if (kind === 'lab') pixel(c, pearl, -4, -5, 8, 5);
  } else if (family === 'vine') {
    for (const side of [-1, 1]) {
      shape(c, shade, [[0,0],[side*14,-8],[side*21,-21],[side*8,-18]]);
      shape(c, edge, [[0,0],[side*21,-21],[side*7,-17]]);
      pixel(c, '#90da82', 13*side-1, -17, 4, 3);
    }
    for (let i = -1; i < 2; i++) diamond(c, trim, i*5, -7, 5);
  } else if (family === 'timber' || family === 'marquee') {
    pixel(c, ink, -17, -16, 34, 16);
    pixel(c, shade, -15, -15, 30, 13);
    for (const x of [-12,11]) pixel(c, edge, x, -14, 3, 13);
    for (const y of [-12,-9,-6]) pixel(c, trim, -7, y, 14, 1);
    pixel(c, ink, -20, -23, 40, 6);
    pixel(c, edge, -19, -22, 38, 4);
    if (kind === 'shrine') {
      for (const x of [-21,17]) pixel(c, edge, x, -25, 4, 5);
    } else if (family === 'marquee') {
      for (let x = -17; x < 19; x += 6) pixel(c, pearl, x, -21, 2, 3);
    } else {
      for (let x = -17; x < 19; x += 6) pixel(c, trim, x, -19, 3, 4);
    }
  } else if (family === 'stone' || family === 'crystal') {
    for (const side of [-1, 1]) {
      shape(c, ink, [[side*18,1],[side*16,-12],[side*10,-22],[0,0]]);
      shape(c, edge, [[side*16,0],[side*10,-18],[0,0]]);
      shape(c, shade, [[side*16,0],[side*11,-12],[side*9,0]]);
    }
    diamond(c, trim, 0, -6, 6);
    if (kind === 'citadel' || kind === 'ruins') {
      for (const x of [-17,13]) pixel(c, edge, x, -21, 5, 10);
    }
  } else {
    // Free-standing ribbed power box or rail-side kiosk.
    pixel(c, ink, -18, -19, 36, 20);
    pixel(c, edge, -16, -16, 32, 15);
    pixel(c, shade, -14, -14, 28, 12);
    for (let x = -12; x < 13; x += 4) pixel(c, ink, x, -12, 2, 8);
    if (family === 'locker') pixel(c, trim, -10, -10, 20, 3);
    else for (const x of [-14, 10]) pixel(c, trim, x, -16, 4, 12);
  }
}

function display(c, id, trim) {
  // IDs keep their exhibit when a search moves the item to another shelf.
  const key = String(id || '');
  let seed = 0;
  for (const ch of key) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const tone = ['#9df4e6', '#fdb073', '#cda3ff', '#74dbff', '#f2d781', trim,
    '#86da75', '#f07b8a', '#a8c8ed', '#f295cc', '#fff2cd'][seed % 11];
  const motif = (seed >>> 6) % 5;
  if (id === 'green_herb' || /herb|flora|leaf|flower|seed/.test(key)) {
    pixel(c, '#c77853', -6, -7, 12, 7);
    pixel(c, '#facc89', -8, -8, 16, 3);
    pixel(c, '#bbec70', -1, -18, 2, 10);
    for (const [x,y] of [[-7,-11],[6,-13],[-4,-17],[2,-19]]) {
      pixel(c, '#3bb271', x-3, y-2, 7, 5);
      pixel(c, '#aaff87', x-3, y-3, 5, 2);
    }
  } else if (id === 'stars_badge' || /badge|seal|sigil|emblem/.test(key)) {
    const metal = id === 'stars_badge' ? '#ffce67' : tone;
    shape(c, metal, [[-10,-19],[0,-22],[10,-19],[9,-7],[0,0],[-9,-7]]);
    diamond(c, ink, 0, -12, 8);
    if (id === 'stars_badge' || motif === 0) {
      pixel(c, pearl, -5, -13, 10, 3);
      pixel(c, pearl, -1, -17, 3, 11);
    } else if (motif < 3) {
      diamond(c, trim, 0, -12, 5);
      pixel(c, pearl, -1, -14, 3, 3);
    } else {
      shape(c, pearl, [[-5,-14],[0,-12],[5,-14],[0,-8]]);
    }
  } else if (id === 'mjolnir_shield') {
    for (const [x,y] of [[-6,-8],[6,-8],[0,-17]]) {
      shape(c, '#75e9ff', [[x,y-6],[x+5,y-3],[x+5,y+3],[x,y+6],[x-5,y+3],[x-5,y-3]]);
      diamond(c, '#274d83', x, y, 4);
    }
  } else if (id === 'cortana_chip' || /matrix|core|chip|data/.test(key)) {
    const glow = id === 'cortana_chip' ? '#b9a2ff' : tone;
    for (const x of [-9,-3,3,9]) {
      pixel(c, glow, x-1, -17, 3, 14);
      pixel(c, pearl, x-1, -19, 3, 3);
    }
    diamond(c, glow, 0, -12, 11);
    diamond(c, ink, 0, -12, 7);
    diamond(c, pearl, 0, -12, 4);
  } else if (id === 'laser_sight') {
    // Abstract red optic inside an evidence box.
    diamond(c, '#8a9eb3', 0, -11, 12);
    diamond(c, ink, 0, -11, 9);
    diamond(c, '#ff373e', 0, -11, 6);
    pixel(c, pearl, -3, -14, 4, 3);
  } else if (id === 'magnum_ammo') {
    for (let i = 0; i < 3; i++) {
      pixel(c, '#c9852b', -9, -6-i*7, 18, 5);
      pixel(c, '#ffe178', -8, -6-i*7, 15, 2);
    }
  } else if (/book|diary|letter|journal|score|photo|card|map|script/.test(key)) {
    pixel(c, tone, -8, -20, 16, 20);
    pixel(c, '#fbefbf', -5, -18, 12, 15);
    for (let y = -16; y < -5; y += 3) pixel(c, '#544145', -3, y, 7, 1);
    pixel(c, '#cc5245', 2, -7, 3, 7);
  } else if (/armor|jacket|coat|gear|outfit|suit|cloak/.test(key)) {
    shape(c, tone, [[-2,-17],[-6,-20],[-11,-16],[-10,-9],[-7,-9],[-8,-2],[8,-2],
      [7,-9],[10,-9],[11,-16],[6,-20],[2,-17]]);
    pixel(c, ink, -1, -17, 2, 14);
    pixel(c, '#ffffff94', -8, -16, 4, 5);
    if (motif % 2) {
      pixel(c, trim, 2, -12, 4, 3);
    } else {
      shape(c, trim, [[-6,-15],[6,-8],[6,-5],[-6,-12]]);
    }
  } else if (/flask|medic|fuel|vial|cure|potion|tonic|juice/.test(key)) {
    pixel(c, pearl, -4, -20, 8, 6);
    pixel(c, trim, -5, -22, 10, 4);
    pixel(c, pearl, -8, -14, 16, 12);
    pixel(c, tone, -6, -11, 12, 8);
    pixel(c, '#ffffff', -5, -12, 2, 6);
  } else if (/mask|helmet|visor|hood/.test(key)) {
    shape(c, tone, [[-7,-19],[7,-19],[10,-15],[8,-5],[2,-1],[-2,-1],[-8,-5],[-10,-15]]);
    pixel(c, ink, -7, -13, 5, 3);
    pixel(c, ink, 2, -13, 5, 3);
    pixel(c, '#f4f4dc', -5, -17, 8, 2);
    pixel(c, ink, -3, -6, 6, 2);
  } else if (/charm|key|ring|necklace|amulet|jewel|coin/.test(key)) {
    diamond(c, tone, 0, -13, 9);
    diamond(c, ink, 0, -13, 6);
    pixel(c, trim, -2, -10, 4, 9);
    pixel(c, trim, 2, -5, 3, 3);
    pixel(c, pearl, -4, -18, 3, 2);
  } else if (/song|lyric|music|guitar|chord|drum|rhythm|melody|note/.test(key)) {
    pixel(c, tone, -4, -18, 13, 4);
    for (const x of [-4,6]) {
      pixel(c, tone, x, -18, 3, 14);
      pixel(c, tone, x-4, -7, 7, 6);
      pixel(c, pearl, x-3, -6, 2, 2);
    }
  } else if (motif === 0) {
    pixel(c, tone, -10, -16, 20, 14);
    pixel(c, ink, -8, -14, 16, 9);
    diamond(c, tone, 0, -9, 6);
    pixel(c, pearl, -6, -18, 12, 2);
  } else if (motif === 1 || /stone|shard|crystal|gem|crys/.test(key)) {
    diamond(c, tone, 0, -11, 11);
    shape(c, '#ffffffcc', [[0,-22],[0,-1],[-9,-11]]);
    diamond(c, ink, 0, -11, 4);
  } else if (motif === 2) {
    for (let i = 0; i < 3; i++) {
      const x = (1 - i) * 3;
      pixel(c, tone, x - 7, -6-i*6, 14, 5);
      pixel(c, pearl, x - 4, -6-i*6, 6, 1);
    }
  } else if (motif === 3) {
    pixel(c, tone, -7, -15, 14, 12);
    pixel(c, tone, -3, -19, 6, 20);
    pixel(c, tone, -10, -12, 20, 6);
    diamond(c, ink, 0, -9, 6);
    diamond(c, pearl, 0, -9, 3);
  } else {
    for (let i = 0; i < 3; i++) {
      pixel(c, tone, -9+i*7, -13-(i%2)*8, 5, 12+(i%2)*8);
      pixel(c, pearl, -9+i*7, -13-(i%2)*8, 5, 3);
    }
  }
}

export function drawStreetService(ctx, district, zone, anchor, { player, time = 0, reducedMotion = false } = {}) {
  const kind = district.universe === 'Halo' ? 'deck'
    : ['Resident Evil','Resident Evil 2'].includes(district.universe) ? 'precinct' : district.place?.biome;
  const finish = finishes[kind] || finishes.metro;
  const exhibit = zone.action === 'exhibit';
  const mission = zone.action === 'mission';
  const tint = zone.color || (exhibit ? '#d9b86b' : mission ? '#e74c3c' : '#39c5bb');
  const index = exhibit ? Math.max(0, Math.min(2, Math.round((anchor.x - 600) / 240))) : mission ? 0 : 1;
  const offset = reducedMotion ? 0 : Math.round(Math.sin(time * 2.4 + index) * 1.5);
  ctx.save();
  ctx.translate(anchor.x, anchor.y);
  ctx.fillStyle = '#040b1880';
  ctx.beginPath();
  ctx.ellipse(0, 15, 26, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  if (player && Math.abs(player.x-anchor.x) < 33 && player.y < anchor.y && player.y > anchor.y-62) {
    ctx.globalAlpha *= .48;
  }
  const halo = ctx.createRadialGradient(0, -9, 1, 0, -9, 32);
  halo.addColorStop(0, tint + '73');
  halo.addColorStop(1, tint + '00');
  pixel(ctx, halo, -32, -41, 64, 64);
  furniture(ctx, finish, index, tint);
  if (exhibit) {
    pixel(ctx, '#14233399', -12, -21, 24, 21);
    for (const x of [-13,12]) pixel(ctx, '#ccfaff8a', x, -20, 2, 20);
    pixel(ctx, '#e0fdffaa', -11, -22, 23, 2);
    display(ctx, zone.exhibitId, finish[3]);
    diamond(ctx, ink, 0, -30 + offset, 7);
    diamond(ctx, tint, 0, -30 + offset, 5);
    diamond(ctx, pearl, 0, -30 + offset, 2);
  } else {
    housing(ctx, kind, finish, mission, tint);
    if (mission) {
      shape(ctx, ink, [[0,-42],[15,-16],[-15,-16]]);
      shape(ctx, tint, [[0,-39],[12,-18],[-12,-18]]);
      shape(ctx, ink, [[0,-33],[7,-20],[-7,-20]]);
      pixel(ctx, '#ffdcaf', -1, -29, 2, 5);
      pixel(ctx, pearl, -1, -23, 2, 2);
    } else {
      diamond(ctx, ink, 0, -28 + offset, 14);
      diamond(ctx, tint, 0, -28 + offset, 11);
      diamond(ctx, ink, 0, -28 + offset, 8);
      diamond(ctx, tint, 0, -28 + offset, 5);
      diamond(ctx, pearl, 0, -28 + offset, 2);
    }
  }
  ctx.restore();
}
