// The plan uses actor centres. Add the offset to feet just once, when
// painting each layer, so ground paintings line up with the walkable paths.
import { TAU, rect, poly, line, oval, glow, floor, at, stone } from './mosaicFacadeBrushes.js';
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';

const villa='Commando', cinema='Heart Eyes', ore='Heavy Metal 2000', falls='Kung Pow';
const inferno='Metal: Hellsinger', flags='Overgrowth', farm='Redneck Rampage', desert='Rubber';
const pine='Siren Head', savanna='The Wild Thornberrys';
const high=(id,...dimensions)=>block(id,'tower',...dimensions);
const low=(id,...dimensions)=>block(id,'stacks',...dimensions);
const gate=(x,y,w=100)=>block('pass','gate',x,y,w,42);
const race=(world,...p)=>run(...STREET_ROUTES[world].slice(3),...p);

function estate(){
  const upper=[[80,252],[308,252],[308,96],[620,96],[620,235],[1074,235],[1074,96],[1386,96],[1386,252],[1740,252]];
  return {
    landmarks:[
      high('gazebo',189,431,147,130), high('west',460,415,150,157),high('villa',847,436,355,150),
      high('east',1218,430,121,163),high('arch',1454,439,180,144),low('bush',1627,428,111,125),
      low('urn',183,638,85,79),gate(304,638,136),low('hedge',423,638,82,82),
      low('spring',1633,685,132,100),high('palms',347,904,185,95),
      low('blooms',653,897,183,92),low('roses',1096,897,170,92),high('steps',1462,908,166,108),
      low('tower',836,111,174,90)
    ],
    sites:[site('A',308,96,'Balcon maritime','Seaside balcony'),site('B',1740,786,'Perron des jardins','Garden steps')],
    flow:race(villa,...upper.slice(2,7)),
    paths:[
      path('wall',54,...upper),path('palms',78,[80,550],[1740,550]),
      path('patio',57,[80,786],[1740,786]),path('pool',49,[706,550],[706,786],[988,786],[988,550]),
      path('axis',71,[847,786],[847,1040]),path('lawn',57,[80,252],[80,954],[166,1040],[1654,1040],[1740,954],[1740,252]),
      path('shortcut',55,[308,252],[304,550],[304,786]),path('orchard',48,[620,235],[620,550],[516,654],[516,1040]),
      path('portico',48,[1074,235],[1074,550],[1262,738],[1262,1040]),
      path('east',50,[1386,252],[1324,314],[1324,550],[1447,673],[1447,786])
    ]
  };
}

function driveIn(){
  const row=[[70,286],[246,110],[417,281],[621,102],[830,271],[1038,116],[1235,246],[1471,110],[1740,310]];
  return {
    landmarks:[
      low('ticket',182,428,154,124),high('cafe',464,440,188,135),
      high('screen',841,434,381,159),high('popcorn',1181,441,163,148),low('cab',1419,424,154,122),high('light',1627,402,101,142),
      low('sign',198,636,138,84),low('lamp',1468,641,84,86),gate(1578,641,113),low('booth',1684,641,82,81),
      low('car',370,900,197,107),low('wagon',674,916,182,93),
      low('projector',1082,916,144,90),low('sedan',1453,908,176,112)
    ],
    sites:[site('A',70,286,'Guichet nord','North ticket booth'),site('B',1740,790,'Sortie des voitures','Car exit')],
    flow:race(cinema,...row.slice(2,7)),
    paths:[
      path('beams',60,...row),
      path('seats',72,[70,537],[489,537],[660,708],[1006,708],[1177,537],[1740,537]),
      path('cars',69,[70,790],[539,790],[693,636],[978,636],[1132,790],[1740,790]),
      path('beam',63,[841,537],[841,708],[920,787],[920,1040]),path('circulation',53,[70,286],[70,884],[226,1040],[1584,1040],[1740,884],[1740,310]),
      path('kiosk',50,[246,110],[310,278],[310,537],[393,620],[393,790]),
      path('film',56,[621,102],[604,289],[604,651],[539,716],[539,1040]),
      path('wires',44,[1038,116],[1066,277],[1066,647],[1249,830],[1249,1040]),
      path('gate',58,[1471,110],[1557,344],[1557,537],[1578,537],[1578,790])
    ]
  };
}

function citadel(){
  const terrace=[[57,298],[238,117],[536,117],[679,260],[1017,260],[1172,105],[1421,105],[1577,261],[1740,261]];
  return {
    landmarks:[
      high('furnace',186,413,140,149),high('drill',473,418,202,157),
      high('hold',857,432,358,146),high('winch',1198,413,154,151),
      high('cave',1435,425,181,146),low('shard',1632,432,103,112),
      low('load',176,648,86,80),gate(296,648,139),low('lever',413,648,82,91),
      low('pit',1620,667,151,108),low('ore',335,914,156,111),
      low('cart',602,925,168,91),low('crate',1076,914,127,99),
      high('pylon',1426,919,141,100),low('feed',856,109,167,90)
    ],
    sites:[site('A',536,117,'Convoyeur supérieur','Upper conveyor'),site('B',1629,1040,'Décharge du puits','Pit dump')],
    flow:race(ore,...terrace.slice(1,6)),
    paths:[
      path('ridge',78,...terrace),path('ore',62,[57,535],[563,535],[736,708],[999,708],[1172,535],[1740,535]),
      path('edge',66,[57,298],[57,802],[295,1040],[1740,1040],[1740,261]),
      path('weigh',54,[57,766],[436,766],[585,617],[1112,617],[1265,770],[1740,770]),
      path('climb',46,[238,117],[296,175],[296,766]),path('extract',42,[679,260],[629,310],[629,601]),
      path('feed',44,[1017,260],[1072,315],[1072,637]),
      path('skip',58,[1421,105],[1320,206],[1320,535],[1479,694],[1479,770]),
      path('lift',78,[857,540],[857,1040]),path('west',52,[436,766],[459,789],[459,1040]),
      path('tail',63,[1265,770],[1265,1040])
    ]
  };
}

function training(){
  const switchback=[[91,213],[421,213],[521,113],[826,113],[685,254],[1132,254],[1253,133],[1512,133],[1740,361]];
  return {
    landmarks:[
      high('bamboo',189,409,132,145),high('stream',477,434,191,156),
      high('hall',834,438,304,153),high('fall',1184,437,187,154),
      high('pavilion',1438,434,164,132),high('cherry',1628,458,117,127),
      low('bell',193,660,152,91),low('pads',1450,661,91,92),
      gate(1560,661,109),low('lamp',1667,661,86,90),low('dummy',348,896,138,97),
      low('gong',643,931,154,91),low('drum',1082,897,143,94),
      low('jars',1440,915,178,103)
    ],
    sites:[site('A',685,254,'Lacet du dojo','Dojo bend'),site('B',1740,770,'Jardin du gong','Gong garden')],
    flow:race(falls,...switchback.slice(2,7)),
    paths:[
      path('ladders',60,...switchback),path('court',69,[91,553],[1740,553]),
      path('pontoons',64,[91,770],[616,770],[701,855],[969,855],[1054,770],[1740,770]),
      path('outer',53,[91,213],[63,241],[63,903],[200,1040],[1603,1040],[1740,903],[1740,361]),
      path('steps',84,[834,553],[834,1040]),path('lake',47,[421,213],[322,312],[322,770]),
      path('west',53,[685,254],[631,308],[631,553],[499,685],[499,1040]),
      path('east',55,[1132,254],[1046,340],[1046,553],[1261,768],[1261,1040]),
      path('pavilion',46,[1512,133],[1548,169],[1548,553],[1560,553],[1560,770])
    ]
  };
}

function amphitheatre(){
  const rim=[[78,316],[294,100],[495,100],[710,246],[929,302],[1175,102],[1382,102],[1539,259],[1740,259]];
  return {
    landmarks:[
      high('torch',180,442,134,144),high('bass',460,415,179,156),high('box',837,438,350,152),
      high('pipes',1179,424,181,149),high('crown',1450,422,161,131),
      low('chain',1620,407,112,118),low('cauldron',170,652,86,90),
      gate(289,652,131),low('bell',405,671,82,79),
      low('stone',1641,657,110,103),low('beat',350,914,183,104),
      low('fang',673,914,111,94),low('gong',1104,909,178,114),low('anvil',1471,910,130,110)
    ],
    sites:[site('A',710,246,'Balcon des cendres','Ash balcony'),site('B',837,1040,'Fosse des graves','Bass pit')],
    flow:race(inferno,...rim.slice(1,6)),
    paths:[
      path('arc',73,...rim),
      path('arena',62,[837,560],[1048,560],[1166,678],[1048,796],[626,796],[508,678],[626,560],[837,560]),
      path('tiers',64,[78,316],[62,421],[62,852],[250,1040],[1552,1040],[1740,852],[1740,259]),
      path('beat',49,[62,546],[415,546],[508,678],[471,757],[358,787],[62,787]),
      path('echo',55,[1740,546],[1325,546],[1166,678],[1325,787],[1740,787]),
      path('door',59,[294,100],[289,105],[289,787]),path('crust',41,[710,246],[605,351],[605,539],[626,560]),
      path('slag',45,[1175,102],[1060,217],[1060,548],[1048,560]),
      path('peak',44,[1382,102],[1325,159],[1325,546]),path('bass',82,[837,560],[837,1040]),
      path('horn',44,[508,678],[508,1040]),path('pyre',44,[1166,678],[1259,771],[1259,1040])
    ]
  };
}

function islands(){
  const ridge=[[84,223],[310,123],[491,251],[705,128],[912,253],[1075,115],[1270,239],[1501,110],[1740,312]];
  return {
    landmarks:[
      high('cairn',193,408,171,140),high('mill',470,434,178,154),high('house',812,430,284,143),
      high('belfry',1156,438,174,144),low('look',1434,427,168,139),
      high('pine',1618,437,119,124),low('rope',203,641,169,100),
      low('stone',1464,646,94,83),gate(1572,646,114),low('mast',1675,646,76,79),
      high('shelter',330,902,206,120),low('cart',662,908,153,95),
      high('spire',1117,899,136,103),low('rain',1459,918,150,106)
    ],
    sites:[site('A',912,253,'Col des bannières','Banner pass'),site('B',1740,824,'Terrasse des cordes','Rope terrace')],
    flow:race(flags,...ridge.slice(1,6)),
    paths:[
      path('crests',65,...ridge),path('bridge',88,[52,741],[338,748],[609,552],[824,649],[1048,528],[1362,774],[1740,824]),
      path('islands',56,[84,223],[52,410],[52,741],[225,1040],[1621,1040],[1740,824],[1740,312]),
      path('mill',43,[310,123],[321,331],[338,492],[338,748]),
      path('lash',50,[491,251],[600,302],[609,552],[457,767],[529,1040]),
      path('ridge',52,[1075,115],[1013,277],[1048,528],[976,723],[1087,815],[1205,812],[1261,921],[1261,1040]),
      path('garden',45,[1270,239],[1306,535],[1572,536],[1572,799]),
      path('gate',52,[1572,536],[1740,586]),path('pool',49,[457,767],[801,826],[1087,815]),
      path('spire',54,[824,649],[801,826],[907,1040])
    ]
  };
}

function paddocks(){
  const fences=[[71,298],[324,298],[324,112],[643,112],[643,255],[1071,255],[1071,119],[1397,119],[1397,307],[1740,307]];
  return {
    landmarks:[
      high('coop',188,451,158,124),high('mill',477,434,160,169),high('barn',839,433,331,146),
      high('silo',1187,432,156,147),high('shed',1426,428,160,141),
      low('barrels',1620,421,119,110),low('well',182,644,90,90),
      gate(297,644,123),low('post',406,644,76,87),low('trough',1619,693,163,116),
      low('wagon',331,896,170,104),low('hay',633,918,202,105),
      low('tractor',1113,916,212,105),low('stack',1448,914,154,90)
    ],
    sites:[site('A',1397,119,'Pré du silo','Silo pasture'),site('B',1740,793,'Porte des pâtures','Pasture gate')],
    flow:race(farm,...fences.slice(2,7)),
    paths:[
      path('fences',49,...fences),path('fields',55,[71,298],[71,1040],[1740,1040],[1740,307]),
      path('barn',99,[71,558],[500,558],[681,705],[949,705],[1138,558],[1740,558]),
      path('cow',60,[71,793],[505,793],[694,612],[943,612],[1231,793],[1740,793]),
      path('wheat',48,[324,298],[324,558],[297,558],[297,793]),path('trail',50,[643,255],[606,292],[606,645],[478,789],[478,1040]),
      path('grain',54,[1071,255],[1062,264],[1062,619],[1308,694],[1308,1040]),
      path('pond',44,[1397,307],[1313,307],[1313,558]),
      path('stable',74,[839,539],[839,1040])
    ]
  };
}

function forecourt(){
  const road=[[61,282],[295,201],[552,201],[853,201],[1132,201],[1456,201],[1740,282]];
  return {
    landmarks:[
      high('tower',193,409,133,156),low('pumps',476,438,191,136),
      high('motel',874,429,344,141),high('sign',1184,437,149,154),
      high('office',1449,423,162,140),low('yucca',1638,420,102,140),
      low('wheel',177,637,107,94),gate(294,637,111),low('cone',409,637,89,82),
      low('bin',1644,665,111,85),low('car',335,916,224,97),
      low('chairs',660,915,178,94),low('ice',1134,913,141,96),
      low('wreck',1469,916,185,93)
    ],
    sites:[site('A',295,201,'Virage de la route','Highway bend'),site('B',1740,773,'Parking du motel','Motel lot')],
    flow:race(desert,...road.slice(1,6)),
    paths:[
      path('highway',116,...road),path('lot',88,[61,557],[1740,557]),
      path('uturn',62,[777,557],[695,639],[695,714],[757,776],[983,776],[1050,709],[1050,625],[982,557]),
      path('roadside',63,[61,282],[61,949],[152,1040],[1651,1040],[1740,951],[1740,282]),
      path('dust',50,[295,201],[294,557],[294,773]),path('petrol',48,[552,201],[634,283],[634,557],[524,667],[524,1040]),
      path('diners',54,[1132,201],[1082,251],[1082,557],[1266,741],[1266,1040]),
      path('service',55,[1456,201],[1317,340],[1317,557]),
      path('traces',62,[61,773],[524,773],[696,690]),path('lobby',61,[1740,773],[1266,773],[1050,686]),
      path('pool',54,[866,776],[866,1040])
    ]
  };
}

function pines(){
  const trail=[[89,314],[297,112],[441,234],[711,102],[908,289],[1114,140],[1331,244],[1556,103],[1740,341]];
  return {
    landmarks:[
      high('trees',202,436,173,149),high('hut',480,436,184,158),
      high('mast',851,431,214,150),high('stand',1166,426,205,158),
      high('tower',1442,423,163,126),high('fir',1619,445,120,143),
      low('stump',192,623,110,93),gate(303,623,92),low('horn',418,607,84,75),
      low('camp',1625,679,156,108),high('firwood',328,900,165,94),
      low('spool',660,922,132,97),low('woodpile',1094,921,187,94),
      high('rocks',1443,907,154,98),low('transformer',657,432,95,120)
    ],
    sites:[site('A',1114,140,'Clairière des lignes','Power line clearing'),site('B',1740,773,'Coupe des bûcherons','Logging cut')],
    flow:race(pine,...trail.slice(2,7)),
    paths:[
      path('summit',50,...trail),
      path('woods',47,[89,314],[74,623],[61,846],[173,1040],[1400,1040],[1740,972],[1740,341]),
      path('line',66,[61,846],[303,751],[500,693],[498,573],[726,634],[857,558],[1055,743],[1355,617],[1740,555]),
      path('cables',52,[297,112],[343,342],[303,531],[303,751]),
      path('poles',41,[711,102],[594,340],[594,595],[489,932],[535,1040]),
      path('echo',55,[1114,140],[1012,345],[1043,604],[1198,648],[1335,542],[1331,244]),
      path('clearing',66,[489,831],[748,764],[936,795],[1055,743],[1242,845],[1558,796],[1740,773]),
      path('tower',49,[857,558],[748,764],[869,1040]),
      path('river',43,[1335,542],[1355,617],[1242,845],[1269,1040])
    ]
  };
}

function camp(){
  const track=[[62,216],[243,115],[427,229],[675,153],[811,268],[1007,217],[1250,109],[1406,252],[1740,173]];
  return {
    landmarks:[
      high('tree',177,415,159,153),high('tent',460,435,205,143),
      high('camper',843,437,349,151),high('acacia',1182,418,174,156),
      high('hide',1417,420,167,142),low('termites',1628,447,126,126),
      low('pond',184,639,146,86),low('sand',1455,649,78,82),
      gate(1553,649,110),low('post',1669,649,98,93),
      low('drums',369,900,199,97),low('camera',675,917,146,101),
      low('samples',1114,917,173,99),low('range',1457,910,168,104)
    ],
    sites:[site('A',62,216,'Piste du matin','Morning trail'),site('B',1740,910,'Mare du couchant','Sunset pool')],
    flow:race(savanna,...track.slice(2,7)),
    paths:[
      path('rise',70,...track),path('ridge',61,[62,216],[42,705],[188,994],[487,1040],[1174,1040],[1547,1032],[1740,910],[1740,173]),
      path('halt',84,[53,517],[352,561],[685,724],[936,762],[1193,619],[1448,515],[1740,560]),
      path('range',55,[124,828],[379,738],[706,556],[991,561],[1260,774],[1511,793],[1740,736]),
      path('tallgrass',48,[243,115],[306,288],[307,554],[379,738],[518,844],[557,1040]),
      path('jeep',51,[675,153],[612,347],[642,592],[827,791],[858,1040]),
      path('border',46,[1007,217],[1059,394],[1034,597],[1048,700],[1257,817],[1302,1038]),
      path('hidden',48,[1406,252],[1317,317],[1307,570]),
      path('gate',46,[1553,531],[1553,783])
    ]
  };
}
const layouts=new Map([[villa,estate],[cinema,driveIn],[ore,citadel],[falls,training],[inferno,amphitheatre],
  [flags,islands],[farm,paddocks],[desert,forecourt],[pine,pines],[savanna,camp]]);
const ink='#140f21',rim='#2e3147',zinc='#8796a2',steel='#4d5e75',ice='#d3edf4';
const scarlet='#ce3242',red='#ff534d',rose='#ff699f',gold='#ffd45c',cream='#fff0c8';
const soil='#ac603e',leather='#643236',copper='#df8845',sand='#f4c578';
const limeLight='#aedd6b',cyan='#5bfced',blue='#3886d8',mint='#48df9f',purple='#8953d2',magenta='#f24bbb';
function band(c,points,width,color,edge=ink){
  line(c,points,edge,width+5);line(c,points,color,width);
}
function kite(c,x,y,w,h,tint,edge=ink) {
  poly(c,[[x-w,y],[x,y-h],[x+w,y],[x,y+h]],tint,edge);
}
function gem(c,x,y,w,h,tint) {
  kite(c,x,y,w,h,tint);
  poly(c,[[x-w+2,y],[x,y-h+2],[x,y+1]],'#fff9e289',null);
  poly(c,[[x+w-2,y],[x,y+h-2],[x,y+1]],'#250f5677',null);
}
function rays(c,n,x,y,r,s,shade,w=2,offset=0){
  for(let i=0;i<n;i++){
    const t=i*TAU/n+offset,a=Math.cos(t),b=Math.sin(t);
    line(c,[[x+r*a,y+r*b],[x+s*a,y+s*b]],shade,w);
  }
}
function lamp(c,x,y,col=cyan,r=5){
  glow(c,x,y,4.2*r,col+'aa');
  oval(c,x,y,r+2,r+2,ink);oval(c,x,y,r,r,col);
  oval(c,x-1,y-1,r*.48,r*.48,cream);
}
function stripe(c,x,y,w,color=gold,h=10){
  rect(c,x,y,w,h,ink);
  for(let i=x+1;i<x+w-h-4;i+=h*1.6){
    poly(c,[[i,y+h-1],[i+h*.7,y+h-1],[i+h*1.4,y+1],[i+h*.7,y+1]],color,null);
  }
}
function stars(c,x,y,s,col){
  poly(c,[[x-s,y],[x-3,y-3],[x,y-1.6*s],[x+3,y-3],[x+s,y],[x+3,y+3],[x,y+1.6*s],[x-3,y+3]],col,null);
}
function bevel(c,x,y,w,h,tone,lit=zinc){
  floor(c,x,y,w,h,tone);
  rect(c,x+1,y+1,w-2,3,lit);rect(c,x+1,y+1,3,h-2,lit);
  rect(c,x+w-5,y+5,5,h-5,'#150d2d55');rect(c,x,y+h-5,w,5,'#150d2d74');
  if(w>41&&h>30)for(const a of [x+6,x+w-11])for(const b of [y+6,y+h-11]){
    rect(c,a,b,5,5,ink);rect(c,a,b,4,3,lit);
  }
}
function glass(c,x,y,w,h,tint,lit=ice){
  floor(c,x,y,w,h,tint);
  poly(c,[[x+2,y],[x+w*.48,y],[x+w*.21,y+h],[x+2,y+h]],lit+'41',null);
  rect(c,x+4,y+2,w-9,3,lit);
  rect(c,x+4,y+2,3,h-6,lit+'8c');
}
function ring(c,x,y,r,tint=ice,shade=ink){
  oval(c,x,y,r,r,shade,ink,3);oval(c,x,y,r-4,r-4,null,tint,3);
  rays(c,8,x,y,r-6,r-3,cream,2);
}
function wheel(c,x,y,r){
  ring(c,x,y,r,steel);rays(c,12,x,y,r*.79,r*.93,ink,4);
  oval(c,x,y,r*.57,r*.57,zinc,rim,1);oval(c,x,y,r*.28,r*.28,ink,ice,1);
}
function barrel(c,x,y,r,h,col){
  bevel(c,x-r,y-h,r*2,h,col,'#ebb778');
  for(const yy of [y-h*.8,y-h*.28])bevel(c,x-r-2,yy,r*2+4,6,rim,zinc);
  oval(c,x,y-h,r,7,col,ink);
  oval(c,x-r*.51,y-h,5,3,rim,zinc,1);
}
function wood(c,x,y,w,h){
  bevel(c,x,y,w,h,leather,copper);
  for(let i=x+7;i<=x+w-15;i+=12)rect(c,i,y+5,6,h-9,'#984e36');
}
function feather(c,x,y,dx,dy,col,light){
  poly(c,[[x,y],[x+dx*.42-dy*.16,y+dy*.42+dx*.16],[x+dx,y+dy],
    [x+dx*.58+dy*.16,y+dy*.58-dx*.16]],col);
  line(c,[[x,y],[x+dx*.68,y+dy*.68]],light);
}

const sides=[-1,1], jade='#177365', leaf='#56813d', moss='#879e46', fir='#18463e';
const tones={
  // Field, path, border, inner highlight, signal trim
  [villa]:  ['#317758','#f3d9a5','#947254','#fff3bd','#eab963'],
  [cinema]: ['#231c39','#45405e','#19203a','#8a81a6','#f75b8b'],
  [ore]:    ['#422348','#855075','#34243e','#d57767','#fe9b52'],
  [falls]:  ['#275e51','#c88c56','#713e32','#ffc883','#dc6655'],
  [inferno]:['#210e24','#532039','#190e22','#b15140','#ff633d'],
  [flags]:  ['#2d8d91','#bda76c','#55342e','#f2d89b','#fff5d5'],
  [farm]:   ['#939643','#c79652','#7b622c','#edc56b','#fcae46'],
  [desert]: ['#dd9652','#93705c','#88472e','#e9ba84','#7af2e1'],
  [pine]:   ['#163d3b','#685a4b','#252432','#877755','#ffd87d'],
  [savanna]:['#bc752c','#e7b858','#88452e','#f9d376','#ed9944']
};
function blades(c,x,y,scale,col,lit){
  at(c,x,y,()=>{
    for(const [a,b] of [[-13,-15],[0,-19],[14,-14]]){
      poly(c,[[0,0],[a*.33,b*.53],[a,b],[a*.39+4,b*.18]],col,null);
      line(c,[[0,-2],[a,b]],lit,1.3);
    }
  },scale);
}
function ripples(c,x,y,w,h,tint){
  for(let i=0;i<40;i++){
    const a=x+i*433%w,b=y+i*617%h;
    line(c,[[a,b],[a+20,b],[a+25,b-4],[a+37,b-4]],tint,i%2?2:3);
  }
}
function heart(c,x,y,s,col){
  at(c,x,y,()=>{
    poly(c,[[0,-7],[-7,-15],[-17,-15],[-23,-8],[-22,0],[0,21],[22,0],[23,-8],[17,-15],[7,-15]],col,ink,2.2);
    line(c,[[-17,-6],[-15,-10],[-10,-10]],cream,3);
  },s);
}
function flame(c,x,y,r){
  at(c,x,y,()=>{
    glow(c,0,-12,32,'#ff4328a6');
    poly(c,[[-9,0],[-13,-18],[-7,-13],[-3,-39],[5,-23],[5,-16],[11,-24],[13,-7],[7,0]],red,'#7c1831');
    poly(c,[[-7,-1],[-4,-17],[-1,-10],[3,-24],[7,-2]],gold,null);
    poly(c,[[-3,0],[0,-12],[4,0]],cream,null);
  },r);
}
function terrace(c,x,y,w,h){
  const outline=[[-.95,-.29],[-.7,-.85],[-.41,-.98],[.02,-.87],[.56,-.99],[.98,-.31],[.92,.47],[.64,.77],[.05,1],[-.49,.89],[-.97,.28]];
  for(const [v,col] of [[48,'#493538'],[36,'#79473b'],[14,'#b88355'],[3,'#485c33'],[0,'#98a441']]){
    poly(c,outline.map(([a,b])=>[x+a*w,y+b*h+v]),col,'#382538',1.8);
  }
  for(let i=0;i<28;i++){
    const a=(i*881%128-64)*.01*w,b=(i*643%111-56)*.01*h;
    blades(c,x+a,y+b,.52+i%4*.13,leaf,limeLight);
  }
  for(let i=0;i<7;i++){
    const x0=x+(i-3)*w*.19,y0=y+h*(1-Math.abs(i-3)*.1);
    line(c,[[x0,y0+10],[x0+2,y0+18],[x0-6,y0+39]],'#582e2e',4);
  }
}
function bed(c,w){
  rect(c,0,0,1880,1120,tones[w][0]);
  if(w===villa){
    for(let i=0;i<24;i++)rect(c,i*80,0,43,1130,'#a4eb6330');
    for(const [x,y,a,b] of [[80,96,230,151],[370,317,195,181],[1133,328,168,173],[500,578,177,170],[1045,589,154,158],[1275,842,371,170]]){
      floor(c,x,y,a,b,'#19543a','#718e3c');rect(c,x+14,y+14,a-28,b-28,'#5da552');
      for(let j=0;j<20;j++){
        const xx=x+24+j*67%(a-49),yy=y+24+j*73%(b-49);
        oval(c,xx,yy,8,7,'#2e7039');oval(c,xx+2,yy-3,4,3,j%2?rose:gold);
      }
    }
  }else if(w===cinema){
    for(let y=22;y<1100;y+=68)for(let x=14;x<1840;x+=114){
      rect(c,x,y,112,66,'#332c4b');rect(c,x+1,y+1,109,3,'#fff8ed0e');
    }
    for(const x of [348,650,1028,1401]){
      const col=x<800?'#d335736a':'#208fcc66';
      glow(c,x,772,235,col);
      for(let i=0;i<25;i++){
        rect(c,x-85+i*31%171,603+i*29%231,11+i%35,3,col);
      }
    }
  }else if(w===ore||w===inferno){
    const hot=w===inferno;
    for(let y=-26;y<1260;y+=122)for(let x=-78;x<1880;x+=161){
      const a=x+((y+26)%244?80:0);
      poly(c,[[a-78,y-11],[a-38,y-52],[a+69,y-46],[a+76,y+27],[a+23,y+55],[a-71,y+41]],
        hot?'#32132c':'#542858',hot?'#5e1b31':'#67245e',3);
      line(c,[[a-66,y],[a-37,y-40],[a,y-37]],hot?'#631829':'#813861',4);
    }
    for(let i=0;i<19;i++){
      const x=i*193%1720,y=i*363%998;
      const crack=[[x,y],[x+49,y-21],[x+103,y-23],[x+92,y-49],[x+171,y-76]];
      band(c,crack,hot?13:7,hot?'#9e1735':'#92245e',ink);line(c,crack,hot?'#fc6333':'#d37fcf',3);
    }
    if(!hot)for(let k=0;k<5;k++){
      const y=275+k*142;
      band(c,[[11,y+86],[233,y],[459,y+70],[721,y-144],[925,y-109],[1106,y+44],[1364,y-42],[1792,y]],21,'#2b1c335f','#31142e6d');
    }
  }else if(w===falls){
    for(const [x,y] of [[447,470],[1219,455]]){
      const way=[[x,y],[x-49,590],[x+32,757],[x-11,862],[x+100,1040]];
      band(c,way,228,'#c7dab1','#254742');line(c,way,'#44afab',207);line(c,way,'#227b88',150);
      ripples(c,x-76,y,134,524,'#97ffea78');
    }
    for(let i=0;i<100;i++){
      const x=i*2047%1830,y=i*863%1110;
      oval(c,x,y,30,16,i%2?'#729752':'#52853b','#264c36');
      oval(c,x,y-4,17,9,'#94ad5c');oval(c,x,y-6,9,5,rose);
    }
  }else if(w===flags){
    for(let i=0;i<9;i++)ripples(c,5+i*205,20,155,1052,i%2?'#5fcad1':'#236e83');
    for(const [x,y,a,b] of [[170,198,193,164],[600,160,197,135],[1102,163,205,158],[1615,141,220,150],
      [236,496,161,180],[510,441,174,138],[800,468,210,177],[1138,425,161,146],[1510,477,298,140],
      [358,847,202,177],[726,925,195,142],[1092,872,159,148],[1512,859,258,194]]){
      terrace(c,x,y,a,b);
    }
  }else if(w===farm){
    for(let y=61;y<1020;y+=236)for(let x=42;x<1740;x+=372){
      rect(c,x,y,353,228,'#664328');
      for(let j=0;j<11;j++){
        const yy=y+j*20;
        line(c,[[x+2,yy+9],[x+349,yy+9]],'#aa622c',15);
        for(let i=0;i<12;i++){
          const xx=x+8+i*29;
          rect(c,xx,yy+5,23,9,j%2?'#859139':'#aba543');rect(c,xx+4,yy+5,15,3,'#d7c65a');
        }
      }
    }
    poly(c,[[172,550],[642,449],[992,469],[1505,544],[1434,828],[1050,986],[297,950]],'#af8543','#7c602a',13);
  }else if(w===desert){
    for(let i=0;i<80;i++){
      const x=i*347%1810,y=i*173%1100;
      poly(c,[[x-99,y],[x-33,y-23],[x+46,y-17],[x+89,y],[x+12,y-7]],i%2?'#ffeb9a3e':'#8c301d34',null);
    }
    floor(c,227,326,1266,640,'#ae805e','#844b38');
    for(let x=335;x<1430;x+=109){
      for(const y of [393,819])line(c,[[x-57,y],[x+27,y],[x-21,y+108]],'#eec58a',3);
    }
    for(let i=0;i<20;i++)rect(c,340+i*49,800,37,5,'#8a574b');
  }else if(w===pine){
    for(let i=0;i<180;i++){
      const x=i*701%1826,y=i*733%1101;
      oval(c,x,y,103,54,i%2?'#295043':'#203f3c');
      for(let j=0;j<8;j++){
        const a=x+j*89%101-51,b=y+j*31%57-24;
        line(c,[[a,b],[a+18,b-7]],'#a5c68847',3);
      }
    }
    for(let j=0;j<3;j++){
      const x=723+j*122;
      line(c,[[x+14,94],[x-5,267],[x-63,400],[x-42,618],[x-121,781],[x-164,1075]],'#1c2a38',21);
    }
  }else{
    for(let i=0;i<130;i++){
      const x=i*601%1836,y=i*389%1111;
      poly(c,[[x-144,y],[x-73,y-36],[x+64,y-36],[x+152,y+6],[x+61,y+37],[x-64,y+28]],i%2?'#f4af414d':'#ac602c58',null);
    }
    for(let i=0;i<780;i++){
      const x=i*167%1900,y=i*359%1130;
      blades(c,x,y,.81+i%5*.32,i%3?'#8f5b1e':'#6a702d',i%3?'#ffdf67':'#e6b246');
    }
  }
  for(let i=0;i<1100;i++){
    const x=i*983%1835,y=(i*737+i*i*3)%1100;
    rect(c,x,y,i%9+3,1+i%3,'#12112633');rect(c,x+7,y-4,1+i%4,2,'#fff5b74d');
  }
}
function lanes(c,w,ways){
  const [,main,edge,trim]=tones[w];
  const rocky=w===savanna||w===pine||w===farm;
  c.lineJoin=rocky?'round':'bevel';c.lineCap=rocky?'round':'butt';
  for(const [plus,col] of [[12,edge],[4,trim],[0,main]]){
    for(const p of ways)line(c,p.points,col,p.width+plus);
  }
  for(const p of ways){
    c.save();
    if(w===flags||w===falls){
      c.setLineDash([3,w===flags?13:20]);line(c,p.points,edge+'ba',p.width-3);
      c.setLineDash([2,w===flags?14:21]);line(c,p.points,'#fffcd976',p.width-5);
    }else if(w===ore){
      c.setLineDash([7,13]);line(c,p.points,'#31183498',p.width-5);
      c.setLineDash([]);line(c,p.points,'#c5918c',p.width*.48);line(c,p.points,'#47344e',p.width*.34);
    }else if(w===villa||w===inferno){
      c.setLineDash([2,35]);line(c,p.points,'#3a152a54',p.width);
    }else if(rocky){
      c.setLineDash([5,12,9,17,2,11]);line(c,p.points,'#6a261524',p.width*.72);
    }else{
      c.setLineDash([22,32]);line(c,p.points,'#ffe9b791',4);
    }
    c.restore();
  }
}
function pool(c,x,y,h,k){
  for(const [sz,col] of [[18,leather],[13,cream],[7,sand],[0,jade],[-6,'#32aab1']]){
    rect(c,x-h-sz,y-k-sz,2*(h+sz),2*(k+sz),col);
  }
  ripples(c,x-h+8,y-k+5,2*h-51,2*k-11,'#ccfffd82');
}
function beam(c,x,y,b,a,col){
  const g=c.createLinearGradient(x,y,x,b);g.addColorStop(0,col+'94');g.addColorStop(1,col+'04');
  poly(c,[[x-9,y],[x+9,y],[x+a,b],[x-a,b]],g,null);
}
function fence(c,x,y,count){
  for(const k of [-33,-12])wood(c,x,y+k,46*count,7);
  for(let i=0;i<=count;i++)wood(c,x+46*i-5,y-42,10,42);
}
function centres(c,w){
  if(w===villa){
    pool(c,847,671,84,66);
    for(const d of sides){
      const x=847+232*d;
      for(let i=0;i<7;i++){
        oval(c,x,604+i*22,24,16,i%2?leaf:'#60a153','#16563b');
        oval(c,x+2,600+i*22,7,5,i%2?gold:rose);
      }
    }
    for(const x of [297,622,1073,1333])kite(c,x,550,27,24,sand,soil);
    for(let i=0;i<6;i++)rect(c,766,528+i*6,162,4,'#c7906a');
  }else if(w===cinema){
    for(const x of [305,422,628,717,1410,1507])beam(c,x,837,500,104,'#ffd3a0');
    beam(c,1079,900,453,183,'#b485ff');
    for(let i=0;i<14;i++){
      const col=i%2?'#ffa1bc':'#ffc676';
      glow(c,363+i*72,572,26,col+'86');
      heart(c,363+i*72,572,.45,col);
    }
  }else if(w===ore){
    for(const [x,y] of [[495,539],[853,617],[1270,542]]){
      ring(c,x,y,59,'#a77b98','#331629');
      rays(c,10,x,y,32,49,copper,9);gem(c,x,y,17,28,magenta);
    }
    for(let i=0;i<14;i++){
      rect(c,816,701+i*23,82,16,'#a75e5a');stripe(c,821,705+i*23,72,sand,7);
    }
    for(let j=0;j<9;j++)gem(c,570+j*76,800+18*Math.sin(j),9,15,magenta);
  }else if(w===falls){
    oval(c,834,673,212,191,leather,ink,4);oval(c,834,673,202,182,sand,cream,6);
    c.save();c.beginPath();c.ellipse(834,673,197,176,0,0,TAU);c.clip();
    for(let x=625;x<1048;x+=25){
      rect(c,x,480,22,386,x%2?copper:'#e6ab61');rect(c,x,486,3,382,'#ffcf737f');
      for(let y=530;y<855;y+=120)rect(c,x,y+(x%2)*52,23,3,soil);
    }
    c.restore();
    for(const r of [63,129,157])oval(c,834,673,r,r,null,'#8e3b2e',5);
    rays(c,8,834,673,115,157,'#9b4534',6,.35);
    for(let i=0;i<4;i++){
      const ang=i*TAU/4;at(c,834,673,()=>{
        c.rotate(ang);kite(c,78,0,19,10,scarlet,leather);
      });
    }
  }else if(w===inferno){
    for(const [a,b,t] of [[299,147,ink],[284,138,'#ff6935'],[273,129,'#681436'],[246,118,ink],[224,104,'#792337'],[194,94,'#39142e']]){
      oval(c,837,678,a,b,t,'#a92d32',3);
    }
    for(let i=0;i<20;i++){
      const t=i*TAU/20;gem(c,837+259*Math.cos(t),678+124*Math.sin(t),8,12,gold);
    }
    for(let i=0;i<13;i++){
      const x=621+i*36,h=12+i*19%46;
      rect(c,x,678-h,15,h*2,i%3===0?red:'#ab2c3c');
      rect(c,x,676-h,15,6,gold);
    }
    for(const x of [406,1284])for(let i=0;i<4;i++)flame(c,x,558+i*72,.75);
  }else if(w===flags){
    for(const [x,y,angle] of [[476,647,-.625],[955,579,-.49],[1193,643,.665],[632,792,.16]]){
      at(c,x,y,()=>{
        c.rotate(angle);for(const d of sides){
          const yy=31*d;
          line(c,[[-85,yy],[-45,yy+11],[0,yy], [45,yy+11],[85,yy]],leather,4);
          for(const j of [-85,0,85]){rect(c,j,yy-11,9,19,leather);rect(c,j,yy-11,9,3,cream);}
        }
      });
    }
  }else if(w===farm){
    fence(c,141,857,7);fence(c,604,878,3);fence(c,1390,872,7);
    for(let j=0;j<28;j++){
      const x=353+42*j,y=632+106*Math.sin(j*.38);
      for(let i=-1;i<=1;i++)line(c,[[x+6,y+i*7],[x-2,y],[x-7,y+3]],'#663922a3',2);
    }
    for(const x of [796,876])for(let i=0;i<24;i++)rect(c,x,524+i*20,13,8,'#74342650');
  }else if(w===desert){
    const track=[[62,279],[294,338],[294,539],[538,560],[682,675],[700,719],[761,777],[982,777],[1044,710],[1044,625],[980,556],[840,556],[840,511]];
    band(c,track,12,'#423439','#70513a');
    c.save();c.setLineDash([3,5]);line(c,track,'#d08c6080',12);c.restore();
    pool(c,868,666,87,53);
    for(const x of [411,1144,1366])for(let j=0;j<6;j++)rect(c,x-27+j*16,534,9,45,'#f1d8a16b');
  }else if(w===pine){
    const wire=[[851,479],[762,586],[862,683],[1008,634],[1134,679],[1183,745],[1085,820],[1129,898]];
    line(c,wire,'#15141c',8);line(c,wire,'#668279',1.5);
    line(c,[[185,502],[313,561],[512,541],[656,454],[695,520],[851,479]],'#191b23',5);
    for(let i=0;i<10;i++){
      const x=650+i*41;line(c,[[x,524],[x-39,645],[x-61,740]],'#83969916',17);
    }
  }else{
    for(const d of sides){
      const track=[[843+52*d,506],[868+52*d,637],[755+52*d,701],[756+52*d,791],[820+52*d,904],[879+52*d,1040]];
      line(c,track,'#94482267',20);c.save();c.setLineDash([4,8]);line(c,track,'#83411282',18);c.restore();
    }
    for(let i=0;i<42;i++){
      const x=320+i*32,y=762-103*Math.sin(i*.22);
      oval(c,x,y,6,8,'#7640238e');
      for(const a of [-6,0,6])oval(c,x+8,y+a,3,3,'#75442688');
    }
  }
}
function ground(c,d,l){
  drawBiomeGround(c,d,l);
  const w=d.universe;
  c.save();c.translate(0,FOOT);c.beginPath();c.rect(15,9,1829,1091);c.clip();
  bed(c,w);
  lanes(c,w,l.paths.filter(p=>!p.id.startsWith('outer-')||p.id==='outer-entrance'||p.id==='outer-market-road'||p.id.startsWith('outer-link-')));
  centres(c,w);
  for(const p of l.landmarks){
    if(p.id==='pass'||p.id.startsWith('outer-'))continue;
    oval(c,p.x+4,p.y+p.h*.39,p.w*.55,p.h*.26,'#0e061f65');
  }
  c.restore();
}

// Landmarks are drawn in local space, with the ground contact at (0, 0).
function barrier(c,b,w){
  const tone=tones[w][4],span=b.w*.5-10,lit=b.opened?mint:red;
  const posts=w===inferno?rim:w===ore?steel:w===cinema?'#78224f':leather;
  for(const d of sides){
    const x=span*d;
    bevel(c,x-11,-64,22,65,posts,tone);
    bevel(c,x-13,-15,26,14,rim);
    lamp(c,x,-57,lit,7);
    if(b.opened)bevel(c,x-4,-101,9,65,tone,ice);
  }
  if(b.opened)return;
  if(w===inferno||w===villa){
    for(let i=-span+10;i<=span-10;i+=12){
      line(c,[[i,-41],[i,-5]],zinc,5);
      kite(c,i,-45,6,9,tone);
    }
    for(const y of [-36,-15])bevel(c,-span,y,span*2,7,posts,tone);
    gem(c,0,-29,13,16,red);
  }else if(w===cinema){
    for(const y of [-41,-19])band(c,[[-span,y],[span,y]],5,tone);
    heart(c,0,-30,.94,red);
  }else if(w===ore||w===desert){
    bevel(c,-span,-39,span*2,20,zinc);
    stripe(c,-span+4,-37,span*2-8,tone,14);
    lamp(c,0,-28,red,8);
  }else{
    for(const d of sides)band(c,[[-span,-25-14*d],[span,-25+14*d]],7,tone,posts);
    bevel(c,-11,-38,22,23,copper,gold);rect(c,-3,-30,6,8,ink);
  }
}
function blossom(c,x,y,col,r){
  for(let i=0;i<5;i++){
    oval(c,x+r*Math.cos(i*TAU/5),y+r*Math.sin(i*TAU/5),.72*r,.72*r,col);
  }
  oval(c,x,y,r*.54,r*.54,gold);
}
function bush(c,x,y,size,flowers){
  at(c,x,y,()=>{
    for(let i=0;i<5;i++){
      const a=i*20-40,b=-18-Math.sin(i*.82)*18;
      oval(c,a,b,24,21,leaf,fir);
      oval(c,a-3,b-7,18,11,moss);oval(c,a-6,b-11,9,4,limeLight);
      if(flowers)blossom(c,a+5,b+3,i%2?flowers:cream,6);
    }
  },size);
}
function canopy(c,x,y,s){
  at(c,x,y,()=>{
    for(let i=0;i<11;i++){
      const a=i*-12-12,b=Math.sin(i*.3)*7;
      poly(c,[[b-10,a-7],[b+12,a-7],[b+5,a+9],[b-8,a+9]],'#88492e');
      rect(c,b-6,a-5,10,3,sand);
    }
    for(const d of sides)for(const [a,b] of [[53,52],[76,18],[64,-25],[25,-51]]){
      const x0=2,y0=-135,x1=a*d;
      poly(c,[[x0,y0],[x1*.42,y0+b*.3-16],[x1*.76,y0+b*.55-9],[x1,y0+b],
        [x1*.68,y0+b*.68+5],[x1*.59,y0+b*.53-7],[x1*.52,y0+b*.54+8],[x0,y0+4]],b<0?leaf:jade,fir,2);
      line(c,[[x0,y0-4],[x1*.52,y0+b*.45-8],[x1*.91,y0+b*.84]],limeLight);
    }
    for(const a of [-7,6,16])oval(c,a,-127,7,8,soil,leather);
  },s);
}
function tileRoof(c,x,y,w,h,tint){
  const k=w*.5;
  poly(c,[[x-k,y],[x-k*.71,y-h],[x+k*.71,y-h],[x+k,y]],tint);
  for(let i=-9;i<=9;i++){
    line(c,[[x+k*i*.07,y-h+1],[x+k*i*.106,y-1]],'#5522338c',5);
    line(c,[[x+2+k*i*.07,y-h+1],[x+2+k*i*.106,y-1]],'#ffda887c');
  }
  rect(c,x-k,y,w,6,leather);rect(c,x-k,y+2,w,2,sand);
}
function arch(c,x,y,w,h,t){
  oval(c,x,y-h,w,w,t,ink);
  rect(c,x-w,y-h,w*2,h,t);rect(c,x-w+4,y-h+3,4,h-4,'#ffffb82f');
  oval(c,x,y-h-5,4,4,gold);
}
function islandArt(c,id){
  if(id==='villa'){
    stone(c,-153,-127,306,126,'#c89567','#f6d69d');
    for(let i=-2;i<=2;i++){
      arch(c,56*i,-4,20,47,i===0?leather:'#2a4450');
      glass(c,56*i-15,-117,30,35,i%2?'#305472':'#a45a39',cream);
      rect(c,56*i-2,-116,4,33,cream);
      rect(c,56*i-18,-86,36,6,cream);
    }
    bevel(c,-161,-85,322,13,sand,cream);
    for(let i=-3;i<3;i++){
      const x=i*56+28;
      bevel(c,x-6,-72,12,72,'#e1bd89',cream);
    }
    tileRoof(c,0,-128,332,33,'#c4482f');
    floor(c,-51,-162,102,36,cream);tileRoof(c,0,-162,135,32,'#d25336');
    ring(c,0,-145,15,copper,jade);
    for(const x of [-124,124])bush(c,x,0,.62,scarlet);
  }else if(id==='west'||id==='east')canopy(c,0,0,id==='west'?1.13:.97);
  else if(id==='arch'||id==='gazebo'){
    const k=id==='arch'?75:64;
    stone(c,-k,-104,k*2,104,'#cc9a68',cream);
    if(id==='arch')arch(c,0,-3,43,51,'#17493b');
    else for(const x of [-31,31])arch(c,x,-4,25,55,'#355d5e');
    tileRoof(c,0,-107,k*2+16,id==='arch'?32:66,'#bc4831');
    for(const x of [-k,k])bevel(c,x-6,-99,12,99,'#d1a878',cream);
  }else if(id==='palms'){
    canopy(c,-42,0,.73);canopy(c,27,0,.88);bush(c,0,0,.95);
  }else if(id==='bush'||id==='blooms'||id==='roses'){
    const k=id==='bush'?.83:1.28;
    bush(c,-13,-22,k*.85);bush(c,0,0,k,id==='roses'?red:rose);
  }else if(id==='hedge'){
    for(let j=0;j<3;j++)bush(c,0,-j*21,.65);
  }else if(id==='urn'){
    bevel(c,-20,-11,40,12,cream,sand);oval(c,0,-36,31,34,copper,leather);
    oval(c,0,-61,30,8,sand,leather);bush(c,0,-61,.62,rose);
  }else if(id==='spring'){
    oval(c,0,-16,62,18,cream,leather);oval(c,0,-21,56,11,jade,ice);
    bevel(c,-9,-76,18,58,sand,cream);oval(c,0,-70,38,10,cream,soil);
    for(const d of sides)line(c,[[0,-69],[12*d,-104],[33*d,-93],[45*d,-20]],cyan,4);
  }else if(id==='steps'){
    for(let j=0;j<7;j++)bevel(c,-59-j*4,-84+j*12,118+j*8,12,'#dcab79',cream);
    for(const x of [-63,63])oval(c,x,-89,12,12,cream,soil);
  }else if(id==='tower'){
    stone(c,-61,-103,122,103,'#c99367',cream);arch(c,0,0,19,49,leather);
    for(const x of [-41,41])glass(c,x-11,-87,22,41,steel);
    tileRoof(c,0,-103,151,35,'#c04731');
    bevel(c,-4,-169,8,29,steel);lamp(c,0,-173,gold);
  }
}
function car(c,x,y,s,tint,top,stretch=0){
  at(c,x,y,()=>{
    const k=89+stretch;
    poly(c,[[-k,-47],[-62-stretch,-53],[-38-stretch,-85],[25+stretch,-85],[58+stretch,-54],[k,-46],[k,-15],[-k,-15]],tint,ink,4);
    poly(c,[[-55-stretch,-53],[-34-stretch,-77],[-7,-77],[-7,-53]],rim,top);
    poly(c,[[0,-77],[22+stretch,-77],[46+stretch,-53],[0,-53]],steel,top);
    for(let j=0;j<stretch/18;j++)rect(c,j*18,-76,4,22,ink);
    rect(c,-k+6,-43,k*2-12,5,top);
    rect(c,-k+3,-39,k*2-6,3,'#fff2c2a8');
    rect(c,-k-5,-23,k*2+10,8,ink);
    for(const d of sides)wheel(c,d*(k-32),-19,19);
    lamp(c,k-6,-37,gold,6);lamp(c,-k+4,-37,red,4);
  },s);
}
function string(c,x,y,w){
  const pts=[];
  for(let i=0;i<13;i++){
    const a=x+w*i/12,b=y+22*Math.sin(i*Math.PI/12);
    pts.push([a,b]);
    if(i%2)heart(c,a,b+8,.51,i%4===1?red:rose);else lamp(c,a,b,gold,3);
  }
  line(c,pts,ink,2);
}
function cineArt(c,id){
  if(id==='screen'){
    for(const x of [-163,-117,117,163])bevel(c,x-7,-69,14,69,rim,zinc);
    bevel(c,-183,-193,366,159,rim,zinc);floor(c,-169,-182,338,134,'#493375');
    const g=c.createLinearGradient(0,-178,0,-44);g.addColorStop(0,'#1c265a');g.addColorStop(1,'#ed5a7c');
    rect(c,-166,-179,332,128,g);oval(c,45,-112,41,41,'#ffe9b2');
    for(let i=0;i<33;i++){
      const x=-154+i*83%306,y=-171+i*71%63;
      if(x<-2||x>94)stars(c,x,y,2+i%4,cream);
    }
    for(let j=0;j<2;j++)for(let i=0;i<18;i++){
      const x=-166+i*18,h=9+i*31%(j===0?53:32),y=-51-h;
      rect(c,x,y,25,h,j===0?'#342650':'#16142f');
      if(j===1)for(let k=0;k<4;k++)rect(c,x+3+5*k,y+4,3,4,k%2?gold:rose);
    }
    rect(c,-86,-141,8,88,ink);oval(c,-82,-144,31,9,ink,rose);
    rect(c,-84,-164,4,18,ink);lamp(c,-82,-166,red,3);
    string(c,-163,-39,326);
  }else if(id==='cafe'||id==='ticket'){
    const k=id==='cafe'?85:67;
    bevel(c,-k,-100,k*2,100,'#942753',rose);
    for(const d of sides)glass(c,d*k*.44-k*.38,-91,k*.76,56,'#24425c',ice);
    bevel(c,-k-5,-39,2*k+10,12,rim);bevel(c,-k-6,-118,2*k+12,21,'#373961',rose);
    for(let i=0;i<7;i++)lamp(c,k*(i/3-1),-107,gold,4);
    if(id==='cafe'){heart(c,0,-142,1.52,scarlet);string(c,-k,-108,k*2);}
    else{floor(c,-19,-83,38,46,cream);for(let i=0;i<5;i++)rect(c,-12,-77+i*7,24,3,scarlet);}
  }else if(id==='popcorn'){
    bevel(c,-68,-53,136,54,'#871837',rose);
    for(let i=0;i<7;i++)rect(c,-60+i*18,-47,11,45,cream);
    glass(c,-62,-131,124,80,'#573236');
    for(let j=0;j<4;j++)for(let i=0;i<9;i++){
      oval(c,-50+i*12,-59-j*11-i*13%9,8,7,(i+j)%3?gold:cream,soil,1);
    }
    bevel(c,-72,-147,144,18,scarlet,gold);heart(c,0,-153,.94,rose);
  }else if(id==='cab')car(c,0,0,.82,'#a97a3b',gold);
  else if(id==='car')car(c,0,0,1.06,scarlet,cream);
  else if(id==='wagon')car(c,0,0,.88,'#32668e',cyan,11);
  else if(id==='sedan')car(c,0,0,.94,'#9b2861',rose);
  else if(id==='sign'||id==='lamp'||id==='light'){
    const h=id==='light'?153:id==='lamp'?73:85;
    bevel(c,-8,-h,16,h,steel);bevel(c,-27,-12,54,12,rim);
    if(id==='sign'){floor(c,-59,-102,118,52,'#722743',rose);heart(c,-22,-76,.91,red);line(c,[[16,-89],[37,-76],[16,-63]],gold,6);}
    else{ring(c,0,-h,33,zinc,rim);lamp(c,0,-h,id==='lamp'?rose:cream,21);}
  }else if(id==='projector'){
    bevel(c,-55,-70,98,70,steel);
    for(const x of [-34,18]){
      ring(c,x,-82,28,ice,rim);
      rays(c,6,x,-82,6,21,zinc,6);
    }
    poly(c,[[41,-53],[63,-63],[63,-10],[41,-20]],zinc);
    lamp(c,61,-37,gold,8);
    for(let i=0;i<6;i++)rect(c,-40+i*10,-39,6,25,ink);
  }else if(id==='booth'){
    bevel(c,-31,-82,62,82,'#82304b',rose);glass(c,-24,-71,48,40,'#23223e');heart(c,0,-46,.68,red);
  }
}
function rocks(c,x,y,s,shade='#583051',light='#b66e67'){
  at(c,x,y,()=>{
    poly(c,[[-68,-4],[-49,-47],[-23,-73],[18,-79],[58,-49],[67,-6],[34,0],[-34,-2]],shade);
    poly(c,[[-49,-47],[-23,-73],[18,-79],[7,-52],[-12,-35]],light,null);
    poly(c,[[7,-52],[18,-79],[58,-49],[67,-6],[25,-4]],'#1b112551',null);
    line(c,[[-64,-13],[-22,-19],[-11,-29],[2,-19],[42,-23]],light,3);
  },s);
}
function crystal(c,x,y,s,tone){
  at(c,x,y,()=>{
    for(const d of sides)at(c,0,-12,()=>{c.rotate(d*.69);gem(c,0,-44,17,51,tone);});
    gem(c,0,-77,23,74,tone);
    rocks(c,-24,-1,.48);rocks(c,24,0,.49);
  },s);
}
function mineArt(c,id){
  if(id==='hold'){
    stone(c,-144,-99,288,98,rim,'#572f4d');
    for(const d of sides){
      const x=d*123;
      poly(c,[[x-33,-10],[x-31,-121],[x,-195],[x+31,-121],[x+33,-10]],'#673759',ink,4);
      poly(c,[[x,-176],[x+28,-122],[x+31,-10],[x,-10]],'#351b39');
      gem(c,x,-119,11,45,magenta);
      for(let j=0;j<4;j++)rect(c,x-24,-77+j*19,48,7,copper);
      rocks(c,x,-3,.71);
    }
    poly(c,[[-86,-3],[-73,-134],[-31,-158],[0,-215],[31,-158],[73,-134],[86,-3]],'#70335a',ink,4);
    poly(c,[[-41,-2],[-46,-97],[0,-140],[46,-97],[41,-2]],'#251327',copper,4);
    gem(c,0,-150,22,44,magenta);
    for(const x of [-55,55])for(let i=0;i<4;i++)rect(c,x-4,-105+i*21,8,11,gold);
    for(let i=0;i<6;i++)bevel(c,-32-4*i,-56+i*9,64+8*i,9,steel,copper);
  }else if(id==='furnace'||id==='cave'){
    if(id==='cave'){
      rocks(c,0,-1,1.24);rocks(c,-11,-51,.82);
      arch(c,0,0,38,47,ink);
      for(const x of [-48,48])wood(c,x-5,-98,11,98);
      wood(c,-55,-106,110,15);lamp(c,0,-81,copper);
    }else{
      bevel(c,-53,-145,106,145,'#6b3446',copper);
      for(let i=0;i<4;i++){
        floor(c,-41+i*22,-114,15,67,red);rect(c,-37+i*22,-105,6,56,gold);
      }
      stripe(c,-44,-32,88);bevel(c,-63,-146,126,17,steel);flame(c,0,-145,1.25);
    }
  }else if(id==='drill'){
    bevel(c,-85,-25,170,25,steel);stripe(c,-74,-22,148);
    for(const x of [-66,66])bevel(c,x-8,-157,16,136,'#a04f38',copper);
    bevel(c,-91,-174,182,32,rim);
    poly(c,[[-38,-144],[38,-144],[0,-31]],zinc,ink,3);
    for(let j=0;j<6;j++){
      const a=35-5*j,y=-137+j*14;
      line(c,[[-a,y],[a,y+9]],'#443954',7);
    }
    for(const x of [-73,73])lamp(c,x,-161,gold);
  }else if(id==='winch'){
    for(const d of sides)band(c,[[d*57,-3],[0,-155]],12,copper);
    for(let j=0;j<3;j++)bevel(c,-27-8*j,-123+j*36,54+16*j,10,steel);
    ring(c,0,-121,44,copper);rays(c,8,0,-121,8,36,zinc,6);lamp(c,0,-121,magenta,8);
    line(c,[[39,-112],[39,-16]],sand,3);bevel(c,-67,-12,134,12,rim);
  }else if(id==='shard'||id==='ore')crystal(c,0,0,id==='ore'?1:.76,magenta);
  else if(id==='load'||id==='crate'){
    const k=id==='load'?39:57;
    bevel(c,-k,-78,2*k,78,steel);
    for(let j=0;j<3;j++)rect(c,-k+11,-63+j*14,k*2-22,7,rim);
    stripe(c,-k+9,-21,k*2-18,copper);
  }else if(id==='lever'){
    bevel(c,-35,-42,70,42,steel);band(c,[[0,-39],[22,-88]],6,zinc);lamp(c,23,-90,red,10);
    stripe(c,-29,-29,58);
  }else if(id==='pit'){
    oval(c,0,-23,67,29,rim,copper,4);oval(c,0,-23,54,22,ink,zinc);
    for(let j=0;j<7;j++)rect(c,-43+14*j,-35,4,26,steel);
    glow(c,0,-45,60,'#ff289644');
  }else if(id==='cart'){
    for(const d of sides)wheel(c,d*41,-16,16);
    for(let j=0;j<4;j++)gem(c,j*31-46,-90,21,j%2?34:26,j%2?purple:magenta);
    poly(c,[[-77,-90],[77,-90],[56,-29],[-56,-29]],steel,ink,4);
    stripe(c,-61,-78,122,copper);
  }else if(id==='pylon'){
    bevel(c,-40,-87,80,87,'#783852');crystal(c,0,-66,.64,purple);
    for(let i=0;i<5;i++)rect(c,-27+i*12,-54,7,40,magenta);
  }else if(id==='feed'){
    bevel(c,-76,-66,152,65,steel);stripe(c,-68,-25,136,copper);
    for(let i=0;i<7;i++)ring(c,-57+i*19,-48,10,zinc,rim);
  }
}
function pagodaRoof(c,y,w,tint){
  const k=w*.5;
  poly(c,[[-k,y-21],[-k*.64,y-26],[0,y-57],[k*.64,y-26],[k,y-21],[k+8,y-35],[k-2,y],[0,y+1],[-k+2,y],[-k-8,y-35]],tint,ink,3);
  for(let i=-6;i<=6;i++){
    const x=i*k/7;
    line(c,[[x*.71,y-46+Math.abs(i)*4],[x,y-6]],'#73a695',3);
  }
  rect(c,-k,y-6,w,6,gold);
  for(const d of sides)lamp(c,d*k,y-30,gold,4);
}
function easternArt(c,id){
  if(id==='hall'||id==='pavilion'){
    const large=id==='hall',k=large?132:68;
    floor(c,-k,-116,k*2,116,scarlet);
    for(let j=-1;j<=1;j++){
      const x=j*k*.6,a=k*.235;
      floor(c,x-a,-89,2*a,86,j?cream:'#582435');
      if(j){
        for(const y of [-62,-38,-14])rect(c,x-a,y,2*a,5,soil);
        rect(c,x-2,-89,4,86,soil);
      }else rect(c,x-2,-89,4,86,gold);
    }
    if(large)pagodaRoof(c,-153,k*1.52,'#265c55');
    pagodaRoof(c,-105,k*2.14,'#145956');
    for(const d of sides){
      const x=d*k*.951;
      bevel(c,x-6,-107,12,107,'#af2634',copper);
      oval(c,x,-76,12,18,red,leather);rect(c,x-12,-77,24,4,gold);
    }
    if(large){
      floor(c,-29,-115,58,27,rim,gold);kite(c,0,-102,11,9,gold);
      for(let i=0;i<3;i++)rect(c,-68-i*8,-11+i*4,136+i*16,4,i%2?zinc:rim);
    }
  }else if(id==='fall'||id==='stream'){
    const d=id==='stream'?1:-1;c.scale(d,1);
    rocks(c,0,-57,1.19,'#46585d','#778c8a');rocks(c,14,-122,.79,'#47595f','#879484');
    for(let i=0;i<9;i++){
      const x=-53+i*12,h=120+(i*29%43);
      poly(c,[[x,-h],[x+14,-h-6],[x+30,-8],[x-1,0]],i%2?'#5fdad3':'#48b5cc',null);
      rect(c,x+6,-h+23,4,h-35,'#c7ffedcc');
      oval(c,x+1,-14-i*13%9,19,10,i%2?ice:cyan);
    }
    rocks(c,-62,0,.49,steel,zinc);rocks(c,51,-7,.6,steel,zinc);
    bush(c,-44,-132,.63);
  }else if(id==='bamboo'){
    for(const j of [-44,-18,11,36,49]){
      const h=117+Math.abs(j*31%93);
      bevel(c,j,-h,11,h,jade,limeLight);
      for(let i=1;i<h/28;i++)rect(c,j-2,-i*29,15,5,leaf);
      for(const d of sides)feather(c,j,-h+33,d*31,-43,leaf,limeLight);
    }
  }else if(id==='cherry'){
    band(c,[[0,0],[4,-72],[-36,-115]],15,soil);
    band(c,[[0,-54],[39,-96]],8,soil);
    for(const x of [-36,0,35])for(let i=0;i<9;i++)blossom(c,x+(i*39%52)-22,-85-(i*47%66),i%4?rose:cream,11);
  }else if(id==='bell'||id==='gong'){
    for(const d of sides)wood(c,d*56-6,-112,12,112);
    wood(c,-71,-119,142,15);lamp(c,0,-106,red);
    if(id==='gong'){ring(c,0,-59,45,gold,copper);ring(c,0,-59,17,cream,leather);}
    else{
      poly(c,[[-39,-34],[-28,-86],[-9,-99],[9,-99],[28,-86],[39,-34]],copper);
      bevel(c,-44,-42,88,11,copper,gold);oval(c,0,-26,9,7,gold,ink);
    }
  }else if(id==='dummy'||id==='pads'){
    wood(c,-11,-133,22,132);wood(c,-41,-11,82,11);
    for(let i=0;i<3;i++){
      const x=i%2?1:-1;
      band(c,[[0,-98+i*29],[x*47,-108+i*29]],8,soil);
      if(id==='pads')bevel(c,x*35-11,-122+29*i,22,32,scarlet,copper);
    }
  }else if(id==='lamp'){
    wood(c,-7,-96,14,95);oval(c,0,-70,27,34,scarlet,ink);
    for(const k of [-91,-70,-49])rect(c,-21,k,42,4,gold);lamp(c,0,-70,gold,9);
  }else if(id==='drum'){
    for(const d of sides)wood(c,d*36-6,-60,12,60);
    ring(c,0,-65,56,red,cream);rays(c,20,0,-65,41,46,soil,3);gem(c,0,-65,12,14,scarlet);
  }else if(id==='jars')for(const x of [-53,0,53]){
    oval(c,x,-31,26,32,x?soil:jade,ink);oval(c,x,-63,21,6,leather,sand);rect(c,x-19,-46,38,5,gold);
  }
}
function horn(c,x,y,side,s){
  at(c,x,y,()=>{
    c.scale(side,1);
    poly(c,[[-25,0],[-13,-60],[6,-89],[3,-125],[32,-159],[24,-120],[33,-79],[16,-26],[21,-4]],'#3b1b38',ink,4);
    line(c,[[-19,-4],[-7,-58],[13,-89],[10,-126],[25,-147]],red,4);
    line(c,[[15,-43],[23,-80],[18,-97]],'#825071',5);
    gem(c,0,-34,11,21,red);
  },s);
}
function hellArt(c,id){
  if(id==='box'){
    for(const d of sides){
      horn(c,d*78,-34,d,1.14);horn(c,d*123,-21,d,.92);
      flame(c,d*142,-56,1.43);
    }
    poly(c,[[-98,-6],[-74,-82],[0,-174],[74,-82],[98,-6]],'#381323',ink,4);
    for(let i=0;i<3;i++){
      const a=51+i*13;
      line(c,[[-a,-56],[0,-126-i*17],[a,-56]],i===1?red:gold,5);
    }
    ring(c,0,-82,51,red,ink);rays(c,8,0,-82,35,48,gold,5);
    gem(c,0,-82,21,42,scarlet);
    for(let i=0;i<4;i++){
      const k=108+i*17;bevel(c,-k,-47+i*12,k*2,12,'#46213c',i%2?red:copper);
    }
    for(const d of sides)for(let i=0;i<3;i++)flame(c,d*(71+i*34),-35,1+i*.27);
  }else if(id==='bass'||id==='pipes'){
    const left=id==='bass';
    for(let i=-3;i<=3;i++){
      const x=i*23,h=left?161-21*Math.abs(i):90+21*Math.abs(i);
      bevel(c,x-10,-h,20,h,'#603147',red);rect(c,x-4,-h+6,10,26,ink);
      flame(c,x,-h,i%2?.63:1);
    }
    bevel(c,-83,-35,166,35,rim,red);
    for(let i=-3;i<=3;i++)gem(c,i*22,-18,6,9,gold);
  }else if(id==='torch'||id==='cauldron'){
    const k=id==='torch'?52:35;
    bevel(c,-k*.68,-k*2,k*1.36,k*2,rim,copper);
    poly(c,[[-k,-k*2.4],[k,-k*2.4],[k*.6,-k*1.45],[-k*.6,-k*1.45]],'#863447',gold);
    flame(c,0,-k*2.32,k/24);gem(c,0,-k*.73,11,k*.54,red);
  }else if(id==='crown'||id==='fang'){
    const large=id==='crown';
    for(const d of sides)horn(c,d*(large?44:23),0,d,large?.93:.66);
    if(large)gem(c,0,-54,23,52,gold);
  }else if(id==='chain'){
    bevel(c,-41,-28,82,28,rim,copper);
    for(let i=0;i<7;i++)oval(c,0,-35-i*17,i%2?5:12,17,null,zinc,6);
    band(c,[[-45,-156],[45,-156]],15,leather);
  }else if(id==='stone'){
    rocks(c,0,0,.81,'#431732','#a63642');flame(c,0,-51,1.22);
  }else if(id==='bell'){
    ring(c,0,-37,38,copper,rim);rays(c,8,0,-37,19,30,red,5);gem(c,0,-37,8,17,gold);
  }else if(id==='gong'||id==='beat'){
    const count=id==='gong'?1:2;
    bevel(c,-72,-17,144,17,rim,red);
    for(let i=0;i<count;i++){
      const x=count===1?0:i*82-41;
      ring(c,x,-65,count===1?59:41,gold,leather);ring(c,x,-65,26,red,ink);flame(c,x,-51,.82);
    }
  }else if(id==='anvil'){
    bevel(c,-42,-18,84,18,rim,red);
    poly(c,[[-64,-87],[62,-87],[48,-62],[12,-54],[32,-17],[-31,-17],[-18,-57]],steel,ink,4);
    rect(c,-60,-86,117,6,red);flame(c,0,-84,.82);
  }
}
function banner(c,x,y,s){
  at(c,x,y,()=>{
    wood(c,-4,-157,8,157);
    poly(c,[[4,-149],[24,-155],[53,-145],[74,-151],[62,-131],[73,-108],[48,-100],[17,-109],[4,-105]],'#fffae8',leather);
    line(c,[[12,-111],[20,-115],[48,-106],[66,-113]],'#c5bdac',4);
    rect(c,14,-146,3,28,'#e1cfbe');
  },s);
}
function conifer(c,x,y,s,a,b){
  at(c,x,y,()=>{
    wood(c,-8,-76,16,76);
    for(let i=0;i<5;i++){
      const dx=62-i*8,h=-29-i*31;
      poly(c,[[-dx,h],[-dx*.67,h-24],[-dx*.86,h-23],[0,h-67],[dx*.83,h-21],[dx*.62,h-26],[dx,h],[8,h-10],[0,h]],a,ink,2);
      poly(c,[[-dx,h],[-dx*.51,h-28],[-dx*.8,h-24],[0,h-67],[-dx*.29,h-21],[-dx*.1,h-25]],b,null);
      line(c,[[4,h-53],[dx*.43,h-19]],'#91be873f',2);
    }
  },s);
}
function cliffArt(c,id){
  if(id==='house'||id==='shelter'){
    const k=id==='house'?113:82;
    stone(c,-k,-106,k*2,106,'#886544','#d4b37b');
    for(const d of sides){
      wood(c,d*(k-6)-6,-106,12,105);
      glass(c,d*k*.58-17,-75,34,44,leather,gold);
      rect(c,d*k*.58-2,-75,4,44,soil);
    }
    floor(c,-22,-71,44,71,leather);wood(c,-19,-68,38,67);lamp(c,11,-33,gold,2.7);
    tileRoof(c,0,-110,k*2+30,52,'#775438');
    if(id==='house'){banner(c,85,-20,.73);banner(c,-124,-22,.86);}
    else banner(c,-65,-88,.6);
    for(const d of sides)rocks(c,d*(k-12),0,.41,'#8e674b','#ceb17d');
  }else if(id==='mill'){
    stone(c,-41,-136,82,137,'#735533','#bd9566');
    poly(c,[[-50,-135],[0,-184],[50,-135]],soil);
    for(let j=0;j<4;j++)at(c,0,-104,()=>{
      c.rotate(j*TAU/4+.48);wood(c,-6,-93,10,94);floor(c,6,-91,18,57,cream);
      for(let i=0;i<3;i++)rect(c,4,-86+i*19,22,4,'#a6886c');
    });
    ring(c,0,-104,17,leather,sand);
  }else if(id==='belfry'){
    stone(c,-58,-68,116,69,'#7c5938','#cbad75');
    for(const d of sides)wood(c,d*37-8,-146,16,83);
    tileRoof(c,0,-148,133,33,soil);banner(c,0,-151,.48);
    poly(c,[[-27,-86],[-13,-133],[13,-133],[27,-86]],gold,leather,3);
    oval(c,0,-86,27,6,copper,leather);
  }else if(id==='pine')conifer(c,0,0,.93,'#245036',leaf);
  else if(id==='look'||id==='cairn'||id==='spire'){
    rocks(c,0,0,id==='spire'?.88:1.1,'#774935','#c28a4f');
    if(id==='look'){fence(c,-66,-30,3);banner(c,-58,-57,.81);}
    else{
      rocks(c,12,-45,.71,'#885337','#bb8354');
      rocks(c,2,-81,.54,'#935138','#ca9451');
      if(id==='spire')banner(c,-22,-104,.66);
    }
  }else if(id==='rope'){
    for(const d of sides)wood(c,d*55-7,-87,14,87);
    for(let j=0;j<4;j++)line(c,[[-56,-70+j*9],[-30,-53+j*9],[24,-52+j*9],[56,-71+j*9]],sand,5);
  }else if(id==='stone')rocks(c,0,0,.7,'#785b40','#bab567');
  else if(id==='mast'){banner(c,-19,0,.82);rocks(c,0,0,.53,'#884e32','#c79e68');}
  else if(id==='cart'){
    wood(c,-69,-69,138,50);
    for(const d of sides){ring(c,43*d,-26,25,soil,leather);rays(c,8,43*d,-26,4,20,sand,3);}
    for(let j=0;j<3;j++)rect(c,-55+j*48,-86,8,52,sand);
  }else if(id==='rain'){
    for(const d of sides)barrel(c,d*33,0,32,87,soil);
    banner(c,-18,-81,.49);
  }
}
function loft(c,x,y,s,shade){
  at(c,x,y,()=>{
    floor(c,-144,-111,288,111,shade);
    for(let i=0;i<20;i++)rect(c,-139+14*i,-111,4,109,'#471c2075');
    poly(c,[[-148,-108],[-81,-172],[0,-204],[81,-172],[148,-108]],shade);
    band(c,[[-155,-104],[-81,-172],[0,-205],[81,-172],[155,-104]],12,'#423744');
    line(c,[[-147,-101],[-78,-161],[0,-195],[78,-161],[147,-101]],cream,4);
    floor(c,-28,-158,56,39,ink,cream);
    for(let i=0;i<4;i++)rect(c,-25+14*i,-132,9,13,sand);
    for(const d of sides){
      const x=d*32;
      floor(c,x-31,-97,62,97,shade,cream);
      for(const j of sides)line(c,[[x-28,-48+j*44],[x+28,-48-j*44]],cream,6);
      floor(c,d*104-19,-86,38,44,ink,cream);
      rect(c,d*104-2,-85,4,43,cream);rect(c,d*104-19,-66,38,4,cream);
      rect(c,d*139-3,-110,6,110,cream);
    }
    rect(c,-145,-110,290,8,cream);
  },s);
}
function bale(c,x,y,s){
  at(c,x,y,()=>{
    bevel(c,-42,-45,84,45,'#c78126',sand);
    for(let i=0;i<22;i++)rect(c,-34+i*29%60,-8-i*11%34,9+i%6,3,i%2?gold:sand);
    for(const xx of [-24,21])rect(c,xx,-44,5,45,'#79522e');
  },s);
}
function prairieArt(c,id){
  if(id==='barn')loft(c,0,0,1.08,'#b72e32');
  else if(id==='coop'||id==='shed'){
    const s=id==='coop'?.49:.56;
    loft(c,0,0,s,id==='coop'?soil:'#893b2d');
    if(id==='coop')for(const x of [-55,42])oval(c,x,-6,5,8,cream,leather);
  }else if(id==='mill'){
    for(const d of sides)band(c,[[d*54,0],[-d*16,-165]],7,zinc);
    for(const y of [-20,-48,-76,-104])bevel(c,-41-y*.2,y,82+y*.4,6,steel);
    ring(c,0,-140,72,zinc,'#2d3340a1');
    for(let i=0;i<14;i++)at(c,0,-140,()=>{
      c.rotate(i*TAU/14);
      poly(c,[[4,-16],[3,-68],[23,-65],[8,-13]],i%2?ice:'#a6abba');
      rect(c,8,-63,8,16,i%3?steel:scarlet);
    });
    ring(c,0,-140,17,copper,scarlet);
  }else if(id==='silo'){
    oval(c,0,-145,63,53,zinc,ink);
    bevel(c,-62,-146,124,145,'#b7b4a1',ice);
    for(let i=-5;i<=5;i++)rect(c,i*11,-145,3,143,'#62544988');
    for(let j=0;j<4;j++)bevel(c,-66,-146+j*41,132,9,steel,zinc);
    for(const x of [18,42])rect(c,x,-167,5,167,ink);
    for(let i=0;i<12;i++)rect(c,18,-155+i*13,29,4,rim);
    lamp(c,0,-198,red);
  }else if(id==='barrels')for(const d of sides)barrel(c,d*27,0,25,d>0?78:95,d>0?scarlet:blue);
  else if(id==='well'){
    for(const d of sides)wood(c,d*32-4,-111,8,110);
    tileRoof(c,0,-109,99,29,scarlet);stone(c,-39,-38,78,38,rim,zinc);
    oval(c,0,-40,40,9,ink,zinc);rect(c,-2,-101,4,69,sand);
  }else if(id==='post'){
    wood(c,-7,-107,14,107);bevel(c,-36,-112,72,48,scarlet);
    poly(c,[[0,-112],[0,-142],[25,-142],[25,-130],[4,-130],[4,-112]],gold);
  }else if(id==='trough'){
    wood(c,-73,-39,146,39);oval(c,0,-40,71,16,jade,sand);
    line(c,[[-42,-45],[-19,-45],[-13,-47],[9,-47]],cyan);
  }else if(id==='wagon'){
    wood(c,-78,-71,156,49);bale(c,11,-69,.85);
    for(const d of sides)wheel(c,49*d,-23,23);
  }else if(id==='hay'){
    for(const x of [-44,44])bale(c,x,0,1);bale(c,0,-47,1);
  }else if(id==='stack'){
    for(const d of sides){
      const x=d*36;
      ring(c,x,-37,38,gold,copper);ring(c,x,-37,26,sand,soil);oval(c,x,-37,16,16,gold);
    }
  }else if(id==='tractor'){
    bevel(c,-71,-82,159,61,'#bf3633',red);bevel(c,-77,-124,79,66,scarlet,copper);
    glass(c,-66,-115,58,43,rim);bevel(c,-84,-136,93,13,scarlet,cream);
    bevel(c,55,-133,10,49,steel);lamp(c,81,-69,gold);
    for(let i=0;i<4;i++)rect(c,15+i*9,-70,5,19,ink);
    wheel(c,-52,-44,44);wheel(c,66,-25,25);
  }
}
function yucca(c,x,y,s){
  at(c,x,y,()=>{
    band(c,[[0,0],[4,-67],[-28,-92],[-33,-117]],15,soil);
    band(c,[[0,-55],[25,-76],[31,-110]],13,soil);
    for(const x of [-33,31])for(let i=-3;i<=3;i++)feather(c,x,-111,10*i,-42+i*i*4,moss,gold);
  },s);
}
function motelArt(c,id){
  const pool='#5cd7c2';
  if(id==='motel'){
    bevel(c,-164,-148,328,148,'#e1b06c',cream);
    for(let j=0;j<2;j++)for(let i=-1;i<=1;i++){
      const x=i*102-40,y=-60-j*72;
      floor(c,x,y,31,56,j?'#8f3d37':'#126968');
      rect(c,x+22,y+26,5,5,gold);
      glass(c,x+40,y,43,37,'#294a52',cream);rect(c,x+60,y,4,35,cream);
      lamp(c,x+35,y,copper,3);
    }
    for(const y of [-154,-80,-7])bevel(c,-169,y,338,10,'#215b60',pool);
    for(let i=-8;i<=8;i++)rect(c,i*20,-105,4,27,'#0c6a6b');
    rect(c,-167,-105,334,4,pool);rect(c,-168,-104,335,2,cream);
    poly(c,[[-162,-156],[-165,-181],[0,-161],[165,-186],[164,-156]],'#21686b',ink,3);
    line(c,[[-165,-181],[0,-161],[165,-186]],pool,5);
    stars(c,0,-174,16,gold);
  }else if(id==='pumps'){
    for(const d of sides){
      const x=43*d;
      bevel(c,x-30,-96,60,96,scarlet,cream);
      glass(c,x-22,-88,44,39,cream);
      ring(c,x,-68,15,cream,ice);line(c,[[x,-68],[x+d*8,-76]],red,3);
      band(c,[[x+26*d,-72],[x+38*d,-69],[x+38*d,-15],[x+20*d,-5]],5,ink);
      oval(c,x,-114,21,21,cream,leather,3);
      stars(c,x,-114,10,red);
    }
  }else if(id==='tower'){
    for(const d of sides)band(c,[[d*47,0],[-d*32,-135]],9,soil);
    for(const y of [-91,-47,-21])wood(c,-39,y,78,8);
    barrel(c,0,-101,49,69,'#7c7560');
    poly(c,[[-60,-171],[0,-205],[60,-171]],soil);
  }else if(id==='office'){
    stone(c,-75,-90,150,90,soil,sand);
    glass(c,-59,-73,65,56,jade,cream);floor(c,20,-72,40,72,'#84383a');
    tileRoof(c,0,-93,163,38,'#317869');lamp(c,30,-36,gold,4);
  }else if(id==='sign'){
    for(const x of [-19,19])bevel(c,x-6,-154,12,154,'#136166',pool);
    bevel(c,-36,-179,72,130,'#ac3b32',cream);
    for(const [j,glyph] of ['10001/11011/10101/10001/10001','01110/10001/10001/10001/01110','11111/00100/00100/00100/00100','11111/10000/11110/10000/11111','10000/10000/10000/10000/11111'].entries()){
      const rows=glyph.split('/');
      for(let i=0;i<5;i++)for(let k=0;k<5;k++)if(rows[i][k]==='1')rect(c,k*6-15,-172+j*24+i*4,5,4,cream);
    }
    poly(c,[[-10,-48],[63,-48],[63,-31],[-10,-31],[-10,-20],[-60,-39],[-10,-59]],pool);
    stars(c,-36,-176,19,gold);
  }else if(id==='yucca')yucca(c,0,0,.94);
  else if(id==='wheel'){
    wheel(c,0,-48,47);rays(c,20,0,-48,36,45,rim,7);oval(c,0,-48,25,25,'#4e3229',ink);
  }else if(id==='cone'){
    bevel(c,-38,-14,76,14,ink);
    poly(c,[[-30,-14],[-6,-84],[6,-84],[30,-14]],copper);
    rect(c,-16,-55,32,12,cream);
  }else if(id==='bin'){
    bevel(c,-47,-81,94,81,'#2c6858');bevel(c,-52,-89,104,14,steel);
    for(let i=-2;i<=2;i++)rect(c,i*16,-63,6,49,fir);
  }else if(id==='car')car(c,0,0,1.08,'#317b78',cream,9);
  else if(id==='wreck'){
    car(c,0,0,.93,'#9b4f37',copper);
    line(c,[[-18,-71],[-14,-54],[-28,-42]],ink,4);rect(c,-80,-28,159,7,'#c78648');
  }else if(id==='chairs'){
    for(const x of [-40,40]){
      for(const d of sides)band(c,[[x+d*23,0],[x-d*24,-45]],4,zinc);
      floor(c,x-29,-86,58,54,pool);
      for(let j=0;j<4;j++)rect(c,x-27,-79+j*12,54,4,cream);
    }
  }else if(id==='ice'){
    bevel(c,-61,-89,122,89,'#e3ce9c',cream);
    glass(c,-54,-83,108,27,jade,pool);
    for(const x of [-29,0,29])kite(c,x,-68,10,9,ice);
    for(let i=0;i<6;i++)rect(c,-44+i*16,-41,8,24,steel);
  }
}
function loudspeaker(c,x,y,side,s){
  at(c,x,y,()=>{
    c.scale(side,1);
    bevel(c,-14,-12,30,24,rim,zinc);
    poly(c,[[8,-10],[43,-24],[43,24],[8,10]],steel,ink);
    oval(c,43,0,13,24,ink,zinc,3);oval(c,45,0,6,14,rim,steel);
  },s);
}
function pole(c,h,spread){
  for(const d of sides)band(c,[[d*spread,-3],[d*9,-h]],9,steel);
  for(let i=0;i<5;i++){
    const a=spread-(spread-9)*i/5,b=spread-(spread-9)*(i+1)/5;
    for(const d of sides)band(c,[[d*a,-h*i/5],[-d*b,-h*(i+1)/5]],4,zinc);
    rect(c,-a,-h*i/5,2*a,6,zinc);
  }
  for(const d of sides)bevel(c,d*spread-13,-21,26,21,steel);
}
function woodsArt(c,id){
  if(id==='mast'){
    c.scale(1,.77);
    pole(c,178,61);
    bevel(c,-76,-173,152,11,steel);bevel(c,-55,-111,110,12,steel);
    bevel(c,-5,-210,10,40,steel);lamp(c,0,-216,red,9);
    for(const d of sides){
      loudspeaker(c,d*30,-182,d,1.17);loudspeaker(c,d*25,-119,d,.9);
      rect(c,d*67,-197,3,102,rim);
    }
    bevel(c,-23,-73,46,74,'#294a48',zinc);
    for(let i=0;i<5;i++)rect(c,-14,-58+i*7,28,4,ink);lamp(c,0,-15,red,4);
  }else if(id==='trees'||id==='stand'||id==='firwood'||id==='fir'){
    if(id!=='fir')for(const d of sides)conifer(c,d*47,0,d===1?.79:.69,'#12352f','#356652');
    conifer(c,id==='firwood'?27:0,0,id==='stand'?1.06:id==='firwood'?.73:.97,'#153f3a','#39714a');
  }else if(id==='hut'){
    wood(c,-75,-110,150,110);tileRoof(c,0,-112,176,49,'#29403d');
    for(let i=0;i<4;i++)rect(c,-73,-84+i*23,146,3,leather);
    glass(c,-62,-85,63,42,'#e1ae53',cream);rect(c,-33,-84,5,39,soil);rect(c,-61,-66,61,5,soil);
    floor(c,15,-79,38,78,rim);lamp(c,22,-42,gold,3);
    bevel(c,30,-195,5,56,steel);
    for(let j=0;j<3;j++)rect(c,17-j*5,-191+10*j,31+10*j,4,zinc);
  }else if(id==='tower'){
    for(const d of sides)band(c,[[d*55,0],[-d*38,-123]],9,soil);
    for(let i=0;i<3;i++)wood(c,-42,-23-i*27,84,8);
    wood(c,-57,-159,114,70);tileRoof(c,0,-157,139,32,leaf);
    glass(c,-42,-142,84,38,'#373b35',gold);rect(c,-2,-142,5,38,soil);lamp(c,0,-186,red);
  }else if(id==='stump'){
    wood(c,-39,-44,78,43);
    oval(c,0,-45,42,19,sand,leather);
    for(const r of [12,22,32])oval(c,0,-45,r,r*.44,null,soil,2);
  }else if(id==='horn'){
    wood(c,-8,-83,16,83);loudspeaker(c,-18,-65,1,1.09);
  }else if(id==='camp'){
    rocks(c,-35,-5,.64,steel,zinc);rocks(c,33,-7,.67,rim,steel);
    for(const d of sides)band(c,[[d*52,-26],[-d*44,-8]],11,soil);
    flame(c,0,-24,1.16);
  }else if(id==='woodpile'){
    for(let j=0;j<3;j++)for(let i=0;i<5-j;i++){
      const x=-68+j*17+i*34,y=-17-j*30;
      oval(c,x,y,18,18,copper,leather,3);oval(c,x,y,11,11,sand,soil);oval(c,x,y,4,4,copper);
    }
  }else if(id==='rocks'){
    rocks(c,0,-15,1,steel,zinc);rocks(c,-29,0,.49,'#375546',leaf);
  }else if(id==='spool'){
    bevel(c,-42,-73,84,65,rim);
    for(let i=0;i<10;i++)rect(c,-39+i*8,-71,5,59,'#417568');
    for(const d of sides)bevel(c,d*49-8,-85,16,84,soil,sand);
  }else if(id==='transformer'){
    bevel(c,-38,-84,76,84,'#30514a',zinc);
    for(const x of [-23,0,23])bevel(c,x-4,-105,8,21,zinc,ice);
    for(let j=0;j<6;j++)rect(c,-26,-68+j*7,52,4,rim);
    lamp(c,0,-16,red);
  }
}
function savannaTree(c,x,y,s){
  at(c,x,y,()=>{
    band(c,[[0,0],[-6,-68],[-34,-110],[-74,-119]],19,soil);
    band(c,[[-8,-53],[21,-87],[56,-137]],14,soil);
    band(c,[[8,-76],[11,-143]],10,soil);
    for(const d of sides)band(c,[[0,-42],[d*19,-3]],12,soil);
    for(const [x,y,a] of [[-60,-117,42],[48,-126,56],[-12,-151,70],[25,-163,42]]){
      oval(c,x,y,a,23,'#485325',leather);
      oval(c,x,y-9,a*.97,20,'#828c32');oval(c,x-4,y-15,a*.77,13,'#b3b23f');
      for(let j=0;j<6;j++)rect(c,x-a*.6+j*11,y-22+j*11%21,9,3,'#efe863aa');
    }
  },s);
}
function savannaArt(c,id){
  if(id==='camper'){
    // A mobile field observatory with a sun deck, lens hood and spare tyre.
    bevel(c,-153,-112,293,89,'#bb7036',sand);
    poly(c,[[42,-128],[92,-128],[145,-68],[151,-27],[31,-27]],'#d79a4b',ink,3);
    bevel(c,-145,-136,185,101,'#eac571',cream);
    rect(c,-142,-75,279,20,'#724133');rect(c,-143,-74,278,6,'#4e7640');
    for(let i=0;i<3;i++)glass(c,-135+i*56,-125,45,43,'#275e66',ice);
    poly(c,[[51,-118],[87,-118],[123,-79],[51,-79]],'#30515a',ink);
    line(c,[[57,-83],[57,-113],[85,-113]],ice,4);
    bevel(c,-123,-158,162,20,'#6d6539',sand);
    for(let i=0;i<4;i++)rect(c,-112+i*46,-160,6,25,ink);
    bevel(c,-64,-193,60,37,leaf,gold);glass(c,-52,-187,36,17,rim,ice);
    wheel(c,-137,-83,29);
    lamp(c,139,-51,gold,9);rect(c,-160,-30,322,11,rim);
    for(const x of [-92,-18,99])wheel(c,x,-32,33);
    for(let i=0;i<13;i++)blades(c,-143+i*24,3,1+i*.047,'#a8792f',gold);
  }else if(id==='tree'||id==='acacia')savannaTree(c,0,0,id==='tree'?.85:.98);
  else if(id==='tent'){
    poly(c,[[-102,0],[-25,-134],[61,-111],[104,0]],'#787447',ink,3);
    poly(c,[[-102,0],[-25,-134],[44,0]],sand,leather,3);
    poly(c,[[-65,0],[-25,-91],[8,0]],rim,soil);
    line(c,[[-26,-132],[57,-108],[99,-12]],gold,4);
    for(const x of [-88,84])blades(c,x,0,1.4,moss,gold);
  }else if(id==='hide'){
    for(const d of sides)band(c,[[d*59,0],[-d*36,-106]],10,soil);
    wood(c,-69,-135,138,65);glass(c,-46,-123,92,34,'#473629');rect(c,-2,-123,4,34,leather);
    tileRoof(c,0,-140,158,43,'#a69141');
    for(let j=0;j<8;j++)rect(c,-61+j*16,-76,6,20,sand);
  }else if(id==='termites'){
    poly(c,[[-54,-4],[-31,-93],[-19,-65],[5,-147],[24,-110],[33,-86],[55,-4]],soil,leather,3);
    for(let i=0;i<5;i++)oval(c,-31+i*15,-18-i*37%61,5,9,leather,copper);
  }else if(id==='pond'){
    oval(c,0,-19,71,22,jade,sand,6);oval(c,0,-22,58,14,'#409fa9');
    for(const d of sides)blades(c,55*d,-18,2,leaf,gold);
  }else if(id==='sand'){
    rocks(c,0,0,.61,soil,sand);blades(c,0,-32,2,moss,gold);
  }else if(id==='post'){
    wood(c,-6,-106,12,106);wood(c,-41,-105,82,30);
    line(c,[[-24,-89],[24,-89],[12,-98]],cream,4);blades(c,19,-3,1.62,leaf,gold);
  }else if(id==='drums'){
    for(const x of [-58,0,58])barrel(c,x,0,27,x?68:87,x?leaf:copper);
  }else if(id==='camera'){
    for(const d of sides)band(c,[[0,-80],[d*53,0]],6,steel);
    bevel(c,-43,-113,75,50,rim);ring(c,23,-91,24,zinc,'#336e87');
    bevel(c,-32,-128,29,14,steel);lamp(c,-28,-90,red,4);
  }else if(id==='samples'){
    wood(c,-73,-59,146,59);
    for(const x of [-50,-16,16,50]){
      glass(c,x-11,-98,22,39,x<0?leaf:soil);rect(c,x-13,-99,26,6,sand);
      rect(c,x-8,-79,16,12,cream);
    }
  }else if(id==='range'){
    for(const d of sides)wood(c,d*46-6,-90,12,90);
    floor(c,-63,-108,126,69,'#dbb664',leather);
    line(c,[[-53,-66],[-39,-89],[-9,-74],[16,-91],[51,-60]],soil,5);
    for(const x of [-37,12,43])oval(c,x,-72-x%9,4,4,red);
  }
}
const drawings={[villa]:islandArt,[cinema]:cineArt,[ore]:mineArt,[falls]:easternArt,[inferno]:hellArt,
  [flags]:cliffArt,[farm]:prairieArt,[desert]:motelArt,[pine]:woodsArt,[savanna]:savannaArt};
// Save the static silhouette once per visible canvas and prop. A short-lived
// export or map canvas releases its own snapshots when closed.
const painted=new WeakMap();
function prop(c,d,p,time,{player}={}){
  const w=d.universe,base=p.y+p.h/2;
  const paint=ctx=>p.id==='pass'?barrier(ctx,p,w):drawings[w](ctx,p.id);
  c.save();
  c.translate(p.x,base+FOOT);
  if(player && player.y<base && player.y>base-234 && Math.abs(player.x-p.x)<p.w/2+21)c.globalAlpha*=.38;
  let cache=painted.get(c);
  if(!cache){cache=new Map();painted.set(c,cache);}
  // A single context is reused across districts by the atlas.
  if(cache.world!==w){cache.clear();cache.world=w;}
  const key=p.id+(p.opened?'-open':'');
  let canvas=cache.get(key);
  const x=Math.ceil(p.w/2)+45,y=253;
  if(!canvas&&c.canvas?.ownerDocument){
    canvas=c.canvas.ownerDocument.createElement('canvas');
    canvas.width=2*x;canvas.height=y+32;
    const brush=canvas.getContext('2d');
    brush.translate(x,y);
    paint(brush);
    cache.set(key,canvas);
  }
  if(canvas)c.drawImage(canvas,-x,-y);
  else paint(c);
  c.restore();
}

function air(c,d,l,time,{reducedMotion=false}={}){
  const w=d.universe,t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  if(w===villa){
    for(let i=0;i<11;i++){
      const x=775+(i*79+t*13)%127,y=622+i*937%96;
      rect(c,x,y,18,3,'#e5ffff96');
    }
  }else if(w===cinema){
    for(let i=0;i<28;i++){
      const x=389+(i*307+t*12)%1059,y=530+Math.sin(t*.6+i)*33+i*197%277;
      stars(c,x,y,4,'#ffe5ee89');
    }
  }else if(w===ore||w===inferno){
    for(let i=0;i<37;i++){
      const x=125+i*587%1494+12*Math.sin(i+t*.5);
      const y=959-(i*193+t*44)%732;
      kite(c,x,y,3,7,w===ore?'#ef7ceb92':'#ffb140c8',null);
    }
    if(w===inferno)for(let i=0;i<12;i++){
      const h=7+6*Math.sin(i*3+t*4);
      rect(c,635+i*36,678-h,9,h*2,'#ffb528b6');
    }
  }else if(w===falls){
    for(const x of [477,1184])for(let i=0;i<17;i++){
      const y=493+(i*39+t*26)%52;
      oval(c,x+Math.sin(i*2.7+t*.74)*67,y,21,6,'#ddfffc44');
    }
  }else if(w===flags){
    for(let i=0;i<19;i++){
      const x=39+(i*61+t*31)%1690,y=227+(i*217)%735+7*Math.sin(t+i);
      line(c,[[x,y],[x+23,y+2],[x+46,y-4]],'#fff9dd67',2);
    }
  }else if(w===pine){
    for(let i=0;i<12;i++){
      const x=175+i*128+60*Math.sin(t*.42+i),y=490+213*Math.cos(i*21.6+t*.26);
      oval(c,x,y,154,33,'#bac8dd0a');
      oval(c,x+12,y+7,107,20,'#bac8dd0d');
    }
    glow(c,851,340,52,Math.cos(t*2)>.1?'#ff3b4e73':'#ff403536');
  }else{
    for(let i=0;i<45;i++){
      const x=40+(i*79+t*(w===farm?19:45))%1712,y=160+i*243%801+18*Math.sin(t+i);
      rect(c,x,y,w===desert?26:w===farm?8:4,3,w===savanna?'#ffdb5585':'#fff3b472');
    }
  }
  c.restore();
}

function district(world,brief,sprites){
  return {plan:layouts.get(world), ground, prop, air, sprites, brief};
}

export default {
  [villa]:district(villa,'Sur l’île d’Arius, les palmiers cadrent la galerie blanche de la villa. Un bassin rectangulaire divise l’allée du jardin en deux chemins parallèles, puis une pelouse en damier conduit au perron. L’enceinte suit les décrochements du balcon maritime au nord et le raccourci passe par la grille occidentale.',{
    gazebo:'Pavillon à deux arches. Maçonnerie crème, deux ouvertures aux ombres vertes et haute couverture de tuiles rouges.',
    west:'Grand palmier de gauche. Long tronc segmenté à anneaux clairs, huit palmes aux pointes découpées et trois fruits au cœur.',
    villa:'Villa de l’île. Cinq arcades sous une galerie blanche, fenêtres d’étage au-dessus de colonnes étroites et double toit de tuiles rouges à médaillon vert.',
    east:'Palmier de droite. Tronc arqué rouge brun aux reflets sable, palmes jade étalées sur les bords et fruits roux.',
    arch:'Arche du jardin. Une arcade profonde vert sombre sous une couverture basse de tuiles et deux pilastres crème.',
    bush:'Massif de fleurs roses. Deux rangs de feuillage arrondi vert clair à fleurs roses et blanches.',
    urn:'Urne du jardin. Panse de terre cuite sur pied de pierre, col évasé à bouquet rose et crème.',
    pass:'Grille de l’île. Pointes dorées et losange rouge sur deux traverses brunes entre voyants rouges. Bras relevés au vert en position ouverte.',
    hedge:'Haie taillée. Trois épaisseurs de feuillages alignés en boules, arêtes vert tilleul au soleil.',
    spring:'Fontaine du jardin. Bassin ovale clair à vasque sur pied et deux minces jets bleu pâle devant la pierre.',
    palms:'Bosquet de palmiers. Deux troncs de hauteur inégale, doubles couronnes de palmes et petite haie en pied.',
    blooms:'Corbeille de fleurs. Large parterre de feuilles rondes aux pétales roses et blancs autour de cœurs jaunes.',
    roses:'Roseraie. Branches vert sombre couvertes de fleurs écarlates et crème au bord de la terrasse.',
    steps:'Perron de pierre. Sept larges degrés sable à nez crème avec une boule de pierre claire de chaque côté.',
    tower:'Loge du balcon. Petit bâtiment maçonné blanc, porte cintrée, deux fenêtres bleues et feu doré au-dessus du toit rouge.'
  }),
  [cinema]:district(cinema,'Le cinéma en plein air de Seattle se déploie en éventail devant l’écran nocturne. Des faisceaux de phares et une rangée de cœurs roses traversent deux allées obliques. Les places de stationnement rejoignent le stand de confiseries à l’est et le café à l’ouest. Le trajet haut zigzague derrière la toile.',{
    ticket:'Guichet du cinéma. Kiosque pourpre à deux vitres bleues et tarif crème barré de rouge sous une rampe de sept ampoules.',
    cafe:'Café du cinéma. Grand cœur rouge au sommet, lampes et guirlande rose sur les deux vitrines d’un comptoir framboise.',
    screen:'Écran nocturne. Large toile à ciel violet étoilé, lune ivoire et toits urbains dominés par une tour à plateau, guirlande de cœurs sous la travée.',
    popcorn:'Stand de maïs soufflé. Grains dorés derrière une grande vitre, rayures rouges et crème en pied, petit cœur rose sur le toit.',
    cab:'Taxi doré. Berline à museau court couleur ocre, vitres d’acier, bande jaune et phare avant allumé.',
    light:'Projecteur haut. Grand mât gris à pied de fonte, globe lumineux blanc chaud dans un cerclage d’acier.',
    sign:'Flèche du cinéma. Enseigne prune encadrée de rose à cœur rouge et chevron doré pointé vers la droite.',
    lamp:'Feu rose. Petite lampe de parking à lentille fuchsia cerclée de gris sur socle large et bas.',
    pass:'Cordon des séances. Deux rayons roses unis par un cœur rouge barrent la sortie. À l’ouverture, relever les bras sous deux feux verts.',
    booth:'Borne de sortie. Caisson étroit rouge foncé, cœur écarlate sur une vitre sombre et fin liseré rose sur les arêtes.',
    car:'Coupé rouge. Caisse longue à baguette crème et pavillon anguleux, pneus noirs à moyeux gris et feu jaune côté droit.',
    wagon:'Break bleu. Carrosserie étirée bleu ardoise et bande cyan sous des fenêtres séparées par un montant vertical.',
    projector:'Projecteur de films. Deux bobines à six rayons, corps ventilé acier et objectif en saillie à lampe chaude.',
    sedan:'Berline rose. Profil de voiture mauve éclairé par une ligne rose vif sous les vitres bleues.'
  }),
  [ore]:district(ore,'Aux mines d’Eden, trois plaques tournantes à cristaux roses ponctuent les rails de la citadelle d’Odin. La rampe rayée de jaune descend entre les terrasses de roche mauve. Les galeries de chaque côté rejoignent le treuil et la foreuse, le convoyeur haut emprunte les virages de la crête.',{
    furnace:'Four du minerai. Corps vertical rouge brun à quatre fentes incandescentes et flamme au-dessus du couvercle d’acier.',
    drill:'Foreuse suspendue. Pointe d’acier conique striée de spires sombres au-dessus du seuil rayé entre deux colonnes de cuivre.',
    hold:'Citadelle d’Odin. Triple pointe mauve à cristaux magenta, porte sombre anguleuse sous le cristal central et degrés d’acier devant les deux hautes tours.',
    winch:'Treuil du puits. Roue de cuivre à huit rayons sur jambes obliques, moyeu violet et câble pendant du côté droit.',
    cave:'Galerie de la mine. Entrée noire sous un linteau de bois éclairé d’une lampe orange, deux blocs de minerai en surplomb.',
    shard:'Pointe de cristal. Petit amas de trois facettes magenta sur un talus de pierre sombre.',
    load:'Conteneur du minerai. Caisson gris compact à trois fentes sur une bande de sécurité orange et noire.',
    pass:'Barrage du minerai. Traverse rayée cuivre et noir entre montants gris et voyants rouges. Feux verts au-dessus des bras dressés à l’ouverture.',
    lever:'Levier des rails. Manette inclinée à pommeau rouge sur un boîtier de métal rayé de jaune.',
    pit:'Puits d’aération. Double margelle ovale à grille d’acier traversée d’un léger halo rose.',
    ore:'Filon d’Eden. Grand prisme rose à pointe haute entre deux éclats obliques par-dessus les pierres brunes.',
    cart:'Wagonnet chargé. Benne trapézoïdale sur deux petites roues à l’avant, cristaux roses et violets dépassant du bord.',
    crate:'Caisse de transit. Large coffre d’acier aux arêtes claires, trois rainures et un bandeau de sécurité cuivre.',
    pylon:'Pilier de cristal. Bloc pourpre haut à cinq fentes roses, surmonté de trois cristaux violets.',
    feed:'Convoyeur haut. Rangée de sept galets gris à jantes claires sur un carter bleu acier à bandes de cuivre.'
  }),
  [falls]:district(falls,'À la cascade du Conseil du Mal, deux bras d’eau encadrent le dojo rouge et sa cour d’entraînement circulaire. Des passages de planches traversent les bassins aux nénuphars. Le sentier de montagne se replie au-dessus du toit, la galerie du pavillon redescend vers les jarres.',{
    bamboo:'Massif de bambou. Cinq cannes vert jade segmentées de bagues vert olive et feuilles lancéolées au sommet.',
    stream:'Chute occidentale. Nappe turquoise resserrée entre les rochers, filets blancs et mousse aux pieds du rideau d’eau.',
    hall:'Dojo du Conseil. Deux toits vert sombre aux angles relevés avec filets d’or, lanternes écarlates et panneaux de papier crème autour de la porte rouge.',
    fall:'Chute orientale. Filets bleu pâle coulant sur des blocs de schiste, massif de feuilles en haut à droite et gerbes d’écume en bas.',
    pavilion:'Pavillon du jardin. Loge de bois rouge à toit vert recourbé, vitres de papier et deux lanternes latérales.',
    cherry:'Cerisier en fleurs. Trois branches de bois brun portant des bouquets de grandes fleurs roses et blanches.',
    bell:'Cloche de la cour. Cloche en bronze évasée à battant doré dans un portique de bois épais.',
    pads:'Poteau de frappe. Trois bras de bois alternés terminés par des coussins rouges aux arêtes cuivrées.',
    pass:'Portillon du pavillon. Deux traverses rouges croisées sous un cadenas de laiton. Bras relevés et balises vertes pour le passage ouvert.',
    lamp:'Lanterne du jardin. Globe de soie rouge à trois cercles dorés autour d’un noyau lumineux sur un poteau brun.',
    dummy:'Poteau d’entraînement. Montant de bois sur pied transversal, trois bras courts inclinés en alternance.',
    gong:'Gong de bronze. Disque cuivré à rebord d’or et centre bombé foncé suspendu à un portique de bois.',
    drum:'Tambour du dojo. Membrane ivoire à losange rouge, clous sombres autour du bord écarlate et deux pieds en bois.',
    jars:'Jarre de jade. Grand vase vert bleuté entre deux vases de terre cuite, bande dorée sur chaque panse.'
  }),
  [inferno]:district(inferno,'Dans l’arène du Shéol, un double anneau de braises porte une portée de feu sous la tribune du Juge rouge. Les tuyaux s’élèvent en sens contraires de part et d’autre du trône. Deux accès coudés percent les gradins, une voie étroite contourne les pointes d’obsidienne en passant par le balcon des cendres.',{
    torch:'Brasero haut. Grande vasque rouge à bord d’or sur un pilier sombre serti de rubis, longue flamme à pointe vive.',
    bass:'Tuyaux graves. Sept tubes rouge sombre qui culminent au centre, une flamme par embouchure et sept gemmes sur le sommier.',
    box:'Tribune du Juge rouge. Quatre cornes d’obsidienne à nervures rouges, double arc pointu derrière un rubis de feu et quatre degrés entre des brasiers.',
    pipes:'Tuyaux de feu. Sept tuyaux de métal noirci plus hauts aux extrémités, flammes rouges sur les ouvertures et frise de gemmes en bas.',
    crown:'Couronne d’obsidienne. Deux lames de roche recourbées vers le haut et grand losange jaune central.',
    chain:'Chaîne des gradins. Sept maillons d’acier suspendus à une poutre rouge au-dessus d’une ancre rectangulaire.',
    cauldron:'Brasero bas. Vasque basse de cuivre rouge à flamme orangée et cristal en pointe sous le foyer.',
    pass:'Herse des cendres. Grille à pointes orange, losange rouge et feux rouges entre deux montants sombres. Bras levés sous des lampes vertes quand le seuil est libre.',
    bell:'Carillon de l’arène. Petit disque rond à huit rayons écarlates et losange d’or au centre.',
    stone:'Pierre ardente. Bloc de roche bordeaux aux facettes carmin fendu par une flamme jaune.',
    beat:'Tambours de braise. Deux disques aux bords d’or portant chacun une flamme sur une base basse.',
    fang:'Crocs du parterre. Deux pointes recourbées d’obsidienne avec de minces filets rouges le long des arêtes.',
    gong:'Gong infernal. Grand disque brun rouge à anneau doré sur piédestal, feu au centre d’un petit médaillon noir.',
    anvil:'Enclume de feu. Table d’acier large à pied resserré, filet rouge sur le tranchant et flamme sur la face de frappe.'
  }),
  [flags]:district(flags,'Au village des Drapeaux blancs, le sentier des îlots traverse des terrasses de grès au-dessus des courants turquoise. Quatre passerelles de planches à cordes se rejoignent sous le moulin et le beffroi. Les bannières blanches signalent les replats habités et le passage oriental coupe la montée de la falaise.',{
    cairn:'Cairn de l’ouest. Trois blocs de roche ocre de taille décroissante avec éclats lumière sur la gauche.',
    mill:'Moulin de la corniche. Quatre ailes de toile crème à montants de bois sur une petite tour de pierre sous un toit pointu.',
    house:'Maison des Drapeaux blancs. Long logis de pierre claire à poutres brunes, deux fenêtres orangées et deux bannières blanches autour du toit de bois.',
    belfry:'Beffroi des îlots. Cloche d’or sous un auvent de bois posé sur deux montants, fanion blanc au-dessus de la pile de pierre.',
    look:'Guet du promontoire. Petite clôture de bois à trois travées sur un rocher de grès, bannière à gauche.',
    pine:'Pin du passage. Cinq couronnes pointues vert sombre aux arêtes de feuilles claires sur un tronc brun.',
    rope:'Réserve de cordes. Quatre cordages blonds en festons entre deux pieux de bois taillé.',
    stone:'Bloc de terrasse. Rocher bas à six pans bruns, éclairage jaune vert sur la face du haut.',
    pass:'Barrière de la corniche. Croisillons ivoire sous serrure de laiton sur deux pieux bruns à feux rouges. Bras relevés au vert en position ouverte.',
    mast:'Bannière du sentier. Drapeau blanc échancré bordé de gris sur un mât planté dans un petit roc ocre.',
    shelter:'Abri du bas. Maison de pierre à deux fenêtres sous un toit nervuré, petit fanion blanc sur le pan de gauche.',
    cart:'Charrette des îlots. Plateau de bois brun à trois montants clairs entre deux roues à rayons dorés.',
    spire:'Cairn au drapeau. Trois blocs étagés de grès rouge avec une bannière blanche plantée près de la pointe.',
    rain:'Récupérateurs de pluie. Deux tonneaux de bois cerclés de fer et petit drapeau blanc au-dessus du joint central.'
  }),
  [farm]:district(farm,'À la ferme de Hickston, deux chemins de terre se croisent devant la grange rouge pour former la cour des granges. L’éolienne et le silo encadrent la sortie des tracteurs. Des bandes de cultures bordent les clôtures, les traces de poules traversent les ornières et les rigoles hautes délimitent les prés.',{
    coop:'Poulailler. Petit bâtiment de bois roux à toit brisé et portes croisées, deux œufs clairs sur le seuil.',
    mill:'Éolienne agricole. Grande roue à quatorze pales d’acier au moyeu rouge portée par une tour à treillis.',
    barn:'Grange rouge. Deux larges portes soulignées de croix blanches sous un toit brisé, lucarne noire à bottes de paille et fenêtres latérales sombres.',
    silo:'Silo à grain. Cylindre gris perle à quatre ceintures de métal, échelle sur le flanc droit et feu rouge sur le dôme.',
    shed:'Remise agricole. Planches rouges passées à l’ocre, deux portes en croix blanches et foin visible sous le toit.',
    barrels:'Fûts de la ferme. Un grand bidon bleu et un plus petit rouge, tous deux cerclés de fer sombre.',
    well:'Puits couvert. Margelle de pierre grise, corde verticale dans le creux noir sous un toit de tuiles rouges.',
    pass:'Portillon de ferme. Deux lattes jaunes croisées sur un verrou carré entre feux rouges. Bras relevés et balises vertes à l’ouverture.',
    post:'Boîte aux lettres. Coffret rouge à petit drapeau jaune relevé sur un haut piquet de bois brun.',
    trough:'Abreuvoir. Long bac en planches à eau vert bleu, trait de lumière cyan sur le bord arrière.',
    wagon:'Remorque de foin. Petite botte de paille sur un plateau à lattes de bois porté par deux grosses roues noires.',
    hay:'Bottes de foin. Trois parallélépipèdes de paille dorée liés de ficelles brunes, un ballot au-dessus des deux autres.',
    tractor:'Tracteur rouge. Grande roue arrière crantée sous cabine vitrée à toit crème, moteur à quatre évents et haute cheminée droite.',
    stack:'Rouleaux de paille. Deux bottes circulaires serrées de bandes dorées autour d’un cœur ocre.'
  }),
  [desert]:district(desert,'Au relais du Mojave, la route rectiligne domine les chambres du motel de bord de route. Une trace de pneu solitaire quitte la chaussée aux pompes, contourne la piscine turquoise au milieu des places de parking et s’arrête au pied du balcon. Une allée se glisse entre la réception et l’enseigne.',{
    tower:'Réservoir de bord de route. Cuve grise à toit conique sur quatre longues poutres de bois entrecroisées.',
    pumps:'Pompes à essence. Deux bornes rouges à cadrans crème et globes marqués d’une étoile, tuyaux noirs sur les côtés.',
    motel:'Motel de bord de route. Deux étages de chambres sable à portes colorées derrière un balcon turquoise, toiture en ailes et étoile dorée au milieu.',
    sign:'Enseigne du motel. Lettres crème verticales sur fond rouge bordé de blanc, étoile en haut et grande flèche turquoise vers la gauche.',
    office:'Réception du motel. Petit bureau de pierre ocre, vitrine verte, porte rouge brun et toit en pente bleu canard.',
    yucca:'Yucca du talus. Tronc fourchu de bois sec à deux bouquets de longues pointes jaunes et vert olive.',
    wheel:'Pneu isolé. Roue de gomme noire debout, épais crampons gris et ouverture sombre au centre.',
    pass:'Barrière du parking. Traverse noire à bandes turquoise et voyant rouge central entre poteaux. Bras redressés sous deux feux verts en position ouverte.',
    cone:'Cône de chantier. Pointe tronquée orange sur semelle rectangulaire noire et large bande blanche au milieu.',
    bin:'Poubelle du parking. Bac vert à nervures sombres et épais couvercle gris débordant sur les deux côtés.',
    car:'Coupé turquoise. Berline à flanc vert bleu, baguette ivoire, toit anguleux et grandes roues noires.',
    chairs:'Chaises de piscine. Deux dossiers à rayures turquoise et crème au-dessus de pieds métalliques en X.',
    ice:'Machine à glaçons. Meuble ivoire à vitre verte ornée de trois losanges bleu clair, grille à six évents en dessous.',
    wreck:'Voiture abandonnée. Carrosserie rouille à bande ocre, entaille noire dans la vitre et roues sombres.'
  }),
  [pine]:district(pine,'Dans le bois des sirènes, quatre pavillons de métal coiffent un pylône solitaire sur le versant de conifères. La piste suit les câbles entre une cabane radio et la ligne de coupe, puis bifurque au pied du promontoire. Une boucle autour du transformateur rejoint la clairière des lignes dans la brume.',{
    trees:'Pins de l’ouest. Trois conifères en pointes échelonnées avec un grand arbre central aux branches bleu vert.',
    hut:'Cabane radio. Chalet de planches à fenêtre ambrée, antenne à trois traverses plantée au-dessus du toit vert sombre.',
    mast:'Pylône solitaire. Tour de treillis métallique sur socles écartés, quatre haut-parleurs répartis sur deux plateformes et balise rouge en tête.',
    stand:'Grands sapins. Trois grands cônes de branches vertes ourlées de vert clair, silhouettes enchevêtrées au-dessus des troncs.',
    tower:'Tour de guet. Guérite vitrée sur piliers croisés, toit de planches vertes et petit point lumineux rouge au sommet.',
    fir:'Sapin de l’est. Cinq étages de branches sombres crénelées autour d’un tronc exposé sur le bas.',
    stump:'Souche coupée. Écorce brune à nervures verticales sous une coupe fraîche couleur miel à trois cernes sombres.',
    pass:'Barrière forestière. Bois croisés jaune clair à verrou de laiton et lanternes rouges. Bras levés et signaux verts pour libérer la piste.',
    horn:'Haut-parleur de piste. Pavillon d’acier évasé à ouverture noire tourné vers la droite sur un poteau court.',
    camp:'Feu de camp. Deux bûches croisées entre des pierres grises à la lueur d’une flamme orange.',
    firwood:'Jeunes sapins. Petit groupe de conifères à plusieurs couronnes vert bleuté et trois troncs rapprochés.',
    spool:'Bobine de câble. Fil vert sombre enroulé sur un tambour noir entre deux joues de bois orange.',
    woodpile:'Pile de grumes. Trois rangées en quinconce de rondins à coupes ocre jaune, cernes en cercle et tranche d’écorce brune.',
    rocks:'Roc moussu. Gros bloc de schiste aux reflets gris et petit rocher couvert de mousse contre sa face gauche.',
    transformer:'Transformateur forestier. Boîtier vert sombre à grille noire, trois isolateurs métalliques en haut et témoin rouge en bas.'
  }),
  [savanna]:district(savanna,'Au campement de la savane, deux ornières du CommVee plongent entre les hautes herbes depuis la halte. Les pistes de sable se croisent devant le véhicule d’observation et les petites empreintes filent vers le point d’eau. Le sentier des acacias serpente derrière les tentes au-dessus de la pente.',{
    tree:'Acacia de la tente. Cime aplatie en quatre touffes jaune vert sur un tronc en fourche et racines saillantes.',
    tent:'Tente de terrain. Abri triangulaire à pan de toile kaki et façade sable, large ouverture sombre et deux bouquets d’herbes.',
    camper:'Halte du CommVee. Fourgon d’observation original sable à trois essieux, trois vitres bleues et cabine anguleuse, viseur sur le toit et herbes masquant les pneus.',
    acacia:'Grand acacia. Long tronc ramifié brun, ombrelle de feuillage vert olive à reflets jaune vif et touffes étalées sur les bords.',
    hide:'Affût de la savane. Cabine sur pieds croisés, ouverture panoramique cachée par une barre de bois et toit kaki en pente.',
    termites:'Termitière. Hautes arêtes de terre rouge dressées en trois pointes, petites entrées sombres irrégulières à la base.',
    pond:'Point d’eau. Mare ovale turquoise à bordure de sable entre deux bouquets de hautes herbes vertes.',
    sand:'Rocher des herbes. Petite pierre ocre à arêtes sable, surmontée de longues feuilles en éventail.',
    pass:'Portillon de la piste. Pieux de bois à lattes ocre entrecroisées sous un loquet jaune, feux rouges puis verts au relèvement des bras.',
    post:'Panneau de piste. Planche brune à flèche ivoire vers la droite sur un piquet au milieu des herbes.',
    drums:'Réserve du camp. Trois fûts à cerclage sombre, un grand orange au milieu de deux petits verts.',
    camera:'Caméra de terrain. Boîtier sombre sur trépied d’acier, grand objectif bleu tourné vers la droite et témoin rouge à gauche.',
    samples:'Bocaux de prélèvement. Quatre pots à couvercles sable et étiquettes crème sur un coffre, deux verts et deux ocre.',
    range:'Carte de terrain. Tableau sable sur deux poteaux de bois, parcours ocre en zigzag et trois repères rouges.'
  })
};
