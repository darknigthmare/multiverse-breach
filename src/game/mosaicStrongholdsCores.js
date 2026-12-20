// Seven independent City layouts. Path coordinates mark the centre of a
// traveller and the floor is painted at the foot of the sprite.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

const castle='Demon Slayer', central='Fullmetal Alchemist', cairo="JoJo's Bizarre Adventure";
const tomb='Overlord Anime', temple='Solo Leveling', campus='Spy x Family', magic='Mashle';
const sprint=(name,...pins)=>run(...STREET_ROUTES[name].slice(3),...pins);

function castlePlan() {
  const high=[[180,245],[397,245],[397,113],[600,113],[600,231],[851,231],[972,110],
    [1233,110],[1233,244],[1423,244],[1423,129],[1624,129],[1740,245]];
  return {
    landmarks:[
      block('stage','stacks',813,442,267,143),
      block('up','stacks',456,429,216,150),
      block('down','stacks',1136,456,224,129),
      block('drum','turbine',1381,447,108,97),
      block('pagoda','kiosk',201,424,130,148),
      block('high','kiosk',1628,404,103,159),
      block('lantern','turbine',1116,231,103,98),
      block('shrine','kiosk',720,100,103,79),
      block('shaft','plinth',219,662,208,87),
      block('lamp','turbine',1484,667,58,98),
      block('pass','gate',1579,667,105,44),
      block('gong','turbine',1670,667,58,93),
      block('rift','plinth',571,918,289,97),
      block('void','plinth',1250,914,404,94)
    ],
    paths:[
      path('score',68,...high),
      path('return',62,[180,245],[68,357],[68,928],[180,1040],[1740,1040],[1740,245]),
      path('tatami',78,[68,569],[817,569],[817,721],[971,721],[971,569],[1740,569]),
      path('stair',62,[397,245],[302,245],[302,569]),
      path('treads',56,[600,231],[624,255],[624,569],[407,569],[407,740],[270,740],[270,812]),
      path('arch',59,[851,231],[851,303],[989,303],[989,569],[971,569]),
      path('beam',48,[624,303],[851,303]),
      path('gallery',57,[1233,244],[1284,295],[1284,569]),
      path('stage',52,[1423,244],[1513,244],[1513,569]),
      path('screens',68,[1579,569],[1579,812]),
      path('lantern',81,[68,812],[1740,812]),
      path('fret',70,[820,721],[820,1040]),
      path('detour',48,[1284,569],[1284,700],[1400,700],[1400,812]),
      path('well',52,[355,812],[355,1040]),
      path('shadow',52,[1650,812],[1650,1040])
    ],
    sites:[site('A',1740,245,'Balcon des gongs','Gong gallery'),site('B',180,1040,'Palier suspendu','Hanging landing')],
    flow:sprint(castle,high[1],high[3],high[5],high[7],high[9])
  };
}
function centralPlan() {
  const watch=[[180,245],[310,115],[518,115],[654,251],[832,251],[960,212],
    [1096,251],[1274,251],[1409,116],[1604,116],[1733,245],[1740,245]];
  return {
    landmarks:[
      block('hq','stacks',871,439,321,149),
      block('guard','kiosk',528,441,188,144),
      block('radio','turbine',1224,447,123,136),
      block('archives','stacks',1502,445,220,136),
      block('west','stacks',227,443,165,144),
      block('watch','turbine',763,112,97,102),
      block('tunnel','plinth',1142,110,239,82),
      block('crater','plinth',261,652,239,87),
      block('outpost','kiosk',1600,664,151,107),
      block('trench','plinth',1372,919,388,98),
      block('cart','turbine',349,911,188,92),
      block('pass','gate',514,911,112,44),
      block('boxes','stacks',668,911,169,102),
      block('signal','turbine',1089,918,67,85)
    ],
    paths:[
      path('watch',65,...watch),
      path('ring',73,[180,245],[180,294],[1563,294],[1740,294],[1740,812],[65,812],[65,360],[180,245]),
      path('council',90,[65,576],[1740,576]),
      path('order',72,[654,251],[665,294],[665,535],[738,608],[940,608],[1109,515],[1109,294],[1096,251]),
      path('seal',83,[820,608],[820,1040]),
      path('west',55,[376,294],[376,576],[563,763],[628,763],[677,812]),
      path('east',54,[1347,294],[1347,576],[1160,763],[1095,763],[1046,812]),
      path('inspection',48,[270,812],[270,740],[517,740],[600,812]),
      path('cordon',71,[65,812],[65,925],[180,1040],[1740,1040],[1740,812]),
      path('alarm',64,[514,812],[514,1040]),
      path('gutter',54,[1650,812],[1650,1040]),
      path('rally',56,[1347,576],[1472,701],[1472,812]),
      path('north',51,[960,212],[960,294])
    ],
    sites:[site('A',180,245,'Avant-poste ouest','Western post'),site('B',1740,1040,'Mur des archives','Archive wall')],
    flow:sprint(central,watch[1],watch[3],watch[5],watch[7],watch[9])
  };
}
function cairoPlan() {
  const upper=[[180,245],[386,245],[516,115],[723,115],[838,230],[1011,230],
    [1151,90],[1312,90],[1452,230],[1572,230],[1670,132],[1740,202],[1740,245]];
  return {
    landmarks:[
      block('arcade','stacks',582,438,284,149),
      block('clock','turbine',890,436,153,151),
      block('cupola','kiosk',1190,442,179,141),
      block('balcony','kiosk',1546,452,190,133),
      block('minaret','stacks',338,430,89,153),
      block('pass','gate',216,430,114,42),
      block('palm','planter',109,430,66,141),
      block('copper','turbine',660,228,88,102),
      block('palms','planter',1271,238,153,100),
      block('cistern','plinth',942,103,201,89),
      block('screen','kiosk',1598,669,164,92),
      block('bath','plinth',431,925,362,97),
      block('well','fountain',1170,917,155,90),
      block('mirror','plinth',1446,918,232,99)
    ],
    paths:[
      path('shade',58,...upper),
      path('patio',85,[66,570],[663,570],[759,666],[974,666],[1070,570],[1740,570]),
      path('passage',63,[216,245],[216,570]),
      path('turn',62,[386,245],[414,273],[414,570],[584,740],[759,740],[759,666]),
      path('faience',62,[838,230],[762,306],[762,659]),
      path('sands',62,[1011,230],[1037,256],[1037,603]),
      path('mirror',60,[762,306],[1037,306],[1161,306],[1161,271]),
      path('dome',66,[1452,230],[1366,316],[1366,570],[1196,740],[974,740],[974,666]),
      path('carpet',72,[820,666],[820,1040]),
      path('vessel',58,[216,570],[386,740],[270,740],[198,812],[1740,812]),
      path('wings',50,[584,740],[512,812]),
      path('alcove',49,[1196,740],[1268,812]),
      path('shade-end',61,[180,245],[44,245],[44,926],[180,1040],[1740,1040],[1740,245]),
      path('step',52,[66,812],[198,812]),
      path('flute',47,[1650,812],[1650,1040]),
      path('marble',50,[1286,812],[1286,1040])
    ],
    sites:[site('A',1740,245,'Terrasse des moucharabiehs','Lattice terrace'),site('B',180,1040,'Cour de l’horloge','Clock courtyard')],
    flow:sprint(cairo,upper[1],upper[3],upper[5],upper[7],upper[9])
  };
}
function thronePlan() {
  const upper=[[180,245],[295,130],[550,130],[653,233],[767,233],[913,87],
    [1085,87],[1231,233],[1345,233],[1448,130],[1625,130],[1740,245]];
  return {
    landmarks:[
      block('throne','stacks',870,443,238,141),
      block('colonnade','stacks',515,429,178,153),
      block('columns','stacks',1212,438,133,150),
      block('tapestry','kiosk',226,446,150,133),
      block('vault','kiosk',1519,441,212,141),
      block('crown','turbine',511,229,91,67),
      block('chandelier','turbine',1386,286,119,57),
      block('west','plinth',236,657,194,88),
      block('east','plinth',1580,675,177,106),
      block('left','turbine',1108,918,92,95),
      block('pass','gate',1223,918,113,42),
      block('right','turbine',1338,918,92,95),
      block('water','plinth',478,912,393,100),
      block('treasure','kiosk',1520,912,158,105)
    ],
    paths:[
      path('vow',61,...upper),
      path('king',115,[870,552],[870,710],[820,760],[870,810],[870,1040]),
      path('audience',81,[70,570],[1740,570]),
      path('wings',65,[653,233],[653,490],[733,570],[870,707],[1007,570],[1087,490],[1087,233]),
      path('gallery',59,[295,130],[358,193],[358,570],[498,710],[667,710],[807,570]),
      path('crypt',59,[1448,130],[1494,176],[1494,344],[1360,344],[1360,570],[1220,710],[1051,710],[911,570]),
      path('balcony',53,[653,292],[1087,292],[1215,292],[1231,233]),
      path('halo',50,[767,233],[960,212],[1087,233]),
      path('perimeter',67,[180,245],[70,355],[70,930],[180,1040],[1740,1040],[1740,245]),
      path('gallery-end',63,[70,812],[1740,812]),
      path('vigil',50,[270,812],[270,740],[468,740],[498,710]),
      path('crypt-end',59,[1360,570],[1457,667],[1457,812]),
      path('seal',69,[1223,812],[1223,1040]),
      path('west',49,[770,812],[770,1040]),
      path('east',49,[1650,812],[1650,1040])
    ],
    sites:[site('A',180,245,'Vestibule des serments','Oath vestibule'),site('B',1740,1040,'Parvis des audiences','Audience landing')],
    flow:sprint(tomb,upper[1],upper[3],upper[5],upper[7],upper[9])
  };
}
function templePlan() {
  const ring=[[180,245],[397,245],[527,115],[699,115],[808,224],[1050,224],[1179,95],
    [1364,95],[1495,226],[1658,226],[1740,245]];
  return {
    landmarks:[
      block('altar','stacks',829,437,267,151),
      block('leftFire','turbine',523,438,144,156),
      block('rightFire','turbine',1140,438,138,146),
      block('shards','stacks',241,446,159,152),
      block('tablet','kiosk',1613,444,111,147),
      block('door','stacks',1387,441,130,114),
      block('shelf','plinth',920,111,161,88),
      block('crack','plinth',208,656,180,118),
      block('obelisk','turbine',1467,667,60,92),
      block('pass','gate',1563,667,109,44),
      block('rune','turbine',1660,667,66,103),
      block('grave','plinth',434,911,288,86),
      block('core','fountain',1174,917,124,111),
      block('stairs','plinth',1449,921,251,90)
    ],
    paths:[
      path('chant',62,...ring),
      path('twin',78,[67,573],[561,573],[703,715],[960,715],[1102,573],[1740,573]),
      path('first',65,[397,245],[397,580],[562,745],[562,812]),
      path('inner',64,[699,115],[699,226],[638,287],[638,527],[717,606],[946,606],[1025,527],[1025,238],[1050,224]),
      path('ledge',58,[638,314],[1025,314],[1195,314],[1195,224],[1179,95]),
      path('shards',62,[1495,226],[1268,226],[1268,573],[1096,745],[1096,812]),
      path('heart',79,[829,606],[829,750],[820,760],[820,1040]),
      path('rim',69,[180,245],[67,358],[67,927],[180,1040],[1740,1040],[1740,245]),
      path('turn',60,[67,812],[1740,812]),
      path('chant-end',55,[270,812],[270,740],[557,740]),
      path('inner-end',46,[1268,573],[1336,641],[1336,812]),
      path('east',63,[1563,573],[1563,812]),
      path('exit',54,[1650,812],[1650,1040]),
      path('return',59,[679,812],[679,1040])
    ],
    sites:[site('A',1740,245,'Salle du second seuil','Second threshold'),site('B',180,1040,'Porte des braises','Ember gate')],
    flow:sprint(temple,ring[1],ring[3],ring[5],ring[7],ring[9])
  };
}
function schoolPlan() {
  const bench=[[180,245],[318,107],[535,107],[655,227],[828,227],[948,107],[1163,107],
    [1293,237],[1430,237],[1562,105],[1652,105],[1740,193],[1740,245]];
  return {
    landmarks:[
      block('hall','stacks',872,437,296,151),
      block('arches','stacks',510,434,231,145),
      block('gym','kiosk',1189,442,142,146),
      block('garden','planter',190,440,161,132),
      block('clock','turbine',1527,429,120,165),
      block('hedge','planter',474,233,88,69),
      block('trees','planter',1162,244,105,82),
      block('pool','plinth',219,650,151,98),
      block('net','kiosk',1611,676,136,137),
      block('bench','kiosk',1098,912,124,97),
      block('bridge','plinth',1398,915,357,92),
      block('left','planter',357,913,196,99),
      block('pass','gate',517,913,109,45),
      block('right','planter',657,913,145,99)
    ],
    paths:[
      path('bell',69,...bench),
      path('run',79,[68,573],[333,573],[452,692],[573,813],[1184,813],[1301,696],[1424,573],[1740,573]),
      path('play',62,[318,107],[318,558],[452,692],[452,813]),
      path('hall',63,[655,227],[675,247],[675,614],[744,683],[999,683],[1068,614],[1068,107]),
      path('faculty',55,[675,314],[1068,314],[1293,314],[1293,237]),
      path('gardens',60,[1430,237],[1362,305],[1362,635],[1301,696],[1301,813]),
      path('square',85,[333,573],[1424,573]),
      path('court',69,[820,573],[820,1040]),
      path('boundary',60,[180,245],[68,357],[68,928],[180,1040],[1740,1040],[1740,245]),
      path('finish',65,[68,813],[573,813]),
      path('track',65,[1184,813],[1740,813]),
      path('ball',50,[270,813],[270,740],[500,740]),
      path('hedge',69,[517,813],[517,1040]),
      path('arch',48,[1650,813],[1650,1040]),
      path('east',49,[1202,813],[1202,1040]),
      path('ring',46,[960,107],[960,212],[1068,212])
    ],
    sites:[site('A',180,245,'Allée du préau','Cloister walk'),site('B',1740,1040,'Sortie des équipes','Team exit')],
    flow:sprint(campus,bench[1],bench[3],bench[5],bench[7],bench[9])
  };
}
function eastonPlan() {
  const court=[[180,245],[364,245],[498,111],[662,111],[769,218],[945,218],[1068,95],
    [1259,95],[1382,218],[1539,218],[1640,117],[1740,217],[1740,245]];
  return {
    landmarks:[
      block('hall','stacks',806,439,256,145),
      block('crests','kiosk',482,439,183,148),
      block('books','turbine',1091,441,114,147),
      block('choux','kiosk',1350,445,149,96),
      block('spire','stacks',1628,429,127,148),
      block('gatehouse','stacks',245,437,140,146),
      block('well','plinth',800,85,129,76),
      block('rift','plinth',1221,235,139,92),
      block('herbs','planter',234,646,176,112),
      block('canal','plinth',1618,674,148,136),
      block('steel','turbine',1122,911,86,99),
      block('pass','gate',1236,911,109,44),
      block('wand','turbine',1352,911,89,100),
      block('trench','plinth',550,915,326,91)
    ],
    paths:[
      path('trial',60,...court),
      path('banner',80,[64,571],[420,571],[511,662],[648,662],[739,571],[943,571],[1034,662],[1171,662],[1262,571],[1740,571]),
      path('quiz',61,[364,245],[350,259],[350,571],[511,732],[511,812]),
      path('supper',59,[662,111],[662,249],[623,288],[623,569],[561,631],[561,662]),
      path('book',56,[945,218],[984,257],[984,541],[1082,639],[1082,812]),
      path('spine',63,[623,305],[984,305],[1090,305],[1090,218],[1068,95]),
      path('broom',58,[1382,218],[1336,264],[1200,400],[1200,527],[1272,599],[1272,812]),
      path('garden',64,[1539,218],[1496,261],[1496,571],[1305,762],[1195,762],[1145,812]),
      path('return',64,[180,245],[64,361],[64,924],[180,1040],[1740,1040],[1740,245]),
      path('dock',73,[64,812],[1740,812]),
      path('passage',68,[1236,812],[1236,1040]),
      path('north',85,[820,571],[820,1040]),
      path('puff',50,[270,812],[270,740],[511,740]),
      path('crests',51,[339,812],[339,1040]),
      path('canal',51,[1650,812],[1650,1040])
    ],
    sites:[site('A',1740,245,'Galerie des grimoires','Grimoire gallery'),site('B',180,1040,'Quai des apprentis','Apprentice quay')],
    flow:sprint(magic,court[1],court[3],court[5],court[7],court[9])
  };
}

const tau=Math.PI*2,round=Math.round;
const coal='#121024',wax='#fff2be',amber='#ffc45d',bronze='#ae5b34',wine='#ae2342';
const mint='#89ffd4',ice='#64e8ff',violet='#d59bff';

function noise(seed) {
  let n=seed;
  return ()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
}
function box(c,x,y,w,h,tint) {
  c.fillStyle=tint;c.fillRect(round(x),round(y),round(w),round(h));
}
function shape(c,tint,points,size=0) {
  c.beginPath();
  for(const [x,y] of points)c.lineTo(round(x),round(y));
  if(size){c.strokeStyle=tint;c.lineWidth=size;c.stroke();}
  else {c.closePath();c.fillStyle=tint;c.fill();}
}
function plate(c,tint,points,edge=coal,width=4) {
  shape(c,edge,[...points,points[0]],width);shape(c,tint,points);
}
function oval(c,x,y,r,h,fill,edge,t=2) {
  c.beginPath();c.ellipse(x,y,r,h,0,0,tau);
  if(fill){c.fillStyle=fill;c.fill();}
  if(edge){c.lineWidth=t;c.strokeStyle=edge;c.stroke();}
}
function shade(c,x,y,w,h,colors) {
  const g=c.createLinearGradient(x,y,x+w,y+h);
  colors.forEach((value,i)=>g.addColorStop(i/(colors.length-1),value));
  return g;
}
function glow(c,x,y,r,tint) {
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,tint);g.addColorStop(1,tint.slice(0,7)+'00');
  box(c,x-r,y-r,r*2,r*2,g);
}
function slab(c,x,y,w,h,tint,lit=wax,dark=coal,b=2) {
  box(c,x-2,y-2,w+4,h+4,coal);box(c,x,y,w,h,tint);
  box(c,x,y,w,b,lit);box(c,x,y,b,h,lit);
  box(c,x+w-b,y+b,b,h-b,dark);box(c,x+b,y+h-b,w-b,b,dark);
}
function gem(c,x,y,r,tint,edge=coal) {
  plate(c,tint,[[x-r,y],[x,y-r],[x+r,y],[x,y+r]],edge);
  box(c,x-2,y-2,3,3,wax);
}
function light(c,x,y,r,tint) {
  oval(c,x,y,r+2,r+2,coal);oval(c,x,y,r,r,tint);
  oval(c,x-1,y-1,r*.48,r*.48,wax);glow(c,x,y,4.4*r,tint+'72');
}
function sparks(c,rnd,x,y,w,h,n,tint) {
  for(let i=0;i<n;i++)box(c,x+rnd()*w,y+rnd()*h,2+rnd()*4,1+rnd()*2,tint);
}
function stairs(c,x,y,r,n,tint,lit,dark,dy=7) {
  for(let j=0;j<n;j++) {
    const b=r-j*5,v=y-dy*(j+1);
    slab(c,x-b,v,b*2,dy,tint,lit,dark,2);
    for(let u=22;u<2*b;u+=47)box(c,x-b+u,v,2,dy,dark);
  }
}
function clockRing(c,x,y,r,n,tint) {
  c.save();c.translate(x,y);
  oval(c,0,0,r,r,null,tint,2);
  oval(c,0,0,r*.81,r*.81,null,tint,2);
  for(let j=0;j<n;j++) {
    box(c,-1,-r,3,r*(j%3?.08:.18),tint);c.rotate(tau/n);
  }
  c.restore();
}
function star(c,x,y,r,n,tint,edge=coal) {
  const pts=[];
  for(let i=0;i<n*2;i++) {
    const a=i*tau/(2*n),d=r*(i%2?.4:1);
    pts.push([x+d*Math.sin(a),y-d*Math.cos(a)]);
  }
  plate(c,tint,pts,edge,2);
}
function groundTiles(c,room,seed,colors,dx,dy) {
  const rnd=noise(seed);
  const {worldW:w,worldH:h}=room;
  box(c,0,0,w,h,colors[0]);
  for(let j=0;j*dy<h;j++) {
    for(let x=j%2?-dx*.5:0;x<w;x+=dx) {
      const y=j*dy;
      box(c,x,y,dx-1,dy-1,colors[1+Math.floor(rnd()*(colors.length-1))]);
      box(c,x,y,dx-2,2,'#fffada22');
      box(c,x,y,2,dy-3,'#fffada18');
      box(c,x,y+dy-3,dx-2,2,'#1c102432');
      sparks(c,rnd,x+3,y+4,dx-13,dy-10,3,'#190f292c');
    }
  }
  c.translate(0,FOOT);
  return rnd;
}
function pool(c,b,rnd,color,rim) {
  const x=b.x-b.w*.5,y=b.y-b.h*.5;
  slab(c,x,y,b.w,b.h,color,rim,coal,6);
  box(c,x+6,y+6,b.w-12,b.h-12,shade(c,x,y,0,b.h,[coal,color]));
  for(let i=0;i<b.w*b.h/162;i++) {
    const u=x+9+rnd()*(b.w-43),v=y+9+rnd()*(b.h-18);
    box(c,u,v,3+rnd()*31,2+rnd()*2,i%3?'#1a184a83':'#8addf887');
    if(i%4===0)box(c,u+3,v-1,8,2,'#e5ffff85');
  }
}
function gap(c,b,rnd,tint,rim) {
  const x=b.x-b.w*.5,y=b.y-b.h*.5;
  slab(c,x,y,b.w,b.h,coal,rim,'#241d39',5);
  box(c,x+6,y+6,b.w-12,b.h-12,shade(c,x,y,0,b.h,['#050722',tint]));
  for(let j=0;j<b.w-23;j+=14) {
    const h=rnd()*b.h*.54+8;
    box(c,x+6+j,y+6,10,h,coal);
    box(c,x+7+j,y+6,3,h,rim+'80');
  }
  sparks(c,rnd,x+10,y+b.h*.37,b.w-25,b.h*.44,round(b.w*.26),'#fff4c682');
}

const lanes={
  [castle]:['#140f21','#87322c','#dc743d','#5f2d2b','#bf8754','#743d33'],
  [central]:['#172236','#536785','#b4c6bc','#293b54','#879a9b','#66757d'],
  [cairo]:['#251531','#8c4e46','#ffcf69','#583341','#b7724f','#5b3045'],
  [tomb]:['#160c2a','#72537d','#ffd886','#351635','#85173e','#be6137'],
  [temple]:['#080e28','#293568','#3b93cc','#192450','#364671','#526c9f'],
  [campus]:['#392a31','#9f6452','#ffe1a3','#905a3a','#cd9a67','#ae7348'],
  [magic]:['#1b153c','#502955','#f2ca75','#4b375f','#8c7fa7','#674578']
};
function streets(c,layout,key) {
  const [ink,shade,rim,channel,pave,trim]=lanes[key];
  c.lineCap=key===cairo||key===campus?'round':'square';
  c.lineJoin=c.lineCap==='round'?'round':'bevel';
  for(const [add,col] of [[14,ink],[10,shade],[6,rim],[1,channel],[-6,pave]]) {
    for(const road of layout.paths)shape(c,col,road.points,road.width+add);
  }
  c.lineCap='butt';
  const step=key===castle?14:key===central?41:key===campus?24:32;
  c.setLineDash([key===castle?3:2,step]);
  for(const road of layout.paths)shape(c,channel+'62',road.points,road.width-9);
  c.setLineDash([]);
  for(const p of layout.paths)for(let k=1;k<p.points.length;k++) {
    const [x,y]=p.points[k-1],[u,v]=p.points[k],len=Math.hypot(u-x,v-y);
    if(len<55)continue;
    c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));
    for(const s of [-1,1]) {
      const a=s*(p.width*.5-8);
      box(c,21,a,len-42,2,trim);
      for(let j=39;j<len-25;j+=61) {
        if(key===castle) {
          box(c,j-5,a-5,10,9,ink);box(c,j-3,a-4,6,6,rim);
        } else if(key===tomb) {
          gem(c,j,a,6,rim,channel);
          for(const d of [-1,1])box(c,j+9*d-2,a-2,5,4,rim);
        } else if(key===temple) {
          shape(c,ice,[[j-6,a-3*s],[j,a-8*s],[j+7,a-3*s]],2);
        } else if(key===magic) {
          star(c,j,a,6,4,rim,shade);
        } else if(key===cairo) {
          plate(c,channel,[[j-12,a],[j,a-5],[j+12,a],[j,a+5]],rim,2);
        } else if(key===campus) {
          box(c,j-6,a-3,12,8,rim);box(c,j-4,a-2,8,5,trim);
        } else {
          box(c,j-9,a-4,18,8,channel);box(c,j-7,a-2,14,4,rim);
        }
      }
    }
    c.restore();
  }
}

// Props are painted from the bottom middle of the collision rectangle.
// Cache both states independently. Actor fading stays outside the cache.
function raised(draw) {
  const cache=new WeakMap();
  return function prop(c,room,b,time,{player}={}) {
    if(b.kind==='plinth')return;
    c.save();c.translate(b.x,b.y+FOOT+b.h/2);
    if(player && Math.abs(player.x-b.x)<b.w/2+21 && player.y<b.y && player.y>b.y-302)c.globalAlpha*=.35;
    if(!b.opened)oval(c,5,-4,b.w*.54,16,'#080e2394');
    const doc=c.canvas?.ownerDocument;
    if(!doc)draw(c,b);
    else {
      let atlas=cache.get(c);
      if(!atlas){atlas=new Map();cache.set(c,atlas);}
      const key=b.id+(b.opened?'-open':'');
      const px=Math.ceil(b.w*.5)+84;
      if(!atlas.has(key)) {
        const layer=doc.createElement('canvas');
        layer.width=2*px;layer.height=414;
        const brush=layer.getContext('2d');
        brush.translate(px,364);draw(brush,b);
        atlas.set(key,layer);
      }
      c.drawImage(atlas.get(key),-px,-364);
    }
    c.restore();
  };
}

function castleGround(c,room,layout) {
  c.save();
  const rnd=groundTiles(c,room,23,['#180e20','#35202b','#47232b','#4a2732','#572a33'],111,22);
  for(let j=0;j<82;j++) {
    c.save();c.translate(rnd()*2880,rnd()*1800);c.rotate(Math.floor(rnd()*4)*tau/4);
    for(let i=0;i<3;i++) {
      const x=43*i;
      slab(c,x,0,41,95,'#713c37','#b87046',coal);
      for(let k=0;k<8;k++)box(c,x+3,4+k*11,35,3,'#421b29');
      box(c,x+18,0,3,95,'#920e245c');
    }
    c.restore();
  }
  for(const b of layout.landmarks) {
    glow(c,b.x,b.y,Math.max(b.w,97),'#190c23b3');
    if(['shaft','rift','void'].includes(b.id))gap(c,b,rnd,'#872035','#e98742');
  }
  streets(c,layout,castle);
  for(const [x,y,r] of [[820,760,87],[270,740,42],[960,212,51],[1650,1010,38]]) {
    c.save();c.translate(x,y);c.scale(1,.7);c.rotate(tau/8);
    slab(c,-r,-r,r*2,r*2,'#7f242c',amber,coal,5);
    for(let i=0;i<4;i++) {
      const a=r*.8,b=r*.43;
      slab(c,-a,-a,a*1.35,b,'#d7a552',wax,'#5a2927');
      for(let j=0;j<8;j++)box(c,-a+5+j*a*.16,-a+3,2,b-6,'#85513988');
      c.rotate(tau/4);
    }
    star(c,0,0,r*.39,8,amber);c.restore();
  }
  c.restore();
}
function alchemy(c,x,y,r) {
  c.save();c.translate(x,y);c.scale(1,.66);
  oval(c,0,0,r,r,'#172a46a1','#2d4359',5);
  clockRing(c,0,0,r,48,'#a7f2eb');
  for(let i=0;i<6;i++){
    const a=r*.7;
    if(i<2)shape(c,ice,[[0,-a],[a*.87,a*.5],[-a*.87,a*.5],[0,-a]],2);
    oval(c,0,-a,r*.14,r*.14,'#173355',ice,2);
    box(c,-2,-a-4,4,8,wax);c.rotate(tau/6);
  }
  oval(c,0,0,r*.33,r*.33,null,wax,2);
  glow(c,0,0,r*.66,'#60ecff67');c.restore();
}
function centralGround(c,room,layout) {
  c.save();
  const rnd=groundTiles(c,room,79,['#1d2434','#394450','#46545a','#3e4c57','#394557'],54,54);
  for(let x=112;x<2800;x+=305)for(let y=107;y<1700;y+=233) {
    c.save();c.translate(x,y);c.scale(1,.65);
    clockRing(c,0,0,85,32,'#6dcce14d');c.restore();
  }
  for(const b of layout.landmarks) {
    if(['tunnel','crater','trench'].includes(b.id))gap(c,b,rnd,'#774235','#96837e');
    else glow(c,b.x,b.y,b.w+28,'#0e12276c');
  }
  streets(c,layout,central);
  for(const [x,y,r] of [[820,760,113],[960,212,62],[270,740,47],[1650,1010,48],[337,576,54],[1410,576,50]])alchemy(c,x,y,r);
  c.restore();
}
function cairoGround(c,room,layout) {
  c.save();
  const rnd=groundTiles(c,room,64,['#251231','#693147','#562542','#50243a','#754147'],57,29);
  for(let j=0;j<390;j++) {
    const x=(j%26)*112+(Math.floor(j/26)%2)*56,y=Math.floor(j/26)*121;
    star(c,x,y,40,8,'#25103d6b','#e2ae5344');
    gem(c,x,y,8,'#dca45670','#462331');
  }
  for(const b of layout.landmarks) {
    if(b.id==='bath'||b.id==='cistern'||b.id==='mirror')pool(c,b,rnd,'#28578a',amber);
    else {
      const x=b.x,y=b.y;
      shape(c,'#1909239f',[[x-b.w*.41,y],[x+b.w*.4,y],[x+b.w*.4-73,y+139],[x-b.w*.37-79,y+129]]);
    }
  }
  streets(c,layout,cairo);
  for(const [x,y,r] of [[820,760,116],[960,212,47],[270,740,54],[1650,1010,40]]) {
    c.save();c.translate(x,y);c.scale(1,.61);
    oval(c,0,0,r,r,'#3f2653',amber,4);
    star(c,0,0,r*.87,8,'#985139',amber);
    star(c,0,0,r*.58,8,'#149694',wax);
    for(let i=0;i<9;i++){
      oval(c,0,-r*.91,4,5,wax);c.rotate(tau/9);
    }
    c.restore();
  }
  c.restore();
}
function throneGround(c,room,layout) {
  c.save();
  const rnd=groundTiles(c,room,75,['#050820','#23193a','#211731','#282042','#16182d'],99,54);
  for(let x=65;x<1920;x+=94)for(let y=120;y<1034;y+=143) {
    gem(c,x,y,29,'#1b0e2d','#503959');gem(c,x,y,13,'#5e3a58');
  }
  for(const b of layout.landmarks) {
    if(['east','west','water'].includes(b.id))pool(c,b,rnd,'#432b7a',amber);
  }
  streets(c,layout,tomb);
  for(const x of [515,870,1225]) {
    const y=514;
    for(let j=0;j<26;j++) {
      const v=y+j*7,r=(26-j)*(x===870?3.7:2.4);
      box(c,x-r,v,2*r,7,'#12082050');
      for(const s of [-1,1])box(c,x+r*s+rnd()*3,v,4,6,'#faca7655');
    }
  }
  for(const [x,y,r] of [[820,760,117],[960,212,51],[270,740,51],[1650,1010,48]]) {
    c.save();c.translate(x,y);c.scale(1,.59);
    oval(c,0,0,r,r,'#540d37',amber,5);
    for(let j=0;j<12;j++){
      plate(c,j%2?'#b42a48':'#811733',[[0,0],[r*.14,-r*.68],[0,-r*.95],[-r*.14,-r*.68]],amber,2);
      c.rotate(tau/12);
    }
    gem(c,0,0,r*.29,violet,coal);c.restore();
  }
  c.restore();
}
function templeGround(c,room,layout) {
  c.save();
  const rnd=groundTiles(c,room,98,['#0d1328','#1b223f','#1f2845','#21274a','#23244b'],85,43);
  for(let j=0;j<155;j++) {
    const x=rnd()*2780,y=rnd()*1750;
    const line=[[x,y],[x+38,y+12],[x+47,y+35],[x+88,y+39],[x+103,y+61]];
    shape(c,'#0b1021',line,9);shape(c,'#2c78bc',line,2);
  }
  for(const b of layout.landmarks) {
    if(['shelf','crack','grave','stairs'].includes(b.id))gap(c,b,rnd,'#14599f','#5b709b');
    else glow(c,b.x,b.y,b.w+47,'#060616c6');
  }
  streets(c,layout,temple);
  for(const [x,y,r] of [[820,760,136],[960,212,59],[270,740,49],[1650,1010,53]]) {
    c.save();c.translate(x,y);c.scale(1,.61);
    const arc=Array.from({length:10},(_,i)=>[Math.cos(tau*i/10)*r,Math.sin(tau*i/10)*r]);
    plate(c,'#172647',arc,'#54caff',4);
    for(let i=0;i<10;i++) {
      shape(c,i%2?ice:'#537bca',[[-r*.17,-r*.82],[0,-r*.42],[r*.16,-r*.82]],4);
      c.rotate(tau/10);
    }
    glow(c,0,0,r*.55,'#1c9eff79');c.restore();
  }
  c.restore();
}
function schoolGround(c,room,layout) {
  c.save();
  const rnd=groundTiles(c,room,67,['#3d5732','#526736','#598149','#68864b','#497641'],112,46);
  for(let i=0;i<8300;i++) {
    const x=rnd()*2880,y=rnd()*1800;
    box(c,x,y,3,7,'#c7db6f77');box(c,x+3,y+1,2,8,'#163e3280');
    if(i%27===0)oval(c,x,y,3,3,i%4?wax:amber);
  }
  for(const b of layout.landmarks) {
    if(['pool','bridge'].includes(b.id))pool(c,b,rnd,'#1f9aa3',wax);
    else glow(c,b.x,b.y,b.w+35,'#20162e67');
  }
  streets(c,layout,campus);
  // Two tones of turf. Keep the two running lanes outside the chalk line.
  slab(c,583,596,542,195,'#387450','#fcf5c2','#f6f7bc',4);
  for(let j=0;j<8;j+=2)box(c,587+j*66.75,600,67,187,'#336746');
  for(let i=0;i<1500;i++) {
    const x=591+rnd()*521,y=605+rnd()*169;
    box(c,x,y,3,2,i%3?'#15483754':'#91c36166');
    if(i%4===0)box(c,x+3,y-2,2,4,'#abd27159');
  }
  for(const s of [-1,1]) {
    const x=854+s*198;
    box(c,x,648,3,91,wax);
    for(const v of [648,736])box(c,s===1?x:627,v,31,3,wax);
  }
  for(const x of [626,1082])box(c,x,601,3,182,wax);
  box(c,853,596,4,191,wax);
  oval(c,855,691,84,59,null,wax,3);
  oval(c,855,691,12,9,wax);
  for(const [x,y] of [[960,212],[270,740],[1650,1010]]) {
    oval(c,x,y,53,35,'#754338',wax,4);star(c,x,y,23,5,amber);
  }
  c.restore();
}
function eastonGround(c,room,layout) {
  c.save();
  const rnd=groundTiles(c,room,101,['#1b1935','#3a2c4c','#432c55','#413260','#473863'],58,35);
  for(let j=0;j<260;j++) {
    const x=rnd()*2820,y=rnd()*1770,r=4+12*rnd();
    star(c,x,y,r,4,'#896991','#40275a');
  }
  for(const b of layout.landmarks) {
    if(['well','rift','canal','trench'].includes(b.id))gap(c,b,rnd,'#864eaa',amber);
    else glow(c,b.x,b.y,b.w+20,'#170b2e9a');
  }
  streets(c,layout,magic);
  for(const [x,y,r] of [[820,760,116],[960,212,49],[270,740,51],[1650,1010,45]]) {
    c.save();c.translate(x,y);c.scale(1,.64);
    oval(c,0,0,r,r,'#371d50',amber,4);
    for(let i=0;i<3;i++) {
      oval(c,0,0,r*.89,r*.36,null,'#ffc66d',3);
      c.rotate(tau/3);
    }
    star(c,0,0,r*.39,5,'#ffec93','#bc8041');
    c.restore();
  }
  c.restore();
}

const red='#d3402e',lacquer='#762435';
function lantern(c,x,y,r,tint) {
  box(c,x-1,y-r*2-4,2,r+6,coal);
  oval(c,x,y,r,r*1.35,tint,coal,3);
  oval(c,x,y,r*.54,r*1.17,wax);
  for(const s of [-1,1]) {
    box(c,x-r*.71,y+s*r*1.15-2,r*1.42,5,coal);
    box(c,x-r*.9,y+s*r*.47,r*1.8,2,'#722036bb');
  }
  box(c,x-2,y+r*1.29,4,r*.86,red);glow(c,x,y,r*3.1,tint+'73');
}
function shoji(c,x,y,w,h,orange) {
  const panel=shade(c,x,y,0,h,orange?['#cb5434','#ffcb6e','#ffefd7']:['#7a3a47','#e27c3e','#fbab4c']);
  slab(c,x,y,w,h,panel,bronze,coal,4);
  for(let i=1;i<5;i++)box(c,x+i*w/5,y+3,2,h-5,'#52182a');
  for(let i=1;i<7;i++)box(c,x+3,y+h*i/7,w-7,2,'#52182a');
  box(c,x+w*.5-2,y,4,h,coal);
  box(c,x+2,y+h*.78,w-3,h*.22,coal);
  box(c,x+4,y+h*.8,w-8,h*.15,lacquer);
}
function banister(c,x,y,w,n) {
  slab(c,x,y,w,8,red,amber,coal);
  slab(c,x,y-25,w,6,lacquer,red,coal);
  for(let i=0;i<=n;i++) {
    const u=x+i*w/n;
    box(c,u-3,y-27,6,27,coal);box(c,u-1,y-26,3,26,red);
    box(c,u-3,y-30,6,4,amber);
  }
}
function rafters(c,r,y) {
  plate(c,'#29132d',[[-r,y-34],[-r*.87,y-20],[-r*.44,y-23],[-r*.27,y-46],
    [r*.27,y-46],[r*.44,y-23],[r*.87,y-20],[r,y-34],[r-15,y],[-r+15,y]],coal,6);
  for(let i=-9;i<=9;i++){
    const x=i*r*.09;
    shape(c,'#6a343c',[[x,y-5],[x*.87,y-19]],5);
    box(c,x-3,y,6,6,i%2?red:amber);
  }
  shape(c,bronze,[[-r,y-32],[-r+18,y-5],[r-18,y-5],[r,y-32]],6);
  shape(c,amber,[[-r,y-35],[-r+18,y-8],[r-18,y-8],[r,y-35]],2);
}
function pavilion(c,r,h) {
  stairs(c,0,0,r-4,4,bronze,amber,lacquer);
  for(const side of [-1,1]) {
    const x=r*.61*side;
    shoji(c,x-r*.27,-h-24,r*.54,h,true);
    slab(c,r*.89*side-7,-h-23,14,h,red,bronze,coal,3);
  }
  box(c,-r*.31,-h-24,r*.62,h,coal);
  const a=r*.28;
  for(let i=0;i<5;i++){
    const y=-h-13+i*19,k=a-i*4;
    shape(c,i%2?lacquer:red,[[-k,-29],[-k,y],[k,y],[k,-29]],5);
    box(c,-k,y,k*2,2,amber);
  }
  glow(c,0,-68,r*.66,'#ff432777');
  rafters(c,r,-h-26);
  for(const s of [-1,1]) {
    banister(c,s===1?a:-r,-26,r-a,6);
    lantern(c,s*(r-8),-h+17,10,'#fb5629');
  }
  if(r>81) {
    shoji(c,-54,-h-108,108,52,false);rafters(c,83,-h-110);
    lantern(c,0,-h-75,13,amber);
  }
}
function stairRoom(c,r,inverted) {
  c.save();
  if(inverted){c.translate(0,-195);c.scale(1,-1);}
  shoji(c,-r,-154,2*r,142,false);
  for(let j=0;j<10;j++) {
    const x=-r+2+j*r*.15,y=-9-14*j;
    box(c,x,y-6,2*r-j*r*.15-4,-y+2,coal);
    slab(c,x,y-11,r*.51,12,lacquer,amber,'#371728');
    box(c,x+11,y-34,5,24,red);
  }
  shape(c,coal,[[-r+8,-37],[r*.51,-178],[r-2,-178]],10);
  shape(c,red,[[-r+8,-37],[r*.51,-178],[r-2,-178]],6);
  for(let i=0;i<7;i++){
    const u=-r*.31+i*r*.2,h=32+i*12;
    box(c,u,-h,5,h,lacquer);box(c,u,-h,2,h,bronze);
    box(c,u-2,-14,9,6,red);
  }
  shape(c,lacquer,[[-r*.29,-12],[r*.89,-98]],7);
  shape(c,bronze,[[-r*.29,-14],[r*.89,-100]],2);
  banister(c,-r,-161,r*.96,6);
  lantern(c,-r*.65,-113,11,amber);lantern(c,r*.74,-78,14,'#ff5124');
  c.restore();
}
function gong(c,x,y,r,tint) {
  for(const s of [-1,1])slab(c,x+s*r-5,y-r*2.7,10,r*2.7,red,bronze,coal,2);
  slab(c,x-r-9,y-r*2.64,r*2+18,10,bronze,amber,lacquer);
  const v=y-r*1.34;
  oval(c,x,v,r,r,'#38152c',amber,4);
  clockRing(c,x,v,r*.87,24,bronze);
  oval(c,x,v,r*.54,r*.54,tint,amber,3);
  gem(c,x,v,r*.32,amber);
}
function castleProp(c,b) {
  const r=b.w/2;
  switch(b.id){
    case 'stage':pavilion(c,r,121);break;
    case 'pagoda':pavilion(c,r,102);break;
    case 'up':case 'down':stairRoom(c,r,b.id==='down');break;
    case 'drum':case 'gong':gong(c,0,-8,r-7,b.id==='gong'?red:'#aa5230');break;
    case 'high':case 'shrine':
      shoji(c,-r,-106,b.w,106,b.id==='shrine');rafters(c,r+9,-109);
      banister(c,-r,-15,b.w,6);lantern(c,0,-66,16,'#ff5d20');break;
    case 'lamp':case 'lantern':
      slab(c,-8,-104,16,96,lacquer,red,coal);slab(c,-r,-17,2*r,13,bronze,amber,coal);
      slab(c,-r,-104,2*r,7,lacquer,amber,coal);
      if(b.id==='lamp')lantern(c,0,-64,21,'#ff5222');
      else for(const i of [-1,0,1])lantern(c,i*34,-62,15,i?amber:'#ff5938');
      break;
    case 'pass':
      if(!b.opened) {
        shoji(c,-46,-78,92,72,true);
        gem(c,0,-44,14,red);
      }
      for(const s of [-1,1]){
        slab(c,s*46-6,-90,12,89,lacquer,red,coal);
        lantern(c,s*46,-80,9,b.opened?mint:'#fc6334');
      }
      break;
  }
}

const limestone='#b7b198',navy='#253b59',steel='#727d81',copper='#496d6b';
function flag(c,x,y,w,h,tint,sign) {
  const edge=[[x-w,y],[x+w,y],[x+w,y+h],[x,y+h-9],[x-w,y+h]];
  plate(c,tint,edge,coal,5);
  box(c,x-w+3,y,2,h-7,amber);box(c,x+w-5,y,2,h-7,amber);
  box(c,x+3,y+1,w*.52,h-11,'#08132f45');
  box(c,x-w-4,y-4,w*2+8,4,amber);
  star(c,x,y+h*.47,w*.68,sign,amber);
}
function facade(c,x,y,w,h,n,tint,window) {
  slab(c,x,y-h,w,h,tint,wax,'#454153',3);
  const step=(w-10)/n;
  for(let i=0;i<n;i++) {
    const u=x+5+i*step;
    box(c,u+1,y-h+5,step-3,h-14,'#170f211f');
    const v=y-h+12;
    const pane=shade(c,u,v,0,h-27,[navy,window]);
    slab(c,u+step*.19,v,step*.62,h-27,pane,wax,coal,2);
    box(c,u+step*.5-1,v+2,2,h-30,coal);
    box(c,u+step*.19,v+(h-26)*.45,step*.62,2,coal);
    box(c,u+step*.08,y-16,step*.84,4,wax);
  }
  slab(c,x-4,y-h-5,w+8,10,tint,wax,steel,2);
  slab(c,x-3,y-9,w+6,10,steel,tint,navy,2);
}
function watchRoof(c,x,y,r) {
  plate(c,copper,[[x-r,y],[x-r*.64,y-36],[x+r*.64,y-36],[x+r,y]],coal,6);
  for(let i=-6;i<=6;i++){
    const u=i*r/7;
    shape(c,i<0?'#84b0a1':'#254a56',[[x+u,y],[x+u*.68,y-35]],3);
  }
  slab(c,x-r*.68,y-42,r*1.36,8,steel,wax,coal);
  slab(c,x-r-3,y-4,r*2+6,8,limestone,wax,coal);
}
function headquarters(c,r) {
  stairs(c,0,0,r,4,steel,limestone,navy);
  for(let i=0;i<2;i++)facade(c,-r+8,-29-i*63,r*2-16,62,12,limestone,i?'#b3d9d4':amber);
  watchRoof(c,0,-154,r-1);
  facade(c,-57,-85,114,118,4,limestone,amber);
  watchRoof(c,0,-206,62);
  for(const s of [-1,1]) {
    const x=s*88;
    flag(c,x,-147,18,83,navy,6);
    slab(c,s*53-6,-123,12,96,limestone,wax,steel);
    light(c,s*66,-50,5,amber);
  }
  box(c,-41,-117,82,89,navy);
  for(let i=0;i<4;i++) {
    const x=-36+i*19;
    slab(c,x,-102,16,70,'#6e3d31',amber,'#442d33');
    box(c,x+4,-93,8,26,'#d99e46');
  }
  const crown=[[-68,-109],[0,-151],[68,-109]];
  plate(c,limestone,crown,navy,6);
  shape(c,wax,crown,4);
  star(c,0,-126,14,6,navy,bronze);
  oval(c,0,-176,23,23,wax,navy,4);
  clockRing(c,0,-176,19,12,navy);
  shape(c,navy,[[0,-191],[0,-176],[10,-172]],3);
  box(c,-2,-279,4,40,coal);plate(c,navy,[[0,-277],[46,-269],[37,-261],[45,-255],[0,-253]]);
}
function mast(c,r,h,tint) {
  for(const s of [-1,1]) {
    const line=[[s*r,-10],[s*9,-h]];
    shape(c,navy,line,10);shape(c,steel,line,5);
  }
  for(let j=0;j<7;j++){
    const x=(j%2?1:-1)*r*(1-j*.1);
    const y=-14-(h-28)*j/7;
    shape(c,limestone,[[x,y],[-x*.8,y-(h-28)/7]],4);
  }
  box(c,-2,-h-33,4,42,steel);
  slab(c,-r*.6,-h,r*1.2,9,steel,wax,navy);
  light(c,0,-h-33,5,tint);
}
function crate(c,x,y,r) {
  slab(c,x-r,y-r*1.6,2*r,r*1.6,'#8e6242','#e1b06b','#593344',4);
  shape(c,'#472d34',[[x-r+4,y-4],[x+r-4,y-r*1.6+5]],8);
  shape(c,'#c38d51',[[x-r+4,y-4],[x+r-4,y-r*1.6+5]],5);
  box(c,x-8,y-18,15,7,wax);
}
function centralProp(c,b) {
  const r=b.w/2;
  switch(b.id){
    case 'hq':headquarters(c,r);break;
    case 'guard':case 'west':case 'archives': {
      const n=b.id==='archives'?7:5;
      stairs(c,0,0,r,3,steel,limestone,navy);
      facade(c,-r+7,-23,2*r-14,73,n,limestone,'#98c4c0');
      if(b.id==='guard') {
        facade(c,-66,-96,132,62,4,limestone,amber);
        watchRoof(c,0,-161,73);
        flag(c,0,-110,19,65,navy,6);
      } else {
        watchRoof(c,0,-99,r);
        for(const s of [-1,1])slab(c,s*(r-11)-5,-102,10,79,limestone,wax,steel);
      }
      break;
    }
    case 'radio':case 'signal':
      mast(c,r*.8,b.id==='radio'?171:96,'#ff5537');
      slab(c,-r,-30,2*r,24,steel,limestone,navy);break;
    case 'watch':
      slab(c,-23,-105,46,99,steel,wax,navy);
      facade(c,-r,-64,2*r,58,4,limestone,amber);watchRoof(c,0,-125,r);break;
    case 'outpost':
      facade(c,-r+5,-6,2*r-10,74,3,steel,'#7995b9');
      flag(c,0,-73,17,60,wine,5);
      light(c,0,-91,6,red);break;
    case 'cart':
      for(const s of [-1,1]){
        oval(c,s*55,-21,20,20,coal,steel,4);
        oval(c,s*55,-21,10,10,navy,limestone,2);
      }
      slab(c,-r,-43,2*r,18,copper,steel,coal);
      for(let j=-1;j<=1;j++)crate(c,j*53,-43,24);
      break;
    case 'boxes':
      crate(c,0,-57,29);
      for(let j=-1;j<=1;j++)crate(c,j*53,-7,26);break;
    case 'pass':
      if(!b.opened) {
        for(const y of [-49,-27]) {
          slab(c,-47,y,94,15,wine,limestone,coal);
          for(let j=0;j<5;j++)shape(c,wax,[[j*18-43,y+13],[j*18-34,y+2]],6);
        }
      }
      for(const s of [-1,1]){
        slab(c,s*48-6,-76,12,74,steel,limestone,navy);
        light(c,s*48,-70,6,b.opened?mint:'#f34b29');
      }
      break;
  }
}

const plum='#422042',lapis='#206985',sand='#e69f58',oasis='#1aa5a0';
function horseshoe(c,x,y,r,h,light) {
  const cy=y-h+r+6;
  for(const [k,col] of [[1.13,coal],[1.04,sand],[.94,bronze],[.83,plum],[.65,light]]) {
    oval(c,x,cy,r*k,r*k,col);
    box(c,x-r*k*.77,cy,r*k*1.54,y-cy,col);
  }
  for(let i=0;i<13;i++) {
    const t=(i+.5)*Math.PI/13;
    const u=x+r*Math.cos(t),v=cy-r*Math.sin(t);
    box(c,u-2,v-2,5,6,i%2?plum:wax);
  }
  for(const s of [-1,1]){
    const u=x+r*.83*s;
    slab(c,u-5,cy+6,10,y-cy-6,sand,wax,bronze);
    slab(c,u-8,cy,16,8,bronze,amber,coal);
  }
  for(let i=-1;i<=1;i++) {
    const a=cy+4;
    box(c,x+i*r*.28-1,a,3,y-a,plum);
    for(let j=0;j<3;j++)box(c,x-r*.51,a+(y-a)*j/3,r*1.02,3,plum);
  }
}
function cairoArcade(c,r,n,h) {
  stairs(c,0,0,r,3,bronze,sand,plum);
  slab(c,-r+6,-h,r*2-12,h-23,'#964341',sand,plum);
  const a=(r*2-22)/n;
  for(let k=0;k<n;k++)horseshoe(c,-r+11+a*(.5+k),-22,a*.43,h-52,k%2?oasis:'#de7130');
  slab(c,-r,-h-2,r*2,22,lapis,amber,plum);
  for(let j=0;j<n*3;j++)gem(c,-r+10+j*a/3,-h+9,5,j%2?sand:mint);
  for(let i=0;i<=n;i++) {
    const x=-r+11+i*a;
    slab(c,x-4,-h-14,8,13,bronze,amber,coal);
    gem(c,x,-h-16,6,amber);
  }
}
function onion(c,x,y,r) {
  const p=[[0,-r*1.53],[r*.24,-r*1.21],[r*.66,-r*.95],[r*.92,-r*.61],[r,-r*.24],[r*.94,0]];
  const crown=[...p.map(([u,v])=>[x-u,y+v]).reverse(),...p.map(([u,v])=>[x+u,y+v])];
  plate(c,shade(c,x-r,0,r*2,0,[plum,lapis,'#5ed3b6',lapis,plum]),crown);
  for(const i of [-2,-1,0,1,2])shape(c,i<1?amber:bronze,p.map(([u,v])=>[x+u*i*.36,y+v]),3);
  slab(c,x-r-3,y,r*2+6,9,lapis,amber,plum);
  box(c,x-2,y-r*1.53-20,4,22,amber);
  gem(c,x,y-r*1.53-20,8,amber);
}
function hourglass(c,r) {
  stairs(c,0,0,r,3,bronze,amber,plum);
  for(const s of [-1,1]){
    const x=s*(r-16);
    slab(c,x-6,-183,12,164,bronze,amber,plum);
    light(c,x,-186,7,amber);
    shape(c,wax,[[x,-121],[x+s*7,-100],[x,-79]],4);
  }
  for(const y of [-188,-40])slab(c,-r+4,y,r*2-8,15,bronze,amber,plum,4);
  const tint=shade(c,-45,0,90,0,['#192342','#537794','#293257','#6989ae',lapis]);
  plate(c,tint,[[-46,-172],[46,-172],[40,-143],[6,-105],[40,-69],[46,-41],[-46,-41],[-41,-69],[-6,-105],[-40,-143]],wax,5);
  plate(c,amber,[[-37,-150],[36,-150],[0,-108]],bronze,2);
  box(c,-2,-113,4,63,amber);
  plate(c,sand,[[-42,-42],[-24,-58],[0,-73],[22,-59],[41,-42]],amber,2);
  glow(c,0,-103,57,'#ffb22f68');
  for(let j=-4;j<=4;j++)gem(c,j*14,-181,5,amber);
  oval(c,0,-191,26,26,plum,amber,3);clockRing(c,0,-191,22,18,wax);
  shape(c,amber,[[0,-207],[0,-191],[-14,-191]],3);
}
function palm(c,x,y,r,h,dir) {
  for(let i=0;i<11;i++) {
    const u=x+i*i*.16*dir;
    slab(c,u-7,y-i*h/11-11,14,12,bronze,sand,plum,2);
  }
  const u=x+17*dir;
  for(let j=0;j<8;j++){
    const a=j*tau/8,dx=Math.cos(a)*r,dy=Math.sin(a)*r*.62;
    const points=[[u,y-h],[u+dx*.61,y-h+dy*.43-20],[u+dx,y-h+dy],[u+dx*.46,y-h+dy*.45]];
    plate(c,j%2?'#216350':'#30805b',points,'#222238',3);
    shape(c,j%3?'#98c355':'#f1cb65',points.slice(0,3),2);
  }
  for(const j of [-1,0,1])oval(c,u+j*7,y-h+j%2*4,5,8,bronze,plum);
}
function cairoProp(c,b) {
  const r=b.w/2;
  switch(b.id){
    case 'arcade':
      cairoArcade(c,r,4,156);
      onion(c,-44,-166,33);onion(c,44,-166,33);
      break;
    case 'clock':hourglass(c,r);break;
    case 'cupola':cairoArcade(c,r,3,121);onion(c,0,-137,69);break;
    case 'balcony':cairoArcade(c,r,4,132);break;
    case 'minaret':
      slab(c,-21,-140,42,135,bronze,sand,plum);
      for(const y of [-41,-88,-128])slab(c,-31,y,62,11,lapis,amber,plum);
      horseshoe(c,0,-49,19,73,oasis);onion(c,0,-135,34);break;
    case 'palm':case 'palms':
      if(b.id==='palm')palm(c,0,-4,52,129,1);
      else {
        palm(c,-47,-7,51,118,1);palm(c,38,-8,57,152,-1);
      }
      slab(c,-r,-19,r*2,16,lapis,amber,coal);break;
    case 'copper':
      stairs(c,0,-3,r,2,bronze,amber,plum);
      oval(c,0,-55,r*.82,42,shade(c,-r,0,r*2,0,[plum,bronze,sand,bronze,plum]),coal,4);
      slab(c,-18,-117,36,26,bronze,amber,plum);
      for(const y of [-38,-73])box(c,-r*.75,y,1.5*r,4,amber);
      star(c,0,-54,16,8,lapis,amber);break;
    case 'screen':
      cairoArcade(c,r,4,87);
      for(let j=-8;j<=8;j++)box(c,j*9,-71,3,54,plum);
      break;
    case 'well':
      oval(c,0,-20,r,24,bronze,coal,5);oval(c,0,-31,r,23,lapis,amber,4);
      for(let j=0;j<3;j++)oval(c,0,-33,r*.75-j*14,13-j*3,null,mint,2);
      slab(c,-7,-82,14,52,oasis,amber,plum);
      oval(c,0,-83,r*.51,11,lapis,amber,3);gem(c,0,-97,11,amber);break;
    case 'pass':
      if(!b.opened) {
        slab(c,-48,-67,96,60,plum,bronze,coal);
        for(let i=-3;i<=3;i++)box(c,i*12-3,-62,6,52,oasis);
        star(c,0,-39,26,8,amber);
      }
      for(const s of [-1,1]) {
        slab(c,s*48-6,-82,12,81,lapis,amber,coal);
        light(c,s*48,-86,6,b.opened?mint:amber);
      }
      break;
  }
}

const onyx='#211630',garnet='#7d1036',silver='#a4a4be',purple='#613481';
function royalColumn(c,x,y,r,h) {
  const pillar=shade(c,x-r,0,r*2,0,[onyx,'#704d83','#382c51','#a28498','#231c36','#574477',onyx]);
  slab(c,x-r,y-h,r*2,h,pillar,silver,onyx,3);
  for(let i=0;i<5;i++) {
    const v=y-h+22+i*(h-49)/5;
    shape(c,bronze,[[x-r+2,v+11],[x+r-2,v-5]],8);
    shape(c,amber,[[x-r+2,v+9],[x+r-2,v-7]],2);
  }
  for(const v of [y-15,y-h+5]) {
    slab(c,x-r-5,v,2*r+10,9,bronze,amber,coal);
    gem(c,x,v+3,8,violet);
  }
  for(const v of [y-6,y-h-5])slab(c,x-r-10,v,2*r+20,10,onyx,amber,coal);
  for(const s of [-1,1]) {
    const u=x+s*(r+4);
    plate(c,bronze,[[u-7,y-h],[u,y-h-32],[u+7,y-h]],amber,2);
  }
}
function gothic(c,x,y,r,h,tint) {
  const p=[[x-r,y],[x-r,y-h*.67],[x-r*.76,y-h*.81],[x,y-h],[x+r*.76,y-h*.81],[x+r,y-h*.67],[x+r,y]];
  shape(c,coal,p,18);shape(c,bronze,p,10);shape(c,amber,p,4);shape(c,tint,p);
  for(let i=-1;i<=1;i++) {
    const v=y-h*(i===0?1:.86);
    box(c,x+i*r*.53-1,v,3,y-v,onyx);
  }
  box(c,x-r,y-h*.53,r*2,5,onyx);
  gem(c,x,y-h*.55,r*.32,violet,coal);
}
function throne(c,r) {
  const gradient=shade(c,0,-200,0,157,['#400b28','#c2244e','#690c2d']);
  stairs(c,0,0,r,5,'#4c3b64',amber,onyx);
  box(c,-36,-37,72,37,garnet);box(c,-34,-37,3,37,amber);box(c,31,-37,3,37,amber);
  for(const s of [-1,1]){
    c.save();c.scale(s,1);
    // The gilded wings of the empty seat.
    for(let j=0;j<7;j++) {
      const u=121-j*6,y=-223+j*21;
      const plateEdge=[[28,-156+j*12],[u*.64,y+28],[u,y],[u-9,y+42],[30,-131+j*14]];
      plate(c,j%2?'#9e5633':'#d2843d',plateEdge,coal,5);
      shape(c,amber,plateEdge.slice(0,3),4);
    }
    royalColumn(c,87,-35,12,95);
    light(c,87,-152,8,violet);
    c.restore();
  }
  gothic(c,0,-59,53,149,gradient);
  const crown=[[-44,-175],[-52,-233],[-22,-205],[0,-258],[22,-205],[52,-233],[44,-175]];
  plate(c,bronze,crown,amber,4);gem(c,0,-218,18,violet,onyx);
  glow(c,0,-218,49,'#fb82ff6b');
  for(const s of [-1,1]){
    slab(c,s*43-11,-97,22,63,bronze,amber,coal,4);
    gem(c,43*s,-89,13,violet);
  }
  slab(c,-35,-82,70,25,gradient,amber,coal);
  slab(c,-39,-57,78,19,onyx,amber,coal);
  for(let i=-2;i<=2;i++)gem(c,i*13,-47,5,i%2?violet:amber);
}
function chandelier(c,r,y) {
  oval(c,0,y,r,17,onyx,amber,3);
  oval(c,0,y-7,r,17,bronze,amber,3);
  for(let i=0;i<11;i++) {
    const a=i*tau/11,x=Math.cos(a)*r*.9,v=y+Math.sin(a)*13;
    box(c,x-2,v-26,4,22,wax);light(c,x,v-29,3,violet);
    if(i<6)gem(c,x,v+10,6,mint);
  }
  for(const j of [-1,0,1])shape(c,bronze,[[j*r*.78,y-11],[0,y-96]],3);
  gem(c,0,y-94,8,amber);
}
function throneProp(c,b) {
  const r=b.w/2;
  switch(b.id){
    case 'throne':throne(c,r);break;
    case 'colonnade':case 'columns':
      stairs(c,0,-2,r,3,onyx,amber,coal);
      gothic(c,0,-24,r*.68,165,b.id==='colonnade'?garnet:purple);
      for(const s of [-1,1])royalColumn(c,s*(r-28),-23,18,132);
      break;
    case 'tapestry':
      slab(c,-r,-155,b.w,12,bronze,amber,onyx);
      for(let j=-1;j<=1;j++)flag(c,j*42,-141,21,j===0?133:96,j===0?purple:garnet,8);
      for(const s of [-1,1])royalColumn(c,s*r*.84,-5,9,142);
      break;
    case 'vault':
      slab(c,-r,-149,r*2,148,onyx,silver,coal);
      for(const j of [-1,0,1])gothic(c,j*60,-15,22,105+(j===0?29:0),purple);
      for(const s of [-1,1])royalColumn(c,r*.9*s,-8,10,146);
      break;
    case 'crown':
      stairs(c,0,-2,r,3,purple,amber,coal);
      for(let i=-2;i<=2;i++)plate(c,bronze,[[i*16-7,-28],[i*16,-87+Math.abs(i)*16],[i*16+7,-28]],amber,3);
      slab(c,-r+6,-46,b.w-12,22,bronze,amber,coal);gem(c,0,-37,14,violet);break;
    case 'chandelier':
      stairs(c,0,0,r,2,onyx,amber,coal);slab(c,-8,-72,16,58,purple,amber,coal);
      chandelier(c,r,-68);break;
    case 'left':case 'right':
      royalColumn(c,0,-7,24,112);light(c,0,-129,9,b.id==='left'?violet:amber);break;
    case 'treasure':
      for(let j=0;j<2;j++) {
        const x=-r+(j*2+1)*r*.5;
        oval(c,x,-53,r*.46,33,garnet,amber,4);
        slab(c,x-r*.44,-57,r*.88,52,garnet,amber,coal,4);
        for(const s of [-1,1])box(c,x+s*22-3,-74,7,69,bronze);
        gem(c,x,-39,13,amber);light(c,x,-39,5,mint);
      }
      break;
    case 'pass':
      if(!b.opened) {
        for(let i=-3;i<=3;i++) {
          const y=-62-22*Math.cos(i*.5);
          box(c,i*13-3,y,6,-y-5,bronze);
          gem(c,i*13,y,6,amber);
        }
        slab(c,-46,-37,92,9,bronze,amber,coal);
        gem(c,0,-40,21,violet);
      }
      for(const s of [-1,1]){
        royalColumn(c,s*47,-4,7,75);
        light(c,s*47,-73,5,b.opened?mint:violet);
      }
      break;
  }
}

const granite='#46476b',indigo='#29294c',chalk='#898fab',azure='#2396ff';
function cube(c,x,y,w,h,seed) {
  const rnd=noise(seed);
  const pts=[[x,y+h],[x,y+7],[x+5,y],[x+w-7,y],[x+w,y+8],[x+w,y+h-5],[x+w-8,y+h]];
  plate(c,granite,pts,coal,5);
  shape(c,chalk,pts.slice(1,4),3);
  box(c,x+3,y+10,3,h-15,'#8e98c1');
  box(c,x+w-8,y+7,6,h-11,indigo);box(c,x+7,y+h-6,w-13,5,indigo);
  sparks(c,rnd,x+5,y+5,w-13,h-11,round(w*h/123),'#2d315282');
  if(w>45) {
    const u=x+w*.36,v=y+h*.29;
    const fault=[[u,y],[u+12,v],[u+7,v+5],[u+13,v+16]];
    shape(c,indigo,fault,4);
    shape(c,'#9097b291',fault.map(([a,b])=>[a+3,b]),2);
  }
}
function blueFire(c,x,y,r) {
  glow(c,x,y-r,r*3.1,'#146bffbf');
  const edge=[[-.84,0],[-1.28,-1.2],[-.81,-1.08],[-.71,-2.14],[-.26,-1.76],
    [.11,-3.39],[.53,-2.23],[.48,-1.31],[1.26,-1.9],[1,-.82],[.8,0]];
  for(const [k,col] of [[1,'#2464d9'],[.76,'#2fb6ff'],[.48,'#a1faff'],[.25,'#ffffff']]) {
    shape(c,col,edge.map(([a,b])=>[x+a*r*k,y+b*r*k]));
  }
  for(const [a,b] of [[-1.09,-2.32],[.55,-3.12],[1.13,-2.07]])box(c,x+r*a,y+r*b,4,8,ice);
}
function bowl(c,x,y,r) {
  c.save();c.translate(x,y);
  cube(c,-r*.44,-58,r*.88,52,43);
  cube(c,-r*.69,-18,r*1.38,15,12);
  gem(c,0,-36,10,ice);
  plate(c,indigo,[[-r,-82],[r,-82],[r*.64,-54],[-r*.62,-54]],coal,7);
  for(let i=-3;i<=3;i++) {
    const u=i*r*.23;
    shape(c,chalk,[[u,-82],[u*.8,-58]],4);
  }
  oval(c,0,-82,r,17,coal,chalk,4);
  blueFire(c,0,-84,r*.51);oval(c,0,-83,r*.59,8,wax,ice,3);
  glow(c,0,-69,r*1.5,'#40dbff55');c.restore();
}
function innerDoor(c,r,h) {
  stairs(c,0,-2,r,3,granite,chalk,coal);
  for(const s of [-1,1]) {
    const x=(r-27)*s;
    for(let i=0;i<4;i++)cube(c,x-21,-25-(i+1)*h/4,42,h*.25,39+s*i);
    box(c,x-3,-20-h,6,h-5,indigo);box(c,x-2,-20-h,3,h-7,azure);
  }
  cube(c,-r,-h-48,2*r,35,194);
  gem(c,0,-h-28,16,ice,coal);
}
function altar(c,r) {
  innerDoor(c,r,154);
  panelStone(c,0,-25,67,157);
  // A pale crescent carved across the lintel, lit from below.
  const arc=[];
  for(let j=-9;j<=9;j++)arc.push([j*6,-86-j*j*.34]);
  shape(c,coal,arc,16);shape(c,'#6bacdc',arc,7);
  shape(c,ice,arc.map(([x,y])=>[x,y-3]),2);
  // A second arch and a solitary keystone join the crescent to the lintel.
  shape(c,indigo,[[-54,-115],[0,-161],[54,-115]],12);
  shape(c,azure,[[-54,-115],[0,-161],[54,-115]],3);
  gem(c,0,-116,21,azure,coal);
  gem(c,0,-116,10,wax,ice);
  for(let j=-2;j<=2;j++) {
    const h=46-5*Math.abs(j),x=j*32;
    cube(c,x-15,-206-h,31,h,j+21);
    box(c,x-3,-191-h,6,h-18,indigo);
  }
  for(const s of [-1,1]) {
    blueFire(c,91*s,-27,12);
    box(c,s*41-1,-85,3,23,chalk);
  }
  stairs(c,0,-1,r*.69,4,granite,chalk,coal);
  gem(c,0,-52,11,ice);glow(c,0,-78,58,'#2682f558');
}
function panelStone(c,x,y,r,h) {
  cube(c,x-r,y-h,r*2,h,705);
  for(const sign of [-1,1]) {
    const u=x+(r-9)*sign;
    box(c,u-1,y-h+11,3,h-26,'#2f3155');
    for(let j=0;j<4;j++)box(c,u-4,y-h+16+j*(h-35)/4,9,3,'#467cd1');
  }
}
function templeProp(c,b) {
  const r=b.w/2;
  switch(b.id){
    case 'altar':altar(c,r);break;
    case 'leftFire':case 'rightFire':bowl(c,0,-3,r-4);break;
    case 'shards':
      for(let j=-1;j<=1;j++){
        c.save();c.translate(j*41,-9);c.rotate(j*.19);
        panelStone(c,0,0,23,126-47*Math.abs(j));c.restore();
      }
      cube(c,-r,-19,2*r,16,22);break;
    case 'tablet':
      panelStone(c,0,-15,r-5,140);
      for(let j=0;j<7;j++){
        const w=17+4*(j%3);
        shape(c,j%2?chalk:ice,[[-w,-137+j*14],[w-10,-137+j*14],[w,-131+j*14]],3);
      }
      cube(c,-r,-22,b.w,19,388);break;
    case 'door':innerDoor(c,r,93);blueFire(c,0,-25,11);break;
    case 'obelisk':case 'rune':
      panelStone(c,0,-11,r*.79,b.id==='rune'?88:108);
      gem(c,0,-60,14,ice);
      cube(c,-r,-20,b.w,18,8);break;
    case 'core':
      stairs(c,0,-1,r,4,granite,chalk,indigo);
      for(const s of [-1,1])plate(c,s>0?'#344dbe':'#0ca7f5',[[0,-22],[34*s,-78],[0,-131]],ice,4);
      gem(c,0,-75,16,wax);
      glow(c,0,-65,88,'#43bfff70');break;
    case 'pass':
      if(!b.opened) {
        cube(c,-46,-70,92,68,35);
        for(let i=-2;i<=2;i++)box(c,i*14-3,-60,6,46,indigo);
        gem(c,0,-34,19,ice);
      }
      for(const s of [-1,1]) {
        cube(c,s*46-8,-74,16,71,29);
        light(c,s*46,-66,5,b.opened?mint:ice);
      }
      break;
  }
}

const brick='#a64737',cream='#ffdb94',forest='#215542',pine='#2d7852',lawn='#92c250';
function planter(c,x,y,r,seed) {
  const rnd=noise(seed);
  oval(c,x,y,r,r*.75,forest,coal,4);
  for(let i=0;i<39;i++) {
    const t=i*tau/15,k=rnd();
    const u=x+r*k*.8*Math.cos(t),v=y+r*k*.55*Math.sin(t);
    const a=round((.13+rnd()*.2)*r);
    oval(c,u,v,a,a*.77,forest);
    oval(c,u-2,v-4,a*.89,a*.61,pine);
    oval(c,u-5,v-8,a*.69,a*.49,lawn);
    if(i%3===0)box(c,u-2,v-6,5,4,i%2?wax:amber);
  }
}
function hedge(c,r,tall) {
  const h=tall?118:65;
  slab(c,-r,-h,2*r,h-11,forest,pine,coal);
  for(let j=0;j<2*r;j+=24) {
    const x=-r+14+j;
    box(c,x-10,-h+12,16,h-23,pine);
    planter(c,x,-h+4,18,17+j);
    planter(c,x,-31,17,29+j);
  }
  slab(c,-r,-21,2*r,18,brick,cream,coal);
}
function redBrick(c,x,y,w,h) {
  box(c,x-2,y-2,w+4,h+4,coal);box(c,x,y,w,h,'#7b3734');
  for(let i=0;i<h;i+=9) {
    for(let j=i%2?-11:0;j<w;j+=23) {
      const px=x+Math.max(0,j),a=Math.min(x+w-px,21+Math.min(j,0));
      box(c,px,y+i,a,Math.min(h-i,8),(i+j)%3===0?'#ab583d':'#bb633e');
      box(c,px,y+i,a,1,'#e08457');
    }
  }
}
function portico(c,r,y,h,n) {
  const dx=(2*r-12)/n;
  redBrick(c,-r,y-h,r*2,h);
  for(let j=0;j<n;j++){
    const x=-r+6+dx*(j+.5),v=y-h+dx*.44+10;
    for(const [a,tint] of [[.45,cream],[.39,coal],[.3,pine]]) {
      oval(c,x,v,dx*a,dx*a,tint);
      box(c,x-dx*a,v,2*dx*a,y-v,tint);
    }
    for(let i=0;i<8;i++){
      const a=i*Math.PI/7;
      const u=x+dx*.43*Math.cos(a);
      box(c,u-1,v-dx*.43*Math.sin(a),2,3,bronze);
    }
    box(c,x-dx*.46,v,dx*.92,4,cream);
    box(c,x-2,v-9,3,y-v+9,coal);
    box(c,x+3,v+4,dx*.18,y-v-9,'#69aac0');
  }
  slab(c,-r-6,y-h-5,r*2+12,9,'#c27f4a',wax,brick);
  slab(c,-r-4,y-8,r*2+8,8,bronze,cream,brick);
}
function schoolRoof(c,r,y,h) {
  plate(c,pine,[[-r,y],[-r*.67,y-h],[r*.67,y-h],[r,y]],forest,5);
  for(let j=0;j<h;j+=8){
    const w=r*(1-j/h*.33);
    box(c,-w,y-j,w*2,3,'#50946d');
    for(let i=-w+8;i<w-9;i+=17)box(c,i,y-j-5,2,6,'#195345');
  }
  slab(c,-r*.68,y-h-3,r*1.36,8,forest,cream,coal);
}
function towerClock(c,x,y,r) {
  oval(c,x,y,r+5,r+5,brick,coal,3);oval(c,x,y,r,r,wax,bronze,2);
  clockRing(c,x,y,r-3,24,navy);
  shape(c,navy,[[x+r*.21,y-r*.61],[x,y],[x-r*.55,y]],4);
  oval(c,x,y,3,3,brick);
}
function eden(c,r) {
  stairs(c,0,0,r,4,'#bb784f',cream,brick);
  portico(c,r-7,-28,76,7);
  redBrick(c,-r+6,-168,r*2-12,63);
  schoolRoof(c,r,-167,38);
  for(const s of [-1,1]){
    for(let j=1;j<=2;j++){
      const x=s*(49+j*34);
      slab(c,x-12,-160,24,47,'#446986',cream,navy,3);
      box(c,x-6,-154,12,35,'#84bcbe');
      box(c,x-1,-155,3,38,cream);box(c,x-11,-138,22,3,cream);
    }
    flag(c,56*s,-111,15,67,forest,5);
  }
  redBrick(c,-40,-203,80,175);
  plate(c,brick,[[-51,-202],[0,-244],[51,-202]],cream,6);
  towerClock(c,0,-169,27);
  for(const s of [-1,1]) {
    slab(c,s*36-5,-202,10,174,cream,wax,bronze);
    light(c,s*35,-84,5,amber);
  }
  slab(c,-27,-103,54,76,forest,cream,coal,3);
  box(c,-2,-98,4,69,bronze);
  for(const s of [-1,1]) {
    slab(c,s*11-6,-95,13,39,'#99c9b8',amber,coal,1);
    gem(c,s*11,-48,5,amber);
    planter(c,s*96,-39,36,s+5);
  }
  plate(c,forest,[[-42,-103],[0,-131],[42,-103]],cream,5);
  star(c,0,-115,11,5,amber);
}
function bench(c,r) {
  for(const s of [-1,1]) {
    slab(c,s*r*.7-4,-67,8,64,forest,pine,coal);
    slab(c,s*r*.84-5,-39,10,28,forest,pine,coal);
  }
  for(const y of [-66,-52,-36,-25])slab(c,-r,y,2*r,11,brick,cream,coal,2);
}
function schoolProp(c,b) {
  const r=b.w/2;
  switch(b.id){
    case 'hall':eden(c,r);break;
    case 'arches':
      stairs(c,0,0,r,3,bronze,cream,brick);
      schoolRoof(c,r,-127,42);portico(c,r-6,-24,105,4);
      for(const s of [-1,1])planter(c,r*.81*s,-32,23,s+3);
      break;
    case 'gym':
      schoolRoof(c,r,-144,43);portico(c,r-5,-11,134,3);
      flag(c,0,-128,19,82,forest,5);
      break;
    case 'clock':
      redBrick(c,-34,-167,68,158);
      schoolRoof(c,r,-163,68);towerClock(c,0,-117,29);
      slab(c,-43,-78,86,9,bronze,cream,coal);
      stairs(c,0,-1,r,3,bronze,cream,brick);
      for(const x of [-16,16])slab(c,x-8,-69,16,43,forest,cream,navy);
      break;
    case 'trees':case 'garden':
      for(let j=-1;j<=1;j++){
        const x=j*r*.61,y=j?-81:-130;
        slab(c,x-6,y,12,-y-9,bronze,brick,coal);
        planter(c,x,y,r*.54,j+21);
      }
      hedge(c,r,false);break;
    case 'hedge':case 'left':case 'right':
      hedge(c,r,b.id==='hedge');break;
    case 'net':
      for(let i=-6;i<=6;i++)box(c,i*9,-98,2,88,wax);
      for(let i=0;i<10;i++)box(c,-58,-98+i*9,116,2,wax);
      for(const s of [-1,1])slab(c,s*60-5,-108,10,105,pine,cream,forest);
      slab(c,-r,-109,b.w,8,forest,wax,coal);
      oval(c,0,-19,17,17,'#da292e',coal,3);oval(c,-5,-25,6,4,'#ffb19b');
      break;
    case 'bench':bench(c,r);break;
    case 'pass':
      if(!b.opened) {
        for(let i=-4;i<=4;i++) {
          box(c,i*10-3,-60,6,56,forest);star(c,i*10,-64,6,5,amber);
        }
        for(const y of [-52,-20])slab(c,-45,y,90,8,forest,amber,coal);
        star(c,0,-36,16,5,amber);
      }
      for(const s of [-1,1]){
        redBrick(c,s*46-8,-80,16,76);
        slab(c,s*46-11,-82,22,6,bronze,cream,coal);
        oval(c,s*46,-90,8,8,b.opened?mint:amber,forest);
      }
      break;
  }
}

const amethyst='#512568',iris='#8652ad',teal='#2b776d',clay='#b8654c';
function crest(c,x,y,r,tint,n) {
  const rim=[[x-r,y-r],[x+r,y-r],[x+r*.86,y+r*.25],[x,y+r],[x-r*.86,y+r*.25]];
  plate(c,tint,rim,coal,7);shape(c,amber,[...rim,rim[0]],3);
  shape(c,'#19093859',[[x,y-r+3],[x+r-4,y-r+3],[x+r*.78,y+r*.24],[x,y+r-3]]);
  star(c,x,y-r*.21,r*.56,n,wax,bronze);
}
function cone(c,x,y,r,h,dir,tint) {
  const edge=[[x-r,y],[x-r*.63,y-h*.33],[x+dir*r*.12,y-h*.77],[x+dir*r*.33,y-h],[x+r*.69,y-h*.32],[x+r,y]];
  plate(c,tint,edge,coal,6);
  for(let j=1;j<=7;j++){
    const u=x+dir*j*r*.035,v=y-j*h*.12,w=r*(1-j*.129);
    shape(c,j%2?'#391b4b':'#9477b8',[[u-w,v],[u,v+4],[u+w,v]],4);
  }
  slab(c,x-r-4,y,r*2+8,10,bronze,amber,coal);
  star(c,x+dir*r*.33,y-h-4,9,5,amber);
}
function wizardTower(c,x,y,r,h,dir,tint) {
  const wall=shade(c,x-r,y,r*2,0,['#643044',clay,'#f9b973','#c67550','#78344a']);
  slab(c,x-r,y-h,2*r,h,wall,amber,coal,3);
  for(let i=19;i<h;i+=17) {
    box(c,x-r+4,y-i,2*r-8,2,'#73344466');
    box(c,x+(i%2?.32:-.32)*r,y-i,2,16,'#73344466');
  }
  for(const s of [-1,1]) {
    const u=x+s*r*.38;
    plate(c,amethyst,[[u-7,y-h+65],[u-7,y-h+32],[u,y-h+21],[u+7,y-h+32],[u+7,y-h+65]]);
    box(c,u-3,y-h+32,6,26,wax);
  }
  slab(c,x-r-3,y-17,2*r+6,13,amethyst,amber,coal);
  cone(c,x,y-h,r+8,r*2.35,dir,tint);
}
function book(c,x,y,r,tint,angle) {
  c.save();c.translate(x,y);c.rotate(angle);
  const a=r*.57;
  slab(c,-r,-a,r*2,a*2,tint,amber,coal);
  for(const s of [-1,1]){
    c.save();c.scale(s,1);
    plate(c,s===1?wax:'#efc096',[[0,-a*.5],[r*.89,-a*.93],[r*.89,a*.62],[0,a*.97]],bronze,2);
    for(let i=0;i<4;i++)shape(c,clay,[[r*.16,-a*.22+i*a*.31],[r*.71,-a*.47+i*a*.31]],1.5);
    c.restore();
  }
  box(c,-2,-a*.52,4,a*1.52,bronze);c.restore();
}
function easton(c,r) {
  stairs(c,0,0,r,4,'#84628d',amber,coal);
  for(const s of [-1,1])wizardTower(c,91*s,-27,24,142,s,s===1?teal:iris);
  wizardTower(c,0,-94,50,109,-1,amethyst);
  slab(c,-70,-144,140,111,clay,wax,amethyst);
  for(let j=-2;j<=2;j++) {
    const x=j*26;
    plate(c,teal,[[x-9,-42],[x-9,-95],[x,-115],[x+9,-95],[x+9,-42]],coal,4);
    box(c,x-4,-90,8,41,amber);box(c,x-8,-74,16,5,coal);
  }
  const ridge=[[-90,-126],[0,-186],[90,-126]];
  plate(c,amethyst,ridge,coal,8);shape(c,wax,ridge,4);
  crest(c,0,-148,26,teal,5);
  for(const s of [-1,1]) {
    flag(c,s*58,-116,15,66,s===1?amethyst:teal,4);
    slab(c,s*26-5,-92,10,65,bronze,amber,coal);
  }
  plate(c,amethyst,[[-22,-29],[-22,-81],[0,-108],[22,-81],[22,-29]],amber,4);
  box(c,-1,-104,3,72,bronze);gem(c,0,-61,10,mint);
}
function eastonProp(c,b) {
  const r=b.w/2;
  switch(b.id){
    case 'hall':easton(c,r);break;
    case 'spire':wizardTower(c,0,-4,45,144,1,teal);crest(c,0,-51,23,amethyst,4);break;
    case 'gatehouse':
      for(const s of [-1,1])wizardTower(c,s*32,-16,28,118,s,iris);
      book(c,0,-52,32,amethyst,-.1);stairs(c,0,0,r,3,iris,amber,coal);
      break;
    case 'crests':
      for(const s of [-1,1])slab(c,s*(r-8)-5,-146,10,141,clay,amber,coal);
      slab(c,-r,-151,b.w,14,bronze,wax,amethyst);
      for(let j=-1;j<=1;j++){
        const x=j*51,y=j?-81:-96;
        for(const s of [-1,1])box(c,x+13*s-1,-143,2,65,amber);
        crest(c,x,y,23,[wine,teal,amethyst][j+1],j+5);
      }
      stairs(c,0,-1,r,3,iris,amber,coal);break;
    case 'books':
      stairs(c,0,0,r,4,amethyst,amber,coal);
      for(let j=0;j<3;j++){
        const y=-52-j*49;
        book(c,j%2?-13:12,y,36,iris,j%2?.12:-.18);
        star(c,j%2?34:-39,y,9,4,amber);
      }
      glow(c,0,-86,65,'#feacf14a');break;
    case 'choux':
      for(const s of [-1,1])slab(c,s*(r-13)-4,-123,8,116,bronze,amber,coal);
      slab(c,-r,-49,2*r,44,amethyst,amber,coal);
      for(let i=0;i<8;i++){
        const w=r/4,x=-r+i*w,color=i%2?iris:wax;
        plate(c,color,[[x,-101],[x+w,-101],[(x+w)*.81,-137],[x*.81,-137]],amethyst,2);
        oval(c,x+w*.5,-99,w*.5,7,color);
      }
      for(let j=-2;j<=2;j++){
        const x=j*26;
        oval(c,x,-54,13,6,bronze,coal);oval(c,x,-60,14,6,wax);
        oval(c,x,-69,13,7,'#e89536',bronze);box(c,x-6,-75,10,3,wax);
      }
      star(c,0,-28,15,5,amber);break;
    case 'herbs':
      slab(c,-r,-35,2*r,31,clay,amber,coal);
      for(let j=0;j<37;j++){
        const u=Math.sin(j*1.23)*r*.85,v=-73+Math.cos(j*2.36)*27;
        shape(c,pine,[[u,-36],[u-6,v]],5);
        oval(c,u,v,10,6,j%2?teal:lawn);
        if(j%4===0)star(c,u,v-7,7,5,violet);
      }
      break;
    case 'steel':case 'wand':
      stairs(c,0,0,r-2,3,iris,amber,amethyst);
      slab(c,-7,-96,14,72,amethyst,amber,coal);
      star(c,0,-105,28,5,b.id==='wand'?mint:amber);
      light(c,0,-105,6,b.id==='wand'?amber:mint);
      break;
    case 'pass':
      if(!b.opened){
        for(let i=-4;i<=4;i++) {
          const y=-57-16*Math.cos(i*.5);
          box(c,i*10-3,y,6,-y-5,amethyst);star(c,i*10,y,6,5,amber);
        }
        crest(c,0,-36,23,teal,5);
      }
      for(const s of [-1,1]){
        slab(c,s*45-7,-87,14,82,iris,amber,coal);
        star(c,s*45,-89,10,5,b.opened?mint:amber);
      }
      break;
  }
}

// Separate the moving light from the static architecture. Elapsed time is
// in seconds. With motion reduction the same composition is kept at t=0.
function castleAir(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  for(const b of layout.landmarks) {
    if(b.kind!=='plinth'||b.id.startsWith('outer-'))continue;
    for(let i=0;i<17;i++) {
      const k=(i*.373+t*.15)%1;
      const x=b.x+(b.w*.44)*Math.cos(i)+11*Math.sin(k*7);
      box(c,x,b.y+30-134*k,3,6,i%2?amber:wine);
    }
  }
  for(const x of [456,813,1136]){
    const life=(t*.35+x*.07)%1;
    oval(c,x,529,21+86*life,9+14*life,null,'rgba(255,199,131,'+(.65*(1-life))+')',2);
  }
  c.restore();
}
function centralAir(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  for(const [x,y,r] of [[820,760,103],[337,576,54],[1410,576,50],[960,212,59]]) {
    for(let i=0;i<3;i++) {
      const a=i*tau/3+t*.72;
      const u=x+r*Math.cos(a),v=y+r*.66*Math.sin(a);
      light(c,u,v,3,ice);glow(c,u,v,28,'#6dfafa7a');
      for(let j=1;j<=7;j++)box(c,x+r*Math.cos(a-j*.052),y+r*.66*Math.sin(a-j*.052),2,2,ice);
    }
  }
  c.restore();
}
function cairoAir(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  // A nine-second sweep ends in a brief stop over the courtyard.
  const a=Math.min(1,(t%9)/8)*tau;
  const x=820+86*Math.sin(a),y=760-53*Math.cos(a);
  shape(c,coal,[[820,760],[x,y]],7);shape(c,amber,[[820,760],[x,y]],3);
  light(c,x,y,5,amber);gem(c,820,760,13,mint);
  for(let i=0;i<46;i++){
    const u=155+i*34,v=550+Math.cos(i*13+t*.4)*146;
    box(c,u,v,3,3,i%2?amber:wax);
  }
  c.restore();
}
function throneAir(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  for(const x of [515,870,1225]){
    const k=(t*.25+x*.13)%1;
    glow(c,x,564,97+19*Math.sin(t+x),'#cc77ed64');
    for(let j=0;j<12;j++) {
      const y=514+((k+j*.17)%1)*154;
      box(c,x+Math.cos(j)*75,y,3,5,j%3?amber:violet);
    }
  }
  c.restore();
}
function templeAir(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  for(const [x,y] of [[523,440],[1140,440],[1387,451],[820,760]]) {
    glow(c,x,y,152+21*Math.sin(t*5+x),'#207eff88');
    for(let j=0;j<22;j++){
      const k=(j*.171+t*.41)%1;
      const u=x+Math.sin(k*4+j)*91,v=y+53-149*k;
      box(c,u,v,3,4*k+2,j%2?azure:ice);
    }
  }
  c.restore();
}
function schoolAir(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  // Elastic sideline rebounds with a parabolic height above the shadow.
  const period=t%6;
  const x=608+164*(period<3?period:6-period);
  const y=735+26*Math.cos(t*tau/3),u=t%.75/.75,z=u*(1-u)*244;
  oval(c,x+5,y,16-z*.12,5,'#13253b76');
  c.translate(x,y-13-z);c.rotate(t*4);
  oval(c,0,0,13,13,'#dc2634',coal,3);oval(c,-3,-5,6,3,'#ffb19b');
  shape(c,wax,[[-12,4],[-2,7],[11,4]],2);
  c.restore();
}
function eastonAir(c,room,layout,time,{reducedMotion}={}) {
  const t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  for(let j=0;j<35;j++) {
    const x=135+j*43;
    const k=(j*.237+t*.21)%1;
    star(c,x+22*Math.cos(k*tau),637-162*k,3+3*Math.sin(k*Math.PI),4,j%3?amber:mint);
  }
  for(let i=0;i<3;i++) {
    const a=t*.72+i*tau/3;
    light(c,820+94*Math.cos(a),760+59*Math.sin(a),4,i===1?mint:amber);
  }
  c.restore();
}

export default {
  [castle]:{
    plan:castlePlan,ground:castleGround,prop:raised(castleProp),air:castleAir,
    brief:'Forteresse dimensionnelle. Deux escaliers, dont un retourné sous sa galerie, encadrent la scène aux cloisons de papier. Les passerelles de tatamis se plient en angles droits. L’accord des marches ouvre la vue sur les étages inférieurs par trois puits. Le paravent près du gong oriental coupe le trajet entre les galeries. Les dalles de jeu restent solidaires des rambardes.',
    sprites:{
      stage:'Scène des accords. Deux étages de papier ambré, cadres laqués en perspective autour d’un couloir rouge, auvents sombres aux bouts relevés et balustrades à chevilles d’or. Trois lanternes et quatre marches.',
      up:'Escalier suspendu. Dix marches de bois laqué montant vers la droite devant un châssis de papier orangé. Poutres de soutien, garde-corps rouge et deux lanternes de papier.',
      down:'Escalier renversé. Volée de dix marches descendant depuis la gauche sous un plancher sombre. Potelets tête en bas, galerie basse quadrillée et deux lanternes inversées.',
      drum:'Tambour de la galerie. Grand disque brun rouge sur portique de bois, deux cercles de clous de bronze, losange central et supports laqués coiffés par une traverse.',
      pagoda:'Pavillon du palier. Scène basse à toit recourbé, minces panneaux de papier, couloir intérieur de plus en plus étroit et lanternes couleur braise aux extrémités.',
      high:'Loge des hauteurs. Un châssis de papier roux aux fins carreaux sous un auvent de tuiles noires. Lanterne centrale et balustrade laquée de rouge.',
      lantern:'Portique des trois feux. Trois lanternes de papier à cerclage sombre, rouge au centre et or sur les côtés, suspendues à une traverse sur pied unique.',
      shrine:'Autel des tatamis. Baie de papier crème et miel surmontée d’un petit toit effilé. Une lanterne vermillon tient le centre de la façade derrière le balcon.',
      lamp:'Grande lanterne. Montant rouge à traverse et socle de bois brun. Suspendre une seule grosse lanterne cerclée de noir avec un fin gland carmin.',
      pass:'Paravent de la galerie. Fermé, panneau de papier lumineux sur grille de bois brun, médaillon rouge au centre et lanternes rouges aux montants. Ouvert, retirer le panneau et éclairer les deux lanternes en vert.',
      gong:'Gong de la galerie. Petit disque à centre écarlate et losange doré sur deux jambes rouges, clous de bronze et traverse saillante.'
    }
  },
  [central]:{
    plan:centralPlan,ground:centralGround,prop:raised(centralProp),air:centralAir,
    brief:'État-major de Central. La double rangée de façades militaires donne sur un dallage où affleurent les anneaux des alchimistes. Les diagonales de la cour se referment devant la porte à quatre battants. Deux pylônes relient visuellement la place au poste de contrôle. Les tranchées interrompent les bas-côtés. Entre la charrette et les caisses, le barrage donne sur le chemin sud.',
    sprites:{
      hq:'État-major. Bâtiment de pierre claire sur quatre degrés, deux longues ailes à fenêtres hautes, toiture vert-de-gris, horloge au-dessus du fronton triangulaire, drapeau bleu et quatre portes de bois.',
      guard:'Corps de garde. Façade de deux niveaux dont le haut est en retrait, toit de cuivre patiné, fenêtres jaunes et grande oriflamme bleu marine à étoile dorée.',
      radio:'Mât des transmissions. Antenne pyramidale métallique à sept renforts en zigzag, traverse gris clair, voyant rouge en haut et massif de béton rectangulaire.',
      archives:'Archives de la garnison. Sept hautes baies bleu pâle, deux pilastres d’angle, large toiture de cuivre vert à joints apparents et trois marches de calcaire.',
      west:'Poste occidental. Cinq baies à croisée sombre entre des piliers crème. Façade basse de pierre, toit vert à croupes et soubassement gris.',
      watch:'Vigie des remparts. Fût de béton gris en retrait sous une cabine vitrée à quatre baies couleur ambre. Toit vert et bordures de pierre claire.',
      outpost:'Poste de surveillance. Abri de tôle gris-bleu à trois ouvertures et voyant rouge. Bannière écarlate frappée d’une étoile jaune devant la baie médiane.',
      cart:'Charrette de la garnison. Deux roues sombres à moyeux gris et plateau vert sur lequel s’alignent trois caisses de bois barrées d’une latte oblique.',
      pass:'Barrage de Central. Deux traverses rouges à hachures blanches et deux avertisseurs rouges entre poteaux d’acier. Ouvert, dégager entièrement le passage et passer les avertisseurs au vert.',
      boxes:'Caisse de ravitaillement. Trois caisses de pin aux planches de renfort obliques et une quatrième posée au centre. Petites étiquettes crème sans texte.',
      signal:'Antenne du barrage. Pylône court à croisillons argent, balise rouge et socle d’acier, étroit pour dégager les deux abords du chemin sud.'
    }
  },
  [cairo]:{
    plan:cairoPlan,ground:cairoGround,prop:raised(cairoProp),air:cairoAir,
    brief:'Demeure de DIO au Caire. Une grande cour intérieure aux carreaux prune et safran relie les arcades, le sablier et la coupole. Les ombres des piliers restent figées tandis que neuf marques d’or ponctuent le cadran du patio. Deux galeries se croisent devant le bassin. Un moucharabieh s’ouvre entre le palmier et le minaret de l’aile ouest.',
    sprites:{
      arcade:'Galerie fatimide. Quatre arcs outrepassés sur colonnettes d’ocre, claveaux crème et prune, grilles turquoise et orange. Bandeau de faïence sous deux petites coupoles côtelées.',
      clock:'Sablier des neuf secondes. Deux fioles de verre fumé à bord clair entre colonnes de cuivre. Sable d’or en filet continu et petit cadran violet au-dessus de neuf rivets.',
      cupola:'Salle de la coupole. Dôme turquoise à nervures dorées sur une façade de trois arches à grilles. Pointe de cuivre avec gemme au faîte et marches ocre.',
      balcony:'Loggia de la cour. Enfilade basse de quatre ouvertures hautes et étroites. Entablement bleu pétrole à cabochons de verre et petits épis d’or.',
      minaret:'Tour du patio. Fût couleur cuivre ponctué de trois bandeaux bleus, unique baie verte sous un arc outrepassé et petite coupole de verre striée d’or.',
      pass:'Moucharabieh du patio. Sept lames de bois vert sur fond prune et étoile à huit branches entre deux lampes jaunes. Ouvert, retirer le panneau et garder les montants aux lampes menthe.',
      palm:'Palmier de la cour. Tronc brun cintré vers la droite, longues palmes découpées de deux verts, quelques fruits ocre. Bac de faïence bleu nuit.',
      copper:'Vase de cuivre. Panse ronde polie à deux filets d’or, col court et étoile de lapis sur le ventre. Petit socle de grès en deux marches.',
      palms:'Jardinière des terrasses. Deux troncs de hauteurs différentes se courbent l’un vers l’autre. Palmes en éventail à nervures dorées sur un bac bleu.',
      screen:'Galerie à claire-voie. Quatre petits arcs à grilles de bois pourpre très serrées. Frise bleu nuit ponctuée de losanges d’ocre et de menthe.',
      well:'Fontaine du patio. Bassin bas de cuivre à eau bleue, trois rides claires et petite coupe sur pied turquoise. Losange doré au-dessus du jet.'
    }
  },
  [tomb]:{
    plan:thronePlan,ground:throneGround,prop:raised(throneProp),air:throneAir,
    brief:'Grand tombeau de Nazarick. Les allées de velours écarlate forment deux chevrons devant le trône vide. Ses ailes d’or se reflètent dans le marbre entre les colonnes torses. La galerie haute du lustre joint les tentures à la salle des coffres. Au sud-est, la grille de la garde double le long détour par les dalles du trésor.',
    sprites:{
      throne:'Trône des audiences. Dossier haut en ogive grenat, larges ailes d’or à sept plumes de chaque côté, couronne à gemme violette, accoudoirs de bronze et cinq degrés sous un tapis rouge.',
      colonnade:'Portique des serments. Vitrail grenat en ogive entre deux fûts de marbre noir rubanés d’or. Chapiteaux à pointes et cabochons violets sur trois marches.',
      columns:'Portique de la crypte. Verrière violette à croisillons sombres, montants de marbre moiré entourés de bandes de bronze et gemmes mauves près des socles.',
      tapestry:'Tentures de garde. Trois longues bannières à étoiles d’or entre deux colonnes torses. La tenture centrale violette descend plus bas que les deux grenat.',
      vault:'Salle des coffres. Large mur de pierre noire à trois baies violettes en ogive, celle du centre plus haute. Aux deux angles, étroites colonnes torsadées à chapiteaux dorés.',
      crown:'Couronne votive. Cinq pointes de bronze clair dont la plus haute au centre. Bandeau épais serti d’un losange mauve et trois marches violettes.',
      chandelier:'Lustre des galeries. Couronne de bronze à onze cierges violets, six pendeloques vert pâle et trois suspentes réunies sous une gemme dorée. Socle de marbre.',
      left:'Colonne d’améthyste. Fût noir et violet à spirales d’or, deux bagues serties de cristaux mauves et lumière violette au sommet.',
      pass:'Grille des Gardiens. Sept lances de bronze disposées en arc, traverse dorée à grande pierre violette entre deux piliers. Ouverte, seuls demeurent les piliers torsadés aux feux verts.',
      right:'Colonne d’ambre. Marbre sombre à reflets mauves, cinq rubans de métal, chapiteau couronné de deux dents de bronze et feu couleur or.',
      treasure:'Trésor de l’antichambre. Deux coffres grenat à couvercle bombé, ferrures et bandeaux de bronze. Deux serrures en losange serties d’un éclat menthe.'
    }
  },
  [temple]:{
    plan:templePlan,ground:templeGround,prop:raised(templeProp),air:templeAir,
    brief:'Double donjon de Cartenon. Deux brasiers bleus encadrent une dalle au croissant lumineux sous le premier linteau. Le deuxième seuil se trouve à droite du cercle de dix pointes. Les dalles fendues de la galerie haute mènent à la tablette. Entre les obélisques, la porte de pierre donne accès à la galerie basse. Une coursive parallèle contourne les deux piliers.',
    sprites:{
      altar:'Autel du croissant. Deux piles de blocs indigo, lourd linteau à cinq merlons et dalle centrale à arc bleuté. Cristal bleu en clef de voûte, deux brasiers au pied et quatre marches.',
      leftFire:'Brasier du premier seuil. Large coupe de pierre nervurée sur un pied taillé serti d’un losange. Flamme asymétrique en plans successifs de cobalt, turquoise et blanc.',
      rightFire:'Brasier du second seuil. Vasque polygonale à bord gris perle et intérieur sombre, grande flamme bleue à cœur blanc, deux assises de granit et gemme claire.',
      shards:'Monolithes brisés. Trois stèles de tailles différentes penchées en éventail sur une base commune. Arêtes abîmées, gravures verticales bleues et éclats de mica clair.',
      tablet:'Tablette des règles. Stèle sombre à bord biseauté et sept lignes de gravures anguleuses alternant le gris et la lumière bleue. Ne pas ajouter de texte lisible.',
      door:'Second seuil. Deux montants de quatre pierres empilées autour d’une ouverture étroite. Gemme bleu glacier au milieu du linteau et petite flamme sur les marches.',
      obelisk:'Pierre du brasier. Monolithe haut et mince à deux saignées verticales et cristal azur incrusté près du milieu. Bord supérieur cassé en biseau.',
      pass:'Bloc du passage. Fermé, panneau de granit à cinq rainures, gros cristal bleu et deux bornes. Ouvert, retirer le bloc et conserver seulement les bornes allumées en vert menthe.',
      rune:'Pierre des marches. Dalle courte et large aux bords striés de marques bleues, gemme de glace au-dessus du socle et reflets gris sur la gauche.',
      core:'Cristal des profondeurs. Grand losange bleu à deux facettes en apesanteur au-dessus de quatre marches de granit. Noyau blanc, liseré et halo cyan.'
    }
  },
  [campus]:{
    plan:schoolPlan,ground:schoolGround,prop:raised(schoolProp),air:schoolAir,
    brief:'Cour de l’école Eden. Le terrain vert est tendu entre deux allées obliques. Une balle rouge rebondit de ligne en ligne sous les arcades en brique. Le pavillon de l’horloge et le gymnase dominent la pelouse. Les deux bassins et les haies ferment les bas-côtés. Le portillon des équipes coupe la haie sud. La sortie reste accessible par la grande allée.',
    sprites:{
      hall:'Pavillon de l’horloge. Corps de brique à sept arcades, baies claires, deux ailes à toiture verte et horloge ronde sous un fronton de pierre crème. Deux buis au pied des bannières.',
      arches:'Préau de la cour. Quatre grandes arches de brique à claveaux ivoire, hautes baies vertes, toiture basse de tuiles vertes et deux buis taillés aux angles des marches.',
      gym:'Gymnase. Trois travées étroites très hautes en brique et pierre claire. Grande bannière vert forêt à étoile dorée sous un toit de tuiles à quatre pans.',
      garden:'Bosquet de la cour. Trois arbres en boule aux feuilles éclairées de vert tendre, le plus haut au centre. Au premier plan, haie basse taillée et jardinière de brique.',
      clock:'Horloge du préau. Tour carrée en brique ponctuée de deux baies, cadran ivoire à aiguilles sombres, grand toit conique tronqué vert et trois degrés de grès.',
      hedge:'Haie du préau. Rideau étroit et haut de feuilles vert foncé. Petits bouquets plus clairs sur la crête et au ras de la bordure de brique.',
      trees:'Arbres de la galerie. Trois couronnes rondes de tailles inégales au-dessus d’une haie courte, touches jaune clair entre les feuilles et trois troncs bruns.',
      net:'Filet du terrain. Cadre vert sombre à deux montants, mailles de corde crème et ballon rouge posé au bord inférieur. La balle en mouvement sur la pelouse est un calque distinct.',
      bench:'Banc des équipes. Quatre lattes vernies en bois rouge à bords clairs, deux grands pieds de métal vert et deux petits accoudoirs aux bouts du siège.',
      left:'Haie occidentale. Long rectangle de feuillage vert sombre à deux rangées de buis taillés, petites fleurs crème et bordure de brique à couronnement clair.',
      pass:'Portillon des équipes. Neuf barreaux verts étoilés, deux traverses et étoile centrale entre deux montants de brique. Ouvert, dégager la grille et éclairer les boules des montants en vert.',
      right:'Haie orientale. Petite section taillée en ligne devant le terrain. Feuillage à trois tons de vert, couronnes éclairées en haut et petites feuilles près des briques.'
    }
  },
  [magic]:{
    plan:eastonPlan,ground:eastonGround,prop:raised(eastonProp),air:eastonAir,
    brief:'Académie de magie Easton. Le hall des élus se dresse entre les blasons suspendus et les grimoires en lévitation. Deux allées symétriques à bordures étoilées encadrent le grand médaillon de la cour. La galerie est mène à l’étal de choux à la crème et à la tour verte. Un portillon entre deux baguettes géantes donne accès aux quais.',
    sprites:{
      hall:'Hall des élus. Trois tours aux flèches violettes et vertes légèrement penchées, baies gothiques éclairées de miel, grand fronton violet à blason vert et porte ogivale à gemme menthe.',
      crests:'Galerie des blasons. Deux poteaux et traverse de bois sombre d’où pendent trois écus rouge, vert et violet bordés d’or. Étoiles à quatre, cinq et six branches.',
      books:'Grimoires en lévitation. Trois livres ouverts aux couvertures violettes flottant à des angles opposés au-dessus des marches. Pages crème, texte abstrait et étoiles d’or intercalées.',
      choux:'Étal des choux à la crème. Cinq petits choux dorés fourrés de crème presque blanche sur un comptoir violet à étoile jaune. Auvent festonné rayé de lilas et d’ivoire.',
      spire:'Tour de la galerie. Maçonnerie orange aux reflets clairs, deux hautes meurtrières jaunes et écu violet. Toit vert effilé penchant à droite sous une étoile.',
      gatehouse:'Loge des livres. Deux tourelles de pierre chaude à toits lilas écartés. Un livre de magie ouvert flotte devant les grandes marches violettes.',
      herbs:'Jardinière des apprentis. Bac de terre cuite aux moulures claires, tiges de hauteurs variées à feuilles ovales vertes et petites fleurs violettes en forme d’étoile.',
      steel:'Borne de la baguette d’acier. Hampe violette bordée de laiton sur trois marches de pierre mauve, grande étoile dorée à cœur vert clair.',
      pass:'Portillon des élus. Neuf montants violets à pointes étoilées et écu vert au centre. En position ouverte, laisser les deux piles aux étoiles menthe et retirer la grille avec son blason.',
      wand:'Borne de la baguette de verre. Cristal étoilé vert menthe à éclat jaune au sommet d’un manche de bois sombre, bordure de laiton et socle violet à trois marches.'
    }
  }
};
