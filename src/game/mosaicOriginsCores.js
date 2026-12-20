// Original pixel architecture for two home worlds. Positions use actor space,
// the support of each painted structure is its bottom edge plus FOOT.
// Narrative anchors: mosaicUniversePlaces (Mirelle and Route X) and
// originalUniversesManifest (Nadir-9, Ghostline and the Rainline Bazaar).
import { path, block, site, run } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';

const NEXUS = 'Nexus de Convergence';
const NEON = 'Neon Requiem';

function plazaPlan() {
  const [, , , fr, en] = STREET_ROUTES[NEXUS];
  const arc = [[180,245],[180,365],[420,365],[515,270],[700,270],
    [816,154],[1104,154],[1220,270],[1360,270],[1420,210],[1705,210],[1740,245]];
  return {
    flow: run(fr,en,[300,365],[618,270],[960,154],[1280,270],[1615,210]),
    sites: [site('A',180,245,'Galerie du nord','North gallery'),
      site('B',1740,1040,'Porte du sud','South gate')],
    paths: [
      path('vault',84,...arc),
      path('fork-0',58,[180,245],[180,109],[420,109],[420,365]),
      path('fork-4',58,[1420,210],[1420,407],[1740,407],[1740,245]),
      path('ramp-0',76,[180,365],[110,435],[110,644],[231,765],[358,765]),
      path('ramp-1',76,[515,270],[475,310],[475,575],[610,710]),
      path('ramp-2',108,[960,154],[960,300],[930,330],[930,710]),
      path('ramp-3',76,[1360,270],[1390,300],[1390,560],[1240,710]),
      path('ramp-4',76,[1740,407],[1740,812],[1740,1040]),
      path('halo',108,[280,765],[380,765],[435,710],[1430,710],[1532,812],[1740,812]),
      path('thread',70,[475,575],[930,575],[1375,575]),
      path('cross',92,[710,710],[820,820],[930,710]),
      path('portal',82,[820,710],[820,1040]),
      path('slip-west',61,[380,765],[508,893],[508,1040]),
      path('slip-east',61,[1430,710],[1340,800],[1340,1040]),
      path('stair',62,[930,710],[1050,830],[1050,1040]),
      path('keel',76,[231,765],[180,816],[180,1040],[1740,1040])
    ],
    landmarks: [
      block('hours','fountain',302,236,132,142),
      block('northwest','stacks',605,126,236,145),
      block('needle','plinth',960,53,176,96),
      block('northeast','stacks',1285,127,208,138),
      block('orrery','fountain',1612,307,142,100),
      block('west-crown','plinth',283,528,214,178),
      block('register','stacks',699,443,298,140),
      block('pass','gate',930,474,164,50),
      block('balcony','stacks',1146,443,268,140),
      block('east-crown','plinth',1590,555,154,181),
      block('west-well','fountain',328,930,184,100),
      block('folio','stacks',651,924,164,98),
      block('east-well','fountain',1180,939,174,94),
      block('echo','stacks',1470,920,138,100)
    ]
  };
}

function bazaarPlan() {
  const [, , , fr, en] = STREET_ROUTES[NEON];
  return {
    flow: run(fr,en,[225,280],[536,355],[880,128],[1152,246],[1590,328]),
    sites: [site('A',1740,245,'Passerelle haute','Upper catwalk'),
      site('B',180,1040,'Quai de service','Service dock')],
    paths: [
      path('rain-line',72,[110,280],[434,280],[434,355],[670,355],[670,128],[1058,128],
        [1058,246],[1400,246],[1482,328],[1630,328],[1630,245],[1740,245]),
      path('fork-3',58,[1058,128],[1058,68],[1400,68],[1400,246]),
      path('ramp-0',70,[110,280],[110,716],[452,716]),
      path('ramp-1',92,[486,355],[486,716]),
      path('ramp-3',82,[1250,246],[1250,716]),
      path('signs',58,[486,580],[718,580],[755,617],[755,716]),
      path('underpass',58,[1250,578],[1000,578],[960,618],[960,716]),
      path('east-line',88,[1740,245],[1740,1040]),
      path('counter',82,[452,716],[1280,716],[1311,685],[1560,685],[1687,812],[1740,812]),
      path('signal',78,[820,716],[820,1040]),
      path('slip-west',68,[565,716],[565,1040]),
      path('service',70,[180,716],[180,1040],[1740,1040]),
      path('docks',75,[960,716],[960,796],[1048,884],[1048,1040]),
      path('alley',60,[1560,685],[1610,635],[1610,348],[1630,328]),
      path('rider',68,[1280,716],[1280,860],[1368,948],[1368,1040])
    ],
    landmarks: [
      block('heights','stacks',223,143,224,154),
      block('meter','kiosk',541,185,158,134),
      block('tanks','turbine',865,260,266,96),
      block('ghostline','kiosk',1230,152,224,95),
      block('backrooms','stacks',1576,130,144,106),
      block('lift','turbine',276,487,212,240),
      block('sun','stacks',772,458,396,124),
      block('stalls','kiosk',1092,450,180,144),
      block('pass','gate',1250,459,136,54),
      block('awning','kiosk',1440,450,244,126),
      block('tea','kiosk',363,922,238,104),
      block('battery','turbine',688,913,140,110),
      block('noodles','kiosk',1168,928,158,112),
      block('lift-south','stacks',1515,907,176,94)
    ]
  };
}

// Two-unit grid, also used for diagonal stonework, cables and the curves of
// the orrery. Only light cast onto the paving has a soft edge.
const snap = n => Math.round(n / 2) * 2;
const ink = '#100f30', night = '#10142b', gold = '#e6a558', sun = '#fff2a1';
const ice = '#a4ffef', aqua = '#23e5eb', pearl = '#ffeac5', violet = '#8c77d1';
const coral = '#ff5c88', rose = '#fc339a', lime = '#c9ff63';
function box(c,x,y,w,h,color) {
  c.fillStyle=color;
  c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
}
function line(c,x,y,a,b,color,size=2) {
  const count=Math.ceil(Math.max(Math.abs(x-a),Math.abs(y-b))/2)||1;
  c.fillStyle=color;
  for(let i=0;i<=count;i++) c.fillRect(snap(x+(a-x)*i/count),snap(y+(b-y)*i/count),size,size);
}
function fan(c,x,y,top,bottom,h,color) {
  for(let i=0;i<h;i+=2) {
    const r=snap(top+(bottom-top)*i/h);
    box(c,x-r,y+i,2*r,2,color);
  }
}
function oval(c,x,y,w,h,color) {
  for(let i=-h;i<h;i+=2) {
    const r=snap(w*Math.sqrt(Math.max(0,1-((i+1)/h)**2)));
    box(c,x-r,y+i,2*r,2,color);
  }
}
function orbit(c,x,y,w,h,color,size=2,tilt=0) {
  c.fillStyle=color;
  const count=Math.ceil(w*3.3);
  for(let i=0;i<count;i++) {
    const a=2*Math.PI*i/count;
    const dx=Math.cos(a)*w;
    c.fillRect(snap(x+dx),snap(y+h*Math.sin(a)+tilt*dx),size,size);
  }
}
function halo(c,x,y,r,color) {
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,color);
  g.addColorStop(1,color.slice(0,7)+'00');
  box(c,x-r,y-r,2*r,2*r,g);
}
function spark(c,x,y,r,color) {
  box(c,x-1,y-r,2,r*2,color);
  box(c,x-r,y-1,r*2,2,color);
  box(c,x-2,y-2,4,4,color);
}
function gem(c,x,y,r,color) {
  fan(c,x,y-r*2,1,r,r*2,color);
  fan(c,x,y,r,0,r*2,color);
  line(c,x,y-2*r,x-r,y,pearl);
  line(c,x-r,y,x,y+2*r,'#5d699c');
  box(c,x,y-r,2,r*2,'#ffffffaa');
}
function clockSeed(seed) {
  return () => (seed = Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
}

function ground(c,district,layout) {
  drawBiomeGround(c,district,layout);
  const city = district.universe===NEON;
  const roads=layout.paths.filter(l=>!l.id.startsWith('outer-'));
  const random=clockSeed(city?980:739);
  c.save();
  c.translate(0,FOOT);

  if(city) {
    // Acid-dark drainage channels and sideways rails below the bazaar.
    for(const x of [51,392,533,732,1180,1548,1668]) {
      box(c,x,64,18,952,'#090d24');
      box(c,x+2,64,2,952,'#466082');
      for(let y=64;y<1012;y+=14) box(c,x+4,y,12,4,'#352749');
    }
    for(const y of [195,514,910]) {
      box(c,24,y-5,1670,18,night);
      box(c,24,y,1670,2,'#ff497d96');
      for(let x=32;x<1695;x+=22) box(c,x,y-3,4,14,'#5b4975');
    }
  } else {
    // Inlaid panels. The dark recesses below raised pavilions contain
    // suspended flecks of gold rather than walkable seams between slabs.
    for(let j=0;j<20;j++) for(let i=0;i<15;i++) {
      const x=78+116*i+58*(j%2), y=60+50*j;
      const color=['#434371','#544c82','#444574','#393d70'][(i*3+j)%4];
      fan(c,x,y-50,0,58,50,color);
      fan(c,x,y,58,0,50,color);
      line(c,x-58,y,x,y-50,'#9689cc77');
      line(c,x,y-50,x+58,y,'#b999cf77');
      if((i+j)%3===0) spark(c,x,y,6,'#ffe9b970');
    }
    for(const {id,x,y,w,h} of layout.landmarks) {
      if(id.startsWith('outer-')||id==='pass') continue;
      oval(c,x,y,w*.64,h*.72+14,gold);
      oval(c,x,y,w*.64-3,h*.72+10,'#191944');
      for(let i=0;i<65;i++) {
        const a=random()*6.283, r=random();
        box(c,x+Math.cos(a)*r*w*.58,y+Math.sin(a)*r*h*.73,2,2,i%2?pearl:violet);
      }
    }
  }
  c.lineJoin='round';
  c.lineCap='round';
  // Shared passes keep the raised rims out of junctions.
  for(const [delta,color] of (city
    ? [[12,'#13122b'],[6,'#65749b'],[0,'#1c294b'],[-12,'#283957']]
    : [[16,'#251935'],[12,'#cf904c'],[8,'#ffdb85'],[4,'#38295b'],[0,'#7968a2'],[-10,'#63548b']])) {
    c.strokeStyle=color;
    for(const lane of roads) {
      c.lineWidth=lane.width+delta;
      c.beginPath();
      for(const [x,y] of lane.points)c.lineTo(x,y);
      c.stroke();
    }
  }
  for(const {points,width} of roads) for(let j=1;j<points.length;j++) {
    const [x,y]=points[j-1], [xx,yy]=points[j];
    const len=Math.hypot(xx-x,yy-y), h=width/2;
    c.save(); c.translate(x,y); c.rotate(Math.atan2(yy-y,xx-x));
    for(let i=18;i<len-14;i+=city?52:36) {
      if(city) {
        box(c,i,-h+6,25,3,'#bfc9e855');
        box(c,i,h-7,22,2,'#c7e6ff55');
        if(width>=78) box(c,i,-1,18,2,'#ebaf577d');
      } else {
        box(c,i,-h+6,2,width-12,'#31185244');
        box(c,i+2,-h+6,2,width-12,'#ffdfc229');
        for(const s of [-1,1]) box(c,i-2,s*(h-5)-2,5,4,'#ffda81a8');
      }
    }
    c.restore();
  }

  if(city) {
    for(const [x,y] of [[486,512],[119,559],[1250,625],[1610,418],[820,848],[960,776]]) {
      for(let i=-3;i<=3;i++) box(c,x-28,y+9*i,56,4,'#96cadd79');
      for(const s of [-1,1]) box(c,x+s*32,y-34,2,68,'#ffbc6289');
    }
    for(let i=0;i<230;i++) {
      const x=42+random()*1670,y=44+random()*951;
      for(let j=0;j<5;j++) box(c,x+random()*27,y+j*3,3+random()*34,2,j===1?'#79cbee3b':'#0a1a395c');
    }
    // A shadow, an irregular runway of reflected sign light and a fan drain
    // at every shop. The warmest pools indicate sellers of artificial day.
    for(const {x,y,id,h,w} of layout.landmarks) {
      if(id.startsWith('outer-')||id==='pass') continue;
      const k=id==='sun'||id==='meter'?'#ff9b31':x%3?rose:aqua;
      const foot=y+h/2;
      halo(c,x,foot,w*.85,k+'60');
      for(let i=0;i<104;i++) {
        const dx=(random()-.5)*w*.77;
        box(c,x+dx,foot+random()*122,random()*30+4,2,k+(i%3?'44':'24'));
      }
      for(let i=0;i<11;i++) box(c,x-w/2+4*i,foot+18,2,12,'#161531');
    }
    // An enamel transfer echoes the sun above the shop. The lower half has
    // worn away in strips where the service trolleys cross the tramway.
    halo(c,820,726,161,'#eb348639');
    oval(c,820,726,90,52,'#172640');
    orbit(c,820,726,90,52,'#6895bf',3);
    orbit(c,820,726,84,47,'#328da0');
    for(let i=-31;i<28;i+=3) {
      const r=snap(55*Math.sqrt(1-(i/32)**2));
      if(i>0&&i%2===0) continue;
      box(c,820-r,728+i,r*2,3,i<-8?'#d99862':i<0?'#c96659':'#a13674');
    }
    for(let i=0;i<33;i++) {
      const k=random()-.5;
      box(c,820+70*k,712+35*random(),random()*10+1,2,'#2419417e');
    }
    for(const x of [694,954,1132]) {
      box(c,x-24,742,48,18,night);
      for(let i=-18;i<22;i+=8) line(c,x+i,744,x+i-6,756,gold,3);
    }
  } else {
    // The broken X is pieced together only in the reflection at the foot of
    // the register. A narrower set of terraces leads down to the old portal.
    for(const [x,y,r] of [[930,575,68],[820,753,146],[960,188,71],[475,575,47],[1390,560,47]]) {
      oval(c,x,y,r,r*.6,'#342652');
      oval(c,x,y,r-7,r*.6-6,'#49406d');
      for(const k of [.52,.83,.97]) orbit(c,x,y,r*k,r*.6*k,k>.6?'#ebbd70':'#b59dab');
      for(let i=0;i<24;i++) {
        const a=i*Math.PI/12;
        const px=x+r*.9*Math.cos(a),py=y+r*.54*Math.sin(a);
        if(i%3===0) spark(c,px,py,6,pearl);
        else box(c,px,py,3,3,gold);
      }
      for(const s of [-1,1]) {
        line(c,x-r*.53,y-r*.31*s,x+r*.53,y+r*.31*s,gold,6);
        line(c,x-r*.53,y-r*.31*s,x+r*.53,y+r*.31*s,pearl);
      }
      gem(c,x,y,9,aqua);
    }
    for(const [x,y] of [[930,385],[820,971],[508,943],[1340,880],[475,409],[1390,419]]) {
      for(let i=0;i<6;i++) {
        box(c,x-30,y+i*8,60,6,'#453466');
        box(c,x-30,y+i*8,60,2,'#ffdc93');
      }
    }
    // Spilled stained-glass light breaks into coloured lozenges at the
    // foot of the archive. Keep the centre of the public crossing quiet.
    for(const {id,x,y,w,h} of layout.landmarks) {
      if(id.startsWith('outer-')||id==='pass') continue;
      const foot=y+h/2;
      if(id==='register'||id==='balcony'||id.endsWith('crown')) {
        const n=w>250?5:3, span=(w-32)/n;
        for(let i=0;i<n;i++) {
          const px=x-w/2+16+(i+.5)*span, tint=i%2?'#7ed7ff':'#8cfff3';
          halo(c,px,foot+18,75,tint+'41');
          for(let j=0;j<20;j++) {
            const v=Math.floor(random()*4);
            box(c,px-14+v*9,foot+j*3,8,2,tint+'38');
          }
        }
      } else halo(c,x,foot,90,id.endsWith('well')?'#5ae9e872':'#ffb34e4c');
    }
    // Rings of marquetry on the central rosette.
    for(let j=0;j<16;j++) {
      const a=j*Math.PI/8, dx=Math.cos(a)*146,dy=Math.sin(a)*87;
      const color=j%2===0?'#805b94':'#5f6095';
      for(const s of [-1,1]) {
        const px=820+Math.cos(a+.13*s)*95,py=753+Math.sin(a+.13*s)*57;
        line(c,820+.78*dx,753+.78*dy,px,py,color,4);
        line(c,820+.55*dx,753+.55*dy,px,py,color,4);
      }
    }
    halo(c,820,753,72,'#a5fff450');
    for(let i=0;i<390;i++) {
      const x=40+random()*1700,y=64+random()*944;
      box(c,x,y,2+random()*4,2,i%3?'#ffe6c547':'#ffb28e64');
    }
  }
  c.restore();
}

// THREAD PLAZA — the gold side of each moulding catches the same light.
// The register and the balcony physically abut the Route X lock.
function molding(c,x,y,w) {
  box(c,x-4,y,w+8,12,ink);
  box(c,x-2,y+2,w+4,8,'#9b4352');
  box(c,x-2,y+2,w+4,4,gold);
  box(c,x,y+2,w-8,2,sun);
  box(c,x+3,y+8,w-5,2,'#63325d');
}
function pillar(c,x,b,h,r=10) {
  box(c,x-r-3,b-h,r*2+6,h,ink);
  box(c,x-r,b-h,r*2,h,'#733862');
  box(c,x-r,b-h,r*2-4,h,'#c28684');
  box(c,x-r,b-h,r,h,pearl);
  box(c,x-r+4,b-h,2,h,'#b67d80');
  box(c,x,b-h+10,2,h-15,gold);
  for(const z of [b-h,b-12]) molding(c,x-r-2,z,2*r+4);
}
function pennant(c,x,y,w,h,tone) {
  fan(c,x,y+h,w/2,1,w*.6,ink);
  box(c,x-w/2,y,w,h+1,ink);
  box(c,x-w/2+2,y,w-4,h,tone);
  fan(c,x,y+h,w/2-2,0,w*.5,tone);
  box(c,x-w/2+4,y,2,h,gold);
  box(c,x+w/2-6,y,2,h,gold);
  box(c,x-w/2-4,y-2,w+8,4,pearl);
  gem(c,x,y+h*.63,w/5,sun);
}
function dome(c,x,b,r,h,shade) {
  // Ribbed cloisonné roof with a lens in its finial.
  for(let i=0;i<h;i+=2) {
    const k=i/h, w=snap((.13+.87*Math.sin(k*1.72))*r);
    box(c,x-w-4,b-h+i,w*2+8,2,ink);
    box(c,x-w,b-h+i,w*2,2,shade);
    box(c,x-w,b-h+i,w*.68,2,'#5097b0');
    box(c,x-w*.62,b-h+i,w*.42,2,'#80e1d5');
    box(c,x+w*.47,b-h+i,w*.53,2,'#253768');
    if(i%12===6) box(c,x-w,b-h+i,w*2,2,'#122c577c');
    for(const f of [-1,-.38,.38,1]) {
      box(c,x+snap(w*f)-2,b-h+i,5,2,'#ae605d');
      box(c,x+snap(w*f)-2,b-h+i,2,2,sun);
    }
  }
  molding(c,x-r,b-2,2*r);
  box(c,x-3,b-h-25,6,26,gold);
  gem(c,x,b-h-17,7,ice);
  oval(c,x,b-h+1,13,5,gold);
  box(c,x-8,b-h-2,14,2,sun);
}
function niche(c,x,b,w,h,color) {
  const r=w/2;
  for(const [p,tone] of [[0,ink],[3,gold],[6,ink],[9,color]]) {
    oval(c,x,b-h+r,r-p,r-p,tone);
    box(c,x-r+p,b-h+r,2*r-p*2,h-r,tone);
  }
  for(let i=b-h+r+10;i<b-15;i+=22) {
    line(c,x-r+10,i,x+r-13,i+13,'#fffada72');
    line(c,x-r+10,i+13,x+r-13,i,'#11277477');
  }
  box(c,x-1,b-h+8,2,h-8,ink);
  box(c,x-r+5,b-h+r+5,w-10,3,ink);
  gem(c,x,b-h+r+4,5,pearl);
}
function ledger(c,x,y,scale) {
  c.save();
  c.translate(x,y);
  c.scale(scale,scale);
  for(const s of [-1,1]) {
    c.save(); c.scale(s,1);
    // Each column of vellum curves towards a recessed stitched spine.
    for(let i=0;i<56;i+=2) {
      const relief=snap(7*Math.sin(i/17));
      box(c,i,-29-relief,2,68,ink);
      box(c,i,-27-relief,2,63,'#a6355a');
      box(c,i,-25-relief,2,59,'#f3a15f');
      if(i<52) {
        box(c,i,-24-relief,2,55,'#ab6754');
        box(c,i,-24-relief,2,51,i<8?'#d7a268':i<26?'#ffde9a':pearl);
        for(let l=0;l<7;l++) {
          const y0=l*6-19-relief;
          if(i>8 && i<48) {
            box(c,i,y0,2,1,'#b58570');
            if(l!==3 && i<44-((l*7)%13) && (i+l)%11>1)
              box(c,i,y0-2,2,2,l===0?'#ab4551':'#5c3150');
          }
        }
      }
    }
    c.restore();
  }
  box(c,-2,-23,4,57,'#69385c');
  box(c,15,12,7,29,'#e02e61');
  box(c,15,12,2,29,'#ffb171');
  c.restore();
}
function archive(c,b) {
  const {w,id}=b, r=w/2;
  const left=id==='register', right=id==='balcony';
  const low=id==='folio'||id==='echo';
  const height=low?86:left||right?164:130;
  const roof=-height, stripe=left||id==='echo'?'#952556':'#235396';
  box(c,-r,roof,w,height,ink);
  box(c,-r+4,roof+4,w-8,height-8,'#503666');
  for(let i=0;i<height-17;i+=12) {
    box(c,-r+5,roof+i+3,w-10,2,'#9d6893');
    for(let j=12+i%24;j<w-15;j+=34) box(c,-r+j,roof+i+5,2,10,'#302652');
  }
  // Blue leaded-glass openings with a narrow bay for the public register.
  const bays=w>250?5:w>200?3:2,span=(w-32)/bays;
  for(let i=0;i<bays;i++) {
    const x=-r+16+(i+.5)*span;
    niche(c,x,-16,Math.min(span-4,56),height-33,(i+Number(left))%2?'#7fbaf5':'#59d9cc');
    if(i && !low) pillar(c,x-span/2,-13,height-27,5);
  }
  for(const s of [-1,1]) pillar(c,s*(r-16),-4,height-6,9);
  molding(c,-r+3,-12,w-6);
  molding(c,-r+2,roof,w-4);
  if(low) {
    molding(c,-r+10,roof-8,w-20);
    if(id==='folio') ledger(c,0,-46,.89);
    else for(const s of [-1,1]) pennant(c,s*29,roof+14,30,39,stripe);
    return;
  }
  if(left||right) {
    // Coloured glass gallery with a gold parapet high over the doorways.
    for(let i=-r+16;i<=r-14;i+=16) {
      box(c,i,roof-23,5,24,'#ae5d71');
      box(c,i,roof-23,2,24,pearl);
    }
    molding(c,-r+2,roof-30,w-4);
    for(const s of [-1,1]) {
      dome(c,s*(r-36),roof-35,28,30,'#396493');
      pennant(c,s*(r-45),roof+11,31,76,stripe);
    }
    if(left) {
      box(c,-68,-41,136,35,ink);
      molding(c,-70,-45,140);
      molding(c,-68,-15,136);
      ledger(c,0,-67,1.08);
    } else {
      fan(c,0,-69,96,79,32,'#d58c64');
      fan(c,0,-66,88,74,25,'#4e4b7f');
      for(let i=-3;i<=3;i++) pillar(c,i*20,-28,34,4);
      molding(c,-76,-33,152);
      molding(c,-82,-70,164);
      pennant(c,0,-69,44,37,'#982553');
    }
  } else {
    dome(c,0,roof-4,Math.min(83,r-8),56,'#396493');
    for(const s of [-1,1]) pennant(c,s*(r-40),roof+10,27,57,stripe);
  }
}
function pavilion(c,b) {
  const {w,id}=b, r=w/2;
  const tall=id.endsWith('-crown'), high=id==='needle';
  const roof=tall?-139:-55;
  box(c,-r+5,roof+12,w-10,-roof-13,ink);
  if(tall) {
    for(let i=-1;i<=1;i++) niche(c,i*(w-26)/3,-21,40,113,i===0?coral:aqua);
    for(const s of [-1,1]) pillar(c,s*(r-14),-10,131);
    dome(c,0,roof-5,r-8,77,'#286297');
    molding(c,-r,roof+5,w);
    molding(c,-r,-18,w);
    pennant(c,0,-131,42,66,'#aa3061');
    return;
  }
  for(let i=0;i<3;i++) {
    const rr=r-i*5, y=-19-i*12;
    oval(c,0,y,rr,20,ink);
    oval(c,0,y-3,rr-3,18,gold);
    oval(c,0,y-6,rr-7,16,i<2?'#453863':'#3880ac');
  }
  orbit(c,0,-47,r-14,13,ice);
  if(high) {
    gem(c,0,-52,13,aqua);
    return;
  }
  const orb=id==='orrery'||id==='hours', lens=orb?28:18;
  if(orb) {
    oval(c,0,-109,lens+4,lens+4,ink);
    oval(c,0,-109,lens,lens,'#297bba');
    oval(c,-4,-112,lens-5,lens-4,'#20d7cb');
    oval(c,-9,-118,11,8,ice);
    orbit(c,0,-109,r-16,16,gold,4,-.33);
    orbit(c,0,-109,r-16,16,sun,2,-.33);
  } else {
    for(let i=-2;i<=2;i++) {
      const h=32-Math.abs(i)*10;
      box(c,i*20-2,-44-h,4,h,aqua);
      box(c,i*20-2,-44-h,2,h,ice);
      gem(c,i*20,-47-h,5,ice);
    }
  }
  for(const s of [-1,1]) pillar(c,s*(r-16),-21,orb?61:31,6);
}
function routeLock(c,b) {
  const open=b.opened;
  // No sill across the open road. The lifted shutter exposes clear paving.
  if(!open) {
    box(c,-80,-126,160,126,ink);
    for(let i=-7;i<=7;i++) {
      box(c,i*10-4,-105,8,103,i%2?'#723765':'#482859');
      box(c,i*10-3,-105,2,100,'#d05e87');
    }
    for(const s of [-1,1]) {
      line(c,-58,-58+s*39,56,-58-s*39,ink,11);
      line(c,-56,-56+s*39,57,-56-s*39,gold,6);
      line(c,-54,-54+s*39,59,-54-s*39,pearl);
    }
    molding(c,-77,-12,154);
    gem(c,0,-52,12,coral);
  }
  for(const s of [-1,1]) {
    pillar(c,s*76,-2,143,10);
    pillar(c,s*59,-11,110,6);
    gem(c,s*76,-71,7,open?ice:coral);
    for(let i=0;i<5;i++) box(c,s*(54+i*4)-6,-117+i*6,12,5,gold);
  }
  molding(c,-85,-133,170);
  molding(c,-88,-144,176);
  const color=open?aqua:coral;
  oval(c,0,-151,72,65,ink);
  oval(c,0,-151,67,61,'#884863');
  oval(c,0,-151,64,59,gold);
  oval(c,0,-151,58,54,'#2c214e');
  orbit(c,0,-151,49,45,'#9d6db0',3);
  for(let i=0;i<16;i++) {
    const a=i*Math.PI/8;
    spark(c,Math.cos(a)*57,-151+Math.sin(a)*53,i%4?3:8,sun);
  }
  for(const s of [-1,1]) {
    orbit(c,0,-151,71,21,gold,4,s*.44);
    orbit(c,0,-151,71,21,pearl,2,s*.44);
  }
  oval(c,0,-151,23,23,ink);
  oval(c,0,-151,19,19,color);
  oval(c,-4,-155,12,12,open?ice:'#ffcd84');
  gem(c,0,-151,6,sun);
  gem(c,0,-220,11,color);
}

// RAINLINE — strip lights and hand-set dot-matrix lettering. Each sign is
// part of a building, outside the UI and readable in the two localizations.
const glyphs = {
  A:[14,17,17,31,17,17,17], D:[30,17,17,17,17,17,30],
  E:[31,16,16,30,16,16,31], G:[14,17,16,23,17,17,14],
  H:[17,17,17,31,17,17,17], I:[31,4,4,4,4,4,31],
  L:[16,16,16,16,16,16,31], M:[17,27,21,21,17,17,17],
  N:[17,25,25,21,19,19,17], O:[14,17,17,17,17,17,14],
  R:[30,17,17,30,20,18,17], S:[15,16,16,14,1,1,30],
  T:[31,4,4,4,4,4,4], X:[17,17,10,4,10,17,17],
  0:[14,17,19,21,25,17,14],1:[4,12,4,4,4,4,14],9:[14,17,17,15,1,1,30],
  '-':[0,0,0,31,0,0,0]
};
function marquee(c,x,y,title,size,neon) {
  const width=(title.length*6-1)*size;
  box(c,x-width/2-9,y-9,width+18,18+size*7,night);
  box(c,x-width/2-6,y-6,width+12,12+size*7,neon);
  box(c,x-width/2-4,y-4,width+8,8+size*7,'#1c102f');
  for(let n=0;n<title.length;n++) {
    glyphs[title[n]]?.forEach((bits,j)=>{
      for(let i=0;i<5;i++) if(bits&(16>>i)) box(c,x-width/2+(n*6+i)*size,y+j*size,size,size,neon);
    });
  }
}
function lamp(c,x,y,top,color) {
  box(c,x-1,top,2,y-top,night);
  box(c,x-6,y-15,12,30,night);
  oval(c,x,y,11,13,night);
  oval(c,x,y,9,12,color);
  box(c,x-5,y-10,3,18,pearl);
  for(let j=-8;j<=8;j+=6) box(c,x-8,y+j,16,2,'#580f4766');
  box(c,x-1,y+15,2,7,color);
}
function tarpaulin(c,x,y,w,h,tint,shade) {
  const sheets=Math.ceil(w/29);
  for(let j=0;j<h;j+=2) {
    const k=j/h, span=(w-36+36*k)/sheets;
    box(c,x-span*sheets/2-3,y+j,span*sheets+6,3,night);
    for(let i=0;i<sheets;i++) {
      const px=x+snap((i-sheets/2)*span);
      const base=i%3===0?shade:tint;
      box(c,px,y+j,Math.ceil(span),2,base);
      box(c,px,y+j,4,2,'#ffffff68');
      box(c,px+span-7,y+j,5,2,'#1f165a7d');
      if(j%14===0) box(c,px,y+j,span,2,'#14063348');
      if(i%4===2 && j>h/2 && j<h*.78) box(c,px+5,y+j,13,2,shade);
      if(i%3===1 && j>h*.25 && j<h*.55) box(c,px+7,y+j,4+Math.floor(j%7),2,'#201535');
    }
  }
  box(c,x-w/2-3,y+h,w+6,5,night);
  for(let i=0;i<sheets;i++) {
    const width=w/sheets, x0=x-w/2+width*i;
    const flap=i%4===2?6:11;
    box(c,x0,y+h,width-2,flap,i%3===0?shade:tint);
    box(c,x0,y+h,width-2,3,'#ffffff94');
    box(c,x0,y+h+flap,width-2,2,night);
  }
}
function vent(c,x,y) {
  box(c,x-19,y-17,39,35,night);
  box(c,x-17,y-15,35,29,'#4e547b');
  box(c,x-14,y-12,29,25,'#232245');
  for(let j=-10;j<=10;j+=4) box(c,x-14,y+j,28,2,'#74829d');
  box(c,x+10,y-14,4,24,'#2c2145');
}
function pipe(c,x,y,h) {
  box(c,x-8,y,16,h,night);
  box(c,x-6,y,10,h,'#4b4472');
  box(c,x-4,y,2,h,'#ada3c4');
  for(let i=2;i<h;i+=35) {
    box(c,x-7,y+i,15,5,night);
    box(c,x-6,y+i,13,2,'#5e7098');
  }
}
function cargo(c,x,b,w,color) {
  box(c,x,b-21,w,21,night);
  box(c,x+2,b-19,w-4,17,'#614066');
  box(c,x+3,b-18,w-6,3,color);
  box(c,x+3,b-13,6,9,'#292540');
  box(c,x+w-15,b-12,10,6,'#ffd7af');
}
function bottles(c,x,y,n) {
  for(let i=0;i<n;i++) {
    const k=x+i*11, height=8+i*7%10;
    const color=[aqua,coral,sun,'#a394ff',lime][i%5];
    box(c,k,y-height,8,height,color);
    box(c,k+2,y-height-3,4,3,color);
    box(c,k+1,y-height+2,2,height-3,'#fffffcad');
    box(c,k,y-4,8,2,'#26103776');
  }
}
function vendor(c,b) {
  const {w,id}=b, r=w/2;
  const short=id==='tea'||id==='noodles';
  const hub=id==='sun', awning=id==='ghostline'||id==='awning';
  const height=hub?156:short?100:136;
  const tint=hub?rose:awning?'#0cbbda':short?coral:'#ff8349';
  const trim=hub?sun:awning?ice:short?'#ffc565':lime;
  const roof=-height;
  const count=hub?4:w>200?3:2;
  const bay=(w-28)/count;
  box(c,-r,roof,w,height,night);
  box(c,-r+4,roof+4,w-8,height-9,'#382653');
  for(let i=0;i<count;i++) {
    const x=-r+14+i*bay;
    box(c,x,roof+4,bay-5,height-16,night);
    box(c,x+3,roof+6,bay-11,height-28,'#482049');
    box(c,x+4,-64,bay-12,39,'#9b4865');
    for(let j=1;j<=2;j++) {
      const y=-j*19-9;
      box(c,x+4,y,bay-13,4,night);
      bottles(c,x+7,y,Math.floor((bay-13)/11));
    }
    box(c,x+3,-26,bay-10,19,'#2a2e56');
    for(let k=9;k<bay-16;k+=10) box(c,x+k,-22,5,13,'#494365');
    box(c,x,-29,bay-5,3,tint);
    box(c,x,-29,bay-6,1,pearl);
    box(c,x+bay-5,roof,5,height,night);
  }
  for(const s of [-1,1]) pipe(c,s*(r-8),roof,height-4);
  const canopy=short?26:hub?68:51;
  tarpaulin(c,0,-74-canopy,w+10,canopy,tint,hub?'#8a3887':awning?'#35479c':'#a82866');
  if(hub) {
    // Giant metered sun, backdrop of cut-out tower roofs and a rental timer.
    box(c,-160,-183,320,43,night);
    for(let i=-12;i<=12;i++) {
      const x=i*12, h=12+Math.abs(i*43)%33;
      box(c,x-5,-180-h,10,h,'#291734');
      for(let j=4;j<h;j+=6) box(c,x-2,-180-j,4,2,j%4?rose:gold);
    }
    oval(c,0,-193,84,66,night);
    for(let j=-62;j<62;j+=2) {
      const span=snap(78*Math.sqrt(1-(j/62)**2));
      if(j>2 && j%10<4) continue;
      const color=['#ffea94','#ffcb51','#ff9e38','#ff694c','#ff497b','#f02691','#b81b86'][Math.floor((j+62)/18)];
      box(c,-span,-193+j,2*span,2,color);
    }
    for(const s of [-1,1]) {
      vent(c,s*157,-167);
      box(c,s*120-12,-202,24,61,'#335373');
      for(let j=0;j<6;j++) box(c,s*120-8,-198+j*10,16,7,j<4?gold:rose);
      box(c,s*100,-227,3,54,night);
      box(c,s*100-1,-230,5,6,rose);
    }
    marquee(c,0,-167,'NADIR-9',5,sun);
    marquee(c,0,-104,'01 MIN',3,aqua);
  } else if(!short) {
    if(awning) marquee(c,0,roof-7,'GHOSTLINE',3,ice);
    else {
      vent(c,-r+35,roof-2);
      vent(c,r-35,roof-2);
      marquee(c,0,roof-5,'01',3,lime);
    }
  } else {
    const sign=id==='tea'?'01':'09';
    marquee(c,0,-92,sign,2,sun);
  }
  for(const s of [-1,1]) {
    lamp(c,s*(r-21),-50,-82,trim);
    if(!short) lamp(c,s*(r-45),-62,-92,tint);
  }
  for(let i=0;i<count;i++) {
    halo(c,-r+14+(i+.5)*bay,-49,48,tint+'48');
  }
  if(hub) {
    halo(c,0,-184,124,'#ff912a36');
    halo(c,0,-93,86,'#25eaff21');
  }
  if(!short) {
    cargo(c,-r-3,2,32,trim);
    cargo(c,r-37,0,36,tint);
    cargo(c,r-35,-19,30,trim);
  }
}
function elevators(c,b) {
  const {id,w,h}=b,r=w/2;
  const lift=id==='lift'||id==='lift-south', low=id==='lift-south'||id==='battery';
  const roof=low?-102:-h-44;
  const accent=lift?rose:id==='meter'?sun:aqua;
  box(c,-r,roof,w,-roof,night);
  box(c,-r+4,roof+4,w-8,-roof-9,'#38305d');
  for(let i=0;i<2;i++) {
    const px=-r+16+(w-40)*i;
    pipe(c,px,roof-10,-roof+6);
    box(c,px-6,roof-14,12,4,accent);
  }
  for(let x=-r+32;x<r-32;x+=16) {
    for(let y=roof+11;y<-74;y+=17) {
      box(c,x,y,11,14,night);
      if((x+y)%3!==0) box(c,x+2,y+2,7,9,(x+y)%5?accent:gold);
    }
  }
  if(lift) {
    for(let y=-74;y>=roof+27;y-=43) {
      box(c,-r+2,y,w-4,5,night);
      box(c,-r+4,y,w-8,2,'#677790');
    }
    box(c,-57,-84,114,80,night);
    box(c,-49,-76,98,68,'#454e75');
    for(let i=0;i<11;i++) box(c,-48,-72+i*6,96,3,'#232044');
    box(c,-50,-77,100,2,accent);
    for(const s of [-1,1]) line(c,s*22,-33,0,-51,accent,5);
    marquee(c,0,-93,'N-9',3,ice);
    cargo(c,-r,-2,32,gold);
    cargo(c,-r+3,-22,28,rose);
  } else {
    for(let x=-r+36;x<r-24;x+=44) vent(c,x,-30);
    marquee(c,0,-69,id==='meter'?'01 MIN':id==='battery'?'09':'HELIX',2,accent);
  }
}
function rainLock(c,b) {
  const tint=b.opened?ice:rose;
  for(const s of [-1,1]) {
    pipe(c,s*62,-146,146);
    box(c,s*57-5,-67,11,65,night);
    box(c,s*57-2,-62,4,52,tint);
    lamp(c,s*53,-92,-130,tint);
  }
  box(c,-70,-140,140,38,night);
  box(c,-65,-135,130,24,'#413252');
  for(let j=-58;j<=57;j+=16) box(c,j,-130,9,12,'#ba637c');
  if(!b.opened) {
    box(c,-52,-110,104,108,night);
    for(let i=-105;i<0;i+=8) {
      box(c,-50,i,100,5,'#723065');
      box(c,-50,i,100,1,'#ff8480');
    }
    for(const s of [-1,1]) {
      line(c,-36,-54+s*34,34,-54-s*34,night,9);
      line(c,-34,-52+s*34,36,-52-s*34,rose,5);
      line(c,-33,-51+s*34,37,-51-s*34,pearl);
    }
  } else {
    for(const s of [-1,1]) line(c,s*18,-88,0,-100,ice,4);
  }
  marquee(c,0,-131,'HELIX',3,tint);
}

// Static portions bake once at native size. Relays change only the shutter
// variant. Occlusion, way lights and moving lenses never enter the cache.
const facades = new Map();
function paint(c,b,city) {
  if(city) {
    if(b.id==='pass') rainLock(c,b);
    else if(b.kind==='kiosk'||b.id==='sun') vendor(c,b);
    else elevators(c,b);
  } else {
    if(b.id==='pass') routeLock(c,b);
    else if(b.kind==='stacks') archive(c,b);
    else pavilion(c,b);
  }
}
function sprite(c,b,city,height) {
  if(typeof document==='undefined'||!c.drawImage) {
    paint(c,b,city);
    return;
  }
  const key=(city?'rain-':'thread-')+b.id+(b.opened?'-open':'');
  let art=facades.get(key);
  if(!art) {
    art=document.createElement('canvas');
    art.width=b.w+72; art.height=height+24;
    const brush=art.getContext('2d');
    brush.translate(art.width/2,height);
    paint(brush,b,city);
    facades.set(key,art);
  }
  c.drawImage(art,-art.width/2,-height);
}
function prop(c,district,b,time=0,{player,reducedMotion=false}={}) {
  if(b.id.startsWith('outer-'))return;
  const {w,x,y,h,id}=b, city=district.universe===NEON;
  const t=reducedMotion?0:time, bob=snap(5*Math.sin(t*2.7+x));
  const height=city ? (id==='sun'?274:id==='lift'||id==='heights'?h+72:Math.max(h+68,172))
    : id==='pass'?253:id==='register'||id==='balcony'?286:id.endsWith('crown')?267:
      id==='folio'||id==='echo'||id.endsWith('well')?111:240;
  c.save();
  c.translate(x,y+FOOT+h/2);
  if(!b.opened) {
    box(c,-w/2,-h,w,h,'#090d2bb0');
    box(c,-w/2+7,-h+16,w+7,h,'#160d2887');
    box(c,-w/2+11,3,w-7,5,'#0e071ea2');
  }
  if(player&&player.y<y) {
    const d=Math.max(0,Math.abs(player.x-x)-w/2,y+h/2-height-player.y);
    c.globalAlpha*=.29+.71*Math.min(1,d/30);
  }
  sprite(c,b,city,height);
  if(city) {
    if(id==='sun') {
      // A paid minute pours from a bright cell into an empty one.
      const level=Math.floor((t%60)/10);
      for(const s of [-1,1]) {
        for(let i=0;i<6;i++) box(c,s*120-8,-198+i*10,16,7,(s>0?5-i:i)>=level?sun:rose);
      }
      spark(c,snap(Math.sin(t*.8)*63),-224+bob,7,sun);
    }
    if(id==='pass') {
      for(let i=-54;i<=54;i+=12)
        box(c,i,-105,6,3,b.opened?ice:coral);
    } else {
      const px=-w/2+11+snap((w-26)*((t*.27+x/313)%1));
      box(c,px,-6,9,2,ice);
      const n=(t*1.27+x*.02)%1;
      box(c,w/2-26,snap(-35+48*n),2,8,ice);
    }
  } else if(id==='pass'||id==='orrery'||id==='hours') {
    const gate=id==='pass', phase=t*.94, dx=snap(Math.cos(phase)*(gate?71:w/2-16));
    const dy=(gate?-151:-109)+snap(18*Math.sin(phase)+dx*(gate ? .44 : -.33));
    spark(c,dx,dy,8,pearl);
    if(b.opened) {
      for(let i=0;i<3;i++) {
        const yy=-14-i*24+bob;
        line(c,-13,yy,0,yy-8,ice,3);
        line(c,0,yy-8,13,yy,ice,3);
      }
    }
  } else if(id==='register'||id==='balcony') {
    for(let i=0;i<4;i++) {
      const z=t*.55+i*1.57;
      const x0=snap(Math.cos(z)*55), y0=-128+snap(15*Math.sin(z*1.5));
      box(c,x0-5,y0-7,11,15,pearl);
      box(c,x0-4,y0-6,9,3,gold);
      box(c,x0-4,y0,7,2,violet);
      spark(c,x0-5,y0+5,3,sun);
    }
  } else if(id.endsWith('well')) {
    for(let i=-2;i<=2;i++) spark(c,i*20,-80+bob+10*Math.abs(i),5,ice);
  }
  c.restore();
}
function air(c,district,layout,time=0,{reducedMotion=false}={}) {
  const t=reducedMotion?0:time, city=district.universe===NEON;
  const {worldW:w,worldH:h}=district;
  c.save(); c.translate(0,FOOT);
  if(city) {
    for(const {id,x,y,w:width,h:height} of layout.landmarks) {
      if(id.startsWith('outer-')||id==='pass')continue;
      for(let j=0;j<11;j++) {
        const wave=3*t+17*j;
        box(c,x+snap(width*.37*Math.cos(wave*.34)),y+height/2+6+5*j,
          6+snap((.65+Math.sin(wave)*.5)*22),2,id==='sun'?'#ff8b578e':'#55eaff6c');
      }
    }
    // A public advertisement rides its cable across the tops of the shops.
    const wire=x=>-43*Math.cos((x-486)*Math.PI*2/764)+255;
    for(let x=484;x<1250;x+=4) box(c,x,wire(x),5,3,'#151636');
    const carriage=864+snap(354*Math.sin(t*.23));
    const railY=snap(wire(carriage));
    box(c,carriage-2,railY,4,11,'#232245');
    marquee(c,carriage,railY+16,'01 MIN',2,coral);
    for(let i=0;i<430;i++) {
      const x=snap((i*799+t*67)%w);
      const y=snap((i*113+t*(315+i%5*60))%h);
      if(i%5===0) {
        box(c,x-4,y,12,2,'#83ecff6c');
        box(c,x-2,y-2,6,2,'#98afce6c');
      } else {
        box(c,x,y,2,7,'#c4f2ff63');
        box(c,x+2,y+7,2,6,'#a8cded4a');
      }
    }
  } else {
    for(let i=0;i<145;i++) {
      const x=snap((i*713+w+15*Math.cos(i+t))%w);
      const y=snap((i*863+h-(t*(8+i%6)%h))%h);
      const r=2+snap(2+2*Math.sin(i+t*2));
      if(i%4===0) spark(c,x,y,r,'#fff0b790');
      else box(c,x,y,3,3,i%2?'#92ffe2ac':'#f0c2ffb6');
    }
    // Individual thread ends shuttle between terminals and the register.
    for(const s of [-1,1]) for(let i=0;i<7;i++) {
      const n=(t*.21+i/7)%1;
      const px=930+s*snap(455*n);
      const py=575+snap(s*Math.sin(7*n)*9);
      box(c,px,py,6,2,s===1?'#98ffe594':'#ffd170ae');
    }
  }
  c.restore();
}

export default {
  [NEXUS]: {
    plan:plazaPlan,ground,prop,air,
    brief:'Deux embranchements longent les pavillons suspendus de la galerie nord. Le balcon de la Route X domine les deux escaliers latéraux et le registre de Mirelle. Les fils dorés se croisent sur une rose de pierre violette, devant les escaliers qui rejoignent les deux quais.',
    sprites: {
      register:'Registre de Mirelle. Deux ailes de vélin bombées, couture sombre et ruban carmin sur un lutrin de cuivre. Réserver une ligne vierge à mi-page sous les verrières et les fanions pourpres.',
      balcony:'Balcon de la Route X. Une tribune en saillie et sept colonnettes claires soutiennent un fanion grenat. Au-dessus, la galerie dorée s’étire entre deux petits dômes de verre turquoise.',
      pass:'Serrure de la Route X. Deux orbites d’or se croisent sur une lentille suspendue. Fermée, la grille prune porte un grand X et une gemme corail. Ouverte, la lentille devient turquoise et trois chevrons éclairent le sol sous l’arche.',
      folio:'Pupitre du quai. Petit volume ouvert avec tranche dorée et ruban, devant deux ogives à vitrail dont la clé centrale est un losange de verre.',
      'west-crown':'Pavillon des Trames. Trois baies en arc sous une coupole nervurée de métal doré, éclaircie à gauche jusqu’au vert d’eau. Un étendard framboise tombe entre les deux colonnes extérieures.',
      'east-well':'Bassin des échos. Trois vasques elliptiques superposées, paroi indigo sertie de laiton, cinq jets bleu glacier portant des éclats de verre.'
    }
  },
  [NEON]: {
    plan:bazaarPlan,ground,prop,air,
    brief:'À Nadir-9, les deux chaussées du bazar sont étagées entre une passerelle publicitaire et les étals de la Ligne-Pluie. Les bâches de Ghostline couvrent la rue latérale. Des drains traversent la chaussée mauve, où chaque marchand de lumière projette le reflet de ses réserves de jour.',
    sprites: {
      sun:'Comptoir du jour à la minute. Derrière quatre vitrines, un immense soleil artificiel à bandes horizontales passe de la pêche au fuchsia. Deux jauges sur les côtés, minuterie bleue et grandes bâches rapiécées sur les fioles.',
      stalls:'Étal des minutes. Échoppe orange et lie-de-vin avec un drap percé, deux rangées de fioles à contre-jour et des caisses de transport au pied des montants.',
      pass:'Portique Helix. Une traverse lumineuse sur deux tuyaux cerclés. Fermé, un rideau métallique magenta est barré d’une croix rose. Ouvert, le rideau est enroulé et le chevron de passage devient vert d’eau.',
      awning:'Auvent Ghostline. Trois baies d’étagères, une bâche bleu pétrole cousue de bandes turquoise et des lanternes suspendues aux coins du toit.',
      lift:'Ascenseur du marché vertical. Haut châssis d’acier bleu, conduits extérieurs cerclés, fenêtres roses en dégradé et volet à lames horizontales barré d’un chevron.',
      battery:'Réserve du quai. Réservoir sombre à conduites apparentes et grilles d’aération violettes avec un afficheur cyan à deux chiffres.'
    }
  }
};
