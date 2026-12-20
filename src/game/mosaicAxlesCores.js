// Eight districts built in miniature. Coordinates are walking centres. The
// bottles, clockwork, stage flats and cutaway cliffs have independent pivots.
import { TAU, cream, gold, ink, rect, line, poly, oval, at, flag, floor } from './mosaicFacadeBrushes.js';
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';

const beach='Cool Spot', track='Happy Wheels', paper='Rock of Ages', shop='Small Soldiers';
const forest='Super Meat Boy', table='Toy Soldiers', highway='Twisted Metal', chalk='Worms';
const mass=(id,...dimensions)=>block(id,'stacks',...dimensions);
const low=(id,...dimensions)=>block(id,'plinth',...dimensions);
const tower=(id,...dimensions)=>block(id,'tower',...dimensions);
const gate=(x,y,w=100)=>block('pass','gate',x,y,w,42);
const race=(world,road,...steps)=>run(...STREET_ROUTES[world].slice(3),...steps.map(i=>road[i]));

// Walk out on three narrow piers, then cross back along the southern tideline.
function shell() {
  const floats=[[79,272],[219,243],[381,96],[552,138],[710,247],[901,247],[1121,103],[1377,115],[1588,245],[1740,245]];
  return {
    landmarks:[
      mass('flasks',831,435,330,150), tower('balloons',493,433,133,126),
      tower('kiosk',1205,427,150,152), low('crabpot',229,444,96,121),
      tower('umbrella',1512,443,219,145), low('cone',1607,663,93,105),
      low('sandcastle',184,872,135,121), mass('skiff',603,907,242,99),low('shell',1114,926,154,120),
      mass('basket',1430,926,146,101),low('cap',953,644,90,81),gate(349,413,94),
      low('ring',160,88,102,95),low('glass',782,96,129,117),low('star',1655,116,100,86)
    ],
    sites:[site('A',381,96,'Bouée du large','Offshore float'),site('B',1533,802,'Échelle de bain','Swimming ladder')],
    flow:race(beach,floats,1,3,4,6,8),
    paths:[
      path('drift',72,...floats),
      path('ebb',80,[79,272],[79,711],[350,711],[576,763],[820,763],[970,819],[1256,819],[1533,802],[1740,812]),
      path('bay',60,[79,711],[79,974],[206,1040],[1740,1040],[1740,245]),
      path('bolt',64,[381,96],[349,278],[349,711],[350,1040]),
      path('long',74,[710,247],[610,327],[610,525],[735,627],[820,763],[820,1040]),
      path('arch',70,[1121,103],[1062,293],[1062,533],[1110,630],[970,819],[970,1040]),
      path('rope',58,[79,586],[349,586],[610,525],[820,573],[1062,533],[1380,575],[1740,575]),
      path('grotto',57,[1588,245],[1370,267],[1380,575],[1533,802],[1553,1040]),
      path('jetty',59,[1110,630],[1256,819],[1256,1040]),
      path('shack',59,[1380,575],[1256,819]),
      path('post',56,[79,272],[349,278],[610,327]),
      path('sand',56,[350,711],[349,586],[496,744],[576,763])
    ]
  };
}

// A spectator lane flanks the start. Two doglegs meet at a short switch ramp.
function grid() {
  const raceway=[[73,390],[194,256],[382,256],[565,86],[802,86],[802,245],[1215,245],[1395,91],[1645,91],[1740,245]];
  return {
    landmarks:[
      mass('start',860,452,310,126), low('ramp',525,416,190,154),
      tower('wheels',1194,423,156,165), tower('bleachers',229,425,183,135),
      low('trampoline',337,671,178,88),low('fan',567,920,182,108),
      mass('gears',1307,927,212,110),tower('scoreboard',1551,430,205,130),
      low('tire',1620,667,132,111),low('plank',234,905,180,111),
      low('barrel',285,130,101,93), low('bell',1046,118,123,128),
      gate(1380,422,92),low('springs',706,661,91,92)
    ],
    sites:[site('A',73,390,'Rampe de contrôle','Check-in ramp'),site('B',1645,91,'Zone des roues','Wheel pit')],
    flow:race(track,raceway,1,3,5,6,7),
    paths:[
      path('spine',88,...raceway),
      path('pits',73,[73,390],[73,1040],[1740,1040],[1740,245]),
      path('spring',61,[382,256],[368,325],[368,561],[552,561],[552,743],[730,743],[821,825],[821,1040]),
      path('grid',95,[802,245],[664,316],[664,559],[821,559],[821,825],[1161,825],[1161,1040]),
      path('convex',59,[1215,245],[1080,330],[1080,557],[1266,735],[1470,735],[1554,817],[1740,817]),
      path('return',61,[1395,91],[1380,289],[1380,555],[1080,555],[821,559]),
      path('rear',63,[1380,555],[1740,555]),
      path('stands',66,[73,561],[552,561],[664,559]),
      path('risers',58,[73,793],[387,793],[552,743]),
      path('nuts',55,[387,793],[387,1040]),
      path('axle',63,[821,704],[1157,631],[1380,631],[1470,735],[1470,1040]),
      path('sprint',61,[1266,735],[1161,825]),
      path('flag',61,[821,559],[945,673],[1080,557])
    ]
  };
}

// The northern silhouette is a folded strip of parchment. Each switchback
// ends at a different garrison, one blue and one vermilion.
function theatre() {
  const descent=[[99,247],[237,108],[550,108],[673,244],[1010,244],[1167,96],[1400,99],[1585,245],[1740,245]];
  return {
    landmarks:[
      tower('blue',251,430,209,152),tower('red',1557,426,191,148),
      mass('stage',717,434,280,149), mass('boulder',1128,432,182,163),
      low('cart',326,657,126,126), low('lyre',958,653,102,120),
      low('drums',1603,656,110,110), low('urn',235,900,159,92),
      low('bust',548,911,145,111), mass('steps',1210,921,217,113),
      low('cypress',1483,927,111,113), low('scroll',808,115,172,111),
      low('coins',1614,105,127,99),gate(453,418,126)
    ],
    sites:[site('A',237,108,'Bastion des vents','Wind bastion'),site('B',1603,811,'Virage de la lyre','Lyre bend')],
    flow:race(paper,descent,1,2,4,5,7),
    paths:[
      path('tableau',88,...descent),
      path('coast',60,[99,247],[73,721],[73,986],[289,1040],[1740,1040],[1740,245]),
      path('door',77,[550,108],[453,225],[453,527],[581,595],[714,731],[820,756],[820,1040]),
      path('knee',86,[1585,245],[1344,246],[1344,473],[1258,558],[590,558],[453,527],[85,527]),
      path('fork',67,[1010,244],[944,310],[944,558]),
      path('skirt',79,[73,721],[198,791],[479,791],[714,731],[752,558]),
      path('drop',62,[198,791],[142,721],[142,527]),
      path('urn',54,[479,791],[389,937],[389,1040]),
      path('southern',82,[820,756],[1071,756],[1258,558],[1740,558]),
      path('bend',66,[1071,756],[1279,771],[1603,811],[1740,812]),
      path('west',58,[1071,756],[998,847],[998,1040]),
      path('east',64,[1279,771],[1362,855],[1362,1040]),
      path('sling',51,[1258,558],[1373,671],[1279,771])
    ]
  };
}

// A rail loop in the central toy aisle; the glazed storefront sits behind
// the passenger platform. The stockroom has its own way around the till.
function inventory() {
  const train=[[88,245],[344,245],[344,88],[670,88],[670,235],[1073,235],[1226,91],[1560,91],[1714,245],[1740,245]];
  return {
    landmarks:[
      mass('window',880,437,294,145), mass('train',533,412,162,128),
      low('rackets',212,433,197,143),tower('till',1205,426,149,137),
      tower('shelves',1539,435,238,156), low('crate',1573,687,152,81),
      low('ball',376,646,92,96),low('blocks',955,645,114,106),
      mass('track',262,921,196,91),low('plane',670,919,235,114),low('drum',1083,926,124,111),
      mass('rocket',1459,932,152,106),gate(1349,412,68),low('cards',191,133,158,99),
      low('bearings',890,103,116,83)
    ],
    sites:[site('A',344,88,'Quai des livraisons','Delivery bay'),site('B',1273,1040,'Dernier rayon','Last aisle')],
    flow:race(shop,train,1,3,4,6,8),
    paths:[
      path('stockroom',71,...train),
      path('border',71,[88,245],[88,1040],[1740,1040],[1740,245]),
      path('tunnels',60,[344,245],[373,330],[373,553],[88,553]),
      path('clock',58,[670,235],[670,553],[371,553]),
      path('loop',75,[670,553],[1254,553],[1338,628],[1338,722],[1246,793],[644,793],[550,703],[550,626],[670,553]),
      path('warehouse',61,[1226,91],[1338,216],[1338,628],[1740,628]),
      path('cabinet',60,[1073,235],[1090,276],[1090,553]),
      path('till',66,[1338,722],[1404,795],[1740,812]),
      path('landing',78,[88,793],[644,793]),
      path('tracks',64,[820,553],[820,793],[854,908],[854,1040]),
      path('tram',59,[448,793],[448,1040]),
      path('tramway',59,[1246,793],[1273,820],[1273,1040]),
      path('yard',62,[1740,245],[1338,245])
    ]
  };
}

// A staircase across the gullies. The paths in the cut are staggered so the
// view down the ledges opens first on the saw, then on the balcony.
function shelf() {
  const leaps=[[100,244],[289,244],[289,90],[615,90],[615,177],[841,177],[841,254],[1122,254],[1122,91],[1406,91],[1406,245],[1740,245]];
  return {
    landmarks:[
      mass('ledge',810,424,239,144), low('blade',457,426,161,167),
      tower('hollow',177,395,137,156),tower('stump',1170,434,185,157),
      mass('cliff',1530,428,215,156), low('sawpit',232,652,147,94),
      low('moss',717,637,107,130), low('stilt',1604,630,138,88),
      low('chains',1412,922,166,107), mass('fall',1084,920,150,119),
      low('wedge',475,899,240,97),low('log',229,894,118,92),gate(996,443,93),
      low('tooth',981,118,140,109),low('berries',1605,116,131,97)
    ],
    sites:[site('A',615,177,'Dalle en surplomb','Overhang'),site('B',1740,733,'Sous la lame','Beneath the blade')],
    flow:race(forest,leaps,2,4,6,8,10),
    paths:[
      path('jumps',70,...leaps),
      path('slope',60,[100,244],[67,244],[67,968],[144,1040],[1740,1040],[1740,245]),
      path('stair',65,[289,244],[297,244],[297,552],[609,552],[609,743],[821,743],[821,1040]),
      path('switch',59,[615,177],[615,552],[821,552],[821,743]),
      path('bridge',77,[996,254],[996,552],[821,552]),
      path('spear',59,[1406,245],[1345,245],[1345,552],[996,552],[996,733],[821,733]),
      path('axe',61,[1740,552],[1345,552],[1345,733],[1740,733]),
      path('hill',71,[67,789],[350,789],[350,687],[601,687],[609,743]),
      path('belt',69,[67,552],[297,552],[350,604],[350,687]),
      path('grove',55,[609,743],[682,813],[682,1040]),
      path('drop',62,[996,733],[1345,733],[1402,790],[1740,790]),
      path('slot',72,[1242,733],[1242,1040]),
      path('floor',60,[910,733],[910,1040]),
      path('spill',56,[1740,812],[1624,812],[1624,1040])
    ]
  };
}

// A pair of dog-toothed trenches runs across a model railway table. The
// brass rail at the north rim carries a five-turn course for the time trial.
function trenches() {
  const rail=[[105,245],[244,106],[421,106],[577,250],[741,100],[926,100],[1060,248],[1272,248],[1440,101],[1620,101],[1740,245]];
  return {
    landmarks:[
      tower('hangar',842,433,238,151), mass('tank',528,441,187,115),
      mass('bunker',1171,428,224,141), tower('balloon',233,425,135,122),
      low('hatch',1581,440,187,151),low('duckboards',226,675,146,101),
      low('barbed',1637,691,112,127), low('map',942,654,106,116),gate(363,413,97),
      low('drums',555,917,137,89), low('plane',1259,913,257,105),
      low('crate',1515,917,152,100), mass('quills',242,916,171,111),
      low('letters',240,258,94,83),low('medals',1126,108,116,110)
    ],
    sites:[site('A',926,100,'Règle de portée','Range rule'),site('B',1242,751,'Retour au dépôt','Return to depot')],
    flow:race(table,rail,1,3,5,7,9),
    paths:[
      path('ruler',71,...rail),
      path('perimeter',64,[105,245],[82,245],[82,1040],[1740,1040],[1740,245]),
      path('south',63,[82,807],[314,807],[370,750],[512,750],[562,807],[720,807],[780,747],[922,747],[995,807],[1185,807],[1242,751],[1371,751],[1431,806],[1740,812]),
      path('north',73,[82,561],[389,561],[466,638],[630,638],[715,553],[1067,553],[1160,630],[1322,630],[1413,551],[1740,551]),
      path('barrier',62,[421,106],[363,245],[363,561]),
      path('hangar',63,[577,250],[665,325],[665,487],[715,553]),
      path('runway',64,[1060,248],[1016,306],[1016,553]),
      path('depots',58,[1272,248],[1413,315],[1413,551],[1413,687],[1431,751],[1431,806]),
      path('platform',57,[720,807],[720,961],[816,1040]),
      path('passage',64,[995,807],[1050,869],[1050,1040]),
      path('vein',60,[1160,630],[1075,630],[995,807]),
      path('ditch',63,[314,807],[390,884],[390,1040]),
      path('courier',59,[466,638],[370,750]),
      path('fence',65,[715,553],[803,632],[803,747])
    ]
  };
}

// Two stacked motorway loops feed the high lane. The access road skirts
// the garage to the west and a lookout above the east return.
function clover() {
  const crown=[[78,245],[201,108],[352,90],[554,245],[769,245],[915,100],[1144,100],[1325,245],[1500,245],[1616,130],[1740,245]];
  return {
    landmarks:[
      low('flyover',868,429,325,157),mass('wreck',497,429,146,130),
      tower('tyres',215,425,182,156),tower('water',1193,430,133,141),
      low('garage',1527,434,160,154),mass('bus',201,660,144,115),
      low('van',543,922,213,96), low('ramp',990,641,145,86),
      low('barrel',1594,658,86,101), tower('flare',1169,910,115,128),
      low('barrier',1480,905,204,81),low('heap',1340,91,114,106),
      low('fire',608,108,130,94),gate(641,416,90)
    ],
    sites:[site('A',201,108,'Boucle des carcasses','Scrapyard loop'),site('B',1632,812,'Bretelle du tournoi','Tournament ramp')],
    flow:race(highway,crown,1,3,5,7,9),
    paths:[
      path('north',84,...crown),
      path('rib',69,[78,245],[78,922],[210,1040],[1740,1040],[1740,245]),
      path('southbound',83,[78,812],[272,812],[446,743],[660,743],[828,766],[978,814],[1242,814],[1410,716],[1632,812],[1740,812]),
      path('eastbound',80,[78,552],[271,552],[452,658],[660,743],[937,553],[1227,553],[1410,716],[1740,916]),
      path('entry',67,[554,245],[641,315],[641,518],[452,658]),
      path('dive',73,[828,766],[621,555],[781,555],[987,814]),
      path('curve',80,[352,90],[355,244],[355,520],[446,743],[309,882],[309,1040]),
      path('return',62,[1144,100],[1092,286],[1092,539],[1227,553]),
      path('horizon',75,[1325,245],[1372,322],[1372,496],[1227,553]),
      path('exhaust',64,[1740,542],[1464,542],[1410,716],[1307,883],[1307,1040]),
      path('offramp',56,[828,766],[729,860],[729,1040]),
      path('median',68,[828,766],[895,851],[895,1040]),
      path('burnout',57,[272,812],[355,741],[355,602],[271,552])
    ]
  };
}

// Craters separate pockets of turf. The high rim breaks down into shorter
// ledges on either side of the northern headland.
function headland() {
  const ridge=[[81,245],[190,127],[401,92],[607,210],[759,119],[890,194],[1054,238],[1206,145],[1388,245],[1554,216],[1677,121],[1740,245]];
  return {
    landmarks:[
      mass('cliff',868,440,283,136),tower('wind',513,435,165,143),tower('radar',1207,435,134,144),
      low('burrow',232,433,205,147),mass('hollow',1548,435,161,144),
      low('crater',320,642,212,114),low('box',967,659,92,102),
      low('geyser',1610,674,105,82),low('grass',384,922,203,104),
      low('boat',1109,910,178,132),low('cove',1402,917,182,114),
      low('daisy',1070,91,92,113),gate(1379,437,103),low('bones',189,933,109,91)
    ],
    sites:[site('A',1206,145,'Vigie des rafales','Gust lookout'),site('B',555,874,'Pointe des fossiles','Fossil point')],
    flow:race(chalk,ridge,1,3,5,7,10),
    paths:[
      path('lip',65,...ridge),
      path('tide',60,[81,245],[63,571],[100,822],[73,1000],[229,1040],[1740,1040],[1740,245]),
      path('grotto',57,[401,92],[369,346],[369,549],[610,608],[719,741],[820,761],[816,1040]),
      path('breeze',61,[607,210],[657,323],[657,516],[610,608]),
      path('ledge',74,[63,571],[369,549],[657,516],[827,552],[1076,566],[1379,564],[1740,597]),
      path('loft',64,[1054,238],[1102,329],[1076,566],[1202,706],[1276,791],[1276,1040]),
      path('pad',63,[1388,245],[1379,564],[1429,656],[1593,797],[1740,812]),
      path('supply',68,[820,761],[1076,770],[1202,706],[1429,656]),
      path('shoal',76,[100,822],[271,776],[460,748],[610,608]),
      path('spiral',65,[460,748],[555,874],[698,872],[820,761],[994,880],[994,1040]),
      path('veins',56,[555,874],[582,1040]),
      path('ribs',60,[827,552],[731,618],[719,741]),
      path('rim',64,[1276,791],[1593,797],[1593,1040])
    ]
  };
}

const white='#fff8e4', sea='#2dbab5', scarlet='#ea4e3b', maroon='#843745', blue='#4675b7';
const dusk='#343450', olive='#728248', tan='#d69053', wood='#9e593b', lemon='#f5d252', mint='#86efd0';
const sides=[-1,1];
const palettes={
  [beach]:   ['#f3d9a3','#90533a','#ffe8b1','#d8a56a','#f7f6d5'],
  [track]:   ['#234764','#1f2636','#f3ab53','#797e83','#ffde45'],
  [paper]:   ['#daa571','#763232','#ffdc91','#bc5d40','#ffe5b6'],
  [shop]:    ['#b07348','#5b3632','#ddab6b','#eec792','#ffd98c'],
  [forest]:  ['#1b3631','#142622','#3c5a20','#85b842','#daf560'],
  [table]:   ['#928458','#412b22','#6c4633','#b68654','#edca79'],
  [highway]: ['#302d46','#161626','#9c9491','#514c59','#ffbc56'],
  [chalk]:   ['#388db9','#4e3627','#bbc755','#8fc740','#d1ed5d']
};
function shape(c,x,y,rad,points,col,edge=ink,skip=1) {
  const p=[];
  for(let i=0;i<points;i++) {
    const a=TAU*i/points,r=i%2 ? rad*skip : rad;
    p.push([x+r*Math.cos(a),y+r*Math.sin(a)]);
  }
  poly(c,p,col,edge);
}
function checker(c,x,y,w,h,size) {
  rect(c,x,y,w,h,white);
  for(let j=0;j<h;j+=size)for(let i=0;i<w;i+=size){
    if(((i+j)/size)%2)rect(c,x+i,y+j,Math.min(w-i,size),Math.min(h-j,size),ink);
  }
}
function plank(c,x,y,w,h,col=tan) {
  floor(c,x,y,w,h,col,'#54312f');
  rect(c,x+1,y+1,w-2,3,'#ffecab7a');
  rect(c,x+2,y+h-4,w-2,4,'#29183155');
  if(w>41) {
    rect(c,x+w*.25,y+h*.45,w*.6,2,'#73373161');
    for(const a of [x+6,x+w-8])rect(c,a,y+h*.45,3,3,ink);
  }
}
function tire(c,x,y,r,col=tan) {
  oval(c,x,y,r,r,dusk,ink,3);
  oval(c,x,y,r*.68,r*.68,ink,'#747582',2);
  oval(c,x,y,r*.47,r*.47,col,ink);
  oval(c,x,y,r*.21,r*.21,ink,cream,1);
  line(c,[[x-r*.93,y-r*.2],[x-r*.78,y-r*.56],[x-r*.51,y-r*.8]],'#8993a6',3);
}
function lattice(c,x,y,w,h,col=gold,base=ink) {
  const size=Math.round(w/h);
  floor(c,x,y,w,h,base);
  for(let i=0;i<size;i++){
    const a=x+i*w/size,b=a+w/size;
    line(c,[[a,y],[b,y+h]],col,4);
    line(c,[[b,y],[a,y+h]],col,4);
    rect(c,a,y,w/size,3,cream);
    rect(c,a,y+h-3,w/size,3,col);
  }
}
function blade(c,x,y,r,col='#ccdee3') {
  shape(c,x,y,r,36,col,ink,.73);
  oval(c,x,y,.58*r,.58*r,'#7899a1','#f5fbdb',4);
  oval(c,x,y,.36*r,.36*r,scarlet,ink,3);
  shape(c,x,y,.17*r,6,cream);
}
function seaFloor(c,world) {
  for(let i=0;i<810;i++){
    const x=i*347%1810,y=i*997%1075;
    rect(c,x,y,9+i*127%37,2,i%3?'#7ce4ea77':'#f6fff9aa');
    rect(c,x+i%9,y+6,10,2,'#264e8377');
  }
  if(world===beach) {
    const rim=[[0,303],[170,240],[349,261],[457,322],[602,281],[781,246],[1190,276],[1422,206],[1650,274],[1811,261]];
    poly(c,[...rim,[1811,1091],[0,1091]],'#efd599',null);
    line(c,rim,'#9bebe1',29);
    line(c,rim,white,13);
    for(const [x,y,w,h] of [[455,557,93,76],[1053,917,243,156],[1663,971,108,76],[169,862,128,63]]) {
      oval(c,x,y,w,h,sea,'#dd9b62',18);
      oval(c,x,y,w-5,h-3,sea,white,6);
      for(let j=0;j<13;j++)rect(c,x-w*.4+Math.sin(j)*w*.36,y+Math.cos(j)*h*.7,15+j*3,3,mint);
    }
    for(let i=0;i<1400;i++){
      const x=23+i*711%1780,y=296+i*197%761;
      rect(c,x,y,2+i%8,3,i%4?'#96543347':'#fffcddaa');
      if(i%71===0)shape(c,x,y,12,10,'#ee9357','#714641',.46);
    }
  } else {
    // Layered shelves visible below the turf, inset coves and scalloped bites.
    for(const [x,y,w,h] of [[213,436,183,123],[225,664,264,109],[457,413,136,137],[752,437,270,141],[1163,439,192,132],
      [1501,410,191,173],[1600,688,125,124],[989,641,215,132],[352,906,244,99],[1329,904,332,116],
      [198,149,190,115],[720,163,219,91],[1159,142,250,124],[1619,156,132,88]]){
      for(const [dy,col] of [[56,'#583634'],[46,'#9b6239'],[34,'#c58148'],[26,'#edc274'],[15,'#96a337'],[0,'#79b835']]) {
        const points=[];
        for(let i=0;i<20;i++) {
          const s=i*TAU/20,r=i%4===0?.81:.97;
          points.push([x+w*r*Math.cos(s),y+dy+r*h*Math.sin(s)]);
        }
        poly(c,points,col,dy===0?'#d7f550':ink,2);
      }
    }
    for(let j=0;j<32;j++){
      const x=47+337*j%1627,y=69+j*286%954;
      oval(c,x,y+7,16,12,'#396239',ink);
      oval(c,x,y,18,14,'#79bc35',lemon);
    }
  }
}
function landscape(c,world) {
  c.save();
  c.beginPath();c.rect(-5,-FOOT,1810,1106);c.clip();
  rect(c,0,-FOOT,1810,1110,palettes[world][0]);
  if(world===beach||world===chalk) {
    if(world===beach)rect(c,0,-FOOT,1810,356,sea);
    seaFloor(c,world);
  } else if(world===track) {
    for(let i=0;i<1820;i+=32)rect(c,i,-FOOT,i%160?1:3,1112,'#71c6de50');
    for(let j=0;j<1100;j+=32)rect(c,0,j,1810,j%160?1:3,'#71c6de50');
    for(let x=80;x<1750;x+=160)for(let y=80;y<1000;y+=160) {
      rect(c,x-7,y,16,1,'#c9eeff99');rect(c,x,y-7,1,16,'#c9eeff99');
    }
    for(const [x,y] of [[300,192],[840,653],[1216,884],[1523,322]]){
      for(const r of [131,144,157])oval(c,x,y,r,r,null,'#8bd9f35a',2);
      line(c,[[x-203,y],[x+203,y]],'#d1f6fc88',2);
    }
  } else if(world===paper) {
    for(let i=0;i<14;i++){
      const x=i*150-130;
      poly(c,[[x,-80],[x+114,340],[x+17,720],[x+165,1180],[x+340,1180],[x+216,734],[x+284,328],[x+193,-80]],i%2?'#ffffff1d':'#7b261c15','#7a41252f');
      line(c,[[x,-80],[x+114,340],[x+17,720],[x+165,1180]],'#fff9cd46',4);
    }
    for(let i=0;i<7;i++){
      const x=95+i*288;
      poly(c,[[x-152,310],[x+23,9],[x+141,310]],i%2?'#9b7761':'#88675c',ink);
      poly(c,[[x+23,9],[x+67,170],[x-24,111]],cream,wood);
    }
    for(let i=0;i<30;i++){
      const x=i*709%1800,y=i*847%1100;
      for(let j=0;j<3;j++)oval(c,x,y,34+j*9,20+j*6,null,'#94462442',3);
    }
  } else if(world===shop) {
    for(let y=-55;y<1112;y+=59)for(let x=(y%2?-125:0)-48;x<1810;x+=254)plank(c,x,y,252,57,y%2?'#b77748':'#c48654');
    for(const [x,y,w,h] of [[135,311,414,443],[667,322,629,412],[1380,318,333,613]]) {
      floor(c,x,y,w,h,maroon);
      floor(c,x+7,y+6,w-14,h-12,'#aa4f48',gold);
      for(let j=y+23;j<y+h-18;j+=26)for(let i=x+21;i<x+w-18;i+=26)shape(c,i,j,6,4,'#ebc2896b',null);
    }
  } else if(world===forest) {
    for(let i=0;i<262;i++){
      const x=i*607%1822,y=i*349%1235,r=15+i%27;
      rect(c,x-3,y-201,9,230,i%2?'#142721':'#0d211d');
      for(let j=0;j<3;j++)poly(c,[[x-r,y-j*37],[x,y-j*37-86],[x+r,y-j*37]],['#204d35','#376044','#182c26'][i%3],'#131f24',3);
    }
    for(let i=0;i<16;i++){
      const x=i*135;
      poly(c,[[x,-24],[x+68,-24],[x+383,1160],[x+281,1160]],'#b2df7414',null);
    }
  } else if(world===table) {
    for(let y=-24;y<1090;y+=84)plank(c,-3,y,1820,82,wood);
    floor(c,32,28,1730,1017,'#645a3f');
    floor(c,51,43,1692,983,'#a59965','#d0b979');
    for(let j=0;j<1020;j+=10) {
      const size=j%50?12:25;
      rect(c,1749-size,37+j,size,3,ink);rect(c,42,37+j,size,3,ink);
    }
    for(let i=0;i<180;i++) {
      const x=81+i*919%1638,y=72+i*569%904;
      oval(c,x,y,27,19,'#63704754');
      if(i%5===0) {
        oval(c,x,y,35,23,'#785538','#c7ae70',5);
        oval(c,x-3,y-5,24,13,'#553c2a');
      }
    }
  } else {
    for(let y=-30;y<1100;y+=120)for(let x=-35;x<1810;x+=180) {
      const n=(x*3+y*7)%13;
      floor(c,x,y,162,94,'#393749','#18192a');
      floor(c,x+6,y+5,150,81,'#48445b','#636277');
      for(let i=1;i<13;i++)rect(c,x+i*11,y+88,8,7,(i+n)%4?'#252537':'#f4b859');
      rect(c,x+23,y+18,26,21,'#2d2937');rect(c,x+27,y+21,13,16,'#67687b');
      line(c,[[x+59,y+43],[x+101,y+43],[x+101,y+21],[x+139,y+21]],'#211d30',5);
    }
    rect(c,0,20,1800,1020,'#19092e49');
  }
  c.restore();
}
function laneDetails(c,world,p,len) {
  const w=p.width/2;
  if(world===beach&&p.id==='drift'||world===shop&&['loop','tunnels','stockroom','tram','tramway'].includes(p.id)||world===table){
    const train=world===shop,step=train?25:17;
    for(let x=3;x<len-6;x+=step) {
      const span=Math.min(step-2,len-x);
      rect(c,x,-w+1,span,w*2-2,train?'#91573c':world===table?'#a16c44':tan);
      rect(c,x+1,-w+1,2,w*2-2,'#ffe9b558');
      for(const d of sides)rect(c,x+5,d*(w-5),3,3,ink);
    }
    if(train)for(const d of sides) {
      rect(c,0,d*(w-13)-4,len,9,ink);
      rect(c,0,d*(w-13)-2,len,4,'#abd4d7');
    }
  } else if(world===highway||world===track) {
    for(let x=0;x<len;x+=38) {
      const span=Math.min(23,len-x);
      rect(c,x,-2,span,4,white);
      for(const d of sides) {
        rect(c,x,d*(w-4)-2,Math.min(38,len-x),4,world===highway?gold:white);
        if(world===track)rect(c,x,d*(w-4)-2,span,4,scarlet);
      }
    }
    if(world===highway)for(const d of sides)rect(c,0,d*16-3,len,6,'#18142660');
  } else if(world===paper) {
    for(let x=0;x<len-17;x+=23)for(const d of sides) {
      const b=d*(w-6);
      line(c,[[x,b],[x+6,b],[x+6,b-d*7],[x+16,b-d*7],[x+16,b]],'#eec47c',3);
    }
  } else if(world===forest) {
    for(let x=4;x<len;x+=13)for(const d of sides) {
      rect(c,x,d*(w-4),9,iNoise(x),lemon);
      rect(c,x,d*(w-11),2,3,'#447735');
    }
  } else {
    for(let x=0;x<len-10;x+=17) {
      rect(c,x+2,Math.sin(x)*w*.55,6,3,'#7f482c43');
      rect(c,x,Math.cos(x)*w*.6,7,3,'#fffaae99');
    }
  }
}
function iNoise(x) {
  return 3+Math.round(3*Math.abs(Math.sin(x*.31)));
}
function ground(c,room,layout) {
  drawBiomeGround(c,room,layout);
  const world=room.universe, [,rim,bevel,road,light]=palettes[world];
  const lanes=layout.paths.filter(p=>!p.id.startsWith('outer-'));
  c.save();
  c.translate(0,FOOT);c.lineJoin='round';c.lineCap='round';
  landscape(c,world);
  for(const [extra,tint] of [[20,'#10092166'],[12,rim],[5,bevel],[0,road]]) {
    for(const p of lanes)line(c,p.points,tint,p.width+extra);
  }
  for(const p of lanes){
    // Repaint the upper roadway before its markings at interchanges.
    if(world===highway||world===track)line(c,p.points,road,p.width);
    for(let j=1;j<p.points.length;j++){
      const [x,y]=p.points[j-1],[u,v]=p.points[j];
      at(c,x,y,()=>{c.rotate(Math.atan2(v-y,u-x));laneDetails(c,world,p,Math.hypot(u-x,v-y));});
    }
  }
  // Individually painted nodes are floor details only.
  if(world===track) {
    checker(c,775,555,91,26,13);checker(c,715,552,39,26,13);checker(c,886,552,39,26,13);
    for(let i=0;i<3;i++)line(c,[[802,604+i*42],[821,621+i*42],[840,604+i*42]],lemon,6);
  } else if(world===paper) {
    for(const [x,y] of [[820,756],[944,558],[453,527],[1071,756],[1258,558]]) {
      oval(c,x,y,42,42,wood,ink);shape(c,x,y,38,32,gold,cream,.5);
    }
  } else if(world===beach) {
    for(const [x,y] of [[496,744],[820,763],[610,525],[970,819],[1380,575],[349,586],[1256,819]]) {
      shape(c,x,y,23,26,scarlet,maroon,.89);
      oval(c,x,y,14,14,'#d8423b',cream);line(c,[[x-8,y+5],[x+6,y-8]],white,3);
    }
  } else if(world===highway) {
    for(const [x,y] of [[828,766],[641,518],[1092,539],[271,552],[1410,716]]) {
      oval(c,x,y,63,38,null,'#1513267a',6);oval(c,x+5,y+1,48,29,null,'#100d245c',4);
    }
  } else if(world===shop){
    for(let i=0;i<20;i++) {
      const x=626+i*32,y=657+Math.sin(i*.47)*41;
      at(c,x,y,()=>{c.rotate(i*.53);rect(c,0,0,19,10,'#aa373755');rect(c,0,1,2,7,'#ffe19983');});
    }
  }
  for(let i=0;i<1800;i++){
    const x=i*433%1759,y=(i*947+i*i)%1053;
    rect(c,x,y,2+i%6,2,i%2?'#200f2836':'#fffad541');
  }
  if(world===forest)for(let j=0;j<126;j++)oval(c,j*467%1767,j*227%1074,2,2,light);
  c.restore();
}

// Hand-painted facades. Local coordinates span 180 units across, from the
// ground contact at (0,0) to the top of each prop. No game actors are baked in.
function bottle(c,x,y,h,col=sea) {
  at(c,x,y,()=>{
    poly(c,[[-21,-2],[-24,-12],[-24,-82],[-12,-97],[-11,-137],[11,-137],[12,-97],[24,-82],[24,-12],[21,-2]],col,ink,4);
    floor(c,-13,-145,26,10,scarlet);
    rect(c,-10,-135,20,5,white);
    rect(c,-9,-126,5,28,mint);rect(c,-20,-78,9,59,mint);
    rect(c,14,-78,6,66,'#1c6067');
    rect(c,-21,-65,42,38,cream);
    shape(c,0,-46,15,12,scarlet,maroon);
    rect(c,-17,-10,28,5,'#fff9c674');
  },h/146);
}
function hoop(c,x,y,r) {
  oval(c,x,y,r,r,scarlet,ink,3);
  at(c,x,y,()=>{
    for(let i=0;i<4;i++){rect(c,-r*.22,-r,r*.44,r*.45,white);c.rotate(TAU/4);}
  });
  oval(c,x,y,r*.54,r*.54,'#2d696a',ink,3);
}
function conch(c,x,y,r) {
  for(let i=0;i<10;i++){
    const a=TAU*(i-4.5)/22;
    poly(c,[[x,y],[x+r*Math.sin(a-.17),y-r*Math.cos(a-.17)],[x+r*1.08*Math.sin(a),y-r*1.08*Math.cos(a)],[x+r*Math.sin(a+.17),y-r*Math.cos(a+.17)]],i%2?'#f69274':cream,maroon);
  }
  oval(c,x,y,20,12,'#ffb49a',maroon);
}
function seaside(c,id) {
  switch(id) {
    case 'flasks':
      for(const d of sides){
        plank(c,d*77-4,-126,10,126);
        oval(c,d*77,-126,7,5,gold,ink);
        for(let i=0;i<4;i++)rect(c,d*77-6,-30+i*6,14,3,cream);
      }
      for(const y of [-116,-9]){
        const wire=[[-77,y],[-40,y-17],[0,y-23],[40,y-17],[77,y]];
        line(c,wire,ink,9);line(c,wire,cream,4);
      }
      for(let i=-2;i<=2;i++){
        const d=Math.abs(i);
        line(c,[[i*30,-134+d*7],[i*30,-18+d*4]],ink,2);
        at(c,i*30,-29+d*6,()=>{c.rotate(i*.064);bottle(c,0,0,88,i%2?sea:'#4db881');});
        line(c,[[i*30,-117+d*6],[i*30,-132+d*7]],cream,4);
        rect(c,i*30-9,-27+d*4,18,4,white);
      }
      plank(c,-82,-11,164,9);
      break;
    case 'balloons':
      for(const [x,y,col] of [[-16,-119,scarlet],[45,-104,gold],[-52,-87,blue],[16,-80,sea]]) {
        line(c,[[0,-14],[x*.5+6,y*.52],[x,y]],ink);
        poly(c,[[x,y+27],[x-8,y+42],[x+9,y+42]],col);
        oval(c,x,y,32,36,col,ink,4);oval(c,x-10,y-13,8,11,white);
      }
      floor(c,-18,-17,40,16,wood);
      break;
    case 'kiosk':
      floor(c,-68,-111,136,108,'#bc4e38');floor(c,-62,-98,124,84,dusk);
      for(let i=-1;i<2;i++)bottle(c,i*35,-32,56,i?sea:'#4cce82');
      plank(c,-82,-36,164,12);
      for(let i=0;i<6;i++) {
        const x=-84+i*28;
        poly(c,[[x+17-i*5,-144],[x+40-i*5,-144],[x+28,-102],[x+28,-91],[x,-91],[x,-102]],i%2?white:scarlet);
      }
      plank(c,-78,-13,156,11);
      break;
    case 'crabpot':
      floor(c,-70,-85,140,77,wood);
      for(let i=-68;i<70;i+=31)rect(c,i,-83,9,72,tan);
      for(let y=-72;y<-14;y+=18)rect(c,-70,y,140,4,cream);
      plank(c,-75,-99,150,15);plank(c,-75,-16,150,15);
      hoop(c,-22,-48,42);
      break;
    case 'umbrella':
      plank(c,-5,-118,10,116);
      for(let i=0;i<8;i++){
        const x=-88+i*22,y=-69+Math.abs(i-3.5)*2;
        poly(c,[[0,-148],[x,y],[x+11,y+10],[x+22,y]],i%2?scarlet:cream);
      }
      oval(c,0,-147,6,5,gold,ink);
      floor(c,27,-29,46,26,'#2bc0aa');line(c,[[28,-32],[39,-48],[63,-48],[73,-32]],ink,3);
      break;
    case 'cone':
      poly(c,[[-51,-88],[49,-88],[13,-4],[-14,-4]],tan,ink,4);
      for(let i=0;i<4;i++)line(c,[[-30+i*7,-66+i*13],[22-i*4,-76+i*13]],wood,7);
      oval(c,0,-105,60,44,'#ffa69a',ink,4);oval(c,14,-134,16,10,cream);
      break;
    case 'sandcastle':
      for(const [x,h] of [[0,102],[-59,65],[59,65]]) {
        poly(c,[[x-31,-2],[x-23,-h],[x+23,-h],[x+31,-2]],'#f7be60',wood,3);
        rect(c,x-23,-h,12,h-8,cream);rect(c,x-18,-h+6,38,5,wood);
        for(let i=-1;i<=1;i++)floor(c,x+i*18-6,-h-9,11,13,lemon,wood);
      }
      oval(c,0,-22,19,21,wood);rect(c,-19,-22,38,19,wood);flag(c,0,-107,scarlet);
      break;
    case 'skiff':
      poly(c,[[-85,-56],[-70,-7],[36,-2],[74,-32],[91,-74],[0,-51]],cream,ink,4);
      line(c,[[-78,-42],[46,-36],[83,-59]],scarlet,9);
      line(c,[[-40,-86],[75,-8]],wood,7);
      hoop(c,-23,-43,35);break;
    case 'shell':conch(c,0,-16,80);break;
    case 'basket':
      plank(c,-80,-54,160,50);
      for(let i=-57;i<77;i+=39)bottle(c,i,-47,i===21?85:63);
      plank(c,-85,-65,170,21);break;
    case 'cap':
      shape(c,0,-67,66,34,scarlet,maroon,.89);
      oval(c,0,-67,48,48,null,cream,4);
      line(c,[[-34,-71],[-23,-95],[0,-105]],white,7);
      break;
    case 'ring':hoop(c,0,-56,52);break;
    case 'glass':bottle(c,-21,-3,142);bottle(c,29,-1,88,'#82c862');break;
    case 'star':shape(c,0,-59,61,10,'#ee6f50',maroon,.52);oval(c,-3,-57,14,13,cream);break;
  }
}

function spring(c,x,y,w,h) {
  for(let j=0;j<h-10;j+=13){
    line(c,[[x-w,y-j],[x+w,y-j-5],[x-w,y-j-13]],ink,7);
    line(c,[[x-w,y-j],[x+w,y-j-5],[x-w,y-j-13]],'#9aa6b3',3);
  }
}
function hazard(c,x,y,w) {
  floor(c,x,y,w,16,lemon);
  for(let i=x+1;i<x+w-16;i+=20)poly(c,[[i,y+15],[i+8,y+1],[i+16,y+1],[i+8,y+15]],ink,null);
}
function factory(c,id) {
  switch(id) {
    case 'start':
      for(const d of sides) {
        floor(c,72*d-8,-127,16,126,'#5e6572');checker(c,72*d-6,-92,12,69,6);
        floor(c,72*d-17,-14,34,11,'#aa582c');
      }
      lattice(c,-88,-138,176,28);
      floor(c,-61,-111,122,53,dusk);floor(c,-56,-106,112,43,ink);
      for(const [x,col] of [[-36,scarlet],[0,gold],[36,'#77f18b']]){
        oval(c,x,-86,14,16,col,'#d7e1d6');oval(c,x-3,-91,3,5,white);
      }
      checker(c,-57,-58,114,10,5);
      break;
    case 'ramp':
      poly(c,[[-86,-5],[-84,-24],[82,-116],[82,-4]],wood,ink,4);
      line(c,[[-78,-12],[66,-10],[69,-99],[-14,-49],[-12,-10]],cream,5);
      line(c,[[-77,-15],[68,-98]],ink,9);
      at(c,-81,-24,()=>{c.rotate(-.53);hazard(c,0,-12,183);});
      tire(c,45,-36,30,gold);break;
    case 'wheels':
      tire(c,4,-94,56,scarlet);tire(c,-43,-46,42);tire(c,39,-40,34,lemon);
      line(c,[[-44,-44],[4,-94],[39,-40]],white,4);
      break;
    case 'bleachers':
      for(let j=0;j<4;j++) {
        floor(c,-80,-39-j*29,160,34,'#304965');
        for(let x=-74;x<68;x+=31)floor(c,x,-36-j*29,24,16,j%2?scarlet:gold);
        rect(c,-79,-12-j*29,157,6,white);
      }
      break;
    case 'trampoline':
      spring(c,-53,-10,18,68);spring(c,53,-10,18,68);
      hazard(c,-80,-13,160);
      floor(c,-86,-86,172,18,blue);rect(c,-81,-85,162,5,mint);
      break;
    case 'fan':
      floor(c,-62,-116,124,110,dusk);
      oval(c,0,-61,52,52,ink,cream,3);
      at(c,0,-61,()=>{
        for(let i=0;i<5;i++){
          poly(c,[[0,0],[6,-36],[28,-34],[30,-18]],gold);
          c.rotate(TAU/5);
        }
      });
      oval(c,0,-60,13,13,scarlet,ink);
      break;
    case 'gears':
      shape(c,-25,-76,62,28,cream,ink,.74);
      shape(c,46,-46,44,24,'#8ba8af',ink,.8);
      tire(c,-27,-73,28,blue);tire(c,47,-46,18);
      break;
    case 'scoreboard':
      for(const d of sides)floor(c,d*54-4,-86,9,83,'#818690');
      floor(c,-85,-145,170,94,'#48405c');floor(c,-78,-138,156,78,ink);
      for(let i=0;i<10;i++)for(let j=0;j<4;j++)rect(c,-73+i*15,-131+j*16,9,11,(i+j)%3?gold:'#695244');
      checker(c,-78,-49,156,12,6);break;
    case 'tire': tire(c,0,-57,56,lemon);break;
    case 'plank':plank(c,-76,-46,26,44);plank(c,49,-46,25,44);hazard(c,-87,-61,174);flag(c,29,-64,scarlet);break;
    case 'barrel':
      floor(c,-44,-112,88,102,scarlet);
      for(let i=-96;i<-10;i+=45)floor(c,-49,i,98,15,white);
      oval(c,0,-113,45,11,'#97343c',ink,3);
      rect(c,-33,-103,10,76,'#ffeeb450');break;
    case 'bell':
      oval(c,0,-64,58,58,'#6b859a',ink,4);
      oval(c,0,-64,47,47,white,dusk);
      line(c,[[0,-102],[0,-64],[27,-51]],scarlet,6);
      floor(c,-16,-136,32,13,dusk);
      break;
    case 'springs':spring(c,0,-14,34,98);hazard(c,-57,-16,114);hazard(c,-51,-132,102);break;
  }
}

function column(c,x,y,w,h) {
  floor(c,x-w/2,y-h,w,h,'#ebc590',wood);
  rect(c,x-w/2+2,y-h+2,w/3,h-2,white);
  rect(c,x+2,y-h+2,w/4,h-2,'#be8148');
  for(const a of [y-10,y-h-3])floor(c,x-w/2-5,a,w+10,9,cream,wood);
}
function parchment(c,id) {
  switch(id) {
    case 'red':
    case 'blue': {
      const col=id==='blue'?blue:scarlet;
      for(let x=-63;x<=63;x+=63) {
        const h=x===0?122:84;
        floor(c,x-25,-h,50,h-5,'#d4a36a');
        for(let i=0;i<3;i++)rect(c,x-23,-h+12+i*25,48,3,wood);
        for(let i=-1;i<=1;i++)floor(c,x+i*19-6,-h-9,12,12,cream);
        floor(c,x-7,-h+27,15,36,col);
      }
      flag(c,0,-118,col);
      oval(c,0,-27,21,19,maroon,ink);
      rect(c,-21,-24,42,22,maroon);
      break;
    }
    case 'stage':
      floor(c,-73,-110,146,101,maroon);
      for(let i=-60;i<=60;i+=40)column(c,i,-16,18,80);
      poly(c,[[-86,-104],[0,-161],[86,-104]],cream,wood,4);
      poly(c,[[-68,-109],[0,-150],[68,-109]],'#b75337',wood);
      shape(c,0,-127,14,16,lemon,white,.55);
      for(let i=0;i<3;i++)floor(c,-75-4*i,-17+i*6,150+8*i,5,cream,wood);
      break;
    case 'boulder':
      poly(c,[[-83,-64],[-60,-129],[-17,-155],[53,-145],[84,-92],[79,-37],[46,-8],[-46,-9]],'#a5907a',ink,5);
      poly(c,[[-83,-64],[-13,-46],[32,-83],[80,-93],[77,-36],[46,-8],[-46,-9]],'#615365',wood);
      poly(c,[[-60,-129],[-19,-153],[52,-142],[9,-117],[-40,-88],[-79,-67]],cream,wood);
      line(c,[[20,-119],[-13,-99],[6,-82],[-13,-67]],ink,5);
      break;
    case 'cart':
      for(const d of sides) tire(c,d*49,-24,24,wood);
      plank(c,-82,-64,164,19);
      plank(c,-74,-90,141,21);flag(c,-52,-90,blue);break;
    case 'lyre':
      line(c,[[-57,-138],[-45,-42],[0,-21],[45,-42],[57,-138]],ink,19);
      line(c,[[-57,-138],[-45,-42],[0,-21],[45,-42],[57,-138]],gold,12);
      line(c,[[-55,-113],[55,-113]],wood,8);
      for(let i=-3;i<=3;i++)line(c,[[i*12,-113],[i*10,-39]],cream,3);
      floor(c,-30,-24,60,19,wood);break;
    case 'drums':
      floor(c,-55,-93,110,81,scarlet);
      for(let x=-54;x<48;x+=36)line(c,[[x,-80],[x+18,-21],[x+36,-80]],cream,6);
      oval(c,0,-93,59,19,cream,ink,4);
      floor(c,-58,-17,117,13,gold);break;
    case 'urn':
      for(const d of sides)oval(c,d*45,-83,23,27,null,wood,9);
      oval(c,0,-63,43,52,tan,ink,3);
      floor(c,-23,-112,46,29,maroon);
      floor(c,-30,-123,60,11,tan);
      rect(c,-41,-72,82,20,ink);
      for(let i=0;i<4;i++)shape(c,-29+i*19,-62,8,4,cream,null);
      floor(c,-28,-18,56,15,wood);
      break;
    case 'bust':
      column(c,0,-6,64,57);
      poly(c,[[-42,-68],[-55,-125],[-22,-144],[33,-126],[24,-76]],white,wood,4);
      line(c,[[-43,-104],[-7,-87],[-23,-72]],tan,6);
      break;
    case 'steps':
      for(let i=0;i<5;i++)floor(c,-52-8*i,-74+14*i,104+16*i,12,i%2?cream:'#e8ab77',wood);
      break;
    case 'cypress':
      plank(c,-8,-65,16,63);
      poly(c,[[-48,-33],[-14,-149],[4,-163],[37,-88],[49,-36]],olive,ink,4);
      poly(c,[[0,-41],[4,-151],[39,-45]],'#465939',null);break;
    case 'scroll':
      floor(c,-76,-87,153,76,cream,wood);
      for(const d of sides)column(c,68*d,-6,16,86);
      for(let j=0;j<4;j++)rect(c,-48,-75+16*j,j===3?55:96,5,wood);break;
    case 'coins':
      for(const [x,y] of [[-42,-34],[0,-67],[42,-35]]){
        oval(c,x,y,33,33,gold,wood,3);shape(c,x,y,23,12,cream,wood,.62);
      }
      break;
  }
}

function toyPlane(c,x,y,scale,col) {
  at(c,x,y,()=>{
    poly(c,[[-14,35],[0,-60],[15,35],[0,45]],col,ink,4);
    floor(c,-78,-25,156,22,col);floor(c,-32,23,64,15,col);
    for(const d of sides)rect(c,59*d-5,-25,8,21,white);
    floor(c,-10,-42,20,45,dusk);oval(c,0,-29,6,9,mint);
    line(c,[[-25,-49],[25,-49]],ink,5);
    oval(c,0,-49,5,5,gold,ink);
  },scale);
}
function present(c,x,y,w,h,col,band) {
  floor(c,x,y-h,w,h,col);rect(c,x+3,y-h+3,w-7,4,white);
  rect(c,x+w*.42,y-h,w*.17,h,band);
  rect(c,x,y-h*.51,w,h*.15,band);
  for(const d of sides)oval(c,x+w/2+d*w*.14,y-h-5,w*.14,7,null,band,4);
}
function locomotive(c,x,y,s) {
  at(c,x,y,()=>{
    floor(c,-70,-69,50,45,'#249b8a');floor(c,-73,-79,56,11,scarlet);
    floor(c,-61,-62,31,24,blue);rect(c,-59,-61,27,6,mint);
    floor(c,-19,-53,80,31,scarlet);floor(c,33,-75,18,26,dusk);
    floor(c,27,-80,30,9,ink);
    floor(c,-73,-28,149,10,lemon);
    for(const x of [-47,-1,44])tire(c,x,-16,16,gold);
  },s);
}
function storefront(c,id) {
  switch(id) {
    case 'window':
      floor(c,-84,-141,168,132,maroon);
      floor(c,-76,-115,152,99,'#2b4760');
      floor(c,-71,-109,143,10,'#497b96');
      locomotive(c,-33,-20,.52);toyPlane(c,29,-78,.41,lemon);
      present(c,31,-22,35,27,scarlet,cream);
      for(const x of [-66,-20,42])poly(c,[[x,-108],[x+13,-108],[x-8,-25],[x-14,-25]],'#fffacd26',null);
      for(let i=0;i<8;i++){
        const x=-84+i*21;
        floor(c,x,-135,21,24,i%2?white:'#358a84');
        oval(c,x+11,-110,10,8,i%2?white:'#358a84',ink);
      }
      plank(c,-87,-17,174,11);
      floor(c,-74,-153,148,19,scarlet);
      for(const x of [-60,-30,0,30,60])shape(c,x,-144,9,10,gold,ink,.5);
      break;
    case 'train':locomotive(c,0,-4,1.14);break;
    case 'blocks':
      for(const [x,y,tint,n] of [[-71,-56,sea,3],[2,-56,scarlet,4],[-34,-112,blue,5]]) {
        floor(c,x,y,68,54,tint);floor(c,x+6,y+5,56,44,cream);
        shape(c,x+34,y+27,18,n,tint,wood);
      }
      break;
    case 'rackets':
      for(const d of sides) {
        line(c,[[d*37,-98],[-d*43,-6]],wood,14);
        oval(c,d*37,-98,32,41,'#77c3bc',ink,4);
        for(let i=-1;i<=1;i++) {
          rect(c,d*37+i*13,-132,2,68,cream);
          rect(c,d*37-25,-100+i*18,51,2,cream);
        }
      }
      oval(c,59,-27,21,21,lemon,ink);break;
    case 'till':
      floor(c,-79,-54,158,51,'#389e8b');
      poly(c,[[-75,-54],[-52,-117],[48,-117],[73,-54]],'#80cdb1',ink,3);
      floor(c,-45,-140,90,35,dusk);
      for(let i=-3;i<4;i++)rect(c,i*11-3,-131,6,12,mint);
      for(let i=0;i<3;i++)for(let j=0;j<6;j++)floor(c,j*18-50,-97+i*14,10,8,j===5?scarlet:cream);
      floor(c,-30,-38,60,13,gold);break;
    case 'shelves':
      floor(c,-81,-152,162,149,'#61332e');
      for(let j=0;j<3;j++){
        for(let i=0;i<5;i++){
          const x=-72+29*i,y=-141+48*j;
          floor(c,x,y,26,34,[scarlet,blue,lemon,sea][(j+i)%4]);
          rect(c,x+3,y+3,19,5,cream);shape(c,x+13,y+20,7,5,white);
        }
        plank(c,-84,-108+j*48,168,10);
      }
      break;
    case 'crate':
      present(c,-73,-3,72,65,scarlet,cream);present(c,-9,-3,71,87,blue,gold);break;
    case 'ball':
      oval(c,0,-76,72,72,white,ink,4);
      for(let i=0;i<3;i++) {
        const a=i*TAU/3;
        const arc=[[0,-76]];
        for(let j=0;j<=7;j++)arc.push([72*Math.cos(a+j*.16),-76+72*Math.sin(a+j*.16)]);
        poly(c,arc,[scarlet,gold,sea][i]);
      }
      oval(c,0,-76,16,16,white,ink);break;
    case 'track':
      for(const d of sides)line(c,[[-70,-72+d*14],[70,-33+d*14]],ink,8);
      for(let i=0;i<7;i++)plank(c,-68+i*22,-96+i*6,10,55);break;
    case 'plane':toyPlane(c,0,-48,1,scarlet);break;
    case 'drum':parchment(c,'drums');break;
    case 'rocket':
      poly(c,[[-58,-4],[-20,-79],[20,-79],[58,-4],[20,-28],[-20,-28]],scarlet,ink,4);
      poly(c,[[-21,-22],[-30,-93],[0,-160],[30,-93],[21,-22]],white,ink,4);
      poly(c,[[-18,-119],[0,-160],[18,-119]],scarlet);
      oval(c,0,-83,18,20,blue,ink,4);oval(c,-5,-88,7,6,mint);rect(c,-19,-50,38,10,scarlet);
      break;
    case 'cards':
      for(let i=-1;i<=1;i++)at(c,i*40,-50,()=>{
        c.rotate(i*.26);floor(c,-29,-42,58,86,cream);shape(c,0,0,24,12,i?scarlet:blue,ink,.5);
      });break;
    case 'bearings':tire(c,-41,-34,33,sea);tire(c,29,-49,46,scarlet);break;
  }
}
function earth(c,x,y,w,h,top='#8bcc41') {
  floor(c,x,y,w,h,'#643734');
  for(let i=0;i<h-7;i+=14) {
    for(let j=2;j<w-8;j+=13){
      rect(c,x+j,y+i+2,10,10,(i+j)%3?'#8f5040':'#b3764b');
      rect(c,x+j+1,y+i+3,8,3,'#e3985e90');
    }
  }
  floor(c,x-1,y-7,w+2,17,'#528035');
  for(let j=0;j<w-5;j+=7)rect(c,x+j,y-9,6,13+(j%8),top);
  rect(c,x,y-9,w,3,'#e8ec79');
}
function spruce(c,x,y,s) {
  at(c,x,y,()=>{
    plank(c,-7,-82,14,80,wood);
    for(let i=0;i<3;i++){
      const r=45-i*9,dy=-24-i*27;
      poly(c,[[-r,dy],[-12,dy-46],[0,dy-76],[r,dy],[r/3,dy-8],[1,dy+5]],['#1b4537','#358953','#5ca235'][i],ink,3);
      line(c,[[-r+8,dy-10],[-5,dy-49]],'#aac961',3);
    }
  },s);
}
function mill(c,id) {
  switch(id) {
    case 'ledge':
      earth(c,-85,-61,170,59);
      earth(c,-82,-126,39,66);earth(c,47,-93,39,33);
      for(const x of [-62,-18,20,64])rect(c,x,-59,7,58,ink);
      for(let i=0;i<2;i++)line(c,[[-24,-66-i*16],[-2,-82-i*16],[20,-66-i*16]],white,6);
      flag(c,-68,-124,scarlet);
      break;
    case 'blade':
      plank(c,-56,-34,117,28);blade(c,0,-82,73);break;
    case 'hollow':
      earth(c,-73,-120,141,118);floor(c,-42,-81,79,80,'#111722');
      for(const x of [-48,33])plank(c,x,-86,16,83);
      plank(c,-56,-92,119,15);
      for(const y of [-55,-33])line(c,[[-18,y],[0,y+14],[18,y]],lemon,5);break;
    case 'stump':
      for(let i=0;i<3;i++)plank(c,-64+i*42,-111,40,107,wood);
      for(let j=0;j<4;j++)oval(c,0,-111,65-j*15,25-j*5,j%2?'#c98646':'#e5ad5b',wood);
      for(const d of sides)line(c,[[d*46,-46],[d*79,-7]],wood,11);
      break;
    case 'cliff':
      earth(c,-81,-50,162,48);earth(c,-30,-119,111,72);
      spruce(c,-44,-46,.78);spruce(c,37,-120,.31);break;
    case 'sawpit':
      for(const d of sides)blade(c,d*41,-49,41);
      hazard(c,-80,-19,160);break;
    case 'moss':
      earth(c,-63,-53,127,51);
      for(const d of sides)spruce(c,28*d,-55,d<0?.65:.47);break;
    case 'stilt':
      plank(c,-12,-93,23,89);plank(c,-77,-110,154,20);
      for(const d of sides)line(c,[[d*59,-93],[0,-37]],ink,8);
      hazard(c,-68,-90,139);break;
    case 'chains':
      for(const x of [-64,59]) {
        plank(c,x-10,-113,23,111);
        for(let i=0;i<6;i++)oval(c,x,-105+i*14,9,11,null,'#abb4bc',4);
      }
      blade(c,0,-48,45);break;
    case 'fall':
      earth(c,-74,-91,148,88);
      for(let i=-2;i<=2;i++)rect(c,i*14-4,-105,13,102,i%2?sea:mint);
      for(let i=0;i<9;i++)oval(c,-54+i*13,-10,13,8,white);break;
    case 'wedge':
      for(let i=0;i<6;i++)earth(c,-83+i*28,-46-i*8,26,43+i*8);
      break;
    case 'log':
      for(const d of sides)oval(c,d*32,-34,32,32,wood,ink,4);
      oval(c,0,-93,33,33,tan,wood,5);
      for(const r of [12,22])oval(c,0,-93,r,r,null,wood,4);
      break;
    case 'tooth':
      for(const x of [-57,0,57])poly(c,[[x-27,-9],[x,-85],[x+28,-9]],white,ink,4);
      plank(c,-86,-20,172,18);break;
    case 'berries':
      earth(c,-74,-38,148,36);
      for(const x of [-42,3,50]) {
        line(c,[[x,-41],[x-13,-85],[x+6,-116]],'#315830',7);
        oval(c,x,-75,20,20,scarlet,ink,3);oval(c,x-3,-82,7,6,white);
      }
      break;
  }
}
function field(c,id) {
  switch(id) {
    case 'hangar':
      floor(c,-85,-74,170,71,'#625e39');
      oval(c,0,-77,83,60,olive,ink,4);
      rect(c,-83,-76,166,69,olive);
      for(let i=0;i<4;i++)rect(c,-78,-89+i*8,155,4,'#567339');
      floor(c,-68,-75,136,68,'#3c322e');floor(c,-63,-74,126,9,tan);
      toyPlane(c,0,-40,.76,scarlet);
      rect(c,-73,-7,146,4,gold);
      break;
    case 'tank':
      floor(c,-79,-46,158,33,dusk);
      for(let x=-58;x<=64;x+=29)tire(c,x,-26,14,olive);
      poly(c,[[-82,-43],[-63,-70],[39,-70],[79,-44]],olive,ink,4);
      floor(c,-35,-101,57,38,olive);floor(c,-26,-109,38,10,cream);
      floor(c,19,-89,69,12,olive);rect(c,69,-90,7,16,ink);
      for(const d of sides)rect(c,d*35,-54,10,12,cream);
      break;
    case 'bunker':
      floor(c,-72,-77,144,72,'#736452');
      for(const x of [-44,-8,28])floor(c,x,-65,25,11,ink);
      poly(c,[[-84,-74],[-63,-106],[66,-106],[84,-74]],'#aba17b',ink,4);
      for(let j=0;j<2;j++)for(let i=0;i<5;i++)oval(c,-64+i*32,-10-j*21,17,11,j%2?'#ac9959':'#c6af71',wood);
      break;
    case 'balloon':
      for(const d of sides)line(c,[[41*d,-97],[12*d,-15]],cream,4);
      oval(c,0,-107,76,45,cream,ink,4);
      for(const x of [-50,-20,20,50])oval(c,x,-107,9,38,null,wood);
      oval(c,-4,-106,19,19,blue);oval(c,-4,-106,13,13,white);oval(c,-4,-106,7,7,scarlet);
      plank(c,-21,-22,42,19);break;
    case 'hatch':
      for(let j=0;j<3;j++)plank(c,-70,-120+j*39,140,37);
      for(const r of [49,41,30])oval(c,0,-59,r,r,r===30?dusk:olive,ink);
      flag(c,-70,-117,blue);break;
    case 'duckboards':
      for(let x=-54;x<64;x+=36)plank(c,x-11,-92,28,90);
      for(const y of [-41,-75])plank(c,-72,y,144,13);break;
    case 'barbed':
      for(const x of [-69,0,69])plank(c,x-5,-72,10,70,wood);
      for(let j=0;j<8;j++)oval(c,-68+j*19,-47,21,34,null,ink,5);
      for(let j=0;j<8;j++)line(c,[[-70+j*20,-69],[-59+j*20,-53]],white,4);
      break;
    case 'map':
      plank(c,-66,-128,132,124);
      floor(c,-57,-115,114,90,cream);
      line(c,[[-54,-81],[-33,-86],[-11,-57],[31,-63],[56,-34]],blue,7);
      for(const [x,y,t] of [[-27,-45,scarlet],[31,-96,blue],[9,-88,blue]])oval(c,x,y,9,8,t,ink);
      break;
    case 'drums':
      for(const x of [-34,34]){
        floor(c,x-30,-86,60,82,olive);oval(c,x,-86,30,10,'#b3ae62',ink);
        for(const y of [-61,-24])floor(c,x-31,y,62,7,'#3f553c');
      }
      break;
    case 'plane':toyPlane(c,0,-50,1,blue);break;
    case 'crate':
      for(const x of [-39,39]) {
        plank(c,x-36,-74,71,71);
        line(c,[[x-28,-16],[x+28,-61]],wood,9);line(c,[[x+28,-16],[x-28,-61]],wood,9);
      }
      break;
    case 'quills':
      floor(c,-77,-95,98,92,cream,wood);
      for(let i=0;i<4;i++)rect(c,-62,-82+i*13,57,4,wood);
      floor(c,36,-46,45,43,dusk);floor(c,44,-62,30,16,ink);
      poly(c,[[49,-54],[16,-123],[37,-145],[62,-71]],white,ink,3);
      break;
    case 'letters':
      floor(c,-74,-76,148,71,cream);
      poly(c,[[-74,-76],[74,-76],[0,-22]],white,wood);
      oval(c,0,-34,14,14,scarlet,maroon);break;
    case 'medals':
      for(const x of [-39,39]){
        floor(c,x-24,-112,48,62,blue);rect(c,x-9,-108,18,58,scarlet);
        oval(c,x,-41,35,34,gold,wood);shape(c,x,-41,25,10,cream,wood,.52);
      }
      break;
  }
}

function road(c,id) {
  const steel='#7b7f91',zinc='#b5bbc2';
  switch(id) {
    case 'flyover':
      for(const d of sides){
        const x=d*56;
        floor(c,x-12,-108,24,99,steel);
        floor(c,x-21,-18,42,15,zinc);
        poly(c,[[x-31,-100],[x+31,-100],[x+10,-67],[x-10,-67]],zinc);
        rect(c,x-9,-68,4,50,zinc);
        for(let i=0;i<4;i++)rect(c,x+3,-62+12*i,6,6,dusk);
      }
      floor(c,-89,-117,178,24,dusk);hazard(c,-89,-114,178);
      lattice(c,-89,-141,178,25,zinc);
      floor(c,-31,-147,62,28,maroon);
      for(const x of [-21,0,21])line(c,[[x-6,-142],[x+1,-133],[x-6,-125]],lemon,6);
      break;
    case 'wreck':
    case 'van': {
      const delivery=id==='van';
      if(delivery){
        floor(c,-83,-107,102,77,cream);rect(c,-80,-72,96,10,scarlet);
        floor(c,20,-90,47,45,maroon);floor(c,33,-84,30,30,sea);
        shape(c,-35,-67,32,12,gold,wood,.5);
      }else{
        poly(c,[[-66,-58],[-41,-94],[9,-90],[45,-53]],maroon);
        poly(c,[[-48,-59],[-34,-85],[-16,-85],[-16,-60]],blue);
        poly(c,[[-12,-59],[-11,-83],[3,-82],[25,-59]],dusk);
        line(c,[[43,-48],[63,-88],[75,-88]],steel,9);
      }
      poly(c,[[-86,-54],[65,-54],[83,-42],[79,-19],[-86,-22]],delivery?scarlet:wood);
      rect(c,-79,-39,149,5,delivery?cream:maroon);
      for(const d of sides)tire(c,d*49,-22,19,steel);
      floor(c,69,-51,12,10,gold);break;
    }
    case 'tyres':
      for(const x of [-48,28]){
        for(let i=0;i<(x<0?3:5);i++){
          const y=-15-i*24;
          floor(c,x-34,y-13,68,24,dusk);oval(c,x,y-12,34,8,steel,ink);
          oval(c,x,y-12,22,4,ink);
          for(let j=0;j<5;j++)line(c,[[x-28+j*12,y-4],[x-20+j*12,y+7]],ink,4);
        }
      }
      tire(c,-6,-37,35,wood);break;
    case 'water':
      lattice(c,-53,-75,106,65,tan);
      floor(c,-64,-127,128,64,wood);
      for(let x=-55;x<64;x+=11)rect(c,x,-127,5,63,tan);
      for(const y of [-115,-85])floor(c,-68,y,136,9,steel);
      poly(c,[[-79,-125],[0,-154],[79,-125]],maroon);
      line(c,[[59,-76],[76,-76],[76,-23]],zinc,9);break;
    case 'garage':
      floor(c,-79,-118,158,115,wood);
      for(let i=0;i<10;i++)rect(c,-77+i*16,-112,7,106,maroon);
      floor(c,-66,-88,99,85,ink);
      for(let i=0;i<4;i++)floor(c,-64,-86+i*12,95,12,steel);
      floor(c,43,-88,27,84,dusk);rect(c,47,-83,18,22,lemon);
      hazard(c,-88,-120,176);tire(c,-16,-117,29,zinc);break;
    case 'bus':
      floor(c,-87,-112,174,91,tan);
      for(let x=-81;x<72;x+=28)floor(c,x,-101,23,37,dusk);
      hazard(c,-84,-54,168);
      for(const d of sides)tire(c,d*49,-21,18,steel);
      break;
    case 'ramp':
      poly(c,[[-86,-6],[74,-99],[74,-6]],steel);
      for(let y=-15;y>-86;y-=18)rect(c,67+(y+91)*-1.6,y,(y+91)*1.6,5,dusk);
      at(c,-86,-8,()=>{c.rotate(-.53); hazard(c,0,-12,183);});break;
    case 'barrel':
      floor(c,-56,-123,112,111,maroon);oval(c,0,-10,56,9,wood,ink);oval(c,0,-123,56,10,tan,ink);
      for(const y of [-99,-38])floor(c,-60,y,120,10,zinc);hazard(c,-54,-74,108);break;
    case 'flare':
      lattice(c,-23,-116,46,110,scarlet);floor(c,-45,-113,90,16,steel);
      oval(c,0,-125,32,32,'#ff440052');oval(c,0,-123,20,20,scarlet,ink);oval(c,0,-125,11,14,lemon);break;
    case 'barrier':
      for(const d of sides)floor(c,d*64-11,-104,22,101,zinc);
      for(const y of [-97,-56])hazard(c,-89,y,178);break;
    case 'heap':
      for(let i=0;i<8;i++)at(c,(i*53%103)-43,-98+i*11,()=>{c.rotate(i*.3);floor(c,-36,-13,72,26,i%2?steel:wood);oval(c,-26,0,5,5,ink);});
      tire(c,39,-32,29,tan);break;
    case 'fire':
      for(const d of sides){
        poly(c,[[0,-10],[d*49,-27],[d*76,-82],[d*41,-69],[d*38,-120],[0,-87]],scarlet);
        poly(c,[[0,-12],[d*43,-52],[d*25,-56],[0,-116]],lemon,scarlet);
      }
      floor(c,-55,-26,110,22,dusk);break;
  }
}

function turf(c,x,y,w,h){
  poly(c,[[x,y],[x+w,y],[x+w-5,y+h*.54],[x+w-22,y+h],[x+19,y+h],[x+5,y+h*.61]],'#d69c5c');
  for(let i=0;i<9;i++){
    const u=x+21+i*53%(w-45),v=y+31+29*i%(h-38);
    oval(c,u,v,6+i%3,4,i%2===0?cream:wood);
  }
  poly(c,[[x-4,y],[x+12,y-17],[x+w*.57,y-18],[x+w-13,y-14],[x+w+5,y],[x+w-15,y+23],
    [x+w*.62,y+12],[x+w*.45,y+25],[x+26,y+11],[x+4,y+19]],'#94d538');
  line(c,[[x+3,y],[x+16,y-13],[x+w*.57,y-14],[x+w-13,y-10]],'#dcf071',5);
}
function island(c,id) {
  switch(id) {
    case 'cliff':
      turf(c,-83,-105,165,99);
      poly(c,[[-55,-4],[-44,-44],[-11,-68],[23,-57],[43,-6]],wood);
      poly(c,[[-47,-4],[-37,-39],[-13,-56],[17,-49],[33,-4]],dusk);
      for(const x of [38,56,71])line(c,[[48,-117],[x,-143+x%8]],olive,5);
      break;
    case 'wind':
      plank(c,-53,-150,12,141);
      poly(c,[[-40,-141],[74,-93],[64,-66],[-40,-92]],scarlet);
      for(let i=0;i<3;i++)line(c,[[-25+34*i,-132+14*i],[-27+34*i,-91+9*i]],white,13);
      oval(c,-43,-116,9,25,dusk,cream);turf(c,-77,-48,91,46);break;
    case 'radar':
      lattice(c,-33,-71,66,65,cream);
      at(c,-3,-82,()=>{
        c.rotate(-.5);oval(c,0,0,66,32,blue,ink);oval(c,0,-14,69,21,cream,ink);
        line(c,[[0,-14],[0,-65]],ink,6);oval(c,0,-65,11,10,scarlet,ink);
      });break;
    case 'burrow':
      turf(c,-80,-81,160,79);
      oval(c,0,-34,35,31,wood,ink);oval(c,0,-29,26,24,ink);
      flag(c,28,-95,scarlet);break;
    case 'hollow':
      turf(c,-82,-70,163,66);turf(c,-35,-126,116,76);
      for(const d of sides)oval(c,d*39,-28,20,18,dusk,wood,6);break;
    case 'crater':
      oval(c,0,-44,87,40,wood,ink);oval(c,0,-56,88,36,tan,wood);
      oval(c,0,-57,72,27,dusk,wood,7);oval(c,6,-65,48,13,ink);
      for(let i=0;i<5;i++)oval(c,28*i-61,-22+i%2*4,9,7,cream,wood);
      break;
    case 'box':
      plank(c,-68,-118,136,113);
      for(const d of sides)line(c,[[d*54,-108],[-d*54,-13]],wood,14);
      floor(c,-39,-99,78,78,white);rect(c,-11,-91,22,62,scarlet);rect(c,-31,-72,62,23,scarlet);break;
    case 'geyser':
      oval(c,0,-17,82,16,blue,mint,4);
      poly(c,[[-23,-15],[-32,-84],[-76,-93],[-61,-106],[-13,-82],[4,-133],[14,-66],[54,-99],[68,-87],[29,-62],[14,-12]],mint,cream,4);
      for(const x of [-45,41,66])oval(c,x,-117+Math.abs(x)%15,8,9,white);break;
    case 'grass':
      for(let x=-64;x<67;x+=20)poly(c,[[x-11,-31],[x+Math.sin(x)*20,-90-x%33],[x+14,-25]],x%3?olive:mint);
      turf(c,-81,-39,162,38);break;
    case 'boat':
      plank(c,-11,-142,11,93);
      poly(c,[[6,-143],[70,-73],[6,-73]],white);line(c,[[13,-121],[54,-78]],scarlet,11);
      poly(c,[[-87,-56],[87,-56],[51,-11],[-56,-11]],wood);
      line(c,[[-80,-49],[79,-49]],gold,7);hoop(c,-20,-42,20);
      oval(c,3,-8,78,7,mint);break;
    case 'cove':
      oval(c,0,-18,88,17,blue,mint,6);
      turf(c,-78,-72,84,66);turf(c,17,-96,67,86);break;
    case 'daisy':
      line(c,[[0,-6],[-8,-53],[1,-89]],olive,12);
      for(let i=0;i<9;i++){
        const a=i*TAU/9;
        oval(c,Math.sin(a)*39,-89+Math.cos(a)*39,18,18,white,wood);
      }
      oval(c,0,-89,28,28,lemon,wood);break;
    case 'bones':
      for(const d of sides){
        line(c,[[56*d,-90],[-56*d,-25]],cream,20);
        for(const x of [-12,12]){
          oval(c,d*56+x,-90,16,18,white,wood);
          oval(c,-d*56+x,-25,16,18,white,wood);
        }
      }
      break;
  }
}

function crossing(c,world,open) {
  const [,rim,bevel,road,light]=palettes[world];
  for(const d of sides){
    floor(c,d*69-10,-79,20,78,rim);
    floor(c,d*69-16,-20,32,19,bevel);
    oval(c,d*69,-79,15,14,open?mint:scarlet,ink,4);
    at(c,d*69,-50,()=>{
      if(open)c.rotate(d*1.41);
      floor(c,d<0?0:-69,-7,69,14,light);
      for(let j=1;j<4;j++)rect(c,-d*j*17-4,-6,9,12,road);
    });
  }
  if(open)return;
  switch(world){
    case beach: hoop(c,0,-52,24);break;
    case track: checker(c,-32,-66,64,32,8);break;
    case paper: shape(c,0,-52,32,18,lemon,wood,.62);break;
    case shop: present(c,-20,-29,40,42,scarlet,gold);break;
    case forest: blade(c,0,-51,28);break;
    case table: shape(c,0,-50,29,10,cream,olive,.5);break;
    case highway: tire(c,0,-50,26,scarlet);break;
    case chalk: oval(c,0,-50,22,22,cream,wood);line(c,[[-14,-36],[14,-64]],scarlet,7);break;
  }
}
const painters={
  [beach]:seaside,[track]:factory,[paper]:parchment,[shop]:storefront,
  [forest]:mill,[table]:field,[highway]:road,[chalk]:island
};
function prop(c,d,b,time,{player}={}) {
  if(b.id.startsWith('outer-'))return;
  const y=b.y+FOOT+b.h/2;
  const height=b.id==='pass'?1:Math.min((b.h+42)/150,(y-2)/164);
  c.save();
  c.translate(b.x,y);c.scale(b.w/180,height);c.lineJoin='round';
  if(player&&player.y+FOOT<y&&player.y+FOOT>y-height*165&&Math.abs(player.x-b.x)<b.w/2+14)c.globalAlpha*=.46;
  oval(c,0,-2,89,13,'#120c1c44');
  if(b.id==='pass')crossing(c,d.universe,b.opened);
  else painters[d.universe](c,b.id);
  c.restore();
}
function air(c,room,layout,time,{reducedMotion=false}={}) {
  const t=reducedMotion?0:time,world=room.universe;
  c.save();c.globalAlpha*=.66;
  for(let i=0;i<36;i++){
    const cycle=(i*67%103/103+t*.12)%1;
    const x=35+(i*431)%1725+Math.sin(cycle*TAU)*21;
    const y=96+(i*274)%951-cycle*80;
    const r=(2+i%4)*Math.sin(cycle*Math.PI);
    switch(world){
      case beach: oval(c,x,y,Math.abs(r),Math.abs(r),'#ffffff32',white);break;
      case track: rect(c,x-r,y,r*3,3,lemon);break;
      case paper: poly(c,[[x-r,y-r],[x+2*r,y],[x+r,y+r],[x-r,y]],cream,null);break;
      case shop: line(c,[[x-r,y],[x+r,y]],lemon);line(c,[[x,y-r],[x,y+r]],white);break;
      case forest: oval(c,x,y,Math.abs(r),Math.abs(r*.6),'#edff54');break;
      case table: rect(c,x,y,r,r,cream);break;
      case highway: line(c,[[x,y],[x+r,y-2*r]],'#ffa138');break;
      case chalk: line(c,[[x,y],[x+r*4,y-r*.5],[x+r*5,y]],white);break;
    }
  }
  c.restore();
}

const sprites={
  [beach]:{
    flasks:'Pont de bouteilles. Cinq flacons verts et turquoise sertis dans les suspentes, col rouge et bande crème. Faire remonter les deux câbles au centre entre les pieux noués.',
    balloons:'Grappes du vent. Quatre ballons bombés rouge, jaune, bleu et menthe, reflets blancs décalés vers la gauche. Descendre les ficelles vers une petite nacelle brune.',
    kiosk:'Buvette des dunes. Étal étroit aux trois flacons glacés derrière le comptoir. Alterner les bandes tomate et ivoire sur la toile du toit en pente.',
    crabpot:'Casier de plage. Grande caisse de bois ajourée, montants de pin blond et cordage horizontal écru. Épaissir les deux traverses clouées.',
    umbrella:'Parasol à festons. Mât de bois mince sous une toile bicolore. Huit pans rouges et crème retombant chacun en pointe au bord du dôme.',
    cone:'Glace des vacances. Une boule rose fraise déborde largement sur le cornet ambré, gaufrette striée en biais et reflet de vanille au sommet.',
    sandcastle:'Fort de sable. Modeler les tours en sable humide, créneaux plus clairs au soleil. Détacher une flamme de fanion sur la crête.',
    skiff:'Barque de secours. Coque crème effilée à liston rouge, bouée rouge et blanche posée en travers du plat-bord, quille sombre et plate.',
    shell:'Éventail de nacre. Coquille dressée aux nervures rayonnantes, alterner ivoire et corail entre les côtes. Petite charnière ovale au pied.',
    basket:'Consigne de la jetée. Cageot de bois blond, quatre bouteilles vertes dont une plus haute. Une latte clouée cache le bas des flacons.',
    cap:'Capsule du rivage. Disque vermillon à bord dentelé, sertissage foncé et double éclat blanc suivant le galbe du métal, sans inscription.',
    pass:'Écluse à bouée. Deux mâts de bois encadrent une lisse crème et une bouée rayée. Ouverte, redresser les demi-lisses, retirer la bouée et allumer deux feux menthe.',
    ring:'Bouée du poste de nage. Anneau épais rouge marin, quatre attaches blanches équidistantes et ouverture ronde aux reflets bleu pétrole.',
    glass:'Paire de consigne. Grand flacon turquoise à gauche et petit vert pomme à droite, goulots capsulés et bandeaux crème sans marques.',
    star:'Étoile échouée. Cinq grosses pointes corail écartées autour du disque nacré, ombre de contact bordeaux sous les branches.'
  },
  [track]:{
    start:'Portique de départ. Deux fûts à damier portent une traverse en treillis jaune. Suspendre trois feux brillants rouge, orange et vert au-dessus de la ligne.',
    ramp:'Tremplin de fortune. Triangle de madriers en forte pente vers la droite, roue à moyeu jaune sous le plan incliné bordé de noir et de jaune.',
    wheels:'Transmission de la piste. Trois roues à pneus noirs disposées en triangle. Relier le moyeu rouge supérieur aux axes du bas avec deux courroies claires.',
    bleachers:'Gradins techniques. Quatre rangées de cinq sièges carrés, jaune puis rouge, sur une structure bleu ardoise à marches soulignées de blanc.',
    trampoline:'Tapis de rebond. Plateau bleu à tranche claire sur ressorts hélicoïdaux apparents. Ajouter un socle strié de bandes noires et jaunes.',
    fan:'Soufflerie de rampe. Boîtier bleu nuit, grand cercle ivoire et cinq pales jaunes trapézoïdales autour du moyeu rouge. Laisser les coins du cadre visibles.',
    gears:'Double engrenage. Grande couronne crème à gauche, pignon gris en bas à droite. Découper les dents sur deux diamètres et foncer les bagues des moyeux.',
    scoreboard:'Tableau des temps. Deux pieds en acier portent un afficheur violet. Grille de dix colonnes de voyants ambre, bande à damier sous le panneau.',
    tire:'Pneu de réserve. Gomme noire de profil, jante jaune citron autour du moyeu sombre. Renforcer le contour extérieur pour détacher la roue du sol.',
    plank:'Barricade du jury. Petits tréteaux de pin sous une barre à rayures obliques. Un drapeau rouge dépasse près de la patte droite.',
    barrel:'Bidon de piste. Cylindre court à cerclages sombres, couvercle elliptique de métal. Distinguer sa paroi du quadrillage bleu par un éclat chaud.',
    bell:'Chronomètre des essais. Cadran blanc dans une lunette gris acier, bouton de remontage au sommet et aiguilles rouges divergeant vers midi et quatre heures.',
    pass:'Juge à damier. Traverses orange sur pivots gris. Fermées, centrer le panneau à damier noir et blanc. Ouvertes, dégager la piste, barres levées et voyants verts.',
    springs:'Ressort de réglage. Spire métallique haute entre deux semelles rayées noir et or légèrement décalées, jour sombre entre chaque tour.'
  },
  [paper]:{
    blue:'Fort de la pente bleue. Trois tours crénelées de carton ocre, celle du centre plus haute. Portes et accessoires de papier bleu azur.',
    red:'Fort du camp rouge. Trois donjons étagés en papier sablé. Découper les créneaux en rectangles clairs et souligner les ouvertures de rouge brique.',
    stage:'Fronton de théâtre. Quatre colonnes d’ivoire à plis dorés sur trois marches. Rideau pourpre entre les fûts et soleil découpé au milieu du tympan de terre cuite.',
    boulder:'Rocher du grand virage. Bloc rond facetté de carton épais, pan crème éclairé en haut à gauche, face sombre prune au pied et fissure noire en escalier.',
    cart:'Chariot des coulisses. Deux lattes fauves sur des roues à moyeu de bois écartées. Un mince drapeau bleu marque le côté gauche.',
    lyre:'Lyre de scène. Caisse étroite de bois doré montant en deux cornes. Séparer chaque corde verticale par un trait foncé sur fond de parchemin.',
    drums:'Tambour de la pente. Fût rouge garni de cordelettes ivoire en zigzag, large peau claire en ellipse et anneau doré au bas.',
    urn:'Amphore découpée. Panse de céramique orangée aux deux grandes anses brunes ajourées, col resserré et bandes contrastées comme des collages.',
    bust:'Fragment de marbre. Monolithe de papier blanc irrégulier coupé en biseau, fêlure couleur de miel dans la face gauche et piédestal cannelé.',
    steps:'Gradins de carton. Empiler en retrait des dalles crème bordées de brun. Bande chaude au nez de chaque marche et large assise horizontale.',
    cypress:'Cyprès de décor. Cime vert olive haute et serrée sur un tronc mince. Détacher les plans sombres des replis comme des feuilles collées.',
    scroll:'Parchemin des paris. Feuillet ivoire entre deux cylindres verticaux aux bouts dorés. Quatre bandes brunes, dernière plus courte, sans texte lisible.',
    coins:'Trésor du virage. Trois monnaies dorées disposées en pyramide, tranche de cuivre et soleil à six rais taillé dans chaque face.',
    pass:'Rideau solaire. Deux battants ocre se rejoignent sur un soleil doré dentelé. À l’ouverture, relever les bras, retirer le soleil et verdir les feux des colonnes.'
  },
  [shop]:{
    window:'Vitrine aux cinq étoiles. Sur fond de verre bleu nuit, poser locomotive et cadeau sous un avion jaune. Reflets obliques, store rayé vert et blanc, fronton rouge à cinq étoiles.',
    train:'Locomotive de bois. Cabine rouge à hublot turquoise, cheminée droite et trois roues noires à moyeux jaune miel. Donner au châssis le poli du vernis.',
    rackets:'Raquettes de démonstration. Deux manches bruns croisés, têtes ovales turquoise, cordage clair bien séparé et balle jaune en bas à droite.',
    till:'Caisse à touches. Tiroir vert à poignée de laiton, clavier ivoire incliné terminé par une colonne rouge. Afficheur sombre à bâtons lumineux menthe.',
    shelves:'Rayon de boîtes. Trois étagères épaisses, cinq coffrets colorés par rangée, étiquette claire et petit pentagone par emballage, fond de bois foncé.',
    crate:'Cadeaux en attente. Paquet bas rouge avec nœud ivoire à gauche, paquet haut bleu avec ruban jaune à droite, arêtes brillantes en haut.',
    ball:'Ballon gonflable. Quartiers courbes de rouge, miel et turquoise alternés avec le blanc, petit raccord rond au centre de la sphère.',
    blocks:'Cubes de construction. Deux cubes turquoise et rouge, un troisième bleu à cheval sur les autres. Inscrire triangle, losange et pentagone dans trois cadres crème.',
    track:'Rail à assembler. Segment en diagonale descendant vers la droite, deux rails noirs reliés par sept courtes traverses de bois clair.',
    plane:'Avion verni. Vue de dessus, ailes rouges à deux bandes crème, hélice dorée et cockpit rond turquoise sur le fuselage marine.',
    drum:'Tambour du rayon musique. Peau ivoire tendue sur un petit cylindre laqué rouge, laçage blanc en dents de scie et jante inférieure jaune.',
    rocket:'Fusée de vitrine. Corps blanc élancé au cône rouge, hublot rond bleu à reflet vert et deux grands ailerons écarlates servant de pieds.',
    pass:'Barrière cadeau. Au centre des lisses en bois, paquet rouge ceint d’or lorsque le passage est fermé. Le retirer et ranger les bras contre les bornes vertes pour ouvrir.',
    cards:'Cartes de collection. Éventail de trois cartons crème, étoile bleue au centre et deux étoiles rouges sur les côtés, liserés noirs.',
    bearings:'Roues de rechange. Deux pneus de jouet posés debout, petit moyeu turquoise à gauche et grand moyeu vermillon à droite, bagues foncées.'
  },
  [forest]:{
    ledge:'Balcon des sauts. Mur de terre en gradins, lèvres en gazon vert vif, double flèche blanche et fanion de crête.',
    blade:'Lame de scierie. Disque dentelé acier sur planche, écrou doré et moyeu rouge.',
    hollow:'Galerie basse. Entrée noire étayée de poutres, deux chevrons jaunes sous le linteau.',
    stump:'Souche du ravin. Fût roux à racines évasées, coupe elliptique aux cernes dorés.',
    cliff:'Mur des sapins. Paroi à deux niveaux herbeux, un conifère de taille différente sur chacun.',
    sawpit:'Fosse mécanique. Deux scies jumelles masquées à la base par une lisse jaune rayée.',
    moss:'Bosquet suspendu. Pin haut à gauche et jeune pousse à droite sur une motte moussue.',
    stilt:'Plateforme haute. Platelage sur poteau axial, jambes de force en V et bande de danger.',
    chains:'Scie captive. Deux files de maillons métalliques sur les montants boisés encadrent la lame.',
    fall:'Chute du sous-bois. Filets turquoise sur une marche de terre et bourrelet d’écume blanche.',
    wedge:'Escalier de mousse. Six ressauts de terre brune à lèvres vertes montant vers la droite.',
    log:'Réserve de rondins. Trois coupes circulaires en pyramide, double cerne sur la bûche haute.',
    pass:'Coupe forestière. Lisses vert tendre jointes sous un disque denté. Retirer la lame et relever les bras pour ouvrir.',
    tooth:'Dents de la fosse. Trois triangles blancs très aigus fixés sur une semelle en bois.',
    berries:'Récolte du chemin. Trois fruits rouge vif sur tiges coudées, reflets blancs et motte verte.'
  },
  [table]:{
    hangar:'Hangar miniature. Toit cintré olive, grande baie noire à seuil doré abritant un avion rouge.',
    tank:'Blindé de collection. Cinq galets sombres sous une caisse verte, tourelle à canon horizontal.',
    bunker:'Abri de table. Trois meurtrières noires sous dalle débordante et deux rangs de sacs beiges.',
    balloon:'Ballon captif. Enveloppe ivoire ovale cerclée de brun, deux suspentes vers une petite nacelle.',
    hatch:'Trappe du poste. Cercles olive enchâssés dans trois planches, fanion bleu à gauche.',
    duckboards:'Caillebotis de réserve. Quatre planches verticales en pin reliées par deux lattes clouées.',
    barbed:'Concertina. Huit boucles de fil sombre à pointes claires retenues par trois piquets.',
    map:'Carte de campagne. Planchette ocre, feuille ivoire, trajet bleu anguleux et deux points rouges.',
    pass:'Contrôle du front. Étoile ivoire sur bras de bois fermés, bras levés sans étoile et feux verts à l’ouverture.',
    drums:'Dépôt de carburant. Deux fûts olive de même hauteur à double renfort vert sombre.',
    plane:'Avion de liaison. Ailes bleues à bandes crème et cockpit menthe vus du dessus.',
    crate:'Caisses de réserve. Deux cubes en bois clair accolés aux renforts en croix brune.',
    quills:'Courrier de campagne. Feuille lignée crème et longue plume blanche dans un encrier bleu nuit.',
    letters:'Enveloppe cachetée. Rabat blanc triangulaire retenu par une pastille de cire rouge.',
    medals:'Décorations. Deux disques dorés étoilés suspendus à des rubans bleus rayés de rouge.'
  },
  [highway]:{
    flyover:'Viaduc du tournoi. Piles de béton à chapiteaux évasés, tablier rayé et trois chevrons jaunes sur panneau rouge.',
    wreck:'Carcasse accidentée. Habitacle bordeaux cabossé, vitres dépareillées et tuyau tordu à droite.',
    tyres:'Mur de pneus. Deux piles inégales de gomme crantée et roue rouillée dressée devant.',
    water:'Château d’eau. Cuve en douelles cerclées, toit rouge conique et conduite coudée sur treillis.',
    garage:'Atelier des épaves. Bardage rouille, rideau métallique baissé à moitié et roue en enseigne.',
    bus:'Autocar abandonné. Caisse ocre à six baies sombres, bande jaune rayée au-dessus des roues.',
    van:'Fourgon du circuit. Cabine rouge, caisse crème à bande vermillon et soleil jaune découpé.',
    ramp:'Bretelle de saut. Rampe en acier nervuré bordée de diagonales noires et jaunes.',
    barrel:'Réserve sous pression. Bidon bordeaux à deux anneaux de zinc et bandeau de danger.',
    flare:'Balise de course. Feu rouge à cœur jaune sur pylône ajouré écarlate.',
    barrier:'Barrage routier. Deux lisses zébrées sur potelets en béton gris clair.',
    heap:'Ferraille. Plaques rouillées et grises rivetées en désordre derrière une roue.',
    fire:'Brasier du déchet. Flammes orange à cœur citron au-dessus d’un bac noir.',
    pass:'Péage à roue. Pneu à moyeu rouge entre bras gris. Enlever le pneu et lever les bras pour ouvrir.'
  },
  [chalk]:{
    cliff:'Corniche friable. Grande motte ocre à chapeau vert dentelé, poche sombre dans la falaise et touffe haute à droite.',
    wind:'Manche à air. Cône souple à rayures rouges et blanches tendu à droite sur mât de bois.',
    radar:'Parabole. Coupe bleue à intérieur crème, capteur rouge oblique et socle en treillis.',
    burrow:'Terrier de guet. Trou rond noir sous coiffe gazonnée et fanion rouge à droite.',
    hollow:'Double galerie. Deux mottes étagées et deux cavités ovales au niveau inférieur.',
    crater:'Impact profond. Ellipses brunes autour du trou violet, cinq éclats de craie devant.',
    box:'Caisse de secours. Planches en croix et panneau blanc à croix rouge au centre.',
    geyser:'Évent marin. Jet turquoise à bras dentelés, trois gouttes blanches et bassin bleu.',
    grass:'Touffe de crête. Sept brins triangulaires vert sombre sur une mince lèvre de terre.',
    boat:'Canot de poche. Voile blanche barrée de rouge et bouée sur une coque de bois.',
    cove:'Anse des courants. Deux rochers coiffés de gazon séparés par un bras d’eau bleu.',
    daisy:'Marguerite géante. Neuf pétales blancs autour du disque jaune sur une tige coudée.',
    pass:'Pont interdit. Disque blanc barré de rouge sur lisses vertes. Relever les bras et retirer le disque pour ouvrir.',
    bones:'Fossiles de plage. Deux os ivoire croisés aux extrémités rondes cernées de brun.'
  }
};
const briefs={
  [beach]:'Trois jetées entre sable et lagunes rejoignent le pont de bouteilles, les ballons et la buvette rayée.',
  [track]:'Le circuit sur papier quadrillé relie la ligne à damier aux ressorts par des croisements et des virages en épingle.',
  [paper]:'Des pistes à frises grecques relient les deux forts en carton, le théâtre et le virage du rocher.',
  [shop]:'Sur le parquet du magasin, la boucle du petit train encadre les cubes entre la vitrine et le rayon des maquettes.',
  [forest]:'Les balcons de terre à bord vif forment un escalier entre sapins, scie et souche au-dessus des ravins.',
  [table]:'Le front de table serpente entre cratères et passerelles en planches devant le hangar, le blindé et les sacs de sable.',
  [highway]:'Des bretelles en lacets sous le viaduc rayé contournent les carcasses et la citerne sur fond de ville nocturne.',
  [chalk]:'Des langues de gazon à flancs friables séparent les anses entre la manche à air, la grande cavité et le radar.'
};

const core=(world,plan)=>({plan,ground,prop,air,sprites:sprites[world],brief:briefs[world]});
export default {
  [beach]:core(beach,shell), [track]:core(track,grid), [paper]:core(paper,theatre), [shop]:core(shop,inventory),
  [forest]:core(forest,shelf), [table]:core(table,trenches), [highway]:core(highway,clover), [chalk]:core(chalk,headland)
};
