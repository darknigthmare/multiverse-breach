// Four independent arrival areas. All paths, including the maintenance
// shortcuts, join the two eastern access points and the southern gallery.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

function portals() {
  return [site('A',1740,245,'Passerelle haute','Upper catwalk'),site('B',180,1040,'Quai de service','Service dock')];
}

// A five-part audience chamber. The east resonator sits at (1380,570)
// below the purple colony, with two entries from the upper promenade.
function assembly() {
  const halo=[[180,245],[237,302],[389,302],[495,196],[649,126],[806,126],
    [999,210],[1127,210],[1291,122],[1432,122],[1617,245],[1740,245]];
  return {
    landmarks:[
      block('accord','kiosk',841,437,267,166),
      block('tide','planter',510,413,197,196),
      block('spore','planter',475,94,135,81),
      block('grove','planter',278,415,131,102),
      block('hive','stacks',860,265,157,86),
      block('chorus','turbine',1185,447,165,128),
      block('cradle','planter',1477,421,152,119),
      block('flame','turbine',1315,231,96,81),
      block('choir','stacks',598,922,249,92),
      block('library','stacks',1166,920,233,96),
      block('pass','gate',1736,583,131,43),
      block('tone','turbine',1633,591,72,93),
      block('echo','turbine',1837,583,64,108),
      block('bloom','planter',233,751,128,95)
    ],
    paths:[
      path('crescent',70,...halo),
      path('ocean',76,[389,302],[362,366],[362,530],[455,623],[455,740],[379,816],[379,917],[256,1040]),
      path('nym',85,[649,126],[649,512],[760,623],[820,740]),
      path('mirror',75,[1127,210],[1038,299],[1038,512],[927,623],[820,740]),
      path('chime',62,[1617,245],[1617,453],[1500,570],[1380,570],[1269,681],[1269,761],[1430,922],[1548,922],[1740,812]),
      path('vein',60,[1291,122],[1210,203],[1210,323],[1080,323],[1038,365]),
      path('song',71,[362,530],[492,570],[707,570],[820,600],[981,570],[1380,570]),
      path('response',54,[1380,570],[1349,539],[1349,336],[1454,263],[1617,263]),
      path('rim',64,[180,245],[110,433],[110,929],[180,1040],[1740,1040],[1740,812],[1740,245]),
      path('fifth',96,[820,600],[820,1040]),
      path('bronze',61,[110,912],[381,812],[716,812],[820,740],[943,812],[1740,812]),
      path('sap',56,[110,571],[362,530]),
      path('call',58,[455,740],[608,740],[760,623],[927,623],[1092,740],[1269,740]),
      path('arch',53,[1442,812],[1544,710],[1736,710])
    ],
    sites:portals(),
    flow:run(...STREET_ROUTES['Ilyr Concordat'].slice(3),halo[2],halo[4],halo[6],halo[8],halo[10])
  };
}

// A sightseeing loop, a stepped avenue of pavilions, three blocks of
// gardens. Visitors can walk through the west turnstile or take the tramway.
function expo() {
  const tram=[[180,245],[310,115],[560,115],[685,240],[933,240],[1066,107],[1317,107],[1455,245],[1740,245]];
  return {
    landmarks:[
      block('screen','kiosk',845,430,258,166),
      block('rocket','turbine',483,419,205,186),
      block('diner','kiosk',1177,449,205,127),
      block('star','turbine',279,387,80,155),
      block('atom','turbine',451,228,109,66),
      block('lunar','kiosk',1158,248,172,140),
      block('booth','kiosk',1558,418,174,128),
      block('pass','gate',178,666,117,43),
      block('mint','planter',91,658,55,90),
      block('coral','planter',267,671,60,99),
      block('car','stacks',579,910,237,95),
      block('taxi','stacks',1183,908,206,93),
      block('pool','planter',1636,690,105,87),
      block('bowl','planter',799,94,189,78)
    ],
    paths:[
      path('tram',76,...tram),
      path('turnstiles',65,[180,245],[178,843],[375,1040],[1740,1040],[1740,245]),
      path('moon',91,[685,240],[653,272],[653,488],[710,559],[820,559],[820,1040]),
      path('orbit',90,[933,240],[1018,325],[1018,520],[979,559],[820,559]),
      path('stars',53,[310,115],[266,159],[266,218],[349,279],[349,538],[405,594],[405,792]),
      path('gas',79,[1455,245],[1400,300],[1400,524],[1546,670],[1546,803],[1450,899],[1450,1040]),
      path('show',69,[178,559],[349,559],[653,559],[820,559],[1435,559],[1740,559]),
      path('parade',86,[178,813],[1740,813]),
      path('chrome',57,[405,660],[665,660],[820,813],[985,660],[1546,660]),
      path('bypass',56,[349,538],[349,813],[409,873],[409,1040]),
      path('spur',53,[1546,803],[1740,813],[1840,713],[1840,345],[1740,245]),
      path('terrace',61,[1018,325],[1018,200],[1111,107]),
      path('bistro',65,[1186,559],[1186,660],[1321,813]),
      path('track',59,[178,813],[77,914],[77,1040],[375,1040])
    ],
    sites:portals(),
    flow:run(...STREET_ROUTES['Helios 56'].slice(3),tram[1],tram[2],tram[4],tram[5],tram[7])
  };
}

function zephyr() {
  const cable=[[180,245],[363,245],[468,140],[944,140],[1077,273],[1292,273],[1394,171],[1529,171],[1603,245],[1740,245]];
  return {
    landmarks:[
      block('hangar','kiosk',486,410,262,190),
      block('airship','stacks',838,447,294,135),
      block('control','turbine',1194,454,133,132),
      block('storage','kiosk',1469,423,162,140),
      block('radio','turbine',826,236,107,96),
      block('antenna','turbine',179,432,94,141),
      block('platform','stacks',550,923,280,86),
      block('locomotive','turbine',1192,924,309,94),
      block('pass','gate',299,658,120,51),
      block('sand','stacks',175,652,124,83),
      block('bags','stacks',407,652,94,83),
      block('tank','kiosk',1720,411,129,160),
      block('fuel','kiosk',1643,655,103,127),
      block('beacon','turbine',257,932,83,100)
    ],
    paths:[
      path('cable',61,...cable),
      path('runway',97,[74,531],[74,1040],[1740,1040],[1740,812],[1851,701],[1851,356],[1740,245]),
      path('cross',90,[74,812],[1740,812]),
      path('apron',84,[74,564],[1851,564]),
      path('train',66,[944,140],[944,238],[1066,360],[1052,523],[820,755],[820,1040]),
      path('shunt',55,[468,140],[659,253],[659,564],[850,755],[850,812]),
      path('yard',73,[363,245],[299,309],[299,812],[356,869],[356,1040]),
      path('detour',56,[180,245],[74,351],[74,564]),
      path('flag',65,[1077,273],[1077,564],[1360,750],[1360,812]),
      path('watch',64,[1292,273],[1343,324],[1343,564],[1534,755],[1534,1040]),
      path('hangars',58,[1603,245],[1603,523],[1519,607],[1446,721],[1446,812]),
      path('lines',57,[482,564],[482,812],[730,564]),
      path('spur',42,[1052,523],[1052,812],[780,812]),
      path('landing',60,[1740,564],[1740,812])
    ],
    sites:portals(),
    flow:run(...STREET_ROUTES['Iron Tempest'].slice(3),cable[1],cable[2],cable[3],cable[5],cable[7])
  };
}

function heliport() {
  const prints=[[180,245],[417,245],[417,342],[666,342],[666,159],[948,159],[948,286],
    [1141,286],[1141,162],[1378,162],[1378,245],[1740,245]];
  return {
    landmarks:[
      block('hangar','kiosk',818,427,213,163),
      block('mound','stacks',878,247,75,92),
      block('containers','stacks',494,446,240,126),
      block('radar','turbine',1151,446,207,129),
      block('tower','turbine',1493,423,141,121),
      block('bay','kiosk',258,421,119,139),
      block('crates','stacks',1324,302,83,64),
      block('pass','gate',1564,651,122,41),
      block('truck','stacks',1443,675,95,84),
      block('shelter','kiosk',1672,666,89,136),
      block('supply','stacks',262,732,151,102),
      block('intake','stacks',583,917,203,98),
      block('shore','stacks',1289,921,361,97),
      block('flood','turbine',1694,432,69,105)
    ],
    paths:[
      path('prints',62,...prints),
      path('seawall',70,[180,245],[110,245],[110,1040],[1740,1040],[1740,812],[1810,812],[1810,245],[1740,245]),
      path('service',60,[417,245],[340,245],[340,636],[405,636],[405,1040]),
      path('lane',68,[666,342],[666,555],[110,555]),
      path('apron',95,[666,555],[1810,555]),
      path('gutter',54,[948,286],[981,319],[981,555],[981,812]),
      path('hoist',67,[1141,286],[1232,286],[1232,357],[1345,357],[1345,555]),
      path('door',64,[1378,245],[1609,245],[1609,512],[1564,555],[1564,812]),
      path('dock',93,[110,812],[1810,812]),
      path('diversion',54,[1564,555],[1352,555],[1352,812]),
      path('ice',61,[405,636],[576,636],[579,812]),
      path('pad',92,[818,555],[818,1040]),
      path('stairs',54,[981,706],[1352,706]),
      path('radio',54,[1125,555],[1125,812]),
      path('drift',50,[1564,812],[1564,1040])
    ],
    sites:[site('A',180,245,'Galerie du nord','North gallery'),site('B',1740,1040,'Porte du sud','South gate')],
    flow:run(...STREET_ROUTES['Metal Gear'].slice(3),prints[1],prints[3],prints[5],prints[7],prints[9])
  };
}

const tau=2*Math.PI;
const ink='#0b1120',white='#fbfffd',gold='#ffd082',cyan='#79f9fe',lilac='#d48afe';
const orange='#ff7e33',red='#f44a31',mint='#84e984';

function rect(c,x,y,w,h,tint) {
  c.fillStyle=tint;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
}
function stroke(c,edge,width) {
  c.strokeStyle=edge;c.lineWidth=width;c.stroke();
}
function fill(c,tint,edge,width) {
  if(tint){c.fillStyle=tint;c.fill();}
  if(edge)stroke(c,edge,width);
}
function trace(c,pts) {
  c.beginPath();for(const [x,y] of pts)c.lineTo(x,y);
}
function line(c,pts,edge,width=1) {
  trace(c,pts);stroke(c,edge,width);
}
function poly(c,pts,tint,edge,width=2) {
  trace(c,pts);c.closePath();fill(c,tint,edge,width);
}
function ellipse(c,x,y,rx,ry,tint,edge,width=2,angle=0) {
  c.beginPath();c.ellipse(x,y,rx,ry,angle,0,tau);fill(c,tint,edge,width);
}
function arc(c,x,y,rx,ry,a,b,tint,width=1) {
  c.beginPath();c.ellipse(x,y,rx,ry,0,a,b);stroke(c,tint,width);
}
function bevel(c,x,y,w,h,d,tint,edge=ink,width=2) {
  const b=y+h,r=x+w;
  poly(c,[[x,y+d],[x+d,y],[r-d,y],[r,y+d],[r,b-d],[r-d,b],[x+d,b],[x,b-d]],tint,edge,width);
}
function fade(c,x,y,u,v,...tints) {
  const g=c.createLinearGradient(x,y,x+u,y+v);
  tints.forEach((v,i)=>g.addColorStop(i/(tints.length-1),v));
  return g;
}
function glow(c,x,y,r,tint) {
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,tint);g.addColorStop(1,tint.slice(0,7)+'00');
  rect(c,x-r,y-r,2*r,2*r,g);
}
function paintLight(c,x,y,w,h,tint) {
  rect(c,x-2,y-2,w+4,h+4,ink);rect(c,x,y,w,h,tint);
  rect(c,x+1,y+1,w-2,1,white);
}
function rand(seed) {
  return ()=>{
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/4294967296;
  };
}
function frame(c,draw) {
  c.save();
  c.translate(0,FOOT);
  draw();
  c.restore();
}
function roads(c,layout,layers,labels) {
  c.lineCap=c.lineJoin='round';
  for(const [tint,gap] of layers)for(const p of layout.paths)line(c,p.points,tint,p.width+gap);
  c.lineCap='butt';
  if(!labels)return;
  for(const {points,width,id} of layout.paths) {
    for(let i=1;i<points.length;i++){
      const [x,y]=points[i-1],[u,v]=points[i];
      const length=Math.hypot(u-x,v-y);
      if(length<60)continue;
      c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));
      labels(length,width/2,id);
      c.restore();
    }
  }
}
function flecks(c,room,n,tints) {
  const next=rand(2679);
  for(let i=0;i<n;i++) {
    rect(c,next()*room.worldW,next()*room.worldH-FOOT,1+next()*4,1+next()*1.5,tints[i%tints.length]);
  }
}
function basin(c,x,y,rx,ry,h,face,rim,edge) {
  ellipse(c,x,y,rx,ry,face,edge,3);
  rect(c,x-rx,y-h,rx*2,h,face);
  ellipse(c,x,y-h,rx,ry,rim,edge,3);
}

// Ilyr. Broad panes let the star field through. Five materials converge on
// the floor of the Assembly without losing their respective colours.
const shell='#232343',deep='#100d27',rose='#ff70db';
function orbitalFloor(c,room,layout) {
  frame(c,()=>{
    rect(c,0,-FOOT,room.worldW,room.worldH,fade(c,0,0,0,room.worldH,deep,'#09233c','#090d25'));
    for(const [x,y,tint] of [[350,488,cyan],[526,109,mint],[1437,285,gold],[1390,741,rose],[930,996,lilac]]) {
      glow(c,x,y,459,tint+'3c');
      ellipse(c,x,y,311,175,'#10193261',tint+'70',3);
      for(let j=0;j<4;j++)ellipse(c,x,y,274-j*23,154-j*14,null,tint+'35',2);
    }
    const next=rand(19);
    for(let i=0;i<3800;i++) {
      const x=next()*room.worldW,y=next()*room.worldH-FOOT,tint=i%2?'#92b9e8':'#f9d1fc';
      rect(c,x,y,i%7?1:2,2,tint);
      if(!(i%25)){
        rect(c,x-3,y+1,8,1,white);rect(c,x,y-3,1,9,white);glow(c,x,y,16,cyan+'8a');
      }
    }
    for(let j=0;j<18;j++)for(let i=0;i<18;i++) {
      const x=i*176+(j%2?0:88),y=j*112;
      const panel=[[x-86,y-36],[x,y-73],[x+86,y-36],[x+86,y+36],[x,y+73],[x-86,y+36]];
      poly(c,panel,'#21345930','#5587ad4d',2);
      for(const s of [-1,1])line(c,[[x+s*82,y+21],[x+s*82,y+33],[x+s*51,y+46]],'#6183a3b8',2);
    }
    roads(c,layout,[[ink,21],['#644984',14],['#ab91ed',9],[deep,5],['#6649a3',-3],['#303555',-9]],(l,r)=>{
      for(let x=46;x<l-41;x+=65) {
        line(c,[[x-7,-r+10],[x,-8],[x,8],[x-7,r-10]],'#6174a0',2);
        for(const s of [-1,1])rect(c,x-9,s*(r-10),8,2,cyan);
        poly(c,[[x-5,0],[x,-4],[x+6,0],[x,4]],'#8578c1',deep,1);
      }
    });
    for(const [x,y,r] of [[820,744,151],[999,210,61],[1380,570,48],[455,740,51],[1442,812,55]]) {
      c.save();c.translate(x,y);c.scale(1,.63);
      ellipse(c,0,0,r,r,shell,ink,9);
      for(const k of [.25,.45,.72,.93])ellipse(c,0,0,k*r,k*r,null,'#80619f',2);
      for(const tint of [cyan,mint,gold,rose,lilac]) {
        arc(c,0,0,r*.87,r*.87,.12,1.14,tint,5);
        arc(c,0,0,r*.79,r*.79,.35,.91,tint,2);
        poly(c,[[0,-r*.95],[r*.14,-r*.72],[0,-r*.45],[-r*.14,-r*.72]],deep,tint);
        line(c,[[0,-r*.81],[0,-r*.56]],tint,4);
        c.rotate(tau/5);
      }
      glow(c,0,0,r*.75,'#bd66ef86');c.restore();
    }
  });
}
function plinth(c,w,tint) {
  basin(c,0,-19,w*.49,16,13,'#383151',shell,ink);
  for(let i=-5;i<=5;i++) {
    const x=i*w*.08,y=-11-i*i*.28;
    rect(c,x-4,y,8,5,deep);rect(c,x-2,y,4,3,tint);
  }
  ellipse(c,0,-34,w*.43,13,deep,tint,2);
  ellipse(c,0,-36,w*.32,9,shell,'#91759d');
}
function shard(c,x,y,h,r,tint) {
  const shape=[[x,y],[x-r,y-h*.39],[x-r*.66,y-h*.74],[x,y-h],[x+r*.75,y-h*.76],[x+r,y-h*.39]];
  poly(c,shape,fade(c,x-r,y,2*r,0,tint,shell,tint,deep),deep,3);
  line(c,shape.slice(1,5),tint,2);
  poly(c,[[x,y-h*.82],[x+r*.33,y-h*.63],[x,y-h*.24],[x-r*.36,y-h*.64]],tint);
  line(c,[[x-1,y-h*.44],[x+2,y-h*.68]],white,2);
  for(let j=1;j<=3;j++) {
    const k=j*.045;
    line(c,[[x-r*.66,y-h*(k+.25)],[x,y-h*(k+.12)],[x+r*.66,y-h*(k+.25)]],tint,1);
  }
}
function concord(c) {
  plinth(c,266,lilac);
  for(const s of [-1,1]) {
    const rail=[[s*58,-26],[s*109,-92],[s*112,-148],[s*85,-193]];
    for(const [w,tint] of [[22,deep],[16,'#695985'],[9,'#292849'],[3,lilac]])line(c,rail,tint,w);
    for(let j=0;j<3;j++)shard(c,s*(61+j*20),-28-j*10,86-j*12,12,j===1?lilac:gold);
    shard(c,s*86,-167,52,10,lilac);
    line(c,[[s*41,-181],[s*78,-181],[s*94,-145]],gold,3);
  }
  glow(c,0,-114,141,'#be3ffcce');
  for(let i=-4;i<=4;i++)rect(c,i*9,-164,4,131,i%2?'#b357ff5b':'#ffa6ec66');
  ellipse(c,0,-125,70,69,'#2911439f','#ba78f6',4);
  ellipse(c,0,-125,61,60,null,gold,2);
  const tints=[cyan,mint,gold,rose,lilac];
  for(let i=0;i<5;i++) {
    const a=i*tau/5-Math.PI/2;
    const x=Math.cos(a)*62,y=Math.sin(a)*62-125;
    ellipse(c,x,y,11,11,deep,tints[i],2);
    ellipse(c,x,y,6,6,tints[i]);
  }
  shard(c,0,-65,114,31,lilac);
  ellipse(c,0,-47,53,12,null,lilac,3);
  ellipse(c,0,-51,38,7,null,white);
}
function choirPlant(c,w,id) {
  const growth=id==='spore'||id==='grove', sea=id==='tide'||id==='bloom';
  const tint=growth?mint:sea?cyan:rose;
  if(id==='tide')c.scale(1,.85);
  const next=rand(200+w);
  plinth(c,w,tint);
  for(let i=-2;i<=2;i++) {
    const x=i*w*.17,h=(id==='tide'?124:87)+next()*25-Math.abs(i)*16;
    const y=-35-h;
    for(let j=-1;j<=1;j++){
      const u=x+j*8,pts=[[u,-35],[u+11,y+h*.68],[u-7,y+h*.42],[x,y]];
      line(c,pts,deep,8);line(c,pts,tint+'9e',4);
    }
    if(growth) {
      for(let j=0;j<10;j++) {
        const dx=next()*42-21;
        ellipse(c,x+dx,y+next()*13,10,7,j%2?'#497c49':'#276453','#1c4641',1);
        rect(c,x+dx-5,y+next()*9,9,2,tint);
      }
    } else {
      const r=sea?16:24;
      const glass=fade(c,x,y-r,0,r*2,tint,sea?'#03609a':'#772b89',deep);
      ellipse(c,x,y,r,sea?23:15,glass,deep,3);
      ellipse(c,x,y,r*.75,sea?19:11,null,tint,2);
      ellipse(c,x,y-3,4,7,tint);rect(c,x-3,y-9,3,6,white);
      for(let j=0;j<3;j++)ellipse(c,x,y+14+j*6,12-j*3,3,null,tint,1);
    }
    glow(c,x,y,48,tint+'64');
  }
}
function orbitalSprite(c,b) {
  const {w,id}=b;
  if(id==='accord'){c.scale(1,.86);concord(c);}
  else if(b.kind==='planter')choirPlant(c,w,id);
  else if(id==='pass') {
    for(const s of [-1,1])shard(c,s*55,-4,102,13,b.opened?cyan:rose);
    if(!b.opened) {
      ellipse(c,0,-46,50,37,'#67225bca',rose,3);
      for(let j=-2;j<=2;j++)ellipse(c,0,-46,46-j*j*8,31-j*j*3,null,j?rose:lilac,1);
      shard(c,0,-19,54,10,white);
    }
  } else {
    const tint=['flame','hive'].includes(id)?gold:id==='chorus'?rose:id==='tone'?cyan:id==='echo'?lilac:'#ffe6b4';
    const high=id==='chorus'||id==='flame';
    const n=Math.floor(w/65);
    plinth(c,w,tint);
    for(let j=-n;j<=n;j++) {
      const h=id==='library'?58+Math.abs(j)*14:(high?141:85)-Math.abs(j)*13;
      const x=j*w*.39/(n||1);
      shard(c,x,-32,h,Math.min(w*.41/(n||1),18),tint);
      if(high||id==='library')ellipse(c,x,-34-h*.5,21,6,null,tint,1);
    }
  }
}
function orbitalAir(c,room,layout,time=0,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  frame(c,()=>{
    for(const [x,y] of [[1380,570],[455,740],[820,744]]) {
      for(let i=0;i<3;i++) {
        const u=(t*.42+i/3+(x===1380 ? .28 : 0))%1;
        const r=(x===820?90:41)*u+4;
        c.globalAlpha=1-u;
        ellipse(c,x,y,r,r*.57,null,lilac,3);
      }
    }
    c.globalAlpha=1;
    for(let i=0;i<87;i++) {
      const x=i*113%1860+Math.cos(i+t)*8,y=i*173%1120+12*Math.sin(i+t*.56);
      rect(c,x,y,2,3,i%2?cyan:rose);
    }
  });
}

// Tomorrowville. A comfortable 1956 holiday poster, with a few signs of
// the ageing reactor visible through chipping enamel and the CRT scan lines.
const cocoa='#472b35',lagoon='#118392',cherry='#df392d',cream='#fff0c8',peach='#ffb77c';
function sparkle(c,x,y,r,tint,edge) {
  poly(c,[[x,y-r],[x+r*.23,y-r*.22],[x+r,y],[x+r*.2,y+r*.24],[x,y+r],[x-r*.18,y+r*.21],[x-r,y],[x-r*.25,y-r*.18]],tint,edge,1);
}
function enamel(c,x,y,w,h,tint,edge=cocoa,depth=7) {
  const d=Math.min(w/2,h/2,depth);
  c.beginPath();
  c.moveTo(x+d,y);c.lineTo(x+w-d,y);c.quadraticCurveTo(x+w,y,x+w,y+d);
  c.lineTo(x+w,y+h-d);c.quadraticCurveTo(x+w,y+h,x+w-d,y+h);
  c.lineTo(x+d,y+h);c.quadraticCurveTo(x,y+h,x,y+h-d);
  c.lineTo(x,y+d);c.quadraticCurveTo(x,y,x+d,y);c.closePath();
  fill(c,tint,edge,2);
}
function chrome(c,x,y,w,h) {
  const grad=fade(c,x,y,w,0,'#58879b','#d5eced',white,'#6692a3',white,'#477782');
  bevel(c,x,y,w,h,4,grad,cocoa);
}
function expoFloor(c,room,layout) {
  frame(c,()=>{
    rect(c,0,-FOOT,room.worldW,room.worldH,'#5ca897');
    const next=rand(122);
    for(let i=0;i<18000;i++) {
      const x=next()*room.worldW,y=next()*room.worldH-FOOT;
      rect(c,x,y,3,2,i%2?'#80b798':'#438d83');
      if(i%27===0) {
        rect(c,x,y+2,2,6,'#396e5b');
        rect(c,x-2,y,7,5,i%2?'#ffd18d':'#e98774');
        rect(c,x,y+1,2,3,cream);
      }
    }
    for(const {x,y,w,h,id} of layout.landmarks)if(!id.startsWith('outer-')) {
      const r=w*.72;
      ellipse(c,x,y,r,h*.7,'#4e8d86',cream,8);
      ellipse(c,x,y,r-12,h*.61,'#328fa1','#95dfd6',3);
      for(let j=0;j<20;j++){
        const a=tau*j/20;
        rect(c,x+(r-14)*Math.cos(a),y+(h*.61-3)*Math.sin(a),6,4,white);
      }
    }
    roads(c,layout,[['#563d3d',19],['#da4730',14],['#fb9672',8],['#fff4d8',4],['#bc946b',-3],['#f5d69f',-8]],(l,r,id)=>{
      if(id==='tram') {
        for(const y of [-r*.48,r*.48]) {
          rect(c,0,y-3,l,6,'#9b6155');rect(c,0,y,l,2,white);
        }
      }
      for(let x=28;x<l-20;x+=48) {
        rect(c,x,-r+6,1,2*r-12,'#c7a375');
        rect(c,x+1,-r+6,2,2*r-12,'#fce5b5');
        if(r>=31) {
          const tint=id==='parade'?cherry:'#d89767';
          sparkle(c,x,0,9,tint);
          rect(c,x-1,-1,3,3,cream);
        }
      }
    });
    for(const [x,y,r] of [[820,792,164],[820,559,71],[405,660,64],[1547,662,63],[770,230,54]]) {
      c.save();c.translate(x,y);c.scale(1,.57);
      for(const [d,tint] of [[1,cocoa],[.97,cherry],[.92,cream],[.87,lagoon],[.82,'#e8c48e'],[.76,cream]])ellipse(c,0,0,r*d,r*d,tint);
      for(let i=0;i<12;i++){
        poly(c,[[0,-r*.78],[r*.14,-r*.31],[0,0],[-r*.08,-r*.4]],i%2?'#ee8153':'#4eacb2');
        c.rotate(tau/12);
      }
      ellipse(c,0,0,r*.3,r*.3,cherry,cocoa,2);
      sparkle(c,0,0,.26*r,white);
      c.restore();
    }
    flecks(c,room,9000,['#5439391c','#fffacf61']);
  });
}
function atom(c,x,y,r,tint) {
  c.save();c.translate(x,y);
  for(let i=0;i<3;i++) {
    ellipse(c,0,0,r,r*.35,null,cocoa,4);
    ellipse(c,0,0,r,r*.35,null,cream,2);
    ellipse(c,r,0,r*.14,r*.14,tint,cocoa);
    rect(c,r-r*.05,-r*.09,3,3,white);
    c.rotate(tau/3);
  }
  ellipse(c,0,0,r*.32,r*.32,tint,cocoa);
  ellipse(c,-r*.09,-r*.09,r*.12,r*.12,cream);
  c.restore();
}
function kioskBase(c,w) {
  enamel(c,-w*.5,-29,w,23,cherry);
  enamel(c,-w*.47,-32,w*.94,15,cream);
  rect(c,-w*.45,-22,w*.9,2,peach);
  for(let x=-w*.42;x<w*.44;x+=17) {
    rect(c,x,-14,8,7,cocoa);rect(c,x+2,-13,4,3,gold);
  }
}
function holiday(c) {
  const caseTint=fade(c,-115,-212,211,148,cream,'#fcd584',peach,'#e2784c');
  for(const s of [-1,1]) {
    const pts=[[s*49,-127],[s*69,-20]];
    line(c,pts,cocoa,23);line(c,pts,lagoon,18);line(c,pts,white,4);
    line(c,[[s*14,-161],[s*96,-202]],cocoa,4);
    line(c,[[s*14,-161],[s*96,-202]],cream,2);
    ellipse(c,s*96,-202,6,6,cherry,cocoa);
  }
  // Bakelite frame, screen and manual tuning controls.
  enamel(c,-122,-162,244,132,cherry,cocoa,31);
  enamel(c,-116,-158,232,120,caseTint,cocoa,28);
  enamel(c,-110,-153,191,110,cocoa,cocoa,28);
  enamel(c,-105,-150,181,103,fade(c,0,-149,0,96,'#073868',lagoon,'#64d6cb'),cream,24);
  for(let j=0;j<17;j++) {
    const x=(j*19)%140-85,y=-138+(j*13)%76;
    sparkle(c,x,y,2+j%3,cream);
  }
  ellipse(c,30,-100,33,33,cream,peach,2);
  for(const [x,y,r] of [[12,-95,8],[30,-81,5],[42,-112,11],[21,-117,4]])ellipse(c,x,y,r,r*.8,'#edc188');
  ellipse(c,30,-99,47,10,null,white,2,-.44);
  for(const [i,s] of ['111100100111001001111','111100100111101101111'].entries()) {
    for(let k=0;k<s.length;k++) if(s[k]==='1') {
      const x=-88+i*38+k%3*10,y=-130+Math.floor(k/3)*9;
      rect(c,x+2,y+3,11,10,cocoa);rect(c,x,y,10,9,cream);
    }
  }
  for(let j=0;j<20;j++)rect(c,-98,-139+j*4,166,1,'#0d6a8347');
  line(c,[[-90,-132],[-77,-142],[8,-142]],'#efffef68',5);
  for(const y of [-128,-94]) {
    ellipse(c,98,y,14,14,cocoa,cream);
    ellipse(c,98,y,10,10,lagoon,white);
    line(c,[[92,y+5],[104,y-5]],cream,3);
  }
  for(let j=0;j<5;j++)rect(c,87,-73+5*j,21,2,cocoa);
  kioskBase(c,258);
  sparkle(c,-116,-67,22,cherry,cream);
  atom(c,0,-181,33,cherry);
  for(let k=0;k<12;k++)rect(c,80+k%3*4,-47-k%5,2,2,'#9b4a39');
}
function rocket(c) {
  for(const s of [-1,1]) {
    chrome(c,s*85-4,-126,9,106);
    sparkle(c,s*85,-130,15,cherry,cocoa);
    const fin=[[s*25,-107],[s*57,-74],[s*69,-22],[s*38,-39],[s*21,-49]];
    poly(c,fin,cherry,cocoa,3);
    line(c,[[s*36,-79],[s*51,-62],[s*58,-37]],cream,4);
  }
  const cylinder=fade(c,-33,0,66,0,'#bc6443','#e5b579',cream,white,'#b4d7d2','#588895');
  poly(c,[[0,-221],[17,-194],[31,-138],[30,-90],[21,-39],[-21,-39],[-31,-93],[-30,-135],[-19,-191]],cylinder,cocoa,3);
  poly(c,[[0,-221],[18,-184],[0,-179],[-19,-184]],cherry,cocoa,2);
  for(const y of [-156,-91,-67])enamel(c,-31,y,62,9,y===-91?lagoon:cherry,cocoa,4);
  ellipse(c,0,-120,19,19,lagoon,cocoa,3);
  ellipse(c,0,-120,15,15,'#174a68',cream,3);
  ellipse(c,-6,-126,5,5,cyan);
  for(let j=-1;j<=1;j++)chrome(c,j*14-6,-55,12,31);
  kioskBase(c,193);
  sparkle(c,0,-24,17,lagoon,cocoa);
}
function pavilion(c,id,w) {
  const tint=id==='diner'?cherry:id==='booth'?peach:lagoon;
  const h=id==='lunar'?109:82;
  enamel(c,-w*.41,-h,w*.82,h-15,cream);
  enamel(c,-w*.36,-h+13,w*.72,h-39,'#1c5168');
  for(let i=-3;i<=3;i++) {
    const x=i*w*.1;
    rect(c,x-w*.04,-h+18,Math.max(9,w*.08),h-51,i%2?'#57bfc3':'#3aa8b2');
    line(c,[[x-w*.032,-h+34],[x+w*.016,-h+20]],white,2);
    rect(c,x-w*.024,-43,w*.06,5,cream);
  }
  for(let i=-2;i<=2;i++)chrome(c,i*w*.192-4,-h,8,h-12);
  for(let j=0;j<3;j++) {
    const ww=w*(1-j*.07);
    enamel(c,-ww/2,-h-j*9,ww,13,j===1?cream:tint);
  }
  if(id==='diner') {
    for(let j=-2;j<=2;j++) {
      sparkle(c,j*27,-h-29,14-Math.abs(j)*2,j%2?peach:cherry,cocoa);
      ellipse(c,j*27,-h-29,3,3,white);
    }
  } else {
    ellipse(c,0,-h-31,31,31,cream,cocoa);
    ellipse(c,0,-h-31,21,21,tint,cocoa);
    ellipse(c,0,-h-31,49,10,null,white,3,-.24);
    ellipse(c,-6,-h-39,6,6,cream);
  }
  kioskBase(c,w*.89);
}
function convertible(c,w,tint) {
  const r=w*.47;
  for(const x of [-r*.61,r*.59]) {
    ellipse(c,x,-24,21,21,cocoa,ink);
    ellipse(c,x,-24,14,14,white);
    ellipse(c,x,-24,10,10,lagoon,cocoa);rect(c,x-5,-29,7,2,cream);
  }
  poly(c,[[-r*.56,-48],[-r*.2,-83],[r*.2,-83],[r*.48,-48]],'#44859b',cocoa,4);
  line(c,[[-r*.25,-81],[r*.19,-81],[r*.4,-58]],cream,5);
  rect(c,-10,-78,5,22,white);
  poly(c,[[-r,-68],[-r*.58,-56],[r*.68,-56],[r,-44],[r,-29],[-r,-29]],tint,cocoa,3);
  line(c,[[-r,-64],[-r*.37,-49],[r*.55,-49]],white,3);
  enamel(c,-r-4,-34,w*.96,6,cream,cocoa,3);
  paintLight(c,r-9,-44,8,7,gold);
  sparkle(c,-51,-48,11,cream);
}
function expoSprite(c,b) {
  const {w,id}=b;
  if(id==='screen'){c.scale(1,.87);holiday(c);}
  else if(id==='rocket'){c.scale(1,.84);rocket(c);}
  else if(['lunar','diner','booth'].includes(id))pavilion(c,id,w);
  else if(id==='car'||id==='taxi')convertible(c,w,id==='car'?lagoon:cherry);
  else if(id==='pass') {
    for(const s of [-1,1]) {
      chrome(c,s*47-9,-83,18,81);
      ellipse(c,s*47,-84,11,11,b.opened?mint:cherry,cocoa);
    }
    if(!b.opened) {
      enamel(c,-41,-50,82,27,cherry);
      for(let x=-27;x<=28;x+=18)line(c,[[x,-48],[x-11,-25]],cream,6);
      sparkle(c,0,-37,17,lagoon,cocoa);
    }
  } else if(id==='atom'||id==='star') {
    chrome(c,-12,-103,24,90);kioskBase(c,w*.9);
    if(id==='atom')atom(c,0,-103,50,cherry);
    else {
      sparkle(c,0,-97,41,peach,cocoa);
      sparkle(c,0,-97,32,cherry,cocoa);
      ellipse(c,0,-97,10,10,lagoon,cream);
    }
  } else {
    basin(c,0,-17,w*.48,13,16,cherry,lagoon,cocoa);
    ellipse(c,0,-32,w*.43,9,'#41c3bb',cream,2);
    for(let j=-1;j<=1;j++) {
      const x=j*w*.23,y=j===0?-97:-63;
      chrome(c,x-3,y,6,-34-y);
      ellipse(c,x,y,j?10:17,j?10:17,fade(c,x-10,y-12,16,23,white,j?lagoon:cherry,cocoa),cocoa);
      ellipse(c,x,y,j?14:23,5,null,cream,2,-.27);
    }
  }
}
function expoAir(c,room,layout,time=0,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  frame(c,()=>{
    for(let j=0;j<20;j++) {
      const x=(j*379+t*14)%room.worldW,y=84+j*273%1050;
      sparkle(c,x,y+5*Math.sin(t+j),5+3*Math.sin(j+t*2),'#ffefeabb');
    }
    for(let j=0;j<4;j++) {
      const x=(j*520+t*41)%2110-100,y=278+j*230;
      ellipse(c,x,y,47,12,'#184f6332');ellipse(c,x,y-6,19,12,'#184f6332');
    }
  });
}

// Zephyr. Burnt cinders over concrete slabs. Narrow-gauge rails
// cross the northern apron and reappear behind the armoured train.
const soot='#191918',iron='#4d504a',worn='#8d795c',rust='#a4452f';
function airfieldFloor(c,room,layout) {
  frame(c,()=>{
    const next=rand(123);
    rect(c,0,-FOOT,room.worldW,room.worldH,'#302c29');
    for(let y=-39;y<room.worldH;y+=107)for(let x=-60;x<room.worldW;x+=131) {
      const color=next()>.52?'#443b32':'#4b4036';
      bevel(c,x,y,129,105,6,color,soot,1);
      line(c,[[x+3,y+22],[x+3,y+7],[x+7,y+3],[x+123,y+3]],'#70604c',1);
      if(next()>.65) {
        const pts=[[x+25,y+1],[x+49,y+43],[x+43,y+62],[x+82,y+88],[x+77,y+104]];
        line(c,pts,'#6e5945',5);line(c,pts,'#2b2420',3);
      }
      if(next()>.66) {
        rect(c,x+49,y+39,38,44,soot);
        for(let i=0;i<5;i++)rect(c,x+52,y+44+i*7,33,3,'#544737');
      }
    }
    for(let y=274;y<room.worldH;y+=628) {
      rect(c,0,y,room.worldW,58,soot);
      for(let x=0;x<room.worldW;x+=21) {
        rect(c,x,y+2,11,54,'#654638');rect(c,x,y+3,2,52,'#977451');
      }
      for(const yy of [y+8,y+42]) {
        rect(c,0,yy,room.worldW,6,'#a48f78');rect(c,0,yy,room.worldW,2,'#d7b086');
      }
    }
    roads(c,layout,[[soot,16],['#97734e',10],['#35291f',6],['#706153',0],['#665748',-9]],(l,r,id)=>{
      if(id==='cross'||id==='apron'||id==='runway') {
        for(let x=16;x<l-28;x+=54) {
          rect(c,x,-3,27,6,'#d6b582');rect(c,x+6,-2,7,5,'#c1a17b');
        }
      }
      for(let x=36;x<l-29;x+=52) {
        rect(c,x,4-r,2,2*r-8,'#3b3028');
        for(const y of [8-r,r-8]) {
          rect(c,x-12,y-2,24,4,'#a68766');
          paintLight(c,x-6,y-2,12,4,orange);
        }
      }
    });
    for(const [x,y,r] of [[820,747,101],[299,812,55],[1360,750,51],[1485,205,49]]) {
      c.save();c.translate(x,y);c.scale(1,.62);
      ellipse(c,0,0,r,r,'#665748',soot,7);
      ellipse(c,0,0,r-10,r-10,null,'#ba8142',4);
      for(let i=0;i<16;i++) {
        rect(c,-3,r*.75,6,r*.16,'#ebac54');
        c.rotate(tau/16);
      }
      for(let j=0;j<3;j++)line(c,[[-r*.37,r*.35-j*r*.26],[0,r*.1-j*r*.26],[r*.37,r*.35-j*r*.26]],'#c5aa74',6);
      c.restore();
    }
    for(let i=0;i<74;i++)glow(c,next()*room.worldW,next()*room.worldH,22+next()*101,'#1c130e86');
    flecks(c,room,25400,['#e2bf8d35','#25160776']);
  });
}
function marking(c,x,y,w,h,tint) {
  rect(c,x,y,w,h,soot);
  for(let i=0;i<w-13;i+=14)poly(c,[[x+i,y+h],[x+i+6,y],[x+i+13,y],[x+i+7,y+h]],tint);
}
function ribbon(c,x,y,w,h) {
  poly(c,[[x-w/2,y],[x+w/2,y],[x+w*.43,y+h],[x,y+h*.78],[x-w*.44,y+h]],rust,soot);
  rect(c,x-w*.31,y+4,3,h*.75,'#cd6138');
  rect(c,x+w*.17,y+2,3,h*.76,'#692d23');
  for(let i=0;i<2;i++)line(c,[[x-w*.25,y+12+i*9],[x,y+18+i*9],[x+w*.25,y+12+i*9]],gold,3);
}
function rivets(c,x,y,l,tint) {
  for(let i=5;i<l-4;i+=12) {
    rect(c,x+i,y,4,4,soot);rect(c,x+i,y,3,2,tint);
  }
}
function girder(c,x,y,h,w) {
  rect(c,x-w/2,y,w,h,soot);
  for(let i=y+2;i<y+h-22;i+=22) {
    for(const s of [-1,1])line(c,[[x-s*w*.37,i],[x+s*w*.37,i+20]],worn,3);
    rect(c,x-w/2,i,w,3,iron);
  }
  for(const s of [-1,1])rect(c,x+s*w*.41-2,y,4,h,'#7f785f');
}
function moored(c) {
  for(const s of [-1,1]) {
    const x=s*118;
    girder(c,x,-86,82,28);
    bevel(c,x-21,-94,42,18,4,iron,soot);
    line(c,[[x,-81],[s*77,-113],[s*62,-95],[x,-8]],soot,3);
    marking(c,x-19,-12,38,11,gold);
    paintLight(c,x-8,-95,16,5,orange);
  }
  bevel(c,-70,-114,144,61,13,iron,soot,4);
  bevel(c,-55,-76,110,27,8,'#3f3630',soot);
  for(let j=-4;j<=4;j++)paintLight(c,j*11-4,-67,7,8,gold);
  for(const s of [-1,1]) {
    poly(c,[[50,-123],[103,-124],[143,-122+s*68],[112,-122+s*68],[64,-121+s*39]],iron,soot,3);
    line(c,[[92,-122+s*43],[129,-123+s*45]],rust,11);
  }
  c.save();c.translate(-18,-128);
  const hull=fade(c,0,-65,0,130,'#ac9b77','#5d584c','#3a3933','#272521','#38362d');
  ellipse(c,0,0,134,59,hull,soot,4);
  c.save();c.clip();
  for(let i=-5;i<=5;i++) {
    const x=i*23;
    const seam=[[x*.74,-52],[x,-22],[x,25],[x*.74,52]];
    line(c,seam,soot,4);
    line(c,seam,'#957d54',1);
  }
  for(const y of [-39,-20,7,36]) {
    ellipse(c,0,0,138,Math.abs(y),null,'#29271f',2);
  }
  rect(c,56,-61,20,122,rust);rect(c,64,-61,4,122,'#d9b670');
  rect(c,-137,-10,276,12,'#201e1c');rivets(c,-129,-7,268,'#b9a582');
  for(let i=-5;i<=5;i++)paintLight(c,i*19,-26,9,4,gold);
  line(c,[[-91,-34],[-53,-49],[-3,-55],[39,-50]],'#b19f7c',3);
  c.restore();
  bevel(c,-20,-75,59,25,5,iron,soot);
  for(let i=-1;i<=1;i++)paintLight(c,3+i*11,-70,8,7,gold);
  rect(c,14,-93,4,19,soot);rect(c,11,-94,10,5,red);
  for(const u of [-92,-38,30]) {
    ellipse(c,u,42,23,11,iron,soot,3);
    paintLight(c,u-17,41,10,5,gold);
    rivets(c,u-3,40,22,worn);
  }
  c.restore();
  for(let x=-76;x<83;x+=12)rect(c,x,-42,5,31,'#282421');
  bevel(c,-96,-19,192,15,4,iron,soot);
  marking(c,-84,-16,168,9,gold);
}
function shed(c,w) {
  const r=w*.45;
  c.beginPath();c.ellipse(0,-63,r,85,0,Math.PI,tau);
  fill(c,fade(c,0,-142,0,87,'#a48d6e',iron,soot),soot,4);
  for(let j=0;j<5;j++)arc(c,0,-62,r-6-j*7,81-j*6,Math.PI,tau,'#2d2b24',3);
  rect(c,-r,-66,r*2,64,'#3d3b33');
  const g=r*.65;
  bevel(c,-g,-89,g*2,85,7,soot);
  for(let i=-6;i<=6;i++) {
    rect(c,i*g/7-g*.06,-83,g*.12,72,'#555040');
    rect(c,i*g/7-g*.06,-83,2,72,'#847558');
  }
  for(const y of [-69,-36]) {
    rect(c,-g,y,g*2,10,iron);rivets(c,-g,y+3,g*2,worn);
  }
  marking(c,-g,-16,g*2,11,gold);
  for(const s of [-1,1]) {
    const x=s*r*.82;
    girder(c,x,-94,94,17);
    ribbon(c,x,-79,21,59);
    paintLight(c,x-7,-91,14,7,orange);
  }
  for(let i=-3;i<=3;i++)paintLight(c,i*r*.14-5,-106,10,8,gold);
}
function dispatch(c,w,id) {
  const h=id==='control'?143:95;
  for(const s of [-1,1])girder(c,s*w*.25,-h, h,19);
  const width=w*.92;
  bevel(c,-width/2,-h,width,60,8,iron,soot,3);
  for(let j=-2;j<=2;j++) {
    const x=width*j*.17;
    rect(c,x-width*.073,8-h,width*.145,25,soot);
    rect(c,x-width*.058,11-h,width*.116,19,j%2?'#e49545':'#f9ca75');
    rect(c,x-width*.058,18-h,width*.116,3,soot);
  }
  bevel(c,-w/2,-h-9,w,12,4,worn,soot);
  rivets(c,-w/2,36-h,w,'#ceb673');
  marking(c,-w*.44,45-h,w*.88,11,gold);
  ribbon(c,0,48-h,25,h*.51);
  line(c,[[-15,-h],[4,-h-39],[16,-h]],soot,4);
  rect(c,0,-h-50,5,25,soot);paintLight(c,-3,-h-52,11,7,red);
  if(id==='radio') {
    for(let i=0;i<2;i++) {
      const x=-19+i*37;
      poly(c,[[x-9,-h-29],[x+6,-h-24],[x+6,-h-16],[x-11,-h-11]],worn,soot);
      ellipse(c,x-10,-h-20,6,9,soot,worn);
    }
  }
}
function train(c,w) {
  bevel(c,-w*.48,-62,w*.96,42,4,iron,soot,4);
  for(let i=-3;i<=3;i++) {
    const x=i*38;
    ellipse(c,x,-22,18,18,soot,worn);
    ellipse(c,x,-22,9,9,'#57473b',soot);
    ellipse(c,x,-22,4,4,rust,gold);
  }
  rect(c,-120,-30,244,6,worn);
  bevel(c,-w*.48,-94,w*.96,50,12,'#424236',soot,4);
  for(let x=-93;x<96;x+=23) {
    rect(c,x,-84,17,34,soot);
    for(let y=-82;y<-50;y+=6)rect(c,x+1,y,15,3,worn);
  }
  bevel(c,-w*.43,-121,85,58,6,iron,soot);
  for(let i=0;i<3;i++)paintLight(c,-w*.39+i*21,-110,16,20,gold);
  for(const x of [51,93]) {
    rect(c,x,-123,21,29,soot);rect(c,x+5,-121,5,25,iron);rect(c,x-3,-121,28,8,rust);
  }
  paintLight(c,w*.39,-76,15,15,gold);
  marking(c,-w*.46,-53,w*.92,9,gold);
}
function fieldSprite(c,b) {
  const {w,id}=b;
  if(id==='airship'){c.scale(1,.84);moored(c);}
  else if(id==='hangar'||id==='storage')shed(c,w);
  else if(['control','antenna','radio','beacon'].includes(id))dispatch(c,w,id);
  else if(id==='locomotive')train(c,w);
  else if(id==='pass') {
    for(const s of [-1,1]) {
      girder(c,s*52,-82,82,18);paintLight(c,s*52-8,-83,16,9,b.opened?mint:red);
    }
    if(!b.opened) {
      for(const y of [-62,-27])marking(c,-49,y,98,17,gold);
      ribbon(c,0,-64,27,60);
    }
  } else if(id==='tank'||id==='fuel') {
    const r=w*.42;
    basin(c,0,-17,r,15,82,fade(c,-r,0,r*2,0,soot,'#786849',iron,soot),worn,soot);
    for(const y of [-92,-71,-30]) {
      arc(c,0,y,r,12,0,Math.PI,soot,8);
      arc(c,0,y,r,12,0,Math.PI,'#a17c54',3);
    }
    ribbon(c,0,-84,29,54);
    ellipse(c,0,-101,10,4,iron,soot);
  } else {
    const n=Math.floor(w/31);
    for(let j=0;j<4;j++)for(let i=0;i<n-(j%2);i++) {
      const x=(i-(n-1-j%2)*.5)*w/n,y=-52+j*14;
      bevel(c,x-16,y,33,19,6,j%2?'#6c6348':'#827258',soot);
      rect(c,x-10,y+3,16,3,'#a28d67');rect(c,x+10,y+6,3,9,'#4e4934');
    }
    if(id==='platform') {
      girder(c,-96,-101,54,24);girder(c,96,-101,54,24);
      bevel(c,-126,-102,252,18,5,iron,soot);marking(c,-112,-98,224,10,gold);
      ribbon(c,0,-87,31,64);
    }
  }
}
function fieldAir(c,room,layout,time=0,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  frame(c,()=>{
    for(let i=0;i<164;i++) {
      const x=(i*149+t*46)%room.worldW,y=(i*523+11*Math.sin(t+i))%room.worldH;
      rect(c,x,y,i%3+1,2,i%8?'#231811a2':'#ffa043e3');
    }
    for(let i=0;i<13;i++) {
      const f=(t*.16+i*.077)%1;
      glow(c,1271+123*f,840-174*f,31+57*f,'#110e0c65');
    }
  });
}

// A cargo heliport in a polar night. Sole marks lead from the open quay
// behind the cargo stacks to the northern access. The service road to
// the right stays usable while the red-striped checkpoint is locked.
const navy='#1b2c47',frost='#c1e3ed',slate='#486784',snow='#eafaff';
function tracks(c,x,y,step) {
  const d=step%2?-1:1;
  for(let i=0;i<3;i++)rect(c,x-4+i*3,y+d*5,2,6,'#3552709e');
  rect(c,x+10,y+d*5,5,6,'#355270a9');
}
function polarFloor(c,room,layout) {
  const next=rand(398);
  frame(c,()=>{
    rect(c,0,-FOOT,room.worldW,room.worldH,slate);
    for(let j=0;j<18;j++)for(let i=0;i<22;i++) {
      const x=-40+i*147,y=-70+j*116;
      bevel(c,x,y,145,114,7,next()>.5?'#607799':'#5f7390',navy,1);
      rect(c,x+5,y+4,133,2,'#839ab2');
      for(const u of [x+6,x+133])for(const v of [y+8,y+96])rect(c,u,v,5,5,navy);
    }
    for(let j=0;j<192;j++) {
      let x=next()*room.worldW,y=next()*room.worldH;
      const w=next()*100+20;
      ellipse(c,x,y,w,w*.32,'#92aac8');
      ellipse(c,x+12,y-4,w,w*.26,'#a8c6df');
      for(let i=0;i<7;i++)rect(c,x-w+next()*w*2,y+next()*22-14,8+next()*w*.54,2,snow);
    }
    for(const [x,y,w,h] of [[6,4,1904,76],[1050,860,458,117],[1061,1140,1780,136],[2090,157,129,681]]) {
      rect(c,x,y,w,h,navy);
      for(let i=0;i<w*.37;i++) {
        const xx=x+next()*(w-38),yy=y+8+next()*(h-16);
        rect(c,xx,yy,next()*34,2,i%5?'#42648d':'#83a3b8');
      }
      for(const u of [y,y+h-10]) {
        rect(c,x,u,w,10,ink);rect(c,x,u,w,3,frost);
        for(let xx=x+22;xx<x+w-15;xx+=54)paintLight(c,xx,u+3,9,3,orange);
      }
    }
    roads(c,layout,[[navy,11],['#99afcf',6],[frost,0],['#a1b9d1',-6]],(l,r,id)=>{
      for(let x=28;x<l-25;x+=29) {
        if(id==='prints'||id==='seawall'||id==='stairs'||id==='service')tracks(c,x,0,Math.floor(x/29));
        if(id==='dock'||id==='apron') {
          rect(c,x-6,-3,19,4,'#586e81');rect(c,x-6,-4,19,3,'#fcedbb');
        }
        if(x%58===28) {
          for(const s of [-1,1]) {
            rect(c,x-7,s*(r-8),18,2,white);
            rect(c,x-7,s*(r-8)+2,6,2,'#65809a');
          }
        }
      }
    });
    c.save();c.translate(818,715);c.scale(1,.64);
    ellipse(c,0,0,184,184,navy,frost,6);
    ellipse(c,0,0,169,169,slate,'#354667',14);
    for(let i=0;i<12;i++){
      arc(c,0,0,135,135,.04,.48,snow,8);
      rect(c,-3,147,6,9,white);
      paintLight(c,-8,165,16,6,i%3?orange:red);
      c.rotate(tau/12);
    }
    for(const x of [-62,37])rect(c,x,-86,25,172,'#f8e6ab');
    rect(c,-42,-12,84,24,'#f8e6ab');
    c.restore();
    flecks(c,room,19200,['#33538040','#f3ffff8c']);
  });
}
function cap(c,x,y,w) {
  const next=rand(w*3);
  const pts=[[x,y+3]];
  for(let i=0;i<w;i+=8)pts.push([x+i,y-next()*5]);
  pts.push([x+w,y],[x+w-1,y+7],[x+2,y+8]);
  poly(c,pts,snow,navy,1);
  for(let i=7;i<w-9;i+=12) {
    const d=next()*11;
    poly(c,[[x+i-3,y+6],[x+i,y+9+d],[x+i+4,y+6]],frost);
  }
}
function bunker(c,w,id) {
  const h=id==='hangar'?162:105;
  bevel(c,-w*.49,-h,w*.98,h-6,9,slate,ink,4);
  bevel(c,-w*.44,8-h,w*.88,h-21,6,navy);
  const gap=w*.28;
  for(const s of [-1,1]) {
    const x=s*w*.42;
    bevel(c,x-w*.066,6-h,w*.132,h-11,4,'#7596ad',navy,3);
    rect(c,x-w*.031,14-h,w*.062,h-43,slate);
    paintLight(c,x-5,33-h,10,6,red);
    for(let i=0;i<4;i++)rect(c,x-7,-39+i*8,14,4,navy);
  }
  bevel(c,-gap,48-h,gap*2,h-56,6,'#3f5470');
  for(let y=53-h;y<-16;y+=9) {
    rect(c,-gap+5,y,gap*2-10,5,'#72899e');
    rect(c,-gap+5,y,gap*2-10,1,'#b3c1cd');
  }
  rect(c,-4,47-h,8,h-56,navy);
  marking(c,-gap,-17,gap*2,11,'#edd070');
  for(let i=-2;i<=2;i++) {
    const x=i*w*.12;
    paintLight(c,x-w*.04,18-h,w*.08,14,i?gold:frost);
    rect(c,x,19-h,2,15,navy);
  }
  cap(c,-w*.48,-h,w*.96);
  if(id==='hangar') {
    for(const s of [-1,1]) {
      const x=s*84;
      bevel(c,x-14,-186,28,21,5,slate);
      cap(c,x-12,-188,24);
      line(c,[[x,-176],[x,-140],[x*.69,-136]],ink,5);
      paintLight(c,x-8,-180,16,6,red);
      glow(c,x,-176,30,'#ff401e85');
    }
    for(let j=0;j<3;j++)line(c,[[-21,-71+j*14],[0,-82+j*14],[21,-71+j*14]],frost,4);
    cap(c,-60,-120,120);
    line(c,[[-30,-158],[-20,-204],[0,-158]],navy,4);
    rect(c,-22,-212,3,27,ink);paintLight(c,-24,-212,7,5,red);
  }
}
function radar(c) {
  for(const s of [-1,1]) {
    const x=68*s;
    line(c,[[x,-6],[s*28,-85],[s*5,-102]],ink,16);
    line(c,[[x,-6],[s*28,-85],[s*5,-102]],slate,8);
    bevel(c,x-22,-32,45,28,4,slate);
    cap(c,x-23,-38,46);
  }
  bevel(c,-46,-78,92,76,10,'#446688',ink,3);
  for(let i=0;i<6;i++)rect(c,-35,-16-i*7,70,4,navy);
  paintLight(c,-12,-64,24,7,red);
  c.save();c.translate(0,-118);c.rotate(-.43);
  ellipse(c,0,0,89,51,slate,navy,3);
  ellipse(c,0,-16,92,49,fade(c,0,-63,0,98,snow,'#89a5c1',slate),ink,4);
  ellipse(c,0,-16,78,40,null,navy,2);
  for(let i=0;i<16;i++) {
    const a=tau*i/16;
    line(c,[[0,-16],[Math.cos(a)*87,-16+Math.sin(a)*45]],'#587493',2);
  }
  ellipse(c,0,-16,28,15,slate,frost,2);
  line(c,[[-51,15],[0,-16],[57,-31],[-16,-72],[-51,15]],navy,4);
  line(c,[[0,-16],[-16,-72]],frost,5);
  ellipse(c,-16,-72,9,8,'#ca473c',ink,3);
  arc(c,0,-16,90,48,3.54,5.63,snow,7);
  c.restore();
}
function crate(c,x,y,w,h,tint) {
  bevel(c,x,y,w,h,4,tint,ink,2);
  rect(c,x+6,y+9,w-12,h-14,navy);
  for(let u=x+9;u<x+w-12;u+=10) {
    rect(c,u,y+9,7,h-14,tint);rect(c,u,y+9,2,h-14,'#e1eff680');
  }
  const band=w*.24;
  rect(c,x+8,y+14,band,13,frost);
  for(let i=1;i<band-2;i+=4)rect(c,x+9+i,y+15,2,11,slate);
  cap(c,x,y-5,w);
}
function lookout(c,w,id) {
  const h=id==='flood'?126:157;
  for(const s of [-1,1])girder(c,s*w*.25,-h, h,17);
  for(const s of [-1,1])line(c,[[-s*w*.25,-4],[s*w*.25,39-h]],slate,5);
  bevel(c,-w*.5,-h,w,46,5,slate);
  for(let j=-1;j<=1;j++) {
    const x=j*w*.29;
    paintLight(c,x-w*.11,9-h,w*.22,23,id==='flood'?white:gold);
    rect(c,x,10-h,3,22,navy);
    if(id==='flood')glow(c,x,23-h,40,'#d7f2ff95');
  }
  cap(c,-w*.49,-h-3,w*.98);
  rect(c,w*.27,-h-45,4,43,ink);paintLight(c,w*.27-2,-h-46,8,6,red);
}
function polarSprite(c,b) {
  const {w,id}=b;
  if(id==='hangar')c.scale(1,.84);
  if(id==='hangar'||id==='bay'||id==='shelter')bunker(c,w,id);
  else if(id==='tower'||id==='flood')lookout(c,w,id);
  else if(id==='radar'){c.scale(1,.94);radar(c);}
  else if(id==='pass') {
    for(const s of [-1,1]) {
      bevel(c,s*53-9,-82,18,80,4,slate);
      paintLight(c,s*53-6,-76,12,8,b.opened?mint:red);
      cap(c,s*53-10,-85,20);
    }
    if(!b.opened) {
      for(let i=-3;i<=3;i++)rect(c,i*14-3,-59,6,51,navy);
      marking(c,-48,-60,96,19,red);marking(c,-48,-24,96,15,red);
      cap(c,-49,-65,98);
    }
  } else if(id==='truck') {
    for(const x of [-29,29])bevel(c,x-10,-32,20,30,4,ink);
    crate(c,-39,-105,78,76,'#637670');
    bevel(c,-45,-75,90,61,6,'#546558');
    bevel(c,-34,-70,68,22,3,navy);
    rect(c,-2,-70,4,22,slate);
    for(const x of [-32,32])paintLight(c,x-7,-38,14,9,gold);
    for(let i=-2;i<=2;i++)rect(c,i*7,-41,4,16,ink);
    cap(c,-38,-78,76);
  } else {
    const n=Math.max(Math.floor(w/72),1);
    for(let j=0;j<n;j++) {
      const x=j*w/n-w*.5,width=w/n-2;
      if(j%2===0&&id!=='shore')crate(c,x,-97,width,49,'#556763');
      crate(c,x,-53,width,50,j%2?'#475d71':'#99584e');
    }
  }
}
function polarAir(c,room,layout,time=0,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  frame(c,()=>{
    for(const [x,y,s] of [[1493,481,-1],[1694,477,1]]) {
      const a=s*.4+Math.sin(t*.51+x)*.54;
      const y1=y-134;
      const beam=fade(c,x,y1,0,210,'#eafaff87','#c1efff19');
      poly(c,[[x-9,y1],[x+9,y1],[x+a*180+53,y1+209],[x+a*180-53,y1+209]],beam);
      ellipse(c,x+a*180,y1+209,53,16,'#e7f8ff65');
    }
    for(let i=0;i<545;i++) {
      const x=(i*451+t*24+8*Math.sin(t+i))%room.worldW;
      const y=(i*361+t*(32+i%6*13))%room.worldH;
      rect(c,x,y,2,i%4+1,i%3?'#e7f7ff8e':snow);
    }
  });
}

// Keep the illustrated layers on their drawing context. The gate has two
// independent tiles. A player passing behind a tall facade remains visible.
const tiles=new WeakMap();
function painter(draw) {
  return (ctx,room,b,time=0,{player,reducedMotion}={})=>{
    const foot=b.y+b.h/2,t=reducedMotion?0:time;
    ctx.save();ctx.translate(b.x,foot+FOOT);
    if(player && player.y<foot && player.y>foot-247 && Math.abs(player.x-b.x)<b.w/2+22)ctx.globalAlpha*=.35;
    if(!b.opened)ellipse(ctx,0,-12,b.w*.54,18,'#03061285');
    let cache=tiles.get(ctx);
    if(!cache||cache.draw!==draw) {
      cache={draw,images:new Map()};
      tiles.set(ctx,cache);
    }
    const key=b.opened?'open':b.id;
    const mid=Math.ceil(b.w/2)+65,base=282;
    let layer=cache.images.get(key);
    if(!layer&&ctx.canvas?.ownerDocument) {
      const tile=ctx.canvas.ownerDocument.createElement('canvas');
      tile.width=2*mid;tile.height=base+43;
      const brush=tile.getContext('2d');
      if(brush) {
        brush.translate(mid,base);draw(brush,b);layer=tile;
        cache.images.set(key,layer);
      }
    }
    if(layer)ctx.drawImage(layer,-mid,-base);
    else {ctx.save();draw(ctx,b);ctx.restore();}
    if(b.id==='accord') {
      const x=Math.cos(t)*61,y=(Math.sin(t)*61-125)*.86;
      glow(ctx,x,y,20,'#fbebffcc');ellipse(ctx,x,y,4,4,white);
    } else if(b.id==='screen') {
      rect(ctx,-98,(-139+(t*24)%76)*.87,166,2,'#d7ffff6c');
    } else if(b.id==='airship')glow(ctx,-3,-184,13+7*Math.cos(t*2),'#ff401ca8');
    else if(b.id==='radar')glow(ctx,0,-57,24+9*Math.sin(t*2),'#ff4328ac');
    ctx.restore();
  };
}

export default {
  'Ilyr Concordat':{
    plan:assembly,ground:orbitalFloor,air:orbitalAir,prop:painter(orbitalSprite),
    brief:'Faire converger les cinq délégations de l’Assemblée orbitale autour du verre violet. La coursive bleue rejoint les arbres de Nym à l’ouest. À l’est la route de la ruche redescend vers le résonateur, en retrait du sas. Un faisceau de nervures dorées encadre le quai sud. Séparer le ciel étoilé, les dalles en verre, les cercles du chœur et les paupières minérales.',
    sprites:{
      accord:'Tribune du chœur Nym. Deux bras sombres incrustés d’or entourent une rosace à cinq gemmes de couleurs distinctes. Suspendre un prisme mauve au-dessus du socle à gradins.',
      tide:'Colonie des marées. Cinq grands bulbes bleu lagon, translucides et nervurés, ouverts comme des cloches sur des racines ondulées attachées à une couronne de verre.',
      spore:'Jardin des spores. Cinq faîtes vert menthe en bouquets de feuilles serrées sur des tiges jumelles, silhouettes décroissantes au bord du bassin ovale.',
      grove:'Nœud des réponses. Petites frondaisons de Nym ponctuées d’éclats verts, racines repliées sur le bord luminescent d’une vasque indigo.',
      hive:'Ruche de la galerie. Cinq cônes de verre couleur miel disposés en éventail sur un double anneau bleu nuit. Marquer chaque pointe d’un filet doré.',
      chorus:'Résonateur oriental. Cinq cristaux verticaux de tailles dégressives ornés d’anneaux fins, facettes rose vif sur une monture indigo et reflets très blancs.',
      cradle:'Berceau de la cinquième voix. Rang de corolles magenta sur un faisceau de fibres souples. Souligner les noyaux blancs et les trois anneaux sous chaque fleur.',
      flame:'Éclat de la ruche. Prisme central couleur de braise entre deux pointes ambrées plus courtes, chacune ceinturée d’un anneau doré.',
      choir:'Chambre du diapason. Sept cônes de cristal champagne aux facettes presque noires, corolle de métal violet et diodes couleur ivoire sous la lèvre.',
      library:'Mémoire des traités. Long pupitre ovale de verre fumé. Aligner sept cristaux de lecture blanc doré en cuvette entre deux pointes hautes.',
      tone:'Ancre grave. Trois lames de verre cyan aux nervures blanches sur une courte vasque bleue, placées à la gauche du passage oriental.',
      echo:'Ancre aiguë. Cristal unique couleur améthyste à trois chevrons clairs, monture sombre étroite et fin liseré lilas à droite du sas.',
      bloom:'Polypes de la jetée. Cinq capsules azur resserrées, cœurs de lumière et triples anneaux turquoise au-dessus des filaments d’attache.',
      pass:'Sas de résonance. Fermé, orbites concentriques roses autour d’un cristal blanc entre deux prismes magenta. Ouvert, retirer le champ et le cristal central, passer les montants au cyan.'
    }
  },
  'Helios 56':{
    plan:expo,ground:expoFloor,air:expoAir,prop:painter(expoSprite),
    brief:'Éclairer les parterres de Tomorrowville comme une publicité de 1956. Depuis la rosace de la parade, cadrer la fusée à gauche du téléviseur et le restaurant étoilé à droite. Les rails du tram montent en créneaux derrière la façade. Rejoindre la terrasse en contournant le tourniquet par le jardin. Détacher gazon fleuri, bordures rouges, chromes piqués et lueur du tube cathodique.',
    sprites:{
      screen:'Téléviseur Terre-Lune. Grand boîtier rond en bakélite rouge et crème, image turquoise striée du nombre 56 et de la Lune, deux molettes et un atome posé entre les antennes.',
      rocket:'Fusée de démonstration. Ogive crème à pointe vermillon, hublot rond, trois tuyères et stabilisateurs en aile de flèche. Encadrer la rampe de deux étoiles rouges.',
      diner:'Restaurant de la parade. Auvent rouge en trois lames, cinq étoiles sur le toit, bande de vitrines turquoise et colonnes chromées sur une marche éclairée.',
      star:'Étoile du tram. Grande étoile à quatre pointes rouge bordée d’abricot, cabochon turquoise et hampe de métal poli sur un socle rayé.',
      atom:'Atome publicitaire. Trois ellipses couleur vanille portant des billes de laque écarlate autour d’un noyau brillant, haut mât de chrome.',
      lunar:'Palais de la Lune. Planète à anneau oblique au sommet d’un pavillon bleu canard à hautes baies vitrées et triple corniche de métal émaillé.',
      booth:'Guichet des vacances. Pavillon bas abricot sur pilotis chromés, grande sphère à anneau blanc et petits reflets diagonaux dans la façade bleue.',
      mint:'Fontaine menthe. Trois petites planètes vernies à anneaux blancs sur jets de métal, sphère centrale plus haute et rebord laqué rouge.',
      coral:'Fontaine corail. Orbe rouge en équilibre au-dessus d’une petite vasque turquoise avec deux satellites bleus sur des tiges plus courtes.',
      car:'Cabriolet de la parade. Carrosserie turquoise profilée, aileron arrière haut, toit vitré, roue à flanc blanc et filets de chrome sur toute la portière.',
      taxi:'Taxi du futur. Petite berline vermillon à pare-brise bleu en deux parties. Souligner les roues blanches, les phares ambrés et la longue aile arrière relevée.',
      pool:'Bassin des navettes. Coupe laquée cerclée de crème, deux sphères bleues basses autour d’une planète rouge, orbites blanches inclinées sur l’eau.',
      bowl:'Planétarium de poche. Vasque panoramique turquoise à rebord vermillon. Écarter les deux satellites du globe rouge pour dégager leurs fins supports chromés.',
      pass:'Tourniquet de l’exposition. Fermé, traverse rouge à bandes crème et étoile turquoise entre deux potelets de chrome. Ouvert, retirer la traverse et éclairer les globes en vert.'
    }
  },
  'Iron Tempest':{
    plan:zephyr,ground:airfieldFloor,air:fieldAir,prop:painter(fieldSprite),
    brief:'À l’aérodrome Zephyr, longer les deux bandes de roulage entre la voie du train blindé et les abris voûtés. Amarrer la coque de l’aérostat au centre et garder la tour vitrée dégagée à droite. Le détour occidental rejoint la piste sans franchir la barrière militaire. Peindre séparément la suie, les rails, le béton fissuré, les drapeaux et les silhouettes de métal riveté.',
    sprites:{
      hangar:'Grand abri à dirigeables. Toiture en demi-cylindre scandée par cinq nervures, portail de tôle coulissant entre deux bannières rouges et hublots dorés en bandeau.',
      airship:'Dirigeable à l’amarre. Cigare de tôle olive rivetée ceint d’une bande rouge, ailerons courts à droite. Suspendre une nacelle vitrée entre deux pylônes reliés à la coque par des câbles.',
      control:'Verrière des aiguilleurs. Large cabine haute à cinq baies orange, deux jambes de poutrelles croisées, fanion bordeaux et antenne à feu rouge.',
      storage:'Abri de ravitaillement. Voûte étroite en acier terni, vantaux à renforts horizontaux et chevrons de sécurité sous les deux enseignes rouges.',
      radio:'Radio de campagne. Cabine sur treillis, fenêtres jaune sale, deux haut-parleurs en cornet sur le toit et petite bannière suspendue au plancher.',
      antenna:'Guet du seuil. Tour basse à montants ajourés surmontée d’un poste vitré, antenne triangulée et un seul voyant rouge au-dessus du toit.',
      platform:'Plateforme de fret. Longue barricade de sacs de toile alternés sous un tablier porté par deux poutrelles. Marquer la rive de jaune et suspendre une bannière au milieu.',
      locomotive:'Locomotive blindée. Cabine à trois fenêtres sur la gauche, paire de cheminées à col rouge, grilles de moteur brunes et sept roues liées par une bielle.',
      sand:'Barrage extérieur. Quatre rangées de sacs de sable épais couleur terre, coutures sombres sur les côtés et toile jaunie par les projecteurs.',
      bags:'Barrage intérieur. Trois sacs par rang au plus, piles en quinconce à joints noirs et replis de toile brune devant le côté droit du contrôle.',
      tank:'Citerne du hangar. Réservoir large en tôle verte rivetée, trois cercles de maintien, bouchon en relief et fanion rouge à deux galons dorés.',
      fuel:'Réserve de carburant. Citerne étroite cerclée de bandes sombres, couvercle de métal jauni et bannière militaire écarlate sur la face éclairée.',
      beacon:'Balise de voie. Petit poste d’observation étroit sur deux jambes métalliques, cinq carreaux orangés et mât court à feu rouge.',
      pass:'Contrôle de la piste. Fermé, deux barres obliquement rayées de jaune et insigne rouge pendant au milieu. Ouvert, dégager la voie entre les treillis et allumer deux feux verts.'
    }
  },
  'Metal Gear':{
    plan:heliport,ground:polarFloor,air:polarAir,prop:painter(polarSprite),
    brief:'Sur le quai de fret, placer le cercle de l’héliport entre les deux routes de service. Les empreintes quittent le bord de l’eau à gauche et se perdent derrière les caisses au nord. Le radar à l’est domine le passage vers la tour. Doubler le contrôle par une allée à couvert. Séparer les congères, les plaques d’acier, la mer sombre, les cônes des projecteurs et la neige de travers.',
    sprites:{
      hangar:'Hangar de relève. Haute façade d’acier bleu, double rideau à trois chevrons, fenêtres orange et tourillons rouges émergeant de la neige au bord du toit.',
      mound:'Stock du passage haut. Deux caissons à rainures, gris vert sur rouge délavé. Déposer une couche de neige irrégulière sur les deux couvercles.',
      containers:'Fret du quai ouest. Aligner trois conteneurs rouge sombre et bleu ardoise, surélever les deux extrémités d’un caisson vert et laisser pendre des glaçons courts.',
      radar:'Station de veille. Grande parabole de métal givré basculée vers la gauche, rayons bleu acier jusqu’au collecteur central, trois jambes et voyant rouge sur la base.',
      tower:'Mirador extérieur. Poste vitré en surplomb sur une charpente étroite croisée, trois grandes baies ambrées et antenne rouge dépassant du toit enneigé.',
      bay:'Abri du quai. Petit hangar trapu en tôle bleu nuit, portes de garage striées jusque sous les cinq hublots, glace au-dessus des feux de position.',
      crates:'Caisses de la galerie. Deux coffres superposés à montants verticaux, étiquettes blanches rayées sur la gauche et neige tassée au bord des loquets.',
      truck:'Camion de liaison. Cabine kaki de face, vitrage bleu partagé en deux, deux phares jaunes, pneus noirs et caisse de fret enneigée en saillie derrière le toit.',
      shelter:'Loge de contrôle. Porte étroite surmontée d’une rangée de fenêtres jaune pâle entre deux renforts à diodes rouges, toiture prise dans la neige.',
      supply:'Matériel du quai. Paire de conteneurs métalliques, un second coffre vert sur la gauche. Marquer les rainures de reflets froids sous les corniches blanches.',
      intake:'Dépôt de l’ouest. Deux longs caissons juxtaposés, un troisième sur le premier. Bleu de Prusse, vert terne et rouge usé sous de courtes stalactites.',
      shore:'Bord du bassin. Cinq conteneurs bas côte à côte, tôle nervurée alternant brique et ardoise, couvercles blanchis et étiquettes claires tournées vers le pont.',
      flood:'Rampe de surveillance. Trois lampes blanches très lumineuses sous une petite casquette de neige, pieds en treillis ouverts et antenne à feu rouge.',
      pass:'Barrage du quai. Fermé, grille surmontée de glace, traverses noires et rouges entre deux bornes à feux rouges. Ouvert, ne conserver que les montants aux lampes vertes.'
    }
  }
};
