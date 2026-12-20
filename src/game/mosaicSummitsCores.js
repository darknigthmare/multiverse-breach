// Four independent routes. In plan space the actor centre is on the road.
// The painter moves ground and architecture down together to the feet.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

const andes='Tawantinsuyu: The Split Sun';
const realms='Nine Realms: Last Twilight';
function cliffRoad() {
  const high=[[180,245],[295,166],[585,166],[682,263],[838,263],[915,186],
    [1120,186],[1224,290],[1370,290],[1465,195],[1607,195],[1740,245]];
  return {
    landmarks:[
      block('peaks','plinth',950,52,1900,104),
      block('northwest','stacks',285,360,154,176),
      block('khipu','turbine',616,418,107,186),
      block('eclipse','stacks',901,438,340,143),
      block('northeast','stacks',1182,425,131,164),
      block('eaves','kiosk',1426,422,132,169),
      block('maize','planter',1680,444,208,135),
      block('ravine','plinth',1639,667,153,158),
      block('westwall','stacks',174,658,119,117),
      block('pass','gate',301,641,117,43),
      block('eastwall','stacks',406,658,80,117),
      block('southwest','stacks',289,911,234,119),
      block('loom','kiosk',629,925,190,92),
      block('basin','fountain',1207,927,196,105),
      block('southeast','stacks',1520,901,159,94),
      block('steps','planter',1770,906,150,95)
    ],
    paths:[
      path('ridge',63,...high),
      path('chasqui',71,[180,245],[123,302],[123,483],[205,565],[534,565],[670,618],[727,690],[820,760]),
      path('marsh',64,[180,245],[59,366],[59,966],[133,1040],[487,1040]),
      path('climb',56,[418,166],[418,287],[483,352],[483,565]),
      path('cut',59,[682,263],[706,287],[706,556]),
      path('seam',66,[534,565],[706,556],[1092,556],[1288,574],[1518,574],[1834,574]),
      path('seam-north',57,[1120,186],[1092,214],[1092,556]),
      path('field',63,[1370,290],[1305,355],[1305,574]),
      path('stores',55,[1607,195],[1538,264],[1538,574]),
      path('bring',73,[1740,245],[1870,375],[1870,538],[1834,574],[1790,618],[1790,762],[1740,812]),
      path('cord',56,[301,565],[301,783]),
      path('lower',62,[59,783],[301,783],[405,812],[526,812],[665,812],[820,760],[1046,812],[1740,812]),
      path('black-sun',73,[820,760],[934,760],[1035,659],[1092,556]),
      path('passage',62,[1518,574],[1518,693],[1399,812],[1340,871],[1340,1040]),
      path('relay',62,[1046,812],[1046,1040]),
      path('foothills',69,[405,812],[464,871],[464,958],[487,1040],[1046,1040],[1652,1040],[1652,861],[1701,812]),
      path('loom-walk',61,[820,760],[820,1040])
    ],
    flow:run(...STREET_ROUTES[andes].slice(3),high[1],high[3],high[5],high[8],high[10]),
    sites:[site('A',180,245,'Palier des chasquis','Chasqui landing'),site('B',1652,1040,'Relais des terrasses','Terrace relay')]
  };
}

function lastSpan() {
  const ice=[[180,245],[193,193],[291,132],[473,132],[642,301],[691,301],[870,122],[1021,122],[1162,263],[1424,263],[1588,99],[1696,99],[1740,143],[1740,245]];
  return {
    landmarks:[
      block('fjord','plinth',175,40,325,80),
      block('stones','stacks',331,318,140,175),
      block('oath','kiosk',570,439,147,150),
      block('tree','planter',877,434,342,153),
      block('rift','fountain',1220,424,121,178),
      block('span','stacks',1595,395,102,152),
      block('coals','turbine',1732,419,86,147),
      block('berg','plinth',274,668,201,125),
      block('floe','plinth',344,923,280,104),
      block('longhouse','stacks',621,933,200,92),
      block('archive','kiosk',1261,931,176,112),
      block('prow','stacks',1567,919,198,100),
      block('ward','stacks',1607,663,73,170),
      block('pass','gate',1700,663,100,44),
      block('seal','stacks',1790,663,66,170)
    ],
    paths:[
      path('frost',58,...ice),
      path('hoarfrost',61,[180,245],[84,341],[84,675],[221,812],[540,812],[688,737],[820,760]),
      path('fjord',61,[84,341],[84,943],[181,1040],[1740,1040],[1854,926],[1854,506],[1854,359],[1740,245]),
      path('nine',69,[180,245],[180,402],[325,547],[612,574],[738,546],[1046,546],[1397,592],[1455,534],[1700,534],[1854,506]),
      path('ash',55,[473,132],[455,150],[455,559]),
      path('crown',53,[691,301],[679,313],[679,559]),
      path('last',80,[1021,122],[1100,201],[1100,493],[1046,546],[992,600],[992,706],[938,760],[820,760]),
      path('twilight',61,[1424,263],[1378,309],[1378,589]),
      path('oath',56,[612,574],[708,670],[708,740]),
      path('seals',65,[1700,534],[1700,790],[1740,812],[1854,812]),
      path('brook',60,[455,559],[425,589],[425,812]),
      path('roots',68,[820,760],[820,916],[696,1040]),
      path('return',65,[820,760],[904,844],[1356,844],[1450,812],[1740,812]),
      path('keel',59,[1455,534],[1455,709],[1356,808],[1356,844]),
      path('down',55,[992,706],[1052,766],[1052,1040]),
      path('blue',56,[1397,592],[1478,673],[1478,812],[1412,878],[1412,1040])
    ],
    flow:run(...STREET_ROUTES[realms].slice(3),ice[2],ice[4],ice[7],ice[9],ice[11]),
    sites:[site('A',180,245,'Quai des revenants','Revenant quay'),site('B',1740,812,'Dernière travée','Last span')]
  };
}

function meadowRise() {
  const spring=[[180,245],[252,188],[403,188],[553,261],[675,261],[829,172],[960,212],[1062,212],[1198,133],[1391,133],[1554,245],[1740,245]];
  return {
    landmarks:[
      block('downs','plinth',794,53,1580,106),
      block('tulip','planter',162,411,86,114),
      block('pass','gate',271,397,106,49),
      block('gem','turbine',380,407,83,133),
      block('well','fountain',553,436,143,150),
      block('arches','stacks',848,439,328,143),
      block('mill','turbine',1174,418,189,172),
      block('tower','stacks',1434,378,124,193),
      block('topiary','planter',1702,405,174,108),
      block('lagoon','plinth',211,617,194,163),
      block('fountain','fountain',1646,654,226,174),
      block('gazebo','kiosk',268,932,166,123),
      block('hedge','planter',666,953,163,88),
      block('prism','turbine',1220,921,182,89),
      block('viaduct','stacks',1508,900,175,75),
      block('cypress','planter',1817,927,85,96)
    ],
    paths:[
      path('gems',72,...spring),
      path('fold',58,[180,245],[271,277],[271,488],[339,488],[371,565]),
      path('rise',70,[180,245],[62,363],[62,699],[174,811],[359,811],[513,966],[513,1040]),
      path('petals',62,[180,245],[403,245],[453,295],[453,483],[371,565]),
      path('valley',68,[371,565],[633,565],[681,613],[681,688],[752,760],[820,760],[895,710],[990,710],[1106,562],[1263,562],[1421,509],[1824,509]),
      path('play',70,[675,261],[655,281],[655,550],[721,570],[1010,570],[1062,518],[1062,212]),
      path('orchard',57,[1391,133],[1330,194],[1330,538]),
      path('terrace',61,[1554,245],[1587,278],[1587,509]),
      path('garden',76,[1740,245],[1862,367],[1862,748],[1740,812],[1489,812],[1304,795],[1076,821],[958,821],[820,760]),
      path('hills',62,[371,565],[386,666],[472,752],[563,834],[660,834],[752,760]),
      path('thicket',57,[513,1040],[820,1040],[840,881],[820,760]),
      path('pool',54,[1421,509],[1467,555],[1467,811]),
      path('keep',65,[1740,812],[1720,990],[1650,1040],[820,1040],[131,1040],[62,971],[62,699]),
      path('arbours',65,[958,821],[1049,912],[1049,1040]),
      path('fountain',56,[1304,795],[1360,851],[1360,1040]),
      path('reed',56,[359,811],[472,752])
    ],
    flow:run(...STREET_ROUTES.Spyro.slice(3),spring[1],spring[4],spring[6],spring[8],spring[10]),
    sites:[site('A',180,245,'Pré des gemmes','Gem meadow'),site('B',1740,812,'Terrasse des cascades','Waterfall terrace')]
  };
}

function quarryRun() {
  const track=[[180,245],[180,128],[450,128],[450,230],[662,230],[662,132],[1046,132],[1046,272],[1320,272],[1320,117],[1664,117],[1664,245],[1740,245]];
  return {
    landmarks:[
      block('ore','stacks',329,356,169,244),
      block('lift','turbine',567,412,128,196),
      block('mine','stacks',877,435,309,151),
      block('powder','kiosk',1190,435,158,153),
      block('farm','planter',1452,441,192,146),
      block('pond','plinth',1737,411,172,174),
      block('rail','stacks',176,649,103,158),
      block('pass','gate',293,649,112,54),
      block('station','stacks',400,665,91,115),
      block('house','stacks',234,922,209,111),
      block('field','planter',614,931,197,99),
      block('forge','kiosk',1200,916,207,96),
      block('lava','plinth',1574,909,249,88),
      block('tower','turbine',1820,921,91,108)
    ],
    paths:[
      path('powered',66,...track),
      path('quartz',68,[180,245],[180,532],[455,532],[455,568],[1046,568],[1046,600],[1320,600],[1320,562],[1740,562],[1740,812]),
      path('west',64,[180,245],[61,245],[61,1040],[1740,1040],[1740,812]),
      path('machine',61,[450,230],[450,532]),
      path('fence',55,[662,230],[662,568]),
      path('carts',58,[293,532],[293,812]),
      path('coal',62,[1061,272],[1061,600]),
      path('line',56,[1320,272],[1320,562]),
      path('crop',59,[1664,245],[1600,245],[1600,562]),
      path('down',60,[1740,245],[1880,245],[1880,812],[1740,812],[1040,812],[1040,760],[61,760]),
      path('supply',69,[61,812],[501,812],[501,846],[731,846],[731,760]),
      path('red',65,[731,568],[731,760],[820,760],[820,1040]),
      path('ore',66,[1046,600],[985,600],[985,760]),
      path('out',66,[1456,562],[1456,812],[1379,812],[1379,1040]),
      path('turn',61,[1040,812],[1040,1040]),
      path('village',60,[455,568],[488,568],[488,1040])
    ],
    flow:run(...STREET_ROUTES.Minecraft.slice(3),track[2],track[4],track[6],track[8],track[10]),
    sites:[site('A',180,245,'Trémie de départ','Upper hopper'),site('B',1740,1040,'Village de la carrière','Quarry village')]
  };
}

const TAU=Math.PI*2;
const ink='#1d1329', light='#fff1ab', gold='#ffc34e', moon='#8bf8ff';
const round=Math.round;
function noise(seed) {
  let n=seed;
  return ()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
}
function box(c,x,y,w,h,tint) {
  c.fillStyle=tint;
  c.fillRect(round(x),round(y),round(w),round(h));
}
function oval(c,x,y,w,h,color,edge,size=2) {
  c.beginPath();c.ellipse(x,y,w,h,0,0,TAU);
  if(color) { c.fillStyle=color;c.fill(); }
  if(edge) {c.strokeStyle=edge;c.lineWidth=size;c.stroke();}
}
function shape(c,points,color,weight=0) {
  c.beginPath();
  for(const [x,y] of points)c.lineTo(x,y);
  if(weight){ c.strokeStyle=color;c.lineWidth=weight;c.stroke(); }
  else {c.closePath();c.fillStyle=color;c.fill();}
}
function fade(c,x,y,r,tint) {
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,tint);g.addColorStop(1,tint.slice(0,7)+'00');
  box(c,x-r,y-r,2*r,2*r,g);
}
function vertical(c,y,h,top,bottom) {
  const g=c.createLinearGradient(0,y,0,y+h);
  g.addColorStop(0,top);g.addColorStop(1,bottom);return g;
}
function lozenge(c,x,y,r,color) {
  shape(c,[[x-r,y],[x,y-r*.6],[x+r,y],[x,y+r*.6]],color);
}
function sunburst(c,x,y,r,tint) {
  shape(c,[[x-r,y],[x-1,y-2],[x,y-r],[x+2,y-2],[x+r,y],[x+2,y+2],[x,y+r],[x-1,y+2]],tint);
}

// Bake high-detail architecture once per rendering surface. The two gate
// states have separate images. Transparent occlusion still tracks the walker.
function painter(draw,skip,animate) {
  const sheets=new WeakMap();
  return (c,room,b,time=0,{player,reducedMotion}={})=>{
    if(skip.includes(b.id))return;
    c.save();c.translate(b.x,b.y+FOOT+b.h/2);
    if(player&&player.y<b.y&&player.y>b.y-235&&Math.abs(player.x-b.x)<b.w/2+22)c.globalAlpha*=.35;
    const doc=c.canvas?.ownerDocument;
    if(doc?.createElement) {
      if(!sheets.has(c))sheets.set(c,new Map());
      const sheet=sheets.get(c),key=b.opened?'open':b.id;
      let tile=sheet.get(key);
      if(!tile) {
        tile=doc.createElement('canvas');
        tile.width=2*(Math.ceil(b.w/2)+65);tile.height=370;
        const g=tile.getContext('2d');
        g.translate(tile.width/2,338);draw(g,b);
        sheet.set(key,tile);
      }
      c.drawImage(tile,-tile.width/2,-338);
    } else draw(c,b);
    animate?.(c,b,reducedMotion?0:time);
    c.restore();
  };
}
function weather(draw) {
  return (c,room,layout,time=0,{reducedMotion}={})=>{
    c.save();c.translate(0,FOOT);draw(c,room,layout,reducedMotion?0:time);c.restore();
  };
}
function groundPlane(base) {
  return (c,d,l)=>{
    c.save();c.translate(0,FOOT);base(c,d.worldW,d.worldH,l);c.restore();
  };
}
function floor(c,w,h,top,bottom) {
  box(c,0,-FOOT,w,h,vertical(c,0,h,top,bottom));
}
function borders(c,paths,layers,corner='round') {
  c.save();c.lineJoin=corner;c.lineCap=corner==='round'?'round':'square';
  for(const [delta,tint] of layers)for(const p of paths)shape(c,p.points,tint,p.width+delta);
  c.restore();
}
// Align steps, cords and sleepers to actual walking segments. Only the
// interior of a span carries transverse decoration, leaving its forks clear.
function spans(c,paths,detail) {
  for(const p of paths) {
    for(let i=1;i<p.points.length;i++){
      const [x,y]=p.points[i-1],[u,v]=p.points[i],len=Math.hypot(u-x,v-y);
      c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));
      detail(c,p.id,len,p.width);c.restore();
    }
  }
}
function baseShadow(c,w) {
  for(const [f,y,tint] of [[.61,3,'#0c102342'],[.53,1,'#0b0c1e7a']])oval(c,0,y,w*f,Math.min(15,4+w*.05),tint);
}
function stair(c,x,y,size,color){
  const step=size/3;
  box(c,x-size,y-step,2*size,2*step,color);
  box(c,x-step,y-size,2*step,2*size,color);
  box(c,x-step*2,y-step*2,4*step,4*step,color);
}
function bands(c,x,y,w,stripes) {
  for(const [height,tint] of stripes){box(c,x,y,w,height,tint);y+=height;}
}

// Qhapaq Ñan — four signals on interlocking terraces.
const cordColors=['#ed7542','#61d9c8','#f4bd4a','#c575e6'];
function dryStone(c,x,y,w,h,unit,seed) {
  const rnd=noise(seed);
  box(c,x,y,w,h,'#332732');
  for(let row=0;row*unit<h;row++){
    const v=y+row*unit;
    let u=x;
    while(u<x+w-2){
      const size=round((.95+rnd()*1.7)*unit);
      const width=x+w-u-size<unit?x+w-u:size;
      const end=u+width-1,bottom=Math.min(v+unit,y+h)-1;
      const k=round(2+rnd()*3);
      shape(c,[[u+k,v],[end-2,v],[end,v+3],[end,bottom-3],[end-3,bottom],[u+2,bottom],[u,bottom-2],[u,v+4]],
        ['#895841','#8d6652','#926b56','#664547','#754f44'][Math.floor(rnd()*5)]);
      box(c,u+k,v,end-u-k-2,2,'#dfae778e');
      if(rnd()<.48)box(c,u+3,v+unit*.55,4+rnd()*5,2,'#180b284f');
      u+=width;
    }
  }
}
function quipu(c,x,y,w,h,seed) {
  const rnd=noise(seed);
  box(c,x,y-4,w,6,'#39202a');box(c,x,y-3,w,2,gold);
  for(let i=0;i<w-7;i+=8){
    const u=x+i+4,length=(.5+rnd()*.5)*h,color=cordColors[round(rnd()*3)];
    box(c,u,y,3,length,'#37212f');box(c,u,y,1,length,color);
    for(let j=7;j<length;j+=11)if(rnd()<.66){
      box(c,u-2,y+j,6,5,'#2d1731');box(c,u-2,y+j,5,3,color);
    }
    box(c,u-1,y+length,4,4,color);
  }
}
function lintel(c,x,y,w) {
  bands(c,x-4,y,w+8,[[3,'#ffe080'],[3,'#b9743e'],[13,'#6f3026'],[3,'#f9b250'],[3,'#372438']]);
  for(let i=x+7;i<=x+w-5;i+=16){
    stair(c,i,y+12,6,i%3?gold:'#ee8753');
    box(c,i-2,y+10,4,4,'#592732');
  }
}
function cliffPylon(c,x,w,h) {
  c.save();c.translate(x,0);
  dryStone(c,-w/2,-h,w,h,12,w);
  lintel(c,-w/2,-h-9,w);
  box(c,-w/2+4,-h+16,4,h-21,'#ffd16471');
  box(c,w/2-9,-h+16,9,h-16,'#3a1c3977');
  shape(c,[[-11,-14],[-7,-h+27],[7,-h+27],[11,-14]],'#331e2c');
  stair(c,0,-h*.5,8,gold);stair(c,0,-h*.5,3,'#9b4533');
  c.restore();
}
function splitSun(c) {
  dryStone(c,-166,-47,332,47,15,7);
  for(let i=0;i<4;i++) {
    const w=148-i*24;
    dryStone(c,-w,-66-i*16,2*w,23,11,91+i);
    box(c,-w-1,-66-i*16,2*w+2,3,'#ffb955');
  }
  for(const x of [-136,136]){
    cliffPylon(c,x,48,109);
    quipu(c,x-17,-89,34,60,x);
  }
  c.save();c.translate(0,-120);
  fade(c,0,0,117,'#f17e379e');
  for(let i=0;i<28;i++){
    const h=i%2?70:82;
    shape(c,[[-6,-52],[0,-h],[6,-52]],i%2?'#e98b32':'#fff17f');
    c.rotate(TAU/28);
  }
  oval(c,0,0,57,57,'#cb6f2d',light,4);
  oval(c,0,0,51,51,'#0f1024',gold,2);
  fade(c,0,4,44,'#4e1f87b3');
  const crack=[[-6,-52],[1,-28],[-6,-15],[3,2],[-2,18],[6,33],[5,51]];
  shape(c,crack,'#591e81',12);shape(c,crack,'#e283ff',4);shape(c,crack,'#fff6ff',1);
  c.restore();
  lintel(c,-101,-66,202);quipu(c,-84,-38,168,28,47);
}
function shelter(c,w,h,idx) {
  dryStone(c,-w/2,-h,w,h,13,w*idx);
  shape(c,[[-19,0],[-13,-58],[13,-58],[19,0]],'#271923');
  shape(c,[[-20,-1],[-14,-59],[14,-59],[20,-1]],'#e89951',4);
  for(const s of [-1,1]){
    const x=s*w*.33;
    box(c,x-10,-54,20,34,'#322134');box(c,x-8,-51,16,23,cordColors[idx]);
    stair(c,x,-39,6,light);stair(c,x,-39,3,ink);
  }
  lintel(c,-w/2,-h-4,w);
  const slope=w/2+9;
  for(let j=0;j<14;j++){
    const a=20+(slope-20)*j/13;
    box(c,-a,-h-50+j*3,2*a,6,j%2?'#845032':'#905326');
    for(let i=-a;i<a-3;i+=5)box(c,i,-h-50+j*3,2,7,(i+j)%3?'#d99245':'#b97635');
  }
  box(c,-24,-h-53,48,5,'#f5bb60');
  box(c,0,-h-106,4,54,'#582826');
  shape(c,[[4,-h-105],[38,-h-98],[38,-h-80],[4,-h-85]],cordColors[idx]);
  stair(c,18,-h-93,7,light);
}
function cliffPiece(c,b) {
  const {w,id}=b;
  if(id==='pass'){
    for(const x of [-50,50]){
      cliffPylon(c,x,17,60);stair(c,x,-35,7,b.opened?moon:gold);
    }
    if(!b.opened){
      box(c,-44,-51,88,45,'#552337');
      quipu(c,-45,-48,90,44,931);
      stair(c,0,-31,17,'#641e3c');stair(c,0,-31,12,gold);stair(c,0,-31,6,'#631866');
    }
    return;
  }
  baseShadow(c,w);
  const index=['northwest','northeast','southwest','southeast'].indexOf(id);
  if(index>=0)return shelter(c,w,84,index);
  if(id==='eclipse')return splitSun(c);
  if(id==='khipu'||id==='loom'){
    const h=id==='khipu'?167:117;
    dryStone(c,-w/2,-33,w,33,11,w);
    for(const s of [-1,1]){
      const x=s*(w/2-12);
      box(c,x-7,-h,14,h-27,'#39222c');box(c,x-5,-h,6,h-27,'#d49156');
      stair(c,x,-h-9,11,gold);
    }
    lintel(c,-w/2,-h,w);
    if(id==='loom'){
      for(let j=0;j<8;j++){
        const color=cordColors[j%4];
        box(c,-64,-h+21+8*j,128,8,color);
        for(let i=-55;i<62;i+=19)lozenge(c,i,-h+25+j*8,6,j%2?ink:light);
      }
    } else quipu(c,-w/2+14,-h+25,w-28,h-65,377);
  } else if(id==='basin'){
    for(let j=0;j<4;j++)oval(c,0,-8*j-14,w/2,24,'#8e6253','#4f3733',3);
    oval(c,0,-39,w*.45,21,'#156672','#f6ad4f',4);
    oval(c,0,-38,w*.34,14,'#41bab2','#9bf5d7',2);
    cliffPylon(c,0,36,113);
  } else if(id==='westwall'||id==='eastwall'){
    for(let i=0;i<3;i++){
      dryStone(c,-w/2,-33*i-33,w,34,11,i+w);
      box(c,-w*.5,-33*i-33,w,6,'#c79765');
    }
    cliffPylon(c,0,43,141);
  } else if(id==='eaves'){
    dryStone(c,-w/2,-108,w,108,12,127);
    for(let i=0;i<3;i++){
      const u=-36+i*36;
      shape(c,[[u-11,-17],[u-7,-79],[u+7,-79],[u+11,-17]],'#261c2b');
      stair(c,u,-47,7,i%2?moon:gold);
    }
    lintel(c,-w/2,-123,w);
  } else {
    const rnd=noise(w);
    for(let j=0;j<3;j++){
      const x=10*j-w/2,width=w-20*j,y=-33-40*j;
      dryStone(c,x,y,width,35,11,w*j);box(c,x,y-8,width,10,'#7d852a');
      for(let i=5;i<width-4;i+=7){
        const h=7+rnd()*16;
        box(c,x+i,y-6-h,2,h,'#9db83f');box(c,x+i-2,y-6-h,5,7,id==='maize'?gold:'#cb764a');
      }
    }
  }
}
function cliffFloor(c,w,h,layout) {
  floor(c,w,h,'#48333c','#8b5e3c');
  const rnd=noise(928);
  for(let j=0;j<76;j++){
    const x=w*rnd(),y=h*rnd();
    fade(c,x,y,120+j%5*46,j%2?'#c7933e6e':'#27153273');
    for(let i=0;i<4;i++)box(c,x+i*11,y-15*i,82,3,'#f8cb7a28');
  }
  for(let j=0;j<5200;j++){
    const x=w*rnd(),y=h*rnd();
    box(c,x,y,6+rnd()*17,3,j%3?'#150d221c':'#ffc78033');
    if(j%17===0)for(let i=-3;i<=3;i++)shape(c,[[x,y],[x+i*3,y-14+Math.abs(i)*2]],i%2?'#9b943c':'#d99b42',3);
  }
  box(c,0,-FOOT,1900,128,vertical(c,0,89,'#292442','#bc805b'));
  for(let j=0;j<38;j++){
    const x=1850*rnd(),y=82*rnd()-10;
    shape(c,[[x-80,101],[x,y],[x+99,101]],'#34253d');
    shape(c,[[x-80,101],[x,y],[x-11,49+y*.5]],'#634453');
  }
  dryStone(c,0,85,1900,28,14,72);
  for(const b of layout.landmarks){
    if(b.id==='peaks'||b.id==='pass')continue;
    const left=b.x-b.w*.5,top=b.y-b.h*.5;
    dryStone(c,left,top,b.w,b.h,16,b.x);
    if(b.id==='ravine'){
      box(c,left+9,top+7,b.w-18,b.h-14,'#1d122d');
      fade(c,b.x,b.y,70,'#7b2cbfe8');
      for(let i=0;i<19;i++)box(c,b.x-6+rnd()*12,top+9+7*i,4,9,'#e37eff');
    }
  }
  borders(c,layout.paths,[[15,'#2b1d30'],[10,'#d59043'],[2,'#684135'],[-4,'#b37e4b']]);
  spans(c,layout.paths,(g,id,len,width)=>{
    const ropes=['cord','black-sun','relay','bring'].includes(id);
    const margin=ropes?6:23;
    for(let i=margin;i<len-margin;i+=13){
      if(ropes){
        box(g,i,4-width/2,12,width-8,i%2?'#4d3025':'#88502e');
        box(g,i,5-width/2,3,width-10,'#f4af5f');
      }else{
        box(g,i,5-width/2,2,width-10,'#704233a0');
        box(g,i,6-rnd()*14,12,2,'#77402a90');
        box(g,i+2,5-width/2,2,width-10,'#e1ac685c');
      }
      if(ropes||i>39&&i<len-39)for(const s of [-1,1])box(g,i,(width/2-8)*s-2,13,4,ropes?gold:'#622c2f');
    }
  });
  for(const [x,y,r] of [[820,760,68],[706,556,33],[1518,574,42],[1046,812,41]]){
    c.save();c.translate(x,y);c.scale(1,.74);
    for(const [f,tint] of [[1,'#331e29'],[.9,gold],[.8,'#723331'],[.59,'#452139'],[.42,gold],[.28,'#69255c']])stair(c,0,0,r*f,tint);
    for(let j=0;j<4;j++){lozenge(c,0,-.7*r,r*.18,cordColors[j]);c.rotate(TAU/4);}
    c.restore();
  }
}
function cliffAir(c,d,l,t) {
  for(let i=0;i<72;i++){
    const x=(i*713+t*21)%d.worldW,y=(i*179+t*9)%d.worldH;
    box(c,x,y,4+Math.sin(i+t)*3,2,'#ffeaa397');
  }
  const b=l.landmarks.find(mark=>mark.id==='ravine');
  if(b)for(let j=0;j<13;j++)lozenge(c,b.x+Math.sin(t+j*7)*16,b.y+59-(j*21+t*17)%118,4,'#d471fc');
}
function cliffMotion(c,b,t) {
  if(b.id==='eclipse'){
    const a=t*.46;
    sunburst(c,56*Math.cos(a),-120+56*Math.sin(a),11,light);
    fade(c,0,-120,27,'#fac7ff64');
  }
}

// A shattered spectrum over glacial water. Concentric marks carry nine
// stones. The same nine lights return to the branches after every cycle.
const frost='#5c9cc5',glaze='#bef7ff',night='#08122b',lilac='#d690f4';
function sigil(c,x,y,r,tint) {
  shape(c,[[x,y-r],[x-r*.63,y],[x,y+r],[x+r*.63,y],[x,y-r]],tint,2);
  box(c,x-1,y-r-3,2,2*r+6,tint);
}
function rune(c,x,y,r) {
  c.save();c.translate(x,y);c.scale(1,.74);
  const spectrum=[moon,glaze,lilac];
  oval(c,0,0,r,r,night,frost,3);
  oval(c,0,0,r-7,r-7,'#24224b','#877ccb',2);
  for(let i=0;i<9;i++){
    shape(c,[[0,-r+6],[9,-7],[-9,-7]],'#30497d');
    lozenge(c,0,-r*.74,r*.1,spectrum[i%3]);c.rotate(TAU/9);
  }
  oval(c,0,0,r*.35,r*.35,night,'#837ce0',3);
  sigil(c,0,0,r*.23,moon);
  c.restore();
}
function berg(c,w,h,seed) {
  const rand=noise(seed);
  for(let i=-3;i<4;i++){
    const x=i*w*.125,y=-(h*(.73+rand()*.27)-Math.abs(i)*h*.14);
    const stop=x+i*w*.046;
    shape(c,[[x-w*.135,0],[x-w*.119,y*.76],[stop,y],[x+w*.098,y*.68],[x+w*.139,0]],'#101d45');
    shape(c,[[x-w*.12,-3],[x-w*.096,y*.69],[stop,y+7],[x+w*.082,y*.65],[x+w*.12,-4]],vertical(c,y,-y,'#55ccf6','#1b315b'));
    shape(c,[[x,-10],[stop,y+6],[x+w*.082,y*.65],[x+w*.115,-5]],'#333467');
    shape(c,[[x-w*.096,y*.69],[stop,y+8],[x-w*.038,y*.62],[x-w*.068,y*.42]],glaze);
  }
}
function needle(c,x,h,r,tint) {
  c.save();c.translate(x,0);
  shape(c,[[-r,0],[-r,-h+23],[-r*.29,-h],[r*.67,-h+7],[r,-h+21],[r,0]],night);
  shape(c,[[-r+4,-5],[-r+4,-h+26],[-r*.25,-h+5],[r*.57,-h+13],[r*.41,-5]],'#2a4268');
  shape(c,[[-r,-h+25],[-r*.29,-h],[r*.67,-h+7],[r,-h+21],[r*.39,-h+14],[0,-h+19],[-r*.57,-h+16]],'#97dff8');
  for(let i=0;i<3;i++) {
    const y=-h+35+i*25;
    if(y<-20)sigil(c,0,y,8,tint);
  }
  box(c,-r+3,-h+25,3,h-28,'#718fba');
  bands(c,-r-4,-23,2*r+8,[[4,frost],[5,'#13224f'],[3,'#9b69bf'],[12,night]]);
  c.restore();
}
function arc(c,x,y,w,h,tint) {
  c.save();c.translate(x,y);
  fade(c,0,0,h*1.38,tint+'73');
  oval(c,0,0,w,h,night,'#283461',16);
  oval(c,0,0,w,h,'#10143d',tint,5);
  for(let i=1;i<5;i++)oval(c,0,i*3,w-i*5,h-i*8,null,i%2?'#955fe591':'#8de6ed88',2);
  for(let i=0;i<12;i++){
    const a=TAU*i/12;
    lozenge(c,(w+8)*Math.cos(a),(h+7)*Math.sin(a),6,i%2?tint:glaze);
  }
  c.restore();
}
function ashTree(c) {
  const rnd=noise(345);
  // Successive forks grow outwards from a winding stem, each holding
  // a separate glint in the crown. The low roots touch both banks.
  const crown=[[-151,-143],[-122,-189],[-76,-163],[-50,-215],[-9,-190],[42,-217],[78,-164],[116,-190],[153,-141]];
  for(const [x,y] of crown) {
    fade(c,x,y,69,'#3b6fe18b');
    for(let i=0;i<22;i++){
      const u=x+(rnd()-.5)*68,v=y+(rnd()-.5)*31;
      oval(c,u,v,13+rnd()*16,7+rnd()*7,['#12345f','#1c2952','#2e437c','#23448a'][i%4]);
      for(let k=0;k<6;k++)box(c,u-18+37*rnd(),v-10+9*rnd(),4+rnd()*8,3,i%2?'#428ac8':'#7a79d4');
    }
    for(let k=0;k<6;k++) {
      const px=x-26+52*rnd();
      box(c,px,y,1,29+63*rnd(),'#8b80eb99');
    }
  }
  for(const s of [-1,1]) {
    const points=[[s*9,-1],[s*22,-46],[s*6,-94],[s*31,-129]];
    shape(c,points,'#131331',49);
    shape(c,points,'#493864',33);
    shape(c,points,'#284179',23);
    shape(c,points,frost,5);
    for(let i=0;i<7;i++){
      const root=[[s*8,-80],[s*(32+i*4),-27-i*4],[s*(34+i*13),-22-i%3*8],[s*(49+i*17),-4+i%2*4]];
      shape(c,root,'#0c1330',19);shape(c,root,'#453a66',14);
      shape(c,root,i%2?'#8474ac':'#766598',5);
    }
  }
  for(const [i,[x,y]] of crown.entries()){
    const points=[[0,-73],[x*.21,-118],[x*.67,y+33],[x,y]];
    shape(c,points,night,14);shape(c,points,'#425887',9);
    shape(c,points,i%2?lilac:frost,3);
    const tint=i%2?lilac:moon;
    fade(c,x,y,24,tint+'d8');sigil(c,x,y,9,glaze);
  }
  fade(c,0,-85,63,'#57e5ffa5');
  for(let i=0;i<4;i++){
    oval(c,0,-84,36-i*7,48-i*9,i?'#244aa3':'#101633',i%2?moon:'#ac82fd',2);
  }
  sigil(c,0,-84,16,glaze);
}
function prow(c,w) {
  const r=w*.5;
  shape(c,[[-r,-83],[-r+31,-43],[r-31,-43],[r,-83],[r-14,-36],[r-49,-4],[-r+49,-4],[-r+14,-36]],'#211733');
  for(let j=0;j<4;j++) {
    const n=r-j*4;
    shape(c,[[-n+8,-63+j*8],[-n+29,-37+j*8],[n-29,-37+j*8],[n-8,-63+j*8]],'#916478',5);
  }
  box(c,-3,-149,6,109,'#ac89a4');
  box(c,-46,-140,92,6,'#855c67');
  for(let i=-4;i<=4;i++)box(c,i*9-4,-134,9,74+8*Math.cos(i),i%2?'#713666':'#afbfe2');
  sigil(c,0,-94,20,glaze);
  for(let j=-3;j<=3;j++)oval(c,j*21,-38,11,11,j%2?'#274782':'#633774',frost,2);
}
function nordicHall(c,w) {
  const r=w/2;
  for(let j=0;j<9;j++)box(c,-r,-j*8-8,w,8,j%2?'#543856':'#75506c');
  for(let x=-r+7;x<r;x+=24)box(c,x,-72,5,72,'#241736');
  box(c,-15,-54,30,54,night);
  for(const s of [-1,1]) {
    box(c,r*.6*s-8,-46,16,26,'#e88d53');box(c,r*.6*s-5,-43,7,18,gold);
  }
  shape(c,[[-r-8,-61],[-r+21,-130],[r-21,-130],[r+8,-61]],night);
  for(let i=0;i<10;i++){
    const half=r-23+i*3;
    box(c,-half,-128+i*6,2*half,5,'#35537c');
    for(let x=-half+1;x<half-2;x+=9)box(c,x,-128+i*6,4,5,'#58729b');
  }
  for(const s of [-1,1])shape(c,[[s*6,-128],[s*(r-20),-128],[s*(r-9),-152]],glaze,5);
  shape(c,[[-43,-58],[0,-114],[43,-58]],'#311d41');
  shape(c,[[-43,-58],[0,-114],[43,-58]],glaze,5);
  sigil(c,0,-80,12,lilac);
}
function twilightPiece(c,b) {
  const {w,id}=b;
  if(id==='pass'){
    for(const s of [-1,1])needle(c,s*(w/2-7),72,10,b.opened?moon:lilac);
    if(!b.opened){
      berg(c,w*.74,69,67);
      sigil(c,0,-32,19,glaze);
    }
    return;
  }
  baseShadow(c,w);
  if(id==='tree'){
    c.save();c.scale(1,.82);c.lineJoin='round';ashTree(c);c.restore();
  } else if(id==='longhouse')nordicHall(c,w);
  else if(id==='prow')prow(c,w);
  else if(id==='stones'||id==='archive'){
    for(let j=-1;j<2;j++)needle(c,j*w*.31,(j?99:159)+(id==='archive'?16:0),w*.119,j?moon:lilac);
    berg(c,w*.53,36,29);
  } else if(id==='rift'||id==='oath'){
    for(const s of [-1,1])needle(c,s*w*.37,id==='oath'?166:114,16,lilac);
    arc(c,0,-73,39,62,id==='oath'?moon:lilac);
    bands(c,-w*.5,-25,w,[[4,glaze],[5,'#494788'],[3,lilac],[14,night]]);
  } else if(id==='coals'){
    berg(c,w,56,95);
    bands(c,-27,-81,54,[[6,glaze],[12,'#423665'],[24,night]]);
    for(let i=0;i<3;i++)shape(c,[[-19,-81],[i*13-13,-136+21*(i%2)],[19,-81]],i%2?'#fff5b4':'#fc7550');
  } else {
    needle(c,0,id==='span'?197:135,w*.28,moon);
    for(const s of [-1,1])needle(c,s*w*.38,87,w*.1,lilac);
    berg(c,w*.94,58,50+w);
  }
}
function twilightFloor(c,w,h,layout) {
  floor(c,w,h,'#081530','#222444');
  const rnd=noise(1499);
  for(let i=0;i<154;i++) {
    const x=rnd()*w,y=rnd()*h;
    fade(c,x,y,80+rnd()*163,i%2?'#4e7fea49':'#85209952');
    if(i%3===0)oval(c,x,y,63,18,null,'#83cfff3d',2);
  }
  for(let i=0;i<3750;i++){
    const x=rnd()*w,y=rnd()*h;
    box(c,x,y,2+rnd()*18,2,i%4?'#5ea1fc59':'#88d9fa86');
    if(i%28===0)sunburst(c,x,y,6,'#81f1ff');
  }
  for(const b of layout.landmarks){
    if(b.id==='pass')continue;
    const x=b.x-b.w*.5,top=b.y-b.h*.5;
    c.save();c.translate(x,top);
    const shore=[[0,21],[14,0],[b.w-21,0],[b.w,19],[b.w,b.h-19],[b.w-18,b.h],[12,b.h],[0,b.h-12]];
    shape(c,shore,'#244a74');shape(c,[...shore,shore[0]],frost,4);
    for(let j=0;j<b.w/8;j++)box(c,7+8*j,b.h-5,4,6+rnd()*19,'#729edd90');
    c.restore();
    if(['fjord','floe','berg'].includes(b.id)) {
      c.save();c.translate(b.x,b.y+b.h*.4);berg(c,b.w*.85,b.h*.76,b.w);c.restore();
    }
  }
  borders(c,layout.paths,[[18,night],[12,'#407295'],[7,'#1b2b4c'],[1,'#706098'],[-5,'#3b4c76']]);
  spans(c,layout.paths,(g,id,len,width)=>{
    for(let i=8;i<len-14;i+=16){
      box(g,i,4-width/2,13,width-8,i%2?'#394676':'#506890');
      box(g,i,5-width/2,2,width-10,'#7fb0df');
      for(const s of [-1,1]) {
        const y=(width/2-7)*s;
        box(g,i,y-2,16,4,i%48===8?moon:'#3884a8');
        if(i%64===8)lozenge(g,i+4,y,6,lilac);
      }
    }
  });
  const broken=layout.paths.filter(p=>['last','nine','seals'].includes(p.id));
  for(const p of broken){
    shape(c,p.points,'#1d1036',44);
    const gradient=c.createLinearGradient(0,0,215,735);
    ['#9440cd','#5b59cb','#2785da','#62bace','#2e827b','#b78e4e','#843676','#553aad','#3291cf'].forEach((col,i)=>gradient.addColorStop(i/8,col));
    shape(c,p.points,gradient,39);
    shape(c,p.points,'#ffffff3c',22);
  }
  spans(c,broken,(g,id,len)=>{
    for(let i=16;i<len-16;i+=24){
      box(g,i,-20,3,40,'#1413399a');
      box(g,i+3,-20,2,40,'#a9fdffc4');
    }
  });
  for(const [x,y,r] of [[820,760,85],[1046,546,49],[180,245,49],[1455,534,51],[425,812,48]])rune(c,x,y,r);
}
function twilightAir(c,d,l,t) {
  for(let i=0;i<154;i++){
    const x=(i*717+t*12)%d.worldW,y=(i*87+t*28)%d.worldH;
    box(c,x+Math.sin(i+t*2)*4,y,2+i%3,3,'#e7fbffb3');
  }
  for(const b of l.landmarks)if(['floe','berg','fjord'].includes(b.id))fade(c,b.x,b.y,112+8*Math.cos(t),'#80bef536');
}
function twilightMotion(c,b,t) {
  if(b.id==='tree'){
    for(let i=0;i<24;i++) {
      const a=i*6.79+t*.42;
      const x=Math.sin(a)*(55+i*5),y=-76-Math.abs(Math.cos(a))*(51+i*1.7);
      sunburst(c,x,y,4+Math.sin(i+t)*3,i%2?moon:lilac);
    }
    fade(c,0,-69,50+15*Math.cos(t*2),'#7cd6fb6c');
  } else if(b.id==='oath'||b.id==='rift') {
    for(let i=0;i<3;i++){
      const a=t*.98+i*TAU/3;
      sunburst(c,33*Math.cos(a),-73+54*Math.sin(a),7,glaze);
    }
  } else if(b.id==='coals')fade(c,0,-99,35+5*Math.sin(t*7),'#ffbd718e');
}

// Artisans — rounded masonry, tapering slate roofs and cut-glass waypoints.
const grass='#50b749',rose='#ff6c91',sky='#81edff',lapis='#41458f',grape='#523869',cream='#fff0c1';
function cutGem(c,x,y,r,color) {
  const edge=[[x-r,y-r*.2],[x-r*.45,y-r*.72],[x+r*.48,y-r*.72],[x+r,y-r*.2],[x,y+r*.88]];
  shape(c,edge,color);shape(c,[...edge,edge[0]],grape,2);
  shape(c,[edge[0],edge[1],edge[2],[x+r*.39,y-r*.27]],'#ffffff88');
  shape(c,[edge[4],edge[0],[x-.4*r,y-.25*r]],'#26226961');
  shape(c,[edge[4],edge[3],[x+.42*r,y-.25*r]],'#46106386');
  shape(c,[edge[1],[x-r*.4,y-r*.25],edge[4],[x+r*.42,y-r*.25],edge[2]],'#ffffffa9',2);
  box(c,x-r*.41,y-r*.57,r*.51,r*.18,'#fff');
}
function hedge(c,x,y,w,h,seed) {
  const rnd=noise(seed);
  oval(c,x,y,w*.55,8,'#2d486f4d');
  for(let i=0;i<5;i++){
    const u=x+w*(i-2)*.19,v=y-h*.25-h*.25*rnd();
    oval(c,u,v,w*.18,h*.54,'#216761');
    oval(c,u-2,v-5,w*.17,h*.48,'#249d54');
    oval(c,u-6,v-h*.27,w*.13,h*.21,'#89d94d');
  }
  for(let i=0;i<22;i++) {
    const u=x+(rnd()-.5)*w,v=y-h*.64+rnd()*h*.56;
    oval(c,u,v,3,3,i%2?rose:cream);
    box(c,u-1,v-1,2,2,gold);
  }
}
function cypress(c,x,h,r) {
  box(c,x-4,-h*.67,8,h*.67,'#6b4150');
  for(let j=0;j<4;j++) {
    const u=r-j*r*.17,v=-h*(j*.16+.32);
    oval(c,x,v,u,h*.24,'#1b6359');
    oval(c,x-u*.19,v-4,u*.78,h*.215,'#199455');
    oval(c,x-u*.35,v-h*.05,u*.46,h*.13,'#6cc94c');
    oval(c,x-u*.44,v-h*.097,u*.22,h*.058,'#bfeb63');
  }
}
function citadel(c,x,y,w,h) {
  c.save();c.translate(x,y);
  const a=-w/2;
  box(c,a-3,-h-3,w+6,h+6,grape);
  for(let row=0;row*12<h;row++){
    const v=-h+row*12;
    for(let i=(row%2?-13:0);i<w;i+=26){
      const u=a+Math.max(i,0),size=Math.min(w,i+26)-Math.max(i,0)-1;
      box(c,u,v,size,11,(i+row)%3?'#d2ac8f':'#e0c799');
      box(c,u,v,size,3,'#efd29e');box(c,u,v+9,size,2,'#ac7778');
    }
  }
  box(c,a,-h,5,h,'#fff1c78c');
  box(c,w*.21,-h,w*.29,h,'#64306757');
  box(c,w*.38,-h,w*.12,h,'#5d265f6e');
  bands(c,a-5,-13,w+10,[[4,cream],[4,'#c38b80'],[7,'#775476']]);
  c.restore();
}
function spire(c,x,h,w) {
  c.save();c.translate(x,0);
  citadel(c,0,0,w,h);
  for(let j=0;j<2;j++) {
    const y=-h+36+j*45;
    if(y>-25)break;
    oval(c,-3,y,10,16,grape,cream,3);
    oval(c,-5,y-2,5,11,'#3e5a9c');box(c,-8,y-7,3,8,sky);
  }
  bands(c,-w/2-5,-h-14,w+10,[[6,cream],[7,'#a47989'],[4,'#6b4971']]);
  for(let j=0;j<10;j++) {
    const a=5+(w/2+6)*(j/10)**1.37,v=-h-87+j*8;
    oval(c,0,v,a+2,8,grape);
    oval(c,0,v-3,a,7,j%2?'#4753aa':'#4866b9');
    oval(c,-a*.38,v-5,a*.42,4,'#77aff0');
    oval(c,a*.61,v-1,a*.31,4,'#412f85');
  }
  box(c,-2,-h-124,4,36,grape);
  shape(c,[[1,-h-123],[29,-h-115],[19,-h-108],[25,-h-101],[1,-h-103]],rose);
  oval(c,0,-h-93,6,6,gold,cream,2);c.restore();
}
function portal(c,w) {
  citadel(c,0,0,w-31,101);
  for(const s of [-1,1])spire(c,s*(w/2-38),125,58);
  const a=vertical(c,-158,156,'#542c9f','#99fcff');
  oval(c,0,-87,82,82,grape);
  oval(c,0,-87,71,71,a);
  box(c,-71,-89,142,88,a);
  fade(c,0,-51,72,'#e1ffd9be');
  for(let j=0;j<16;j++){
    c.save();c.translate(0,-87);c.rotate(-Math.PI*.5+(j+.5)*Math.PI/16);
    shape(c,[[-8,-91],[8,-91],[6,-67],[-6,-67]],j%2?'#e4b383':'#e9c090');
    box(c,-6,-89,12,4,cream);box(c,-6,-74,12,4,'#ab7282');c.restore();
  }
  for(const s of [-1,1]) {
    citadel(c,s*83,0,27,84);
    bands(c,s*83-18,-98,36,[[5,cream],[6,gold],[5,grape]]);
    cutGem(c,s*84,-64,10,sky);
  }
  for(const [x,y,r] of [[-32,-69,28],[19,-46,42],[45,-70,24]])oval(c,x,y,r,r*.44,null,'#fffecd98',3);
  cutGem(c,0,-166,26,rose);
  bands(c,-75,-12,150,[[5,cream],[5,'#c28382'],[4,grape]]);
}
function pool(c,w,tiers) {
  for(let j=0;j<tiers;j++) {
    const v=-22-43*j,r=w*(.5-j*.13);
    if(j)citadel(c,0,v+39,19,40);
    oval(c,0,v+9,r,19,grape);
    oval(c,0,v+4,r,18,'#b67e80');
    oval(c,0,v,r,18,'#e6c095',cream,3);
    oval(c,0,v,r-8,12,'#318eda','#8ffbff',3);
    oval(c,0,v+2,r*.46,6,null,sky,2);
  }
  for(const side of [-1,1]){
    c.beginPath();c.moveTo(0,-36-43*(tiers-1));
    c.quadraticCurveTo(side*w*.34,-129-43*(tiers-2),side*w*.31,-23);
    c.strokeStyle=sky;c.lineWidth=5;c.stroke();
  }
}
function meadowPiece(c,b) {
  const {w,id}=b;
  if(id==='pass'){
    for(const s of [-1,1]) {
      citadel(c,s*43,0,15,51);cutGem(c,s*43,-62,13,b.opened?moon:rose);
    }
    if(!b.opened){
      for(let j=-2;j<=2;j++){
        box(c,15*j-3,-40,6,40,grape);cutGem(c,j*15,-42,7,gold);
      }
      bands(c,-37,-27,74,[[4,cream],[5,gold],[4,grape]]);
    }
    return;
  }
  baseShadow(c,w);
  if(id==='arches')return portal(c,w);
  if(id==='tower'||id==='mill'){
    spire(c,0,id==='tower'?139:108,id==='tower'?81:94);
    hedge(c,-w*.22,0,w*.5,33,w);
  } else if(id==='well'||id==='fountain'){
    pool(c,w,id==='well'?2:3);
  } else if(id==='gem'||id==='prism'){
    citadel(c,0,0,w*.73,39);
    bands(c,-w*.42,-49,w*.84,[[5,cream],[5,'#967687']]);
    if(id==='prism')for(const s of [-1,1])cutGem(c,46*s,-68,19,s===1?gold:rose);
    cutGem(c,0,-81,32,id==='prism'?sky:'#b27aff');
  } else if(id==='hedge'||id==='tulip'){
    hedge(c,0,0,w,54,9);
    hedge(c,-3,-18,w*.66,61,23);
  } else if(id==='gazebo'){
    for(let j=-1;j<2;j++)citadel(c,j*53,0,15,78);
    bands(c,-78,-93,156,[[5,cream],[6,'#d3a07e'],[4,grape]]);
    shape(c,[[-89,-96],[0,-157],[89,-96]],lapis);
    shape(c,[[-89,-96],[0,-157],[-16,-96]],'#7a96df');
    for(let j=-2;j<=2;j++)shape(c,[[0,-157],[j*41,-96]],'#c8b7ef',3);
    cutGem(c,0,-166,14,gold);
  } else if(id==='viaduct'){
    for(let i=-1;i<=1;i++)citadel(c,i*59,0,29,53);
    for(const s of [-1,1])oval(c,31*s,-36,23,23,null,'#e5af88',10);
    citadel(c,0,-45,w,25);
    for(let i=-3;i<=3;i++)box(c,i*22-6,-82,12,13,cream);
  } else {
    const n=id==='cypress'?1:3;
    for(let j=0;j<n;j++)cypress(c,w*.3*(j-(n-1)/2),111+39*(j%2),w*.48/n);
    hedge(c,0,2,w,31,71);
  }
}
function meadowFloor(c,w,h,l) {
  floor(c,w,h,'#2fa376','#bdda56');
  const rnd=noise(11754);
  for(let i=0;i<243;i++) {
    const x=rnd()*w,y=rnd()*h;
    fade(c,x,y,98+rnd()*197,i%2?'#09696484':'#f6fc8764');
    for(let j=0;j<12;j++){
      const u=x+rnd()*98,v=y+rnd()*62;
      shape(c,[[u-4,v-5],[u,v],[u+5,v-6]],j%2?'#bce254':'#418847',3);
      if(j%3===0)oval(c,u,v-6,3,3,j%2?cream:rose);
    }
  }
  for(const b of l.landmarks) {
    if(b.id==='downs'){
      box(c,4,-FOOT,1580,130,vertical(c,0,100,'#829bff','#ffdbb0'));
      for(let j=0;j<29;j++)oval(c,8+j*55,77,113,42+rnd()*51,j%2?'#4488af':'#577cc4');
      for(let j=0;j<34;j++)oval(c,7+j*47,98,57,21+rnd()*47,j%2?grass:'#77c656');
    } else if(b.id==='lagoon'){
      oval(c,b.x,b.y,b.w*.64,b.h*.54,'#2e98ca','#827880',11);
      oval(c,b.x,b.y,b.w*.64-4,b.h*.54-4,'#4ba9e8',sky,4);
      for(let j=0;j<21;j++)oval(c,b.x+Math.sin(j)*78,b.y+Math.cos(j*11)*53,9,3,null,'#caf4ff',1);
    } else if(b.id!=='pass') {
      oval(c,b.x,b.y,b.w*.58,b.h*.5,'#937276');
      oval(c,b.x,b.y-8,b.w*.57,b.h*.46,'#9bdb42','#287f5d',4);
    }
  }
  borders(c,l.paths,[[17,'#3b835c'],[9,'#a8e155'],[4,'#a37b78'],[-3,'#f3d9a8'],[-14,'#deae83']]);
  spans(c,l.paths,(g,id,len,width)=>{
    for(let j=7;j<len-9;j+=10){
      const x=j+3*rnd(),y=(rnd()-.5)*(width-25);
      oval(g,x,y,3+rnd()*4,2+rnd()*2,j%3?'#bd81784c':'#fff1ba69');
    }
    if(['gems','valley','rise','hills'].includes(id))for(let j=48;j<len-18;j+=63){
      oval(g,j+3,4,9,4,'#88556770');
      cutGem(g,j,-3,8,[rose,sky,gold][Math.floor(j/63)%3]);
    }
  });
  for(const [x,y,r] of [[820,760,73],[453,483,40],[1421,509,44],[1740,812,55]]) {
    oval(c,x,y,r,r*.68,'#b78379',cream,5);
    for(let j=0;j<10;j++) {
      const a=j*TAU/10;
      oval(c,x+r*.57*Math.cos(a),y+r*.4*Math.sin(a),r*.17,r*.11,j%2?cream:sky);
    }
    cutGem(c,x,y,r*.33,gold);
  }
}
function meadowMotion(c,b,t) {
  if(b.id==='mill'){
    c.save();c.translate(0,-108);c.rotate(t*.52);
    for(let i=0;i<4;i++){
      shape(c,[[0,-6],[-20,-76],[7,-85],[8,-10]],cream);
      box(c,3,-84,6,85,'#67385b');
      for(let j=0;j<6;j++)box(c,-17+j*2,-76+j*10,20-j*2,3,'#9e6870');
      c.rotate(TAU/4);
    }
    oval(c,0,0,11,11,gold,grape,3);c.restore();
  } else if(b.id==='arches'){
    for(let i=0;i<19;i++) {
      const x=52*Math.sin(i*28+t*.6),y=-22-(i*32+t*27)%104;
      sunburst(c,x,y,5+Math.sin(i+t)*3,cream);
    }
  } else if(b.id==='well'||b.id==='fountain'){
    const extra=b.id==='well'?0:43;
    for(const s of [-1,1])for(let i=0;i<8;i++){
      const p=(t*1.1+i/8)%1;
      oval(c,s*b.w*.31*p,-77-extra+(55+extra)*p-154*p*(1-p),2,3,cream);
    }
  }
}
function meadowAir(c,d,l,t) {
  for(let i=0;i<46;i++){
    const x=(i*313+t*47)%d.worldW,y=(i*157+t*15)%d.worldH;
    lozenge(c,x,y+7*Math.sin(i+t*2),3+i%4,i%2?'#ffdab6':'#fff');
  }
  const b=l.landmarks.find(mark=>mark.id==='arches');
  if(b)fade(c,b.x+178*Math.sin(t*.73),b.y+123,87,'#abfded80');
}

// Overworld quarry — terraces of cuboid stone drop into a rail yard.
// Every seam, ore inclusion and piece of timber is drawn independently.
const ores=['#ff4141','#ffbd32','#48e7de','#a267fe'];
const rock=['#424651','#777982','#9e9fa8','#5f606a','#adb2bd'];
const dirt=['#4a3128','#905636','#b0754b','#633c32','#d0975b'];
const log=['#452a1e','#89502d','#ae7040','#5f361c','#d5964f'];
const leaf=['#163d2d','#318438','#589f31','#236739','#97cc37'];
function cubes(c,x,y,cols,rows,unit,palette,seed,ore) {
  const rnd=noise(seed);
  const [edge,face,top,shadow,sun]=palette;
  const px=unit/8;
  box(c,x,y,cols*unit,rows*unit,edge);
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
    const u=x+i*unit,v=y+j*unit;
    box(c,u+1,v+1,unit-2,unit-2,face);
    box(c,u+1,v+1,unit-2,px,top);
    box(c,u+unit-px-1,v+px,px,unit-px-1,shadow);
    for(let k=0;k<11;k++){
      const a=u+px*(1+Math.floor(rnd()*5)),b=v+px*(1+Math.floor(rnd()*6));
      const size=px*(k%2+1);
      const tint=k%4===0?top:k%3?shadow:face;
      box(c,a,b,size,px,ore&&k<4?ore:tint);
    }
    box(c,u+2,v+2,px,px,sun);
    if(palette===log)for(let k=1;k<7;k+=2)box(c,u+px*k,v+2,2,unit-4,'#29131773');
  }
  for(let i=0;i<cols;i++) {
    const u=x+i*unit;
    box(c,u,y-7,unit-1,7,top);
    box(c,u+1,y-7,unit-2,2,sun);
    box(c,u+px*2,y-4,unit*.5,2,face);
  }
}
function torch(c,x,y,color) {
  box(c,x-4,y,8,24,'#633921');box(c,x-3,y,3,21,'#c18342');
  box(c,x-7,y-12,14,18,'#7c271d');
  box(c,x-6,y-15,12,16,color);box(c,x-2,y-10,4,8,light);
  fade(c,x,y-5,33,color+'98');
}
function trolley(c,x,y) {
  c.save();c.translate(x,y);
  for(const s of [-1,1]){
    box(c,15*s-7,-11,15,13,ink);box(c,15*s-3,-8,6,6,'#a4a8b7');
  }
  box(c,-27,-37,54,27,'#272632');box(c,-24,-34,48,21,'#777684');
  box(c,-22,-31,39,12,'#9b9ba0');box(c,-17,-27,25,4,'#c4c5c6');
  box(c,-29,-42,58,8,ink);box(c,-27,-41,54,3,'#cbccd4');c.restore();
}
function adit(c) {
  for(const s of [-1,1]){
    c.save();c.scale(s,1);
    cubes(c,62,-104,3,4,26,rock,s,ores[0]);
    cubes(c,114,-65,2,3,21,dirt,12+s);
    cubes(c,56,-153,2,2,26,rock,s*17,ores[1]);
    cubes(c,55,-170,2,1,18,leaf,17);
    cubes(c,28,-180,2,1,26,dirt,11);
    c.restore();
  }
  cubes(c,-37,-180,3,2,25,rock,772,ores[2]);
  box(c,-71,-126,142,125,'#10101b');
  for(let i=0;i<4;i++){
    const a=57-i*12,v=-104+i*16;
    box(c,-a,v,2*a,8,'#503331');
    for(const s of [-1,1])box(c,s*a-4,v,8,-v-28,'#332332');
  }
  for(const s of [-1,1]){
    const x=s*88-16;
    cubes(c,x,-130,1,4,32,log,52+s);
    cubes(c,x-2,-30,1,1,36,rock,72+s);
    torch(c,s*86,-78,gold);
    for(let i=0;i<15;i++)box(c,s*(11+i*2)-4,-48+i*3,9,3,'#b3b0a7');
  }
  cubes(c,-120,-147,10,1,24,log,960);
  cubes(c,-23,-161,2,1,23,rock,141,ores[0]);
  for(let i=0;i<4;i++)box(c,-15-6*i,-46+i*11,30+i*12,4,'#aa6531');
  trolley(c,-4,-7);
}
function cottage(c,w) {
  const unit=Math.floor(w/9);
  c.save();c.scale(unit/22,unit/22);
  cubes(c,-77,-66,7,3,22,rock,772);
  for(const s of [-1,1]) {
    const x=44*s;
    cubes(c,66*s-11,-88,1,4,22,log,33+s);
    box(c,x-15,-55,30,31,ink);box(c,x-13,-53,26,27,'#bdf1fa');
    box(c,x-10,-50,20,20,'#60a8ca');box(c,x-10,-50,4,4,cream);
    box(c,x-2,-53,4,27,'#6f3a29');box(c,x-13,-42,26,4,'#6f3a29');
  }
  cubes(c,-15,-59,1,2,29,log,71);box(c,5,-29,6,6,gold);
  for(let j=0;j<4;j++)cubes(c,-99+22*j,-88-20*j,9-2*j,1,22,log,9+j);
  box(c,-44,-99,88,9,'#301d183d');
  cubes(c,-10,-166,1,2,20,rock,88,ores[1]);
  c.restore();
}
function wheat(c,w,seed) {
  const rnd=noise(seed);
  cubes(c,-80,-23,8,1,20,dirt,seed);
  for(let i=0;i<8;i++){
    const x=-76+i*20,h=22+round(rnd()*5)*6;
    box(c,x,-23-h,4,h,'#b7b931');
    box(c,x+8,-22-h,4,h,'#739532');
    for(let j=0;j<4;j++){
      box(c,x+4*(j%2),-25-h+j*6,7,5,j%2?'#ed9f21':'#f6d250');
      box(c,x+9,-21-h+j*6,3,4,'#fff479');
    }
  }
  for(const s of [-1,1])cubes(c,w*.42*s-9,-55,1,3,18,log,s+81);
  box(c,-w*.46,-46,w*.92,8,'#693619');box(c,-w*.46,-45,w*.92,3,'#ecab52');
}
function headframe(c,w,h) {
  for(const s of [-1,1]){
    const x=s*(w/2-13)-10;
    cubes(c,x,-h,1,h/20,20,log,s*745);
    for(let j=0;j<h-55;j+=32)for(let k=0;k<4;k++)box(c,x+6+s*(4*k-8),-j-18-6*k,9,8,'#ce9552');
  }
  cubes(c,-w*.5,-h-10,5,1,w/5,log,36);
  box(c,-3,-h,6,h-40,'#262531');
  box(c,-18,-h+9,36,8,'#c8c0ab');
  torch(c,0,-h-24,ores[0]);
}
function quarryPiece(c,b) {
  const {w,id}=b;
  if(id==='pass'){
    for(const s of [-1,1]){
      cubes(c,s*46-9,-54,1,3,18,rock,s*56);
      torch(c,s*46,-66,b.opened?'#7ec455':ores[0]);
    }
    if(!b.opened){
      cubes(c,-36,-48,3,2,24,log,47);
      box(c,-35,-42,70,6,ores[0]);box(c,-35,-12,70,6,ores[0]);
      box(c,-9,-33,18,19,'#412230');box(c,-5,-29,10,10,ores[0]);
    }
    return;
  }
  box(c,-w*.5,-9,w,15,'#14223466');
  if(id==='mine')return adit(c);
  if(id==='house')return cottage(c,w);
  if(id==='lift'||id==='tower')headframe(c,w,id==='lift'?140:120);
  else if(id==='farm'||id==='field')wheat(c,w,b.x);
  else if(id==='ore'){
    for(let j=0;j<4;j++)cubes(c,-72+j*12,-36*(j+1),4-j,1,36,rock,18+j,ores[j]);
    cubes(c,27,-54,2,2,27,dirt,63);
    cubes(c,38,-96,1,2,23,log,77);
    cubes(c,15,-133,3,2,23,leaf,128);
    cubes(c,21,-151,3,1,18,leaf,65);
  } else if(id==='powder'){
    cubes(c,-58,-40,3,1,39,rock,51,ores[0]);
    cubes(c,-40,-81,2,1,40,rock,342,ores[0]);
    for(const s of [-1,1]){
      cubes(c,s*59-12,-75,1,3,24,log,48);
      torch(c,59*s,-91,ores[0]);
    }
    box(c,-12,-81,24,5,ores[0]);
  } else if(id==='forge'){
    cubes(c,-80,-38,4,1,40,rock,9);
    cubes(c,-80,-78,2,1,40,rock,15);
    for(let j=0;j<3;j++){
      const x=-73+j%2*40,y=-67+Math.floor(j/2)*40;
      box(c,x,y,26,22,'#1d1b25');
      for(let i=0;i<6;i++)box(c,x+3+i*4,y+11-(i%3)*3,4,7+(i%3)*3,i%2?gold:'#f65b13');
    }
    cubes(c,12,-47,2,1,24,log,88);
    cubes(c,31,-111,1,3,23,rock,477);
  } else if(id==='rail'){
    cubes(c,-43,-26,4,1,22,rock,9);
    cubes(c,-33,-48,3,1,22,log,31);
    trolley(c,0,-53);
  } else {
    cubes(c,-27,-22,3,1,18,rock,11);
    for(const s of [-1,1])cubes(c,s*26-9,-77,1,4,18,log,59);
    cubes(c,-42,-88,4,1,21,rock,35);
    torch(c,0,-58,gold);
  }
}
function quarryFloor(c,w,h,l) {
  floor(c,w,h,'#5e8e41','#9abb54');
  const rnd=noise(3351);
  for(let i=0;i<4800;i++){
    const x=Math.floor(w*rnd()/17)*17,y=Math.floor(h*rnd()/17)*17;
    box(c,x,y,17,17,i%3?'#3a693735':'#bbdc6431');
    box(c,x+2,y+5,9,5,i%2?'#a1ce3c65':'#24462531');
    if(i%34===0){
      box(c,x+7,y-9,3,15,'#397633');box(c,x+4,y-13,8,6,i%2?'#ffe784':'#ff7770');
    }
  }
  for(const b of l.landmarks) {
    if(b.id==='pass')continue;
    const x=b.x-b.w*.5,y=b.y-b.h*.5;
    box(c,x-5,y-6,b.w+10,b.h+11,'#3f452b');
    box(c,x,y,b.w,b.h,b.y<550?'#82878a':'#866b4d');
    for(let i=0;i<b.w*b.h/858;i++){
      const a=x+Math.floor(rnd()*(b.w-21)/12)*12,u=y+Math.floor(rnd()*(b.h-23)/12)*12;
      box(c,a,u,21,21,i%2?'#23353430':'#fffad833');
    }
    if(b.id==='pond'||b.id==='lava'){
      const lava=b.id==='lava';
      box(c,x+7,y+7,b.w-14,b.h-14,lava?'#ac3521':'#176aaf');
      for(let i=0;i<(b.w-30)/21;i++)for(let j=0;j<(b.h-34)/20;j++){
        const a=x+10+i*21,u=y+11+j*20;
        box(c,a,u,20,20,lava?'#f9780e':'#2993d4');
        box(c,a+6,u+6,rnd()*12,6,lava?gold:'#75d9e3');
      }
    }
  }
  borders(c,l.paths,[[14,'#496330'],[8,'#b59b4f'],[2,'#765331'],[-5,'#c3a265']],'miter');
  spans(c,l.paths,(g,id,len,width)=>{
    for(let i=7;i<len-7;i+=9) {
      const y=(rnd()-.5)*(width-19);
      box(g,i,y,5+rnd()*9,5,i%2?'#46382b33':'#fff4c138');
    }
    if(!['powered','red','village','carts','down','quartz','out'].includes(id))return;
    for(let i=3;i<len-9;i+=14){
      box(g,i,-19,8,38,'#5b3324');box(g,i+2,-19,3,38,'#935636');
      if(['powered','red'].includes(id)){
        box(g,i+2,-13,4,26,ores[0]);box(g,i+2,-3,4,6,light);
      }
    }
  });
  for(const p of l.paths)if(['powered','red','village','carts','down','quartz','out'].includes(p.id)){
    // Trace continuous rails with mitred corners for the right-angle turns.
    spans(c,[p],(g,id,len)=>{
      for(const s of [-1,1]){
        const v=12*s;
        box(g,-4,v-4,len+8,8,'#29222a');
        box(g,-3,v-3,len+6,5,id==='powered'||id==='red'?gold:'#91949b');
        box(g,-3,v-3,len+6,2,id==='powered'||id==='red'?light:'#d1e2e8');
      }
    });
  }
  // Cover each change of axis with a riveted turntable. The redstone
  // junctions below replace a few of these plates with larger switches.
  for(const p of l.paths)if(['powered','red','village','carts','down','quartz','out'].includes(p.id)){
    for(const [x,y] of p.points.slice(1,-1)){
      box(c,x-18,y-18,36,36,'#392937');
      box(c,x-15,y-15,30,30,'#686771');
      box(c,x-9,y-9,18,18,'#3b3c4c');
      for(const i of [-1,1])for(const j of [-1,1])box(c,x+i*11-2,y+j*11-2,4,4,'#dbdddb');
      box(c,x-5,y-5,10,10,p.id==='powered'||p.id==='red'?gold:'#aeafb0');
    }
  }
  for(const [x,y] of [[820,760],[450,230],[662,568],[1664,245],[1456,812],[293,532]]) {
    box(c,x-34,y-34,68,68,'#42352d');box(c,x-30,y-30,60,60,'#767984');
    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
      box(c,x-7+i*19,y-7+j*19,14,14,i*j?'#4b4d58':ores[0]);
      box(c,x-6+i*19,y-6+j*19,6,4,i*j?'#b8b2a7':'#ffc492');
    }
  }
}
function quarryMotion(c,b,t) {
  if(b.id==='lift'||b.id==='tower')trolley(c,0,-26-(1+Math.sin(t*1.5))*19);
  if(b.id==='powder')for(const s of [-1,1])fade(c,s*58,-93,37+8*Math.sin(t*4),'#ff3121ab');
}
function quarryAir(c,d,l,t) {
  for(const b of l.landmarks){
    if(b.id==='lava'||b.id==='pond'){
      const hot=b.id==='lava';
      for(let i=0;i<28;i++) {
        const x=b.x-b.w*.5+16+(i*61)%(b.w-36),p=(i*17+t*21)%(b.h-30);
        box(c,x,b.y+b.h*.5-15-p,hot?5:13,4,hot?'#ffd47b':'#9af7ff');
      }
    }
    if(b.id==='forge')for(let j=0;j<7;j++){
      const p=(j*17+t*24)%69;
      box(c,b.x+39+p*.31,b.y+b.h*.5-116-p,7+p*.16,7+p*.16,'#e1e3e38a');
    }
  }
}

export default {
  'Tawantinsuyu: The Split Sun':{
    plan:cliffRoad,ground:groundPlane(cliffFloor),
    prop:painter(cliffPiece,['peaks','ravine'],cliffMotion),air:weather(cliffAir),
    brief:'Sur les falaises du Qhapaq Ñan, quatre routes se déploient depuis le palier cruciforme sous le Soleil Noir. Les fanions distinguent les quatre relais. Les khipu suspendus signalent la traversée de l’ouest. Si elle est coupée, longer les gradins jusqu’au pied du mur puis remonter par la corniche.',
    sprites:{
      northwest:'Relais corail. Maison trapue de pierres ajustées, toit de chaume nervuré, niches trapézoïdales et petit fanion orangé au-dessus de la route haute.',
      khipu:'Registre des chasquis. Grand portique à poteaux bruns et traverse brodée de croix étagées. Cordelettes suspendues de quatre couleurs, décaler les nœuds et les longueurs.',
      eclipse:'Sanctuaire du Soleil Fendu. Étager quatre gradins ocre entre deux stèles. Au-dessus du linteau, disque noir à couronne jaune, fissure améthyste, grands rayons triangulaires et frise de khipu sous les marches.',
      northeast:'Relais turquoise. Corps de pierre compact aux deux fenêtres bleues, seuil en trapèze bordé de safran. Fanion turquoise à croix pâle au faîtage de paille.',
      eaves:'Façade aux trois niches. Bloc de pierres sèches, trois ouvertures noires rétrécies en haut, signes d’or autour d’un motif turquoise sous une corniche de cuivre.',
      maize:'Gradins de maïs. Trois terrasses à murs de soutènement irréguliers. Tiges courtes à épis d’or sur des lits de terre vert olive, sommets plus étroits.',
      westwall:'Pile du couchant. Large culée de trois assises en retrait, stèle centrale sombre percée d’une niche haute, bande de pierres dorées vers le faîte.',
      pass:'Rideau des messages. Deux bornes de pierre, câbles noués devant un écran grenat, sceau en croix à centre violet. Lever toutes les cordes et allumer deux repères turquoise au déverrouillage.',
      eastwall:'Pile du levant. Culée mince à corniches de grès clair, pilier frontal saillant et signe à degrés ocre sous une frise solaire.',
      southwest:'Relais safran. Long abri des porteurs à pans de chaume, deux tentures jaunes, entrée trapézoïdale et drapeau doré. Stabiliser le socle sur la terrasse basse.',
      loom:'Métier des quatre quartiers. Montants épais sur pierre sèche, tissage horizontal corail, turquoise, ocre et pourpre. Alterner les losanges sombres et ivoire sur huit rangées.',
      basin:'Vasque des canaux. Bassin elliptique à bords de grès taillés en couches, eau turquoise à reflet vert clair et monolithe axial à linteau doré.',
      southeast:'Relais améthyste. Couverture de fibres à débords obliques, porte centrale sombre, tentures pourpres et pennon violet à petite croix ivoire au-dessus du toit.',
      steps:'Champs de la corniche. Marches étroites de terre bordées de blocs ocre, alternance de tiges sèches et de pointes orangées, découpe régulière des paliers.'
    }
  },
  'Nine Realms: Last Twilight':{
    plan:lastSpan,ground:groundPlane(twilightFloor),
    prop:painter(twilightPiece,['fjord','floe','berg'],twilightMotion),air:weather(twilightAir),
    brief:'Aux ruines du Bifröst, la travée irisée se brise en paliers entre Yggdrasil et le cercle des neuf pierres. Suivre la courbe gelée vers les arches du nord ou passer les sceaux de glace au levant. La rive des revenants offre un retour par le drakkar sous les aurores.',
    sprites:{
      stones:'Pierres du retour. Trois stèles bleu ardoise, celle du centre plus haute, coiffées de neige et gravées en cyan et lilas, éclats de glace aux pieds.',
      oath:'Arche du dernier serment. Hautes pierres runiques aux deux extrémités, ovale de lumière polaire creusé de cercles violets concentriques sur seuil de basalte bleuté.',
      tree:'Yggdrasil des neuf feux. Fût noué à veines cyan, racines en éventail touchant les deux berges. Neuf rameaux distincts éclairés de runes, feuillage bleu nuit liseré de givre, œil de lumière au creux du tronc.',
      rift:'Déchirure du cycle. Deux stèles basses derrière une brèche elliptique aux lèvres violettes. Disposer douze éclats sur son bord et des anneaux décentrés vers le bas.',
      span:'Vestige de la dernière travée. Haut pilier oblique de schiste bleu, trois signes cyan en façade, deux piles brisées plus basses et glace taillée en pointes au pied.',
      coals:'Brasier du dégel. Socle de glace à sept pointes, brasero en pierre sombre à bande lilas et trois langues triangulaires orangées avec centre jaune pâle.',
      longhouse:'Halle de la répétition. Madriers horizontaux, toit d’ardoise bleue aux extrémités relevées et gelées, petit pignon triangulaire à rune violette et deux fenêtres ambre.',
      archive:'Stèles de mémoire. Trois dalles givrées à socle indigo, pierres extérieures gravées de bleu, stèle axiale plus large à signes pourpres derrière un ourlet de glace.',
      prow:'Drakkar du quai. Coque effilée brun violacé, sept boucliers bleus et mauves, voile à neuf bandes alternées et grand signe blanc sur le mât central.',
      ward:'Borne de la rive ouest. Pierre du sceau encadrée de deux éclats étroits, facettes d’un bleu profond et couronne de neige taillée, pointe de glace au premier plan.',
      pass:'Sceau de la traversée. Fermer entre deux stèles par un éventail de pointes de glace bleue frappé d’un losange blanc. À l’ouverture, dissoudre le givre central et éclairer les runes latérales en cyan.',
      seal:'Borne de la rive est. Monolithe de schiste fin flanqué de deux aiguilles à runes mauves, base noyée dans le givre et sommet clair incliné vers le passage.'
    }
  },
  'Spyro':{
    plan:meadowRise,ground:groundPlane(meadowFloor),
    prop:painter(meadowPiece,['downs','lagoon'],meadowMotion),air:weather(meadowAir),
    brief:'Dans la prairie des Artisans, les gemmes colorées remontent entre la lagune et le moulin. Le double lacet donne accès au portail de la Colline de pierre. À l’ouest, le portillon fleuri coupe la montée. Les fontaines et les tours aux toits effilés jalonnent le tour des haies.',
    sprites:{
      tulip:'Buisson du portillon. Deux masses rondes de feuillage vert citron et émeraude superposées, parsemées de fleurs roses et ivoire à centre jaune.',
      pass:'Portillon des gemmes. Cinq piques à têtes de cristal sur une traverse dorée entre deux bornes de pierre rose. Escamoter la grille et passer les deux joyaux roses au turquoise à l’ouverture.',
      gem:'Borne de l’ascension. Grande gemme violette taillée en pointe sur un piédestal court à joints décalés et corniche ivoire, reflet blanc décentré.',
      well:'Source des Artisans. Deux coupes elliptiques en pierre miel et rose, eau bleu vif, doubles jets arqués vers le bassin inférieur.',
      arches:'Portail de la Colline de pierre. Baie en plein cintre sertie de joyaux, miroir violet devenant turquoise au seuil. Deux tours rondes, cônes bleus à fanions roses et rubis à la clef de voûte.',
      mill:'Moulin des prés. Fût de pierre dorée à toit conique bleu, quatre ailes de toile crème tendues sur des croisillons de bois rose, gros moyeu d’or et rosier à gauche.',
      tower:'Tour de la prairie haute. Tour ronde à deux baies étroites en enfilade, assises rose pâle à bordure claire, flèche de tuiles bleues à bouton doré et fanion rose.',
      topiary:'Allée taillée. Trois cyprès aux étages ovoïdes verts, arbre médian plus haut et bordure basse de fleurs blanches et corail.',
      fountain:'Grande fontaine de la terrasse. Trois bassins superposés de diamètres décroissants, rebords ivoire, arcs d’eau translucide retombant dans la grande coupe bleue.',
      gazebo:'Kiosque des prairies. Trois colonnes minces en pierre pêche supportant un toit bleu en éventail à nervures pâles et un cristal jaune au sommet.',
      hedge:'Roseraie du sentier. Haie étendue à deux niveaux de feuillage festonné, couronnes vert clair au soleil et petites fleurs roses à ombre turquoise.',
      prism:'Présentoir des couleurs. Socle large à doubles moulures, cristal cyan central à facettes entre un petit rubis rose et une gemme jaune.',
      viaduct:'Pont des prés. Petit ouvrage de pierre blonde à deux arches rosées, trois piles et sept merlons crème au-dessus du tablier.',
      cypress:'Cyprès du retour. Fût fin sous quatre touffes ovales de taille dégressive, reflets citron sur la gauche et petite haie fleurie au pied.'
    }
  },
  'Minecraft':{
    plan:quarryRun,ground:groundPlane(quarryFloor),
    prop:painter(quarryPiece,['pond','lava'],quarryMotion),air:weather(quarryAir),
    brief:'Dans la carrière de l’Overworld, les rails propulseurs suivent le bord supérieur en créneaux. L’entrée boisée et les deux treuils dominent la descente vers le village. La barrière de redstone ouvre une voie directe entre le quai et la gare. En cas de fermeture, rejoindre les champs par le chemin de gauche.',
    sprites:{
      ore:'Filons en gradins. Quatre marches cubiques incrustées de fragments rouges, or, turquoise et violets, surmontées à droite d’un petit arbre en blocs de feuilles.',
      lift:'Treuil de la carrière. Portique de deux poutres de bois équarri à traverses en escalier, câble sombre, voyant de redstone et petit wagonnet de fer suspendu.',
      mine:'Galerie de la carrière. Falaise cubique percée d’un tunnel à poutres emboîtées. Filons rouges et cyan, deux torches ambrées, rails convergents et wagonnet vide sur le seuil.',
      powder:'Balcon de redstone. Cinq cubes de minerai aux éclats rouges en deux rangs, piquets de bois et torches à couronne écarlate sur chaque bord.',
      farm:'Champ du balcon. Épis carrés ocre et jaunes à hauteurs alternées sur terre labourée entre deux piquets, traverse brune sur la face avant.',
      rail:'Quai de chargement. Wagonnet gris à deux roues sombres, rebord argenté et cuve vide sur deux gradins de roche et de bois équarri.',
      pass:'Barrière de redstone. Deux bornes de roche à voyants rouges, volet de trois cubes de large et deux bandes écarlates avec verrou central. Retirer le volet et éclairer en vert les deux voyants à l’ouverture.',
      station:'Abri de l’aiguillage. Petit portique carré de bois à toit plat de pierre grise, torche jaune au centre et dalle de quai en retrait.',
      house:'Maison des carriers. Façade de roche et de bois, deux carreaux bleus divisés en quatre, porte à poignée d’or, toiture en escaliers et bloc de minerai au sommet.',
      field:'Enclos des récoltes. Long rang de tiges vertes, blés cubiques en touches de miel, muret de terre sombre et longue barrière à traverse claire au bord du village.',
      forge:'Fours des carriers. Trois bouches sombres à flammes orange, empilement de pierre grise à gauche, billot de bois brun et cheminée cubique étroite à droite.',
      tower:'Treuil de la coulée. Deux mâts compacts surmontés de cinq blocs de bois clair, torche rouge et câble vertical maintenant une cuve métallique au-dessus du sol.'
    }
  }
};
