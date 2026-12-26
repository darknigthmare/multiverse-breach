import { worksiteDoor } from './mosaicWorksiteDoors.js';
import { getCustomCityCore } from './mosaicCustomCores.js';
import { drawLeafEraFloor, drawLeafEraAir } from './mosaicLeafEras.js';
import { drawOuterLandmark } from './mosaicOuterArchitecture.js';
import { drawBiomeGround, drawBiomeAir } from './mosaicBiomeGround.js';
import { drawBiomeLandmark } from './mosaicBiomeArchitecture.js';
import { MOSAIC_PERSON_FOOT_OFFSET, getMosaicZoneAnchor } from './mosaicCityRuntime.js';

// All layout points live in actor space. Only the renderer translates to the
// contact point of a sprite on the floor, once for each independently sorted layer.
const FOOT = MOSAIC_PERSON_FOOT_OFFSET;
const CIRCLE = Math.PI * 2;
const floors = new WeakMap();
const worldArt = { ground: drawBiomeGround, prop: drawBiomeLandmark, air: drawBiomeAir };

function localArt(district) {
  return district.place?.biome ? getCustomCityCore(district) || worldArt : null;
}

const palettes = {
  atrium:   { floor: '#1b3543', path: '#315766', trim: '#b99358', light: '#62efda', shade: '#081724' },
  archives: { floor: '#392a31', path: '#235155', trim: '#d09d5c', light: '#ffdc84', shade: '#160f1a' },
  forge:    { floor: '#302e37', path: '#51434a', trim: '#d17e42', light: '#ff8943', shade: '#110f19' },
  threads:  { floor: '#211d40', path: '#453973', trim: '#ad8ed3', light: '#bc9aff', shade: '#100d26' }
};
const palette = district => {
  const theme = palettes[district.id];
  if (theme) return theme;
  const type = district.place?.type;
  const base = ['industrial', 'reactor', 'military'].includes(type) ? palettes.forge
    : ['gate', 'futureCity', 'lab'].includes(type) ? palettes.threads
      : ['ruins', 'suburb'].includes(type) ? palettes.archives : palettes.atrium;
  return { ...base, light: district.color || base.light };
};

function randomSequence(seed) {
  let state = seed;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function polygon(ctx, points, fill, stroke, width = 1) {
  ctx.beginPath();
  for (const [x, y] of points) ctx.lineTo(x, y);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.lineWidth = width; ctx.strokeStyle = stroke; ctx.stroke(); }
}

function oval(ctx, x, y, rx, ry, fill, stroke, width = 1) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, CIRCLE);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.lineWidth = width; ctx.strokeStyle = stroke; ctx.stroke(); }
}

function glow(ctx, x, y, radius, color, strength) {
  const light = ctx.createRadialGradient(x, y, 0, x, y, radius);
  light.addColorStop(0, color);
  light.addColorStop(1, 'transparent');
  ctx.save();
  ctx.globalAlpha *= strength;
  ctx.fillStyle = light;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  ctx.restore();
}

function star(ctx, x, y, size, color) {
  polygon(ctx, [[x, y-size], [x+size*.22, y-size*.22], [x+size, y], [x+size*.22, y+size*.22],
    [x, y+size], [x-size*.22, y+size*.22], [x-size, y], [x-size*.22, y-size*.22]], color);
}

function drawPaving(ctx, district, theme, random) {
  const { worldW: w, worldH: h, id } = district;
  ctx.fillStyle = theme.shade;
  ctx.fillRect(0, 0, w, h);
  // Use cooler, darker stone around the Atrium's illuminated glass wells.
  ctx.save();
  ctx.globalAlpha = id === 'atrium' ? .82 : 1;
  const oak = id === 'archives' || district.place?.type === 'ruins';
  const iron = id === 'forge' || ['industrial', 'reactor', 'military'].includes(district.place?.type);
  const tileW = oak ? 110 : iron ? 90 : 60;
  const tileH = oak ? 20 : iron ? 62 : 40;
  for (let row = 0; row * tileH < h; row++) {
    const y = row * tileH;
    for (let x = row % 2 && !iron ? -tileW / 2 : 0; x < w; x += tileW) {
      ctx.fillStyle = theme.floor;
      ctx.fillRect(x + 1, y + 1, tileW - 1, tileH - 1);
      ctx.fillStyle = random() < .5 ? 'rgba(255,255,255,.025)' : 'rgba(0,0,0,.09)';
      ctx.fillRect(x + 1, y + 1, tileW - 1, tileH - 1);
      ctx.fillStyle = 'rgba(190,230,255,.08)';
      ctx.fillRect(x + 1, y + 1, tileW - 2, 1);
      if (iron) {
        ctx.strokeStyle = '#171c27';
        ctx.strokeRect(x + 6, y + 6, tileW - 12, tileH - 12);
        ctx.fillStyle = '#776655';
        for (const dx of [4, tileW - 5]) for (const dy of [4, tileH - 5]) ctx.fillRect(x + dx, y + dy, 2, 2);
        if (random() < .2) {
          ctx.fillStyle = '#161722';
          for (let i = 0; i < 9; i++) ctx.fillRect(x + 18 + i*6, y + 15, 4, 32);
        }
      } else if (oak) {
        ctx.fillStyle = '#97664836';
        for (let i = 0; i < 3; i++) ctx.fillRect(x + random()*40, y + 2 + random()*15, 18 + random()*52, 1);
      } else {
        ctx.fillRect(x + 1, y + 1, 1, tileH - 2);
        if (random() < .14) polygon(ctx, [[x,y-4],[x+6,y],[x,y+4],[x-6,y]], '#66828a66');
      }
    }
  }
  ctx.restore();
  if (id === 'threads' || district.place?.type === 'gate') {
    for (let i = 0; i < 35; i++) {
      let x = random()*w, y = random()*h;
      ctx.beginPath();
      ctx.moveTo(x,y);
      for (let k = 0; k < 5; k++) {
        x += 19 + random()*35;
        y += random()*90 - 45;
        ctx.lineTo(x,y);
        ctx.fillStyle = '#a397dc';
        ctx.fillRect(x-1, y-1, 3, 3);
      }
      ctx.strokeStyle = '#9e94ea44';
      ctx.stroke();
      star(ctx,x,y,6,'#ffdc91');
      glow(ctx,x,y,23,'#9775ff',.4);
    }
  }
}

function drawPromenades(ctx, paths, theme, district) {
  ctx.save();
  ctx.translate(0, FOOT);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  const segments = paths.flatMap(path => path.points.slice(1).map(([x2, y2], index) => {
    const [x, y] = path.points[index];
    const dx = x2 - x, dy = y2 - y;
    return { x, y, dx, dy, length: Math.hypot(dx, dy), width: path.width };
  }));

  // Draw each continuous layer across every path before adding the next.
  // This also joins carpets around corners without leaving square ends.
  const strokePaths = (color, factor, inset) => {
    ctx.strokeStyle = color;
    for (const path of paths) {
      ctx.beginPath();
      for (const [x, y] of path.points) ctx.lineTo(x, y);
      ctx.lineWidth = path.width * factor + inset;
      ctx.stroke();
    }
  };
  strokePaths('#060f1fc2', 1, 16);
  strokePaths(theme.trim, 1, 11);
  strokePaths(theme.shade, 1, 8);
  strokePaths(theme.path, 1, 0);
  if (district.id === 'archives') {
    strokePaths('#c18d4f', .55, 0);
    strokePaths('#672d38', .55, -4);
  }

  // Keep crossings free of the lights and seams of the intersecting path.
  for (const segment of segments) {
    const { x, y, dx, dy, length, width } = segment;
    const insideCrossing = (u, v) => {
      const markerX = x + (u * dx - v * dy) / length;
      const markerY = y + (u * dy + v * dx) / length;
      return segments.some(other => {
        if (other === segment || !other.length) return false;
        const vx = markerX - other.x, vy = markerY - other.y;
        const fraction = (vx * other.dx + vy * other.dy) / (other.length ** 2);
        const t = Math.max(0, Math.min(1, fraction));
        return Math.hypot(vx - t * other.dx, vy - t * other.dy) <= other.width / 2 + 7;
      });
    };
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.atan2(dy, dx));
    const edge = width / 2;
    for (let u = 16; u < length - 8; u += 24) {
      if (!insideCrossing(u, 0) && district.id !== 'archives') {
        ctx.fillStyle = '#070f222e';
        ctx.fillRect(u, -edge + 2, 1, width - 4);
        ctx.fillStyle = '#fffff515';
        ctx.fillRect(u + 1, -edge + 2, 1, width - 4);
      }
      for (const side of [-1, 1]) {
        const v = side * (edge - 5);
        if (insideCrossing(u, v)) continue;
        ctx.fillStyle = theme.shade;
        ctx.fillRect(u - 5, v - 2, 11, 5);
        ctx.fillStyle = theme.light;
        ctx.fillRect(u - 3, v, 7, 1.5);
      }
    }
    for (let u = 56; u < length - 30; u += 88) {
      if (insideCrossing(u, 0)) continue;
      polygon(ctx, [[u - 8, 0], [u, -5], [u + 8, 0], [u, 5]], theme.shade, theme.trim);
      ctx.fillStyle = theme.trim;
      ctx.fillRect(u - 2, -1, 4, 2);
    }
    ctx.restore();
  }
  ctx.restore();
}

function drawSeal(ctx, x, y, radius, theme) {
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(1,.72);
  oval(ctx,0,0,radius,radius,theme.shade,theme.trim,3);
  oval(ctx,0,0,radius-6,radius-6,theme.path,theme.trim);
  oval(ctx,0,0,radius*.72,radius*.72,theme.floor,theme.trim,2);
  for (let i=0;i<32;i++) {
    ctx.rotate(CIRCLE/32);
    ctx.fillStyle = i%4 ? theme.trim : theme.light;
    ctx.fillRect(-1,radius-9,2,i%4 ? -4 : -10);
    if (i%4 === 0) {
      const r = radius * (i%8 ? .56 : .83);
      polygon(ctx,[[-8,-8],[0,-r],[8,-8],[0,0]],theme.shade,theme.trim);
      polygon(ctx,[[0,-r],[8,-8],[0,0]],theme.trim);
    }
  }
  oval(ctx,0,0,radius*.22,radius*.22,theme.shade,theme.trim);
  star(ctx,0,0,radius*.17,theme.light);
  ctx.restore();
}

function drawFloor(ctx,district,layout,theme) {
  const local = localArt(district);
  if (local) {
    local.ground(ctx, district, layout);
    drawLeafEraFloor(ctx, district, layout);
    return;
  }
  const {worldW:w,worldH:h} = district;
  const random = randomSequence(w + h * 31);
  drawPaving(ctx,district,theme,random);
  drawPromenades(ctx,layout.paths,theme,district);
  for (let i = 0; i < w * h / 180; i++) {
    ctx.fillStyle = random() < .6 ? '#06131e40' : '#ddb98422';
    ctx.fillRect(Math.floor(random() * w), Math.floor(random() * h), random() < .8 ? 2 : 5, 1);
  }
  if (district.id === 'atrium') {
    drawSeal(ctx,780,520+FOOT,104,theme);
    // Glass light wells looking down onto the suspended towers of the Atrium.
    const windows = [110, 1570].flatMap(x => [185, 515, 850].map(y => [x, y, 71, 96]));
    windows.push([961, 418, 95, 51]);
    for (const [x, y, rx, ry] of windows) {
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      oval(ctx, x, y, rx, ry, '#000');
      ctx.restore();
      oval(ctx, x, y, rx, ry, '#10263952', theme.trim, 4);
      oval(ctx, x, y, rx - 7, ry - 7, '#37d5cf2c', theme.light);
      ctx.save();
      ctx.clip();
      ctx.translate(x, y);
      ctx.rotate(.4);
      ctx.fillStyle = '#b5ffff1f';
      ctx.fillRect(-43, -140, 15, 280);
      ctx.fillRect(-21, -140, 6, 280);
      ctx.fillRect(22, -140, 9, 280);
      ctx.restore();
      for (const sign of [-1, 1]) star(ctx, x + sign * rx, y, 7, theme.light);
    }
  }
  if (district.id === 'archives') drawSeal(ctx,820,760+FOOT,65,theme);
  if (district.id === 'forge') {
    for (const x of [140,w-170]) {
      ctx.fillStyle='#170e1c'; ctx.fillRect(x,33,38,h-66);
      ctx.fillStyle='#d74e23'; ctx.fillRect(x+6,33,26,h-66);
      ctx.fillStyle='#ffba58'; ctx.fillRect(x+13,33,12,h-66);
      for(let y=33;y<h-32;y+=11) {
        ctx.fillStyle='#2e2330'; ctx.fillRect(x,y,38,6);
        if (y%4===0) glow(ctx,x+18,y,70,theme.light,.38);
      }
    }
  }
  for (const landmark of layout.landmarks) {
    if (landmark.kind === 'gate') continue;
    glow(ctx,landmark.x,landmark.y+FOOT,Math.max(90,landmark.w*1.2),theme.light,.12);
  }
  const border = ctx.createLinearGradient(0,0,0,h);
  border.addColorStop(0,'#030a19d0');
  border.addColorStop(.28,'#070f2100');
  border.addColorStop(.7,'#070f2100');
  border.addColorStop(1,'#030a19aa');
  ctx.fillStyle=border; ctx.fillRect(0,0,w,h);
  ctx.strokeStyle=theme.trim; ctx.lineWidth=2;
  ctx.strokeRect(16,18,w-32,h-36);
  for (let x=48;x<w;x+=96) for (const y of [18,h-18]) {
    glow(ctx,x,y,52,theme.light,.3);
    star(ctx,x,y,8,theme.light);
  }
}

// A single static crop of the approach for both atlases. Draw the floor at
// thumbnail scale so the game never retains a full 2880 × 1800 floor per card.
export function drawMosaicArrival(ctx, district, layout) {
  ctx.save();
  ctx.scale(ctx.canvas.width / 1200, ctx.canvas.height / 700);
  ctx.translate(-220, -224);
  drawMosaicDistrictPlan(ctx, district, layout, { thumbnail: true });
  ctx.restore();
}

// Static survey shared by the in-game map and the offline studio. Relays
// and walk stamps have their own interactive overlay in the game.
export function drawMosaicDistrictPlan(ctx, district, layout, { groundOnly=false, showSites=false, thumbnail=false } = {}) {
  const terrain = showSites ? layout : { ...layout, sites: [], promenades: [] };
  const settings = { reducedMotion: true, layout: terrain };
  if (thumbnail) {
    ctx.save();
    drawFloor(ctx, district, terrain, palette(district));
    ctx.restore();
  } else drawMosaicCityTerrain(ctx, district, terrain, 0, settings);
  if (groundOnly) return;
  drawMosaicUniverseScenery(ctx, district, district.place, 0, 0, district.place.mood, settings);
  const props = [...layout.landmarks].sort((a, b) => a.y - b.y);
  for (const prop of props) drawMosaicCityLandmark(ctx, district, prop, 0, settings);
}

export function drawMosaicCityTerrain(ctx, district, layout, timeSeconds, { reducedMotion = false, backdrop } = {}) {
  const theme = palette(district);
  const time = reducedMotion ? 0 : timeSeconds;
  ctx.save();
  const {worldW:w, worldH:h} = district;
  if (district.id === 'atrium' && backdrop?.complete && backdrop.naturalWidth) {
    const scale = Math.max(w / backdrop.naturalWidth, h / backdrop.naturalHeight);
    const bw = backdrop.naturalWidth * scale, bh = backdrop.naturalHeight * scale;
    ctx.drawImage(backdrop,(w-bw)/2,(h-bh)/2,bw,bh);
  }
  let floor = floors.get(ctx);
  // The route generator depends only on the world. A quest update creates
  // a fresh layout object, but leaves the ground unchanged. Gate and relay
  // states are always rendered on the live layer.
  const key = district.place?.biome || layout.paths;
  if (!floor || floor.id !== district.id || floor.key !== key || floor.image.width !== w || floor.image.height !== h) {
    const image = ctx.canvas?.ownerDocument?.createElement('canvas');
    if (image) {
      image.width = w;
      image.height = h;
      drawFloor(image.getContext('2d'), district, layout, theme);
      floor = { id: district.id, key, image };
      floors.set(ctx,floor);
    } else {
      drawFloor(ctx,district,layout,theme);
    }
  }
  if (floor) ctx.drawImage(floor.image,0,0);
  if (district.id === 'forge' || district.id === 'threads') {
    for (let i=0;i<60;i++) {
      const life = (i*.37 + time*.26)%1;
      const x = district.id === 'forge' ? (i%2 ? 154 : w-154) + Math.sin(i + time*2)*14 : (i*157)%w;
      const y = (i*189)%h - life*44;
      ctx.globalAlpha = Math.sin(Math.PI*life);
      star(ctx,x,y,2+i%3,theme.light);
    }
    ctx.globalAlpha = 1;
  }
  for (const site of layout.sites) drawRelay(ctx,site,time);
  for (const spot of layout.promenades || []) drawPromenade(ctx, spot, time);
  ctx.restore();
}

// A stamped brass footprint marks a stop on the local walk. It stays
// flush with the road and is passable with or without a journal stamp.
function drawPromenade(ctx, spot, time) {
  const edge = spot.seen ? '#70f5be' : '#ffe5a0';
  ctx.save();
  ctx.translate(spot.x, spot.y + FOOT);
  if (!spot.seen) glow(ctx, 0, -4, 53 + 4 * Math.sin(time*2), edge, .23);
  oval(ctx, 0, 0, 32, 19, '#051628cc', edge, 2);
  oval(ctx, 0, 0, 26, 14, '#0f2c39', '#957644', 1);
  ctx.fillStyle = edge;
  ctx.font = 'bold 19px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText((spot.seen ? '✓' : 'P') + spot.number, 0, 0);
  ctx.restore();
}

function drawRelay(ctx, site, time) {
  const color = site.active ? '#65ffcd' : '#ffd46c';
  const pulse = Math.sin(time*3 + site.x) * 3;
  ctx.save();
  ctx.translate(site.x, site.y + FOOT);
  glow(ctx,0,0,85,color,.24);
  oval(ctx,0,0,49,30,'#071520',color,2);
  oval(ctx,0,0,41,24,'#243745','#9ba9af');
  oval(ctx,0,-5,31,18,'#081e2c',color,2);
  polygon(ctx,[[-21,-8],[-26,-52],[26,-52],[21,-8]],site.active ? '#5cffb842' : '#ffca5940');
  ctx.translate(0,-48+pulse);
  glow(ctx,0,0,44,color,.35);
  polygon(ctx,[[0,-25],[21,-13],[21,13],[0,25],[-21,13],[-21,-13]],'#0b1821',color,3);
  ctx.fillStyle = color;
  ctx.font = 'bold 20px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(site.label,0,6);
  if (site.active) {
    ctx.strokeStyle = '#111e26';
    oval(ctx,18,-15,9,9,color,'#111e26',2);
    ctx.beginPath(); ctx.moveTo(13,-15); ctx.lineTo(17,-11); ctx.lineTo(23,-19); ctx.stroke();
  }
  ctx.restore();
}

// Chamfered pedestal with a separate front face. Its contact perimeter is the
// same width and depth as the solid footprint used by the path planner.
function plinth(ctx,w,h,lift,theme) {
  const x=w/2, y=h/2, c=Math.min(10,h/4);
  const top=[[-x+c,-y],[x-c,-y],[x,-y+c],[x,y-c],[x-c,y],[-x+c,y],[-x,y-c],[-x,-y+c]];
  polygon(ctx,top,theme.shade,'#060b15',2);
  ctx.fillStyle=theme.trim;
  for (let u=-x+12;u<x-8;u+=16) ctx.fillRect(u,y-lift+2,4,lift-4);
  ctx.translate(0,-lift);
  polygon(ctx,top,theme.path,theme.trim,2);
  ctx.fillStyle='#ffffff33'; ctx.fillRect(-x+c,-y+2,w-2*c,2);
}

function drawCrystal(ctx, size, theme, time) {
  const bob = Math.sin(time*2)*3;
  oval(ctx,0,1,size*.6,size*.22,'#091524',theme.trim,2);
  ctx.save();
  ctx.translate(0,-size-bob-6);
  glow(ctx,0,0,size*1.8,theme.light,.45);
  polygon(ctx,[[0,-size],[size*.44,-3],[0,size],[-size*.44,-3]],theme.light,'#d4fff7',1.5);
  polygon(ctx,[[0,-size],[0,1],[-size*.44,-3]],'#ffffff99');
  polygon(ctx,[[0,1],[0,size],[size*.44,-3]],theme.shade);
  polygon(ctx,[[0,1],[0,size],[-size*.44,-3]],'#06172977');
  star(ctx,-4,-size*.44,6,'#fff');
  ctx.restore();
}

function drawFountain(ctx,w,h,time,theme) {
  const rx=w*.47, ry=h*.44;
  oval(ctx,0,0,rx,ry,'#141e2b',theme.trim,3);
  oval(ctx,0,-9,rx,ry,'#567687','#c0bd92',3);
  oval(ctx,0,-10,rx-8,ry-6,'#0c495b','#b0ebdb',2);
  for(let i=0;i<3;i++) {
    const r=(time*.47+i/3)%1;
    oval(ctx,0,-10,(rx-9)*r,(ry-6)*r,null,'#8dfae382');
  }
  ctx.fillStyle='#142c40'; ctx.fillRect(-13,-47,26,44);
  ctx.fillStyle='#63828a'; ctx.fillRect(-11,-47,7,43);
  oval(ctx,0,-41,27,12,'#376576',theme.trim,3);
  oval(ctx,0,-45,24,10,'#1ca6ac','#9bffff',2);
  for (const direction of [-1,1]) {
    ctx.strokeStyle='#91ffefc4'; ctx.lineWidth=3;
    ctx.beginPath();
    ctx.moveTo(0,-45); ctx.quadraticCurveTo(34*direction,-83,rx*.62*direction,0); ctx.stroke();
    for (let i=0;i<5;i++) {
      const phase=(time*.8+i*.2)%1;
      ctx.fillStyle='#cdfbf6';
      ctx.fillRect(direction*(10+i*3),-41+phase*37,2,6);
    }
  }
  ctx.translate(0,-46);
  drawCrystal(ctx,15,theme,time);
}

function drawPlanter(ctx,w,h,random) {
  ctx.fillStyle='#1b2026'; ctx.fillRect(-w*.45,-h*.44,w*.9,h*.88);
  const rowCount = Math.max(1,Math.floor(h/30));
  for (let j=0;j<rowCount;j++) for (let i=0;i<w/24;i++) {
    const x=(i+.5)*w/Math.ceil(w/24)-w/2, y=(j+.5)*h/rowCount-h/2;
    oval(ctx,x,y-5,15,11,'#092728');
    for (let k=0;k<16;k++) {
      const dx=random()*30-15, dy= -8 + random()*16;
      ctx.fillStyle=['#11504a','#1d745e','#45a369','#7abb72'][Math.floor(random()*4)];
      ctx.fillRect(x+dx,y+dy-9,5+random()*6,6);
      if (k%5===0) star(ctx,x+dx,y+dy-7,4,k%2?'#ffaf8c':'#ffde94');
    }
  }
}

function drawKiosk(ctx,w,h,theme,random) {
  const x=w*.45;
  ctx.fillStyle='#241727'; ctx.fillRect(-x,-h*.45,2*x,h*.78);
  ctx.fillStyle='#885133'; ctx.fillRect(-x,h*.22,x*2,11);
  ctx.fillStyle='#ecad60'; ctx.fillRect(-x,h*.22,x*2,2);
  for(let i=0;i<12;i++) {
    const u=(i-5.5)*x*.145;
    ctx.fillStyle=['#6bd7b1','#e48963','#f8c95d','#cf8670'][i%4];
    ctx.fillRect(u,-random()*7,x*.105,h*.22);
  }
  const y=-h*.45;
  for(const side of [-1,1]) {
    ctx.fillStyle=theme.trim; ctx.fillRect(side*(x-6),y-12,5,h*.68);
    glow(ctx,side*(x-11),-5,32,'#ffb54f',.7);
    oval(ctx,side*(x-11),-5,5,8,'#ffe69f');
  }
  for(let i=0;i<8;i++) {
    const u=-x + i*x*.25;
    const tile = i%2 ? '#b24b51' : '#edb972';
    polygon(ctx,[[u*.92,y-47],[(u+x*.25)*.92,y-47],[u+x*.25,y+8],[u,y+8]],tile,'#723438');
    oval(ctx,u+x*.125,y+8,x*.126,7,tile,'#622938');
  }
  ctx.fillStyle='#b38451'; ctx.fillRect(-x*.95,y-50,x*1.9,5);
}

function drawStacks(ctx,w,h,theme,random) {
  const x=w/2-7;
  ctx.fillStyle='#2a141b'; ctx.fillRect(-x,-h/2-34,x*2,h+26);
  const ink=['#8b3d44','#477d75','#4a617e','#a66738','#806383'];
  for (let shelf=0;shelf<5;shelf++) {
    const y=h/2-10-shelf*28;
    for (let u=-x+6;u<x-9;) {
      const width=4+Math.floor(random()*6), height=13+Math.floor(random()*11);
      ctx.fillStyle=ink[Math.floor(random()*ink.length)];
      ctx.fillRect(u,y-height,width,height);
      ctx.fillStyle='#ecbd71'; ctx.fillRect(u+1,y-height+3,width-2,1);
      if (random()>.45) ctx.fillRect(u+1,y-5,width-2,1);
      u+=width+1;
    }
    ctx.fillStyle='#855339'; ctx.fillRect(-x,y,x*2,4);
    ctx.fillStyle=theme.trim; ctx.fillRect(-x,y,x*2,1);
  }
  ctx.fillStyle='#57382e'; ctx.fillRect(-x-2,-h/2-37,x*2+4,15);
  ctx.fillStyle=theme.trim; ctx.fillRect(-x-3,-h/2-24,x*2+6,3);
  for (const side of [-1,1]) {
    ctx.fillStyle='#a5723e'; ctx.fillRect(side*(x-1)-3,-h/2-31,6,h+23);
    glow(ctx,side*x,-h/2-25,42,'#ffb851',.55);
    oval(ctx,side*x,-h/2-25,4,6,'#fff1b1');
  }
}

function drawTurbine(ctx,w,h,time,theme) {
  const r=Math.min(w*.39,h*.42);
  for (const side of [-1,1]) {
    const x=side*w*.38-5;
    ctx.fillStyle='#2d191d'; ctx.fillRect(x,-h*.55,14,h);
    ctx.fillStyle='#ae5a35'; ctx.fillRect(x+2,-h*.55,8,h);
    ctx.fillStyle='#edac61'; ctx.fillRect(x+4,-h*.55,2,h);
    for(let i=0;i<5;i++) {
      ctx.fillStyle='#33323b'; ctx.fillRect(x-2,-h*.55+i*h*.21,18,6);
    }
  }
  oval(ctx,0,-4,r,r,'#191820','#9b7350',5);
  oval(ctx,0,-4,r-5,r-5,'#f26128','#10151d',3);
  glow(ctx,0,-4,r*1.55,'#ff8d33',.7);
  ctx.translate(0,-4); ctx.rotate(time*.85);
  for(let i=0;i<7;i++) {
    ctx.rotate(CIRCLE/7);
    polygon(ctx,[[-4,-5],[-7,-r+8],[4,-r+6],[10,-5]],'#412d33','#a46e45');
  }
  oval(ctx,0,0,r*.29,r*.29,theme.shade,theme.trim,3);
}

export function drawMosaicCityLandmark(ctx, district, landmark, timeSeconds, {reducedMotion = false, player, calibrated = false} = {}) {
  const local = localArt(district);
  if (local) {
    if (landmark.id.startsWith('outer-'))drawOuterLandmark(ctx,district,landmark,reducedMotion?0:timeSeconds,{player,reducedMotion});
    else local.prop(ctx,district,landmark,reducedMotion?0:timeSeconds,{player,reducedMotion,calibrated});
    worksiteDoor(ctx,district,landmark,player);
    return;
  }
  const {x,y,w,h,kind,opened} = landmark;
  const time = reducedMotion ? 0 : timeSeconds;
  const theme=palette(district);
  const random=randomSequence(x*13+y);
  ctx.save();
  ctx.translate(x,y+FOOT);
  // The player remains readable immediately behind a tall object. Low gates
  // have only a narrow upper edge and must stay visible on approach.
  const heightAboveBase = { gate: 18, kiosk: 59, planter: 16, stacks: 48, turbine: 18, fountain: 50, plinth: 72 }[kind] || 0;
  if (player && Math.abs(player.x - x) < w / 2 + 18 && player.y < y + h / 2
    && player.y > y - h / 2 - heightAboveBase) ctx.globalAlpha *= .45;
  if (kind === 'gate') {
    const tint = opened ? '#66e6b2' : '#ff8e61';
    for (const side of [-1,1]) {
      ctx.fillStyle='#111923'; ctx.fillRect(side*(w/2-7)-8,-h/2-19,16,h+19);
      ctx.fillStyle=tint; ctx.fillRect(side*(w/2-7)-5,-h/2-17,10,h+12);
    }
    if (!opened) {
      plinth(ctx,w-18,h,12,theme);
      ctx.fillStyle='#291a22'; ctx.fillRect(-w/2+12,-h/2+3,w-24,h-6);
      for(let u=-w/2+15;u<w/2-30;u+=18) {
        polygon(ctx,[[u,-10],[u+9,-10],[u+17,10],[u+8,10]],tint);
      }
      oval(ctx,0,0,17,17,'#151522',tint,2);
      oval(ctx,0,-3,5,7,null,tint,2);
      ctx.fillStyle=tint; ctx.fillRect(-7,-2,14,10);
    } else {
      for (const side of [-1,1]) {
        ctx.strokeStyle=tint; ctx.lineWidth=3; ctx.beginPath();
        ctx.moveTo(-10,side*6); ctx.lineTo(0,side*13); ctx.lineTo(10,side*6); ctx.stroke();
      }
    }
  } else {
    oval(ctx,6,8,w*.56,h*.58,'#050d1a8c');
    plinth(ctx,w,h,12,theme);
    switch(kind) {
      case 'fountain': drawFountain(ctx,w,h,time,theme); break;
      case 'planter': drawPlanter(ctx,w,h,random); break;
      case 'kiosk': drawKiosk(ctx,w,h,theme,random); break;
      case 'stacks': drawStacks(ctx,w,h,theme,random); break;
      case 'turbine': drawTurbine(ctx,w,h,time,theme); break;
      case 'plinth':
        drawSeal(ctx,0,0,Math.min(w*.43,h*.67),theme);
        drawCrystal(ctx,Math.min(44,w*.24),theme,time);
        break;
    }
  }
  ctx.restore();
}

function nameplate(ctx, text, x, y, color, nearby) {
  ctx.save();
  ctx.translate(x,y);
  ctx.font = 'bold 11px "Share Tech Mono", monospace';
  ctx.textAlign = 'center';
  const half = Math.min(114, Math.ceil(ctx.measureText(text).width/2)+13);
  polygon(ctx,[[-half,-6],[-half+5,-11],[half-5,-11],[half,-6],[half,6],[half-5,11],[-half+5,11],[-half,6]],
    nearby ? '#211d10ef' : '#07101df0',nearby ? '#ffe690' : color,nearby ? 2 : 1);
  ctx.fillStyle = nearby ? '#ffeb94' : '#ecf7ff';
  ctx.fillText(text,0,4,half*2-14);
  ctx.restore();
}

function drawPortal(ctx,portal,time,nearby) {
  const color=portal.color;
  ctx.save();
  ctx.translate(portal.x,portal.y+FOOT);
  glow(ctx,0,-25,95,color,nearby ? .56 : .31);
  oval(ctx,0,-2,62,20,'#0b1226',color,2);
  oval(ctx,0,-4,51,13,null,'#8facbb');
  for (const side of [-1,1]) {
    ctx.fillStyle='#061222'; ctx.fillRect(side*43-7,-52,14,50);
    ctx.fillStyle='#637087'; ctx.fillRect(side*43-4,-42,8,41);
    ctx.fillStyle=color; ctx.fillRect(side*43-2,-51,4,38);
    star(ctx,side*43,-53,8,'#ffe5ae');
  }
  ctx.save();
  ctx.translate(0,-41);
  oval(ctx,0,0,39,39,'#090e23','#111d2d',11);
  oval(ctx,0,0,41,41,null,'#cca773',3);
  oval(ctx,0,0,36,36,null,color,4);
  glow(ctx,0,0,34,color,.9);
  ctx.rotate(time*.34);
  for (let i=0;i<8;i++) {
    ctx.rotate(CIRCLE/8);
    ctx.lineWidth=2;
    ctx.strokeStyle=i%2 ? '#fff0c2' : color;
    ctx.beginPath();
    ctx.arc(0,0,28,0,.5);
    ctx.stroke();
    polygon(ctx,[[-4,-40],[0,-45],[4,-40],[0,-35]],i%2 ? color : '#fff0c2');
  }
  ctx.restore();
  star(ctx,0,-41,14+Math.sin(time*2)*3,'#e5fffe');
  nameplate(ctx, nearby ? 'E · ' + portal.label : portal.label, 0, 35, color, nearby);
  ctx.restore();
}

// Keep ordinary floor territory subtle. Only a real interaction target gets
// a service plate, and a mission with its own world prop keeps that prop alone.
export function drawMosaicCitySignage(ctx, district, zones, timeSeconds, {
  interaction, player, missionObjects = [], reducedMotion = false
} = {}) {
  const time = reducedMotion ? 0 : timeSeconds;
  ctx.save();
  for (const zone of zones) {
    if (zone.action === 'relay' || zone.action === 'talk') continue;
    if (zone.action === 'character-mission' && missionObjects.some(item => item.targetId === zone.id)) continue;
    const {x,y}=getMosaicZoneAnchor(zone);
    const nearby = interaction?.type === 'zone' && interaction.id === zone.id;
    const tone=zone.color || '#51ddd6';
    if (!zone.action) {
      if (zone.id.startsWith('atrium-thread-')) {
        ctx.globalAlpha=.75;
        nameplate(ctx,zone.label,x,y+37,tone,false);
        ctx.globalAlpha=1;
      }
      continue;
    }
    if (district.place?.biome && ['codex', 'exhibit', 'mission', 'anchor'].includes(zone.action)) {
      if (nearby) {
        glow(ctx,x,y+10,68,tone,.38);
        const below = player && player.y <= y && Math.abs(player.x-x)<105;
        nameplate(ctx,'E · '+zone.label,x,below ? y+54 : y-(zone.action==='codex'?100:78),tone,true);
      }
      continue;
    }
    glow(ctx,x,y+10,74,tone,nearby ? .46 : .15);
    oval(ctx,x,y+14,40,16,'#0b1425',tone,nearby ? 3 : 1);
    if (zone.action !== 'exhibit' || nearby) {
      const label=nearby ? 'E · ' + zone.label : zone.label;
      const abovePlayer = player && Math.abs(player.x - x) < 95 && player.y < y && player.y > y - 84;
      nameplate(ctx, label, x, y + (abovePlayer ? 47 : -43), tone, nearby);
    }
  }
  for (const portal of district.portals || []) {
    drawPortal(ctx, portal, time, interaction?.type === 'portal' && interaction.id === portal.id);
  }
  ctx.restore();
}

// Skyline towers are sorted at the bottom of their façades, with the last
// eighteen pixels corresponding to the actual collision strip.
export function drawMosaicCityBuilding(ctx, building, progress, player) {
  const { x, y, w, h } = building;
  const random = randomSequence(x);
  const obscured = player && player.x > x - 28 && player.x < x + w + 28
    && player.y + FOOT >= y - 20 && player.y + FOOT <= y + h;
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = obscured ? .17 : .68;
  ctx.fillStyle = '#101828';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#243448';
  ctx.fillRect(4, 5, w - 8, h - 24);
  ctx.fillStyle = '#354358';
  ctx.fillRect(4, 0, w - 8, 8);
  ctx.fillStyle = '#152839';
  ctx.fillRect(w - 27, 5, 23, h - 28);
  for (let j = 15; j < h - 32; j += 22) {
    for (let i = 10; i < w - 10; i += 18) {
      ctx.fillStyle = random() < .1 + progress * .5 ? '#ffcb7a' : '#0b1d2e';
      ctx.fillRect(i, j, 12, 12);
      ctx.fillStyle = '#89b3bc6b';
      ctx.fillRect(i, j, 12, 2);
    }
  }
  ctx.globalAlpha = .94;
  ctx.fillStyle = '#0a1426';
  ctx.fillRect(0, h - 18, w, 18);
  ctx.fillStyle = '#6c8b9e';
  ctx.fillRect(0, h - 18, w, 3);
  ctx.fillStyle = '#ffe6b3';
  for (const u of [6, w - 12]) ctx.fillRect(u, h - 14, 6, 10);
  ctx.restore();
}

export function drawMosaicUniverseScenery(ctx, district, place, progress, time, mood, options = {}) {
  const local = localArt(district);
  if (local && options.layout) {
    // Live weather replaces the fixed precipitation of those districts.
    // Atlas renders still have their original atmospheric treatment.
    const live=options.climate;
    if(!live || (local!==worldArt && district.universe!=='Resident Evil' && district.universe!=='Resident Evil 2'
      && (district.universe!=='Borderlands' || live.weather==='sand'))){
      local.air(ctx, district, options.layout, time, options);
    }
    if(!live || district.universe!=='Naruto Shippuden')drawLeafEraAir(ctx, district, options.layout, time, options);
    return;
  }
  const { worldW: w, color } = district;
  ctx.save();
  ctx.globalAlpha = .26 + progress * .25;
  if (place.type === 'city' || place.type === 'suburb') {
    ctx.fillStyle = '#101721';
    ctx.fillRect(0, 603, w, 110);
    ctx.fillStyle = '#ffd882';
    for (let x = 0; x < w; x += 118) ctx.fillRect(x, 656, 58, 4);
  } else if (['military', 'industrial', 'reactor', 'lab', 'hangar', 'futureCity'].includes(place.type)) {
    for (let i = 0; i < 9; i++) {
      const x = 235 + i * 180, y = 260 + i % 3 * 85;
      ctx.fillStyle = '#080a12';
      ctx.fillRect(x, y, 135, 13);
      ctx.fillRect(x, y, 12, 186);
      ctx.fillStyle = color;
      ctx.fillRect(x + 4, y + 4, 127, 4);
      ctx.fillRect(x + 4, y + 4, 4, 177);
      oval(ctx, x + 6, y + 6, 12, 12, '#101525', color, 2);
      glow(ctx, x + 6, y + 6, 64, color, .7);
    }
  } else {
    drawSeal(ctx, 960, 430, place.type === 'gate' ? 203 : 143, palette(district));
  }
  if (place.type === 'fog' || progress < .35) {
    ctx.globalAlpha = place.type === 'fog' ? .4 : .23;
    ctx.scale(1, .46);
    for (let i = 0; i < 10; i++) {
      glow(ctx, 45 + i * 198, 750 + Math.sin(time * .53 + i) * 295, 255, '#d8f7ff', .58);
    }
  }
  ctx.restore();
  ctx.save();
  ctx.fillStyle = '#071422de';
  ctx.fillRect(92, 78, 580, 88);
  ctx.fillStyle = color;
  ctx.fillRect(92, 78, 5, 88);
  ctx.font = '18px "Press Start 2P", monospace';
  ctx.fillText(place.name.toUpperCase(), 112, 112, 540);
  ctx.fillStyle = '#d8f7ff';
  ctx.font = '12px "Share Tech Mono", monospace';
  ctx.fillText(mood, 112, 140, 540);
  ctx.restore();
}

// Keep text fixed relative to the ground, even when the sprite is bobbing.
// Cargo has its own label at y - 78, above the player's shoulders.
export function drawMosaicNameplate(ctx, x, y, name, { player = false, cargo = false, hint = '' } = {}) {
  ctx.save();
  ctx.font = 'bold 11px "Share Tech Mono", monospace';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';
  const width = Math.ceil(Math.max(ctx.measureText(name).width, hint ? ctx.measureText(hint).width : 0)) + 10;
  const height = hint ? 30 : 17;
  const bottom = Math.round(y) - (player && cargo ? 80 : player ? 56 : 46);
  const rect = { x: Math.round(x - width / 2), y: bottom - height, width, height };
  ctx.fillStyle = player ? 'rgba(7,14,24,.94)' : 'rgba(7,14,24,.82)';
  ctx.fillRect(rect.x, rect.y, width, height);
  ctx.fillStyle = player ? '#ffdf8c' : '#edfaff';
  ctx.fillText(name, Math.round(x), bottom - 8);
  if (hint) {
    ctx.fillStyle = '#92ffec';
    ctx.fillText(hint, Math.round(x), bottom - 21);
  }
  ctx.restore();
  return rect;
}
