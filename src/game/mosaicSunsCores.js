// The white shells stand on the broad shelf between three flooded cuts.
// The switchbacks instead circle a service yard and a raised grandstand.
// Geometry uses actor centres. Every canvas layer adds the foot offset once.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

function namekPlan() {
  const rim = [[180,245],[282,156],[443,156],[565,278],[718,278],[831,165],
    [999,165],[1129,295],[1275,295],[1395,175],[1620,175],[1740,245]];
  return {
    landmarks: [
      block('tide','plinth',946,49,1880,98),
      block('pool-west','plinth',284,404,230,196),
      block('flute','kiosk',550,439,145,145),
      block('elder','stacks',867,440,267,139),
      block('basin','planter',1170,428,162,140),
      block('pool-east','plinth',1477,427,219,171),
      block('grove','planter',624,162,130,90),
      block('scout','kiosk',1200,164,119,100),
      block('cedar','planter',266,686,138,130),
      block('pool-reef','plinth',529,913,335,106),
      block('net','kiosk',1214,923,238,106),
      block('islet','planter',1519,698,69,76),
      block('south-tree','planter',1452,926,105,74),
      block('post','turbine',1644,581,68,101),
      block('pass','gate',1740,581,108,43),
      block('shore','turbine',1836,581,68,101)
    ],
    paths: [
      path('crescent',63,...rim),
      path('pearl-bank',76,[180,245],[90,338],[90,809],[180,935],[180,1040],[1740,1040],[1740,245]),
      path('shallows',79,[90,468],[189,567],[692,567],[891,549],[1340,549],[1490,571],[1640,710],[1740,710]),
      path('west-cut',56,[443,156],[443,567]),
      path('white-shells',59,[718,278],[678,318],[678,567]),
      path('east-cut',58,[999,165],[1048,214],[1048,549]),
      path('pond',48,[1275,295],[1310,330],[1310,549]),
      path('dryway',67,[1620,175],[1620,420],[1740,472]),
      path('sprouts',55,[692,567],[661,638],[661,726],[755,812]),
      path('homes',70,[90,809],[405,812],[1740,812]),
      path('confluence',82,[891,549],[891,696],[820,760],[820,1040]),
      path('falls',51,[380,567],[380,752],[405,812]),
      path('moorings',52,[1091,549],[1159,617],[1159,715],[1256,812],[1349,812],[1349,1040]),
      path('shore-path',58,[180,935],[295,935],[295,812])
    ],
    sites: [site('A',180,245,'Crique des soleils','Sun inlet'),site('B',1740,1040,'Rive de nacre','Pearl shore')],
    flow: run(...STREET_ROUTES['Dragon Ball Z'].slice(3),rim[1],rim[3],rim[5],rim[8],rim[10])
  };
}

function espaPlan() {
  const bends=[[180,245],[259,355],[438,355],[529,264],[529,160],[755,160],
    [840,245],[1007,245],[1094,158],[1275,158],[1371,254],[1496,254],[1601,359],[1740,359]];
  return {
    landmarks: [
      block('haze','plinth',958,44,1900,87),
      block('grandstand','stacks',857,435,340,156),
      block('shop','kiosk',536,448,158,144),
      block('turbines','turbine',1182,441,176,132),
      block('mesa','plinth',1434,415,159,142),
      block('tower','turbine',367,251,87,122),
      block('awning','kiosk',614,260,83,80),
      block('canyon','plinth',1193,296,151,108),
      block('gantry','turbine',1660,210,107,116),
      block('vent','turbine',89,558,63,131),
      block('pass','gate',180,558,106,38),
      block('tank','turbine',271,558,62,131),
      block('boulder','plinth',258,934,169,123),
      block('fuel','turbine',595,918,150,79),
      block('pit','kiosk',1190,917,247,110),
      block('sails','kiosk',1619,691,123,136)
    ],
    paths: [
      path('switchback',75,...bends),
      path('pit-lane',88,[180,245],[180,812],[1740,812],[1740,245]),
      path('escape',62,[259,355],[364,460],[364,682],[271,775],[180,775]),
      path('paddock',86,[364,570],[1469,570],[1530,509],[1530,430],[1601,359]),
      path('stands',53,[755,160],[755,284],[649,337],[649,570]),
      path('compressors',52,[1007,245],[1060,298],[1060,570]),
      path('headland',56,[1371,254],[1310,315],[1310,570]),
      path('ramp',60,[1740,518],[1557,518],[1469,570]),
      path('needle',73,[820,570],[820,760],[820,1040]),
      path('heat',66,[180,812],[90,902],[90,1040],[1740,1040],[1740,812]),
      path('motor-row',53,[405,812],[405,1040]),
      path('market-arc',53,[1310,570],[1310,704],[1420,814],[1420,1040]),
      path('coolant',50,[649,570],[722,667],[722,812]),
      path('tools',55,[820,760],[1022,760],[1074,812])
    ],
    sites: [site('A',180,245,'Grille du canyon','Canyon grid'),site('B',1740,1040,'Dépôt des moteurs','Engine yard')],
    flow: run(...STREET_ROUTES['Star Wars'].slice(3),bends[1],bends[4],bends[7],bends[9],bends[12])
  };
}

const ink='#1d2945', dark='#442638', ivory='#fff4c9', amber='#ffb555', sea='#8bfbe4';
const tau=2*Math.PI;
function rect(c,x,y,w,h,fill) {
  c.fillStyle=fill;
  c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
}
function shape(c,points,color,width=0) {
  c.beginPath();
  for(const [x,y] of points)c.lineTo(x,y);
  if(width) {
    c.lineWidth=width; c.strokeStyle=color; c.stroke();
  } else {
    c.fillStyle=color; c.fill();
  }
}
function oval(c,x,y,rx,ry,fill,edge,width=2) {
  c.beginPath();
  c.ellipse(x,y,rx,ry,0,0,tau);
  if(fill) { c.fillStyle=fill;c.fill(); }
  if(edge) { c.strokeStyle=edge;c.lineWidth=width;c.stroke(); }
}
function grad(c,top,bottom,...colors) {
  const g=c.createLinearGradient(0,top,0,bottom);
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));
  return g;
}
function glow(c,x,y,r,color) {
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
  rect(c,x-r,y-r,2*r,2*r,g);
}

function skyline(c,desert,w) {
  c.save();
  c.beginPath();c.rect(0,-FOOT,w,desert?112:123);c.clip();
  const top=desert?'#966b8a':'#299e95';
  const low=desert?'#ffcd85':'#bdf888';
  rect(c,0,-FOOT,w,138,grad(c,-FOOT,80,top,low));
  const suns=desert?[[1122,19,25],[1187,37,14]]:[[690,15,12],[745,35,16],[830,7,26]];
  for(const [x,y,r] of suns) {
    glow(c,x,y,r*3,desert?'#ffcc6d':'#fff79d');
    oval(c,x,y,r,r,'#fffdd8');
  }
  for(let i=0;i<38;i++) {
    rect(c,(i*173)%w,(i*31)%51,17+(i*53)%110,3,'#ffffce3c');
  }
  // Two receding cliff lines. The last step meets the collision line.
  for(let j=0;j<2;j++) {
    const tone=(desert?['#a75e5c','#6c4250']:['#4ca991','#22597b'])[j];
    const lit=(desert?['#de935f','#ba6340']:['#cbeb8f','#5bafba'])[j];
    for(let i=0;i<w/81+2;i++) {
      const x=i*81-47*j-20,y=47+Math.round(11*Math.cos(i*31+j*4)+19*j);
      const r=28+(i*37)%86;
      shape(c,[[x-31,116],[x,y+6],[x+8,y],[x+r,y],[x+r+16,y+16],[x+r+42,116]],tone);
      rect(c,x+8,y,r,5,lit);
      for(let k=0;k<6;k++)rect(c,x+k*9,y+8,4,4+((i+k)*11)%23,lit+'8a');
      if(!desert && i%4===0) {
        rect(c,x+21,y-20,2,22,ink); oval(c,x+22,y-20,9,7,'#306576');
      }
    }
  }
  c.restore();
}

// Generate a grain field only when the baked floor is invalidated.
function ground(c,room,layout) {
  const desert=room.universe==='Star Wars', w=room.worldW, h=room.worldH;
  let seed=desert?561:240;
  const rand=()=>{ seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296; };
  c.save();
  const base=desert?grad(c,0,h,'#b55f41','#dd9657','#a45243'):grad(c,0,h,'#2499aa','#68cbb5','#2786a3');
  rect(c,0,0,w,h,base);
  c.translate(0,FOOT);
  for(let i=0;i<280;i++) {
    const x=rand()*w,y=rand()*h;
    if(desert) {
      const s=70+rand()*190;
      shape(c,[[x-s,y+24],[x,y-6],[x+s,y-45],[x+39,y+8]],'#66334122');
      shape(c,[[x-s,y+24],[x,y-6],[x+s,y-45]],'#ffd08748',4);
    } else {
      oval(c,x,y,22+rand()*91,8+rand()*17,i%3?'#1e639922':'#e4f88b35');
    }
  }
  for(let i=0;i<15560;i++) {
    const x=w*rand(),y=h*rand();
    rect(c,x,y,1+rand()*8,2,rand()>.42?'#ffefac33':'#15234230');
    if(i%11===0) {
      if(desert) {
        rect(c,x-3,y+1,12,4,'#7538416e');rect(c,x-2,y-2,7,4,'#e5a564');
      } else {
        for(let l=0;l<4;l++) rect(c,x+l*3,y-l%2*4,2,4+l%2*5,l%2?'#297ba4':'#bfe39e');
      }
    }
  }
  c.lineJoin='round'; c.lineCap='round';
  // Draw continuous pistes under the real road network, then paired skid
  // tracks or travertine edges. Junctions keep the full usable width.
  const paths=layout.paths;
  const layers=desert?[[18,'#793e3d'],[13,'#eda264'],[6,'#a04b35'],[0,'#bc6840'],[-11,'#ce804c']]:
    [[14,'#14627e'],[10,'#6eb890'],[6,'#e5de89'],[2,'#b2b15f'],[0,'#c7ca72'],[-13,'#e4dc8c']];
  for(const [pad,color] of layers) for(const road of paths) shape(c,road.points,color,road.width+pad);
  for(const road of paths) {
    for(let i=1;i<road.points.length;i++) {
      const [x,y]=road.points[i-1],[u,v]=road.points[i],d=Math.hypot(u-x,v-y);
      c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));
      const r=road.width/2;
      if(desert) {
        for(const s of [-1,1]) {
          rect(c,0,s*r*.41,d,3,'#78322f8f');
          rect(c,0,s*r*.41+4,d,1,'#ffb2629e');
          for(let t=8;t<d-8;t+=16)rect(c,t,s*r*.41,4,3,'#5c263852');
          for(let t=30;t<d-32;t+=69) {
            rect(c,t,s*(r-5)-2,22,5,'#f8db93');
            rect(c,t+22,s*(r-5)-2,21,5,'#b54c3a');
          }
        }
      } else {
        for(let j=0;j<d/3;j++)rect(c,rand()*d,(rand()-.5)*road.width*.84,2+rand()*8,2,rand()>.5?'#8069513c':'#faffb464');
        for(let t=22;t<d-48;t+=81) for(const s of [-1,1]) {
          oval(c,t,s*(r+3),7,3,'#21547b7a');rect(c,t-4,s*(r+3)-3,7,4,'#b5ddd4');
        }
      }
      c.restore();
    }
  }
  if(desert) {
    // Grid, pit boxes and double chevrons form a readable south-facing
    // starting lane even when the map pins are hidden.
    for(let i=0;i<14;i++) for(let j=0;j<3;j++)
      rect(c,694+i*18,532+10*j,18,10,(i+j)%2?dark:'#ffdf9a');
    for(let i=0;i<9;i++) {
      const x=441+i*105;
      shape(c,[[x,623],[x,601],[x+69,601],[x+69,623]],'#ffe0a6a6',3);
    }
    for(const x of [560,1020,1240]) for(let l=0;l<3;l++) {
      const u=x+l*16;
      shape(c,[[u,797],[u+11,812],[u,827]],'#ffe89b',5);
    }
    for(const b of layout.landmarks) if(b.id!=='haze' && b.id!=='pass') {
      const r=Math.min(b.w*.48,135);
      oval(c,b.x+23,b.y+11,r+22,b.h*.48,'#60234138');
      oval(c,b.x+43,b.y+6,r+30,b.h*.34,'#60234133');
    }
  } else {
    // Low tide stones ring the arrival, ending in blue blade grass.
    for(const [x,y,r] of [[820,760,91],[1275,295,49],[180,245,48],[1740,1040,52]]) {
      oval(c,x,y,r,r*.49,'#b9be73','#448586',6);
      oval(c,x,y,r-7,r*.49-5,'#deda93','#ffedaa',3);
      for(let i=0;i<19;i++) {
        const a=tau*i/19;
        rect(c,x+r*Math.cos(a)-5,y+r*.49*Math.sin(a)-2,10,5,'#ffffc6');
      }
    }
    for(const b of layout.landmarks) if(b.kind!=='plinth' && b.id!=='pass') {
      oval(c,b.x,b.y,Math.min(190,b.w*.64),b.h*.57,'#1c497952');
    }
  }
  skyline(c,desert,1920);
  c.restore();
}

// The pools are painted as separate sprites, including the cut limestone
// shore. No part of the impassable water is baked into the path material.
function pool(c,b) {
  const r=b.w/2,h=b.h;
  const cut=Math.min(r*.2,27);
  const lip=(k,dy)=>[
    [k-r,-h+cut+dy],[cut-r,-h+k+dy],[-r*.29,-h+k+3+dy],[r*.18,-h+k+dy],
    [r-cut,-h+k+dy],[r-k,-h+cut+dy],[r-k,dy-cut],[r-cut,dy-k],
    [-r*.26,dy-k-4],[cut-r,dy-k],[k-r,dy-cut]
  ];
  shape(c,lip(0,0),'#1c4968');
  shape(c,lip(3,-1),'#fff7bd');
  shape(c,lip(5,-2),'#3792ae');
  shape(c,lip(8,-1),grad(c,-h,0,'#1c647a','#3cc6ab','#86e89e'));
  for(let i=0;i<Math.floor(b.w/9);i++) {
    const x=-r+12+i*9;
    const reach=4+Math.floor(Math.abs(Math.cos(i*8))*h*.11);
    rect(c,x,14-h,9,reach,'#257d9b');
    rect(c,x,14-h+reach,8,2,sea);
  }
  for(let i=0;i<Math.floor(b.h*.63);i++) {
    const x=-r+27+(i*61)%(b.w-62);
    const y=26-h+(i*37)%(h-50);
    rect(c,x,y,4+i%14,2,i%5?'#b9ffc579':'#f6ffd1');
  }
  for(let i=0;i<8;i++) {
    const x=(i/8-.5)*(b.w-36),y=-(i*11%9)-3;
    oval(c,x,y,11,5,'#2d6c92');oval(c,x,y-3,9,4,'#90cea5');
    rect(c,x-4,y-8,8,3,ivory);
  }
}

function tree(c,x,y,rise) {
  c.save();c.translate(x,y);
  const body=[[4,0],[1,-rise*.18],[3,-rise*.58],[-2,-rise]];
  shape(c,body,ink,12);shape(c,body,'#e5a678',8);shape(c,body,'#fff6bd',3);
  for(let k=1;k<7;k++) rect(c,-3,-k*rise/7,8,2,'#754a53');
  const r=Math.max(15,Math.round(rise*.33));
  oval(c,-2,-rise,r,r*.94,'#123c65',ink,3);
  for(const [x0,y0,f,col] of [[-.31,-.04,.63,'#215690'],[.27,-.23,.67,'#287aa8'],[-.17,-.41,.56,'#4fa8c3'],[-.34,-.53,.32,'#81dfd2']]) {
    oval(c,x0*r-2,y0*r-rise,r*f,r*f,col);
  }
  for(let i=0;i<18;i++) {
    const a=2.3*i,f=r*(.19+i%6*.09);
    rect(c,-4+Math.cos(a)*f,-rise+Math.sin(a)*f,5,3,i%3?'#3cc1d2':'#9fe4df');
  }
  c.restore();
}

function house(c,w,h,tall) {
  const r=w/2;
  for(const side of [-1,1]) {
    shape(c,[[side*r*.62,-h*.43],[side*r*.86,-h*.79],[side*r*.79,-h*1.04],[side*r*.73,-h*.8],[side*r*.5,-h*.69]],ink);
    shape(c,[[side*r*.66,-h*.46],[side*r*.83,-h*.77],[side*r*.79,-h*.98],[side*r*.76,-h*.76],[side*r*.54,-h*.68]],ivory);
  }
  oval(c,0,-h*.42,r,h*.54,ink,ink,5);
  oval(c,0,-h*.43,r-2,h*.54,grad(c,-h,-h*.12,'#fffed9','#fff8d4','#cadfd6','#96b9c9'));
  for(const f of [.92,.76]) oval(c,0,-h*.27,r*f,h*.2,null,'#7992a9',3);
  const band=grad(c,-h*.3,0,'#cee5d7','#aacdc6','#689ab1');
  oval(c,0,-h*.19,r*.86,h*.22,band,ink,3);
  for(const side of [-1,1]) {
    for(let i=0;i<(tall?2:1);i++) {
      const px=side*r*(.43+.27*i),py=-h*(.45+.03*i);
      const wx=tall?14:10;
      oval(c,px,py,wx+5,wx+6,ivory,'#758da7',3);
      oval(c,px,py,wx,wx+1,ink);
      oval(c,px-1,py-2,wx-3,wx-4,'#188694');
      rect(c,px-wx+5,py-5,wx-4,4,sea);
    }
    shape(c,[[side*r*.8,-h*.15],[side*r*.94,0],[side*r*.72,-2]],ink);
    shape(c,[[side*r*.8,-h*.13],[side*r*.9,-3],[side*r*.75,-4]],ivory);
  }
  const dr=tall?33:22;
  oval(c,0,-h*.3,dr,dr+3,ivory,ink,4);
  rect(c,-dr,-h*.3,2*dr,h*.31,ivory);
  oval(c,0,-h*.3,dr-6,dr-3,ink);
  rect(c,6-dr,-h*.3,2*dr-12,h*.31,ink);
  rect(c,10-dr,4-h*.3,2*dr-20,h*.26,'#397489');
  rect(c,-2,3-h*.3,4,h*.3,sea);
  for(let i=0;i<3;i++) {
    rect(c,-dr-3*i,-1+4*i,2*dr+6*i,5,ink);
    rect(c,-dr-3*i,-2+4*i,2*dr+6*i,3,i===0?ivory:'#bde4da');
  }
  if(tall) {
    oval(c,0,-h*.86,r*.42,h*.16,'#a8cdd5',ink,4);
    oval(c,0,-h*.94,r*.38,h*.17,'#ffffdd',ink,3);
    oval(c,0,-h*.96,r*.25,h*.11,'#167198',ink,3);
    oval(c,-7,-h*.99,r*.15,h*.055,'#b3fff5');
    for(let i=-1;i<=1;i++) {
      oval(c,i*24,-h*.68,9,9,'#fe9562',ink,2);
      rect(c,i*24-4,-h*.68-4,6,3,ivory);
    }
  }
}

function namekStructure(c,b) {
  if(b.id.startsWith('pool-'))return pool(c,b);
  if(b.id==='pass') {
    for(const side of [-1,1]) {
      const x=side*49;
      oval(c,x,-16,10,26,ivory,ink,3);
      oval(c,x,-41,8,9,b.opened?sea:'#ff9f59',ink,3);
    }
    if(!b.opened) {
      for(let y=-34;y<-6;y+=8)rect(c,-44,y,88,3,ivory);
      oval(c,0,-21,14,14,'#dc7946',ink,3);
      oval(c,0,-21,7,7,amber);
    }
    return;
  }
  const r=b.w/2;
  oval(c,0,-9,r,13,'#133c6175');
  if(b.kind==='planter') {
    const tall=b.id==='basin'?121:85;
    for(let i=-1;i<=1;i++)tree(c,i*r*.52,-4-i*i*8,tall-24*Math.abs(i));
    for(let i=0;i<13;i++) {
      const dx=r*(i/7-.88);
      shape(c,[[dx-6,-3],[dx+4,-13-i%4*3],[dx+6,-2]],i%2?'#1e6e9a':'#48bfdc');
    }
    if(b.id==='basin') {
      oval(c,0,-14,48,16,ivory,ink,3);
      oval(c,0,-17,40,9,'#1dc4b0');
      oval(c,0,-20,26,6,sea);
    }
  } else if(b.kind==='turbine') {
    oval(c,0,-16,25,17,ivory,ink,3);
    rect(c,-11,-68,22,50,ink);rect(c,-8,-68,16,50,'#c7eacf');
    oval(c,0,-74,22,22,sea,ink,4);oval(c,-6,-81,7,6,ivory);
  } else if(b.id==='net') {
    c.save();c.translate(-43,-9);house(c,125,94,false);c.restore();
    c.save();c.translate(55,-2);house(c,95,74,false);c.restore();
  } else {
    if(b.id==='elder') {
      tree(c,-107,-43,133); tree(c,105,-50,118);
      house(c,216,157,true);
    } else house(c,b.w-15,b.id==='flute'?116:78,false);
  }
}

function mesa(c,b) {
  const r=b.w/2;
  for(let i=0;i<5;i++) {
    const size=r*(1-i*.125),y=-i*23;
    const lip=[[-size,y-8],[-size*.86,y-45],[-size*.51,y-59],[size*.26,y-52],
      [size*.78,y-50],[size,y-17],[size*.71,y-4],[0,y+3]];
    shape(c,lip,dark);
    shape(c,lip.map(([x,v])=>[.97*x,v-4]),i%2?'#9b4936':'#b95d3d');
    for(let k=-4;k<=4;k++) {
      const px=k*size/5;
      rect(c,px,y-39+Math.abs(k)*2,size*.1,24-Math.abs(k)*3,k>0?'#76353a':'#d6844b');
    }
    shape(c,[[-size*.82,y-43],[-size*.48,y-61],[size*.71,y-54],[size*.81,y-41],[0,y-30]],'#ffba6b');
    rect(c,-size*.42,y-52,size*.75,3,'#ffde8a');
  }
}
function mast(c,x,y,flip,tint,rise=70) {
  rect(c,x-3,y-rise,6,rise,dark);
  rect(c,x-2,y-rise,2,rise,'#ffcb78');
  oval(c,x,y-rise,4,4,ivory);
  shape(c,[[x,y-rise+2],[x+36*flip,y-rise+8],[x+22*flip,y-rise+16],[x+36*flip,y-rise+25],[x,y-rise+19]],dark);
  shape(c,[[x,y-rise+4],[x+30*flip,y-rise+9],[x+17*flip,y-rise+16],[x+29*flip,y-rise+21],[x,y-rise+16]],tint);
  rect(c,x+flip*10-1,y-rise+5,3,12,ivory);
}
function arcade(c,x,y,w,h,shade) {
  const r=w/2;
  oval(c,x,y-h+r,r,r,shade,dark,3);
  rect(c,x-r-1,y-h+r,w+2,h-r,dark);
  rect(c,x-r+2,y-h+r,w-4,h-r-3,shade);
  oval(c,x,y-h+r,r-4,r-4,dark);
  rect(c,x-r+4,y-h+r,w-8,h-r-3,dark);
  rect(c,x-r+4,y-8,w-8,3,'#b4674a');
}

function tribune(c,r) {
  const edge=u=>Math.round(-18*u*u);
  // Horseshoe balcony. Every seating tier follows the same curve as
  // the top ledge of its shaded local entrance.
  for(let k=-8;k<=8;k++) {
    const x=k*18,y=edge(k/8);
    rect(c,x-10,y-131,21,130,dark);
    rect(c,x-9,y-126,18,119,k>3?'#a95338':'#cd8353');
    if(k%2===0) {
      mast(c,x,y-117,k<0?-1:1,k%4===0?'#478fae':'#c74235',56+(k%3)*7);
    }
    rect(c,x-10,y-132,20,7,'#f9c779');
    for(let row=0;row<5;row++) {
      const py=y-125+row*13;
      rect(c,x-10,py,21,11,'#4e2d38');
      for(let j=0;j<4;j++) {
        const color=['#9d5736','#55657a','#d4a36a','#d37653','#849aaf'][(k*7+row+j*2+71)%5];
        rect(c,x-9+j*5,py+4,4,6,color);
        rect(c,x-9+j*5,py+2,4,2,ivory);
      }
      rect(c,x-10,py+11,21,2,'#eea155');
    }
    rect(c,x-10,y-62,21,8,dark);
    rect(c,x-10,y-62,21,3,ivory);
    rect(c,x-10,y-10,21,5,'#e6904b');
    if(k%2===0)arcade(c,x,y-11,23,37,'#e7a060');
  }
  for(const s of [-1,1]) {
    const x=s*(r-18);
    rect(c,x-14,-158,28,158,dark);
    rect(c,x-11,-149,22,143,'#dc8149');
    rect(c,x-10,-137,7,130,'#ffb665');
    for(let y=-136;y<-8;y+=24)rect(c,x-7,y,14,9,dark);
    oval(c,x,-157,18,12,amber,dark,3);
  }
  // Survey pavilion cantilevered in front of the centre seats.
  rect(c,-45,-130,90,111,dark);
  rect(c,-39,-119,78,91,'#b66547');
  for(let k=-2;k<=2;k++) {
    rect(c,k*15-6,-109,12,26,ink);rect(c,k*15-4,-105,8,7,'#6dadb2');
  }
  rect(c,-48,-81,96,10,dark);
  rect(c,-46,-80,92,4,'#ffcc7b');
  shape(c,[[-57,-111],[-35,-145],[32,-145],[59,-111]],dark);
  shape(c,[[-50,-115],[-34,-141],[31,-141],[49,-115]],'#db4e37');
  for(let k=-1;k<=1;k++) {
    shape(c,[[k*21-5,-141],[k*21+5,-141],[k*32+7,-115],[k*32-7,-115]],ivory);
  }
  arcade(c,0,0,47,63,'#f5bb76');
  for(let i=0;i<4;i++) {
    rect(c,-27-5*i,4*i-5,54+10*i,5,dark);
    rect(c,-27-5*i,4*i-5,54+10*i,2,amber);
  }
}

function engine(c,x,y,r) {
  c.save();c.translate(x,y);
  rect(c,-r*.54,-98,1.08*r,40,dark);
  for(let i=-1;i<=1;i++) {
    rect(c,i*11-4,-93,9,20,i?'#c16b37':'#a7c7bb');
  }
  rect(c,-r,-76,2*r,55,ink);
  for(const [x0,f,color] of [[-.91,.46,'#b35b37'],[-.45,.75,'#e49940'],[.3,.57,'#80402e']]) {
    rect(c,r*x0,-73,r*f,49,color);
  }
  for(let i=0;i<3;i++) {
    rect(c,-r-3,-69+i*12,r*2+6,5,dark);
    rect(c,-r,-67+i*12,2*r,2,i===1?'#8ba4ba':amber);
  }
  oval(c,0,-r,r+2,r+2,'#8894a0',dark,4);
  oval(c,0,-r,r*.83,r*.82,dark,ivory,2);
  c.save();c.translate(0,-r);
  for(let i=0;i<9;i++) {
    shape(c,[[0,0],[-7,-r*.69],[3,-r*.75]],'#9ac3ca');
    c.rotate(tau/9);
  }
  oval(c,0,0,9,9,ink,'#9b6051',2);
  oval(c,0,0,5,5,'#a8fff3');
  c.restore();c.restore();
}

function espaStructure(c,b) {
  const r=b.w/2;
  if(b.id==='pass') {
    for(const s of [-1,1]) {
      const x=s*(r-5);
      rect(c,x-6,-61,13,61,dark);rect(c,x-4,-60,7,57,amber);
      for(let j=0;j<3;j++)rect(c,x-6,-52+j*14,13,7,dark);
      oval(c,x,-60,7,7,b.opened?sea:'#ff6750',ink,3);
    }
    if(!b.opened) {
      rect(c,-r,-43,b.w,27,ink);
      for(let i=0;i<6;i++) {
        const u=16*i-r+3;
        shape(c,[[u,-20],[u+8,-40],[u+16,-40],[u+8,-20]],amber);
      }
      rect(c,-r,-45,b.w,3,ivory);
    }
    return;
  }
  if(b.id==='grandstand')return tribune(c,r);
  if(b.kind==='plinth')return mesa(c,b);
  if(b.id==='turbines'||b.id==='fuel') {
    const n=b.id==='turbines'?1:.87;
    c.save();c.scale(n,n);
    rect(c,-68,-59,136,18,dark);rect(c,-67,-55,134,4,amber);
    rect(c,-19,-83,38,77,dark);rect(c,-15,-78,30,71,'#b74838');
    for(let k=0;k<6;k++)rect(c,-11,-70+8*k,22,3,ink);
    for(const s of [-1,1]) {
      engine(c,s*52,0,31);
      mast(c,s*18,-61,s,'#2c81ab',64);
    }
    c.restore();return;
  }
  if(b.kind==='turbine') {
    const lift=b.id==='gantry'||b.id==='tower'?115:78;
    rect(c,-r+4,-lift,r*2-8,lift,dark);
    rect(c,-r+8,-lift+9,r*2-16,lift-14,'#dc8046');
    rect(c,0,-lift+7,r-8,lift-11,'#b76245');
    for(let i=0;i<3;i++) {
      rect(c,-r+3,-lift+16+i*13,2*r-6,9,dark);
      rect(c,-r+8,-lift+16+i*13,2*r-19,2,'#9ed0c8');
    }
    oval(c,0,-lift,r,17,amber,dark,4);
    oval(c,-4,-lift-3,r*.63,9,'#ffd899');
    rect(c,-2,-lift-44,5,39,dark);rect(c,-4,-lift-48,9,8,'#ff7155');
    arcade(c,0,1,24,31,'#ebac69');return;
  }
  const shade=b.id==='sails'||b.id==='shop'?'#327791':'#ae4334';
  const h=b.id==='pit'?78:101;
  oval(c,0,21-h,r*.75,44,'#e49851',dark,4);
  rect(c,-r,-h,b.w,h,dark);rect(c,4-r,6-h,b.w-8,h-12,'#ac593a');
  for(let i=-1;i<=1;i++)arcade(c,i*r*.52,-7,Math.round(r*.35),42,amber);
  for(let i=0;i<10;i++) {
    const dx=i*b.w/10-r;
    shape(c,[[dx,-h],[dx+b.w/10,-h],[dx+b.w*.12,38-h],[dx-3,38-h]],i%2?'#ffd18c':shade);
    rect(c,dx-3,36-h,b.w/10+3,7,i%2?'#b77247':dark);
  }
  for(const side of [-1,1]) {
    const x=side*(r-13);
    mast(c,x,0,side,shade,h+14);
    rect(c,x-11,-22,27,22,dark);
    rect(c,x-8,-20,22,16,'#e5a464');rect(c,x-7,-16,20,4,'#8e643d');
  }
}

// Cache one district per surface. Baked reflections never include the
// moving sparkles, pedestrians or the dimming applied behind a high wall.
const facades=new WeakMap();
function painter(draw) {
  return (ctx,room,b,time,{player}={})=>{
    // The skyline uses a solid edge to keep the actor in front of it.
    // It belongs to the terrain and is never offered as a prop export.
    if(b.id==='haze'||b.id==='tide')return;
    const px=Math.ceil(b.w/2)+80,py=274;
    const key=b.opened?'open':b.id;
    let group=facades.get(ctx);
    if(!group||group.draw!==draw) {
      group={draw,images:new Map()};
      facades.set(ctx,group);
    }
    let img=group.images.get(key);
    if(!img && ctx.canvas?.ownerDocument) {
      const tile=ctx.canvas.ownerDocument.createElement('canvas');
      tile.width=px*2;tile.height=py+40;
      const brush=tile.getContext('2d');
      if(brush) {
        brush.translate(px,py);
        draw(brush,b);
        img=tile;
        group.images.set(key,img);
      }
    }
    ctx.save();ctx.translate(b.x,b.y+FOOT+b.h/2);
    if(player && player.y<b.y && !b.id.startsWith('pool-')) {
      const gap=Math.max(0,Math.abs(player.x-b.x)-b.w/2-14,b.y+b.h/2-225-player.y);
      ctx.globalAlpha*=.38+.62*Math.min(1,gap/22);
    }
    if(img) {ctx.imageSmoothingEnabled=false;ctx.drawImage(img,-px,-py);}
    else draw(ctx,b);
    ctx.restore();
  };
}

function air(c,room,layout,time,{reducedMotion}={}) {
  const desert=room.universe==='Star Wars',t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  if(desert) {
    for(let i=0;i<111;i++) {
      const x=(i*337+t*(34+i%10*5))%room.worldW,y=(i*193)%room.worldH;
      rect(c,x,y,5+i%13,2,i%4?'#ffe9a839':'#ffe6b273');
    }
    for(const [x,y] of [[516,442],[1180,504],[182,730],[1413,366]]) {
      glow(c,x,y,105,'#ffd56d31');
      for(let i=0;i<6;i++) {
        const a=t*3+i*8;
        rect(c,x+Math.sin(a)*8-11,y-6*i,19,2,'#ffdea24a');
      }
    }
  } else {
    for(const b of layout?.landmarks||[]) if(b.id.startsWith('pool-')) {
      for(let i=0;i<11;i++) {
        const x=b.x+(i*89%(b.w-68))-b.w/2+34+7*Math.cos(t+i);
        const y=b.y+(i*53%(b.h-60))-b.h/2+30;
        const r=1+Math.round(1.7*(1+Math.sin(t*2+i)));
        rect(c,x-r*2,y,4*r,2,ivory);rect(c,x,y-r,2,2*r,'#eeffeb');
      }
    }
    for(let i=0;i<60;i++) {
      rect(c,(i*193+11*t)%room.worldW,i*73%room.worldH+14*Math.sin(t+i),4,2,'#ffffbf92');
    }
  }
  c.restore();
}

export default {
  'Dragon Ball Z': {
    plan:namekPlan,ground,prop:painter(namekStructure),air,
    brief:'Sous un ciel vert à trois soleils, découper les falaises basses en deux silhouettes successives. De la crique à la rive de nacre, faire serpenter une piste de calcaire entre les lagunes. Au centre, la grande maison blanche ouvre sur le gué. À l’est, une source sous trois arbres mène au verrou des balises. Séparer chaque lagune, son rebord clair et les scintillements animés.',
    sprites:{
      elder:'Maison des anciens. Large coque blanche à couronne vitrée turquoise et deux cornes ivoire, quatre hublots, grande porte en plein cintre sous trois cabochons orange. Deux arbres à houppier bleu derrière la coupole.',
      flute:'Maison de la crique. Volume ovoïde de nacre, deux cornes recourbées, paire de hublots bleus, porte sous arche à trois marches.',
      basin:'Source des arbres bleus. Trois fûts annelés terminés par des frondaisons sphériques, eau verte au creux d’une vasque blanche.',
      'pool-east':'Lagune des roches blanches. Bassin à pans coupés entre deux falaises de calcaire. Les strates de la rive nord se reflètent sur l’eau verte. Galets sur la berge basse.',
      grove:'Cime des lagunes. Trois troncs à écorce claire, couronnes bleu profond ponctuées d’éclats turquoise, touffe d’herbes bleues au pied.',
      net:'Hameau du rivage. Deux maisons indépendantes à toits blancs décalées en profondeur, hublots bleu vert et escaliers de pierre.',
      pass:'Verrou des balises. Montants nacrés à globes de signalisation. Quatre rayons et sceau orange se dissipent lorsque les globes passent au vert.'
    }
  },
  'Star Wars': {
    plan:espaPlan,ground,prop:painter(espaStructure),air,
    brief:'Entre les deux soleils et la grille de départ, dessiner les lacets encaissés qui longent le canyon puis rejoignent la tribune des mécaniciens. Préparer les gradins pour une vue depuis la ligne à damier. À l’est, l’atelier des moteurs à double turbine donne sur la voie des stands. À l’ouest, le portique barre une bretelle que contourne la ruelle. Calques distincts pour sable, traces des patins, ombres jumelles et fanions.',
    sprites:{
      grandstand:'Tribune des mécaniciens. Balcon en fer à cheval sur neuf arcades ocre. Cinq rangs de sièges en gradins, fanions, loge centrale à verrière et grand dais rayé rouge et crème.',
      turbines:'Moteurs des stands. Deux turbines parallèles cerclées de cuivre, aubes bleu acier, cœurs cyan, pont de service rouge et fanions aux flancs.',
      shop:'Échoppe des mécaniciens. Boutique de grès à toiture bombée et auvent bleu rayé, caisses de pièces et doubles mâts.',
      tower:'Tour de guet. Baies horizontales à visière sombre sous un toit de terre cuite arrondi, antenne terminée par une lampe rouge.',
      mesa:'Butte du virage. Cinq stratifications de roche rouge étagées, arêtes éclatées et tables supérieures touchées par les deux soleils.',
      pit:'Atelier des patins. Long auvent crème et rouge, baies en retrait dans la pierre, caissons métalliques devant les arches.',
      pass:'Grille des stands. Deux feux reliés par une traverse à chevrons jaunes et anthracite, escamotée quand les feux passent au vert.'
    }
  }
};
