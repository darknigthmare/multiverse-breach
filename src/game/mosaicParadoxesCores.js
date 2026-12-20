// Seven original street networks for the public quarter. Paths and relay
// targets use player coordinates. The artwork is anchored at the feet.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

const subway='Exit 8',rooms='The Backrooms — Kane Pixels',glass='SUPERHOT';
const liner='Zero Escape: The Nonary Games',yard='Squid Game',circus='Digital Circus',basement='Buckshot Roulette';
const race=(key,...points)=>run(...STREET_ROUTES[key].slice(3),...points);

function underpass() {
  const turns=[[87,245],[294,245],[294,117],[598,117],[598,278],[877,278],[877,129],
    [1123,129],[1123,261],[1327,261],[1327,164],[1572,164],[1572,245],[1740,245]];
  return {
    landmarks:[
      block('stairs','stacks',683,439,304,150),
      block('map','kiosk',1027,441,199,147),
      block('lockers','stacks',383,416,128,199),
      block('panel','kiosk',1230,450,90,122),
      block('warning','kiosk',1488,440,187,154),
      block('lift','stacks',108,415,93,145),
      block('pass','gate',211,430,105,54),
      block('post','turbine',285,427,36,142),
      block('grate','plinth',733,127,114,124),
      block('drain','plinth',1214,99,102,90),
      block('tile','plinth',295,631,216,78),
      block('bins','kiosk',378,921,211,91),
      block('machine','turbine',644,918,82,107),
      block('bench','kiosk',1176,924,243,92),
      block('cabinet','stacks',1515,909,143,98)
    ],
    paths:[
      path('turns',71,...turns),
      path('shutter',69,[211,245],[211,550],[1360,550],[1360,812]),
      path('bypass',62,[87,245],[36,245],[36,550],[211,550]),
      path('lights',65,[294,245],[490,245],[490,736],[36,736],[36,1040],[1740,1040]),
      path('map',80,[877,278],[877,687],[690,687],[690,812]),
      path('sign',70,[1327,261],[1353,261],[1353,550],[1740,550]),
      path('service',62,[1572,245],[1640,245],[1640,550]),
      path('gallery',86,[490,736],[490,812],[1740,812],[1740,245]),
      path('hall',90,[820,687],[820,1040]),
      path('guide',64,[170,736],[170,1040]),
      path('ticket',58,[538,812],[538,1040]),
      path('chairs',64,[1360,812],[1360,1040]),
      path('quay',60,[1740,812],[1740,1040]),
      path('door',64,[1135,550],[1135,705],[1360,705])
    ],
    sites:[site('A',36,550,'Rampe de maintenance','Maintenance ramp'),site('B',1740,812,'Quai sans train','Empty platform')],
    flow:race(subway,turns[2],turns[4],turns[6],turns[8],turns[10])
  };
}

function liminal() {
  return {
    landmarks:[
      block('long','stacks',474,426,346,175),
      block('end','stacks',771,435,81,151),
      block('void','stacks',993,443,218,141),
      block('right','stacks',1228,400,91,224),
      block('corner','stacks',1455,439,216,148),
      block('wire','stacks',190,473,91,293),
      block('strip','plinth',655,111,125,94),
      block('hole','plinth',1360,42,95,66),
      block('thin','stacks',344,650,80,89),
      block('hatch','plinth',744,624,125,55),
      block('vent','stacks',1583,641,169,94),
      block('archive','stacks',409,907,471,108),
      block('pass','gate',713,914,122,48),
      block('pillar','stacks',901,911,68,95),
      block('gap','stacks',1191,924,245,102),
      block('duct','stacks',1535,901,241,94)
    ],
    paths:[
      path('kink',65,[81,245],[428,245],[428,144],[548,144],[548,251],[779,251],[779,116],[1027,116],[1027,255],[1259,255],[1259,116],[1534,116],[1534,245],[1740,245]),
      path('alcove',73,[273,245],[273,551],[687,551],[687,251]),
      path('corridor',68,[548,251],[548,288],[273,288]),
      path('thin',59,[273,551],[273,749],[436,749],[436,551]),
      path('trial',60,[687,551],[851,551],[851,255],[1027,255]),
      path('silent',61,[851,551],[1143,551],[1143,255]),
      path('vent',62,[1143,551],[1309,551],[1309,245],[1620,245],[1620,551],[1740,551]),
      path('tubes',77,[1309,551],[1309,713],[1740,713],[1740,245]),
      path('gap',66,[436,749],[659,749],[659,814],[1309,814],[1309,713]),
      path('return',61,[1740,713],[1740,1040],[1359,1040],[1359,815],[1309,815]),
      path('service',55,[901,551],[901,698],[820,698],[820,1040],[1359,1040]),
      path('lock',62,[713,814],[713,1040],[820,1040]),
      path('dark',65,[81,245],[81,1040],[713,1040]),
      path('square',62,[81,749],[273,749],[273,806],[659,806])
    ],
    sites:[site('A',436,749,'Cloison humide','Damp wall'),site('B',1740,713,'Bourdonnement lointain','Distant hum')],
    flow:race(rooms,[273,245],[428,144],[687,251],[851,255],[1027,116])
  };
}

function freeze() {
  const line=[[120,245],[264,101],[474,101],[612,239],[770,81],[1031,81],[1194,244],[1339,99],[1594,99],[1740,245]];
  return {
    landmarks:[
      block('shard','stacks',598,438,134,137),
      block('tower','stacks',958,437,268,129),
      block('cut','stacks',355,318,109,91),
      block('prism','turbine',1453,400,128,151),
      block('split','turbine',1235,410,80,105),
      block('pit','plinth',801,217,114,124),
      block('hinge','stacks',1566,646,116,132),
      block('pass','gate',1700,638,127,51),
      block('rail','stacks',1820,640,94,121),
      block('fall','plinth',191,566,156,197),
      block('facet','plinth',380,892,82,73),
      block('blade','turbine',642,917,83,103),
      block('glass','stacks',1153,918,256,89),
      block('panel','kiosk',1475,913,141,100)
    ],
    paths:[
      path('break',76,...line),
      path('edge',78,[120,245],[59,306],[59,710],[389,1040],[1740,1040],[1740,812],[1700,772],[1700,480],[1740,440],[1740,245]),
      path('wedge',71,[120,245],[438,563],[608,563],[747,702],[947,702],[1147,502],[1147,197]),
      path('ray',62,[474,101],[474,630],[356,748],[97,748]),
      path('cross',65,[612,239],[744,371],[744,563],[608,563]),
      path('fault',72,[744,563],[1027,563],[1276,812],[1740,812]),
      path('flash',80,[356,748],[420,812],[1276,812]),
      path('mirror',65,[1339,99],[1339,477],[1210,606],[1070,606]),
      path('side',62,[1594,99],[1594,479],[1700,479]),
      path('escape',57,[1339,477],[1449,587],[1449,812]),
      path('base',78,[744,563],[744,684],[820,760],[820,1040]),
      path('skew',64,[420,812],[549,941],[549,1040]),
      path('flashback',65,[1337,812],[1337,1040])
    ],
    sites:[site('A',59,710,'Éclat suspendu','Floating shard'),site('B',1594,479,'Reflet brisé','Broken reflection')],
    flow:race(glass,...line.slice(2,7))
  };
}

function upperDeck() {
  return {
    landmarks:[
      block('bridge','stacks',810,437,348,149),
      block('stack','turbine',534,397,117,166),
      block('boat','kiosk',1175,458,189,111),
      block('cases','kiosk',289,441,187,102),
      block('rope','turbine',1435,425,125,133),
      block('skylight','plinth',1241,132,252,117),
      block('hatch','plinth',438,683,72,48),
      block('pass','gate',1537,637,107,51),
      block('winch','turbine',1442,643,65,75),
      block('door','stacks',1669,635,126,150),
      block('pool','plinth',411,911,235,88),
      block('pipe','turbine',649,916,86,109),
      block('boxes','kiosk',1128,924,163,90),
      block('porthole','kiosk',1475,913,226,101)
    ],
    paths:[
      path('bow',69,[89,245],[207,127],[572,127],[696,251],[963,251],[1065,149],[1065,251],[1620,251],[1740,245]),
      path('rail',67,[89,245],[89,817],[312,1040],[1640,1040],[1805,875],[1805,310],[1740,245]),
      path('rope',62,[428,127],[428,550],[611,733],[1012,733],[1195,550],[1537,550],[1537,812],[1740,812],[1805,747]),
      path('cabin',85,[89,550],[428,550],[1195,550]),
      path('deck',60,[696,251],[610,337],[610,550]),
      path('lifeline',65,[963,251],[1034,322],[1034,550]),
      path('stairs',63,[1323,251],[1323,550],[1323,812]),
      path('grilles',54,[1620,251],[1620,468],[1537,550]),
      path('locker',62,[1620,468],[1805,468]),
      path('water',74,[89,749],[272,749],[335,812],[1537,812]),
      path('cable',75,[820,550],[820,1040]),
      path('moor',60,[611,733],[611,812],[585,838],[585,1040]),
      path('stern',75,[1323,812],[1323,1040])
    ],
    sites:[site('A',89,245,'Guindeau avant','Forward winch'),site('B',1640,1040,'Balcon arrière','Stern balcony')],
    flow:race(liner,[428,127],[572,127],[696,251],[963,251],[1065,149])
  };
}

function chalkLanes() {
  const zig=[[109,245],[109,115],[353,115],[468,230],[702,230],[818,114],[1080,114],[1196,230],[1431,230],[1538,123],[1740,123],[1740,245]];
  return {
    landmarks:[
      block('tree','stacks',790,437,199,144),
      block('lights','turbine',990,449,91,125),
      block('booth','stacks',478,408,226,194),
      block('window','kiosk',1185,422,146,153),
      block('school','stacks',1502,419,244,170),
      block('chalk','plinth',302,647,112,87),
      block('cloud','plinth',875,256,134,91),
      block('cam','turbine',233,417,92,155),
      block('pass','gate',131,424,89,48),
      block('buzzer','turbine',58,428,49,116),
      block('blocks','kiosk',336,906,131,101),
      block('pit','plinth',587,925,160,91),
      block('horn','turbine',1042,913,117,91),
      block('house','stacks',1451,914,249,91)
    ],
    paths:[
      path('count',65,...zig),
      path('watch',72,[109,245],[131,267],[131,742],[316,742],[386,812],[1740,812],[1740,245]),
      path('court',93,[131,537],[321,537],[321,557],[1675,557],[1740,492]),
      path('shade',62,[321,115],[321,537]),
      path('run',90,[641,230],[641,812]),
      path('return',61,[641,812],[641,841],[757,841],[757,1040]),
      path('finish',81,[1068,114],[1068,812]),
      path('sprint',93,[820,557],[820,1040]),
      path('chalk',62,[1310,230],[1310,812]),
      path('sand',72,[1740,812],[1740,1040],[139,1040],[139,742]),
      path('players',64,[468,557],[468,1040]),
      path('boxes',60,[1192,812],[1192,1040]),
      path('chalkboard',62,[1611,557],[1611,700],[1740,700])
    ],
    sites:[site('A',139,1040,'Ligne des équipes','Team line'),site('B',1740,123,'Préau de contrôle','Control shelter')],
    flow:race(yard,...zig.slice(2,7))
  };
}

function carnival() {
  const ramp=[[117,245],[248,114],[472,114],[627,269],[778,269],[930,117],[1063,250],[1258,250],
    [1382,126],[1563,126],[1682,245],[1740,245]];
  return {
    landmarks:[
      block('tent','stacks',889,442,338,141),
      block('wheel','turbine',460,416,218,166),
      block('boxes','kiosk',1200,454,149,112),
      block('ball','turbine',1432,375,105,131),
      block('tower','stacks',259,496,92,220),
      block('cards','plinth',667,102,161,96),
      block('platform','plinth',1196,88,154,100),
      block('cubes','kiosk',346,913,156,98),
      block('ticket','kiosk',590,918,136,103),
      block('spring','turbine',1105,922,89,94),
      block('frost','plinth',1341,929,155,98),
      block('prize','kiosk',1635,904,118,111),
      block('pass','gate',1564,625,120,54),
      block('duck','kiosk',1450,633,85,93),
      block('hoop','turbine',1685,625,91,149)
    ],
    paths:[
      path('roller',73,...ramp),
      path('steps',76,[117,245],[117,720],[205,808],[538,808],[649,697],[1023,697],[1138,812],[1740,812]),
      path('valley',80,[117,380],[204,293],[302,293],[302,237],[349,190],[396,237],[396,114]),
      path('bigTop',94,[117,720],[314,720],[486,548],[1285,548],[1343,490],[1564,490],[1564,812]),
      path('wheel',65,[627,269],[627,548],[776,697]),
      path('orbit',75,[1063,250],[1093,280],[1093,548],[944,697]),
      path('bubbles',62,[1258,250],[1327,319],[1327,506]),
      path('climb',61,[1563,126],[1563,490],[1740,490],[1740,245]),
      path('arc',62,[1740,490],[1813,563],[1813,739],[1740,812],[1740,1040],[205,1040],[205,808]),
      path('dash',76,[820,697],[820,1040]),
      path('aim',65,[1138,812],[1185,859],[1185,1040]),
      path('train',63,[486,548],[650,712],[650,812],[1138,812]),
      path('banner',62,[1285,548],[1285,643],[1138,790],[1138,812]),
      path('ribbon',62,[472,808],[472,1040])
    ],
    sites:[site('A',117,380,'Escalier des confettis','Confetti steps'),site('B',1740,1040,'Réserve de lots','Prize store')],
    flow:race(circus,...ramp.slice(2,7))
  };
}

function greenRoom() {
  const cables=[[98,245],[262,245],[262,134],[471,134],[591,254],[725,254],[725,109],[930,109],
    [1055,234],[1361,234],[1468,127],[1665,127],[1665,245],[1740,245]];
  return {
    landmarks:[
      block('table','stacks',728,445,302,139),
      block('amp','turbine',457,398,112,175),
      block('meter','kiosk',1106,436,225,147),
      block('truss','turbine',1435,419,144,157),
      block('fan','stacks',233,420,179,164),
      block('dark','plinth',824,263,95,63),
      block('wall','plinth',1210,97,196,79),
      block('mixer','kiosk',267,641,237,85),
      block('plug','turbine',1633,653,89,135),
      block('curtain','stacks',366,920,271,101),
      block('case','kiosk',636,903,127,99),
      block('grille','plinth',1101,918,155,101),
      block('speaker','turbine',1298,923,78,101),
      block('pass','gate',1405,921,116,54),
      block('rack','stacks',1557,901,163,91)
    ],
    paths:[
      path('booth',63,...cables),
      path('wall',70,[98,245],[98,1040],[1740,1040],[1740,245]),
      path('curtain',72,[98,550],[548,550],[616,618],[852,618],[920,550],[1740,550]),
      path('light',64,[371,134],[371,550],[436,615],[436,738],[510,812]),
      path('side',62,[591,254],[546,299],[546,550]),
      path('right',66,[930,109],[930,550]),
      path('curb',64,[1361,234],[1320,275],[1320,550],[1449,679],[1449,812]),
      path('desk',60,[1665,245],[1587,323],[1587,550]),
      path('dance',88,[98,738],[436,738],[574,738],[648,812],[1740,812]),
      path('step',64,[648,812],[510,812],[542,844],[542,1040]),
      path('felt',95,[820,618],[820,1040]),
      path('card',63,[920,550],[920,678],[1054,812]),
      path('gate',73,[1405,812],[1405,1040]),
      path('bar',62,[1218,812],[1218,1040])
    ],
    sites:[site('A',98,738,'Coursive du son','Sound gallery'),site('B',1740,1040,'Loge de service','Service booth')],
    flow:race(basement,cables[2],cables[4],cables[6],cables[7],cables[9])
  };
}

// Roads, solids and signals have separate passes. Paint fixed details once
// and cache only the solid silhouette, so moving parts can still be drawn
// with the correct opacity when the player passes behind them.
const tau=2*Math.PI;
const ink='#121425',charcoal='#222638',iron='#455064',fog='#8292a2';
const gold='#fab64f',ivory='#ffdf98',red='#ff5944',sky='#73d7ff',white='#eafaff';
function noise(seed) {
  return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
}
function rect(c,x,y,w,h,color) {
  c.fillStyle=color;
  c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
}
function path2d(c,points) {
  c.beginPath();
  for(const [x,y] of points)c.lineTo(x,y);
}
function face(c,points,color) {
  path2d(c,points);c.fillStyle=color;c.fill();
}
function edge(c,points,color,w=2) {
  path2d(c,points);c.strokeStyle=color;c.lineWidth=w;c.stroke();
}
function disc(c,x,y,rx,ry,color,stroke,w=2) {
  c.beginPath();c.ellipse(x,y,rx,ry,0,0,tau);
  if(color){c.fillStyle=color;c.fill();}
  if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke();}
}
function grade(c,x,y,w,h,colors,horiz=false) {
  const gradient=c.createLinearGradient(x,y,x+(horiz?w:0),y+(horiz?0:h));
  colors.forEach((v,i)=>gradient.addColorStop(i/(colors.length-1),v));
  rect(c,x,y,w,h,gradient);
}
function light(c,x,y,r,color) {
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
  rect(c,x-r,y-r,r*2,r*2,g);
}
function frame(c,x,y,w,h,color) {
  rect(c,x-2,y-2,w+4,h+4,ink);rect(c,x,y,w,h,color);
  rect(c,x,y,w,2,'#ffffff6c');rect(c,x,y+h-3,w,3,'#10193287');
  for(const u of [x+3,x+w-5])for(const v of [y+3,y+h-6])rect(c,u,v,3,3,ink);
}
function floor(paint) {
  return (ctx,d,layout)=>{
    ctx.save();ctx.translate(0,FOOT);
    paint(ctx,d.worldW,d.worldH,layout);
    ctx.restore();
  };
}
function terrain(l) {
  return l.landmarks.filter(b=>b.kind==='plinth'&&!b.id.startsWith('outer-'));
}
function routes(c,l,layers,detail) {
  c.save();
  c.lineCap=c.lineJoin='round';
  for(const [v,color] of layers) {
    for(const p of l.paths)edge(c,p.points,color,p.width+v);
  }
  c.restore();
  for(const p of l.paths) {
    for(let i=1;i<p.points.length;i++) {
      const [x,y]=p.points[i-1],[u,v]=p.points[i];
      const length=Math.hypot(u-x,v-y);
      if(length<40)continue;
      c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));
      const margin=Math.min(17,length*.16);
      c.translate(margin,0);detail(length-2*margin,p.width/2,p.id);
      c.restore();
    }
  }
}
function solid(paint,animate) {
  const stores=new WeakMap();
  return (ctx,d,b,time,{player,reducedMotion}={})=>{
    if(b.kind==='plinth')return;
    let cache=stores.get(ctx);
    if(!cache) { cache=new Map();stores.set(ctx,cache); }
    const key=b.opened?'open':b.id,mid=Math.ceil(b.w/2)+68;
    let tile=cache.get(key);
    const doc=ctx.canvas?.ownerDocument;
    if(!tile && doc) {
      const sprite=doc.createElement('canvas');
      sprite.width=2*mid;sprite.height=361;
      const pen=sprite.getContext('2d');
      if(pen) {
        pen.translate(mid,300);
        paint(pen,b,b.w/2);
        tile=sprite;cache.set(key,tile);
      }
    }
    ctx.save();ctx.translate(b.x,b.y+FOOT+b.h/2);
    if(player && player.y<b.y && player.y>b.y-235 && Math.abs(player.x-b.x)<b.w/2+21)ctx.globalAlpha*=.35;
    if(!b.opened)disc(ctx,5,-5,b.w*.54,18,'#06071387');
    if(tile)ctx.drawImage(tile,-mid,-300);
    else paint(ctx,b,b.w/2);
    if(animate)animate(ctx,b,b.w/2,reducedMotion?0:time);
    ctx.restore();
  };
}
function stripes(c,x,y,w,h,color=gold) {
  rect(c,x,y,w,h,ink);
  for(let i=3;i<w-17;i+=18)face(c,[[x+i,y+h-2],[x+i+8,y+2],[x+i+16,y+2],[x+i+8,y+h-2]],color);
}
function stairs(c,span,rows,top,side) {
  for(let j=0;j<rows;j++) {
    rect(c,-span,-6*j-7,2*span,7,side);
    rect(c,-span,-6*j-7,2*span,2,top);
    span-=4;
  }
}
function specks(c,d,t,wind,speed,color) {
  for(let i=0;i<142;i++) {
    const x=(i*947+t*wind+d.worldW)%d.worldW,y=(i*379+t*speed+d.worldH*1000)%d.worldH;
    rect(c,x+3*Math.sin(t+i),y,2+i%4,2,color);
  }
}

function grille(c,x,y,w,h,top=iron,bottom=ink) {
  rect(c,x,y,w,h,bottom);
  for(let n=3;n<h-4;n+=7) {
    rect(c,x+3,y+n,w-6,4,top);
    rect(c,x+3,y+n,w-6,1,'#ffffff3b');
  }
}
function grid(c,x,y,w,h,pitch,tint,glint) {
  for(let u=x;u<x+w;u+=pitch) {
    rect(c,u,y,1,h,tint);rect(c,u+1,y,1,h,glint);
  }
  for(let v=y;v<y+h;v+=pitch) {
    rect(c,x,v,w,1,tint);rect(c,x,v+1,w,1,glint);
  }
}
function lamp(c,x,y,r,color) {
  light(c,x,y,r*4,color+'6e');disc(c,x,y,r,r,color);
  disc(c,x-r/3,y-r/3,r*.4,r*.35,'#ffffffe2');
}
function pilots(c,r,y,open,on,off=red) {
  for(const s of [-1,1])lamp(c,s*(r-8),y,5,open?on:off);
}
function grit(c,w,h,seed,count,a,b) {
  const rand=noise(seed);
  for(let i=0;i<count;i++) {
    const x=rand()*w,y=rand()*h;
    for(let n=0;n<6;n++)rect(c,x+rand()*39,y+rand()*10,2+rand()*6,1+rand()*2,n%2?a:b);
  }
}

// Station. The yellow tactile lines continue through the turns.
// The two arrows over the stairs point to opposite ends of the same loop.
const enamel='#eeeddf',chrome='#798489',tileGreen='#2b7569',lemon='#ffd044';
function ceramic(c,w,h,l) {
  grade(c,0,-FOOT,w,h,['#9daaaa','#b3bab7','#a1b0ae','#778887']);
  grid(c,0,-FOOT,w,h,38,'#52616980','#e9eee885');
  for(let i=0;i<32;i++) {
    const x=64+(i%8)*350,y=94+Math.floor(i/8)*409;
    light(c,x+60,y,167,'#fcfff652');
    for(let j=0;j<2;j++)rect(c,x,y+j*11,119,6,'#f3ffff50');
  }
  for(const b of terrain(l)) {
    const x=b.x-b.w/2,y=b.y-b.h/2;
    grille(c,x,y,b.w,b.h,chrome,'#394746');
    for(let i=0;i<b.w;i+=24)rect(c,x+i,y,4,b.h,'#465656');
  }
  routes(c,l,[[8,'#525e61'],[5,enamel],[0,'#c7cecb'],[-30,'#a67832'],[-35,lemon]],(n,r)=>{
    for(let x=3;x<n-13;x+=22) {
      rect(c,x,-r,1,2*r,'#4557666e');
      for(const y of [-7,0,7]) {
        rect(c,x+3,y,15,3,'#c89623');
        rect(c,x+2,y-1,15,2,'#ffec8b');
      }
    }
  });
  for(const [x,y] of [[490,550],[877,550],[820,812],[1740,812],[490,736],[211,550],[820,687]]) {
    rect(c,x-24,y-24,48,48,lemon);
    for(let i=-16;i<20;i+=8)for(let j=-16;j<20;j+=8) {
      rect(c,x+i-2,y+j,5,5,'#c78c21');rect(c,x+i-2,y+j-1,4,4,'#ffeb93');
    }
  }
  for(const s of [-1,1]) {
    const x=820+74*s;
    edge(c,[[x-15,766],[x,751],[x+15,766]],tileGreen,7);
    edge(c,[[x,787],[x,754]],tileGreen,7);
  }
}
function direction(c,x,y,s) {
  face(c,[[x+18*s,y],[x,y-16],[x,y-6],[x-17*s,y-6],[x-17*s,y+6],[x,y+6],[x,y+16]],ink);
}
function stationProp(c,b,r) {
  if(b.id==='pass') {
    if(!b.opened) {
      grade(c,-r,-76,2*r,72,[chrome,enamel,chrome]);
      grille(c,-r,-69,2*r,60,'#adb9b8',iron);
      stripes(c,-r,-14,2*r,13,lemon);
    }
    for(const s of [-1,1])frame(c,s*(r-8)-7,-82,14,80,chrome);
    pilots(c,r,-70,b.opened,'#4efea1');
    return;
  }
  if(b.id==='bench') {
    for(const s of [-1,1])frame(c,r*.72*s-6,-37,12,35,chrome);
    for(let i=0;i<4;i++) {
      const x=-r+i*r/2+3;
      grade(c,x,-70,r/2-6,31,['#bde6cf',tileGreen]);
      frame(c,x,-38,r/2-6,17,'#5fad90');
    }
    return;
  }
  if(b.id==='bins') {
    for(let j=0;j<3;j++) {
      const x=-r+j*r*2/3;
      frame(c,x+3,-75,r*2/3-6,74,'#adbabc');
      frame(c,x+9,-68,r*2/3-18,22,ink);
      rect(c,x+10,-41,r*2/3-20,7,[tileGreen,red,sky][j]);
    }
    return;
  }
  if(b.id==='machine') {
    frame(c,-r,-136,r*2,134,'#943f33');
    frame(c,-r+6,-130,r*2-12,65,enamel);
    for(let i=0;i<5;i++)for(let j=0;j<2;j++) {
      rect(c,-29+i*12,-120+j*26,8,15,[red,tileGreen,gold,iron,sky][(i+j)%5]);
      rect(c,-27+i*12,-124+j*26,4,4,chrome);
    }
    grille(c,-r+7,-25,r*2-14,21);frame(c,-r+9,-52,r*2-18,16,ink);
    lamp(c,r-13,-58,3,sky);return;
  }
  const h=b.id==='stairs'?186:b.id==='cabinet'?94:153;
  grade(c,-r,-h,2*r,h-4,['#b2bfc1',enamel,'#acb8b8']);
  grid(c,-r,-h,2*r,h-4,17,'#74848691','#ffffffc2');
  rect(c,-r,-28,2*r,10,tileGreen);rect(c,-r,-10,2*r,10,iron);
  frame(c,-r,-h,2*r,8,chrome);
  if(b.id==='stairs') {
    rect(c,-117,-157,234,157,iron);
    grade(c,-109,-147,218,148,['#fbfcee','#707878',ink]);
    for(let n=0;n<13;n++) {
      const u=108-n*4,y=-n*8;
      rect(c,-u,y-8,u*2,8,n>6?'#aab0a6':'#737f7c');
      rect(c,-u,y-8,u*2,2,enamel);
    }
    for(const s of [-1,1]) {
      edge(c,[[s*107,-24],[s*56,-125]],ink,8);
      edge(c,[[s*107,-26],[s*56,-127]],chrome,4);
      rect(c,s*109-7,-39,14,39,chrome);
    }
    frame(c,-97,-182,194,44,lemon);
    for(const s of [-1,1])direction(c,s*63,-160,s);
    // Eight is part of the in-world exit number. Draw it without a font.
    for(const y of [-168,-154])disc(c,0,y,11,8,null,ink,6);
  } else if(b.id==='map'||b.id==='warning') {
    frame(c,-r+13,-131,2*r-26,92,'#41595f');
    rect(c,-r+19,-125,2*r-38,80,enamel);
    if(b.id==='map') {
      edge(c,[[-66,-58],[-30,-93],[11,-93],[32,-113],[65,-113]],'#d84427',5);
      edge(c,[[-63,-107],[-44,-107],[4,-61],[60,-61]],tileGreen,5);
      edge(c,[[30,-115],[30,-55]],'#4e76b1',4);
      for(const [x,y] of [[-60,-64],[-20,-84],[11,-93],[30,-61],[55,-113]])disc(c,x,y,5,5,enamel,iron);
    } else {
      face(c,[[-33,-55],[0,-115],[33,-55]],lemon);
      rect(c,-4,-94,8,20,ink);rect(c,-4,-70,8,7,ink);
    }
  } else if(b.id==='cabinet') {
    for(const s of [-1,1]) {
      frame(c,s*30-27,-79,54,76,'#b1bcbb');
      grille(c,s*30-22,-34,44,24,chrome,iron);
      rect(c,s*15-3,-63,6,15,iron);
    }
  } else if(b.id==='lockers') {
    for(let i=0;i<3;i++)for(let j=0;j<4;j++) {
      const x=-r+7+i*38,y=-134+j*31;
      frame(c,x,y,34,27,'#bccbca');rect(c,x+22,y+6,7,4,tileGreen);
    }
  } else if(b.id==='panel'||b.id==='post') {
    frame(c,-r+5,-116,2*r-10,90,chrome);
    for(let y=-102;y<-54;y+=18)disc(c,0,y,6,6,y===-84?red:ink);
  } else {
    frame(c,-r+10,-130,2*r-20,126,iron);
    grade(c,-r+15,-126,2*r-30,122,[chrome,enamel,chrome],true);
    rect(c,-1,-126,2,122,iron);
  }
}
function litSigns(c,b,r,t) {
  if(b.id==='stairs'||b.id==='map') {
    const y=b.id==='stairs'?-181:-142;
    rect(c,-r*.55,y,r*1.1,4,white);
    light(c,0,y,65,'#feffeda1');
    if(b.id==='map')rect(c,-r*.8,-125,1.6*r,80,'rgba(40,85,79,'+(.11+.07*Math.sin(t*5))+')');
  }
}
function flicker(c,d,l,t,{reducedMotion}={}) {
  if(reducedMotion)t=0;
  for(let i=0;i<8;i++) {
    const x=132+i*379,y=778+48*Math.cos(t*1.2+i);
    light(c,x,y,105,'#fffada3d');
  }
}

// Worn office carpet crossed by the traces of removed partitions. The
// fluorescents are offset from the old partitions so the stains run across
// the passages instead of suggesting another collision boundary.
const aged='#b7a24f',straw='#efdf83',soil='#5c461f',plum='#302216';
function carpet(c,w,h,l) {
  const rand=noise(65);
  grade(c,0,-FOOT,w,h,['#867334','#a4904a','#967f3c','#716030']);
  grid(c,0,-FOOT,w,h,157,'#6d562971','#d6c47667');
  for(let j=0;j<320;j++) {
    const x=rand()*w,y=rand()*h;
    disc(c,x,y,8+rand()*74,5+rand()*29,'#53371326');
    for(let n=0;n<4;n++)disc(c,x+rand()*112-56,y+rand()*56-28,rand()*14,rand()*5,'#4e341c42');
  }
  routes(c,l,[[15,'#65461863'],[7,'#c7aa56'],[0,'#a89146']],(n,r)=>{
    for(let x=6;x<n-18;x+=9) {
      for(const s of [-1,1]) {
        rect(c,x,s*(r-5),3,3,'#43301866');
        rect(c,x+1,s*(r-6),3,1,'#ffec918e');
      }
    }
    for(let x=0;x<n-88;x+=153)light(c,x+55,0,124,'#fffa8a7a');
  });
  for(const b of terrain(l)) {
    const x=b.x-b.w*.5,y=b.y-b.h*.5;
    rect(c,x-4,y-4,b.w+8,b.h+8,soil);
    grade(c,x,y,b.w,b.h,[plum,'#120d09','#67542a']);
    if(b.id==='hole')continue;
    for(let i=3;i<b.w;i+=15) {
      rect(c,x+i,y,7,b.h,'#534126');rect(c,x+i,y,3,b.h,aged);
    }
  }
  grit(c,w,h,702,7417,'#7b642943','#f6e68040');
  for(const [x,y] of [[283,362],[742,758],[1042,807],[1185,609],[1411,182],[541,1006]]) {
    light(c,x,y,128,'#ffef9257');
    rect(c,x-60,y-15,120,31,'#ebe6a223');
    rect(c,x-58,y-12,115,7,'#fff7ab4c');rect(c,x-58,y+4,115,7,'#fff7ab4c');
  }
  const stain=[[916,778],[947,800],[1026,801],[1019,821],[1064,837],[945,833],[899,801],[845,810],[845,793]];
  face(c,stain,'#58401555');edge(c,stain,'#68482071',3);
}
function wallPaper(c,x,y,w,h,shade) {
  const rand=noise(w+h);
  grade(c,x,y,w,h,shade?[aged,'#957833',soil]:['#fff5b4',straw,'#cdb05f']);
  for(let j=0;j<w-15;j+=19) {
    rect(c,x+j,y,2,h,'#6e602d46');rect(c,x+j+3,y,2,h,'#fffdd464');
    for(let k=19;k<h;k+=31) {
      const px=x+j+10,py=y+k;
      edge(c,[[px-6,py-6],[px,py],[px+6,py-6]],'#5a50143e',3);
      edge(c,[[px-6,py],[px,py+6],[px+6,py]],'#5a50143e',2);
    }
    if(rand()>.74) {
      const damp=rand()*53;
      rect(c,x+j,y+h-damp,16,damp,'#87542b38');
    }
  }
  for(let i=0;i<6;i++) {
    const u=x+rand()*(w-8);
    rect(c,u,y,4,rand()*23,'#78532b38');
  }
  rect(c,x,y,w,8,'#6c5927');rect(c,x,y+7,w,4,'#efdc86');
  rect(c,x,y+h-14,w,14,soil);rect(c,x,y+h-14,w,3,'#a18343');
}
function labyrinthProp(c,b,r) {
  if(b.id==='pass') {
    for(const s of [-1,1])wallPaper(c,s*(r-8)-8,-127,16,128,false);
    if(!b.opened) {
      frame(c,-r+16,-107,2*r-32,106,'#a59668');
      grille(c,-r+21,-31,2*r-42,26,soil,plum);rect(c,24,-65,11,6,plum);
    }
    pilots(c,r,-91,b.opened,'#53ffad',gold);return;
  }
  const tall=['long','wire','end','void','right','corner'].includes(b.id);
  const h=tall?(b.id==='long'?160:177):b.id==='thin'?118:94;
  if(b.id==='void') {
    wallPaper(c,-r,-h,2*r,h,false);
    grade(c,-r+17,-h+32,2*r-34,h-32,[soil,plum,'#0e0904']);
    face(c,[[-r+17,-h+32],[-r+63,-h+65],[-r+63,-28],[-r+17,0]],'#8f742f');
    face(c,[[r-17,-h+32],[r-52,-h+65],[r-52,-28],[r-17,0]],'#65511e');
    face(c,[[-r+17,0],[-r+63,-28],[r-52,-28],[r-17,0]],'#70582a');
    rect(c,-17,-h+62,44,4,'#dcd49f');
    rect(c,-12,-h+72,29,2,'#766a3d');
    for(let i=0;i<5;i++) {
      const x=-r+22+i*5,y=-h+38+i*4;
      edge(c,[[x,y],[x,-6-i*3]],'#54361865',2);
    }
    return;
  }
  const shade=b.id==='end'||b.id==='vent';
  wallPaper(c,-r,-h,2*r,h,shade);
  if(r>85) {
    wallPaper(c,-r,-h,40,h,true);
    wallPaper(c,-r+40,-h,40,h,false);
    rect(c,-r+80,-h+11,8,h-12,'#20150540');
  }
  if(b.id==='right') {
    rect(c,-28,-h+23,54,29,soil);
    grille(c,-24,-h+26,45,24,aged,plum);
    edge(c,[[10,-h+49],[27,-h+76],[6,-h+93],[21,-52],[12,-42]],plum,4);
    edge(c,[[10,-h+49],[13,-h+83],[37,-h+105],[20,-94]],soil,2);
  }
  if(['long','corner','archive'].includes(b.id)) {
    const w=Math.min(r,125);
    rect(c,-w/2,-h+2,w,15,soil);
    rect(c,-w/2+3,-h+4,w-6,10,'#fffdeb');
    light(c,0,-h+6,99,'#fff9a7af');
    rect(c,r-37,-34,19,12,'#9b8b51');
    for(const s of [28,33])rect(c,r-s,-31,3,7,plum);
  } else if(['gap','duct','vent'].includes(b.id)) {
    grille(c,-r+14,-79,2*r-28,51,'#8e8045',plum);
  } else if(b.id==='wire') {
    edge(c,[[-26,-h],[0,-106],[3,-55],[-15,-21],[24,-1]],'#2f251a',4);
    frame(c,-31,-98,62,43,soil);rect(c,-24,-92,48,31,'#221811');
  }
}
function staticNoise(c,b,r,t) {
  if(b.id==='void') {
    const v=Math.floor(t*13)%26;
    rect(c,-30,-112+v*3,63,2,'#efe1911a');
    rect(c,-20,-114+v*3,19,1,'#efe19173');
  }
  if(b.id==='wire') {
    for(let i=0;i<17;i++) {
      const x=Math.sin(47*i+Math.floor(t*9))*18;
      rect(c,x,-91+i*1.6,6,2,'#deddb474');
    }
  }
}
function fluorescent(c,d,l,t,{reducedMotion}={}) {
  if(reducedMotion)t=0;
  const dim=.064+.049*Math.sin(t*2.7);
  rect(c,0,0,d.worldW,d.worldH,'rgba(61,41,12,'+dim+')');
  for(let i=0;i<11;i++) {
    const x=412+(i%6)*360,y=560+Math.floor(i/6)*495;
    light(c,x,y,234,'#ffef7730');
  }
  specks(c,d,t,-15,6,'#fff4c871');
}

// In the frozen atrium every red surface is cut into different triangular
// planes. Keep the floor white and reserve black for structural supports.
const blood='#d51227',wine='#760822',coral='#ff3947',slate='#94adbf';
function ice(c,w,h,l) {
  grade(c,0,-FOOT,w,h,['#a4bacd','#dce9f0','#c1d5e0','#bbcbd7']);
  for(let i=0;i<h;i+=174)for(let j=0;j<w;j+=206) {
    face(c,[[j,i],[j+206,i+174],[j,i+174]],'#f7fbff36');
    edge(c,[[j,i],[j+206,i],[j+206,i+174]],'#7793ae54',2);
  }
  for(const b of terrain(l)) {
    const x=b.x-b.w/2,y=b.y-b.h/2;
    grade(c,x,y,b.w,b.h,[slate,ink]);
    face(c,[[x,y],[x+b.w,y],[x+b.w,y+b.h]],'#faffff97');
    edge(c,[[x,y+b.h],[x+b.w,y],[x+b.w,y+b.h]],white,6);
  }
  for(const b of l.landmarks) {
    if(b.id.startsWith('outer-')||b.kind==='plinth')continue;
    const x=b.x-b.w/2,y=b.y+b.h/2;
    face(c,[[x,y-3],[x+b.w,y-3],[x+b.w-160,y+91],[x-83,y+59]],'#43647d35');
  }
  routes(c,l,[[13,'#819aad6e'],[4,slate],[0,'#fbfeff']],(n,r)=>{
    for(let x=0;x<n-29;x+=81) {
      face(c,[[x,-r+3],[x+24,-r+3],[x+4,-r+16]],'#adc2d5a5');
      edge(c,[[x+22,-r+8],[x,r-2]],'#a4bbcf72',2);
    }
  });
  for(const [x,y,angle] of [[432,698,-.41],[947,776,.29],[716,139,.56],[1245,665,-.42]]) {
    c.save();c.translate(x,y);c.rotate(angle);
    face(c,[[-121,-2],[138,-8],[138,7]],'#d300243e');
    edge(c,[[-171,0],[103,0]],blood,3);
    for(let j=0;j<3;j++)face(c,[[106+j*17,0],[96+j*16,9],[96+j*16,-9]],coral);
    c.restore();
  }
}
function splinter(c,x,y,dx,dy,size,hot) {
  const top=[x+dx,y+dy],left=[x-size,y+4],right=[x+size,y-8];
  const spine=[x+dx*.17+size*.22,y+dy*.39],base=[x+size*.14,y+16];
  face(c,[top,left,spine],hot?coral:'#fafdff');
  face(c,[top,right,spine],hot?blood:'#98b1c6');
  face(c,[left,base,spine],hot?'#be0927':'#bdcfdd');
  face(c,[right,base,spine],hot?wine:'#8197ab');
  edge(c,[left,top,spine],hot?'#ff8b89':white,2);
}
function mirrorProp(c,b,r) {
  if(b.id==='pass') {
    for(const s of [-1,1]) {
      const x=s*(r-8);
      rect(c,x-8,-101,16,100,ink);rect(c,x-6,-99,4,94,slate);
      if(!b.opened) {
        face(c,[[x,-80],[0,-63],[0,-8],[x,-8]],s===1?blood:coral);
        face(c,[[x,-80],[0,-63],[x,-8]],s===1?wine:blood);
      }
    }
    pilots(c,r,-92,b.opened,sky);return;
  }
  if(b.id==='tower') {
    face(c,[[-r,-4],[-r+31,-176],[r,-176],[r-18,-4]],ink);
    face(c,[[-r+9,-21],[-r+41,-165],[r-11,-165],[r-25,-21]],'#f6fbfb');
    for(let i=0;i<6;i++) {
      const x=-r+42+i*37;
      face(c,[[x,-164],[x+34,-164],[x-11,-24],[x-30,-24]],i%2?'#c5d8e6':'#b1cadb');
    }
    const breakPoint=[6,-84];
    for(const p of [[-89,-37],[-79,-148],[90,-125],[97,-35],[26,-164]]) {
      const mid=[p[0]*.37,p[1]*.32-62];
      edge(c,[breakPoint,mid,[mid[0]-14,mid[1]+4],p],'#f4fcff',4);
    }
    splinter(c,-8,-38,75,-130,47,true);
    splinter(c,-65,-29,-24,-81,26,true);
    splinter(c,72,-26,45,-67,22,false);
    rect(c,-r,-10,r*2-15,8,ink);return;
  }
  if(b.id==='glass'||b.id==='hinge') {
    const h=b.id==='glass'?76:106;
    face(c,[[-r,-h],[r-12,-h],[r,-7],[-r+14,-7]],'#eafeff');
    face(c,[[-r,-h],[r-12,-h],[-r+14,-7]],'#a7c7d7');
    face(c,[[r-46,-h],[r-27,-h],[-r+44,-7],[-r+19,-7]],'#fff');
    edge(c,[[-r,-h],[-r+14,-7],[r,-7],[r-12,-h],[-r,-h]],ink,5);
    splinter(c,-r*.51,-22,35,-40,19,true);
    return;
  }
  const high=b.id==='prism'||b.id==='shard',h=high?144:b.id==='panel'?74:110;
  face(c,[[-r,-7],[r*.3,-24],[r,-9],[r*.67,3],[-r*.67,3]],ink);
  splinter(c,-r*.35,-24,-r*.49,-h*.67,r*.42,false);
  splinter(c,0,-24,r*.34,-h,r*.49,b.id!=='split'&&b.id!=='rail');
  splinter(c,r*.45,-23,r*.59,-h*.42,r*.45,b.id!=='prism');
  if(high)splinter(c,6,-23,-r*.22,-h*.52,r*.35,true);
}
function pieces(c,b,r,t) {
  if(!['tower','shard','prism','split'].includes(b.id))return;
  for(let i=0;i<6;i++) {
    const x=Math.cos(i*9.1)*(r+14),y=(b.id==='split'?-90:-127)+Math.sin(i*3.1+t*.66)*10-i*7;
    face(c,[[x,y],[x+13,y-14],[x+9,y+3]],i%3?blood:ink);
    face(c,[[x,y],[x+13,y-14],[x+7,y-1]],i%3?coral:slate);
  }
}
function slow(c,d,l,t,{reducedMotion}={}) {
  if(reducedMotion)t=0;
  for(let i=0;i<46;i++) {
    const x=(i*173+Math.sin(t*.8+i)*23+d.worldW)%d.worldW;
    const y=(i*303+t*12)%d.worldH;
    face(c,[[x,y],[x+4,y-8],[x+7,y]],i%3?'#7a8a9c8c':'#d7003679');
  }
}

// A night crossing. The gangways run with the planks of the upper deck,
// across the bow and around two dark skylights. Keep water at the edges.
const brass='#e3ae5a',navy='#1b2a46',copper='#986037',oak='#af7349',hull='#efe1bc';
function timber(c,w,h,l) {
  const rand=noise(389);
  grade(c,0,-FOOT,w,h,['#143350','#23647a','#1a4461']);
  for(let n=0;n<2180;n++) {
    const x=rand()*w,y=rand()*h;
    rect(c,x,y,rand()*37+3,2,n%2?'#80d9e062':'#0d283d70');
  }
  const rail=[[26,204],[172,45],[w-40,45],[w-40,h-65],[41,h-65],[26,204]];
  c.save();path2d(c,rail);c.clip();
  rect(c,0,0,w,h,'#4e342d');
  for(let i=0;i<h;i+=25)for(let j=-i%4*58;j<w;j+=211) {
    const color=['#784637','#865440','#956145','#925845'][Math.floor(rand()*4)];
    rect(c,j,i,209,23,color);rect(c,j,i,209,2,'#d491566c');
    for(let k=0;k<8;k++)rect(c,j+rand()*172,i+rand()*22,rand()*41,1,'#481c204f');
    for(const n of [4,201])rect(c,j+n,i+9,4,4,'#522e20');
  }
  c.restore();
  edge(c,rail,navy,14);edge(c,rail,brass,5);
  for(let i=204;i<h-70;i+=31)rect(c,21+i*.01,i,13,8,hull);
  for(const b of terrain(l)) {
    const x=b.x-b.w*.5,y=b.y-b.h*.5;
    frame(c,x,y,b.w,b.h,navy);
    grade(c,x+6,y+6,b.w-12,b.h-12,['#15324a','#446b78','#3c5a6e']);
    for(let i=8;i<b.w-34;i+=34) {
      edge(c,[[x+i+8,y+b.h-15],[x+i+24,y+12]],'#addde63f',6);
      rect(c,x+i,y,6,b.h,brass);rect(c,x+i+4,y,4,b.h,navy);
    }
    rect(c,x,y+b.h*.5,b.w,5,navy);
  }
  routes(c,l,[[14,'#4a2d28'],[10,brass],[3,'#65412f'],[0,'#bf8656']],(n,r)=>{
    for(let y=-r+11;y<r-4;y+=14) {
      rect(c,0,y,n,2,'#713c2e94');
      rect(c,0,y+2,n,1,'#ffd891ba');
    }
    for(let j=7;j<n-3;j+=63) {
      rect(c,j,-r,2,r*2,'#5831208a');
      for(const s of [-1,1])rect(c,j-5,(r-6)*s-2,4,4,'#442e25');
    }
  });
  // An inlaid carpet on the promenade, with three bands of brass.
  const runner=[[611,733],[820,733],[1012,733]];
  edge(c,runner,navy,43);edge(c,runner,brass,37);edge(c,runner,'#7f2935',31);
  for(let x=622;x<1010;x+=27)edge(c,[[x,733],[x+7,727],[x+14,733],[x+7,739],[x,733]],brass);
}
function wheel(c,x,y,r) {
  disc(c,x,y,r,r,'#5e3a23',brass,5);
  disc(c,x,y,r*.76,r*.76,navy,copper,4);
  for(let i=0;i<8;i++) {
    const a=i*tau/8;
    edge(c,[[x,y],[x+1.23*r*Math.cos(a),y+1.23*r*Math.sin(a)]],brass,4);
  }
  disc(c,x,y,r*.26,r*.26,hull,copper,3);
}
function porthole(c,x,y,r) {
  disc(c,x,y,r,r,navy,brass,5);
  disc(c,x,y,r-5,r-5,'#397082',ink,3);
  edge(c,[[x-r*.62,y+r*.24],[x,y-r*.61]],'#99dee1',3);
  for(let i=0;i<6;i++) {
    const a=tau*i/6;
    rect(c,x+r*Math.cos(a)-1,y+r*Math.sin(a)-1,3,3,copper);
  }
}
function shipProp(c,b,r) {
  if(b.id==='pass') {
    for(const s of [-1,1]) {
      frame(c,s*(r-8)-7,-127,14,126,navy);
      rect(c,s*(r-8)-6,-13,13,10,brass);
    }
    if(!b.opened) {
      frame(c,-r+15,-113,r*2-30,111,'#6d202c');
      wheel(c,0,-44,23);
      for(let j=0;j<9;j++)disc(c,-24+j*6,-94,2,2,hull);
    }
    pilots(c,r,-108,b.opened,sky);
    return;
  }
  if(b.id==='bridge') {
    // Bridge wings, inset bridge windows, lower observation gallery.
    frame(c,-r+28,-122,r*2-56,114,hull);
    rect(c,-r+30,-28,r*2-60,18,'#8e3137');
    for(let i=-2;i<=2;i++)porthole(c,i*49,-56,16);
    face(c,[[-r,-166],[r,-166],[r-22,-94],[-r+22,-94]],navy);
    for(let i=-3;i<=3;i++) {
      const x=i*42;
      grade(c,x-18,-153,36,44,['#f8bc62','#7c5145','#263950']);
      face(c,[[x+2,-151],[x+14,-151],[x-11,-112],[x-16,-112]],'#ffd49089');
      rect(c,x-17,-122,34,3,navy);
    }
    frame(c,-r,-169,r*2,9,hull);rect(c,-r,-161,r*2,3,brass);
    frame(c,-r+12,-108,r*2-24,12,hull);rect(c,-r+12,-103,r*2-24,4,brass);
    edge(c,[[-115,-169],[0,-181],[120,-169]],navy,3);
    rect(c,-3,-188,6,23,copper);
    lamp(c,-r+27,-102,6,red);lamp(c,r-27,-102,6,'#73fabb');
    stairs(c,r-20,3,hull,navy);
    return;
  }
  if(b.id==='stack') {
    grade(c,-r+6,-165,2*r-12,156,['#78301f','#e37845','#582727'],true);
    for(const y of [-164,-124,-115,-37,-16]) {
      frame(c,-r+2,y,2*r-4,9,navy);
      rect(c,-r+5,y,2*r-10,2,brass);
    }
    disc(c,0,-167,r-5,10,ink,navy,8);
    for(let i=-10;i<=10;i+=20)rect(c,i,-151,3,146,brass);
    for(let i=-145;i<0;i+=13)rect(c,-9,i,21,3,hull);
    return;
  }
  if(b.id==='boat') {
    for(const s of [-1,1]) {
      const x=s*(r-10);
      edge(c,[[x,-1],[x,-109],[s*57,-127],[s*57,-72]],navy,9);
      edge(c,[[x,-1],[x,-109],[s*57,-127]],brass,3);
      rect(c,s*57,-124,2,54,hull);
    }
    face(c,[[-r,-85],[r,-85],[r-17,-48],[r-47,-24],[-r+47,-24],[-r+17,-48]],'#ae3c29');
    face(c,[[-r,-85],[r,-85],[r-13,-58],[-r+13,-58]],hull);
    disc(c,0,-85,r,10,copper,hull,3);
    for(let j=-2;j<=2;j++)rect(c,j*29-4,-91,8,14,brass);
    return;
  }
  if(b.id==='cases'||b.id==='boxes') {
    for(let j=0;j<3;j++) {
      const x=(j-1)*r*.53,y=j===1?-82:-45;
      frame(c,x-r*.44,y,r*.89,41,j===0?'#523331':oak);
      for(const s of [-1,1])rect(c,x+s*r*.29-3,y,6,41,brass);
      frame(c,x-7,y+12,14,8,brass);
    }
    return;
  }
  if(b.id==='rope'||b.id==='winch') {
    frame(c,-r+4,-28,r*2-8,25,navy);
    for(let j=0;j<5;j++)disc(c,0,-34-j*6,r-8,9,copper,ivory,3);
    wheel(c,0,b.id==='rope'?-89:-56,r*.56);
    return;
  }
  if(b.id==='pipe') {
    grade(c,-24,-113,48,110,[copper,hull,copper],true);
    disc(c,0,-108,r-5,31,'#951d20',hull,7);
    disc(c,0,-108,r-14,21,'#571726');
    frame(c,-r,-16,r*2,14,navy);
    return;
  }
  const h=b.id==='door'?151:93;
  frame(c,-r,-h,r*2,h-2,hull);
  for(const y of [-16,-h+6])rect(c,-r,y,r*2,10,navy);
  if(b.id==='door') {
    frame(c,-43,-h+17,86,h-23,'#722532');porthole(c,0,-99,23);wheel(c,0,-41,18);
  } else for(let j=-1;j<2;j++)porthole(c,j*61,-49,21);
}
function flag(c,b,r,t) {
  if(b.id==='bridge') {
    const v=5*Math.sin(2*t);
    face(c,[[2,-188],[24,-185+v],[61,-180-v],[28,-170+v],[2,-169]],'#bf3135');
    edge(c,[[2,-215],[22,-214+v],[40,-216-v*.4]],hull,3);
  } else if(b.id==='stack') {
    for(let j=0;j<4;j++) {
      const v=(t*14+j*16)%64;
      disc(c,-v*.46,-183-v,8+v*.45,7+v*.29,'rgba(61,62,81,'+(.35-v*.005)+')');
    }
  }
}
function mist(c,d,l,t,{reducedMotion}={}) {
  if(reducedMotion)t=0;
  specks(c,d,t,46,-7,'#fff6bb75');
  for(let i=0;i<16;i++)light(c,(i*466+t*24)%d.worldW,232+i*81,137,'#badcef23');
}

// A school sports yard. The cameras all face a bare tree silhouetted above
// the line. The red and green lenses are physical bulbs on the signal mast.
const mint='#30b4a5',pink='#ee5975',rose='#ff9da0',cream='#fff0cd',sun='#ffce55',bark='#694430';
function sand(c,w,h,l) {
  const rand=noise(942);
  grade(c,0,-FOOT,w,h,['#b97752','#ce975e','#daaa76','#c18753']);
  for(let i=0;i<552;i++) {
    const x=rand()*w,y=rand()*h;
    disc(c,x,y,rand()*56+11,rand()*18+4,i%2?'#f0ca872c':'#86401f20');
  }
  for(const b of terrain(l)) {
    const x=b.x-b.w/2,y=b.y-b.h/2;
    if(b.id==='cloud') {
      rect(c,x,y,b.w,b.h,'#71baca');
      for(let j=-1;j<=1;j++)disc(c,b.x+j*27,b.y+8-j*j*3,26,j?18:30,cream);
      continue;
    }
    frame(c,x,y,b.w,b.h,b.id==='pit'?mint:pink);
    rect(c,x+8,y+7,b.w-16,b.h-13,'#986744');
    rect(c,x+8,y+17,b.w-16,b.h-23,'#edc586');
    for(let j=0;j<38;j++)rect(c,x+12+rand()*(b.w-26),y+17+rand()*(b.h-27),6,3,'#a47147');
  }
  routes(c,l,[[11,'#aa654838'],[6,cream],[0,'#e1b276']],(n,r)=>{
    for(let x=4;x<n-13;x+=65) {
      rect(c,x,r-8,12,8,'#fff2c981');
      rect(c,x,-r,12,8,'#fff2c981');
    }
  });
  grit(c,w,h,628,4355,'#cab18a55','#a46c364b');
  for(const y of [588,780]) {
    rect(c,424,y,757,6,cream);rect(c,424,y+8,757,3,cream);
  }
  for(let j=0;j<8;j++) {
    const x=467+j*95;
    for(let y=608;y<782;y+=34)rect(c,x,y,3,19,'#fff6d2b2');
  }
  // Faded chalk diagrams in the side playground.
  for(const x of [1800,2073,2402]) {
    edge(c,[[x,1407],[x+60,1353],[x+120,1407],[x,1407]],cream,4);
    disc(c,x+60,1389,61,44,null,cream,4);
  }
}
function branch(c,x,y,length,angle,gauge,depth,rand) {
  const x2=x+Math.sin(angle)*length,y2=y-Math.cos(angle)*length;
  face(c,[[x-gauge,y],[x+gauge,y],[x2+gauge*.62,y2],[x2-gauge*.68,y2]],bark);
  edge(c,[[x-gauge*.65,y],[x2-gauge*.54,y2]],'#a67947',Math.max(1,gauge*.3));
  if(depth>0) {
    branch(c,x2,y2,length*(.63+rand()*.16),angle-.31-rand()*.61,gauge*.65,depth-1,rand);
    branch(c,x2,y2,length*(.66+rand()*.14),angle+.22+rand()*.51,gauge*.63,depth-1,rand);
  }
}
function clouds(c,r,h) {
  rect(c,-r,-h,r*2,h,'#75c2cf');
  for(const s of [-1,1]) {
    disc(c,s*r*.56,-h+39,r*.32,15,cream);
    disc(c,s*r*.61,-h+29,r*.17,18,cream);
  }
  rect(c,-r,-15,r*2,16,mint);
}
function schoolProp(c,b,r) {
  if(b.id==='pass') {
    if(!b.opened) {
      for(let i=0;i<7;i++) {
        const x=-r+i*r*2/7;
        rect(c,x,-73,2*r/7-2,73,i%2?mint:pink);
        face(c,[[x,-73],[x+r/7,-85],[x+2*r/7-2,-73]],i%2?mint:pink);
      }
      rect(c,-r,-52,r*2,9,cream);rect(c,-r,-19,r*2,8,cream);
    }
    for(const s of [-1,1])frame(c,s*(r-8)-7,-94,14,93,mint);
    pilots(c,r,-85,b.opened,'#53ffad');
    return;
  }
  if(b.id==='tree') {
    const rand=noise(3212);
    c.scale(.83,.85);
    disc(c,0,-7,r,20,'#a57542');
    for(let j=0;j<17;j++) {
      const x=rand()*r*2-r,y=rand()*28-18;
      rect(c,x,y,6,3,'#855539');rect(c,x+1,y-2,4,2,'#edba72');
    }
    face(c,[[-72,0],[-32,-16],[-13,-69],[-23,-111],[14,-116],[20,-63],[16,-29],[68,-3],[9,-7],[-28,-2]],bark);
    face(c,[[-49,-5],[-25,-15],[-9,-52],[-14,-79],[-1,-65],[-9,-25]],'#ae764a');
    edge(c,[[3,-8],[9,-32],[6,-77],[10,-114]],'#452e27',5);
    branch(c,-3,-67,55,-1.03,13,4,rand);
    branch(c,4,-83,51,.93,12,4,rand);
    branch(c,-4,-99,45,-.12,12,4,rand);
    for(let j=0;j<6;j++)rect(c,-17+j*6,-47,6,10,j%2?rose:cream);
    return;
  }
  if(b.id==='lights') {
    frame(c,-8,-101,16,96,'#828783');frame(c,-r,-13,2*r,12,'#666764');
    frame(c,-34,-166,68,119,ink);
    for(const y of [-137,-80])disc(c,0,y,22,22,'#25131e',iron,4);
    return;
  }
  if(b.id==='booth') {
    clouds(c,r,171);
    for(let j=0;j<8;j++) {
      const x=-r+j*18,y=-19*j;
      rect(c,x,y-18,18,20-y,j%2?pink:rose);rect(c,x,y-20,18,5,cream);
    }
    rect(c,15,-149,94,149,pink);
    rect(c,27,-133,70,83,mint);
    frame(c,38,-118,48,47,ink);
    disc(c,62,-94,16,15,'#2c4958',fog,3);
    disc(c,57,-97,5,5,white);
    rect(c,12,-158,101,12,cream);
    for(let i=0;i<3;i++)rect(c,39+i*19,-34,11,34,rose);
    return;
  }
  if(b.id==='window') {
    clouds(c,r,151);frame(c,-r+12,-92,2*r-24,68,pink);
    rect(c,-r+22,-81,2*r-44,46,ink);
    for(const x of [-23,0,23])rect(c,x-3,-82,6,47,mint);return;
  }
  if(b.id==='blocks') {
    for(const [x,y,color] of [[-33,-35,mint],[33,-35,pink],[0,-84,sun]]) {
      rect(c,x-31,y-27,62,56,color);rect(c,x-31,y-27,62,6,cream);
      disc(c,x,y,17,17,null,cream,5);
    }
    return;
  }
  if(['horn','cam','buzzer'].includes(b.id)) {
    const h=b.id==='cam'?121:78;
    frame(c,-7,-h,14,h,chrome);frame(c,-r+1,-13,2*r-2,12,mint);
    if(b.id==='horn') {
      face(c,[[-41,-109],[17,-83],[17,-65],[-41,-39]],cream);
      disc(c,-40,-74,15,35,pink,cream,5);frame(c,15,-88,24,28,mint);
    } else {
      frame(c,-r+2,-h-21,2*r-4,41,cream);
      disc(c,0,-h,17,16,iron,ink,4);lamp(c,4,-h,7,red);
    }
    return;
  }
  const h=b.id==='house'?73:109;
  rect(c,-r,-h,2*r,h,cream);
  face(c,[[-r-4,-h],[0,-h-48],[r+4,-h]],pink);
  edge(c,[[-r-4,-h],[0,-h-48],[r+4,-h]],rose,7);
  rect(c,-28,-h+14,56,h-14,mint);
  for(const s of [-1,1]) {
    const x=s*r*.62;
    frame(c,x-22,-h+17,44,37,'#76bfca');
    rect(c,x-2,-h+17,4,37,cream);rect(c,x-22,-h+33,44,4,cream);
  }
}
function stop(c,b,r,t) {
  if(b.id==='lights') {
    const go=t%6>3.5;
    lamp(c,0,go?-80:-137,18,go?'#36f8a5':red);
  }
}
function dust(c,d,l,t,{reducedMotion}={}) {
  if(reducedMotion)t=0;
  specks(c,d,t,42,19,'#fff6bb99');
}

// A ribbon of glossy tiles suspended above a starry blue void. The pegs at
// each end of the hoop and the ferris wheel stay still during rotation.
const azure='#2364ea',grape='#753298',candy='#f1367b',melon='#f7433d',lime='#7fd843';
const sweets=[azure,candy,sun,lime,melon,'#59edf3'];
function star(c,x,y,r,tint) {
  const shape=[];
  for(let i=0;i<10;i++) {
    const a=tau*i/10,rad=i%2?r*.49:r;
    shape.push([x+rad*Math.sin(a),y-rad*Math.cos(a)]);
  }
  face(c,shape,tint);
}
function tiles(c,w,h,l) {
  const rand=noise(739);
  grade(c,0,-FOOT,w,h,['#18317a','#3e65a5','#54347d','#28215e']);
  for(let y=-FOOT;y<h;y+=74)for(let x=0;x<w;x+=74) {
    if((x+y+FOOT)%148)rect(c,x,y,74,74,'#b893f12e');
    if(rand()>.74)star(c,x+37,y+37,8+rand()*11,'#aba8f757');
  }
  for(const b of terrain(l)) {
    const x=b.x-b.w*.5,y=b.y-b.h*.5;
    rect(c,x,y,b.w,b.h,grape);
    for(let i=0;i<6;i++)rect(c,x+i*b.w/6,y,b.w/6,b.h-15,sweets[i]);
    rect(c,x,y+12,b.w,8,cream);
    star(c,b.x,b.y,30,cream);
  }
  routes(c,l,[[21,'#2b1d68'],[14,'#dc317c'],[9,cream],[0,'#83cef0']],(n,r,id)=>{
    const main=['roller','bigTop','dash'].includes(id);
    for(let x=0,j=0;x<n-23;x+=24,j++) {
      const hue=main?sweets[j%sweets.length]:j%2?'#689ada':'#93ceeb';
      rect(c,x,-r,24,r*2,hue);
      rect(c,x,j%2?-r:0,24,r,'#faf9ef45');
      rect(c,x+1,-r+3,22,3,'#ffffff82');
      rect(c,x,r-4,24,4,'#0b265d52');
      if(j%2===0) {
        disc(c,x+9,r+6,3,3,sun);
        disc(c,x+9,-r-6,3,3,sun);
      }
    }
  });
  for(const [x,y] of [[414,798],[1262,789],[675,393],[1060,295],[918,863]]) {
    star(c,x,y,31,'#fee87d7f');star(c,x,y,17,'#ffffcd94');
  }
}
function cube(c,x,y,side,color,shape) {
  const s=side*.5;
  face(c,[[x-s,y-s],[x-s+9,y-s-9],[x+s+10,y-s-9],[x+s+10,y+s-10],[x+s,y+s]],grape);
  face(c,[[x-s,y-s],[x-s+9,y-s-9],[x+s+10,y-s-9],[x+s,y-s]],cream);
  rect(c,x-s,y-s,side,side,color);
  rect(c,x-s+4,y-s+4,side-8,side-8,cream);
  rect(c,x-s+8,y-s+8,side-16,side-16,color);
  if(shape===0)star(c,x,y,s*.71,cream);
  if(shape===1)disc(c,x,y,s*.47,s*.47,null,cream,6);
  if(shape===2)face(c,[[x-s*.57,y+s*.42],[x,y-s*.57],[x+s*.57,y+s*.42]],cream);
}
function orb(c,x,y,r,color) {
  disc(c,x,y,r,r,color,grape,3);
  disc(c,x,y,r-7,r-7,null,'#ffffff60',3);
  disc(c,x-r*.4,y-r*.45,r*.22,r*.16,cream);
}
function cone(c,r,base,h,bands,a,b) {
  face(c,[[-r,base],[0,base-h],[r,base]],b);
  for(let i=0;i<bands;i++) {
    const x=-r+i*2*r/bands;
    if(i%2===0)face(c,[[x,base],[0,base-h],[x+2*r/bands,base]],a);
    const color=i%2?b:a;
    disc(c,x+r/bands,base,r/bands,13,color);
    disc(c,x+r/bands,base+2,4,4,sun);
  }
}
function showProp(c,b,r) {
  if(b.id==='pass') {
    for(const s of [-1,1]) {
      const x=s*(r-8);
      rect(c,x-7,-87,14,87,cream);
      for(let y=-72;y<-4;y+=19)face(c,[[x-7,y],[x+7,y-7],[x+7,y+1],[x-7,y+8]],melon);
      orb(c,x,-91,13,b.opened?lime:candy);
    }
    if(!b.opened) {
      rect(c,-r+12,-65,2*r-24,53,grape);
      for(let i=-1;i<=1;i++)star(c,i*31,-40,15,sun);
    }
    return;
  }
  if(b.id==='tent') {
    // Layer alternating canvas, a dark entry and a pair of swags.
    const wall=r-28;
    for(let i=0;i<11;i++)rect(c,-wall+i*wall*2/11,-111,wall*2/11+1,108,i%2?cream:melon);
    face(c,[[-83,-5],[-42,-90],[0,-108],[42,-90],[83,-5]],'#321948');
    face(c,[[-89,-7],[-65,-49],[0,-104],[-81,-104],[-91,-71],[-72,-50],[-111,-6]],'#b41e58');
    face(c,[[89,-7],[65,-49],[0,-104],[81,-104],[91,-71],[72,-50],[111,-6]],'#b41e58');
    for(const s of [-1,1]) {
      rect(c,s*77-13,-58,26,10,sun);
      edge(c,[[s*148,-105],[s*166,-3]],cream,4);
      rect(c,s*166-4,-20,8,18,sun);
    }
    rect(c,-r+9,-10,r*2-18,11,sun);
    cone(c,r,-104,66,11,melon,cream);
    star(c,0,-164,23,sun);
    disc(c,0,-89,29,25,grape,sun,5);star(c,0,-89,21,cream);
    return;
  }
  if(b.id==='wheel') {
    edge(c,[[-r*.67,-10],[0,-103],[r*.67,-10]],grape,29);
    edge(c,[[-r*.67,-10],[0,-103],[r*.67,-10]],sun,14);
    rect(c,-r+6,-17,2*r-12,16,grape);rect(c,-r+6,-15,2*r-12,6,candy);
    return;
  }
  if(b.id==='boxes') {
    cube(c,-34,-34,63,azure,2);cube(c,34,-34,63,melon,1);cube(c,-4,-99,66,lime,0);
  } else if(b.id==='cubes') {
    cube(c,33,-39,70,candy,2);cube(c,-38,-36,65,azure,0);
  } else if(b.id==='ball') {
    orb(c,0,-55,r,melon);
    star(c,8,-51,28,cream);
    cone(c,42,-94,56,7,sun,azure);
  } else if(b.id==='tower') {
    cube(c,-4,-42,79,grape,2);cube(c,-6,-124,71,candy,1);
    cone(c,r,-166,49,7,azure,sun);
  } else if(b.id==='duck') {
    disc(c,0,-28,r,24,sun,grape,3);orb(c,20,-55,24,sun);
    face(c,[[37,-49],[59,-52],[40,-39]],melon);
    disc(c,26,-60,4,5,ink);
    disc(c,-9,-27,r*.45,11,'#ffb642');
  } else if(b.id==='spring') {
    for(let j=0;j<5;j++)disc(c,0,-22-j*10,26,10,null,sweets[j],6);
    orb(c,0,-74,26,azure);cube(c,0,-20,35,candy,0);
  } else if(b.id==='hoop') {
    rect(c,-9,-47,18,46,melon);
    disc(c,0,-77,r-6,51,null,cream,15);disc(c,0,-77,r-6,51,null,candy,8);
    star(c,0,-128,18,sun);
  } else {
    const ticket=b.id==='ticket';
    rect(c,-r+8,-85,2*r-16,84,ticket?azure:candy);
    rect(c,-r+17,-74,2*r-34,44,grape);
    for(const s of [-1,1])rect(c,s*(r-8)-5,-83,10,82,sun);
    rect(c,-r,-38,2*r,10,cream);
    cone(c,r,-88,36,9,ticket?pink:mint,cream);
    if(ticket) {
      for(let i=-1;i<=1;i++)rect(c,i*29-9,-58,18,19,sweets[i+2]);
    } else for(let j=-1;j<=1;j++)orb(c,j*24,-49,12,sweets[j+1]);
    star(c,0,-17,14,sun);
  }
}
function spin(c,b,r,t) {
  if(b.id==='tent') {
    for(let i=0;i<11;i++) {
      const x=-r+(i+.5)*2*r/11;
      lamp(c,x,-101,4,(Math.floor(t*4)+i)%4===0?'#fffff8':sun);
    }
  } else if(b.id==='wheel') {
    c.translate(0,-103);c.scale(.83,.83);
    disc(c,0,0,r-24,r-24,null,grape,14);
    disc(c,0,0,r-24,r-24,null,cream,7);
    disc(c,0,0,r-44,r-44,null,candy,6);
    for(let i=0;i<10;i++) {
      const a=i*tau/10+t*.29,x=Math.sin(a)*(r-24),y=Math.cos(a)*(r-24);
      edge(c,[[0,0],[x,y]],sun,4);
      disc(c,x,y,5,5,cream);
      edge(c,[[x-14,y+16],[x,y],[x+14,y+16]],cream,3);
      rect(c,x-15,y+12,30,16,sweets[i%6]);rect(c,x-15,y+12,30,3,cream);
    }
    disc(c,0,0,22,22,azure,sun,4);star(c,0,0,18,cream);
  }
}
function confetti(c,d,l,t,{reducedMotion}={}) {
  if(reducedMotion)t=0;
  for(let i=0;i<173;i++) {
    const x=(i*711+t*22)%d.worldW,y=(i*389+t*37)%d.worldH;
    rect(c,x+7*Math.sin(t+i),y,6,3+Math.sin(4*t+i)*2,sweets[i%6]);
  }
}

// A basement booth. Violet light bounces off the floor, while one low
// tungsten fixture makes the green felt stand out between the two monitors.
const acid='#acfa91',violet='#995bd2',oxide='#713d35',amber='#ff793c';
function club(c,w,h,l) {
  const rand=noise(112);
  grade(c,0,-FOOT,w,h,['#110f1b','#2d2234','#201b2b','#241920']);
  grid(c,0,-FOOT,w,h,86,'#131322','#54384b');
  for(let i=0;i<653;i++) {
    const x=rand()*w,y=rand()*h;
    for(let j=0;j<7;j++)rect(c,x-27+j*7,y+rand()*4,6,2,'#ac627336');
  }
  for(const b of terrain(l)) {
    const x=b.x-b.w*.5,y=b.y-b.h*.5;
    frame(c,x,y,b.w,b.h,iron);
    grille(c,x+3,y+3,b.w-6,b.h-6,'#3f2a40','#110e1a');
    for(let j=6;j<b.w-3;j+=12)rect(c,x+j,y,2,b.h,'#110e1a');
  }
  routes(c,l,[[14,'#0f0b18'],[8,'#875043'],[3,ink],[0,'#453540']],(n,r)=>{
    for(let x=1;x<n-8;x+=25) {
      rect(c,x,-r,2,r*2,'#2b1c29');
      for(const s of [-1,1]) {
        rect(c,x+6,s*(r-7),3,3,'#876962');
        rect(c,x+10,s*(r-7),4,2,'#251321');
      }
    }
    for(let x=11;x<n-34;x+=107) {
      rect(c,x,-r+4,22,3,'#cb734f');rect(c,x,r-6,22,3,'#a469ac');
    }
  });
  grit(c,w,h,112,3331,'#4e324366','#110d1f87');
  for(const [x,y] of [[942,698],[158,420],[1315,268],[1868,907],[2172,387],[2571,1480]]) {
    light(c,x,y,234,'#9b56cd66');
    for(let j=0;j<24;j++)rect(c,x+rand()*128-64,y+rand()*48-19,rand()*42,2,'#e693f420');
  }
  for(const [x,y,s] of [[457,482,1],[1106,510,-1]]) {
    for(let j=0;j<3;j++) {
      edge(c,[[x+35*j,y],[x+35*j,y+114],[x+s*149+25*j,y+238],[x+s*149+25*j,902]],'#120d1b',7);
      edge(c,[[x+35*j,y],[x+35*j,y+114],[x+s*149+25*j,y+238],[x+s*149+25*j,902]],j%2?oxide:iron,2);
    }
  }
  light(c,728,550,237,'#f9935255');
}
function woofer(c,x,y,r) {
  disc(c,x,y,r,r,ink,iron,4);
  disc(c,x,y,r*.79,r*.79,charcoal,oxide,5);
  disc(c,x,y,r*.52,r*.52,iron,ink,4);
  disc(c,x,y,r*.31,r*.31,ink);
  edge(c,[[x-r*.71,y],[x-r*.54,y-r*.44],[x-r*.11,y-r*.71]],'#a4909282',3);
}
function dial(c,x,y,r) {
  disc(c,x,y,r,r,'#242327',ink,3);
  edge(c,[[x-1,y],[x+3,y-r+2]],amber,3);
}
function soundProp(c,b,r) {
  if(b.id==='pass') {
    for(const s of [-1,1])frame(c,s*(r-8)-8,-88,16,86,oxide);
    if(!b.opened) {
      for(const s of [-1,1]) {
        edge(c,[[-r+8,-47+26*s],[r-8,-47-26*s]],ink,11);
        for(let i=-4;i<=4;i++)disc(c,i*10,-47-i*5*s,7,4,null,oxide,3);
      }
      frame(c,-11,-55,22,24,amber);rect(c,-2,-50,4,12,ink);
    }
    pilots(c,r,-74,b.opened,acid);return;
  }
  if(b.id==='table') {
    // Two suspended cords and a low fixture over a worn green felt.
    for(const s of [-1,1]) {
      frame(c,s*116-12,-48,24,45,oxide);
      rect(c,s*112-5,-43,10,41,'#392329');
      edge(c,[[s*72,-199],[s*31,-169]],ink,4);
    }
    face(c,[[-34,-168],[34,-168],[54,-148],[-54,-148]],oxide);
    rect(c,-53,-148,106,7,'#ffc177');
    face(c,[[-45,-140],[45,-140],[134,-67],[-134,-67]],'#ffd67521');
    frame(c,-r,-58,r*2,26,'#522c28');
    const rail=[[-r,-58],[-r+32,-121],[r-32,-121],[r,-58],[-r,-58]];
    face(c,rail,'#2b5344');edge(c,rail,ink,10);edge(c,rail,'#99523b',6);
    edge(c,[[-124,-69],[-107,-110],[107,-110],[124,-69],[-124,-69]],'#d59c6b',2);
    frame(c,-57,-109,114,37,'#192423');
    for(let i=0;i<6;i++) {
      frame(c,-51+i*17,-103,13,25,i%3===0?red:'#9cbed4');
      rect(c,-50+i*17,-82,11,5,gold);
    }
    for(const s of [-1,1]) {
      rect(c,s*84-11,-97,22,21,'#d7c69a');rect(c,s*84-8,-93,15,12,'#713e34');
      for(let i=0;i<3;i++)rect(c,s*120+i*6-7,-48,3,7,amber);
    }
    return;
  }
  if(b.id==='meter') {
    frame(c,-r,-149,r*2,132,'#42313a');
    frame(c,-r+12,-135,r*2-24,84,'#122421');
    grid(c,-r+15,-131,2*r-30,77,13,'#273425','#213029');
    for(let j=-3;j<=3;j++)dial(c,j*25,-36,8);
    frame(c,-r+10,-16,r*2-20,13,oxide);
    return;
  }
  if(b.id==='amp'||b.id==='speaker') {
    const h=b.id==='amp'?164:108;
    frame(c,-r,-h,2*r,h-2,'#382a37');
    for(let i=0;i<7;i++)rect(c,-r+6+i*(2*r-13)/7,-h+6,3,h-14,ink);
    woofer(c,0,-h*.31,r*.79);woofer(c,0,-h*.78,r*.53);
    return;
  }
  if(b.id==='fan') {
    frame(c,-r,-159,r*2,156,'#433442');disc(c,0,-82,67,67,ink,iron,4);
    return;
  }
  if(b.id==='truss'||b.id==='plug') {
    const h=b.id==='truss'?173:112;
    for(const s of [-1,1]) {
      const x=s*(r-9);
      frame(c,x-6,-h,12,h-2,iron);
      for(let j=0;j<3;j++)edge(c,[[x,-h/3*j-4],[-x,-h/3*(j+1)]],oxide,6);
    }
    frame(c,-r,-h-4,r*2,11,iron);
    for(const s of [-1,1]) {
      disc(c,s*r*.41,-h+18,r*.36,r*.34,ink,oxide,6);
      lamp(c,s*r*.41,-h+18,r*.19,s===1?amber:violet);
    }
    return;
  }
  if(b.id==='curtain') {
    frame(c,-r,-99,r*2,96,ink);
    for(const s of [-1,1])for(let i=0;i<6;i++) {
      const x=(r-9-i*19)*s;
      grade(c,x-10,-93,20,90,['#3d121c','#913042','#4d1523'],true);
    }
    rect(c,-r,-99,r*2,7,oxide);lamp(c,0,-95,6,amber);
    return;
  }
  if(b.id==='case') {
    frame(c,-r,-71,2*r,69,charcoal);
    rect(c,-r,-42,r*2,7,iron);
    for(const s of [-1,1])frame(c,s*r*.58-6,-50,12,23,oxide);
    frame(c,-20,-79,40,9,iron);
  } else {
    frame(c,-r,-78,r*2,75,'#3b2b32');
    const n=Math.floor(r/11);
    for(let j=0;j<n;j++) {
      const x=-r+14+j*(r*2-26)/(n-1);
      rect(c,x-3,-48,6,36,ink);
      rect(c,x-7,-36+10*Math.sin(x),14,6,fog);
      dial(c,x,-61,7);
    }
  }
}
function beat(c,b,r,t) {
  if(b.id==='meter') {
    for(let j=0;j<23;j++) {
      const v=Math.floor(3+2*Math.cos(j+t*4)+2*Math.sin(j*3+t*6));
      for(let i=0;i<=v;i++)rect(c,-89+j*8,-66-i*8,6,6,i>5?amber:acid);
    }
  } else if(b.id==='table') {
    light(c,0,-141,83,'#ff9b5267');
    light(c,0,-91,57+9*Math.sin(t*7),'#fff8bd52');
  } else if(b.id==='fan') {
    c.translate(0,-82);
    for(let i=0;i<5;i++) {
      c.save();c.rotate(t*.9+i*tau/5);
      face(c,[[7,7],[30,-15],[56,-9],[59,13],[25,23]],iron);
      c.restore();
    }
    disc(c,0,0,14,14,ink,oxide,4);
    for(let y=-48;y<=48;y+=16)rect(c,-51,y,102,4,'#15141cc9');
  }
}
function smoke(c,d,l,t,{reducedMotion}={}) {
  if(reducedMotion)t=0;
  for(let i=0;i<49;i++) {
    const x=(d.worldW+i*457+12*t)%d.worldW,y=(d.worldH*1000+i*273-t*8)%d.worldH;
    light(c,x,y,66+24*Math.sin(i+t*.57),'#ba8bcd1f');
  }
}

export default {
  [subway]: {
    plan:underpass,ground:floor(ceramic),prop:solid(stationProp,litSigns),air:flicker,
    brief:'La ligne de guidage jaune dessine deux boucles sous les néons. Depuis le croisement aux flèches vertes, longer les bancs puis revenir vers le plan mural et le grand escalier. Les dalles à plots signalent les embranchements. À l’ouest, une rampe étroite contourne le rideau métallique par le côté de l’ascenseur.',
    sprites:{
      stairs:'Escalier de la sortie 8. Faïence ivoire à listel vert, marches gris perle entre mains courantes qui convergent vers la lumière. Au linteau, panneau jaune avec un huit noir et deux flèches opposées.',
      map:'Plan mural du métro. Large caisson vitré sur mur carrelé, tracés rouge, bleu et vert qui se croisent, pastilles rondes aux correspondances et tube blanc au sommet. Isoler le reflet intermittent.',
      lockers:'Consignes automatiques. Douze casiers en métal gris clair répartis sur quatre rangées, fentes de verrouillage vertes à droite et plinthe anthracite sous le carrelage.',
      panel:'Boîte de contrôle. Grand panneau vertical en acier bleuté, trois petits boutons ronds alignés dont seul celui du milieu est rouge. Listel vert visible de chaque côté.',
      warning:'Avis de sécurité. Panneau sous verre sur fond de faïence, signe triangulaire jaune centré avec point d’exclamation sombre, bord interne blanc cassé.',
      lift:'Ascenseur du passage. Baie étroite à deux portes d’acier brossé, mince joint médian noir, tableau de pierre grise et bande de carreaux verts de part et d’autre.',
      pass:'Rideau de maintenance. Fermé, volets à lames grises, bord inférieur hachuré jaune et noir et feux rouges. Ouvert, retirer le rideau et garder les deux rails à voyants verts.',
      post:'Montant de commande. Pilier étroit de carreaux clairs, coffret d’acier au centre et trois boutons superposés, touche rouge à mi-hauteur.',
      bins:'Îlot de tri. Trois réceptacles gris perle à bouche rectangulaire noire, liserés vert, rouge et bleu sous les ouvertures et fixations visibles aux coins.',
      machine:'Distributeur de boissons. Corps rouge brique, vitrine blanche avec deux rangées de flacons de couleur, petit témoin bleu, trappe de retrait et grille à la base.',
      bench:'Sièges de quai. Quatre petites coques en dégradé de vert d’eau, assises séparées par un joint sombre et deux pieds courts en acier.',
      cabinet:'Armoire technique. Deux battants gris rivetés, poignées verticales au centre et ouïes horizontales au bas de chaque porte, petite baie de faïence en arrière-plan.'
    }
  },
  [rooms]: {
    plan:liminal,ground:floor(carpet),prop:solid(labyrinthProp,staticNoise),air:fluorescent,
    brief:'Les anciens rails de cloison ont laissé dans la moquette deux lignes de trous qui s’arrêtent devant les décrochements. À chaque angle, opposer le papier peint jauni sous les tubes à la profondeur noire de la salle suivante. La porte basse au sud donne sur les archives. Le couloir du pilier étroit la contourne.',
    sprites:{
      long:'Grande cloison. Papier peint paille à doubles chevrons verticaux, montant en saillie à gauche et auréoles brunes au ras de la plinthe. Tube blafard en haut, prise presque au sol à droite.',
      end:'Tranche de mur. Pan étroit privé de lumière, frise de chevrons répétée dans des tons moutarde, traces de colle brune et plinthe sombre.',
      void:'Pièce sans fond. Cadre tapissé de jaune pâle, deux retours de cloison en perspective et sol brun se perdant dans une pièce presque noire. Un néon minuscule au loin, parasites horizontaux sur calque séparé.',
      right:'Ventilation arrachée. Haute cloison claire à chevrons, bouche à lamelles près du plafond, deux fils brun foncé qui pendent en zigzag devant le papier peint.',
      corner:'Retour éclairé. Deux pans de cloison à bandeaux crème, avancée sombre sur le côté gauche, plafonnier qui jaunit les motifs et prise à deux trous près de la plinthe.',
      wire:'Interphone débranché. Colonne étroite de papier jaune strié, boîtier encastré et câble noir tombant en biais au sol. Séparer le bruit de l’écran brun.',
      thin:'Bout de partition. Cloison courte à chevrons ternis, bande sombre en haut et plinthe de bois au pied, coulures brunes irrégulières.',
      vent:'Bouche de retour. Grand évent horizontal sale, fines rangées de lamelles vert olive dans une cloison de papier ocre, base sombre et retombée carrée en bout.',
      archive:'Mur des archives. Long bandeau de papier peint moisi, éclairage fluorescent au centre, prise en bas à droite et retour de cloison en relief sur la gauche.',
      pass:'Porte du couloir. Fermée, battant beige à poignée noire et grille basse entre des montants à témoins ambrés. Ouverte, conserver les jambages tapissés et passer les témoins au vert.',
      pillar:'Pilier de séparation. Tranche de cloison verticale, trois bandes de motifs pâles, taches qui remontent depuis la plinthe brune et corniche jaunie.',
      gap:'Grille des archives. Large bande de lames brunes sur fond noir encastrée au ras du sol, papier crème gondolé aux deux extrémités.',
      duct:'Conduit de reprise. Base rectangulaire de papier jauni, angle en retrait dans l’ombre à gauche et large fente grillagée occupant presque toute la largeur.'
    }
  },
  [glass]: {
    plan:freeze,ground:floor(ice),prop:solid(mirrorProp,pieces),air:slow,
    brief:'Les lignes de fuite de l’atrium blanc coupent les passerelles en diagonale. Les pans de verre projettent de longues ombres froides vers le sud-ouest. Au droit de la grande vitre brisée, suspendre des fragments écarlates au-dessus du sol. Bifurquer au prisme de droite pour rejoindre la sortie derrière le rideau rouge.',
    sprites:{
      shard:'Éclats en suspension. Éventail de lames triangulaires écarlates et de verre blanc sur un petit socle noir, bords rose pâle. Isoler les esquilles qui flottent au sommet.',
      tower:'Verrière en rupture. Baie panoramique inclinée sur cadre d’encre noire, rainures blanches et fêlure ramifiée au centre. Grand éclat rouge en diagonale, petits fragments détachés sur un autre calque.',
      cut:'Rupture du couloir. Trois pointes inégales de verre dépoli et de cristal rouge en faisceau sur une semelle de métal noir facettée.',
      prism:'Prisme latéral. Pointe centrale rouge entourée de facettes blanc bleuté, petits éclats mobiles au-dessus de la cime et base noire très mince.',
      split:'Bifurcation de verre. Deux lames froides transparentes et une pointe rouge inclinée vers la droite. Insister sur les arêtes blanches et les esquilles détachées.',
      hinge:'Vitre du seuil. Haut panneau de verre bleuté dans un cadre noir oblique, reflet blanc continu et morceau de cristal rouge au pied gauche.',
      pass:'Écran de cristal. Fermé, deux plaques rouges à facettes asymétriques jointes entre des poteaux noirs à voyants rouges. Ouvert, face centrale transparente et balises latérales bleues.',
      rail:'Contrefort du seuil. Petit groupe de prismes en verre blanc et bleu acier, unique arête rouge au flanc droit et socle noir à arêtes nettes.',
      blade:'Lame du retour. Grande pointe rouge vif et éclat court bordeaux entre deux facettes pâles, appui polygonal sombre au sol.',
      glass:'Panneau couché. Large plaque de verre bleu glacier penchée sur un châssis noir, bande blanche oblique à droite et éclat rouge près du bord inférieur.',
      panel:'Débris du virage. Faisceau bas de verre en éventail, deux facettes rouge carmin, une blanche, petite lèvre d’acier noir à la base.'
    }
  },
  [liner]: {
    plan:upperDeck,ground:floor(timber),prop:solid(shipProp,flag),air:mist,
    brief:'La promenade en teck dessine une pointe à la proue et deux diagonales devant la timonerie. Un tapis grenat incrusté de losanges passe entre les verrières basses et les hublots de la passerelle. À tribord, la coursive extérieure longe les bossoirs avant de contourner le sas à neuf voyants.',
    sprites:{
      bridge:'Timonerie de nuit. Passerelle ivoire à cinq hublots de laiton, sept vitres de veille ambrées inclinées, feux rouge et vert aux extrémités. Isoler le fanion rouge du mât central.',
      stack:'Cheminée du paquebot. Fût orange sombre cerclé de bleu marine, échelle frontale de laiton et bouche noire en ellipse. Fumée grise entraînée vers la gauche sur calque séparé.',
      boat:'Canot des passagers. Coque rouge et crème à bord ovale, cinq petits bancs clairs transversaux et deux bossoirs en acier bleu à filins couleur ivoire.',
      cases:'Malles de première classe. Trois bagages rectangulaires en cuir brun et bois de miel, renforts verticaux de laiton et serrures noires bordées d’or.',
      rope:'Roue de manœuvre. Grand volant de gouvernail à huit rayons sur fond bleu, plusieurs tours de corde blonde à sa base sur un support sombre.',
      pass:'Sas aux neuf lampes. Fermé, porte grenat à volant de cuivre et neuf points lumineux sous le linteau. Ouvert, seuls subsistent les montants marine à balises cyan et embases de laiton.',
      winch:'Treuil de tribord. Petite roue de cuivre doré, bobine de cordage ocre à spires serrées et pied bas d’acier laqué marine.',
      door:'Porte étanche. Baie ivoire à panneau rouge foncé, hublot bleu à gros boulons dorés et roue de verrouillage à huit branches.',
      pipe:'Prise d’air. Manche cylindrique en laiton brossé ouverte en pavillon, intérieur bordeaux à rebord crème, fixation courte bleu marine au sol.',
      boxes:'Bagages de cale. Malles de bois superposées en triangle, coins sombres renforcés et deux larges sangles dorées de part et d’autre de la poignée.',
      porthole:'Coursive vitrée. Cloison basse crème entre deux bandes de bleu nuit, trois hublots à cercles de cuivre et reflet turquoise en biais sur le verre.'
    }
  },
  [yard]: {
    plan:chalkLanes,ground:floor(sand),prop:solid(schoolProp,stop),air:dust,
    brief:'Deux lignes doubles de craie traversent le sable tassé de la cour. Suivre les couloirs jusqu’au feu bicolore au pied de l’arbre nu. Les façades latérales alternent ciel peint et petites maisons pastel. À gauche, contourner la barrière par l’allée qui passe entre la caméra et les marches roses.',
    sprites:{
      tree:'Arbre de la cour. Tronc torsadé à racines apparentes, ruban rose et crème, ramure sèche en fourches anguleuses sur fond transparent et petites pierres sur la butte.',
      lights:'Signal de départ. Haut feu anthracite sur pied d’acier, lentilles superposées à anneaux gris. Séparer les éclats rouge en haut et vert en bas.',
      booth:'Cabine de surveillance. Volée de marches roses contre un ciel peint de nuages crème, objectif de verre sombre encastré dans une lucarne turquoise.',
      window:'Fenêtre de contrôle. Grand rectangle noir à trois barres vert d’eau, cadre rose vif et deux nuages blancs au-dessus de la baie.',
      school:'École du fond. Façade crème à deux fenêtres quadrillées, porte menthe et toit triangulaire rose à arêtes claires.',
      cam:'Caméra sur pied. Boîtier rectangulaire ivoire à œil de verre noir, voyant rouge, longue tige d’acier sur socle turquoise.',
      pass:'Portillon de la cour. Fermé, palis à pointes roses et menthe entre deux traverses claires, lampes rouges. Ouvert, retirer la palissade entre les potelets à feux verts.',
      buzzer:'Capteur de passage. Petit œil rouge sur bloc crème, large bague anthracite et support court posé sur une embase turquoise.',
      blocks:'Plots de départ. Trois cubes rose, vert d’eau et jaune empilés, cercles crème sur leurs faces et liserés clairs au sommet.',
      horn:'Haut-parleur. Grand cône blanc cassé à pavillon rose orienté à gauche, moteur turquoise et pied de métal sur base allongée.',
      house:'Maison du préau. Façade basse de couleur vanille, fronton rose clair et porte turquoise entre deux petites fenêtres à croisillons.'
    }
  },
  [circus]: {
    plan:carnival,ground:floor(tiles),prop:solid(showProp,spin),air:confetti,
    brief:'Les pistes de carreaux multicolores du chapiteau courent au-dessus du damier étoilé. Deux rampes bleues divergent sous la grande roue puis se rejoignent près du guichet. La suite de cubes et de ballons entraîne le regard vers l’est où une boucle extérieure dépasse le rideau aux trois étoiles.',
    sprites:{
      tent:'Chapiteau des étoiles. Large toile rouge et crème à bord festonné, rideaux noués sur un fond prune, étoiles au sommet et sur le médaillon central. Isoler la guirlande lumineuse.',
      wheel:'Grande roue. Double cercle blanc et rose sur chevalet jaune et violet, dix nacelles de couleurs vives et étoile au moyeu. Isoler la roue et maintenir les nacelles horizontales.',
      boxes:'Pyramide des formes. Deux cubes bleu et rouge à triangle et cercle blancs, cube vert étoilé au sommet, tranches violettes et reflets crème.',
      ball:'Balle en équilibre. Grande sphère rouge brillante à étoile blanche et petit chapeau conique rayé de bleu et de jaune.',
      tower:'Tour de jeu. Deux grands cubes violet et rose superposés, formes géométriques claires et toit pointu à festons bleus et or.',
      cubes:'Jeux de piste. Deux cubes côte à côte, étoile crème sur bleu et triangle blanc sur rose, coins brillants et tranches mauves.',
      ticket:'Guichet des billets. Échoppe bleue à toit rose et crème, trois tickets colorés sur le comptoir et étoile jaune sur le soubassement.',
      spring:'Jouet à ressort. Boule de laque bleue sur cinq spires multicolores, petite boîte rose avec étoile au premier plan.',
      prize:'Stand des lots. Comptoir rose bordé de jaune, trois balles luisantes sous un auvent rayé menthe et crème, étoile en façade.',
      pass:'Rideau aux étoiles. Fermé, panneau violet à trois étoiles dorées entre des mâts rayés de rouge et de crème. Ouvert, garder les mâts et remplacer les boules roses par des vertes.',
      duck:'Canard de fête. Petit jouet de caoutchouc jaune, gros bec orange en triangle et aile ambrée, ombre mauve au bord inférieur.',
      hoop:'Cerceau d’adresse. Anneau ovale blanc à filet rose, étoile d’or en haut et pied rouge sur une courte base.'
    }
  },
  [basement]: {
    plan:greenRoom,ground:floor(club),prop:solid(soundProp,beat),air:smoke,
    brief:'Le câble de l’enceinte et celui du vumètre descendent en biais de chaque côté de la piste. Une suspension de cuivre éclaire le tapis vert et les six cartouches. Les autres sources violettes restent en contre-jour. Au sud-est, le passage le long de la grille de ventilation permet de contourner la chaîne.',
    sprites:{
      table:'Table du club. Plateau de feutre vert sombre à filet doré, présentoir de six cartouches rouges et bleues, deux cartes et deux pieds de bois. Isoler le halo ambré de la lampe suspendue.',
      amp:'Enceinte de scène. Colonne noir violacé à deux haut-parleurs superposés de diamètres différents, anneaux couleur rouille et reflets étroits sur les membranes.',
      meter:'Vumètre du club. Écran horizontal quadrillé à fond vert noir, sept potentiomètres et socle rouillé. Animer les barres vert pâle à pointes orange sur une couche distincte.',
      truss:'Portique de scène. Grande structure à montants d’acier gris et traverses croisées couleur rouille, deux projecteurs ronds violet et orange.',
      fan:'Ventilation du local. Gros ventilateur rond dans un caisson de tôle prune, cinq pales tournantes derrière des barreaux horizontaux fixes.',
      mixer:'Table de mixage. Long boîtier anthracite à boutons ronds repérés d’orange, curseurs métalliques clairs à des hauteurs variées.',
      plug:'Potence des éclairages. Support court à croisillons métalliques et deux petits spots à lumière orange et violette sous la traverse.',
      curtain:'Accès aux loges. Larges rideaux bordeaux à plis sombres entrouverts sur le noir, tringle de cuivre et lampe orange au-dessus de la fente.',
      case:'Mallette rigide. Caisse graphite à poignée supérieure, bande centrale d’acier et deux fermoirs brunis à rivets noirs.',
      speaker:'Retour de scène. Petite enceinte de bois sombre, deux membranes grises enchâssées dans des cercles de métal rouillé.',
      pass:'Chaînes de la réserve. Fermées, deux chaînes rouillées croisées en X et cadenas orange au centre, signaux rouges. Ouvertes, garder les deux poteaux à témoins vert pâle.',
      rack:'Régie de réserve. Console compacte couleur lie de vin, boutons noirs à index orange et petites poignées de curseur argentées.'
    }
  }
};
