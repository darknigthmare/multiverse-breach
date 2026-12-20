// The routes are authored in actor coordinates. Scenery sits on its footprint,
// with the foot offset applied once for the walkways and once for the props.
import { TAU, cream, gold, ink, rect, line, poly, oval, at, flag, glow, floor } from './mosaicFacadeBrushes.js';
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';

const sky='Nyan Cat', lot='Oliver Tree', carpark='PSY', stadium='Rammstein', tunnel='Rob Zombie';
const tank='Seaman', roof='Shakira', gallery='Splice', house='Sub Urban', ship='Subverse — Safe Galactic Rebellion';
const solid=(id,...dimensions)=>block(id,'stacks',...dimensions);
const low=(id,...dimensions)=>block(id,'plinth',...dimensions);
const tower=(id,...dimensions)=>block(id,'tower',...dimensions);
const door=(x,y,w=98)=>block('pass','gate',x,y,w,42);
const sprint=(world,road,...steps)=>run(...STREET_ROUTES[world].slice(3),...steps.map(i=>road[i]));

// Parallel ribbons of pixels. Stairs change colour only at their landings.
function spectrum() {
  const high=[[80,248],[332,248],[332,95],[621,95],[621,208],[768,208],[768,273],[1108,273],[1108,89],[1364,89],[1364,245],[1740,245]];
  return {
    landmarks:[
      tower('prism',872,437,325,145), solid('island',523,411,193,172), tower('scope',1203,423,130,158),
      solid('cassette',228,401,155,183),solid('rocket',1546,420,163,161),
      low('crystal',324,646,131,95),low('cloud',1477,644,154,83),low('mint',685,656,64,69),
      low('sun',565,925,136,104),low('moon',1211,914,183,110),low('disc',177,909,110,96),
      low('comet',1447,917,137,109),low('star',918,112,112,97),door(1384,419,92)
    ],
    sites:[site('A',332,95,'Palier des étoiles','Star landing'),site('B',1563,772,'Queue de comète','Comet tail')],
    flow:sprint(sky,high,1,3,6,8,10),
    paths:[
      path('violet',77,...high),
      path('blue',61,[80,248],[80,1040],[1740,1040],[1740,245]),
      path('indigo',76,[80,556],[370,556],[370,248],[332,248]),
      path('green',81,[370,556],[1384,556],[1384,245]),
      path('red',67,[621,208],[664,208],[664,556]),
      path('gold',66,[1108,273],[1108,556],[1740,556]),
      path('cyan',62,[820,556],[820,1040]),
      path('orange',94,[80,772],[1740,772]),
      path('arch',57,[442,556],[442,772],[352,772],[352,1040]),
      path('step',62,[820,692],[926,692],[926,630],[1108,630],[1108,772],[1039,772],[1039,1040]),
      path('stairs',63,[1323,1040],[1323,772],[1341,772],[1341,556]),
      path('pier',61,[1637,556],[1637,772],[1563,772],[1563,1040])
    ]
  };
}

// A single long descent folding back on itself, with a much shorter lift.
function switchbacks() {
  const drop=[[82,109],[469,109],[696,255],[953,94],[1299,94],[1471,269],[1594,269],[1723,132],[1740,245]];
  return {
    landmarks:[
      solid('ramp',742,431,365,148),low('scooter',1115,432,171,140),tower('lift',1408,418,137,168),
      tower('silo',321,405,212,187),solid('depot',1607,430,121,119),
      low('cone',247,638,94,83),low('rubble',1002,649,101,58),low('van',1600,646,157,126),
      low('spring',606,916,160,119),low('beam',1173,924,243,92),low('fence',1514,924,207,75),
      low('tyre',250,926,115,111),low('crate',755,96,121,91),door(486,423,86)
    ],
    sites:[site('A',469,109,'Sommet du tremplin','Launch platform'),site('B',1652,785,'Aire de réception','Landing zone')],
    flow:sprint(lot,drop,1,2,4,5,7),
    paths:[
      path('start',75,...drop),
      path('sweep',87,[1740,245],[1471,269],[1290,269],[1264,327],[1264,536],[535,536],[410,656],[528,765],[1096,765],[1198,838],[1407,785],[1652,785],[1740,812]),
      path('lift',68,[469,109],[486,251],[486,584]),
      path('ledge',58,[696,255],[978,255],[978,536]),
      path('canal',71,[82,109],[82,688],[157,776],[528,765]),
      path('bank',61,[82,539],[486,539]),
      path('corner',68,[978,536],[817,739],[817,1040]),
      path('bend',66,[1096,765],[1264,536],[1740,536]),
      path('fence',66,[1740,245],[1740,1040],[124,1040],[157,776]),
      path('bar',62,[410,656],[378,774],[378,1040]),
      path('return',70,[1096,765],[1004,851],[1004,1040]),
      path('brake',60,[1407,785],[1352,865],[1352,1040]),
      path('conveyor',58,[1407,785],[1499,536],[1506,269])
    ]
  };
}

// The numbered bays are served by short parallel aisles opening onto a
// central square. Yellow routes go behind the garages, blue tiles in front.
function bays() {
  const aisle=[[88,248],[251,248],[251,112],[483,112],[483,248],[841,248],[841,105],[1047,105],[1047,245],[1435,245],[1435,88],[1648,88],[1648,245],[1740,245]];
  return {
    landmarks:[
      solid('rig',822,437,343,147),solid('taxi',445,421,192,166),solid('coupe',1193,419,169,168),
      solid('garage',1556,424,204,153),tower('pay',190,420,103,166),
      low('speaker',395,654,134,140),low('turntable',1520,644,175,125),
      low('barrier',280,915,189,123),low('machine',637,926,135,109),low('sedan',1193,928,242,88),
      low('amp',1484,912,109,91),low('beam',665,138,179,93),low('cart',1231,105,148,104),door(1351,417,99)
    ],
    sites:[site('A',251,112,'Caisse du parking','Car park till'),site('B',1280,775,'Baie de mixage','Mixing bay')],
    flow:sprint(carpark,aisle,1,3,6,8,10),
    paths:[
      path('rear',72,...aisle),
      path('frame',75,[88,248],[88,1040],[1740,1040],[1740,245]),
      path('forecourt',81,[88,549],[1740,549]),
      path('floor',92,[88,775],[1740,775]),
      path('booth',59,[291,112],[291,775]),
      path('left',65,[483,248],[598,248],[598,775]),
      path('entrance',71,[820,549],[820,1040]),
      path('right',65,[1047,245],[1047,775],[1002,775],[1002,1040]),
      path('pit',59,[1351,245],[1351,775],[1398,775],[1398,1040]),
      path('lift',63,[498,775],[498,1040]),
      path('bay',60,[1651,549],[1651,1040]),
      path('mix',57,[1280,549],[1280,775])
    ]
  };
}

// An oval seating bowl split by the lighting avenue. The service route runs
// behind both towers at the north end and returns along the outside aisles.
function bowl() {
  const rim=[[78,395],[178,210],[409,103],[665,88],[897,170],[1136,88],[1392,107],[1619,219],[1740,392]];
  return {
    landmarks:[
      tower('stage',843,437,265,154),tower('left',548,427,135,159),tower('right',1133,434,138,155),
      solid('stands',276,411,208,178),solid('balcony',1511,436,232,146),
      low('rack',229,648,156,135),low('grille',1543,658,150,128),
      low('console',644,920,194,111),low('stack',1178,923,192,94),
      low('case',337,898,150,86),low('drums',1462,930,147,83),low('bus',896,277,199,88),
      low('fan',979,658,103,111),door(1300,454,117)
    ],
    sites:[site('A',409,103,'Sommet des gradins','Top tier'),site('B',1630,831,'Fosse de la régie','Control pit')],
    flow:sprint(stadium,rim,1,2,4,6,7),
    paths:[
      path('rim',81,...rim),
      path('lower',84,[78,395],[78,762],[223,807],[527,816],[817,816],[1256,816],[1630,831],[1740,736],[1740,245]),
      path('front',83,[78,549],[1740,549]),
      path('runway',117,[820,549],[820,1040]),
      path('truss',63,[409,103],[429,302],[429,549],[385,669],[527,816],[491,909],[491,1040]),
      path('beam',63,[665,88],[665,549]),
      path('beam-return',66,[1136,88],[1022,187],[1022,549]),
      path('stage-door',72,[1392,107],[1300,238],[1300,549],[1368,689],[1256,816],[1359,903],[1359,1040]),
      path('aisle',68,[527,816],[614,762],[667,549]),
      path('aisle-return',66,[1256,816],[1118,766],[1118,549]),
      path('deck',61,[223,807],[152,930],[152,1040],[1740,1040],[1740,736]),
      path('cable',54,[1118,766],[1003,812],[1003,1040])
    ]
  };
}

// Three spokes approach the fairground from the exhaust galleries.
function midway() {
  const crown=[[78,247],[161,120],[414,120],[557,245],[934,245],[1078,101],[1309,101],[1453,245],[1740,245]];
  return {
    landmarks:[
      tower('carousel',841,439,274,151),solid('arch',473,418,199,162),low('dragster',1175,445,219,127),
      tower('marquee',203,416,147,167),solid('turbine',1558,421,187,172),
      low('engine',236,638,136,104),low('pipe',1526,649,186,131),low('coin',978,648,74,78),
      low('flywheel',505,922,171,100),low('bulbs',1197,918,211,91),low('cogs',1510,919,155,90),
      low('cart',222,909,114,89),low('spiral',750,112,121,137),door(1374,427,89)
    ],
    sites:[site('A',161,120,'Bouche du tunnel','Tunnel mouth'),site('B',1570,789,'Sortie du manège','Carousel exit')],
    flow:sprint(tunnel,crown,1,2,4,6,7),
    paths:[
      path('crown',73,...crown),
      path('tube',77,[78,247],[78,1040],[1740,1040],[1740,245]),
      path('circle',76,[560,588],[689,547],[1003,547],[1128,611],[1029,773],[683,773],[560,588]),
      path('spur',88,[820,547],[820,1040]),
      path('west',65,[78,541],[359,541],[560,588],[410,681],[78,812]),
      path('west-vent',57,[414,120],[325,265],[325,541]),
      path('organ',62,[557,245],[639,337],[639,563]),
      path('engine',64,[934,245],[1022,309],[1022,557]),
      path('east',77,[1128,611],[1374,549],[1740,549]),
      path('gate',61,[1453,245],[1374,329],[1374,549],[1275,700],[1570,789],[1740,812]),
      path('spoke',63,[356,1040],[356,802],[683,773]),
      path('crank',60,[1029,773],[1275,700],[1358,795],[1358,1040]),
      path('clutch',55,[356,802],[410,681])
    ]
  };
}

// Three glass panels and a curved carpet in the lounge. The filter can be
// approached from a straight maintenance corridor behind the cabinet.
function lounge() {
  const arc=[[95,320],[152,196],[340,103],[585,102],[764,198],[1032,217],[1220,117],[1483,113],[1652,190],[1740,318]];
  return {
    landmarks:[
      solid('glass',856,436,409,154),solid('sofa',451,434,233,139),tower('lamp',1201,429,122,157),
      tower('shelves',188,413,121,186),solid('cabinet',1533,416,210,152),low('clock',879,92,145,86),
      low('table',304,658,191,116),low('fern',1585,658,109,142),low('phone',953,699,87,68),
      low('cushion',239,922,146,101),low('bowl',626,920,136,97),low('radio',1193,930,187,86),
      low('vent',1509,921,133,78),door(1353,432,89)
    ],
    sites:[site('A',340,103,'Niche du filtre','Filter recess'),site('B',1581,797,'Coin lecture','Reading nook')],
    flow:sprint(tank,arc,1,3,5,7,9),
    paths:[
      path('wall',76,...arc),
      path('carpet',89,[294,541],[498,558],[673,623],[848,657],[1019,618],[1168,556],[1353,527]),
      path('orbit',75,[294,541],[95,534],[95,751],[271,804],[491,804],[764,774],[941,776],[1182,801],[1418,811],[1581,797],[1740,746],[1740,532],[1353,527]),
      path('drain',60,[340,103],[294,263],[294,541]),
      path('cabinet',61,[585,102],[606,291],[606,598]),
      path('return',61,[1032,217],[1111,269],[1111,579]),
      path('filter',72,[1483,113],[1353,246],[1353,527],[1269,657],[1182,801]),
      path('pier',72,[848,657],[820,774],[820,1040]),
      path('lower',63,[95,320],[95,534],[95,1040],[1740,1040],[1740,245]),
      path('seat',56,[498,558],[491,804],[431,894],[431,1040]),
      path('bay',60,[1019,618],[1091,724],[1031,789],[1031,1040]),
      path('books',55,[1269,657],[1418,811],[1369,926],[1369,1040])
    ]
  };
}

// The two terraces below the cage connect to the roofs by paired catwalks.
// Their skewed shadows on the tiles echo the spacing of the bars.
function moonwalk() {
  const skyline=[[79,267],[260,267],[459,85],[704,85],[865,243],[1084,243],[1253,85],[1450,85],[1588,245],[1740,245]];
  return {
    landmarks:[
      tower('cage',846,436,252,159),tower('dish',494,431,150,147),tower('water',1186,425,161,167),
      solid('hut',190,436,152,145),solid('glass',1556,431,200,163),
      low('vents',259,658,120,100),low('lamp',1536,659,105,143),low('moon',962,662,91,103),
      low('steps',526,916,205,97),low('rail',1185,931,194,81),low('planter',1503,911,137,104),
      tower('rod',213,913,104,104),low('fan',946,108,177,106),door(1382,399,86)
    ],
    sites:[site('A',459,85,'Toit des antennes','Antenna roof'),site('B',1116,772,'Passerelle argentée','Silver catwalk')],
    flow:sprint(roof,skyline,1,2,4,6,8),
    paths:[
      path('spine',74,...skyline),
      path('street',66,[79,267],[79,1040],[1740,1040],[1740,245]),
      path('loft',61,[260,267],[339,334],[339,549],[79,549]),
      path('moon',78,[339,549],[1382,549],[1740,549]),
      path('step',60,[704,85],[640,255],[640,549],[820,767],[820,1040]),
      path('slide',64,[1084,243],[1041,319],[1041,549],[1116,772],[1024,894],[1024,1040]),
      path('left-rail',58,[410,549],[519,774],[79,812]),
      path('right-rail',58,[1382,549],[1267,779],[1740,812]),
      path('front',79,[519,774],[820,767],[1116,772],[1267,779]),
      path('door',67,[1450,85],[1382,230],[1382,549]),
      path('strut',57,[339,549],[412,776],[350,904],[350,1040]),
      path('brace',57,[1267,779],[1405,887],[1405,1040]),
      path('landing',52,[1371,783],[1692,808],[1692,549])
    ]
  };
}

// The greenhouse is served by short irrigation aisles. On the opposite side
// the inspection passage wraps three sides of the white laboratory.
function enclosure() {
  const rack=[[85,245],[362,245],[479,111],[658,111],[773,245],[1042,245],[1155,111],[1389,111],[1501,245],[1740,245]];
  return {
    landmarks:[
      solid('glass',843,437,342,153),tower('greenhouse',451,420,236,168),solid('lab',1245,453,199,109),
      tower('cistern',179,415,112,175),tower('ducts',1570,437,134,139),
      low('trays',297,648,181,137),low('screen',995,644,95,89),low('box',1542,637,162,100),
      low('pot',206,917,131,109),low('desk',584,915,228,108),low('cooler',1186,913,206,113),
      low('trolley',1500,921,150,92),low('beacon',898,107,117,131),door(1073,431,88)
    ],
    sites:[site('A',479,111,'Collecteur de la serre','Greenhouse collector'),site('B',1652,735,'Parvis des sas','Airlock court')],
    flow:sprint(gallery,rack,1,3,5,7,8),
    paths:[
      path('rack',69,...rack),
      path('return',71,[85,245],[85,1040],[1740,1040],[1740,245]),
      path('glazing',88,[85,545],[1394,545],[1394,245]),
      path('airlock',75,[1042,245],[1073,311],[1073,545],[1160,634],[1160,773]),
      path('service',62,[1394,545],[1652,545],[1652,735],[1593,789],[1394,789],[1394,545]),
      path('supply',56,[1652,735],[1740,735]),
      path('west',64,[362,245],[285,245],[285,545]),
      path('water',62,[658,111],[617,251],[617,545],[617,769]),
      path('pipe',63,[85,769],[1160,769],[1394,789],[1394,1040]),
      path('valve',55,[435,545],[435,769],[355,889],[355,1040]),
      path('view',75,[820,545],[820,1040]),
      path('duct',63,[1160,773],[1037,826],[1037,1040]),
      path('clean',60,[1593,789],[1593,1040])
    ]
  };
}

// Each window overlooks the same cypress and path at a different angle.
// The threads of a runner pass through the nursery, hallway and music room.
function crooked() {
  const beams=[[79,240],[193,109],[428,84],[638,255],[806,204],[949,111],[1228,84],[1343,178],[1445,246],[1740,245]];
  return {
    landmarks:[
      solid('window',848,443,219,141),solid('stair',511,422,238,168),solid('cradle',1176,444,212,136),
      tower('west',234,399,167,191),tower('east',1525,436,188,153),
      low('drum',264,646,122,117),low('horse',1492,648,138,117),low('blocks',691,676,61,83),
      low('key',267,913,156,112),low('music',565,911,166,110),low('clock',1176,916,174,113),
      low('book',1515,917,131,97),low('pin',660,97,97,93),door(1355,443,86)
    ],
    sites:[site('A',428,84,'Lucarne du grenier','Attic window'),site('B',1410,787,'Seuil de la nursery','Nursery door')],
    flow:sprint(house,beams,1,3,5,6,8),
    paths:[
      path('beam',73,...beams),
      path('wainscot',69,[79,240],[79,783],[157,1040],[1740,1040],[1740,245]),
      path('window',92,[79,544],[514,567],[798,544],[1191,552],[1411,541],[1740,565]),
      path('west',55,[428,84],[352,296],[352,559],[438,648],[438,779],[79,783]),
      path('hall',58,[638,255],[679,326],[679,558],[552,775],[438,779],[394,916],[394,1040]),
      path('spindle',66,[949,111],[1013,300],[1013,545],[817,750],[817,1040]),
      path('rope',56,[1343,178],[1355,317],[1355,546],[1277,702],[1103,783]),
      path('floor',82,[552,775],[817,750],[1103,783],[1410,787],[1740,812]),
      path('music',69,[1191,552],[1103,783],[1015,908],[1015,1040]),
      path('clock',64,[1410,787],[1355,925],[1355,1040]),
      path('book',54,[1410,787],[1635,805],[1635,566]),
      path('key',60,[798,544],[817,750])
    ]
  };
}

// A horseshoe deck and two diagonally mounted boarding arms descend to the
// cargo hold. The eastern arm can be reached without crossing the airlock.
function horseshoe() {
  const hull=[[82,245],[267,96],[519,96],[657,233],[841,284],[1038,233],[1178,96],[1511,96],[1661,245],[1740,245]];
  return {
    landmarks:[
      tower('lock',849,436,235,153),solid('port',491,427,174,154),solid('starboard',1198,431,166,146),
      tower('radar',220,436,147,153),tower('turbine',1541,423,162,148),
      low('antenna',235,638,99,136),low('core',970,666,104,92),low('freight',1557,647,165,127),
      low('locker',276,922,170,98),low('pod',624,915,169,121),low('seat',1171,911,160,119),
      low('coil',1458,921,150,101),low('planet',860,126,207,110),door(1063,429,89)
    ],
    sites:[site('A',267,96,'Balcon de bâbord','Port balcony'),site('B',1595,794,'Tête de pont','Boarding point')],
    flow:sprint(ship,hull,1,3,4,6,8),
    paths:[
      path('hull',79,...hull),
      path('shell',68,[82,245],[82,913],[207,1040],[1740,1040],[1740,245]),
      path('shoe',113,[657,233],[657,510],[742,574],[959,574],[1063,497],[1063,261],[1038,233]),
      path('left',74,[82,544],[326,544],[486,590],[742,574]),
      path('right',75,[959,574],[1220,599],[1401,548],[1740,548]),
      path('wing',54,[267,96],[350,243],[350,548],[478,798],[478,1040]),
      path('wing-return',57,[1511,96],[1389,251],[1389,541],[1277,798],[1352,912],[1352,1040]),
      path('west',88,[486,590],[766,756],[820,756]),
      path('east',84,[1220,599],[1094,756],[820,756]),
      path('aft',74,[82,807],[478,798],[766,756],[820,756],[820,1040]),
      path('cargo',71,[1740,812],[1595,794],[1277,798],[1094,756],[1003,895],[1003,1040]),
      path('keel',80,[820,574],[820,756])
    ]
  };
}

const plans=new Map([
  [sky,spectrum],[lot,switchbacks],[carpark,bays],[stadium,bowl],[tunnel,midway],
  [tank,lounge],[roof,moonwalk],[gallery,enclosure],[house,crooked],[ship,horseshoe]
]);

const white='#fbfbfa', navy='#101930', black='#0d0e19', steel='#61738f', zinc='#b6cadb', cyan='#5ae8f0';
const ruby='#dc3c5a', amber='#f6883d', pine='#21545a', mint='#7ff9bf', violet='#875dce', pink='#ff8cd3';
const blue='#3976ce', copper='#c6753d', cherry='#8b3147', walnut='#613328', tan='#d89862';
const sides=[-1,1];
const spectrumColours=['#ff5473','#ff954d','#ffdc5a','#73e284','#3ac8de','#5e70ff','#bb6ff1'];

// The centre has its own material palette. Peripheral streets keep the
// biome renderer so their exits and map markers remain unchanged.
const paint={
  [sky]:['#091637','#372268','#100e32','#69bcff','#374ba3',white],
  [lot]:['#8e624d','#4b5057','#302f37','#ff9e54','#685750','#ffeca2'],
  [carpark]:['#14223e','#233d63','#0e1931','#4da4eb','#1f5894','#97f7fc'],
  [stadium]:['#2b1d31','#170f1d','#080b16','#c34b37','#4e3943','#ff8a45'],
  [tunnel]:['#211837','#331c37','#130b1b','#d77234','#593446','#ffee91'],
  [tank]:['#60322f','#472831','#402021','#d59855','#984450','#f3c890'],
  [roof]:['#23204b','#070c24','#0b0d28','#9da7da','#595888','#c0f6ff'],
  [gallery]:['#52737d','#18374d','#193341','#81b3bc','#527783','#acf6e8'],
  [house]:['#60374b','#301f36','#381831','#b16c45','#783949','#e5b15a'],
  [ship]:['#090e25','#322047','#0e1432','#297b9d','#234160','#41dff5']
};
function fades(c,y,h,top,bottom) {
  const gradient=c.createLinearGradient(0,y,0,y+h);
  gradient.addColorStop(0,top);gradient.addColorStop(1,bottom);
  return gradient;
}
function disc(c,x,y,r,col,edge=ink,width=2) {
  oval(c,x,y,r,r,col,edge,width);
}
function star(c,x,y,r,count,tint,step=.56,edge=ink,width=2){
  const vertices=[];
  for(let i=0;i<2*count;i++){
    const t=TAU*i/(count*2),length=i%2?r*step:r;
    vertices.push([x+length*Math.sin(t),y-length*Math.cos(t)]);
  }
  poly(c,vertices,tint,edge,width);
}
function polygonBadge(c,x,y,r,n,col) {
  const turn=n===4?Math.PI/4:0;
  const outline=[];
  for(let i=0;i<n;i++)outline.push([x+r*Math.sin(i*TAU/n+turn),y-r*Math.cos(i*TAU/n+turn)]);
  poly(c,outline,col);
}
function studs(c,x,y,w,n,col=gold,size=3){
  for(let i=0;i<n;i++)disc(c,x+w*i/(n-1),y,size,col,ink,1);
}
function beam(c,x,y,w,h,tint=steel,shine=zinc){
  floor(c,x,y,w,h,tint);
  rect(c,x+1,y+1,w-2,3,shine);
  rect(c,x+1,y+3,3,h-4,'#fffffe39');
  rect(c,x+2,y+h-4,w-2,4,'#0b0a2444');
  if(w>28)studs(c,x+7,y+h/2,w-14,2,ink,2);
}
function grille(c,x,y,w,h,tint=steel,n=5){
  floor(c,x,y,w,h,black);
  for(let i=0;i<n;i++)rect(c,x+3,y+3+i*(h-5)/n,w-6,(h-5)/n*.48,tint);
}
function brace(c,x,y,w,h,col=zinc){
  const n=Math.max(1,Math.round(w/h)),d=w/n;
  floor(c,x,y,w,h,navy);
  for(let i=0;i<n;i++){
    const u=x+i*d;
    line(c,[[u,y],[u+d,y+h]],col,3);
    line(c,[[u+d,y],[u,y+h]],col,3);
  }
  for(const v of [y,y+h])rect(c,x,v-2,w,4,col);
}
function glass(c,x,y,w,h,col='#326690',top='#57ccdc') {
  floor(c,x,y,w,h,fades(c,y,h,top,col));
  for(const [a,b] of [[.18,.34],[.39,.45],[.8,.85]]){
    poly(c,[[x+a*w,y+2],[x+b*w,y+2],[x+(b-.15)*w,y+h-2],[x+(a-.15)*w,y+h-2]],'#f5fcff31',null);
  }
  rect(c,x+1,y+1,w-2,3,'#bdfaffb7');
  rect(c,x+1,y+h-5,w-2,4,'#0a1a304f');
}
function slashes(c,x,y,w,base=gold){
  floor(c,x,y,w,12,base);
  for(let u=x;u<x+w-14;u+=17)poly(c,[[u,y+12],[u+8,y],[u+15,y],[u+7,y+12]],ink,null);
}
function spark(c,x,y,r,col=white){
  rect(c,x-r,y-r*.2,r*2,r*.4,col);
  rect(c,x-r*.2,y-r,r*.4,r*2,col);
  rect(c,x-r*.4,y-r*.4,r*.8,r*.8,col);
}
function wheel(c,x,y,r,col=zinc){
  disc(c,x,y,r,'#312943',black,4);
  disc(c,x,y,r*.68,col,navy,3);
  disc(c,x,y,r*.34,navy);
  rect(c,x-2,y-2,4,4,cream);
}
function gear(c,x,y,r,col=copper){
  star(c,x,y,r,14,col,.81,black,3);
  disc(c,x,y,r*.63,navy,col,3);
  for(let i=0;i<3;i++)at(c,x,y,()=>{c.rotate(i*TAU/6);rect(c,-r*.68,-3,r*1.36,6,col);});
  disc(c,x,y,r*.25,ink,cream,2);
}
function hazardLight(c,x,y,col,r=5){
  glow(c,x,y,r*3.5,col+'85');
  disc(c,x,y,r+2,ink);
  disc(c,x,y,r,col,null);
  disc(c,x-r*.22,y-r*.24,r*.4,white,null);
}
function digits(c,x,y,n,size,tint){
  const code=['1110111','0010010','1011101','1011011','0111010','1101011','1101111','1010010','1111111','1111011'][n];
  for(let i=0;i<7;i++){
    if(code[i]==='0')continue;
    if(i%3===0)rect(c,x,y+i*size,size*3,size,tint);
    else rect(c,x+2*size*((i-1)%3),y+(i<3?1:4)*size,size,2*size,tint);
  }
}
function panels(c,x,y,w,h,col=steel,detail=navy){
  floor(c,x,y,w,h,detail);
  const a=Math.round(w/76),b=Math.round(h/63);
  for(let i=0;i<a;i++)for(let j=0;j<b;j++){
    const u=x+w*i/a,v=y+h*j/b;
    rect(c,u+1,v+1,w/a-3,h/b-3,col);
    rect(c,u+3,v+3,w/a-7,3,'#fffae522');
    rect(c,u+4,v+5,3,3,detail);
    rect(c,u+w/a-10,v+h/b-10,3,3,detail);
  }
}
function space(c,world){
  const pixel=world===sky;
  for(let i=0;i<11;i++){
    const x=257*i-351,y=343+146*Math.sin(i*.72);
    glow(c,x,y,353,pixel?'#6c32d066':'#397cee38');
  }
  for(let i=0;i<720;i++){
    const x=11*(i*67%173),y=8*((i*i+113*i+37)%149);
    if(i%12===0)spark(c,x,y,6+i%11,i%24?cream:white);
    else rect(c,x,y,1+i%4,1+i%4,[pink,zinc,white,cyan][i%4]);
  }
  if(pixel){
    for(let i=0;i<128;i++){
      const x=32*(i*17%60),y=32*((i*43+i*i)%37);
      rect(c,x,y,32,32,'#9952ef25');
      rect(c,x-16,y+16,16,16,'#65ccfc35');
    }
    for(const [x,y,t] of [[276,308,ruby],[1427,864,cyan],[1249,183,gold],[688,917,violet]]){
      for(const [w,h] of [[78,45],[66,67],[46,79]])rect(c,x-w,y-h,w*2,h*2,t+'6c');
      rect(c,x-112,y-15,224,14,'#e6d9fc88');rect(c,x-85,y+4,170,8,'#e6d9fc6b');
      rect(c,x-36,y-58,35,15,'#ecfbff6b');
    }
    return;
  }
  disc(c,891,622,465,'#1c4961','#528aa4',12);
  for(const r of [431,401,352,322])disc(c,891,622,r,null,r<400?'#387187':'#4cb3c4',5);
  for(let i=0;i<25;i++)at(c,891,622,()=>{
    c.rotate(TAU*(i/25));rect(c,-6,-434,12,34,cyan);
  });
  for(const [x,y,w,h] of [[105,281,493,494],[694,326,319,222],[1101,315,606,482],[149,816,1596,200]]){
    panels(c,x,y,w,h,'#233a52','#102239');
    rect(c,x+4,y+h-6,w-8,5,'#468cb6');
  }
}
function cityLights(c){
  // Islands and towers below the rooftop, seen through the gangways.
  for(let j=0;j<4;j++)for(let i=0;i<15;i++){
    const x=i*139-32*(j%3),y=138+j*284-23*((i*19+j*3)%8);
    const h=140+17*(i%7);
    floor(c,x,y,118,h,'#141932');
    poly(c,[[x,y],[x+23,y-12],[x+141,y-12],[x+118,y]],'#333660');
    poly(c,[[x+118,y],[x+141,y-12],[x+141,y+h-12],[x+118,y+h]],'#0c1124');
    for(let w=0;w<6;w++)for(let v=0;v<h-20;v+=22)rect(c,x+9+17*w,y+9+v,9,10,(i*j+w+v)%5?'#413f77':'#f9b88299');
  }
  for(const [x,y,w,h] of [[81,326,615,213],[683,282,360,337],[1063,315,652,230],[148,789,554,235],[944,797,765,229]]){
    rect(c,x+8,y+12,w,h,'#0b1124');
    panels(c,x,y,w,h,'#36375c','#23294d');
    rect(c,x,y,w,5,'#9b95c1');
  }
  for(const x of [752,907,1014])poly(c,[[x,240],[x+25,240],[x+232,802],[x+194,802]],'#c0ccff19',null);
}
function concrete(c){
  for(let j=0;j<8;j++)for(let i=0;i<11;i++){
    const x=199*i-28*(j%2),y=155*j;
    rect(c,x+1,y+1,196,151,['#a5795e','#966c59','#896450','#9b725f'][(j*19+i)%4]);
    for(let k=0;k<8;k++)rect(c,x+15+(k*43+i*7)%156,y+12+(k*63+j*41)%114,4+k%8,3,'#341d293e');
    if((i+j)%3===0)line(c,[[x+40,y],[x+75,y+65],[x+54,y+69],[x+111,y+126]],'#522d376e',4);
  }
  for(let i=0;i<36;i++){
    const x=37+i*671%1721,y=26+i*533%1027;
    oval(c,x,y,41,17,'#51363753');
    for(let j=0;j<7;j++){
      const u=x-26+j*10;
      line(c,[[u,y],[u-7+j*3,y-17-(j*13%21)]],j%3?'#747546':'#bbb058',4);
    }
  }
  for(const [x,y] of [[273,418],[382,873],[1182,265],[1582,545],[1386,874]]){
    for(const d of sides)oval(c,x,y+d*12,113,47,null,'#3b252e88',7);
  }
}
function parking(c){
  panels(c,0,0,1840,1150,'#2d4262','#192c4a');
  for(let i=0;i<10;i++) {
    const x=81+i*165;
    for(const y of [281,861]){
      line(c,[[x,y+128],[x,y],[x+152,y],[x+152,y+128]],'#acc6d794',4);
      digits(c,x+54,y+21,i,10,'#b8d0ec55');
    }
  }
  for(let i=0;i<6;i++)poly(c,[[110+i*329,0],[141+i*329,0],[212+i*329,1107],[165+i*329,1107]],'#a1d1ff0d',null);
  for(let i=0;i<16;i++){
    const x=108+i*99,y=640+Math.sin(i*12)*146;
    glow(c,x,y,120,'#4988fb52');
  }
}
function theatre(c){
  // Concentric tiers and amber service lights.
  for(let i=0;i<8;i++){
    const x=865,y=529,w=914-30*i,h=531-24*i;
    oval(c,x,y,w,h,null,'#62313c',14);
    for(let j=0;j<84;j++){
      const t=TAU*j/84;
      rect(c,x+w*Math.cos(t),y+h*Math.sin(t),10,7,(i+j)%4?'#a14638':'#ef9960');
    }
  }
  panels(c,336,272,1015,542,'#261e29','#150f18');
  for(const d of sides){
    const x=820+303*d;
    for(let j=0;j<3;j++){
      const u=820+57*d+j*94*d;
      poly(c,[[x,473],[x+13,473],[u+55,925],[u-57,925]],'#ff613c16',null);
    }
    glow(c,x,434,336,'#ff431545');
  }
}
function midwayFloor(c){
  for(const [x,y,r] of [[234,279,219],[281,755,273],[903,670,406],[1443,388,304],[1514,918,150]]){
    for(let i=0;i<10;i++)disc(c,x,y,r-i*14,null,i%2?'#71403d':'#372539',5);
    for(let i=0;i<40;i++){
      const t=i*TAU/40;
      disc(c,x+(r-26)*Math.cos(t),y+(r-26)*Math.sin(t),6,i%2?cherry:copper);
    }
  }
  for(let i=0;i<11;i++){
    at(c,125+i*165,i%2?989:372,()=>gear(c,0,0,64,'#80423a'));
  }
  for(let j=0;j<3;j++){
    const points=[];
    for(let i=0;i<55;i++){
      const x=i*35,y=j*387+42+117*Math.abs(Math.sin(i*.24));
      points.push([x,y]);disc(c,x,y+9,6,i%2?gold:ruby);
    }
    line(c,points,ink,4);
  }
}
function timber(c,world){
  const home=world===house;
  for(let j=0;j<28;j++)for(let i=0;i<11;i++){
    const x=206*i-(j%3)*51,y=43*j;
    const w=204,h=40;
    const col=(home?['#5d3440','#764051','#6b3645']:['#8e5037','#a36442','#9f5d40'])[(j*13+i)%3];
    rect(c,x,y,w,h,col);
    rect(c,x+1,y+1,w-2,3,'#fad19825');
    line(c,[[x+10,y+27],[x+51,y+19],[x+159,y+25],[x+186,y+18]],'#3a1c372f',2);
    for(const u of [x+6,x+198])rect(c,u,y+12,3,3,'#362235');
  }
  if(!home){
    for(const r of [442,433,415,409,360]){
      oval(c,839,688,r,r*.49,r===442?'#146269':null,r<414?'#2d7b79':'#cfb575',5);
    }
    for(let i=0;i<23;i++){
      const t=i*TAU/23;
      star(c,839+386*Math.sin(t),688+187*Math.cos(t),11,4,'#cea864',.52,null);
    }
    for(let j=0;j<5;j++)for(let i=0;i<6;i++){
      const x=526+119*i,y=421+49*j;
      line(c,[[x,y],[x+30,y-7],[x+85,y+6],[x+128,y]],'#a4fbef36',5);
    }
    return;
  }
  for(const [x,w,y] of [[90,277,236],[380,612,317],[1025,676,266]]){
    floor(c,x,y,w,275,'#533447',walnut);
    for(let u=x+6;u<x+w;u+=34){
      rect(c,u,y,18,275,'#92556b74');
      for(let j=0;j<5;j++)star(c,u+9,y+24+j*48,9,4,'#ad7458',.45,null);
    }
    beam(c,x,y+260,w,19,walnut,copper);
  }
  for(const d of sides)line(c,[[848,514],[855+d*253,699],[844+d*572,942]],'#f1c77824',12);
}
function cleanroom(c){
  panels(c,0,0,1840,1130,'#38616e','#254957');
  for(let i=0;i<5;i++){
    const x=97+i*105;
    floor(c,x,311,86,686,pine);
    for(let j=0;j<9;j++){
      const y=347+j*75;
      for(const d of sides)oval(c,x+46+d*13,y+d*7,16,29,j%3?'#32765d':'#408164');
      rect(c,x+43,y-24,4,59,'#90b174');
    }
  }
  for(let i=0;i<4;i++){
    const x=1106+156*i;
    for(let j=0;j<4;j++){
      const y=302+j*172;
      floor(c,x,y,126,133,'#6b8791','#173750');
      grille(c,x+22,y+26,82,60,'#4e6778',7);
      rect(c,x+19,y+105,84,6,j%2?'#619b98':'#487e92');
    }
  }
  for(const x of [645,1043])rect(c,x,18,16,1082,'#acfff847');
}
function surface(c,world) {
  const [a,b]=paint[world];
  rect(c,0,-FOOT,1824,1135,fades(c,-FOOT,1135,a,b));
  c.save();
  c.beginPath();c.rect(0,-FOOT,1824,1135);c.clip();
  switch(world){
    case sky:case ship:space(c,world);break;
    case lot:concrete(c);break;
    case carpark:parking(c);break;
    case stadium:theatre(c);break;
    case tunnel:midwayFloor(c);break;
    case tank:case house:timber(c,world);break;
    case roof:cityLights(c);break;
    case gallery:cleanroom(c);break;
  }
  c.restore();
}

function roadDetail(c,world,lane,index,len) {
  const d=lane.width/2;
  const [, , rim, edge, , light]=paint[world];
  switch(world){
    case sky:{
      const hue=spectrumColours[index%7];
      for(const sign of sides){
        rect(c,0,sign*(d-5)-3,len,6,hue);
        for(let x=6;x<len-6;x+=17)rect(c,x,sign*(d-13)-2,7,5,hue+'9b');
      }
      for(let x=22;x<len-26;x+=59){
        rect(c,x-4,-4,8,8,'#e1faff82');
        if(x%2)spark(c,x,0,9,hue);
      }
      break;
    }
    case lot:
      for(let x=1;x<len-19;x+=35) {
        for(const sign of sides)rect(c,x,sign*(d-4)-2,18,4,light);
        rect(c,x+3,Math.sin(x)*14,6,2,'#170f163d');
      }
      for(let x=69;x<len-32;x+=137)line(c,[[x-9,-14],[x+5,0],[x-9,14]],'#eec5878e',5);
      break;
    case carpark:
      for(const sign of sides)rect(c,0,sign*(d-5)-2,len,4,lane.id==='rear'?gold:light);
      for(let x=0;x<len-5;x+=39){
        rect(c,x,2-d,2,lane.width-4,'#1020466b');
        rect(c,x+2,2-d,1,lane.width-4,'#86ffff38');
      }
      break;
    case stadium:
      for(let x=5;x<len-4;x+=15){
        rect(c,x,-d+8,5,lane.width-16,rim+'6e');
        rect(c,x,-d+8,1,lane.width-16,'#ffe7d139');
      }
      for(const sign of sides){
        rect(c,0,sign*(d-8)-3,len,6,rim);
        for(let x=8;x<len-11;x+=27)rect(c,x,sign*(d-8)-2,11,4,light);
      }
      break;
    case tunnel:
      for(let x=21;x<len-12;x+=29)for(const sign of sides){
        disc(c,x,sign*(d-7),5,x%2?light:amber,rim);
      }
      for(let x=0;x<len-24;x+=24)for(let y=-12;y<12;y+=12)rect(c,x+(y?12:0),y,12,12,'#150c2545');
      break;
    case tank:case house:
      for(const sign of sides){
        rect(c,0,sign*(d-6)-2,len,3,light);
        for(let x=14;x<len-17;x+=23){
          const y=sign*(d-12);
          if(world===tank)star(c,x,y,6,4,light,.52,null);
          else line(c,[[x-6,y],[x,y-sign*7],[x+6,y]],edge,3);
        }
      }
      break;
    case roof:
      for(let x=1;x<len-9;x+=17) {
        rect(c,x,-d,7,lane.width,'#26214574');
        rect(c,x,-d,2,lane.width,'#9b93c4');
      }
      for(const sign of sides){
        rect(c,0,sign*(d-6)-3,len,6,rim);
        rect(c,0,sign*(d-6)-1,len,2,light);
      }
      break;
    case gallery:
      for(const sign of sides)rect(c,0,sign*(d-7)-2,len,4,light);
      for(let x=0;x<len-3;x+=51) {
        rect(c,x,-d+2,3,lane.width-4,rim+'99');
        if(x+43<len)poly(c,[[x+5,-d+10],[x+31,-d+10],[x+44,d-9],[x+18,d-9]],'#a1fcf63d',null);
      }
      break;
    case ship:
      for(let x=2;x<len-45;x+=48){
        for(const sign of sides){
          const y=sign*(d-7);
          line(c,[[x,y],[x+11,y-sign*7],[x+37,y-sign*7],[x+45,y]],light,3);
          rect(c,x+20,y-2,7,4,gold);
        }
        rect(c,x,-d+14,2,lane.width-28,rim);
      }
      break;
  }
}
function forecourt(c,world) {
  switch(world) {
    case sky:
      for(const [i,x] of [240,440,607,820,1035,1323,1563].entries()){
        floor(c,x-23,749,46,46,navy,spectrumColours[i]);star(c,x,772,17,3+i%5,spectrumColours[i],.67);
      }
      break;
    case carpark:
      floor(c,561,530,526,266,navy,cyan);
      for(let i=0;i<12;i++)for(let j=0;j<6;j++){
        const x=569+43*i,y=536+43*j;
        rect(c,x,y,40,40,['#2971ed','#28b7ef','#3371cb','#419cf5'][(13*i+7*j+i*j)%4]);
        rect(c,x+1,y+1,36,3,'#c7fcff99');
      }
      for(const [i,x] of [445,1193,1556].entries()){
        floor(c,x-21,526,42,45,navy,cyan);
        digits(c,x-7,531,i+1,5,white);
      }
      break;
    case lot:
      for(let i=0;i<12;i++)for(let j=0;j<2;j++)rect(c,1529+13*j,714+i*12,13,12,(i+j)%2?cream:ink);
      break;
    case stadium:
      for(const x of [759,874])rect(c,x,550,6,490,'#ffb055');
      for(let y=619;y<993;y+=66)line(c,[[793,y],[820,y-22],[847,y]],'#e35e49',7);
      break;
    case tunnel:
      for(const r of [69,50,29])disc(c,820,771,r,null,'#ed984977',4);
      break;
    case tank:
      for(let i=0;i<17;i++) {
        const x=642+i*24,y=572+Math.sin(i*.89)*17;
        oval(c,x,y,12,4,'#7cffe65f');
      }
      break;
    case roof:
      for(let i=0;i<11;i++)poly(c,[[737+21*i,502],[745+21*i,502],[652+21*i,709],[642+21*i,709]],'#1214384f',null);
      break;
    case gallery:
      for(const [i,x] of [728,843,955].entries()){
        disc(c,x,546,28,navy,mint);polygonBadge(c,x,546,19,i+3,cyan);
      }
      break;
    case house:
      for(const [x,y] of [[522,772],[815,745],[1104,785]]) {
        star(c,x,y,34,8,copper,.78);star(c,x,y,20,8,cream,.52);
      }
      break;
    case ship:
      for(const r of [68,57])star(c,820,757,r,4,r>60?cyan:navy,1,null);
      for(const d of sides)line(c,[[820+41*d,755],[820+20*d,736],[820+20*d,774],[820+41*d,755]],cyan,4);
      break;
  }
}
function ground(c,room,layout) {
  drawBiomeGround(c,room,layout);
  const world=room.universe,lanes=layout.paths.filter(p=>!p.id.startsWith('outer-'));
  const [, ,rim,border,colour]=paint[world];
  c.save();
  c.translate(0,FOOT);c.lineJoin=world===sky?'miter':'round';c.lineCap=world===sky?'square':'round';
  surface(c,world);
  for(const [w,t] of [[22,'#100d225a'],[15,rim],[7,border],[0,colour]]) {
    for(const lane of lanes)line(c,lane.points,t,lane.width+w);
  }
  for(const [index,lane] of lanes.entries()){
    line(c,lane.points,colour,lane.width);
    for(let i=1;i<lane.points.length;i++){
      const [x,y]=lane.points[i-1],[u,v]=lane.points[i];
      at(c,x,y,()=>{
        c.rotate(Math.atan2(v-y,u-x));
        roadDetail(c,world,lane,index,Math.hypot(u-x,v-y));
      });
    }
  }
  forecourt(c,world);
  c.restore();
}

// Each ground sprite has a 180-unit wide local stage. The paint and the art
// brief for its future independent sheet stay together under the same id.
function crossing(c,world,open,badge) {
  const [, , rim, edge, panel, lamp]=paint[world];
  for(const d of sides){
    beam(c,d*70-12,-79,24,76,panel,edge);
    beam(c,d*70-17,-18,34,16,rim,edge);
    hazardLight(c,d*70,-79,open?mint:ruby,11);
    at(c,d*70,-48,()=>{
      if(open)c.rotate(d*1.41);
      beam(c,d>0?-70:0,-9,70,18,panel,edge);
      for(let j=1;j<5;j++)rect(c,-d*j*14-3,-6,6,12,lamp);
    });
  }
  if(!open)at(c,0,-49,()=>{c.scale(1.32,1);badge(c,lamp);});
}
function treat(c,x,y,w,h,tint){
  floor(c,x,y,w,h,tan);
  for(let i=0;i<4;i++)rect(c,x+3,y+8+i*(h-12)/4,w-6,5,i%2?cherry:cream);
  floor(c,x-4,y-11,w+8,23,tint);
  for(let u=x;u<x+w-5;u+=13)rect(c,u,y+8,9,u%4?8:16,tint);
  for(let i=0;i<8;i++)rect(c,x+4+i*(w-10)/8,y-6+3*(i%3),6,4,i%2?white:violet);
}
function crystal(c,x,y,w,h,col){
  poly(c,[[x,y],[x-w,y-h*.39],[x-w*.77,y-h*.81],[x,y-h],[x+w*.91,y-h*.76],[x+w,y-h*.42]],col);
  poly(c,[[x,y-h],[x-w*.6,y-h*.74],[x-w*.3,y-h*.41],[x,y]],'#ffffff9c',null);
  poly(c,[[x,y-h],[x+w*.69,y-h*.7],[x+w*.73,y-h*.42],[x,y]],'#19287566',null);
  line(c,[[x-w*.48,y-h*.67],[x-w*.34,y-h*.47]],white,3);
}
function trussTower(c,x,y,w,h,col=steel){
  at(c,x,y,()=>{c.rotate(-Math.PI/2);brace(c,0,-w/2,h,w,col);});
  beam(c,x-w/2-6,y-12,w+12,12,navy,col);
}
function spot(c,x,y,r,col){
  disc(c,x,y,r,black,steel,4);disc(c,x,y,r*.76,col,ink);
  for(let i=0;i<6;i++)disc(c,x+Math.sin(i*TAU/6)*r*.46,y+Math.cos(i*TAU/6)*r*.46,r*.14,white,null);
  disc(c,x,y,r*.17,cream,null);
}
function smallCone(c,x,y,s){
  at(c,x,y,()=>{
    poly(c,[[-25,-9],[-6,-83],[6,-83],[25,-9]],amber,ink,3);
    poly(c,[[-15,-50],[14,-50],[18,-35],[-18,-35]],white,null);
    beam(c,-32,-14,64,12,cherry,amber);
  },s);
}
function vent(c,x,y,r,col=steel){
  disc(c,x,y,r,navy,col,4);
  for(let i=0;i<5;i++)at(c,x,y,()=>{
    c.rotate(i*TAU/5);
    poly(c,[[0,0],[r*.1,-r*.66],[r*.51,-r*.69],[r*.53,-r*.31]],col);
  });
  disc(c,x,y,r*.21,gold);
}
const pieces={
  [sky]:{
    prism:['Traîne arc-en-ciel. Prisme blanc à facettes turquoise, faisceau clair entrant par la gauche, sept rubans en escalier s’évasant vers la droite. Contre-jour violet en pixels.',c=>{
      glow(c,-19,-74,88,'#6611ffaf');
      rect(c,-87,-81,54,9,white);rect(c,-87,-72,54,4,cyan);
      for(const [i,t] of spectrumColours.entries()){
        for(let j=0;j<5;j++)rect(c,1+17*j,-108+11*i+j*(i-3)*2,18,14+j*2,t);
      }
      poly(c,[[-69,-26],[-27,-139],[25,-24]],'#3056a6',white,4);
      poly(c,[[-63,-32],[-27,-134],[-23,-73]],cyan,null);
      poly(c,[[-27,-134],[-23,-73],[18,-30]],'#bff7ff',null);
      poly(c,[[-65,-28],[-23,-73],[17,-28]],violet,white);
      spark(c,-27,-134,14);spark(c,39,-42,10);
      rect(c,-55,-13,64,7,pink);
    }],
    island:['Îlot de gâteau. Deux étages de génoise et de crème aux glaçages rose et mauve. Dessiner les confettis carrés et quelques miettes flottantes en contrebas.',c=>{
      treat(c,-71,-66,143,50,pink);treat(c,-46,-108,90,40,violet);
      disc(c,0,-129,15,ruby);spark(c,-4,-134,5);
      for(const x of [-76,26,57])rect(c,x,-9,9,8,cream);
    }],
    scope:['Observatoire orbital. Lunette à bagues dorées pointée en diagonale sur un trépied bleu, large objectif de glace et petites étoiles à quatre branches.',c=>{
      for(const d of [-1,0,1])line(c,[[0,-63],[d*49,-6]],zinc,9);
      disc(c,0,-69,17,gold);
      at(c,0,-87,()=>{
        c.rotate(-.43);
        beam(c,-66,-12,65,24,blue,cyan);beam(c,-18,-22,78,44,violet,pink);
        for(const x of [-70,-17,50])beam(c,x,-26,13,52,gold,white);
        oval(c,63,0,10,26,cyan,ink,3);
      });
      spark(c,-54,-120,12);
    }],
    cassette:['Cassette céleste. Boîtier bleu nuit à coque framboise, deux bobines ivoire reliées par une bande et onglets inférieurs crantés.',c=>{
      beam(c,-79,-108,158,103,violet,pink);floor(c,-68,-94,136,68,navy);
      rect(c,-40,-76,80,32,blue);
      for(const d of sides)gear(c,d*39,-60,23,cream);
      for(let x=-46;x<43;x+=17)rect(c,x,-21,9,11,pink);
    }],
    rocket:['Capsule de la nébuleuse. Fusée en gradins ivoire et lilas, hublot de verre turquoise et panache orange au bord carré.',c=>{
      for(let i=0;i<5;i++)rect(c,-23+i*10,-39,8,19+(i%3)*8,i%2?ruby:gold);
      floor(c,-62,-83,124,39,violet);floor(c,-45,-106,90,67,white);
      floor(c,-32,-126,64,20,pink);floor(c,-19,-139,38,13,ruby);
      floor(c,-19,-93,38,35,blue);rect(c,-14,-89,24,17,cyan);
    }],
    crystal:['Triade de gemmes. Trois cristaux pointus inclinés autour du grand cristal bleu, facettes rose et violette, polissage très clair au sommet.',c=>{
      crystal(c,-48,-15,34,77,pink);crystal(c,49,-17,32,84,violet);crystal(c,0,-5,40,142,cyan);
    }],
    cloud:['Nuage de pixels. Banc de carrés blancs décalés sur une ombre en escalier couleur pervenche. Deux éclats de lumière au sommet.',c=>{
      for(let i=-3;i<4;i++){
        const h=46+(3-Math.abs(i))*17;
        rect(c,i*24-11,-h,25,h-15,blue);rect(c,i*24-11,-h-9,25,h-24,zinc);rect(c,i*24-10,-h-8,24,h-42,white);
      }
      spark(c,-36,-121,15);spark(c,35,-106,9,cream);
    }],
    mint:['Sucette des comètes. Large spirale de menthe glacée sur bâton blanc. Monter une branche rose clair au-dessus du cœur cyan.',c=>{
      beam(c,-6,-64,12,62,white);disc(c,0,-89,56,mint,ink,3);
      const spiral=[];
      for(let j=0;j<50;j++)spiral.push([Math.cos(j*.27)*j,-89+Math.sin(j*.27)*j]);
      line(c,spiral,pink,11);
    }],
    sun:['Soleil des confettis. Couronne dorée à douze rayons autour d’un noyau mandarine. Éclat blanc en croix et bord brun foncé.',c=>{
      star(c,0,-73,73,12,gold,.64);disc(c,0,-73,39,amber);spark(c,-18,-95,11);
    }],
    moon:['Lune rayée. Planète violette en aplats carrés roses, anneau oblique bleu-vert en ellipse et satellite ivoire détaché.',c=>{
      disc(c,0,-78,62,violet,ink,4);rect(c,-36,-125,61,9,pink);rect(c,-51,-105,66,8,pink);
      at(c,0,-67,()=>{c.rotate(-.32);oval(c,0,0,88,18,null,mint,6);});
      disc(c,65,-136,11,cream);
    }],
    disc:['Disque des sept couleurs. Sept anneaux concentriques multicolores autour d’un noyau sombre, encoche blanche en haut à gauche.',c=>{
      spectrumColours.forEach((t,i)=>disc(c,0,-68,65-i*8,t));disc(c,0,-68,9,navy);spark(c,-38,-97,11);
    }],
    comet:['Comète à marches. Étoile d’or creusée de blanc filant vers la gauche, trois traînées rose vif, violette et bleu clair de longueur différente.',c=>{
      for(let i=0;i<3;i++)rect(c,-30,-90+i*21,113-i*14,16,[pink,violet,cyan][i]);
      star(c,-29,-60,56,5,gold);star(c,-29,-60,28,5,white);
    }],
    star:['Balise polaire. Grande étoile à quatre pointes bleu pâle, croix blanche au centre et deux petites étincelles roses en diagonale.',c=>{
      star(c,0,-76,75,4,cyan,.36);spark(c,0,-76,38);spark(c,-55,-127,10,pink);spark(c,56,-31,10,pink);
    }],
    pass:['Porte du spectre. Étoile jaune à cinq branches sur lisses bleues à bandes blanches. Retirer l’étoile et lever les bras aux feux verts.',(c,open)=>crossing(c,sky,open,p=>star(p,0,0,28,5,gold))]
  },
  [lot]:{
    ramp:['Rampe géante. Long ruban de contreplaqué blond incurvé vers le haut à droite, rivets, poutres en croix et trait orange au bord. Fanion écarlate au sommet.',c=>{
      const curve=[[-88,-13],[-54,-18],[-18,-31],[11,-52],[33,-81],[46,-119],[85,-119]];
      for(let i=0;i<4;i++){
        const [x,y]=curve[i+2];
        beam(c,x-5,y,10,Math.abs(y),walnut,tan);
        if(i<3)line(c,[[x,y+8],[curve[i+3][0],-8],[x,-8],[curve[i+3][0],curve[i+3][1]+8]],copper,5);
      }
      beam(c,-81,-11,167,10,walnut);
      line(c,curve,ink,16);line(c,curve,tan,12);
      line(c,curve.map(([x,y])=>[x,y-5]),cream,4);
      for(const [x,y] of curve.slice(1))disc(c,x,y+1,2,navy);
      slashes(c,38,-115,49);flag(c,51,-108,ruby);
    }],
    scooter:['Trottinette d’essai. Petite plateforme bleu ciel, deux roues cerclées, fourche inclinée et guidon en T aux poignées orange sur un socle de béton.',c=>{
      beam(c,-84,-16,168,13,steel,zinc);
      for(const x of [-54,56])wheel(c,x,-33,17,cream);
      line(c,[[-59,-45],[-38,-33],[38,-33],[58,-59],[41,-133]],ink,14);
      line(c,[[-59,-45],[-38,-33],[38,-33],[58,-59],[41,-133]],cyan,8);
      line(c,[[56,-33],[58,-59]],zinc,6);
      beam(c,6,-139,74,12,navy);
      for(const x of [6,59])rect(c,x,-139,21,12,amber);
    }],
    lift:['Monte-charge de retour. Cage d’acier suspendue entre rails de chantier, double câble jaune sur roue à gorge, plancher bordé de chevrons.',c=>{
      for(const d of sides)trussTower(c,62*d,0,21,147,steel);
      beam(c,-79,-147,158,14);
      for(const x of [-16,16])rect(c,x,-121,4,60,gold);
      wheel(c,0,-127,19,copper);brace(c,-52,-68,105,47,tan);slashes(c,-56,-21,112);
    }],
    silo:['Silos désaffectés. Deux réservoirs cylindriques de hauteur différente, peinture écaillée turquoise et orange, vieil escalier métallique sur le plus haut.',c=>{
      for(const [x,h,col] of [[-33,132,pine],[39,91,copper]]){
        floor(c,x-38,-h,76,h-12,col);oval(c,x,-11,38,10,col,ink);
        oval(c,x,-h,38,12,zinc,ink);
        rect(c,x-27,-h+12,12,h-23,'#ffffff27');
        for(const y of [-h+19,-30])rect(c,x-38,y,76,6,cream);
      }
      for(let j=0;j<10;j++)rect(c,-34,-127+j*12,32,4,ink);
      for(const x of [-34,-3])rect(c,x,-133,4,126,ink);
    }],
    depot:['Atelier de la friche. Pignon en tôle rouille, verrières bleu pâle et porte de garage presque abaissée sur l’ombre.',c=>{
      floor(c,-81,-104,162,100,cherry);
      poly(c,[[-88,-105],[5,-148],[88,-105]],copper);
      glass(c,-66,-97,132,19);grille(c,-53,-69,106,65,steel,5);
      rect(c,-52,-21,104,17,black);
    }],
    cone:['Balisage du chantier. Trio de cônes orange à anneau réfléchissant blanc, le plus haut derrière les deux petits.',c=>{
      smallCone(c,0,-24,1.43);smallCone(c,-47,-3,1);smallCone(c,41,-2,.84);
    }],
    rubble:['Tas de gravats. Morceaux de béton aux pans clairs et barres rouillées dépassant de la masse gris ardoise.',c=>{
      for(const x of [-39,4,28])line(c,[[x,-28],[x+26,-101]],walnut,6);
      for(let j=0;j<11;j++)star(c,((j*53)%119)-62,-79+6*j,28,3,j%2?steel:zinc,.74);
    }],
    van:['Fourgon de chantier. Carrosserie jaune légèrement cabossée, pare-brise bleu et large bande orange sous la vitre. Deux roues noires usées.',c=>{
      floor(c,-84,-91,116,69,gold);floor(c,33,-75,46,53,amber);glass(c,41,-72,33,27);
      rect(c,-81,-51,111,12,amber);slashes(c,-75,-85,91);
      for(const d of sides)wheel(c,d*49,-21,20);
    }],
    spring:['Amortisseur de rampe. Ressort d’acier épais bloqué entre deux planches à bandes jaunes. Support central sombre.',c=>{
      beam(c,-13,-110,26,103,black);
      for(let j=0;j<6;j++)line(c,[[-46,-24-j*16],[48,-39-j*16]],zinc,7);
      slashes(c,-69,-127,138);slashes(c,-79,-18,158);
    }],
    beam:['Poutres en attente. Deux longerons de chantier rouille croisés en diagonale au-dessus d’une semelle en acier riveté.',c=>{
      for(const d of sides)at(c,0,-61,()=>{c.rotate(.52*d);brace(c,-83,-15,166,30,copper);});
      beam(c,-86,-19,172,16);
    }],
    fence:['Grille d’accès. Losanges métalliques sur un cadre rouillé de trois montants, petite plaque orange au centre.',c=>{
      for(const x of [-80,0,80])beam(c,x-5,-122,10,119,copper);
      for(let i=0;i<3;i++)brace(c,-77,-115+i*31,154,31,zinc);
      slashes(c,-30,-66,60,amber);
    }],
    tyre:['Roue couchée contre la butée. Large pneu noir et jante crantée orange appuyés contre une cale en bois clair.',c=>{
      beam(c,-85,-27,170,22,tan);wheel(c,-6,-64,61,copper);studs(c,-18,-68,25,3,cream);
    }],
    crate:['Caisse d’outils. Coffre de chantier vert foncé aux fermoirs chromés, poignée apparente et liseré orange.',c=>{
      line(c,[[-32,-84],[-32,-119],[32,-119],[32,-84]],ink,12);
      beam(c,-75,-95,150,86,pine,amber);beam(c,-79,-86,158,26,copper,amber);
      for(const x of [-57,44])beam(c,x,-77,14,39);
    }],
    pass:['Barrière de descente. Panneau à diagonales sur deux bras rouillés abaissés. Au vert, retirer le panneau et relever les deux bras.',(c,open)=>crossing(c,lot,open,p=>slashes(p,-38,-6,76))]
  },
  [carpark]:{
    rig:['Piste de danse bleue. Au-dessus du carré lumineux, encadrer une scène noire de deux piliers de béton et de néons. Boule à facettes suspendue devant quatre cônes bleus.',c=>{
      floor(c,-82,-126,164,119,navy);
      for(const d of sides){
        beam(c,d*77-8,-127,16,126,steel,cyan);
        rect(c,d*77-4,-105,6,92,cyan);
        for(const x of [24,55]){
          poly(c,[[x*d,-103],[(x-12)*d,-14],[(x+14)*d,-14]],'#317df277',null);
          hazardLight(c,x*d,-108,cyan);
        }
      }
      brace(c,-87,-142,174,24,zinc);
      line(c,[[0,-119],[0,-92]],zinc,3);
      at(c,0,-74,()=>{
        c.scale(.68,1);
        disc(c,0,0,26,blue,white,3);
        for(let x=-16;x<=16;x+=8)for(let y=-16;y<=16;y+=8){
          if(x*x+y*y<450)rect(c,x-3,y-3,6,6,(x+y)%3?cyan:white);
        }
      });
      for(let i=0;i<11;i++)rect(c,-63+i*12,-21,10,14,i%2?blue:cyan);
    }],
    taxi:['Garage orange. Baie de stationnement numérotée, petite voiture ocre de face à deux phares et lanterne de toit. Poteaux de béton à manchette jaune.',c=>{
      bay(c,1);saloon(c,amber);beam(c,-14,-89,28,11,gold,white);
    }],
    coupe:['Box de la sportive. Coupé rouge à pare-brise azur et calandre basse sous le bandeau de la deuxième place. Poutres en béton gris bleu.',c=>{
      bay(c,2);saloon(c,ruby);
    }],
    garage:['Dernière travée. Porte de garage à lames grises dans l’embrasure de la troisième place. Tirette rouge en plein centre.',c=>{
      bay(c,3);grille(c,-57,-105,114,97,steel,9);beam(c,-12,-35,24,16,ruby);
    }],
    pay:['Automate à tickets. Terminal bleu à écran turquoise, fente noire et reçu de papier blanc sortant près du pied.',c=>{
      beam(c,-47,-114,94,110,blue);glass(c,-35,-101,70,43);grille(c,-32,-46,64,16,steel,1);
      rect(c,-17,-37,34,32,white);rect(c,-13,-28,24,4,steel);
      floor(c,-46,-140,92,24,navy);studs(c,-29,-128,58,4,cyan,5);
    }],
    speaker:['Enceintes du parking. Deux colonnes décalées en hauteur avec haut-parleurs cerclés de bleu et petits tweeters clairs.',c=>{
      for(const d of sides){
        const x=d*39,h=d===1?138:111;
        floor(c,x-36,-h,72,h-5,navy);disc(c,x,-43,32,black,blue,4);disc(c,x,-43,17,steel);disc(c,x,-43,9,cyan);
        disc(c,x,18-h,15,zinc);disc(c,x,18-h,7,black);
      }
    }],
    turntable:['Platine de mixage. Vinyle noir à étiquette cyan, bras argenté rabattu de la droite et trois sélecteurs rouges en façade.',c=>{
      beam(c,-85,-115,170,108);disc(c,-18,-65,46,black);disc(c,-18,-65,34,null,steel);disc(c,-18,-65,16,cyan);
      line(c,[[64,-97],[48,-53],[21,-43]],white,6);studs(c,12,-20,51,3,ruby,5);
    }],
    barrier:['Sortie du sous-sol. Moteur rectangulaire jaune au pied d’une longue lisse blanche rayée de rouge et feu de contrôle.',c=>{
      beam(c,-76,-98,48,96,gold);hazardLight(c,-50,-65,ruby,11);
      beam(c,-61,-104,147,19,white);for(let x=-51;x<66;x+=29)rect(c,x,-104,13,19,ruby);
    }],
    machine:['Distributeur de boissons. Trois étages de canettes multicolores dans un caisson bleu, boutons alignés à droite et trappe basse.',c=>{
      beam(c,-56,-143,112,137,blue);glass(c,-48,-133,75,95);
      for(let i=0;i<4;i++)for(let j=0;j<3;j++)floor(c,-42+i*17,-117+j*28,10,18,[amber,mint,ruby,white][(i+j)%4]);
      grille(c,-42,-26,68,15,steel,1);for(let i=0;i<4;i++)disc(c,42,-94+i*16,5,gold);
    }],
    sedan:['Berline argentée. Long profil à vitrage bleu séparé par un montant, coffre bas et moyeux clairs, phares réfléchissant le quadrillage.',c=>{
      poly(c,[[-85,-46],[-62,-56],[-38,-88],[26,-89],[59,-56],[84,-49],[84,-21],[-83,-21]],zinc);
      glass(c,-34,-82,28,24);glass(c,1,-82,28,24);rect(c,-82,-39,164,6,cyan);
      for(const d of sides)wheel(c,d*49,-24,20);
    }],
    amp:['Amplificateur. Bloc à grille sombre, deux gros potentiomètres et série de diodes menthe sous une large poignée.',c=>{
      beam(c,-77,-103,154,99,navy);grille(c,-65,-57,130,41,zinc);
      for(const x of [-51,-19])disc(c,x,-80,13,zinc);studs(c,7,-82,57,5,mint,4);
    }],
    beam:['Portique des tubes bleus. Deux néons parallèles sous un linteau de béton gris. Équerres de fixation aux extrémités.',c=>{
      for(const d of sides)beam(c,d*73-9,-117,18,114);
      beam(c,-87,-122,174,31);for(const y of [-81,-63])beam(c,-69,y,138,9,cyan,white);
    }],
    cart:['Chariot du personnel. Châssis à roulettes, poignée en U, bac de plastique bleu et plateau supérieur jaune.',c=>{
      line(c,[[-63,-9],[-63,-124],[-39,-124],[-39,-101]],zinc,9);beam(c,-66,-42,139,17);
      floor(c,-44,-92,109,48,blue);beam(c,-58,-102,130,14,gold);
      for(const d of sides)wheel(c,d*45,-15,13);
    }],
    pass:['Portique du parking. Médaillon noir bordé de feux cyan sur le passage fermé. Bras séparés et relevés le long des poteaux à l’ouverture.',(c,open)=>crossing(c,carpark,open,p=>spot(p,0,0,23,blue))]
  },
  [stadium]:{
    stage:['Tour de scène. Édifice symétrique noir sur trois étages de passerelles rouges, hautes fentes orange, cadran circulaire de projecteurs et socle ajouré.',c=>{
      for(const d of sides){
        trussTower(c,69*d,0,23,117);
        beam(c,d*44-9,-143,18,137,navy,steel);rect(c,d*44-4,-135,8,121,ruby);
      }
      floor(c,-33,-148,66,143,black);
      brace(c,-84,-45,168,28,cherry);
      for(const x of [-23,-8,8,23])rect(c,x-3,-136,6,84,amber);
      for(const y of [-119,-61,-20]){
        beam(c,-70,y,140,11,cherry,ruby);studs(c,-61,y+5,122,10,gold,2);
      }
      disc(c,0,-106,33,navy,zinc,3);spot(c,0,-106,24,ruby);
      stairs(c,-34,-19,68,3,steel);
    }],
    left:['Tour de feu ouest. Pylône à croisillons, couronne de chauffe en cuivre et double flamme rouge et or. Trois feux au niveau de la passerelle.',c=>{
      torch(c);studs(c,-43,-66,86,3,gold,5);
    }],
    right:['Tour de feu est. Colonne ajourée, couronne orange et pointe de flamme blanche. Deux longues chaînes flanquent le foyer.',c=>{
      torch(c);for(const d of sides)for(let j=0;j<6;j++)oval(c,58*d,-71+j*11,5,8,null,zinc);
    }],
    stands:['Gradins ouest. Six rangées de sièges rouges en escalier, allée de béton à gauche et bordure de sécurité noire au pied.',c=>terrace(c,6,ruby)],
    balcony:['Balcon haut. Quatre rangées de fauteuils orange, rambarde de fer et passerelle métallique suspendue au premier rang.',c=>{
      terrace(c,4,amber);brace(c,-81,-39,162,20);
    }],
    rack:['Régie de puissance. Trois baies techniques en métal anthracite, panneaux d’aération et rubans de voyants orange et rouges.',c=>{
      for(let i=0;i<3;i++){
        const x=-79+54*i;
        beam(c,x,-128,49,121,navy);grille(c,x+6,-112,36,49,steel,6);
        for(let j=0;j<3;j++)studs(c,x+9,-50+j*14,31,4,j%2?ruby:gold);
      }
    }],
    grille:['Projecteurs de gradin. Six verres de Fresnel à éclats ambrés rangés par trois dans une cage d’acier suspendue.',c=>{
      beam(c,-86,-126,172,121,navy);
      for(let i=0;i<3;i++)for(let j=0;j<2;j++)spot(c,-54+i*54,-89+j*51,22,j?amber:ruby);
    }],
    console:['Console façade. Table inclinée, huit pistes audio à curseurs crème décalés et deux écrans de retour rouge et orange.',c=>{
      poly(c,[[-86,-6],[-71,-104],[71,-104],[86,-6]],steel);
      for(const x of [-60,3])glass(c,x,-117,57,38,cherry,amber);
      for(let i=0;i<8;i++){
        rect(c,-62+i*17,-71,5,58,black);
        rect(c,-66+i*17,-60+i*7%38,14,9,cream);
      }
    }],
    stack:['Caissons graves. Alignement de trois haut-parleurs noirs à cônes gris acier, cabines cerclées de cuivre sur un socle rayé.',c=>{
      for(const x of [-56,0,56]){
        beam(c,x-27,-106,54,94,navy,copper);disc(c,x,-52,23,black,steel,4);disc(c,x,-52,11,zinc);
      }
      slashes(c,-83,-17,166,amber);
    }],
    case:['Malle de tournée. Caisson noir aux cornières argentées, deux loquets et petites roulettes visibles sous le couvercle renforcé.',c=>{
      beam(c,-78,-115,156,92,navy);beam(c,-81,-112,162,25,steel);
      for(const x of [-47,47]){beam(c,x-9,-102,18,36);wheel(c,x,-15,13);}
    }],
    drums:['Fûts de batterie. Deux peaux claires en ellipse sur une laque bordeaux, grosse caisse centrale de profil à cercle d’acier.',c=>{
      for(const x of [-40,40]){
        floor(c,x-34,-99,68,58,cherry);oval(c,x,-99,34,20,cream,ink);rect(c,x-33,-58,65,7,steel);
      }
      disc(c,0,-49,46,ink,zinc,5);disc(c,0,-49,17,steel);
    }],
    bus:['Passerelle arrière. Long treillis anthracite sous un rail de feu, deux pieds courts et sept ampoules de sécurité.',c=>{
      for(const x of [-68,47])beam(c,x,-105,22,101);
      brace(c,-84,-112,168,45);studs(c,-76,-99,152,7,ruby,5);
    }],
    fan:['Extracteur de fumée. Hélice à cinq pales en métal terne dans un carter d’acier noir à voyant orange.',c=>{
      beam(c,-75,-142,150,137,ink);
      grille(c,-62,-41,124,27,steel,4);
      at(c,0,-93,()=>{c.scale(1,.72);vent(c,0,0,58);});
      hazardLight(c,59,-24,amber);
    }],
    pass:['Accès de la fosse. Grand projecteur orange entre les bras de scène fermés. Retirer le projecteur et relever les bras pour ouvrir.',(c,open)=>crossing(c,stadium,open,p=>spot(p,0,0,27,amber))]
  },
  [tunnel]:{
    carousel:['Carrousel mécanique. Couronne festonnée or et bordeaux, pinacle de cuivre, arbres de transmission dorés et trois roues dentées sur un plateau ambré.',c=>{
      oval(c,0,-18,84,17,cherry,ink);
      for(const x of [-61,-35,0,35,61])beam(c,x-4,-105,8,88,copper,cream);
      for(const x of [-47,0,47])gear(c,x,x===0?-65:-47,x===0?28:20,gold);
      for(let j=0;j<8;j++){
        const x=-86+j*21;
        poly(c,[[0,-146],[x,-107],[x+10,-97],[x+21,-107]],j%2?cherry:gold);
        disc(c,x+10,-102,4,cream);
      }
      beam(c,-83,-23,166,13,copper);studs(c,-73,-17,146,11,cream);
      hazardLight(c,0,-144,ruby,7);
    }],
    arch:['Gueule du tunnel. Trois cintres successifs à ampoules chaudes, gorge obscure et double trait de course jaune.',c=>{
      for(const r of [80,64,48]){
        disc(c,0,-62,r,black,r>60?copper:cherry,6);
        rect(c,-r,-60,2*r,59,black);
        for(const d of sides)rect(c,d*r-3,-62,6,60,copper);
      }
      for(let i=0;i<11;i++)disc(c,71*Math.cos(i*.314),-62-71*Math.sin(i*.314),5,cream);
      for(const d of sides)line(c,[[3*d,-44],[12*d,-1]],gold,3);
    }],
    dragster:['Bolide chromé. Grande roue arrière, petit train avant et capot violet étiré, trois échappements d’argent en éventail.',c=>{
      poly(c,[[-70,-87],[-32,-84],[-11,-61],[76,-41],[81,-21],[-72,-22]],violet);
      for(let i=0;i<3;i++)line(c,[[-6+i*19,-51],[-15+i*19,-93],[-24+i*19,-97]],zinc,9);
      rect(c,-32,-41,101,8,gold);wheel(c,-48,-42,38,copper);wheel(c,57,-22,19);
    }],
    marquee:['Flèche de fête foraine. Panneau rouge en forme de flèche portant neuf lampes sur deux montants de laiton.',c=>{
      for(const x of [-62,-12])beam(c,x,-109,12,105,copper);
      poly(c,[[-81,-109],[11,-109],[11,-139],[83,-85],[11,-32],[11,-59],[-81,-59]],ruby);
      studs(c,-67,-84,126,9,cream,5);
    }],
    turbine:['Soufflerie du tunnel. Ventilateur de cuivre au centre d’un anneau à rivets éclairés.',c=>{
      disc(c,0,-77,74,cherry,ink);vent(c,0,-77,53,copper);
      for(let i=0;i<16;i++)disc(c,64*Math.cos(i*TAU/16),-77+64*Math.sin(i*TAU/16),4,gold);
    }],
    engine:['Bloc moteur. Huit cylindres inclinés à chapeaux argentés sur un carter violet et pignon central.',c=>{
      for(let i=0;i<8;i++)beam(c,-78+i*20,-116+i%2*22,16,75,steel);
      beam(c,-82,-70,164,64,violet);gear(c,0,-47,36);
    }],
    pipe:['Échappements. Cinq conduits chromés en escalier, ouvertures elliptiques noires et collier rouge.',c=>{
      for(let i=0;i<5;i++){
        const x=-62+i*31,y=-60-i*19;
        beam(c,x-13,y,26,-y-5);oval(c,x,y,14,7,black,zinc);
      }
      beam(c,-82,-37,164,19,cherry);
    }],
    coin:['Jeton du manège. Disque doré à double cercle, étoile rouge découpée au centre.',c=>{
      c.translate(0,-12);c.scale(1,.75);
      disc(c,0,-73,67,gold);disc(c,0,-73,54,copper,cream);star(c,0,-73,45,5,ruby);
    }],
    flywheel:['Volant de cuivre. Grande roue dentée sur deux patins et moyeu argenté.',c=>{
      beam(c,-80,-23,160,20);gear(c,0,-71,69);disc(c,0,-71,14,zinc);
    }],
    bulbs:['Rampe de balisage. Deux rangs de six ampoules alternant or et carmin sur tôle sombre.',c=>{
      beam(c,-84,-103,168,96,black);
      for(let i=0;i<6;i++)for(let j=0;j<2;j++)hazardLight(c,-65+i*26,-76+j*41,(i+j)%2?gold:ruby,9);
    }],
    cogs:['Renvoi d’angle. Trois engrenages décalés de tailles et de métaux différents.',c=>{
      gear(c,-31,-76,53);gear(c,44,-42,39,zinc);gear(c,39,-116,24,gold);
    }],
    cart:['Wagon des machines. Benne rouge à rivets et deux roulettes dorées.',c=>{
      beam(c,-76,-95,152,66,cherry);studs(c,-62,-77,124,7);
      for(const x of [-49,49])wheel(c,x,-21,18,gold);
    }],
    spiral:['Disque optique. Sur fond noir, spirale de néon mauve reliée à un moyeu jaune.',c=>{
      disc(c,0,-73,70,black);const p=[];
      for(let j=0;j<63;j++)p.push([j*Math.cos(j*.31),-73+j*Math.sin(j*.31)]);
      line(c,p,pink,6);hazardLight(c,0,-73,gold);
    }],
    pass:['Embrayage du tunnel. Roue de cuivre au centre des bras baissés. Au vert, retirer le pignon et redresser les lisses.',(c,open)=>crossing(c,tunnel,open,p=>gear(p,0,0,25))]
  },
  [tank]:{
    glass:['Vitre du salon. Trois panneaux d’eau turquoise sur meuble de noyer, galets, algues ondulées, tube de filtration et trois colonnes de bulles sous la réglette.',c=>{
      beam(c,-85,-37,170,34,walnut,tan);glass(c,-82,-137,164,100,pine,cyan);
      for(let i=0;i<15;i++)oval(c,-72+i*10,-46-i%3*3,9,6,[tan,steel,copper][i%3],ink);
      for(const x of [-71,-44,16,54,68]){
        line(c,[[x,-47],[x-8,-69],[x+4,-85],[x-7,-99-Math.abs(x%22)]],mint,4);
      }
      for(const x of [-53,0,43])for(let i=0;i<5;i++)disc(c,x+Math.sin(i*4)*6,-62-i*15,2+i%3,null,white,1);
      for(const x of [-29,28])rect(c,x,-137,4,100,ink);
      beam(c,-86,-147,172,13,walnut,cream);studs(c,-55,-22,110,3);
      rect(c,69,-132,8,59,steel);
    }],
    sofa:['Canapé du salon. Deux gros coussins vermillon, dossier haut capitonné, accoudoirs ronds et petits pieds sombres.',c=>{
      for(const d of sides)beam(c,d*57-7,-35,14,33,walnut);
      beam(c,-71,-110,142,85,cherry,ruby);
      for(const x of [-49,-27,0,27,49])disc(c,x,-81,4,tan);
      for(const d of sides){
        beam(c,d*28-26,-59,52,34,ruby,tan);
        beam(c,d*70-14,-68,28,49,cherry);disc(c,d*70,-68,15,ruby);
      }
    }],
    lamp:['Lampadaire du salon. Abat-jour plissé de tissu doré sur tige de cuivre, chaînette et pied ovale.',c=>{
      glow(c,0,-99,84,'#ffb94099');beam(c,-6,-93,12,82,copper);
      oval(c,0,-12,60,10,walnut,gold);poly(c,[[-70,-75],[-38,-144],[38,-144],[70,-75]],gold);
      for(let x=-32;x<36;x+=16)line(c,[[x,-140],[x*1.6,-77]],cream,5);
      line(c,[[42,-74],[42,-42]],gold);disc(c,42,-40,6,gold);
    }],
    shelves:['Bibliothèque. Trois rayons en noyer, livres reliés vert, rouille et bleu, filets d’or sur les dos.',c=>{
      floor(c,-79,-144,158,139,walnut);
      for(let j=0;j<3;j++)for(let i=0;i<7;i++){
        const x=-70+20*i,y=-134+j*43;
        beam(c,x,y,17,35,[pine,cherry,blue][(i+j)%3],gold);
      }
    }],
    cabinet:['Meuble de filtration. Portes à caissons de bois et rangée de voyants turquoise sous le plateau.',c=>{
      beam(c,-80,-121,160,117,walnut,tan);
      for(const x of [-71,4])beam(c,x,-84,67,72,copper,tan);
      studs(c,-60,-101,120,5,mint,4);
    }],
    clock:['Horloge du salon. Cadran crème à aiguilles de bois sombre et douze petits points cuivrés.',c=>{
      disc(c,0,-71,65,cream,walnut,7);
      for(let i=0;i<12;i++)disc(c,52*Math.cos(TAU*i/12),-71+52*Math.sin(i*TAU/12),4,copper);
      line(c,[[-28,-98],[0,-71],[0,-113]],ink,6);
    }],
    table:['Table basse. Plateau ovale verni sur deux pieds fuselés, tasse ivoire posée sur une soucoupe.',c=>{
      for(const x of [-57,42])beam(c,x,-65,15,62,walnut);
      oval(c,0,-69,86,33,tan,walnut,5);oval(c,0,-68,31,11,cream);
      floor(c,-18,-97,36,26,white);oval(c,0,-98,18,8,walnut,cream);
    }],
    fern:['Fougère d’intérieur. Longues frondes arquées de plusieurs verts dans un pot vernissé orange.',c=>plant(c,copper)],
    phone:['Téléphone à cadran. Boîtier bleu pétrole, combiné horizontal et couronne claire de touches.',c=>{
      beam(c,-71,-97,142,88,pine);beam(c,-81,-107,162,20,navy);
      for(const x of [-80,45])beam(c,x,-103,35,34,navy);
      oval(c,0,-49,44,31,cream,ink);oval(c,0,-49,17,13,pine);
      for(let i=0;i<8;i++)disc(c,31*Math.cos(i*TAU/8),-49+21*Math.sin(i*TAU/8),4,pine);
    }],
    cushion:['Coussin brodé. Carré incliné vert sombre et grande étoile de fil d’or au centre.',c=>{
      at(c,0,-74,()=>{c.rotate(.19);beam(c,-61,-58,122,116,pine,gold);star(c,0,0,41,8,gold);});
    }],
    bowl:['Bocal rond. Eau vert lagon, quatre galets et rebord elliptique en verre clair.',c=>{
      disc(c,0,-64,63,pine,cyan,4);oval(c,0,-112,49,11,blue,white);
      for(const x of [-32,-8,12,33])disc(c,x,-33,10,tan);
    }],
    radio:['Radio de chevet. Boîtier brun, grille claire côté gauche et deux boutons ivoire à droite.',c=>{
      beam(c,-81,-101,162,94,walnut,tan);grille(c,-70,-87,91,67,cream);
      for(const y of [-73,-35])disc(c,51,y,14,cream);
    }],
    vent:['Aération du filtre. Grille verte inclinée entre deux tasseaux brun clair.',c=>{
      beam(c,-80,-99,160,95,copper,tan);grille(c,-71,-90,142,74,pine,8);
    }],
    pass:['Trappe de service. Médaillon de bulles sur traverse bordeaux. Relever les barres et retirer le médaillon au passage libre.',(c,open)=>crossing(c,tank,open,p=>disc(p,0,0,25,pine,cyan,4))]
  },
  [roof]:{
    cage:['Cage blanche. Pavillon ouvert sur le ciel, socle elliptique et côtes d’acier blanc remontant vers une clef en étoile. Pleine lune derrière les barreaux et liserés lilas.',c=>{
      glow(c,18,-81,83,'#b7d6ff99');
      disc(c,16,-87,53,'#d4c8ff',cream,3);
      for(const [x,y,r] of [[35,-92,14],[7,-52,8],[49,-73,7]])disc(c,x,y,r,'#baace6',null);
      oval(c,0,-18,79,15,steel,white,4);
      for(let j=-4;j<=4;j++){
        const x=18*j,y=-15+(16-j*j)*.6;
        line(c,[[x,y],[x,-109],[x*.74,-130],[x*.44,-139],[0,-143]],ink,7);
        line(c,[[x,y],[x,-109],[x*.74,-130],[x*.44,-139],[0,-143]],white,4);
      }
      oval(c,0,-109,73,9,null,white,4);
      line(c,[[-75,-40],[0,-34],[75,-40]],white,5);
      star(c,0,-143,13,4,cyan);
    }],
    dish:['Antenne parabolique. Vasque mauve à rebord clair tournée vers la lune, sur trépied d’acier et récepteur rouge désaxé.',c=>{
      trussTower(c,0,-5,51,69,zinc);
      at(c,0,-81,()=>{
        c.rotate(.49);oval(c,0,0,73,35,violet,ink);
        oval(c,0,-17,77,22,zinc,white,3);
        line(c,[[0,-15],[0,-70]],ink,7);hazardLight(c,0,-68,ruby,7);
      });
    }],
    water:['Réservoir du toit. Citerne indigo à renforts argentés, toit conique de métal, échelle sur la gauche et pilotis à croisillons.',c=>{
      brace(c,-55,-51,110,47,zinc);beam(c,-66,-119,132,72,'#504c77',zinc);
      for(let x=-55;x<60;x+=14)rect(c,x,-117,4,68,'#292752');
      for(const y of [-104,-67])beam(c,-68,y,136,9,steel,white);
      poly(c,[[-81,-119],[0,-151],[81,-119]],steel);
      for(const x of [-76,-54])rect(c,x,-118,5,116,zinc);
      for(let y=-109;y<0;y+=13)rect(c,-77,y,28,4,zinc);
    }],
    hut:['Accès aux toits. Cabane de briques violacées, porte étroite sous auvent de tôle et lampe au linteau.',c=>{
      floor(c,-76,-118,152,112,'#524769');
      for(let j=0;j<8;j++)rect(c,-74,-112+13*j,148,3,'#211d42');
      beam(c,-84,-129,168,16);beam(c,-31,-91,62,86,navy);
      glass(c,-20,-78,40,28);hazardLight(c,0,-104,gold,6);
    }],
    glass:['Verrière en dents de scie. Trois pans de verre froid à reflets obliques montés sur une traverse en acier clair.',c=>{
      for(let i=0;i<3;i++){
        const x=-81+i*54;
        glass(c,x,-80,52,68,blue,cyan);
        poly(c,[[x,-80],[x+52,-126],[x+52,-80]],'#aca6e4',steel,4);
      }
      beam(c,-86,-19,172,16);
    }],
    vents:['Climatisation. Deux extracteurs noirs à pales lilas enchâssés dans un coffre zingué.',c=>{
      beam(c,-86,-100,172,96);for(const x of [-42,42])vent(c,x,-51,37,'#a396dd');
    }],
    lamp:['Feu du toit. Tige fine, lanterne cubique en verre bleuté et large halo de lune sur une base d’acier.',c=>{
      beam(c,-38,-18,76,15);beam(c,-8,-101,16,92);
      glow(c,0,-112,77,'#a9eeff99');glass(c,-36,-138,72,49,cyan,white);beam(c,-46,-147,92,12);
    }],
    moon:['Croissant argenté. Lame de lune étroite sur un petit support mauve et trois éclats bleus détachés dans le creux.',c=>{
      // Outside arc from the upper horn to the lower one, then the
      // reverse sweep of a displaced circle to leave open sky between.
      const arc=[];
      for(let i=0;i<=36;i++){
        const a=(-Math.PI/6)+i*(4*Math.PI/3)/36;
        arc.push([7-73*Math.sin(a),-80-56*Math.cos(a)]);
      }
      for(let i=0;i<=24;i++){
        const a=Math.PI-i*Math.PI/24;
        arc.push([43-53*Math.sin(a),-80-48*Math.cos(a)]);
      }
      poly(c,arc,white,violet,4);beam(c,-61,-19,102,17,violet);
      for(const [x,y] of [[5,-67],[24,-94],[43,-62]])spark(c,x,y,8,cyan);
    }],
    steps:['Escalier de secours. Huit marches d’acier gris bleu sous deux garde-corps aux reflets violets.',c=>{
      stairs(c,-81,-101,162,8,steel);
      for(const x of [-74,74])beam(c,x-4,-126,8,118,violet);
    }],
    rail:['Rambarde du belvédère. Deux traverses bleu nuit reliées par des barreaux blancs, deux capuchons or.',c=>{
      for(let x=-78;x<81;x+=26)beam(c,x-4,-114,8,110,zinc,white);
      for(const y of [-111,-37])beam(c,-87,y,174,13,navy);
      for(const x of [-78,78])disc(c,x,-115,8,gold);
    }],
    planter:['Jardinière sur le toit. Haut pot vernissé lilas et feuilles vertes en éventail aux arêtes de jade.',c=>plant(c,violet)],
    rod:['Paratonnerre. Flèche argentée à trois branches sur pylône à croisillons, pointe rouge allumée.',c=>{
      trussTower(c,0,-6,37,96,zinc);line(c,[[-53,-121],[0,-82],[53,-121]],white,7);
      beam(c,-6,-137,12,70);hazardLight(c,0,-141,ruby,8);
    }],
    fan:['Turbine de nuit. Rotor unique à cinq pales éclatantes et moyeu or sur un caisson violet.',c=>{
      beam(c,-72,-136,144,131,violet);vent(c,0,-69,55,white);
    }],
    pass:['Accès de la terrasse. Étoile blanche entre les lisses mauves. À l’ouverture, relever les bras et libérer le centre.',(c,open)=>crossing(c,roof,open,p=>star(p,0,0,30,4,white))]
  },
  [gallery]:{
    glass:['Galerie d’observation. Trois baies fumées du sol au plafond, meneaux blancs, trois symboles cyan sur des écrans circulaires et barre de contrôle basse.',c=>{
      beam(c,-85,-147,170,140,steel,white);
      for(const [i,x] of [-53,0,53].entries()){
        glass(c,x-24,-129,48,103,navy,'#51afba');
        at(c,x,-79,()=>{
          c.scale(.72,1);
          disc(c,0,0,22,navy,mint);
          polygonBadge(c,0,0,18,3+i,cyan);
        });
        rect(c,x-19,-123,32,5,white);
      }
      beam(c,-87,-37,174,18,white,mint);studs(c,-69,-28,138,9,pine,3);
      for(const x of [-81,81])beam(c,x-5,-129,10,117,zinc);
    }],
    greenhouse:['Serre de recherche. Toit vitré à double pente, trois plants en bacs individuels sous la charpente blanche et conduite d’irrigation basse.',c=>{
      glass(c,-81,-99,162,91,pine,'#73bc9d');
      poly(c,[[-86,-100],[0,-148],[86,-100]],pine,white,4);
      for(const d of sides)line(c,[[0,-148],[d*36,-99],[d*36,-12]],white,4);
      for(const x of [-53,0,53])at(c,x,-12,()=>plant(c,steel),.45);
      beam(c,-82,-15,164,11,mint,white);beam(c,-86,-105,172,10,zinc,white);
    }],
    lab:['Pavillon du laboratoire. Volume blanc aux angles coupés, fenêtre sombre, sas central à deux battants et balise de contrôle vert d’eau.',c=>{
      poly(c,[[-85,-9],[-85,-102],[-54,-141],[55,-141],[85,-102],[85,-9]],'#e4f2f2',ink,4);
      glass(c,-75,-99,150,51,navy,pine);
      for(const x of [-33,2])beam(c,x,-88,31,80,steel,zinc);
      hazardLight(c,0,-112,mint,8);studs(c,-44,-129,88,7,steel);
    }],
    cistern:['Cuve d’arrosage. Colonne turquoise, couvercle d’acier bombé et jauge verticale à repères blancs.',c=>{
      beam(c,-56,-129,112,118,pine,cyan);oval(c,0,-128,57,15,zinc,ink);
      oval(c,0,-15,57,11,steel,ink);
      glass(c,-15,-111,30,81);for(let y=-98;y<-30;y+=13)rect(c,-7,y,21,4,white);
    }],
    ducts:['Prises d’air. Trois colonnes coudées d’acier clair sur un collecteur à lames.',c=>{
      for(let x=-51;x<56;x+=51)line(c,[[x,-54],[x,-117],[x+19,-138]],zinc,22);
      beam(c,-82,-80,164,75,white);grille(c,-70,-69,140,52);
    }],
    trays:['Semis témoins. Trois bacs blancs côte à côte, tiges vertes, deux feuilles par niveau et pastilles cyan.',c=>{
      for(const x of [-54,0,54])at(c,x,-19,()=>plant(c,white),.61);
      beam(c,-86,-23,172,19,steel);studs(c,-54,-14,108,3,cyan,5);
    }],
    screen:['Analyseur de signaux. Moniteur cyan sur pied. Tracé brisé menthe sur fond bleu profond et diode d’activité.',c=>{
      beam(c,-12,-56,24,46);beam(c,-55,-15,110,13);glass(c,-76,-130,152,92,navy,pine);
      line(c,[[-68,-86],[-31,-86],[-14,-114],[11,-52],[33,-86],[66,-86]],mint,6);
      hazardLight(c,64,-50,mint,4);
    }],
    box:['Malle de confinement. Coffret blanc à verrous verts et sceau hexagonal au centre.',c=>{
      beam(c,-79,-102,158,96,zinc,white);beam(c,-83,-101,166,19,white);
      for(const x of [-60,43])beam(c,x,-95,17,36,pine);
      star(c,0,-52,25,6,pine,.87);disc(c,0,-52,10,cyan);
    }],
    pot:['Pot de culture. Feuillage à six branches sur un récipient turquoise bordé de blanc.',c=>plant(c,pine)],
    desk:['Paillasse. Table de travail en résine blanche, trois fioles à col mince aux solutions de couleurs distinctes.',c=>{
      for(const x of [-75,60])beam(c,x,-67,15,65,zinc);beam(c,-86,-67,172,15,white);
      for(const [i,x] of [-41,0,41].entries()){
        beam(c,x-6,-123,12,43,cyan);disc(c,x,-84,17,[mint,pink,gold][i],white);
      }
    }],
    cooler:['Stockage froid. Deux compartiments bleu sombre derrière des vitres pâles et un bandeau de givre.',c=>{
      beam(c,-77,-141,154,136,white);for(const x of [-68,3])glass(c,x,-123,65,112);
      for(const x of [-34,34])star(c,x,-69,24,6,white,.28);
    }],
    trolley:['Desserte stérile. Deux plateaux blancs sur roulettes noires, deux flacons cyan à bouchon bleu.',c=>{
      for(const x of [-60,60]){beam(c,x-5,-111,10,99);wheel(c,x,-12,11);}
      for(const y of [-84,-33])beam(c,-77,y,154,13,white);
      for(const x of [-28,14]){glass(c,x,-121,17,36);rect(c,x,-126,17,7,blue);}
    }],
    beacon:['Feu de quarantaine. Dôme orange cerclé de métal au-dessus d’une colonne blanche rayée de gris.',c=>{
      beam(c,-32,-86,64,80,white);grille(c,-24,-71,48,43);
      hazardLight(c,0,-109,amber,32);beam(c,-56,-90,112,13);
    }],
    pass:['Séparation stérile. Hexagone turquoise devant les bras blancs et gris joints. À l’ouverture, bras redressés et hexagone rétracté.',(c,open)=>crossing(c,gallery,open,p=>star(p,0,0,26,6,mint,.87))]
  },
  [house]:{
    window:['Fenêtre déformée. Cadre de noyer vrillé en trapèze, montants en biais et rideaux grenat. Montrer la cour ocre, le cyprès et le sentier derrière les quatre carreaux.',c=>courtyard(c,0)],
    stair:['Escalier démesuré. Huit marches d’ivoire recouvertes d’un tapis rouge sombre qui s’étrécit à mesure qu’il monte. Rampes de bois aux pommeaux dorés.',c=>{
      for(let j=0;j<8;j++){
        const w=29+7*j,y=-137+17*j;
        beam(c,-w,y,w*2,16,tan,cream);rect(c,-w*.49,y,w*.98,16,j%2?ruby:cherry);
        for(const d of sides)rect(c,d*w*.42,y,3,14,gold);
      }
      for(const d of sides){
        line(c,[[d*77,-10],[d*77,-49],[d*34,-143]],walnut,8);
        disc(c,d*77,-49,10,gold);disc(c,d*34,-143,7,cream);
      }
    }],
    cradle:['Berceau de la miniature. Nacelle vide en bois de cerisier, montants tournés à boules d’or et courbe des patins à forte cambrure.',c=>{
      for(const x of [-66,-32,0,32,66])beam(c,x-4,-105,8,83,copper);
      for(const d of sides){beam(c,d*70-7,-114,14,92,walnut,tan);disc(c,d*70,-120,10,gold);}
      for(const y of [-96,-47])beam(c,-78,y,156,15,cherry,tan);
      line(c,[[-85,-37],[-57,-17],[0,-9],[57,-17],[85,-37]],walnut,11);
      line(c,[[-85,-40],[-57,-20],[0,-12],[57,-20],[85,-40]],cream,3);
    }],
    west:['Fenêtre de la chambre. Cadre étroit penché vers l’est, rideau violet, même cour vue en oblique avec cyprès à gauche et allée à droite.',c=>courtyard(c,-1)],
    east:['Fenêtre du salon. Châssis incliné à rebours, étoffe rouge et vue plongeante sur la cour, cyprès décalé à droite.',c=>courtyard(c,1)],
    drum:['Tambour miniature. Cylindre cramoisi à peau ivoire, trois pointes de laçage doré et socle verni.',c=>{
      beam(c,-66,-101,132,89,cherry,gold);oval(c,0,-103,68,22,cream,walnut);
      for(let i=0;i<3;i++)line(c,[[-64+i*42,-84],[-43+i*42,-22],[-22+i*42,-84]],gold,6);
      beam(c,-70,-18,140,12,copper);
    }],
    horse:['Cheval à bascule en bois. Jouet de menuiserie sans visage, encolure anguleuse et selle rouge sur deux montants de bascule.',c=>{
      poly(c,[[-64,-39],[-50,-91],[16,-91],[37,-143],[76,-97],[39,-101],[44,-42],[23,-40],[13,-73],[-31,-73],[-42,-31]],tan);
      beam(c,-34,-96,47,19,cherry,gold);line(c,[[-84,-40],[-41,-16],[35,-16],[82,-39]],copper,12);
    }],
    blocks:['Tour de cubes. Trois blocs désaxés, pentagone, carré et triangle en papier doré sur fonds rouge et prune.',c=>{
      for(let i=0;i<3;i++)at(c,16*Math.cos(i*3),-25-47*i,()=>{
        c.rotate(i===1 ? .13 : -.11);beam(c,-35,-23,70,46,i%2?violet:cherry,gold);
        polygonBadge(c,0,0,18,5-i,cream);
      });
    }],
    key:['Clef de la maison. Large anneau ajouré en laiton et panneton à deux dents au bout d’une longue tige.',c=>{
      line(c,[[-29,-65],[78,-65]],gold,17);
      for(const x of [44,70])rect(c,x,-65,13,39,gold);
      disc(c,-43,-65,38,null,gold,13);disc(c,-43,-65,26,null,cream);
    }],
    music:['Boîte à musique. Coffret rose sombre ouvert sur une étoile dorée, charnière et manivelle latérale en cuivre.',c=>{
      beam(c,-68,-128,133,67,walnut);beam(c,-69,-69,139,61,cherry,gold);
      line(c,[[68,-35],[83,-35],[83,-73]],gold,6);star(c,0,-83,42,6,gold);
      disc(c,0,-30,10,walnut,gold);
    }],
    clock:['Pendule bancale. Cadran aux douze index sur une caisse inclinée et balancier de laiton visible à travers la vitre.',c=>{
      at(c,0,-76,()=>{
        c.rotate(-.16);beam(c,-46,-67,92,138,walnut,tan);glass(c,-26,13,52,48,navy,violet);
        disc(c,0,-23,41,cream,copper,4);for(let i=0;i<12;i++)disc(c,34*Math.cos(i*TAU/12),-23+34*Math.sin(i*TAU/12),3,ink);
        line(c,[[0,-46],[0,-23],[21,-16]],walnut,5);line(c,[[0,18],[14,45]],gold,4);disc(c,13,45,11,gold);
      });
    }],
    book:['Albums du grenier. Trois gros livres décalés à dos pourpre et ocre, pages ivoire et languette rouge.',c=>{
      for(let i=0;i<3;i++){
        const x=i%2?-77:-56,y=-37-i*36;
        beam(c,x,y,135,34,i===1?walnut:violet,gold);rect(c,x+12,y+6,117,21,cream);
      }
      rect(c,27,-99,18,44,ruby);
    }],
    pin:['Épingle à tête de verre. Longue tige claire plantée de biais dans un petit coussin de velours à bord doré.',c=>{
      oval(c,0,-33,75,31,cherry,gold);line(c,[[-21,-42],[38,-123]],white,6);disc(c,38,-123,19,cyan);spark(c,32,-129,7);
    }],
    pass:['Porte du jouet. Ornement d’horlogerie doré à la jointure des lisses en bois. Levées, elles dégagent un passage sous deux voyants verts.',(c,open)=>crossing(c,house,open,p=>gear(p,0,0,24,gold))]
  },
  [ship]:{
    lock:['Sas d’embarquement. Portail hexagonal épais, double battant bleu sombre à joint lumineux, patins d’amarrage rayés et six témoins au sommet.',c=>{
      for(const [w,col] of [[85,steel],[73,cyan],[68,navy],[55,blue],[49,black]]){
        poly(c,[[-w,-9],[-w,-24-w],[-w*.57,-61-w],[w*.57,-61-w],[w,-24-w],[w,-9]],col);
      }
      for(const d of sides){
        poly(c,[[3*d,-11],[3*d,-103],[23*d,-103],[44*d,-79],[44*d,-11]],'#22496a');
        rect(c,d*31-3,-75,6,41,gold);
        slashes(c,d*62-21,-24,42);
      }
      rect(c,-2,-103,4,91,mint);studs(c,-35,-133,70,6,white,3);
      disc(c,0,-61,18,navy,cyan);star(c,0,-61,12,4,mint);
    }],
    port:['Navigation bâbord. Console en biais, trois écrans vert d’eau, indicateur d’orbite et levier orange sur le côté gauche.',c=>helm(c,-1,mint)],
    starboard:['Navigation tribord. Pupitre incliné en sens inverse, écrans bleu azur, repère orbital et manette orange à droite.',c=>helm(c,1,cyan)],
    radar:['Interféromètre. Trois anneaux bleus concentriques avec balayage turquoise et signal jaune. Socle en acier sombre.',c=>{
      beam(c,-44,-47,88,45,steel);disc(c,0,-81,68,navy,steel,4);
      for(const r of [21,39,58])disc(c,0,-81,r,null,cyan);
      poly(c,[[0,-81],[39,-121],[54,-97]],'#45ebc788',mint);
      hazardLight(c,-28,-57,gold);
    }],
    turbine:['Réacteur de manœuvre. Tuyère noire à huit flasques métalliques et noyau bleu éblouissant.',c=>{
      star(c,0,-75,76,8,steel,.8);disc(c,0,-75,59,navy,zinc);disc(c,0,-75,43,black,cyan,4);hazardLight(c,0,-75,cyan,26);
    }],
    antenna:['Balise des quais. Deux antennes de hauteurs différentes et quatre diodes jaunes sur socle biseauté.',c=>{
      for(const [x,h] of [[-27,144],[25,111]]){
        beam(c,x-6,-h,12,h-34,steel);hazardLight(c,x,-h,cyan,7);
      }
      poly(c,[[-76,-8],[-46,-59],[46,-59],[76,-8]],steel);studs(c,-39,-25,78,4,gold,6);
    }],
    core:['Cellule énergétique. Cristal bleu suspendu entre deux coupelles magnétiques, halo turquoise et deux montants noirs.',c=>{
      for(const d of sides){beam(c,d*61-8,-125,16,109,navy);beam(c,-70,-83+d*59,140,21,steel,cyan);}
      glow(c,0,-76,72,'#3eeaff90');crystal(c,0,-25,38,95,cyan);
    }],
    freight:['Fret magnétique. Deux caissons à coins noirs cerclés de bandes jaune et turquoise. Loquets chromés en façade.',c=>{
      for(const [x,h,t] of [[-78,99,gold],[2,133,cyan]]){
        beam(c,x,-h,75,h-8,steel);for(const y of [-h+18,-36])beam(c,x-4,y,83,14,t);
        beam(c,x+22,-h+23,31,21,zinc);
      }
    }],
    locker:['Casier de pont. Trois portes verticales blindées avec grilles hautes et poignées bleues.',c=>{
      for(const x of [-80,-26,28]){
        beam(c,x,-130,52,124,steel);grille(c,x+7,-118,37,29,zinc,3);rect(c,x+8,-71,7,28,cyan);
      }
    }],
    pod:['Capsule de secours. Coque oblongue blanche, hublot ovale bleu et deux ailettes d’amarrage orange.',c=>{
      for(const d of sides)beam(c,d*57-14,-83,28,74,amber);
      oval(c,0,-77,53,73,zinc,ink,3);oval(c,0,-91,37,43,blue,navy,5);oval(c,-14,-102,11,18,cyan);
      slashes(c,-31,-37,62);
    }],
    seat:['Siège de quart vide. Haut dossier bleu nuit à oreillettes métalliques et accoudoirs turquoise sur pivot.',c=>{
      beam(c,-29,-39,58,37);beam(c,-55,-140,110,101,navy,zinc);beam(c,-48,-75,96,39,blue);
      for(const x of [-77,53])beam(c,x,-86,24,55,steel,cyan);
    }],
    coil:['Bobine de liaison. Trois anneaux d’induction bleu glacier autour d’un axe métallique vertical.',c=>{
      beam(c,-28,-133,56,126,steel);
      for(const y of [-42,-83,-122])oval(c,0,y,73,22,null,cyan,8);
      beam(c,-65,-18,130,13,navy);
    }],
    planet:['Table de projection. Globe violet à méridiens de lumière sous un orbiteur doré, rayons remontant d’un pupitre de métal.',c=>{
      poly(c,[[-36,-69],[0,-15],[36,-69]],'#58ffd780',null);
      disc(c,0,-88,54,violet,cyan,3);
      for(const r of [16,36])oval(c,0,-88,r,54,null,pink);
      oval(c,0,-88,79,16,null,cream);disc(c,57,-99,7,gold);
      beam(c,-68,-24,136,18,steel);
    }],
    pass:['Verrou de la coursive. Source bleue dans un collier hexagonal devant les lisses jointes. Collier retiré et lisses levées pour passer.',(c,open)=>crossing(c,ship,open,p=>{
      star(p,0,0,28,6,navy,.88,cyan);hazardLight(p,0,0,cyan,11);
    })]
  }
};

function bay(c,n) {
  floor(c,-80,-141,160,139,black);
  for(const d of sides){
    beam(c,d*72-9,-117,18,113,steel);rect(c,d*72-9,-72,18,28,gold);
    rect(c,d*72-9,-58,18,7,navy);
  }
  beam(c,-85,-147,170,32,'#354864',zinc);
  digits(c,-5,-144,n,3,white);
  for(const d of sides)rect(c,42*d-20,-121,40,5,cyan);
}
function saloon(c,tint){
  for(const d of sides)beam(c,d*38-10,-35,20,31,black);
  poly(c,[[-57,-21],[-57,-52],[-38,-88],[38,-88],[57,-52],[57,-21]],tint);
  glass(c,-32,-81,64,25,navy,blue);
  grille(c,-21,-44,42,19,zinc,3);
  for(const d of sides)hazardLight(c,d*38,-39,cream,9);
  rect(c,-49,-21,98,6,zinc);
}
function stairs(c,x,y,w,n,tint){
  const h=-y/n;
  for(let i=0;i<n;i++)beam(c,x,y+i*h,w,h,tint,cream);
}
function torch(c) {
  trussTower(c,0,-6,57,79,steel);beam(c,-71,-85,142,24,copper,amber);
  for(const d of sides){
    poly(c,[[0,-86],[d*34,-86],[d*46,-125],[d*27,-111],[d*25,-143],[0,-110]],ruby);
    poly(c,[[0,-88],[d*22,-88],[d*17,-117],[d*8,-106],[0,-144]],gold,null);
  }
  glow(c,0,-108,53,'#ffb8359a');oval(c,0,-96,8,13,white);
}
function terrace(c,n,col) {
  for(let j=0;j<n;j++){
    const y=-145+j*(132/n);
    beam(c,-80,y,160,132/n,steel);
    for(let i=0;i<5;i++)beam(c,-53+26*i,y+3,22,123/n-4,col,tan);
  }
  slashes(c,-83,-18,166,amber);
}
function plant(c,col) {
  for(const d of sides)for(let i=0;i<3;i++){
    const x=(23+i*22)*d,y=-145+i*29;
    poly(c,[[0,-43],[x*.5,y+7],[x,y],[x*.68,y+31]],i%2?'#4f9f84':pine);
    line(c,[[0,-43],[x*.83,y+10]],mint,3);
  }
  poly(c,[[-53,-61],[53,-61],[37,-5],[-37,-5]],col);
  beam(c,-61,-70,122,16,col,white);
}
function courtyard(c,angle){
  at(c,0,-80,()=>{
    c.rotate(angle*.08-.055);
    const frame=[[-73,-50], [65,-69], [73,62], [-78,69]];
    poly(c,frame,fades(c,-72,139,'#362245','#b26873'),walnut,8);
    disc(c,angle*18+14,-26,19,cream);
    poly(c,[[-68,8],[62,-12],[65,54],[-71,60]],copper,null);
    poly(c,[[-24,55],[53,48],[8-angle*22,-3],[-1-angle*22,-3]],cream,null);
    const x=angle*37-8;
    poly(c,[[x-14,10],[x,-50],[x+16,10]],pine);rect(c,x-4,9,8,15,walnut);
    line(c,[[-6,-58],[4,62]],tan,8);line(c,[[-72,1],[63,-13]],tan,7);
    for(const d of sides)poly(c,[[d*68,-55-d*8],[d*34,-57],[d*56,0],[d*41,56],[d*69,56]],angle===-1?violet:cherry);
    beam(c,-81,56,162,10,walnut,tan);
  });
}
function helm(c,d,col) {
  at(c,0,-72,()=>{
    c.rotate(-d*.15);
    poly(c,[[-57,-54],[52,-54],[73,22],[54,53],[-54,53],[-73,22]],steel);
    for(const x of [-48,-14,20])glass(c,x,-44,29,43,navy,col);
    oval(c,0,26,23,11,navy,col,3);disc(c,d*15,23,4,col);
    line(c,[[d*51,33],[d*57,3]],ink,8);disc(c,d*57,3,9,amber);
    studs(c,d*(-53),23,d*21,4,mint,3);
  });
}
function prop(c,d,b,time,{player}={}) {
  if(b.id.startsWith('outer-'))return;
  const base=b.y+FOOT+b.h/2;
  // Preserve the readability of wheels and medallions on narrow footprints.
  const height=b.id==='pass' ? .83 : Math.min((b.h+45)/148,(base-2)/164,Math.max((b.h+7)/148,b.w/125));
  c.save();
  c.translate(b.x,base);c.scale(b.w/180,height);c.lineJoin='round';
  if(player&&player.y+FOOT<base&&player.y+FOOT>base-height*159&&Math.abs(player.x-b.x)<b.w/2+14)c.globalAlpha*=.45;
  oval(c,0,-3,88,14,'#03071f67');
  pieces[d.universe][b.id][1](c,b.opened);
  c.restore();
}
function air(c,room,layout,time,{reducedMotion=false}={}) {
  const t=reducedMotion?0:time,world=room.universe;
  c.save();c.globalAlpha*=.72;
  for(let i=0;i<42;i++){
    const cycle=(i*67%103/103+t*.12)%1;
    const x=35+(i*431)%1725+Math.sin(cycle*TAU)*21;
    const y=96+(i*274)%951-cycle*80;
    const r=(2+i%4)*Math.abs(Math.sin(cycle*Math.PI));
    switch(world){
      case sky:spark(c,x,y,r*1.6,i%2?white:cyan);break;
      case lot:rect(c,x,y,2*r,3,cream);break;
      case carpark:rect(c,x,y,r,r,cyan);break;
      case stadium:line(c,[[x,y],[x+r,y-2*r]],amber);break;
      case tunnel:disc(c,x,y,r,i%2?ruby:gold,null);break;
      case tank:disc(c,x,y,r,'#a9ffff44',cyan,1);break;
      case roof:line(c,[[x,y],[x+r*5,y-r]],white);break;
      case gallery:rect(c,x,y,3,r,mint);break;
      case house:star(c,x,y,r,4,gold,.46,null);break;
      case ship:rect(c,x,y,r*2,r,white);break;
    }
  }
  c.restore();
}
const briefs={
  [sky]:'Des escaliers de pixels relient les sept couleurs du ciel. Entre l’île de gâteau et l’observatoire, un prisme divise la lumière en rubans au-dessus de la grande traverse.',
  [lot]:'Au-dessus du béton crevassé, la rampe en bois domine les lacets de la descente. Le retour par le monte-charge recoupe la piste près des silos.',
  [carpark]:'Depuis les allées de service jaunes, des voies parallèles entre les box débouchent sur un carré lumineux bleu devant la rampe des projecteurs.',
  [stadium]:'Sous les gradins ovales, une avenue de métal court du poste de mixage à la tour de scène. Deux pylônes en feu marquent l’accès aux coulisses.',
  [tunnel]:'Le carrousel de cuivre forme le pivot des allées du tunnel. Suivre leurs ampoules entre les mécaniques géantes, la voûte noire et le bolide violet.',
  [tank]:'Trois vitres séparent la moquette courbe du courant de l’aquarium. Derrière le canapé et le lampadaire, une galerie relie la filtration à la bibliothèque.',
  [roof]:'Des passerelles jumelles surplombent la ville et convergent devant la cage blanche. Sur la terrasse, son ombre oblique se prolonge entre les deux passerelles métalliques.',
  [gallery]:'Une bande de verre vert d’eau sépare les bacs de la serre des trois côtés de la cour du laboratoire. Les trois vitres et les symboles au sol se répondent.',
  [house]:'Le tapis se plie autour de l’escalier hors échelle et du berceau vide. Les fenêtres des trois pièces déforment le même chemin bordé d’un cyprès.',
  [ship]:'Les coursives du pont dessinent un fer à cheval autour du sas hexagonal. Deux bras en diagonale descendent du pupitre de chaque bord vers le point d’embarquement.'
};
export default Object.fromEntries([...plans].map(([key,plan])=>[key,{
  plan,ground,prop,air,brief:briefs[key],
  sprites:Object.fromEntries(Object.entries(pieces[key]).map(([id,[text]])=>[id,text]))
}]));
