import { TAU, cream, gold, ink, rect, line, poly, oval, glow, floor, at, stone, windowPane } from './mosaicFacadeBrushes.js';
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';

const bay='Adoprixtoxis',rift='Digimon Celestial Rift',bunker='Dynamite Duke',impact='Evolution';
const genus='Evolution: The Animated Series',dandy='MDK',sleep='Nemesis — Awaken Realms';
const salvage='R.E.P.O.',facility='Sanctum',asia='The Creator';
const slab=(id,...args)=>block(id,'plinth',...args);
const tower=(id,...args)=>block(id,'tower',...args);
const hut=(id,...args)=>block(id,'kiosk',...args);
const gear=(id,...args)=>block(id,'turbine',...args);
const gate=(x,y,w=98)=>block('pass','gate',x,y,w,42);
const race=(world,trail,...indices)=>run(...STREET_ROUTES[world].slice(3),...indices.map(i=>trail[i]));

// A crooked landing strip feeds two taxi loops and a return along the
// approach lights. The three pad access roads meet at the ship's ramp.
function landing(){
  const lights=[[93,311],[242,203],[447,128],[728,128],[820,237],[1136,237],[1361,113],[1601,215],[1740,329]];
  return {
    landmarks:[
      tower('ramp',823,435,306,153),gear('radar',490,433,158,143),tower('lights',1189,417,128,166),
      gate(1046,407,93),slab('pad',203,421,158,121),slab('case',311,96,98,61),gear('fuel',591,248,99,75),
      slab('pack',1050,87,152,91),slab('barrels',1624,82,123,101), hut('kiosk',1482,422,161,156),
      gear('probe',1638,681,110,125),gear('dish',198,643,139,92),
      slab('cargo',362,934,173,104),gear('coil',679,906,122,133),gear('wheel',1191,918,181,125),slab('traffic',1407,918,123,121)
    ],
    sites:[site('A',242,203,'Balise d’approche','Approach beacon'),site('B',1601,215,'Cour du fret','Cargo yard')],
    flow:race(bay,lights,1,3,4,5,7),
    paths:[
      path('approach',65,...lights),path('strip',108,[154,547],[956,547],[1469,607],[1740,529]),
      path('loop',58,[93,311],[93,761],[242,838],[356,618],[386,547],[386,281],[242,203]),
      path('nav',58,[728,128],[728,274],[618,348],[618,547],[823,745]),
      path('brief',77,[1046,237],[1046,557],[823,745],[823,1040]),
      path('walk',63,[1361,113],[1361,597],[1198,747],[967,828],[615,785],[356,618]),
      path('east',64,[1740,329],[1740,838],[1431,781],[1361,597]),
      path('taxi',68,[242,838],[512,838],[823,745],[1242,787],[1431,781]),
      path('turn',62,[823,547],[823,745]),path('fork',58,[512,838],[512,1040]),
      path('rim',70,[93,761],[93,1040],[1740,1040],[1740,838]),
      path('load',55,[1242,787],[1320,858],[1320,1040])
    ]
  };
}

function celestial(){
  const orbit=[[92,552],[141,258],[385,178],[702,245],[921,117],[1156,246],[1381,121],[1598,201],[1740,551]];
  return {
    landmarks:[
      tower('arch',862,433,255,158),tower('shards',457,431,198,157),gear('orrery',1168,436,153,149),
      gate(643,393,83),slab('lily',210,423,108,117),slab('shuttle',142,110,139,112),slab('dice',607,99,116,100),
      gear('calyx',1158,96,136,92),tower('spire',1513,412,166,172),
      slab('cloud',1618,674,134,115),slab('petal',171,633,108,97),
      slab('tiles',396,911,154,103),gear('seed',624,930,147,111),gear('sun',1120,924,130,114),tower('stack',1463,917,137,123)
    ],
    sites:[site('A',385,178,'Nœud des prismes','Prism node'),site('B',1431,745,'Boucle des pétales','Petal loop')],
    flow:race(rift,orbit,1,2,4,5,7),
    paths:[
      path('star',65,...orbit),path('circle',76,[92,552],[337,548],[462,704],[659,802],[942,802],[1233,713],[1372,548],[1740,551]),
      path('wave',79,[337,548],[643,548],[818,675],[1039,548],[1372,548]),
      path('trine',69,[462,704],[643,548],[862,529],[1039,548],[1233,713]),
      path('iris',63,[462,704],[818,675],[1233,713]),
      path('dawn',62,[385,178],[306,282],[337,548],[308,688],[107,770],[92,552]),
      path('step',68,[702,245],[643,358],[643,548]),
      path('break',57,[921,117],[1018,238],[1039,548]),
      path('beam',57,[1381,121],[1372,548],[1431,745],[1740,829],[1740,551]),
      path('halo',64,[107,770],[241,871],[462,704],[524,888],[524,1040]),
      path('petal',58,[1233,713],[1431,745],[1270,882],[1270,1040]),
      path('heart',69,[862,529],[818,675],[818,1040]),
      path('rim',57,[107,770],[107,1040],[1740,1040],[1740,829])
    ]
  };
}

// A less direct lower passage connects the symmetrical bunker wings.
function complex(){
  const wings=[[101,206],[401,206],[401,99],[676,99],[676,249],[1069,249],[1069,115],[1393,115],[1393,236],[1740,236]];
  return {
    landmarks:[
      hut('shield',853,431,237,155),tower('sentry',494,425,191,146),hut('hangar',1188,431,144,153),
      gate(1045,440,92),slab('ammo',217,429,172,140),slab('belt',173,89,127,81),gear('vent',830,114,124,97),
      slab('truck',1608,105,143,122),tower('signal',1513,428,154,146),gear('power',1631,669,121,129),slab('blocks',237,654,150,128),
      gear('engine',421,925,142,101),slab('boxes',680,928,120,99),slab('barrier',1115,932,152,112),slab('lights',1461,933,142,102)
    ],
    sites:[site('A',401,99,'Poste de l’aile ouest','West wing post'),site('B',1393,236,'Poste de l’aile est','East wing post')],
    flow:race(bunker,wings,1,3,4,5,7),
    paths:[
      path('roof',72,...wings),path('wall',75,[101,206],[101,546],[1740,546],[1740,236]),
      path('west',61,[401,206],[401,309],[676,309],[676,249]),
      path('west-post',68,[676,309],[664,356],[664,664],[401,664],[401,546]),
      path('east-post',68,[1045,249],[1045,664],[1366,664],[1366,546]),
      path('east',60,[1393,236],[1366,304],[1366,546]),
      path('tunnel',93,[101,546],[101,813],[510,813],[613,749],[1094,749],[1201,813],[1740,813],[1740,546]),
      path('truck',71,[401,664],[510,813],[552,919],[552,1040]),
      path('depot',68,[1366,664],[1201,813],[1323,911],[1323,1040]),
      path('lane',87,[853,546],[853,1040]),
      path('barracks',60,[664,664],[752,749],[968,749],[1045,664]),
      path('rim',64,[101,813],[101,1040],[1740,1040],[1740,813])
    ]
  };
}

// Wind down from the rim by the long fault or cut through the rock arch.
function crater(){
  const fault=[[108,571],[112,279],[337,135],[625,102],[847,251],[1059,208],[1266,110],[1565,194],[1740,380]];
  return {
    landmarks:[
      slab('meteor',826,432,249,150),tower('needles',481,432,180,158),gear('scaffold',1155,421,191,164),gate(636,415,83),
      slab('rock',205,432,121,139),slab('layer',180,114,128,89),slab('geode',577,220,89,87),
      slab('spring',912,99,121,85),slab('nest',1522,410,191,162), slab('slag',1644,651,118,136),
      gear('sampler',224,668,126,97),slab('tarp',351,927,164,97),slab('slit',677,925,116,109),
      slab('chip',1128,936,117,108),tower('beacon',1472,921,128,141)
    ],
    sites:[site('A',625,102,'Faille supérieure','Upper fault'),site('B',1217,733,'Rebord irisé','Iridescent rim')],
    flow:race(impact,fault,1,3,4,5,7),
    paths:[
      path('cliff',67,...fault),path('spiral',91,[108,571],[342,550],[514,686],[752,796],[1024,802],[1217,733],[1398,551],[1354,318],[1266,110]),
      path('vein',67,[337,135],[332,335],[342,550],[636,550],[841,690],[1051,639],[1217,733]),
      path('arch',58,[847,251],[651,302],[636,415],[636,550]),
      path('pool',75,[1059,208],[989,304],[989,550],[636,550]),
      path('hook',61,[989,550],[1398,551],[1740,521],[1740,380]),
      path('tent',61,[108,571],[108,770],[390,797],[514,686],[636,550]),
      path('camp',65,[390,797],[529,868],[529,1040]),
      path('trail',62,[841,690],[752,796],[839,934],[839,1040]),
      path('stone',61,[1217,733],[1449,804],[1740,788],[1740,521]),
      path('sink',64,[1024,802],[1276,852],[1449,804]),path('cut',54,[1276,852],[1276,1040]),
      path('rim',63,[108,770],[108,1040],[1740,1040],[1740,788])
    ]
  };
}

function containment(){
  const lab=[[91,260],[335,260],[504,98],[811,98],[966,247],[1135,247],[1279,102],[1464,102],[1588,245],[1740,245]];
  return {
    landmarks:[
      hut('tent',826,430,258,150),gear('lens',485,427,185,132),gear('sample',1173,431,153,146),
      gate(1018,402,83),gear('spores',175,424,121,153),slab('supply',211,98,151,82),slab('vault',602,228,123,84),
      gear('radio',1077,92,130,79),slab('warn',1599,100,98,98),tower('mast',1510,424,173,143),gear('tanks',1608,682,114,119),
      slab('bud',203,659,143,119),slab('eggs',362,921,163,105),gear('separator',661,921,143,120),slab('records',1168,916,178,101),
      slab('trunk',1474,921,126,124)
    ],
    sites:[site('A',504,98,'Accès du laboratoire','Lab access'),site('B',1415,675,'Sas des prélèvements','Specimen lock')],
    flow:race(genus,lab,1,3,4,6,8),
    paths:[
      path('lab',69,...lab),path('court',77,[335,260],[308,392],[308,547],[517,734],[876,806],[1208,734],[1395,547],[1395,312],[1588,245]),
      path('floor',68,[308,547],[1395,547]),path('lock',61,[1018,247],[1018,547],[1208,734]),
      path('scope',61,[811,98],[747,266],[638,345],[638,547],[517,734]),
      path('aisle',86,[517,734],[707,638],[868,638],[1035,638],[1208,734]),
      path('isolate',81,[826,547],[826,1040]),path('side',62,[91,260],[91,547],[308,547]),
      path('drive',64,[1395,547],[1740,547],[1740,245]),
      path('tent',59,[91,547],[91,812],[405,812],[517,734],[517,1040]),
      path('supply',65,[1208,734],[1415,675],[1395,547]),
      path('car',62,[1415,675],[1474,807],[1315,807],[1315,1040]),
      path('rim',69,[91,812],[91,1040],[1740,1040],[1740,547]),
      path('rear',55,[1474,807],[1740,807])
    ]
  };
}

// A ribbon between projecting observation bays. The two diagonal runs
// cross below the viewport before curling around the instruments.
function panorama(){
  const beams=[[96,238],[278,116],[560,231],[772,112],[994,251],[1176,120],[1456,246],[1597,109],[1740,235]];
  return {
    landmarks:[
      tower('port',847,432,286,155),gear('gyro',484,439,155,144),tower('lens',1177,421,158,168),
      gate(1046,422,76),gear('fan',194,435,131,140),slab('fins',379,282,123,73),slab('tube',564,90,120,88),
      gear('sun',990,93,119,89),gear('rack',1360,98,113,89),tower('mast',1511,421,185,158),
      gear('flux',1628,681,110,110),gear('cables',201,638,138,111),
      slab('screen',384,925,151,108),slab('void',656,911,138,143),
      slab('frame',1168,928,163,111),gear('gas',1450,929,142,97)
    ],
    sites:[site('A',278,116,'Bras de navigation','Navigation boom'),site('B',1456,246,'Baie optique','Optics bay')],
    flow:race(dandy,beams,1,2,4,5,7),
    paths:[
      path('boom',61,...beams),path('ribbon',85,[96,238],[96,548],[296,553],[534,745],[831,820],[1136,745],[1365,547],[1740,547],[1740,235]),
      path('glass',72,[296,553],[623,547],[838,676],[1094,547],[1365,547]),
      path('lens',61,[534,745],[838,676],[1136,745]),
      path('frame',58,[560,231],[623,335],[623,547]),path('bay',62,[994,251],[1046,354],[1046,572]),
      path('far',70,[1456,246],[1365,343],[1365,547],[1535,764],[1740,823],[1740,547]),
      path('arm',62,[96,548],[96,837],[321,792],[534,745],[534,1040]),
      path('mast',58,[1136,745],[1308,821],[1535,764]),path('cargo',71,[1308,821],[1308,1040]),
      path('middle',70,[838,676],[831,820],[831,1040]),
      path('rim',56,[96,837],[96,1040],[1740,1040],[1740,823])
    ]
  };
}

function hibernation(){
  const spine=[[88,229],[334,229],[465,102],[741,102],[741,229],[1107,229],[1251,93],[1444,93],[1601,250],[1740,250]];
  return {
    landmarks:[
      gear('pods',838,427,260,150),hut('lock',502,432,165,148),gear('vitals',1176,431,140,147),
      gate(655,397,70),gear('pump',191,432,135,150),slab('box',231,102,134,91),slab('glass',624,244,96,98),
      gear('vents',967,95,115,91),slab('lamp',1287,243,108,99),tower('nest',1522,424,159,153),
      gear('duct',1612,664,143,128),gear('cabinet',217,654,150,108),gear('screen',435,930,142,112),
      slab('canister',655,915,130,132),slab('tubes',1125,928,125,109),gear('foam',1440,920,149,114)
    ],
    sites:[site('A',465,102,'Sas de relève','Shift airlock'),site('B',1375,682,'Local des alarmes','Alarm station')],
    flow:race(sleep,spine,1,3,4,5,7),
    paths:[
      path('wake',78,...spine),path('port',66,[334,229],[334,543],[1740,543],[1740,250]),
      path('tunnel',72,[334,543],[334,698],[461,811],[1252,811],[1375,682],[1375,543]),
      path('lock',58,[741,229],[741,318],[655,318],[655,543],[526,677],[461,811]),
      path('monitor',55,[1107,229],[1033,339],[1033,543],[1175,688],[1252,811]),
      path('middle',89,[838,543],[838,1040]),path('ward',68,[526,677],[838,677],[1175,688]),
      path('door',64,[88,229],[88,543],[334,543]),path('treat',59,[1601,250],[1392,314],[1375,543]),
      path('rear',62,[88,543],[88,1040],[1740,1040],[1740,543]),
      path('west',63,[88,775],[334,775],[334,1040]),
      path('east',62,[1252,811],[1740,811]),path('decon',61,[1252,811],[1252,1040])
    ]
  };
}

function warehouse(){
  const slalom=[[102,251],[303,251],[431,112],[634,112],[759,247],[1031,247],[1145,120],[1387,120],[1540,252],[1740,252]];
  return {
    landmarks:[
      gear('trolley',827,438,232,140),slab('vase',504,429,183,148),gear('scale',1169,420,179,161),
      gate(1018,388,90),hut('shelf',197,420,155,153),slab('lamp',240,106,135,99),slab('crate',611,245,112,77),
      slab('globe',923,100,136,82),gear('pulley',1515,428,166,153),slab('goblet',1653,655,98,138),gear('gauge',240,660,142,116),
      slab('boxes',427,915,175,124),gear('clock',690,928,95,125),gear('pallet',1120,922,171,117),slab('bin',1427,920,138,114)
    ],
    sites:[site('A',303,251,'File des arrivages','Intake lane'),site('B',1540,252,'Aire de pesée','Weighing bay')],
    flow:race(salvage,slalom,1,3,4,6,8),
    paths:[
      path('slalom',72,...slalom),path('aisle',82,[102,251],[102,570],[339,570],[468,686],[617,532],[977,532],[1163,702],[1358,535],[1740,535],[1740,252]),
      path('lower',81,[102,570],[102,797],[393,797],[468,686],[788,686],[921,800],[1269,800],[1457,674],[1544,807],[1740,807],[1740,535]),
      path('shed',58,[303,251],[339,302],[339,570],[339,797]),
      path('vase',65,[759,247],[659,347],[659,532]),
      path('scale',71,[1018,247],[1018,573],[921,800]),
      path('ramp',60,[1540,252],[1358,312],[1358,535],[1457,674]),
      path('centre',65,[617,532],[788,686],[788,1040]),
      path('pallet',59,[1163,702],[1269,800],[1269,1040]),
      path('rush',57,[788,686],[1163,702]),
      path('light',59,[468,686],[564,811],[564,1040]),
      path('outer',64,[102,797],[102,1040],[1740,1040],[1740,807])
    ]
  };
}

function approach(){
  const chicane=[[90,110],[356,110],[356,234],[656,234],[656,97],[966,97],[966,241],[1318,241],[1318,114],[1598,114],[1598,242],[1740,242]];
  return {
    landmarks:[
      tower('wall',821,435,263,142),tower('core',507,427,162,165),tower('beam',1177,437,164,132),
      gate(1023,425,82),tower('pillar',194,428,136,144),slab('panels',199,242,135,82),
      slab('unit',786,248,134,75),gear('duct',1139,101,150,98),tower('light',1493,423,162,158),
      gear('generator',1616,657,126,126),slab('tiles',234,656,156,127),gear('crystal',422,925,141,127),
      slab('block',685,933,117,112),gear('oxygen',1135,913,163,128),slab('fins',1461,918,154,127)
    ],
    sites:[site('A',356,234,'Chicane du noyau','Core chicane'),site('B',1598,242,'Conduite est','East conduit')],
    flow:race(facility,chicane,2,4,6,7,9),
    paths:[
      path('zig',68,...chicane),path('wall',90,[356,234],[356,550],[1363,550],[1363,241]),
      path('maze',78,[90,110],[90,548],[356,548],[356,685],[653,685],[653,799],[1023,799],[1023,666],[1363,666],[1363,550],[1740,550],[1740,242]),
      path('power',67,[656,234],[656,550],[653,685]),path('shortcut',68,[1023,241],[1023,666]),
      path('supply',57,[90,548],[90,805],[653,805],[653,799]),
      path('vent',60,[1363,666],[1519,666],[1519,791],[1740,791],[1740,550]),
      path('gate',73,[821,550],[821,1040]),path('west',54,[560,805],[560,1040]),
      path('east',57,[1023,799],[1295,799],[1295,1040]),
      path('return',56,[1295,799],[1519,791]),
      path('outer',64,[90,805],[90,1040],[1740,1040],[1740,791])
    ]
  };
}

// Angled earth banks enclose offset flooded plots, with a much straighter
// service levee on the right and a short crossing below the pump.
function paddies(){
  const levee=[[109,305],[276,151],[588,97],[850,231],[1068,188],[1260,99],[1569,176],[1740,296]];
  return {
    landmarks:[
      hut('weir',837,434,242,147),hut('house',484,424,193,157),gear('mill',1177,425,169,160),gate(651,377,88),
      slab('bundles',201,443,128,121),slab('reed',145,94,105,83),slab('raft',661,242,115,74),
      gear('panel',922,97,135,71),tower('spire',1514,429,175,152),slab('trees',1620,667,119,128),
      gear('pipe',248,654,120,121),slab('skiff',353,923,184,99),slab('sprouts',657,912,143,130),
      hut('hut',1158,918,146,127),slab('stacks',1457,924,143,107)
    ],
    sites:[site('A',276,151,'Échelle des eaux','Water gauge'),site('B',1426,672,'Digue du moulin','Mill levee')],
    flow:race(asia,levee,1,2,3,5,6),
    paths:[
      path('levee',74,...levee),path('dike',78,[109,305],[96,543],[386,547],[762,629],[1127,549],[1368,549],[1740,592],[1740,296]),
      path('water',58,[276,151],[338,288],[331,544],[385,738],[512,818],[512,1040]),
      path('ford',57,[850,231],[749,310],[651,330],[651,605],[572,709],[385,738]),
      path('sluice',62,[1068,188],[1022,334],[1022,572],[903,773],[572,709]),
      path('sky',65,[1260,99],[1360,277],[1368,549],[1426,672],[1299,803],[1299,1040]),
      path('vine',55,[1426,672],[1102,726],[903,773],[764,816],[512,818]),
      path('field',63,[96,543],[96,805],[385,738]),
      path('west',60,[651,560],[837,544],[1022,572]),
      path('walk',75,[837,544],[762,629],[764,816],[851,985],[851,1040]),
      path('boat',54,[1102,726],[1299,803],[1490,798],[1740,811]),
      path('outer',69,[96,805],[96,1040],[1740,1040],[1740,592])
    ]
  };
}
const sides=[-1,1];
const white='#fff9df', cyan='#5df8eb', rose='#e23a63', brass='#d58d46', acid='#bbff44', scarlet='#ce3941';
const violet='#7f6de2',azure='#327bb2',amethyst='#aa85ff', coal='#313347';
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
function orbit(c,x,y,r,angle,col){
  at(c,x,y,()=>{
    c.rotate(angle);
    oval(c,0,0,r,r*.39,null,ink,7);
    oval(c,0,0,r,r*.39,null,col,3);
    jewel(c,r*.75,-r*.25,r*.105,col);
  });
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
function urn(c,tint,trim) {
  for(const d of sides)oval(c,d*49,-85,17,29,null,trim,8);
  oval(c,0,-59,47,51,tint,ink,4);
  pane(c,-28,-125,56,31,tint,trim);
  pane(c,-38,-133,76,15,trim,cream);
  for(const y of [-83,-48])rect(c,-39,y,78,6,trim);
  lozenge(c,0,-64,23,15,trim,ink,2);
  pane(c,-34,-23,68,18,tint,trim);
}

// Field, relief, shadow, main walk, curb, marker.
const palettes={
  [bay]:['#522e47','#ab5861','#301f33','#606583','#ccad8a','#ff9650'],
  [rift]:['#251e58','#4e438d','#423568','#6d77bd','#f2dc9b','#acffff'],
  [bunker]:['#232f36','#3b5146','#13232c','#646c61','#c3cb6c','#ffdd59'],
  [impact]:['#7c3e3a','#b95b3a','#4e292d','#d89654','#ffcc7c','#6ef5db'],
  [genus]:['#813f38','#c5764d','#4b3546','#487e81','#b2e2bd','#d8fa72'],
  [dandy]:['#0b1022','#28305b','#17122c','#526183','#b1bbde','#ff6258'],
  [sleep]:['#09131d','#18303a','#070c15','#2e4653','#657786','#74ebe9'],
  [salvage]:['#262130','#453846','#211e2c','#6f5553','#ad7850','#ffd26b'],
  [facility]:['#203858','#355b74','#122b43','#56849c','#d7ecf1','#60fcff'],
  [asia]:['#1c6265','#469c92','#48462e','#bd9254','#9dad43','#ffe89d']
};

function sprig(c,x,y,h,main,edge){
  for(const d of [-1,0,1]){
    const a=1-Math.abs(d)*.31;
    poly(c,[[x-3,y],[x+d*h*.42,y-h*a],[x+5,y]],main,edge,1);
  }
}
function stars(c,col) {
  for(let i=0;i<580;i++){
    const x=(397*i+i*i)%1847,y=i*257%1103;
    if(i%11===1)flare(c,x,y,4+i%6,col);
    else rect(c,x,y,i%3+1,i%3+1,'#d7eaffbe');
  }
}
function shelves(c,x,y,w,h,tint){
  at(c,x,y,()=>{
    poly(c,[[0,0],[w*.67,0],[w,h*.25],[w,h],[w*.25,h],[0,h*.75]],tint,'#0c1622',3);
    for(let i=0;i<7;i++){
      const left=w*(.12+i*.116);
      rect(c,left,h*.34,w*.043,h*(.12+i%3*.12),'#526ca3');
      rect(c,left,h*.65,w*.043,3,i%2?rose:cyan);
    }
    rect(c,w*.21,h*.17,w*.38,h*.08,'#56658d');
  });
}
function field(c,world) {
  const [base,face]=palettes[world];
  rect(c,0,-FOOT,1880,1128,base);
  if(world===bay){
    for(let i=0;i<150;i++){
      const x=i*419%1883,y=i*173%1099,r=61+(i*i%134);
      oval(c,x-4,y+11,r,r*.49,'#2d1f365c');
      oval(c,x,y,r,r*.47,i%3?face:'#854550','#d36a6c',4);
      pit(c,x-47,y+7,11+i%34,'#eb8472','#7d3848');
    }
    for(const [x,y,r] of [[471,464,187],[841,514,213],[1245,453,167],[816,752,213]]){
      oval(c,x,y,r,r*.72,'#39354a',ink,4);
      oval(c,x,y,r-9,r*.72-8,'#565674','#cc835b',6);
      c.setLineDash([35,26]);oval(c,x,y,r-37,r*.72-28,null,'#ddd1bd8f',3);c.setLineDash([]);
    }
    for(let i=0;i<110;i++){
      const x=74+i*417%1712,y=i*309%1107;
      rect(c,x,y,4,4,'#32163177');rect(c,x+6,y-2,7,3,'#ec9c8577');
    }
  }else if(world===rift){
    for(let i=0;i<17;i++)glow(c,i*539%1841,i*191%1113,326,i%2?'#9d54ec92':'#357ede96');
    stars(c,cream);
    for(let i=0;i<39;i++){
      const x=i*163%1859,y=i*227%1073;
      const shape=[[x,y],[x+122,y+49],[x+191,y+18],[x+244,y+110]];
      line(c,shape,'#9bdeff63',2);
      for(const [dx,dy] of shape)lozenge(c,dx,dy,5,8,white,null);
    }
    for(const [x,y] of [[300,453],[864,623],[1428,433],[664,970],[1342,980]]) {
      for(let j=0;j<3;j++)oval(c,x,y,182+j*68,146+j*39,null,'#ffecaf68',3);
      for(let k=0;k<8;k++)at(c,x,y,()=>{
        c.rotate(k*TAU/8);
        lozenge(c,0,-141,23,126,'#ac84fe35','#edeaff3b',2);
      });
    }
  }else if(world===bunker){
    for(let y=-30;y<1104;y+=71)for(let x=0;x<1880;x+=134) {
      tile(c,x,y,133,70,(x+y)%3?face:'#4d5e48','#1d232584','#90975a62');
      for(const d of [6,122])rect(c,x+d,y+6,3,4,'#afbc89');
      for(let j=0;j<8;j++)rect(c,x+15+j*11,y+49,8,11,'#17282d7e');
    }
    for(const [x,y] of [[173,325],[459,531],[766,549],[1115,530],[1452,372],[166,920],[1198,924]]) {
      for(let i=0;i<7;i++)rect(c,x+i*27,y+4,15,12,'#27332d');
      for(const d of [-6,21])rect(c,x,y+d,189,6,'#162025');
    }
  }else if(world===impact){
    for(let i=0;i<173;i++){
      const x=i*257%1837,y=(i*89+i*i)%1117,r=51+i*17%123;
      oval(c,x,y+11,r,r*.53,'#432335');
      oval(c,x,y,r,r*.52,face,'#dd814e',4);
      oval(c,x-11,y-11,r*.86,r*.36,'#dd754f');
    }
    const strata=['#5f2d34','#904231','#bb623d','#fda85b','#ee834a','#9d3e2f'];
    for(let i=0;i<18;i++)oval(c,821,539,534-i*22,336-i*14,strata[i%6],i%4?'#6a3034':'#502531',3);
    oval(c,821,539,145,86,'#36172b','#844c8e',8);
    oval(c,821,539,111,59,'#5a3b6b','#64eee1',3);
    for(let i=0;i<21;i++)at(c,821,539,()=>{
      c.scale(1,.69);c.rotate(i*TAU/21);
      const points=[[0,-65],[23,-105],[-12,-143],[2,-199],[23,-226-i%3*41]];
      line(c,points,'#422038',10);line(c,points,i%3?'#3fc2b0':'#b863ec',3);
    });
    for(let i=0;i<287;i++)pit(c,31+i*571%1769,i*139%1061,4+i%9,'#f99354','#7e3932');
  }else if(world===genus){
    for(let i=0;i<126;i++){
      const x=17+i*293%1850,y=i*347%1072;
      oval(c,x,y,153,67,face,'#dc9562',3);
      for(let j=0;j<3;j++)oval(c,x+39*j,y+11*j,9+j*16,13+j*5,'#eda5685e');
    }
    for(const [x,y] of [[380,394],[617,412],[904,469],[1189,425],[721,762],[1269,909]]){
      oval(c,x,y,177,116,'#503539',ink,6);
      oval(c,x,y-6,165,108,'#617d75','#ffdd92',6);
      for(const d of [41,99])oval(c,x,y-6,d*1.41,d,null,'#b3ffdb56',2);
    }
    for(let i=0;i<87;i++){
      const x=69+i*107%1750,y=i*229%1096;
      for(let j=0;j<4;j++)oval(c,x+14*j,y+Math.sin(j)*11,6+j%3*5,6+j%3*5,['#848c3838','#6646966e'][i%2],i%2?'#7bce664f':'#ebee86a7',2);
    }
  }else if(world===dandy){
    stars(c,'#e1eaff');
    oval(c,907,1243,1363,920,'#293963','#93aaff',9);
    oval(c,907,1270,1363,920,'#2c4774','#5b7cd9',7);
    for(let i=0;i<95;i++){
      const x=i*461%1849,y=514+i*57%610;
      oval(c,x,y,72+i%71,16+i%31,'#827cbd3c');
    }
    for(const [x,y,w,h] of [[229,261,477,360],[733,202,376,489],[1288,297,395,362],[211,842,467,246],[1049,858,539,194]]) {
      shelves(c,x,y,w,h,'#101324');
      for(let i=0;i<4;i++)shelves(c,x+79*i,y+(i%2)*21,68,124+i*27,'#232a48');
    }
  }else if(world===sleep){
    for(let y=-38;y<1103;y+=90)for(let x=0;x<1870;x+=144){
      tile(c,x,y,142,88,(x+y)%5?face:'#253642','#030f19','#42596183');
      for(let i=0;i<4;i++)rect(c,x+19,y+15+16*i,103,7,'#091725');
      rect(c,x+124,y+17,4,51,'#47818959');
    }
    for(const x of [180,489,846,1182,1488]){
      for(const d of [-26,0,26]){
        striped(c,[[x+d,0],[x+d,380],[x+d+79,441],[x+d+79,765],[x+d-78,981],[x+d-78,1111]],18,d===0?'#42313e':'#334456','#698892');
        for(let i=0;i<7;i++)rect(c,x+d-12,44+i*50,24,7,ink);
      }
    }
    for(let i=0;i<26;i++){
      const x=97+i*413%1681,y=i*443%1013;
      glow(c,x,y,159,'#e6243838');
      for(let j=0;j<5;j++)oval(c,x+Math.sin(j)*32,y+13*j,23+j*7,16+j,'#0609085b');
    }
  }else if(world===salvage){
    for(let x=0;x<1880;x+=113)for(let y=-53;y<1112;y+=79) {
      tile(c,x,y,112,78,(x+y)%3?face:'#4c4053','#1c1725','#624a4c');
      for(const d of [6,98])rect(c,x+d,y+7,4,4,'#261e35');
    }
    for(const [x,y] of [[196,355],[495,333],[829,337],[1169,331],[1507,344],[289,834],[1033,844],[1347,838]]) {
      floor(c,x-119,y,238,172,'#503c3b');
      for(let i=0;i<11;i++)tile(c,x-116+i*21,y,22,171,'#855442','#482b35','#cf8c59');
      for(const d of [16,133]){
        rect(c,x-119,y+d,238,18,'#40222e');
        hazard(c,x-119,y+d,238,16);
      }
    }
    for(let i=0;i<107;i++){
      const x=82+i*427%1781,y=i*307%1098;
      poly(c,[[x,y],[x+11,y-5],[x+6,y+9]],'#b1f7de66',null);
    }
  }else if(world===facility){
    for(let y=-57;y<1160;y+=99)for(let x=0;x<1930;x+=114){
      const dx=x+(y%2?57:0);
      at(c,dx,y,()=>{
        const pts=[];
        for(let i=0;i<6;i++)pts.push([65*Math.sin(i*TAU/6),65*Math.cos(i*TAU/6)]);
        poly(c,pts,(x+y)%3?face:'#376986',base,3);
        oval(c,0,0,10,10,'#3f7b92');
        rect(c,-3,-3,6,6,'#76cebf8c');
      });
    }
    for(const [x,y] of [[204,650],[551,510],[852,439],[1146,691],[1445,852]]) {
      for(let j=0;j<4;j++){
        const a=x-95+j*55;
        line(c,[[a,y-142],[a,y],[x,y+110]],'#7afce93b',3);
        oval(c,a,y-142,7,7,'#1dbfdc');
      }
    }
  }else{
    // Alternating bands of reflected sky and mud keep the raised banks legible.
    for(let i=0;i<65;i++) {
      const x=i*337%1852,y=i*139%1118;
      oval(c,x,y,243,114,i%3?face:'#4bafbf');
      oval(c,x+12,y-39,145,38,'#b5ead655');
      oval(c,x,y-57,96,23,'#f9f4d637');
    }
    for(let i=0;i<180;i++){
      const x=34+i*239%1840,y=14+i*433%1117;
      rect(c,x,y,13+i%47,2,'#d9fff0a8');
      rect(c,x+14,y+7,6+i%31,2,'#d9fff06f');
    }
    for(let i=0;i<25;i++){
      const x=7+i*83,y=-148+(i%2)*77;
      for(let j=0;j<34;j++){
        const dx=x+((j*4)%146),dy=y+j*41;
        if((i+j)%9<2)continue;
        oval(c,dx,dy,20,6,'#1847326c');
        sprig(c,dx,dy,17+j%11,i%2?'#dce55b':'#9ec741','#3b6625');
      }
    }
  }
}

function shoulder(c,world,j,w,trim){
  if(world===bay){
    rect(c,-14,0,29,3,cream);if(j%2===0)rect(c,-7,4,14,5,trim);
  }else if(world===rift){
    rect(c,-16,1,33,2,'#f3d9ac');
    lozenge(c,0,5,9,4,trim,null);
  }else if(world===bunker){
    rect(c,-15,2,27,6,'#373f45');
    rect(c,-12,4,22,2,trim);
  }else if(world===impact){
    for(let i=0;i<3;i++)oval(c,-11+10*i,(i+j)%3*3,2+i,2,i%2?'#8f5340':'#b268415f');
  }else if(world===genus){
    rect(c,-13,4,17,3,'#d7f0db');
    rect(c,7,3,6,6,trim);
  }else if(world===dandy){
    poly(c,[[-14,0],[11,0],[17,8],[-1,8]],j%3?'#acb8ce':trim,null);
  }else if(world===sleep){
    rect(c,-16,0,31,9,'#12212c');rect(c,-13,3,14,3,j%4?trim:rose);
  }else if(world===salvage){
    poly(c,[[-16,1],[-6,1],[0,9],[-10,9]],trim,null);
    poly(c,[[0,1],[10,1],[16,9],[6,9]],'#2a1b29',null);
  }else if(world===facility){
    rect(c,-16,0,29,7,cream);rect(c,-5,1,11,4,'#37c4d2');
  }else{
    rect(c,-13,4,5+j%3,3,'#8a6930');
    sprig(c,4,6,j%3===0?10:6,'#cad754','#6c791d');
  }
}
function marks(c,roads,width,color,spacing,stroke,ids){
  c.save();
  c.lineCap='butt';
  c.setLineDash([stroke,spacing]);
  for(const p of roads)if(!ids||ids.includes(p.id))line(c,p.points,color,width||p.width-17);
  c.restore();
}
function star(c,x,y,rad,tint){
  at(c,x,y,()=>{
    const points=[];
    for(let i=0;i<16;i++){
      const radius=i%2?10:i%4?22:34;
      points.push([radius*Math.cos(i*TAU/16),radius*Math.sin(i*TAU/16)]);
    }
    poly(c,points,tint,ink,2.4);
    lozenge(c,0,0,6,11,white,null);
  },rad/34);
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
      const spacing=32;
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
  if(world===bay){
    marks(c,roads,4,'#fff2c290',37,38);
    for(const x of [381,517,651,791,927,1064,1192,1320,1456]){
      const y=x<958?547:547+.116*(x-956);
      for(const d of sides){
        glow(c,x,y+44*d,31,'#ffb13b8a');
        rect(c,x-11,y+44*d-3,22,7,gold);
      }
    }
    for(const d of sides)for(let i=0;i<5;i++)rect(c,823+d*(55+i*15),511,8,66,white);
    for(const radius of [59,67])oval(c,823,745,radius,radius,null,'#fff4c78c',4);
    line(c,[[792,749],[823,721],[854,749]],cream,7);
    line(c,[[792,772],[823,744],[854,772]],'#f79866',7);
  }else if(world===rift){
    marks(c,roads,3,'#e3ebffbe',13,39);
    for(const [x,y] of [[462,704],[643,548],[818,675],[1039,548],[1233,713],[385,178],[1431,745]]) {
      const r=x===818?58:32;
      oval(c,x,y,r,r,'#413e85',gold,3);
      star(c,x,y,r*.94,x===818?gold:cyan);
      glow(c,x,y,r,'#7beeff66');
    }
    for(const [x,y] of [[752,865],[874,849],[1237,625],[508,570]]) {
      for(let i=0;i<5;i++)lozenge(c,x+i*11,y-7*i,4,6,'#fffc9d60',null);
    }
  }else if(world===bunker){
    marks(c,roads,0,'#2a342c74',47,2);
    marks(c,roads,5,'#c7bd7a9c',44,25,['wall','tunnel','lane']);
    for(const x of [450,812,1190])hazard(c,x,507,89,13);
    for(const x of [380,1275])hazard(c,x,782,89,13);
    for(let i=0;i<5;i++)for(const d of sides) {
      rect(c,823+d*18,598+27*i,15,12,'#2936317f');
    }
  }else if(world===impact){
    for(let i=0;i<213;i++){
      const x=86+i*407%1661,y=45+i*103%971;
      rect(c,x,y,4+i%7,3,'#6227274d');
      rect(c,x+3,y-3,3+i%5,2,'#ffdb7e61');
    }
    for(const [x,y] of [[514,686],[841,690],[1217,733]]) {
      for(let i=0;i<10;i++)at(c,x,y,()=>{
        c.rotate(i*TAU/10);oval(c,0,-29,3+i%3,6,'#ad5241ab');
      });
      pit(c,x,y,24,'#753840','#3b2247');
      oval(c,x,y-3,12,5,mint);
    }
  }else if(world===genus){
    const court=roads.find(p=>p.id==='court');
    line(c,court.points,'#1c334d55',18);
    marks(c,[court],8,trim,21,43);
    for(const [x,y] of [[308,547],[517,734],[826,547],[1208,734],[1395,547]]) {
      oval(c,x,y,31,31,'#2f6464',cream,3);
      for(let j=0;j<3;j++)at(c,x,y,()=>{
        c.rotate(j*TAU/3);oval(c,0,-14,6,10,trim);oval(c,0,-17,2,5,'#52815d');
      });
    }
    for(const x of [412,767,1103])hazard(c,x,519,110,12);
  }else if(world===dandy){
    marks(c,roads,0,'#30305085',50,3);
    marks(c,roads,4,'#efedf28c',23,46,['ribbon','glass','boom']);
    for(const [x,y] of [[296,553],[534,745],[838,676],[1136,745],[1365,547]]) {
      oval(c,x,y,40,28,'#24263c',steel,4);
      oval(c,x,y,31,21,'#485580',ink,3);
      line(c,[[x-16,y+5],[x,y-8],[x+16,y+5]],cream,5);
    }
    for(const x of [765,912])for(let i=0;i<5;i++)rect(c,x+6*i,678+17*i,4,11,'#e3ebff91');
  }else if(world===sleep){
    marks(c,roads,0,'#101d2a6b',24,2);
    for(const [x,y] of [[334,543],[461,811],[655,543],[838,677],[1033,543],[1252,811],[1375,682]]) {
      floor(c,x-22,y-22,44,44,coal);
      for(let i=0;i<5;i++)rect(c,x-16,y-17+i*7,32,4,'#0b111c');
      for(const d of sides)rect(c,x+19*d,y-16,3,32,cyan);
    }
    for(const x of [750,923,1118]){
      glow(c,x,544,55,'#09d6db4a');
      rect(c,x-32,539,64,5,mint);
    }
  }else if(world===salvage){
    marks(c,roads,0,'#3923305b',24,3);
    marks(c,roads,4,'#ffe8aca3',26,28,['aisle','lower']);
    for(const x of [478,795,1138])hazard(c,x,545,82,11);
    for(const [x,y,a] of [[583,701,.15],[894,653,-.34],[1283,772,.4],[378,774,-.12],[1034,852,.11]]) at(c,x,y,()=>{
      c.rotate(a);floor(c,-14,-17,28,34,'#c0ab85','#542838');
      for(let i=0;i<4;i++)rect(c,-9,-10+i*5,15+i,2,'#503331');
    });
  }else if(world===facility){
    marks(c,roads,0,'#3456758c',32,3);
    for(const p of roads)if(p.id==='maze'||p.id==='gate'||p.id==='wall') {
      line(c,p.points,'#245269',12);line(c,p.points,trim,5);
    }
    for(const [x,y] of [[356,550],[356,685],[653,685],[821,550],[821,799],[1023,666],[1363,666],[1363,550]])relayDisk(c,x,y,31,cyan);
  }else{
    for(const p of roads)if(['ford','sluice','boat'].includes(p.id)){
      line(c,p.points,'#633f2c',p.width-9);
      marks(c,[p],p.width-11,'#b07540',3,20);
      marks(c,[p],p.width-14,'#daa362',21,2);
    }
    for(const [x,y] of [[331,544],[651,560],[837,544],[1022,572],[1368,549],[385,738],[1102,726],[1490,798]]){
      for(const i of [-17,0,17]){
        oval(c,x+i,y-i*.3,12,6,'#745431');
        oval(c,x+i,y-3-i*.3,11,5,'#e2ab62');
      }
    }
  }
  c.restore();
}

// All silhouettes grow up from the interaction footprint. Only the ground
// palette, silhouettes and air effects change when moving between districts.
function caseLid(c,x,y,w,h,tint,shade=steel){
  pane(c,x,y,w,h,tint,shade);
  pane(c,x-3,y-4,w+6,10,tint,shade);
  for(const d of [x+8,x+w-19])pane(c,d,y-1,11,h,slate,shade);
  rect(c,x+w*.35,y+h*.32,w*.3,8,ink);
}
function tins(c,col,shade) {
  for(const i of [0,-1,1])barrel(c,i*46,-12,24,i===0?119:87,col,shade);
}
function shaft(c,x,y,h,tint) {
  pipe(c,x-10,y-h,20,h,slate,steel);
  pane(c,x-18,y-h-25,36,39,coal,steel);
  glow(c,x,y-h-4,38,tint+'7f');
  jewel(c,x,y-h-6,13,tint);
}
function landingGear(c,id){
  const orange='#f36b33',whiteMetal='#c9d7ea',blue='#426d98';
  if(id==='ramp') {
    for(const d of sides){
      pipe(c,d*56-10,-113,20,81,blue,steel);
      pane(c,d*55-19,-46,38,19,slate,steel);
      poly(c,[[d*20,-69],[d*49,-136],[d*66,-154],[d*76,-82],[d*58,-61]],orange,ink,4);
      rect(c,d*61-8,-108,16,15,cream);
    }
    poly(c,[[-62,-67],[-62,-115],[-37,-156],[29,-156],[61,-111],[61,-68]],whiteMetal,ink,5);
    glass(c,-32,-147,64,28,blue);rect(c,-2,-146,4,26,ink);
    pane(c,-66,-114,132,11,orange,peach);
    pane(c,-32,-101,64,41,slate,steel);
    floor(c,-26,-95,52,36,ink);
    for(const d of sides){
      rect(c,d*45-3,-97,6,22,blue);jewel(c,d*51,-84,6,gold);
    }
    poly(c,[[-25,-80],[25,-80],[48,-1],[-48,-1]],'#788ba8',ink,4);
    for(let i=0;i<6;i++) {
      const w=22+3.1*i;
      rect(c,-w,-73+i*12,w*2,4,coal);rect(c,-w,-75+i*12,w*2,2,whiteMetal);
    }
    for(const d of sides)line(c,[[25*d,-79],[46*d,-3]],orange,4);
  }else if(id==='radar'||id==='dish'){
    const left=id==='radar';
    pane(c,-65,-29,130,22,slate,steel);
    pipe(c,-16,-98,32,72,orange,peach);
    at(c,0,-94,()=>{if(!left)c.scale(-1,1);radar(c,8,0,66);});
    display(c,-35,-53,70,43);
  }else if(id==='lights'||id==='probe'){
    strut(c,-18,-146,36,142,orange,peach);
    pane(c,-59,-29,118,22,slate,steel);
    if(id==='lights'){
      pane(c,-38,-165,76,132,slate,steel);
      for(const i of [0,1,2]){
        const y=-142+42*i;
        const tint=[rose,orange,gold][i];
        jewel(c,0,y,18,tint);glow(c,0,y,27,tint+'9f');
      }
    }else{
      for(const d of sides)line(c,[[0,-109],[d*48,-151]],steel,6);
      jewel(c,0,-132,18,cyan);
    }
  }else if(id==='kiosk'){
    cabin(c,-68,-103,136,97,blue);
    pane(c,-76,-124,152,23,orange,cream);
    for(const d of sides)jewel(c,d*47,-129,9,gold);
    hazard(c,-35,-30,73,11);
  }else if(id==='traffic'){
    pane(c,-75,-23,150,18,blue,steel);
    for(const i of [-52,0,52])shaft(c,i,-20,i?45:81,orange);
  }else if(id==='cargo')crates(c,blue,orange);
  else if(id==='case'||id==='pack')caseLid(c,-71,-97,142,91,id==='case'?blue:orange);
  else if(id==='fuel'||id==='barrels')tins(c,id==='fuel'?orange:slate,whiteMetal);
  else if(id==='pad'){
    pane(c,-74,-61,148,55,slate,steel);
    oval(c,0,-56,73,31,blue,cream,4);
    for(const x of [-25,25])rect(c,x-6,-76,12,39,gold);
    rect(c,-22,-62,43,9,gold);
  }else if(id==='coil'){
    pipe(c,-25,-130,50,113,blue,steel);
    for(let i=0;i<6;i++)oval(c,0,-105+i*17,63,12,null,i%2?orange:peach,6);
  }else{
    pane(c,-60,-59,120,56,slate,steel);
    wheel(c,0,-68,59);cog(c,0,-68,33,orange,coal);
  }
}
function bloom(c,x,y,r,tint){
  at(c,x,y,()=>{
    for(let j=0;j<6;j++)at(c,0,0,()=>{c.rotate(j*TAU/6);lozenge(c,0,-23,13,26,tint);});
    jewel(c,0,0,16,gold);
  },r/50);
}
function crystals(c,col,bright){
  for(const d of sides)at(c,30*d,-48,()=>{c.rotate(.35*d);gem(c,15*d,-14,23,50,col);});
  gem(c,0,-81,29,79,bright);
  for(const d of sides)gem(c,d*27,-29,18,29,col);
}
function heavens(c,id){
  const alabaster='#ffeeca',sapphire='#37509c',lavender='#9574ed';
  if(id==='arch') {
    oval(c,0,-76,56,90,sapphire,ink,5);
    oval(c,0,-79,45,79,lavender,gold,6);
    for(let i=0;i<4;i++)oval(c,0,-80,36-i*8,67-13*i,null,'#fdf7ff8b',3);
    for(const d of sides){
      for(let j=0;j<3;j++){
        const y=-76-20*j;
        poly(c,[[d*34,y+33],[d*42,y-27],[d*79,y-46],[d*62,y+4]],j%2?gold:alabaster,ink,3);
      }
      pipe(c,d*48-9,-102,18,93,alabaster,gold);
      gem(c,d*48,-107,12,25,cyan);
      pane(c,d*48-17,-27,34,21,gold,cream);
    }
    star(c,0,-144,40,gold);glow(c,0,-144,49,'#ffec9a82');
    for(let i=0;i<3;i++)pane(c,-33-i*5,-27+i*8,66+i*10,8,alabaster,gold);
    flare(c,0,-81,17,white);
  }else if(id==='shards'||id==='shuttle'){
    crystals(c,id==='shards'?amethyst:cyan,id==='shards'?cyan:gold);
    for(const d of sides)flare(c,d*63,-109,11);
  }else if(id==='orrery'||id==='sun'){
    pane(c,-51,-25,102,17,gold,white);
    const chart=id==='orrery';
    jewel(c,0,-85,chart?31:47,chart?lavender:gold);
    if(chart)for(const a of [-.78,.78,0])orbit(c,0,-85,69,a,a===0?gold:alabaster);
    else for(let j=0;j<9;j++)at(c,0,-85,()=>{c.rotate(j*TAU/9);lozenge(c,0,-59,7,10,gold);});
    star(c,0,-85,18,white);
  }else if(id==='lily'||id==='calyx'||id==='petal'){
    for(let j=-1;j<2;j++) {
      const x=j*45,y=j===0?-90:-40;
      line(c,[[0,-5],[x,y]],gold,5);
      bloom(c,x,y,j===0?51:31,id==='petal'?rose:id==='calyx'?lavender:cyan);
    }
  }else if(id==='spire'){
    for(const d of sides)pipe(c,d*51-13,-85,26,78,alabaster,gold);
    pipe(c,-27,-134,54,125,alabaster,gold);
    gem(c,0,-124,24,49,lavender);
    star(c,0,-59,24,gold);
  }else if(id==='cloud'){
    for(const i of [0,-1,1]){
      const x=i*43;
      oval(c,x,i?-39:-69,i?37:41,i?34:49,alabaster,gold,4);
      star(c,x,-38,17,lavender);
    }
  }else if(id==='seed'){
    bloom(c,0,-53,55,lavender);gem(c,0,-106,23,47,cyan);glow(c,0,-111,55,'#1cf8ef6f');
  }else{
    for(let i=0;i<3;i++) {
      const x=id==='dice'?(i-1)*32:0,y=-22-i*(id==='tiles'?21:35);
      lozenge(c,x,y,52,24,[sapphire,lavender,alabaster][i],gold,4);
      star(c,x,y,17,i===2?violet:cyan);
    }
  }
}

function vents(c,x,y,w,h,tint){
  pane(c,x,y,w,h,tint,steel);
  for(let j=0;j<6;j++)rect(c,x+6,y+7+j*(h-9)/6,w-12,(h-12)/12,ink);
}
function bridgeTruck(c,tint,light){
  pane(c,-74,-100,87,79,tint,light);
  for(let i=0;i<5;i++)rect(c,-61+i*14,-95,5,51,'#19203255');
  pane(c,16,-89,57,65,tint,light);
  glass(c,26,-79,38,26,'#41788f');
  pane(c,-79,-39,158,17,slate,steel);
  for(const d of sides)wheel(c,d*49,-22,21);
}
function compound(c,id){
  const olive='#667431',lime='#b5b54a',navy='#3062ac',sky='#88cbff';
  if(id==='shield'){
    poly(c,[[-78,-4],[-78,-83],[-59,-135],[58,-135],[78,-83],[78,-4]],olive,ink,4);
    poly(c,[[-77,-72],[-62,-130],[-50,-130],[-57,-72]],lime,null);
    pane(c,-73,-136,146,26,olive,gold);
    hazard(c,-54,-130,112,12);
    floor(c,-50,-106,100,103,'#192423');
    for(const d of sides){
      const x=d<0?-45:4;
      pane(c,x,-99,41,95,slate,steel);
      pane(c,x+6,-89,30,62,olive,lime);
      for(const dy of [-13,-91])panelBolt(c,x+20,dy,5);
      rect(c,d*62-4,-78,9,38,gold);
      rect(c,x+9,-64,23,11,ink);
    }
    pane(c,-20,-64,40,22,brass,gold);jewel(c,0,-53,8,rose);
    pane(c,-73,-14,146,11,olive,lime);
  }else if(id==='sentry'||id==='signal') {
    for(const d of sides)strut(c,46*d-13,-91,26,87,olive,lime);
    for(const d of sides)striped(c,[[d*38,-83],[d*-32,-7]],7,olive,lime);
    if(id==='sentry'){
      cabin(c,-61,-136,122,65,'#497d8d');
      pane(c,-73,-146,146,17,olive,lime);
      hazard(c,-56,-85,111,11);
      line(c,[[36,-142],[36,-174]],steel,5);
      jewel(c,36,-174,6,rose);
    }else{
      pane(c,-72,-102,144,31,olive,lime);
      for(const x of [-43,0,43])shaft(c,x,-103,x?23:48,x?gold:rose);
    }
  }else if(id==='hangar'){
    stone(c,-68,-119,136,116,'#34412e',olive);
    pane(c,-74,-131,148,19,lime,gold);
    planks(c,-51,-95,102,92,slate,steel);
    hazard(c,-45,-18,88,10);
    for(const d of sides)jewel(c,d*49,-105,8,gold);
  }else if(id==='ammo'||id==='boxes'||id==='blocks'){
    if(id==='ammo')caseLid(c,-74,-87,148,82,navy,sky);
    else crates(c,navy,id==='blocks'?olive:navy);
    hazard(c,-28,-33,60,8);
  }else if(id==='engine'||id==='power'){
    if(id==='engine'){
      pane(c,-69,-93,138,84,olive,lime);
      for(const d of sides)cog(c,d*33,-54,36,d===1?brass:steel,slate);
    }else{
      for(const x of [-48,0,48]){
        pipe(c,x-18,-119,36,111,olive,lime);
        rect(c,x-8,-91,16,57,gold);
      }
    }
  }else if(id==='belt'){
    pane(c,-71,-66,142,54,olive,lime);
    for(let i=0;i<4;i++)wheel(c,-48+i*32,-36,16);
    hazard(c,-75,-68,150,12);
  }else if(id==='truck')bridgeTruck(c,olive,lime);
  else if(id==='vent')vents(c,-72,-114,144,105,olive);
  else if(id==='lights'){
    for(const x of [-46,0,46])shaft(c,x,-8,x?65:109,x?rose:gold);
  }else{
    for(const d of sides)strut(c,53*d-11,-86,22,78,slate,steel);
    for(const y of [-96,-57]){
      pane(c,-73,y,146,29,olive,lime);
      hazard(c,-65,y+7,130,13);
    }
  }
}

function tent(c,outer,face,light) {
  poly(c,[[-77,-4],[-77,-72],[-42,-113],[36,-113],[77,-72],[77,-4]],outer,ink,5);
  for(const d of sides)line(c,[[d*58,-7],[d*58,-72],[d*27,-111]],light,5);
  poly(c,[[-40,-7],[-31,-82],[34,-82],[42,-7]],ink,light,4);
  for(const d of sides)poly(c,[[d*36,-13],[d*6,-80],[d*36,-77],[d*49,-9]],face,ink,2);
  rect(c,-71,-48,19,6,light);rect(c,53,-48,19,6,light);
}
function growth(c,x,y,r,tint) {
  for(let i=0;i<7;i++){
    const dx=Math.cos(i*TAU/7)*r*.69,dy=Math.sin(i*TAU/7)*r*.5;
    jewel(c,x+dx,y+dy,r*.29,i%2?tint:amethyst);
  }
  jewel(c,x,y,r*.54,tint);
  for(const i of [-1,0,1])oval(c,x+i*r*.22,y+r*.13,r*.07,r*.1,ink);
}
function caves(c,id){
  const rust='#943f31', sandstone='#d3784e',dust='#ffb475',indigo='#413255';
  if(id==='meteor'){
    oval(c,0,-29,78,30,'#502744',ink,4);
    oval(c,0,-28,66,21,teal,mint,4);
    for(const d of sides){
      at(c,0,-6,()=>{
        c.scale(d,1);
        poly(c,[[6,-143],[32,-131],[57,-107],[71,-54],[52,-17],[3,-22],[15,-62],[4,-88],[16,-112]],indigo,ink,4);
        poly(c,[[6,-141],[31,-127],[49,-101],[20,-105]],'#8766a0',null);
        poly(c,[[23,-88],[56,-93],[64,-52],[33,-40]],'#5a416e',null);
        line(c,[[8,-140],[17,-113],[6,-89],[18,-62],[6,-28]],mint,5);
        for(const [x,y,r] of [[37,-69,11],[29,-117,6],[41,-38,7]])pit(c,x,y,r,'#ae74ab',ink);
      });
      crag(c,d*53,-3,25,rust,sandstone,dust);
    }
    glow(c,0,-87,67,'#78f8e98e');
    star(c,0,-83,27,cyan);
    for(const d of sides)flare(c,d*26,-134,12);
  }else if(id==='needles'||id==='chip'){
    crystals(c,id==='needles'?violet:teal,id==='needles'?amethyst:cyan);
    for(const d of sides)crag(c,d*43,-6,25,rust,sandstone,dust);
  }else if(id==='scaffold'){
    for(const d of sides){
      strut(c,d*54-10,-131,20,124,copper,peach);
      striped(c,[[d*43,-106],[-d*43,-23]],6,brass,cream);
    }
    pane(c,-74,-144,148,19,copper,peach);
    rect(c,-44,-139,89,6,gold);
    for(let j=0;j<8;j++)rect(c,-8,-16-13*j,23,5,cream);
    for(const x of [-10,13])rect(c,x,-113,4,117,brass);
    shaft(c,49,-144,8,gold);
  }else if(id==='geode'||id==='nest'||id==='spring'){
    const water=id==='spring';
    pit(c,0,-41,77,sandstone,water?azure:indigo);
    if(water){
      for(let j=0;j<3;j++)oval(c,0,-41,15+j*17,6+j*8,null,mint,2);
    }else if(id==='nest')growth(c,0,-76,62,mint);
    else for(const i of [-1,0,1])gem(c,i*34,-67+Math.abs(i)*16,22,i===0?47:33,i===0?amethyst:cyan);
    for(const d of sides)crag(c,d*46,-2,24,rust,sandstone,dust);
  }else if(id==='beacon'||id==='sampler'){
    pane(c,-70,-27,140,21,slate,steel);
    if(id==='beacon'){
      strut(c,-21,-117,42,99,brass,cream);
      jewel(c,0,-126,26,rose);
      glow(c,0,-126,55,'#ff616a77');
    }else{
      pipe(c,24,-124,36,102,slate,steel);
      pane(c,-24,-127,86,20,copper,peach);
      line(c,[[-19,-106],[-19,-30]],steel,8);
      display(c,-64,-72,69,55);
    }
  }else if(id==='tarp')tent(c,copper,brass,peach);
  else {
    rubble(c,rust,sandstone,dust);
    if(id==='slit')line(c,[[0,-92],[-13,-67],[9,-52],[-5,-31],[11,-7]],mint,4);
    if(id==='layer'||id==='slag')for(const i of [0,1,2])line(c,[[-61,-9-i*19],[-21,-16-i*19],[27,-10-i*19],[63,-17-i*19]],dust,4);
  }
}

function laboratory(c,id){
  const sea='#248886',chartreuse='#cbe747',orange='#f1812e',cloud='#d8edf0';
  if(id==='tent'){
    tent(c,sea,'#54c7b9',cloud);
    pane(c,-39,-117,78,39,slate,steel);
    for(let i=0;i<3;i++)at(c,0,-98,()=>{
      c.rotate(i*TAU/3);oval(c,0,-8,5,9,chartreuse,ink,1.3);
    });
    hazard(c,-66,-69,137,9);
    for(const d of sides)shaft(c,59*d,-84,22,orange);
    line(c,[[19,-115],[19,-157]],steel,4);jewel(c,19,-158,7,cyan);
  }else if(id==='lens'){
    pane(c,-69,-27,138,22,sea,mint);
    striped(c,[[-33,-28],[-58,-71],[-38,-112],[4,-110]],20,slate,steel);
    at(c,14,-102,()=>{
      c.rotate(.49);pipe(c,-16,-44,32,89,cloud,white);
      pane(c,-24,-22,48,21,sea,mint);
      pane(c,-12,39,24,17,slate,steel);
    });
    jewel(c,-41,-81,14,gold);
    pane(c,-12,-45,72,17,slate,steel);jewel(c,19,-52,9,amethyst);
  }else if(id==='sample'||id==='vault'){
    for(const d of sides)pipe(c,d*56-10,-137,20,132,slate,steel);
    glass(c,-47,-123,94,106,'#21585d');
    growth(c,0,-69,id==='sample'?38:24,id==='sample'?acid:rose);
    for(const y of [-143,-25])pane(c,-61,y,122,21,sea,mint);
    rect(c,-38,-136,76,6,acid);
  }else if(id==='spores'||id==='bud'||id==='eggs'){
    const tint=id==='spores'?acid:id==='bud'?rose:mint;
    const h=id==='eggs'?61:93;
    for(const d of sides)growth(c,d*44,-38,33,tint);
    growth(c,0,-h,49,tint);
    for(const d of sides)jewel(c,d*48,-h-32,9,amethyst);
  }else if(id==='mast'||id==='radio'){
    const high=id==='mast';
    strut(c,-22,high?-133:-105,44,high?125:98,sea,mint);
    if(high){
      for(let j=0;j<3;j++)pane(c,-54+j*8,-90-26*j,108-j*16,13,cloud,steel);
      jewel(c,0,-150,14,rose);
    }else radar(c,13,-104,61);
    display(c,-49,-45,98,43,chartreuse);
  }else if(id==='supply'||id==='trunk')caseLid(c,-69,-99,138,91,id==='supply'?teal:orange,cloud);
  else if(id==='warn'){
    pipe(c,-8,-101,16,95,slate,steel);
    poly(c,[[-68,-46],[0,-146],[68,-46]],gold,ink,5);
    rect(c,-7,-107,14,36,ink);oval(c,0,-61,6,6,ink);
  }else if(id==='tanks')tins(c,sea,mint);
  else if(id==='separator'){
    pane(c,-74,-77,148,69,sea,mint);
    oval(c,0,-73,71,37,slate,steel,4);
    for(let j=0;j<8;j++)jewel(c,46*Math.cos(j*TAU/8),-73+20*Math.sin(j*TAU/8),9,j%2?acid:violet);
    display(c,-31,-42,62,37);
  }else{
    pane(c,-72,-66,144,62,slate,steel);
    display(c,-64,-112,128,78,acid);
    for(let j=0;j<8;j++)rect(c,-52+j*14,-24,8,6,j%3?cream:orange);
  }
}

function bottle(c,x,y,r,tint){
  at(c,x,y,()=>{
    pane(c,-11,-62,22,22,tint,cream);
    pane(c,-15,-68,30,10,brass,cream);
    glass(c,-19,-44,38,44,tint);
    rect(c,-13,-32,26,13,cream);
  },r/19);
}
function lookout(c,id){
  const marine='#33405d',blue='#6d9ce0',pearl='#d0ddee',deep='#181529';
  if(id==='port'){
    pane(c,-61,-31,122,26,marine,steel);
    oval(c,0,-94,77,69,marine,ink,5);
    oval(c,0,-94,71,62,blue,pearl,3);
    oval(c,0,-94,66,54,deep,ink,5);
    c.save();c.beginPath();c.ellipse(0,-94,64,52,0,0,TAU);c.clip();
    for(let i=0;i<31;i++)rect(c,-56+i*57%109,-140+i*21%68,2,2,cream);
    oval(c,0,-21,112,73,'#3164b1',cyan,4);
    for(let j=0;j<7;j++)oval(c,j*21-55,-81+j*5%23,18,3,'#9ccdd3ab');
    poly(c,[[-37,-124],[41,-124],[22,-103],[8,-103],[0,-87],[-7,-103],[-18,-103]],slate,ink,3);
    for(let i=-1;i<=1;i++)rect(c,i*15-5,-119,10,5,rose);
    rect(c,-54,-120,4,50,'#ffffff8e');
    line(c,[[-23,-141],[-65,-99]],'#cfdeff77',6);c.restore();
    for(const d of sides){
      pane(c,d*67-9,-117,18,46,marine,steel);
      rect(c,d*67-3,-110,6,29,rose);
      panelBolt(c,d*40,-140,5);
    }
    pane(c,-70,-41,140,21,deep,steel);
    for(let j=0;j<9;j++)rect(c,-56+13*j,-34,8,7,j%3?blue:rose);
  }else if(id==='gyro'||id==='flux'){
    const tint=id==='gyro'?scarlet:cyan;
    pane(c,-59,-31,118,24,marine,blue);
    pipe(c,-20,-83,40,52,slate,steel);
    oval(c,0,-94,61,61,null,ink,14);oval(c,0,-94,61,61,null,steel,7);
    for(const a of [-.68,.74])orbit(c,0,-94,52,a,tint);
    jewel(c,0,-94,18,tint);glow(c,0,-94,35,tint+'7f');
  }else if(id==='lens'){
    for(const d of sides)striped(c,[[0,-82],[d*49,-6]],15,marine,steel);
    at(c,0,-93,()=>{
      c.rotate(-.64);
      pipe(c,-72,-23,136,46,marine,steel);
      pane(c,19,-37,48,74,slate,pearl);
      oval(c,61,0,12,30,cyan,ink,4);
      rect(c,-11,-22,12,44,scarlet);
    });
    jewel(c,0,-70,15,scarlet);pane(c,-67,-17,134,13,slate,steel);
  }else if(id==='mast'||id==='fins'){
    for(const i of [-1,0,1]) {
      const x=i*48,h=i===0?148:109;
      poly(c,[[x-20,-4],[x-11,-h],[x+5,-h-21],[x+19,-4]],marine,ink,4);
      rect(c,x-4,-h+9,8,h-31,i?blue:rose);
      jewel(c,x,-h+21,7,pearl);
    }
    pane(c,-71,-31,142,24,deep,steel);
  }else if(id==='fan'||id==='rack'){
    pane(c,-63,-117,126,108,marine,steel);
    cog(c,0,-69,55,steel,deep);
    if(id==='rack')for(const y of [-96,-76,-56,-36])rect(c,-49,y,98,6,deep);
  }else if(id==='cables'){
    for(let i=0;i<5;i++){
      const y=-18-i*19;
      oval(c,0,y,63,18,null,ink,19);oval(c,0,y,63,18,null,i%2?steel:scarlet,10);
    }
  }else if(id==='tube'||id==='gas')tins(c,id==='tube'?marine:azure,pearl);
  else if(id==='screen')display(c,-67,-109,134,102,rose);
  else if(id==='frame'){
    for(const d of sides)strut(c,d*54-15,-108,30,103,marine,steel);
    pane(c,-74,-118,148,19,slate,pearl);
    jewel(c,0,-107,10,scarlet);
  }else{
    const dark=id==='void';
    pane(c,-69,-38,138,31,marine,blue);
    jewel(c,0,-87,59,dark?deep:gold);
    orbit(c,0,-87,74,.56,dark?scarlet:pearl);
    if(!dark)flare(c,0,-87,31);
  }
}

function medBay(c,id){
  const hull='#395467',deep='#111f31',ice='#aef7ef',alarm='#ef4459';
  if(id==='pods') {
    pane(c,-78,-25,156,22,slate,steel);
    for(const j of [-1,1,0]){
      const x=j*49,h=j===0?159:132;
      at(c,x,-14,()=>{
        c.rotate(j*.045);
        poly(c,[[-23,0],[-26,19-h],[-16,4-h],[15,4-h],[24,18-h],[23,0]],steel,ink,4);
        poly(c,[[-17,-24],[-17,27-h],[-10,15-h],[9,15-h],[16,27-h],[16,-24]],'#24505d',ink,3);
        rect(c,-11,27-h,22,h-59,deep);
        rect(c,-14,24-h,5,h-52,ice);
        rect(c,8,27-h,4,h-61,teal);
        line(c,[[-6,54-h],[5,31-h]],'#c5fffa97',3);
        pane(c,-24,-36,48,27,hull,steel);
        rect(c,-14,-27,28,6,j?cyan:alarm);
      });
    }
  }else if(id==='lock'){
    poly(c,[[-72,-19],[-72,-113],[-40,-147],[40,-147],[72,-113],[72,-19],[54,-5],[-54,-5]],hull,ink,4);
    poly(c,[[-51,-19],[-51,-102],[-32,-126],[32,-126],[51,-102],[51,-19]],deep,steel,4);
    for(const d of sides) {
      poly(c,[[d*3,-17],[d*3,-117],[d*29,-117],[d*44,-100],[d*44,-17]],slate,ink,2);
      line(c,[[d*61,-41],[d*61,-105],[d*45,-125]],cyan,4);
      jewel(c,d*15,-76,5,alarm);
    }
    rect(c,-24,-138,48,7,alarm);pane(c,-62,-21,124,13,hull,steel);
  }else if(id==='vitals'){
    pipe(c,-22,-73,44,56,hull,steel);
    pane(c,-64,-29,128,24,slate,steel);
    glass(c,-72,-144,144,99,deep);
    for(let j=0;j<4;j++)rect(c,-62,-128+j*20,123,1,'#558e93');
    line(c,[[-62,-94],[-26,-94],[-15,-109],[0,-67],[10,-129],[22,-95],[63,-95]],cyan,5);
    jewel(c,48,-60,7,alarm);
    rect(c,-29,-21,58,8,teal);
  }else if(id==='nest'||id==='foam'){
    const tall=id==='nest';
    if(tall)vents(c,-61,-136,122,121,hull);
    for(let i=0;i<9;i++){
      const x=Math.sin(i*9)*67,y=tall?-117:-94;
      line(c,[[0,-25],[x*.36,y*.59],[x*.8,y*.48],[x,y]],ink,11);
      line(c,[[0,-25],[x*.36,y*.59],[x*.8,y*.48],[x,y]],i%2?'#64725c':'#896376',4);
    }
    for(const d of [-1,0,1])jewel(c,d*41,-31,29,d?'#47534c':'#694a5c');
  }else if(id==='lamp'||id==='pump'){
    pane(c,-69,-29,138,25,slate,steel);
    if(id==='lamp')for(const d of [-1,0,1])shaft(c,d*44,-25,d?53:92,alarm);
    else{
      pipe(c,-22,-142,44,117,hull,steel);
      for(const d of sides)pipe(c,d*49-14,-104,28,91,slate,steel);
      cog(c,0,-70,39,alarm,deep);
    }
  }else if(id==='box'||id==='cabinet'){
    const tall=id==='cabinet';
    caseLid(c,-61,tall?-146:-91,122,tall?138:84,hull);
    if(tall)for(let y=-111;y<-30;y+=24)rect(c,-30,y,60,8,ice);
  }else if(id==='screen')display(c,-66,-119,132,107,alarm);
  else if(id==='vents'||id==='duct')vents(c,-67,id==='duct'?-134:-102,134,id==='duct'?126:96,hull);
  else if(id==='canister')tins(c,hull,steel);
  else{
    for(let j=-1;j<2;j++){
      glass(c,j*47-20,-120,40,112,'#204352');
      rect(c,j*47-12,-90,24,61,j===0?ice:teal);
      for(const y of [-114,-31])pane(c,j*47-23,y,46,17,hull,steel);
    }
  }
}

function scale(c,x,y,r,arrow) {
  at(c,x,y,()=>{
    oval(c,0,0,50,50,cream,ink,4);
    for(let j=-5;j<=5;j++)at(c,0,0,()=>{
      c.rotate(j*.43);rect(c,-2,-44,4,j%2?8:13,ink);
    });
    line(c,[[0,0],[arrow,-28]],scarlet,5);jewel(c,0,0,7,brass);
  },r/50);
}
function freight(c,id,calibrated) {
  const auburn='#884134',iron='#666177',yellow='#f5b545';
  if(id==='trolley'){
    for(const d of sides)wheel(c,d*49,-15,17);
    pane(c,-73,-39,146,17,iron,steel);
    striped(c,[[-61,-43],[-68,-109],[-48,-109]],9,yellow,cream);
    for(const [x,y,tint] of [[-31,-67,rose],[35,-61,violet],[-2,-91,teal]])bottle(c,x,y,17,tint);
    for(const d of sides) {
      glass(c,d*23-13,-85,26,35,d===1?'#5ea7de':'#59d2cf');
      rect(c,d*23-8,-81,7,25,cream);
    }
    for(let j=0;j<6;j++)rect(c,-60+j*23,-73,5,40,yellow);
    for(const y of [-76,-39])pane(c,-72,y,143,11,yellow,cream);
    hazard(c,-35,-38,76,11);
    if(calibrated) for(const d of sides)line(c,[[d*53,-97],[d*41,-49],[d*36,-32]],teal,7);
    for(const x of [-39,36])flare(c,x,-131,11);
  }else if(id==='vase'){
    pane(c,-72,-28,144,21,iron,steel);
    urn(c,'#376d9d',yellow);
    if(calibrated)gem(c,0,-75,18,23,cyan);
    for(const d of sides)flare(c,d*54,-109,12);
  }else if(id==='scale'||id==='gauge'){
    pipe(c,-16,-96,32,69,iron,steel);
    pane(c,-61,-34,122,26,auburn,peach);
    scale(c,0,-98,50,id==='scale'?(calibrated?0:18):-22);
    if(id==='scale'){
      oval(c,0,-33,71,13,steel,ink,4);
      hazard(c,-46,-22,95,11);
      if(calibrated)rect(c,-20,-22,40,9,cyan);
    }
  }else if(id==='shelf'){
    planks(c,-66,-141,132,133,auburn,brass);
    for(const h of [-127,-68]){
      for(let j=-1;j<2;j++)bottle(c,j*39,h+44,12,[rose,teal,violet][j+1]);
      pane(c,-69,h+45,138,11,brass,peach);
    }
  }else if(id==='lamp'||id==='goblet'){
    pane(c,-64,-19,128,13,auburn,brass);
    pipe(c,-16,-94,32,74,brass,peach);
    if(id==='lamp'){
      poly(c,[[-67,-76],[-37,-136],[34,-136],[66,-76]],scarlet,ink,4);
      oval(c,0,-75,67,13,yellow,ink,3);glow(c,0,-69,62,'#ffb3357d');
    }else{
      poly(c,[[-55,-132],[55,-132],[25,-74],[0,-61],[-26,-74]],gold,ink,5);
      oval(c,0,-132,55,13,copper,cream,4);jewel(c,0,-98,14,rose);
    }
  }else if(id==='crate'||id==='boxes')crates(c,copper,id==='crate'?brass:iron);
  else if(id==='pulley'){
    strut(c,-58,-141,29,139,iron,steel);
    pane(c,-68,-144,129,20,yellow,cream);
    cog(c,34,-128,31,iron,coal);line(c,[[34,-110],[34,-44],[52,-35],[50,-16],[27,-16],[19,-27]],ink,7);
  }else if(id==='clock'||id==='globe'){
    pane(c,-62,-31,124,24,auburn,brass);
    if(id==='clock'){
      pane(c,-55,-119,110,93,auburn,brass);
      scale(c,0,-91,47,19);
      line(c,[[0,-91],[-24,-93]],ink,4);
    }else{
      jewel(c,0,-84,57,teal);
      orbit(c,0,-84,71,-.43,brass);
      for(const i of [19,34])oval(c,0,-84,i,53,null,gold,2);
    }
  }else if(id==='pallet'){
    for(let j=0;j<3;j++){
      pane(c,-67,-96+j*29,134,15,copper,peach);
      for(const x of [-44,0,44])rect(c,x-11,-82+29*j,22,14,auburn);
    }
  }else{
    barrel(c,0,-19,64,94,iron,steel);hazard(c,-49,-77,99,17);
  }
}

function defense(c,id,calibrated){
  const marine='#17405e',ceramic='#dcebf5',aqua='#25cfd9',azureLight='#7bacd4';
  if(id==='wall') {
    poly(c,[[-78,-5],[-78,-106],[-62,-134],[-32,-133],[-23,-111],[23,-111],[32,-133],[62,-134],[78,-106],[78,-5]],marine,ink,4);
    for(const d of sides) {
      poly(c,[[d*77,-12],[d*68,-123],[d*54,-159],[d*31,-136],[d*27,-11]],ceramic,ink,4);
      poly(c,[[d*64,-16],[d*59,-109],[d*46,-121],[d*39,-24]],azureLight,ink,2);
      line(c,[[d*55,-29],[d*52,-100],[d*40,-111]],cyan,4);
      pane(c,d*53-24,-23,48,20,marine,aqua);
      panelBolt(c,d*48,-136,5);
    }
    pane(c,-36,-116,72,17,ceramic,white);
    for(let i=0;i<7;i++)rect(c,-24,-91+i*13,48,4,cyan);
    glow(c,0,-50,49,'#50ebff7a');
    gem(c,0,-115,15,28,cyan);
    if(calibrated)for(const d of sides)line(c,[[0,-105],[d*19,-81],[d*7,-66],[d*24,-45],[0,-19]],white,6);
  }else if(id==='core'||id==='crystal'){
    const high=id==='core';
    pane(c,-54,-35,108,32,marine,azureLight);
    for(const d of sides){
      const h=high?140:98;
      poly(c,[[d*42,-9],[d*67,-h],[d*42,-h+23],[d*21,-12]],ceramic,ink,5);
      line(c,[[d*40,-31],[d*54,-h+24]],teal,6);
    }
    gem(c,0,high?-92:-77,32,high?74:55,high?cyan:amethyst);
    orbit(c,0,-86,62,.13,high?aqua:violet);
    if(calibrated)for(const d of sides)orbit(c,0,-86,56,d*.82,white);
    glow(c,0,-79,69,'#6cf9fe74');
  }else if(id==='beam'||id==='light'){
    const tint=id==='beam'?cyan:gold;
    pane(c,-66,-30,132,27,marine,steel);
    pipe(c,-32,-132,64,109,azureLight,ceramic);
    for(const i of [-1,0,1]){
      const x=i*37,h=i===0?169:137;
      pane(c,x-13,-h,26,94,marine,ceramic);
      rect(c,x-6,-h+9,12,76,tint);
      flare(c,x,-h+18,12,white);
    }
    pane(c,-43,-71,86,26,ceramic,white);
    gem(c,0,-65,11,16,tint);
  }else if(id==='pillar'||id==='fins'){
    for(let i=-1;i<=1;i++){
      const x=i*46,h=i===0?150:id==='pillar'?89:124;
      poly(c,[[x-22,-11],[x-17,-h+21],[x+11,-h],[x+20,-11]],ceramic,ink,4);
      rect(c,x-9,-h+34,16,h-53,azureLight);
      rect(c,x-4,-h+31,8,h-53,cyan);
    }
    pane(c,-74,-22,148,19,marine,steel);
  }else if(id==='oxygen'){
    for(const x of [-47,0,47]){
      pipe(c,x-20,-121,40,107,marine,ceramic);
      glass(c,x-12,-95,24,55,teal);rect(c,x-6,-87,12,40,cyan);
      if(calibrated)for(let i=0;i<5;i++)rect(c,x-9,-86+i*9,18,5,white);
    }
    pane(c,-73,-25,146,21,ceramic,steel);
  }else if(id==='generator'||id==='unit'){
    pane(c,-67,-121,134,115,marine,ceramic);
    relayDisk(c,0,-66,53,cyan);
    if(id==='unit')rect(c,-44,-21,88,9,gold);
  }else if(id==='duct')vents(c,-69,-104,138,99,marine);
  else if(id==='block'){
    caseLid(c,-70,-107,140,100,marine,ceramic);gem(c,0,-51,14,24,cyan);
  }else {
    for(let i=0;i<3;i++) {
      const col=i===1?aqua:ceramic;
      pane(c,-69,-42-i*35,138,31,col,azureLight);
      rect(c,-47,-30-i*35,94,9,marine);
    }
  }
}

function sheaf(c,x,y,h){
  at(c,x,y,()=>{
    poly(c,[[-31,0],[-13,-34],[-26,-86],[26,-86],[13,-34],[31,0]],'#c5a139',ink,3);
    for(let j=-2;j<3;j++){
      line(c,[[j*13,-3],[j*6,-34],[j*12,-87]],'#ffdd71',3);
      oval(c,j*11,-86+Math.abs(j)*4,7,11,gold,'#a0702c',2);
    }
    pane(c,-20,-42,40,12,copper,brass);
  },h/96);
}
function riceRoof(c,x,y,r){
  at(c,x,y,()=>{
    poly(c,[[-78,0],[-49,-10],[-5,-41],[4,-41],[56,-11],[79,0],[53,10],[-56,10]],'#3b5853',ink,4);
    for(let j=-3;j<4;j++)line(c,[[j*6,-34+Math.abs(j)*6],[j*19,3]],'#759576',3);
    line(c,[[-76,1],[-45,7],[44,7],[78,1]],peach,4);
  },r/80);
}
function irrigation(c,id){
  const bamboo='#bb833f',dark='#623b35',green='#537c47',straw='#efc66c';
  if(id==='weir'){
    for(const d of sides)pipe(c,d*56-10,-113,20,111,dark,peach);
    pane(c,-67,-83,134,72,bamboo,straw);
    for(let j=0;j<4;j++)pane(c,-50,-72+j*13,100,12,dark,peach);
    striped(c,[[0,-59],[0,-120]],8,steel,cream);
    pane(c,-72,-102,144,16,dark,peach);
    cog(c,0,-95,27,brass,teal);
    for(const d of sides){
      glass(c,d*46-9,-103,18,19,cyan);
      line(c,[[d*62,-104],[d*62,-144]],steel,4);jewel(c,d*62,-144,7,cyan);
    }
    for(const i of [-2,-1,0,1,2])line(c,[[i*19,-23],[i*20,-8],[i*22,1]],mint,5);
  }else if(id==='house'||id==='hut'){
    const big=id==='house';
    for(const x of [-54,-21,21,54])pane(c,x-6,-47,12,43,dark,peach);
    planks(c,-66,-103,132,70,bamboo,straw);
    pane(c,-73,-43,146,14,dark,peach);
    if(big){
      for(const d of sides)windowPane(c,d*41,-61,true);
      pane(c,-16,-84,32,47,dark,peach);rect(c,2,-77,10,26,cyan);
      line(c,[[41,-118],[41,-164]],steel,5);
      jewel(c,41,-162,8,cyan);
    }else windowPane(c,0,-62,true);
    riceRoof(c,0,-106,80);
    if(big)riceRoof(c,0,-132,48);
  }else if(id==='mill'){
    for(const d of sides)striped(c,[[0,-91],[d*51,-3]],12,dark,brass);
    oval(c,0,-86,65,65,null,ink,17);
    oval(c,0,-86,65,65,null,bamboo,10);
    for(let i=0;i<12;i++)at(c,0,-86,()=>{
      c.rotate(i*TAU/12);
      line(c,[[0,-15],[0,-67]],straw,5);
      pane(c,-11,-74,22,12,teal,mint);
    });
    jewel(c,0,-86,16,brass);jewel(c,0,-86,9,cyan);
    pane(c,-62,-15,124,11,dark,peach);
  }else if(id==='reed'||id==='sprouts'){
    for(const i of [-2,-1,0,1,2]){
      sprig(c,i*27,-8,97-17*Math.abs(i),i%2?'#8aab37':'#aecd3f','#345a33');
      if(id==='reed')oval(c,i*27,-99+17*Math.abs(i),6,20,straw,ink,2);
    }
  }else if(id==='raft'||id==='skiff'){
    poly(c,[[-79,-43],[-43,-31],[49,-31],[78,-54],[52,-9],[-55,-9]],bamboo,ink,5);
    line(c,[[-66,-34],[-44,-26],[49,-26],[67,-37]],straw,4);
    if(id==='skiff'){
      line(c,[[-15,-36],[-15,-134]],dark,6);
      poly(c,[[-10,-128],[49,-54],[-10,-54]],cream,dark,4);
      rect(c,-10,-81,35,6,copper);
    }else for(const i of [-1,0,1])sheaf(c,i*33,-36,53);
  }else if(id==='spire'){
    for(const d of sides)poly(c,[[d*37,-6],[d*65,-116],[d*47,-94],[d*13,-11]],slate,ink,4);
    pipe(c,-18,-154,36,142,slate,steel);
    for(let i=0;i<3;i++)oval(c,0,-95-i*20,53-i*9,13,null,cyan,4);
    gem(c,0,-155,10,23,mint);
  }else if(id==='trees'){
    for(const i of [-1,0,1]){
      const x=i*44,y=i?-70:-115;
      pane(c,x-6,y,12,-y-5,dark,brass);
      for(let j=0;j<5;j++)at(c,x,y,()=>{
        c.rotate(j*TAU/5);oval(c,0,-19,14,29,green,ink,2);rect(c,-1,-38,3,33,'#97bd6d');
      });
    }
  }else if(id==='pipe'){
    pipe(c,-51,-129,37,120,teal,steel);
    pane(c,-58,-118,110,37,teal,mint);
    oval(c,43,-99,27,24,slate,steel,5);
    line(c,[[43,-95],[55,-71],[62,-9]],cyan,11);
    cog(c,-33,-71,24,brass,slate);
  }else if(id==='panel'){
    for(const d of sides)pipe(c,d*49-11,-64,22,60,slate,steel);
    glass(c,-74,-129,148,91,'#25446a');
    for(let i=-2;i<3;i++)rect(c,i*25,-127,3,85,steel);
    rect(c,-72,-83,143,4,steel);
  }else{
    for(let i=-1;i<2;i++)sheaf(c,i*43,-4,i===0?122:id==='stacks'?87:63);
  }
}

const artists={
  [bay]:landingGear,[rift]:heavens,[bunker]:compound,[impact]:caves,[genus]:laboratory,
  [dandy]:lookout,[sleep]:medBay,[salvage]:freight,[facility]:defense,[asia]:irrigation
};
function threshold(c,world,open) {
  const [,face,,road,light,trim]=palettes[world],tint=open?trim:scarlet;
  for(const d of sides){
    const x=d*66;
    pane(c,x-14,-78,28,69,road,light);
    pane(c,x-17,-27,34,21,face,light);
    if(world===bay)jewel(c,x,-72,17,'#ff9947');
    else if(world===rift)star(c,x,-79,26,gold);
    else if(world===bunker)hazard(c,x-17,-79,34,12);
    else if(world===impact)gem(c,x,-82,15,32,amethyst);
    else if(world===genus)growth(c,x,-80,21,acid);
    else if(world===dandy)orbit(c,x,-79,21,.58,rose);
    else if(world===sleep)pane(c,x-17,-98,34,29,teal,mint);
    else if(world===salvage)cog(c,x,-81,20,brass,slate);
    else if(world===facility)lozenge(c,x,-78,18,29,cyan,white,3);
    else sprig(c,x,-67,44,gold,copper);
    jewel(c,x,-48,9,tint);
    if(open)rect(c,x-4,-35,8,7,trim);
  }
  if(open){
    for(const y of [-27,-9])line(c,[[-32,y],[0,y-11],[32,y]],trim,6);
  }else{
    if(world===rift||world===impact){
      striped(c,[[-56,-51],[0,-30],[56,-51]],9,world===rift?gold:violet,cream);
    }else if(world===asia){
      for(const y of [-50,-35])pane(c,-56,y,112,10,copper,peach);
    }else{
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
  for(let i=0;i<42;i++){
    const a=1.36*i+t*.7, wave=Math.sin(a);
    const x=65+i*193%1630+22*wave,y=1010-(i*87+t*(18+i%4*6))%930,r=5+3*Math.cos(a);
    if(world===bay){
      const dx=70+(i*279+t*(53+i%5*21))%1560,dy=60+i*113%930;
      line(c,[[dx,dy],[dx+5*r,dy-9]],'#ffd4a15f',3);
    }else if(world===rift) {
      flare(c,x,1100-y,r,i%4?cream:cyan);
      if(i%4===0)lozenge(c,x-10,y,r,r*1.6,'#a5e5fb54','#f4e3bf9e',1);
    }else if(world===bunker){
      rect(c,x,y,2,3,'#c7ce915f');
      if(i<11)oval(c,x,y,60+24*wave,27,'#67722f29');
    }else if(world===impact) {
      flare(c,x,y,r,i%4?mint:amethyst);
      if(i%5===1)oval(c,x,y,r+4,r+4,'#a058cb3d');
    }else if(world===genus){
      oval(c,x,y,r,r,'#deff3119','#e2f765af',1.8);
      oval(c,x-1,y-2,1.8,1.8,white);
    }else if(world===dandy){
      const px=62+(i*253+t*51)%1682;
      line(c,[[px,i*93%1042],[px-7*r,i*93%1042]],'#aee1ff73',2);
    }else if(world===sleep){
      rect(c,x,y,2,2,'#acfff8ac');
      if(i<11)oval(c,x,y,69+r*4,25,'#79d5f31a');
    }else if(world===salvage){
      rect(c,x,y,r*.54,3,'#ffcb87a0');
      if(i%4===1)flare(c,x,y,r,'#fad6a0ad');
    }else if(world===facility){
      rect(c,x,y,r,r,'#82fff871');
      rect(c,x,y+14,3,8,'#94fef971');
    }else{
      const px=80+(237*i+t*30)%1650,py=75+i*271%961+wave*11;
      oval(c,px,py,6,2,'#fff6b8ad');
      if(i%3===0)oval(c,px-8,py,9+r,5+r*.4,null,'#c1fff054',1.6);
    }
  }
  c.restore();
}

const district=(plan,brief,sprites)=>({plan,ground,air,prop,sprites,brief});
export default {
  [bay]:district(landing,
    'La piste d’Adoprixtoxis tangue entre les buttes roses et les aires d’atterrissage circulaires. Les voies de roulage convergent au double chevron sous la rampe de la navette. Le mât à trois feux et le radar se font face de chaque côté de la coque.',{
    ramp:'Rampe du vaisseau. Grande cale orange et ivoire, cockpit bleu à double vitre et ailerons inclinés. Six traverses d’acier scintillent sur une rampe qui s’évase vers le bas entre deux lignes orange.',
    radar:'Radar d’approche. Parabole bleu acier inclinée sur un piston orange, récepteur cyan devant le creux sombre et petit écran de diagnostic sur le socle.',
    lights:'Feux de piste. Trois lentilles alignées du rouge à l’ambre, sur fond d’acier ardoise et mât treillissé coiffé d’une casquette grise.',
    pass:'Barrière de piste. Bornes couronnées de deux verres orange bombés. Lisse rayée à disque rouge en travers si fermée, deux chevrons orange au sol si ouverte.',
    pad:'Aire latérale. Plateforme circulaire bleue cerclée de crème sur un bâti gris épais, grand H jaune au centre de l’ellipse.',
    case:'Mallette de pilotage. Coffre de métal bleu, deux sangles verticales acier et poignée noire en retrait sous le rebord du couvercle.',
    fuel:'Réserve de carburant. Trois fûts orange à rebord de métal clair, celui du milieu plus haut. Ombrer fortement les ouvertures ovales.',
    pack:'Coffret de secours. Large boîte orange à deux renforts gris, bandeau du couvercle saillant et mince fente de préhension sombre.',
    barrels:'Bidons de réserve. Trois cylindres épais de tôle ardoise à anneaux argentés. Deux récipients courts encadrent la grande cuve.',
    kiosk:'Guérite de piste. Deux vitres bleues sur paroi de métal, bandeau de toit orange à petits feux dorés et ruban de danger sous le guichet.',
    probe:'Balise de suivi. Mât triangulé orange, deux antennes grises en V et grosse sphère turquoise à la jonction sur un pied rectangulaire.',
    dish:'Récepteur de retour. Miroir ovale tourné vers la droite, armature argentée, bobine orange et petites lignes vertes sur écran sombre.',
    cargo:'Caisses de la soute. Deux caisses bleues sous une orange, faces en lattes soutenues par deux larges diagonales claires.',
    coil:'Bobine de récupération. Six anneaux elliptiques orange et pêche superposés autour d’un noyau d’acier bleu à attaches pâles.',
    wheel:'Roue du train. Gros pneu noir strié à moyeu denté orange, sur un chariot de maintenance bleu anthracite.',
    traffic:'Balises de circulation. Trois feux orange sur tiges, celui du centre plus haut. Les disposer sur une semelle bleue commune.'
  }),
  [rift]:district(celestial,
    'La Trame céleste relie des îlots étoilés par des ponts bleu lavande aux liserés dorés. Deux arcs concentriques se croisent au-dessus du vide. Suivre la branche du milieu pour atteindre la porte ailée, entre les prismes et la sphère armillaire.',{
    arch:'Porte d’or blanc. Arche ovale à quatre anneaux violets, six ailes d’ivoire et d’or. Surmonter les colonnes d’un cristal cyan et la clé de voûte d’une étoile à huit branches.',
    shards:'Prismes de lumière. Haute lame de cristal turquoise dans un bouquet de quatre prismes violets inclinés. Faire briller les facettes gauches.',
    orrery:'Sphère armillaire. Trois cercles d’or et d’ivoire enserrent un globe lavande portant une étoile blanche. Petit satellite au bord de chaque ellipse.',
    pass:'Fil des constellations. Deux potelets à étoile dorée. Lien d’or et médaillon rouge en travers si fermé, chevrons azur entre les astres si ouvert.',
    lily:'Lys célestes. Trois corolles cyan à six pétales en losange, cœur d’or et deux tiges obliques convergeant vers le pied.',
    shuttle:'Prisme d’or. Cristal élancé jaune miel entre quatre éclats bleus, deux points lumineux au-dessus des pans extérieurs.',
    dice:'Fragments de données. Décaler trois plaques en losange du bleu nuit à l’ivoire, bord d’or et petite étoile de couleur contrastée au centre.',
    calyx:'Calice violet. Fleur centrale lavande perchée au-dessus de deux petites corolles étoilées, fines tiges de métal doré.',
    spire:'Flèche de la Trame. Trois colonnes d’ivoire à bagues dorées. Cristal lavande au sommet de la colonne centrale et étoile à sa base.',
    cloud:'Nuage d’étoiles. Trois lobes ivoire ourlés d’or formant une arche basse. Poser une étoile violette sur chaque volume.',
    petal:'Pétales de l’aube. Trio de fleurs à six pointes rose vif et cœur d’or en relief, la plus haute au milieu.',
    tiles:'Dalles célestes. Trois tablettes à pointe d’or presque jointes, dos indigo et lavande, dessus ivoire étoilé.',
    seed:'Graine de lumière. Prisme bleu vertical serti dans une corolle géométrique mauve, halo cyan concentré sur la pointe.',
    sun:'Petit soleil. Orbe jaune brillant entouré de neuf rayons en losange. Étoile blanche au cœur et socle d’or en retrait.',
    stack:'Pile de mémoire. Trois losanges flottent à intervalles réguliers. Tranches dorées, faces indigo puis violette puis crème, trois étoiles centrales.'
  }),
  [bunker]:district(complex,
    'Le complexe de la bio-armée aligne ses façades vert olive et jaune derrière un parvis traversant. Les rails de livraison longent les caisses bleues et plongent dans deux ailes blindées reliées par le détour en contrebas.',{
    shield:'Porte du bunker. Masse trapézoïdale vert olive barrée de jaune, deux lourds panneaux blindés à boulons et verrou de bronze à lentille rouge au milieu.',
    sentry:'Mirador. Cabine à deux fenêtres bleues sur pieds treillissés et croisillons, toit plat jaune-vert, antenne rouge et bande de danger sur le rebord.',
    hangar:'Hangar est. Maçonnerie vert sombre à corniche jaune, large volet de métal à lames bleues entre deux témoins ambrés.',
    pass:'Barrage des deux ailes. Petits chevalets vert olive à hachures jaunes. Fermer par une barre à disque rouge ou dégager le sol aux chevrons jaunes en position ouverte.',
    ammo:'Coffre de ravitaillement. Coffret blindé bleu à deux sangles métalliques et bande de danger jaune sur l’avant.',
    belt:'Convoyeur de chargement. Quatre petites roues noires à moyeu doré sous un rebord jaune et noir sur châssis vert.',
    vent:'Aération du bunker. Six larges fentes horizontales noires en retrait sur une plaque olive au bord supérieur argenté.',
    truck:'Camion de livraison. Caisse verte cannelée et cabine à vitre bleutée à droite sur une paire de roues de caoutchouc.',
    signal:'Tour de signalisation. Trois feux verticaux sur un portique kaki à renforts en croix. Rehausser le feu rouge au milieu des deux jaunes.',
    power:'Cellules d’énergie. Trois colonnes de métal kaki à manchons couleur citron et bandes verticales jaune vif au centre.',
    blocks:'Caisses de campagne. Deux caisses bleues et une verte à renforts en croix, marquage de manutention jaune et noir.',
    engine:'Moteur de levage. Paire de roues dentées acier et laiton à moyeux sombres sur un bloc rectangulaire de métal vert.',
    boxes:'Caisses bleues. Pyramide de trois caisses à lattes de couleur bleu franc. Renforts croisés et bande de danger au premier plan.',
    barrier:'Barrage routier. Deux planches vertes à bandes de danger parallèles posées sur pieds en poutrelles de métal.',
    lights:'Feux de patrouille. Trois lampes à cage carrée sur de fines tiges d’acier. Lampe centrale jaune haute entre deux lampes rouges.'
  }),
  [impact]:district(crater,
    'La grotte du météore descend en spirale dans les strates ocre de l’Arizona. Les fentes irisées rayonnent depuis la cuvette d’impact. Trois petits bassins signalent les embranchements vers les aiguilles, le camp et l’échafaudage.',{
    meteor:'Météorite fendue. Deux moitiés de roche indigo aux pores mauves autour d’une fissure turquoise en zigzag. Éclat blanc dans la faille au-dessus d’une cuvette de lumière verte.',
    needles:'Aiguilles violettes. Éventail d’améthystes à grande lame centrale, deux blocs de grès roux contre le pied et reflets blancs sur les pointes.',
    scaffold:'Échafaudage des fouilles. Portique ocre avec deux renforts croisés, haute échelle à huit barreaux crème et lampe de chantier en haut à droite.',
    pass:'Passage des cristaux. Bornes coiffées de deux gemmes mauves. Cordon violet à disque rouge si fermé, chevrons turquoise entre les pierres si ouvert.',
    rock:'Éboulis de la grotte. Blocs de grès en deux rangs irréguliers. Dessus orangé clair, pans rouges et fissures courtes dans les faces.',
    layer:'Strates de grès. Trois bandes ocre clair légèrement brisées traversent un bloc large de roche stratifiée aux arêtes de cuivre.',
    geode:'Géode ouverte. Trois cristaux turquoise et violet jaillissent d’une cavité ovale sombre cernée de grès rouge.',
    spring:'Source de la grotte. Bassin bleu à trois rides vert menthe entre deux pierres de grès, rebord ocre éclairci au fond.',
    nest:'Creux irisé. Bouquet de sphères vertes et violettes à reflets nacrés dans une cuvette indigo à bourrelet de pierre rouille.',
    slag:'Corniche brûlée. Talus de blocs rouge brique à pans sombres barrés par trois filons ocre en relief.',
    sampler:'Sonde des fouilles. Mince tige métallique à gauche sous un support orange coudé, gros vérin gris et écran de lecture à traits cyan.',
    tarp:'Tente du camp. Toile brun orangé tendue sur des arceaux pêche, entrée sombre encadrée de deux pans repliés et courte bande claire sur les côtés.',
    slit:'Fissure lumineuse. Mince éclair vert menthe qui traverse des blocs de grès rouge du sommet jusqu’au pied du tas.',
    chip:'Éclat du météore. Grand cristal cyan flanqué de quatre aiguilles vert lagon entre deux pierres orangées à facettes.',
    beacon:'Balise des fouilles. Feu rond rouge auréolé de rose sur mât de laiton ajouré à trois croisillons et large pied d’acier.'
  }),
  [genus]:district(containment,
    'La cour de quarantaine du poste du Genus forme une boucle turquoise autour de la tente, du microscope et du tube éclairé. Les marquages vert citron découpent les abords rocheux de Glen Canyon en secteurs de surveillance.',{
    tent:'Tente de quarantaine. Toile turquoise sur arceaux blancs, deux lampes orange et panneau à trois pétales au-dessus d’une entrée noire à bande de danger.',
    lens:'Microscope géant. Tube blanc oblique à bague turquoise, bras d’acier coudé et vis de laiton. Éclat violet sur la platine.',
    sample:'Tube à spores. Capsule vitrée émeraude à deux montants argentés. Grappe vert acide et mauve en suspension sous un bandeau éclairé.',
    pass:'Barrière de quarantaine. Deux grappes de spores sur bornes vertes. Barre à hachures et médaillon rouge en fermeture, chevrons citron en ouverture.',
    spores:'Colonie de spores. Trois grappes de sphères vert citron et mauves à reflets blancs, deux petites bulles violettes en suspension.',
    supply:'Coffret de matériel. Caisse turquoise à couvercle saillant, deux brides en métal et poignée centrale sombre.',
    vault:'Cuve d’observation. Petite grappe rose isolée dans une grande vitre sombre à barres d’acier et base vert lagon.',
    radio:'Récepteur du laboratoire. Parabole en métal blanc sur mât turquoise et petit écran à quatre lignes citron.',
    warn:'Panneau d’alerte. Triangle d’or à gros point d’exclamation noir sur un poteau fin en acier gris.',
    mast:'Mât de surveillance. Trois traverses blanches de longueur décroissante sur une tour verte à signal rouge et moniteur de pied.',
    tanks:'Réservoirs du poste. Groupe de trois fûts bleu canard à anneaux menthe, fût central plus haut.',
    bud:'Bourgeon rose. Sphères magenta et violettes en trois amas brillants surmontés de bulles irisées.',
    eggs:'Perles du canyon. Grappe basse à grosse perle menthe centrale et anneau de billes violettes luisantes.',
    separator:'Plateau tournant. Huit voyants verts et mauves alternés sur un disque d’acier ovale et boîte de commande turquoise.',
    records:'Registre de surveillance. Grand écran rectangulaire à barres vert citron et clavier à touches orange et crème.',
    trunk:'Malle d’urgence. Coffre orange vif à deux traverses d’acier, couvercle clair et poignée noire en retrait.'
  }),
  [dandy]:district(panorama,
    'La passerelle du Jim Dandy déroule un ruban d’acier en surplomb des cités minières. Les baies extérieures se courbent sous l’horizon bleu du hublot panoramique. Les témoins rouges guident vers le gyroscope et la lunette.',{
    port:'Hublot panoramique. Double anneau de métal bleu, deux verrous rouges et clavier au seuil. Dans la vitre, ombre anguleuse d’une cité minière sur la courbe bleue de la Terre.',
    gyro:'Gyroscope rouge. Deux orbites rouges croisées et sphère centrale dans un grand arceau d’acier vertical à pied bleu nuit.',
    lens:'Lunette du pont. Tube d’acier oblique à bande rouge et large objectif cyan sur trépied bleu à articulation écarlate.',
    pass:'Verrou du ruban. Deux anneaux rouges inclinés sur bornes bleues. Fermer par une barre à disque rouge ou ouvrir sur deux flèches corail.',
    fan:'Rotor de ventilation. Carter bleu à grande roue crantée en acier et six branches sur un fond de métal noir.',
    fins:'Ailettes de stabilisation. Trois lames de métal bleu inclinées, plus haute au centre avec témoin rouge vertical.',
    tube:'Cylindres de pression. Deux fûts courts et un haut bleu nuit aux cols ovales et bagues de métal blanc.',
    sun:'Modèle solaire. Globe doré à étoile blanche traversé par une orbite oblique au-dessus d’une console bleu sombre.',
    rack:'Grille de protection. Quatre lamelles horizontales sombres devant un rotor denté d’acier sur une plaque bleue.',
    mast:'Mât de transmission. Trois flèches bleu ardoise à pointes claires, ligne rouge sur la lame du milieu et témoins blancs.',
    flux:'Mesureur de flux. Deux anneaux turquoise en rotation apparente autour d’un noyau cyan dans un cadre circulaire d’acier.',
    cables:'Bobines de câble. Cinq boucles de câble superposées, alternance de gaines rouges et argentées sur fond noir.',
    screen:'Écran de navigation. Moniteur acier à vitre bleu nuit, traits de lecture rouges et voyant en bas à droite.',
    void:'Sphère sombre. Orbe couleur encre à large reflet ivoire et anneau rouge oblique sur un socle bleu.',
    frame:'Portique du pont. Montants ajourés en acier bleu sous une poutre plate, viseur rouge au milieu de la traverse.',
    gas:'Réservoirs de gaz. Trois cylindres bleu azur en éventail à cerclage blanc et ouvertures elliptiques d’ombre.'
  }),
  [sleep]:district(hibernation,
    'Les trois capsules vides de l’hibernatorium font face à une coursive en fer à cheval. Une voie centrale éclairée de bleu relie les chambres isolées du Nemesis. Les gaines disparaissent sous le sol près des alarmes.',{
    pods:'Capsules d’hibernation. Trois cuves oblongues à coque argentée et verrière turquoise vide. Écarter les deux cuves latérales plus courtes et placer un témoin rouge au centre.',
    lock:'Sas octogonal. Deux portes d’acier bleu à petits voyants rouges entourées de lignes cyan. Signal d’alarme rouge au-dessus du seuil.',
    vitals:'Moniteur cardiaque. Tracé cyan à pics nets devant une grille de verre sombre. Témoin rouge à droite et pied de métal strié.',
    pass:'Barrière de secours. Bornes marines à capsule turquoise. Traverse rayée à signal rouge si fermée, chevrons de lumière froide si ouverte.',
    pump:'Pompe de refroidissement. Trois pistons d’acier bleui et volant rouge à dents carrées au milieu de la cuve.',
    box:'Caisse de secours. Mallette courte d’acier bleuté, brides sombres et étroite poignée noire sous le rebord clair.',
    glass:'Cartouches de verre. Trois fenêtres à liquide vert encadrées de bagues métalliques, cœur central plus lumineux.',
    vents:'Grille d’admission. Plaque horizontale bleu ardoise, six rangs de fentes sombres et bord supérieur argenté.',
    lamp:'Batterie d’alarmes. Trois feux rouges à cage carrée sur tiges, celui du milieu plus haut sur embase d’acier.',
    nest:'Évent envahi. Réseau de filaments mauves et verts sur une grille d’acier, trois renflements luisants à la base.',
    duct:'Conduit d’évacuation. Haut caisson de métal bleui à six lamelles d’ombre et montants éclaircis.',
    cabinet:'Armoire médicale. Coffre vertical à doubles sangles métalliques et quatre repères de verre vert pâle.',
    screen:'Écran des alarmes. Moniteur gris à lignes de signal rouges sur fond bleu noir, voyant inférieur écarlate.',
    canister:'Réserves de liquide. Trois fûts d’acier à renforts gris clair avec cylindre central surélevé.',
    tubes:'Tubes de secours. Triplet de tubes vitrés vert lagon à têtes et pieds rectangulaires en métal gris.',
    foam:'Résidu organique. Trois masses vert sombre et violettes d’où sortent des filaments irréguliers aux contours noirs.'
  }),
  [salvage]:district(warehouse,
    'L’allée de récupération slalome entre palettes, rayonnages et baies de pesée. Au centre, la zone des objets fragiles abrite le chariot de verres entre le grand vase et la balance à cadran.',{
    trolley:'Chariot de verres. Panier d’acier jaune à poignée haute et deux roulettes noires. Faire dépasser du rebord des bouteilles rose, turquoise et violette protégées par des barreaux.',
    vase:'Vase en céramique. Panse bleu profond, deux anses dorées et losange central sur une tablette d’acier. Deux reflets en étoile sur les anses.',
    scale:'Balance de pesée. Grand cadran ivoire à aiguille rouge orientée à droite, plateau ovale argenté et base rayée de jaune.',
    pass:'Barrière de manutention. Deux pignons de cuivre au sommet de bornes brunes. Lisse striée à disque rouge si fermée, chevrons dorés si ouverte.',
    shelf:'Étagère de flacons. Deux tablettes de bois roux portant chacune trois bouteilles de verre coloré à petite étiquette crème.',
    lamp:'Lampe sur pied. Large abat-jour écarlate à intérieur lumineux sous une lueur jaune, pied de laiton sur socle brun.',
    crate:'Caisses d’emballage. Deux caisses brunes et une couleur miel à couvercles de lattes renforcés en diagonale.',
    globe:'Globe de bureau. Sphère turquoise à deux méridiens d’or et grand cercle incliné en cuivre sur pied d’acajou.',
    pulley:'Palan de manutention. Haute potence métallique, traverse jaune et poulie dentée d’où pend un crochet noir.',
    goblet:'Coupe dorée. Grand calice à lèvre ovale et joyau rouge sur un pied de cuivre à base brune.',
    gauge:'Jauge de charge. Cadran clair à onze repères noirs et aiguille rouge tournée à gauche, sur tige grise.',
    boxes:'Caisses de stockage. Trois coffres à raidisseurs croisés, celui du sommet gris acier sur deux unités cuivrées.',
    clock:'Pendule de table. Cadran rond ivoire à aiguilles rouge et noire dans un boîtier de bois verni.',
    pallet:'Palettes empilées. Trois rangs de planches brunes aux arêtes blondes, séparés par des tasseaux foncés.',
    bin:'Bac de collecte. Fût gris à ouverture ovale sombre, cerclé de métal et barré d’un ruban jaune et noir.'
  }),
  [facility]:district(approach,
    'La voie de The Gate distribue deux chicanes orthogonales devant le mur de la Facility. Les liaisons turquoise entre les disques encastrés mènent du noyau à la tour à faisceaux sur un sol alvéolé.',{
    wall:'Mur de la Facility. Deux contreforts de céramique blanche veinés de lumière turquoise encadrent une grille de sept faisceaux. Cristal bleu suspendu au milieu du linteau.',
    core:'Noyau d’oxygène. Grand diamant cyan en suspension sur une base d’acier marin, deux pointes de céramique divergentes et orbite turquoise.',
    beam:'Tour à faisceaux. Trois barres bleu nuit percées de fentes lumineuses cyan de hauteurs différentes, collier blanc à cristal.',
    pass:'Verrou du mur. Potelets à losanges cyan. Traverse de sécurité à disque rouge en position fermée, double flèche lumineuse en position ouverte.',
    pillar:'Pilier extérieur. Haute flèche blanche à lame centrale turquoise encadrée de deux ailettes courtes.',
    panels:'Panneaux de réserve. Trois panneaux de céramique blanche et turquoise superposés à longue rainure horizontale sombre.',
    unit:'Module auxiliaire. Boîtier bleu nuit à voyant doré et disque cyan cerclé de blanc sur le devant.',
    duct:'Entrée d’air. Caisson bleu profond à six fentes noires parallèles éclaircies sur le chant supérieur.',
    light:'Tour de balisage. Faisceaux d’or verticaux dans trois cadres rectangulaires, cristal au pied et support de métal clair.',
    generator:'Générateur de la Porte. Grand cadran circulaire à huit marques lumineuses cyan et étoile centrale sur fond bleu nuit.',
    tiles:'Segments de sol. Deux dalles blanches à longues fentes sombres enserrent une dalle intermédiaire turquoise.',
    crystal:'Cristal de relais. Prisme violet flottant entre deux pinces blanches à liseré vert, anneau oblique et halo bleu.',
    block:'Bloc de réserve. Coffre bleu renforcé de deux bandes de céramique et serti d’un losange lumineux bleu.',
    oxygen:'Réserve d’oxygène. Trois cylindres à hublots turquoise verticaux sur un socle de céramique blanche.',
    fins:'Ailettes de refroidissement. Trois lames blanches presque égales à bandes lumineuses enchâssées dans le métal bleu.'
  }),
  [asia]:district(paddies,
    'Les digues de New Asia séparent des parcelles inondées où alternent reflets du ciel et rangs de riz. Les passerelles de planches rejoignent la vanne entre la maison sur pilotis et la roue d’irrigation.',{
    weir:'Vanne des cultures. Quatre traverses de bois sous une roue dentée en bronze, deux balises turquoise sur les montants et filets d’eau au pied.',
    house:'Maison sur pilotis. Façade de lattes à deux fenêtres allumées sur quatre pieux bruns. Doubler le toit vert à rives recourbées et placer une antenne bleue.',
    mill:'Roue d’irrigation. Grande roue de bambou à douze rayons et godets turquoise, moyeu de laiton à voyant cyan sur un chevalet de bois.',
    pass:'Barrière des cultures. Épis dorés sur deux piquets. Fermer par deux lattes rousses à signal rouge ou laisser deux flèches crème au sol si ouverte.',
    bundles:'Gerbes de riz. Grande gerbe centrale entre deux plus petites, pailles blondes liées de bandes cuivrées et grains dorés.',
    reed:'Roseaux du canal. Cinq bouquets de lames vert clair de tailles décroissantes sur les côtés, épis couleur paille.',
    raft:'Radeau de récolte. Barque plate aux bords relevés couleur miel transportant trois petites gerbes de céréales.',
    panel:'Panneau solaire. Grille d’acier argenté sur grande vitre bleu marine à reflet oblique, deux montants courts.',
    spire:'Flèche de transmission. Haut mât d’acier sur étais inclinés, trois anneaux cyan et pointe cristalline menthe.',
    trees:'Bouquet de palmiers. Trois troncs bruns de hauteurs différentes coiffés de cinq palmes vertes à nervure claire.',
    pipe:'Pompe du canal. Conduite turquoise coudée à roue de laiton et bouche ronde laissant échapper une coulée bleue à droite.',
    skiff:'Barque à voile. Coque de bois aux étraves hautes et voile triangulaire écrue barrée d’une large bande de cuivre.',
    sprouts:'Jeunes pousses. Cinq touffes en éventail aux feuilles jaune-vert bordées de vert sombre, plus hautes au centre.',
    hut:'Abri des champs. Petite construction de planches portée par quatre pilotis, unique fenêtre éclairée sous un toit de tuiles vertes.',
    stacks:'Récolte liée. Trois bouquets serrés de paille aux épis dorés, deux bottes latérales un peu plus basses.'
  })
};
