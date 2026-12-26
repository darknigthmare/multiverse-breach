// Seven City walks, each with a bespoke landmark set and siding for the relays.
// The same center lines define the minimap, painted surfaces and timed run.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';

const WEST='28 Days Later', WASH='Breaking Bad', SKY='Ghostbusters', FIRE='Extreme Ghostbusters';
const BATH='John Wick', PRINT='La Casa de Papel', SHOW='HITMAN — World of Assassination';

function westminster(){
  const bank=[[113,364],[113,245],[227,131],[463,131],[603,271],[885,271],[1011,145],[1118,145],
    [1278,305],[1434,305],[1590,149],[1740,149],[1740,245]];
  return {
    landmarks:[
      block('clock','stacks',506,420,173,198),
      block('booth','kiosk',677,464,67,113),
      block('bus','plinth',980,451,306,134),
      block('arches','stacks',1434,454,206,125),
      block('lamp','turbine',1220,421,44,154),
      block('van','plinth',263,422,161,96),
      block('porch','stacks',786,125,179,93),
      block('wall','plinth',1277,117,127,81),
      block('kiosk','kiosk',1620,653,122,98),
      block('warning','plinth',243,603,147,80),
      block('fence','plinth',494,917,155,111),
      block('pass','gate',637,917,110,42),
      block('post','turbine',741,917,73,125),
      block('taxi','plinth',1175,919,186,87),
      block('south','plinth',1553,910,237,85)
    ],
    paths:[
      path('bank',63,...bank),
      path('bridge',121,[102,758],[542,758],[644,689],[1037,689],[1164,731],[1435,731],[1550,805],[1740,805]),
      path('clock',64,[113,364],[113,510],[364,510],[458,604],[882,604],[982,552],[1571,552],[1640,483],[1640,245]),
      path('northbank',52,[497,165],[367,295],[367,513]),
      path('river',57,[603,271],[619,287],[619,604]),
      path('quay',65,[885,271],[787,369],[787,604]),
      path('stairs',65,[1278,305],[1278,733]),
      path('west',67,[113,510],[102,521],[102,1040],[1740,1040],[1740,245]),
      path('pier',82,[364,510],[364,758],[350,772],[350,1040]),
      path('toll',73,[637,604],[637,1040]),
      path('southwalk',57,[364,800],[820,800],[916,815],[1375,815],[1550,805]),
      path('arrivals',68,[820,604],[820,1040]),
      path('east',64,[1375,1040],[1375,731]),
      path('shops',58,[982,552],[982,689]),
      path('crowd',54,[1496,552],[1496,770])
    ],
    flow:run(...STREET_ROUTES[WEST].slice(3),bank[2],bank[4],bank[6],bank[8],bank[10]),
    sites:[site('A',113,364,'Escalier des quais','Embankment steps'),site('B',1740,1040,'Extrémité du pont','Bridge end')]
  };
}

function laundry(){
  const chain=[[174,245],[174,129],[359,129],[359,267],[574,267],[574,145],[850,145],[850,268],
    [1108,268],[1108,166],[1357,166],[1357,283],[1740,283],[1740,245]];
  return {
    landmarks:[
      block('washers','stacks',600,436,246,170),
      block('washers-b','stacks',887,449,244,138),
      block('vat','turbine',1219,419,100,175),
      block('boiler','turbine',1116,451,91,130),
      block('furnace','stacks',269,430,121,154),
      block('pass','gate',390,430,99,39),
      block('launder','kiosk',1487,453,201,133),
      block('hopper','turbine',1667,435,92,139),
      block('linen','plinth',1023,109,107,79),
      block('spinner','kiosk',248,654,131,89),
      block('pallet','plinth',1551,649,81,123),
      block('vent','plinth',1615,916,205,83),
      block('trolley','plinth',529,918,150,99),
      block('rack','stacks',1191,918,182,85),
      block('pipe','turbine',1414,925,120,105)
    ],
    paths:[
      path('chain',63,...chain),
      path('belt',80,[114,567],[743,567],[743,722],[1039,722],[1039,564],[1740,564]),
      path('aisle',62,[174,245],[114,305],[114,1040],[1740,1040],[1740,245]),
      path('launder',65,[390,267],[390,1040]),
      path('fold',54,[1357,283],[1331,309],[1331,1040]),
      path('cart',82,[114,806],[390,806],[390,715],[739,715],[739,817],[1329,817],[1329,730],[1740,730]),
      path('machine',49,[743,268],[743,567]),
      path('tunnel',61,[1039,268],[1039,564]),
      path('bypass',47,[1740,564],[1653,564],[1653,732]),
      path('table',57,[1039,722],[1331,722]),
      path('water',49,[390,806],[739,806]),
      path('ramp',60,[820,722],[820,1040]),
      path('second',59,[1455,564],[1455,819],[1740,819]),
      path('service',48,[1331,819],[1455,819]),
      path('lift',68,[743,567],[1039,567])
    ],
    flow:run(...STREET_ROUTES[WASH].slice(3),chain[2],chain[4],chain[6],chain[8],chain[10]),
    sites:[site('A',174,245,'Chaîne du linge','Laundry line'),site('B',1331,1040,'Retour des chariots','Trolley return')]
  };
}

function terraces(){
  const cloud=[[180,245],[317,108],[538,108],[689,259],[781,259],[901,139],[1048,139],
    [1184,275],[1297,275],[1417,155],[1618,155],[1708,245],[1740,245]];
  return {
    landmarks:[
      block('temple','stacks',819,441,318,147),
      block('fang','turbine',553,438,87,137),
      block('tooth','turbine',1089,419,98,174),
      block('ridge','plinth',349,420,158,158),
      block('palace','stacks',1394,441,118,112),
      block('pool','plinth',1239,447,78,111),
      block('column','turbine',1548,447,76,151),
      block('pass','gate',1645,447,102,45),
      block('east','turbine',1742,417,66,100),
      block('sink','plinth',226,624,162,98),
      block('pipes','turbine',172,925,129,117),
      block('steps','plinth',592,921,198,103),
      block('stairs','plinth',1132,921,201,99),
      block('tip','turbine',1541,913,117,87),
      block('loft','kiosk',1619,669,125,103)
    ],
    paths:[
      path('cloud',61,...cloud),
      path('first',69,[180,245],[122,303],[122,522],[81,563],[81,724],[201,844],[1680,844],[1740,784],[1740,554],[1826,468],[1826,331],[1740,245]),
      path('second',72,[122,522],[629,522],[704,597],[936,597],[1011,522],[1480,522],[1510,552],[1740,552]),
      path('altar',95,[820,597],[820,1040]),
      path('wings',57,[538,108],[465,181],[465,704],[605,844]),
      path('ivory',52,[689,259],[627,321],[627,521]),
      path('night',51,[1048,139],[1008,179],[1008,525]),
      path('veil',52,[1184,275],[1162,297],[1162,546],[1363,747]),
      path('balcony',62,[1708,245],[1645,308],[1645,554]),
      path('west',65,[81,724],[406,724],[530,600],[704,600]),
      path('cross',67,[406,724],[820,724],[1363,747],[1538,572],[1538,552]),
      path('star',61,[463,527],[758,822],[888,822],[1175,535]),
      path('stair',62,[1363,747],[1363,1040],[311,1040],[311,844]),
      path('tail',67,[1363,1040],[1740,1040],[1740,784]),
      path('back',51,[1297,275],[1478,275],[1478,522])
    ],
    flow:run(...STREET_ROUTES[SKY].slice(3),cloud[1],cloud[3],cloud[5],cloud[7],cloud[9]),
    sites:[site('A',180,245,'Terrasse des orages','Storm terrace'),site('B',1740,1040,'Palier du toit','Roof landing')]
  };
}

function firehouse(){
  const siren=[[180,245],[294,245],[392,343],[591,343],[687,247],[801,133],[992,133],
    [1134,275],[1250,275],[1370,155],[1507,155],[1630,278],[1740,278],[1740,245]];
  return {
    landmarks:[
      block('garage','stacks',899,444,294,141),
      block('stack','turbine',680,431,84,144),
      block('garage-b','kiosk',507,451,185,119),
      block('coil','turbine',1189,425,136,157),
      block('van','plinth',1479,451,217,126),
      block('tank','turbine',240,442,137,123),
      block('rooms','stacks',561,144,122,119),
      block('net','plinth',1175,113,148,88),
      block('containment','stacks',188,691,124,165),
      block('stop','turbine',320,691,44,148),
      block('pass','gate',405,691,110,46),
      block('cables','plinth',1624,634,118,122),
      block('case','kiosk',1556,917,122,87),
      block('probes','plinth',592,921,176,112),
      block('barrels','plinth',1149,916,137,96)
    ],
    paths:[
      path('siren',63,...siren),
      path('street',105,[92,557],[660,557],[776,673],[922,673],[1038,557],[1740,557]),
      path('emergency',70,[180,245],[92,333],[92,1040],[1740,1040],[1740,245]),
      path('garage',79,[92,823],[496,823],[622,697],[1015,697],[1134,816],[1740,816]),
      path('stairwell',57,[392,343],[359,376],[359,557],[405,603],[405,823]),
      path('caution',53,[591,343],[619,371],[619,557]),
      path('shaft',55,[1134,275],[1087,322],[1087,557]),
      path('aid',61,[1370,155],[1301,224],[1301,817]),
      path('dock',54,[1630,278],[1666,314],[1666,557]),
      path('vent',54,[405,823],[405,1040]),
      path('arrivals',80,[820,673],[820,1040]),
      path('signal',67,[1015,697],[1185,697],[1320,562]),
      path('lower',55,[1134,816],[476,816]),
      path('tower',58,[1301,698],[1486,698],[1486,557]),
      path('arcade',51,[1301,817],[1301,1040]),
      path('rush',55,[496,823],[496,557])
    ],
    flow:run(...STREET_ROUTES[FIRE].slice(3),siren[1],siren[3],siren[5],siren[7],siren[9]),
    sites:[site('A',1740,245,'Toit de la caserne','Station roof'),site('B',405,1040,'Niveau de confinement','Containment floor')]
  };
}

function baths(){
  const mirrors=[[180,245],[282,143],[401,143],[521,263],[665,263],[789,139],[984,139],
    [1116,271],[1249,271],[1349,171],[1521,171],[1595,245],[1740,245]];
  return {
    landmarks:[
      block('glass','stacks',923,440,204,148),
      block('tiles','plinth',492,453,201,119),
      block('pool','plinth',672,443,94,121),
      block('pillars','turbine',1150,428,93,157),
      block('light','turbine',1291,458,101,108),
      block('steam','kiosk',1520,427,139,145),
      block('counter','kiosk',232,422,135,189),
      block('portico','stacks',539,126,117,92),
      block('pass','gate',761,448,78,40),
      block('railing','plinth',229,630,151,121),
      block('bath','plinth',558,914,224,97),
      block('recliner','plinth',1167,920,162,91),
      block('arch','stacks',1478,926,221,77),
      block('linen','kiosk',1656,657,85,98),
      block('vessel','turbine',1747,440,66,167)
    ],
    paths:[
      path('mirrors',56,...mirrors),
      path('walk',63,[144,542],[1590,542],[1693,439],[1693,292],[1740,245]),
      path('outer',64,[180,245],[89,336],[89,774],[135,820],[1740,820],[1811,749],[1811,316],[1740,245]),
      path('shallow',53,[144,542],[89,597]),
      path('reception',50,[401,143],[345,199],[345,820]),
      path('pool',76,[345,709],[498,709],[576,631],[697,631],[805,739],[949,739],[1044,644],[1386,644],[1454,712],[1570,712],[1678,820]),
      path('through',55,[761,167],[761,542],[833,614],[833,739]),
      path('bath',46,[521,263],[610,352],[610,542]),
      path('screen',55,[1116,271],[1067,320],[1067,644]),
      path('suite',54,[1349,171],[1386,208],[1386,644]),
      path('descent',61,[820,739],[820,1040]),
      path('rest',53,[1120,644],[1120,820]),
      path('towels',51,[1570,712],[1570,542]),
      path('balcony',69,[345,820],[345,1040],[1740,1040],[1740,812]),
      path('cabins',51,[1305,644],[1305,1040]),
      path('ladder',49,[576,631],[576,820])
    ],
    flow:run(...STREET_ROUTES[BATH].slice(3),mirrors[2],mirrors[4],mirrors[6],mirrors[8],mirrors[10]),
    sites:[site('A',180,245,'Cabines aux miroirs','Mirror cubicles'),site('B',1305,1040,'Sortie des bains','Bath exit')]
  };
}

function mint(){
  const sheets=[[180,245],[348,245],[485,108],[681,108],[681,265],[853,265],[978,140],
    [1062,140],[1191,269],[1406,269],[1542,133],[1651,133],[1740,222],[1740,245]];
  return {
    landmarks:[
      block('press','stacks',651,442,286,136),
      block('press-b','stacks',939,441,193,142),
      block('rollers','turbine',1211,443,147,143),
      block('safe','stacks',283,425,237,161),
      block('arm','turbine',1385,455,71,120),
      block('pass','gate',1482,431,110,46),
      block('column','turbine',1590,431,86,163),
      block('dies','plinth',790,115,99,94),
      block('net','plinth',1341,109,143,69),
      block('sheets','plinth',235,645,152,119),
      block('cage','kiosk',1587,684,97,124),
      block('bundles','plinth',562,917,183,96),
      block('cabinet','kiosk',1113,920,141,100),
      block('rolls','plinth',1453,917,192,87)
    ],
    paths:[
      path('sheets',58,...sheets),
      path('paper',84,[106,556],[463,556],[587,680],[820,680],[953,547],[1753,547]),
      path('dispatch',82,[106,816],[616,816],[743,689],[961,689],[1088,816],[1753,816]),
      path('rim',69,[180,245],[106,319],[106,1040],[1740,1040],[1740,812],[1753,812],[1753,545],[1740,245]),
      path('passage',59,[1482,193],[1482,547],[1394,635],[1394,816]),
      path('vault',56,[485,108],[461,132],[461,555]),
      path('switch',53,[1191,269],[1083,377],[1083,547]),
      path('copper',57,[1406,269],[1317,358],[1317,816]),
      path('mezzanine',54,[820,680],[820,1040]),
      path('stacks',61,[376,556],[376,1040]),
      path('cart',62,[376,731],[1066,731],[1150,647],[1394,647]),
      path('band',54,[1317,816],[1317,1040]),
      path('inspect',49,[1394,694],[1518,694],[1518,547]),
      path('reel',52,[1482,547],[1696,547],[1696,816])
    ],
    flow:run(...STREET_ROUTES[PRINT].slice(3),sheets[1],sheets[3],sheets[5],sheets[8],sheets[10]),
    sites:[site('A',1740,245,'Départ des feuilles','Sheet feeder'),site('B',376,1040,'Vestibule des coffres','Vault lobby')]
  };
}

function palace(){
  const balcony=[[180,245],[260,165],[450,165],[570,285],[711,285],[786,210],[906,210],
    [981,285],[1171,285],[1291,165],[1470,165],[1550,245],[1740,245]];
  return {
    landmarks:[
      block('palace','stacks',822,443,315,141),
      block('wing','stacks',529,441,198,148),
      block('wing-b','stacks',1118,434,200,163),
      block('gate','kiosk',252,422,159,171),
      block('garden','planter',1457,430,143,163),
      block('fountain','plinth',1663,426,108,148),
      block('sill','turbine',637,118,156,94),
      block('lodge','stacks',1111,132,161,105),
      block('column','turbine',152,675,59,107),
      block('pass','gate',239,675,96,44),
      block('pillar','turbine',332,675,65,112),
      block('shrub','planter',1613,676,154,113),
      block('screen','kiosk',583,917,177,106),
      block('camera','turbine',1110,917,117,97),
      block('roses','planter',1491,912,165,101)
    ],
    paths:[
      path('balcony',61,...balcony),
      path('gallery',84,[180,245],[108,317],[108,562],[444,562],[532,650],[1108,650],[1196,562],[1740,562],[1740,245]),
      path('runway',92,[820,551],[820,1040]),
      path('wings',69,[108,562],[72,598],[72,792],[121,841],[1740,841],[1740,562]),
      path('vestibule',59,[260,165],[376,281],[376,562]),
      path('courtyard',52,[450,165],[395,220],[395,562]),
      path('servants',57,[1291,165],[1291,562]),
      path('service',52,[1550,245],[1561,256],[1561,562]),
      path('gate',55,[239,562],[239,841]),
      path('stairs',53,[444,562],[1196,562]),
      path('grand',57,[532,650],[616,734],[1024,734],[1108,650]),
      path('gardens',63,[300,841],[394,747],[394,686],[441,639],[461,639],[624,802],[1016,802],[1181,637],[1284,637],[1488,841]),
      path('lower',67,[399,681],[399,1040],[1740,1040],[1740,841],[1740,812]),
      path('river',54,[1291,562],[1291,1040]),
      path('boats',60,[1470,562],[1470,841])
    ],
    flow:run(...STREET_ROUTES[SHOW].slice(3),balcony[2],balcony[4],balcony[6],balcony[8],balcony[10]),
    sites:[site('A',180,245,'Galerie des glaces','Mirror gallery'),site('B',1740,1040,'Ponton des jardins','Garden jetty')]
  };
}

const TAU=Math.PI*2;
const ink='#0e1422',charcoal='#353b42',slate='#53616d',steel='#8eacb4',white='#fffcf0';
const rust='#97402c',tan='#bd8754',cream='#ffdc99',gold='#ecb74a';
const green='#287d70',teal='#39ceb8',acid='#b4ff53',cyan='#5fecfc',ice='#a5d6e5';
const violet='#7744c4',purple='#2c1f46',pink='#ff4fa5',red='#e83436',wine='#7d1831',amber='#ff8a2c';
const sides=[-1,1];
const px=Math.round;
function box(c,x,y,w,h,fill){
  c.fillStyle=fill;c.fillRect(px(x),px(y),px(w),px(h));
}
function pathInk(c,pts,color,width=0){
  c.beginPath();
  for(const [x,y] of pts)c.lineTo(px(x),px(y));
  if(!width){c.closePath();c.fillStyle=color;c.fill();}
  else{c.strokeStyle=color;c.lineWidth=width;c.stroke();}
}
function line(c,x,y,u,v,color,w=2){
  pathInk(c,[[x,y],[u,v]],color,w);
}
function lens(c,x,y,w,h,color,width=0){
  c.beginPath();
  c.ellipse(x,y,w,h,0,0,TAU);
  if(width){c.strokeStyle=color;c.lineWidth=width;c.stroke();}
  else{c.fillStyle=color;c.fill();}
}
function dot(c,x,y,r,color,width=0){
  lens(c,x,y,r,r,color,width);
}
function flare(c,x,y,r,color){
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
  box(c,x-r,y-r,2*r,2*r,g);
}
function dice(seed){
  let x=seed;
  return ()=>((x=(Math.imul(x,1664525)+1013904223)>>>0)/4294967296);
}
function frame(c,x,y,w,h,tint,edge=ink,trim=3){
  box(c,x,y,w,h,edge);box(c,x+trim,y+trim,w-trim*2,h-trim*2,tint);
}
function face(c,pts,color,edge=ink,w=3){
  pathInk(c,pts,color);pathInk(c,[...pts,pts[0]],edge,w);
}
function orb(c,x,y,w,h,tint,trim=3,color=ink){
  lens(c,x,y,w,h,color);lens(c,x,y,w-trim,h-trim,tint);
}
function stripe(c,x,y,w,h,one,two,step){
  box(c,x,y,w,h,two);
  for(let i=0;i<w-step;i+=step)
    pathInk(c,[[x+i,y+h],[x+i+step*.39,y],[x+i+step*.92,y],[x+i+step*.53,y+h]],one);
}
function layers(c,layout,strokes){
  for(const [offset,color] of strokes)for(const road of layout.paths)
    pathInk(c,road.points,color,road.width+offset);
}
function dashed(c,points,width,color,paint,gap){
  c.save();c.lineCap='butt';
  c.setLineDash([paint,gap]);pathInk(c,points,color,width);c.restore();
}
function stripeRoad(c,layout,id,...strokes){
  const road=layout.paths.find(item=>item.id===id);
  if(!road)return;
  for(const [w,tint] of strokes)pathInk(c,road.points,tint,w);
}
function slab(c,room,w,h,colors,rnd,groove,edge){
  box(c,0,0,room.worldW,room.worldH,groove);
  for(let j=0;j<=room.worldH;j+=h)for(let k=0;k<room.worldW+w;k+=w){
    const x=k-(j/h%2)*w/2;
    box(c,x,j,w-2,h-2,colors[Math.floor(rnd()*colors.length)]);
    box(c,x+1,j,w-4,2,edge);
  }
}
function chevrons(c,x,y,angle,col,n=3){
  c.save();c.translate(x,y);c.rotate(angle);
  for(let i=0;i<n;i++)pathInk(c,[[i*13,-11],[i*13+7,0],[i*13,11]],col,5);
  c.restore();
}
function conduit(c,points,width,tint,glint){
  pathInk(c,points,ink,width+5);
  pathInk(c,points,tint,width);
  pathInk(c,points,glint,width*.32);
  dashed(c,points,width+3,'#212331a3',5,33);
}
function grill(c,x,y,w,h,tint){
  frame(c,x,y,w,h,ink,tint,3);
  for(let i=4;i<w-6;i+=6)box(c,x+i,y+4,3,h-8,tint);
}
function flecks(c,x,y,w,h,n,palette,rnd){
  for(let i=0;i<n;i++){
    const u=x+(rnd()-.5)*w,v=y+(rnd()-.5)*h,a=rnd()*8;
    pathInk(c,[[u-a,v+2],[u,v-a*.65],[u+a*.77,v+1],[u+a*.89,v+4]],palette[i%palette.length]);
  }
}
function litter(c,x,y,angle){
  c.save();c.translate(x,y);c.rotate(angle);
  box(c,-8,-6,20,13,'#1b20294f');box(c,-10,-9,20,14,'#e1d6b7');
  box(c,-8,-7,15,2,'#746858');box(c,-8,-4,5,7,'#8a847b');
  for(let j=0;j<3;j++)box(c,-1,j*2.7-4,9,1,'#898472');
  c.restore();
}
function westFloor(c,room,layout,rnd){
  slab(c,room,75,38,['#837661','#737268','#837c6a'],rnd,'#635748','#a89b7c');
  c.translate(0,FOOT);
  // Muddy water visible under the two open ends of the bridge.
  for(const [x,y,w,h] of [[266,645,763,230],[1100,600,598,296],[868,850,318,117]]){
    box(c,x,y,w,h,'#52483d');box(c,x+8,y+7,w-16,h-15,'#556961');
    for(let i=0;i<320;i++)box(c,x+11+rnd()*(w-76),y+9+rnd()*(h-22),rnd()*57,2+rnd()*3,i%4?'#344d4982':'#a3aea079');
  }
  layers(c,layout,[[24,'#303734'],[15,'#b4a07c'],[9,'#817768'],[3,'#575451'],[-6,'#656059']]);
  stripeRoad(c,layout,'bridge',[166,'#273b35'],[157,'#31584b'],[146,'#d7c792'],[132,'#746555'],[119,'#424347']);
  const bridge=layout.paths.find(road=>road.id==='bridge');
  dashed(c,bridge.points,4,'#e9dfc0',35,35);
  for(const [x,y,w] of [[148,758,378],[659,689,356],[1184,731,216]]){
    for(const s of sides){
      for(const d of [46,53])box(c,x,y+d*s,w,3,'#d7bc67');
      for(let j=0;j<w-15;j+=35)box(c,x+j,y+74*s,9,6,'#142d27');
    }
  }
  for(const [x,y,w,h] of [[415,574,85,54],[723,642,95,96],[1280,687,99,85]])for(let i=0;i<w;i+=17)
    box(c,x+i,y,8,h,'#e9dfc783');
  for(let j=0;j<110;j++){
    const x=111+rnd()*1672,y=523+rnd()*372;
    if(j%4===0)litter(c,x,y,rnd()*3);
    else flecks(c,x,y,34,21,5,['#37322b6c','#5a5327','#cd9e54'],rnd);
  }
  for(const [x,y] of [[611,522],[1158,566],[1435,683],[213,808],[1075,758]])grill(c,x,y,42,19,'#524c43');
}
function laundryFloor(c,room,layout,rnd){
  slab(c,room,65,56,['#56634f','#555e51','#586054'],rnd,'#303d34','#848368');
  c.translate(0,FOOT);
  // Two pipes with a smaller return line, running underneath the walkway.
  for(let i=0;i<4;i++){
    const k=i*19;
    conduit(c,[[74,295+k],[828,295+k],[898,365+k],[898,587+k],[985,674+k],[1588,674+k]],12,
      i%2?'#80342a':'#bd6f29',i%2?'#c96332':'#f1ae4e');
  }
  for(let x=197;x<1844;x+=149)for(let y=116;y<1100;y+=119)grill(c,x,y,50,21,'#485249');
  layers(c,layout,[[15,'#20251f'],[11,'#e1a548'],[4,'#282e2e'],[0,'#677067'],[-11,'#75746a']]);
  for(const road of layout.paths){
    if(['chain','cart','belt'].includes(road.id)){
      pathInk(c,road.points,'#383d35',road.width*.63);
      dashed(c,road.points,road.width*.61,'#59615a',6,6);
      pathInk(c,road.points,'#988467',4);
    }
  }
  for(const [x,y,w] of [[528,538,174],[811,541,174],[1371,535,203],[442,838,167],[1077,829,145]]){
    stripe(c,x,y,w,11,'#faca3c','#33312e',17);
    for(let j=0;j<4;j++)box(c,x+j*27,y+17,21,4,'#df8439');
  }
  for(let j=0;j<37;j++){
    const x=228+rnd()*1368,y=500+rnd()*450;
    lens(c,x,y,18+rnd()*43,rnd()*9+3,'#142b2865');box(c,x-13,y-2,33,1,'#b0c1a39f');
  }
  for(const [x,y,a] of [[815,969,-1.57],[607,713,0],[1039,672,-1.57],[390,714,1.57]])chevrons(c,x,y,a,'#f3c558');
}
function roofFloor(c,room,layout,rnd){
  slab(c,room,86,59,['#4a3c61','#524562','#463855'],rnd,'#231d39','#7e678a');
  c.translate(0,FOOT);
  for(let i=0;i<171;i++){
    const x=rnd()*room.worldW,y=rnd()*room.worldH;
    const points=[[x-43,y+16],[x-11,y+8],[x-19,y-5],[x+11,y-21]];
    pathInk(c,points,'#261930',3);
    if(i%5===0)pathInk(c,points,'#ed65cdaf',2);
  }
  layers(c,layout,[[15,'#211634'],[11,'#886489'],[5,'#291d42'],[0,'#6b5779'],[-11,'#534164']]);
  for(const [y,w,n] of [[532,309,8],[627,226,6],[746,149,8],[871,104,10]]){
    for(let i=0;i<n;i++){
      const v=y+9*i,a=w+i*5;
      box(c,820-a/2,v,a,8,'#281b3d');
      box(c,820-a/2,v,a,4,'#826587');
      box(c,820-a/2,v,a,1,'#d998c3');
      for(const s of sides)box(c,820+s*(a*.5+7),v,6,6,i%2?purple:pink);
    }
  }
  for(const s of sides) {
    for(let i=0;i<6;i++) {
      const x=820+s*(216+i*44),y=758-i*19;
      pathInk(c,[[x+22*s,y-39],[x,y],[x+9*s,y+18],[x+49*s,y-24],[x+59*s,y-51]],'#351b4a',6);
      pathInk(c,[[x+22*s,y-39],[x,y],[x+9*s,y+18],[x+49*s,y-24],[x+59*s,y-51]],i%2?'#c078b4':'#965cdc',2);
    }
  }
  for(const [x,y] of [[557,455],[1087,440],[1378,464],[1255,629]])flare(c,x,y,155,'#e47eb951');
}
function garageFloor(c,room,layout,rnd){
  slab(c,room,68,35,['#674b4d','#705253','#69464a'],rnd,'#432f3e','#916867');
  c.translate(0,FOOT);
  for(let i=0;i<265;i++){
    const x=rnd()*1812,y=rnd()*1168;
    box(c,x,y,7+rnd()*20,4,i%2?'#d5585156':'#3727456a');
  }
  layers(c,layout,[[17,'#17182a'],[11,'#a6846f'],[6,'#433244'],[0,'#343244'],[-8,'#404052']]);
  for(const id of ['street','emergency','garage']){
    const road=layout.paths.find(p=>p.id===id);
    dashed(c,road.points,5,'#e4ad55',38,35);
  }
  for(let i=0;i<3;i++){
    const x=715+i*157;
    box(c,x,532,143,97,'#323344');stripe(c,x+1,534,141,11,'#e5aa3e',ink,18);
    box(c,x,532,4,91,'#f4cf90');box(c,x+139,532,4,91,'#f4cf90');
    chevrons(c,x+71,556,1.57,'#c7be95',4);
  }
  for(const [x,y] of [[789,649],[473,562],[1163,613],[488,873]]){
    grill(c,x,y,66,21,'#514650');
    for(let i=0;i<19;i++)lens(c,x+rnd()*54,y+rnd()*22+14,11,3,i%2?'#88ed6269':'#2eaa62a1');
    flare(c,x+26,y+20,50,'#42ff612b');
  }
  // Fire hose leading from the street down toward containment.
  const hose=[[186,675],[399,744],[527,744],[596,675],[674,675],[699,713],[710,795],[738,821]];
  pathInk(c,hose,'#231124',13);pathInk(c,hose,'#be4c31',8);
  dashed(c,hose,11,'#eca465',6,73);
}
function basin(c,x,y,w,h,tint,rnd){
  frame(c,x-12,y-12,w+24,h+24,'#8d4771',ink,6);
  frame(c,x-4,y-4,w+8,h+8,tint,'#c0d0e7',2);
  for(let i=0;i<w;i+=18)box(c,x+i,y,2,h,'#040c314a');
  for(let j=0;j<h;j+=18)box(c,x,y+j,w,2,'#12162e63');
  for(let i=0;i<w*h/220;i++){
    const a=x+rnd()*(w-22),b=y+rnd()*h;
    box(c,a,b,4+rnd()*16,1+rnd()*2,i%5?'#90d4f350':'#ef74906f');
  }
}
function bathFloor(c,room,layout,rnd){
  slab(c,room,49,32,['#21172e','#261c35','#25152c'],rnd,'#170d24','#46263b');
  c.translate(0,FOOT);
  for(const [x,y,w,h,col] of [[173,324,445,467,'#163854'],[636,327,471,539,'#193b60'],[1120,468,513,476,'#283452'],[175,911,616,140,'#4d213d']])
    basin(c,x,y,w,h,col,rnd);
  layers(c,layout,[[16,'#101026'],[11,'#d05a7c'],[6,'#29152d'],[1,'#553349'],[-8,'#352438']]);
  for(const road of layout.paths)dashed(c,road.points,road.width-5,'#87627870',2,27);
  for(const road of layout.paths)if(road.id==='pool'){
    pathInk(c,road.points,'#24172d',41);pathInk(c,road.points,'#3f2a40',35);
    dashed(c,road.points,31,'#bd305e9d',3,20);
  }
  for(let n=0;n<12;n++){
    const x=330+n*124;
    for(let j=0;j<30;j++)box(c,x+rnd()*28,471+j*7,16+rnd()*19,1+rnd()*4,j%3?'#d31d4d70':'#f7837576');
    flare(c,x,515,106,'#fb09303f');
  }
}
function pressFloor(c,room,layout,rnd){
  slab(c,room,112,65,['#758175','#63766d','#7b8270'],rnd,'#393e3d','#a0a58d');
  c.translate(0,FOOT);
  for(let j=0;j<92;j++){
    const x=rnd()*1800,y=rnd()*1100;
    for(let k=0;k<6;k++)box(c,x,y+k*7,82,3,'#2936393d');
  }
  layers(c,layout,[[15,'#1b3337'],[10,'#b8b793'],[6,'#34514f'],[1,'#456560'],[-9,'#536e66']]);
  for(const road of layout.paths){
    if(['paper','dispatch','sheets'].includes(road.id)){
      pathInk(c,road.points,'#192e33',33);pathInk(c,road.points,'#8fa897',28);
      dashed(c,road.points,29,'#315250',6,12);pathInk(c,road.points,'#273738',3);
    }
  }
  for(const [x,y,w] of [[491,528,248],[831,527,191],[1043,784,154],[1503,781,134]]){
    stripe(c,x,y,w,12,'#ba2d39','#dddeba',16);
    for(let n=0;n<w;n+=18)box(c,x+n,y+16,11,3,'#124749');
  }
  for(let j=0;j<47;j++){
    const x=147+rnd()*1473,y=575+rnd()*263;
    c.save();c.translate(x,y);c.rotate(rnd()*3);
    frame(c,-11,-6,22,12,'#91be91','#cceec2',2);
    box(c,-5,-3,8,7,'#4b8962');
    c.restore();
  }
}
function showFloor(c,room,layout,rnd){
  slab(c,room,55,33,['#a89c83','#ada18c','#b2a288'],rnd,'#796859','#d4c6a6');
  c.translate(0,FOOT);
  for(const [x,y,w,h] of [[146,382,430,449],[1137,340,524,534],[121,864,495,124],[1442,885,323,131]]){
    frame(c,x,y,w,h,'#2d563d','#d5d198',8);
    for(let j=0;j<12;j++){
      const inset=19+j*8;
      if(h<=2*inset)break;
      frame(c,x+inset,y+inset,w-2*inset,h-2*inset,'#336541',j%3?'#3e7345':'#84a25c',3);
    }
  }
  layers(c,layout,[[15,'#705a4e'],[8,'#e5cda2'],[5,'#b8aa8a'],[0,'#c2b49b'],[-11,'#d0c2ae']]);
  stripeRoad(c,layout,'balcony',[29,'#8d553e'],[25,'#f9d895'],[19,'#882844']);
  // Stagger the stage edges so the long axis reads clearly from the arrival.
  for(const [x,y,w,h] of [[481,576,678,106],[745,631,150,279]]){
    frame(c,x-10,y-8,w+20,h+16,'#b78953',ink,5);frame(c,x,y,w,h,'#4b1f3a','#f7cf79',4);
  }
  box(c,750,610,140,110,'#4b1f3a');
  for(let i=0;i<13;i++){
    const y=637+i*21;
    for(const s of sides)box(c,820+s*56,y,4,17,'#d5a45c');
  }
  for(let j=0;j<21;j++){
    const x=500+j*32;
    box(c,x,586,8,5,white);
    if(Math.abs(x-820)>87)box(c,x,666,8,5,cream);
  }
  for(let y=588;y<906;y+=32){
    const x=y<668?483:745;
    for(const u of [x,1640-x])flare(c,u,y,29,'#ffb46472');
  }
}
const floors={
  [WEST]:westFloor,[WASH]:laundryFloor,[SKY]:roofFloor,[FIRE]:garageFloor,
  [BATH]:bathFloor,[PRINT]:pressFloor,[SHOW]:showFloor
};
function ground(c,room,layout){
  const rnd=dice(208);
  c.save();c.lineJoin='round';c.lineCap='round';
  floors[room.universe](c,room,layout,rnd);
  for(const b of layout.landmarks)if(b.id!=='pass'){
    const x=b.x-b.w*.5,y=b.y+b.h*.5;
    pathInk(c,[[x,y],[x+b.w,y],[x+b.w-22,y+17],[x-24,y+17]],'#07091f64');
    flare(c,b.x,b.y+b.h*.4,b.w*.7+37,'#08091c91');
  }
  for(let j=0;j<14700;j++)box(c,rnd()*room.worldW,rnd()*room.worldH-FOOT,1+rnd()*5,1+rnd()*2,j%2?'#ffebc11f':'#0a0a231d');
  c.restore();
}

// A deserted London bridge. The bus is wide and low, the clock a narrow spire.
function pane(c,x,y,w,h,tint,edge=ink){
  frame(c,x,y,w,h,tint,edge,2);box(c,x+w*.44,y,2,h,edge);box(c,x,y+h*.54,w,2,edge);
  line(c,x+3,y+h*.37,x+w*.32,y+4,'#ffeaba7d',2);
}
function dial(c,x,y,r){
  c.save();c.translate(x,y);
  for(const [k,col] of [[1,ink],[.94,tan],[.89,charcoal],[.78,cream]])dot(c,0,0,r*k,col);
  for(let j=0;j<12;j++){
    c.rotate(TAU/12);box(c,-1,-r*.78,3,r*.16,charcoal);
  }
  pathInk(c,[[-r*.29,-r*.43],[0,0],[r*.64,-r*.18]],ink,3);
  dot(c,0,0,4,rust);c.restore();
}
function westClock(c,r){
  // Gothic pinnacles and paired lancets on the bridge approach.
  frame(c,-r*.79,-179,r*1.58,178,'#a1825c');
  for(let j=0;j<23;j++)box(c,-r*.75,-171+j*7,r*1.5,2,'#765745');
  face(c,[[-r*.65,-172],[-r*.51,-208],[0,-269],[r*.51,-208],[r*.65,-172]],'#3a5951');
  for(let i=-2;i<=2;i++)line(c,i*r*.27,-177,0,-265,'#9b9b70',3);
  frame(c,-13,-263,26,19,'#977448');box(c,-2,-293,5,30,ink);dot(c,0,-293,5,tan);
  for(const s of sides){
    const x=r*.73*s;
    frame(c,x-12,-202,24,201,'#a78d63');box(c,x-6,-198,4,183,cream);
    face(c,[[x-14,-199],[x,-237],[x+14,-199]],'#34564b');
    for(let i=0;i<5;i++)frame(c,x-15,-191+39*i,30,12,tan,ink,2);
  }
  for(const y of [-177,-78,-16])frame(c,-r-3,y,r*2+6,15,tan,charcoal,3);
  for(let j=-2;j<=2;j++){
    const u=j*18;
    face(c,[[u-7,-19],[u-7,-48],[u,-60],[u+7,-48],[u+7,-19]],'#332d2d',tan,2);
    box(c,u-1,-50,2,32,tan);
  }
  dial(c,0,-121,47);
}
function bus(c,r){
  face(c,[[-r,-5],[-r,-109],[-r+10,-125],[r-25,-125],[r-5,-109],[r,-24],[r-8,-7]],'#a41f28',ink,4);
  box(c,-r+17,-122,2*r-48,5,'#c96953');
  for(let y=-109;y<=-66;y+=43)for(let x=-r+7;x<r-32;x+=29){
    frame(c,x,y,27,34,'#1d3037',ink,3);
    box(c,x+4,y+3,19,12,'#586365');box(c,x+5,y+5,4,18,'#aeaa8e');
    box(c,x+11,y+23,12,8,'#61453b');
  }
  box(c,-r+3,-75,r*2-12,7,'#ebc792');
  frame(c,r-78,-66,40,58,ink);
  for(const s of sides)frame(c,r-65+8*s,-60,12,47,'#485254');
  frame(c,-53,-103,102,24,'#dbc89b');
  for(let i=-1;i<2;i++)box(c,i*27-11,-94,22,4,'#664235');
  for(const k of [-.67,.61]){
    const x=r*k;
    dot(c,x,-16,20,ink);dot(c,x,-16,12,slate);dot(c,x,-16,6,charcoal);
  }
  for(const s of sides)frame(c,r*s*.9-8,-21,16,10,s<0?red:cream,ink,2);
  frame(c,r-33,-25,33,8,steel,ink,1);
  for(let j=0;j<3;j++)litter(c,j*41-38,-7,j*.45);
}
function london(c,b){
  const r=b.w/2,id=b.id;
  if(id==='clock')return westClock(c,r);
  if(id==='bus')return bus(c,r);
  if(id==='booth'||id==='kiosk'){
    const w=Math.min(r,37);
    orb(c,0,-135,w,15,'#ae1927');
    frame(c,-w,-135,w*2,134,'#aa2026');
    frame(c,-w+6,-133,w*2-12,18,cream);
    for(let j=0;j<6;j++)for(let i=-1;i<=1;i++)frame(c,15*i-7,-112+j*15,14,15,'#536065',wine,2);
    box(c,-w+4,-13,w*2-8,6,wine);
    lens(c,0,-143,6,3,gold);frame(c,-w,-6,w*2,6,ink);
    return;
  }
  if(id==='lamp'||id==='post'){
    frame(c,-5,-130,10,130,'#5a6959');
    frame(c,-10,-44,20,42,'#29413a');
    face(c,[[-19,-160],[19,-160],[11,-120],[-11,-120]],'#c5b277');
    face(c,[[-22,-159],[0,-181],[22,-159]],'#435643');
    for(const s of sides)line(c,0,-122,s*9,-159,'#51524b',3);
    return;
  }
  if(id==='taxi'||id==='van'){
    const tint=id==='taxi'?'#272c33':'#aeaba0';
    face(c,[[-r,-20],[-r,-59],[-r*.66,-65],[-r*.43,-87],[r*.38,-87],[r*.63,-57],[r,-44],[r,-20]],tint);
    face(c,[[-r*.59,-57],[-r*.4,-82],[r*.28,-82],[r*.52,-57]],'#577071');
    box(c,0,-86,4,31,ink);box(c,r-16,-42,15,9,cream);
    if(id==='taxi')frame(c,-16,-98,32,12,gold);
    else frame(c,-r,-100,r*.92,65,'#aaa68f');
    for(const s of sides){dot(c,s*r*.61,-18,18,ink);dot(c,s*r*.61,-18,8,slate);}
  }else if(id==='arches'||id==='porch'){
    frame(c,-r,-109,b.w,106,'#947e62');
    const n=4,d=(b.w-12)/n;
    for(let i=0;i<n;i++){
      const x=-r+8+i*d;
      face(c,[[x,-11],[x,-64],[x+d*.4,-86],[x+d*.82,-65],[x+d*.82,-11]],'#364444',tan);
      line(c,x+d*.42,-78,x+d*.42,-11,steel,2);
      frame(c,x-5,-124,9,113,tan,ink,2);
    }
    for(const y of [-113,-14])frame(c,-r-2,y,b.w+4,12,tan);
  }else{
    for(let x=-r+7;x<r-6;x+=12)frame(c,x,-48,7,48,'#556153',ink,2);
    for(const y of [-51,-22])frame(c,-r-1,y,b.w+2,11,'#406251',ink,2);
    for(let j=-1;j<2;j++)litter(c,j*r*.55,-30,j*.24);
    if(id==='warning')stripe(c,-r,-51,b.w,21,red,cream,24);
  }
}

// The laundry. Exposed belts, copper supply lines, steam and cast housings.
const iron='#373c37',enamel='#c1c7b5',copper='#b36630',amberGlass='#d09a48';
function barrel(c,x,y,r,h,body){
  orb(c,x,y,r,r*.3,iron);frame(c,x-r,y-h,r*2,h,body);
  box(c,x-r*.73,y-h,5,h-2,'#ffeac974');box(c,x+r*.41,y-h,r*.33,h,'#101f2a59');
  for(let k=1;k<3;k++){
    box(c,x-r,y-h*k/3,r*2,6,iron);box(c,x-r+2,y-h*k/3,r*2-4,2,enamel);
  }
  orb(c,x,y-h,r,r*.31,enamel);lens(c,x,y-h,r*.78,r*.2,body);
}
function valves(c,r,h){
  for(const s of sides){
    const x=r*s*.67;
    frame(c,x-7,-h,14,h,copper,iron,2);
    box(c,x-3,-h,3,h,cream);
    for(let y=21;y<h;y+=31)frame(c,x-11,-y,22,9,slate,ink,2);
    const cy=-h*.63;
    dot(c,x,cy,14,ink);dot(c,x,cy,11,slate);dot(c,x,cy,9,cream);line(c,x,cy,x+5,cy-5,red);
  }
}
function washer(c,x,y,r,seed){
  const rnd=dice(seed);
  frame(c,x-r,y-r*2-32,r*2,r*2+32,enamel,iron,4);
  box(c,x-r+7,y-r*2-23,r*2-14,17,iron);
  for(let i=-1;i<2;i++)box(c,x+i*11-4,y-r*2-19,7,8,i===0?red:gold);
  const a=y-r-3;
  for(const [k,tint] of [[.93,ink],[.88,steel],[.77,enamel],[.72,iron],[.62,'#264e52']])dot(c,x,a,r*k,tint);
  for(let j=0;j<19;j++){
    const u=rnd()*TAU,d=rnd()*r*.43;
    lens(c,x+Math.sin(u)*d,a+Math.cos(u)*d,r*.16,r*.1,j%2?'#608389':'#98beb2');
  }
  pathInk(c,[[x-r*.5,a-r*.15],[x-r*.21,a-r*.48],[x+r*.23,a-r*.47],[x-r*.39,a+r*.16]],'#f6ffe283');
  frame(c,x+r*.51,a-11,14,22,'#859c8f',ink,2);
  box(c,x-r+8,y-8,2*r-16,5,ink);
}
function basement(c,b){
  const r=b.w/2,id=b.id;
  if(id==='washers'||id==='washers-b'){
    const n=id==='washers'?2:3,w=b.w/n;
    frame(c,-r,-156,b.w,154,'#7c815f',iron,4);
    for(let j=0;j<4;j++)box(c,-r+4,-147+j*13,b.w-8,6,j%2?copper:enamel);
    for(let i=0;i<n;i++)washer(c,-r+w*(i+.5),-13,w*.495,b.x+i);
    stripe(c,-r,-11,b.w,10,gold,iron,17);
    return;
  }
  if(['vat','boiler','hopper','pipe'].includes(id)){
    const h=id==='vat'?172:id==='boiler'?133:101;
    barrel(c,0,-18,r*.82,h,id==='boiler'?copper:steel);
    valves(c,r,h+27);
    frame(c,-r,-28,b.w,28,iron);
    grill(c,-r+5,-22,b.w-10,15,'#7d7e68');
    return;
  }
  if(['spinner','furnace','vent'].includes(id)){
    frame(c,-r,-129,b.w,128,iron);
    for(let j=0;j<6;j++)box(c,-r+7,-117+j*15,b.w-13,6,'#7a806d');
    for(const s of sides)frame(c,r*s*.83-6,-125,12,125,copper);
    frame(c,-r+9,-52,b.w-18,44,'#1d2224');
    if(id==='furnace'){
      box(c,-r+16,-42,b.w-32,19,amber);
      for(let x=-r+21;x<r-7;x+=11)box(c,x,-44,4,30,iron);
      flare(c,0,-28,57,'#ff85387c');
    }else grill(c,-r+15,-43,b.w-30,31,steel);
    return;
  }
  if(['trolley','linen','pallet'].includes(id)){
    for(const s of sides){dot(c,r*s*.72,-8,8,ink);dot(c,r*s*.72,-8,4,steel);}
    frame(c,-r,-71,b.w,55,'#8e977e');
    for(let x=-r+8;x<r-18;x+=17) {
      lens(c,x+4,-68,12,13,rndLinen(x));box(c,x,-52,5,24,steel);
    }
    box(c,-r,-66,b.w,7,iron);
    return;
  }
  frame(c,-r,-152,b.w,151,'#474e43');
  for(let j=0;j<4;j++){
    const y=-142+j*35;
    for(let x=-r+8;x<r-24;x+=32)frame(c,x,y,31,30,[enamel,amberGlass,steel,'#b67a5e'][j],iron,2);
    box(c,-r,y+26,b.w,6,'#202824');
  }
  for(const s of sides)box(c,r*s*.88,-148,5,142,amberGlass);
}
function rndLinen(x){return x%3?'#d9debe':'#faf6e9';}

// A spectral rooftop. Prismatic stepping stones surround the rift.
const cloudStone='#7c708b',lilac='#d3b5f8';
function altar(c,x,y,w,k){
  for(let i=0;i<k;i++){
    const r=w/2-i*4;
    frame(c,x-r,y-i*10-11,2*r,13,cloudStone,purple,2);
    box(c,x-r+4,y-i*10-10,r*2-7,3,lilac);
  }
}
function needle(c,x,y,r,h,light){
  face(c,[[x-r,y],[x-r*.66,y-h*.72],[x,y-h],[x+r*.66,y-h*.72],[x+r,y]],cloudStone,purple,4);
  pathInk(c,[[x,y-h],[x+r*.66,y-h*.72],[x+r,y],[x,y]],'#423857');
  for(const s of sides)line(c,x+r*s*.82,y,x+r*s*.46,y-h*.69,lilac,2);
  line(c,x,y-h*.67,x,y-11,light,4);
  face(c,[[x-9,y-h*.55],[x,y-h*.69],[x+9,y-h*.55],[x,y-h*.42]],light,purple,3);
  flare(c,x,y-h*.55,r,light+'54');
}
function terraceArt(c,b){
  const r=b.w/2,id=b.id;
  if(id==='temple'){
    // An angled arch with a lightning slit and four unequal piers.
    face(c,[[-109,-38],[-109,-137],[-49,-201],[49,-201],[109,-137],[109,-38]],'#342054',ink,4);
    for(let i=0;i<6;i++) {
      const w=102-i*10,h=193-i*13;
      pathInk(c,[[-w,-38],[-w,53-h],[-w*.42,-h],[w*.42,-h],[w,53-h],[w,-38]],
        [cloudStone,lilac,purple,violet,pink,'#da9dea'][i],i<3?10:4);
    }
    const bolt=[[-7,-179],[11,-157],[-14,-135],[11,-124],[-17,-91],[-8,-71],[-30,-33]];
    pathInk(c,bolt,'#eb40ef',9);pathInk(c,bolt,white,3);
    flare(c,0,-103,113,'#fc4ff990');
    for(const s of sides){
      needle(c,s*129,-7,26,159,lilac);
      needle(c,s*82,-25,19,108,cyan);
      pathInk(c,[[s*133,-135],[s*87,-178],[s*81,-157],[s*30,-201]],pink,3);
    }
    altar(c,0,-3,b.w,4);return;
  }
  if(['fang','tooth','column','east','tip'].includes(id)){
    const h=id==='fang'?201:id==='tooth'?176:130;
    needle(c,0,-12,r*.8,h,id==='fang'||id==='east'?cyan:pink);
    altar(c,0,-3,b.w,3);return;
  }
  if(id==='steps'||id==='stairs'||id==='ridge'){
    for(const s of sides)needle(c,s*r*.78,-6,16,75,pink);
    altar(c,0,-2,r*1.52,6);return;
  }
  if(id==='pool'||id==='sink'){
    altar(c,0,-3,b.w,4);
    const v=-47,w=r*.83;
    face(c,[[-w,v],[0,v-31],[w,v],[0,v+8]],violet,lilac,3);
    pathInk(c,[[-w*.73,v-2],[0,v-21],[w*.73,v-2],[0,v-3]],pink);
    flare(c,0,v,73,'#f85dfc7a');return;
  }
  if(id==='pipes'){
    for(let i=-1;i<=1;i++)barrel(c,i*r*.6,-11,r*.34,82+15*i,cloudStone);
    return;
  }
  for(const s of sides)needle(c,r*s*.71,-15,r*.22,130,pink);
  frame(c,-r*.54,-124,r*1.08,105,'#604868',purple,4);
  for(let i=0;i<4;i++)frame(c,-r*.42,-112+i*22,r*.84,17,i%2?purple:violet,lilac,2);
  altar(c,0,-3,b.w,3);
}

// A 1990s rescue station with a lower containment bay.
const fog='#47b2b1',scarlet='#cf273d';
function brickwork(c,r,h,rnd){
  frame(c,-r,-h,2*r,h,'#66373d',ink,4);
  for(let y=-h+4;y<-9;y+=8)for(let x=-r+(y%16?4:12);x<r-17;x+=19){
    box(c,x,y,17,7,rnd()<.48?'#ac463c':'#96384c');box(c,x,y,13,1,'#da8264');
  }
  frame(c,-r-6,-h-9,r*2+12,17,'#896865');
  box(c,-r-4,-h-6,2*r+8,4,cream);
}
function redDoor(c,x,y,w,h){
  frame(c,x-w/2-5,y-h-8,w+10,h+10,'#c89e79');
  frame(c,x-w/2,y-h,w,h,scarlet);
  for(let j=12;j<h-4;j+=11)box(c,x-w/2+3,y-h+j,w-6,3,wine);
  for(let i=-1;i<2;i++)pane(c,x-10+i*w*.29,y-h+11,21,24,'#6eb6c4');
  box(c,x-w/2,y-9,w,9,ink);stripe(c,x-w/2+4,y-8,w-8,7,gold,ink,13);
}
function emergency(c,b){
  const id=b.id,r=b.w/2,rnd=dice(b.x);
  if(id==='garage'||id==='garage-b'||id==='rooms'){
    const main=id==='garage',h=main?173:141;
    brickwork(c,r,h,rnd);
    if(main){
      frame(c,-51,-188,102,33,'#f8d3ad');
      for(const s of sides){
        box(c,94*s-14,-207,27,34,ink);box(c,94*s-10,-202,19,25,scarlet);
        flare(c,94*s,-194,41,'#fc324d6b');
      }
      // Two digits picked out in brick on a stone lintel.
      for(const s of sides)for(const y of [-181,-173,-165])box(c,s*17-9,y,18,4,red);
      box(c,-11,-181,4,12,red);box(c,-26,-172,4,10,red);box(c,22,-181,4,19,red);
    }
    for(let x=-r+11;x<r-26;x+=33){
      pane(c,x,-h+20,26,44,'#4e7689');box(c,x-1,-h+64,29,5,'#c0a08a');
    }
    if(main){
      for(const s of sides)redDoor(c,s*65,-4,111,85);
    }else if(id==='garage-b')redDoor(c,0,-4,131,57);
    else redDoor(c,0,-4,81,56);
    return;
  }
  if(id==='van'){
    face(c,[[-r,-19],[-r,-82],[-r+19,-96],[r-42,-96],[r-7,-62],[r,-19]],'#e4e6cc');
    face(c,[[r-58,-88],[r-45,-88],[r-17,-59],[r-58,-59]],steel);
    box(c,-r,-51,b.w-5,13,scarlet);
    for(let i=-r+7;i<r-82;i+=26)pane(c,i,-85,24,33,'#507a8b');
    for(const s of sides){
      dot(c,s*r*.66,-19,20,ink);dot(c,s*r*.66,-19,11,slate);dot(c,s*r*.66,-19,4,white);
    }
    frame(c,-r*.7,-111,r*1.24,15,slate);
    frame(c,-5,-127,42,19,scarlet);
    for(let i=0;i<3;i++)box(c,-74+i*21,-118,15,17,teal);
    return;
  }
  if(['containment','case','coil'].includes(id)){
    const h=id==='case'?101:143;
    frame(c,-r,-h,b.w,h,slate);
    frame(c,-r+9,-h+10,b.w-18,h-23,'#1b2435');
    for(let i=0;i<6;i++){
      const y=-h+18+i*(h-35)/6;
      box(c,-r+15,y,b.w-30,7,i%2?teal:acid);
      box(c,-8,y-2,16,12,charcoal);
    }
    for(const s of sides)frame(c,r*.8*s-6,-h+7,11,h-14,red,ink,2);
    stripe(c,-r,-16,b.w,12,gold,ink,19);
    flare(c,0,-h/2,80,'#8cff543e');return;
  }
  if(id==='tank'||id==='barrels'||id==='stop'){
    if(id==='stop')barrel(c,0,-7,r,104,scarlet);
    else if(id==='barrels'){
      barrel(c,19,-18,42,108,scarlet);
      // The silver yoke carries a pressure dial above the reserve.
      for(const [w,col] of [[11,ink],[6,steel],[2,white]])
        pathInk(c,[[-45,-70],[-45,-113],[-21,-144],[21,-144],[21,-127]],col,w);
      dial(c,21,-143,19);
      barrel(c,-36,-11,31,60,teal);
      stripe(c,1,-57,40,13,gold,ink,13);
    }
    else for(const s of sides)barrel(c,s*r*.5,-13,r*.5,86+s*11,s<0?fog:scarlet);
    return;
  }
  if(id==='stack'){
    brickwork(c,r,189,rnd);
    for(let i=0;i<5;i++)pane(c,-12,-173+31*i,24,23,cream);
    frame(c,-23,-219,46,24,'#414858');return;
  }
  frame(c,-r,-93,b.w,92,slate);
  grill(c,-r+9,-85,b.w-18,38,steel);
  for(let x=-r+15;x<r-13;x+=22){
    frame(c,x-6,-41,18,34,ink);box(c,x,-37,6,23,acid);
  }
  stripe(c,-r,-13,b.w,11,amber,ink,16);
}

// Red glass baths. The cut surfaces follow the two colors of the water.
const ruby='#dc1340',blueGlass='#23779b',aqua='#72fdff';
function pillar(c,x,y,w,h,col,highlight){
  frame(c,x-w/2,y-h,w,h,col);
  box(c,x-w*.25,y-h,3,h-6,highlight);
  box(c,x+w*.17,y-h+5,w*.19,h-9,'#17102676');
  for(const a of [-h,-13]){
    frame(c,x-w*.65,y+a,w*1.3,14,col);
    box(c,x-w*.65+1,y+a+3,w*1.3-2,3,highlight);
  }
}
function glassArch(c,x,y,w,h,body,glow){
  const r=w/2,v=y-h+r;
  dot(c,x,v,r,ink);dot(c,x,v,r-4,body);dot(c,x,v,r-9,glow);
  dot(c,x,v,r-12,'#201535');
  box(c,x-r+12,v,w-24,y-v,'#19152e');
  for(let i=-1;i<=1;i++) {
    const u=x+i*r*.31;
    box(c,u-1,v-r*.42,3,y-v+r*.42,glow);
    box(c,u+3,v-r*.32,5,y-v+r*.32,glow+'3d');
  }
  for(const s of sides)pillar(c,x+s*(r-5),y,11,y-v+8,body,glow);
  box(c,x-r,y-7,w,6,glow);
  flare(c,x,v,r*1.53,glow+'57');
}
function redBath(c,b){
  const id=b.id,r=b.w/2;
  if(id==='glass'||id==='arch'||id==='counter'){
    const main=id==='glass',h=main?183:id==='arch'?121:153;
    frame(c,-r,-h,b.w,h,'#441329');
    for(let i=0;i<9;i++)box(c,-r+6,-h+6+i*10,b.w-12,3,'#7e2334');
    const n=id==='counter'?2:3,w=b.w/n;
    for(let j=0;j<n;j++){
      const glow=j%2||id==='arch'?pink:ruby;
      glassArch(c,-r+w*(j+.5),-15,w-5,h-33,wine,glow);
    }
    for(const y of [-h,-12]) {
      frame(c,-r-6,y-2,b.w+12,15,wine);
      box(c,-r-3,y+1,b.w+6,3,ruby);
    }
    if(main){
      box(c,-6,-230,12,52,ink);
      for(let j=-1;j<2;j++){
        const x=j*44;
        box(c,x-1,-225,3,53,red);
        orb(c,x,-172,10,19,red);
        box(c,x-3,-183,4,19,white);
        flare(c,x,-174,44,'#ff17588b');
      }
    }
    return;
  }
  if(id==='tiles'||id==='pool'||id==='bath'){
    const h=id==='tiles'?111:87;
    frame(c,-r,-h,b.w,h,blueGlass);
    for(let y=-h+6;y<-4;y+=14)for(let x=-r+4;x<r-17;x+=14){
      frame(c,x,y,14,14,(px(x+y)%3?'#1e587a':'#33899f'),'#143952',1);
      box(c,x+3,y+1,8,2,'#72fff588');
    }
    const n=id==='pool'?1:3;
    for(let j=0;j<n;j++){
      const x=-r+b.w/n*(j+.5);
      frame(c,x-17,-h-9,34,21,slate);
      box(c,x-10,-h+7,20,h*.7,'#299ec08c');
      for(let i=-2;i<=2;i++)box(c,x+i*4,-h+9,2,h*.67+Math.sin(i)*6,ice);
      lens(c,x,-18,27,6,aqua,2);flare(c,x,-22,47,'#27daef8c');
    }
    box(c,-r,-8,b.w,8,ink);box(c,-r,-8,b.w,2,aqua);
    return;
  }
  if(id==='recliner'||id==='railing'){
    for(let x=-r+9;x<r-9;x+=21)pillar(c,x,-5,13,63,wine,red);
    frame(c,-r,-68,b.w,11,slate);
    if(id==='recliner'){
      frame(c,-r,-41,b.w,30,'#a4264b');frame(c,-r+4,-66,57,31,'#ebc8b3');
    }
    return;
  }
  if(id==='linen'||id==='steam'){
    frame(c,-r,-143,b.w,141,'#7e2449');
    for(let j=0;j<4;j++)for(const s of sides){
      const x=r*.45*s,y=-131+j*32;
      frame(c,x-r*.38,y,r*.76,26,'#d9b795',ink,2);
      for(let i=0;i<3;i++)box(c,x-r*.31,y+4+i*8,r*.62,4,white);
    }
    return;
  }
  const tone=id==='light'?ruby:cyan;
  pillar(c,0,-12,r*1.3,id==='pillars'?171:117,id==='light'?wine:blueGlass,tone);
  for(const s of sides)box(c,s*r*.8,-107,4,102,tone);
  flare(c,0,-86,r*1.61,tone+'64');
}

// The printing hall. Paper sheets leave each press in different directions.
const ironMint='#254c42',reseda='#658476',paper='#e0dfba';
function sheet(c,x,y,w,h){
  frame(c,x,y,w,h,paper,'#41594b',1);
  const a=(w-8)/3,d=(h-6)/3;
  for(let j=0;j<3;j++)for(let i=0;i<3;i++){
    const u=x+2+i*(a+1),v=y+2+j*(d+1);
    frame(c,u,v,a,d,'#9bb48c','#6e956e',1);
    box(c,u+3,v+2,a*.26,d-4,'#537955');
  }
}
function roller(c,x,y,w,h){
  frame(c,x,y,w,h,slate);
  box(c,x+3,y+3,w-6,h*.41,steel);box(c,x+5,y+4,w-10,3,paper);
  for(const a of [x+6,x+w-14])box(c,a,y,8,h,ironMint);
}
function press(c,b){
  const r=b.w/2,id=b.id;
  if(id==='press'||id==='press-b'){
    const main=id==='press',h=main?174:148;
    frame(c,-r,-h,b.w,h,ironMint);
    frame(c,-r+8,-h+11,b.w-16,h-19,'#192e33');
    for(const s of sides){
      const x=s*(r-24);
      pillar(c,x,0,31,h,reseda,steel);
      for(let j=-4;j<=-1;j++)frame(c,x-7,j*22-24,15,12,j===-1?red:paper);
    }
    roller(c,-r+12,-h+35,b.w-24,26);
    roller(c,-r+12,-h+80,b.w-24,26);
    sheet(c,-r*.51,-h+54,r*1.02,47);
    roller(c,-r+12,-h+96,b.w-24,18);
    frame(c,-r-5,-h-3,b.w+10,29,reseda);
    for(let i=-2;i<=2;i++){box(c,i*17-4,-h+6,9,10,i===2?red:gold);}
    stripe(c,-r+24,-25,b.w-48,11,paper,red,16);
    if(main) {
      frame(c,-r*.72,-59,r*1.44,60,ironMint);
      for(let n=0;n<3;n++)sheet(c,-r*.57+n*5,-52+n*7,r*1.16,42);
      for(const s of sides)frame(c,s*r*.75-8,-h-40,16,41,slate);
    }
    return;
  }
  if(id==='safe'){
    frame(c,-r,-163,b.w,160,reseda);
    frame(c,-r+12,-151,b.w-24,138,ironMint);
    frame(c,-r+25,-145,b.w-50,128,slate);
    for(const x of [-r+16,r-35])for(let i=0;i<3;i++)frame(c,x,-133+i*43,22,22,steel);
    for(const [a,col] of [[57,ink],[52,steel],[44,ironMint],[40,'#1b2c2d']])dot(c,0,-81,a,col);
    c.save();c.translate(0,-81);
    for(let j=0;j<8;j++){
      c.rotate(TAU/8);box(c,-3,-35,7,38,steel);box(c,-5,-49,10,6,paper);
    }
    dot(c,0,0,13,ink);dot(c,0,0,9,steel);c.restore();
    return;
  }
  if(['rolls','rollers','dies'].includes(id)){
    const h=id==='rollers'?154:89;
    frame(c,-r,-h,b.w,h,ironMint);
    for(let y=-h+8;y<-14;y+=27)roller(c,-r+5,y,b.w-10,24);
  }else if(['sheets','bundles'].includes(id)){
    frame(c,-r,-49,b.w,47,'#705540');
    for(let x=-r+12;x<r-26;x+=23)box(c,x,-36,11,22,ink);
    for(let j=0;j<5;j++)sheet(c,-r+8+j*.8,-73-j*5,b.w-23,57);
    for(const s of sides)box(c,s*r*.53-7,-99,13,63,'#c45b44');
  }else if(id==='column'||id==='arm'){
    pillar(c,0,-6,r*1.4,137,reseda,paper);
    frame(c,-r,-134,b.w,61,ironMint);stripe(c,-r+6,-101,b.w-12,18,red,paper,16);
  }else{
    frame(c,-r,-126,b.w,124,reseda);
    for(let x=-r+8;x<r-9;x+=12)box(c,x,-110,7,91,'#2d4d47');
    for(let j=0;j<3;j++)box(c,-r+4,-99+j*29,b.w-8,5,steel);
    frame(c,-31,-84,62,47,red);box(c,-12,-64,24,7,paper);
  }
}

// Paris. Mansard, balustrades, ornamental box hedges and runway lights.
const slateBlue='#364962',ivory='#ffedd1',limestone='#ddbe95',foliage='#225d42';
function mansard(c,r,y,h){
  face(c,[[-r,y],[14-r,y-h],[r-14,y-h],[r,y]],slateBlue);
  for(let i=-r+11;i<r-4;i+=9)line(c,i,y-3,i*.88,y-h+3,'#566878',2);
  frame(c,-r*.92,y-h-5,r*1.84,8,limestone,ink,2);
  frame(c,-r-4,y,r*2+8,8,ivory,ink,2);
  for(const s of sides){
    const x=r*s*.71;
    frame(c,x-8,y-h-21,16,19,tan);
    frame(c,x-10,y-h-23,20,7,ivory,ink,1);
  }
  for(let x=-r+32;x<r-25;x+=43){
    frame(c,x-12,y-h*.67,25,h*.68,limestone);
    face(c,[[x-15,y-h*.52],[x,y-h*.9],[x+14,y-h*.52]],ivory);
    pane(c,x-8,y-h*.5,17,h*.48,slateBlue);
  }
}
function hedge(c,x,y,r,h,roses){
  const rnd=dice(x+r);
  frame(c,x-r,y-h,r*2,h,foliage);
  for(let j=0;j<h*r*.073;j++){
    const u=x-r+3+rnd()*(r*2-12),v=y-h+1+rnd()*(h-5);
    box(c,u,v,6,6,['#143b2c','#285c34','#52853c','#517348'][j%4]);
    if(j%4===0)box(c,u+3,v,3,3,'#8eac45');
    if(roses&&j%13===0) {
      box(c,u,v-3,7,7,wine);box(c,u+3,v-3,5,4,pink);
    }
  }
  box(c,x-r+4,y-h+2,r*2-8,4,'#a5cb6b');
}
function stand(c,x,y,h){
  frame(c,x-4,y-h,8,h,slate);
  for(const s of sides)line(c,x,y-h*.52,x+27*s,y,ink,5);
  frame(c,x-25,y-h-17,50,37,ink);
  frame(c,x-16,y-h-10,32,21,'#c7c9c5');
  for(const i of [-1,0,1])box(c,x+i*7-3,y-h-7,6,16,white);
  flare(c,x,y-h,46,'#fff6b378');
}
function runway(c,b){
  const id=b.id,r=b.w/2;
  if(['palace','wing','wing-b','lodge'].includes(id)){
    const main=id==='palace',h=main?143:id==='lodge'?88:109;
    frame(c,-r,-h,b.w,h,limestone);
    for(let i=11;i<h-8;i+=11)box(c,-r+4,i-h,r*2-8,1,'#a87c55');
    mansard(c,r,-h,main?59:48);
    for(let x=-r+15;x<r-24;x+=32){
      pane(c,x,-h+18,24,h>100?36:24,'#86656c');
      box(c,x-2,-h+17,28,5,ivory);
      if(h>100){
        dot(c,x+12,-39,14,ivory);
        pane(c,x,-41,24,36,'#624458');
      }
    }
    for(const s of sides)pillar(c,s*(r-8),0,13,h,limestone,ivory);
    if(main){
      frame(c,-65,-128,130,128,'#76503d');
      face(c,[[-82,-129],[0,-174],[82,-129]],ivory,ink,3);
      pathInk(c,[[-64,-134],[0,-167],[64,-134]],tan,4);
      face(c,[[-14,-143],[0,-158],[14,-143],[0,-132]],gold,tan);
      for(const x of [-56,-23,23,56])pillar(c,x,-12,14,114,limestone,white);
      frame(c,-15,-106,30,96,wine);
      for(const s of sides){
        box(c,7*s,-98,2,81,gold);
        const x=95*s;
        face(c,[[x-16,-140],[x+16,-140],[x+16,-30],[x,-12],[x-16,-30]],wine);
        pathInk(c,[[x-9,-93],[x,-114],[x+9,-93],[x,-72],[x-9,-93]],gold,2);
      }
      for(let j=0;j<3;j++)frame(c,-77-j*6,-16+j*6,154+j*12,7,ivory,tan,1);
    }
  }else if(id==='roses'||id==='shrub'||id==='garden'){
    frame(c,-r,-25,b.w,24,limestone);
    hedge(c,0,-23,r-5,id==='garden'?84:49,id!=='shrub');
    if(id==='garden')for(const s of sides)hedge(c,r*.6*s,-92,21,48,false);
  }else if(id==='fountain'){
    for(const [k,col] of [[1,ink],[.92,ivory],[.8,teal]])lens(c,0,-41,r*k,36*k,col);
    pillar(c,0,-35,19,80,limestone,ivory);
    lens(c,0,-103,31,9,ivory);
    for(const s of sides)pathInk(c,[[0,-119],[s*24,-104],[s*37,-59]],ice,4);
    flare(c,0,-56,31,'#bdeefb77');
  }else if(id==='screen'||id==='camera'){
    if(id==='screen'){
      frame(c,-r,-98,b.w,91,wine);
      for(let i=-2;i<=2;i++)box(c,i*34,-86,4,71,'#a42c4d');
    }
    for(const s of sides)stand(c,r*s*.55,-9,73+24*s);
  }else if(id==='gate'){
    for(const s of sides)pillar(c,r*s*.8,-6,26,134,limestone,ivory);
    for(let x=-r+19;x<r-12;x+=12){
      line(c,x,-93,x,-6,ink,4);dot(c,x,-95,4,gold);
    }
    frame(c,-r,-52,b.w,10,tan);
  }else{
    const h=id==='sill'?72:113;
    pillar(c,0,-7,r*1.14,h,limestone,ivory);
    frame(c,-r,-19,b.w,17,limestone);
    orb(c,0,-h-12,16,24,gold,3,tan);
  }
}

const architecture={
  [WEST]:london,[WASH]:basement,[SKY]:terraceArt,[FIRE]:emergency,
  [BATH]:redBath,[PRINT]:press,[SHOW]:runway
};
const accents={
  [WEST]:cream,[WASH]:gold,[SKY]:pink,[FIRE]:acid,[BATH]:ruby,[PRINT]:red,[SHOW]:gold
};
function passage(c,u,b){
  const r=b.w/2-5,tint=accents[u];
  for(const s of sides){
    const x=r*s;
    if(u===SKY)needle(c,x,-6,12,108,pink);
    else if(u===SHOW||u===BATH)pillar(c,x,-3,15,93,u===BATH?wine:limestone,tint);
    else{
      frame(c,x-7,-87,14,87,u===WEST?green:charcoal);
      box(c,x-4,-75,6,58,tint);frame(c,x-9,-22,18,22,slate);
    }
    const led=b.opened?'#68f7bb':red;
    box(c,x-4,-15,9,6,led);flare(c,x,-12,24,led+'76');
  }
  if(b.opened)return;
  if(u===WEST){
    for(let x=-r+8;x<r-6;x+=12)frame(c,x,-71,9,70,'#31534c',ink,2);
    stripe(c,-r,-58,r*2,16,red,cream,21);
    for(const i of [-1,0,1])litter(c,i*16,-38,i*.42);
  }else if(u===WASH){
    frame(c,-r+3,-76,r*2-6,75,iron);
    grill(c,7-r,-67,r*2-14,57,'#b79654');stripe(c,-r,-42,b.w-11,13,amber,ink,16);
  }else if(u===SKY){
    frame(c,-r+3,-74,r*2-6,72,cloudStone,purple,4);
    for(let i=-1;i<=1;i++) {
      const x=i*23;
      face(c,[[x-10,-39],[x,-69],[x+10,-39],[x,-11]],violet,pink);
    }
    flare(c,0,-43,60,'#fb44ff76');
  }else if(u===FIRE){
    frame(c,-r+3,-83,r*2-6,83,slate);
    for(let i=0;i<5;i++)frame(c,8-r,-77+i*14,r*2-16,14,i===2?acid:fog);
    stripe(c,-r,-17,2*r,13,gold,ink,18);
  }else if(u===BATH){
    frame(c,-r+3,-91,2*r-6,90,'#3b0d2a');
    for(let j=-2;j<=2;j++)box(c,j*9-2,-82,5,71,ruby);
    flare(c,0,-51,54,'#ec163879');
  }else if(u===PRINT){
    frame(c,-r+4,-81,r*2-8,79,ironMint);
    roller(c,-r+7,-71,r*2-14,19);roller(c,-r+7,-40,r*2-14,19);
    stripe(c,-r,-24,2*r,14,red,paper,19);
  }else{
    for(let j=-2;j<=2;j++) {
      const x=j*14;
      frame(c,x-5,-76,10,75,wine);dot(c,x,-76,4,gold);
    }
    for(const y of [-27,-65])frame(c,-r,y,2*r,9,gold);
    face(c,[[-16,-42],[0,-65],[16,-42],[0,-19]],gold,tan);
  }
}
function paint(c,u,b){
  c.lineJoin='round';
  if(b.id==='pass')passage(c,u,b);
  else architecture[u](c,b);
}
const atlas=new WeakMap();
function prop(c,room,b,time=0,{player,reducedMotion}={}){
  const u=room.universe;
  c.save();
  c.translate(b.x,b.y+FOOT+b.h/2);
  if(player&&player.y<b.y&&player.y>b.y-284&&Math.abs(player.x-b.x)<b.w/2+27)c.globalAlpha*=.35;
  if(!b.opened)lens(c,1,-5,b.w*.54,17,'#0e122778');
  let group=atlas.get(c);
  if(!group||group.u!==u){
    group={u,images:new Map()};
    atlas.set(c,group);
  }
  const key=b.opened?'open':b.id,mid=Math.ceil(b.w/2)+79;
  let img=group.images.get(key);
  if(!img&&c.canvas?.ownerDocument) {
    const layer=c.canvas.ownerDocument.createElement('canvas');
    layer.width=2*mid;layer.height=369;
    const brush=layer.getContext('2d');
    if(brush){
      brush.translate(mid,312);paint(brush,u,b);
      img=layer;group.images.set(key,img);
    }
  }
  if(img)c.drawImage(img,-mid,-312);
  else paint(c,u,b);
  const t=reducedMotion?0:time;
  if(u===WASH&&b.id.startsWith('washers')){
    const n=b.id==='washers'?2:3,w=b.w/n,r=w*.495;
    for(let j=0;j<n;j++){
      c.save();c.translate((j+.5)*w-b.w/2,-16-r);c.rotate((j%2?1:-1)*t*2.7);
      box(c,r*.78,-4,r*.10,8,amber);c.restore();
    }
  }else if(u===SKY&&b.id==='temple')flare(c,0,-116,45+17*Math.cos(t*2),'#e97cff75');
  else if(u===FIRE&&b.id==='garage'){
    for(const s of sides)flare(c,s*94,-192,42+18*Math.sin(t*4+s),'#ef273970');
  }else if(u===SHOW&&b.id==='camera'){
    for(const s of sides)flare(c,s*b.w*.275,-82-24*s,34+17*Math.sin(t*2+s),'#ffd8a663');
  }else if(u===BATH&&b.id==='glass'){
    for(let i=-1;i<=1;i++)flare(c,i*44,-172,26+7*Math.cos(t*2+i),'#fe033488');
  }
  c.restore();
}
function air(c,room,layout,time=0,{reducedMotion}={}){
  const t=reducedMotion?0:time,u=room.universe;
  c.save();c.translate(0,FOOT);
  if(u===WEST){
    for(let i=0;i<18;i++){
      const x=(i*383+t*39)%1941,y=536+i*97%277+Math.cos(i+t)*16;
      litter(c,x,y,i+t*.7);
    }
    for(let i=0;i<12;i++){
      const x=(i*311+t*19)%2320-209,y=i*137%1140;
      lens(c,x,y,224,26,'#dcdac910');
    }
  }else if(u===WASH||u===BATH){
    for(let i=0;i<26;i++){
      const x=165+i*215%1600+41*Math.sin(t*.4+i),y=555+i*201%255;
      const f=(t*.15+i*.39)%1;
      lens(c,x,y-f*97,51+f*62,10+f*15,u===WASH?'#f7fed312':'#f3d9ec13');
    }
    if(u===BATH)for(let i=0;i<37;i++){
      const x=i*311%1460+193,y=i*149%380+484;
      box(c,x+8*Math.sin(i+t*2),y,14,2,i%2?'#f748625a':'#77cef38f');
    }
  }else if(u===SKY){
    for(let i=0;i<125;i++){
      const k=i*.51+t*.37,d=i*79%729,x=820+Math.sin(k)*d,y=580+Math.cos(k)*d*.5;
      box(c,x,y,2+i%4,2,i%2?'#e095fcab':'#b1ceff8d');
    }
    for(let i=0;i<8;i++){
      const x=820+Math.sin(i+t*.29)*682,y=300+i*57;
      lens(c,x,y,179,34,'#c9b9f30e');
    }
  }else if(u===FIRE){
    for(let j=0;j<48;j++){
      const x=188+j*231%1437,y=561+j*57%359;
      const d=(j*.61+t*.38)%1;
      dot(c,x,y-37*d,1+3*d,'#aeff683a',1);
    }
  }else if(u===PRINT){
    for(const road of layout.paths.filter(p=>p.id==='paper'||p.id==='dispatch')){
      for(let i=1;i<road.points.length;i++){
        const [x,y]=road.points[i-1],[a,b]=road.points[i],d=Math.hypot(a-x,b-y);
        const f=(i*.39+t*52/d)%1;
        c.save();c.translate(x+(a-x)*f,y+(b-y)*f);c.rotate(Math.atan2(b-y,a-x));
        sheet(c,-18,-13,36,26);c.restore();
      }
    }
  }else{
    for(const s of sides){
      const x=820+s*241;
      const target=820+Math.sin(t*.67+s)*170;
      pathInk(c,[[x,575],[target-71,838],[target+71,838]],'#fff9cd1b');
      lens(c,target,838,71,22,'#fffacc21');
    }
    for(let j=0;j<15;j++){
      const x=314+(j*137)%1090,y=699+j*537%157;
      const d=1+Math.cos(t*2+j*11);
      box(c,x-4*d,y,9*d,2,'#fff4cc91');box(c,x,y-4*d,2,9*d,'#fff4cc91');
    }
  }
  c.restore();
}

export default {
  [WEST]:{plan:westminster,ground,prop,air,
    brief:'Westminster désert. La chaussée du pont se décale au milieu du fleuve. Des feuilles traversent les bandes blanches sous les fenêtres vides du bus. Suivre la rive en zigzag derrière la tour ou ouvrir le portillon du quai sud en reliant les deux balises.',
    sprites:{
      clock:'Tour de Westminster. Étager des lancettes de pierre miel sous un cadran crème cerclé de noir. Flèche de cuivre verdi entre deux pinacles.',
      booth:'Cabine du pont. Coiffe cintrée, bandeau ivoire sans texte, vitres froides en petits carreaux dans un cadre vermillon.',
      bus:'Autobus immobilisé. Carrosserie rouge à impériale, rangées de sièges vides derrière les reflets gris, roues noires et cartouche délavé.',
      arches:'Galerie du fleuve. Étirer les ogives or sur des baies vert sombre sous une corniche de pierre ocre aux joints épais.',
      lamp:'Réverbère du terminus. Lanterne jaune pâle au chapeau vert pointu sur un pied de fonte mince à double renfort.',
      van:'Fourgon du quai. Tôle blanc sale, cabine courte au pare-brise bleu ardoise et phare jaune au ras du capot.',
      porch:'Portique de la rive haute. Tracer des baies en pointe sous des moulures ambrées plus basses que celles du pont.',
      wall:'Clôture de la berge. Étroit rang de barreaux de fonte usés entre deux traverses vert sombre, papier jauni pris dans le fer.',
      kiosk:'Cabine du débouché est. Élargir la façade rouge à croisillons, souligner le haut arrondi par un rectangle de lumière chaude.',
      warning:'Barrage routier. Fixer un ruban oblique rouge et crème en travers de la barrière verte sur le bord du pont.',
      fence:'Rambarde du portillon. Longue grille de métal vert aux montants rapprochés, feuilles de journal coincées à mi-hauteur.',
      pass:'Portillon du quai sud. Barrer les tiges de fonte de chevrons rouges et de feuillets. Ouvert, garder les deux potelets aux feux verts.',
      post:'Lampadaire du quai bas. Isoler la silhouette étroite de la lanterne à facettes sur son mât vert bouteille.',
      taxi:'Taxi abandonné. Caisse noire et haute, pavillon à voyant ambré, vitres bleu fumé, enjoliveurs métalliques et phare pâle.',
      south:'Garde-corps de la sortie sud. Marquer les barreaux sombres par deux lisses vert-de-gris et de petites pages battues par le vent.',
    },
  },
  [WASH]:{plan:laundry,ground,prop,air,
    brief:'Sous la Lavandería Brillante, des chemins en caillebotis se replient autour des machines. Les conduites cuivrées coupent les dalles ternes, les hublots et les aiguilles des cuves dominent la coursive centrale. Au retour, le sas près du four rejoint la galerie des tuyaux.',
    sprites:{
      washers:'Laveuses industrielles. Deux très grands hublots bleutés sur tôle émaillée claire, linge en boule et voyants ambre au-dessus des portes.',
      'washers-b':'Batterie de lavage. Juxtaposer trois tambours compacts sur un socle rayé jaune et noir. Séparer chaque façade par un joint brun.',
      vat:'Grande cuve. Élever un fût d’acier bleui entre deux conduits cuivrés munis de colliers sombres et de cadrans crème.',
      boiler:'Chaudière. Habiller le réservoir court de cuivre roux, détacher les deux manomètres sur les tubes qui rejoignent le socle.',
      furnace:'Four de séchage. Grille sombre compartimentée et lames cuivrées, lumière orange entre les barreaux du foyer bas.',
      pass:'Sas des machines. Dessiner un volet de métal à claire-voie et une bande de sécurité jaune. Ouvert, laisser les jambages aux témoins verts.',
      launder:'Rayonnage de la laverie. Quatre tablettes chargées de casiers crème, ocre, bleu gris et terre cuite dans une armature en acier.',
      hopper:'Réserve du fond. Cuve étroite gris froid entre deux tubes verticaux orange, cadrans à aiguille et base ajourée.',
      linen:'Corbeille à linge. Disposer des rouleaux de linge écru dans une benne côtelée à petites roulettes de caoutchouc.',
      spinner:'Essoreuse. Façade technique à fentes sombres, montants cuivrés et grille basse en acier clair sur une semelle massive.',
      pallet:'Bac de livraison. Empiler du linge roulé dans une caisse à joues grises, garder visible la barre qui retient les plis.',
      vent:'Extraction basse. Étirer les persiennes métalliques le long du sol, séparer les registres par un fin bandeau brun.',
      trolley:'Chariot de blanchisserie. Cinq à huit rouleaux ivoire dépassent du rebord tubulaire sur un bac bleu à roulettes.',
      rack:'Étagère du retour. Ranger les boîtes de couleur par niveau dans un large cadre rectangulaire vert noir aux traverses épaisses.',
      pipe:'Collecteur sud. Fût bleu pâle à rebords elliptiques, coudes en cuivre clair et petits compteurs à aiguilles rouges.',
    },
  },
  [SKY]:{plan:terraces,ground,prop,air,
    brief:'Sur le toit du 55 Central Park West, les degrés violets se resserrent puis s’écartent vers un temple fendu de lumière. Les terrasses obliques passent entre deux alignements de flèches. Deux relais éteignent les trois sceaux du passage oriental.',
    sprites:{
      temple:'Sanctuaire de toit. Arches polygonales emboîtées, éclair rose au centre et quatre aiguilles en retrait sur une volée de marches lilas.',
      fang:'Flèche du couchant. Haute lame de pierre violette taillée en pointe. Incruster un losange cyan prolongé par un rai vertical.',
      tooth:'Dent du levant. Obélisque mauve à facettes bordées de lavande, gemme fuchsia et gradins débordants à la base.',
      ridge:'Crête ouest. Six assises de pierre en retrait entre deux petites pointes serties de rose, tranche supérieure pâle.',
      palace:'Pavillon des hauteurs. Monter quatre registres lumineux dans une façade violette, avec une aiguille de part et d’autre.',
      pool:'Vasque de la faille. Losange de lumière rose sur un socle de pierre en degrés. Accuser le bord avant par un triangle mauve.',
      column:'Sentinelle de pierre. Obélisque élancé taillé dans un bloc violet, losange magenta au tiers supérieur et pied évasé.',
      pass:'Sceau de la corniche. Graver trois fuseaux couleur orchidée sur la dalle. Ouvert, conserver les deux aiguilles et leurs feux verts.',
      east:'Flèche de la corniche. Éclairer la nervure et le cristal en bleu électrique au-dessus de trois assises taillées.',
      sink:'Vasque suspendue. Cristal rose couché sur quatre dalles de plus en plus larges, halo lilas près des arêtes.',
      pipes:'Évents du toit. Trois cylindres massifs en métal lilas à cerclages sombres. Garder les ouvertures elliptiques visibles du dessus.',
      steps:'Degrés du sud-ouest. Superposer six marches violettes aux nez clairs, sertir les deux bornes latérales de cristaux roses.',
      stairs:'Tribune basse. Élargir les gradins vers le sol et découper deux silhouettes aiguës de part et d’autre de la pierre.',
      tip:'Pointe terminale. Étager le socle de l’obélisque sous une fine rainure magenta remontant vers le losange central.',
      loft:'Édicule de la terrasse basse. Quatre bandes horizontales alternent ombre et violet entre des pinacles sombres à cœur rose.',
    },
  },
  [FIRE]:{plan:firehouse,ground,prop,air,
    brief:'La caserne 23 ouvre ses garages de brique sur une cour de manœuvre. Suivre les flèches de peinture jaune entre les bouches qui suintent et le tuyau déroulé. Un détour rejoint les équipements de confinement à l’ouest avant l’ouverture de la grille.',
    sprites:{
      garage:'Façade de la caserne. Deux portes rouges à hublots sous huit fenêtres bleues, cartouche 23 entre deux gyrophares sur brique sombre.',
      stack:'Tour de séchage. Monter une étroite cheminée de brique rouge aux joints clairs, ponctuée de cinq fenêtres éclairées en jaune.',
      'garage-b':'Remise de secours. Une porte à lames rouges à trois carreaux sous un étage en brique, corniche crème et seuil hachuré.',
      coil:'Bobine de la cour. Alternance de tubes vert acide et turquoise traversés par un axe sombre, guides rouges et bandeau de danger.',
      van:'Fourgon d’intervention. Caisse ivoire filée de rouge, baies bleu fumé, appareillage métallique sur le toit et pneus épais.',
      tank:'Réserves du poste ouest. Deux fûts décalés rouge et turquoise à couvercle elliptique, cerclages aux reflets pâles.',
      rooms:'Ancien dortoir. Baies à meneaux sombres alignées sous un couronnement de pierre claire, maçonnerie rouge à joints décalés.',
      net:'Capteur haut. Grille d’acier au-dessus de petites cellules lumineuses vertes, base soulignée de hachures orange.',
      containment:'Unité de confinement. Large boîtier encadré de rouge et parcouru de cinq barres de lumière alternant le vert et le turquoise.',
      stop:'Bidon de la grille. Haut fût rouge étroit sur socle noir, deux colliers d’acier, reflet rose au bord gauche.',
      pass:'Grille de confinement. Cinq panneaux turquoise dont le milieu vire au vert vif. Ouverte, ne laisser que les deux bornes vertes.',
      cables:'Boîtier de distribution. Rangée de tubes vert pomme et peigne de métal argenté sur un châssis bas aux arêtes noires.',
      case:'Coffret de retour. Épaissir les rails rouges autour des traverses lumineuses du coffre. Marquer le seuil de diagonales jaunes.',
      probes:'Banc de sondes. Long module d’acier à peigne étroit, sept fentes lumineuses et plinthe à rayures orange et noires.',
      barrels:'Fûts de la remise. Adosser un petit cylindre turquoise à une réserve rouge plus haute. Placer un manomètre sur l’arceau argenté en surplomb.',
    },
  },
  [BATH]:{plan:baths,ground,prop,air,
    brief:'Aux bains du Red Circle, des passerelles coudées séparent les nappes d’eau bleue sous les reflets des miroirs rouges. Longer les cascades vers la galerie des serviettes ou revenir entre les piliers par le rideau levé après les deux relais.',
    sprites:{
      glass:'Miroirs du salon. Trois hautes arcades rainurées de lumière écarlate et rose sous trois suspensions rouges en forme de goutte.',
      tiles:'Mur d’eau. Trois becs gris sur une mosaïque bleu canard, chutes fines et anneaux cyan à la surface du bassin.',
      pool:'Bain individuel. Une lame d’eau s’échappe du déversoir de métal et rejoint une ellipse de lumière sur le carrelage bleu.',
      pillars:'Colonne du salon. Panneau de verre bleu vertical aux arêtes turquoises, coiffé d’un entablement noir à liseré lumineux.',
      light:'Puits de lumière rouge. Pilier rubis à reflets carmin entre deux rails lumineux, sommet et socle couleur de vin.',
      steam:'Linge de l’étuve. Deux colonnes de serviettes blanches aux plis nettement étagés dans des niches à encadrement foncé.',
      counter:'Comptoir du vestiaire. Paire d’arcades cintrées couleur grenat sur une marche lisse, stries rose vif dans les reflets.',
      portico:'Pilier des miroirs. Élargir le fût de verre bleu strié de cyan, marquer une base sombre sous le profil éclairé.',
      pass:'Rideau du salon. Cinq plis lumineux rubis sur un pan grenat. Relevé, ne garder que les deux montants couleur vin aux feux verts.',
      railing:'Balustrade du bassin. Encastrer des barreaux rouges et noirs entre deux longues traverses de métal aux reflets froids.',
      bath:'Cascade du bassin sud. Trois déversoirs carrés, filets d’eau cyan et ondes superposées sur un mur de faïence bleue.',
      recliner:'Banquette de repos. Coussin crème à gauche sur une longue assise bordeaux, dossier bas ajouré à montants noirs et rouges.',
      arch:'Galerie basse. Trois arcs arrondis côte à côte sur un socle strié de rose. Souligner leurs fûts de traits verticaux rubis.',
      linen:'Réserve du vestiaire. Huit compartiments sombres garnis de linge blanc cassé, coutures visibles le long des serviettes pliées.',
      vessel:'Borne de verre. Colonne turquoise à cœur bleu plus clair, ligne brillante verticale sous une tablette en saillie.',
    },
  },
  [PRINT]:{plan:mint,ground,prop,air,
    brief:'Dans la Fabrique nationale de Madrid, les convoyeurs se croisent en diagonale devant deux presses vertes. Les feuilles éparses dessinent un chemin vers la porte circulaire du coffre. Le raccourci à rouleaux de la coursive est se relève après les deux relais.',
    sprites:{
      press:'Presse principale. Bâti vert céladon à deux montants, rouleaux argentés, témoins orange et paquet de feuilles à motifs géométriques.',
      'press-b':'Presse secondaire. Deux cylindres compriment une planche de rectangles abstraits dans une machine courte à seuil rouge et crème.',
      rollers:'Train de rouleaux. Disposer des tubes aux reflets blancs et bleutés dans une haute cage vert sombre à barreaux latéraux.',
      safe:'Porte du coffre. Cercles d’acier concentriques dans un grand dormant carré, volant à rayons et charnières massives sur le côté.',
      arm:'Bras de la presse. Colonne métallique à bande centrale sombre et traverse de sécurité à rayures rouges sur fond clair.',
      pass:'Volet de transfert. Deux rouleaux d’acier au-dessus de diagonales écarlates. Ouvert, garder les rails vert sombre à témoins verts.',
      column:'Support du convoyeur. Fût industriel vert aux deux arêtes claires, ceinture hachurée rouge et socle épais.',
      dies:'Casier de cylindres. Superposer les rouleaux d’acier à larges bandes brillantes entre les montants d’un bâti vert bas.',
      net:'Grille de la mezzanine. Caisson en métal vert percé de fentes régulières, plaque écarlate sur les barres horizontales.',
      sheets:'Palette du coffre. Empiler du papier vert pâle à motifs de rectangles sous deux sangles brique, plateau brun en bois sombre.',
      cage:'Réserve grillagée. Panneau étroit à claire-voie et solides traverses vertes, plaque de signalisation rouge au centre.',
      bundles:'Ramettes en attente. Liasse épaisse à tranches ivoire, vignettes abstraites vertes et liens corail sur une petite palette.',
      cabinet:'Armoire de contrôle. Porte ajourée à fines lames verticales, trois traverses d’acier vert et étiquette rouge à trait clair.',
      rolls:'Rouleaux de retour. Élargir les cylindres d’acier sur le châssis en métal émaillé et accentuer le reflet sur la partie supérieure.',
    },
  },
  [SHOW]:{plan:palace,ground,prop,air,
    brief:'Dans la cour du palais de la mode à Paris, un podium en T couleur lie-de-vin relie les projecteurs à la colonnade. Les parterres taillés dessinent les diagonales du jardin. Après les deux relais, la grille de service relie la cour au débarcadère ouest.',
    sprites:{
      palace:'Corps de logis. Fronton triangulaire à losange doré sur quatre colonnes ivoire, bannières bordeaux sous un toit mansardé d’ardoise.',
      wing:'Pavillon ouest. Quatre lucarnes à fronton entre deux cheminées, corniche crème et fenêtres élancées au-dessus des arcades.',
      'wing-b':'Pavillon est. Baies mauves à meneaux noirs dans la pierre blonde, lucarnes à pans coupés et reflets bleus sur l’ardoise.',
      gate:'Grille d’honneur. Deux piliers de pierre encadrent des lances de fer noir à pointes dorées reliées par une traverse.',
      garden:'Parterre des invités. Tailler trois masses de buis sur un soubassement de pierre claire, répartir les fleurs roses en hauteur.',
      fountain:'Fontaine du jardin. Faire retomber les filets d’eau autour d’une tige ivoire dans une vasque aux rebords clairs.',
      sill:'Borne de l’allée haute. Colonnette crème rehaussée d’une ligne ocre et couronnée d’un ovale de métal poli.',
      lodge:'Pavillon des jardins. Deux cheminées courtes sur toiture d’ardoise à lucarnes claires, fenêtres hautes aux vitres fumées.',
      column:'Borne de la rive. Fût étroit en pierre de taille à arêtes éclairées, socle carré et fleuron doré ovoïde.',
      pass:'Portillon du débarcadère. Cinq lances bordeaux sous un losange d’or. Ouvert, conserver les deux piliers clairs aux voyants verts.',
      pillar:'Pilier du chemin ouest. Poser un ornement ovale en laiton sur une haute pierre moulurée de couleur crème.',
      shrub:'Massif de buis. Composer une haie au feuillage vert serré, taille régulière et base de calcaire pâle.',
      screen:'Fond de scène. Deux projecteurs à trépied devant un écran de tissu bordeaux, plis clairs verticaux et halos dorés.',
      camera:'Éclairage du défilé. Deux boîtes à lumière de hauteur différente sur trépieds noirs, faisceaux ivoire à bord diffus.',
      roses:'Roseraie de la cour. Ponctuer les buis taillés de petites roses rouges, laisser visible le rebord de pierre blonde.',
    },
  },
};
