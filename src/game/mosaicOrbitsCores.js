import { TAU, cream, gold, ink, rect, line, poly, oval, glow, floor, at, stone, windowPane, door } from './mosaicFacadeBrushes.js';
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';

const mars='Ghosts of Mars', goldShip='H2G2', cellar='Hell House LLC', vault='Interstellar Marines', moon='Iron Sky';
const museum='Jersey Devil', paris='Killing Floor 2', manor='Phantasmagoria', pehua='The Ball', gym='Toxic Avenger';
const slab=(id,...args)=>block(id,'plinth',...args);
const tower=(id,...args)=>block(id,'tower',...args);
const hut=(id,...args)=>block(id,'kiosk',...args);
const gear=(id,...args)=>block(id,'turbine',...args);
const gate=(x,y,w=98)=>block('pass','gate',x,y,w,42);
const race=(world,trail,...indices)=>run(...STREET_ROUTES[world].slice(3),...indices.map(i=>trail[i]));

// A switchback railway reaches the ore yard from below. The eastern lift
// bypasses the long return under the hopper.
function mine() {
  const rim=[[91,573],[91,326],[309,237],[586,237],[750,99],[1073,99],[1219,242],[1552,242],[1740,324]];
  const rails=[[156,823],[1473,823],[1654,779],[1700,685],[1640,582],[1512,548],[398,548],[313,444],[309,237]];
  return {
    landmarks:[
      tower('depot',832,434,264,151),gear('tipper',516,439,191,133),tower('hopper',1201,420,135,150),gate(1036,389,97),
      slab('ore',187,417,123,137),gear('brace',220,99,149,94),slab('stones',600,94,136,92),gear('motor',898,267,116,79),
      slab('slag',1361,99,154,102),hut('bunker',1519,424,191,151), gear('pump',231,662,136,102),
      slab('crate',356,921,162,94),gear('tank',675,920,130,134),slab('load',1194,935,193,113),slab('teeth',1672,914,85,84)
    ],
    sites:[site('A',586,237,'Lèvre du canyon','Canyon rim'),site('B',1700,685,'Aiguille du fret','Freight switch')],
    flow:race(mars,rim,1,3,4,6,7),
    paths:[
      path('rail',93,...rails),path('rim',69,...rim),
      path('lift',74,[1073,99],[1036,232],[1036,548]),path('tower',54,[750,99],[668,283],[668,548]),
      path('pylon',58,[1219,242],[1366,311],[1366,548]),path('chute',56,[1740,324],[1740,685],[1700,685]),
      path('crew',67,[91,573],[91,822],[156,823],[156,1040],[1740,1040],[1740,685]),
      path('traverse',61,[91,573],[398,548],[612,686],[1457,686],[1512,548]),
      path('freight',74,[398,548],[398,823],[513,899],[513,1040]),
      path('walk',57,[612,686],[820,760],[1024,686],[1372,823],[1372,1040]),
      path('skip',75,[841,548],[820,760],[820,1040])
    ]
  };
}

function bridge() {
  const leap=[[100,278],[283,124],[516,124],[674,262],[863,100],[1124,241],[1318,96],[1565,249],[1740,245]];
  return {
    landmarks:[
      gear('odds',855,432,237,151),tower('portal',463,430,197,158),gear('chart',1157,423,197,159),gate(656,400,86),
      slab('dial',180,442,134,94),slab('puck',338,247,105,66),gear('radio',715,97,96,82),
      slab('sun',1065,89,116,79),gear('antenna',1649,109,119,98),hut('lift',1485,418,174,158),
      gear('engine',1641,461,92,115),slab('dish',231,643,102,79),gear('cup',381,925,126,97),
      slab('bar',649,918,148,114),gear('comet',1150,932,128,112),slab('pod',1466,945,137,102)
    ],
    sites:[site('A',863,100,'Croisée stellaire','Stellar crossing'),site('B',1289,731,'Courbe des astéroïdes','Asteroid bend')],
    flow:race(goldShip,leap,1,3,4,5,7),
    paths:[
      path('leap',74,...leap),path('spin',84,[100,278],[315,346],[315,566],[552,685],[737,530],[920,530],[1100,687],[1337,544],[1342,285],[1565,249]),
      path('ion',72,[674,262],[656,400],[656,598]),path('warp',57,[1124,241],[1016,334],[1016,605]),
      path('loop',94,[315,566],[142,566],[96,666],[228,787],[456,825],[820,760],[1176,823],[1447,801],[1702,663],[1740,245]),
      path('near',63,[552,685],[820,760],[1100,687],[1289,731],[1447,801]),
      path('far',58,[1337,544],[1528,579],[1702,663],[1740,838],[1740,1040],[115,1040],[115,789],[228,787]),
      path('flare',57,[552,685],[509,859],[509,1040]),path('wake',65,[1100,687],[1308,858],[1308,1040]),
      path('arc',61,[737,530],[820,631],[920,530]),path('tea',61,[820,631],[820,1040])
    ]
  };
}

// The two wings meet on both sides of the stairwell. Follow the projected
// line of the stairs to the service passage behind the rear wall.
function basement() {
  const halls=[[215,541],[215,230],[483,230],[483,124],[798,124],[798,237],[1173,237],[1173,116],[1590,116],[1590,270],[1740,270]];
  return {
    landmarks:[
      tower('steps',836,434,254,157),slab('plan',410,431,198,154),slab('exit',1168,437,137,131),gate(1024,415,86),
      hut('closet',128,423,101,135),gear('boiler',253,100,161,103),slab('trunk',674,227,96,79),
      slab('seat',1037,99,118,92),slab('chair',1423,224,99,87),tower('vent',1482,422,146,153),
      gear('reel',1633,684,122,148),slab('boxes',232,640,168,112),gear('pump',430,919,141,93),
      hut('chest',1119,920,158,111),slab('fuse',1446,919,116,109)
    ],
    sites:[site('A',483,230,'Porte de service','Service door'),site('B',1326,819,'Issue du sous-sol','Cellar exit')],
    flow:race(cellar,halls,2,4,5,7,9),
    paths:[
      path('rear',63,...halls),path('landing',94,[215,541],[1326,541],[1740,541],[1740,270]),
      path('left',74,[575,303],[575,695],[575,1040]),path('service',60,[483,230],[483,303],[575,303],[798,303],[798,237]),
      path('right',78,[1024,237],[1024,696],[1326,696],[1326,1040]),
      path('dark',67,[1326,696],[1326,311],[1590,311],[1590,270]),
      path('stair',81,[836,541],[836,760],[575,760]),path('dead',67,[836,760],[889,760],[889,696],[1024,696]),
      path('projection',64,[215,541],[98,541],[98,819],[1740,819],[1740,541]),
      path('linen',58,[385,541],[385,819],[274,819],[274,1040],[1740,1040],[1740,819]),
      path('lower',61,[575,695],[741,695],[741,1040])
    ]
  };
}

function exercise() {
  const zig=[[93,235],[351,235],[459,109],[732,109],[839,249],[1028,249],[1140,99],[1427,99],[1545,231],[1740,231]];
  return {
    landmarks:[
      tower('range',858,423,235,154),slab('armour',520,427,174,151),gear('scan',1162,434,162,142),gate(1034,402,76),
      slab('wall',223,429,157,146),gear('cam',218,94,128,98),slab('crates',589,228,104,75),
      slab('reserve',934,93,142,87),slab('panel',1320,246,136,82), gear('gun',1507,432,166,153),
      slab('blocks',1637,655,129,131),gear('vent',237,649,153,132),slab('fins',356,937,169,114),
      gear('cells',676,925,129,125),gear('lift',1164,924,199,118),slab('wall2',1462,930,142,109)
    ],
    sites:[site('A',459,109,'Contrôle de tir','Range control'),site('B',1515,702,'Fin du parcours','Course end')],
    flow:race(vault,zig,1,3,4,6,8),
    paths:[
      path('north',91,...zig),path('gallery',82,[93,235],[93,555],[713,555],[713,730],[901,730],[901,534],[1397,534],[1397,688],[1515,702]),
      path('rails',83,[345,235],[345,820],[516,820],[516,1040]),
      path('moving',72,[732,109],[677,192],[677,555]),
      path('cut',65,[1028,249],[1034,402],[1034,534]),
      path('east',64,[1545,231],[1366,327],[1366,534]),
      path('corridor',60,[93,555],[93,820],[1739,820],[1740,231]),
      path('track',59,[93,820],[93,1040],[1739,1040],[1739,820]),
      path('wings',59,[345,650],[641,650],[641,730],[713,730]),
      path('crouch',72,[901,654],[1227,654],[1227,820],[1335,820],[1335,1040]),
      path('pin',56,[820,730],[820,1040]),path('service',55,[1397,534],[1740,534])
    ]
  };
}

// The moon hangar hugs the rail with long bowed access decks on both sides.
function lunar() {
  const crest=[[93,382],[242,257],[481,186],[709,138],[924,120],[1147,146],[1388,197],[1586,272],[1740,371]];
  return {
    landmarks:[
      gear('sled',862,427,274,152),tower('dome',497,428,205,157),gear('dish',1191,439,133,132),gate(1052,386,89),
      slab('fuel',208,440,121,135),slab('rock',239,92,162,91),slab('shuttle',598,263,98,57),
      slab('sliver',1225,262,115,74),gear('beacon',1660,145,118,131), tower('shack',1501,424,173,149),
      slab('crate',1618,678,119,124),gear('battery',209,644,154,112),
      slab('ore',385,923,123,99),gear('vent',678,936,125,94),slab('tools',1139,925,154,94),gear('coil',1414,911,119,132)
    ],
    sites:[site('A',242,257,'Quai des batteries','Battery dock'),site('B',1586,272,'Piste du radar','Radar apron')],
    flow:race(moon,crest,1,2,4,6,7),
    paths:[
      path('rim',69,...crest),path('rail',103,[862,539],[862,1040]),
      path('arc',77,[93,382],[93,557],[348,557],[542,609],[710,721],[862,909],[1052,709],[1225,602],[1425,550],[1740,550],[1740,371]),
      path('port',62,[242,257],[329,372],[348,557],[348,720],[506,799],[861,845]),
      path('starboard',64,[1586,272],[1352,339],[1352,557],[1431,693],[1243,793],[861,845]),
      path('charge',59,[709,138],[668,349],[668,696]),
      path('feed',56,[1147,146],[1052,277],[1052,709]),
      path('dock',73,[348,557],[862,539],[1425,550]),
      path('bridge',58,[542,609],[862,669],[1225,602]),
      path('belt',69,[93,557],[93,1040],[1740,1040],[1740,550]),
      path('lab',56,[93,803],[506,799],[536,1040]),path('bay',60,[1243,793],[1294,1040]),
      path('crate',58,[1243,793],[1740,831])
    ]
  };
}

function nocturne() {
  const cases=[[95,215],[300,215],[434,107],[771,107],[921,241],[1070,107],[1375,107],[1538,236],[1740,236]];
  return {
    landmarks:[
      tower('skeleton',812,431,247,143),tower('moth',479,435,170,152),hut('lamp',1157,430,190,154),gate(630,401,74),
      tower('canvas',200,430,129,149),slab('gourd',300,94,105,87),slab('books',593,252,117,76),
      slab('coin',915,100,95,83),slab('quartz',1242,211,154,77), tower('arch',1508,423,162,165),
      slab('urn',1622,677,125,133),slab('pumpkin',204,657,143,136),
      slab('mask',414,917,171,105),slab('rope',653,917,128,112),
      slab('plume',1164,924,130,114),hut('ticket',1451,923,146,101)
    ],
    sites:[site('A',300,215,'Rampe des portraits','Portrait ramp'),site('B',1538,236,'Cabinet des curiosités','Curiosity room')],
    flow:race(museum,cases,1,3,4,5,7),
    paths:[
      path('cases',65,...cases),path('gallery',92,[95,215],[331,322],[331,534],[1328,534],[1328,306],[1538,236]),
      path('arch',67,[95,215],[95,558],[331,534],[461,681],[692,775],[953,775],[1194,680],[1328,534],[1740,564],[1740,236]),
      path('turn',77,[771,107],[708,286],[630,357],[630,534]),path('light',64,[921,241],[1003,324],[1003,534]),
      path('plinth',70,[461,681],[1194,680]),path('middle',74,[812,534],[812,775],[837,1040]),
      path('rope',62,[95,558],[95,1009],[314,1040],[1650,1040],[1740,990],[1740,564]),
      path('stairs',66,[95,803],[401,803],[461,681],[618,534]),
      path('foyer',59,[1003,534],[1194,680],[1314,811],[1740,811]),
      path('shop',60,[1314,811],[1314,1040]),path('shelf',57,[692,775],[531,843],[531,1040])
    ]
  };
}

function boulevard() {
  const embers=[[88,227],[385,227],[545,99],[813,211],[965,211],[1231,93],[1446,238],[1740,238]];
  return {
    landmarks:[
      tower('arcade',851,434,268,138),hut('cafe',522,431,183,141),slab('bus',1187,435,149,139),gate(667,419,78),
      slab('lamp',189,431,135,158),slab('debris',208,92,122,94),gear('barrel',764,87,105,78),
      slab('sign',1134,254,123,97),slab('chute',1635,111,113,99),tower('house',1515,428,177,150),
      gear('hydrant',1624,684,114,121),slab('pile',207,652,167,119),slab('stop',377,918,154,102),
      gear('car',673,918,151,117),slab('cone',1132,924,125,122),slab('brick',1426,919,162,125)
    ],
    sites:[site('A',545,99,'Haut du passage','Upper arcade'),site('B',1635,539,'Rue de secours','Rescue lane')],
    flow:race(paris,embers,1,2,4,5,6),
    paths:[
      path('ashes',75,...embers),path('quay',64,[88,227],[88,539],[1635,539],[1740,539],[1740,238]),
      path('walk',70,[88,805],[564,805],[783,782],[1079,782],[1253,813],[1740,813]),
      path('roof',78,[545,99],[667,234],[667,539],[783,782],[918,884],[918,1040]),
      path('bridge',72,[965,211],[1054,332],[1054,539],[888,672],[783,782]),
      path('avenue',88,[88,539],[88,1040],[1740,1040],[1740,539]),
      path('terrace',61,[385,227],[349,539],[493,679],[564,805],[505,1040]),
      path('yard',57,[1446,238],[1354,379],[1354,670],[1253,813],[1284,1040]),
      path('wreck',53,[349,539],[554,622],[888,672],[1354,670],[1507,799]),
      path('curb',51,[1079,782],[1354,670],[1635,539])
    ]
  };
}

function search() {
  const mirrors=[[107,290],[304,290],[304,116],[619,116],[619,239],[1127,239],[1127,115],[1420,115],[1420,265],[1740,265]];
  return {
    landmarks:[
      tower('mantel',799,429,243,151),hut('mirror',490,433,158,138),tower('shelves',1151,431,217,150),gate(983,411,76),
      hut('chair',182,429,156,132),slab('urn',160,126,126,109),slab('book',464,212,98,68),
      slab('lamp',858,98,101,92),slab('vase',1273,227,110,92), hut('chapel',1498,423,178,150),
      gear('clock',1612,665,117,155),slab('bed',247,642,177,126),slab('papers',364,929,148,106),
      slab('seat',673,918,147,118),slab('plan',1162,932,129,117),slab('candles',1458,933,147,97)
    ],
    sites:[site('A',619,239,'Alcôve voilée','Shrouded alcove'),site('B',1348,687,'Accès à la chapelle','Chapel entry')],
    flow:race(manor,mirrors,1,3,4,6,8),
    paths:[
      path('veil',63,...mirrors),path('corridor',93,[304,290],[356,290],[356,547],[1348,547],[1348,304],[1420,304],[1420,265]),
      path('gallery',75,[356,547],[356,785],[1348,785],[1348,547]),
      path('arm',77,[619,239],[619,688],[1348,688]),
      path('secret',59,[983,239],[983,547],[904,688],[972,785]),
      path('landing',66,[619,688],[501,785],[501,1040]),
      path('study',63,[107,290],[79,290],[79,547],[356,547]),
      path('rear',68,[1348,547],[1740,547],[1740,265]),
      path('garden',58,[79,547],[79,1040],[1740,1040],[1740,547]),
      path('annex',56,[79,785],[356,785],[455,688],[619,688]),
      path('window',57,[1348,785],[1740,785]),path('plan',66,[1348,785],[1300,877],[1300,1040]),
      path('hall',63,[816,547],[816,1040])
    ]
  };
}

// A broad stone ramp ends in three circular sockets. Side galleries connect
// each switchback so visitors can return without retracing the entire descent.
function descent() {
  const ridge=[[100,337],[252,183],[494,134],[760,255],[924,116],[1115,246],[1354,126],[1595,189],[1740,351]];
  return {
    landmarks:[
      gear('sphere',844,435,232,144),tower('glyph',495,422,175,154),tower('head',1178,434,161,148),gate(652,392,89),
      slab('crystal',179,418,123,132),slab('lintel',563,265,87,72),slab('jade',735,91,92,85),
      slab('idol',1099,100,98,94),gear('gear',1487,439,155,146),slab('bones',1611,681,136,135),
      slab('coals',193,675,115,94),slab('stones',377,913,141,108),slab('brick',673,917,120,110),
      slab('socket',1189,920,157,122),slab('stalag',1469,925,127,99)
    ],
    sites:[site('A',494,134,'Crête des signes','Glyph ridge'),site('B',1595,189,'Galerie des volants','Wheel gallery')],
    flow:race(pehua,ridge,1,3,4,5,7),
    paths:[
      path('ridge',69,...ridge),path('ramp',107,[844,548],[959,623],[762,748],[938,828],[826,945],[826,1040]),
      path('west',61,[100,337],[100,844],[307,763],[375,553],[530,678],[762,748]),
      path('east',65,[1740,351],[1740,839],[1524,788],[1380,538],[1225,684],[938,828]),
      path('crypt',73,[252,183],[337,322],[375,553],[844,548],[1380,538],[1365,305],[1595,189]),
      path('deep',64,[760,255],[652,339],[652,554],[530,678],[530,1040]),
      path('switch',63,[1115,246],[1022,369],[1022,541],[1225,684],[1350,835],[1350,1040]),
      path('crack',55,[375,553],[100,591]),path('vein',59,[1380,538],[1740,602]),
      path('loop',68,[100,844],[100,1040],[1740,1040],[1740,839]),
      path('sump',51,[307,763],[530,828],[938,828],[1350,835],[1524,788]),
      path('brake',54,[530,678],[959,623],[1225,684])
    ]
  };
}

function industry() {
  const canal=[[88,225],[266,225],[424,102],[705,102],[705,226],[973,226],[1152,116],[1419,116],[1572,238],[1740,238]];
  return {
    landmarks:[
      hut('club',828,423,272,151),gear('waste',493,414,163,161),tower('plant',1165,425,188,153),gate(1018,410,80),
      slab('lock',194,432,164,119),gear('wheel',220,95,120,91),slab('crate',554,212,136,68),
      slab('hose',913,90,135,75),slab('spill',1314,241,147,90),hut('truck',1496,424,199,147),
      gear('pipes',1628,678,106,131),slab('drums',237,643,143,117),slab('bench',378,921,151,104),
      slab('weights',671,922,132,109),slab('locker',1145,923,156,120),gear('valve',1460,930,122,108)
    ],
    sites:[site('A',424,102,'Amont du canal','Upper canal'),site('B',1375,662,'Barrière de livraison','Delivery barrier')],
    flow:race(gym,canal,1,3,5,6,8),
    paths:[
      path('lock',74,...canal),path('deck',71,[88,225],[88,551],[1375,551],[1375,323],[1572,238]),
      path('flood',64,[266,225],[346,320],[346,735],[514,805],[514,1040]),
      path('court',86,[705,226],[633,331],[633,669],[1022,669],[1022,807],[1375,807],[1375,551]),
      path('sluice',77,[973,226],[1018,326],[1018,551],[1022,669]),
      path('drain',55,[88,551],[88,796],[346,796],[346,735],[633,669]),
      path('east',61,[1375,551],[1740,551],[1740,238]),
      path('gym',83,[828,551],[828,1040]),path('lockers',56,[514,805],[1022,807]),
      path('ford',57,[1375,662],[1501,808],[1740,808]),
      path('goods',64,[88,796],[88,1040],[1740,1040],[1740,551]),
      path('slip',61,[1375,807],[1280,899],[1280,1040])
    ]
  };
}

const sides=[-1,1];
const white='#fff9df', cyan='#5df8eb', rose='#e23a63', brass='#d58d46', acid='#bbff44', scarlet='#ce3941';
const violet='#7f6de2',azure='#327bb2',amethyst='#aa85ff', wine='#713646', coal='#313347';
// Ground, field, deep edge, path, curb, highlight.
const palettes={
  [mars]:['#732c2b','#bb4830','#441e27','#a55439','#f1894b','#ffcf69'],
  [goldShip]:['#151834','#242960','#514672','#7795ac','#e9fff0','#ffdb71'],
  [cellar]:['#2d242e','#46323d','#180e18','#64333f','#946042','#efa85d'],
  [vault]:['#0b1720','#1e3844','#081119','#364757','#7097a9','#ff9d30'],
  [moon]:['#333142','#545567','#20202a','#626576','#b5bbce','#9ffaff'],
  [museum]:['#18162f','#2a2356','#18142e','#514182','#a491ec','#ffca68'],
  [paris]:['#362435','#56505e','#262434','#645359','#bb9480','#ff9965'],
  [manor]:['#3c2531','#734133','#2b1d2b','#7e2a41','#c0884b','#ffdc90'],
  [pehua]:['#123c37','#21605a','#2e2227','#956039','#cf9153','#69efaf'],
  [gym]:['#263b4e','#516383','#20203b','#646988','#34364f','#ffff69']
};
function striped(c,p,w,col,light) {
  line(c,p,ink,w+6);
  line(c,p,col,w);
  if(light)line(c,p,light,w*.19);
}
function flare(c,x,y,r,tint=white) {
  poly(c,[[x,y-r],[x+2,y-2],[x+r,y],[x+2,y+2],[x,y+r],[x-2,y+2],[x-r,y],[x-2,y-2]],tint,null);
}
function jewel(c,x,y,r,col,high=white) {
  oval(c,x,y,r,r,col,ink,3);
  oval(c,x+2,y+2,r*.75,r*.74,'#38144330');
  oval(c,x-2,y-r*.35,r*.61,r*.4,'#fffae948');
  oval(c,x-r*.31,y-r*.41,r*.23,r*.23,high);
}
function lozenge(c,x,y,w,h,tint,edge=ink,weight=3) {
  poly(c,[[x,y-h],[x+w,y],[x,y+h],[x-w,y]],tint,edge,weight);
}
function cog(c,x,y,r,col,inside) {
  at(c,x,y,()=>{
    const teeth=[];
    for(let i=0;i<48;i++){
      const angle=i*TAU/48, radius=i%4<2?50:41;
      teeth.push([Math.cos(angle)*radius,Math.sin(angle)*radius]);
    }
    poly(c,teeth,col,ink,3.8);
    oval(c,0,0,33,33,col,cream,2);
    oval(c,0,0,27,27,inside,ink,4);
    for(let j=0;j<6;j++)at(c,0,0,()=>{
      c.rotate(j*TAU/6);floor(c,-24,-4,18,8,col);
    });
    jewel(c,0,0,11,brass);
  },r/50);
}
function pane(c,x,y,w,h,body,highlight=cream) {
  floor(c,x,y,w,h,body);
  rect(c,x+1,y+1,w-2,3,highlight);
  rect(c,x+1,y+5,3,h-6,'#fffed764');
  rect(c,x+w-5,y+5,4,h-6,'#4325378c');
  rect(c,x+2,y+h-5,w-4,4,'#4325374f');
}
function pipe(c,x,y,w,h,base,light) {
  pane(c,x,y,w,h,base,light);
  rect(c,x+w*.24,y+4,w*.17,h-5,light);
  for(const s of [y+8,y+h-17])pane(c,x-4,s,w+8,9,base,light);
}
function barrel(c,x,y,r,h,base,light) {
  at(c,x,y,()=>{
    oval(c,0,0,r,r*.29,base,ink,3);
    pipe(c,-r,-h,2*r,h,base,light);
    oval(c,0,-h,r,r*.32,light,ink,4);
    oval(c,0,-h,r*.73,r*.2,base,ink,1.8);
    oval(c,0,-h+2,r*.46,r*.13,'#24223caa');
  });
}
function planks(c,x,y,w,h,col,highlight) {
  floor(c,x,y,w,h,col);
  for(let i=0;i<6;i++) {
    rect(c,x+1,y+i*h/6,w-2,3,highlight);
    rect(c,x+1,y+(i+1)*h/6-2,w-2,2,'#432942');
  }
  for(const d of [x+3,x+w-11])pane(c,d,y,8,h,col,highlight);
}
function box(c,x,y,base,light) {
  at(c,x,y,()=>{
    planks(c,-33,-65,66,65,base,light);
    striped(c,[[-21,-57],[21,-8]],6,light,base);
    striped(c,[[21,-57],[-21,-8]],6,light,base);
  });
}
function gem(c,x,y,w,h,col) {
  at(c,x,y,()=>{
    lozenge(c,0,0,w,h,col,ink,3.8);
    poly(c,[[0,-h],[0,0],[-w,0]],white+'b0',null);
    poly(c,[[w,0],[0,0],[0,h]],'#21193e78',null);
    line(c,[[0,-h+3],[0,h-4]],'#fff9cd70',2);
    line(c,[[-w,0],[w,0]],'#fcffec91',2);
    flare(c,-w*.22,-h*.46,9);
  });
}
function crag(c,x,y,r,dark,face,light) {
  at(c,x,y,()=>{
    poly(c,[[-48,0],[-46,-28],[-22,-62],[12,-70],[43,-43],[49,-14],[40,0]],face,ink,4);
    poly(c,[[-43,-29],[-21,-60],[11,-68],[36,-46],[6,-35]],light,null);
    poly(c,[[10,-33],[40,-42],[46,-14],[38,-1],[1,-1]],dark,null);
    line(c,[[-20,-29],[-10,-21],[-16,-12]],dark,3);
  },r/50);
}
function wheel(c,x,y,r) {
  for(const [f,col] of [[1,ink],[.84,'#545268'],[.7,ink],[.53,'#959e9b'],[.38,'#414857'],[.2,gold]])oval(c,x,y,r*f,r*f,col);
  for(let i=0;i<12;i++)at(c,x,y,()=>{
    c.rotate(i*TAU/12);
    rect(c,-2,1-r,5,r*.22,'#686771');
  });
}
const copper='#ac5531',peach='#ffc77a',teal='#1e9894',mint='#84f1cd',slate='#3c485c',steel='#8facca';
function panelBolt(c,x,y,r) {
  oval(c,x,y,r,r,steel,ink,2);
  line(c,[[x-r*.55,y+r*.55],[x+r*.55,y-r*.55]],ink,2);
}


function rings(c,x,y,count,r,shade) {
  for(let i=1;i<=count;i++)oval(c,x,y,i*r,i*r,null,shade,2);
  for(let i=0;i<16;i++)at(c,x,y,()=>{c.rotate(i*TAU/16);rect(c,-2,1-r*count,4,8,shade);});
}
function tile(c,x,y,w,h,body,shadow,spark) {
  rect(c,x,y,w-2,h-2,body);rect(c,x+2,y+2,w-5,2,spark);
  rect(c,x+2,y+h-5,w-6,3,shadow);rect(c,x+w-5,y+5,3,h-10,shadow);
}
function pit(c,x,y,r,tint,shade) {
  oval(c,x,y+3,r,r*.49,shade);
  oval(c,x,y,r,r*.47,tint);
  oval(c,x,y-3,r*.79,r*.36,shade);
}
function hazard(c,x,y,width,h) {
  rect(c,x,y,width,h,ink);
  for(let d=x;d<x+width-h;d+=2*h) {
    poly(c,[[d,y+h],[d+h*.86,y],[d+h*1.86,y],[d+h,y+h]],'#ffba3d',null);
  }
}
function burn(c,x,y,r) {
  at(c,x,y,()=>{
    glow(c,0,-34,61,'#ff6303b8');
    for(const j of [-1,1,0]){
      const x=j*22,h=j===0?94:j===1?73:51;
      poly(c,[[x-7,-3],[x-19,-26],[x-7,-57],[x-4,-35],[x+10,-h],[x+18,-32],[x+12,-5]],'#ee461d','#b83a28',2);
      poly(c,[[x-4,-4],[x-10,-24],[x+5,-h*.7],[x+8,-21],[x+5,-5]],'#ffc636',null);
    }
    poly(c,[[-21,-4],[-14,-28],[-5,-15],[8,-43],[18,-4]],cream,null);
  },r/50);
}
function field(c,world) {
  const [base,face]=palettes[world];
  rect(c,0,-FOOT,1880,1128,base);
  if(world===mars){
    for(let i=0;i<106;i++){
      const x=i*419%1883,y=i*173%1099,r=61+(i*i%134);
      oval(c,x-4,y+11,r,r*.53,'#441d295c');
      oval(c,x,y,r,r*.52,i%3?face:'#a84031','#db5d32',5);
      oval(c,x-8,y-10,r*.84,r*.37,'#ee6d3735');
    }
    const fault=[[-80,766],[334,655],[588,720],[889,648],[1059,669],[1308,635],[1532,662],[1820,617],[1930,657]];
    for(const [w,tint] of [[147,'#f28a49'],[138,'#c24c2d'],[116,'#8e3024'],[94,'#672123'],[58,'#371427']])line(c,fault,tint,w);
    for(let i=0;i<580;i++){
      const x=i*317%1829,y=(i*449+i*i)%1103;
      pit(c,x,y,3+i%11,'#eb7445','#62212077');
    }
  }else if(world===goldShip){
    for(let i=0;i<34;i++)glow(c,i*153%1789,i*169%1099,270,i%3?'#3b53988e':'#93397971');
    for(let i=0;i<710;i++){
      const x=(397*i+i*i)%1847,y=i*257%1103;
      if(i%11===1)flare(c,x,y,4+i%6,cream);
      else rect(c,x,y,i%3+1,i%3+1,white);
    }
    for(const [x,y,r] of [[198,317,93],[961,105,95],[837,638,119],[1495,679,90],[233,903,90],[1347,958,139]]){
      for(const size of [1,1.42,1.8])oval(c,x,y,r*size,r*.55*size,null,'#7fdbde66',2);
      oval(c,x,y,r*.52,r*.52,face,'#82e5ed77',3);
      oval(c,x-6,y-9,r*.43,r*.41,'#6977ca60');
      oval(c,x,y+5,r*.86,r*.18,null,'#ebc781bb',5);
    }
  }else if(world===cellar){
    for(let i=0;i<23;i++)for(let j=-1;j<25;j++){
      tile(c,84*i,j*49,84,49,(j+i)%7===0?'#52333d':face,'#1c102260','#a863542e');
    }
    for(let i=0;i<90;i++){
      const x=73+i*409%1699,y=i*113%1094;
      for(let j=0;j<6;j++)oval(c,x+Math.sin(j)*31,y+j*6,7+(i+j)%34,6+(i+j*2)%12,'#100d192d');
      if(i%3===0)line(c,[[x,y],[x+8,y+13],[x-27,y+37],[x,y+75]],'#150b1d85',3);
    }
    for(const x of [214,580,1056,1490]) {
      line(c,[[x,0],[x,320],[x-130,320],[x-130,820],[x,820],[x,1100]],'#1b111e',25);
      for(const d of sides)striped(c,[[x+d*8,0],[x+d*8,320],[x+d*8-130,320],[x+d*8-130,820],[x+d*8,820],[x+d*8,1100]],7,'#785344','#b7795155');
    }
  }else if(world===vault){
    for(let x=0;x<1860;x+=130)for(let y=-25;y<1090;y+=76){
      tile(c,x,y,128,74,face,'#09111d99','#55697577');
      for(const d of [7,114])rect(c,x+d,y+5,3,4,ink);
      for(let i=0;i<7;i++)rect(c,x+8+i*12,y+53,7,12,'#0c1821');
      rect(c,x+5,y+12,61,3,'#628b951e');
    }
    for(const x of [225,488,795,1160,1510])for(const d of [x-42,x+42]){
      floor(c,d,0,9,1100,'#556474');
      rect(c,d+2,0,3,1100,'#1a2836');
    }
    for(let i=0;i<300;i++)oval(c,41+i*227%1823,i*181%1102,3+i%8,1+i%4,null,'#98cdd75a',1.2);
  }else if(world===moon){
    for(let i=0;i<178;i++) {
      const x=i*137%1857,y=(i*i+357*i)%1130;
      oval(c,x,y,159,68,i%3?'#56576a6b':'#9898aa32');
      pit(c,x+35,y-13,5+i%46,'#9b95b6','#39394e');
      pit(c,x-56,y+8,4+i%17,'#737490',base);
    }
    for(const [x,y] of [[501,565],[1207,565],[860,430]]) {
      for(const r of [132,163,219,264])oval(c,x,y,r,r*.73,null,'#b3bed538',3);
    }
  }else if(world===museum){
    for(let i=0;i<26;i++)for(let j=-1;j<16;j++){
      const x=i*76,y=j*79;
      tile(c,x,y,75,78,(i+j)%2?face:'#3a3473','#160b3a5a','#8675c130');
      lozenge(c,x,y,11,11,'#5854a3',ink,2);
    }
    for(const [x,y] of [[245,255],[816,651],[1211,867],[1519,337]]) {
      rings(c,x,y,4,43,'#e1cc8b6b');
      for(let j=0;j<12;j++)at(c,x,y,()=>{c.rotate(j*TAU/12);lozenge(c,0,-91,14,81,'#e3bf662a','#e8bf7b45');});
    }
  }else if(world===paris){
    for(let y=-32;y<1120;y+=22)for(let x=y%44-42;x<1870;x+=50) {
      tile(c,x,y,49,21,(x+y)%3?face:'#484353','#34243a92','#b7a59641');
    }
    for(let i=0;i<62;i++){
      const x=22+i*359%1789,y=i*893%1035;
      for(let j=0;j<9;j++){
        const d=Math.sin(j*23)*41,z=(i+j)*15%69;
        poly(c,[[x+d-13,y+z],[x+d-5,y+z-12],[x+d+6,y+z-5],[x+d+9,y+z]],j%3?'#8f6252':'#54444e',ink,2);
      }
      glow(c,x,y+32,77,'#ff631c50');
    }
  }else if(world===manor){
    for(let j=-2;j<47;j++)for(let i=-1;i<15;i++){
      const x=i*143+j*29%144,y=j*25;
      tile(c,x,y,142,24,(i-j)%3?face:'#673635','#351a2085','#cf895243');
      for(let k=0;k<4;k++)rect(c,x+12+27*k,y+4+(k*k%5)*3,21,2,'#caa55b1f');
    }
    for(const x of [364,821,1348])for(const y of [517,883]){
      rings(c,x,y,4,38,'#ffcc6a45');
      for(let i=0;i<8;i++)at(c,x,y,()=>{
        c.rotate(i*TAU/8);
        oval(c,0,-92,22,55,'#8f5a3281','#edbc7440',3);
        lozenge(c,0,-96,16,44,'#4e231d');
      });
    }
  }else if(world===pehua){
    for(let i=0;i<186;i++){
      const x=i*407%1851,y=i*231%1133;
      oval(c,x,y,104,75,'#041d2961');
      oval(c,x-12,y-19,85,54,i%3?'#164745':face,'#367364',4);
      line(c,[[x-64,y-65],[x-34,y-75],[x+2,y-64]],'#d2cf7d2f',5);
    }
    const river=[[-70,173],[436,376],[232,485],[763,612],[1171,533],[1698,667],[1910,840]];
    for(const [w,col] of [[106,'#151826'],[91,'#b5b667'],[82,'#32daaf'],[66,'#0a9c8e'],[40,'#147675']])line(c,river,col,w);
    for(let i=0;i<70;i++){
      const x=i*493%1881,y=i*389%1111;
      lozenge(c,x,y,8,16,'#00dcac6f');
      flare(c,x-3,y-6,5,white);
    }
  }else{
    for(let j=-1;j<13;j++)for(let i=0;i<17;i++){
      const x=i*112,y=j*100;
      tile(c,x,y,111,99,(j+i)%2?face:'#455978','#26324e','#92acca5c');
      if((j+i)%3===1)for(let d=0;d<6;d++)rect(c,x+10,y+13+d*11,85,7,'#34425a');
    }
    const channel=[[908,-60],[908,201],[568,455],[568,622],[1062,908],[1062,1127]];
    for(const [w,col] of [[206,'#152031'],[196,'#c9b454'],[176,'#30354b'],[160,'#498632'],[143,'#95d529'],[132,'#68bd21']])line(c,channel,col,w);
    for(let i=0;i<125;i++){
      const y=i*31%1096,x=y<201?908:y<455?908-340*(y-201)/254:y<622?568:y<908?568+494*(y-622)/286:1062;
      oval(c,x+Math.sin(i)*54,y,5+i%12,2+i%8,'#a4e435',acid,2);
    }
  }
}

function shoulder(c,world,d,w,col) {
  if(world===mars){
    rect(c,-10,0,20,3,'#562529');rect(c,-7,4,14,2,'#de9666');
  }else if(world===goldShip){
    rect(c,-9,2,18,3,col);
  }else if(world===cellar){
    rect(c,-11,1,23,2,'#bc7349a8');
    rect(c,-6,5,12,2,col);
  }else if(world===vault){
    rect(c,-12,1,15,4,'#a8cddf');
    rect(c,6,1,5,4,'#2c303a');
  }else if(world===moon){
    rect(c,-23,0,46,3,'#3e424b');
    for(let i=0;i<3;i++)rect(c,-10+i*6,5,3,3,col);
  }else if(world===museum){
    rect(c,-16,1,32,2,col);
    lozenge(c,0,5,5,5,'#7864b8',col,1);
  }else if(world===paris){
    rect(c,-16,0,31,5,d%2?'#b89978':'#99795f');
  }else if(world===manor){
    rect(c,-16,0,33,2,col);
    line(c,[[-16,4],[-8,4],[0,9],[8,4],[16,4]],'#ebbd73',1.8);
    rect(c,-2,3,4,4,col);
  }else if(world===pehua){
    rect(c,-16,0,32,2,'#dca661');
    line(c,[[-15,7],[-8,7],[-8,3],[7,3],[7,8],[15,8]],'#582b2b',3);
  }else{
    poly(c,[[-16,0],[-8,0],[0,w/4-2],[-8,w/4-2]],d%2?'#f7ca55':'#f1ae5c',null);
    poly(c,[[0,0],[8,0],[16,w/4-2],[8,w/4-2]],ink,null);
  }
}
function rail(c,points,width) {
  c.save();c.lineCap='butt';
  for(const [w,col] of [[width-4,ink],[width-9,'#686065'],[width-15,'#343143']])line(c,points,col,w);
  c.setLineDash([6,19]);
  line(c,points,'#775445',width-18);
  c.setLineDash([]);
  for(const [w,col] of [[width*.57,ink],[width*.52,'#d2d2c8'],[width*.41,'#282739'],[width*.37,'#49352f']])line(c,points,col,w);
  c.setLineDash([4,21]);
  line(c,points,'#916648',width*.37);
  c.restore();
}
function relayDisk(c,x,y,r,tint){
  at(c,x,y,()=>{
    oval(c,0,0,50,50,'#121329',ink,3);
    oval(c,0,0,45,45,tint,'#f1fff0',2);
    oval(c,0,0,38,38,'#2c4161');
    for(let i=0;i<8;i++)at(c,0,0,()=>{
      c.rotate(i*TAU/8);
      rect(c,-2,-37,4,8,tint);
    });
    oval(c,0,0,19,19,null,tint,3);
    glow(c,0,0,41,tint+'79');
    flare(c,0,0,15);
  },r/50);
}
function ground(c,room,layout) {
  drawBiomeGround(c,room,layout);
  const world=room.universe,[,,edge,road,light,trim]=palettes[world];
  c.save();
  c.translate(0,FOOT);c.lineJoin='round';c.lineCap='round';
  c.beginPath();c.rect(4,-FOOT,1873,1128);c.clip();
  field(c,world);
  const roads=layout.paths.filter(p=>!p.id.startsWith('outer-'));
  for(const [extra,col] of [[19,'#110e2655'],[13,edge],[6,light],[0,road]]) {
    for(const p of roads)line(c,p.points,col,p.width+extra);
  }
  for(const p of roads)for(let i=1;i<p.points.length;i++){
    const [x,y]=p.points[i-1],[u,v]=p.points[i];
    at(c,x,y,()=>{
      c.rotate(Math.atan2(v-y,u-x));
      const len=Math.hypot(u-x,v-y),w=p.width/2;
      const spacing=world===goldShip?53:world===mars?22:world===moon?46:32;
      for(let j=0;j<len/spacing-.36;j++) {
        const d=(j+.5)*spacing;
        for(const s of sides)at(c,d,-s*(w-1),()=>{
          c.scale(1,s);shoulder(c,world,j,w,trim);
        });
      }
    });
  }
  for(const p of roads)line(c,p.points,road,p.width-18);
  c.lineCap='butt';
  if(world===mars){
    for(const p of roads){
      if(p.id==='rail')rail(c,p.points,p.width);
      else {
        c.setLineDash([2,39]);line(c,p.points,'#40222244',p.width-17);c.setLineDash([]);
      }
    }
    for(const [x,y] of [[398,548],[841,548],[1512,548],[1372,823],[398,823]]) {
      pit(c,x,y,32,'#d99654','#513745');
      for(const d of sides)rect(c,x-23,y+d*6,47,3,cream);
    }
    for(const x of [634,786,940,1093,1244])hazard(c,x,583,70,9);
  }else if(world===goldShip){
    for(const p of roads) {
      line(c,p.points,'#cbe8e72e',p.width*.48);
      c.setLineDash([4,64]);line(c,p.points,'#e3ffff',4);c.setLineDash([]);
    }
    for(const [x,y] of [[315,566],[552,685],[820,760],[1100,687],[1337,544],[863,100],[674,262],[1124,241]]) {
      relayDisk(c,x,y,x===820?52:36,x===820||x===863?gold:cyan);
    }
  }else if(world===cellar){
    for(const p of roads) {
      for(let i=1;i<p.points.length;i++){
        const [x,y]=p.points[i-1],[u,v]=p.points[i];
        at(c,x,y,()=>{
          c.rotate(Math.atan2(v-y,u-x));
          for(let d=20;d<Math.hypot(u-x,v-y)-10;d+=40)lozenge(c,d,0,10,7,'#723e3a','#95554a',1);
        });
      }
    }
    for(const x of [734,938])poly(c,[[x-9,504],[x+10,504],[x+86,736],[x-75,736]],'#fd854820',null);
    for(const [x,y,a] of [[387,571,.4],[663,714,-.1],[1078,573,.1],[1143,803,-.3],[1219,683,-.06]])at(c,x,y,()=>{
      c.rotate(a);
      floor(c,-14,-19,28,38,'#cdb090',wine);
      for(let i=0;i<4;i++)rect(c,-10,-14+i*6,15+i,2,'#815047');
    });
  }else if(world===vault){
    for(const p of roads){
      c.setLineDash([13,23]);line(c,p.points,'#98a9af60',3);c.setLineDash([]);
    }
    for(const [x,y,a] of [[510,551,0],[1162,548,0],[510,799,Math.PI],[1192,799,Math.PI],[1565,242,0]])at(c,x,y,()=>{
      c.rotate(a);
      poly(c,[[-92,-12],[92,-12],[63,64],[-63,64]],'#f5802115',null);
      hazard(c,-80,-11,160,12);
      for(const d of sides)line(c,[[d*77,-12],[d*77,23]],trim,4);
    });
    for(const [x,y] of [[713,555],[713,730],[901,730],[901,534]])oval(c,x,y,16,16,'#3b434f','#c4f1f8',3);
  }else if(world===moon){
    for(const p of roads) {
      if(p.id==='rail')rail(c,p.points,p.width);
      else {
        c.setLineDash([2,62]);line(c,p.points,'#2b2e3b58',p.width-19);c.setLineDash([]);
      }
    }
    for(let i=0;i<9;i++)for(const d of sides)at(c,862+d*42,566+i*53,()=>{
      c.scale(d,1);
      rect(c,7,-4,18,8,'#2d3a47');
      rect(c,9,-2,13,4,trim);
    });
    for(let i=0;i<4;i++)line(c,[[853,641+i*100],[862,635+i*100],[871,641+i*100]],cream,4);
  }else if(world===museum){
    for(let i=0;i<21;i++){
      const x=355+46*i;
      if(x>721&&x<900||x>571&&x<654)continue;
      rect(c,x-23,496,45,5,'#d1ac69');rect(c,x,496,3,18,'#d1ac69');
    }
    for(const [x,y] of [[461,681],[692,775],[953,775],[1194,680]]) {
      oval(c,x,y,29,25,'#392b74','#ac8ced',3);
      flare(c,x,y,21,trim);
    }
    for(const [x,y,a] of [[445,490,-.31],[799,506,-.14],[1164,468,.23]])at(c,x,y,()=>{
      c.rotate(a);
      poly(c,[[-13,0],[13,0],[66,226],[-66,226]],'#ffe0a724',null);
      oval(c,0,226,66,21,'#ffd9912d');
    });
  }else if(world===paris){
    for(const p of roads)if(['avenue','roof','bridge','walk','wreck'].includes(p.id)){
      c.setLineDash([29,39]);line(c,p.points,'#f3d9aa87',4);c.setLineDash([]);
    }
    for(const [x,y,a] of [[318,539,0],[1054,570,.72],[1354,648,Math.PI/2],[535,805,-.1],[888,672,.16]])at(c,x,y,()=>{
      c.rotate(a);for(let i=-3;i<=3;i++)rect(c,i*10,-22,5,44,'#e2ccad');
    });
    for(let i=0;i<205;i++){
      const x=50+i*293%1700,y=i*173%1091;
      rect(c,x,y,4+i%7,3,'#34222c80');
      if(i%7===1)rect(c,x,y,4,3,'#ffb444');
    }
  }else if(world===manor){
    for(const p of roads){
      for(let i=1;i<p.points.length;i++){
        const [x,y]=p.points[i-1],[u,v]=p.points[i];
        at(c,x,y,()=>{
          c.rotate(Math.atan2(v-y,u-x));
          for(let d=31;d<Math.hypot(u-x,v-y)-13;d+=62){
            lozenge(c,d,0,15,12,'#632439','#aa623f',2);
            flare(c,d,0,8,'#eec778');
          }
        });
      }
    }
    for(const x of [356,1348,816])for(const y of [547,785]){
      oval(c,x,y,28,28,'#631d37',brass,2);
      for(let k=0;k<8;k++)at(c,x,y,()=>{c.rotate(k*TAU/8);lozenge(c,0,-13,4,11,'#ebc07d',null);});
    }
  }else if(world===pehua){
    for(const p of roads){
      c.setLineDash([2,30]);
      line(c,p.points,'#4e312951',p.width-11);c.setLineDash([]);
      if(p.id==='ramp') {
        line(c,p.points,'#603e30',57);line(c,p.points,'#cf975c',46);line(c,p.points,'#654633',39);
      }
    }
    for(const [x,y] of [[959,623],[762,748],[938,828]]) {
      oval(c,x,y,58,51,'#343029','#ddb565',4);
      oval(c,x,y,46,42,'#122832','#1fcfac',3);
      oval(c,x,y+11,34,21,'#194344');
      oval(c,x,y,17,14,null,'#50c994',3);
      for(let k=0;k<8;k++)at(c,x,y,()=>{c.rotate(k*TAU/8);rect(c,-4,-51,8,7,trim);});
    }
  }else{
    for(const p of roads){
      c.setLineDash([3,24]);line(c,p.points,'#2d274a69',p.width-15);c.setLineDash([]);
    }
    for(const [x,y] of [[346,735],[633,669],[1022,669],[1375,551],[828,805],[1022,807]]){
      floor(c,x-21,y-20,42,40,'#464866');
      for(let i=0;i<5;i++)rect(c,x-16,y-15+i*7,33,4,'#141f33');
    }
    for(const [x,y] of [[269,641],[505,807],[619,529],[1034,915],[1267,451],[1088,167]]) {
      for(let i=0;i<14;i++){
        const a=i*TAU/14;
        oval(c,x+Math.cos(a)*i*5,y+Math.sin(a)*i*3,13-i*.7,11-i*.6,'#a2d527ac');
      }
    }
  }
  c.restore();
}

// Raised objects use a common 160-unit span. Each façade is anchored to
// its own lower sill, so the player can pass behind the upper silhouette.
function glass(c,x,y,w,h,tint) {
  pane(c,x,y,w,h,tint,cream);
  poly(c,[[x+4,y+h*.63],[x+w*.49,y+4],[x+w*.66,y+4],[x+4,y+h*.86]],'#fffded45',null);
  poly(c,[[x+w*.56,y+h-5],[x+w-5,y+h*.46],[x+w-5,y+h*.59],[x+w*.74,y+h-5]],'#fcfffb49',null);
}
function display(c,x,y,w,h,col=cyan){
  pane(c,x,y,w,h,slate,steel);
  floor(c,x+6,y+6,w-12,h-11,'#172436');
  for(let i=0;i<4;i++)rect(c,x+9,y+10+i*(h-17)/4,(w-20)*[1,.51,.89,.34][i],3,i===0?cream:col);
  rect(c,x+w-12,y+h-12,4,4,rose);
}
function strut(c,x,y,w,h,body,light) {
  pane(c,x,y,w,h,body,light);
  for(let j=0;j<3;j++){
    const ty=y+(h/3)*j;
    floor(c,x+4,ty+4,w-8,h/3-8,coal);
    line(c,[[x+5,ty+5],[x+w-5,ty+h/3-4]],light,3);
  }
  pane(c,x-4,y+h-12,w+8,12,body,light);
}
function cabin(c,x,y,w,h,tint){
  pane(c,x,y,w,h,slate,steel);
  for(const d of sides) {
    const sx=x+w/2+d*w/4;
    glass(c,sx-w*.19,y+6,w*.38,h*.61,tint);
    rect(c,sx-w*.19,y+h*.74,w*.38,5,coal);
  }
}
function crates(c,front,back) {
  box(c,-8,-65,back,cream);
  box(c,-39,-2,front,peach);
  box(c,36,-2,front,peach);
}
function rubble(c,shadow,base,light) {
  for(const [x,y,r] of [[-45,-37,32],[17,-40,42],[45,-4,34],[-43,-3,34],[1,-1,36]])crag(c,x,y,r,shadow,base,light);
}
function marsWorks(c,id) {
  const rust='#be4c28', red='#8e2e25';
  if(id==='depot'){
    for(const d of sides)strut(c,d*59-10,-131,20,119,rust,peach);
    pane(c,-78,-25,156,20,slate,steel);
    hazard(c,-74,-22,146,11);
    cabin(c,-42,-84,84,66,'#4499aa');
    rect(c,-28,-37,56,4,gold);
    for(const j of [-71,-41,-11,19,49])poly(c,[[j,-106],[j+8,-133],[j+36,-133],[j+29,-106]],rust,ink,3);
    pane(c,-78,-112,156,13,red,peach);
    rect(c,-57,-106,114,4,gold);
    pane(c,-38,-147,76,23,slate,steel);
    for(const d of sides) {
      jewel(c,d*53,-120,9,gold);
      rect(c,d*22-4,-141,8,10,peach);
    }
    line(c,[[-10,-136],[10,-136]],cream,4);
    striped(c,[[-25,-144],[-25,-171],[21,-171],[21,-147]],5,slate,steel);
    for(let i=-1;i<2;i++)rect(c,i*13-3,-178,6,9,scarlet);
  }else if(id==='tipper'||id==='load'){
    const full=id==='load';
    if(full)for(let i=-1;i<2;i++)crag(c,i*38,-58,i===0?40:32,red,rust,brass);
    pane(c,-68,-42,136,18,slate,steel);
    poly(c,[[-74,-96],[74,-96],[50,-36],[-52,-36]],rust,ink,4);
    if(!full)poly(c,[[-70,-95],[69,-95],[49,-75],[-49,-75]],coal,ink,3);
    for(const j of [-42,0,42])pane(c,j-5,-70,10,31,red,peach);
    pane(c,-78,-82,156,10,brass,cream);
    for(const d of sides)wheel(c,d*47,-19,20);
    hazard(c,-28,-27,62,9);
  }else if(id==='hopper'){
    for(const d of sides)strut(c,d*59-11,-144,22,138,slate,steel);
    poly(c,[[-55,-134],[55,-134],[14,-46],[-14,-46]],rust,ink,5);
    for(const y of [-119,-102,-85]) {
      const w=(-y-23)*.46;
      line(c,[[-w,y],[w,y]],red,6);
      line(c,[[-w,y-3],[w,y-3]],peach,2);
    }
    pane(c,-66,-148,132,17,slate,steel);
    pane(c,-23,-58,46,19,coal,peach);
    for(let i=-1;i<2;i++)crag(c,i*25,-4,20,red,rust,peach);
    jewel(c,0,-133,10,gold);
  }else if(id==='brace'||id==='pump'){
    for(const d of sides)strut(c,d*54-12,-114,24,110,brass,peach);
    pane(c,-71,-125,142,22,rust,cream);
    if(id==='pump'){
      pipe(c,-13,-99,26,93,steel,cream);
      cog(c,0,-90,40,copper,coal);
    }else{
      striped(c,[[-44,-98],[40,-7]],7,red,brass);
      striped(c,[[44,-98],[-40,-7]],7,red,brass);
    }
  }else if(id==='bunker'){
    stone(c,-69,-109,138,101,red,copper);
    pane(c,-78,-124,156,21,slate,steel);
    door(c,0,-5,brass,21,45,true);
    for(const d of sides)windowPane(c,d*48,-53,true);
    hazard(c,-44,-117,88,10);
    pipe(c,21,-155,32,31,slate,steel);
  }else if(id==='motor'||id==='tank'){
    if(id==='tank'){
      barrel(c,0,-16,57,111,red,rust);
      pipe(c,-56,-143,24,135,steel,cream);
      hazard(c,-27,-79,74,14);
    }else{
      pane(c,-74,-74,148,63,red,peach);
      for(const d of sides)cog(c,d*34,-60,41,d===1?rust:brass,slate);
    }
  }else if(id==='crate')crates(c,copper,slate);
  else{
    rubble(c,red,rust,peach);
    if(id==='ore')for(const [x,y,r] of [[-38,-34,14],[0,-68,22],[31,-29,18]])gem(c,x,y,r,r*1.6,'#eb6a38');
    if(id==='teeth'||id==='slag')for(const d of [-1,0,1]){
      const x=d*46;
      poly(c,[[x-28,-5],[x-8,d===0?-123:-97],[x+30,-8]],d===0?red:rust,ink,4);
      line(c,[[x-19,-29],[x+11,-32]],peach,4);
    }
  }
}

function orbit(c,x,y,r,angle,col){
  at(c,x,y,()=>{
    c.rotate(angle);
    oval(c,0,0,r,r*.39,null,ink,7);
    oval(c,0,0,r,r*.39,null,col,3);
    jewel(c,r*.75,-r*.25,r*.105,col);
  });
}
function porcelain(c,x,y,w,h) {
  at(c,x,y,()=>{
    const r=h/2;
    oval(c,r,r,r,r,'#c9e8ea',ink,4);oval(c,w-r,r,r,r,'#c9e8ea',ink,4);
    rect(c,r,-2,w-h,h+4,ink);rect(c,r,0,w-h,h,'#c9e8ea');
    rect(c,r,2,w-h,h*.23,white);
    rect(c,r,h-8,w-h,6,'#7fa0bd');
  });
}
function probability(c,id) {
  const navy='#2b3963',edge='#6f9cc3';
  if(id==='odds'){
    glow(c,0,-102,96,'#fde47775');
    porcelain(c,-74,-46,148,42);pane(c,-49,-56,98,35,navy,edge);
    for(const d of sides){
      striped(c,[[53*d,-34],[67*d,-77],[62*d,-124]],16,'#e1faff',white);
      jewel(c,62*d,-123,9,cyan);
      for(let j=0;j<3;j++)rect(c,d*31-3,-48+9*j,7,5,[rose,gold,cyan][j]);
    }
    display(c,-25,-51,50,39);
    for(const a of [-.61,.64,1.57])orbit(c,0,-113,52,a,gold);
    jewel(c,0,-112,24,'#ed5bb5');flare(c,-2,-113,15,cream);
    oval(c,0,-112,31,31,null,'#fff6b06b',3);
  }else if(id==='portal'||id==='lift'){
    const through=id==='portal';
    oval(c,0,-81,67,84,navy,ink,6);
    oval(c,0,-81,58,77,null,white,9);
    oval(c,0,-81,50,69,through?'#341c66':edge,ink,4);
    if(through){
      for(let i=0;i<6;i++)oval(c,0,-84,43-i*6,59-i*8,null,i%2?amethyst:cyan,2.1);
      flare(c,0,-84,15);
    }else{
      rect(c,-3,-144,6,120,ink);
      for(const d of sides)jewel(c,d*23,-85,8,gold);
      rect(c,-27,-121,54,10,navy);
    }
    porcelain(c,-78,-32,156,27);
    for(const d of sides)jewel(c,d*47,-18,8,gold);
  }else if(id==='chart'||id==='comet'){
    if(id==='chart'){
      porcelain(c,-71,-39,142,37);
      glass(c,-66,-142,132,111,'#282353');
      for(const j of [-1,0,1])orbit(c,0,-87,48,j*.74,j===0?gold:cyan);
      jewel(c,0,-86,16,'#f8ae43');
      for(let i=0;i<11;i++)flare(c,i*37%99-51,-48-i*17%83,4+i%4);
    }else{
      porcelain(c,-72,-44,144,40);
      poly(c,[[-55,-115],[63,-48],[-30,-105],[39,-113]],'#cce7fa',ink,4);
      jewel(c,-26,-95,33,violet);orbit(c,-26,-95,57,-.41,gold);
    }
  }else if(id==='radio'||id==='dish'||id==='antenna'){
    porcelain(c,-67,-38,134,33);
    const tall=id==='antenna';
    striped(c,[[0,-42],[0,tall?-151:-99]],14,edge,white);
    if(!tall)at(c,0,-85,()=>{
      c.rotate(id==='dish'?.3:-.46);
      oval(c,0,0,64,33,'#f6fff9',ink,5);oval(c,0,-16,65,21,edge,ink,4);
      oval(c,0,-16,46,13,navy);
      line(c,[[0,-13],[0,-50]],gold,6);jewel(c,0,-51,11,rose);
    });
    else for(let j=0;j<3;j++)orbit(c,0,-139+j*31,24+13*j,0,j===1?gold:cyan);
  }else if(id==='cup'){
    porcelain(c,-72,-24,145,22);
    oval(c,48,-66,25,24,null,ink,14);oval(c,48,-66,25,24,null,white,7);
    poly(c,[[-59,-102],[49,-102],[33,-24],[-40,-24]],'#e6fbff',ink,5);
    oval(c,-5,-102,54,16,copper,white,5);
    jewel(c,-6,-64,21,'#2d426b');flare(c,-6,-64,15,cyan);
  }else if(id==='bar'||id==='pod'){
    if(id==='pod'){
      glass(c,-58,-101,116,79,teal);
      for(let i=-1;i<2;i++)rect(c,-5+i*30,-94,8,65,white);
    }else for(let i=-1;i<2;i++){
      pane(c,-11+i*46,-102,22,15,brass,white);
      glass(c,-15+i*46,-86,31,50,[teal,violet,rose][i+1]);
    }
    porcelain(c,-79,-41,158,39);rect(c,-38,-26,76,7,navy);
  }else if(id==='engine'||id==='dial'){
    const high=id==='engine';
    if(high)pipe(c,-52,-137,104,121,edge,white);
    porcelain(c,-70,-41,140,38);
    const y=high?-97:-64;
    oval(c,0,y,56,56,white,ink,4);oval(c,0,y,44,44,navy,ink,3);
    if(high){
      for(const r of [12,22,34])oval(c,0,y,r,r,null,cyan,3);
    }else{
      for(let j=-4;j<=4;j++)at(c,0,y,()=>{c.rotate(j*.45);rect(c,-2,-38,4,9,cream);});
      line(c,[[0,y],[20,y-25]],rose,5);jewel(c,0,y,8,gold);
    }
  }else{
    porcelain(c,-68,-64,136,44);porcelain(c,-73,-36,146,34);
    if(id==='sun') {
      jewel(c,0,-86,38,gold);orbit(c,0,-86,62,.13,white);
    }else for(const i of [-44,-22,0,22,44])jewel(c,i,-45,8,i===0?rose:azure);
  }
}

function sconce(c,x,y,body,shade) {
  pane(c,x-4,y-8,8,33,body,brass);
  glow(c,x,y,42,shade+'7d');
  pane(c,x-10,y-19,20,28,shade,cream);
  rect(c,x-4,y-14,6,16,white);
  pane(c,x-13,y-23,26,6,body,peach);
}
function cushion(c,x,y,w,h,tint) {
  pane(c,x,y,w,h,tint,'#d58b7a');
  for(let i=12;i<w-3;i+=19)jewel(c,x+i,y+14,3,brass);
}
function armchair(c,tint,trim) {
  for(const d of sides)pane(c,d*49-8,-34,16,33,trim,brass);
  cushion(c,-59,-118,118,86,tint);
  cushion(c,-58,-64,116,43,tint);
  for(const d of sides){
    pane(c,d*57-15,-74,30,53,trim,brass);
    jewel(c,d*57,-71,15,tint);
  }
}
function planBoard(c,x,y,w,h,tint,second=false){
  pane(c,x,y,w,h,copper,brass);
  floor(c,x+8,y+8,w-16,h-16,'#e7d2a0');
  at(c,x+w/2,y+h/2,()=>{
    if(second)c.scale(-1,1);
    line(c,[[-.36*w,-.24*h],[.35*w,-.24*h],[.35*w,.27*h],[-.35*w,.27*h],[-.35*w,-.24*h]],ink,3);
    line(c,[[-.35*w,.01*h],[-.14*w,.01*h],[-.14*w,.27*h]],ink,3);
    line(c,[[.15*w,-.22*h],[.15*w,.04*h],[.33*w,.04*h]],ink,3);
    line(c,[[-.26*w,.15*h],[-.26*w,-.11*h],[0,-.11*h],[0,.16*h],[.24*w,.16*h]],tint,4);
    jewel(c,.27*w,.14*h,6,tint);
  });
}
function hotel(c,id) {
  const oil='#593338',mauve='#86525c';
  if(id==='steps') {
    stone(c,-76,-150,152,144,'#281931',oil);
    pane(c,-78,-161,156,18,copper,brass);
    floor(c,-45,-140,90,134,'#180f20');
    for(let i=0;i<10;i++){
      const w=30+i*3.1,y=-110+10*i;
      rect(c,-w,y,w*2,10,i%2?'#724342':'#532b35');
      rect(c,-w+1,y,w*2-2,3,'#b67056');
      rect(c,-w/2,y+2,w,6,'#7f2931');
    }
    for(const d of sides){
      for(let j=0;j<5;j++)pane(c,d*(35+j*6)-2,-131+j*22,5,39,oil,brass);
      striped(c,[[d*33,-134],[d*59,-52]],7,copper,peach);
      sconce(c,d*61,-128,oil,scarlet);
      pane(c,d*61-7,-62,14,57,oil,brass);
      jewel(c,d*61,-61,8,brass);
    }
    jewel(c,0,-121,6,scarlet);
  }else if(id==='plan'||id==='exit'){
    const second=id==='exit';
    planks(c,-66,-142,132,137,oil,mauve);
    planBoard(c,-59,-119,118,101,second?teal:scarlet,second);
    pane(c,-50,-144,100,23,second?teal:wine,brass);
    const d=second?1:-1;
    line(c,[[-19*d,-132],[20*d,-132],[11*d,-139]],white,3);
    line(c,[[20*d,-132],[11*d,-125]],white,3);
    for(const x of [-36,36])rect(c,x-4,-136,7,9,cream);
  }else if(id==='chair'||id==='seat')armchair(c,id==='chair'?wine:mauve,oil);
  else if(id==='trunk'||id==='chest'){
    planks(c,-70,-103,140,96,oil,copper);
    for(const d of sides)pane(c,d*48-6,-107,12,105,brass,cream);
    pane(c,-75,-83,150,13,copper,peach);
    pane(c,-16,-84,32,31,brass,peach);
    jewel(c,0,-70,8,ink);
    if(id==='trunk')rect(c,-31,-111,62,7,ink);
  }else if(id==='boiler'||id==='pump'){
    barrel(c,0,-12,56,110,oil,copper);
    for(const d of sides)pipe(c,d*59-12,-132,24,124,slate,steel);
    cog(c,0,-68,37,id==='pump'?scarlet:brass,coal);
    if(id==='boiler')pipe(c,-13,-156,26,33,slate,steel);
  }else if(id==='reel'){
    pane(c,-74,-74,147,69,slate,steel);
    for(const d of sides) {
      oval(c,d*36,-105,36,36,steel,ink,4);
      for(let j=0;j<5;j++)at(c,d*36,-105,()=>{
        c.rotate(j*TAU/5);oval(c,0,-21,9,9,coal);
      });
      jewel(c,d*36,-105,6,brass);
    }
    pane(c,-21,-58,42,44,coal,steel);jewel(c,0,-36,17,scarlet);
  }else if(id==='boxes')crates(c,copper,oil);
  else if(id==='closet'){
    planks(c,-56,-150,112,142,oil,brass);
    rect(c,-4,-146,8,139,ink);
    for(const d of sides)jewel(c,d*15,-69,7,brass);
    pane(c,-68,-161,136,16,copper,brass);
  }else{
    pane(c,-58,-121,116,113,slate,steel);
    if(id==='vent')for(let i=0;i<7;i++)pane(c,-49,-113+14*i,98,9,coal,steel);
    else {
      for(let i=0;i<4;i++)display(c,(i%2)*50-47,Math.floor(i/2)*45-111,44,42,i===3?rose:gold);
      line(c,[[-61,-83],[-76,-76],[-63,-9]],ink,5);
    }
  }
}

function iris(c,x,y,r,tint){
  at(c,x,y,()=>{
    oval(c,0,0,55,55,coal,ink,5);
    oval(c,0,0,46,46,null,steel,5);
    for(let j=0;j<8;j++)at(c,0,0,()=>{
      c.rotate(j*TAU/8);
      poly(c,[[-12,-41],[12,-42],[23,-17],[0,-8]],slate,ink,2);
    });
    jewel(c,0,0,21,tint);
  },r/55);
}
function training(c,id){
  const body='#36495e',light='#9ebacc', orange='#ff9226';
  if(id==='range') {
    pane(c,-78,-21,156,18,body,light);
    poly(c,[[-75,-21],[-75,-123],[-55,-151],[54,-151],[75,-123],[75,-21]],body,ink,4);
    poly(c,[[-54,-20],[-54,-109],[-37,-127],[37,-127],[54,-109],[54,-20]],'#091924',light,4);
    for(let j=0;j<5;j++){
      const x=52-j*7;
      line(c,[[-x,-25-8*j],[-x,-104+j*7],[-x+16,-124+j*6],[x-16,-124+j*6],[x,-104+j*7],[x,-25-8*j]],'#699abd69',2);
    }
    hazard(c,-45,-146,99,10);
    for(const d of sides){
      rect(c,d*63-3,-110,6,41,cyan);
      panelBolt(c,d*63,-40,5);
    }
    for(const [r,tint]of [[31,ink],[27,orange],[19,body],[13,cream],[7,scarlet]])oval(c,0,-77,r,r,tint);
    for(const d of sides)line(c,[[d*41,-23],[d*23,-44]],orange,4);
    rect(c,-45,-13,90,5,cyan);
  }else if(id==='scan'||id==='cam'||id==='gun'){
    const wide=id==='scan';
    pane(c,-61,-26,122,21,body,light);
    pipe(c,-22,-99,44,75,body,light);
    if(id==='gun'){
      pane(c,-71,-115,136,45,body,light);
      for(const d of sides)pipe(c,d*42-15,-127,30,67,slate,steel);
      rect(c,-12,-111,24,21,orange);
    }else{
      pane(c,-63,-136,126,69,body,light);
      iris(c,wide?-10:14,-99,48,wide?orange:cyan);
      rect(c,wide?43:-53,-119,7,42,wide?orange:cyan);
      if(wide)poly(c,[[-19,-94],[0,-94],[61,-9],[-75,-9]],'#ff7f2666',null);
    }
  }else if(id==='armour'||id==='wall'||id==='wall2'||id==='blocks'){
    const split=id==='armour'||id==='wall2';
    for(const d of sides){
      const x=d<0?-76:2,y=split&&d<0?-145:-118,h=-y-11;
      pane(c,x,y,74,h,body,light);
      pane(c,x+9,y+13,56,h-34,coal,steel);
      for(const i of [16,54]){
        panelBolt(c,x+i,y+22,4);panelBolt(c,x+i,-40,4);
      }
      rect(c,x+22,y+31,30,5,d===1?orange:cyan);
      hazard(c,x+4,-28,68,10);
      pane(c,x,-16,75,12,slate,light);
    }
  }else if(id==='crates'||id==='reserve')crates(c,body,id==='crates'?orange:slate);
  else if(id==='panel'){
    pane(c,-72,-102,144,99,body,light);
    display(c,-62,-92,91,67,orange);
    for(let i=0;i<3;i++)jewel(c,47,-77+i*21,8,i===1?cyan:scarlet);
  }else if(id==='cells'||id==='fins'){
    for(let i=-1;i<=1;i++){
      pipe(c,i*46-19,-119,38,109,slate,steel);
      rect(c,i*46-9,-89,18,49,id==='cells'?cyan:orange);
    }
    pane(c,-74,-21,148,18,body,light);
  }else if(id==='vent'){
    pane(c,-68,-118,136,114,slate,steel);
    iris(c,0,-63,49,coal);
    for(let j=0;j<5;j++)rect(c,-45,-102+19*j,90,6,ink);
  }else {
    for(const d of sides)strut(c,d*61-10,-131,20,122,body,light);
    pane(c,-75,-32,150,26,slate,steel);hazard(c,-68,-26,140,11);
    for(let i=0;i<3;i++)line(c,[[-23,-107+21*i],[0,-121+21*i],[23,-107+21*i]],cyan,6);
  }
}

function radar(c,x,y,r){
  at(c,x,y,()=>{
    c.rotate(-.53);
    oval(c,0,0,68,45,'#8596a7',ink,4);
    oval(c,0,-20,68,25,'#36374c',cream,4);
    for(const i of [-52,52])line(c,[[i,-17],[0,-63],[0,-13]],steel,4);
    jewel(c,0,-61,9,cyan);
    for(const i of [-21,0,21])line(c,[[i,-51],[i+16,-75]],'#9bffff75',2);
  },r/68);
}
function hangar(c,id){
  const iron='#5c6171', starlight='#d5dfeb';
  if(id==='sled') {
    for(const d of sides)strut(c,d*61-11,-135,22,126,iron,steel);
    poly(c,[[-76,-117],[-45,-151],[45,-151],[76,-117],[76,-103],[-76,-103]],iron,ink,4);
    line(c,[[-63,-113],[-40,-139],[41,-139],[63,-113]],starlight,4);
    pane(c,-78,-27,156,21,iron,steel);
    for(const d of sides){
      line(c,[[d*18,-106],[d*63,-108]],steel,6);
      poly(c,[[d*6,-74],[d*43,-43],[d*47,-14],[d*15,-32]],scarlet,ink,4);
      rect(c,d*57-4,-90,8,40,cyan);
    }
    poly(c,[[-19,-25],[-19,-116],[0,-166],[19,-116],[19,-25]],starlight,ink,4);
    poly(c,[[-15,-114],[0,-162],[15,-114]],scarlet,null);
    rect(c,5,-112,11,82,'#92a2c3');
    rect(c,-16,-55,32,9,scarlet);
    jewel(c,0,-94,11,azure);
    pane(c,-14,-30,28,13,iron,steel);
    for(const d of sides)rect(c,d*24-2,-20,5,16,cream);
  }else if(id==='dome') {
    c.save();c.beginPath();c.rect(-78,-151,156,76);c.clip();
    oval(c,0,-61,71,85,iron,ink,5);
    for(const radius of [18,39,57])oval(c,0,-58,radius,86,null,steel,3);
    for(const y of [-96,-109])rect(c,-52,y,104,4,cyan);
    c.restore();
    pane(c,-76,-80,152,74,iron,steel);
    pane(c,-79,-82,158,13,coal,starlight);
    cabin(c,-42,-57,84,53,azure);
    for(const d of sides)pipe(c,d*59-7,-69,14,61,iron,steel);
    line(c,[[12,-141],[12,-174]],steel,5);jewel(c,12,-170,7,rose);
  }else if(id==='dish'||id==='beacon'){
    const dish=id==='dish';
    pane(c,-61,-29,122,21,iron,steel);
    strut(c,-18,dish?-98:-143,36,dish?71:118,slate,starlight);
    if(dish)radar(c,8,-102,62);
    else{
      for(const d of sides){
        line(c,[[0,-59],[d*52,-93],[d*52,-141]],iron,7);
        jewel(c,d*52,-142,10,cyan);
      }
      jewel(c,0,-153,19,rose);
    }
  }else if(id==='shuttle'){
    poly(c,[[-81,-11],[-16,-116],[4,-134],[14,-111],[81,-11],[13,-33],[-14,-33]],steel,ink,4);
    pane(c,-16,-121,32,106,starlight,cream);
    glass(c,-9,-111,18,28,azure);
    for(const d of sides)rect(c,d*41-8,-44,16,9,scarlet);
  }else if(id==='shack'){
    stone(c,-68,-91,136,85,slate,iron);
    pane(c,-77,-116,154,25,iron,steel);
    door(c,0,-6,steel,20,38,true);
    for(const d of sides)jewel(c,d*52,-69,8,cyan);
    radar(c,28,-141,32);
  }else if(id==='rock'||id==='sliver'||id==='ore'){
    rubble(c,coal,iron,steel);
    if(id==='sliver')gem(c,15,-97,22,54,cyan);
    if(id==='ore')for(const i of [-34,0,39])gem(c,i,-29,16,26,'#8399c2');
  }else if(id==='fuel'||id==='battery'){
    for(let i=-1;i<2;i++){
      barrel(c,i*49,-13,21,i===0?122:96,iron,starlight);
      rect(c,i*49-13,-85,26,27,id==='fuel'?scarlet:azure);
      rect(c,i*49-8,-75,16,7,white);
    }
  }else if(id==='coil'){
    pipe(c,-35,-146,70,133,iron,steel);
    for(let j=0;j<6;j++)oval(c,0,-121+17*j,62,11,null,cyan,5);
  }else if(id==='vent'){
    pane(c,-69,-104,138,101,iron,starlight);iris(c,0,-57,47,cyan);
  }else if(id==='tools'){
    pane(c,-70,-88,140,83,slate,steel);
    for(const j of [-35,0,35])pane(c,j-10,-115,20,76,iron,starlight);
  }else crates(c,iron,slate);
}

function niche(c,w,h,tint){
  pane(c,-w,-25,2*w,21,'#64426e',gold);
  for(const d of sides) {
    pane(c,d*(w-8)-6,-h,12,h-26,brass,gold);
    pane(c,d*(w-8)-10,-h,20,16,brass,cream);
    pane(c,d*(w-8)-10,-35,20,13,brass,cream);
  }
  pane(c,-w-3,-h-12,2*w+6,19,'#664278',gold);
  glass(c,-w+15,-h+9,2*w-30,h-40,tint);
  rect(c,-23,-19,46,8,gold);rect(c,-14,-16,28,2,ink);
}
function pumpkin(c,x,y,r) {
  at(c,x,y,()=>{
    striped(c,[[0,-63],[-5,-79],[10,-86]],10,'#418044','#91bc56');
    for(let i=-1;i<=1;i++)oval(c,i*21,-34,23,33,i===0?'#ff8b29':'#c94e14',ink,3);
    for(const d of sides)line(c,[[d*20,-56],[d*25,-39],[d*20,-16]],'#ffcf5277',4);
  },r/44);
}
function urn(c,tint,trim) {
  for(const d of sides)oval(c,d*49,-85,17,29,null,trim,8);
  oval(c,0,-59,47,51,tint,ink,4);
  pane(c,-28,-125,56,31,tint,trim);
  pane(c,-38,-133,76,15,trim,cream);
  for(const y of [-83,-48])rect(c,-39,y,78,6,trim);
  lozenge(c,0,-64,23,15,trim,ink,2);
  pane(c,-34,-23,68,18,tint,trim);
}
function volumes(c,x,y,w,h,body,trim) {
  pane(c,x,y,w,h,body,trim);
  for(let i=0;i<3;i++) {
    const shelf=(h-14)/3, start=y+7+i*shelf;
    floor(c,x+6,start,w-12,shelf-4,coal);
    for(let j=0;j<7;j++){
      const b=(w-14)/7,dx=x+7+j*b,dy=start+2+(j+i)%3*3;
      rect(c,dx,dy,b-2,start+shelf-dy-5,[wine,teal,'#8062a8',brass][(j+4-i)%4]);
      rect(c,dx,dy+4,b-3,3,cream);
    }
    rect(c,x+3,start+shelf-3,w-6,4,brass);
  }
}
function gallery(c,id){
  const plum='#572e63',purple='#7b5194',lavender='#d19ee8';
  if(id==='skeleton'){
    niche(c,75,137,'#2c2248');
    // A curled ammonite, segmented ribs and a tapering fossil trail.
    for(let i=0;i<18;i++) {
      const t=i*.38,r=5+i*2.15,x=-13+Math.cos(t)*r,y=-83+Math.sin(t)*r;
      at(c,x,y,()=>{
        c.rotate(t);
        poly(c,[[-r*.37,-2],[r*.39,-6],[r*.52,6],[-r*.37,5]],i%2?cream:'#d89f66',ink,1.3);
      });
    }
    for(let i=0;i<8;i++){
      const x=27+i*3;
      line(c,[[x-9,-68-i*5],[x,-65-i*5],[x+5,-67-i*5]],cream,3);
    }
    poly(c,[[-79,-142],[0,-174],[79,-142]],plum,ink,4);
    lozenge(c,0,-154,12,10,gold);
    for(const d of sides)jewel(c,d*55,-142,7,cyan);
  }else if(id==='moth'){
    niche(c,72,151,'#2e2e60');
    for(const d of sides) {
      poly(c,[[0,-90],[d*46,-125],[d*41,-88],[d*28,-83],[d*42,-58],[d*29,-48],[0,-68]],d<0?amethyst:violet,ink,3);
      jewel(c,d*28,-99,11,cyan);lozenge(c,d*23,-65,8,11,rose);
      line(c,[[0,-103],[d*13,-123]],brass,3);
    }
    oval(c,0,-84,7,29,gold,ink,3);
  }else if(id==='lamp'){
    pane(c,-63,-28,126,21,plum,gold);
    for(const d of [-1,0,1]){
      const x=d*46,y=d===0?-123:-89;
      pane(c,x-7,y,14,-y-24,brass,cream);
      glow(c,x,y,45,'#ffb43490');
      poly(c,[[x-21,y+21],[x-11,y-21],[x+11,y-21],[x+21,y+21]],'#ff942c',ink,3);
      rect(c,x-6,y-15,12,29,cream);
      jewel(c,x,y-24,7,gold);
    }
  }else if(id==='pumpkin'||id==='gourd'){
    pumpkin(c,0,-43,47);pumpkin(c,-45,-6,39);pumpkin(c,39,-6,34);
    if(id==='pumpkin')sconce(c,0,-139,plum,gold);
  }else if(id==='books')volumes(c,-69,-117,138,109,plum,gold);
  else if(id==='urn')urn(c,purple,gold);
  else if(id==='arch'||id==='ticket'){
    stone(c,-69,-121,138,115,plum,purple);
    pane(c,-77,-141,154,23,plum,lavender);
    if(id==='arch'){
      door(c,0,-7,gold,31,53,true);
      for(const d of sides)sconce(c,d*54,-89,brass,gold);
    }else{
      glass(c,-48,-106,96,60,'#4c6284');
      for(const x of [-18,18])rect(c,x,-104,6,56,gold);
      rect(c,-54,-44,108,11,gold);
    }
    jewel(c,0,-131,15,'#ed7442');
  }else if(id==='rope'){
    line(c,[[-59,-79],[-40,-47],[0,-32],[39,-47],[59,-79]],rose,11);
    for(const d of sides){
      pipe(c,d*57-7,-87,14,80,brass,gold);
      jewel(c,d*57,-83,15,gold);
    }
  }else{
    niche(c,68,122,plum);
    if(id==='coin'){
      jewel(c,0,-75,33,gold);flare(c,0,-76,18,white);
    }else if(id==='quartz')for(const i of [-1,0,1])gem(c,i*27,i===0?-78:-61,17,i===0?37:22,cyan);
    else if(id==='plume'){
      for(let i=0;i<6;i++)oval(c,-26+i*10,-54-i*8,15,9,i%2?violet:cyan,ink,2);
      line(c,[[-39,-42],[35,-101]],gold,3);
    }else if(id==='mask'){
      poly(c,[[-44,-98],[0,-86],[44,-98],[29,-62],[0,-41],[-29,-62]],gold,ink,4);
      for(const d of sides)lozenge(c,d*19,-78,9,7,plum);
    }else{
      jewel(c,16,-85,16,gold);
      poly(c,[[-47,-49],[-23,-95],[9,-57],[24,-70],[49,-42],[-47,-42]],purple,ink,3);
    }
  }
}

function parisStone(c,x,y,w,h){
  stone(c,x,y,w,h,'#684849','#a07967');
  pane(c,x-5,y-7,w+10,9,'#957563','#e9c497');
}
function trolley(c,id) {
  const ash='#404350',brick='#8d5045';
  if(id==='arcade'){
    for(const d of sides){
      parisStone(c,d*56-17,-122,34,112);
      windowPane(c,d*56,-63,true);
      pane(c,d*56-22,-21,44,17,brick,peach);
    }
    poly(c,[[-80,-121],[-45,-152],[-13,-168],[23,-159],[54,-148],[81,-121]],'#52808e',ink,4);
    for(let j=-2;j<3;j++)line(c,[[j*23,-122],[j*18,-159+5*Math.abs(j)]],cream,2.4);
    oval(c,0,-72,47,56,'#b4846b',ink,4);
    oval(c,0,-67,36,47,coal,ink,4);
    rect(c,-37,-65,74,60,coal);
    for(let j=0;j<3;j++)line(c,[[-34+j*9,-3],[-25+j*8,-30],[23-j*7,-30],[33-j*8,-3]],steel,2);
    pane(c,-79,-127,158,17,'#485464',peach);
    jewel(c,0,-119,14,gold);
    burn(c,40,-136,31);burn(c,-24,-138,19);
  }else if(id==='cafe'||id==='house'){
    const shop=id==='cafe';
    parisStone(c,-68,-124,136,119);
    poly(c,[[-76,-126],[-52,-151],[56,-151],[75,-126]],ash,ink,4);
    for(const i of [-45,0,45]){
      windowPane(c,i,-89,true);
      if(!shop)windowPane(c,i,-36,i!==0);
    }
    if(shop){
      glass(c,-46,-62,92,55,'#495770');rect(c,-4,-57,8,50,ink);
      for(let j=-3;j<=3;j++)if(j!==2)poly(c,[[j*20-9,-84],[j*20+9,-84],[j*21+10,-55+(j===-2?9:0)],[j*21-10,-55]],j%2?scarlet:cream,ink,2);
      burn(c,58,-39,18);
    }else{
      for(const i of [-1,0,1])burn(c,i*39,-127,i===0?39:28);
      line(c,[[-63,-24],[-41,-54],[-5,-17],[-12,-46],[32,-67]],ink,4);
    }
  }else if(id==='bus'||id==='car'){
    const bus=id==='bus',y=bus?-112:-73;
    pane(c,-64,y,128,-y-23,ash,steel);
    glass(c,-56,y+8,112,bus?42:25,'#4d515b');
    for(const i of [-27,0,26])rect(c,i,y+9,6,bus?39:24,ink);
    pane(c,-73,-60,146,36,bus?teal:brick,steel);
    rect(c,-36,-53,72,20,ash);
    for(let i=-3;i<=3;i++)rect(c,i*9,-50,4,15,ink);
    for(const d of sides){
      jewel(c,d*54,-44,10,gold);wheel(c,d*52,-20,19);
    }
    burn(c,bus?-27:32,y+13,32);
    line(c,[[-42,y+8],[-18,y+28],[2,y+20],[33,y+39]],ink,3);
  }else if(id==='hydrant'||id==='barrel'){
    barrel(c,0,-16,45,95,scarlet,peach);
    if(id==='hydrant'){
      pane(c,-71,-89,142,32,scarlet,peach);jewel(c,0,-73,25,scarlet);
      jewel(c,0,-126,17,slate);
    }else burn(c,0,-108,38);
  }else if(id==='lamp'||id==='stop'||id==='sign'){
    pane(c,-44,-22,88,17,ash,steel);
    pipe(c,-8,-137,16,117,ash,steel);
    if(id==='lamp') {
      for(const d of sides){
        striped(c,[[0,-84],[d*45,-112],[d*45,-133]],7,ash,steel);
        sconce(c,d*45,-139,ash,gold);
      }
    }else{
      at(c,0,-105,()=>{
        c.rotate(id==='stop'?.17:-.2);
        if(id==='stop'){
          jewel(c,0,0,42,scarlet);rect(c,-31,-7,62,14,white);
        }else{
          pane(c,-67,-31,134,62,teal,cream);
          line(c,[[-41,0],[32,0],[15,-14]],white,6);line(c,[[32,0],[15,14]],white,6);
        }
      });
    }
  }else if(id==='cone'){
    for(const x of [-41,37]){
      pane(c,x-34,-21,68,18,'#d94a26',cream);
      poly(c,[[x-27,-22],[x,-114],[x+28,-22]],'#ff6434',ink,4);
      rect(c,x-13,-67,26,15,cream);
    }
  }else{
    rubble(c,ash,brick,'#b27d66');
    if(id==='debris'||id==='pile')burn(c,0,-24,39);
    else if(id==='chute')for(const d of sides)striped(c,[[d*43,-5],[-d*49,-128]],11,ash,steel);
    else for(const i of [-35,17])pane(c,i,-42,51,24,brick,peach);
  }
}

function candle(c,x,y,h){
  pane(c,x-6,y-h,12,h,cream,white);
  glow(c,x,y-h-9,28,'#ffcc4987');
  poly(c,[[x-6,y-h],[x+2,y-h-24],[x+6,y-h]],gold,'#efa432',2);
  oval(c,x,y-h-5,3,7,white);
}
function planLeaf(c,x,y,a) {
  at(c,x,y,()=>{
    c.rotate(a);
    floor(c,-30,-41,60,82,cream,copper);
    for(let i=0;i<7;i++)rect(c,-23,-31+i*10,44-i%4*3,3,wine);
  });
}
function chambers(c,id) {
  const oak='#6a3332', plum='#562d4d',mahogany='#88413f';
  if(id==='mantel'){
    stone(c,-61,-146,122,140,oak,'#8a6054');
    oval(c,0,-56,39,47,oak,ink,4);
    oval(c,0,-51,32,37,ink);
    rect(c,-32,-53,64,52,ink);
    for(const d of sides){
      pipe(c,d*55-11,-98,22,93,oak,brass);
      candle(c,d*54,-115,23);
    }
    pane(c,-78,-113,156,19,oak,peach);
    pane(c,-41,-169,82,54,oak,brass);
    oval(c,0,-142,23,21,plum,gold,3);
    lozenge(c,0,-142,10,16,rose,gold,2);
    burn(c,-3,-9,30);
    for(const i of [-2,-1,0,1,2])rect(c,i*13-2,-38,5,31,'#706058');
    pane(c,-75,-12,150,9,mahogany,brass);
  }else if(id==='mirror'){
    oval(c,0,-88,58,77,oak,ink,5);
    oval(c,0,-88,49,69,'#426477',gold,5);
    line(c,[[-37,-63],[16,-134]],'#b2e2ed7b',9);
    poly(c,[[-58,-114],[-40,-156],[-7,-170],[30,-157],[63,-128],[67,-14],[40,-41],[12,-12],[24,-93],[5,-118],[-19,-126]],'#a78598',plum,4);
    line(c,[[-18,-159],[20,-141],[43,-97],[39,-53]],'#ebc2af',6);
    pane(c,-62,-27,124,21,oak,brass);
    jewel(c,0,-24,8,brass);
  }else if(id==='shelves'){
    volumes(c,-72,-147,144,139,oak,brass);
    poly(c,[[-76,-143],[0,-171],[76,-143]],mahogany,ink,4);
    lozenge(c,0,-154,13,10,gold);
    striped(c,[[12,-3],[39,-127]],8,copper,brass);
    striped(c,[[44,-3],[71,-127]],8,copper,brass);
    for(let i=0;i<6;i++)line(c,[[15+i*4,-16-18*i],[46+i*4,-16-18*i]],peach,5);
  }else if(id==='chair'||id==='seat')armchair(c,id==='seat'?plum:wine,oak);
  else if(id==='urn'||id==='vase')urn(c,id==='urn'?teal:plum,brass);
  else if(id==='lamp'||id==='candles'){
    pane(c,-54,-21,108,18,oak,brass);
    for(const i of [-1,0,1]){
      const y=i===0?-72:-42;
      striped(c,[[0,-27],[i*50,-35],[i*50,y]],9,brass,gold);
      candle(c,i*50,y,id==='lamp'?58:39);
    }
  }else if(id==='chapel'){
    poly(c,[[-69,-4],[-69,-87],[0,-168],[69,-87],[69,-4]],'#604555',ink,4);
    line(c,[[-76,-85],[0,-172],[76,-85]],brass,9);
    door(c,0,-5,brass,18,32,true);
    for(const d of sides)windowPane(c,d*49,-42,true);
    jewel(c,0,-106,24,violet);
    for(let i=0;i<8;i++)at(c,0,-106,()=>{c.rotate(i*TAU/8);rect(c,-2,0,4,22,brass);});
  }else if(id==='clock'){
    planks(c,-44,-138,88,126,oak,mahogany);
    glass(c,-22,-76,44,56,coal);
    line(c,[[0,-76],[8,-35]],gold,4);
    jewel(c,8,-36,12,brass);
    oval(c,0,-115,46,46,cream,oak,9);
    for(let i=0;i<12;i++)at(c,0,-115,()=>{c.rotate(i*TAU/12);rect(c,-2,-37,4,8,ink);});
    line(c,[[-19,-134],[0,-115],[15,-140]],ink,5);
    pane(c,-56,-19,112,16,oak,brass);
  }else if(id==='bed'){
    planks(c,-73,-111,146,97,oak,brass);
    for(const d of sides){
      pipe(c,d*66-9,-149,18,137,oak,brass);
      jewel(c,d*66,-144,11,gold);
      cushion(c,d*29-26,-99,52,27,'#dca585');
    }
    cushion(c,-69,-75,138,68,wine);
    pane(c,-74,-22,148,19,mahogany,brass);
  }else if(id==='plan'){
    pane(c,-56,-43,112,37,oak,brass);
    planBoard(c,-73,-119,146,103,teal);
  }else{
    if(id==='book')volumes(c,-64,-99,128,90,oak,brass);
    else for(const [x,y,a] of [[-31,-62,-.3],[27,-70,.21],[1,-42,.06]])planLeaf(c,x,y,a);
  }
}

function keyStone(c,x,y,w,h,tint,light){
  pane(c,x,y,w,h,tint,light);
  const n=Math.max(1,Math.floor(w/31)),dx=w/n;
  for(let i=0;i<n;i++)at(c,x+i*dx+dx*.5,y+h/2,()=>{
    line(c,[[-dx*.43,h*.21],[-dx*.24,h*.21],[-dx*.24,-h*.21],[dx*.22,-h*.21],[dx*.22,h*.21],[0,h*.21],[0,0]],'#482b34',3);
  });
}
function temple(c,id,calibrated){
  const jade='#259787', stoneFace='#af7946',deep='#6e4235',sand='#f8c56d';
  if(id==='sphere'){
    keyStone(c,-77,-31,154,26,stoneFace,sand);
    pane(c,-56,-49,112,18,deep,sand);
    for(const d of sides) {
      keyStone(c,d*56-14,-78,28,47,stoneFace,sand);
      gem(c,d*55,-83,9,16,cyan);
    }
    oval(c,0,-103,63,64,deep,ink,5);
    oval(c,-3,-109,58,56,'#ac6638');
    oval(c,-9,-118,46,42,'#d49349');
    oval(c,-18,-130,26,21,'#efc36c');
    for(let i=0;i<12;i++)at(c,0,-103,()=>{
      c.rotate(i*TAU/12);
      line(c,[[-7,-55],[9,-55],[9,-47],[-6,-47],[-6,-42]],deep,3.8);
      rect(c,-3,-55,4,5,sand);
    });
    oval(c,0,-103,36,36,jade,deep,6);
    for(let i=0;i<6;i++)at(c,0,-103,()=>{
      c.rotate(i*TAU/6);lozenge(c,0,-26,5,7,sand,ink,1.3);
    });
    gem(c,0,-103,14,21,cyan);
    flare(c,-32,-137,13);
    for(const d of sides)line(c,[[d*20,-18],[d*11,-18],[d*11,-8]],cyan,4);
  }else if(id==='glyph'||id==='idol'){
    const tall=id==='glyph';
    stone(c,-48,-139,96,123,deep,stoneFace);
    keyStone(c,-71,-31,142,28,stoneFace,sand);
    keyStone(c,-64,-158,128,26,stoneFace,sand);
    pane(c,-36,-127,72,93,deep,brass);
    if(tall){
      for(const d of sides){
        line(c,[[d*12,-42],[d*12,-65],[d*24,-65],[d*24,-104],[d*11,-104],[d*11,-119]],cyan,6);
        jewel(c,d*12,-46,6,cyan);
      }
      gem(c,0,-87,13,22,calibrated?mint:sand);
    }else{
      for(const i of [0,1,2])lozenge(c,0,-111+i*31,24,16,jade,sand,3);
    }
  }else if(id==='head'){
    for(let j=0;j<4;j++)pane(c,-77+j*11,-23-19*j,154-j*22,20,stoneFace,sand);
    keyStone(c,-61,-152,122,32,stoneFace,sand);
    stone(c,-52,-119,104,71,deep,stoneFace);
    for(const d of sides){
      lozenge(c,d*33,-91,23,17,deep);
      lozenge(c,d*33,-91,15,8,cyan);
      pane(c,d*59-11,-112,22,61,jade,sand);
    }
    gem(c,0,-111,12,24,jade);
    keyStone(c,-34,-74,68,31,deep,sand);
  }else if(id==='gear'){
    stone(c,-49,-124,98,116,deep,stoneFace);
    cog(c,0,-86,68,brass,jade);
    if(calibrated)line(c,[[-32,-101],[32,-71]],mint,8);
    keyStone(c,-71,-35,142,33,stoneFace,sand);
  }else if(id==='lintel'||id==='brick'){
    for(const [x,y] of [[-36,-33],[34,-33],[0,-67]])keyStone(c,x-36,y,72,30,stoneFace,sand);
    if(id==='lintel')keyStone(c,-68,-102,136,35,deep,brass);
  }else if(id==='socket'){
    keyStone(c,-69,-38,138,33,stoneFace,sand);
    pit(c,0,-47,74,brass,ink);
    oval(c,0,-49,48,20,deep,jade,5);
    oval(c,0,-43,26,11,ink);
    if(calibrated){
      oval(c,0,-72,35,35,jade,deep,5);
      oval(c,0,-72,27,27,deep,mint,4);
      gem(c,0,-72,13,19,mint);
      flare(c,-21,-95,8);
    }
  }else if(id==='bones'){
    rubble(c,deep,'#85624a','#baa679');
    for(const d of sides) {
      striped(c,[[-49,d*34-56],[52,-d*34-56]],11,cream,white);
      for(const i of sides)oval(c,i*49,-i*d*34-56,11,12,cream,ink,2);
    }
  }else{
    rubble(c,deep,'#866448','#cd9652');
    if(id==='coals')burn(c,0,-33,56);
    if(id==='stalag'||id==='crystal'||id==='jade'){
      for(const d of [-1,0,1]){
        const shade=id==='stalag'?sand:id==='jade'?mint:cyan;
        gem(c,d*43,d===0?-85:-49,24,d===0?78:45,shade);
      }
    }
  }
}

function barbell(c,x,y,scale,tint){
  at(c,x,y,()=>{
    pane(c,-71,-5,142,10,steel,white);
    for(const d of sides){
      pane(c,d*41-8,-31,16,62,tint,cream);
      pane(c,d*55-6,-23,12,46,tint,white);
    }
  },scale);
}
function sludge(c,x,y,r) {
  oval(c,x,y,r,r*.25,acid,ink,3);
  for(const [dx,dy] of [[-.61,.5],[.7,1.2],[.14,.91]]){
    jewel(c,x+dx*r,y-dy*r,r*.18,acid);
  }
  for(const i of [-.47,.15,.46]){
    const h=(i===.15?.91:.48)*r;
    rect(c,x+r*i-4,y,8,h,'#81ec43');
    oval(c,x+r*i,y+h,5,7,acid);
  }
}
function plant(c,id){
  const pink='#ec3f90',aqua='#4cccc7',navy='#3e4370';
  if(id==='club'){
    stone(c,-66,-119,132,109,'#673c73','#905397');
    glass(c,-56,-71,112,61,'#303a6d');
    for(const d of sides){
      pane(c,d*63-7,-98,14,88,pink,cream);
      rect(c,d*46-3,-66,6,51,cyan);
      line(c,[[d*41,-63],[d*32,-51],[d*41,-45]],rose,5);
    }
    for(const i of [-14,14])pane(c,i-13,-58,26,49,aqua,cyan);
    pane(c,-71,-17,142,14,navy,amethyst);
    poly(c,[[-78,-82],[-70,-132],[-35,-132],[-24,-153],[27,-153],[38,-132],[70,-132],[78,-82]],navy,ink,4);
    line(c,[[-69,-86],[-64,-126],[-24,-126],[-17,-146],[18,-146],[29,-126],[64,-126],[69,-86]],cyan,4);
    glow(c,0,-108,66,'#fa3e9961');
    barbell(c,0,-109,.84,pink);
    rect(c,-78,-85,156,6,pink);rect(c,-77,-83,153,2,white);
  }else if(id==='waste'){
    barrel(c,0,-16,67,92,teal,mint);
    hazard(c,-54,-64,108,13);
    sludge(c,0,-105,60);
    oval(c,34,-17,33,8,acid);
  }else if(id==='plant') {
    for(let i=-1;i<2;i++){
      const h=i===0?174:138;
      pipe(c,i*46-13,-h,26,h-58,slate,steel);
      rect(c,i*46-12,-h+23,24,12,scarlet);
      rect(c,i*46-12,-h+44,24,12,white);
    }
    stone(c,-73,-93,146,86,'#3f384a','#76535f');
    pane(c,-76,-96,152,13,navy,steel);
    for(let i=-1;i<2;i++)glass(c,i*43-18,-77,36,32,'#b4d534');
    hazard(c,-55,-33,115,13);
    rect(c,-56,-13,114,4,acid);
  }else if(id==='truck'){
    pane(c,-73,-106,92,78,teal,mint);
    for(let i=0;i<5;i++)rect(c,-64+i*16,-99,5,60,'#147170');
    pane(c,19,-87,52,61,pink,cream);
    glass(c,28,-80,36,26,'#416c83');
    pane(c,-79,-39,158,17,navy,steel);
    for(const d of sides)wheel(c,d*48,-23,23);
    hazard(c,-67,-61,81,12);
  }else if(id==='lock'||id==='valve'||id==='wheel'){
    const valve=id==='valve';
    for(const d of sides)strut(c,d*54-14,-125,28,116,slate,steel);
    pane(c,-69,-106,138,85,navy,steel);
    if(id==='lock') {
      for(let j=0;j<5;j++)rect(c,-58,-87+12*j,116,6,aqua);
      hazard(c,-61,-113,127,11);
    }else {
      cog(c,0,-79,59,valve?pink:brass,slate);
      jewel(c,0,-79,15,acid);
    }
  }else if(id==='hose'||id==='pipes') {
    for(let i=-1;i<2;i++){
      const x=45*i;
      striped(c,[[x,-124],[x,-31]],29,i===0?teal:slate,steel);
      oval(c,x,-38,21,23,ink,steel,5);
      if(id==='pipes')sludge(c,x,-30,18);
    }
  }else if(id==='drums'||id==='spill') {
    for(const i of [0,-1,1]){
      const x=i*47,h=i===0?126:82;
      barrel(c,x,-9,24,h-12,i===0?navy:teal,mint);
      if(id==='spill'||i===1)sludge(c,x,-h+4,23);
      hazard(c,x-19,-46,40,9);
    }
  }else if(id==='locker'){
    for(let i=-1;i<2;i++){
      const x=i*47;
      pane(c,x-23,-133,46,123,i===0?pink:aqua,cream);
      for(let j=0;j<3;j++)rect(c,x-15,-113+j*8,30,4,coal);
      rect(c,x+9,-67,6,19,steel);
    }
  }else if(id==='bench'){
    for(const d of sides)pipe(c,d*51-8,-102,16,94,slate,steel);
    cushion(c,-69,-56,138,29,pink);
    barbell(c,0,-102,1,navy);
  }else if(id==='weights'){
    for(let i=0;i<3;i++)barbell(c,0,-23-i*39,(122-i*15)/141,i===1?pink:teal);
  }else crates(c,navy,teal);
}

const artists={
  [mars]:marsWorks,[goldShip]:probability,[cellar]:hotel,[vault]:training,[moon]:hangar,
  [museum]:gallery,[paris]:trolley,[manor]:chambers,[pehua]:temple,[gym]:plant
};
function threshold(c,world,open) {
  const [,face,edge,road,light,trim]=palettes[world],tint=open?trim:scarlet;
  for(const d of sides){
    const x=d*66;
    pane(c,x-14,-78,28,69,road,light);
    pane(c,x-17,-27,34,21,face,light);
    if(world===mars)cog(c,x,-79,19,brass,coal);
    else if(world===goldShip)porcelain(c,x-13,-91,26,26);
    else if(world===cellar)sconce(c,x,-81,edge,scarlet);
    else if(world===vault)iris(c,x,-72,21,'#fdac36');
    else if(world===moon)pipe(c,x-12,-116,24,51,slate,steel);
    else if(world===museum)pumpkin(c,x,-55,23);
    else if(world===paris){
      poly(c,[[x-18,-58],[x,-115],[x+18,-58]],'#f07234',ink,4);
      rect(c,x-9,-88,18,8,white);
    }else if(world===manor)candle(c,x,-72,28);
    else if(world===pehua)gem(c,x,-86,17,27,mint);
    else{
      pane(c,x-21,-94,42,37,teal,mint);
      hazard(c,x-18,-87,38,10);
    }
    jewel(c,x,-53,9,tint);
    if(open)line(c,[[x,-40],[x,-30]],trim,6);
  }
  if(open){
    for(const y of [-27,-9])line(c,[[-32,y],[0,y-11],[32,y]],trim,6);
  }else{
    if(world===manor||world===museum){
      for(const d of sides)striped(c,[[d*61,-49],[d*44,-33],[0,-19]],9,wine,brass);
    }else if(world===pehua)keyStone(c,-56,-49,112,35,brass,gold);
    else{
      pane(c,-56,-51,112,29,face,light);
      hazard(c,-54,-46,108,14);
    }
    jewel(c,0,-36,20,tint);
    rect(c,-12,-39,24,7,white);
  }
}
function paint(c,b,world,calibrated){
  c.lineJoin='round';
  c.scale(b.w/160,b.id==='pass'?1:Math.min(1.29,b.h/120));
  oval(c,0,-7,79,14,'#170e2f5c');
  if(b.id==='pass')threshold(c,world,b.opened);
  else artists[world](c,b.id,calibrated);
}

const layers=new WeakMap();
function prop(c,room,b,time,{player,calibrated}={}) {
  const world=room.universe,base=b.y+b.h/2,center=Math.ceil(b.w/2)+65;
  c.save();
  c.translate(b.x,base+FOOT);
  if(player&&player.y<base&&player.y>base-252&&Math.abs(player.x-b.x)<=b.w/2+17)c.globalAlpha*=.39;
  if(player&&c.canvas?.ownerDocument) {
    let store=layers.get(c);
    if(store?.world!==world){store={world,tiles:new Map()};layers.set(c,store);}
    const key=b.id+(b.opened?'-open':'')+(calibrated?'-on':'');
    let tile=store.tiles.get(key);
    if(!tile){
      tile=c.canvas.ownerDocument.createElement('canvas');
      tile.width=2*center;tile.height=342;
      const brush=tile.getContext('2d');
      brush.translate(center,297);paint(brush,b,world,calibrated);
      store.tiles.set(key,tile);
    }
    c.drawImage(tile,-center,-297);
  }else paint(c,b,world,calibrated);
  c.restore();
}

function air(c,room,layout,time,{reducedMotion=false}={}){
  const world=room.universe,t=reducedMotion?0:time;
  c.save();
  c.translate(0,FOOT);
  if(world===vault) {
    for(const [x,y,a] of [[1162,436,1.3],[218,102,.64],[1507,388,1.91]])at(c,x,y,()=>{
      c.rotate(a+Math.sin(.92*t)*.46);
      poly(c,[[0,0],[316,-78],[316,78]],'#ffac3a21',null);
      for(const d of sides)line(c,[[0,0],[316,78*d]],'#ffae395d',2);
    });
  }
  for(let i=0;i<42;i++){
    const a=1.36*i+t*.7, wave=Math.sin(a);
    const x=65+i*193%1630+22*wave,y=1010-(i*87+t*(18+i%4*6))%930,r=5+3*Math.cos(a);
    if(world===mars){
      const dx=70+(i*279+t*(53+i%5*21))%1560,dy=60+i*113%930;
      line(c,[[dx,dy],[dx+12*r,dy-9]],'#ffbb5d6e',3);
      rect(c,dx+12*r,dy-12,7,5,'#ffb445bf');
    }else if(world===goldShip)flare(c,x,y,r,i%4?cream:cyan);
    else if(world===cellar){
      rect(c,x,y,2,3,'#cef49887');
      if(i<8)oval(c,x,y,73+24*wave,27,'#30193619');
    }else if(world===vault)line(c,[[x,y],[x+3,y-17-r]],'#8ae8ff55',2);
    else if(world===moon){
      const dy=1042-(i*93+t*36)%938;
      if(i<16)rect(c,811+i%2*98,dy,5,14,'#dcfffdb1');
      else flare(c,x,y,r,'#bed2ff76');
    }else if(world===museum)flare(c,x,y,r,'#ffd77fb5');
    else if(world===paris){
      const dx=120+((i*129+t*25)%1500)+25*wave;
      line(c,[[dx,y+r],[dx+4,y]],'#f86229bc',4);rect(c,dx+3,y,3,3,gold);
    }else if(world===manor){
      rect(c,x,y,r*.54,3,'#ffcb87a0');
      if(i<8)oval(c,x,y,54+23*wave,18,'#d59cc720');
    }else if(world===pehua){
      oval(c,x,y,r,r,'#59ffd619');
      oval(c,x,y,2,2,mint);
    }else{
      oval(c,x,y,r,r,'#d6ff5921','#dfff9f9e',1.8);
      oval(c,x-r*.28,y-r*.27,1.3,1.3,white);
    }
  }
  c.restore();
}

const district=(plan,brief,sprites)=>({plan,ground,air,prop,sprites,brief});
export default {
  [mars]:district(mine,
    'À Shining Canyon deux voies ferrées bordent une fissure rouge aux strates apparentes et se rejoignent en épingle au levant. Emprunter les passerelles diagonales sous le quai, entre le wagon vide et la trémie, ou remonter par les machines du haut.',{
    depot:'Quai martien. Deux fermes métalliques rouillées portent un auvent de tôles inclinées. Abriter un guichet à deux vitres bleues, une enseigne à trois feux et un nez de quai rayé noir et jaune.',
    tipper:'Wagon de retour. Benne vide à gorge noire, trois nervures verticales couleur brique et deux roues d’acier usées. Souligner le bord de cuivre clair.',
    hopper:'Trémie de minerai. Suspendre un entonnoir cannelé rouge entre deux montants treillissés. Poser quelques pierres sous la bouche d’acier et un voyant au sommet.',
    pass:'Aiguille du quai. Potelets à engrenages cuivre. En position fermée, traverse jaune et noire à disque rouge. En position ouverte, dégager la voie entre deux chevrons dorés.',
    ore:'Gisement de surface. Amoncellement de blocs roux aux pans vifs et trois inclusions de cristal orange, haut éclat sur le pan gauche.',
    brace:'Contreventement. Grande croix rousse entre deux poteaux d’acier ocre, linteau de traverse éclairci sur le chant supérieur.',
    stones:'Pierrier des crêtes. Blocs de grès en deux rangs, dessus couleur pêche et fissures rouges dans des faces plus sombres.',
    motor:'Moteur du treuil. Deux grandes roues dentées en contact sur un carter d’acier rouge, moyeux de bronze puis de rouille.',
    slag:'Mâchefer. Trois lames de roche déchiquetée sortant d’un talus de gravats. Fines stries orangées au pied des pointes.',
    bunker:'Refuge du personnel. Pavillon maçonné rouge sous toit plat, entrée ferrée entre deux vitres allumées. Conduit d’air court et bande de danger sur la corniche.',
    pump:'Pompe du canyon. Bielle centrale captive sous une grosse roue de cuivre, dans un portique à poutrelles ajourées ocre.',
    crate:'Fret de retour. Pyramide de deux caisses rousses et d’une caisse d’acier, couvercles à six planches et croisillons clairs.',
    tank:'Collecteur du quai. Cuve courte de tôle rouge à ouverture sombre, conduite argentée sur le flanc gauche et ruban strié sur la panse.',
    load:'Wagon chargé. Benne de mine tronquée montée sur deux roues de fonte. Faire dépasser du rebord jaune trois blocs massifs de minerai rouge.',
    teeth:'Dents du canyon. Escarpement en dents de scie sur blocs fissurés. Pointe sombre plus haute au centre et contours éclairés par la poussière.'
  }),
  [goldShip]:district(bridge,
    'Sur la passerelle du Cœur en Or, les coursives blanc bleuté dessinent deux éventails reliés à des disques lumineux au-dessus des étoiles. Viser les anneaux croisés de la console, entre une arche elliptique et la carte des orbites.',{
    odds:'Console d’improbabilité. Orbe rose au croisement de trois orbites en or. Deux bras de porcelaine à voyants turquoise l’encadrent, au-dessus d’un clavier arrondi à écran bleu nuit.',
    portal:'Porte stellaire. Grande ellipse verticale habillée d’une coque blanche bordée de bleu. Six anneaux turquoise et violet se resserrent sur une étoile au fond du seuil.',
    chart:'Carte des orbites. Sur un large écran nuit, croiser trois ellipses à petits satellites turquoise autour d’un soleil ambré. Socle blanc à bouts arrondis.',
    pass:'Sélecteur de coursive. Deux montants à capuchon de porcelaine. Si fermé, barre rayée et feu rouge. Si ouvert, témoins et chevrons or sur le plancher.',
    dial:'Cadran des écarts. Monture circulaire blanche, fond indigo à neuf repères crème et aiguille rose oblique sur un pivot doré.',
    puck:'Clavier galet. Empiler deux plateaux de porcelaine aux bords arrondis. Rang de cinq touches convexes bleues avec touche rubis au milieu.',
    radio:'Récepteur spatial. Parabole blanche inclinée à gauche, face interne indigo et tête du récepteur rouge sur un montant bleu clair.',
    sun:'Soleil de poche. Sphère dorée à reflet blanc sur un double socle de céramique, traversée par un mince anneau à satellite.',
    antenna:'Antenne orbitale. Tout en haut du mât, trois bobines elliptiques cyan et or qui s’élargissent en descendant. Pied oblong blanc.',
    lift:'Ascenseur ovale. Deux vantaux bleutés dans une double coque blanche et bleu nuit. Petits voyants d’or et seuil en capsule.',
    engine:'Moteur de coursive. Haut cylindre bleu gris à hublot rond cerclé de blanc. Trois anneaux turquoise concentriques au cœur de la tuyère.',
    dish:'Collecteur de signaux. Coupe ovale bleu pâle basculée vers la droite, miroir creux bleu nuit, tige jaune et capteur rose.',
    cup:'Tasse de quart. Tasse ivoire sur soucoupe allongée, anse à droite, thé roux jusqu’au bord et étoile cyan sur fond indigo.',
    bar:'Distributeur de cabine. Trois flacons rectangulaires turquoise, violet et rose à capsules de cuivre, posés sur une tablette blanche.',
    comet:'Maquette de comète. Noyau violet traversé par un anneau oblique, double queue pointue de métal blanc tournée vers la droite.',
    pod:'Caissette de transit. Capot transparent vert lagon à trois brides de porcelaine blanche sur une base basse à fente sombre.'
  }),
  [cellar]:district(basement,
    'Le sous-sol de l’Abaddon traverse deux couloirs décalés. Depuis les dalles fêlées et les conduites du fond, lire les plans opposés de part et d’autre de l’escalier. Les lampes écarlates signalent le palier depuis le passage de service.',{
    steps:'Escalier de l’hôtel. Dix marches de bois à tapis cramoisi se resserrent en montant vers une cage sans lumière. Deux rampes cuivrées, deux lampes rouges et un point lumineux tout en haut.',
    plan:'Plan du couloir ouest. Cadre de planches brunes et feuille ivoire avec pièces noires, trajet rouge en escalier, flèche claire pointant à gauche.',
    exit:'Plan de l’issue est. Sur un panneau bordeaux, inverser le plan des pièces et suivre un trait turquoise. Une flèche sur fond vert oriente à droite.',
    pass:'Barrière du palier. Deux lampes rouges à cage de métal sur potelets. En travers, traverse striée à témoin rouge. Une fois ouverte, deux chevrons ambre apparaissent sur la moquette.',
    closet:'Placard d’entretien. Deux portes de bois sombre striées de lattes, boutons ronds couleur laiton autour d’une profonde fente noire.',
    boiler:'Chaudière ancienne. Corps cylindrique brun serti de tuyaux bleutés et d’un col de métal. Grande vanne dorée au milieu du fût.',
    trunk:'Malle des réserves. Planches brunes sous deux sangles de laiton, poignée noire et verrou carré à entrée de clé circulaire.',
    seat:'Fauteuil de l’étage. Deux accoudoirs massifs en bois, garniture vieux rose, capitons brillants et pieds courts en retrait.',
    chair:'Fauteuil du sous-sol. Assise épaisse et dossier grenat à boutons dorés entre deux accoudoirs roulés brun sombre.',
    vent:'Bouche de ventilation. Sept lamelles d’acier anthracite sur un coffrage vertical riveté, souligner chaque arête de gris froid.',
    reel:'Projecteur oublié. Deux grandes bobines d’argent ajourées sur un caisson de métal bleui. Une lentille rouge proéminente vise le couloir.',
    boxes:'Réserve de caisses. Deux caisses couleur cuivre et une autre plus sombre. Barrer les six lattes avec des renforts croisés.',
    pump:'Pompe du sous-sol. Vanne crantée rouge sur réservoir brun et deux conduits latéraux argentés qui émergent au-dessus du fût.',
    chest:'Coffre des accessoires. Volume bas en planches ajourées de rainures, double ferrure dorée et grosse serrure noire sur le devant.',
    fuse:'Tableau électrique. Quatre petites fenêtres en deux rangs sur panneau bleu gris, trois circuits ambre et un rouge. Câble détaché à gauche.'
  }),
  [vault]:district(exercise,
    'Le parcours de The Vault s’enroule autour de deux rangées de panneaux sur rails. Passer par le coude en U sous la cible orange, puis longer les cloisons au bord des faisceaux de surveillance ou rejoindre la passerelle arrière.',{
    range:'Galerie d’exercice. Embrasure octogonale blindée, quatre cadres de tir en perspective et cible orange à centre rouge suspendue face au joueur. Repères turquoise sur les deux montants.',
    armour:'Cloisons mobiles. Deux plaques balistiques décalées en hauteur sur patins d’acier. Témoin cyan sur la haute, orange sur la basse, bandes de danger à la base.',
    scan:'Capteur de passage. Diaphragme mécanique à lentille orange projetant un éventail lumineux sur son socle. Coffrage acier bleu et pied à vérin.',
    pass:'Verrou de la galerie. Deux objectifs orange sur bornes courtes. Fermé, faire traverser la ligne par une lisse rayée à signal rouge. Ouvert, afficher les repères orange au sol.',
    wall:'Mur de sécurité. Panneaux de protection jumelés à quatre boulons, noyau sombre, deux veilleuses rectangulaires et patins jaunes striés.',
    cam:'Caméra haute. Objectif bleu lagon décentré à droite au milieu de huit lames de diaphragme. Large tête à témoin vertical sur pied d’acier.',
    crates:'Casiers d’épreuve. Lot de deux caisses acier bleu sous une autre orange vif, lattes de renfort et barres croisées apparentes.',
    reserve:'Casiers de réserve. Pyramide de conteneurs en métal sombre à croisillons pâles, raidisseurs sur les chants et reflets en haut.',
    panel:'Pupitre de contrôle. Large moniteur bleu nuit à lignes orange en retrait. Trois commutateurs ronds rouge, cyan, rouge à droite.',
    gun:'Banc de tir. Équipement posé sur pivot télescopique à deux épais cylindres gris parallèles et voyant carré orange au centre.',
    blocks:'Bouclier du virage. Deux blocs blindés identiques, plaques en retrait boulonnées, barrettes cyan et ambre, base en acier poli.',
    vent:'Ventilateur de service. Rotor sombre à huit pales derrière cinq lamelles noires horizontales, châssis d’acier bleui.',
    fins:'Balises d’épreuve. Trois étuis gris verticaux aux manchons épais, fente orange à travers chaque vitre sur un socle unique.',
    cells:'Cellules de puissance. Trois cartouches d’acier à fenêtres rectangulaires cyan, attaches argentées et patin de métal bleu.',
    lift:'Ascenseur de la galerie. Trois grands chevrons turquoise entre des mâts triangulés. Marquer le bord de plateforme de bandes de danger.',
    wall2:'Paroi de retour. Cloison double avec section gauche rehaussée, noyau de métal sombre à boulons clairs et rainure lumineuse.'
  }),
  [moon]:district(lunar,
    'Les deux quais de la base lunaire se courbent autour du rail de lancement. Des feux bleus remontent vers le hangar entre le dôme côtelé et la grande parabole, sur un relief de petits cratères gris.',{
    sled:'Hangar de lancement. Fusée blanche au nez rouge sur chariot, grande verrière ronde bleue et ailerons triangulaires entre deux poutrelles à feux cyan.',
    dome:'Dôme du quai. Demi-sphère d’acier nervurée, rubans cyan et antenne à voyant rouge. Deux grandes vitres sur le soubassement.',
    dish:'Parabole. Large disque argenté oblique à intérieur bleu sombre. Trois bras rejoignent le récepteur turquoise.',
    pass:'Portique de raccordement. Deux colonnes coiffées de pistons. Lisse rayée à signal rouge si fermé, chevrons cyan si ouvert.',
    fuel:'Réserve de carburant. Trois fûts gris à bandeaux rouges soulignés de blanc. Réservoir central plus haut.',
    rock:'Roche lunaire. Cinq blocs gris anthracite fissurés aux faces supérieures claires, ombre bleutée sous les saillies.',
    shuttle:'Navette de service. Ailes delta en tôle grise à bandes rouges autour d’une cabine blanche à hublot bleu.',
    sliver:'Éclat lunaire. Grand cristal cyan à facettes et liserés blancs au milieu de débris de basalte bleuté.',
    beacon:'Balise de bord. Mât triangulé à tête rouge encadré par deux bras grêles à lampes turquoise.',
    shack:'Relais radar. Petit bâtiment de blocs bleus à porte grillagée, parabole inclinée sur toit plat et deux témoins clairs.',
    crate:'Caisses du cratère. Trois caisses de tôle grise aux couvercles à six lames sous renforts croisés.',
    battery:'Batteries. Trois cellules cylindriques grises à cartouche bleu marqué d’une bande blanche, bouchons ovales.',
    ore:'Roche métallifère. Amas anguleux de basalte à trois cristaux bleu acier sur la face avant.',
    vent:'Turbine. Caisson bas gris perle et rotor à huit pales sombres convergeant vers un moyeu bleu lumineux.',
    tools:'Râtelier à outils. Trois étuis gris clair surgissent d’un bac d’acier bleu à rebord poli.',
    coil:'Bobine d’alimentation. Six spires turquoise elliptiques autour d’un noyau d’acier à cerclage double.'
  }),
  [museum]:district(nocturne,
    'La mezzanine du musée de Jersey City domine une galerie nocturne en éventail. Trois faisceaux relient les vitrines au sol étoilé. Le fossile en spirale se détache entre le papillon violet et le trio de luminaires.',{
    skeleton:'Vitrine du fossile. Coquille en spirale à côtes ivoire et trace d’osselets sur velours violet. Fronton orné d’un diamant doré au-dessus du verre.',
    moth:'Vitrine du papillon. Ailes indigo et mauves déployées, taches rondes turquoise et losanges rouges sur fond nuit entre deux montants dorés.',
    lamp:'Lampes de veille. Trois lampes à abat-jour orangé sur pied de laiton, lumière chaude, celle du milieu nettement plus haute.',
    pass:'Cordon du musée. Deux citrouilles coiffent les supports. En fermeture, corde rouge à médaillon d’arrêt. Ouvert, chevrons or entre les bornes.',
    canvas:'Paysage de nuit. Toile encadrée de colonnes dorées avec deux montagnes mauves sous une lune couleur miel.',
    gourd:'Courges du seuil. Trois citrouilles en pyramide, côtes orange soulignées d’or et courtes queues vertes torsadées.',
    books:'Catalogue. Trois rayons de reliures pourpres, turquoise et ocre aux dos dorés, étagère en bois violet.',
    coin:'Monnaie rare. Grand disque d’or à étoile blanche au centre du verre sur un fond de velours prune.',
    quartz:'Collection de quartz. Trois cristaux turquoise étagés sur socle bordeaux, vitrine à colonnettes dorées.',
    arch:'Porte des réserves. Maçonnerie mauve à porte grillagée en plein cintre sous un joyau abricot. Deux lanternes à cage dorée.',
    urn:'Vase de collection. Urne à deux anses violette soulignée de bandeaux or et d’un grand losange central.',
    pumpkin:'Citrouilles du vestibule. Trois grosses courges d’Halloween aux quartiers brillants sous une applique ambrée.',
    mask:'Loup de bal. Masque pointu doré à deux ouvertures violettes en losange sur un présentoir prune.',
    rope:'Corde de visite. Velours rouge en arc entre deux fines bornes de laiton à pommeaux ronds.',
    plume:'Plume de collection. Longue tige oblique rehaussée de six barbes turquoise et mauves sous verre.',
    ticket:'Billetterie. Guichet bleu à barreaux et tablette d’or dans un mur de pierre mauve, cabochon orange au fronton.'
  }),
  [paris]:district(boulevard,
    'Deux trottoirs longent la rue des décombres. Passer sous la verrière en flammes entre café et bus ou traverser les gravats par les deux boulevards diagonaux aux passages zébrés.',{
    arcade:'Galerie marchande. Voûte sombre entre piliers de pierre blonde et fenêtres allumées. Verrière à nervures pâles éventrée par deux gerbes de feu.',
    cafe:'Café incendié. Toit d’ardoise et trois fenêtres au-dessus du store déchiré rouge et crème. Feu sur le flanc droit.',
    bus:'Bus calciné. Grande vitre fissurée et toit en feu, carrosserie turquoise noircie, grille métallique et deux phares jaunes.',
    pass:'Barrage de rue. Deux cônes orange à bande blanche. Barre jaune et noire au disque rouge si fermé, flèches orange au sol si ouvert.',
    lamp:'Réverbère. Deux lanternes dorées sur bras en fonte fourchus avec hampe noire à bagues d’acier.',
    debris:'Décombres en feu. Flammes orange à cœur jaune surgissant de cinq blocs de brique aux flancs noircis.',
    barrel:'Brasier. Bidon rouge ouvert à arceaux clairs avec trois hautes flammes soulignées de braises.',
    sign:'Panneau de déviation. Plaque verte inclinée à flèche ivoire vers la droite sur fût métallique.',
    chute:'Charpente effondrée. Deux poutres d’acier croisées aux arêtes argentées sur un amas de pierres rousses.',
    house:'Immeuble en feu. Deux rangs de fenêtres à croisillons, façade lézardée et flammes sur tout le toit.',
    hydrant:'Borne incendie. Fût rouge à bouchon bleu coiffé d’une traverse portant une vanne ronde écarlate.',
    pile:'Talus de gravats. Pierres éclatées aux arêtes roses, gerbe de braises orange au milieu des blocs.',
    stop:'Sens interdit. Large disque rouge penché à bande blanche sur poteau de métal noirci.',
    car:'Épave de voiture. Berline rouge vue de face, pare-brise éclaté et capot surmonté de flammes.',
    cone:'Cônes de balisage. Paire de cônes orange vif à large bande crème sur deux patins rectangulaires.',
    brick:'Briques éparses. Deux briques intactes aux arêtes éclaircies sur éclats de maçonnerie noircie.'
  }),
  [manor]:district(search,
    'Le double couloir du manoir Carnovasch distribue les pièces de part et d’autre d’un parquet à rosaces. Remonter le tapis jusqu’à la cheminée, repérer le miroir voilé puis poursuivre vers la chapelle derrière la bibliothèque.',{
    mantel:'Cheminée de la bibliothèque. Foyer rouge sous un arc de pierre et une tablette à deux chandelles. Au-dessus, encadrer un losange rubis dans un médaillon d’or.',
    mirror:'Miroir voilé. Grande glace ovale bleu ardoise cerclée d’or. Voile lilas sur le tiers droit avec de longs plis jusqu’au pied d’acajou.',
    shelves:'Bibliothèque du manoir. Trois rayons de reliures bigarrées sous un fronton triangulaire. Échelle de bois blond en oblique sur la droite.',
    pass:'Cordon du salon. Bornes coiffées de chandelles. Corde de velours à signal rouge en travers si fermé, chevrons dorés entre les cierges si ouvert.',
    chair:'Fauteuil du vestibule. Dossier haut capitonné grenat, larges accoudoirs aux rouleaux épais sur pieds d’acajou.',
    urn:'Urne du vestibule. Panse bleu sarcelle à deux grandes anses or et bandeau à motif de losange.',
    book:'Bibliothèque basse. Trois rangs de livres reliés en cuir vert, or et violet dans un petit meuble brun.',
    lamp:'Chandelier du palier. Trois bougies d’ivoire très hautes sur base laiton à branches évasées. Flammes aux reflets ambrés.',
    vase:'Vase de la chapelle. Urne sombre violette à double anse cerclée de laiton, large col et pied évasé.',
    chapel:'Chapelle. Pignon pointu à liseré de bronze, rosace mauve à huit branches et grille en plein cintre entre deux vitraux dorés.',
    clock:'Pendule du hall. Longue caisse de bois rayée, balancier doré sous verre, grand cadran crème à douze bâtons sombres.',
    bed:'Lit à montants. Deux grands piliers tournés à boutons de laiton, tête en lattes sombres, oreillers roses et couverture lie-de-vin.',
    papers:'Liasses de recherches. Trois feuilles jaunies à lignes brunes, posées de travers et débordant les unes sur les autres.',
    seat:'Fauteuil du salon sud. Deux coussins de velours couleur prune et boiseries brunes à boutons dorés.',
    plan:'Plan du manoir. Feuille ocre encadrée de noyer sur socle large. Cloisons en noir et trajet turquoise entre les pièces.',
    candles:'Chandelles du fond. Trois cierges courts décalés en hauteur sur bras de laiton clair, petits halos jaune pâle.'
  }),
  [pehua]:district(descent,
    'Les grottes de Pehua s’ouvrent autour d’une rampe en lacets creusée dans la pierre. Trois logements cerclés de jade descendent de la sphère jusqu’au bassin. Les galeries latérales rejoignent la crête au-dessus de la rivière.',{
    sphere:'Sphère de la rampe. Grande boule de bronze à reflet miel et couronne de douze grecques gravées. Sertir son moyeu de jade et de cristal bleu. Socle à deux pointes turquoise.',
    glyph:'Stèle de la rivière. Haute pierre blonde ornée de deux lignes de jade coudées autour d’une gemme dorée entre frises en méandre.',
    head:'Porte à degrés. Bloc sculpté sur quatre marches, deux enchâssements en losange cyan et colonnettes vertes sous un linteau gravé.',
    pass:'Verrou de la galerie. Deux cristaux de jade sur bornes en pierre. En fermeture, dalle à méandres et sceau rouge. Ouvert, chevrons vert clair sur la rampe.',
    crystal:'Veine de cristal. Trois pointes turquoise à facettes argentées émergent de l’ocre sombre. Pointe médiane très haute.',
    lintel:'Linteau tombé. Trois blocs de pierre couleur miel aux méandres sombres alignés sous une poutre gravée.',
    jade:'Filon de jade. Grand éclat vert menthe entre deux prismes plus courts, enchâssé dans un amas rocheux brun.',
    idol:'Stèle des trois pierres. Trois losanges de jade enchâssés verticalement sur pierre rousse à chapiteau et base sculptés.',
    gear:'Volant du passage. Roue de cuivre à cœur turquoise et moyeu doré devant un mur de pierre à socle gravé.',
    bones:'Ossements de la galerie. Deux longs os blanchis aux extrémités rondes croisés sur des blocs de calcaire.',
    coals:'Brasier de la rivière. Foyer à trois longues langues rouges et jaunes entre des pierres d’ocre fissurées.',
    stones:'Pierres du bassin. Éboulis compact de cinq blocs à flancs terre d’ombre et éclats de lumière blonde sur les pans supérieurs.',
    brick:'Degrés gravés. Deux lits de blocs rectangulaires décalés, tranches supérieures blondes et motifs en grecque en retrait.',
    socket:'Cuvette de rechange. Dépression circulaire bordée de bronze et de pierre verte sur un socle à frise brune.',
    stalag:'Aiguilles de calcaire. Trois arêtes de pierre jaune translucide en gradins au-dessus d’un socle de roche brune.'
  }),
  [gym]:district(industry,
    'À Tromaville, la passerelle du canal vert relie le club de sport à la cour des livraisons. Suivre les grilles bordées de jaune depuis les vestiaires jusqu’à l’haltère rose, entre la cuve qui déborde et les trois cheminées.',{
    club:'Club de sport. Façade indigo à porte vitrée turquoise et grand haltère rose lumineux sur un fronton à contour cyan. Filet de néon au-dessus des vitrines.',
    waste:'Cuve de déchets. Gros cylindre de tôle bleu canard à bandes de danger. Liquide vert vif débordant en trois longues coulées jusqu’au sol.',
    plant:'Usine du canal. Trois cheminées d’acier à larges anneaux rouges et blancs dont celle du milieu plus haute. Vitres jaune acide sur mur de brique noircie.',
    pass:'Écluse du canal. Montants à tête verte et ruban de danger. Fermée, ajouter une barre jaune rayée et un disque rouge. Ouverte, deux flèches citron entre les piliers.',
    lock:'Vanne du canal. Cinq volets turquoise encadrés de deux grosses poutres métalliques ajourées sous une ligne de danger.',
    wheel:'Volant de l’écluse. Large couronne dentée en cuivre et moyeu vert fluorescent sur un carter d’acier indigo.',
    crate:'Caisses de livraison. Deux caisses de métal indigo et une troisième bleu canard. Grandes traverses croisées à bords clairs.',
    hose:'Raccords du canal. Trois tuyaux de métal terminés par des bouches rondes noires, corps vert sombre au milieu.',
    spill:'Fûts débordants. Trois barils vert foncé et bleu nuit de hauteurs différentes. Faire couler la mousse jaune vif sur leurs parois.',
    truck:'Camion de livraison. Cabine rose à vitre bleutée à droite, caisse nervurée turquoise portant des bandes de danger et deux roues de caoutchouc.',
    pipes:'Rejets de l’usine. Trois conduites métalliques épaisses à bouches d’ombre déversant des filets de liquide fluorescent.',
    drums:'Fûts du dépôt. Trois bidons vert canard et indigo sanglés de jaune et de noir, écume acide sur celui de droite.',
    bench:'Banc de musculation. Assise matelassée rose entre deux montants gris acier qui portent une barre aux disques indigo.',
    weights:'Haltères du gymnase. Trois barres d’acier superposées, de longueurs décroissantes, avec disques turquoise et rose aux extrémités.',
    locker:'Vestiaires. Trois portes de casier hautes à triples fentes noires, porte rose au milieu des deux panneaux turquoise.',
    valve:'Volant du déversoir. Grande roue dentée rose à moyeu vert lumineux, deux supports de charpente bleus dans le dos.'
  })
};
