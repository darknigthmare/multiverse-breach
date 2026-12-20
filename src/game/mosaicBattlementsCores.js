// Seven original street networks for the public quarter. Paths and relay
// targets use player coordinates. The artwork is anchored at the feet.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

const dust='Counter-Strike',mercy='Left 4 Dead',forts='Team Fortress 2';
const acid='Unreal',arena='Unreal Tournament',rankin='Unreal Tournament 2004',sera='Gears of War';
const race=(key,...points)=>run(...STREET_ROUTES[key].slice(3),...points);

function souk() {
  const turn=[[95,254],[223,254],[372,105],[545,105],[641,201],[641,287],[800,287],
    [937,150],[1091,150],[1206,265],[1350,265],[1466,149],[1582,149],[1678,245],[1740,245]];
  return {
    landmarks:[
      block('arcade','stacks',860,439,280,149),
      block('dome','stacks',537,411,179,168),
      block('terrace','kiosk',1176,427,174,157),
      block('mill','turbine',1450,416,107,176),
      block('awning','kiosk',311,432,134,154),
      block('pottery','turbine',751,128,92,104),
      block('sand','plinth',1227,105,143,135),
      block('shade','plinth',1627,428,116,227),
      block('parapet','plinth',207,633,213,93),
      block('tunnel','stacks',96,434,73,202),
      block('pass','gate',183,439,94,58),
      block('well','turbine',250,920,133,117),
      block('shutters','kiosk',545,916,232,96),
      block('rug','kiosk',1187,921,202,92),
      block('vault','stacks',1547,902,206,92)
    ],
    paths:[
      path('shade',70,...turn),
      path('tunnel',70,[183,254],[183,554],[406,554],[406,715],[362,759],[132,759],[132,1040]),
      path('ramp',60,[95,254],[44,305],[44,560],[183,554]),
      path('arcades',86,[406,554],[686,554],[786,654],[886,654],[986,554],[1306,554],[1367,615],[1740,615]),
      path('north',66,[372,105],[372,208],[412,248],[412,554]),
      path('carpets',60,[641,287],[677,323],[677,554],[527,704],[527,810]),
      path('kiln',57,[1091,150],[1046,195],[1046,554]),
      path('basin',62,[1350,265],[1331,284],[1331,579],[1331,810]),
      path('market',78,[362,759],[458,810],[1740,810],[1740,245]),
      path('ribbon',58,[820,654],[820,1040]),
      path('steps',76,[132,1040],[1740,1040],[1740,810]),
      path('east',64,[986,554],[986,695],[1101,810]),
      path('water',55,[362,759],[362,1040]),
      path('dunes',61,[1331,810],[1385,864],[1385,1040])
    ],
    sites:[site('A',95,254,'Puits de lumière','Light well'),site('B',1740,615,'Marché aux étoffes','Cloth market')],
    flow:race(dust,turn[2],turn[4],turn[6],turn[8],turn[10])
  };
}

function rooftop() {
  const beacons=[[141,245],[307,245],[409,143],[536,143],[623,230],[760,230],[847,143],
    [1002,143],[1113,254],[1232,254],[1365,121],[1593,121],[1717,245],[1740,245]];
  return {
    landmarks:[
      block('helicopter','stacks',846,447,395,146),
      block('aerial','turbine',492,409,121,174),
      block('stairs','kiosk',1181,441,147,118),
      block('tank','turbine',294,387,128,167),
      block('westWell','plinth',250,655,107,86),
      block('trolley','kiosk',724,115,98,63),
      block('sky','plinth',935,25,1870,50),
      block('eastWell','plinth',1592,345,115,91),
      block('signal','turbine',1462,663,93,97),
      block('pass','gate',1583,647,112,54),
      block('fans','stacks',1694,640,91,184),
      block('gurney','kiosk',476,917,247,95),
      block('duct','plinth',1159,916,192,103),
      block('garage','stacks',1426,913,188,106),
      block('flue','turbine',1654,928,85,80)
    ],
    paths:[
      path('lights',65,...beacons),
      path('perimeter',73,[141,245],[141,1040],[1740,1040],[1740,812],[1820,732],[1820,325],[1740,245]),
      path('cabin',71,[141,549],[312,549],[430,667],[542,667],[640,569],[1234,569],[1354,449],[1740,449],[1820,529]),
      path('bridge',60,[409,143],[409,396],[380,425],[380,617]),
      path('alarm',66,[623,230],[599,254],[599,610]),
      path('rotor',67,[1113,254],[1074,293],[1074,569],[1074,749]),
      path('rail',68,[1365,121],[1354,132],[1354,449],[1354,812]),
      path('return',76,[141,740],[270,740],[418,812],[1740,812]),
      path('gate',65,[1583,449],[1583,812],[1583,1040]),
      path('mast',60,[430,667],[430,812]),
      path('flood',62,[640,569],[640,749],[1074,749],[1137,812]),
      path('centre',93,[820,569],[820,1040]),
      path('landing',54,[297,753],[297,1040])
    ],
    sites:[site('A',141,245,'Échelle de secours','Escape ladder'),site('B',1740,812,'Radio de toit','Rooftop radio')],
    flow:race(mercy,beacons[1],beacons[3],beacons[5],beacons[7],beacons[9])
  };
}

function twinYards() {
  const bridge=[[134,245],[285,245],[401,129],[567,129],[669,231],[800,231],[826,205],
    [980,205],[1006,231],[1137,231],[1239,129],[1405,129],[1521,245],[1740,245]];
  return {
    landmarks:[
      block('barn','stacks',487,406,221,199),
      block('mill','turbine',674,418,107,165),
      block('span','kiosk',906,446,240,136),
      block('tower','turbine',1136,417,106,167),
      block('factory','stacks',1337,464,160,91),
      block('west','plinth',252,428,118,144),
      block('east','plinth',1519,429,113,146),
      block('sluice','plinth',900,104,144,74),
      block('sluiceWest','plinth',226,638,146,101),
      block('sluiceEast','plinth',1601,638,128,98),
      block('hoist','turbine',197,920,111,118),
      block('pass','gate',326,919,120,56),
      block('garage','kiosk',548,920,249,98),
      block('spill','plinth',1093,921,143,93),
      block('loading','kiosk',1336,916,202,92),
      block('stores','turbine',1608,905,96,105)
    ],
    paths:[
      path('bridge',82,...bridge),
      path('west',70,[134,245],[93,286],[93,1040],[1740,1040],[1740,245]),
      path('sand',77,[93,551],[638,551],[762,675],[1050,675],[1174,551],[1740,551]),
      path('board',96,[638,551],[1174,551]),
      path('mill',64,[285,245],[356,316],[356,551],[356,812]),
      path('red',54,[669,231],[756,318],[756,551]),
      path('blue',54,[1137,231],[1210,304],[1210,551]),
      path('alley',72,[1588,245],[1640,297],[1640,551]),
      path('stream',84,[93,812],[1740,812]),
      path('cross',65,[356,551],[617,812]),
      path('crossBlue',65,[1434,551],[1173,812]),
      path('feed',75,[906,551],[906,675],[820,761],[820,1040]),
      path('yard',62,[326,812],[326,1040]),
      path('yardEast',62,[1502,551],[1502,1040])
    ],
    sites:[site('A',134,245,'Cour des granges','Barn yard'),site('B',1740,245,'Cour des pompes','Pumphouse yard')],
    flow:race(forts,bridge[1],bridge[3],bridge[5],bridge[7],bridge[9])
  };
}

function vats() {
  const fumes=[[146,245],[225,166],[418,166],[522,270],[624,270],[785,109],[950,109],
    [1085,244],[1255,244],[1362,137],[1497,137],[1605,245],[1740,245]];
  return {
    landmarks:[
      block('reaction','stacks',856,441,202,158),
      block('catalyst','stacks',548,415,159,168),
      block('pipe','turbine',694,437,52,153),
      block('vat','plinth',1149,425,193,179),
      block('drain','turbine',1378,424,93,161),
      block('bulge','plinth',273,416,228,188),
      block('acid','plinth',745,255,86,57),
      block('exhaust','turbine',1146,120,112,91),
      block('overflow','plinth',1601,443,135,118),
      block('riser','stacks',129,672,104,170),
      block('pump','kiosk',1604,669,142,135),
      block('return','kiosk',394,923,254,100),
      block('sump','plinth',636,919,154,95),
      block('pass','gate',1300,918,112,57),
      block('valve','turbine',1156,920,115,117),
      block('purge','stacks',1515,901,210,106)
    ],
    paths:[
      path('fumes',71,...fumes),
      path('filter',72,[146,245],[88,303],[88,560],[268,560],[375,667],[488,667],[592,563],[960,563],[1091,694],[1225,694],[1362,557],[1740,557]),
      path('drip',67,[418,166],[418,566],[375,609],[375,667]),
      path('ladder',55,[624,270],[645,291],[645,563]),
      path('tap',57,[1085,244],[1005,324],[1005,608]),
      path('retort',60,[1255,244],[1298,287],[1298,621],[1298,812]),
      path('sulphur',67,[1605,245],[1487,363],[1487,557],[1487,812]),
      path('ring',73,[268,560],[211,617],[211,1040],[1740,1040],[1740,245]),
      path('level',73,[211,812],[1740,812]),
      path('grate',94,[822,563],[822,760],[820,762],[820,1040]),
      path('siphon',64,[488,667],[581,760],[915,760],[981,694],[1091,694]),
      path('cut',55,[1300,812],[1300,1040]),
      path('draw',57,[488,667],[488,812]),
      path('bleed',58,[972,703],[972,812],[972,1040])
    ],
    sites:[site('A',88,560,'Vanne de retrait','Discharge valve'),site('B',1740,1040,'Collecteur de purge','Purge collector')],
    flow:race(acid,fumes[2],fumes[4],fumes[6],fumes[8],fumes[10])
  };
}

function gantries() {
  const double=[[135,245],[250,130],[420,130],[565,275],[695,275],[822,148],
    [962,148],[1089,275],[1219,275],[1364,130],[1534,130],[1649,245],[1740,245]];
  return {
    landmarks:[
      block('red','turbine',514,421,191,165),
      block('blue','turbine',1160,428,185,158),
      block('core','stacks',838,434,241,163),
      block('redPool','plinth',254,434,192,175),
      block('bluePool','plinth',1447,426,191,154),
      block('switch','kiosk',662,131,153,112),
      block('flood','plinth',1157,116,107,112),
      block('well','plinth',345,656,90,90),
      block('ledge','kiosk',147,649,137,123),
      block('ledgeBlue','kiosk',1497,656,120,135),
      block('pass','gate',1645,649,106,57),
      block('lock','stacks',1770,648,99,150),
      block('arch','stacks',434,917,203,100),
      block('pit','plinth',656,911,149,104),
      block('pitBlue','plinth',1182,916,177,106),
      block('monitor','turbine',1466,895,180,92)
    ],
    paths:[
      path('crossing',76,...double),
      path('redLine',82,[135,245],[82,298],[82,554],[486,554],[820,760],[1156,554],[1740,554]),
      path('blueLine',82,[254,554],[254,816],[610,816],[963,554],[1156,554]),
      path('sideline',64,[1649,245],[1645,249],[1645,816],[1740,816],[1740,1040],[254,1040],[254,816]),
      path('redLift',58,[420,130],[389,161],[389,554]),
      path('tunnel',61,[695,275],[664,306],[664,554],[873,554],[1135,816],[1645,816]),
      path('blueLift',58,[1089,275],[1017,347],[1017,554]),
      path('aisle',68,[1219,275],[1301,357],[1301,816]),
      path('blue',65,[1740,245],[1839,344],[1839,733],[1756,816],[1740,816]),
      path('diagonal',62,[486,554],[664,554]),
      path('join',72,[610,816],[1135,816]),
      path('exit',91,[820,760],[820,1040]),
      path('loop',65,[486,554],[486,816]),
      path('pit',60,[1301,816],[1301,1040])
    ],
    sites:[site('A',82,554,'Aile carmin','Crimson wing'),site('B',1740,554,'Aile cobalt','Cobalt wing')],
    flow:race(arena,double[2],double[4],double[6],double[8],double[10])
  };
}

function rainyMill() {
  const gutters=[[88,245],[224,245],[224,135],[503,135],[503,233],[696,233],[801,128],
    [990,128],[1105,243],[1230,243],[1230,124],[1512,124],[1512,245],[1740,245]];
  return {
    landmarks:[
      block('shop','stacks',744,440,306,145),
      block('stack','turbine',470,400,109,180),
      block('crane','stacks',1101,422,194,163),
      block('fan','kiosk',1399,416,166,169),
      block('pond','plinth',1584,449,91,145),
      block('arc','kiosk',250,362,157,120),
      block('vent','turbine',659,105,86,91),
      block('gutter','plinth',1119,101,93,128),
      block('post','turbine',87,556,68,117),
      block('pass','gate',190,552,104,58),
      block('door','stacks',289,563,77,124),
      block('waste','plinth',249,912,143,107),
      block('boiler','kiosk',570,924,250,86),
      block('water','plinth',1148,926,158,87),
      block('offices','stacks',1485,912,213,86),
      block('siren','turbine',1605,649,109,104)
    ],
    paths:[
      path('gutter',64,...gutters),
      path('chimney',65,[88,245],[88,394],[151,457],[151,469],[190,469],[190,740],[585,740],[657,812],[1740,812]),
      path('outer',68,[190,740],[91,839],[91,1040],[1740,1040],[1740,245]),
      path('bypass',62,[503,233],[381,233],[381,740]),
      path('smoke',50,[381,555],[459,555],[459,740]),
      path('gallery',87,[459,555],[919,555],[995,631],[1220,631],[1296,555],[1740,555]),
      path('line',56,[696,233],[741,278],[943,278],[943,579]),
      path('house',66,[1105,243],[1258,243],[1258,593]),
      path('piping',54,[1512,245],[1512,555],[1512,812]),
      path('lift',78,[741,555],[741,681],[820,760],[820,1040]),
      path('rain',65,[585,740],[741,740],[741,681]),
      path('scaffold',60,[995,631],[995,812]),
      path('return',62,[381,740],[381,1040]),
      path('refuge',64,[1296,555],[1296,1040])
    ],
    sites:[site('A',88,245,'Verrière du ponceau','Culvert skylight'),site('B',1740,1040,'Hangar de livraison','Delivery shed')],
    flow:race(rankin,gutters[2],gutters[4],gutters[6],gutters[8],gutters[10])
  };
}

function jacinto() {
  const arches=[[151,245],[297,245],[395,147],[575,147],[695,267],[848,267],[968,147],
    [1118,147],[1226,255],[1376,255],[1484,147],[1617,147],[1715,245],[1740,245]];
  return {
    landmarks:[
      block('rotunda','stacks',825,441,265,151),
      block('gallery','stacks',516,414,187,172),
      block('breach','kiosk',1186,425,194,177),
      block('statue','turbine',1444,392,82,133),
      block('ruin','plinth',262,457,186,115),
      block('basin','plinth',746,136,155,122),
      block('stone','plinth',1248,99,105,94),
      block('watch','stacks',1593,647,114,141),
      block('pass','gate',1740,640,121,53),
      block('post','turbine',1850,640,76,144),
      block('shell','plinth',269,624,176,101),
      block('shield','kiosk',341,917,268,98),
      block('sentinel','turbine',637,918,100,103),
      block('cistern','plinth',1173,918,225,100),
      block('library','stacks',1455,905,206,108)
    ],
    paths:[
      path('arches',75,...arches),
      path('pergola',64,[151,245],[102,294],[102,1040],[1740,1040],[1740,245]),
      path('plaza',98,[102,554],[1454,554],[1541,467],[1740,467]),
      path('steps',71,[395,147],[395,554],[573,732],[820,732],[820,1040]),
      path('hall',54,[695,267],[652,310],[652,554]),
      path('vault',64,[968,147],[1018,197],[1018,554],[1018,732],[820,732]),
      path('relief',64,[1376,255],[1347,284],[1347,554],[1446,653],[1446,812],[1740,812]),
      path('broken',60,[1541,467],[1541,147]),
      path('circle',76,[102,740],[313,740],[385,812],[1446,812]),
      path('stone',81,[825,554],[825,732]),
      path('stem',68,[1100,554],[1100,664],[1248,812]),
      path('west',56,[573,732],[531,774],[531,1040]),
      path('stair',62,[1018,732],[1018,1040]),
      path('garrison',56,[1633,812],[1633,1040])
    ],
    sites:[site('A',151,245,'Esplanade des statues','Statue square'),site('B',1740,1040,'Rampe des arcades','Arcade ramp')],
    flow:race(sera,arches[2],arches[4],arches[6],arches[8],arches[10])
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

// Sandstone arcades. Cobalt glaze, coloured awnings and carved stone
// frame the dark openings in the cool side of the souk.
const adobe='#c17d54',chalk='#f3cd8d',teal='#158b8d',umber='#754133';
function plaza(c,w,h,l) {
  const rand=noise(232);
  grade(c,0,-FOOT,w,h,['#9f5d44','#d29662','#d6aa73','#b36b46']);
  for(let i=0;i<530;i++) {
    const x=rand()*w,y=rand()*h;
    face(c,[[x-74,y+12],[x+40,y-15],[x+119,y-18],[x,y+3]],i%2?'#ffcd7e4f':'#a46b4159');
    for(let j=0;j<12;j++)rect(c,x+rand()*93,y+rand()*34,rand()*8+1,2,j%2?'#faca827e':'#8a442e67');
  }
  for(const b of terrain(l)) {
    const x=b.x-b.w*.5,y=b.y-b.h*.5;
    rect(c,x,y+11,b.w,b.h-9,'#784032');
    rect(c,x,y,b.w,b.h-11,'#aa6541');
    for(let i=0;i<7;i++) {
      const u=x+b.w*i/7;
      rect(c,u+1,y,b.w/7-2,b.h*.55,rand()<.4?chalk:'#d99e6e');
      rect(c,u+1,y,b.w/7-2,4,ivory);
      for(let j=0;j<3;j++)rect(c,u+4,y+b.h*.7+j*6,b.w/7-7,2,'#874432');
    }
  }
  routes(c,l,[[15,'#855640'],[10,'#e6b781'],[4,'#a66647'],[0,'#e4b579']],(n,r)=>{
    for(let x=6;x<n-13;x+=23) {
      for(const s of [-1,1]) {
        rect(c,x,s*(r-5)-3,20,7,'#ad754e');
        rect(c,x+1,s*(r-5)-3,17,2,ivory);
      }
      rect(c,x,-r+6,1,r*2-12,'#92553159');
      rect(c,x,0,22,1,'#92553159');
      for(let j=0;j<5;j++)rect(c,x+rand()*16,rand()*(r-8)*2-r+8,4,2,j%2?'#ffdaa56f':'#a7684d5c');
    }
  });
  // Mosaic star under the fountain junction.
  c.save();c.translate(820,759);c.scale(1,.7);
  for(let i=0;i<2;i++) {
    rect(c,-73,-73,146,146,umber);rect(c,-69,-69,138,138,chalk);
    rect(c,-63,-63,126,126,teal);c.rotate(tau/8);
  }
  for(let i=0;i<8;i++) {
    face(c,[[0,-82],[17,-48],[0,-19],[-17,-48]],'#174463');
    face(c,[[0,-73],[9,-45],[0,-29],[-9,-45]],i%2?'#df693b':ivory);
    c.rotate(tau/8);
  }
  disc(c,0,0,24,24,teal,chalk,5);disc(c,0,0,11,11,ivory);
  c.restore();
}
function arch(c,x,y,r,h,outer,inner) {
  rect(c,x-r,y-h+r,2*r,h-r,outer);disc(c,x,y-h+r,r,r,outer);
  rect(c,x-r+7,y-h+r,2*r-14,h-r,inner);disc(c,x,y-h+r,r-7,r-7,inner);
  for(let i=0;i<=10;i++) {
    const a=i*Math.PI/10,u=Math.cos(a),v=Math.sin(a);
    edge(c,[[x+u*(r-6),y-h+r-v*(r-6)],[x+u*r,y-h+r-v*r]],umber,1.5);
  }
}
function tileBorder(c,x,y,w) {
  rect(c,x,y,w,11,'#113f5a');
  for(let j=6;j<w-3;j+=12)face(c,[[x+j-5,y+5],[x+j,y+1],[x+j+5,y+5],[x+j,y+9]],j%24===6?ivory:teal);
}
function stucco(c,r,h,x=0) {
  const rand=noise(r*3+h);
  rect(c,x-r-3,-h-3,2*r+6,h+5,umber);
  grade(c,x-r,-h,r*2,h,[chalk,'#d79865','#a85d43']);
  for(let j=0;j<h*.5;j++) {
    const u=x-r+rand()*(r*2-13),y=-rand()*h;
    rect(c,u,y,4+rand()*9,2,j%2?'#83664f60':'#fbe2a87a');
  }
  rect(c,x-r-3,-h,2*r+6,9,umber);
  rect(c,x-r-3,-h-3,2*r+6,6,ivory);
  tileBorder(c,x-r,-h+13,2*r);
}
function cupola(c,r,h) {
  disc(c,0,-h,r,r*.75,'#15586b',umber,3);
  disc(c,-r*.23,-h,r*.67,r*.69,teal);
  for(let i=-2;i<=2;i++)edge(c,[[0,-h-r*.74],[i*r*.31,-h-r*.48],[i*r*.44,-h]],'#efca7b',2);
  rect(c,-2,-h-r*.75-17,4,19,umber);
  disc(c,0,-h-r*.75-18,5,5,gold,umber);
}
function pot(c,x,r) {
  disc(c,x,-r,r,r,'#a54530',umber,2);
  disc(c,x-r*.28,-r*1.1,r*.48,r*.7,'#df7146');
  rect(c,x-r*.5,-r*2.15,r,r*.48,adobe);
  disc(c,x,-r*2.15,r*.64,r*.24,umber,chalk);
  rect(c,x-r*.86,-r*.86,r*1.72,4,ivory);
}
function soukProp(c,b,r) {
  if(b.id==='pass') {
    for(const s of [-1,1]) {
      const x=s*(r-6);
      rect(c,x-7,-87,14,87,umber);rect(c,x-5,-86,5,87,chalk);
      disc(c,x,-81,6,6,b.opened?sky:gold,ink);
      if(!b.opened) {
        rect(c,s<0?x:0,-72,r-6,70,'#355763');
        for(let i=0;i<4;i++)rect(c,s*(5+i*10)-3,-70,7,67,teal);
        for(const y of [-56,-17])rect(c,s<0?x:0,y,r-6,5,umber);
        disc(c,s*11,-38,5,5,gold,umber);
      }
    }
  } else if(b.id==='arcade'||b.id==='vault') {
    const main=b.id==='arcade',h=main?158:103;
    stucco(c,r,h);
    for(let i=0;i<7;i++) {
      const x=-r+i*b.w/7;
      rect(c,x,-h-19,b.w/10,19,adobe);rect(c,x,-h-19,b.w/10,6,ivory);
    }
    for(const s of [-1,1]) {
      const x=s*r*.72;
      arch(c,x,-14,22,h*.58,ivory,'#243143');
      for(let i=-1;i<=1;i++)rect(c,x+i*7,-18-h*.34,3,h*.34,'#714936');
      rect(c,x-25,-35,50,6,umber);
      rect(c,x-25,-35,50,2,chalk);
    }
    arch(c,0,-5,main?59:39,h*.76,ivory,'#633742');
    arch(c,0,-4,main?46:32,h*.67,'#854b3d',ink);
    for(let j=0;j<6;j++)rect(c,-20-j*4,-36+6*j,40+8*j,4,'#64433e');
    disc(c,0,-h+37,8,8,teal,umber,3);
  } else if(b.id==='dome'||b.id==='tunnel'||b.id==='mill') {
    const h=b.id==='dome'?123:100;
    cupola(c,r*.78,h-3);stucco(c,r,h);
    if(b.id==='dome') {
      for(let i=-1;i<=1;i++)arch(c,i*46,-19,20,69,chalk,'#165266');
    } else arch(c,0,-8,22,64,ivory,ink);
    stairs(c,r+5,3,chalk,umber);
  } else if(b.kind==='kiosk') {
    const h=b.id==='terrace'?134:98;
    stucco(c,r,h);
    if(b.id==='terrace')for(let i=-1;i<=1;i++) {
      const x=i*47;
      rect(c,x-13,-106,26,34,umber);
      rect(c,x-11,-104,22,27,teal);
      for(let j=0;j<4;j++)rect(c,x-10,-99+j*6,20,2,'#0b4352');
      rect(c,x-15,-76,30,6,chalk);
    }
    rect(c,7-r,-63,b.w-14,58,'#48283a');
    for(let i=0;i<9;i++) {
      const x=-r+i*b.w/9,w=b.w/9,fill=i%2?ivory:b.id==='shutters'?teal:'#c5422c';
      face(c,[[x+6,-69],[x+w+6,-69],[x+w,-43],[x,-43]],fill);
      disc(c,x+w*.5,-44,w/2,7,fill);
    }
    if(b.id==='rug')for(let j=-1;j<=1;j++) {
      const x=j*43;
      rect(c,x-17,-41,34,39,j?teal:rustRed);
      edge(c,[[x,-37],[x+13,-24],[x,-8],[x-13,-24],[x,-37]],ivory);
    } else for(let j=-2;j<=2;j++)pot(c,j*r*.34,10+j%2*2);
  } else if(b.id==='well') {
    disc(c,0,-24,r,20,'#9b6848',umber,4);
    rect(c,-r,-44,2*r,24,adobe);
    disc(c,0,-45,r,19,teal,ivory,6);
    for(const s of [-1,1])rect(c,s*(r-6)-4,-112,8,95,umber);
    rect(c,-r,-115,2*r,9,'#633536');
    rect(c,-2,-110,4,44,ink);rect(c,-12,-72,24,22,chalk);
  } else {
    for(const s of [-1,1])pot(c,s*20,24);
    pot(c,0,17);
  }
}
const rustRed='#ad4235';
function grit(c,d,l,t,{reducedMotion}={}) {
  if(reducedMotion)t=0;
  specks(c,d,t,43,3,'#ffecac82');
}

// A night rescue above Mercy. The rotor ellipse and the lit windsock sit
// above the hospital's plant room, separate from the landing-pad paint.
const signal='#f9434b',cold='#7bd2dd';
function skyline(c,b) {
  const rand=noise(b.x+911);
  c.save();
  const x=b.x-b.w*.5,y=b.y-b.h*.5;
  c.beginPath();c.rect(x,y,b.w,b.h);c.clip();
  grade(c,x,y,b.w,b.h,['#29354d','#5f5561','#de7a59']);
  for(let i=0;i<2;i++)for(let u=x;u<x+b.w;u+=10+rand()*22) {
    const v=y+rand()*b.h*.44+i*b.h*.2;
    rect(c,u,v,28,b.h,i?ink:'#1a2636');
    rect(c,u+9,v-9,3,11,ink);
    for(let j=0;j<20;j++)if(rand()<.46)rect(c,u+3+j%3*8,v+4+Math.floor(j/3)*8,4,4,j%3?ivory:cold);
  }
  c.restore();
  for(let i=0;i<2;i++)rect(c,x,y+b.h-5-i*7,b.w,5,i?iron:ink);
}
function helipad(c,w,h,l) {
  const rand=noise(832);
  grade(c,0,-FOOT,w,h,['#0f1427','#182330','#25344a']);
  for(let y=-64;y<h;y+=83)for(let x=0;x<w;x+=109) {
    rect(c,x,y,107,81,rand()>.5?'#2b3c4d':'#263646');
    rect(c,x,y,107,2,'#445764');
    if(rand()>.74)for(let j=0;j<5;j++)rect(c,x+12,y+16+j*11,84,5,'#162a34');
    for(let i=0;i<16;i++)rect(c,x+rand()*89,y+rand()*72,rand()*13+2,2,i%2?'#8aa5ae2e':'#07152553');
  }
  for(const b of terrain(l))skyline(c,b);
  routes(c,l,[[15,ink],[10,'#67798b'],[6,'#223240'],[0,'#41515a']],(n,r)=>{
    for(let x=13;x<n-10;x+=41) {
      rect(c,x,-r,2,r*2,'#172337');rect(c,x+2,-r,2,r*2,'#556872');
      for(const s of [-1,1]) {
        rect(c,x+3,s*(r-5),24,2,'#d7dcbd83');
        rect(c,x+4,s*(r-11),4,4,ink);
      }
    }
    for(let x=61;x<n-14;x+=112) {
      const y=rand()<.5?r:-r;
      rect(c,x-12,y-5,24,10,ink);rect(c,x-8,y-2,16,4,red);light(c,x,y,34,'#eb363c8f');
    }
  });
  for(let i=0;i<367;i++) {
    const x=rand()*w,y=rand()*h;
    for(let j=0;j<6;j++)rect(c,x+rand()*43,y+rand()*12,rand()*15+4,2,'#80afc932');
  }
  c.save();c.translate(820,760);c.scale(1,.72);
  disc(c,0,0,131,131,'#263843',ink,8);
  disc(c,0,0,114,114,'#314450','#f4e3b2',6);
  for(let i=0;i<24;i++) {
    rect(c,-7,-126,14,5,i%3===0?red:'#8e9894');
    if(!(i%3))light(c,0,-125,22,'#ff334591');
    c.rotate(tau/24);
  }
  rect(c,-44,-63,20,126,ivory);rect(c,24,-63,20,126,ivory);rect(c,-44,-9,88,18,ivory);
  for(let i=0;i<91;i++)rect(c,-47+rand()*91,-58+rand()*118,rand()*8+1,2,'#1430449d');
  c.restore();
}
function rescue(c) {
  // Tail boom and the far skid lie behind the cabin.
  const tail=[[-87,-87],[-162,-102],[-178,-143],[-192,-143],[-186,-78],[-77,-48]];
  face(c,tail,'#687884');edge(c,tail,ink,5);
  edge(c,[[-172,-94],[-81,-75]],red,6);
  for(let j=0;j<2;j++) {
    const y=-18+j*10;
    edge(c,[[-53,y],[148,y],[167,y-9]],ink,8);
    edge(c,[[-53,y],[148,y],[167,y-9]],'#a1a8aa',3);
  }
  for(const x of [-19,98])edge(c,[[x,-47],[x+13,-9]],ink,9);
  frame(c,4,-144,14,32,iron);
  frame(c,-43,-124,129,28,'#465b6b');
  for(let i=0;i<9;i++)rect(c,i*9-38,-118,6,14,ink);
  const cabin=[[-99,-89],[-48,-112],[88,-112],[125,-99],[165,-66],[173,-48],[165,-35],[127,-25],[-31,-29],[-86,-47],[-99,-89]];
  face(c,cabin,'#d3d8c8');edge(c,cabin,ink,6);
  face(c,[[-92,-80],[-40,-99],[-37,-31],[-76,-45]],'#576f79');
  face(c,[[-80,-55],[93,-53],[136,-61],[167,-53],[164,-40],[127,-31],[-33,-35],[-80,-50]],'#b53438');
  frame(c,-20,-101,79,64,'#94a9a8');
  for(const x of [-13,23]) {
    rect(c,x,-98,31,34,ink);rect(c,x+3,-95,25,27,'#305367');
    edge(c,[[x+5,-72],[x+19,-96]],cold,3);
  }
  const lens=[[72,-101],[110,-98],[148,-68],[124,-63],[72,-63],[72,-101]];
  face(c,lens,'#30596a');edge(c,lens,ink,5);
  edge(c,[[107,-95],[112,-64]],ink,4);
  edge(c,[[85,-93],[77,-80]],iceGlass,3);
  rect(c,1,-57,16,5,ink);
  for(let j=0;j<3;j++)edge(c,[[66+j*10,-46],[72+j*10,-36]],white,3);
  disc(c,151,-33,10,7,ivory,ink,3);light(c,151,-33,37,'#ffcd719a');
  disc(c,-179,-119,19,19,null,fog,3);
  disc(c,11,-141,23,9,iron,ink,4);
}
const iceGlass='#a3f2f1';
function vent(c,x,y,r) {
  disc(c,x,y,r,r,ink,'#78929b',4);
  c.save();c.translate(x,y);
  for(let j=0;j<6;j++) {
    face(c,[[0,0],[-r*.49,-r*.55],[-r*.21,-r*.83],[r*.24,-r*.64]],'#494f5d');
    c.rotate(tau/6);
  }
  c.restore();
  for(const s of [-1,1])edge(c,[[x-r*.66,y-s*r*.66],[x+r*.66,y+s*r*.66]],ink,4);
  disc(c,x,y,r*.2,r*.2,iron,ink);
}
function mercyProp(c,b,r) {
  if(b.id==='helicopter')rescue(c);
  else if(b.id==='pass') {
    for(const s of [-1,1]) {
      frame(c,s*48-6,-82,12,81,iron);
      rect(c,s*48-5,-89,10,10,b.opened?cold:signal);
    }
    if(!b.opened) {
      rect(c,-43,-63,86,52,'#172b4199');
      for(let j=-2;j<=2;j++)rect(c,j*17-2,-63,5,51,iron);
      stripes(c,-47,-54,94,15,red);stripes(c,-47,-17,94,15,white);
    }
  } else if(b.id==='aerial'||b.id==='signal') {
    const h=b.id==='aerial'?170:97;
    for(const s of [-1,1]) {
      const mast=[[s*(r-6),-4],[s*7,-h]];
      edge(c,mast,ink,10);edge(c,mast,fog,5);
    }
    for(let j=0;j<8;j++) {
      const x=r*(j+1)/10,y=-h*(8-j)/8;
      edge(c,[[-x,y],[x,y],[-x-3,y+h/8]],'#79979e',4);
    }
    rect(c,-3,-h-36,6,87,ink);disc(c,0,-h-32,6,7,red);
    for(let j=0;j<2;j++)frame(c,-19,-h+23+j*31,38,21,'#78333e');
    frame(c,-r,-18,b.w,15,iron);
  } else if(b.id==='tank'||b.id==='flue') {
    const h=b.id==='tank'?129:77;
    for(const s of [-1,1])rect(c,s*(r-14)-5,-60,10,56,ink);
    grade(c,-r,-h,b.w,h-31,[ink,'#437783','#727f82',iron,ink],true);
    disc(c,0,-h,r,14,'#5e7a81',ink,4);
    for(const y of [-h+21,-52,-34])if(y<-28)frame(c,-r,y,b.w,6,iron);
    for(let j=0;j<6;j++)rect(c,8,-h-2+j*16,22,4,'#afbabe');
  } else if(b.id==='gurney'||b.id==='trolley') {
    for(const s of [-1,1]) {
      const x=s*(r-12);
      disc(c,x,-8,7,7,fog,ink,3);
      edge(c,[[x,-12],[-x,-37]],'#8eaab7',6);
    }
    frame(c,-r,-53,b.w,15,iron);
    rect(c,-r+4,-64,b.w-8,11,'#81a8a4');
    rect(c,-r+9,-74,b.w*.32,11,'#c8d6c6');
    if(b.id==='gurney') {
      frame(c,32,-103,57,51,'#8e3f40');
      rect(c,52,-99,17,6,'#e1ddc2');
    }
  } else if(b.id==='fans') {
    frame(c,-r,-148,b.w,143,'#30424e');
    for(const y of [-110,-40])vent(c,0,y,31);
  } else {
    const h=b.id==='stairs'?130:100;
    frame(c,-r,-h,b.w,h-1,'#344652');
    for(let y=-h+7;y<-8;y+=11)rect(c,-r+5,y,b.w-10,4,'#172735');
    frame(c,6-r,-h+22,r*.89,h-26,'#61727a');
    rect(c,11-r,-h+29,r*.76,22,'#1c344b');
    for(let j=0;j<4;j++)rect(c,16-r+j*r*.15,-h+33,7,14,iceGlass);
    vent(c,r*.52,-51,r*.35);
    rect(c,-r-6,-h-7,b.w+12,12,ink);
    rect(c,16-r,-h-10,29,5,signal);
  }
}
function rotor(c,b,r,t) {
  if(b.id==='helicopter') {
    c.save();c.translate(11,-145);c.scale(1,.2);c.rotate(.27+t*4);
    for(let i=0;i<4;i++) {
      face(c,[[0,-9],[188,-9],[197,1],[9,9]],ink);
      rect(c,174,-8,14,12,white);c.rotate(tau/4);
    }
    c.restore();
    disc(c,11,-145,8,7,fog,ink);
    c.save();c.translate(-179,-119);c.rotate(t*6);
    for(let i=0;i<3;i++){rect(c,-3,-18,6,18,white);c.rotate(tau/3);}
    c.restore();
  } else if(b.id==='aerial'||b.id==='signal') {
    light(c,0,b.id==='aerial'?-202:-129,19+7*Math.cos(t*3),'#ff3135b8');
  }
}
function nightFog(c,d,l,t,{reducedMotion}={}) {
  if(reducedMotion)t=0;
  specks(c,d,t,16,-14,'#adccd982');
  c.save();c.translate(0,FOOT);
  for(let j=0;j<8;j++) {
    const a=j*tau/8;
    light(c,820+125*Math.cos(a),760+90*Math.sin(a),20+5*Math.sin(t*4),'#ee4f50ae');
  }
  c.restore();
}

// A narrow canal runs between two competing workshops. Each bank
// has its own materials: red board and brick, blue steel and tin.
const bluePaint='#4985a4',plank='#ae6843',redPaint='#b74533';
function canal(c,w,h,l) {
  const rand=noise(52);
  grade(c,0,-FOOT,w,h,['#985437','#d6975b','#bf7144','#94583f']);
  for(let i=0;i<788;i++) {
    const x=rand()*w,y=rand()*h;
    face(c,[[x-54,y],[x,y-8],[x+56,y+3],[x+13,y+1]],i%2?'#f7cf8e45':'#6d392756');
    for(let j=0;j<8;j++)rect(c,x+rand()*65,y+rand()*23,rand()*8+1,2,j%2?'#e1b273':'#844730');
  }
  for(const b of terrain(l)) {
    const x=b.x-b.w*.5,y=b.y-b.h*.5;
    rect(c,x,y,b.w,b.h,ink);
    for(let u=3;u<b.w-13;u+=14) {
      rect(c,x+u,y+3,11,b.h-6,u%3?'#875334':'#ab7547');
      rect(c,x+u,y+3,3,b.h-6,plank);
    }
    for(const s of [-1,1])frame(c,x-4,b.y+s*b.h*.33,b.w+8,8,iron);
  }
  // The water is shallow here; landing beams are the solid contours.
  const a=816;
  grade(c,a,-FOOT,184,1066,['#20445d','#3f8194','#204b58'],true);
  for(const s of [-1,1]) {
    const x=s>0?a+184:a;
    rect(c,x-4,-FOOT,10,1066,ink);rect(c,x-4,-FOOT,4,1066,'#a58566');
    for(let y=3;y<1040;y+=31)rect(c,x-6,y,14,24,'#73422e');
  }
  for(let i=0;i<900;i++)rect(c,a+8+rand()*134,rand()*1040,4+rand()*24,2,i%2?'#27526a':'#77b3bf');
  routes(c,l,[[15,'#452e2c'],[9,'#e7bf83'],[5,'#855137'],[0,'#aa7955']],(n,r,id)=>{
    const main=id==='board'||id==='feed'||id==='stream'||id==='bridge';
    if(main) {
      for(let x=3;x<n-13;x+=16) {
        rect(c,x,-r+1,14,2*r-2,rand()>.42?'#95603e':'#bf8950');
        rect(c,x,-r+1,2,2*r-2,'#633627');rect(c,x+2,-r+1,2,2*r-2,'#e8b47d');
        for(const y of [5-r,r-7])rect(c,x+6,y,4,3,ink);
      }
    } else for(let j=0;j<n/3;j++)rect(c,rand()*n,rand()*r*2-r,rand()*6+2,2,'#63352d77');
    for(let x=16;x<n-20;x+=50)for(const y of [-r,r-2])rect(c,x,y,25,3,ivory);
  });
  c.save();c.translate(820,761);c.scale(1,.7);
  disc(c,0,0,84,84,ink,'#815037',6);
  for(const s of [-1,1]) {
    c.save();c.scale(s,1);
    c.beginPath();c.rect(1,-81,85,162);c.clip();disc(c,0,0,77,77,s<0?redPaint:bluePaint);
    edge(c,[[19,-33],[52,0],[19,33]],ivory,12);c.restore();
  }
  disc(c,0,0,13,13,ivory,ink,4);c.restore();
}
function siding(c,r,h,tint) {
  rect(c,-r,-h,2*r,h,ink);
  for(let x=3-r;x<r-9;x+=12) {
    rect(c,x,-h+3,10,h-6,tint);
    rect(c,x,-h+3,2,h-6,'#fcebb454');
  }
  for(const y of [-h+6,-13])frame(c,-r-4,y,2*r+8,8,'#875437');
}
function loft(c,x,y,r) {
  frame(c,x-r,y-39,r*2,38,'#d7c08d');
  rect(c,x-r+4,y-35,2*r-8,30,'#203346');
  for(const s of [-1,1])rect(c,x+s*7-4,y-31,9,10,'#8dc7d6');
  rect(c,x-1,y-35,3,33,plank);
}
function bridgeHouse(c,b,r) {
  const roof=[[-r-14,-103],[0,-160],[r+14,-103]];
  rect(c,-r,-109,b.w,104,'#483028');
  for(let i=-1;i<=1;i++) {
    const x=i*74;
    rect(c,x-31,-94,62,69,'#1c3040');
    grade(c,x-31,-60,62,32,['#368492','#235565']);
    for(const s of [-1,1])edge(c,[[x+s*29,-89],[x-s*29,-24]],'#b77943',9);
    frame(c,x-36,-103,10,100,'#d49c57');
  }
  face(c,roof,'#9b6441');edge(c,roof,ink,13);edge(c,roof,'#c38d56',5);
  for(const s of [-1,1]) {
    const x=s*47;
    frame(c,x-30,-121,60,27,s<0?redPaint:bluePaint);
    edge(c,[[x+s*10,-116],[x-s*7,-107],[x+s*10,-99]],white,6);
  }
  disc(c,0,-133,19,19,'#cfb37d',ink,4);edge(c,[[0,-146],[0,-132],[9,-130]],ink,3);
  stairs(c,r,4,'#e4ad6f','#914f37');
}
function waterTower(c,r) {
  for(const s of [-1,1]) {
    edge(c,[[s*(r-8),0],[s*r*.55,-91]],ink,10);
    edge(c,[[s*(r-9),-6],[-s*r*.55,-88]],fog,5);
  }
  grade(c,-r,-148,2*r,69,['#173d54',bluePaint,'#7cb8c0',bluePaint,'#1c3642'],true);
  for(const y of [-147,-119,-85])rect(c,-r-3,y,r*2+6,5,ink);
  const cap=[[-r-5,-148],[0,-181],[r+5,-148]];
  face(c,cap,bluePaint);edge(c,cap,ink,5);
  rect(c,-3,-185,6,6,white);
  frame(c,-r-2,-83,2*r+4,11,'#8e7754');
}
function yardProp(c,b,r) {
  const blue=b.id==='factory'||b.id==='loading';
  if(b.id==='span')bridgeHouse(c,b,r);
  else if(b.id==='barn'||b.id==='factory') {
    siding(c,r,116,blue?bluePaint:redPaint);
    const roof=blue?[[-r-5,-113],[-r+32,-149],[r+4,-194],[r+4,-113]]:[[-r-7,-114],[-r+23,-163],[0,-184],[r-23,-163],[r+7,-114]];
    face(c,roof,blue?'#305569':'#82362a');edge(c,roof,ink,8);edge(c,roof,blue?'#6ea7c4':'#c56b43',3);
    loft(c,0,-118,23);
    frame(c,-39,-82,78,79,plank);
    for(const s of [-1,1])edge(c,[[s*32,-73],[-s*32,-9]],'#e4bd7f',7);
    for(const x of [-r+18,r-18])rect(c,x-5,-93,10,84,'#e1c697');
  } else if(b.id==='tower')waterTower(c,r);
  else if(b.id==='mill') {
    siding(c,r-9,94,redPaint);
    edge(c,[[-r,-94],[0,-131],[r,-94]],ink,9);
    rect(c,-6,-154,12,76,'#664234');
    loft(c,0,-19,20);
  } else if(b.id==='pass') {
    for(const s of [-1,1]) {
      frame(c,s*53-6,-76,12,74,plank);
      rect(c,s*53-6,-75,12,10,b.opened?sky:red);
    }
    if(!b.opened) {
      for(let i=-4;i<=4;i++)rect(c,i*10-4,-63,9,59,plank);
      for(const s of [-1,1])edge(c,[[s*45,-63],[-s*45,-10]],ivory,5);
    }
  } else {
    siding(c,r,73,blue?bluePaint:b.id==='garage'?redPaint:plank);
    if(b.kind==='kiosk') {
      frame(c,12-r,-59,b.w-24,57,'#392b2c');
      for(let j=0;j<5;j++)rect(c,16-r,-56+10*j,b.w-32,7,'#907356');
      stripes(c,-r,-15,b.w,15,ivory);
    } else {
      for(const s of [-1,1])edge(c,[[s*(r-7),-68],[-s*(r-7),-6]],'#d6a86e',8);
      if(b.id==='hoist') {
        edge(c,[[-r+8,-73],[-r+8,-133],[r+3,-133]],ink,12);
        rect(c,r-14,-134,4,40,ink);disc(c,r-12,-93,7,9,iron,ivory);
      }
    }
  }
}
function blades(c,b,r,t) {
  if(b.id!=='mill')return;
  c.save();c.translate(0,-121);c.rotate(t*.7+.43);
  for(let i=0;i<8;i++) {
    rect(c,-3,-66,6,66,ink);
    face(c,[[-4,-61],[14,-66],[9,-34],[-4,-28]],i%2?ivory:'#ba4834');
    c.rotate(tau/8);
  }
  disc(c,0,0,13,13,plank,ink,4);disc(c,0,0,5,5,ivory);
  c.restore();
}
function ripples(c,d,l,t,{reducedMotion}={}) {
  if(reducedMotion)t=0;
  for(let i=0;i<32;i++) {
    const y=FOOT+86+i*29;
    if((y>175&&y<305)||(y>360&&y<900))continue;
    rect(c,847+(i*49+t*14)%119,y,19,2,'#94dae3a7');
  }
  specks(c,d,t,16,5,'#ffe69062');
}

// Three industrial generations. The old plant uses cylindrical castings
// and green light leaking through gratings. The tournament hall uses
// diagonal panels and paired signals. Rankin is masonry and wet glass.
const brass='#ad7750',zinc='#8c9283',sludge='#c4ff47';
function acidBasin(c,b) {
  const rand=noise(b.x),x=b.x-b.w*.5,y=b.y-b.h*.5;
  light(c,b.x,b.y,b.w*.9,'#94e52367');
  rect(c,x,y,b.w,b.h,ink);
  grade(c,x+6,y+6,b.w-12,b.h-12,['#1e4415','#81ad29','#acdc4a','#466629']);
  for(let i=0;i<97;i++) {
    const u=x+9+rand()*(b.w-21),v=y+7+rand()*(b.h-18);
    rect(c,u,v,3+rand()*8,2,i%2?'#ceff5898':'#2f541991');
  }
  for(const s of [-1,1]) {
    const u=s<0?x:x+b.w-9;
    frame(c,u,y,9,b.h,zinc);
    for(let i=0;i<4;i++)rect(c,u-1,y+8+i*b.h*.25,11,5,'#563832');
  }
  stripes(c,x,y,b.w,13,'#c39b47');
}
function refinery(c,w,h,l) {
  const rand=noise(3482);
  grade(c,0,-FOOT,w,h,['#111e1e','#38413a','#1a2924']);
  for(let y=-64;y<h;y+=74)for(let x=0;x<w;x+=87) {
    rect(c,x,y,85,71,rand()<.48?'#364035':'#444738');rect(c,x,y,85,3,'#696a4a');
    if(rand()<.4) {
      rect(c,x+10,y+12,65,46,'#102315');
      for(let j=0;j<6;j++) {
        rect(c,x+11,y+15+j*7,62,3,j%2?'#73933a':'#44542b');
        rect(c,x+15+j*11,y+12,3,44,ink);
      }
    }
    for(let j=0;j<11;j++)rect(c,x+rand()*74,y+rand()*64,5,3,j%2?'#2727268c':'#80693788');
  }
  for(const b of terrain(l))acidBasin(c,b);
  routes(c,l,[[21,'#0b171b'],[14,'#968261'],[9,'#453834'],[4,ink],[0,'#625847']],(n,r)=>{
    for(let x=2;x<n-13;x+=13) {
      rect(c,x,-r+4,10,2*r-8,'#332e2b');
      rect(c,x,-r+4,3,2*r-8,'#91745d');
      for(const s of [-1,1]) {
        rect(c,x+4,s*(r-8),6,4,'#323426');
        rect(c,x+5,s*(r-16),3,9,'#91bd468f');
      }
    }
    rect(c,2,-3,n-4,6,'#6b624b');
    for(let x=42;x<n-19;x+=91)for(const y of [-r,r-2]) {
      rect(c,x-14,y-4,28,8,ink);rect(c,x-9,y-2,18,4,sludge);
      light(c,x,y,19,'#9bfe443e');
    }
  });
  c.save();c.translate(820,760);c.scale(1,.7);
  disc(c,0,0,98,98,ink,zinc,5);disc(c,0,0,86,86,'#3b3b33',brass,7);
  disc(c,0,0,72,72,'#90ad30',ink,5);
  for(let i=-4;i<=4;i++) {
    const x=i*14,r=Math.sqrt(69*69-x*x);
    rect(c,x-4,-r,8,r*2,ink);rect(c,x-3,-r,2,r*2,'#77744f');
  }
  for(let i=0;i<12;i++) {
    rect(c,-5,-92,10,11,brass);rect(c,-2,-90,4,6,ink);c.rotate(tau/12);
  }
  rect(c,-67,-5,134,10,ink);rect(c,-63,-4,126,4,zinc);
  light(c,0,0,90,'#ceff2e52');c.restore();
}
function pipe(c,points,width) {
  edge(c,points,ink,width+7);edge(c,points,'#744a3d',width);edge(c,points,'#a07350',width*.65);
  edge(c,points,'#c49d68',width*.23);
}
function dial(c,x,y,r) {
  disc(c,x,y,r,r,'#392b26',ink,4);disc(c,x,y,r-5,r-5,'#b3b78a',brass,3);
  for(let j=0;j<=8;j++) {
    const a=-j*Math.PI/8;
    rect(c,x+Math.cos(a)*(r-9),y+Math.sin(a)*(r-9),3,3,ink);
  }
  edge(c,[[x,y],[x+r*.41,y-r*.55]],'#a92c20',3);
  disc(c,x,y,4,4,ink);
}
function reactor(c,r,h) {
  for(const s of [-1,1]) {
    const x=s*(r-15);
    pipe(c,[[x,-21],[x,-h+23],[x-s*14,-h+7],[0,-h+7]],15);
    for(let y=-h+33;y<-25;y+=47)frame(c,x-11,y,22,10,iron);
  }
  const a=r*.65;
  grade(c,-a,-h+13,2*a,h-19,['#0d251a','#2e6221','#9ec232','#527622','#142916'],true);
  grade(c,-a,-h*.67,2*a,h*.55,['#3d7929','#c8ff41','#7fa126','#3e681a'],true);
  disc(c,0,-h*.66,a,10,'#89cd2e',sludge,3);
  for(let j=0;j<17;j++) {
    const x=(j*31%(2*a-10))-a+5;
    rect(c,x,-h*.61+(j*13%(h*.42)),3+j%3,4,'#daff779d');
  }
  rect(c,-a*.7,-h+19,a*.16,h-47,'#ffffcb4a');
  rect(c,a*.33,-h+19,a*.08,h-40,'#d7f46981');
  for(const y of [-h+7,-h*.42,-32]) {
    grade(c,-a-7,y,2*a+14,21,[ink,brass,'#dec986','#706357',ink],true);
    for(let j=-2;j<=2;j++)rect(c,j*a*.39-2,y+7,5,6,ink);
    rect(c,-a-7,y+18,2*a+14,4,ink);
  }
  disc(c,0,-h+6,a+7,11,iron,ink,4);
  frame(c,-a*.59,-h-9,a*1.18,13,brass);
  for(let j=-1;j<=1;j++)rect(c,j*11-3,-h-5,6,4,sludge);
  frame(c,-r,-18,r*2,17,'#4c443c');stripes(c,8-r,-16,r*2-16,13);
  if(r>78)dial(c,0,-h*.42+8,23);
}
function valve(c,x,y,r) {
  disc(c,x,y,r,r,'#333031',ink,5);
  disc(c,x,y,r-4,r-4,null,'#cc5e35',5);
  c.save();c.translate(x,y);
  for(let j=0;j<6;j++) {
    rect(c,-3,4-r,6,r-4,'#d57741');c.rotate(tau/6);
  }
  c.restore();disc(c,x,y,9,9,iron,blackPipe,3);
}
const blackPipe='#241c23';
function refineryProp(c,b,r) {
  if(b.id==='reaction'||b.id==='catalyst')reactor(c,r,b.id==='reaction'?172:142);
  else if(b.id==='pass') {
    for(const s of [-1,1]) {
      const x=s*(r-7);
      frame(c,x-8,-75,16,75,brass);
      rect(c,x-5,-70,10,23,b.opened?sludge:red);
    }
    if(!b.opened) {
      for(const y of [-45,-22])pipe(c,[[-48,y],[48,y]],12);
      valve(c,0,-38,26);
    }
  } else if(b.id==='pipe'||b.id==='exhaust'||b.id==='riser') {
    pipe(c,[[-r*.67,-4],[-r*.67,-104],[0,-124],[r*.67,-104],[r*.67,-4]],r*.5);
    for(const s of [-1,1])frame(c,s*r*.67-r*.32,-63,r*.64,11,iron);
    if(b.id==='exhaust')dial(c,0,-82,28);
    else valve(c,0,-44,Math.min(25,r*.65));
    frame(c,-r,-12,b.w,10,zinc);
  } else if(b.id==='drain'||b.id==='valve') {
    frame(c,-r*.71,-93,r*1.42,91,'#5b5147');
    stripes(c,-r*.8,-18,r*1.6,18);
    valve(c,0,-65,r*.73);
  } else {
    frame(c,-r,-86,b.w,84,'#584838');
    for(let i=0;i<4;i++) {
      const x=-r+(i+.5)*b.w/4;
      frame(c,x-b.w*.107,-78,b.w*.214,68,iron);
      for(let j=0;j<5;j++)rect(c,x-b.w*.075,-72+j*9,b.w*.15,5,ink);
      rect(c,x-7,-23,14,5,sludge);
    }
    if(b.id==='purge') {
      pipe(c,[[-r*.75,-90],[-r*.75,-126],[r*.45,-126],[r*.45,-90]],18);
      dial(c,0,-117,29);
    } else dial(c,0,-79,24);
  }
}
function vapours(c,d,l,t,{reducedMotion}={}) {
  if(reducedMotion)t=0;
  c.save();c.translate(0,FOOT);
  for(const b of l.landmarks) {
    const tank=b.id==='catalyst'||b.id==='reaction';
    if(b.id.startsWith('outer-')||(!tank&&b.kind!=='plinth'))continue;
    for(let i=0;i<11;i++) {
      const x=b.x+(i*53%(b.w*.52))-b.w*.26+3*Math.sin(t+i);
      const y=b.y+b.h*.39-(i*11+t*16)%(b.h*.69);
      disc(c,x,y,1+i%4,2+i%4,null,'#ddffb8a4',1.5);
    }
    const y=b.y-b.h*.27;
    for(let i=0;i<4;i++) {
      const lift=(i*17+t*11)%72;
      light(c,b.x+Math.sin(t+i)*b.w*.25,y-lift,25+lift*.48,'#a7f25437');
    }
  }
  c.restore();
}

const cyan='#4be4ff',crimson='#ff4159',chrome='#b7c8d7';
function hazardPit(c,b) {
  const x=b.x-b.w*.5,y=b.y-b.h*.5;
  rect(c,x,y,b.w,b.h,ink);
  for(let i=0;i<5;i++) {
    const n=i*6;
    rect(c,x+n,y+n,b.w-n*2,b.h-n*2,i%2?ink:'#344363');
  }
  grade(c,x+25,y+25,b.w-50,b.h-50,['#1d353f','#2b8648','#81c754']);
  for(let j=25;j<b.w-26;j+=17) {
    rect(c,x+j,y+24,6,b.h-48,ink);
    rect(c,x+j,y+24,2,b.h-48,zinc);
  }
  for(const s of [-1,1]) {
    const v=b.y+s*(b.h*.5-8);
    rect(c,x+7,v,b.w-14,4,b.x<820?crimson:cyan);
  }
}
function arenaFloor(c,w,h,l) {
  const rand=noise(117);
  grade(c,0,-FOOT,w,h,['#111d36','#172642','#211630']);
  for(let y=-60;y<h;y+=74)for(let x=0;x<w;x+=109) {
    const u=x-(y%148===14?54:0);
    const panel=[[u,y+20],[u+18,y+3],[u+85,y+3],[u+106,y+20],[u+106,y+54],[u+86,y+71],[u+19,y+71],[u,y+54],[u,y+20]];
    face(c,panel,rand()>.5?'#263450':'#22304c');edge(c,panel,ink,3);
    edge(c,panel.slice(0,4),'#475375',2);
    for(let i=0;i<4;i++)edge(c,[[u+28+i*13,y+46],[u+38+i*13,y+26]],ink,5);
    rect(c,u+24,y+61,56,2,rand()>.95?cyan:'#35456b');
  }
  for(const b of terrain(l))hazardPit(c,b);
  routes(c,l,[[21,'#060b1e'],[14,'#5d6992'],[8,ink],[0,'#3f4b65']],(n,r,id)=>{
    const tint=id.toLowerCase().includes('blue')||id==='tunnel'||id==='loop'?cyan:crimson;
    for(const s of [-1,1]) {
      const y=s*(r-5);
      rect(c,0,y-3,n,6,ink);rect(c,0,y-1,n,3,tint);
      if(id==='crossing'||id==='join')rect(c,0,y-1,n,3,s<0?crimson:cyan);
    }
    for(let x=14;x<n-13;x+=42) {
      rect(c,x,9-r,2,2*r-18,ink);rect(c,x+2,9-r,2,2*r-18,'#637595');
      for(const s of [-1,1])rect(c,x-4,s*(r-11),10,3,ink);
    }
    for(let x=52;x<n-22;x+=138) {
      edge(c,[[x-7,-11],[x+4,0],[x-7,11]],chrome,4);
      edge(c,[[x+2,-11],[x+13,0],[x+2,11]],tint,3);
    }
  });
  // Two independent power feeds through a recessed scoring diamond.
  c.save();c.translate(820,760);c.scale(1,.73);
  for(const [r,color] of [[121,ink],[113,chrome],[107,'#2d3856'],[84,ink]])face(c,[[0,-r],[r,0],[0,r],[-r,0]],color);
  for(const s of [-1,1]) {
    const tint=s<0?crimson:cyan;
    edge(c,[[0,-97],[s*96,0],[0,97]],tint,6);
    face(c,[[s*6,-51],[s*55,0],[s*6,51],[s*24,0]],tint);
    light(c,34*s,0,50,tint+'49');
  }
  c.restore();
}
function vanes(c,x,y,r,t) {
  c.save();c.translate(x,y);c.rotate(t);
  for(let j=0;j<12;j++) {
    const tint=j<6?crimson:cyan;
    face(c,[[0,-r],[r*.3,-r*.91],[r*.17,-r*.61],[-r*.06,-r*.68]],tint);
    rect(c,0,-r*.88,r*.13,3,white);
    c.rotate(tau/12);
  }
  c.restore();
}
function energyColumn(c,r,tint) {
  const outline=[[-r,-4],[-r*.87,-101],[-r*.48,-112],[-r*.25,-177],[r*.25,-177],[r*.48,-112],[r*.87,-101],[r,-4],[-r,-4]];
  face(c,outline,'#2f3956');edge(c,outline,ink,6);
  for(const s of [-1,1]) {
    const ridge=[[s*(r-11),-13],[s*(r-22),-92],[s*r*.36,-105],[s*r*.19,-169]];
    edge(c,ridge,chrome,9);edge(c,ridge,tint,4);
    face(c,[[s*r*.88,-13],[s*r*.34,-13],[s*r*.27,-66],[s*r*.72,-90]],ink);
    for(let j=0;j<5;j++)rect(c,s*r*.56-9,-27-j*9,19,4,tint);
  }
  const lens=[[0,-149],[24,-95],[0,-40],[-24,-95],[0,-149]];
  face(c,lens,ink);edge(c,lens,chrome,4);
  face(c,[[0,-134],[16,-95],[0,-58],[-16,-95]],tint);
  edge(c,[[0,-119],[5,-96],[0,-71]],white,3);
  light(c,0,-95,54,tint+'a0');
  frame(c,-r,-18,r*2,16,iron);rect(c,-r*.64,-14,r*1.28,5,tint);
}
function arenaProp(c,b,r) {
  const left=b.id==='red'||b.id==='ledge'||b.id==='switch';
  const tint=left?crimson:cyan;
  if(b.id==='red'||b.id==='blue')energyColumn(c,r,tint);
  else if(b.id==='core') {
    for(const s of [-1,1]) {
      const rail=[[s*r,0],[s*r*.78,-46],[s*r*.72,-128],[s*r*.42,-165]];
      edge(c,rail,ink,28);edge(c,rail,iron,19);edge(c,rail,s<0?crimson:cyan,5);
    }
    disc(c,0,-92,83,83,ink,chrome,7);
    disc(c,0,-92,77,77,'#152440',iron,7);
    disc(c,0,-92,42,42,ink,chrome,3);
    for(const s of [-1,1]) {
      const tint=s<0?crimson:cyan;
      const x=s*8;
      edge(c,[[x,-121],[s*29,-92],[x,-63]],tint,9);
      frame(c,s*53-36,-20,72,17,iron);rect(c,s*53-28,-15,56,4,tint);
    }
  } else if(b.id==='pass') {
    for(const s of [-1,1]) {
      const x=s*(r-6);
      frame(c,x-8,-74,16,73,iron);
      rect(c,x-4,-67,8,56,b.opened?'#c2ff6c':s<0?crimson:cyan);
    }
    if(!b.opened) {
      rect(c,-43,-63,86,56,'#9b80ff79');
      for(let y=-60;y<-6;y+=8)rect(c,-43,y,86,2,y%16===-12?crimson:cyan);
      edge(c,[[-13,-46],[12,-22]],white,5);edge(c,[[13,-46],[-12,-22]],white,5);
    }
  } else if(b.kind==='stacks') {
    frame(c,-r,-108,b.w,104,iron);
    for(const s of [-1,1]) {
      const x=s*r*.35;
      frame(c,x-r*.27,-92,r*.54,78,ink);
      for(let i=0;i<7;i++)rect(c,x-r*.19,-84+i*9,r*.38,5,i%2===0?tint:'#465975');
      edge(c,[[s*r*.75,-4],[s*r*.75,-73],[s*r*.42,-116]],chrome,6);
    }
    rect(c,-r*.7,-106,r*1.4,6,b.id==='arch'?crimson:cyan);
  } else {
    frame(c,-r,-87,b.w,84,'#253153');
    frame(c,8-r,-77,b.w-16,52,ink);
    for(let i=0;i<6;i++) {
      const x=14-r+i*(b.w-27)/6;
      rect(c,x,-35-5*i,9,7+5*i,tint);
    }
    for(let x=14-r;x<r-16;x+=23)rect(c,x,-17,13,6,white);
  }
}
function score(c,b,r,t) {
  if(b.id==='core')vanes(c,0,-92,68,t*.89);
  if(b.id==='red'||b.id==='blue') {
    const x=(r-7)*Math.sin(t*1.43);
    light(c,x,-11,15,'#efffff9d');rect(c,x-3,-13,7,3,white);
  }
}
function rails(c,d,l,t,{reducedMotion}={}) {
  if(reducedMotion)t=0;
  c.save();c.translate(0,FOOT);
  for(const p of l.paths) {
    if(p.id!=='redLine' && p.id!=='blueLine')continue;
    for(let j=1;j<p.points.length;j++) {
      const [x,y]=p.points[j-1],[u,v]=p.points[j],n=Math.hypot(u-x,v-y);
      const f=((t*94+20*j)%n)/n,a=x+(u-x)*f,b=y+(v-y)*f;
      light(c,a,b,28,p.id==='redLine'?'#ff4159a7':'#4be4ffa7');
      rect(c,a-3,b-3,6,6,white);
    }
  }
  c.restore();
}

const brick='#8a4337',slag='#3c3438';
function wetYard(c,w,h,l) {
  const rand=noise(49217);
  grade(c,0,-FOOT,w,h,['#233744','#423d3d','#303846']);
  for(let y=-64;y<h;y+=41)for(let x=0;x<w;x+=69) {
    const u=x-(((y+64)/41)%2)*35;
    rect(c,u,y,67,39,rand()>.42?'#494447':'#3e4148');
    rect(c,u+1,y+1,65,2,'#766a60');
    for(let i=0;i<5;i++)rect(c,u+rand()*53,y+rand()*32+3,rand()*8+2,2,i%2?'#302c33':'#656365');
  }
  for(const b of terrain(l)) {
    const x=b.x-b.w*.5,y=b.y-b.h*.5;
    rect(c,x,y,b.w,b.h,ink);grade(c,x+6,y+6,b.w-12,b.h-12,['#1d3344','#4e7e8d']);
    for(let i=0;i<51;i++)rect(c,x+rand()*(b.w-26)+6,y+rand()*(b.h-19)+7,rand()*11+2,2,'#91ccdd78');
    for(let i=0;i<3;i++)rect(c,x+14+i*b.w*.33,y,5,b.h,slag);
    for(const s of [-1,1])frame(c,x-4,b.y+s*b.h*.38,b.w+8,5,brass);
  }
  routes(c,l,[[15,'#181823'],[11,'#746a5d'],[7,'#252936'],[3,'#9b7955'],[0,'#616065']],(n,r)=>{
    for(let x=21;x<n-11;x+=27) {
      rect(c,x,-r,2,r*2,ink);rect(c,x+2,-r,2,r*2,fog);
      for(const s of [-1,1]) {
        rect(c,x-4,s*(r-5),8,3,ink);
        rect(c,x-3,s*(r-5),4,2,brass);
      }
    }
    for(let x=27;x<n-38;x+=117)for(let i=0;i<4;i++) {
      rect(c,x+i*7,-r+11,5,r*2-22,'#202736');
      rect(c,x+i*7+1,-r+13,2,r*2-26,'#364554');
    }
  });
  for(let j=0;j<210;j++) {
    const x=rand()*w,y=rand()*h;
    disc(c,x,y,27+rand()*33,7+rand()*11,'#38718b38');
    for(let i=0;i<6;i++)rect(c,x+rand()*53-25,y+rand()*11-5,rand()*13+3,2,i%2?'#a1ebff52':'#17293758');
  }
  c.save();c.translate(820,760);c.scale(1,.74);
  disc(c,0,0,84,84,'#554542',ink,6);disc(c,0,0,72,72,ink,brass,4);
  for(let x=-60;x<=60;x+=12) {
    const reach=Math.sqrt(68*68-x*x);
    rect(c,x-3,-reach,6,reach*2,'#515362');rect(c,x-3,-reach,2,reach*2,'#7b838c');
  }
  for(const s of [-1,1])rect(c,-64,s*28,128,6,'#a56b44');
  for(let i=0;i<16;i++) {
    rect(c,-3,-81,6,5,'#c39658');c.rotate(tau/16);
  }
  c.restore();
}
function masonry(c,x,y,w,h) {
  const rand=noise(w+h);
  rect(c,x-3,y-3,w+6,h+6,ink);
  for(let j=0;j<h-1;j+=10) {
    const off=j%20?12:0;
    for(let i=-off;i<w-3;i+=24) {
      const px=x+Math.max(i,0),a=Math.min(w-Math.max(i,0),i<0?12:23);
      rect(c,px,y+j,a,9,rand()<.52?'#844339':'#a0533d');
      rect(c,px,y+j,a,2,'#ca8255');
    }
  }
}
function factoryGlass(c,x,y,w,h,lit) {
  frame(c,x,y,w,h,iron);
  grade(c,x+3,y+3,w-6,h-6,lit?['#6f3022','#d77639','#ffce7e']:['#20313d','#518899','#93b3af']);
  for(let j=0;j<4;j++)edge(c,[[x+9+j*10,y+6],[x+3+j*10,y+h*.35]],'#d5eaea69',2);
  for(let i=0;i<3;i++)rect(c,x+(i+1)*w/4,y,3,h,ink);
  for(let i=0;i<2;i++)rect(c,x,y+(i+1)*h/3,w,3,ink);
}
function workshop(c,b,r) {
  const n=b.id==='shop'?3:2,h=b.id==='shop'?124:87;
  masonry(c,-r,-h,b.w,h-7);
  for(let i=0;i<n;i++) {
    const span=b.w/n,x=-r+i*span;
    const roof=[[x-5,-h],[x+span-10,-h-58],[x+span,-h-58],[x+span,-h]];
    face(c,roof,'#385364');edge(c,roof,ink,6);
    for(let j=1;j<5;j++) {
      const u=span*j/5;
      rect(c,x+u,-h-j*10,3,j*10,'#7aa6b5');
    }
    edge(c,[roof[0],roof[1]],'#9baaa9',3);
    factoryGlass(c,x+11,-h+18,span-22,h-45,i===1);
    frame(c,x,-h+5,9,h-7,'#4d4750');
    rect(c,x+7,-25,span-12,7,slag);
  }
  frame(c,-r-6,-h,b.w+12,11,iron);
  for(let i=0;i<4;i++)rect(c,13-r+i*b.w/4,-15,b.w/6,6,'#382e2e');
  if(b.id==='shop') {
    for(const s of [-1,1]) {
      const x=s*94;
      frame(c,x-8,-h-2,16,12,ink);rect(c,x-6,-h+6,12,5,gold);
      light(c,x,-h+7,27,'#f9b8519a');
    }
  }
}
function smokestack(c,r,h) {
  const silhouette=[[-r,-4],[-r*.62,-h],[r*.62,-h],[r,-4]];
  c.save();face(c,silhouette,brick);c.clip();masonry(c,-r,-h,2*r,h-4);
  grade(c,-r,-h,2*r,h,['#1c1124aa','#71312c00','#2c1834bb'],true);
  for(let y=-h+4;y<-23;y+=47) {
    rect(c,-r,y,2*r,8,ink);rect(c,-r,y+1,2*r,3,iron);
  }
  c.restore();
  edge(c,silhouette,ink,4);
  frame(c,-r*.73,-h-9,r*1.46,13,slag);
  for(let i=-1;i<=1;i++)rect(c,i*9-3,-h-6,6,4,gold);
  stairs(c,r+5,3,'#a88e6d',slag);
}
function truss(c,r) {
  for(const s of [-1,1]) {
    const x=s*(r-14);
    frame(c,x-10,-144,20,137,'#895239');
    rect(c,x-4,-133,7,114,'#c87d46');
    edge(c,[[x,-101],[x-s*40,-140]],ink,11);
    edge(c,[[x,-101],[x-s*40,-140]],'#b57541',6);
    frame(c,x-14,-21,28,18,iron);
  }
  frame(c,-r-5,-168,2*r+10,29,'#673c32');
  for(let x=-r+12;x<r-16;x+=24)edge(c,[[x-9,-143],[x,-163],[x+10,-143]],'#c88446',5);
  frame(c,-r-5,-173,2*r+10,6,iron);
}
function rankinProp(c,b,r) {
  if(b.id==='shop'||b.id==='offices')workshop(c,b,r);
  else if(b.id==='stack'||b.id==='post')smokestack(c,r,b.id==='stack'?162:91);
  else if(b.id==='crane')truss(c,r);
  else if(b.id==='pass') {
    for(const s of [-1,1]) {
      const x=s*(r-5);
      frame(c,x-7,-76,14,74,brick);
      rect(c,x-5,-74,10,9,b.opened?sky:gold);
    }
    if(!b.opened) {
      for(let j=-3;j<=3;j++)rect(c,j*11-3,-61,6,54,iron);
      for(const y of [-57,-17])frame(c,-43,y,86,8,brass);
      stripes(c,-24,-44,48,13);
    }
  } else if(b.id==='boiler') {
    frame(c,-r,-31,b.w,28,slag);
    grade(c,4-r,-89,b.w-8,66,['#805341','#c47c4c','#65382a',ink]);
    for(let x=14-r;x<r;x+=43)frame(c,x,-92,8,74,iron);
    disc(c,0,-63,27,27,'#472e2c',brass,5);disc(c,0,-63,17,17,gold,ink,4);
    rect(c,-3,-66,12,3,ink);
  } else if(b.id==='siren'||b.id==='vent') {
    frame(c,8-r,-77,b.w-16,70,iron);vent(c,0,-42,29);
    rect(c,-r,-12,b.w,10,slag);
    if(b.id==='siren')disc(c,0,-85,8,9,signal,ink);
  } else {
    masonry(c,2-r,-101,b.w-4,94);
    if(b.id==='fan') {
      frame(c,-54,-112,108,107,iron);disc(c,0,-57,47,47,ink,'#976445',4);
    } else if(b.id==='door') {
      frame(c,-r+10,-84,b.w-20,78,iron);
      rect(c,3-r,-101,b.w-6,7,gold);
      for(let j=0;j<4;j++)rect(c,16-r,-76+j*9,b.w-32,3,ink);
    } else factoryGlass(c,-r+13,-84,b.w-26,67,true);
    frame(c,-r,-108,b.w,8,slag);
  }
}
function millMachines(c,b,r,t) {
  if(b.id==='crane') {
    const x=26*Math.cos(t*.87),lift=8*Math.sin(t*1.43);
    frame(c,x-28,-143,56,18,iron);stripes(c,x-23,-140,46,13);
    for(const s of [-1,1])rect(c,x+s*9,-125,3,61+lift,ink);
    frame(c,x-17,-75+lift,34,21,'#b0693d');
    const hook=[[x,-55+lift],[x,-43+lift],[x+9,-31+lift],[x+7,-20+lift],[x-8,-17+lift],[x-16,-29+lift]];
    edge(c,hook,ink,12);edge(c,hook,'#cf8b46',7);
  } else if(b.id==='fan') {
    c.save();c.translate(0,-57);c.rotate(-t);
    for(let i=0;i<6;i++) {
      face(c,[[0,0],[-13,-34],[2,-41],[17,-26]],'#82928e');
      c.rotate(tau/6);
    }
    c.restore();disc(c,0,-57,11,11,brass,ink,3);
  }
}
function shower(c,d,l,t,{reducedMotion}={}) {
  if(reducedMotion)t=0;
  c.beginPath();
  for(let i=0;i<508;i++) {
    const x=(i*461+t*29)%d.worldW,y=(i*139+t*(246+i%57))%d.worldH;
    c.moveTo(x,y);c.lineTo(x-3,y+12+i%7);
  }
  c.lineWidth=1.5;c.strokeStyle='#9ac5e456';c.stroke();
  for(const b of terrain(l))for(let j=0;j<3;j++) {
    const r=2+(j*7+t*16)%21;
    disc(c,b.x+j*b.w*.25-b.w*.3,b.y+FOOT-18+j*16,r,r*.44,null,'#8dc6dd88');
  }
}

// Jacinto's civic buildings stand on warm marble. Parts of the colonnade
// have come down across the lower walks; blue pennants mark the way out.
const limestone='#c8ad87',marble='#e0c69d',bronze='#937349',banner='#26476c';
function fragments(c,x,y,r) {
  const block=[[x-r,y],[x-r*.72,y-r*.6],[x+r*.34,y-r*.81],[x+r,y-r*.46],[x+r*.6,y+3],[x-r,y]];
  face(c,block,'#7e736d');edge(c,block,'#433a3a',2);
  face(c,[block[1],block[2],block[3],[x,y-r*.35]],marble);
  face(c,[block[3],block[4],[x,y-r*.35]],'#564e4b');
}
function streets(c,w,h,l) {
  const rand=noise(251);
  grade(c,0,-FOOT,w,h,['#9b8064','#826f63','#645651']);
  for(let y=-68;y<h;y+=58)for(let x=0;x<w;x+=105) {
    const u=x+((y+68)%116===0?0:-53);
    rect(c,u,y,102,56,rand()<.5?'#b29877':'#a48e75');
    rect(c,u,y,101,2,'#d7bd93');
    if(rand()<.4)edge(c,[[u+18,y],[u+39,y+23],[u+22,y+35],[u+27,y+56]],'#4e4b50',2);
    for(let i=0;i<7;i++)rect(c,u+rand()*89,y+rand()*51,3+rand()*7,2,i%2?'#8a775f':'#e2cb9958');
  }
  for(const b of terrain(l)) {
    const x=b.x-b.w*.5,y=b.y-b.h*.5;
    rect(c,x,y,b.w,b.h,'#51494b');
    if(b.id==='cistern'||b.id==='basin') {
      grade(c,x+6,y+6,b.w-12,b.h-12,['#394755','#658997']);
      for(let j=0;j<57;j++)rect(c,x+11+rand()*(b.w-32),y+9+rand()*(b.h-23),11,2,'#a8c9cd8f');
      for(const s of [-1,1]) {
        const u=s>0?x+b.w-15:x;
        rect(c,u,y,15,b.h,limestone);
        for(let i=0;i<4;i++)rect(c,u,y+i*b.h*.25,15,3,'#6a5a52');
      }
    } else {
      for(let j=0;j<41;j++)fragments(c,x+6+rand()*(b.w-12),y+12+rand()*(b.h-14),12+rand()*19);
    }
  }
  routes(c,l,[[26,'#4b403c'],[19,'#cfb98e'],[13,'#6f594a'],[8,'#bc935d'],[4,'#615348'],[0,'#c9b797']],(n,r)=>{
    for(let x=4;x<n-13;x+=33) {
      rect(c,x,-r,2,r*2,'#8e7963');
      rect(c,x+3,-r,1,r*2,marble);
      for(const s of [-1,1]) {
        rect(c,x,s*(r-5)-2,30,4,'#836748');
        rect(c,x+3,s*(r-6),6,2,gold);
      }
    }
    for(let x=33;x<n-11;x+=77) {
      const centre=[[x-10,0],[x,-8],[x+10,0],[x,8],[x-10,0]];
      face(c,centre,'#9b8060');edge(c,centre,'#d5bb8b',2);
    }
  });
  for(let j=0;j<228;j++) {
    const x=rand()*w,y=rand()*h;
    for(let k=0;k<6;k++)rect(c,x+rand()*45,y+rand()*24,rand()*8+3,3,k%2?'#634b406b':'#dad5b953');
  }
  // An old marble compass with a broken outer band.
  c.save();c.translate(820,760);c.scale(1,.75);
  disc(c,0,0,94,94,'#3b434c','#584438',8);disc(c,0,0,85,85,banner,limestone,4);
  for(let i=0;i<16;i++) {
    const tip=i%2?-49:-76;
    face(c,[[0,tip],[9,-26],[0,-9],[-9,-26]],i%2?bronze:marble);
    face(c,[[0,tip],[8,-26],[0,-9]],'#ad8751');
    if(i!==3&&i!==8)rect(c,-9,-94,18,8,'#c59966');
    c.rotate(tau/16);
  }
  disc(c,0,0,22,22,'#1c344b',marble,4);
  edge(c,[[-85,-30],[-48,-17],[-52,2],[-21,16]],'#514643',4);
  c.restore();
}
function column(c,x,r,h) {
  grade(c,x-r,-h,2*r,h-4,['#614d43',limestone,'#f1dab0','#836a54','#514b4c'],true);
  for(let i=-1;i<=1;i++)rect(c,x+i*r*.54-1,-h+16,2,h-37,'#58423590');
  for(const y of [-h,-h+9,-21,-11]) {
    rect(c,x-r-5,y,2*r+10,10,'#66584c');rect(c,x-r-5,y,2*r+10,5,marble);
  }
}
function bannerCloth(c,x,y,w,h,t) {
  const sway=4*Math.sin(x+t*1.6);
  face(c,[[x-w,y],[x+w,y],[x+w+sway,y+h-11],[x+sway,y+h],[x-w+sway,y+h-11]],banner);
  edge(c,[[x-w+3,y],[x-w+sway+3,y+h-14],[x+sway,y+h-5],[x+w+sway-3,y+h-14],[x+w-3,y]],gold,2);
  edge(c,[[x-w*.54,y+21],[x,y+34],[x+w*.54,y+21]],ivory,3);
  edge(c,[[x,y+16],[x+sway,y+h-13]],ivory,2);
  rect(c,x-w-5,y-3,2*w+10,6,bronze);
}
function basilica(c,r) {
  disc(c,0,-118,r*.66,65,'#64503f',ink,4);
  disc(c,0,-118,r*.61,60,'#4d6e76');
  for(let j=-3;j<=3;j++) {
    const rib=[[0,-181],[j*14,-162],[j*24,-121]];
    edge(c,rib,'#294044',6);edge(c,rib,'#a7a07c',3);
  }
  rect(c,-13,-190,26,15,bronze);rect(c,-9,-189,18,9,marble);
  rect(c,-r+5,-131,r*2-10,120,'#897363');
  for(let j=-1;j<=1;j++) {
    const x=j*70;
    arch(c,x,-10,32,89,marble,'#2d3747');
    rect(c,x-14,-46,28,37,'#725b4f');rect(c,x-1,-44,3,33,ink);
    for(let i=-1;i<=1;i++)rect(c,x+9*i,-71,4,13,'#efc379');
  }
  const ridge=[[-r,-104],[0,-145],[r,-104],[-r,-104]];
  face(c,ridge,limestone);edge(c,ridge,'#5b483c',8);edge(c,ridge,marble,4);
  disc(c,0,-122,12,12,bronze,marble,3);
  for(let j=-1.5;j<=1.5;j++)column(c,j*70,11,101);
  stairs(c,r+5,4,marble,'#6b5447');
}
function ruins(c,b,r) {
  const rand=noise(b.x);
  const breach=b.id==='breach',n=b.id==='watch'?1:2;
  for(let i=0;i<n;i++) {
    const x=-r+(i+.5)*b.w/n;
    if(breach&&i===1) {
      column(c,x+27,15,66);fragments(c,x+25,-54,23);continue;
    }
    const width=b.w/(n*2);
    rect(c,x-width,-113,width*2,109,'#907d67');
    arch(c,x,-9,width*.83,92,marble,'#263343');
    column(c,x-width+8,10,110);
    rect(c,x-width-1,-120,width*2+3,12,marble);
    rect(c,x-width-1,-109,width*2+3,5,'#5c4538');
    edge(c,[[x+25,-119],[x+8,-105],[x+15,-97],[x+7,-90]],'#4e433d',3);
  }
  if(!breach)column(c,r-9,11,110);
  if(b.id==='library')for(let j=-1;j<=1;j++)rect(c,j*49-14,-135,27,17,limestone);
  stairs(c,r,3,marble,'#695b48');
  for(let j=0;j<(breach?17:5);j++)fragments(c,(breach ? .08 : 0)*r+rand()*r*.8,-rand()*25,10+rand()*15);
}
function jacintoProp(c,b,r) {
  if(b.id==='rotunda')basilica(c,r);
  else if(b.id==='pass') {
    for(const s of [-1,1]) {
      const x=s*(r-8);
      column(c,x,9,83);
      disc(c,x,-84,8,8,b.opened?sky:gold,ink,3);
    }
    if(!b.opened) {
      for(let j=-4;j<=4;j++)rect(c,j*11-3,-61,6,53,charcoal);
      for(const y of [-52,-22])rect(c,-51,y,102,6,bronze);
      disc(c,0,-39,19,19,banner,bronze,4);
      edge(c,[[-11,-42],[0,-32],[11,-42]],ivory,4);
    }
  } else if(b.id==='shield') {
    for(let j=-2;j<=2;j++) {
      const x=j*48;
      const shape=[[x-25,-56],[x-11,-75],[x+16,-75],[x+24,-48],[x+24,-4],[x-25,-4],[x-25,-56]];
      face(c,shape,iron);edge(c,shape,ink,4);
      frame(c,x-17,-58,34,32,banner);rect(c,x-13,-51,26,7,ink);
      rect(c,x-11,-49,19,2,sky);
      fragments(c,x+5,-4,17);
    }
  } else if(b.kind==='turbine') {
    column(c,0,r*.53,101);
    disc(c,0,-114,r*.69,r*.69,banner,bronze,5);
    edge(c,[[-15,-121],[0,-107],[15,-121]],marble,4);rect(c,-2,-130,4,29,marble);
    stairs(c,r,4,marble,'#766251');
  } else ruins(c,b,r);
}
function standards(c,b,r,t) {
  if(b.id==='rotunda')for(const s of [-1,1])bannerCloth(c,s*106,-111,15,71,t);
  if(b.id==='gallery'||b.id==='library')bannerCloth(c,0,-116,15,74,t);
  if(b.id==='statue'||b.id==='sentinel')bannerCloth(c,0,-84,14,61,t);
}
function flakes(c,d,l,t,{reducedMotion}={}) {
  if(reducedMotion)t=0;
  specks(c,d,t,16,24,'#f6d393a4');
}

export default {
  [dust]: {
    plan:souk,ground:floor(plaza),prop:solid(soukProp),air:grit,
    brief:'La rosace du souk fait pivoter le regard vers l’escalier sombre sous les créneaux. Souligner la promenade en zigzag de bordures ocre et de larges dalles claires. Les auvents et les volets verts rythment les croisements. À l’ouest, le tunnel donne un détour ombragé quand les battants sont fermés.',
    sprites:{
      arcade:'Porte du souk. Façade de grès à créneaux, escalier qui se perd dans l’ombre de l’arche centrale, cabochon turquoise et baies étroites à barreaux de bois.',
      dome:'Pavillon aux trois baies. Coupole de faïence bleu canard à nervures dorées avec fleuron en boule, fenêtres jumelles et frise en losanges.',
      terrace:'Terrasse du potier. Haute façade d’argile blonde, trois persiennes vertes, auvent festonné à rayures rouges et crème au-dessus des jarres.',
      mill:'Moulin de la casbah. Tour trapue en pierre de miel, coupole basse turquoise, grand porche en retrait aux claveaux pâles.',
      awning:'Échoppe au soleil. Ombre brune sous une toile rouge et écrue, amphores à lèvres beiges de tailles variées alignées au premier plan.',
      pottery:'Lot de jarres. Trois poteries en terre cuite orange à col étroit, liseré de chaux sur la panse et éclats de lumière au bord des ouvertures.',
      tunnel:'Entrée du souterrain. Maçonnerie ocre ramassée, calotte bleue cerclée de jaune, bouche voûtée découpée dans une ombre très froide.',
      pass:'Porte à deux vantaux. Fermée, lames de bois vert bleu, ferrures sombres, poignées dorées et fanaux ambre. Ouverte, deux montants aux lampes cyan et vide central.',
      well:'Puits du quartier. Margelle circulaire en grès taillé, miroir d’eau turquoise en contrebas, seau suspendu entre deux montants rustiques.',
      shutters:'Comptoir aux rayures vertes. Lambrequin turquoise et crème, frise de céramique, rang de vases rouges se détachant du fond brun.',
      rug:'Marchand de tapis. Trois panneaux de laine bleue et rouge à grand losange brodé de jaune, sous un auvent rayé vermillon à bords arrondis.',
      vault:'Portique du marché. Arcade basse en pierre de sable, marches fuyantes, petites baies en retrait et claveaux contrastés sous un bandeau de mosaïque.'
    }
  },
  [mercy]: {
    plan:rooftop,ground:floor(helipad),prop:solid(mercyProp,rotor),air:nightFog,
    brief:'Les balises rouges découpent les bords du toit dans la nuit. Depuis le cercle d’atterrissage usé, cadrer les patins du véhicule de secours entre le pylône radio et la cage d’escalier. Longer les grilles techniques au nord, puis passer par le rebord est pour contourner la clôture.',
    sprites:{
      helicopter:'Appareil de secours. Fuselage ivoire au ventre rouge, phare jaune dans le nez, haute verrière bleue, porte coulissante et longs patins. Séparer pales et rotor de queue.',
      aerial:'Pylône radio. Grand treillis d’acier évasé à la base, coffrets rouges au centre, mince pointe et feu d’obstacle clignotant sur calque indépendant.',
      stairs:'Accès aux escaliers. Coffrage d’acier bleu, porte à quatre vitres cyan, grille ronde à pales sombres et feu de secours rouge en toiture.',
      tank:'Château d’eau du toit. Fût cylindrique gris bleuté rayé de reflets blancs, cercles de métal noir et hautes jambes dans l’ombre.',
      trolley:'Chariot de nuit. Brancard court aux petites roues en caoutchouc, traverses métalliques en X, coussin pâle et mallette bordeaux.',
      signal:'Relais auxiliaire. Treillis compact en métal bleui sur semelle boulonnée, boîtes de transmission rouge sombre et voyant en pointe.',
      pass:'Clôture de secours. Fermée, grillage tendu entre deux montants à feux rouges, double bande de danger rouge et blanche. Ouverte, seuls les poteaux restent, feux cyan.',
      fans:'Double extracteur. Caisson technique de tôle anthracite à deux bouches circulaires superposées, anneaux clairs et pales graphite.',
      gurney:'Civière d’évacuation. Plateau bleu délavé, roues espacées sous des bras croisés, oreiller blanc verdâtre et trousse rigide rouge au pied.',
      garage:'Local d’entretien. Petit bloc d’acier nervuré, hublots rectangulaires froids de la porte, ventilateur latéral et rampe lumineuse carmin.',
      flue:'Cheminée d’aération. Cuve courte à cerclage anthracite, segments de reflets sur le métal bleuté et pieds étroits à contre-jour.'
    }
  },
  [forts]: {
    plan:twinYards,ground:floor(canal),prop:solid(yardProp,blades),air:ripples,
    brief:'Deux chantiers se font face sur un canal étroit. À gauche, suivre les pales rayées vers les planches rouges de la grange. À droite, repérer le château d’eau et les tôles bleues. Le pont couvert porte l’horloge commune. La passerelle sud dessert les magasins en contournant la barrière côté grange.',
    sprites:{
      barn:'Grange rouge. Pignon à pans coupés, fenêtre de grenier double, façade en planches vermillon et large porte maintenue par une croix de bois blond.',
      mill:'Éolienne de la cour. Cabane en planches rouges, petite vitre azur, roue à pales alternées crème et brique sur axe de laiton. Détacher la roue pour la rotation.',
      span:'Pont de l’horloge. Toit brun à deux pentes, trois travées de poutres croisées, horloge ronde et deux panneaux rouge et bleu aux flèches face à face.',
      tower:'Réserve d’eau. Cuve bleu acier coiffée d’une pointe claire, cerclage épais et quatre longs pieds renforcés de croisillons gris.',
      factory:'Entrepôt bleu. Bardage vertical en tôle froide bordé de montants clairs, baie haute divisée et porte de livraison en bois contreventé.',
      hoist:'Treuil de chargement. Ossature de métal noir et de madriers, traverse supérieure robuste, caisse de bois sous le dispositif de levage.',
      pass:'Barrière du ranch. Fermée, palissade verticale barrée de deux planches écrues en croix, feux rouges sur les côtés. Ouverte, piquets à témoins turquoise.',
      garage:'Garage rouge. Long volet brun à lames horizontales, habillage de bois peint en rouge, seuil de sécurité jaune et noir.',
      loading:'Quai bleu. Rideau à lattes de bois en retrait sous un auvent d’acier bleu, court seuil peint de chevrons jaunes et noirs.',
      stores:'Caisse de transit. Madriers bruns verticaux à joints presque noirs et deux larges feuillards gris rivetés, rebord blond sur chaque lame.'
    }
  },
  [acid]: {
    plan:vats,ground:floor(refinery),prop:solid(refineryProp),air:vapours,
    brief:'Les caillebotis montent en diagonale vers deux cuves de hauteurs inégales. Placer les reflets acides dans les puits et sous les grilles pour détacher les chemins secs du fond vert olive. Au sud-est, le coude près du volant rouge permet d’éviter les tuyaux de barrage.',
    sprites:{
      reaction:'Cuve de réaction. Grande colonne de verre bombé, bain vert fluorescent à bulles, manomètre en façade, tuyaux latéraux de cuivre et socle hachuré jaune.',
      catalyst:'Catalyseur. Réservoir de verre plus bas, bouchon d’acier à trois voyants, ménisque vert anis lumineux et cadran à aiguille rouge sur le collier inférieur.',
      pipe:'Boucle de dérivation. Deux conduites de bronze jointes par un coude en pointe, brides d’acier noir et petite commande rouge à mi-hauteur.',
      drain:'Vidange des bassins. Grand volant orange à six rayons sur fond sombre, écrou central bleu acier et marche zébrée de jaune.',
      exhaust:'Échappement. Tube cuivré à deux pieds, gros manomètre rond cerclé de noir et graduations en encoches sur fond ivoire.',
      riser:'Colonne montante. Tuyau épais de cuivre patiné, bagues foncées et petite roue de réglage rouge sur la conduite.',
      pump:'Poste de pompage. Quatre coffres d’acier à ouïes horizontales, témoins vert pomme en pied et grand cadran sur la conduite supérieure.',
      return:'Retour des fluides. Batterie de panneaux gris à grilles noires, traits de contrôle vert acide et tuyau de retour muni d’un manomètre à aiguille.',
      pass:'Conduites de barrage. Fermées, deux traverses en cuivre, roue rouge et signaux d’arrêt. Ouvertes, colonnes tronquées sur les bords et témoins verts.',
      valve:'Vanne du coude. Volant rouille à six branches avec moyeu d’acier épais sur canalisation horizontale à double bride.',
      purge:'Purge de sécurité. Coffrage technique de tôle bleutée, fentes de ventilation en rangées, voyants vert lime et cadran pâle au-dessus de la purge.'
    }
  },
  [arena]: {
    plan:gantries,ground:floor(arenaFloor),prop:solid(arenaProp,score),air:rails,
    brief:'Le losange de départ lance deux passerelles croisées vers une roue de chronométrage. Les cristaux rouge et cyan prolongent les lignes obliques des garde-corps. La galerie extérieure à droite double le passage sous la barrière violette. Garder les chevrons lisibles sur chaque dalle de métal bleu nuit.',
    sprites:{
      red:'Aiguille écarlate. Socle de graphite à double épaulement, arêtes lumineuses rouges, cristal en losange suspendu entre deux séries de voyants.',
      blue:'Flèche cyan. Pylône anguleux à larges épaules, pointe tronquée, gemme de glace rayonnante au centre et quatre traits bleus de chaque côté.',
      core:'Roue de chronométrage. Douze segments répartis en deux demi-cercles rouge et bleu, chevrons opposés sur le moyeu, grands pieds inclinés à filets lumineux. Isoler la couronne mobile.',
      switch:'Répartiteur rouge. Plaque d’acier sombre à boîtier encastré, liserés vermillon et barres verticales de lumière verte derrière la vitre de contrôle.',
      ledge:'Console du balcon rouge. Écran horizontal à six jauges vertes séparées de montants étroits, rebords anguleux et filet de lumière rouge.',
      ledgeBlue:'Console du balcon bleu. Six colonnes lumineuses vertes sous verre fumé, capot en métal bleu noir et deux lignes de néon cyan.',
      pass:'Champ de séparation. Fermé, écran violet translucide rayé d’un X blanc entre les piliers rouge et bleu. Ouvert, retirer le champ et allumer deux voyants verts.',
      lock:'Sas bleu. Deux évents à lames ardoise et turquoise sous une lourde carapace de métal à angles coupés, renforts gris clair.',
      arch:'Contrefort rouge. Double prise d’air sombre à fines touches de cyan, arceau d’acier oblique et bandeau rouge au sommet.',
      monitor:'Moniteur de coursive. Barre supérieure cyan sur un caisson de tôle indigo, affichage vert en bandes verticales dans un cadre noir.'
    }
  },
  [rankin]: {
    plan:rainyMill,ground:floor(wetYard),prop:solid(rankinProp,millMachines),air:shower,
    brief:'Les plaques de fonte luisantes guident vers la verrière en dents de scie. Intercaler des grilles d’écoulement au rythme des flaques, sous la pluie oblique. La haute cheminée contrebalance le pont roulant à crochet. Contourner la herse par la desserte ouest puis revenir au regard circulaire.',
    sprites:{
      shop:'Atelier des verrières. Mur de brique à trois grandes baies quadrillées, four orangé derrière la baie centrale, trois pans vitrés en dents de scie et deux lampes jaunes.',
      stack:'Cheminée haute. Fût de briques rouges aminci vers le sommet, cercles de fer noir à intervalles réguliers, couronne d’acier rivetée.',
      crane:'Pont roulant. Portique rouille aux pieds blindés, poutre à croisillons jaunes, chariot rayé noir et or. Isoler le crochet suspendu aux deux câbles.',
      fan:'Extracteur mural. Grand disque à pales métalliques en retrait dans une maçonnerie de brique, cerclage de fer et moyeu rouillé. Séparer le disque tournant.',
      arc:'Baie du four. Fenêtre quadrillée de barreaux noirs, éclat orange profond en haut et jaune clair en bas, entourage de briques mouillées.',
      vent:'Aération basse. Petite hélice sombre cerclée d’acier, vis apparentes et encadrement de brique brune à joints pâles.',
      post:'Cheminée secondaire. Court conduit de briques rousses à flancs inclinés, colliers d’acier et chapeau foncé souligné de métal clair.',
      pass:'Herse de l’usine. Fermée, sept barreaux de fer, traverses de bronze et hachures de sécurité jaunes. Ouverte, deux montants métalliques aux veilleuses bleues.',
      door:'Porte de service. Panneau de métal bleu ardoise à grilles horizontales dans un mur de briques, lampe dorée au linteau.',
      boiler:'Chaudière couchée. Long cylindre de cuivre brun sur pied de fonte, cinq colliers sombres rivetés, manomètre rond à fond jaune au centre.',
      offices:'Bureaux vitrés. Deux volumes de brique sous une toiture en dents de scie, cadres de fenêtre noirs, carreaux bleutés traversés de reflets obliques.',
      siren:'Sirène de l’atelier. Ventilateur compact dans un cadre rouillé, axe sombre, avertisseur rouge en hauteur et petit halo sur les briques.'
    }
  },
  [sera]: {
    plan:jacinto,ground:floor(streets),prop:solid(jacintoProp,standards),air:flakes,
    brief:'La rosace marine mène aux marches d’une rotonde intacte encadrée de galeries effondrées. Des éclats de marbre et des fissures coupent les dallages entre les allées à losanges. Au sud, longer les boucliers. À l’est, la guérite signale le retour derrière la grille du parvis.',
    sprites:{
      rotunda:'Rotonde civique. Coupole de cuivre bleui à côtes d’or, fronton triangulaire à médaillon, quatre colonnes cannelées et trois baies éclairées. Détacher les deux étendards bleu marine.',
      gallery:'Galerie des délégués. Deux arcades de pierre blonde, corniche fendue, blocs au pied des marches et longue bannière bleue bordée d’or entre les arches.',
      breach:'Travée éventrée. Une arche profonde à claveaux ivoire, corniche coupée net au-dessus du tas de pierres qui remplace la seconde voûte.',
      statue:'Mémorial du parvis. Colonne de marbre à degrés, disque de bronze émaillé de bleu et mince motif doré à trois branches. Séparer le fanion suspendu.',
      watch:'Guérite du rempart. Arcade solitaire aux joints sombres, corniche fissurée et petits gravats anguleux sur le seuil.',
      pass:'Grille du parvis. Fermée, barreaux d’acier, traverses de bronze, médaillon bleu et fanaux dorés. Ouverte, laisser les colonnes aux feux bleus et dégager le seuil.',
      post:'Borne d’honneur. Fût cannelé en pierre claire sur socle étagé, médaillon bleu cerclé de bronze à insigne géométrique ivoire.',
      shield:'Ligne de boucliers. Cinq plaques d’acier à sommets biseautés, hublots étroits à reflet cyan dans un cadre bleu et gravats au sol.',
      sentinel:'Stèle de la garde. Piédestal clair, emblème rond bleu à filet d’or, longue étoffe marine à pointe brodée sur calque séparé.',
      library:'Bibliothèque du forum. Arcades en retrait sous des assises de pierre brisées, profondes ombres froides, bannière bleue à bord doré et fragments épars sur les marches.'
    }
  }
};
