import { TAU, cream, gold, ink, rect, line, poly, oval, glow, floor, at, stone, windowPane } from './mosaicFacadeBrushes.js';
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';

const studio='How to Make a Monster', paris='Indila', pit='Korn', rain='Lady Gaga', moon='Lil Nas X';
const desert='Linkin Park', law='MagiC JacK', palace='Michael Jackson', club='Moonwalker', nice='Noelle Perna';
const tower=(id,...base)=>block(id,'tower',...base);
const low=(id,...base)=>block(id,'plinth',...base);
const gate=(x,y,w)=>block('pass','gate',x,y,w,42);
const course=(id,...legs)=>run(...STREET_ROUTES[id].slice(3),...legs);

// Four cameras surround the calibration floor. The tracking rail makes
// a full circuit, including the service gap between the two north rigs.
function capture(){
  const track=[[120,231],[325,91],[561,91],[684,214],[1023,214],[1170,67],[1479,67],[1654,242],[1740,242]];
  return {
    landmarks:[
      tower('rack',217,433,165,169),low('left',486,454,126,133),
      tower('lens',828,449,194,149),low('right',1166,454,127,124),
      tower('wall',1512,422,310,149),low('reel',842,88,198,98),
      low('crane',245,665,211,95),low('battery',1447,652,82,106),
      gate(1557,652,127),low('lamp',1670,652,91,112),
      low('desk',322,924,329,118),low('rear',642,922,128,134),
      low('slate',1089,918,195,112),low('leads',1391,911,174,113)
    ],
    flow:course(studio,track[1],track[3],track[4],track[5],track[7]),
    sites:[site('A',325,91,'Régie des caméras','Camera control'),site('B',642,1040,'Sortie du studio','Studio exit')],
    paths:[
      path('rail',68,...track),
      path('wall',58,[120,231],[69,336],[69,944],[165,1040],[1740,1040],[1740,242]),
      path('annulus',83,[349,424],[435,324],[638,286],[1056,286],[1272,362],[1272,492],[1364,616],[1302,744],[1144,814],[531,814],[400,712],[400,591],[349,508],[349,424]),
      path('inner',64,[400,591],[600,548],[1090,548],[1364,616]),
      path('ram',57,[684,214],[638,286],[625,410],[600,548],[531,814],[531,1040]),
      path('console',73,[1023,214],[1056,286],[1022,431],[1090,548],[1144,814],[1247,859],[1247,1040]),
      path('bay',60,[69,553],[400,591],[840,646],[1302,744],[1557,744],[1740,744]),
      path('axis',65,[840,646],[841,1040]),
      path('lights',58,[1272,492],[1348,549],[1740,549]),
      path('lock',64,[1557,549],[1557,1040]),
      path('office',61,[69,781],[531,814])
    ]
  };
}

function storm(){
  const boulevard=[[143,242],[281,242],[487,70],[814,228],[1090,78],[1390,253],[1645,91],[1740,242]];
  const star=[857,677];
  return {
    landmarks:[
      tower('arch',240,410,228,168),tower('kiosk',506,448,148,121),
      tower('corner',862,436,330,152),low('lamp',1171,374,60,74),
      tower('balcony',1511,427,318,179),low('grate',163,641,80,88),
      gate(275,647,136),low('paper',390,661,77,91),
      low('chestnut',1551,653,187,154),low('bench',293,916,231,96),
      low('metro',611,921,202,105),low('stand',1109,909,143,125),
      low('cab',1413,921,229,109),low('lamp-east',1602,908,58,77)
    ],
    flow:course(paris,boulevard[1],boulevard[2],boulevard[3],boulevard[5],boulevard[6]),
    sites:[site('A',487,70,'Faubourg des journaux','Newsstand quarter'),site('B',1740,811,'Avaloir de la Seine','Seine drain')],
    paths:[
      path('high',63,...boulevard),
      path('quay',84,[143,242],[66,297],[66,938],[164,1040],[1740,1040],[1740,242]),
      path('avenue',114,[66,548],[380,548],star,[1320,811],[1740,811]),
      path('bank',87,[66,792],[333,792],star,[1310,552],[1740,552]),
      path('point',72,[487,70],[651,209],[639,521],star,[966,787],[966,1040]),
      path('breeze',82,[1390,253],[1255,308],[1255,452],[1099,525],star,[807,804],[807,1040]),
      path('market',64,[281,242],[380,287],[380,548],[275,548],[275,792]),
      path('bridge',70,[380,287],[882,291],[1255,308]),
      path('tram',56,[333,792],[451,831],[451,1040]),
      path('rain',65,[1310,552],[1362,691],[1320,811],[1252,844],[1252,1040]),
      path('storm',54,[1362,691],star,[577,673],[380,548])
    ]
  };
}

function playground(){
  const fence=[[132,270],[298,98],[513,78],[708,167],[911,256],[1170,138],[1348,80],[1538,110],[1740,245]];
  return {
    landmarks:[
      low('tyre',215,466,138,109),tower('swing',492,424,193,149),
      low('pit',878,431,378,151),tower('slide',1205,447,142,146),
      tower('tree',1520,433,206,149),low('bucket',818,78,115,74),
      low('round',249,648,200,112),low('post',1467,667,69,108),
      gate(1562,670,114),low('wire',1668,661,91,99),
      low('rocker',365,920,356,94),low('ball',694,909,83,77),
      low('sandbox',1159,921,258,94),low('trike',1465,905,145,124)
    ],
    flow:course(pit,fence[1],fence[3],fence[4],fence[6],fence[7]),
    sites:[site('A',513,78,'Angle du préau','Shelter corner'),site('B',686,1040,'Porte des craies','Chalk gate')],
    paths:[
      path('fence',65,...fence),
      path('edge',60,[132,270],[69,448],[72,887],[202,1040],[1740,1040],[1740,245]),
      path('west',70,[911,256],[658,256],[348,312],[111,377],[92,633],[154,775],[425,823],[669,794],[811,669],[654,538],[658,256]),
      path('east',75,[911,256],[1344,285],[1589,299],[1723,414],[1693,562],[1480,569],[1308,612],[1256,755],[1059,829],[817,765],[811,669],[1093,551],[1093,307]),
      path('chalk',62,[92,633],[113,565],[427,565],[654,538],[881,569],[1093,551],[1308,612]),
      path('hop',84,[881,569],[811,669],[817,765],[877,861],[877,1040]),
      path('slide',56,[348,312],[326,476],[427,565],[451,674],[425,823]),
      path('tyres',64,[451,674],[811,669],[1308,612]),
      path('cut',71,[1562,566],[1562,788],[1740,788]),
      path('return',61,[1256,755],[1562,788],[1617,894],[1617,1040]),
      path('sand',55,[669,794],[581,904],[581,1040]),
      path('net',55,[1344,285],[1368,453],[1308,612])
    ]
  };
}

function chromatica(){
  const tiers=[[110,245],[318,245],[459,104],[667,104],[856,244],[1039,104],[1256,104],[1397,245],[1740,245]];
  return {
    landmarks:[
      tower('spire',246,422,237,182),low('harp',463,431,125,155),
      tower('crystal',851,436,322,151),low('harp-east',1213,438,118,147),
      tower('spire-east',1514,431,251,152),low('gong',856,76,108,111),
      low('drain',161,637,73,136),gate(273,645,133),low('pipe',391,654,94,152),
      low('stage',1546,658,249,153),low('steps',291,925,263,112),
      low('orb',621,905,159,137),low('orb-east',1127,905,159,137),
      low('steps-east',1465,912,285,112)
    ],
    flow:course(rain,tiers[1],tiers[2],tiers[4],tiers[6],tiers[7]),
    sites:[site('A',856,244,'Balcon du cristal','Crystal balcony'),site('B',856,1040,'Bouche du bassin','Pool outlet')],
    paths:[
      path('tiers',70,...tiers),
      path('arcade',66,[110,245],[67,321],[67,933],[171,1040],[1740,1040],[1740,245]),
      path('west',98,[667,104],[603,247],[603,568],[856,773],[1110,568],[1110,247],[1039,104]),
      path('sky',75,[318,245],[603,247],[856,244],[1110,247],[1397,245]),
      path('upper',71,[67,548],[375,548],[603,568],[856,637],[1110,568],[1414,548],[1740,548]),
      path('lower',76,[67,788],[497,788],[856,637],[1273,788],[1740,788]),
      path('basin',65,[603,568],[497,788],[856,773],[1273,788],[1110,568]),
      path('key',67,[273,548],[273,788]),
      path('club',99,[856,637],[856,1040]),
      path('back',59,[497,788],[477,1040]),
      path('rear',59,[1273,788],[1273,1040]),
      path('pipe',57,[1414,548],[1331,512],[1331,245])
    ]
  };
}

function montero(){
  const clouds=[[119,246],[302,103],[656,103],[656,230],[971,230],[1098,103],[1460,103],[1595,238],[1740,238]];
  return {
    landmarks:[
      tower('cupola',300,420,277,174),tower('wing',657,445,110,147),
      tower('sun',864,436,269,164),tower('wing-east',1069,446,109,141),
      tower('throne',1498,447,292,146),low('halo',880,85,157,86),
      low('mist',308,659,261,123),low('bowl',1459,663,93,125),
      gate(1570,659,124),low('spike',1675,670,82,133),
      low('column',223,924,122,110),low('coal',639,904,164,132),
      tower('abyss',1091,918,208,112),low('altar',1478,905,226,124)
    ],
    flow:course(moon,clouds[1],clouds[2],clouds[4],clouds[5],clouds[7]),
    sites:[site('A',1098,103,'Porte du ciel','Heaven’s gate'),site('B',1091,1040,'Reflet des braises','Ember reflection')],
    paths:[
      path('cloud',71,...clouds),
      path('rim',69,[119,246],[89,284],[89,961],[174,1040],[1740,1040],[1740,238]),
      path('head',63,[302,103],[302,271],[528,271],[656,230],[971,230],[1248,271],[1595,238]),
      path('hall',104,[89,557],[528,557],[851,583],[1248,557],[1740,557]),
      path('ramp',93,[528,271],[528,817]),
      path('ramp-east',93,[1248,271],[1248,817]),
      path('mist',86,[89,794],[528,817],[851,737],[1248,817],[1740,794]),
      path('mirror',70,[528,557],[851,737],[1248,557]),
      path('cross',60,[851,583],[851,1040]),
      path('chain',63,[1570,557],[1570,809]),
      path('lava',66,[528,817],[429,912],[429,1040]),
      path('shade',66,[1248,817],[1292,896],[1292,1040])
    ]
  };
}

// Three strata of alluvium. The two forks rejoin just before the gorge.
function dryBeds(){
  const dunes=[[145,263],[278,152],[531,71],[829,243],[1013,191],[1204,62],[1466,142],[1740,263]];
  return {
    landmarks:[
      tower('teeth',208,423,162,165),low('shale',512,432,160,103),
      tower('monument',882,431,306,147),low('tablet',1176,431,108,159),
      tower('arch',1531,440,231,141),low('stack',796,72,177,76),
      low('anchor',142,645,71,122),gate(262,641,145),low('slab',400,657,126,126),
      low('bone',1566,668,255,124),low('rock',263,902,172,140),
      low('fissure',646,912,235,130),low('stump',1114,913,141,107),
      low('cliff',1475,916,205,98)
    ],
    flow:course(desert,dunes[1],dunes[2],dunes[3],dunes[5],dunes[6]),
    sites:[site('A',531,71,'Échine du désert','Desert spine'),site('B',1740,806,'Delta de craie','Chalk delta')],
    paths:[
      path('drift',79,...dunes),
      path('rim',55,[145,263],[65,384],[65,873],[155,1040],[1740,1040],[1740,263]),
      path('wadi',93,[278,152],[363,302],[337,470],[475,569],[772,637],[1012,742],[1323,806],[1740,806]),
      path('meander',76,[829,243],[683,313],[693,446],[605,574],[535,705],[375,804],[434,959],[492,1040]),
      path('fan',86,[1466,142],[1265,348],[1338,478],[1168,581],[772,637],[866,835],[993,1040]),
      path('seam',63,[65,551],[296,551],[475,569],[605,574],[851,568],[1168,581],[1412,561],[1740,561]),
      path('ford',57,[262,551],[262,774],[375,804],[702,811],[1012,742]),
      path('dried',51,[535,705],[772,637]),
      path('shale',61,[1323,806],[1232,913],[1318,1040]),
      path('crest',54,[363,302],[683,313],[1045,274],[1265,274],[1265,348])
    ]
  };
}

function courtroom(){
  const gallery=[[110,245],[110,108],[456,108],[456,261],[769,261],[769,108],[1220,108],[1220,245],[1740,245]];
  return {
    landmarks:[
      tower('jury',309,424,370,179),tower('stand',820,438,335,174),
      tower('gallery',1169,429,187,129),low('rostrum',1517,421,282,181),
      low('box',602,98,126,105),low('hour',1467,93,151,76),
      low('seats',237,648,200,110),low('files',1452,665,88,115),
      gate(1562,656,118),low('bell',1670,658,88,132),
      low('bills',309,925,232,121),low('files-west',713,902,114,129),
      low('aisle',1158,927,275,104),low('bar',1473,909,244,99)
    ],
    flow:course(law,gallery[2],gallery[3],gallery[4],gallery[6],gallery[7]),
    sites:[site('A',110,108,'Greffe des minutes','Hearing records'),site('B',1562,1040,'Sortie du public','Public exit')],
    paths:[
      path('records',67,...gallery),
      path('court',67,[110,245],[70,245],[70,1040],[1740,1040],[1740,245]),
      path('tribune',72,[456,261],[572,261],[572,572],[1041,572],[1041,245],[1220,245]),
      path('gavel',101,[70,572],[1740,572]),
      path('gallery',62,[1329,245],[1344,343],[1344,532],[1295,572]),
      path('main',95,[820,572],[820,1040]),
      path('fore',64,[70,777],[456,777],[456,572]),
      path('public',80,[456,1040],[456,777],[1041,777],[1278,819],[1740,819]),
      path('oath',63,[572,572],[660,676],[983,676],[1041,572]),
      path('jury',54,[1041,777],[1041,572]),
      path('door',64,[1562,572],[1562,819]),
      path('stairs',56,[1295,572],[1278,819],[1328,862],[1328,1040])
    ]
  };
}

function theater(){
  const alley=[[104,245],[246,110],[595,110],[729,245],[1042,245],[1224,83],[1574,83],[1740,245]];
  return {
    landmarks:[
      tower('poster',231,435,131,144),tower('marquee',550,433,353,163),
      low('tickets',862,450,125,133),tower('iron',1153,432,221,143),
      tower('yew',1523,425,246,177),low('projector',898,83,133,98),
      low('urn',148,636,70,95),gate(266,649,153),low('stall',406,646,120,125),
      low('coffin',1540,668,228,147),low('coupe',294,916,332,123),
      low('lantern',698,911,84,126),low('slates',1143,919,241,123),
      low('row',1469,916,194,88)
    ],
    flow:course(palace,alley[1],alley[2],alley[4],alley[5],alley[6]),
    sites:[site('A',1574,83,'Loge de projection','Projection booth'),site('B',698,1040,'Impasse des loges','Dressing room alley')],
    paths:[
      path('back',59,...alley),
      path('service',70,[104,245],[62,371],[62,942],[129,1040],[1740,1040],[1740,245]),
      path('covered',106,[62,557],[570,557],[792,626],[1015,626],[1172,557],[1740,557]),
      path('awning',58,[246,110],[246,290],[729,245],[782,303],[782,550],[792,626]),
      path('arch',63,[1042,245],[1357,275],[1357,541],[1172,557]),
      path('iron',68,[1042,245],[966,342],[966,526],[1015,626]),
      path('gate',78,[266,557],[266,766],[62,766]),
      path('lot',96,[266,766],[627,766],[792,731],[1197,805],[1740,805]),
      path('stalls',62,[570,557],[627,766],[562,901],[562,1040]),
      path('exit',78,[792,626],[792,731],[859,817],[859,1040]),
      path('crypt',63,[1172,557],[1364,638],[1197,805],[1333,837],[1333,922],[1333,1040])
    ]
  };
}

function speakeasy(){
  const balcony=[[99,247],[338,247],[513,78],[736,78],[910,236],[1091,78],[1341,78],[1512,247],[1740,247]];
  return {
    landmarks:[
      tower('lounge',255,444,250,156),tower('bar',689,434,381,172),
      tower('brass',1136,429,256,158),tower('stage',1540,424,278,189),
      low('globe',921,79,148,88),low('velvet',262,658,249,125),
      low('tray',1459,663,96,116),gate(1570,650,119),low('glass',1671,653,76,103),
      low('piano',316,916,275,127),low('drum',670,913,136,135),
      low('booth',1142,921,296,104),low('table',1469,913,139,112)
    ],
    flow:course(club,balcony[1],balcony[2],balcony[4],balcony[6],balcony[7]),
    sites:[site('A',338,247,'Balcon des musiciens','Band balcony'),site('B',1740,777,'Vestiaire du club','Club cloakroom')],
    paths:[
      path('gallery',64,...balcony),
      path('loop',68,[99,247],[65,310],[65,929],[178,1040],[1740,1040],[1740,247]),
      path('dancefloor',84,[65,565],[1740,565]),
      path('booth',73,[65,790],[489,790],[679,830],[1030,830],[1223,790],[1740,790]),
      path('bar',58,[338,247],[437,281],[437,565],[489,790],[529,1040]),
      path('fan',61,[437,281],[910,236],[1340,281],[1512,247]),
      path('brass',59,[910,236],[943,318],[943,565]),
      path('backstage',63,[1340,281],[1340,565],[1340,790],[1340,1040]),
      path('door',63,[1570,565],[1570,790]),
      path('steps',76,[489,790],[679,565],[950,790],[1223,565]),
      path('slide',72,[489,565],[679,790],[950,565],[1223,790]),
      path('rear',66,[855,790],[855,1040])
    ]
  };
}

function terrace(){
  const passage=[[107,245],[257,92],[506,92],[579,233],[825,233],[996,114],[1306,114],[1517,260],[1740,245]];
  return {
    landmarks:[
      tower('hotel',257,428,270,173),tower('cafe',695,432,315,173),
      tower('mic',1105,444,335,154),tower('shutters',1529,428,288,171),
      low('guitar',781,84,115,95),low('speaker',152,646,81,132),
      gate(266,650,137),low('amp',395,662,114,117),low('olive',1545,652,203,134),
      low('delivery',278,911,270,121),low('chair',608,924,137,123),
      low('shade',1116,915,230,123),low('chair-east',1451,915,137,115)
    ],
    flow:course(nice,passage[1],passage[3],passage[4],passage[6],passage[7]),
    sites:[site('A',107,245,'Rue des volets bleus','Blue shutter lane'),site('B',1116,1040,'Sortie des parasols','Parasol exit')],
    paths:[
      path('passage',57,...passage),
      path('alleys',62,[107,245],[58,332],[58,930],[162,1040],[1740,1040],[1740,245]),
      path('bar',88,[58,551],[465,551],[643,596],[886,562],[1160,587],[1400,551],[1740,551]),
      path('stage',68,[825,233],[911,296],[898,459],[886,562],[1048,748],[1006,802]),
      path('rear',53,[257,92],[454,258],[579,233],[886,263],[1354,290],[1517,260]),
      path('shade',64,[454,258],[465,551],[566,754],[472,866],[472,1040]),
      path('trucks',59,[266,551],[266,769],[58,769]),
      path('terrace',95,[266,769],[566,754],[795,706],[1006,802],[1332,773],[1740,773]),
      path('shutter',65,[1354,290],[1332,529],[1400,551],[1332,773],[1290,887],[1290,1040]),
      path('aisle',65,[643,596],[795,706],[773,903],[773,1040]),
      path('back',59,[1160,587],[1048,748],[1332,773])
    ]
  };
}

// Pavement, road surface, outer edge, trim and paint for each city.
const palette={
  [studio]:['#142636','#30445b','#111825','#54788d','#6eeac3'],
  [paris]:['#66738c','#464a62','#293149','#aea691','#c9beb0'],
  [pit]:['#99633b','#c39152','#5f3b2b','#a67840','#f1e4b7'],
  [rain]:['#31285c','#53397d','#241539','#ca549f','#63e5f5'],
  [moon]:['#cfbca9','#e5d6b7','#847066','#e8af50','#ae7645'],
  [desert]:['#c39060','#af7649','#94613a','#eab579','#f3c38c'],
  [law]:['#80543c','#7a303e','#321c2b','#ca8f55','#f3b758'],
  [palace]:['#442e59','#343152','#201e3c','#71618c','#fcdf98'],
  [club]:['#311f3c','#5f3241','#1c1729','#b3784d','#ffcb86'],
  [nice]:['#cd8164','#e4bc88','#89574c','#fcd197','#f3e0af']
};
const white='#fff9dc',aqua='#62eadc',red='#f15254',steel='#65748b';
const night='#141528',pink='#ff5ba7',green='#7bf4ab',bronze='#ac7845';
function dashed(c,points,tint,width,on,off){
  c.setLineDash([on,off]);line(c,points,tint,width);c.setLineDash([]);
}
function diamond(c,x,y,w,h,tint,edge){
  poly(c,[[x,y-h],[x+w,y],[x,y+h],[x-w,y]],tint,edge);
}
function star(c,x,y,r,tint,edge=ink,spokes=5){
  const ends=[];
  for(let i=0;i<spokes*2;i++){
    const a=TAU*i/(spokes*2),d=r*(i%2?.46:1);
    ends.push([x+d*Math.sin(a),y-d*Math.cos(a)]);
  }
  poly(c,ends,tint,edge);
}
function flatTiles(c,w,h,shade,offset=0){
  for(let y=-FOOT;y<1100;y+=h){
    rect(c,0,y,1810,2,shade);
    for(let x=(y+FOOT)%(h*2)?offset:0;x<1810;x+=w)rect(c,x,y,2,h,shade);
  }
}
function hazard(c,x,y,w,h){
  floor(c,x,y,w,h,night);
  for(let i=h;i<w-8;i+=h+9){
    poly(c,[[x+i,y],[x+i+8,y],[x+i+8-h,y+h],[x+i-h,y+h]],gold,null);
  }
}
function floorTexture(c,u){
  if(u===studio){
    flatTiles(c,108,76,'#080e20');
    for(let x=0;x<1810;x+=108)for(let y=-FOOT;y<1100;y+=76){
      rect(c,x+3,y+3,103,2,'#345367');
      for(const d of [6,98])rect(c,x+d,y+66,4,4,'#537489');
      if((x+y)%11===0)for(let i=0;i<5;i++)rect(c,x+17,y+14+i*10,74,5,'#060f20');
    }
    for(const [x,y,t] of [[311,372,aqua],[975,64,red],[1696,852,aqua]]){
      const p=[[x,y],[x+69,y],[x+99,y+40],[x+99,y+106]];
      line(c,p,ink,8);line(c,p,t,3);
    }
  }else if(u===paris){
    flatTiles(c,48,29,'#37405c55',24);
    for(let i=0;i<168;i++){
      const x=(i*167)%1805,y=(i*113)%1090;
      line(c,[[x,y],[x+13,y],[x+22,y-6]],'#9ba5b154',2);
      if(i%3===0)rect(c,x-4,y+11,31,3,'#33466f70');
    }
  }else if(u===pit){
    for(let i=0;i<1290;i++){
      const x=(i*167.74)%1806,y=(i*233.7)%1112-24;
      rect(c,x,y,2+i%8,2+i%4,i%2?'#7b4831':'#c08445');
      if(i%17===0)line(c,[[x-9,y-7],[x,y],[x+6,y-16],[x+9,y-5],[x+14,y-7]],'#70442a',3);
    }
    for(let i=0;i<12;i++){
      const x=86+i*153,y=378+217*Math.sin(i*37);
      line(c,[[x,y],[x-11,y+20],[x+14,y+25],[x+3,y+44],[x+19,y+72]],'#69351f',3);
    }
  }else if(u===rain){
    for(let y=-28;y<1150;y+=93)for(let x=0;x<1880;x+=130){
      const cx=x+(y+28)%186/93*65;
      diamond(c,cx,y,64,46,'#3f2a64','#211c47');
      line(c,[[cx-47,y],[cx,y-33],[cx+47,y]],'#76396c',3);
      diamond(c,cx,y,5,8,'#5ea8d5',null);
    }
  }else if(u===moon){
    flatTiles(c,96,60,'#83645461',48);
    for(let i=0;i<173;i++){
      const x=i*157%1760,y=i*173%710;
      line(c,[[x,y],[x+32,y-14],[x+48,y-9],[x+86,y-28]],'#fbe5c382',3);
    }
  }else if(u===desert){
    for(let i=0;i<77;i++){
      const x=(i*191)%1860-60,y=i*123%1190;
      for(let j=0;j<3;j++){
        const d=j*6;
        line(c,[[x+d,y],[x+52+d,y-11+d],[x+89+d,y-13+d],[x+144+d,y+d]],j%2?'#9b552d60':'#f9d49a6c',2);
      }
    }
    for(let i=0;i<812;i++){
      const x=i*163%1806,y=i*151%1107;
      rect(c,x,y,3+i%6,2+i%3,i%2?'#eead6b':'#986238');
    }
  }else if(u===law){
    for(let i=-1100;i<1830;i+=20){
      line(c,[[i,0],[i+1126,1126]],'#562f2f88',3);
      line(c,[[i+3,0],[i+1129,1126]],'#c08a4d77',1);
      for(let j=0;j<1100;j+=160){
        const y=j+((i+1100)/20)%3*44;
        line(c,[[i+y,y],[i+y+10,y-10]],'#391c1c94',2);
      }
    }
  }else if(u===palace){
    flatTiles(c,76,45,'#281e395e',38);
    for(let i=0;i<156;i++){
      const x=i*103%1809,y=i*419%1110-22;
      oval(c,x,y,18+i%37,9,'#29295561');
      rect(c,x-12,y,36,2,'#b086cc52');
    }
    for(let x=1376;x<1790;x+=28){
      for(let i=0;i<26;i++)rect(c,x+(i%2)*14,84+36*i,3,7,'#8cae8c78');
    }
  }else if(u===club){
    flatTiles(c,144,36,'#a470602d',72);
    for(let y=0;y<1144;y+=108)for(let x=0;x<1850;x+=108){
      diamond(c,x,y,33,48,'#471f38','#916246');
      diamond(c,x,y,15,27,'#301a2c','#9e7246');
      oval(c,x,y,5,8,gold);
    }
  }else{
    for(let y=-FOOT;y<1120;y+=35)for(let x=0;x<1844;x+=45){
      const cx=x+((y+FOOT)%70?22:0);
      poly(c,[[cx-11,y-16],[cx+11,y-16],[cx+23,y],[cx+11,y+16],[cx-11,y+16],[cx-23,y]],(x+y)%4?'#d58861':'#bc6d53','#9c5e45',1);
    }
  }
}

function paving(c,u,paths){
  const [,surface,shade,trim,paint]=palette[u];
  const earth=u===pit||u===desert;
  const layers=earth?[[shade,9],[trim,5],[surface,0]]:[[shade,19],[trim,14],[shade,6],[surface,0]];
  for(const [tint,expand] of layers){
    for(const p of paths)line(c,p.points,tint,p.width+expand);
  }
  for(const {points:p,width:w,id} of paths){
    switch(u){
      case studio:
        dashed(c,p,'#111a2966',w-2,2,41);
        dashed(c,p,paint,3,12,39);
        break;
      case paris:
        dashed(c,p,'#7c859c66',w-7,1,29);
        if(w>=80)dashed(c,p,paint,3,31,22);
        break;
      case pit:
        dashed(c,p,'#99612b68',w-19,4,21);
        if(id==='west'||id==='east')dashed(c,p,paint,4,8,19);
        break;
      case rain:
        dashed(c,p,'#32286a',w-13,3,23);
        dashed(c,p,paint,4,16,19);
        break;
      case moon:
        dashed(c,p,'#af764534',w-8,3,33);
        dashed(c,p,paint,3,9,38);
        break;
      case desert:
        dashed(c,p,'#eaaf6545',w-18,8,18);
        dashed(c,p,'#6d40316c',3,29,25);
        break;
      case law:
        dashed(c,p,'#8f3841b3',w-5,11,15);
        dashed(c,p,paint,4,4,31);
        break;
      case palace:
        dashed(c,p,'#53416c99',w-10,3,37);
        if(id==='lot'||id==='service')dashed(c,p,paint,4,42,33);
        break;
      case club:
        dashed(c,p,'#461f39',w-8,2,27);
        dashed(c,p,paint,5,5,31);
        break;
      case nice:
        dashed(c,p,'#94614438',w-3,3,22);
        dashed(c,p,'#fffbd76e',4,19,17);
        break;
    }
  }
}

function captureFloor(c){
  oval(c,840,669,355,142,'#162236',aqua,3);
  oval(c,840,669,330,126,'#163342','#4b8c89',2);
  for(let i=-4;i<=4;i++){
    const s=Math.sqrt(1-i*i*.04);
    line(c,[[840+i*65,669-118*s],[840+i*65,669+118*s]],'#295669',2);
    line(c,[[840-324*s,669+i*24],[840+324*s,669+i*24]],'#295669',2);
  }
  const axes=[[702,705],[840,613],[978,705]];
  dashed(c,[...axes,axes[0]],'#a4c1b6',2,14,9);
  for(const [x,y] of axes){
    oval(c,x,y,40,22,ink,aqua,4);
    line(c,[[x-24,y-12],[x+24,y+12]],green,5);
    line(c,[[x-24,y+12],[x+24,y-12]],green,5);
    oval(c,x,y,4,3,white);
  }
  for(const x of [193,622,1068,1469])hazard(c,x,560,93,13);
}
function wetAsphalt(c){
  for(let i=0;i<113;i++){
    const x=i*163%1740,y=408+i*137%407;
    oval(c,x,y,i%3?15:44,5,'#94bfde40');
    rect(c,x-15,y,24,1,'#c6e2fc89');
  }
  oval(c,857,677,151,87,'#464a62','#efd7ae',4);
  oval(c,857,677,122,69,null,'#989baa',3);
  for(let i=0;i<8;i++){
    const a=i/8*TAU;
    const x=857+132*Math.cos(a),y=677+76*Math.sin(a);
    rect(c,x-4,y-4,9,9,cream);
    for(let j=0;j<3;j++)rect(c,x-22+5*j,y+7+5*j,44-8*j,2,'#93b7d98a');
  }
  for(const [x,y,a] of [[475,575,.25],[1165,765,.27],[529,748,-.2],[1203,580,-.26]]){
    at(c,x,y,()=>{
      c.rotate(a);
      for(let i=0;i<5;i++)rect(c,-31+i*14,-31,8,62,'#d7cebe');
    });
  }
}
function chalk(c){
  // The squares bend along the footpath, ending at the lip of the pit.
  const steps=[[878,887],[878,852],[846,817],[903,817],[843,782],[814,747],[842,712],[785,712],[811,677],[840,642],[868,607]];
  for(let i=0;i<steps.length;i++){
    const [x,y]=steps[i],tint=i%3?'#fbdf9b':'#f9efd6';
    line(c,[[x-27,y-17],[x+26,y-15],[x+25,y+18],[x-29,y+16],[x-27,y-17]],tint,4);
    for(let j=0;j<(i%3)+1;j++)oval(c,x+12*j-(i%3)*6,y,3,3,tint);
  }
  for(const s of [-1,1]){
    for(let j=0;j<4;j++){
      const x=871+s*(134+29*j);
      line(c,[[x,574],[x-11*s,583],[x+2*s,601],[x-7*s,627]],'#785034',3);
    }
  }
}
function stairs(c,x,y,w,n,rise,base,light){
  for(let i=0;i<n;i++){
    const top=y+i*rise;
    floor(c,x-w/2,top,w,rise-1,base);
    rect(c,x-w/2+1,top,w-2,Math.max(3,rise*.4),light);
  }
}
function pool(c){
  for(const x of [603,1110]){
    stairs(c,x,300,87,14,16,'#412752','#af71b7');
    for(const s of [-1,1]){
      rect(c,x+s*47-2,293,5,237,pink);
      oval(c,x+s*47,531,7,5,aqua,night);
    }
  }
  const base=[[540,684],[856,555],[1172,684],[856,812]];
  for(const [w,tint] of [[15,night],[9,pink],[3,white]])line(c,[...base,base[0]],tint,w);
  const a=[[617,684],[856,590],[1097,684],[856,780]];
  poly(c,a,'#254269',aqua,4);
  for(let i=0;i<5;i++)line(c,[[679+i*37,685],[856,754-i*15],[1033-i*37,685]],i%2?pink:aqua,5);
  for(const x of [748,856,964]){
    oval(c,x,662,28,12,null,'#60d4e5',3);
    oval(c,x,662,15,5,null,'#ce96ed',3);
  }
}
function lowerLevel(c,paths){
  c.save();
  c.beginPath();c.rect(0,690,1806,426);c.clip();
  rect(c,0,690,1806,426,'#32192f');
  for(let x=0;x<1880;x+=98){
    const y=812+71*Math.sin(x);
    line(c,[[x,695],[x+17,y],[x+49,y+36],[x+6,y+122],[x+61,1097]],'#9f3340',6);
    line(c,[[x,695],[x+17,y],[x+49,y+36],[x+6,y+122],[x+61,1097]],'#ff914b',2);
  }
  for(const [tint,expand] of [['#170e22',14],['#bc4143',9],['#652037',0]]){
    for(const p of paths)line(c,p.points,tint,p.width+expand);
  }
  for(const p of paths)dashed(c,p.points,'#ef6d4d',3,6,36);
  c.restore();
  for(let i=0;i<31;i++){
    const x=i*61;
    rect(c,x,621,59,86,'#83384c');
    rect(c,x,621,55,18,'#cf9861');
    oval(c,x+30,674,19,21,'#281329');
    rect(c,x+11,674,38,33,'#281329');
    rect(c,x+2,645,5,59,'#ab5d58');
  }
  line(c,[[0,621],[1806,621]],cream,5);
  for(const x of [528,1248]){
    poly(c,[[x-42,562],[x+42,562],[x+65,802],[x-65,802]],'#b96c57','#512335',5);
    for(let i=0;i<12;i++){
      const t=42+2*i;
      rect(c,x-t,565+i*20,t*2,8,i<6?'#ebd3a9':'#cb855f');
    }
    for(const s of [-1,1])line(c,[[x+s*43,563],[x+s*66,800]],gold,5);
  }
  for(const [x,y,tint] of [[851,574,gold],[851,783,'#ff7041']]){
    oval(c,x,y,74,34,'#693348',tint,3);
    star(c,x,y,29,tint,cream,8);
  }
}
function sediment(c){
  for(const [x,y] of [[240,713],[454,374],[718,339],[965,689],[1416,636],[1661,914],[649,943]]){
    for(let i=0;i<6;i++)oval(c,x+i*11,y+(i%3)*7,i%3*3+4,3,'#815333','#ac744c');
  }
  // Rib impressions mark a fossil beneath the southern ford.
  for(let i=0;i<13;i++){
    const x=739+21*i,y=706+Math.sin(i/4)*24;
    const h=(i<6?i+1:13-i)*6;
    line(c,[[x-7,y-h],[x+3,y-h/2],[x,y],[x+6,y+h/2],[x-7,y+h]],'#eec488',6);
    oval(c,x,y,9,6,'#ebc98e','#784834',2);
  }
}
function seal(c){
  oval(c,820,679,124,75,'#552033',bronze,7);
  oval(c,820,679,103,58,null,gold,2);
  oval(c,820,679,81,46,null,'#aa6548',3);
  for(let i=0;i<12;i++){
    const a=TAU*i/12;
    const x=820+92*Math.sin(a),y=679-52*Math.cos(a);
    oval(c,x,y,4,4,cream);
  }
  line(c,[[820,641],[820,679],[864,690]],gold,6);
  oval(c,820,679,8,6,white,ink);
  for(const x of [510,1087,1225]){
    for(let j=0;j<3;j++){
      rect(c,x+j*15,711+j*5,13,22,'#f8e3ae');
      for(let i=0;i<3;i++)rect(c,x+j*15+2,719+j*5+i*3,9,1,bronze);
    }
  }
}
function arcade(c){
  const walkway=[[570,557],[792,626],[1015,626],[1172,557]];
  for(const [tint,w] of [[night,122],['#914853',114],['#4a2b48',100]])line(c,walkway,tint,w);
  for(let i=0;i<13;i++){
    const x=580+i*49,y=560+Math.min(i,12-i,4)*16;
    oval(c,x,y,10,7,'#f3d9ae');
    glow(c,x,y,28,'#ffb35a9a');
    rect(c,x-3,y-38,6,7,gold);
    rect(c,x-3,y+34,6,7,gold);
  }
  for(let i=0;i<6;i++)rect(c,399+i*17,732,10,70,'#baaac2');
}
function checker(c){
  const x=496,y=552;
  floor(c,x-12,y-11,747,278,bronze);
  const w=60,h=32;
  for(let i=0;i<12;i++)for(let j=0;j<8;j++){
    const pale=(i+j)%2;
    rect(c,x+i*w,y+j*h,w,h,pale?'#dbc3a4':'#31283f');
    rect(c,x+i*w,y+j*h,w,2,pale?'#fff5cd':'#6d5060');
  }
  for(const [i,j] of [[3,0],[4,2],[5,4],[6,5],[8,3],[9,1]]){
    const cx=x+i*w+30,cy=y+j*h+16;
    floor(c,cx-27,cy-14,54,28,'#426d88',aqua);
    diamond(c,cx,cy,10,7,'#cef7ee',null);
  }
}
function mosaic(c){
  oval(c,870,677,194,88,'#a76141','#713c3c',4);
  oval(c,870,677,183,80,'#f4dda9','#266b6c',5);
  oval(c,870,677,138,63,'#dfb378','#b35e45',3);
  for(let i=0;i<20;i++){
    const a=i*TAU/20;
    diamond(c,870+161*Math.cos(a),677+71*Math.sin(a),11,6,i%2?'#a55339':'#22756e',null);
  }
  for(const s of [-1,1]){
    poly(c,[[870,685],[870+s*49,643],[870+s*115,658],[870+s*58,661]],'#277479',null);
  }
  poly(c,[[857,683],[870,662],[883,683],[870,716]],'#1b5659',null);
  for(let i=0;i<12;i++)rect(c,264+85*i,244+Math.cos(i)*20,20,7,'#ffe9b8');
}
const floorDetails={
  [studio]:captureFloor,[paris]:wetAsphalt,[pit]:chalk,[rain]:pool,[moon]:lowerLevel,
  [desert]:sediment,[law]:seal,[palace]:arcade,[club]:checker,[nice]:mosaic
};
function ground(c,room,layout){
  drawBiomeGround(c,room,layout);
  const u=room.universe;
  const paths=layout.paths.filter(p=>!p.id.startsWith('outer-')||p.points[0][0]===1740||p.points[0][1]===1040);
  c.save();c.translate(0,FOOT);
  c.beginPath();c.rect(0,-FOOT,1805,1096+FOOT);c.clip();
  c.lineJoin='round';c.lineCap='butt';
  rect(c,0,-FOOT,1806,1096+FOOT,palette[u][0]);
  floorTexture(c,u);
  paving(c,u,paths);
  floorDetails[u](c,paths);
  c.restore();
}

// Drawing origin is the centre of each footprint’s front edge. Only thin
// roof decoration extends beyond the base. Openings stay transparent.
function box(c,x,y,w,h,tint,top=cream){
  floor(c,x,y,w,h,tint);
  poly(c,[[x,y],[x+8,y-9],[x+w-8,y-9],[x+w,y]],top);
  rect(c,x+3,y+1,3,h-2,'#fff6ba39');
  rect(c,x+w-8,y+1,7,h-2,'#120d253e');
  rect(c,x,y+h-5,w,5,'#180b2638');
}
function glass(c,x,y,w,h,body,glint='#a1f4f45c'){
  floor(c,x,y,w,h,body);
  rect(c,x+2,y+2,w-4,4,'#0e10295e');
  poly(c,[[x+w*.43,y],[x+w*.71,y],[x+w*.34,y+h],[x+w*.06,y+h]],glint,null);
  poly(c,[[x+w*.78,y],[x+w*.86,y],[x+w*.49,y+h],[x+w*.41,y+h]],glint,null);
}
function row(c,x,y,n,step,tint,r=3){
  for(let i=0;i<n;i++)oval(c,x+i*step,y,r,r,tint,ink,1);
}
function wheel(c,x,y,r){
  oval(c,x,y,r,r,night,ink);
  oval(c,x,y,r*.58,r*.58,steel,cream);
  oval(c,x,y,r*.21,r*.21,night);
}
function van(c,w,paint){
  at(c,0,0,()=>{
    poly(c,[[-115,-27],[-115,-60],[-81,-65],[-47,-107],[103,-107],[114,-38],[106,-27]],paint);
    poly(c,[[-75,-65],[-43,-100],[-22,-100],[-22,-65]],'#396b88');
    for(let i=0;i<3;i++)glass(c,-13+i*37,-99,32,31,'#326574');
    rect(c,-107,-55,218,5,cream);
    rect(c,-115,-53,13,12,gold);rect(c,102,-48,13,12,red);
    for(const x of [-70,72])wheel(c,x,-25,23);
  },w/245);
}
function shade(c,x,y,w,cols,body,trim){
  const step=w/cols;
  for(let i=0;i<cols;i++){
    const a=x+i*step,b=a+step;
    const t=i%2?trim:body;
    poly(c,[[a+7,y-23],[b+7,y-23],[b,y],[a,y]],t);
    oval(c,(a+b)/2,y,step*.5,9,t,ink);
    rect(c,a+1,y-6,step-1,8,t);
  }
}
function lantern(c,x,y,body,light){
  glow(c,x,y,45,light+'95');
  poly(c,[[x-18,y-16],[x+18,y-16],[x+12,y+16],[x-11,y+16]],light,ink,3);
  line(c,[[x-8,y-16],[x-6,y+16]],body,3);
  line(c,[[x+8,y-16],[x+6,y+16]],body,3);
  poly(c,[[x-23,y-17],[x,y-33],[x+23,y-17]],body);
  oval(c,x,y-34,4,5,gold,ink);
  floor(c,x-13,y+15,26,6,body);
}
function clock(c,x,y,r,body,hand){
  oval(c,x,y,r,r,body,ink,3);
  oval(c,x,y,r-4,r-4,null,hand,2);
  for(let i=0;i<12;i++){
    const a=TAU*i/12;
    oval(c,x+(r-9)*Math.cos(a),y+(r-9)*Math.sin(a),2,2,hand);
  }
  line(c,[[x-r*.36,y-r*.21],[x,y],[x+r*.15,y-r*.68]],hand,3);
  oval(c,x,y,3,3,ink);
}
function branch(c,x,y,s,tints,fruit=false){
  at(c,x,y,()=>{
    line(c,[[0,-7],[-14,-70],[0,-133]],'#4f3733',22);
    line(c,[[0,-7],[-8,-67],[2,-119]],'#915936',7);
    line(c,[[-55,-134],[-20,-109],[-7,-61],[32,-111],[60,-132]],'#654338',11);
    for(const [x,y,r,k] of [[-38,-132,41,0],[36,-146,45,0],[10,-137,34,1],[-29,-164,36,1],[9,-179,40,2],[47,-160,25,1]]){
      oval(c,x,y,r,r*.79,tints[k],ink);
      oval(c,x-5,y-6,r*.67,r*.5,tints[Math.min(2,k+1)]);
      if(fruit)oval(c,x-16,y,6,7,gold,bronze);
    }
    box(c,-44,-28,88,23,'#965846','#f8c08b');
  },s);
}

// Clayton Software. Optics, film switches, mounting hardware and cables.
function camera(c,x,y,s,beam){
  at(c,x,y,()=>{
    for(const x of [-71,0,71]){
      line(c,[[0,-117],[x*.5,-78],[x,-8]],ink,17);
      line(c,[[0,-117],[x*.5,-78],[x,-8]],steel,10);
      rect(c,x-10,-9,21,6,night);
      rect(c,x*.6-6,-60,12,8,gold);
    }
    floor(c,-28,-105,56,17,steel);floor(c,-46,-122,92,18,'#2d4d60');
    line(c,[[-19,-203],[-19,-235],[32,-235],[47,-209]],night,12);
    line(c,[[-19,-203],[-19,-235],[32,-235],[47,-209]],steel,5);
    box(c,-86,-194,172,78,'#3f5b75','#a6bbc9');
    box(c,-74,-186,148,63,night,'#668b96');
    for(const a of [-1,1]){
      for(let j=0;j<4;j++)oval(c,60*a,-176+j*13,4,4,j===0?red:beam);
    }
    for(const [r,t] of [[57,'#223742'],[52,'#7f909c'],[47,night],[37,beam],[31,'#13556a'],[23,night]]){
      oval(c,0,-160,r,r,t,ink,2);
    }
    oval(c,-10,-173,9,10,white);
    oval(c,12,-145,4,5,beam);
    for(let i=0;i<12;i++){
      const a=i/12*TAU;
      oval(c,43*Math.cos(a),-160+43*Math.sin(a),2,2,beam);
    }
    line(c,[[81,-142],[92,-111],[85,-71],[62,-39]],beam,4);
  },s);
}
function monitor(c,x,y,w,h,tint){
  box(c,x,y,w,h,'#4c6378','#8ca5ab');
  floor(c,x+7,y+6,w-14,h-16,'#102737');
  for(let i=1;i<6;i++)rect(c,x+7+(w-14)*i/6,y+6,1,h-16,'#1f455a');
  for(let i=1;i<4;i++)rect(c,x+7,y+6+(h-16)*i/4,w-14,1,'#29506b');
  for(let i=1;i<4;i++)rect(c,x+12,y+3+i*(h-17)/4,w*(i%2?.4:.65),3,tint);
  rect(c,x+w-18,y+h-7,8,4,red);
}
function studioArt(c,b){
  switch(b.id){
    case 'lens':camera(c,0,0,1.04,green);break;
    case 'left':camera(c,0,0,.68,aqua);break;
    case 'right':camera(c,0,0,.67,'#ff994a');break;
    case 'rear':camera(c,0,0,.7,red);break;
    case 'rack':
      for(const x of [-75,3]){
        box(c,x,-180,70,176,'#314361',steel);
        for(let i=0;i<8;i++){
          floor(c,x+7,-170+i*20,55,14,night);
          row(c,x+17,-163+i*20,3,11,i%3?green:gold,2.4);
          rect(c,x+49,-166+i*20,8,7,steel);
        }
      }
      break;
    case 'wall':
      box(c,-151,-169,302,163,'#36415c');
      for(const x of [-143,-47,49])for(const y of [-156,-82])monitor(c,x,y,89,67,x===-47?aqua:green);
      break;
    case 'reel':
      for(const x of [-50,48]){
        oval(c,x,-39,40,38,steel,ink);
        for(let i=0;i<5;i++){
          const a=i*TAU/5;
          oval(c,x+21*Math.cos(a),-39+21*Math.sin(a),8,8,ink);
        }
        oval(c,x,-39,10,9,cream,ink);
      }
      line(c,[[-53,-76],[47,-76]],night,7);
      break;
    case 'crane':
      box(c,-99,-42,139,32,'#788794');
      for(const x of [-78,24])wheel(c,x,-13,12);
      line(c,[[-58,-48],[-4,-139],[72,-171]],ink,22);
      line(c,[[-58,-48],[-4,-139],[72,-171]],'#c18941',14);
      for(const [x,y] of [[-58,-48],[-4,-139],[72,-171]])oval(c,x,y,13,13,steel,cream);
      floor(c,54,-155,44,31,'#314861');oval(c,80,-139,11,11,aqua,ink);
      break;
    case 'battery':
      box(c,-36,-82,72,76,'#405266',steel);hazard(c,-32,-53,64,15);
      for(const x of [-24,10])floor(c,x,-97,16,10,x<0?red:green);
      break;
    case 'lamp':
      floor(c,-5,-109,10,107,steel);
      floor(c,-31,-12,62,7,night);
      box(c,-38,-154,76,68,steel);oval(c,0,-119,27,26,cream,ink);
      glow(c,0,-119,72,'#e1fff988');break;
    case 'desk':
      box(c,-154,-58,308,54,'#2b425b','#66868f');
      for(const x of [-137,-36,65]){
        floor(c,x+27,-102,11,40,steel);
        monitor(c,x,-140,79,59,green);
        for(let j=0;j<3;j++)row(c,x+6,-48+j*10,8,8,j===2?gold:steel,3);
      }
      break;
    case 'slate':
      box(c,-88,-94,176,87,'#26334a');
      for(const y of [-64,-43,-26])rect(c,-77,y,152,3,white);
      rect(c,1,-64,3,39,white);
      at(c,-87,-91,()=>{
        c.rotate(-.16);
        floor(c,0,-21,174,21,ink);
        for(let i=0;i<5;i++)poly(c,[[i*34,-21],[i*34+17,-21],[i*34+33,0],[i*34+16,0]],white,null);
      });
      oval(c,-80,-91,7,7,steel,ink);break;
    case 'leads':
      for(let i=0;i<5;i++)oval(c,0,-47+i*7,62,16,null,i%2?red:night,6);
      line(c,[[43,-44],[70,-59],[69,-83]],red,5);
      box(c,57,-95,23,19,steel);break;
  }
}

// Paris. Chamfered corner, zinc roof, bright shop windows and iron rails.
function mansard(c,w,body,round){
  const h=w/2;
  box(c,-h,-161,w,158,body);
  poly(c,[[-h-6,-156],[-h+24,-204],[h-27,-204],[h+7,-156]],'#425471');
  line(c,[[-h+19,-195],[h-23,-195]],'#7896a4',5);
  for(const s of [-1,1]){
    floor(c,s*(h-44)-11,-222,22,32,'#805252');
    floor(c,s*(h-44)-15,-225,30,8,'#c7af92');
    for(let j=0;j<2;j++){
      const x=s*(h-25-37*j);
      windowPane(c,x,-160,j===0);
      windowPane(c,x,-113,true);
      windowPane(c,x,-69,j===0);
      glass(c,x-13,-48,26,37,j?'#8a5447':'#84613e','#ffdf8791');
    }
    for(const y of [-109,-63]){
      const x=s===-1?-h+4:h-82;
      floor(c,x,y,77,5,'#e1baa0');
      for(let j=0;j<10;j++)rect(c,x+j*8,y-12,3,13,ink);
      rect(c,x,y-12,76,3,ink);
    }
    shade(c,s===-1?-h+6:h-80,-42,71,5,'#a44543',cream);
  }
  if(round){
    box(c,-64,-188,128,184,'#d4b995');
    oval(c,0,-184,66,54,'#4a7b80',ink,3);
    rect(c,-66,-182,132,11,'#4a7b80');
    for(const i of [-2,-1,0,1,2]){
      line(c,[[i*4,-235],[i*17,-210],[i*24,-173]],'#b2c1a8',3);
    }
    floor(c,-8,-250,16,17,'#3d6878');oval(c,0,-252,7,9,gold,ink);
    for(const y of [-172,-113,-60])floor(c,-70,y,140,9,'#ebd1ac');
    for(const x of [-35,0,35]){
      windowPane(c,x,-123,x!==0);windowPane(c,x,-72,x===0);
      glass(c,x-14,-46,28,40,'#553e46','#bd77598a');
    }
    clock(c,0,-172,26,white,night);
    for(let i=-56;i<=56;i+=8)rect(c,i,-131,3,18,ink);
    rect(c,-60,-131,120,3,ink);
  }else{
    for(const y of [-114,-69])for(const x of [-25,19])windowPane(c,x,y,y===-69);
    floor(c,-37,-51,74,47,'#382938');
    for(const x of [-32,3])glass(c,x,-46,29,39,'#855a47');
  }
}
function news(c,x,y,w,h){
  floor(c,x,y,w,h,'#ebe0c2','#643f42');
  rect(c,x+3,y+3,w-6,5,'#a75145');
  rect(c,x+3,y+11,w*.36,h*.34,'#3d5365');
  for(let j=0;j<4;j++)rect(c,x+w*.52,y+12+j*4,w*.36,2,steel);
  for(let j=0;j<3;j++)rect(c,x+4,y+h-15+j*4,w-9,2,steel);
}
function parisArt(c,b){
  switch(b.id){
    case 'corner':mansard(c,314,'#bea586',true);break;
    case 'balcony':mansard(c,286,'#baa195',false);break;
    case 'arch':
      stone(c,-109,-158,218,154,'#726577','#b9ac92');
      oval(c,0,-89,65,58,'#26283d','#e3cda9',9);
      rect(c,-65,-92,130,89,'#26283d');
      for(const x of [-50,-30,29,49])rect(c,x,-114,2,109,steel);
      floor(c,-117,-165,234,20,'#ebcea8');
      floor(c,-15,-161,30,32,'#c1a383');
      break;
    case 'kiosk':
      box(c,-61,-146,122,142,'#23574f','#80a681');
      poly(c,[[-76,-143],[-50,-177],[32,-177],[74,-143]],'#426d68');
      oval(c,0,-175,23,9,'#b6844d',ink);oval(c,0,-184,5,8,gold,ink);
      floor(c,-68,-147,137,9,'#b2aa6c');
      for(const x of [-50,4])for(const y of [-132,-75])news(c,x,y,44,51);
      floor(c,-69,-25,138,20,'#33675d');break;
    case 'lamp':case 'lamp-east':
      floor(c,-5,-148,10,144,'#232438');
      floor(c,-17,-27,34,23,'#354152');
      lantern(c,0,-144,'#2d344a','#ffde81');
      break;
    case 'grate':
      box(c,-36,-60,72,53,'#64687b');
      for(let i=0;i<6;i++)rect(c,-28+i*10,-53,6,38,night);break;
    case 'paper':
      for(let i=0;i<5;i++){
        news(c,-23+i%2*4,-56-i*6,42,45);
      }
      rect(c,-7,-86,5,66,'#ab7a43');break;
    case 'chestnut':branch(c,0,0,1.08,['#4a443f','#87563d','#c0884a']);break;
    case 'bench':
      for(const x of [-82,78])floor(c,x,-58,12,53,'#24324a');
      for(const y of [-87,-67,-47,-30])box(c,-109,y,218,13,'#854b32','#c68c57');
      break;
    case 'metro':
      floor(c,-96,-61,192,55,'#1c2036');
      stairs(c,0,-57,148,4,12,'#405059','#859398');
      for(const x of [-88,88]){
        floor(c,x-5,-129,10,123,'#2e635d');
        oval(c,x,-132,13,20,'#f08457',ink);
      }
      floor(c,-84,-116,168,26,'#2e635d');
      row(c,-58,-103,8,16,cream,4);break;
    case 'stand':
      box(c,-66,-90,132,86,'#326257','#74967d');
      for(let i=0;i<3;i++)news(c,-58+i*40,-84+i%2*13,35,47);
      floor(c,-69,-36,138,15,'#2d7660');
      break;
    case 'cab':van(c,b.w,'#772f44');break;
  }
}

// Ochre playground. Torn edges, split ground and bent metal tubing.
function playgroundArt(c,b){
  switch(b.id){
    case 'pit':
      for(let i=0;i<5;i++){
        const w=188-i*14,h=84-i*7;
        const vertices=[];
        for(let j=0;j<32;j++){
          const a=TAU*j/32,d=j%3===0?8:0;
          vertices.push([(w-d)*Math.cos(a),-89+i*2+(h-d)*Math.sin(a)]);
        }
        poly(c,vertices,['#e2af62','#6d392a','#9d5432','#46232b','#1b1624'][i],'#3e2525',3);
      }
      for(let i=0;i<6;i++){
        const x=-107+i*39;
        line(c,[[x,-151],[x+4,-131],[x-4,-126],[x+10,-117]],'#c7824d',3);
      }
      for(const x of [-103,91]){
        box(c,x-11,-81,20,76,'#633326','#b4874b');
        rect(c,x-7,-69,4,57,'#94552b');
      }
      line(c,[[-103,-63],[-46,-41],[12,-37],[91,-60]],'#251d23',9);
      line(c,[[-103,-63],[-46,-41],[12,-37],[91,-60]],'#eca658',4);
      break;
    case 'tyre':
      oval(c,0,-41,61,39,null,ink,16);
      oval(c,0,-45,60,37,null,'#625047',9);
      for(let i=0;i<12;i++){
        const a=i*TAU/12;
        oval(c,60*Math.cos(a),-44+38*Math.sin(a),4,5,ink);
      }break;
    case 'swing':
      for(const x of [-68,68]){
        line(c,[[x-26,-6],[x,-172],[x+26,-6]],ink,14);
        line(c,[[x-26,-6],[x,-172],[x+26,-6]],'#ad4d37',8);
      }
      floor(c,-97,-180,194,12,'#b97841');
      for(const x of [-32,32]){
        line(c,[[x,-165],[x+7,-77],[x+9,-49]],night,4);
        dashed(c,[[x,-165],[x+7,-77],[x+9,-49]],'#ddb572',2,5,5);
      }
      at(c,8,-51,()=>{
        c.rotate(-.12);box(c,-41,-3,82,15,'#87552c','#df9347');
      });
      break;
    case 'slide':
      for(let i=0;i<6;i++)floor(c,-63,-28-i*21,40,6,bronze);
      for(const x of [-65,-27])floor(c,x,-157,6,151,steel);
      poly(c,[[-53,-157],[-13,-157],[49,-42],[74,-28],[74,-15],[29,-16],[-13,-72]],'#b4a57a',ink,3);
      line(c,[[-45,-164],[-8,-89],[26,-26],[73,-19]],'#b14435',6);
      break;
    case 'tree':
      for(const [x,y] of [[-101,-175],[-46,-229],[18,-207],[92,-177],[70,-102]]){
        line(c,[[0,-7],[-8,-81],[x*.46,y*.76],[x,y]],'#392724',11);
        line(c,[[x,y],[x+9,y-22]],'#392724',5);
        line(c,[[x*.62,y*.85],[x*.55+24,y-17]],'#392724',6);
      }
      poly(c,[[-49,-5],[-10,-26],[-25,-88],[-8,-144],[12,-137],[8,-80],[25,-15],[50,-5]],'#593126');
      line(c,[[-5,-14],[-15,-75],[-3,-126]],'#a26b41',5);break;
    case 'bucket':
      poly(c,[[-39,-54],[38,-54],[28,-7],[-27,-7]],'#a5462f');
      oval(c,0,-55,42,13,'#d09b5f',ink);oval(c,0,-56,31,9,'#523335');
      line(c,[[-37,-50],[-18,-71],[17,-71],[34,-49]],steel,4);break;
    case 'round':
      oval(c,0,-39,86,33,'#955632',ink,3);
      oval(c,0,-49,86,33,'#d6a64f',ink,3);
      for(let i=0;i<5;i++){
        const x=Math.cos(i*TAU/5)*65,y=Math.sin(i*TAU/5)*26;
        line(c,[[x,y-47],[x,y-87],[0,-87]],'#613b2b',8);
        line(c,[[x,y-47],[x,y-87],[0,-87]],'#903d2b',4);
      }
      floor(c,-6,-93,13,48,steel);break;
    case 'post':
      box(c,-13,-111,26,105,'#835032');
      floor(c,-34,-104,68,37,'#e3b15b');
      for(let i=0;i<3;i++)rect(c,-25,-95+i*8,49-i*7,3,'#62392b');break;
    case 'wire':
      for(const x of [-40,35])box(c,x,-106,10,100,'#703823');
      for(let i=0;i<3;i++){
        line(c,[[-38,-88+i*29],[38,-88+i*29]],night,3);
        for(let j=0;j<4;j++)rect(c,-30+j*16,-93+i*29,3,11,night);
      }
      break;
    case 'rocker':
      poly(c,[[-34,-7],[0,-67],[34,-7]],steel);
      at(c,0,-67,()=>{
        c.rotate(-.25);
        box(c,-164,0,328,14,'#713c30','#eab760');
        for(const x of [-106,106])floor(c,x,-32,7,34,'#803224');
      });
      oval(c,0,-60,12,12,bronze,ink);break;
    case 'ball':
      oval(c,0,-38,37,36,'#aa412b',ink);
      line(c,[[-34,-50],[0,-46],[32,-31]],ink,3);
      line(c,[[9,-72],[-6,-42],[-12,-5]],ink,3);
      oval(c,-12,-59,6,4,'#e69a4d');break;
    case 'sandbox':
      box(c,-122,-68,244,64,'#894533');floor(c,-112,-75,224,43,'#ebc57c');
      for(let i=0;i<10;i++)rect(c,-97+21*i,-59+i%3*8,7,3,'#9b682f');
      for(let i=0;i<4;i++)rect(c,-110+i*65,-24,14,11,cream);break;
    case 'trike':
      wheel(c,-39,-41,38);wheel(c,48,-24,21);
      line(c,[[-39,-42],[-49,-105],[5,-49],[48,-24]],'#b84626',8);
      line(c,[[-58,-104],[-24,-104]],ink,8);
      floor(c,-8,-63,38,9,night);break;
  }
}

// Chromatica. Fluted arches and faceted conduits on a violet armature.
function prism(c,x,y,h,w,col){
  poly(c,[[x-w,y-8],[x-w,y-h*.73],[x,y-h],[x+w,y-h*.73],[x+w,y-8],[x,y]],col,night,3);
  poly(c,[[x-w+2,y-h*.72],[x,y-h+5],[x,y-9],[x-w+2,y-h*.56]],'#fff9e887',null);
  poly(c,[[x+w-3,y-h*.72],[x,y-h*.52],[x,y-5],[x+w-3,y-11]],'#311e636b',null);
  line(c,[[x-w,y-h*.73],[x,y-h*.52],[x+w,y-h*.73]],white,3);
  line(c,[[x,y-h*.52],[x,y-8]],'#ffe0f785',3);
}
function singingGlass(c,x,y,w,d){
  for(let i=0;i<5;i++){
    const a=TAU*i/5;
    oval(c,x+Math.cos(a)*w*.73,y+Math.sin(a)*w*.73,w*.17,w*.17,i%2?pink:aqua,ink);
  }
  oval(c,x,y,w,w,null,night,12);
  oval(c,x,y,w,w,null,d,5);
  oval(c,x,y,w*.63,w*.63,d,ink);
  diamond(c,x,y,w*.44,w*.53,'#43236b',cream);
  oval(c,x-w*.11,y-w*.15,w*.11,w*.11,white);
}
function rainArt(c,b){
  switch(b.id){
    case 'crystal':
      oval(c,0,-34,153,33,'#472960',night,4);
      oval(c,0,-55,155,40,'#2464a2',aqua,6);
      for(const s of [-1,1]){
        for(const [x,h,r,d] of [[120,92,18,aqua],[83,151,27,pink],[48,187,17,'#896df1']]){
          prism(c,s*x,-57,h,r,d);
        }
        line(c,[[s*46,-142],[s*121,-170],[s*149,-136],[s*148,-61]],aqua,4);
        for(let i=0;i<5;i++)oval(c,s*(94+i*11),-62,9,4,white);
      }
      prism(c,0,-47,223,52,pink);
      diamond(c,0,-116,24,46,'#612770',cream);
      diamond(c,0,-116,11,26,aqua,white);
      for(let i=-5;i<=5;i++)diamond(c,i*24,-16-i*i*.55,6,6,pink,null);
      break;
    case 'spire':case 'spire-east':
      for(let i=0;i<5;i++){
        const w=30-Math.abs(i-2)*4,x=i*45-90;
        prism(c,x,-34,203-Math.abs(i-2)*47,w,i%2?pink:b.id==='spire'?aqua:'#8578ed');
      }
      box(c,-109,-47,218,40,'#64306f',pink);
      row(c,-84,-25,8,24,aqua,4);break;
    case 'harp':case 'harp-east':
      for(let i=0;i<6;i++){
        const x=i*18-47,h=69+i*21;
        box(c,x,-h,12,h-9,'#744581',aqua);
        rect(c,x+2,-h,4,h-23,i%2?pink:aqua);
      }
      line(c,[[-54,-59],[52,-170]],white,6);
      box(c,-53,-28,105,19,'#8858b3',pink);break;
    case 'gong':
      singingGlass(c,0,-53,47,pink);break;
    case 'drain':
      box(c,-29,-98,58,87,'#603c85',aqua);
      for(let i=0;i<5;i++)floor(c,-19,-85+i*14,38,7,'#322352');break;
    case 'pipe':
      for(const x of [-21,16]){
        floor(c,x-14,-103,29,92,'#764aa2');
        rect(c,x-4,-94,8,76,aqua);
        oval(c,x,-101,15,12,'#341d44',pink,3);
      }
      break;
    case 'stage':
      box(c,-118,-94,236,86,'#612676','#688fda');
      for(const x of [-85,-43,0,43,85]){
        rect(c,x-11,-83,22,65,'#311a4c');
        for(let i=0;i<4+Math.round(2*Math.cos(x));i++)rect(c,x-8,-29-i*9,16,6,i>3?pink:aqua);
      }
      break;
    case 'steps':case 'steps-east':
      stairs(c,0,-89,b.w-16,6,14,'#5e3b80','#a870ca');
      for(const s of [-1,1])prism(c,s*(b.w/2-16),-6,106,12,aqua);
      break;
    case 'orb':case 'orb-east':
      box(c,-55,-44,110,39,'#683478',aqua);
      singingGlass(c,0,-98,61,b.id==='orb'?pink:aqua);
      break;
  }
}

// Montero. The same span appears above and below the rim with opposite light.
function portico(c,w,under){
  const outer=under?'#5c2335':'#dbbb8d',edge=under?'#d65138':'#fff3d3';
  const shadow=under?'#281934':'#948091';
  const r=w*.42,y=-w*.49;
  oval(c,0,y,r,r,outer,ink,3);
  oval(c,0,y,r*.79,r*.78,shadow,edge,5);
  rect(c,-r*.79,y,r*1.58,-y-10,shadow);
  for(let i=-5;i<=5;i++){
    const a=i/12*Math.PI;
    line(c,[[r*.83*Math.sin(a),y-r*.83*Math.cos(a)],[r*Math.sin(a),y-r*Math.cos(a)]],bronze,2);
  }
  for(const s of [-1,1]){
    const x=s*r*.94;
    box(c,x-16,y,32,-y-24,outer,edge);
    for(const k of [-8,0,8])rect(c,x+k,y+6,3,-y-43,edge);
    for(const k of [y,-37])floor(c,x-24,k,48,13,edge);
  }
  stairs(c,0,-25,w,3,7,outer,edge);
  for(let i=0;i<16;i++){
    const a=i*TAU/16;
    line(c,[[r*.45*Math.cos(a),y+r*.45*Math.sin(a)],[r*.67*Math.cos(a),y+r*.67*Math.sin(a)]],under?red:gold,5);
  }
  oval(c,0,y,r*.41,r*.41,under?'#f65e29':'#eaab40',edge,5);
  oval(c,0,y,r*.3,r*.3,null,under?gold:cream,3);
  star(c,0,y,r*.22,under?gold:white,null,8);
  for(const s of [-1,1]){
    const x=s*r*.62;
    if(under)prism(c,x,-31,75,15,'#b52e31');
    else for(let j=0;j<3;j++)oval(c,x-s*j*22,-46+j*4,24,14,'#fff4cd','#f5d485');
  }
  diamond(c,0,y-r,14,20,under?red:gold,ink);
}
function blaze(c,x,y,w){
  for(let i=-2;i<=2;i++){
    const dx=x+i*w*.13,h=w*(.82-Math.abs(i)*.19);
    poly(c,[[dx-w*.15,y],[dx-w*.08,y-h*.5],[dx+w*.12,y-h],[dx+w*.11,y-h*.41],[dx+w*.22,y]],i%2?'#e44528':'#f98b2f',null);
  }
  diamond(c,x,y-w*.25,w*.19,w*.36,cream,null);
  glow(c,x,y-w*.34,w*.83,'#ff7b3694');
}
function monteroArt(c,b){
  switch(b.id){
    case 'sun':portico(c,246,false);break;
    case 'abyss':portico(c,192,true);break;
    case 'cupola':
      oval(c,0,-114,117,96,'#edc290',ink,3);
      for(const i of [-2,-1,0,1,2]){
        line(c,[[i*13,-204],[i*37,-169],[i*50,-116]],'#fff9c9',6);
      }
      oval(c,0,-210,13,15,gold,ink);
      box(c,-122,-119,244,95,'#776884',cream);
      for(let i=-2;i<=2;i++){
        const x=53*i;
        floor(c,x-11,-113,23,96,'#e6bb83');rect(c,x-8,-108,7,83,white);
      }
      stairs(c,0,-26,260,3,7,'#d7ad73',cream);break;
    case 'wing':case 'wing-east':
      for(let i=0;i<6;i++){
        const sign=b.id==='wing'?-1:1;
        const x=sign*(-24+i*11),h=78+i*17;
        poly(c,[[x,-28],[x-17,-h*.64],[x+8*sign,-h],[x+16,-h*.5],[x+9,-21]],'#f7eaca','#99774c');
        line(c,[[x,-40],[x+4*sign,-h+16]],'#efbd59',3);
      }
      box(c,-51,-25,102,19,'#b77b4a',gold);break;
    case 'throne':
      for(let i=-4;i<=4;i++)prism(c,i*30,-46,168-Math.abs(i)*17,17,i%2?gold:'#f5d4a0');
      box(c,-76,-150,152,138,'#84274e',gold);
      diamond(c,0,-108,44,36,'#c24258',gold);
      box(c,-87,-62,174,55,'#ac3557',gold);
      for(const x of [-86,61]){
        box(c,x,-91,25,85,bronze,gold);
        oval(c,x+11,-97,17,17,gold,ink);
      }
      stairs(c,0,-24,248,3,7,bronze,gold);break;
    case 'halo':
      oval(c,0,-35,66,21,null,ink,14);
      oval(c,0,-35,66,21,null,gold,9);
      star(c,43,-50,13,white,null,4);break;
    case 'mist':
      for(let j=0;j<2;j++)for(let i=-2;i<=2;i++){
        oval(c,i*44,-29-36*j-Math.cos(i)*13,40,25,j?'#f1e4da':'#b299a8','#927d8f');
      }
      for(const x of [-66,41])star(c,x,-92,12,gold,null,4);
      break;
    case 'bowl':
      box(c,-10,-72,20,63,bronze);
      blaze(c,0,-69,76);
      poly(c,[[-46,-70],[43,-70],[21,-43],[-21,-43]],'#642333',gold);
      break;
    case 'spike':
      prism(c,0,-6,121,34,'#c23542');break;
    case 'column':
      box(c,-50,-33,100,25,'#4e2940',red);
      box(c,-34,-126,67,92,'#5a283d',bronze);
      for(let i=0;i<3;i++)rect(c,-24+i*20,-116,5,74,'#e26f32');
      break;
    case 'coal':
      for(const i of [-1,0,1])prism(c,48*i,-8,124-Math.abs(i)*53,31,i?'#6a2330':'#ad3341');
      break;
    case 'altar':
      box(c,-100,-71,200,65,'#542138',bronze);
      for(const x of [-76,-38,0,38,76])diamond(c,x,-38,11,20,red,gold);
      blaze(c,0,-74,112);break;
  }
}

// Split sandstone, facets and the seams of exposed sediment.
function outcrop(c,x,y,w,h,tone,face){
  const a=[x-w*.44,y-h*.58],b=[x-w*.19,y-h],d=[x+w*.29,y-h*.92];
  poly(c,[[x-w*.5,y-5],a,b,d,[x+w*.5,y-h*.39],[x+w*.47,y-3]],tone);
  poly(c,[a,b,d,[x+w*.1,y-h*.62]],face,null);
  poly(c,[d,[x+w*.5,y-h*.39],[x+w*.47,y-3],[x+w*.21,y-4],[x+w*.1,y-h*.62]],'#33202c5e',null);
  line(c,[[x-w*.38,y-h*.35],[x+w*.1,y-h*.44],[x+w*.42,y-h*.29]],'#e9bc795f',3);
  line(c,[[x-w*.43,y-h*.22],[x+w*.1,y-h*.27]],'#552c3066',3);
}
function desertArt(c,b){
  const ochre='#b47946',sand='#e5b874',shale='#795048';
  switch(b.id){
    case 'monument':
      for(const s of [-1,1]){
        const x=s*84;
        outcrop(c,x,-13,70,s<0?184:152,shale,ochre);
        poly(c,[[x-31,-24],[x+31,-24],[x+20,-216],[x+s*3,-248],[x-19,-207]],'#945342',ink,3);
        poly(c,[[x-25,-31],[x-15,-214],[x,-237],[x-6,-30]],'#da9452',null);
        for(let j=0;j<3;j++)line(c,[[x-23,-103-j*13],[x+23,-113-j*13]],'#f3c27b',3);
        outcrop(c,s*121,-8,48,73,shale,ochre);
      }
      oval(c,0,-158,56,56,null,'#44262a',21);
      oval(c,0,-160,56,56,null,'#b87545',13);
      oval(c,0,-162,54,54,null,'#f8cb7f',4);
      for(let i=0;i<8;i++){
        const a=i*TAU/8;
        diamond(c,56*Math.cos(a),-160+56*Math.sin(a),5,7,sand,ochre);
      }
      diamond(c,0,-157,12,23,'#edf5cc','#978552');
      outcrop(c,10,-10,101,83,ochre,sand);
      outcrop(c,-45,-6,77,47,'#9b6551',sand);
      poly(c,[[-84,-74],[-36,-106],[-17,-83],[27,-107],[84,-80],[93,-41],[42,-50],[9,-37],[-79,-43]],'#844840');
      line(c,[[-74,-73],[-37,-89],[-29,-71],[32,-90],[78,-71]],gold,4);
      break;
    case 'teeth':
      for(let i=-1;i<=1;i++)outcrop(c,i*46,-8,56,i===0?213:113,i===0?shale:ochre,sand);
      break;
    case 'shale':
      outcrop(c,-29,-8,94,83,shale,ochre);
      outcrop(c,34,-8,75,56,ochre,sand);
      break;
    case 'tablet':
      outcrop(c,0,-5,103,159,'#996448','#e6ac66');
      for(let j=0;j<3;j++)line(c,[[-23,-84+j*18],[-4,-78+j*18],[17,-88+j*18]],'#4e2d38',5);
      break;
    case 'arch':
      for(const s of [-1,1])outcrop(c,s*74,-4,69,s<0?146:161,ochre,sand);
      poly(c,[[-105,-97],[-87,-161],[-16,-187],[74,-175],[104,-137],[106,-114],[46,-128],[8,-117],[-29,-133]],'#905337');
      line(c,[[-84,-155],[-16,-179],[68,-168],[91,-138]],sand,8);
      line(c,[[31,-177],[8,-148],[19,-126]],shale,5);break;
    case 'stack':
      for(let i=0;i<4;i++)outcrop(c,i%2?10:-7,-i*14,153-i*25,22,shale,sand);
      break;
    case 'anchor':
      outcrop(c,0,0,63,96,shale,ochre);break;
    case 'slab':
      outcrop(c,0,0,116,82,ochre,sand);
      oval(c,-4,-41,18,14,null,'#603421',4);break;
    case 'bone':
      for(let j=0;j<7;j++){
        const x=j*34-110,h=67+41*Math.sin(j/2);
        line(c,[[x,-15],[x+18,-h*.6],[x+3,-h]],shale,18);
        line(c,[[x,-15],[x+18,-h*.6],[x+3,-h]],'#efce96',12);
      }
      line(c,[[-121,-16],[124,-16]],sand,13);break;
    case 'rock':
      outcrop(c,0,-5,163,126,shale,sand);break;
    case 'fissure':
      for(const s of [-1,1])outcrop(c,s*56,-5,112,s<0?88:69,ochre,sand);
      line(c,[[11,-82],[-7,-51],[8,-34],[-9,-9]],night,6);break;
    case 'stump':
      line(c,[[0,-5],[-11,-57],[9,-123]],'#593334',22);
      line(c,[[-3,-36],[41,-78],[52,-104]],'#593334',10);
      line(c,[[-9,-58],[-48,-72],[-62,-103]],'#593334',12);
      outcrop(c,0,-3,119,38,ochre,sand);break;
    case 'cliff':
      outcrop(c,-26,-5,149,102,'#854b37',ochre);
      outcrop(c,64,-4,71,68,shale,sand);break;
  }
}

// Court timbers, galleries and minute books.
function rail(c,x,y,w,high,wood='#82452d'){
  floor(c,x,y+high-13,w,14,wood);
  const steps=Math.round((w-10)/20);
  for(let i=0;i<=steps;i++){
    const dx=x+(w-10)/steps*i;
    floor(c,dx+2,y,7,high-10,wood);
    oval(c,dx+5,y+high*.5,7,9,wood,ink);
    rect(c,dx+3,y+5,2,high-18,'#d39256');
  }
  box(c,x-4,y,w+8,11,wood,'#d19254');
}
function seats(c,x,y,n,base){
  for(let i=0;i<n;i++){
    const a=x+i*42;
    box(c,a,y,35,48,base,'#c78150');
    floor(c,a+4,y+7,27,19,'#552033');
    diamond(c,a+17,y+18,5,5,gold,null);
    rect(c,a+6,y+34,24,5,'#c47142');
  }
}
function folders(c,x,y,w,n){
  for(let i=0;i<n;i++){
    const dx=x+i%2*4,dy=y-i*14;
    floor(c,dx,dy,w,13,i%3?'#a95d39':'#467771');
    rect(c,dx+6,dy+3,w*.73,7,cream);
    rect(c,dx+8,dy+6,w*.56,2,bronze);
    rect(c,dx+w-11,dy,5,13,night);
  }
  rect(c,x+6,y-n*14,w*.45,12,gold);
}
function courtroomArt(c,b){
  switch(b.id){
    case 'jury':
      for(let j=0;j<3;j++){
        box(c,-175,-141+j*49,350,48,'#995433',bronze);
        seats(c,-165,-165+j*50,8,'#a63240');
      }
      rail(c,-172,-51,344,45);break;
    case 'stand':
      for(const x of [-124,124]){
        box(c,x-16,-178,32,158,'#6d352c',bronze);
        for(let j=0;j<3;j++)rect(c,x-12+j*9,-170,4,125,'#a96032');
        box(c,x-25,-187,50,16,'#a3623a',gold);
      }
      floor(c,-142,-201,284,14,'#88502e');
      poly(c,[[-152,-202],[0,-248],[152,-202]],'#753f2e',gold,4);
      clock(c,0,-218,33,cream,ink);
      floor(c,-4,-169,8,83,bronze);
      line(c,[[-72,-140],[0,-155],[72,-171]],ink,11);
      line(c,[[-72,-140],[0,-155],[72,-171]],gold,6);
      for(const s of [-1,1]){
        const x=s*69,y=-155-15*s;
        line(c,[[x-24,y+44],[x,y],[x+24,y+44]],gold,2);
        poly(c,[[x-28,y+43],[x+28,y+43],[x+13,y+58],[x-13,y+58]],'#b2742b',cream);
      }
      box(c,-120,-80,240,74,'#67312d',bronze);
      for(let i=-2;i<=2;i++){
        floor(c,i*43-18,-66,36,49,'#98502f','#451e24');
        diamond(c,i*43,-43,10,16,i===0?cream:'#b4733d',null);
      }
      floor(c,-140,-90,280,14,bronze);
      floor(c,-95,-104,22,17,night);
      poly(c,[[-84,-101],[-116,-128],[-124,-179],[-102,-162],[-88,-136]],'#fbe5b9');
      line(c,[[-84,-99],[-119,-168]],'#c79966',2);
      break;
    case 'gallery':
      for(let i=0;i<2;i++)seats(c,-80,-127+i*45,4,'#236357');
      rail(c,-82,-46,164,37);break;
    case 'rostrum':
      box(c,-125,-104,250,101,'#693327',bronze);rail(c,-121,-89,242,80);
      for(const x of [-87,0,87])folders(c,x-36,-118,73,x?2:4);
      break;
    case 'box':
      box(c,-54,-83,108,76,'#65372c');
      floor(c,-35,-65,70,12,night);
      oval(c,0,-33,11,11,gold,ink);break;
    case 'hour':
      box(c,-64,-67,128,64,'#884c36',gold);
      clock(c,0,-45,39,cream,ink);
      break;
    case 'seats':
      seats(c,-82,-72,4,'#83303a');rail(c,-88,-36,176,32);break;
    case 'files':folders(c,-36,-22,69,6);break;
    case 'files-west':folders(c,-48,-19,89,5);break;
    case 'bell':
      box(c,-39,-23,78,17,bronze);
      oval(c,0,-49,31,34,'#c38736',ink);
      floor(c,-37,-41,74,14,gold);
      rect(c,-3,-96,6,14,night);oval(c,0,-99,9,6,gold,ink);
      oval(c,-13,-62,6,11,cream);break;
    case 'bills':
      box(c,-104,-94,208,87,'#703935',bronze);
      for(let i=-2;i<=2;i++)news(c,i*38-16,-81+(i%2)*6,33,59);
      break;
    case 'aisle':
      seats(c,-123,-78,6,'#81393a');
      rail(c,-130,-48,260,41);break;
    case 'bar':rail(c,-114,-89,228,80);break;
  }
}

// Night walk. Amber arcade on the theatre side, violet ironwork opposite.
function poster(c,x,y,w,h,tint){
  floor(c,x,y,w,h,bronze);
  floor(c,x+4,y+4,w-8,h-8,'#322b52');
  oval(c,x+w*.53,y+h*.34,w*.32,h*.21,tint);
  poly(c,[[x+5,y+h*.72],[x+w*.57,y+h*.36],[x+w*.69,y+h*.6],[x+w-5,y+h*.43],[x+w-5,y+h*.8],[x+5,y+h*.8]],'#14172d',null);
  for(let i=0;i<2;i++)rect(c,x+8,y+h-20+i*7,w-16-i*9,3,cream);
}
function grave(c,x,y,w,h){
  oval(c,x,y-h+w*.48,w*.49,w*.48,'#76728d',ink,3);
  floor(c,x-w/2,y-h+w*.46,w,h-w*.46,'#716783');
  rect(c,x-w/2+1,y-h+w*.36,w-2,14,'#73718a');
  for(let i=0;i<3;i++)rect(c,x-w*.31,y-h*.51+i*10,w*.62,4,'#3b3557');
  diamond(c,x,y-h*.75,6,10,'#c8afad',null);
  box(c,x-w*.68,y-14,w*1.36,12,'#504a67','#aaa1be');
}
function theaterArt(c,b){
  switch(b.id){
    case 'poster':poster(c,-55,-139,110,134,'#c9515b');break;
    case 'marquee':
      box(c,-164,-172,328,163,'#652e47','#b37664');
      for(const s of [-1,1]){
        const x=129*s;
        floor(c,x-33,-157,66,138,'#874239');
        poster(c,x-25,-94,50,72,s<0?'#b35271':'#64b6c1');
        for(let j=0;j<9;j++)oval(c,153*s,-96+j*9,3,3,white);
      }
      for(let i=-2;i<=2;i++){
        const w=26,x=i*36;
        floor(c,x-w/2,-86,w,64,'#96654d');
        glass(c,x-w/2+1,-85,w-2,42,'#403454');
        rect(c,x-4,-38,9,3,cream);
      }
      stairs(c,0,-21,224,3,5,'#5e3249','#ca7872');
      for(let i=-3;i<=3;i++){
        const h=244-Math.abs(i)*23;
        box(c,i*39-19,-h,38,h-145,'#b53848',gold);
        for(const x of [i*39-9,i*39+9])rect(c,x,-h+6,4,h-158,'#f99e54');
      }
      oval(c,0,-191,42,42,night,gold,4);
      star(c,0,-190,30,cream,'#df894c',8);
      poly(c,[[-174,-157],[174,-157],[151,-102],[-151,-102]],'#a6314a',gold,5);
      floor(c,-145,-147,290,32,'#ffd895');
      for(const x of [-92,-46,0,46,92])star(c,x,-131,12,'#994038',null);
      for(const y of [-156,-104])row(c,-149,y,26,12,white,3);
      for(let i=0;i<15;i++)oval(c,-140+i*20,-98,8,6,gold,ink,1);
      glow(c,0,-134,143,'#ffb44d4e');
      break;
    case 'tickets':
      box(c,-51,-107,102,100,'#9b3843',gold);
      for(let i=-1;i<=1;i++)glass(c,i*28-12,-95,24,47,'#473452');
      box(c,-61,-45,122,10,bronze,cream);row(c,-34,-122,5,17,gold,5);
      break;
    case 'iron':
      for(const x of [-95,95]){
        stone(c,x-15,-147,30,142,'#48405c','#81708c');
        lantern(c,x,-160,'#272e48','#9ef0d2');
      }
      for(let i=-6;i<=6;i++){
        const x=i*12,y=-178+Math.abs(i)*9;
        floor(c,x-2,y,5,-y-9,'#292842');
        diamond(c,x,y,6,13,'#504d70','#141429');
      }
      for(const y of [-171,-144,-59,-23]){
        const a=y<-100?54:0;
        line(c,[[-80,y+a],[0,y],[80,y+a]],'#1c1934',10);
        line(c,[[-80,y+a-2],[0,y-2],[80,y+a-2]],'#7e87a1',3);
      }
      oval(c,0,-102,19,19,'#524461',steel,4);diamond(c,0,-101,7,13,cream,null);
      break;
    case 'yew':
      for(const x of [-67,0,67]){
        floor(c,x-7,-87,14,79,'#503545');
        for(let i=0;i<3;i++){
          const y=-37-i*51;
          poly(c,[[x-45+i*9,y],[x,y-(x?85:121)],[x+44-i*9,y]],i%2?'#285157':'#1a373e');
          line(c,[[x,y-61],[x-9,y-36],[x-13,y-44],[x-24,y-12]],'#34706c',4);
        }
      }
      break;
    case 'projector':
      box(c,-41,-42,82,38,'#373054',steel);
      for(const x of [-24,21])wheel(c,x,-61,24);
      poly(c,[[41,-36],[62,-43],[62,-12],[41,-20]],gold);break;
    case 'urn':
      floor(c,-22,-16,44,12,steel);
      oval(c,0,-44,27,27,'#625f7b',ink);
      floor(c,-31,-71,62,12,'#84718a');
      oval(c,0,-72,25,6,night);break;
    case 'stall':
      box(c,-52,-95,104,89,'#8a3242',gold);
      for(let i=-1;i<=1;i++)oval(c,i*24,-84,14,17,cream,bronze);
      shade(c,-63,-113,125,7,'#af3648',gold);break;
    case 'coffin':
      stone(c,-102,-81,204,71,'#524264','#796887');
      box(c,-111,-91,222,16,'#695c7c','#998da8');
      for(let i=-1;i<=1;i++)diamond(c,i*54,-43,14,19,'#47415f',steel);
      break;
    case 'coupe':van(c,300,'#51274a');break;
    case 'lantern':
      floor(c,-5,-109,10,100,night);floor(c,-19,-25,38,19,steel);
      lantern(c,0,-121,'#2c2744','#ffcb82');break;
    case 'slates':
      for(let i=-1;i<=1;i++)grave(c,i*76,-8,57,i===0?129:85);
      break;
    case 'row':
      for(let i=-1;i<=1;i++)grave(c,i*61,-7,43,i===1?73:90);
      break;
  }
}

function goblet(c,x,y,col){
  poly(c,[[x-10,y-29],[x+10,y-29],[x,y-14]],col,cream);
  rect(c,x-1,y-14,3,13,white);rect(c,x-7,y-2,16,3,cream);
}
function drink(c,x,y,s,tint){
  at(c,x,y,()=>{
    poly(c,[[-8,-1],[-8,-25],[-3,-30],[-3,-43],[4,-43],[4,-30],[9,-25],[9,-1]],tint);
    rect(c,-5,-21,11,12,cream);rect(c,-4,-43,8,4,gold);
    rect(c,-6,-26,2,20,'#ffffff8e');
  },s);
}
function booth(c,w,tint){
  box(c,-w/2,-99,w,95,'#543148','#d69250');
  const n=Math.floor(w/37),step=(w-14)/n;
  for(let i=0;i<n;i++){
    const x=-w/2+8+i*step;
    box(c,x,-86,step-1,49,tint,'#d67c70');
    oval(c,x+step/2,-68,3,4,gold,ink);
    box(c,x,-31,step-1,23,tint,'#e28c77');
  }
}
function jazzArt(c,b){
  switch(b.id){
    case 'lounge':booth(c,235,'#97334d');break;
    case 'velvet':booth(c,233,'#812f50');break;
    case 'booth':booth(c,281,'#a03756');break;
    case 'bar':
      box(c,-178,-163,356,148,'#4e2431',bronze);
      for(const x of [-121,0,121]){
        oval(c,x,-148,53,48,'#284557',gold,4);
        glass(c,x-52,-150,104,87,'#32445b','#ecd4a350');
        line(c,[[x-35,-150],[x+14,-186]],'#e5b29d7e',6);
      }
      for(const i of [-1,1]){
        const x=60*i;
        box(c,x-7,-202,14,129,'#784332',gold);
      }
      for(let j=0;j<2;j++){
        const y=-77-j*45;
        for(let i=0;i<11;i++)drink(c,-159+i*31+i%3*3,y,(i+j)%3?.85:.73,['#8b3736','#3c7855','#9a6a2f','#2b4959'][(i+j)%4]);
        floor(c,-170,y,340,6,bronze);
      }
      box(c,-187,-70,374,63,'#7c3d2c','#c48748');
      for(let i=-2;i<=2;i++){
        floor(c,i*71-31,-59,62,42,'#4f2b2c',bronze);
        diamond(c,i*71,-38,18,14,'#9d5739',gold);
      }
      for(const x of [-144,-83,67,107])goblet(c,x,-79,'#d94c5b');
      oval(c,0,-196,38,32,'#341d35',gold,4);
      star(c,0,-195,24,cream,bronze,6);
      row(c,-84,-178,3,16,gold);
      row(c,53,-178,3,16,gold);
      break;
    case 'brass':
      for(const s of [-1,1]){
        const x=48*s;
        line(c,[[x+s*14,-148],[x+s*43,-57],[x+s*33,-36],[x,-33],[x-s*20,-59],[x-s*10,-95]],ink,21);
        line(c,[[x+s*14,-148],[x+s*43,-57],[x+s*33,-36],[x,-33],[x-s*20,-59],[x-s*10,-95]],gold,15);
        poly(c,[[x-s*16,-75],[x-30,-123],[x+28,-123],[x+5,-81]],'#d6983c');
        oval(c,x,-125,32,12,'#653038',gold,5);
      }
      box(c,-109,-31,218,23,'#5d2739',bronze);
      break;
    case 'stage':
      box(c,-128,-159,256,154,'#421e3b');
      for(const s of [-1,1])for(let i=0;i<4;i++){
        const x=(93-i*18)*s;
        poly(c,[[x-17,-163],[x+16,-163],[s*91,-67],[x+13,-39],[x-17,-40],[s*75,-67]],i%2?'#982449':'#6e2040');
      }
      oval(c,0,-124,36,32,'#282337',gold);
      star(c,0,-123,21,cream,null);
      stairs(c,0,-47,258,4,10,bronze,cream);break;
    case 'globe':
      oval(c,0,-42,44,40,'#8e687f',gold,3);
      for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){
        if(Math.abs(i)+Math.abs(j)<4)rect(c,i*14-6,-47+j*13,12,11,(i+j)%2?cream:'#6fa8ac');
      }break;
    case 'tray':
      box(c,-39,-63,78,50,'#642f34',bronze);
      for(const x of [-24,0,24])goblet(c,x,-70,pink);
      for(const x of [-31,31])wheel(c,x,-9,8);break;
    case 'glass':
      box(c,-32,-53,64,47,'#84354a');
      drink(c,0,-56,1.42,'#326347');break;
    case 'piano':
      for(const x of [-108,98])floor(c,x,-63,11,59,night);
      box(c,-123,-145,246,94,'#371e30','#aa7849');
      floor(c,-114,-82,228,37,'#1b1427',bronze);
      for(let i=0;i<22;i++){
        rect(c,-108+i*10,-77,9,28,white);
        if(i%7!==2&&i%7!==6)rect(c,-101+i*10,-78,6,17,night);
      }
      floor(c,-39,-133,78,37,'#e5bf89');
      for(const x of [-33,5])for(let j=0;j<4;j++)rect(c,x,-125+j*6,27,2,'#765041');
      break;
    case 'drum':
      for(const x of [-52,52]){
        floor(c,x-2,-105,4,98,bronze);
        oval(c,x,-105,24,7,gold,ink);
      }
      oval(c,0,-52,49,49,'#763444',gold,5);
      oval(c,0,-52,38,38,cream,ink);
      star(c,0,-52,27,'#763444',ink);break;
    case 'table':
      floor(c,-10,-78,20,71,bronze);
      oval(c,0,-11,48,10,'#502131',ink);
      oval(c,0,-74,65,21,'#a5613a',gold);
      for(const x of [-28,28])goblet(c,x,-76,red);
      break;
  }
}

// Vieux Nice. Sienna plaster, green shutters and a stage a few steps
// away from the bar. The floor inlay repeats on the canopy.
function windowShutters(c,x,y,body){
  windowPane(c,x,y,true);
  for(const s of [-1,1]){
    floor(c,x+s*21-5,y-32,11,35,body);
    for(let i=0;i<5;i++)rect(c,x+s*21-4,y-27+i*6,10,2,'#acddad');
  }
}
function townhouse(c,w,tone,shutter){
  const half=w/2;
  box(c,-half,-191,w,186,tone);
  for(let i=-1;i<=1;i++){
    for(let j=0;j<2;j++)windowShutters(c,i*76,-141+j*56,shutter);
  }
  rail(c,-half+12,-101,w-24,24,'#354658');
  poly(c,[[-half-6,-190],[-half+13,-228],[half-31,-228],[half+9,-190]],'#ad4d32');
  for(let x=14-half;x<half-11;x+=15){
    line(c,[[x*.83,-226],[x,-193]],'#e09352',5);
    oval(c,x,-191,7,5,'#9b4b36',ink,1);
  }
  for(const x of [-82,82]){
    glass(c,x-27,-56,54,49,'#365954');
    shade(c,x-36,-51,72,5,'#b5343e',white);
  }
  floor(c,-30,-70,60,65,'#49302c');
  for(const x of [-22,2])floor(c,x,-65,20,52,'#804032');
  oval(c,10,-37,3,4,gold);
}
function amplifier(c,x,y,w,h,tint){
  box(c,x,y,w,h,'#33263a',tint);
  const x0=x+w*.5;
  for(let i=0;i<2;i++){
    const r=(i?.33:.19)*w,cy=y+h*(i?.69:.29);
    oval(c,x0,cy,r,r,'#172337',tint,3);
    oval(c,x0,cy,r*.43,r*.43,'#5d6e74',ink);
  }
}
function terraceArt(c,b){
  switch(b.id){
    case 'hotel':townhouse(c,239,'#dd9b62','#286863');break;
    case 'shutters':townhouse(c,265,'#e28b70','#257782');break;
    case 'cafe':
      box(c,-151,-174,302,169,'#c85f43','#e9a364');
      for(const x of [-95,0,95])windowShutters(c,x,-140,'#298078');
      floor(c,-129,-119,258,94,'#164951');
      for(const x of [-99,99])glass(c,x-23,-106,46,74,'#21585a');
      rect(c,-64,-110,128,45,'#3f2b33');
      for(let i=0;i<6;i++)drink(c,-54+i*21,-69,.83,i%2?'#409178':'#aa473a');
      box(c,-124,-54,248,47,'#24534e','#e7bb72');
      for(let i=-2;i<=2;i++)diamond(c,i*44,-29,14,9,'#b99261',cream);
      shade(c,-157,-110,313,15,'#eea332',white);
      oval(c,0,-134,45,24,'#2d6960',gold,3);
      for(const s of [-1,1]){
        poly(c,[[0,-132],[s*17,-148],[s*36,-141],[s*20,-141]],white,null);
      }
      diamond(c,0,-133,5,12,cream,null);
      break;
    case 'mic':
      box(c,-152,-178,304,168,'#9b3d34',bronze);
      floor(c,-139,-172,278,132,'#50212c');
      for(const s of [-1,1]){
        for(let i=0;i<4;i++){
          const x=s*(106-i*25);
          poly(c,[[x-24,-174],[x+24,-174],[s*115,-82],[x+30,-30],[x-24,-30],[s*97,-83]],i%2?'#bc3b3e':'#8c2734');
        }
        floor(c,s*109-24,-92,48,11,gold);
      }
      for(let i=-2;i<=2;i++)oval(c,i*55,-171,32,15,'#b22d35',ink);
      row(c,-133,-178,15,19,cream,4);
      stairs(c,0,-37,320,4,8,'#894831','#e6a558');
      oval(c,0,-45,72,14,'#dc9c53');
      floor(c,-4,-112,8,66,'#97a69f');
      oval(c,0,-45,25,5,night,steel);
      floor(c,-12,-136,24,31,'#ccd5cb');
      for(let i=0;i<5;i++)rect(c,-9,-133+i*6,18,3,steel);
      line(c,[[7,-106],[13,-51],[39,-36],[77,-48],[138,-51]],ink,3);
      glow(c,0,-129,77,'#ffb1644a');break;
    case 'guitar':
      at(c,0,-32,()=>{
        c.rotate(.23);
        oval(c,0,0,26,26,'#ae512e',ink);
        oval(c,0,-23,18,17,'#da7c35',ink);
        floor(c,-5,-69,10,58,'#6b392a');
        oval(c,0,-13,9,10,ink);
        for(const x of [-3,2])rect(c,x,-60,1,69,white);
      });break;
    case 'speaker':amplifier(c,-34,-126,68,118,'#e8c178');break;
    case 'amp':amplifier(c,-49,-138,98,133,'#6cb3ab');break;
    case 'olive':
      branch(c,0,0,1.08,['#32645a','#578453','#8ba44e'],true);break;
    case 'delivery':
      van(c,244,'#d7bc8f');
      diamond(c,49,-73,29,20,'#276760',white);
      break;
    case 'chair':case 'chair-east':
      for(const s of [-1,1]){
        const x=s*42;
        for(const d of [-1,1])floor(c,x+d*16,-49,5,43,'#623829');
        box(c,x-20,-76,40,31,'#bb433f');
        box(c,x-23,-36,46,11,'#ebac6c');
      }
      floor(c,-3,-69,6,63,steel);
      oval(c,0,-65,49,12,cream,bronze);
      goblet(c,0,-68,'#ed803a');
      if(b.id==='chair-east'){
        // A striped awning and a stemmed glass mark the east terrace.
        floor(c,48,-137,7,69,bronze);
        for(let i=0;i<9;i++){
          const x=-67+15*i,col=i%2?cream:'#b54442';
          poly(c,[[x,-129],[x+15,-129],[x*.5+7,-156],[x*.5,-156]],col,ink,1);
          oval(c,x+7,-128,7,6,col,ink,1);
        }
        floor(c,-28,-146,56,5,cream);
        oval(c,-24,-64,12,4,white,bronze);
        oval(c,-24,-70,7,6,'#e6a351',bronze);
      }
      break;
    case 'shade':
      floor(c,-5,-155,10,148,'#bd8246');
      oval(c,0,-14,27,9,'#896041',ink);
      oval(c,0,-145,109,36,'#db3e40',ink,3);
      for(let i=-4;i<5;i+=2){
        poly(c,[[0,-181],[i*22-12,-127-i*i*1.1],[i*22+12,-127-i*i*1.1]],cream,null);
      }
      for(let i=-4;i<=4;i++)oval(c,i*23,-119-i*i*1.5,13,9,i%2?'#ba4442':cream,ink,1);
      oval(c,0,-183,6,8,gold,ink);
      break;
  }
}

function barrier(c,b,u){
  const a=b.w/2-9,light=b.opened?green:red;
  const [,body,edge,trim]=palette[u];
  for(const x of [-a,a]){
    box(c,x-9,-57,18,52,u===moon?'#632237':body,u===moon?bronze:trim);
    rect(c,x-5,-48,10,13,light);
    glow(c,x,-42,17,light+'95');
  }
  if(b.opened)return;
  switch(u){
    case studio:
      hazard(c,-a,-43,a*2,18);break;
    case paris:
      floor(c,-a,-45,2*a,21,'#eee5c8',ink);
      for(let x=-a+6;x<a-10;x+=25)rect(c,x,-45,11,21,'#b0474b');
      break;
    case pit:
      floor(c,-a,-45,a*2,16,'#78372a',edge);
      for(let i=-2;i<=2;i++)rect(c,17*i,-41,6,8,'#d5954c');
      break;
    case rain:
      for(const y of [-42,-30,-18]){
        rect(c,-a,y,2*a,4,y===-30?pink:aqua);
        rect(c,-a,y-5,2*a,14,'#eb80db43');
      }
      break;
    case moon:
      for(let i=0;i<9;i++){
        const d=i-4,x=d*a/4,y=-17-d*d*1.7;
        oval(c,x,y,9,5,null,ink,7);
        oval(c,x,y,9,5,null,i%2?gold:bronze,3);
      }
      break;
    case desert:
      for(let i=-1;i<=1;i++)outcrop(c,i*a*.63,-5,a*.78,42-i*10,'#8e5643','#e5b075');
      break;
    case law:
      rail(c,-a,-41,a*2,36);break;
    case palace:
      for(let i=-4;i<=4;i++){
        const x=i*a/5;
        floor(c,x-2,-44,4,38,steel);diamond(c,x,-47,6,9,steel,ink);
      }
      floor(c,-a,-36,2*a,6,steel);break;
    case club:
      for(const [w,t] of [[11,ink],[6,'#eb546a']])line(c,[[-a,-44],[0,-24],[a,-44]],t,w);
      break;
    case nice:
      for(let i=0;i<2;i++){
        line(c,[[-a,-45+i*13],[-11,-26+i*13],[a,-42+i*13]],ink,6);
        box(c,-14,-32+i*13,23,9,i?red:steel,cream);
      }
      break;
  }
}
const artists={
  [studio]:studioArt,[paris]:parisArt,[pit]:playgroundArt,[rain]:rainArt,[moon]:monteroArt,
  [desert]:desertArt,[law]:courtroomArt,[palace]:theaterArt,[club]:jazzArt,[nice]:terraceArt
};
const entranceScale={
  [studio]:{lens:[.89,.83]},[paris]:{corner:[1,.735]},[pit]:{},
  [rain]:{crystal:[1,.67]},[moon]:{sun:[1,.77]},[desert]:{monument:[1,.72]},
  [law]:{stand:[1,.74]},[palace]:{marquee:[1,.74]},[club]:{bar:[1,.79]},[nice]:{mic:[1,.95]}
};
function prop(c,room,b,time,{player}={}){
  const base=b.y+b.h/2;
  c.save();
  c.translate(b.x,base+FOOT);
  if(player&&player.y<base&&player.y>base-280&&Math.abs(player.x-b.x)<=b.w/2+12)c.globalAlpha*=.38;
  if(!b.opened)oval(c,0,-3,b.w*.51,Math.min(14,b.h*.17),'#140c2c62');
  if(b.id==='pass')barrier(c,b,room.universe);
  else{
    // Keep the skyline and clock faces visible above the entrance plaza.
    const cap=entranceScale[room.universe][b.id];
    if(cap)c.scale(cap[0],cap[1]);
    artists[room.universe](c,b);
  }
  c.restore();
}
function air(c,room,layout,time,{reducedMotion=false}={}){
  const t=reducedMotion?0:time,u=room.universe;
  c.save();c.translate(0,FOOT);
  if(u===studio){
    for(let i=0;i<3;i++){
      const a=i/3*TAU+t*.79;
      const x=840+316*Math.cos(a),y=669+114*Math.sin(a);
      const tint=[green,red,aqua][i];
      line(c,[[840,669],[x,y]],tint+'7f',2);
      oval(c,x,y,10,6,tint,cream);
      glow(c,x,y,51,tint+'ae');
    }
  }else if(u===paris||u===rain){
    const wind=u===paris?-.26:.05;
    for(let i=0;i<138;i++){
      const y=(i*167+484*t)%1010+38,x=(113*i)%1680+80+y*wind;
      line(c,[[x,y],[x+wind*19,y+19]],u===paris?'#d1e8ff68':'#7adecfa2',1.8);
      if(i%6===0){
        const r=(i+t*14)%17;
        oval(c,90+65*i/6,618+41*Math.sin(i),r,r*.38,null,'#e5e9ef73',1);
      }
    }
    if(u===paris)for(let i=0;i<11;i++){
      at(c,1732-(i*149+t*118)%1640,94+(i*137+t*26)%917,()=>{
        c.rotate(t+i*4);floor(c,-6,-10,12,20,'#f1e4ce','#9e8873');
        for(let i=0;i<3;i++)rect(c,-4,-6+i*4,7,1,steel);
      });
    }
  }else if(u===pit||u===desert){
    for(let i=0;i<39;i++){
      const x=75+(i*251+t*(u===pit?37:80))%1620,y=120+i*319%870+17*Math.sin(i+t);
      if(u===pit){
        at(c,x,y,()=>{
          c.rotate(t+i);diamond(c,0,0,3,8,i%2?'#a5372589':'#6a39298c',null);
        });
      }else{
        line(c,[[x-38,y+5],[x,y],[x+42,y+2]],'#ffdeaa72',2);
        glow(c,x,y,47,'#ffcd895a');
      }
    }
  }else if(u===moon){
    for(let i=0;i<36;i++){
      const x=82+(i*251)%1653+18*Math.sin(t+i),y=(i*67+t*34)%316;
      star(c,x,201+y,3+i%6,cream,null,4);
      oval(c,x,1023-y,2+i%4,4+i%4,gold);
      glow(c,x,1023-y,21,'#ff651874');
    }
  }else if(u===law){
    const a=t*.95;
    line(c,[[820,679],[820+70*Math.sin(a),679-38*Math.cos(a)]],white,2);
    for(let i=0;i<14;i++){
      const x=130+(i*147)%1598,y=527+(i*109)%274;
      glow(c,x,y,35+11*Math.sin(i+t),'#ffc76660');
    }
  }else if(u===palace){
    for(let i=0;i<16;i++){
      const x=660+(i*167+t*31)%997,y=537+201*Math.sin(t*.6+i);
      oval(c,x,y,89,13,'#c0d0f11f');
      oval(c,x+49,y-7,57,15,'#c5edfa11');
    }
  }else if(u===club){
    for(let i=0;i<3;i++){
      const x=875+300*Math.cos(t+i*TAU/3),y=692+96*Math.sin(t+i*TAU/3);
      const tone=['#f18bb9','#f9d681','#5ad5ef'][i];
      poly(c,[[879,298],[x-74,y],[x+74,y]],tone+'38',null);
      oval(c,x,y,74,22,tone+'77');
    }
  }else{
    for(let i=0;i<17;i++){
      const x=77+96*i,y=280+Math.sin(i*.4)*22;
      const tone=[red,cream,aqua][i%3];
      if(i)line(c,[[x-96,280+Math.sin((i-1)*.4)*22],[x,y]],'#422c2a',3);
      oval(c,x,y+11,7,11,tone,ink);
      glow(c,x,y+11,35+13*Math.sin(i+t),tone+'aa');
    }
  }
  c.restore();
}

// Each base is one independent sprite. Keep environmental motion and
// markings in their own layers so that the clean cutouts work in the atlas.
const sprites={
  [studio]:{
    rack:'Baies de calcul. Deux racks bleutés de huit modules étroits chacun. Aligner les diodes ambre et vert menthe devant des logements noirs, découper les coins de tôle supérieure.',
    left:'Caméra de gauche. Petit boîtier sur trépied d’acier, lentille cerclée de cyan et cordon plongeant à droite. Ménager les jours entre les jambes.',
    lens:'Caméra de capture. Grand œil optique noir avec iris vert, douze repères sur la bague et deux éclats blancs. Double rang de diodes, poignée haute, trois jambes télescopiques à colliers d’or et fil vert.',
    right:'Caméra de droite. Appareil compact à objectif cerclé d’orange, diodes de réglage, gaine chaude et trois pieds sur patins noirs.',
    wall:'Mur de contrôle. Six moniteurs en deux rangées de trois dans un châssis indigo. Fines grilles bleues, barres de signal vertes et cyan, témoin rouge au coin inférieur droit.',
    reel:'Bobines de sauvegarde. Deux grandes roues gris acier percées de cinq trous noirs et reliées par une bande tendue au sommet. Noyaux clairs.',
    crane:'Bras de prise de vue. Dessiner un coude jaune articulé en trois rotules métalliques qui part d’un chariot à roulettes et suspend une petite optique cyan à droite.',
    battery:'Accumulateur. Bloc de métal bleu, bornes rouge et verte saillantes et une bande de diagonales noires et jaunes en façade.',
    pass:'Barrière du plateau. Fermée avec traverse rayée jaune et noire et témoins rouges sur les deux montants. Ouverte sans traverse, témoins verts et vide transparent au centre.',
    lamp:'Projecteur de plateau. Large optique crème dans un caisson carré sur pied étroit. Semelle horizontale noire et halo blanc très court.',
    desk:'Postes des développeurs. Long pupitre bleu-gris à trois écrans vert d’eau sur supports séparés. Trois groupes de touches claires avec barre inférieure jaune.',
    rear:'Caméra arrière. Petit capteur sur trépied métallique à bague rouge et points lumineux de même teinte, poignée supérieure ouverte et gaine souple.',
    slate:'Clap de prise. Plaque ardoise aux filets blancs sans texte. Lame supérieure zébrée entrouverte vers la droite autour d’un pivot rond.',
    leads:'Rouleau de câbles. Cinq boucles elliptiques superposées, alternance de gaine noire et de gaine rouge. Faire remonter la prise grise à droite.'
  },
  [paris]:{
    arch:'Passage voûté. Mur appareillé de blocs couleur calcaire, arche sombre à moulure crème, grille de fond, large corniche et clé de voûte saillante.',
    kiosk:'Kiosque des journaux. Quatre unes ivoire à bandeaux rouges derrière une devanture vert bouteille, toiture à pans inclinés et petit fleuron de laiton.',
    corner:'Immeuble du carrefour. Façade d’angle en pierre blonde à coupole nervurée vert-de-gris. Centrer une horloge au-dessus des fenêtres hautes. Toit de zinc à cheminées, lucarnes, garde-corps noirs et boutiques à stores rouges.',
    lamp:'Réverbère du boulevard. Fine colonne graphite évasée au pied, lanterne de verre ambré à nervures sombres sous un chapeau pointu.',
    balcony:'Immeuble des balcons. Toit d’ardoise et lucarnes, deux cheminées rouges, rangs de baies chaudes et froides et ferronneries. Boutiques rayées au pied de la façade rose grisée.',
    grate:'Avaloir en fonte. Six longues ouvertures verticales très sombres dans une plaque grise épaisse et biseautée.',
    pass:'Barrière de voirie. Fermée avec lisse blanche à bandes rouges et deux feux rouges. Ouverte avec les deux montants seuls et leurs feux verts.',
    paper:'Liasse de journaux. Cinq feuilles ivoire légèrement décalées, cartouche rouge et colonnes en aplats sous un lien ocre vertical.',
    chestnut:'Marronnier du boulevard. Feuillage d’automne en masses rouille et or, ramure brune visible et large bac de terre cuite.',
    bench:'Banc du square. Quatre longues lattes de bois châtain vernies sur deux pieds de fonte bleu nuit avec rebords éclairés.',
    metro:'Bouche de métro. Deux tiges de fonte verte à globes orange aux extrémités d’un escalier bleuté. Barrette supérieure à huit lampes claires sans texte.',
    stand:'Présentoir à journaux. Trois journaux clairs décalés dans un bac ouvert vert profond, rebord émaillé plus clair.',
    cab:'Taxi du carrefour. Véhicule bordeaux de profil, capot à gauche et vitrage bleu. Un liseré crème relie les deux feux sur la carrosserie.',
    'lamp-east':'Lanterne de l’est. Tête jaune en verre à monture bleu nuit, petit bouton doré et socle rectangulaire en fonte.'
  },
  [pit]:{
    tyre:'Pneu couché. Anneau elliptique de gomme gris brun à intérieur ajouré. Évoquer les sculptures par douze entailles noires sur le flanc.',
    swing:'Balançoire vide. Deux portiques en tubes rouille, traverse ocre et deux chaînes décalées vers la droite. Planche de bois inclinée, espaces transparents.',
    pit:'Bord de la fosse. Évider cinq couronnes irrégulières de sédiments couleur miel, cuivre et terre brûlée vers un fond presque noir. Deux piquets de bois au premier plan et une corde blonde qui fléchit entre eux.',
    slide:'Toboggan de tôle. Échelle gris fer sur la gauche et glissière raide beige avec un bord vermillon, retour horizontal près du sol à droite.',
    tree:'Arbre mort de la cour. Dessiner cinq grandes branches sombres aux extrémités cassées et un tronc irrégulier strié de brun clair, sans feuillage.',
    bucket:'Seau oublié. Petit récipient de plage rouge brique à bord ovale ocre, intérieur sombre et anse de fil de fer relevée.',
    round:'Tourniquet. Plateau circulaire jaune vu en ellipse, tranche épaisse orangée et cinq mains courantes rouge rouille repliées sur le pivot central.',
    post:'Panneau de la clôture. Petite plaque bois miel à trois filets de peinture brune, sur un montant massif de bois fendu.',
    pass:'Portillon de la fosse. Fermé avec planche brune cloutée de cinq têtes dorées et balises rouges. Ouvert sans planche, les deux feux passent au vert.',
    wire:'Clôture basse. Trois fils noirs horizontaux à picots courts tendus entre deux poteaux de bois rouge, conserver les vides.',
    rocker:'Bascule. Long madrier incliné montant vers la droite, tranche jaune, deux poignées et pivot rond de bronze sur pied triangulaire gris.',
    ball:'Ballon dégonflé. Sphère brique à deux coutures noires courbes, petite touche de lumière près du quart supérieur gauche.',
    sandbox:'Bac à sable. Caisse longue de bois rouge, surface ocre clair ponctuée de gravillons et quatre boulons pâles sur le rebord.',
    trike:'Tricycle rouillé. Grande roue à gauche et petite à droite, guidon noir, cadre oblique vermillon et selle sombre.'
  },
  [rain]:{
    spire:'Flèche turquoise. Cinq aiguilles de cristal de tailles décroissantes depuis le centre. Faces cyan et roses en alternance, plinthe violette éclairée de huit diodes.',
    harp:'Harpe des pluies. Six conduits verticaux montant par degrés vers la droite. Reflets roses et cyan, traverse blanche oblique et base violette.',
    crystal:'Fontaine de la place. Un haut cristal rose à cœur turquoise et six cristaux latéraux, facettes taillées en flèche. Encadrer de deux jets arqués au-dessus d’une vasque bleu nuit sertie de losanges fuchsia.',
    'harp-east':'Orgue des gouttières. Aligner six tubes prismatiques de hauteurs croissantes, alternativement rose et bleu électrique, un trait clair en diagonale sur les extrémités.',
    'spire-east':'Flèche violette. Colonne centrale améthyste et quatre pics latéraux en dégradé rose et lavande, socle magenta à témoins turquoise.',
    gong:'Disque du balcon. Fin anneau lumineux rose et cinq cabochons autour d’un disque traversé par un losange mauve pointé de blanc.',
    drain:'Bouche de trop-plein. Caisson violet à dessus turquoise, cinq fentes horizontales bleu nuit bordées de métal sombre.',
    pass:'Rideau de lumière. Fermé avec deux filets turquoise et un rose, halos courts et potelets rouges. Ouvert avec passage entièrement transparent et voyants verts.',
    pipe:'Descentes jumelles. Deux conduites mauves côte à côte, ligne cyan sur les faces, embouchures ovales sombres cerclées de rose.',
    stage:'Scène de contrôle. Panneau allongé à cinq colonnes de segments lumineux de hauteurs inégales. Base cyan et crêtes roses sur fond prune.',
    steps:'Degrés de l’ouest. Six marches violet foncé à nez de marche lavande et cristaux bleus verticaux comme bornes aux extrémités.',
    orb:'Anneau rose. Sur un piédestal mauve, grand cercle rose ajouré à cinq pierres, cœur en losange violet et reflet clair excentré.',
    'orb-east':'Anneau cyan. Médaillon entouré d’un cercle de néon turquoise sur un socle mauve biseauté. Cinq points en couronne et losange central.',
    'steps-east':'Degrés de l’est. Large escalier de six assises teintées de mauve, les deux hautes balises de cristal renvoient la lumière des marches.'
  },
  [moon]:{
    cupola:'Rotonde des nuages. Dôme ocre à cinq côtes claires et boule d’or, cinq colonnes ivoire devant un fond mauve, trois marches de marbre pâle.',
    wing:'Aile de l’ouest. Six grandes plumes ivoire décalées vers la gauche, nervures d’or et socle de laiton biseauté.',
    sun:'Arcade du soleil. Arche de marbre nervurée sur deux piliers cannelés. Grand disque doré à seize rayons et étoile blanche au centre. Petits nuages ronds au pied des colonnes et trois marches claires.',
    'wing-east':'Aile de l’est. Éventail droit de six plumes blanches avec filets de lumière ocre sur un socle d’or bruni.',
    throne:'Trône de la cour. Dossier grenat à losange, accoudoirs dorés à sphères et éventail arrière de neuf longues pointes s’élevant vers le centre.',
    halo:'Auréole sur les nuages. Anneau ovale de métal jaune aux bords sombres, éclat blanc à quatre branches sur la partie haute droite.',
    mist:'Banc de nuages. Deux étages de masses claires aux ombres lilas, deux petits scintillements dorés et fond transparent.',
    bowl:'Vasque de la rampe. Coupe grenat à liseré or sur tige de bronze, cinq pointes de feu et cœur d’un jaune pâle.',
    pass:'Chaîne du seuil. Fermée avec neuf maillons en arc de cuivre et d’or entre deux potelets rouges. Ouverte avec feux verts et chaîne entièrement escamotée.',
    spike:'Pointe ardente. Long éclat de cristal rouge sombre à arête blanche, deux pans en facettes et bord droit plus foncé.',
    column:'Pilier de basalte. Base violacée et trois longues ouvertures verticales couleur de braise sur un fût plus étroit.',
    coal:'Grappe de braises. Trois grands cristaux de couleur grenat, le plus haut est au milieu et prend le reflet de la lave.',
    abyss:'Arcade des enfers. Reprendre en plus petit le cintre de l’arcade solaire. Assises rouge sombre, deux pointes de cristal ardent et disque de feu à cœur d’or.',
    altar:'Autel du feu. Long coffre de pierre prune à cinq losanges rouges cerclés d’or et foyer de flammes orangées sur l’autel.'
  },
  [desert]:{
    teeth:'Dents de la crête. Trois monolithes de grès brun, pointe centrale plus haute et deux arêtes latérales ocre aux faces striées.',
    shale:'Schistes érodés. Deux blocs à pans coupés se recouvrent, brun à gauche, terre d’ocre à droite. Souligner les bandes de sédiments.',
    monument:'Monument de pierre. Deux aiguilles verticales de grès rouge à pointes dissymétriques dominent un socle cassé. Entre elles, anneau suspendu cerné d’or, huit rivets et fragment de cristal en apesanteur.',
    tablet:'Tablette des lits secs. Stèle rocheuse dressée portant trois sillons en chevrons. Face supérieure au soleil et tranche droite presque brune.',
    arch:'Arche de la gorge. Deux piles minérales irrégulières sous une dalle fendue dont l’arête haute est blond clair. Laisser la trouée transparente.',
    stack:'Cairn de la ligne de crête. Quatre plaques minces de roche brune décalées en quinconce et plus courtes à chaque niveau.',
    anchor:'Borne de la passe. Petit rocher vertical à face brun sombre et sommet ocre taillé en biais sur une base large.',
    pass:'Éboulis du gué. Fermé avec trois rochers en gradins entre potelets rouges. Ouvert avec pierres retirées et deux repères verts.',
    slab:'Fragment annulaire. Dalle de pierre ocre aux stries claires, gravure en cercle d’un brun profond sur la face principale.',
    bone:'Arêtes fossiles. Sept os courbes de couleur ivoire en éventail sur une vertèbre horizontale à demi enfouie, extrémités irrégulières.',
    rock:'Bloc de la rive. Large masse anguleuse de grès brun, sommet doré et fines veines transversales interrompues à droite.',
    fissure:'Faille de grès. Deux blocs ocre disjoints par une crevasse noire en zigzag, le bloc de gauche plus haut que celui de droite.',
    stump:'Souche du lit sec. Tronc brun noir fendu en trois branches, sans écorce, émergeant d’une dalle de sable pâle.',
    cliff:'Corniche de schiste. Large table brune biseautée avec affleurement blond plus petit à sa droite et ligne de coupe sombre.'
  },
  [law]:{
    jury:'Tribune du jury. Trois rangs de huit fauteuils grenat sur degrés de bois brun, boutons dorés et balustrade de bois tourné au premier plan.',
    stand:'Banc des témoins. Fronton triangulaire à horloge ivoire, deux piliers de bois et balance d’or inclinée. Plume blanche dans un encrier noir à gauche du banc à cinq panneaux en losange.',
    gallery:'Tribune latérale. Deux rangs de quatre sièges vert foncé aux dossiers bordeaux. Petite balustrade de bois verni en avant.',
    rostrum:'Greffe des dossiers. Grande tribune de bois sombre à barreaux sculptés et trois piles de registres, celle du centre plus haute.',
    box:'Urne du greffe. Coffret de noyer à couvercle clair, fente horizontale noire et serrure ronde couleur laiton.',
    hour:'Pendule du greffe. Cadran clair à douze points entre deux ailes de bois brun, petite aiguille tournée à gauche.',
    seats:'Banc du public. Quatre sièges en bois à coussins rouges derrière une courte rambarde d’acajou.',
    files:'Pile des audiences. Six grands dossiers de cuir ocre ou vert foncé avec cartouches ivoire et fermoirs noirs à droite.',
    pass:'Barre de la salle. Fermée avec balustres de bois tourné entre voyants rouges. Ouverte sans balustrade, montants à feux verts.',
    bell:'Sonnette d’audience. Dôme de cuivre à reflet crème sur socle biseauté et bouton doré au bout d’une tige noire.',
    bills:'Tableau des audiences. Cinq avis crème en quinconce dans un cadre de bois verni, bandeau rouge et lignes de tailles différentes sans texte.',
    'files-west':'Registres de l’ouest. Cinq livres à dos de cuir alternant terre de Sienne et vert sombre, petit onglet jaune sur le dessus.',
    aisle:'Banquette de l’allée. Six fauteuils à dos grenat et boutons dorés sous une main courante de bois à barreaux.',
    bar:'Balustrade du fond. Rangée de fuseaux de noyer entre plinthe et main courante polie, garder tous les intervalles transparents.'
  },
  [palace]:{
    poster:'Affiche de séance. Disque de lumière corail derrière deux pans de décor bleu nuit, cadre de cuivre et deux bandes crème en bas.',
    marquee:'Marquise du Palace Theater. Sept ailettes écarlates en escalier, grande étoile de lumière et deux lignes d’ampoules. Enseigne crème à cinq petites étoiles rouges, deux affiches et cinq portes en retrait.',
    tickets:'Guichet de cinéma. Petit volume rouge à trois vitres fumées, tablette de laiton et cinq lampes individuelles sur la corniche.',
    iron:'Grille du cimetière. Treize barreaux bleu nuit en pointes de lance, doubles traverses en ogive et médaillon central. Piliers de pierre violette couronnés de lanternes vert pâle.',
    yew:'Ifs du cimetière. Trois silhouettes élancées de vert sombre à branches en étages, arbre central dépassant les deux autres.',
    projector:'Projecteur de la cabine. Deux grandes roues au-dessus d’un boîtier prismatique violet avec petite optique dorée tournée à droite.',
    urn:'Urne de pierre. Vasque mauve sur un socle rectangulaire, ouverture elliptique sombre et bord épais.',
    pass:'Portillon de service. Fermé avec neuf barreaux pointus et une traverse bleu acier entre deux feux rouges. Ouvert sans barreaux, poteaux à témoins verts.',
    stall:'Marchand de maïs. Trois grands cornets clairs dans un caisson rouge à auvent rayé écarlate et or.',
    coffin:'Caveau. Assises de briques mauves à trois incrustations sombres en losange et lourde dalle supérieure biseautée.',
    coupe:'Voiture de la séance. Long véhicule de profil couleur prune, vitres bleues et filet crème sur les portières, feux aux extrémités.',
    lantern:'Réverbère de la ruelle. Lanterne jaune pâle à nervures noires sur pied étroit avec une semelle d’acier.',
    slates:'Stèles du passage. Trois pierres violettes aux contours arrondis, la plus haute au centre. Petits losanges roses au-dessus des traits gravés.',
    row:'Stèles du fond. Trois pierres tombales grises et basses sur socles individuels, la dernière à droite plus courte.'
  },
  [club]:{
    lounge:'Salon du Club 30. Banquette rose sombre à dossier capitonné et boutons de laiton, coutures verticales et socle de bois.',
    bar:'Comptoir clandestin. Triple alcôve de verre fumé, deux rangs de bouteilles émeraude, grenat et miel, verres sur le comptoir d’acajou. Une étoile d’or dans le cartouche au-dessus de l’arcade centrale.',
    brass:'Cuivres du club. Paire de grands instruments dorés aux tubes recourbés en miroir et pavillons ovales en métal sombre sur une base bordeaux.',
    stage:'Petite scène de jazz. Rideaux carmin ouverts de chaque côté d’une étoile claire sur disque bleu nuit, escalier de quatre marches dorées.',
    globe:'Boule à facettes. Sphère mauve bordée d’or, petits carreaux réfléchissants crème et turquoise sur sa face avant.',
    velvet:'Banquette de velours. Dossier violet profond à boutons jaunes sur une assise cousue en panneaux, reflets rosés à la lisière.',
    tray:'Chariot à cocktails. Trois verres coniques roses sur un chariot de bois sombre à deux petites roues noires.',
    pass:'Entrée du club. Fermée avec cordon rose en creux suspendu entre deux montants rouges. Ouverte sans cordon et feux verts sur les montants.',
    glass:'Casier à bouteille. Une haute bouteille vert bouteille à étiquette ivoire et capsule dorée sur un caisson framboise.',
    piano:'Piano droit. Bois sombre à reflets d’acajou, clavier de vingt-deux touches blanches avec groupes de deux et trois noires et partition ouverte sur le pupitre.',
    drum:'Grosse caisse. Peau ivoire à grande étoile bordeaux dans un cercle doré. Deux cymbales de part et d’autre sur des pieds fins.',
    booth:'Grande banquette. Longue assise de cuir rouge à sections capitonnées, boutons dorés et arêtes rose clair sur un socle foncé.',
    table:'Table du club. Plateau ovale en noyer cerclé de bronze sur pied unique, deux verres rouges à tiges fines en vis-à-vis.'
  },
  [nice]:{
    hotel:'Immeuble du passage. Façade ocre à six fenêtres et volets verts, rambarde de fer et deux boutiques à stores rouges sous le toit à tuiles canal.',
    cafe:'Bar des Oiseaux. Devanture vert bouteille, trois fenêtres à persiennes turquoise et grand store rayé jaune et blanc. Oiseau ivoire sur enseigne ovale au-dessus des six bouteilles et du comptoir à losanges.',
    mic:'Estrade de Mado. Deux tentures écarlates retenues par des embrasses dorées, frise de quinze lampes et quatre marches de bois. Microphone argenté sur pied noir dans une tache de lumière avec un câble partant à droite.',
    shutters:'Façade aux volets bleus. Crépi rose saumon, deux étages de baies à lames turquoise, large balcon sombre et toiture de tuiles rouges.',
    guitar:'Guitare de la réserve. Caisse en bois brun et ocre à rosace ronde noire, manche court incliné et deux cordes claires.',
    speaker:'Enceinte du passage. Deux membranes noires de tailles différentes bordées de laiton dans une étroite caisse de bois sombre.',
    pass:'Câbles de la réserve. Fermé avec deux câbles suspendus et fiches rouge et grise entre montants rouges. Ouvert avec passage dégagé et voyants verts.',
    amp:'Amplificateur de scène. Caisson bleu noir à deux haut-parleurs cerclés de turquoise, gros boomer en bas et centres gris.',
    olive:'Arbre de la terrasse. Ramure brune et feuillage vert olive en bouquets, petites touches jaune or et grande jardinière de terre cuite.',
    delivery:'Fourgon du marché. Utilitaire crème avec large losange vert en flanc, pare-brise bleu et pneus à jantes claires.',
    chair:'Table de terrasse. Deux chaises rouges à assise de bois de part et d’autre d’une table ronde avec un petit verre orange.',
    shade:'Parasol de la place. Toile blanche et rouge à pans rayonnants et festons arrondis, bouton doré au sommet et long mât sur un pied ovale.',
    'chair-east':'Guéridon sous les volets. Plateau crème sur pied étroit et verre à pied orange, deux dossiers rouge brique et petit parasol rayé de crème et de rouge.'
  }
};

function district(u,plan,brief){
  return {plan,ground,prop,air,sprites:sprites[u],brief};
}
export default {
  [studio]:district(studio,capture,'Chez Clayton Software, quatre caméras entourent un plateau ovale aux trois mires vertes. Le rail contourne le plateau et bifurque au nord entre les appareils. Les postes des développeurs occupent le sud-ouest. À l’est, la traverse de sécurité donne accès au mur de contrôle.'),
  [paris]:district(paris,storm,'Le boulevard de Dernière Danse déploie ses chaussées en étoile autour du carrefour de l’orage. Quatre passages cloutés convergent sous la coupole vert-de-gris. La pluie ruisselle vers la bouche du métro et la voie barrée à l’ouest, derrière le kiosque aux journaux.'),
  [pit]:district(pit,playground,'Sur l’aire de Follow the Leader, deux demi-cercles desservent les jeux autour de la fosse. À l’ouest, la balançoire surplombe le tourniquet. À l’est, une piste depuis le toboggan rejoint la clôture. La marelle à la craie remonte de la bascule au bord de terre effondré.'),
  [rain]:district(rain,chromatica,'Les deux escaliers de Chromatica descendent du balcon de cristal à la place de Rain on Me. Un bassin en losange renvoie le rose des flèches et les filets turquoise des conduites. Les chemins en chevrons rejoignent le rideau lumineux de l’ouest et la scène orientale.'),
  [moon]:district(moon,montero,'La cour supérieure de Montero déploie ses marbres entre la rotonde et le trône. Deux rampes franchissent la ligne des arcades et plongent dans la galerie des braises. Sous le disque solaire, une arche plus petite en pierre rouge signale le seuil des enfers près de l’autel.'),
  [desert]:district(desert,dryBeds,'Les trois lits asséchés du désert de In the End serpentent entre les schistes et les dents de grès. L’anneau suspendu du monument reste visible depuis le gué. Suivre la branche marquée de côtes fossiles pour gagner le delta oriental ou couper par l’éboulis à l’ouest.'),
  [law]:district(law,courtroom,'Au tribunal de Minute Sapiens, l’horloge du tapis fait face au banc des témoins et à sa balance. Trois gradins à gauche et deux à droite ouvrent deux allées de largeurs différentes. La barre latérale raccourcit le trajet des dossiers du greffe vers les bancs du public.'),
  [palace]:district(palace,theater,'La marquise du Palace Theater borde la rue à l’ouest. Treize points de lumière sous le passage couvert conduisent au guichet puis à la grille du cimetière. La ruelle de service contourne les affiches et rejoint la voie des voitures par le portillon de fer.'),
  [club]:district(club,speakeasy,'Au Club 30, les verres du comptoir clandestin donnent sur une piste à damier. Deux diagonales de pas lumineux traversent la piste. Les banquettes forment des alcôves en périphérie. Un passage près des cocktails relie la petite scène au vestiaire du côté est.'),
  [nice]:district(nice,terrace,'Dans le Vieux Nice, la ruelle des volets bleus se resserre entre les boutiques avant de déboucher sur la terrasse du Bar des Oiseaux. Le comptoir jouxte l’estrade de Mado. Derrière le store, une venelle conduit aux réserves et au passage des câbles entre les enceintes.')
};
