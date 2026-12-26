// Three public districts built around a sealed passage. The glass promenade,
// ration queues and maintenance galleries double back on different levels.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

function pavilion() {
  const gallery = [[180,245],[314,245],[406,153],[607,153],[725,271],[856,271],[915,212],
    [1073,212],[1172,311],[1326,311],[1431,206],[1589,206],[1628,245],[1740,245]];
  return {
    landmarks: [
      block('bay','plinth',952,45,1904,90),
      block('reception','stacks',851,438,283,150),
      block('dispenser','kiosk',530,409,192,185),
      block('bell','turbine',1171,435,176,154),
      block('east-bay','plinth',1456,426,258,174),
      block('pump','turbine',1282,172,140,126),
      block('ward','stacks',797,155,167,84),
      block('west-bay','plinth',259,413,219,159),
      block('valve','turbine',278,631,133,81),
      block('pharmacy','kiosk',600,918,248,112),
      block('booth','kiosk',1212,923,256,99),
      block('dock','turbine',323,928,104,75),
      block('atrium','plinth',1600,688,109,137),
      block('pier-a','turbine',1650,403,60,106),
      block('pass','gate',1740,403,114,42),
      block('pier-b','turbine',1830,403,60,106)
    ],
    paths: [
      path('aquarium',73,...gallery),
      path('lock',64,[1740,245],[1740,1040]),
      path('clinic',108,[71,560],[1190,560],[1302,610],[1442,610],[1492,560],[1740,560]),
      path('flood',60,[180,245],[130,245],[64,311],[64,488],[136,560]),
      path('quay',78,[136,560],[136,964],[212,1040],[1740,1040]),
      path('pier',72,[212,1040],[212,917],[317,812],[1740,812]),
      path('bronze',50,[406,153],[406,560],[406,812]),
      path('arches',66,[725,271],[667,329],[667,560]),
      path('ribs',60,[994,212],[1041,259],[1041,560]),
      path('surgery',53,[1326,311],[1291,346],[1291,605]),
      path('marble',99,[851,560],[851,714],[820,745],[820,1040]),
      path('sea-fan',63,[406,560],[549,703],[672,703],[714,745],[1045,745],[1096,694],[1220,694],[1302,610]),
      path('annex',57,[1442,610],[1442,812],[1442,1040]),
      path('stair',62,[406,812],[406,1040])
    ],
    sites: [site('A',1740,245,'Sas des grandes profondeurs','Deep pressure lock'),
      site('B',212,1040,'Quai des ambulances','Ambulance dock')],
    flow: run(...STREET_ROUTES.BioShock.slice(3),gallery[2],gallery[4],gallery[6],gallery[8],gallery[11])
  };
}

function forecourt() {
  const queue = [[180,245],[180,139],[364,139],[364,298],[650,298],[650,151],
    [1021,151],[1021,255],[1260,255],[1260,143],[1399,143],[1399,322],[1582,322],[1660,245],[1740,245]];
  return {
    landmarks: [
      block('cliff','plinth',909,38,1818,76),
      block('door','stacks',837,439,306,153),
      block('stores','kiosk',514,433,192,144),
      block('counter','kiosk',1168,434,181,173),
      block('shelter','stacks',477,176,119,99),
      block('cistern','turbine',1149,149,104,97),
      block('truck','turbine',1511,447,252,117),
      block('mesa','plinth',244,356,131,146),
      block('shade','kiosk',1620,665,117,127),
      block('bakery','kiosk',1213,913,315,87),
      block('wreck','turbine',573,913,245,88),
      block('radio','turbine',293,917,125,121),
      block('wall-a','stacks',89,584,66,167),
      block('pass','gate',180,584,108,52),
      block('wall-b','stacks',274,584,76,167),
      block('cargo','plinth',808,257,159,61)
    ],
    paths: [
      path('rations',66,...queue),
      path('siren',62,[180,139],[103,139],[103,397],[180,474],[180,754],[180,1040]),
      path('trade',76,[180,1040],[1740,1040],[1740,812],[1740,245]),
      path('intake',53,[364,298],[364,754],[180,754]),
      path('detour',51,[180,474],[364,474]),
      path('frontage',97,[364,566],[1537,566],[1610,526],[1740,526]),
      path('one',55,[650,298],[650,566],[650,736]),
      path('two',60,[1021,255],[1033,267],[1033,738]),
      path('filter',58,[1260,255],[1339,334],[1339,566]),
      path('service',59,[1442,566],[1442,1040]),
      path('haulage',78,[180,812],[529,812],[605,736],[1091,736],[1167,812],[1740,812]),
      path('apron',76,[837,566],[837,720],[820,737],[820,1040]),
      path('motor-pool',73,[529,812],[389,812],[389,1040])
    ],
    sites: [site('A',180,245,'Guérite du puits','Shaft sentry post'),
      site('B',1740,1040,'Convoi de secours','Relief convoy')],
    flow: run(...STREET_ROUTES.Fallout.slice(3),queue[3],queue[5],queue[6],queue[8],queue[11])
  };
}

function chambers() {
  const drops = [[180,245],[425,245],[425,114],[705,114],[705,265],[932,265],[932,148],
    [1134,148],[1134,305],[1300,305],[1300,189],[1570,189],[1570,245],[1740,245]];
  return {
    landmarks: [
      block('gantry','stacks',833,435,240,158),
      block('iris','kiosk',524,402,172,205),
      block('receiver','kiosk',1157,432,185,158),
      block('piston','turbine',570,223,86,86),
      block('glass','stacks',816,135,125,138),
      block('north-pit','plinth',1214,200,76,122),
      block('west-pit','plinth',271,426,212,214),
      block('east-pit','plinth',1468,415,238,172),
      block('lower-pit','plinth',1175,915,295,99),
      block('shaft','plinth',572,913,194,106),
      block('lift','stacks',266,896,158,118),
      block('sensor','turbine',1561,667,119,116),
      block('rail','stacks',1650,373,61,163),
      block('pass','gate',1740,373,109,48),
      block('duct','stacks',1830,373,67,163)
    ],
    paths: [
      path('drop',66,...drops),
      path('rail-link',67,[1740,245],[1740,1040],[180,1040]),
      path('first-lift',69,[180,245],[90,245],[90,1040],[180,1040]),
      path('first-chamber',68,[425,245],[406,264],[406,1040]),
      path('conveyor',84,[90,583],[652,583],[652,563],[1456,563],[1456,524],[1740,524]),
      path('orange',57,[705,265],[652,265],[652,749]),
      path('blue',57,[932,265],[1017,265],[1017,749]),
      path('paired',65,[1300,305],[1300,563]),
      path('test-b',70,[1456,563],[1456,1040]),
      path('test-a',76,[820,563],[820,1040]),
      path('fork',58,[820,749],[541,749],[541,812]),
      path('flood',65,[820,749],[1184,749],[1184,812]),
      path('hatch',75,[90,812],[1740,812]),
      path('observation',47,[1740,524],[1654,524],[1654,812])
    ],
    sites: [site('A',1740,245,'Chambre des capteurs','Sensor chamber'),
      site('B',180,1040,'Ascenseur d’essai','Test elevator')],
    flow: run(...STREET_ROUTES.Portal.slice(3),drops[1],drops[3],drops[5],drops[7],drops[9])
  };
}

// Floors are painted once, so seams and wear can be placed at world scale.
// Store every wall at its native pixel size. Only a handful of signals,
// particles and reflections need per-frame work.
const tau = Math.PI * 2;
const ink = '#091522', salt = '#ffeab5', bronze = '#b57343', gold = '#ffc967';
const ice = '#72f9e3', coral = '#ff746e', rust = '#7a4231', sand = '#c99f67';
const blue = '#35dfff', orange = '#ff9437', white = '#eaf5fa', steel = '#49576a';
const round = Math.round;
function box(c,x,y,w,h,color) {
  c.fillStyle=color;
  c.fillRect(round(x),round(y),round(w),round(h));
}
function disc(c,x,y,rx,ry,fill,stroke,width=2) {
  c.beginPath(); c.ellipse(x,y,rx,ry,0,0,tau);
  if(fill) { c.fillStyle=fill; c.fill(); }
  if(stroke) { c.strokeStyle=stroke; c.lineWidth=width; c.stroke(); }
}
function line(c,points,color,width=0) {
  c.beginPath();
  for(const [x,y] of points) c.lineTo(x,y);
  if(width) { c.strokeStyle=color; c.lineWidth=width; c.stroke(); }
  else { c.fillStyle=color; c.fill(); }
}
function strip(c,x,y,w,h,colors,horizontal=false) {
  const g=c.createLinearGradient(x,y,x+(horizontal?w:0),y+(horizontal?0:h));
  colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));
  box(c,x,y,w,h,g);
}
function flare(c,x,y,r,color) {
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,color);
  g.addColorStop(1,color.slice(0,7)+'00');
  box(c,x-r,y-r,2*r,2*r,g);
}
function noise(seed) {
  let n=seed;
  return ()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
}
function trace(c,layout,borders) {
  c.lineCap=c.lineJoin='round';
  for(const [color,add] of borders) {
    for(const p of layout.paths) line(c,p.points,color,p.width+add);
  }
  c.lineCap='butt';
}
function intervals(c,layout,draw) {
  for(const p of layout.paths) {
    for(let i=1;i<p.points.length;i++) {
      const [x,y]=p.points[i-1],[u,v]=p.points[i];
      const length=Math.hypot(u-x,v-y);
      if(length<28) continue;
      c.save(); c.translate(x,y); c.rotate(Math.atan2(v-y,u-x));
      draw(c,length,p.width/2,p.id);
      c.restore();
    }
  }
}

function painted(draw) {
  const surfaces=new WeakMap();
  return (ctx,room,b,time,{player}={})=>{
    if(b.kind==='plinth') return;
    let sheets=surfaces.get(ctx);
    if(!sheets) {
      sheets=new Map();surfaces.set(ctx,sheets);
    }
    const key=b.opened?'open':b.id;
    const top=292,mid=Math.ceil(b.w/2)+58;
    let tile=sheets.get(key);
    if(!tile && ctx.canvas?.ownerDocument) {
      const layer=ctx.canvas.ownerDocument.createElement('canvas');
      layer.width=2*mid; layer.height=top+60;
      const brush=layer.getContext('2d');
      if(brush) {
        brush.translate(mid,top);
        draw(brush,b);
        tile=layer;
        sheets.set(key,tile);
      }
    }
    ctx.save();ctx.translate(b.x,b.y+FOOT+b.h/2);
    if(!b.opened) disc(ctx,3,-7,b.w*.54,18,'#03091689');
    if(player && player.y<b.y && player.y>b.y-235 && Math.abs(player.x-b.x)<b.w/2+18) ctx.globalAlpha*=.35;
    if(tile) ctx.drawImage(tile,-mid,-top);
    else draw(ctx,b);
    ctx.restore();
  };
}

// Rapture. The seabed, city silhouettes, shoals and bubbles are visible
// through the same five panes that form the edges of the walkable deck.
function ocean(c,b) {
  const {w,h}=b, left=-w/2, top=-h/2;
  const rand=noise(b.x);
  c.save();
  c.translate(b.x,b.y);
  c.beginPath(); c.rect(left,top,w,h); c.clip();
  strip(c,left,top,w,h,['#1599a9','#0d5773','#0e2445','#090e24']);
  for(let x=left;x<w/2;x+=46) {
    line(c,[[x,top],[x+24,top],[x-10,h/2],[x-98,h/2]],'#90f7e217');
  }
  for(const layer of [0,1]) {
    for(let x=left;x<w/2;x+=11+rand()*22) {
      const y=round((.13+rand()*.32-layer*.08)*h);
      const tower=layer?'#0c2940':'#154959';
      box(c,x,y-36,24,h,tower);
      box(c,x+3,y-48,18,14,tower);
      box(c,x+7,y-56,10,10,tower);
      box(c,x+11,y-77,2,23,tower);
      for(let j=0;j<12;j++) {
        const u=x+3+(j%3)*7;
        if(rand()<.6) box(c,u,y-32+Math.floor(j/3)*8,3,5,rand()<.6?'#5e9f88':'#acaa64');
      }
    }
  }
  for(let i=0;i<w/12;i++) {
    const x=left+rand()*w,y=top+rand()*h;
    box(c,x,y,4,2,'#acfff8a0');
  }
  for(let x=left+7;x<w/2;x+=92) {
    line(c,[[x+22,top],[x+34,top],[x-1,h/2],[x-23,h/2]],'#b2fff515');
    box(c,x-4,top,9,h,ink);
    box(c,x,top,3,h,'#987850');
  }
  for(const s of [-1,1]) {
    box(c,left,s<0?top:h/2-9,w,9,ink);
    box(c,left,s<0?top+2:h/2-5,w,3,bronze);
    box(c,s<0?left:w/2-9,top,9,h,ink);
    box(c,s<0?left+2:w/2-5,top,3,h,bronze);
  }
  c.restore();
}
function fan(c,x,y,r) {
  c.save(); c.translate(x,y);
  for(let i=-6;i<=6;i++) {
    const a=i*.207;
    const radius=r*(1-.09*(Math.abs(i)%3));
    const pt=t=>[Math.sin(t)*radius,-Math.cos(t)*radius];
    const wedge=[[0,0],pt(a-.099),pt(a),pt(a+.099),[0,0]];
    line(c,wedge,i%2?'#9c503a':'#166575');
    line(c,wedge,gold,2);
    line(c,[[0,0],pt(a)],i%2?salt:ice,1.5);
  }
  c.restore();
}
function brassPort(c,x,y,r,light) {
  disc(c,x,y,r,r,'#221b2c',ink,5);
  disc(c,x,y,r-2,r-2,'#7d472f',gold,3);
  disc(c,x,y,r*.78,r*.78,'#0e344b',ink,4);
  disc(c,x,y,r*.68,r*.68,'#116172',light,2);
  disc(c,x-r*.21,y-r*.27,r*.33,r*.27,'#70fff68a');
  for(let i=0;i<12;i++) {
    const a=i*tau/12;
    disc(c,x+Math.cos(a)*r*.9,y+Math.sin(a)*r*.9,1.6,1.6,salt);
  }
}
function raptureGround(c,d,layout) {
  const rand=noise(1756);
  c.save();strip(c,0,0,d.worldW,d.worldH,['#05162e','#0f4449','#0c233c']);
  c.translate(0,FOOT);
  for(let y=-40;y<d.worldH;y+=32) {
    for(let x=0;x<d.worldW+40;x+=64) {
      const u=x+((y+40)%64===0?0:32);
      const cell=[[u-31,y],[u,y-15],[u+31,y],[u,y+15]];
      line(c,cell,rand()<.42?'#144152':'#123444');
      line(c,[cell[0],cell[1],cell[2]],'#26706d',1);
      if(rand()<.12) line(c,[[u-3,y],[u,y-2],[u+3,y],[u,y+2]],'#c8ac72');
    }
  }
  trace(c,layout,[[ink,17],[bronze,11],[gold,6],[ink,3],['#264658',0],['#1b303f',-18],['#6f4444',-22]]);
  intervals(c,layout,(ctx,n,r)=>{
    for(let u=39;u<n-18;u+=68) {
      for(const s of [-1,1]) {
        const v=s*(r-6);
        box(ctx,u-10,v-2,20,5,ink);
        box(ctx,u-6,v-1,12,2,ice);
      }
      line(ctx,[[u-9,0],[u,-5],[u+9,0],[u,5],[u-9,0]],'#c9885b',2);
    }
  });
  for(const [x,y,r] of [[820,750,119],[851,560,58],[412,560,55],[1291,603,49],[1740,812,56]]) {
    c.save(); c.translate(x,y); c.scale(1,.68);
    disc(c,0,0,r,r,'#11354b',ink,10);
    disc(c,0,0,r-2,r-2,null,gold,4);
    for(let i=0;i<12;i++) {
      line(c,[[-r*.23,-r*.68],[0,-r*.9],[r*.23,-r*.68],[0,-r*.26]],i%2?'#23838a':'#8c4c36');
      line(c,[[0,-r*.31],[0,-r*.83]],gold,2);
      c.rotate(tau/12);
    }
    disc(c,0,0,r*.39,r*.39,ink,bronze,4);
    disc(c,0,0,r*.31,r*.31,'#25505e',ice,2);
    box(c,-r*.06,-r*.2,r*.12,r*.4,gold);
    box(c,-r*.2,-r*.06,r*.4,r*.12,gold);
    c.restore();
  }
  for(const b of layout.landmarks) {
    if(b.id.startsWith('outer-')) continue;
    if(b.kind==='plinth') { ocean(c,b); continue; }
    flare(c,b.x,b.y,b.w*.8,'#070d24d9');
    const y=b.y+b.h/2;
    for(let i=0;i<32;i++) {
      const px=b.x+(rand()-.5)*b.w, py=y+rand()*55;
      box(c,px,py,rand()*13+2,1.8,i%3?'#91ffd448':'#faaa5e5e');
    }
    flare(c,b.x,y,b.w*.5,'#36f5cd55');
  }
  c.restore();
}
function decoPost(c,x,y,h) {
  box(c,x-10,y-h,20,h,ink);
  strip(c,x-7,y-h,14,h,['#633937',gold,'#925033','#451b29'],true);
  box(c,x-2,y-h+5,4,h-16,'#286470');
  box(c,x-1,y-h+6,2,h-18,ice);
  for(const j of [y-h,y-14,y-7]) {
    box(c,x-11,j,22,6,ink); box(c,x-10,j,20,3,gold);
  }
}
function lamp(c,x,y,w,h,color) {
  box(c,x-w/2-4,y-h-5,w+8,h+10,ink);
  box(c,x-w/2-1,y-h-1,w+2,h+2,bronze);
  box(c,x-w/2+2,y-h+1,w-4,h-2,color);
  box(c,x-1,y-h+1,2,h-2,'#2c303f');
  for(let z=8;z<h;z+=14) box(c,x-w/2,y-z,w,2,'#3e2f32');
}
function marquee(c,r,h) {
  for(let i=0;i<3;i++) {
    box(c,-r+i*7,-h-9*i,2*r-i*14,12,ink);
    box(c,-r+2+i*7,-h-9*i+1,2*r-i*14-4,4,bronze);
    box(c,-r+2+i*7,-h-9*i+1,2*r-i*14-4,1,salt);
  }
  for(let x=-r+6;x<r-3;x+=9) box(c,x,-h+6,4,3,gold);
}
function ward(c,b) {
  const r=b.w/2-4, main=b.id==='reception', h=main?157:100;
  const lit=b.id==='dispenser'||b.id==='booth'?ice:salt;
  box(c,-r,-h,2*r,h,ink);
  strip(c,-r+2,-h,2*r-4,h-6,['#217480','#0e3c4c','#07162b']);
  for(let x=-r+16;x<r-5;x+=22) lamp(c,x,-25,17,h-53,lit);
  for(let i=0;i<3;i++) box(c,-r,-8-i*5,r*2,3,i%2?gold:bronze);
  if(main) fan(c,0,-h,104);
  marquee(c,r+6,h);
  if(b.id==='dispenser') {
    for(const s of [-1,1]) {
      decoPost(c,s*(r-15),-24,109);
      line(c,[[s*(r-15),-136],[s*46,-136],[s*33,-111]],bronze,4);
      brassPort(c,s*(r-15),-134,13,ice);
    }
  }
  if(b.id==='pharmacy') fan(c,0,-103,57);
  for(const s of [-1,1]) {
    const x=(r-16)*s;
    decoPost(c,x,-2,h+18);
    if(main) {
      box(c,x-20,-202,40,59,ink);
      for(let i=-1;i<=1;i++) {
        box(c,x+i*11-4,-212+Math.abs(i)*16,8,56,bronze);
        box(c,x+i*11-2,-210+Math.abs(i)*16,4,53,ice);
      }
      decoPost(c,s*75,-17,140);
      if(s>0) marquee(c,56,105);
    }
  }
  const span=main?43:29;
  box(c,-span-4,-h*.64,2*span+8,h*.64,ink);
  for(const s of [-1,1]) {
    const x=s*span*.48;
    lamp(c,x,-14,span-5,h*.47,ice);
    box(c,x-span*.5+4,-28,span-8,16,'#1b575a');
  }
  for(let i=0;i<4;i++) {
    box(c,-span-i*3,-12+i*4,2*span+6*i,4,ink);
    box(c,-span-i*3,-12+i*4,2*span+6*i,2,'#bb9067');
  }
  brassPort(c,0,-h+3,main?43:27,lit);
  c.save();
  c.translate(0,-h+3);
  const a=main?1:.6;
  c.scale(a,a);
  const pulse=[[-25,0],[-13,0],[-7,-9],[0,17],[8,-18],[14,0],[25,0]];
  line(c,pulse,ink,10);
  line(c,pulse,coral,6);
  line(c,pulse,salt,2);
  c.restore();
  flare(c,0,-h+3,main?68:42,'#ff746e75');
}
function raptureWall(c,b) {
  if(b.id==='pass') {
    for(const s of [-1,1]) {
      decoPost(c,48*s,0,87);
      brassPort(c,48*s,-84,13,b.opened?ice:coral);
      if(!b.opened) {
        line(c,[[s*46,-51],[0,-12],[s*46,-18]],gold);
        line(c,[[s*46,-34],[0,-4]],bronze,7);
      }
    }
    if(!b.opened) brassPort(c,0,-35,26,coral);
  } else if(b.kind==='turbine') {
    const r=Math.min(68,b.w*.41), sub=b.id==='bell';
    if(sub) {
      for(const s of [-1,1]) decoPost(c,s*72,0,158);
      marquee(c,86,152);
      line(c,[[0,-156],[0,-103]],bronze,12);
    } else decoPost(c,0,0,102);
    for(let i=0;i<4;i++) {
      box(c,-r-6,-6-6*i,r*2+12,6,ink);box(c,-r-5,-6-6*i,r*2+10,3,bronze);
    }
    const east=b.id==='pier-b';
    brassPort(c,0,-r-14,r,sub||east?ice:gold);
    if(east) {
      // The east pillar carries a pressure dial above the waterline.
      marquee(c,26,110);
      disc(c,0,-91,20,20,ink,bronze,4);
      disc(c,0,-91,16,16,salt,gold);
      for(let j=-3;j<=3;j++){
        const a=j*.48;
        disc(c,13*Math.sin(a),-91-13*Math.cos(a),1.5,1.5,j>1?coral:ink);
      }
      line(c,[[0,-88],[9,-99]],'#ad3436',3);
      disc(c,0,-88,3,3,ink);
    }
    if(sub) {
      for(const sign of [-1,1]) lamp(c,sign*58,-69,15,27,gold);
      flare(c,0,-80,70,'#57fff54d');
    }
  } else ward(c,b);
}
function currents(c,d,layout,t,{reducedMotion}={}) {
  if(reducedMotion) t=0;
  c.save(); c.translate(0,FOOT);
  for(const b of layout.landmarks) {
    if(b.kind!=='plinth'||b.id.startsWith('outer-')) continue;
    const y=b.y-b.h/2;
    for(let i=0;i<b.w/22;i++) {
      const x=b.x+(i*83%(b.w-16))-b.w/2+8;
      disc(c,x+Math.cos(t+i)*4,y+7+(b.h-15)-(t*(10+i%6)+i*13)%(b.h-15),2+i%3,2+i%3,null,'#a8ffe691',1.5);
    }
    for(let i=0;i<b.w/48;i++) {
      const x=b.x-b.w/2+15+(i*36+t*17)%(b.w-35), v=y+17+((i*41)%(b.h-36));
      disc(c,x,v,7,3,'#102840');
      line(c,[[x-5,v],[x-11,v-4],[x-11,v+4]],'#102840');
    }
  }
  c.restore();
}

// Fallout. A broken approach road crosses the queue at two points. The
// dust and concrete wear are seeded by world coordinates, not game time.
function shale(c,x,y,w,h,rand) {
  const shape=[[x-w*.5,y+h*.17],[x-w*.3,y-h*.39],[x+w*.15,y-h*.5],
    [x+w*.45,y-h*.31],[x+w*.5,y+h*.2],[x+w*.22,y+h*.48],[x-w*.24,y+h*.42]];
  line(c,shape,'#563731');
  line(c,[shape[0],shape[1],shape[2],shape[3],[x+w*.1,y+h*.16],[x-w*.31,y+h*.21]],'#a26944');
  line(c,[shape[1],shape[2],shape[3],[x+w*.18,y-h*.1],[x-w*.24,y-h*.18]],rand()>.42?'#dea873':'#c88650');
  line(c,[shape[3],shape[4],shape[5],[x+w*.1,y+h*.16]],'#724033');
}
function wastes(c,d,layout) {
  const rand=noise(3324);
  c.save();
  strip(c,0,0,d.worldW,d.worldH,['#834634','#bea16e','#be8556','#845742']);
  c.translate(0,FOOT);
  for(let i=0;i<740;i++) {
    const x=rand()*d.worldW,y=rand()*d.worldH;
    const brush=rand()>.5?'#41202a28':'#fcec9a29';
    for(let n=0;n<11;n++) box(c,x+rand()*74,y+rand()*54,2+rand()*66,1+rand()*6,brush);
    if(i%4===0) shale(c,x,y,17+33*rand(),13+25*rand(),rand);
  }
  trace(c,layout,[['#54332d',14],['#94704f',9],['#d09453',4],['#645347',0],['#494242',-8]]);
  intervals(c,layout,(ctx,n,r,id)=>{
    for(let u=22;u<n-21;u+=38) {
      if(id==='rations'||id==='one'||id==='two') {
        line(ctx,[[u-9,-10],[u+2,0],[u-9,10]],'#d6a454',4);
        for(const s of [-1,1]) box(ctx,u,r*s*.73,18,3,'#ebd9aaad');
      } else {
        for(const s of [-1,1]) {
          box(ctx,u,s*4,24,2,'#d7ad72a4');
          box(ctx,u+rand()*8,s*r*.61,32,5,'#2d242e5e');
          box(ctx,u+rand()*8,s*r*.61+5,23,2,'#2d242e5e');
        }
      }
      if(rand()<.4) line(c,[[u,-r],[u+7,-r+20],[u+4,-r+26],[u+9,4],[u+3,r-10]],'#120d2182',2);
    }
  });
  for(const [x,y,w] of [[820,737,115],[837,563,80],[364,299,48],[389,812,55],[1442,812,50]]) {
    disc(c,x,y,w,w*.69,'#504649','#322e39',8);
    disc(c,x,y,w-6,w*.69-5,null,'#d4a557',4);
    for(let i=0;i<16;i++) {
      const t=i*tau/16;
      box(c,x+(w-13)*Math.cos(t)-3,y+(w-13)*.69*Math.sin(t)-2,7,5,'#242433');
    }
    for(let i=0;i<3;i++) {
      c.save();c.translate(x,y);c.scale(1,.69);c.rotate(i*tau/3);
      c.beginPath();c.arc(0,0,w*.53,-.55,.55); c.lineTo(w*.14,0);c.fillStyle='#ca995b';c.fill();
      c.restore();
    }
    disc(c,x,y,w*.155,w*.115,'#daad61','#4c4040',4);
  }
  for(const b of layout.landmarks) {
    if(b.id.startsWith('outer-')) continue;
    if(b.kind==='plinth') {
      box(c,b.x-b.w*.5,b.y-b.h*.5,b.w,b.h,'#654030');
      for(let y=-b.h*.5;y<b.h*.5;y+=34) for(let x=-b.w*.5;x<b.w*.5;x+=58) {
        shale(c,b.x+x+25,b.y+y+8,54+rand()*36,42+rand()*27,rand);
      }
    } else {
      flare(c,b.x,b.y+b.h*.4,b.w*.7,'#311620ed');
      for(let i=0;i<11;i++) shale(c,b.x+(rand()-.5)*b.w,b.y+b.h*.4+rand()*17,7+rand()*21,7+rand()*14,rand);
    }
  }
  for(let i=0;i<29000;i++) {
    const x=rand()*d.worldW,y=rand()*d.worldH;
    box(c,x,y,1+rand()*9,1+rand()*2,rand()>.4?'#36182a3b':'#fdda9252');
  }
  c.restore();
}
function hazard(c,x,y,w,h) {
  box(c,x-2,y-2,w+4,h+4,ink);box(c,x,y,w,h,'#dc9f40');
  for(let n=x;n<x+w-h-6;n+=17) {
    line(c,[[n,y+h],[n+h,y],[n+h+7,y],[n+7,y+h]],'#272533');
  }
}
function cogDoor(c,x,y,r) {
  c.save(); c.translate(x,y);
  const dark='#282733';
  for(let i=0;i<13;i++) {
    box(c,-r*.19,-r*1.14,r*.38,r*.39,ink);
    box(c,-r*.16,3-r*1.14,r*.32,r*.31,'#69554d');
    box(c,-r*.16,3-r*1.14,r*.32,r*.047,'#c29c72');
    box(c,-r*.11,4-r*1.07,r*.22,r*.06,'#473c40');
    c.rotate(tau/13);
  }
  disc(c,0,0,r*.98,r*.98,'#8a6855',ink,3);
  disc(c,0,0,r*.9,r*.9,dark,sand,3);
  for(let i=0;i<24;i++) {
    box(c,-3,-r*.89,6,6,ink);
    box(c,-2,1-r*.89,4,3,'#c99e71');
    c.rotate(tau/24);
  }
  disc(c,0,0,r*.76,r*.76,'#775447','#b68045',6);
  for(let i=0;i<6;i++) {
    box(c,-r*.095,-r*.73,r*.19,r*.48,dark);
    box(c,-r*.066,-r*.73,r*.132,r*.41,'#ac7855');
    box(c,-r*.065,-r*.73,r*.05,r*.42,'#e7bf81');
    c.rotate(tau/6);
  }
  disc(c,0,0,r*.46,r*.46,'#243846',ink,5);
  disc(c,0,0,r*.35,r*.35,'#385768',gold,4);
  for(let i=0;i<3;i++) {
    box(c,-r*.2,-r*.18,r*.4,r*.05,gold);
    c.rotate(tau/3);
  }
  disc(c,0,0,r*.07,r*.07,'#ffb04b');
  c.restore();
}
function shelter(c,b) {
  const rand=noise(b.x), r=b.w/2;
  const h=b.id==='door'?174:97;
  const main=b.id==='door';
  const base=[[-r,-4],[-r,-h*.64],[-r*.67,-h],[r*.67,-h],[r,-h*.64],[r,-4]];
  line(c,base,ink);
  line(c,[base[0],base[1],base[2],base[3],base[4]],'#a48364',7);
  for(const s of [-1,1]) {
    const x=s*(r-20);
    strip(c,x-19,-h*.62,38,h*.61,['#2d2e36','#9f856e','#513f39'],true);
    box(c,x-15,-h*.65,30,7,'#d6a077');
    hazard(c,x-17,-27,34,11);
    for(let j=0;j<4;j++) {
      box(c,x-13,-h*.52+j*h*.061,26,4,'#352e35');
    }
    if(main) {
      const frame=[[s*129,-32],[s*128,-113],[s*96,-140],[s*82,-140]];
      line(c,frame,ink,18);
      line(c,frame,'#9b5531',13);
      line(c,frame,'#d18a4a',3);
      box(c,x-10,-131,20,12,'#722c2b');
      box(c,x-8,-132,16,6,'#ff6458');
      flare(c,x,-130,29,'#f4512c9c');
    }
  }
  if(main) {
    cogDoor(c,0,-94,83);
    for(let i=0;i<5;i++) {
      box(c,-64-i*5,-17+4*i,128+10*i,5,ink);
      box(c,-64-i*5,-17+4*i,128+10*i,2,'#9a735e');
    }
    strip(c,-64,-211,128,26,['#654936','#dda75f','#a56844']);
    hazard(c,-60,-207,120,14);
    for(let i=0;i<45;i++) box(c,-60+rand()*114,-209+rand()*21,4,3,'#51342882');
  } else {
    strip(c,-r+7,-63,2*r-14,57,['#484242','#ab7f52','#4a3938']);
    for(let x=14-r;x<r-22;x+=18) {
      box(c,x,-55,13,35,ink);
      box(c,x+3,-53,7,28,'#cc9b58');
      box(c,x,-46,13,4,ink);
    }
    hazard(c,-r+6,-18,2*r-12,11);
  }
}
function vendor(c,b) {
  const r=b.w/2, rand=noise(b.x);
  const color=b.id==='counter'?'#44748d':b.id==='bakery'?'#9c5e3b':'#596256';
  for(const s of [-1,1]) {
    box(c,s*(r-12)-8,-96,16,92,ink);box(c,s*(r-12)-4,-95,6,88,'#bb8760');
  }
  box(c,5-r,-89,b.w-10,81,'#272738');
  box(c,9-r,-82,b.w-18,62,'#443634');
  for(let y=-65;y<-20;y+=24) {
    box(c,12-r,y,b.w-24,5,'#9a6d4e');
    for(let x=16-r;x<r-26;x+=15) {
      if(rand()<.24) continue;
      const h=7+rand()*12;
      box(c,x,y-h,11,h,rand()<.5?'#7b8958':'#cb9558');
      box(c,x+2,y-h+1,7,3,salt);
      box(c,x+1,y-6,9,2,rand()<.5?'#973e33':steel);
    }
  }
  for(let y=-5;y>=-30;y-=24) box(c,-r,y,b.w,6,ink);
  strip(c,3-r,-28,b.w-6,22,[sand,color,'#233243']);
  for(let i=0;i<10;i++) {
    const x=-r+i*b.w/10, w=b.w/10;
    line(c,[[x+5,-112],[x+w+5,-112],[x+w,-79],[x,-79]],i%2?color:'#d2a967');
    box(c,x,-79,w,6+rand()*10,i%2?'#3c4755':'#865739');
    box(c,x,-82,w,2,'#ffe18455');
  }
  if(b.id==='stores') {
    for(let i=0;i<3;i++) {
      const x=-r+i*26, y=-8-i*4;
      box(c,x,y-32,29,33,ink);
      box(c,x+2,y-30,25,29,'#794830');
      line(c,[[x+2,y-4],[x+26,y-28]],sand,3);
      for(const u of [y-30,y-5]) box(c,x+2,u,25,3,bronze);
    }
    const mast=r-26;
    box(c,mast,-163,4,91,ink);
    box(c,mast+1,-163,1,86,sand);
    line(c,[[mast,-159],[mast-28,-157],[mast-52,-164],[mast-57,-144],[mast-29,-138],[mast,-140]],'#953832');
    line(c,[[mast,-154],[mast-32,-152],[mast-53,-158]],'#efa561',3);
  }
  if(b.id==='counter') {
    box(c,-58,-135,116,29,ink);box(c,-54,-132,108,23,'#2d5664');
    for(let i=-1;i<=1;i++) {
      const x=i*31;
      box(c,x-8,-125,16,11,gold);box(c,x-5,-122,10,5,'#713433');
    }
  }
}
function wreck(c,r,truck) {
  const tint=truck?'#727659':'#a54b37';
  for(const s of [-1,1]) {
    const x=s*r*.66;
    disc(c,x,-22,24,20,'#252231',ink,4);
    disc(c,x,-22,12,10,rust,'#d88b51');
    disc(c,x,-22,6,5,ink);
  }
  strip(c,-r+3,-62,r*2-6,31,[sand,tint,tint,'#422a31']);
  box(c,6-r,-28,2*r-12,6,ink);
  box(c,-r*.61,-91,r*.96,32,tint);
  for(let i=0;i<2;i++) {
    const x=r*(-.55+.45*i);
    box(c,x,-86,r*.38,21,ink);
    line(c,[[x+1,-85],[x+r*.17,-85],[x+5,-66],[x,-66]],'#5a6868');
    line(c,[[x+r*.3,-86],[x+9,-78],[x+r*.19,-73],[x+9,-65]],'#9ba28d',1);
  }
  box(c,-r*.56,-94,r*.88,4,'#d5a96f');
  for(let j=0;j<6;j++) box(c,r-51,-55+j*4,23,2,ink);
  for(let j=0;j<5;j++) box(c,r-16,-54+j*5,10,4,j%2?'#dc5c3c':salt);
  if(truck) {
    box(c,6-r,-113,61,58,'#544034');
    for(let j=0;j<6;j++) box(c,9-r,-110+j*9,55,6,'#96724e');
    line(c,[[10-r,-109],[61-r,-60]],'#c5a35b',6);
  }
}
function desertWall(c,b) {
  const r=b.w/2;
  if(b.id==='pass') {
    for(const s of [-1,1]) {
      box(c,s*47-6,-65,12,65,ink);
      box(c,s*47-4,-67,8,7,b.opened?'#c2ff7a':'#ff6231');
    }
    if(!b.opened) {
      hazard(c,-51,-47,102,13);
      hazard(c,-51,-20,102,10);
      cogDoor(c,0,-35,19);
    }
  } else if(b.kind==='stacks') shelter(c,b);
  else if(b.kind==='kiosk') vendor(c,b);
  else if(b.id==='wreck'||b.id==='truck') wreck(c,r,b.id==='truck');
  else {
    for(let i=-1;i<=1;i+=2) {
      box(c,i*27-5,-88,10,88,ink);box(c,i*27,-88,3,88,sand);
      line(c,[[i*27,-56],[-i*27,-8]],'#5a4041',5);
    }
    if(b.id==='radio') {
      for(let y=-152;y<-39;y+=18) {
        const w=(y+185)*.48;
        box(c,-w,y,w*2,4,ink);
      }
      box(c,-6,-180,12,158,ink); box(c,-3,-181,6,166,sand);
      disc(c,0,-181,6,6,'#ff7b37');
    } else {
      strip(c,-r,-118,b.w,84,['#54383b','#ae6941','#dd9857','#6b4640','#382c38'],true);
      disc(c,0,-118,r,16,'#ba8359',ink,4);
      for(const y of [-96,-51,-36]) {
        box(c,-r-4,y,b.w+8,8,ink);box(c,-r-4,y,b.w+8,4,sand);
      }
    }
  }
}
function dust(c,d,layout,t,{reducedMotion}={}) {
  if(reducedMotion) t=0;
  c.save();
  for(let i=0;i<165;i++) {
    const x=(i*943+t*(23+i%9))%d.worldW, y=i*131%d.worldH+7*Math.sin(t+i);
    box(c,x,y,3+i%9,2,'#fbd08a71');
  }
  const station=layout.landmarks.find(item=>item.id==='radio');
  if(station) flare(c,station.x,station.y+FOOT+station.h*.5-181,28+7*Math.sin(5*t),'#ff711f93');
  c.restore();
}

// Aperture. The bottom of each well narrows towards a vanishing point
// below the floor. Moving panels stop at the edge of the impassable void.
function well(c,b) {
  const x=b.x-b.w/2,y=b.y-b.h/2;
  c.save(); c.translate(x,y);
  strip(c,0,0,b.w,b.h,['#536373','#193145',ink]);
  for(let i=0;i<8;i++) {
    const s=.80**i,w=s*b.w,h=s*b.h,left=(b.w-w)/2,top=(b.h-h)*.68;
    box(c,left,top,w,h,'#03081544');
    box(c,left,top,w,2,'#0d1622');
    for(const n of [.22,.78]) box(c,left+n*w-6*s,top,12*s,2,i%2?steel:blue);
    box(c,left,top,4,h,'#000a1490');box(c,left+w-4,top,4,h,'#000a1490');
  }
  for(const s of [-1,1]) {
    const edge=s<0?0:b.w-7;
    box(c,edge,0,7,b.h,steel);box(c,edge+2,0,3,b.h,ink);
    box(c,edge+1,1,5,12,white);box(c,edge+1,b.h-14,5,12,white);
  }
  c.restore();
}
function labGround(c,d,layout) {
  c.save();box(c,0,0,d.worldW,d.worldH,'#273445');
  c.translate(0,FOOT);
  for(let y=-64;y<d.worldH;y+=64) {
    for(let x=0;x<d.worldW;x+=64) {
      box(c,x,y,63,63,(x+y)%128?'#46596a':'#415564');
      box(c,x,y,63,1,'#768998');
      for(const v of [3,58]) for(const u of [3,58]) box(c,x+u,y+v,2,2,'#152637');
    }
  }
  trace(c,layout,[[ink,12],['#89b3ba',7],['#c5d2d7',0]]);
  intervals(c,layout,(ctx,n,r,id)=>{
    for(let x=28;x<n-13;x+=49) {
      box(ctx,x,-r,1,2*r,'#708597');
      box(ctx,x+1,-r,2,r*2,'#e7f2f4');
    }
    const color=id==='orange'||id==='fork'||id==='first-chamber'?orange:blue;
    box(ctx,0,r-10,n,7,'#314450');
    for(let x=6;x<n-6;x+=14) box(ctx,x,r-9,6,5,color);
    if(n<120 || ['fork','flood','test-a'].includes(id)) return;
    for(let x=64;x<n-64;x+=148) {
      for(const u of [-12,0,12]) line(ctx,[[x+u-5,-14],[x+u+1,-6],[x+u-5,2]],'#8396a3',4);
    }
  });
  // A flush calibration plate marks the split between the two circuits.
  c.save();
  c.translate(820,759);c.scale(1,.7);
  disc(c,0,0,96,96,steel,ink,5);
  disc(c,0,0,84,84,'#bdc9ce',ink,3);
  for(let i=0;i<24;i++) {
    const color=i<12?blue:orange;
    box(c,4,-94,16,6,color);
    if(!(i%3)) {
      box(c,-2,-81,4,17,steel);
      box(c,-9,-79,3,8,steel);
      disc(c,1,-90,2,2,white);
    }
    c.rotate(tau/24);
  }
  disc(c,0,0,57,57,white,steel,2);
  disc(c,0,0,35,35,null,'#8fa6b6',2);
  for(const s of [-1,1]) {
    const pts=[[s*31,-15],[s*49,0],[s*31,15]];
    line(c,pts,ink,11);line(c,pts,s>0?blue:orange,6);
  }
  c.restore();
  for(const b of layout.landmarks) if(b.kind==='plinth'&&!b.id.startsWith('outer-')) well(c,b);
  c.restore();
}
function cladding(c,x,y,w,h,panes) {
  box(c,x-3,y-3,w+6,h+6,ink);
  const step=w/panes;
  for(let i=0;i<panes;i++) {
    const l=x+i*step;
    strip(c,l,y,step-1,h,[white,'#c7d7e2','#8799ae']);
    box(c,l+2,y,step-4,3,'#ffffff');
    for(const v of [y+5,y+h-8]) for(const u of [l+4,l+step-8]) box(c,u,v,3,3,steel);
  }
}
function cradle(c,r,color,s) {
  cladding(c,-r,-154,2*r,153,4);
  for(let i=0;i<3;i++) box(c,-r,-133+i*55,2*r,2,steel);
  for(const x of [-r+6,r-12]) {
    box(c,x,-109,6,68,ink);
    box(c,x+2,-106,2,62,color);
  }
  disc(c,0,-77,49,82,ink,steel,4);
  disc(c,0,-77,41,71,color===blue?'#103584':'#842e24',color,10);
  disc(c,0,-77,45,75,null,white,3);
  disc(c,0,-77,36,64,null,white,2);
  flare(c,0,-77,70,color+'88');
  for(let i=1;i<=5;i++) {
    disc(c,s*i*3,-77-i*4,35-i*5,60-i*10,null,color+'9c',2);
  }
  for(let i=0;i<9;i++) {
    const a=i*tau/9;
    box(c,Math.sin(a)*44-1,-77+Math.cos(a)*74,3,5,white);
  }
}
function arm(c,px,py,mx,my,x,y) {
  const points=[[px,py],[mx,my],[x,y]];
  line(c,points,ink,28); line(c,points,steel,17); line(c,points,white,7);
  for(const [u,v] of points) {
    disc(c,u,v,17,17,white,ink,4);
    disc(c,u,v,11,11,steel,blue,2);
    disc(c,u,v,5,5,ink);
  }
}
function lens(c,x,y,r) {
  disc(c,x,y,r*1.35,r,white,ink,4);
  disc(c,x,y,r*.92,r*.92,ink,steel,2);
  disc(c,x,y,r*.58,r*.58,'#014374',blue,3);
  disc(c,x,y,r*.38,r*.38,blue); disc(c,x-3,y-4,r*.20,r*.20,white);
  flare(c,x,y,r*1.7,'#36e8ffa8');
}
function labWall(c,b) {
  const r=b.w/2-3;
  if(b.id==='iris'||b.id==='receiver') {
    const left=b.id==='iris';
    cradle(c,r,left?orange:blue,left?1:-1);
  } else if(b.id==='pass') {
    for(const s of [-1,1]) {
      const x=s*48;
      cladding(c,x-6,-76,13,76,1);
      box(c,x-6,-55,13,40,ink);
      box(c,x-3,-51,6,32,b.opened?blue:orange);
    }
    if(!b.opened) {
      box(c,-42,-52,84,42,'#e87f3199');
      for(let y=-52;y<0;y+=12) box(c,-42,y,84,3,orange);
      for(const s of [-1,1]) line(c,[[-12*s,-44],[12*s,-18]],white,6);
    }
  } else if(b.id==='gantry') {
    cladding(c,-r,-169,r*2,167,6);
    for(const y of [-141,-109,-76,-42]) box(c,-r,y,r*2,2,steel);
    box(c,-97,-125,194,88,ink);
    strip(c,-92,-120,184,76,['#0d1e34','#306685','#7ae7ed']);
    for(let i=-1;i<=1;i++) {
      const x=i*58;
      box(c,x-23,-108,45,4,white);
      line(c,[[x+7,-118],[x+22,-118],[x-8,-51],[x-24,-51]],'#aeefff39');
    }
    for(const x of [-61,-32,29,60]) box(c,x,-119,3,72,ink);
    box(c,-52,-68,104,67,ink);
    for(const s of [-1,1]) {
      strip(c,s<0?-42:2,-59,40,58,[steel,'#102038']);
      line(c,[[s*9,-45],[s*24,-31],[s*9,-17]],blue,5);
      box(c,92*s-4,-28,8,21,ink);
      box(c,92*s-2,-26,4,15,blue);
    }
    arm(c,-92,-155,-38,-201,2,-136);
    lens(c,2,-129,30);
  } else if(b.id==='sensor'||b.id==='piston') {
    cladding(c,-r,-33,2*r,32,2);
    if(b.id==='sensor') {
      arm(c,12,-31,30,-93,-15,-121);
      lens(c,-15,-121,21);
    } else {
      strip(c,-21,-97,42,63,[ink,white,steel,ink],true);
      for(let i=0;i<5;i++) box(c,-28,-42-i*10,56,4,steel);
      cladding(c,-34,-107,68,19,1);
      box(c,-27,-103,54,9,orange);
    }
  } else if(b.id==='lift') {
    strip(c,-64,-139,128,121,['#0d141d','#226182','#87c7e9','#3a6891'],true);
    for(const y of [-139,-102,-24]) disc(c,0,y,64,18,'#2434479c',steel,6);
    for(const s of [-1,1]) cladding(c,s*63-12,-137,24,128,1);
    disc(c,0,-18,75,18,white,ink,4);disc(c,0,-18,59,12,ink,blue,3);
    for(let i=0;i<2;i++) line(c,[[-21,-71+i*11],[0,-60+i*11],[21,-71+i*11]],white,5);
  } else {
    cladding(c,-r,-141,2*r,140,b.id==='glass'?3:1);
    strip(c,-r+6,-123,2*r-12,96,[ink,'#356384','#7abbd7']);
    for(let y=-112;y<-29;y+=16) box(c,-r+9,y,2*r-18,3,'#90e4fbb0');
    box(c,-r+4,-13,2*r-8,6,blue);
  }
}
function labAir(c,d,layout,t,{reducedMotion}={}) {
  if(reducedMotion) t=0;
  c.save();c.translate(0,FOOT);
  for(const b of layout.landmarks) {
    if(b.kind!=='plinth'||b.id.startsWith('outer-')) continue;
    const h=Math.min(b.h*.25,39),x=b.x-b.w/2+12;
    const y=b.y+Math.cos(t*.68+b.x)*b.h*.25-h/2;
    cladding(c,x,y,b.w-24,h,b.w>144?3:1);
    box(c,x+7,y+h-5,b.w-38,3,blue);
  }
  c.restore();
}

export default {
  BioShock: {
    plan:pavilion,ground:raptureGround,prop:painted(raptureWall),air:currents,
    brief:'À Rapture, le marbre du débarcadère se divise en éventail devant le pavillon médical. Longer la pharmacie puis revenir par les hublots de la bathysphère. Au nord, la galerie vitrée épouse les décrochements des salles de soins. Des bancs de poissons passent devant les tours immergées. À l’est, une coursive dessert le sas même si la grille est fermée.',
    sprites:{
      reception:'Pavillon médical. Vaste façade bleu pétrole à gradins, éventail Art déco en laiton et verre cannelé, deux flèches lumineuses, tracé du pouls corail sur médaillon de bronze.',
      dispenser:'Salle de distribution. Guichet bas sur marches de marbre, verre dépoli vert d’eau, battants rapprochés sous une marquise à ampoules.',
      bell:'Cloche de transfert. Cabine sphérique à large hublot turquoise, suspendue à un portique de bronze riveté entre deux feux de position ambrés.',
      pharmacy:'Pharmacie du quai. Série de vitrines couleur miel sur soubassement sombre, pilastres nervurés et petit signal de cardiographe en façade.',
      valve:'Régulateur du bassin. Épais cercle de métal oxydé boulonné sur trois marches, hublot vert à reflet oblique et tige dorsale.',
      pump:'Pompe de la galerie nord. Chambre de compression ronde et trapue en bronze sombre, épaisse couronne de boulons dorés, verre vert d’eau bombé et large socle à ressauts.',
      ward:'Aile des soins. Pavillon étroit à pilastres de laiton, éclairage miel derrière le verre strié, doubles portes turquoise sous un médaillon au tracé cardiaque corail.',
      booth:'Guichet des admissions. Long comptoir encadré par deux colonnes nervurées, vitrines turquoise rythmées de croisillons noirs et marquise horizontale à petites ampoules.',
      dock:'Treuil du quai. Petit tambour circulaire en cuivre riveté au pied d’une haute colonne, fenêtre bombée couleur lagon et marches métalliques en éventail.',
      'pier-a':'Pile ouest du sas. Montant mince à arêtes cuivrées, petit hublot de contrôle à bague d’or sur trois gradins bas, lumière rasante du côté de la grille.',
      'pier-b':'Pile est du sas. Étroit support en bronze à cannelures, œilleton bas de verre épais souligné de clous clairs, reflet turquoise au bord du verre. Au-dessus, manomètre à aiguille rouge sous une couronne à trois étages.',
      pass:'Écluse. Fermée, deux bras en chevron et un oculus corail. Ouverte, les bras se rétractent dans les montants de laiton et les petits hublots virent au vert d’eau.'
    }
  },
  Fallout: {
    plan:forecourt,ground:wastes,prop:painted(desertWall),air:dust,
    brief:'Au pied de la falaise, une file de rationnement serpente entre les réserves et la citerne. La piste de fret contourne la guérite par le marché et retrouve le parvis de l’abri entre deux carcasses. La grande porte dentée domine les comptoirs de récupération. À l’ouest, le mât radio sert de repère dans la poussière.',
    sprites:{
      door:'Porte de l’abri. Énorme volant denté encaissé dans une coque de béton à pans coupés, vérins rouillés, deux feux rouges, bandes de sécurité patinées.',
      counter:'Comptoir de rationnement. Tôle bleue délavée, enseigne rectangulaire à trois casiers jaunes, volets de récupération, socle de fer brun.',
      truck:'Camion de secours. Épave de profil aux volumes rétrofuturistes, carrosserie déformée, carreaux poussiéreux et caoutchouc noirci.',
      cistern:'Citerne surélevée. Réservoir cylindrique couleur ocre, trois cerclages en acier noir et cuivre, pilotis aux renforts croisés.',
      radio:'Relais à ondes courtes. Pylône effilé aux traverses irrégulières et au pied contreventé, point de lumière orange au sommet.',
      stores:'Réserve du marché. Auvent rayé olive et sable, étagères de conserves cabossées, trois caisses de bois clouées au premier plan et fanion rouge effiloché.',
      shelter:'Refuge de la file d’attente. Façade blindée sous un toit sombre aux pans biseautés, cinq meurtrières ambrées et longue bande de sécurité en bas de caisse.',
      shade:'Échoppe du convoi. Abri étroit à deux poteaux de bois usé, toile à pans kaki et ocre de longueurs inégales, quelques boîtes de conserve sur les rayonnages.',
      bakery:'Fourneaux du parvis. Très long étal en tôle brunie, banne rayée couleur terre cuite et blé, alignement irrégulier de provisions sous un large rebord métallique.',
      wreck:'Berline abandonnée. Silhouette basse de profil, carrosserie rouge rouille, deux vitres étoilées, roues sombres à moyeux de cuivre et évents noirs sur le capot.',
      'wall-a':'Casemate ouest. Petit bloc de béton à couronnement anguleux, ouvertures verticales cerclées de fer et pied peint de hachures jaunes couvertes de poussière.',
      'wall-b':'Casemate est. Abri de contrôle large de trois fentes de tir, lueurs ocre derrière les montants, bord de toit en métal terni et chevrons jaunes au ras du sol.',
      pass:'Barrage du puits. Fermé, deux traverses rayées jaune et noir avec roue dentée au centre. Ouvert, seuls subsistent les poteaux de récupération aux veilleuses vertes.'
    }
  },
  Portal: {
    plan:chambers,ground:labGround,prop:painted(labWall),air:labAir,
    brief:'Dans le laboratoire, le rail nord descend par paliers entre piston, cloison de verre et puits de maintenance. Deux circuits en pointillé quittent les cadres orange et bleu et se rejoignent sous la cabine de mesure. Longer les fosses mobiles au sud pour retrouver l’ascenseur. Un passage latéral double la barrière de la chambre des capteurs.',
    sprites:{
      gantry:'Cabine de mesure. Mur modulaire blanc froid, bande vitrée bleu acier, manipulateur articulé suspendu au toit et lentille cyan au-dessus du sas à chevrons.',
      iris:'Anneau émetteur. Cadre en quatre plaques émaillées vissées, ellipse verticale de plasma orange et cercles intérieurs ambrés décentrés vers la droite.',
      receiver:'Anneau récepteur. Paroi blanche à joints sombres, profondeur bleu cobalt cernée de turquoise, cercles décentrés à gauche, deux témoins verticaux.',
      sensor:'Capteur mobile. Bras coudé blanc à charnières cylindriques noires sur socle biseauté, œil de verre cyan incliné vers la gauche.',
      piston:'Vérin de test. Fût acier poli entouré de cinq ailettes, tête de pression rectangulaire soulignée par un témoin orange.',
      lift:'Ascenseur d’essai. Tube de verre fumé à trois anneaux, montant en céramique de chaque côté, double chevron descendant sur disque lumineux.',
      glass:'Cloison d’observation. Trois panneaux de céramique vissés autour d’une baie de verre fumé, reflets bleus horizontaux et mince rail lumineux sous le vitrage.',
      rail:'Glissière de gauche. Caisson vertical étroit en émail blanc, rail en retrait bleu nuit rythmé de fines traverses de verre et voyant cyan au pied.',
      duct:'Conduit de droite. Gaine rectangulaire à bordure blanche rivetée, six lames bleu glacier sur une grille sombre, ligne électrique turquoise en partie basse.',
      pass:'Rideau de sécurité. Fermé, lames d’énergie orange et croix blanche transparente. Ouvert, deux balises cyan restent visibles dans les montants de céramique.'
    }
  }
};
