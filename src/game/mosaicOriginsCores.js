// The crossing follows the upper balcony at the Nexus and the elevated
// advertising rail in Nadir-9. Neither the central shortcuts nor the walk
// to the three panoramas require moving the game's fixed mission markers.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';

function nexusPlan() {
  const rim=[[180,245],[290,350],[515,350],[638,227],[792,227],[854,165],[960,165],
    [1075,280],[1234,280],[1366,148],[1540,148],[1637,245],[1740,245]];
  return {
    landmarks:[
      block('axis','turbine',865,447,260,134),
      block('names','stacks',556,450,190,103),
      block('quill','kiosk',1176,437,173,136),
      block('scope','turbine',328,210,89,80),
      block('oriel','kiosk',654,112,156,111),
      block('vow','planter',1158,128,112,133),
      block('glass','turbine',1428,357,134,170),
      block('mirror','planter',240,614,150,108),
      block('alcove','stacks',1628,609,114,184),
      block('sphere','turbine',225,918,145,98),
      block('way','kiosk',1377,913,163,85),
      block('arch-left','planter',573,906,102,88),
      block('pass','gate',690,906,126,56),
      block('arch-right','planter',774,906,40,102)
    ],
    paths:[
      path('route-x',64,...rim),
      path('vault',64,[180,245],[100,325],[100,785],[384,785],[384,1040],[1740,1040],[1740,245]),
      path('east-dock',78,[1740,812],[1460,812],[1288,736],[607,736],[514,812],[405,812],[384,785]),
      path('vista',56,[960,165],[960,212],[851,321],[702,321],[638,257],[638,227]),
      path('folio',69,[384,785],[384,350]),
      path('echo',61,[384,569],[1270,569],[1451,489],[1550,489],[1637,402],[1637,245]),
      path('atlas',52,[690,1040],[690,569],[702,321]),
      path('needle',50,[1042,247],[1042,719],[1059,736]),
      path('halo',48,[1234,280],[1312,358],[1312,550]),
      path('inner-ring',67,[690,569],[690,665],[772,747],[967,747],[1042,672],[1042,569]),
      path('anchor',68,[938,1040],[938,747],[861,670],[861,569]),
      path('sail',72,[1460,812],[1460,489]),
      path('return',56,[1132,736],[1132,1040]),
      path('votive',52,[1550,812],[1550,1040])
    ],
    flow:run(...STREET_ROUTES['Nexus de Convergence'].slice(3),rim[1],rim[3],rim[6],rim[8],rim[10]),
    sites:[site('A',180,245,'Sceau du départ','Departure seal'),site('B',1740,1040,'Sceau du retour','Return seal')]
  };
}

function nadirPlan() {
  const rail=[[180,245],[325,245],[325,133],[640,133],[640,252],[1006,252],[1006,117],
    [1238,117],[1238,246],[1548,246],[1548,340],[1740,340],[1740,245]];
  return {
    landmarks:[
      block('daylight','kiosk',839,427,242,141),
      block('canopy','stacks',516,414,218,162),
      block('vault','turbine',1160,392,191,167),
      block('trader','kiosk',266,403,145,186),
      block('duct','turbine',512,231,123,73),
      block('meter','stacks',843,109,175,102),
      block('antenna','turbine',1400,99,117,77),
      block('ghost','kiosk',1426,413,159,156),
      block('west-stall','stacks',226,725,131,114),
      block('shutter','turbine',1611,493,91,121),
      block('pass','gate',1611,618,49,116),
      block('sink','stacks',1611,751,96,134),
      block('rail-yard','turbine',552,910,240,97),
      block('night-stall','kiosk',1225,902,172,90),
      block('substation','turbine',182,920,110,95)
    ],
    paths:[
      path('billboard',60,...rail),
      path('freight',81,[180,245],[110,245],[110,1040],[1740,1040],[1740,245]),
      path('rain-line',83,[110,565],[378,565],[378,540],[1440,540],[1440,618],[1740,618]),
      path('awning',52,[378,565],[378,245],[325,245]),
      path('lumen',50,[661,252],[661,540]),
      path('archive',54,[1006,252],[1006,540]),
      path('pitch',46,[1300,246],[1300,540]),
      path('stairs',66,[1440,618],[1440,685],[1440,872],[1740,872]),
      path('lift',56,[1548,340],[1548,618]),
      path('junction',70,[110,815],[405,815],[405,780],[1440,780]),
      path('alley',54,[378,565],[378,780],[405,780]),
      path('pawn',62,[340,815],[340,1040]),
      path('taxi',68,[804,540],[804,780],[727,857],[727,1040]),
      path('amplifier',54,[1006,540],[1006,780],[1043,817],[1043,1040]),
      path('stalls',52,[1440,872],[1440,1040])
    ],
    flow:run(...STREET_ROUTES['Neon Requiem'].slice(3),rail[1],rail[3],rail[5],rail[8],rail[10]),
    sites:[site('A',1740,245,'Borne Ghostline','Ghostline meter'),site('B',110,1040,'Étal de nuit','Night stall')]
  };
}

const ink='#0b102b', ice='#b9fffa', cyan='#49f7ec', gilt='#e9ac60', ivory='#fff0bb';
const coral='#ff508e', violet='#ab91ff';
const tau=2*Math.PI;
function box(c,x,y,w,h,tone) {
  c.fillStyle=tone; c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
}
function shape(c,pts,color,width=0) {
  c.beginPath();
  for(const [x,y] of pts) c.lineTo(x,y);
  if(width) { c.lineWidth=width; c.strokeStyle=color; c.stroke(); }
  else { c.fillStyle=color; c.fill(); }
}
function oval(c,x,y,rx,ry,color,edge,width=2) {
  c.beginPath(); c.ellipse(x,y,rx,ry,0,0,tau);
  if(color) { c.fillStyle=color; c.fill(); }
  if(edge) {c.strokeStyle=edge; c.lineWidth=width; c.stroke();}
}
function glow(c,x,y,r,color) {
  const halo=c.createRadialGradient(x,y,0,x,y,r);
  halo.addColorStop(0,color);halo.addColorStop(1,color.slice(0,7)+'00');
  box(c,x-r,y-r,r*2,r*2,halo);
}
function sparkle(c,x,y,r,tone) {
  box(c,x-r,y-1,r*2,2,tone);box(c,x-1,y-r*1.3,2,r*2.6,tone);
  box(c,x-2,y-2,4,4,ivory);
}
function tonal(c,left,y,right,v,colors) {
  const g=c.createLinearGradient(left,y,right,v);
  colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));
  return g;
}

function foundation(c,district,layout,night) {
  drawBiomeGround(c,district,layout);
  c.save();
  c.translate(0,FOOT);
  const local=layout.paths.filter(p=>!p.id.startsWith('outer-'));
  // Soften the join to the east arcade and the south terrace.
  const tone=night?'#161c3b':'#24204e';
  box(c,19,10,1861,1054,tone+'df');
  box(c,1880,10,64,1054,tonal(c,1880,0,1944,0,[tone+'df',tone+'00']));
  box(c,19,1064,1861,68,tonal(c,0,1064,0,1132,[tone+'df',tone+'00']));
  for(let i=0;i<1900;i++) {
    const x=(i*347)%1849+37, y=(i*457)%1023+29;
    if(night) box(c,x,y,4+i%29,2,i%8?'#aab5fb17':'#d57af428');
    else if(i%71) box(c,x,y,i%3+1,2,i%5?'#80cdf355':'#ffce99bd');
    else sparkle(c,x,y,4,'#e1befc');
  }
  c.lineCap=c.lineJoin='round';
  const layers=night?
    [[14,ink],[10,'#4e5983'],[5,'#161530'],[0,'#2c3959'],[-13,'#26314d']]:
    [[18,'#111234'],[12,'#b48461'],[9,'#29224e'],[4,'#9b93d5'],[0,'#453a72'],[-14,'#63568f']];
  for(const [expand,color] of layers) for(const road of local) {
    shape(c,road.points,color,road.width+expand);
  }
  c.lineCap='butt';
  for(const p of local) {
    const rail=p.id==='billboard';
    for(let i=1;i<p.points.length;i++) {
      const [x,y]=p.points[i-1],[u,v]=p.points[i];
      const w=p.width/2, d=Math.hypot(u-x,v-y);
      c.save(); c.translate(x,y); c.rotate(Math.atan2(v-y,u-x));
      if(rail) box(c,0,-12,d,24,'#131629');
      for(const sign of [-1,1]) {
        if(rail) {
          box(c,0,sign*10,d,3,'#da457b');box(c,0,sign*8,d,2,ice);
        }
        for(let pos=22;pos<d-14;pos+=48) {
          const edge=sign*(w-5);
          box(c,pos-11,edge-3,22,6,ink);
          box(c,pos-9,edge-1,18,2,night?(sign<0?cyan:coral):ivory);
        }
      }
      for(let pos=11;pos<d-9;pos+=32) {
        if(night) box(c,pos,-1,rail?4:14,3,rail?coral:'#e9cd9b90');
        else {
          shape(c,[[pos,-w+8],[pos+9,0],[pos,w-8]],'#36275f91',2);
          box(c,pos+6,-1,3,3,'#bcb8ea');
        }
      }
      c.restore();
    }
  }
  c.restore();
}

// The lower orbit of the celestial chart marks the arrival. Both lines of
// the engraved X lead outward to the little plaques bearing the empty rows.
function astrolabe(c,x,y,r) {
  c.save();c.translate(x,y); c.scale(1,.54);
  glow(c,0,0,r*1.39,'#9177d5da');
  oval(c,0,0,r,r,'#231d47',ink,12);
  for(const [scale,color,w] of [[1,gilt,4],[.94,violet,2],[.76,gilt,2],[.59,'#85a5d6',2],[.31,cyan,2]]) {
    oval(c,0,0,r*scale,r*scale,null,color,w);
  }
  for(let i=0;i<64;i++) {
    if(i%8===0) {
      shape(c,[[0,-r*.89],[r*.09,-r*.3],[0,-r*.13],[-r*.09,-r*.3]],i%16?'#dca762':'#907abe');
      shape(c,[[0,-r*.89],[r*.09,-r*.3],[0,-r*.13]],i%16?ivory:'#dfddff');
    } else box(c,-1,-r*.9,2,i%4?5:12,i%4?'#b68acd':ivory);
    c.rotate(tau/64);
  }
  oval(c,0,0,r*.17,r*.17,'#296887',ice,3);
  c.restore();
}
function nexusGround(c,district,layout) {
  foundation(c,district,layout,false);
  c.save();c.translate(0,FOOT);
  for(const [x,y,r] of [[820,759,154],[960,212,87],[280,765,58],[1530,1020,48],[1234,280,50],[384,569,54]]) {
    astrolabe(c,x,y,r);
  }
  // Visitors pass the blank entries in Mirelle's double register.
  for(const x of [477,1082]) {
    const tilt=x<820?1:-1;
    c.save();c.translate(x,552);c.transform(1,0,tilt*.23,.66,0,0);
    for(let i=0;i<4;i++) {
      box(c,i*43,0,38,53,ink); box(c,i*43+3,3,32,47,'#d59b68');
      box(c,i*43+5,4,28,44,'#e6c691');box(c,i*43+7,7,24,3,'#774567');
      for(let k=0;k<4;k++)box(c,i*43+7,18+6*k,24,1,'#975e61');
    }
    c.restore();
  }
  c.restore();
}

function nadirGround(c,district,layout) {
  foundation(c,district,layout,true);
  c.save(); c.translate(0,FOOT);
  // Shop signs reflected in the paving break up into horizontal shards.
  for(const b of layout.landmarks) if(!b.id.startsWith('outer-')) {
    const bottom=b.y+b.h*.5;
    const hue=b.id==='daylight'?'#ff9b67':b.x%3?cyan:coral;
    glow(c,b.x,bottom+12,Math.min(190,b.w),hue+'57');
    for(let i=0;i<144;i++) {
      const x=b.x+(i*71)%b.w-b.w*.5, y=bottom+(i*17)%137;
      box(c,x,y,3+i%19,1+i%3,hue+(i%7?'34':'68'));
    }
  }
  for(const [x,y,d] of [[407,780,0],[661,540,1],[1440,685,0],[1006,493,0],[804,706,0],[1440,827,1]]) {
    c.save();c.translate(x,y); c.rotate(d*Math.PI/2);
    for(let i=-4;i<=4;i++) box(c,-25,i*9,50,5,'#b4d2e171');
    box(c,-29,-42,58,2,gilt);box(c,-29,41,58,2,gilt);c.restore();
  }
  for(const x of [395,623,1005,1244,1478]) {
    for(const y of [607,866]) {
      box(c,x-33,y,66,14,ink);
      for(let i=0;i<12;i++)box(c,x-30+i*5,y+2,2,9,'#617899');
      box(c,x-31,y+12,62,1,'#bf56a7');
    }
  }
  c.restore();
}

function crystal(c,x,y,r,tint) {
  glow(c,x,y,r*1.95,tint+'7f');
  shape(c,[[x,y-r*1.42],[x-r*.68,y-r*.15],[x,y+r*1.42],[x+r*.68,y-r*.15]],ink);
  const a=[x,y-r*1.26], b=[x-r*.58,y-r*.15], d=[x,y+r*1.23], e=[x+r*.58,y-r*.15], m=[x+r*.14,y+r*.09];
  for(const [p,q,t] of [[a,b,ice],[b,d,tint],[d,e,'#4261bc'],[e,a,'#9b93ff']]) shape(c,[p,q,m],t);
  shape(c,[a,m,d],ivory,2);
}
function pillar(c,x,y,w,h,tint) {
  box(c,x-w/2-3,y-h,w+6,h,ink);
  box(c,x-w/2,y-h,w,h,'#673c67');
  box(c,x-w/2+1,y-h,w*.26,h,'#e0c397');
  box(c,x-w/2+1,y-h,2,h,ivory);
  box(c,x-2,y-h,4,h,tint);
  for(const t of [y-12,y-h+5,y-h+15]) {
    box(c,x-w/2-4,t,w+8,8,ink);
    box(c,x-w/2-2,t,w+4,4,gilt);
    box(c,x-w/2-2,t,w*.55,2,ivory);
  }
  shape(c,[[x-w*.72,y-h+4],[x,y-h-15],[x+w*.72,y-h+4]],gilt);
  oval(c,x,y-h-6,3,3,tint);
}
function podium(c,r,y) {
  for(let i=0;i<3;i++) {
    const half=r-i*5;
    const top=y-i*8;
    oval(c,0,top,half,13,ink);
    oval(c,0,top-5,half-2,11,'#443162',i===1?ivory:gilt);
    box(c,-half*.66,top+3,half*.63,2,'#dab7d5');
  }
}
function codex(c,r,y) {
  c.save();c.translate(0,y);
  const h=r*.82;
  for(const k of [-1,1]) {
    c.save();c.scale(k,1);
    shape(c,[[0,5],[r*.3,-3],[r+4,1],[r+4,-h-4],[r*.28,-h-9],[0,-h]],ink);
    shape(c,[[0,2],[r*.3,-7],[r,-3],[r,-h],[r*.28,-h-6],[0,-h+4]],gilt);
    shape(c,[[2,-4],[r*.3,-11],[r-4,-8],[r-4,2-h],[r*.28,-h-4],[2,7-h]],ivory);
    for(let i=0;i<6;i++) {
      const t=13-h+i*(h-24)/6;
      shape(c,[[7,t+1],[r*.3,t-3],[r-9,t]],i===0?'#a44264':'#b68c75',i===0?4:1);
    }
    c.restore();
  }
  box(c,-3,6-h,6,h-3,'#784459'); box(c,-1,6-h,2,h-4,gilt);
  c.restore();
}

function nexusBuilding(c,b) {
  const r=b.w/2, name=b.id;
  if(name==='pass') {
    for(const k of [-1,1]) {
      pillar(c,k*(r-8),0,11,69,b.opened?cyan:coral);
      crystal(c,k*(r-8),-86,12,b.opened?cyan:coral);
      if(!b.opened) {
        const pts=[[k*(r-9),-63],[0,-31],[-k*(r-9),-12]];
        shape(c,pts,ink,10);shape(c,pts,gilt,6);shape(c,pts,ivory,2);
      }
    }
    if(!b.opened) crystal(c,0,-36,25,coral);
    return;
  }
  if(name==='axis') {
    // Suspended Route X marker, sighted through the clockwork rings.
    podium(c,r,-9);
    for(const k of [-1,1]) {
      const x=k*93;
      shape(c,[[x-38,-21],[x-24,-99],[x,-158],[x+24,-99],[x+38,-21]],'#382452');
      shape(c,[[x-37,-24],[x,-150],[x+37,-24]],gilt,4);
      pillar(c,x,-16,26,135,cyan);
      pillar(c,k*118,-17,13,68,violet);
      crystal(c,x,-177,16,cyan);
      shape(c,[[k*114,-99],[k*72,-70],[k*42,-63],[0,-62]],ink,17);
      shape(c,[[k*114,-99],[k*72,-70],[k*42,-63],[0,-62]],gilt,8);
      shape(c,[[k*114,-99],[k*72,-70],[k*42,-63],[0,-62]],ivory,2);
    }
    glow(c,0,-120,132,'#62f2f378');
    oval(c,0,-126,70,70,'#181638',ink,10);
    oval(c,0,-126,70,70,null,gilt,5);
    oval(c,0,-126,62,62,null,ice,2);
    for(let i=0;i<24;i++) {
      const a=i*tau/24;
      oval(c,Math.cos(a)*76,-126+Math.sin(a)*76,3,3,i%3?gilt:ice);
    }
    for(const k of [-1,1]) {
      c.save(); c.translate(0,-126); c.rotate(k*.61);
      oval(c,0,0,92,24,null,ink,7);
      oval(c,0,0,92,24,null,k===1?cyan:gilt,4); c.restore();
    }
    crystal(c,0,-127,42,cyan);
    for(let i=0;i<7;i++) {
      box(c,-47-i*3,-37+6*i,94+6*i,6,ink);
      box(c,-45-i*3,-36+6*i,90+6*i,3,i%2?gilt:'#c78d8c');
    }
    for(const k of [-1,1]) pillar(c,k*58,-7,11,42,cyan);
    return;
  }
  if(b.kind==='planter') {
    pillar(c,0,-5,Math.min(27,r),58,violet);
    podium(c,r,-9);
    crystal(c,0,-88,Math.min(29,r*.93),name==='vow'?coral:cyan);
    for(const sign of [-1,1]) {
      for(let i=1;i<=3;i++) {
        const x=sign*r*.24*i;
        shape(c,[[0,-17],[x,-24],[x*1.07,-70+i*9],[x*.65,-29]],i%2?'#9c7bc8':gilt);
      }
    }
    return;
  }
  if(name==='sphere'||name==='scope'||name==='glass') {
    const q=r*.62;
    pillar(c,0,-10,19,45,cyan);
    podium(c,r,-10);
    const y=-52-q;
    const tone=tonal(c,-q,y-q,q,y+q,[ice,'#34c8ce','#43409e',ink]);
    oval(c,0,y,q,q,tone,gilt,4);
    for(let i=-1;i<=1;i++) {
      c.save();c.translate(0,y);c.rotate(i*.65-.4);
      oval(c,0,0,q*1.4,q*.34,null,i?ivory:cyan,2);c.restore();
    }
    sparkle(c,-q*.4,y-q*.4,7,ice);
    return;
  }
  const names=name==='names', h=names?103:82;
  box(c,-r,-h,r*2,h,ink);
  box(c,-r+4,-h+4,r*2-8,h-12,tonal(c,-r,-h,r,-h,['#332652','#605596','#332556']));
  for(let x=14-r;x<r-10;x+=12) {
    for(let y=10-h;y<-12;y+=18) {
      box(c,x,y,10,16,ink); box(c,x+2,y+2,6,11,x%3===0?gilt:'#a88ecb');
      box(c,x+2,y+3,6,2,ivory);
    }
  }
  for(const k of [-1,1]) pillar(c,(r-10)*k,-3,14,h,cyan);
  shape(c,[[-r-5,-h],[0,-h-39],[r+5,-h]],'#312347');
  shape(c,[[-r-5,-h],[0,-h-39],[r+5,-h],[-r-5,-h]],gilt,4);
  crystallineRoof(c,r,h);
  podium(c,r,-10);
  if(names||name==='way'||name==='alcove') codex(c,r*.68,-27);
  else {
    for(const k of [-1,0,1]) crystal(c,k*r*.36,-48,19,k?cyan:coral);
    if(name==='quill') {
      shape(c,[[-13,-18],[21,-87],[47,-116],[44,-71]],ivory);
      shape(c,[[-13,-18],[47,-116]],gilt,4);
    }
  }
}
function crystallineRoof(c,r,h) {
  pillar(c,0,-h,Math.min(16,r*.3),27,gilt);
  crystal(c,0,-h-43,12,cyan);
}

// Emissive tubing drawn on a small grid keeps every sign independent
// of installed fonts and of the active language.
const glyphs={
  N:'1000111001101011001110001',A:'0111010001111111000110001',D:'1111010001100011000111110',
  I:'1111100100001000010011111',R:'1111010001111101010010010','-':'0000000000011100000000000',
  9:'0111010001011110000101110',H:'1000110001111111000110001',E:'1111110000111101000011111',
  L:'1000010000100001000011111',X:'1000101010001000101010001',G:'0111110000100111000101111',
  O:'0111010001100011000101110',S:'0111110000011100000111110',T:'1111100100001000010000100',
  0:'0111010011101011100101110',5:'1111110000111100000111110',':':'0000000100000000010000000'
};
function sign(c,x,y,label,pixel,tone) {
  const width=label.length*pixel*6;
  box(c,x-width*.5-5,y-6,width+10,pixel*5+12,ink);
  box(c,x-width*.5-4,y-5,width+8,2,tone);
  box(c,x-width*.5-4,y+pixel*5+2,width+8,1,tone);
  for(let n=0;n<label.length;n++) {
    const mask=glyphs[label[n]];
    for(let i=0;i<25;i++) if(mask[i]==='1') {
      box(c,x-width*.5+n*pixel*6+i%5*pixel,y+Math.floor(i/5)*pixel,pixel,pixel,tone);
    }
  }
}
function casing(c,x,y,w,h,tone) {
  box(c,x-3,y-3,w+6,h+6,ink);
  box(c,x,y,w,h,'#4e406b');box(c,x+3,y+3,w-6,h-6,'#232244');
  box(c,x+4,y+5,3,h-10,tone);box(c,x+1,y+1,w-2,2,'#8481a6');
  for(const s of [x+8,x+w-8]) for(const u of [y+7,y+h-7]) box(c,s,u,2,2,'#d7c0d0');
}
function windows(c,x,y,cols,rows,seed,tone) {
  for(let j=0;j<rows;j++) for(let i=0;i<cols;i++) {
    const px=x+i*15, py=y+j*13;
    box(c,px,py,12,10,ink);
    box(c,px+1,py+1,10,7,(i*17+j*31+seed)%7<2?tone:'#423c66');
    box(c,px+1,py+1,10,2,'#bebdf69e');
    box(c,px+4,py+5,7,3,'#201e4a77');
  }
}
function condenser(c,x,y,r) {
  oval(c,x,y,r+3,r+3,ink,'#655981',3);
  for(let i=0;i<6;i++) {
    c.save(); c.translate(x,y); c.rotate(i*tau/6);
    shape(c,[[0,0],[r*.24,-r*.55],[r*.12,-r],[-r*.37,-r*.75]],'#66698e');
    c.restore();
  }
  for(let u=-r*.7;u<r*.8;u+=6) box(c,x-r*.8,y+u,r*1.6,2,ink);
  oval(c,x,y,4,4,coral);
}
function tarp(c,r,y,color) {
  const w=r*2/9;
  for(let k=0;k<9;k++) {
    const x=-r+w*k;
    shape(c,[[x,y],[x+w+1,y],[x+w+9,y+33],[x+5,y+33]],k%2?color:'#362448');
    box(c,x+5,y+33,w+3,8,k%2?'#362651':'#21132f');
    box(c,x+6,y+33,w,3,k%2?ice:color);
    if(k%3===0) {
      box(c,x+4,y+7,5,4,ink); box(c,x+6,y+10,4,4,'#1c1730');
      box(c,x+8,y+18,5,2,'#17192e');
    }
  }
  box(c,4-r,y-3,r*2-4,4,ink);box(c,5-r,y-2,r*2-6,2,ice);
}
function daylight(c) {
  // A trapped sunset behind the teller's shutters. The meter always
  // displays 00:59, the last minute still available at the bazaar.
  for(const k of [-1,1]) {
    const x=k*93;
    casing(c,x-24,-140,48,128,coral);
    condenser(c,x,-109,15);
    box(c,x-14,-75,28,57,ink);
    for(let j=0;j<5;j++) box(c,x-9,-68+j*9,18,4,j%3?cyan:coral);
    box(c,x-6,-183,4,46,ink);box(c,x-7,-180,6,6,coral);
  }
  casing(c,-79,-164,158,142,cyan);
  glow(c,0,-103,110,'#ff815e95');
  oval(c,0,-106,59,59,'#311431','#ff8a58',4);
  for(let i=-49;i<=49;i+=5) {
    const w=Math.sqrt(51*51-i*i);
    box(c,-w,-106+i,2*w,i>10?3:5,i<-4?'#ffe39a':i<26?'#ff965b':'#ff507b');
  }
  for(let i=-4;i<=4;i++) box(c,10*i,-83+Math.sin(i*17)*11,9,26,'#341d48');
  sign(c,0,-177,'NADIR-9',4,ivory);
  sign(c,0,-92,'00:59',4,ivory);
  box(c,-117,-53,234,50,ink);
  for(const k of [-1,1]) {
    casing(c,k*69-31,-49,62,43,coral);
    for(let j=-1;j<=1;j++) {
      const px=k*69+j*15;
      box(c,px-6,-44,12,27,ink);
      box(c,px-4,-42,8,21,'#e5525b');
      box(c,px-3,-40,6,17,'#ffb451');
      box(c,px-3,-39,3,14,ivory);
    }
  }
  for(const x of [-24,21]) box(c,x,-44,3,39,cyan);
  for(let i=0;i<3;i++) box(c,-31-i*3,-12+i*4,62+i*6,2,'#88739c');
  box(c,-126,-54,252,11,'#172241');box(c,-126,-53,252,3,cyan);
  box(c,-121,-5,242,4,ink);
}

function nadirBuilding(c,b) {
  const r=b.w/2, name=b.id;
  const tone=['vault','trader','antenna','sink','meter','substation'].includes(name)?coral:cyan;
  if(name==='daylight') return daylight(c);
  if(name==='pass') {
    // The shutter is transverse to the eastern lane.
    for(const y of [-12,9-b.h]) {
      casing(c,-24,y-21,48,29,b.opened?cyan:coral);
      box(c,-17,y-15,34,5,b.opened?cyan:coral);
    }
    if(!b.opened) {
      box(c,-11,-b.h+14,22,b.h-32,ink);
      for(let y=-b.h+16;y<-14;y+=10) {
        box(c,-8,y,16,6,coral);box(c,-7,y,14,2,ivory);
      }
    }
    return;
  }
  if(name==='rail-yard') {
    casing(c,-r+6,-62,b.w-12,54,cyan);
    for(const k of [-1,1]) windows(c,k*66-33,-47,5,2,4,cyan);
    box(c,-r+5,-20,b.w-10,4,coral);box(c,-r,-5,b.w,5,ink);
    sign(c,0,-55,'9',5,cyan);
    return;
  }
  const shop=b.kind==='kiosk'||['west-stall','canopy'].includes(name);
  if(shop) {
    const ghost=name==='ghost';
    const high=ghost?94:name==='canopy'?126:82;
    casing(c,-r+8,-high-7,2*r-16,high+2,tone);
    windows(c,17-r,8-high,Math.floor((b.w-31)/15),2,b.x,tone);
    if(name==='canopy') {
      casing(c,-r+16,-174,r-14,57,coral);
      condenser(c,-r*.45,-146,19);
      shape(c,[[18,-187],[25,-158],[43,-149],[r-16,-182]],ink,4);
      for(const x of [18,r-17]) box(c,x,-193,3,68,'#907ea5');
      sign(c,0,1-high,'NADIR',3,coral);
    } else if(ghost) sign(c,0,2-high,'GHOSTLINE',2,cyan);
    else sign(c,0,-high,'0:59',3,tone);
    box(c,18-r,-57,b.w-36,48,ink);
    for(let i=0;i<Math.floor((b.w-34)/13);i++) {
      const x=17-r+i*13, h=10+i*7%21;
      box(c,x,-24-h,11,h,i%2?'#4c4674':'#965188');
      box(c,x+1,-23-h,9,3,i%2?ivory:tone);
    }
    box(c,-r,-24,b.w,23,'#281839'); box(c,-r,-24,b.w,3,tone);
    for(let x=12-r;x<r-9;x+=17) box(c,x,-18,11,11,'#532e5c');
    tarp(c,r-6,-72,tone);
    return;
  }
  const helix=name==='vault';
  const h=helix?174:b.kind==='stacks'?112:98;
  if(helix) {
    casing(c,-r+35,-214,r+19,64,tone);
    windows(c,43-r,-206,6,2,4,cyan);
    for(const x of [35-r,49-r,50]) box(c,x,-236,3,66,'#756397');
    box(c,35-r,-237,5,5,coral);
  }
  casing(c,6-r,-h,b.w-12,h-7,tone);
  windows(c,16-r,11-h,Math.floor((b.w-27)/15),helix?4:2,b.x,tone);
  for(const side of [-1,1]) {
    const x=(r-9)*side;
    box(c,x-7,3-h,14,h-14,ink);
    box(c,x-3,6-h,4,h-20,tone);
  }
  if(helix) {
    box(c,12-r,-112,b.w-24,98,ink);
    for(const x of [-59,59]) {
      for(let y=-89;y<-23;y+=10) {
        box(c,x-13,y,26,7,'#543363');box(c,x-10,y+2,18,2,y%3?cyan:coral);
      }
    }
    casing(c,-37,-94,74,83,coral);
    for(const x of [-27,2]) {
      box(c,x,-85,24,71,ink);box(c,x+2,-81,20,43,'#602f61');
      box(c,x+2,-81,2,39,coral);box(c,x+3,-29,18,2,cyan);
    }
    sign(c,0,-131,'HELIX',5,coral);
    glow(c,0,-123,91,'#ff458627');
  } else {
    condenser(c,0,-37,Math.min(22,r-19));
    if(name==='antenna') {
      for(const x of [-21,0,19]) {
        box(c,x,-141,4,44,ink); box(c,x-2,-142,7,5,coral);
      }
    }
  }
  box(c,-r,-8,b.w,6,ink);
}

const cache=new WeakMap();
function painter(draw) {
  return (ctx,district,b,time,{player}={})=>{
    let group=cache.get(ctx);
    if(!group || group.draw!==draw) {
      group={draw,images:new Map()};
      cache.set(ctx,group);
    }
    const key=b.opened?'open':b.id;
    const origin=Math.ceil(b.w/2)+65;
    let layer=group.images.get(key);
    if(!layer && ctx.canvas?.ownerDocument) {
      const sprite=ctx.canvas.ownerDocument.createElement('canvas');
      sprite.width=2*origin; sprite.height=366;
      const brush=sprite.getContext('2d');
      if(brush) {
        brush.translate(origin,315);
        draw(brush,b);
        layer=sprite;
        group.images.set(key,layer);
      }
    }
    const y=b.y+b.h/2+FOOT;
    ctx.save();ctx.translate(b.x,y);
    if(player && player.y<b.y && player.y>b.y-206 && Math.abs(player.x-b.x)<b.w*.5+19) ctx.globalAlpha*=.32;
    if(!b.opened) oval(ctx,4,-5,b.w*.54,15,'#07072076');
    if(y<188) ctx.scale(1,Math.min(1,(y-6)/188));
    if(layer) {
      ctx.imageSmoothingEnabled=false;
      ctx.drawImage(layer,-origin,-315);
    } else draw(ctx,b);
    ctx.restore();
  };
}

function nexusAir(c,room,layout,time=0,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();
  c.translate(0,FOOT);
  for(let i=0;i<99;i++) {
    const x=(i*97+11*t)%room.worldW, y=(room.worldH+(i*383)%room.worldH-(t*8)%room.worldH)%room.worldH;
    if(i%5===0) sparkle(c,x,y,3,ice);
    else box(c,x,y,3,2,i%3?cyan:ivory);
  }
  for(const [x,y,r] of [[820,759,154],[960,212,87],[280,765,58]]) {
    for(let i=0;i<4;i++) {
      const a=i*tau/4+t*.38;
      const u=x+r*.75*Math.cos(a), v=y+r*.405*Math.sin(a);
      glow(c,u,v,19,'#9bfbffaf');sparkle(c,u,v,5,ice);
    }
  }
  c.restore();
}
function nadirAir(c,room,layout,time=0,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  for(let i=0;i<390;i++) {
    const age=t*(265+i%91)%room.worldH;
    const x=(i*439-age*.12+room.worldW)%room.worldW,y=(i*127+age)%room.worldH;
    shape(c,[[x,y],[x-2,y+9+i%14]],i%5?'#90bfea49':'#a2ffe889',1.5);
    if(i%17===0) {
      const phase=(i*.39+t*1.6)%1;
      oval(c,x,i*71%room.worldH,3+6*phase,1+2*phase,null,'#8bd3f472',1);
    }
  }
  // Light runners on the rail cross the upper level in sequence.
  for(let i=0;i<5;i++) {
    const x=640+(i*73+43*t)%366;
    box(c,x,249,18,4,cyan);
  }
  c.restore();
}

export default {
  'Nexus de Convergence': {
    plan:nexusPlan,ground:nexusGround,prop:painter(nexusBuilding),air:nexusAir,
    brief:'Faire converger les allées de pierre violette sur la grande rose astrale. Sous le balcon de la Route X, les lignes vierges rappellent les entrées que Mirelle a réservées aux disparus. Garder les anneaux inclinés de l’axe au-dessus du parvis, le registre à gauche et le pupitre à plume à droite. Au sud, la porte entre les deux cristaux coupe le détour des archives.',
    sprites:{
      axis:'Axe de convergence. Deux anneaux croisés devant un grand cercle de laiton, cristal turquoise à quatre facettes, deux flèches jumelles et sept marches en éventail.',
      names:'Registre de Mirelle. Livre ouvert à pages ivoire sur un pupitre à gradins, pages rayées sans noms et casiers sous un fronton de cuivre.',
      quill:'Pupitre des témoignages. Trois petites pierres luminescentes et une haute plume ivoire sur un socle mauve encadré de colonnes.',
      scope:'Viseur astral. Globe de verre bleu à trois orbites dorées au-dessus d’une courte colonnette sur son pied étagé.',
      mirror:'Miroir du parvis. Prisme suspendu au-dessus de six aiguilles de cristal alternant l’or pâle et le violet.',
      pass:'Porte des noms. Deux petites stèles surmontées de gemmes roses et un cristal central sur deux traverses en X. À l’ouverture les traverses se retirent, les gemmes latérales deviennent cyan.'
    }
  },
  'Neon Requiem': {
    plan:nadirPlan,ground:nadirGround,prop:painter(nadirBuilding),air:nadirAir,
    brief:'Dans le Bazar de la Ligne-Pluie, le dernier coucher de soleil de Nadir-9 tourne en boucle au-dessus du comptoir. Entre les bâches et les serveurs Helix, les tôles humides renvoient le rose et le cyan des enseignes en éclats horizontaux. En haut, la course suit le rail publicitaire jusqu’à l’auvent Ghostline. À l’est, ouvrir la barrière entre les deux conduits pour traverser le marché. Séparer la pluie acide, les remous et les reflets des bâtiments.',
    sprites:{
      daylight:'Marchand de jour. Soleil orange à bandes derrière une minuterie bloquée sur la dernière minute, six flacons lumineux, deux climatiseurs et des persiennes cyan.',
      canopy:'Bazar couvert. Grande bâche rayée turquoise et prune, coutures rapiécées, récipients sous l’auvent et unité de ventilation sur le toit.',
      vault:'Annexe Helix. Porte double fuchsia, baies de serveurs en deux colonnes lumineuses, nombreux étages sombres sous les antennes.',
      ghost:'Auvent Ghostline. Toile turquoise percée par la pluie sur une devanture étroite de verreries, caisses de rangement sur toute la façade.',
      'rail-yard':'Rame de service. Longue caisse blindée bleu acier, fenêtres serrées, bandeau rose et numéro central lumineux.',
      pass:'Barrière de la Ligne-Pluie. Deux boîtiers compacts alignés du nord au sud. Au centre, retirer toutes les lames du rideau magenta pour ouvrir le passage. Allumer les deux voyants turquoise.'
    }
  }
};
