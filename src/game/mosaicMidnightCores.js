// South Vale winds round a subsided road. The exchange alternates two
// parallel streets with short links where phone booths line the pavement.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

function valePlan() {
  const bus = [[180,245],[265,245],[370,225],[460,225],[594,225],[698,121],[916,121],[1043,248],[1176,248],[1241,183],[1484,183],[1550,249],[1740,245]];
  return {
    landmarks: [
      block('outpatients','stacks',853,448,254,144),
      block('diner','kiosk',525,439,191,154),
      block('bus','plinth',1167,454,182,96),
      block('stop','kiosk',485,137,123,73),
      block('washout','plinth',857,285,122,151),
      block('playground','planter',240,401,157,191),
      block('pines','planter',1135,107,130,103),
      block('churchyard','planter',1394,377,124,181),
      block('tow','turbine',1584,449,95,134),
      block('west','turbine',1647,617,65,58),
      block('pass','gate',1740,617,112,44),
      block('east','turbine',1833,617,65,58),
      block('scrub','planter',247,703,115,148),
      block('ambulance','plinth',573,908,196,85),
      block('roadside','planter',1226,917,243,92),
      block('motel','kiosk',1587,925,177,76)
    ],
    paths: [
      path('night-line',67,...bus),
      path('creek',64,[180,245],[81,344],[81,863],[186,968],[300,1040],[1740,1040]),
      path('highway',97,[81,571],[1124,571],[1190,599],[1496,599],[1740,769],[1740,1040]),
      path('hospital',61,[460,225],[376,309],[376,571],[355,750],[425,820]),
      path('collapse',58,[594,225],[677,308],[677,571]),
      path('layby',64,[1043,248],[1032,373],[1032,571]),
      path('fence',55,[1241,183],[1220,273],[1220,338],[1295,376],[1295,599]),
      path('passage',59,[1550,249],[1496,303],[1496,599]),
      path('siren',71,[1740,245],[1740,812]),
      path('verge',68,[81,863],[355,863],[425,820],[722,820],[808,734],[1140,734],[1245,812],[1740,812]),
      path('return',78,[820,571],[820,1040]),
      path('pavement',50,[425,820],[425,1040]),
      path('lot',52,[1418,812],[1418,1040]),
      path('perimeter',51,[1360,599],[1360,812])
    ],
    sites: [site('A',180,245,'Terminus des pins','Pine terminus'),site('B',1740,1040,'Parc des ambulances','Ambulance lot')],
    flow: run(...STREET_ROUTES['Silent Hill'].slice(3),bus[1],bus[4],bus[6],bus[8],bus[10])
  };
}

function exchangePlan() {
  const line = [[180,245],[338,245],[338,338],[594,338],[594,180],[876,180],[1080,180],[1080,283],[1348,283],[1348,183],[1562,183],[1562,245],[1740,245]];
  return {
    landmarks: [
      block('exchange','stacks',850,444,327,154),
      block('booths','kiosk',525,451,193,113),
      block('repeat','kiosk',1187,451,193,113),
      block('hotel','stacks',475,224,142,88),
      block('offices','stacks',826,264,248,78),
      block('booth-north','kiosk',1222,153,119,108),
      block('metro','plinth',1463,429,158,143),
      block('pier','turbine',1660,435,60,137),
      block('pillar','turbine',87,512,66,79),
      block('pass','gate',180,512,111,42),
      block('meter','turbine',273,512,64,79),
      block('subway','plinth',252,703,111,133),
      block('terminal','kiosk',1635,696,95,127),
      block('parking','kiosk',600,909,178,86),
      block('taxi','plinth',1205,906,159,70),
      block('kiosk','kiosk',1555,913,141,101)
    ],
    paths: [
      path('trunk',68,...line),
      path('chambers',82,[180,245],[180,812]),
      path('frontage',89,[180,571],[1740,571]),
      path('esplanade',79,[180,812],[1740,812]),
      path('second',58,[338,338],[338,470],[338,571],[338,812],[338,1040]),
      path('counter',48,[594,338],[636,338],[636,571]),
      path('change',49,[636,338],[1080,338],[1080,283]),
      path('booth-link',43,[1050,338],[1050,571]),
      path('replay',69,[1348,283],[1348,812],[1348,1040]),
      path('ticket',60,[1562,245],[1587,270],[1587,571]),
      path('outer-bound',82,[1740,245],[1740,1040]),
      path('platform',52,[1740,1040],[180,1040],[180,812]),
      path('axis',80,[820,571],[820,1040]),
      path('spine',74,[338,736],[1550,736],[1550,812]),
      path('wires',39,[470,571],[470,736]),
      path('uplink',54,[990,571],[990,812])
    ],
    sites: [site('A',1740,245,'Central du nord','North exchange'),site('B',180,1040,'Accès au métro','Subway entrance')],
    flow: run(...STREET_ROUTES['The Matrix'].slice(3),line[1],line[3],line[5],line[8],line[10])
  };
}

const ink='#0b151e', pale='#c6e5d5', lime='#86ffc1', cream='#ffe3a3', rust='#a5523d', red='#fe614d';
const tau=Math.PI*2;
function rect(c,x,y,w,h,tint) {
  c.fillStyle=tint;
  c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
}
function shape(c,vertices,tint,width=0) {
  c.beginPath();
  for(const [x,y] of vertices)c.lineTo(x,y);
  if(width) { c.strokeStyle=tint; c.lineWidth=width; c.stroke(); }
  else { c.fillStyle=tint; c.fill(); }
}
function oval(c,x,y,w,h,tint,edge) {
  c.beginPath(); c.ellipse(x,y,w,h,0,0,tau);
  if(tint){ c.fillStyle=tint;c.fill(); }
  if(edge){ c.strokeStyle=edge;c.lineWidth=2;c.stroke(); }
}
function glow(c,x,y,r,tint) {
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,tint);g.addColorStop(1,tint.slice(0,7)+'00');
  rect(c,x-r,y-r,r*2,r*2,g);
}
function random(seed) {
  let s=seed;
  return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};
}

// A tiny cut-metal alphabet keeps the signs legible without web fonts.
const signs={
  A:'25755', B:'65656', C:'34443', D:'65556', E:'74647', F:'74644', G:'34553',
  H:'55755', I:'72227', L:'44447', M:'57755', N:'57775', O:'25552', P:'65644',
  R:'65655', S:'34216', T:'72222', U:'55552', V:'55552', W:'55775', X:'55255', Y:'55222',
  '0':'75557','1':'26227','2':'71247','4':'55711','7':'71122'
};
function word(c,x,y,txt,s,tint) {
  x-=(4*txt.length-1)*s/2;
  for(const ch of txt) {
    const glyph=signs[ch];
    if(glyph)for(let v=0;v<5;v++)for(let u=0;u<3;u++)if(glyph[v]&(4>>u))rect(c,x+u*s,y+v*s,s,s,tint);
    x+=s*4;
  }
}

function pavement(c,room,layout,fog) {
  const rng=random(fog?249:808);
  const W=room.worldW,H=room.worldH;
  c.save();
  rect(c,0,0,W,H,fog?'#373e44':'#1c4139');
  for(let y=0;y<H;y+=24)for(let x=0;x<W;x+=48) {
    rect(c,x,y,46,22,rng()>.5?'#b4e8d711':'#05162536');
    rect(c,x,y,46,1,'#c7e9e619');
  }
  c.translate(0,FOOT);
  const strips=[];
  for(const road of layout.paths) {
    const edge=road.width/2;
    for(let i=1;i<road.points.length;i++) {
      const [x,y]=road.points[i-1],[u,v]=road.points[i];
      const len=Math.hypot(u-x,v-y);
      if(len>0)strips.push({x,y,edge,len,a:(u-x)/len,b:(v-y)/len});
    }
  }
  c.lineCap=c.lineJoin='round';
  for(const [color,inset] of [[ink,21],[fog?'#a4937d':'#62a389',14],[ink,8],[fog?'#292f34':'#172f2e',2]]) {
    for(const road of layout.paths)shape(c,road.points,color,road.width+inset);
  }
  // Suppress painted lane dividers at actual intersections.
  for(const strip of strips) {
    const {x,y,len,edge,a,b}=strip;
    c.save();c.translate(x,y);c.rotate(Math.atan2(b,a));
    for(let i=24;i<len-14;i+=42) {
      const px=x+i*a,py=y+i*b;
      if(strips.some(o=>{
        if(strip===o)return false;
        const u=Math.max(0,Math.min(o.len,(px-o.x)*o.a+(py-o.y)*o.b));
        return Math.hypot(px-o.x-u*o.a,py-o.y-u*o.b)<o.edge+8;
      }))continue;
      rect(c,i,-2,19,4,fog?'#c1ab72a2':'#a2ccb48f');
      if(fog)rect(c,i+rng()*14,-2,4,4,'#30323a');
      else for(const s of [-1,1]) {
        rect(c,i,s*(edge-4),9,2,'#539878');
        rect(c,i,s*(edge-4),3,2,pale);
      }
    }
    c.restore();
  }
  if(fog) {
    c.setLineDash([12,6]);
    shape(c,layout.paths[0].points,'#db873e',3);c.setLineDash([]);
    for(let i=0;i<180;i++) {
      const x=rng()*W,y=rng()*H;
      shape(c,[[x,y],[x-11,y+8],[x+8,y+16],[x+2,y+24],[x+13,y+32]],'#0004116c',2);
      for(let j=0;j<13;j++)rect(c,x+rng()*75-30,y+rng()*31,2+rng()*5,2,'#c78c594a');
    }
    for(const [x,y] of [[432,571],[1004,571],[820,862]]) {
      for(let v=-4;v<=4;v++)rect(c,x-26,v*11+y,50,5,'#c3c0aa6f');
    }
  } else {
    for(const [x,y,angle] of [[450,571,0],[675,571,0],[990,571,0],[1300,571,0],[510,812,0],
      [858,812,0],[1348,640,tau/4],[820,680,tau/4],[338,664,tau/4],[1520,812,0]]) {
      c.save();c.translate(x,y);c.rotate(angle);
      for(let v=-4;v<=4;v++)rect(c,-24,v*9-3,48,5,'#8eb59b97');
      for(const dx of [-31,31])rect(c,dx,-41,2,82,'#a8c7bcb8');
      c.restore();
    }
  }
  for(const {x,y,w,h} of layout.landmarks) {
    const bottom=y+h/2;
    oval(c,x,bottom-9,w*.65,32,'#07121976');
    if(x>1920||y>1100)continue;
    const tint=fog?'#cb714f44':'#66f9a53d';
    for(let i=0;i<65;i++) {
      const v=rng()*86;
      rect(c,x-w*.47+rng()*w*.86,bottom+v,6+rng()*21,1+rng()*3,rng()>.45?tint:'#becbcc2e');
    }
    if(!fog)for(const d of [-1,1])for(let i=-1;i<=1;i++) {
      const cx=x+d*w*.27+i*w*.1;
      rect(c,cx,bottom,4,71,'#71d19026');
      rect(c,cx+3,bottom+5,9,47,'#72bd9622');
    }
  }
  for(let i=0;i<9500;i++)rect(c,rng()*W,rng()*H,1+5*rng(),1,i%2?'#effff622':'#07122049');
  if(fog)for(let i=0;i<28;i++)glow(c,rng()*W,rng()*H,rng()*200+170,'#bfc4bc2f');
  c.restore();
}

function panes(c,x,y,w,h,rows,cols,fog) {
  const cw=w/cols,ch=h/rows;
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++) {
    const px=x+i*cw,py=y+j*ch,lit=(i*17+j*7+cols)%5===0;
    rect(c,px,py,cw-3,ch-4,ink);
    rect(c,px+2,py+3,cw-8,ch-10,lit?(fog?'#c78150':'#76b383'):(fog?'#363b41':'#29514d'));
    rect(c,px+4,py+4,2,ch-13,'#dcfff252');
    rect(c,px,py+ch*.35,cw-3,2,ink);
    rect(c,px+cw*.44,py+1,2,ch-6,ink);
    rect(c,px,py+ch-5,cw-3,1,fog?'#aaaa94':'#61967d');
    if(fog&&(j*3+i*5)%4===0)shape(c,[[px+1,py+ch-9],[px+cw-5,py+7]],'#855741',5);
  }
}
function door(c,x,y,tint) {
  rect(c,x-25,y-52,50,54,ink);
  for(const side of [-1,1]) {
    const u=x+side*11;
    rect(c,u-10,y-48,20,47,tint);rect(c,u-8,y-45,16,30,'#10252bd6');
    rect(c,u-6,y-42,2,23,'#d4f4da93');rect(c,u-side*8,y-24,2,8,pale);
  }
  rect(c,x-28,y-54,56,4,pale);rect(c,x-31,y,62,4,ink);
}

function firs(c,b) {
  const rng=random(b.x+b.y);
  for(let i=0;i<6;i++) {
    const x=(rng()-.5)*b.w*.85, y=-(5-i)*19-13, h=62+rng()*87, r=h*.24;
    rect(c,x-4,y-h,8,h,'#241f23');
    for(let k=0;k<8;k++) {
      const v=y-h*.1-k*h*.107,w=r*(1-k*.09);
      shape(c,[[x-w,v],[x-w*.5,v-h*.1],[x-w*.72,v-h*.07],[x,v-h*.35],[x+w,v],[x+w*.14,v-h*.05]],i%2?'#1e2d2b':'#14232a');
      shape(c,[[x-w,v],[x,v-h*.35],[x-w*.3,v-h*.13]],k%2?'#455045':'#324340');
    }
  }
  for(let x=5-b.w/2;x<b.w/2;x+=14) {
    rect(c,x,-35,4,36,ink);
    rect(c,x+1,-34,1,22,'#69726a');
  }
  rect(c,-b.w/2,-27,b.w,3,ink);
  if(b.id==='playground') {
    for(const s of [-1,1]) {
      shape(c,[[s*46,0],[s*36,-82],[s*24,-8]],rust,5);
      rect(c,s*15,-80,2,62,'#ada297');
    }
    rect(c,-38,-84,76,6,rust);rect(c,-19,-21,38,7,'#65383d');
  } else if(b.id==='churchyard') {
    for(const x of [-35,0,38]) {
      rect(c,x-4,-59,8,56,'#908883');rect(c,x-13,-45,26,8,'#908883');
    }
  }
}

function vehicle(c,b) {
  const r=b.w/2,bus=b.id==='bus',medic=b.id==='ambulance';
  const base=medic?'#c2bbab':bus?'#b49c6a':'#93ad80';
  for(const x of [-r*.63,r*.63]) {
    oval(c,x,-10,14,13,ink);
    oval(c,x,-10,7,7,'#404a4e');
  }
  const h=bus?79:55;
  rect(c,-r,-h,b.w,h-13,ink);
  rect(c,3-r,3-h,b.w-6,h-20,base);
  rect(c,3-r,-31,b.w-6,9,medic?rust:'#315348');
  panes(c,6-r,6-h,b.w-10,h-33,1,bus?7:4,medic||bus);
  shape(c,[[-r,-h],[10-r,-h-16],[r-13,-h-16],[r,-h]],base);
  rect(c,10-r,-h-16,b.w-23,2,cream);
  rect(c,3-r,-21,7,4,red);rect(c,r-14,-24,11,7,cream);
  if(bus) {
    rect(c,r-42,-h+1,24,h-14,ink);
    for(const x of [r-40,r-29])rect(c,x,-h+5,8,h-31,'#454e4c');
    rect(c,9-r,-h-9,48,17,ink);word(c,33-r,-h-7,'07',2,cream);
    for(let i=0;i<20;i++)rect(c,-r+6+i*6,-34-i%5,3,i%9+3,'#894535');
  } else if(medic) {
    rect(c,-50,-65,38,9,ink);rect(c,-48,-63,14,6,red);rect(c,-29,-63,14,6,'#7fbbd6');
    word(c,0,-29,'EMS',1,cream);
  } else {
    rect(c,-16,-h-23,32,14,ink);word(c,0,-h-21,'TAXI',2,cream);
  }
}

function barrier(c,b,fog) {
  const edge=b.w/2-7;
  for(const s of [-1,1]) {
    const x=edge*s,color=b.opened?lime:red;
    rect(c,x-7,-65,14,65,ink);rect(c,x-5,-56,8,50,fog?'#8f5c46':'#408169');
    rect(c,x-4,-28,6,16,color);rect(c,x-9,-68,18,16,ink);
    rect(c,x-6,-65,12,9,color);
    glow(c,x,-61,18,color+'63');
    if(!b.opened)shape(c,[[x,-48],[-x,-6]],ink,5);
  }
  if(b.opened)return;
  rect(c,-edge,-46,2*edge,26,ink);
  for(let i=0;i<5;i++) {
    rect(c,-edge,-44+i*5,2*edge,3,fog?'#815036':'#1c5e45');
    const x=18*i-43;
    if(fog)shape(c,[[x,-24],[x+10,-43]],cream,7);
    else word(c,x+5,-39,i%2?'0':'1',2,lime);
  }
  rect(c,-edge,-46,2*edge,2,fog?cream:pale);
}

function vale(c,b) {
  const r=b.w/2;
  if(b.kind==='gate')return barrier(c,b,true);
  if(b.kind==='planter')return firs(c,b);
  if(b.id==='washout') {
    shape(c,[[3-r,-b.h],[r,-b.h+6],[r-9,-82],[r,-13],[r-19,0],[4-r,-9],[-r,-71]],ink);
    for(let i=0;i<14;i++) {
      const x=-r+i*b.w/14;
      rect(c,x,-b.h+3,8,17+i*11%41,'#49444a');
      rect(c,x,-b.h+3,8,4,'#aaa286');
      rect(c,x,-9-i*13%12,7,9+i*13%12,'#504744');
    }
    for(const x of [-35,32]) {
      rect(c,x,-49,7,51,'#534139');
      shape(c,[[x,-42],[x-24,-85],[x-19,-112]],rust,3);
    }
    for(let s=0;s<8;s++)rect(c,-47+s*13,-41+s*2,13,7,s%2?rust:cream);
    return;
  }
  if(b.kind==='plinth')return vehicle(c,b);
  if(b.id==='stop') {
    rect(c,-r,-81,b.w,84,ink);
    for(const x of [-51,-19,13]) {
      rect(c,x,-74,28,58,'#506066');rect(c,x+2,-65,4,42,'#94a29f');
    }
    rect(c,-r-6,-92,b.w+12,15,'#805543');
    rect(c,-r-6,-92,b.w+12,3,cream);
    rect(c,-46,-26,68,6,'#a47353');rect(c,-46,-18,68,6,'#a47353');
    rect(c,r-19,-87,4,84,'#918b78');
    rect(c,r-33,-98,31,25,rust);word(c,r-18,-94,'07',3,cream);
    rect(c,2-r,-69,20,27,'#b7b19c');
    for(let i=0;i<4;i++)rect(c,6-r,-65+i*5,9+i,2,ink);
    return;
  }
  if(b.kind==='turbine') {
    rect(c,-r,-43,b.w,43,ink);rect(c,4-r,-40,b.w-8,34,'#673c32');
    for(let i=0;i<5;i++)rect(c,7-r,-36+i*6,b.w-14,4,'#966146');
    rect(c,-6,-128,12,90,ink);rect(c,-4,-128,3,88,'#9b795a');
    for(let i=0;i<3;i++) {
      const y=-128+i*21;
      shape(c,[[-25,y+3],[12,y-4],[12,y+16],[-25,y+10]],'#80635b');
      oval(c,12,y+6,5,11,ink,'#c28760');
    }
    rect(c,-13,-69,26,15,'#c29673');
    for(let i=0;i<3;i++)rect(c,-10,-66+i*4,18,2,rust);
    return;
  }
  const clinic=b.id==='outpatients',diner=b.id==='diner';
  const h=clinic?177:diner?104:122;
  rect(c,-r,-h,b.w,h,ink);
  rect(c,4-r,4-h,b.w-8,h-12,clinic?'#665551':'#7b6254');
  for(let row=0;row<(h-20)/9;row++) {
    rect(c,4-r,10-h+row*9,b.w-8,1,'#22192b66');
    for(let col=9;col<b.w-19;col+=24)rect(c,col-r+row%2*10,3-h+row*9,2,7,'#22192b55');
  }
  if(clinic) {
    panes(c,15-r,15-h,b.w-25,83,2,10,true);
    for(const s of [-1,1]) {
      rect(c,s*95-12,-h-46,24,46,'#483834');
      rect(c,s*95-15,-h-47,30,9,ink);
      panes(c,s*78-32,-63,68,50,1,3,true);
      rect(c,s*53-4,-h,9,h-7,'#2d292a');
      rect(c,s*53-3,-h,3,h-9,'#a08172');
    }
    rect(c,-51,-h-19,102,43,'#564441');rect(c,-54,-h-21,108,5,'#c7af94');
    rect(c,-32,-h-60,4,39,ink);rect(c,-32,-h-58,44,2,ink);
    rect(c,-r-4,-h,b.w+8,8,ink);rect(c,-r-4,-h,b.w+8,3,'#b1957d');
    oval(c,0,-h,19,19,ink,'#9f7e71');
    oval(c,0,-h,14,14,'#bba991');
    shape(c,[[-8,-h-5],[0,-h],[3,-h-11]],ink,3);
    door(c,0,-9,'#927660');
    rect(c,-71,-89,142,26,ink);rect(c,-69,-87,138,21,'#5e312f');
    word(c,0,-84,'SOUTH VALE',3,cream);
    rect(c,-70,-64,140,4,'#f29a70');
    glow(c,0,-59,88,'#ffb98046');
    for(let i=0;i<4;i++) {
      rect(c,-34-i*5,-11+i*4,68+i*10,4,ink);rect(c,-34-i*5,-11+i*4,68+i*10,2,'#907d72');
    }
  } else {
    panes(c,10-r,-h+23,b.w-16,h-30,2,7,true);
    for(let i=0;i<9;i++) {
      const x=-r+i*b.w/9;
      rect(c,x,-74,b.w/9+1,19,i%2?'#63352e':'#c5a07c');
      rect(c,x,-55,b.w/9+1,7,i%2?'#552829':'#957464');
    }
    door(c,diner?28:-20,-3,'#955f48');
    rect(c,-r-4,-h-13,b.w+8,16,ink);
    rect(c,-r-3,-h-10,b.w+6,4,'#d6755b');
    const wx=diner?-31:28;
    rect(c,wx-52,-h-31,104,35,ink);rect(c,wx-49,-h-28,98,29,'#602a30');
    word(c,wx,-h-24,diner?'DINER':'MOTEL',4,'#ffad86');
    glow(c,wx,-h-12,62,'#ff525242');
    rect(c,14-r,-38,42,19,ink);
    word(c,35-r,-34,'OPEN',2,'#f1765c');
  }
  // Peeling paint, broken gutters and long water stains.
  const rng=random(b.x);
  for(let i=0;i<60;i++)rect(c,5-r+rng()*(b.w-10),4-h+rng()*(h-42),1+rng()*5,4+rng()*31,'#15141c3a');
}

function booth(c,x,y,shade) {
  rect(c,x-22,y-105,44,106,ink);
  rect(c,x-19,y-80,38,78,shade);
  rect(c,x-16,y-76,32,63,'#153532');
  rect(c,x-13,y-71,26,39,'#4e8d74');
  rect(c,x-10,y-68,20,14,'#152e2d');
  for(let j=0;j<3;j++)for(let i=0;i<3;i++)rect(c,x-4+i*4,y-51+j*5,2,3,pale);
  shape(c,[[x+3,y-66],[x-4,y-66],[x-9,y-62],[x-7,y-56],[x-2,y-56],[x-1,y-61],[x+4,y-61],[x+5,y-56],[x+10,y-56],[x+11,y-63],[x+7,y-66]],lime);
  shape(c,[[x-11,y-53],[x-11,y-24],[x-6,y-19],[x-2,y-25],[x-2,y-34]],'#91b898',2);
  rect(c,x-20,y-101,40,19,shade);
  word(c,x,y-98,'TEL',2,ink);
  rect(c,x-22,y-105,44,3,pale);
  rect(c,x-15,y-80,3,69,'#e1fff66f');
  glow(c,x,y-90,35,'#84ffa242');
}

function commercial(c,b) {
  const r=b.w*.5;
  if(b.id==='pass')return barrier(c,b,false);
  if(b.id==='taxi')return vehicle(c,b);
  if(b.id==='booths'||b.id==='repeat'||b.id==='booth-north'){
    const n=b.id==='booth-north'?2:4;
    rect(c,-r,-13,b.w,15,ink);rect(c,-r,-10,b.w,4,'#6c8c7c');
    for(let i=0;i<n;i++)booth(c,(i-(n-1)*.5)*46,-8,i===2?'#7dab86':'#b8e3b2');
    return;
  }
  if(b.kind==='plinth') {
    rect(c,-r,-80,b.w,80,ink);
    for(let i=0;i<10;i++)rect(c,-r+6,-7*i-6,b.w-12,4,'rgba(124,198,150,'+(1-.085*i)+')');
    for(const s of [-1,1]) {
      rect(c,s*(r-5)-5,-125,10,125,'#356957');rect(c,s*(r-5)-4,-123,3,121,'#7fc397');
      oval(c,s*(r-5),-126,8,8,lime,ink);
    }
    rect(c,-r,-116,b.w,29,ink);word(c,0,-110,'METRO',3,lime);
    return;
  }
  if(b.kind==='turbine'||b.id==='terminal') {
    rect(c,-r,-34,b.w,33,ink);
    rect(c,7-r,-31,b.w-14,28,'#326457');
    rect(c,-11,-141,22,121,'#10262b');rect(c,-9,-139,6,119,'#488375');
    rect(c,-23,-131,46,87,ink);
    for(let i=0;i<3;i++)oval(c,0,-114+i*26,9,10,i===2?lime:'#324338','#4c7e68');
    glow(c,0,-63,35,'#56fba146');
    return;
  }
  const central=b.id==='exchange',small=b.id==='parking'||b.id==='kiosk';
  const h=central?196:small?84:151;
  rect(c,-r,-h,b.w,h,ink);rect(c,3-r,3-h,b.w-6,h-10,'#325749');
  panes(c,10-r,13-h,b.w-17,h-17,central?5:small?2:4,Math.floor(b.w/22),false);
  for(let j=0;j<3;j++){
    rect(c,-r-4,-h+j*6,b.w+8,5,j%2?'#437960':ink);
    rect(c,-r-4,-h+j*6,b.w+8,1,'#86be97');
  }
  for(const sign of [-1,1])for(const x of [r-10,r*.54]) {
    rect(c,x*sign-7,-h,14,h,ink);rect(c,x*sign-5,-h,8,h-7,'#57816c');
    rect(c,x*sign-5,-h,2,h-7,'#91ba9b');
    rect(c,x*sign-8,-21,16,7,'#75a385');
  }
  if(central) {
    for(const sign of [-1,1]) {
      rect(c,sign*127-20,-h-30,40,27,'#254335');
      rect(c,sign*127-24,-h-34,48,5,ink);
      for(let i=0;i<6;i++)rect(c,sign*127-16+i*5,-h-25,3,16,'#416857');
    }
    rect(c,-69,-h-27,138,128,ink);rect(c,-63,-h-18,126,108,'#346251');
    for(let i=0;i<11;i++)rect(c,-59+i*11,-h-13,5,103,'#91b49b');
    oval(c,0,-h+29,44,44,ink,pale);oval(c,0,-h+29,39,39,'#bfd9a4','#568964');
    c.save();c.translate(0,-h+29);
    for(let i=0;i<12;i++){rect(c,-1,30,3,6,ink);c.rotate(tau/12);}
    shape(c,[[0,-28],[0,0],[-18,10]],ink,4);oval(c,0,0,5,5,'#be5c41');c.restore();
    for(const x of [-51,0,51])door(c,x,-11,'#5c957c');
    rect(c,-r,-104,b.w,9,'#8aaf8b');
    rect(c,-91,-101,182,34,ink);rect(c,-88,-99,176,29,'#19543a');
    word(c,0,-96,'EXCHANGE',5,'#ccffd5');
    rect(c,-100,-69,200,4,lime);
    glow(c,0,-72,109,'#90ffb644');
    for(let j=0;j<3;j++) {
      rect(c,-86-j*6,-12+j*5,172+j*12,6,ink);
      rect(c,-86-j*6,-12+j*5,172+j*12,2,'#88af94');
    }
  } else {
    const label=b.id==='parking'?'PARK':b.id==='hotel'?'HOTEL':b.id==='kiosk'?'NEWS':'LINK';
    if(b.id==='parking') {
      rect(c,-54,-53,108,54,ink);
      for(let i=0;i<6;i++)rect(c,-51,-49+i*6,102,4,'#467763');
    } else door(c,0,-3,'#427e65');
    rect(c,-52,-93,104,30,ink);word(c,0,-88,label,4,lime);
    rect(c,-51,-64,102,3,'#82bf99');
  }
}

const frames=new WeakMap();
function painter(draw) {
  return (ctx,room,b,time,{player,reducedMotion}={})=>{
    const foot=b.y+b.h/2;
    ctx.save();ctx.translate(b.x,foot+FOOT);
    if(player && player.y<foot && b.id!=='pass') {
      const gap=Math.max(0,Math.abs(player.x-b.x)-b.w/2-12,foot-player.y-260);
      ctx.globalAlpha*=.35+.65*Math.min(1,gap/22);
    }
    let atlas=frames.get(ctx);
    if(!atlas||atlas.draw!==draw) {
      atlas={draw,images:new Map()};
      frames.set(ctx,atlas);
    }
    const key=b.opened?'open':b.id;
    const px=Math.ceil(b.w/2)+79,py=314;
    let image=atlas.images.get(key);
    if(!image&&ctx.canvas?.ownerDocument) {
      const layer=ctx.canvas.ownerDocument.createElement('canvas');
      layer.width=2*px;layer.height=py+70;
      const brush=layer.getContext('2d');
      if(brush) {
        brush.translate(px,py);
        draw(brush,b);
        image=layer;
        atlas.images.set(key,image);
      }
    }
    if(image) {
      ctx.imageSmoothingEnabled=false;
      ctx.drawImage(image,-px,-py);
    } else draw(ctx,b);
    if(!reducedMotion && b.id==='diner') {
      const pulse=.5+.4*Math.sin(time*1.83)+.025*Math.sin(time*6);
      ctx.globalAlpha*=pulse;
      glow(ctx,-31,-116,70,'#ffb25b78');
    }
    ctx.restore();
  };
}

function mist(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();
  c.translate(0,FOOT);
  for(let i=0;i<32;i++) {
    c.save();
    c.translate(i*401%room.worldW+95*Math.sin(.11*t+i),i*159%room.worldH);
    c.scale(3.35,.59);
    glow(c,0,0,183,i%2?'#cee0dc69':'#bfcdd657');
    c.restore();
  }
  for(let i=0;i<270;i++) {
    const x=(i*397+room.worldW-14*t%room.worldW)%room.worldW,y=(i*79+92*t)%room.worldH;
    rect(c,x,y,1,6,'#eff9f453');
  }
  c.restore();
}

function traces(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();
  c.translate(0,FOOT);
  for(let i=0;i<84;i++) {
    const x=(173*i+47)%room.worldW,y=(271*i+Math.floor(t*(4+i%7))*10)%room.worldH;
    for(let j=0;j<9;j++) {
      const digit=(i+j+Math.floor(y/10))%2?'1':'0';
      c.globalAlpha=.54-.05*j;
      word(c,x,y-j*10,digit,1,j===0?pale:'#66d58c');
    }
  }
  c.restore();
}

export default {
  'Silent Hill': {
    plan:valePlan,
    ground:(c,room,layout)=>pavement(c,room,layout,true),
    prop:painter(vale),air:mist,
    brief:'La ligne 07 serpente entre les sapins au nord de la clinique. La chaussée effondrée force le passage par le restaurant ou le bus rouillé. À l’est, la sirène marque la barrière entre la route haute et le parking du motel. Faire ressortir les éclats orange des enseignes dans la brume gris bleu. Détacher les nappes de brume et le crachin des silhouettes.',
    sprites:{
      outpatients:'Clinique de South Vale. Façade de brique à dix travées, fenêtres condamnées, horloge au centre du parapet et perron sous une enseigne fatiguée.',
      diner:'Restaurant de nuit. Vitrine de briques, store rayé rouge et toile écrue, néon corail sur un toit humide et gouttières encrassées.',
      bus:'Autobus de la ligne 07. Carrosserie crème salie, bande verte, fenêtres ternes, deux battants et coulures de rouille.',
      stop:'Arrêt de South Vale. Abribus à trois vitres, banc à lattes et panneau carré ocre près des horaires délavés.',
      playground:'Aire de jeux désertée. Portique rouillé, siège suspendu et barrière ajourée sur un rideau de pins noirs.',
      tow:'Sirène municipale. Trois pavillons métalliques sur un poteau écaillé, socle lourd et persiennes rongées de rouille.',
      washout:'Route effondrée. Lèvre d’asphalte déchirée, armature de fer tordue et barrière striée au bord de la cavité.',
      ambulance:'Ambulance du parking. Fourgon ivoire à bande rouille, rampe de feux rouge et bleue et verre trouble.',
      pass:'Barrière de déviation. Deux feux orange sur des piles de métal, croisillons et panneau rayé. Une fois ouverte, retirer les traverses et passer les deux lampes au vert.'
    }
  },
  'The Matrix': {
    plan:exchangePlan,
    ground:(c,room,layout)=>pavement(c,room,layout,false),
    prop:painter(commercial),air:traces,
    brief:'Cadrer les trois portes du central entre deux rangées identiques de quatre téléphones. Le cadran pâle sert de point fixe dans une grille de chaussées parallèles. En haut, le parcours bifurque deux fois derrière les bureaux. À l’ouest, le rideau électronique ferme la descente du métro. Prévoir sur le sol une double traînée verte par baie vitrée. Garder les chiffres descendants sur un calque animé indépendant.',
    sprites:{
      exchange:'Central téléphonique. Cinq étages de baies vertes, haut cadran crème au-dessus du bandeau lumineux, triple porte vitrée, perron et piliers verticaux.',
      booths:'Cabines du boulevard. Quatre cabines métalliques vert bouteille, enseignes menthe, combinés suspendus, cadrans à touches et vitrages striés.',
      'booth-north':'Cabines du nord. Deux postes publics serrés sur une dalle de béton humide, combinés pâles et cordons en boucle.',
      hotel:'Hôtel du central. Fenêtres à meneaux, pilastres vert-de-gris, corniche horizontale et bande lumineuse au-dessus de la porte.',
      metro:'Bouche de métro. Volée de marches descendant dans le noir, deux lanternes de verre vert et bandeau lumineux sur une traverse en fer.',
      taxi:'Taxi du central. Berline à flanc kaki, vitre fumée, panneau de toit discret et petits feux aux coins des ailes.',
      parking:'Garage de nuit. Rideau sombre à demi fermé, lames d’acier et bandeau vert sous la corniche.',
      pass:'Portique de contrôle. Deux montants à lampe, écran de chiffres verts et croisillons au-dessous. En position ouverte, dégager la chaussée et allumer les voyants verts.'
    }
  }
};
