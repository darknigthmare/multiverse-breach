// Original timber, plaster and tile architecture for the Academy district.
// The roll-call investigation in DLC/Naruto connects the school to Ichiraku.
// Local origin is the centre of each building's southern edge. Upper floors
// may project over the footpath behind it, so they fade as the player passes.
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

const TAU = Math.PI * 2;
const ink = '#382939', timber = '#733f36', cedar = '#b05a36', gold = '#ffcb65', paper = '#fff0bd';
const tiles = {
  red: ['#652634', '#903136', '#ca4030', '#f3653c', '#ff9c4b'],
  teal: ['#193347', '#265259', '#297577', '#429a8e', '#81c3a2'],
  blue: ['#25324d', '#2d4d69', '#3876a0', '#50a2b9', '#97ced2'],
  ochre: ['#67333a', '#95462e', '#c9702e', '#ee9544', '#ffcf70'],
  plum: ['#30273e', '#4c3256', '#7c4c6c', '#a96a7c', '#e9928a'],
  olive: ['#273535', '#425338', '#758442', '#aab650', '#d2d876']
};
const cache = new WeakMap();

function box(c, color, x, y, w, h) {
  c.fillStyle = color;
  c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}
function path(c, points) {
  c.beginPath();
  points.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
}
function poly(c, color, points) {
  path(c, points);
  c.fillStyle = color;
  c.closePath();
  c.fill();
}
function stroke(c, color, width, points) {
  path(c, points);
  c.lineWidth = width;
  c.strokeStyle = color;
  c.stroke();
}
function oval(c, color, x, y, w, h) {
  c.fillStyle = color;
  c.beginPath();
  c.ellipse(x, y, w, h, 0, 0, TAU);
  c.fill();
}
function sign(c, jp, latin, x, y, size, width, color = ink) {
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.font = '900 ' + size + 'px "Noto Serif CJK JP","Yu Mincho",serif';
  // A missing glyph usually has a narrower advance than a full-width kana.
  // Never rely on the client having the same font pack as the artist.
  const span = c.measureText?.('の')?.width;
  const japanese = Number.isFinite(span) && Math.abs(span - size) < 1;
  if (!japanese) c.font = '900 ' + Math.max(10, Math.round(size*.76)) + 'px serif';
  c.fillStyle = color;
  c.fillText(japanese ? jp : latin, x, y, width);
}

// A painted plaster wall with weathered edges, horizontal braces and pegs.
function plaster(c, width, height, color, seed) {
  const x = -width/2;
  box(c, ink, x, -height, width, height);
  box(c, color, x+3, -height, width-6, height-14);
  box(c, '#7b463c38', width*.32, -height, width*.18-3, height-14);
  for (let i = 0; i < width*.45; i++) {
    const u = (seed + i*i*13 + i*173) % (width-22);
    const v = (i*37+seed)%Math.max(1, height-20);
    box(c, i%3 ? '#7a443827' : '#fff3ce5b', x+6+u, -height+3+v, 3+i%9, 2);
  }
  for (let i=0; i<Math.floor(width/22); i++) {
    const n = Math.floor(width/22), gap = (width-4)/n;
    box(c, i%3 ? '#68515a' : '#795f60', x+2+gap*i, -11, gap-1, 8);
    box(c, '#a78d79', x+2+gap*i, -11, gap-1, 2);
  }
  box(c, timber, x, -18, width, 6);
  box(c, '#eca35a', x, -18, width, 2);
}
function pillar(c, x, bottom, h, w = 9) {
  const left = x - Math.floor(w/2);
  box(c, ink, left-2, bottom-h, w+4, h);
  box(c, timber, left, bottom-h, w, h-2);
  box(c, cedar, left, bottom-h, w*.64, h-4);
  box(c, '#ea9a54', left, bottom-h, 2, h-7);
  for (const y of [bottom-h+7,bottom-10]) {
    box(c, '#413240', left-1, y, w+2, 6);
    box(c, '#a5907b', left, y, w, 2);
    box(c, gold, x-1, y+1, 2, 2);
  }
}
function lattice(c, x, y, w, h, glow = false) {
  box(c, ink, x-3, y-3, w+6, h+6);
  box(c, glow ? '#ffb452' : '#427084', x, y, w, h);
  box(c, glow ? '#ffe4a0' : '#6aa4a8', x, y+h*.41, w, h*.59);
  box(c, '#271d3996', x, y, w, h*.18);
  poly(c, '#fff0c628', [[x,y+h],[x+w*.43,y],[x+w*.6,y],[x+w*.17,y+h]]);
  for (let u=8;u<w-2;u+=9) box(c, ink, x+u, y, 2, h);
  box(c, ink, x, y+Math.floor(h*.38), w, 2);
  box(c, timber, x-6, y+h+2, w+12, 5);
  box(c, '#eba554', x-6, y+h+2, w+12, 2);
}
function doors(c, x, bottom, w, h, glow = true) {
  const y=bottom-h;
  box(c, ink, x-w/2-5, y-4, w+10, h+4);
  for (const side of [-1,1]) {
    const dx = x+side*w/4;
    box(c, cedar, dx-w/4+1, y, w/2-2, h);
    box(c, timber, dx-w/4+3, y+3, w/2-6, h-6);
    lattice(c, dx-w/4+5, y+6, w/2-10, Math.floor(h*.47), glow);
    box(c, gold, dx-side*(w/4-5), bottom-h*.36, 2, 7);
  }
  box(c, '#4d3441', x-w/2-9, bottom-5, w+18, 5);
  box(c, '#d6aa7f', x-w/2-9, bottom-5, w+18, 2);
}
function lantern(c, x, y, blue = false) {
  box(c, ink, x-1, y-22, 2, 15);
  oval(c, ink, x, y, 10, 14);
  oval(c, blue ? '#157387' : '#d83c26', x, y, 8, 13);
  oval(c, blue ? '#5bcacf' : '#ff7930', x-2, y, 5, 11);
  for(let i=-6;i<=6;i+=4) box(c, '#59152669', x-7, y+i, 14, 1);
  box(c, '#ffea97', x-5, y-7, 3, 10);
  box(c, ink, x-6, y-14, 12, 4);
  box(c, ink, x-6, y+11, 12, 4);
  box(c, '#ffbc47', x-1, y+15, 2, 5);
}
function shrub(c, x, y, size, seed) {
  for (let i=0; i<16; i++) {
    const dx = ((i*37+seed)%49/49-.5)*size*1.52;
    const dy = (i*23+seed)%31/31*size*.6 - size*.28 + Math.abs(dx)*.37;
    const r = Math.max(4, Math.floor(size*(.18+i%4*.04)));
    for (const [height, hue] of [[0,'#27454a'],[-.24,'#376849'],[-.42,'#619842']]) {
      box(c, hue, x+dx-r, y+dy-r+height*r, r*2,r*1.55);
    }
    box(c, i%3 ? '#95b649' : '#d0cc58', x+dx-r, y+dy-r*1.4, r+1, r*.52);
  }
}
function pot(c, x, y, seed) {
  box(c, ink, x-8, y-16, 16, 16);
  box(c, '#9d513d', x-6, y-14, 12, 12);
  box(c, '#e58d47', x-6, y-14, 5, 10);
  box(c, ink, x-10, y-17, 20, 6);
  box(c, '#ffb15e', x-9, y-16, 18, 3);
  shrub(c, x, y-23, 15, seed);
}

// Flat tile rows follow a shallow sweep at the eaves. The raised ridge
// catches sunlight from the upper left and the overhang casts a hard shadow.
function gable(c, w, foot, h, colors) {
  const [deep, dark, body, light, gleam] = colors;
  const left = -w/2;
  box(c, '#371f365c', left+10, foot-10, w-20, 25);
  for (let u=left+14;u<w/2-7;u+=16) {
    box(c, ink, u, foot+1, 8, 10);
    box(c, cedar, u, foot+2, 6, 6);
    box(c, gold, u+1, foot+2, 3, 2);
  }
  const count = Math.round(w/10);
  const position = (i,t) => {
    const k = (2*i/count-1);
    return [Math.round(k*(w/2-16+t*16)), Math.round(foot-h+t*h-9*Math.pow(k,6)*(1+t*.3))];
  };
  for (let i=0; i<count; i++) {
    const top=position(i,0), edge=position(i,1);
    poly(c, i%4 ? body : dark,[top,position(i+1,0),position(i+1,1),edge]);
    stroke(c, deep, 3,[top,edge]);
    stroke(c, light, 2,[[top[0]+2,top[1]], [edge[0]+2,edge[1]]]);
    box(c, ink, edge[0]-1,edge[1]-2, Math.ceil(w/count)+2,7);
    box(c, dark, edge[0],edge[1]-2, Math.ceil(w/count),5);
    box(c, gleam, edge[0],edge[1]-2, 3,2);
  }
  for (const t of [0,.5]) {
    const line=Array.from({ length: count+1 }, (_,i) => position(i,t));
    stroke(c, t===0 ? ink : deep, t===0 ? 9 : 2, line);
    stroke(c, t===0 ? light : gleam, t===0 ? 4 : 1, line.map(([x,y])=>[x,y-2]));
  }
  for (const side of [-1,1]) {
    const x = side*(w/2-16);
    oval(c, ink, x,foot-h-9,7,7);
    oval(c, gleam,x,foot-h-10,4,4);
    oval(c, dark,x,foot-h-10,2,2);
  }
}

// Curved plaster and tiled eaves share the same projected cylinder.
// The small side bays compress towards both ends of each ring.
function drum(c, r, base, height, arc, colors, bays) {
  const [deep,dark,body,light,trim] = colors;
  const n = 48;
  const rim = i => [Math.round(r*Math.sin(Math.PI*(i/n-.5))), Math.round(base-arc*(1-Math.sin(Math.PI*i/n)))];
  for (let i=0; i<n; i++) {
    const [x,y]=rim(i);
    const dx=rim(i+1)[0]-x+1;
    box(c, ink,x,y-height,dx,height);
    box(c, i<6 ? dark : i<19 ? light : i<33 ? body : i<43 ? dark : deep, x,y-height,dx,height-5);
    box(c, deep,x,y-13,dx,8);
    box(c, trim,x,y-13,dx,2);
    box(c, '#3c222d59',x,y-height,dx,12);
  }
  for (let i=0;i<bays;i++) {
    const angle=Math.PI*((i+.5)/bays-.5);
    const x=Math.round(Math.sin(angle)*r*.975);
    const y=Math.round(base-arc*(1-Math.cos(angle)));
    const width=Math.max(5,Math.round(r*2.15*Math.cos(angle)/bays));
    if (width>7) lattice(c, x-width/2, y-height+16, width, Math.min(27,height-35), i%4===1);
    else box(c, deep,x-2,y-height+8,4,height-23);
  }
}
function roundRoof(c, r, y, height, arc, colors, cap = .5) {
  const [deep,dark,body,light,trim] = colors;
  const n = Math.round(r/5)*2;
  oval(c, ink,0,y,r+3,arc+4);
  oval(c, deep,0,y-2,r+2,arc+2);
  for (let i=0;i<n;i++) {
    const e = Math.PI*i/n, next = Math.PI*(i+1)/n;
    const edge = [-r*Math.cos(e),y+arc*Math.sin(e)];
    const peak = [-r*cap*Math.cos(e),y-height+arc*cap*Math.sin(e)];
    poly(c,i<n*.45 ? light : i<n*.78 ? body : dark,
      [edge,peak,[-r*cap*Math.cos(next),y-height+arc*cap*Math.sin(next)],[-r*Math.cos(next),y+arc*Math.sin(next)]]);
    stroke(c,deep,2,[edge,peak]);
    stroke(c,trim,1,[[edge[0]+2,edge[1]-2],[peak[0]+1,peak[1]]]);
    box(c, deep, edge[0]-3,edge[1]-3,6,6);
    box(c, light, edge[0]-3,edge[1]-3,4,2);
  }
  oval(c,ink,0,y-height,r*cap+2,arc*cap+2);
  oval(c,body,0,y-height-2,r*cap,arc*cap);
}
function tank(c, x, y, w, h, colors) {
  const [deep,dark,body,light,trim] = colors;
  const left = x-w/2;
  box(c, ink,left-1,y-h,w+2,h);
  box(c, body,left+1,y-h,w-2,h-1);
  box(c, light,left+3,y-h,w*.25,h-2);
  box(c, trim,left+5,y-h,3,h-2);
  box(c, dark,x+w*.24,y-h,w*.2,h);
  for (const v of [y-10,y-h+8]) {
    box(c,deep,left-2,v,w+4,6);
    box(c,trim,left,v,w*.67,2);
  }
  oval(c,ink,x,y-h,w/2+2,7);
  oval(c,light,x,y-h-1,w/2,5);
  oval(c,deep,x,y-h-1,w/4,3);
}

const stucco=['#523b41','#a56d49','#dfaa67','#f6ce8c','#fff0b6'];
const metal=['#323244','#565865','#82929a','#b5bfb1','#efe3c1'];

function office(c) {
  const red = tiles.red;
  for (const s of [-1,1]) {
    tank(c, s*103,-104,44,114,metal);
    tank(c, s*134,-59,24,112,tiles.teal);
    box(c, ink, s*84-2,-254,4,95);
    box(c, '#df974e', s*84-1,-252,1,85);
    for (let i=0;i<4;i++) box(c, ink,s*84-10,-247+7*i,20,2);
  }
  drum(c, 146, -2, 103, 26, red, 13);
  roundRoof(c,154,-128,29,25,tiles.ochre,.64);
  drum(c,97,-142,63,12,stucco,9);
  roundRoof(c,106,-213,32,14,red,.38);
  tank(c,0,-243,47,19,tiles.ochre);
  for (const s of [-1,1]) {
    // Surface conduits wrap down to the two foundation pedestals.
    const pipe = [[s*84,-161],[s*84,-126],[s*124,-110],[s*124,-25]];
    stroke(c, ink,17,pipe);
    stroke(c, '#68828a',13,pipe);
    stroke(c, '#c2d5be',4,pipe.map(([x,y])=>[x-3,y-2]));
    for (const y of [-96,-45]) {
      box(c,ink,s*124-10,y,20,8);
      box(c,'#bab197',s*124-8,y+1,16,3);
    }
    box(c, ink,s*129-16,-37,32,19);
    box(c, '#867375',s*129-14,-36,27,15);
    pillar(c, s*58,-9,89,13);
    lantern(c,s*77,-38);
  }
  doors(c,0,-6,84,66);
  gable(c,146,-78,18,tiles.teal);
  // Fire, brushed directly on the office medallion. Strokes remain visible
  // on a browser without CJK fonts.
  for (const [r,color] of [[45,ink],[42,red[1]],[38,gold],[34,paper]]) oval(c,color,0,-139,r,r);
  const pen = '#9b3024';
  poly(c,pen,[[-2,-164],[6,-161],[3,-142],[8,-130],[25,-119],[14,-116],[3,-131],[-1,-139],[-5,-128],[-19,-117],[-25,-118],[-11,-130],[-5,-143]]);
  poly(c,pen,[[-19,-151],[-12,-147],[-12,-136],[-17,-133],[-22,-139]]);
  poly(c,pen,[[16,-155],[23,-150],[13,-140],[8,-140]]);
  box(c, ink,-45,-84,90,25);
  box(c, '#973529',-43,-82,86,21);
  sign(c,'火影室','HOKAGE',0,-71,17,79,paper);
  for (let i=0;i<3;i++) {
    box(c, ink,-54-i*4,-12+i*4,108+i*8,5);
    box(c, '#c9ae8c',-53-i*4,-12+i*4,106+i*8,3);
  }
  pot(c,-97,-10,5);
  pot(c,95,-10,7);
}

function ramen(c) {
  // A pair of narrow kitchen flues above the street-side eave.
  tank(c,44,-112,20,47,metal);
  tank(c,62,-117,12,35,metal);
  plaster(c,176,112,'#efca85',7);
  box(c,ink,-74,-95,148,80);
  box(c,'#5e3a32',-70,-90,140,68);
  box(c,'#ffb74c',-64,-80,128,40);
  box(c,'#ffe792',-61,-70,122,28);
  for (let x=-58;x<61;x+=17) {
    box(c,cedar,x,-81,3,44);
    if (x<15) {
      box(c,'#a63627',x+5,-55,9,13);
      box(c,paper,x+6,-53,7,5);
    }
  }
  gable(c,188,-100,33,tiles.ochre);
  for (const x of [-76,76]) {
    pillar(c,x,-3,99,10);
    lantern(c,x,-52);
  }
  box(c, ink, -69,-95,138,26);
  box(c, '#bd3b28', -67,-93,134,22);
  sign(c,'ラーメン','RAMEN',0,-81,18,119,paper);
  for (let i=0;i<6;i++) {
    const x=-64+i*22, y=-70;
    box(c,ink,x-1,y,23,21);
    box(c,paper,x,y,20,i%2 ? 20 : 19);
    box(c,'#cc9f76',x+18,y,2,18);
    box(c,'#b72e1c',x+1,y+1,17,1);
    box(c,'#b72e1c',x+1,y+16,17,1);
  }
  // The split curtain leaves the bowls, counter and stools visible below.
  for (const [letter, fallback, x] of [['一','IC',-32],['楽','HI',-10],['麺','RA',12],['屋','KU',34]]) {
    sign(c,letter,fallback,x,-60,14,18,'#941e17');
  }
  box(c,ink,-68,-35,136,18);
  box(c,'#cb6b37',-66,-33,132,11);
  box(c,gold,-64,-33,128,4);
  for (let x=-47;x<=50;x+=32) {
    box(c,ink,x-3,-17,6,14);
    oval(c,ink,x,-3,9,3);
    oval(c,ink,x,-16,11,6);
    oval(c,'#bd3621',x,-17,10,4);
    box(c,'#ff9b4e',x-6,-20,11,2);
  }
  for (const x of [-43,15,43]) {
    poly(c,paper,[[x-9,-42],[x+9,-42],[x+5,-34],[x-5,-34]]);
    box(c,'#d33a27',x-8,-41,16,2);
    stroke(c,'#634335',2,[[x+2,-42],[x+8,-49]]);
  }
  pot(c,-82,0,9);
  // A lacquered bowl and a pair of chopsticks on the end panels.
  for (const x of [-54,56]) {
    poly(c,'#b72e1c',[[x-7,-61],[x+7,-61],[x+4,-56],[x-4,-56]]);
    for (const dx of [-2,1]) stroke(c,timber,1.3,[[x+dx,-61],[x+4+dx,-66]]);
  }
}

function academy(c) {
  plaster(c,354,139,'#f1cb85',11);
  tank(c,128,-145,63,38,tiles.olive);
  gable(c,366,-132,35,tiles.teal);
  for (const x of [-163,-91,-35,35,91,163]) pillar(c,x,0,129,10);
  for (const s of [-1,1]) {
    for (const u of [65,110,143]) {
      lattice(c, s*u-12,-113,24,29, u===65);
      lattice(c, s*u-12,-53,24,25);
    }
    const a=s*108;
    box(c,ink,a-64,-77,128,11);
    box(c,cedar,a-62,-75,124,3);
    for (let j=-6;j<=6;j++) {
      box(c,ink,a+j*10-1,-92,3,18);
      box(c,'#f9ad55',a+j*10,-90,1,16);
    }
    box(c,timber,a-65,-93,130,4);
    box(c,gold,a-65,-93,130,1);
    // Cloth training pennants and the two classroom wings.
    box(c, ink,s*90-12,-123,24,76);
    box(c, '#186875',s*90-10,-121,20,71);
    for (let n=0;n<3;n++) {
      const px=s*90, py=-71+n*6;
      poly(c,'#d0e0a7',[[px-7,py-4],[px,py],[px+7,py-4],[px,py+4]]);
    }
    lantern(c,s*36,-39,true);
    shrub(c,s*148,-21,27,17);
  }
  lattice(c,-24,-120,48,42,true);
  doors(c,0,-1,50,59,false);
  gable(c,142,-68,34,tiles.teal);
  box(c,ink,-54,-71,108,25);
  box(c,'#f1cb86',-51,-68,102,19);
  sign(c,'忍者学校','ACADEMY',0,-57,16,90);
  // Chalkboard: rows of attendance slips for the City's roll-call story.
  box(c,ink,-149,-48,59,46);
  box(c,cedar,-146,-45,53,40);
  box(c,'#214f4c',-144,-43,49,35);
  for (let k=0;k<4;k++) {
    const x=-141+k*12;
    box(c,paper,x,-39,8,21+(k%2)*4);
    box(c,'#b13025',x+3,-39,3,3);
    box(c,'#90634a',x+3,-34,2,11);
  }
}

// Curving balcony rails, laundry or hanging plants make individual towers
// easier to distinguish when following the lanes behind the market.
function balcony(c, r, rise, k) {
  const y = 50-rise;
  const span = r*.77;
  const rail = dy => Array.from({length:11}, (_,i) => [span*(i*.2-1), y+dy-.3*(i-5)**2]);
  if (rise>135 && k%2===0) {
    stroke(c,timber,2,rail(4));
    for (let i=-2; i<=2; i++) {
      const px=i*span*.31, py=y+4-i*i;
      const length = i===0 ? 23 : i===-1 ? 14 : 18;
      const tint=[paper,'#4e8184','#bd4a2d','#4e8184',paper][i+2];
      box(c,'#7031374f',px-2,py+5,13,length);
      box(c,tint,px-6,py,13,length);
      box(c,'#fff6b8a4',px-6,py,3,length);
      box(c,'#8a354464',px-6,py+length-4,13,2);
      box(c,ink,px-3,py-2,3,5);
    }
  } else {
    stroke(c,ink,7,rail(0));
    stroke(c,cedar,3,rail(0));
    for (const [x,v] of rail(0)) box(c,timber,x-1,v-12,3,13);
    stroke(c,ink,4,rail(-12));
    stroke(c,gold,1.5,rail(-13));
    for(const i of [-1,1]) {
      const x=span*.65*i;
      shrub(c,x,y-13,17,13+7*i+k);
      box(c,ink,x-11,y-7,22,6);
      box(c,cedar,x-10,y-6,20,3);
    }
  }
}

function home(c, w, h, k) {
  const scheme = [tiles.teal,tiles.ochre,tiles.blue,tiles.red,tiles.olive,tiles.plum][k%6];
  const r = Math.round(w*.46), rise=h+10+k%3*12;
  const walls = k%3===0 ? stucco : k%3===1 ?
    ['#694139','#ae6741','#f5bf7c','#ffe5ac','#fee09e'] :
    ['#3b3e50','#656b79','#b4c4ae','#f4e3b2','#ffe8a6'];
  const roofline = -rise-13;
  if (k%4===0) tank(c,-r*.55,roofline,23,51,metal);
  drum(c, r,-2,rise,15,walls,7);
  if (k%2===0) roundRoof(c,r+5,roofline,36,16,scheme,.25);
  else {
    roundRoof(c,r+4,roofline,14,15,scheme,.82);
    tank(c,0,roofline-14,r*.85,37,k%3 ? scheme : metal);
  }
  // External pipe carries hot spring water to the bath-side homes.
  const side=k%2 ? -1 : 1;
  stroke(c,ink,10,[[side*(r-8),-17],[side*(r-8),-rise*.58],[side*r*.6,-rise*.75],[side*r*.6,roofline+8]]);
  stroke(c,'#9b9d91',6,[[side*(r-8),-17],[side*(r-8),-rise*.58],[side*r*.6,-rise*.75],[side*r*.6,roofline+8]]);
  balcony(c,r,rise,k);
  const a=-side*(r*.64);
  lattice(c,a-9,-52,18,22,k%4===0);
  doors(c,0,-2,37,48,k%2===0);
  gable(c,63,-55,12,scheme);
  lantern(c,side*33,-36,k%4===2);
  shrub(c, -side*(r-17),-16,19,k*3+9);
}

const stalls = [
  ['団子', 'DANGO', tiles.red], ['茶屋', 'TEA', tiles.olive],
  ['道具', 'TOOLS', tiles.blue], ['花屋','FLOWERS',tiles.plum], ['甘味','SWEETS',tiles.ochre]
];

function stall(c,w,h,k) {
  const [jp,lat,roof]=stalls[k%stalls.length];
  const r=w/2-5, top=-Math.floor(h*.8);
  plaster(c,w-9,-top,'#eab16d',34+k);
  box(c,ink, -r+12,top+7,w-34,-top-30);
  for (let x=-r+17; x<r-16; x+=9) box(c,'#674141',x,top+12,4,-top-37);
  gable(c,w+2,top,27,roof);
  for (const x of [-r+6,r-6]) {
    pillar(c,x,-2,-top,9);
    lantern(c,x,top+30,k===2);
  }
  const slots = Math.max(4,Math.floor(w/25)), span=(w-39)/slots;
  for (let i=0;i<slots;i++) {
    const x=18-w/2+i*span;
    box(c,roof[1],x,top+4,span-1,24);
    box(c,roof[3],x+2,top+7,span-5,18+(i%3)*2);
    box(c,paper,x+3,top+20,span-6,2);
  }
  box(c,ink,-35,top-5,70,25);
  box(c,paper,-33,top-3,66,21);
  sign(c,jp,lat,0,top+8,17,61,roof[0]);
  box(c,ink,-r+18,-27,w-46,23);
  box(c,cedar,-r+21,-24,w-52,16);
  box(c,gold,-r+21,-24,w-52,3);
  for (let x=-r+31; x<r-24; x+=18) {
    if(k===0 || k===4) {
      box(c,paper,x-1,-43,2,16);
      for (let i=0;i<3;i++) oval(c,['#89ac4e','#ffdfa0','#f48279'][i],x,-31-i*5,4,3);
    } else if (k===3) {
      shrub(c,x,-37,12,x);
      oval(c,x%4 ? '#ff8b93' : '#f1c859',x,-41,4,4);
    } else {
      box(c,k===1 ? '#97b466' : '#65838e',x-6,-39,12,12);
      box(c,paper,x-4,-35,8,4);
      box(c,roof[1],x-7,-41,14,3);
    }
  }
  pot(c,r-8,0,12+k);
}

function bath(c,w) {
  const r = w/2;
  for (const [x,h] of [[85,99],[117,72]]) tank(c,x,-143,28,h,tiles.ochre);
  plaster(c,w-10,134,'#efbe79',71);
  for(const s of [-1,1]) {
    lattice(c,s*100-27,-102,54,67,true);
    for (const x of [51,r-13]) pillar(c,s*x,-4,120);
    lantern(c,s*57,-52);
    shrub(c,s*110,-24,31,42+s);
  }
  doors(c,0,-1,71,99,false);
  gable(c,w+6,-126,42,tiles.plum);
  gable(c,146,-87,27,tiles.red);
  for (let i=-1;i<2;i++) {
    box(c, ink, i*28-14,-78,29,59);
    box(c,'#1c697b',i*28-13,-76,26,54);
    box(c,paper,i*28-12,-29,24,3);
  }
  sign(c,'湯','BATH',0,-53,36,72,paper);
}

function practice(c,w,h) {
  box(c,'#67533d',-w/2,-h,w,h);
  for(let i=0;i<10;i++) box(c,i%2 ? '#c49057' : '#ac7144',-w/2+2,-h+2+i*(h-4)/10,w-4,(h-4)/10-1);
  for(const i of [-1,0,1]) {
    const x=i*56,y=i===0 ? -31 : -13;
    oval(c,'#51232f65',x+9,y,23,9);
    oval(c,ink,x,y,16,6);
    box(c,ink,x-16,y-71,32,72);
    for(const [u,w,color] of [[-14,28,timber],[-14,22,'#ac5934'],[-11,7,'#e28e43']]) {
      box(c,color,x+u,y-70,w,71);
    }
    for (let k=0;k<7;k++) {
      const u=x-12+k*4;
      box(c,'#5e362965',u,y-64+k%3*6,2,23);
      box(c,'#5e362996',u,y-16-k%3*5,1,16+k%3);
    }
    for(const [r,color] of [[16,ink],[14,gold],[10,cedar],[7,gold],[4,timber]]) {
      oval(c,color,x,y-71,r,r*.44);
    }
    box(c,timber,x-17,y-49,34,21);
    for (let k=0;k<4;k++) {
      box(c,'#f3d288',x-17,y-48+k*5,34,3);
      box(c,'#cb8f54',x+8,y-48+k*5,9,3);
    }
    stroke(c,timber,6,[[x-4,y-50],[x+8,y-27],[x+5,y-12]]);
    stroke(c,'#ffe6a5',3,[[x-4,y-50],[x+8,y-27],[x+5,y-12]]);
  }
}

function gate(c,b) {
  const r=b.w/2;
  if (b.kind !== 'gate') {
    plaster(c,b.w,81,'#d3995b',40);
    for(const x of [-r+8, r-9]) pillar(c,x,0,81,12);
    gable(c,b.w+3,-79,19,tiles.olive);
    if (b.id==='wall-west') {
      // Paper notices beneath the patrol wall's covered ledge.
      for (let i=0;i<3;i++) {
        const px=-17+i*19, py=-61+i%2*4;
        box(c,'#72313654',px+2,py+3,16,24);
        box(c,i===1 ? '#efc975' : paper,px,py,15,23);
        box(c,timber,px+3,py+4,9,2);
        for (const dx of [3,6,9]) box(c,'#925531',px+dx,py+8,1,7+dx%4);
        box(c,'#b73323',px+9,py+17,4,4);
      }
    }
    shrub(c,b.id==='wall-west' ? -r+17 : r-19,-12,25,11);
    return;
  }
  if (!b.opened) {
    box(c,ink,-r,-100,b.w,100);
    for (let x=-r+3; x<r-4;x+=13) {
      box(c,'#326654',x,-96,12,91);
      box(c,'#5f9774',x,-96,3,90);
    }
    for (const y of [-81,-21]) box(c,ink,-r,y,b.w,7);
    box(c,ink,-3,-100,6,96);
    for(const x of [-34,34]) {
      oval(c,'#b63628',x,-52,22,22);
      sign(c,x<0 ? '門' : '番',x<0 ? 'A':'B',x,-51,23,38,paper);
    }
  }
  for (const side of [-1,1]) {
    pillar(c, side*(r-9),0,115,16);
    lantern(c,side*(r-16),-84,b.opened);
  }
  gable(c,b.w+32,-108,24,tiles.teal);
}

function facade(c,b) {
  const { w,h,id }=b;
  if (id === 'office') office(c);
  else if (id === 'academy') academy(c);
  else if (id === 'ramen') ramen(c);
  else if (id === 'bath') bath(c,w);
  else if (id === 'training') practice(c,w,h);
  else if (id.startsWith('house-')) home(c,w,h,Number(id.slice(6)));
  else if (id.startsWith('shop-')) stall(c,w,h,Number(id.slice(5)));
  else gate(c,b);
}

// Keep at most one cropped sprite per building on each game canvas. A new
// mission snapshot can replace landmark objects without changing the art.
function drawStructure(c,b,height) {
  let facades = cache.get(c);
  if (!facades) {
    facades = new Map();
    cache.set(c,facades);
  }
  let asset = facades.get(b.id);
  if (!asset || asset.open !== b.opened || asset.w !== b.w || asset.h !== b.h) {
    const image = c.canvas?.ownerDocument?.createElement('canvas');
    if (!image) return facade(c,b);
    image.width = Math.ceil(b.w)+48;
    image.height = Math.ceil(height)+20;
    const surface = image.getContext('2d');
    if (!surface) return facade(c,b);
    surface.translate(Math.floor(image.width/2),height+8);
    facade(surface,b);
    asset = { image, open:b.opened, w:b.w, h:b.h };
    facades.set(b.id,asset);
  }
  c.drawImage(asset.image,-Math.floor(asset.image.width/2),-height-8);
}

function steam(c,x,y,time) {
  for (let i=0;i<4;i++) {
    const t=(time*.46+i*.25)%1;
    const dx=Math.cos(5*t+x)*4;
    c.save();
    c.globalAlpha *= (1-t)*.65;
    oval(c,'#fff6de',x+dx+t*9,y-t*31,3+t*7,4+t*8);
    c.restore();
  }
}

function footprint(c, id, w, h) {
  const r = w/2;
  if (id==='office' || id.startsWith('house-')) {
    // Match the projected shadow to the rounded lip of the plaster drum.
    const depth = id==='office' ? 26 : 15;
    const edge = [[-r,-h],[r,-h],[r+18,-h+23]];
    for (let i=0;i<=24;i++) {
      const t = Math.PI*i/24;
      edge.push([18+r*Math.cos(t), 12-depth+depth*Math.sin(t)]);
    }
    edge.push([-r,-depth]);
    poly(c,'#45253d43',edge);
    oval(c,'#49233365',0,2-depth,r,depth+2);
  } else {
    poly(c,'#45253d43',[[-r,-h],[r,-h],[r+19,-h+25],[r+22,15],[-r+24,15],[-r,0]]);
    box(c,'#49233365',-r,-h,w,h);
  }
}

export function drawLeafLandmark(ctx,district,landmark,time=0,{player,reducedMotion=false}={}) {
  const {id,x,y,w,h,opened}=landmark;
  if (id.startsWith('terrain-')) return;
  const height = id==='office' ? 270 : id==='bath' ? 254 : id==='academy' ? 196 :
    id.startsWith('house-') ? h+99 : id==='pass' ? 154 : id.startsWith('wall-') ? 116 : h+41;
  ctx.save();
  ctx.translate(x,y+FOOT);
  ctx.translate(0,h/2);
  // Preserve the footprint even when a tall façade becomes translucent.
  if (!opened) footprint(ctx,id,w,h);
  if (player && player.y<y) {
    // Ease occlusion in over the last few steps, without an animation timer.
    const distance = Math.max(0, Math.abs(player.x-x)-w/2, y+h/2-height-player.y);
    ctx.globalAlpha *= .36+.64*Math.min(1,distance/22);
  }
  drawStructure(ctx,landmark,height);
  const t=reducedMotion ? 0 : time;
  if (id==='ramen') {
    steam(ctx,15,-42,t);
    steam(ctx,44,-161,t+.4);
  }
  if (id==='bath') {
    steam(ctx,85,-244,t);
    steam(ctx,117,-216,t+.8);
  }
  ctx.restore();
}
